<?php

declare(strict_types=1);

return [
	'routes' => [
		['name' => 'page#index', 'url' => '/', 'verb' => 'GET'],

		['name' => 'api#listMeetings', 'url' => '/api/meetings', 'verb' => 'GET'],
		['name' => 'api#createMeeting', 'url' => '/api/meetings', 'verb' => 'POST'],
		['name' => 'api#getMeeting', 'url' => '/api/meetings/{id}', 'verb' => 'GET'],
		['name' => 'api#updateMeeting', 'url' => '/api/meetings/{id}', 'verb' => 'PUT'],
		['name' => 'api#deleteMeeting', 'url' => '/api/meetings/{id}', 'verb' => 'DELETE'],
		['name' => 'api#createTop', 'url' => '/api/meetings/{id}/tops', 'verb' => 'POST'],
		['name' => 'api#addEntry', 'url' => '/api/meetings/{id}/entries', 'verb' => 'POST'],
		['name' => 'api#savePdf', 'url' => '/api/meetings/{id}/pdf', 'verb' => 'POST'],
		['name' => 'api#reorder', 'url' => '/api/meetings/{id}/order', 'verb' => 'PUT'],

		['name' => 'api#listTops', 'url' => '/api/tops', 'verb' => 'GET'],
		['name' => 'api#archive', 'url' => '/api/archive', 'verb' => 'GET'],
		['name' => 'api#topHistory', 'url' => '/api/tops/{id}/history', 'verb' => 'GET'],
		['name' => 'api#getSettings', 'url' => '/api/settings', 'verb' => 'GET'],
		['name' => 'api#setSettings', 'url' => '/api/settings', 'verb' => 'PUT'],
		['name' => 'api#deleteTop', 'url' => '/api/tops/{id}', 'verb' => 'DELETE'],
		['name' => 'api#clearTop', 'url' => '/api/tops/{id}/clear', 'verb' => 'POST'],
		['name' => 'api#updateTop', 'url' => '/api/tops/{id}', 'verb' => 'PUT'],

		['name' => 'api#updateEntry', 'url' => '/api/entries/{id}', 'verb' => 'PUT'],
		['name' => 'api#deleteEntry', 'url' => '/api/entries/{id}', 'verb' => 'DELETE'],
	],
];
