<?php

declare(strict_types=1);

namespace OCA\Protokoll\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

/** Adds a "Reflexion" text per TOP. */
class Version1200Date20261220190000 extends SimpleMigrationStep {
	public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
		/** @var ISchemaWrapper $schema */
		$schema = $schemaClosure();
		$t = $schema->getTable('prot_tops');
		if ($t->hasColumn('reflection')) {
			return null;
		}
		$t->addColumn('reflection', Types::TEXT, ['notnull' => false]);
		return $schema;
	}
}
