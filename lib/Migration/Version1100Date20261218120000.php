<?php

declare(strict_types=1);

namespace OCA\Protokoll\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

/** Adds optional "AK" and "Datum" per TOP entry. */
class Version1100Date20261218120000 extends SimpleMigrationStep {
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$t = $schema->getTable('prot_entries');
		$changed = false;
		if (!$t->hasColumn('ak')) {
			$t->addColumn('ak', Types::STRING, ['notnull' => false, 'length' => 255]);
			$changed = true;
		}
		if (!$t->hasColumn('event_date')) {
			$t->addColumn('event_date', Types::STRING, ['notnull' => false, 'length' => 255]);
			$changed = true;
		}
		return $changed ? $schema : null;
	}
}
