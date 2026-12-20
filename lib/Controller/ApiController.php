<?php

declare(strict_types=1);

namespace OCA\Protokoll\Controller;

use OCA\Protokoll\AppInfo\Application;
use OCA\Protokoll\Service\ExportService;
use OCA\Protokoll\Service\ProtokollService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\JSONResponse;
use OCP\IRequest;
use OCP\IUserSession;

/**
 * JSON API used by the frontend. Every logged-in user may read and write.
 */
class ApiController extends Controller {
	public function __construct(
		IRequest $request,
		private ProtokollService $service,
		private ExportService $export,
		private IUserSession $userSession,
	) {
		parent::__construct(Application::APP_ID, $request);
	}

	private function uid(): string {
		$user = $this->userSession->getUser();
		return $user ? $user->getUID() : '';
	}

	private function notFound(): JSONResponse {
		return new JSONResponse(['message' => 'Nicht gefunden'], Http::STATUS_NOT_FOUND);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function listMeetings(): JSONResponse {
		$user = $this->userSession->getUser();
		return new JSONResponse([
			'meetings' => $this->service->listMeetings(),
			'currentUser' => $user ? $user->getDisplayName() : '',
		]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function createMeeting(string $title = '', string $date = '', string $attendees = '', string $writer = ''): JSONResponse {
		if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
			$date = date('Y-m-d');
		}
		return new JSONResponse($this->service->createMeeting(trim($title), $date, $attendees, $writer, $this->uid()));
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function getMeeting(int $id): JSONResponse {
		$m = $this->service->getMeeting($id);
		return $m === null ? $this->notFound() : new JSONResponse($m);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function updateMeeting(int $id, ?string $title = null, ?string $date = null, ?string $attendees = null, ?string $writer = null): JSONResponse {
		if ($this->service->getMeetingRow($id) === null) {
			return $this->notFound();
		}
		if ($date !== null && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
			$date = null;
		}
		$this->service->updateMeeting($id, ['title' => $title, 'date' => $date, 'attendees' => $attendees, 'writer' => $writer]);
		return new JSONResponse($this->service->getMeeting($id));
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function deleteMeeting(int $id): JSONResponse {
		$this->service->deleteMeeting($id);
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function createTop(int $id, string $title = ''): JSONResponse {
		if ($this->service->getMeetingRow($id) === null) {
			return $this->notFound();
		}
		$title = trim($title) === '' ? 'Neuer TOP' : trim($title);
		return new JSONResponse($this->service->createTop($id, $title, $this->uid()));
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function addEntry(int $id, int $topId): JSONResponse {
		if ($this->service->getMeetingRow($id) === null) {
			return $this->notFound();
		}
		return new JSONResponse($this->service->addEntry($id, $topId, $this->uid()));
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function reorder(int $id, array $entryIds = []): JSONResponse {
		$this->service->reorder($id, $entryIds);
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function listTops(): JSONResponse {
		return new JSONResponse(['tops' => $this->service->listTops()]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function updateTop(int $id, ?string $title = null, ?bool $archived = null, ?string $reflection = null): JSONResponse {
		$this->service->updateTop($id, ['title' => $title, 'archived' => $archived, 'reflection' => $reflection]);
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function updateEntry(int $id, ?string $content = null, ?bool $included = null, ?string $ak = null, ?string $eventDate = null): JSONResponse {
		if ($this->service->getEntryTopId($id) === null) {
			return $this->notFound();
		}
		$this->service->updateEntry($id, ['content' => $content, 'included' => $included, 'ak' => $ak, 'eventDate' => $eventDate], $this->uid());
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function deleteEntry(int $id): JSONResponse {
		$this->service->deleteEntry($id);
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function archive(): JSONResponse {
		return new JSONResponse(['tops' => $this->service->listArchive()]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function topHistory(int $id): JSONResponse {
		return new JSONResponse(['history' => $this->service->topHistory($id)]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function deleteTop(int $id): JSONResponse {
		$this->service->deleteTop($id);
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function clearTop(int $id): JSONResponse {
		$this->service->clearTopContent($id, $this->uid());
		return new JSONResponse(['ok' => true]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function getSettings(): JSONResponse {
		return new JSONResponse(['folder' => '/' . $this->export->getFolder($this->uid())]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function setSettings(string $folder = ''): JSONResponse {
		return new JSONResponse(['folder' => '/' . $this->export->setFolder($this->uid(), $folder)]);
	}

	/** @NoAdminRequired */
	#[NoAdminRequired]
	public function savePdf(int $id, string $name = '', string $data = ''): JSONResponse {
		if ($this->service->getMeetingRow($id) === null) {
			return $this->notFound();
		}
		$pdf = base64_decode($data, true);
		if ($pdf === false || strncmp($pdf, '%PDF-', 5) !== 0) {
			return new JSONResponse(['message' => 'Ungültige PDF-Datei'], Http::STATUS_BAD_REQUEST);
		}
		try {
			return new JSONResponse($this->export->savePdf($this->uid(), $name, $pdf));
		} catch (\Throwable $e) {
			return new JSONResponse(['message' => 'Speichern fehlgeschlagen: ' . $e->getMessage()], Http::STATUS_INTERNAL_SERVER_ERROR);
		}
	}
}
