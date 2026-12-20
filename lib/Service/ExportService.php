<?php

declare(strict_types=1);

namespace OCA\Protokoll\Service;

use OCA\Protokoll\AppInfo\Application;
use OCP\Files\Folder;
use OCP\Files\File;
use OCP\Files\IRootFolder;
use OCP\IConfig;

/**
 * Stores exported PDFs in the user's Nextcloud files and keeps the target folder setting.
 */
class ExportService {
	public const DEFAULT_FOLDER = 'Protokolle';

	public function __construct(
		private IRootFolder $rootFolder,
		private IConfig $config,
	) {
	}

	public function getFolder(string $userId): string {
		$default = $this->config->getAppValue(Application::APP_ID, 'default_folder', self::DEFAULT_FOLDER);
		$value = $this->config->getUserValue($userId, Application::APP_ID, 'folder', $default);
		return $this->normalize($value) ?: self::DEFAULT_FOLDER;
	}

	public function setFolder(string $userId, string $folder): string {
		$folder = $this->normalize($folder) ?: self::DEFAULT_FOLDER;
		$this->config->setUserValue($userId, Application::APP_ID, 'folder', $folder);
		return $folder;
	}

	/** Removes leading/trailing slashes and any ".." parts. */
	public function normalize(string $path): string {
		$parts = array_filter(
			explode('/', str_replace('\\', '/', $path)),
			fn ($p) => $p !== '' && $p !== '.' && $p !== '..'
		);
		return implode('/', $parts);
	}

	public function safeFileName(string $name): string {
		$name = preg_replace('/[\\\\\/:*?"<>|\x00-\x1F]+/u', ' ', $name) ?? '';
		$name = trim(preg_replace('/\s+/u', ' ', $name) ?? '');
		$name = trim($name, '. ');
		if ($name === '') {
			$name = 'Protokoll';
		}
		return mb_substr($name, 0, 200) . '.pdf';
	}

	/**
	 * @return array{fileId:int, path:string, name:string, folder:string}
	 */
	public function savePdf(string $userId, string $baseName, string $content): array {
		$userFolder = $this->rootFolder->getUserFolder($userId);
		$folderPath = $this->getFolder($userId);

		$folder = $userFolder;
		foreach (explode('/', $folderPath) as $part) {
			if ($folder->nodeExists($part)) {
				$node = $folder->get($part);
				if (!($node instanceof Folder)) {
					throw new \RuntimeException('„' . $part . '“ ist kein Ordner');
				}
				$folder = $node;
			} else {
				$folder = $folder->newFolder($part);
			}
		}

		$name = $this->safeFileName($baseName);
		if ($folder->nodeExists($name)) {
			$file = $folder->get($name);
			if (!($file instanceof File)) {
				throw new \RuntimeException('„' . $name . '“ existiert bereits als Ordner');
			}
			$file->putContent($content); // older version stays in the file versions
		} else {
			$file = $folder->newFile($name, $content);
		}

		return [
			'fileId' => (int)$file->getId(),
			'path' => '/' . $folderPath . '/' . $name,
			'name' => $name,
			'folder' => '/' . $folderPath,
		];
	}
}
