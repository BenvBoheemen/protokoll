<?php

declare(strict_types=1);

namespace OCA\Protokoll\Controller;

use OCA\Protokoll\AppInfo\Application;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\IRequest;
use OCP\Util;

class PageController extends Controller {
	public function __construct(IRequest $request) {
		parent::__construct(Application::APP_ID, $request);
	}

	/**
	 * @NoAdminRequired
	 * @NoCSRFRequired
	 */
	#[NoAdminRequired]
	#[NoCSRFRequired]
	public function index(): TemplateResponse {
		Util::addStyle(Application::APP_ID, 'style');
		Util::addScript(Application::APP_ID, 'jspdf.umd.min');
		Util::addScript(Application::APP_ID, 'protokoll-main');
		return new TemplateResponse(Application::APP_ID, 'main');
	}
}
