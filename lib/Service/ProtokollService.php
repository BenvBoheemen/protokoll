<?php

declare(strict_types=1);

namespace OCA\Protokoll\Service;

use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/**
 * All data lives in three tables:
 *  - prot_meetings: one row per Sitzung (header data)
 *  - prot_tops:     TOPs that continue across Sitzungen
 *  - prot_entries:  the content of a TOP in one Sitzung
 */
class ProtokollService {
	public function __construct(private IDBConnection $db) {
	}

	// ---------- meetings ----------

	public function listMeetings(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('id', 'title', 'meeting_date', 'attendees', 'writer')
			->from('prot_meetings')
			->orderBy('meeting_date', 'DESC')
			->addOrderBy('id', 'DESC');
		$rows = $qb->executeQuery()->fetchAll();
		return array_map(fn ($r) => $this->meetingRow($r), $rows);
	}

	public function getMeetingRow(int $id): ?array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('*')->from('prot_meetings')
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		$row = $qb->executeQuery()->fetch();
		return $row ? $this->meetingRow($row) : null;
	}

	public function getMeeting(int $id): ?array {
		$meeting = $this->getMeetingRow($id);
		if ($meeting === null) {
			return null;
		}

		$qb = $this->db->getQueryBuilder();
		$qb->select('e.id', 'e.top_id', 'e.content', 'e.ak', 'e.event_date', 'e.included', 'e.position', 'e.updated_by', 'e.updated_at', 't.title', 't.archived', 't.reflection')
			->from('prot_entries', 'e')
			->innerJoin('e', 'prot_tops', 't', $qb->expr()->eq('e.top_id', 't.id'))
			->where($qb->expr()->eq('e.meeting_id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->orderBy('e.position', 'ASC')
			->addOrderBy('e.id', 'ASC');
		$rows = $qb->executeQuery()->fetchAll();

		$topIds = array_map(fn ($r) => (int)$r['top_id'], $rows);
		$previous = $this->previousContents($meeting, $topIds);

		$meeting['entries'] = array_map(function ($r) use ($previous) {
			$topId = (int)$r['top_id'];
			return [
				'id' => (int)$r['id'],
				'topId' => $topId,
				'title' => (string)$r['title'],
				'archived' => (int)$r['archived'] === 1,
				'reflection' => (string)($r['reflection'] ?? ''),
				'content' => (string)($r['content'] ?? ''),
				'ak' => (string)($r['ak'] ?? ''),
				'eventDate' => (string)($r['event_date'] ?? ''),
				'included' => (int)$r['included'] === 1,
				'position' => (int)$r['position'],
				'updatedBy' => $r['updated_by'],
				'updatedAt' => (int)$r['updated_at'],
				// null = TOP did not exist in an earlier Sitzung (everything is new)
				'previous' => isset($previous[$topId]) ? $previous[$topId]['content'] : null,
				'previousAk' => isset($previous[$topId]) ? $previous[$topId]['ak'] : null,
				'previousEventDate' => isset($previous[$topId]) ? $previous[$topId]['eventDate'] : null,
			];
		}, $rows);

		return $meeting;
	}

	/**
	 * Content of each TOP in the most recent Sitzung before $meeting.
	 */
	private function previousContents(array $meeting, array $topIds): array {
		if ($topIds === []) {
			return [];
		}
		$qb = $this->db->getQueryBuilder();
		$qb->select('e.top_id', 'e.content', 'e.ak', 'e.event_date', 'm.meeting_date', 'm.id')
			->from('prot_entries', 'e')
			->innerJoin('e', 'prot_meetings', 'm', $qb->expr()->eq('e.meeting_id', 'm.id'))
			->where($qb->expr()->in('e.top_id', $qb->createNamedParameter($topIds, IQueryBuilder::PARAM_INT_ARRAY)))
			->andWhere($qb->expr()->orX(
				$qb->expr()->lt('m.meeting_date', $qb->createNamedParameter($meeting['date'])),
				$qb->expr()->andX(
					$qb->expr()->eq('m.meeting_date', $qb->createNamedParameter($meeting['date'])),
					$qb->expr()->lt('m.id', $qb->createNamedParameter($meeting['id'], IQueryBuilder::PARAM_INT))
				)
			))
			->orderBy('m.meeting_date', 'DESC')
			->addOrderBy('m.id', 'DESC');
		$result = [];
		foreach ($qb->executeQuery()->fetchAll() as $r) {
			$topId = (int)$r['top_id'];
			if (!array_key_exists($topId, $result)) {
				$result[$topId] = [
					'content' => (string)($r['content'] ?? ''),
					'ak' => (string)($r['ak'] ?? ''),
					'eventDate' => (string)($r['event_date'] ?? ''),
				];
			}
		}
		return $result;
	}

	public function createMeeting(string $title, string $date, string $attendees, string $writer, string $userId): array {
		$this->db->beginTransaction();
		try {
			$latest = $this->listMeetings()[0] ?? null;

			$qb = $this->db->getQueryBuilder();
			$qb->insert('prot_meetings')->values([
				'title' => $qb->createNamedParameter($title),
				'meeting_date' => $qb->createNamedParameter($date),
				'attendees' => $qb->createNamedParameter($attendees),
				'writer' => $qb->createNamedParameter($writer),
				'created_by' => $qb->createNamedParameter($userId),
				'created_at' => $qb->createNamedParameter(time(), IQueryBuilder::PARAM_INT),
			])->executeStatement();
			$id = $qb->getLastInsertId();

			// carry over all open TOPs from the latest Sitzung
			if ($latest !== null) {
				$prev = $this->getMeeting($latest['id']);
				$pos = 0;
				foreach ($prev['entries'] as $e) {
					if ($e['archived']) {
						continue;
					}
					$this->insertEntry($id, $e['topId'], $e['content'], $e['included'], $pos++, $userId, $e['ak'], $e['eventDate']);
				}
			}
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			throw $e;
		}
		return $this->getMeeting($id);
	}

	public function updateMeeting(int $id, array $data): void {
		$map = ['title' => 'title', 'date' => 'meeting_date', 'attendees' => 'attendees', 'writer' => 'writer'];
		$qb = $this->db->getQueryBuilder();
		$qb->update('prot_meetings');
		$any = false;
		foreach ($map as $key => $col) {
			if (array_key_exists($key, $data) && $data[$key] !== null) {
				$qb->set($col, $qb->createNamedParameter((string)$data[$key]));
				$any = true;
			}
		}
		if (!$any) {
			return;
		}
		$qb->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	public function deleteMeeting(int $id): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete('prot_entries')
			->where($qb->expr()->eq('meeting_id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
		$qb = $this->db->getQueryBuilder();
		$qb->delete('prot_meetings')
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
		$this->deleteOrphanTops();
	}

	// ---------- TOPs ----------

	public function listTops(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('id', 'title', 'archived')->from('prot_tops')->orderBy('title', 'ASC');
		return array_map(fn ($r) => [
			'id' => (int)$r['id'],
			'title' => (string)$r['title'],
			'archived' => (int)$r['archived'] === 1,
		], $qb->executeQuery()->fetchAll());
	}

	public function createTop(int $meetingId, string $title, string $userId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->insert('prot_tops')->values([
			'title' => $qb->createNamedParameter($title),
			'archived' => $qb->createNamedParameter(0, IQueryBuilder::PARAM_INT),
			'created_at' => $qb->createNamedParameter(time(), IQueryBuilder::PARAM_INT),
		])->executeStatement();
		$topId = $qb->getLastInsertId();
		$this->insertEntry($meetingId, $topId, '', true, $this->nextPosition($meetingId), $userId);
		return $this->getMeeting($meetingId);
	}

	public function updateTop(int $id, array $data): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update('prot_tops');
		$any = false;
		if (isset($data['title'])) {
			$qb->set('title', $qb->createNamedParameter((string)$data['title']));
			$any = true;
		}
		if (isset($data['reflection'])) {
			$qb->set('reflection', $qb->createNamedParameter((string)$data['reflection']));
			$any = true;
		}
		if (isset($data['archived'])) {
			$qb->set('archived', $qb->createNamedParameter($data['archived'] ? 1 : 0, IQueryBuilder::PARAM_INT));
			$any = true;
		}
		if (!$any) {
			return;
		}
		$qb->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	/**
	 * All closed TOPs with their latest state, newest first.
	 */
	public function listArchive(): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('t.id', 't.title', 't.reflection', 'e.content', 'e.ak', 'e.event_date', 'm.meeting_date')
			->selectAlias('m.id', 'meeting_id')
			->selectAlias('m.title', 'meeting_title')
			->from('prot_tops', 't')
			->innerJoin('t', 'prot_entries', 'e', $qb->expr()->eq('e.top_id', 't.id'))
			->innerJoin('e', 'prot_meetings', 'm', $qb->expr()->eq('e.meeting_id', 'm.id'))
			->where($qb->expr()->eq('t.archived', $qb->createNamedParameter(1, IQueryBuilder::PARAM_INT)))
			->orderBy('m.meeting_date', 'DESC')
			->addOrderBy('m.id', 'DESC');
		$result = [];
		foreach ($qb->executeQuery()->fetchAll() as $r) {
			$id = (int)$r['id'];
			if (!isset($result[$id])) {
				$result[$id] = [
					'id' => $id,
					'title' => (string)$r['title'],
					'reflection' => (string)($r['reflection'] ?? ''),
					'content' => (string)($r['content'] ?? ''),
					'ak' => (string)($r['ak'] ?? ''),
					'eventDate' => (string)($r['event_date'] ?? ''),
					'lastMeetingId' => (int)$r['meeting_id'],
					'lastMeetingDate' => (string)$r['meeting_date'],
					'lastMeetingTitle' => (string)$r['meeting_title'],
					'meetingCount' => 0,
				];
			}
			$result[$id]['meetingCount']++;
		}
		return array_values($result);
	}

	/** Removes a TOP completely, from every Sitzung. */
	public function deleteTop(int $topId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete('prot_entries')
			->where($qb->expr()->eq('top_id', $qb->createNamedParameter($topId, IQueryBuilder::PARAM_INT)))
			->executeStatement();
		$qb = $this->db->getQueryBuilder();
		$qb->delete('prot_tops')
			->where($qb->expr()->eq('id', $qb->createNamedParameter($topId, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	/** Empties the content of a TOP in every Sitzung; title, AK, Datum and Reflexion stay. */
	public function clearTopContent(int $topId, string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update('prot_entries')
			->set('content', $qb->createNamedParameter(''))
			->set('updated_by', $qb->createNamedParameter($userId))
			->set('updated_at', $qb->createNamedParameter(time(), IQueryBuilder::PARAM_INT))
			->where($qb->expr()->eq('top_id', $qb->createNamedParameter($topId, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	/** Every Sitzung a TOP appeared in, newest first. */
	public function topHistory(int $topId): array {
		$qb = $this->db->getQueryBuilder();
		$qb->select('e.content', 'e.ak', 'e.event_date', 'm.id', 'm.meeting_date', 'm.title')
			->from('prot_entries', 'e')
			->innerJoin('e', 'prot_meetings', 'm', $qb->expr()->eq('e.meeting_id', 'm.id'))
			->where($qb->expr()->eq('e.top_id', $qb->createNamedParameter($topId, IQueryBuilder::PARAM_INT)))
			->orderBy('m.meeting_date', 'DESC')
			->addOrderBy('m.id', 'DESC');
		return array_map(fn ($r) => [
			'meetingId' => (int)$r['id'],
			'meetingDate' => (string)$r['meeting_date'],
			'meetingTitle' => (string)$r['title'],
			'content' => (string)($r['content'] ?? ''),
			'ak' => (string)($r['ak'] ?? ''),
			'eventDate' => (string)($r['event_date'] ?? ''),
		], $qb->executeQuery()->fetchAll());
	}

	// ---------- entries ----------

	/**
	 * Adds an existing TOP to a Sitzung, starting from its latest known content.
	 */
	public function addEntry(int $meetingId, int $topId, string $userId): array {
		$meeting = $this->getMeeting($meetingId);
		foreach ($meeting['entries'] as $e) {
			if ($e['topId'] === $topId) {
				$this->updateTop($topId, ['archived' => false]);
				return $this->getMeeting($meetingId);
			}
		}
		$prev = $this->previousContents($meeting, [$topId])[$topId] ?? ['content' => '', 'ak' => '', 'eventDate' => ''];
		$this->insertEntry($meetingId, $topId, $prev['content'], true, $this->nextPosition($meetingId), $userId, $prev['ak'], $prev['eventDate']);
		$this->updateTop($topId, ['archived' => false]);
		return $this->getMeeting($meetingId);
	}

	public function updateEntry(int $id, array $data, string $userId): void {
		$qb = $this->db->getQueryBuilder();
		$qb->update('prot_entries')
			->set('updated_by', $qb->createNamedParameter($userId))
			->set('updated_at', $qb->createNamedParameter(time(), IQueryBuilder::PARAM_INT));
		if (array_key_exists('content', $data) && $data['content'] !== null) {
			$qb->set('content', $qb->createNamedParameter((string)$data['content']));
		}
		if (array_key_exists('ak', $data) && $data['ak'] !== null) {
			$qb->set('ak', $qb->createNamedParameter(mb_substr((string)$data['ak'], 0, 255)));
		}
		if (array_key_exists('eventDate', $data) && $data['eventDate'] !== null) {
			$qb->set('event_date', $qb->createNamedParameter(mb_substr((string)$data['eventDate'], 0, 255)));
		}
		if (array_key_exists('included', $data) && $data['included'] !== null) {
			$qb->set('included', $qb->createNamedParameter($data['included'] ? 1 : 0, IQueryBuilder::PARAM_INT));
		}
		$qb->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
	}

	public function getEntryTopId(int $id): ?int {
		$qb = $this->db->getQueryBuilder();
		$qb->select('top_id')->from('prot_entries')
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)));
		$v = $qb->executeQuery()->fetchOne();
		return $v === false ? null : (int)$v;
	}

	public function deleteEntry(int $id): void {
		$qb = $this->db->getQueryBuilder();
		$qb->delete('prot_entries')
			->where($qb->expr()->eq('id', $qb->createNamedParameter($id, IQueryBuilder::PARAM_INT)))
			->executeStatement();
		$this->deleteOrphanTops();
	}

	public function reorder(int $meetingId, array $entryIds): void {
		$this->db->beginTransaction();
		try {
			foreach (array_values($entryIds) as $pos => $entryId) {
				$qb = $this->db->getQueryBuilder();
				$qb->update('prot_entries')
					->set('position', $qb->createNamedParameter($pos, IQueryBuilder::PARAM_INT))
					->where($qb->expr()->eq('id', $qb->createNamedParameter((int)$entryId, IQueryBuilder::PARAM_INT)))
					->andWhere($qb->expr()->eq('meeting_id', $qb->createNamedParameter($meetingId, IQueryBuilder::PARAM_INT)))
					->executeStatement();
			}
			$this->db->commit();
		} catch (\Throwable $e) {
			$this->db->rollBack();
			throw $e;
		}
	}

	// ---------- helpers ----------

	private function insertEntry(int $meetingId, int $topId, string $content, bool $included, int $position, string $userId, string $ak = '', string $eventDate = ''): void {
		$qb = $this->db->getQueryBuilder();
		$qb->insert('prot_entries')->values([
			'meeting_id' => $qb->createNamedParameter($meetingId, IQueryBuilder::PARAM_INT),
			'top_id' => $qb->createNamedParameter($topId, IQueryBuilder::PARAM_INT),
			'content' => $qb->createNamedParameter($content),
			'ak' => $qb->createNamedParameter($ak),
			'event_date' => $qb->createNamedParameter($eventDate),
			'included' => $qb->createNamedParameter($included ? 1 : 0, IQueryBuilder::PARAM_INT),
			'position' => $qb->createNamedParameter($position, IQueryBuilder::PARAM_INT),
			'updated_by' => $qb->createNamedParameter($userId),
			'updated_at' => $qb->createNamedParameter(time(), IQueryBuilder::PARAM_INT),
		])->executeStatement();
	}

	private function nextPosition(int $meetingId): int {
		$qb = $this->db->getQueryBuilder();
		$qb->select($qb->func()->max('position'))->from('prot_entries')
			->where($qb->expr()->eq('meeting_id', $qb->createNamedParameter($meetingId, IQueryBuilder::PARAM_INT)));
		$max = $qb->executeQuery()->fetchOne();
		return $max === null || $max === false ? 0 : ((int)$max + 1);
	}

	/** TOPs that are in no Sitzung at all are removed. */
	private function deleteOrphanTops(): void {
		$sub = $this->db->getQueryBuilder();
		$sub->selectDistinct('top_id')->from('prot_entries');
		$used = array_map('intval', $sub->executeQuery()->fetchAll(\PDO::FETCH_COLUMN));

		$qb = $this->db->getQueryBuilder();
		$qb->select('id')->from('prot_tops');
		$all = array_map('intval', $qb->executeQuery()->fetchAll(\PDO::FETCH_COLUMN));

		$orphans = array_values(array_diff($all, $used));
		foreach (array_chunk($orphans, 500) as $chunk) {
			$qb = $this->db->getQueryBuilder();
			$qb->delete('prot_tops')
				->where($qb->expr()->in('id', $qb->createNamedParameter($chunk, IQueryBuilder::PARAM_INT_ARRAY)))
				->executeStatement();
		}
	}

	private function meetingRow(array $r): array {
		return [
			'id' => (int)$r['id'],
			'title' => (string)$r['title'],
			'date' => (string)$r['meeting_date'],
			'attendees' => (string)($r['attendees'] ?? ''),
			'writer' => (string)($r['writer'] ?? ''),
		];
	}
}
