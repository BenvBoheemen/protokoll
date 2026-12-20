<?php

declare(strict_types=1);

namespace OCA\Protokoll\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version1000Date20261218000000 extends SimpleMigrationStep {
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();

		if (!$schema->hasTable('prot_meetings')) {
			$t = $schema->createTable('prot_meetings');
			$t->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true, 'unsigned' => true]);
			$t->addColumn('title', Types::STRING, ['notnull' => true, 'length' => 255, 'default' => '']);
			$t->addColumn('meeting_date', Types::STRING, ['notnull' => true, 'length' => 10, 'default' => '']);
			$t->addColumn('attendees', Types::TEXT, ['notnull' => false]);
			$t->addColumn('writer', Types::STRING, ['notnull' => false, 'length' => 255]);
			$t->addColumn('created_by', Types::STRING, ['notnull' => false, 'length' => 64]);
			$t->addColumn('created_at', Types::BIGINT, ['notnull' => true, 'default' => 0, 'unsigned' => true]);
			$t->setPrimaryKey(['id']);
			$t->addIndex(['meeting_date'], 'prot_meet_date_idx');
		}

		if (!$schema->hasTable('prot_tops')) {
			$t = $schema->createTable('prot_tops');
			$t->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true, 'unsigned' => true]);
			$t->addColumn('title', Types::STRING, ['notnull' => true, 'length' => 255, 'default' => '']);
			$t->addColumn('archived', Types::SMALLINT, ['notnull' => true, 'default' => 0]);
			$t->addColumn('created_at', Types::BIGINT, ['notnull' => true, 'default' => 0, 'unsigned' => true]);
			$t->setPrimaryKey(['id']);
		}

		if (!$schema->hasTable('prot_entries')) {
			$t = $schema->createTable('prot_entries');
			$t->addColumn('id', Types::BIGINT, ['autoincrement' => true, 'notnull' => true, 'unsigned' => true]);
			$t->addColumn('meeting_id', Types::BIGINT, ['notnull' => true, 'unsigned' => true]);
			$t->addColumn('top_id', Types::BIGINT, ['notnull' => true, 'unsigned' => true]);
			$t->addColumn('content', Types::TEXT, ['notnull' => false]);
			$t->addColumn('included', Types::SMALLINT, ['notnull' => true, 'default' => 1]);
			$t->addColumn('position', Types::INTEGER, ['notnull' => true, 'default' => 0]);
			$t->addColumn('updated_by', Types::STRING, ['notnull' => false, 'length' => 64]);
			$t->addColumn('updated_at', Types::BIGINT, ['notnull' => true, 'default' => 0, 'unsigned' => true]);
			$t->setPrimaryKey(['id']);
			$t->addUniqueIndex(['meeting_id', 'top_id'], 'prot_entry_uniq');
			$t->addIndex(['top_id'], 'prot_entry_top_idx');
		}

		return $schema;
	}
}
