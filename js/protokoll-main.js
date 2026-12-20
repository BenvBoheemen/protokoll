/**
 * Protokoll – Nextcloud app frontend (plain JavaScript, no build step).
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
(function () {
	'use strict'

	// ------------------------------------------------------------------
	// Language: follows the Nextcloud user language (German, otherwise English)
	// ------------------------------------------------------------------

	function ncLanguage() {
		try { if (window.OC && typeof window.OC.getLanguage === 'function') return window.OC.getLanguage() || '' } catch (e) { /* ignore */ }
		return document.documentElement.getAttribute('lang') || ''
	}
	const LANG = /^de/i.test(ncLanguage()) ? 'de' : 'en'

	/* German source text -> English */
	const EN = {
		'Fehler {status}': 'Error {status}',
		'Fehler: {msg}': 'Error: {msg}',
		'Nicht gefunden': 'Not found',
		'Ungültige PDF-Datei': 'Invalid PDF file',
		'+ Neue Sitzung': '+ New meeting',
		'Noch keine Sitzungen': 'No meetings yet',
		'Protokoll': 'Minutes',
		'🗄 Archiv': '🗄 Archive',
		'⚙ App-Einstellungen': '⚙ App settings',
		'Protokoll der Leiterrunde': 'Meeting minutes',
		'Namen, durch Komma getrennt': 'Names, separated by commas',
		'Neue Sitzung': 'New meeting',
		'Titel': 'Title',
		'Datum': 'Date',
		'Anwesend': 'Present',
		'Protokollant': 'Minute taker',
		'Alle offenen TOPs aus der Sitzung vom {date} werden übernommen. Was du danach änderst, wird rot markiert.': 'All open items from the meeting on {date} are carried over. Anything you change afterwards is marked red.',
		'Das ist die erste Sitzung. Lege danach die TOPs an.': 'This is the first meeting. Add the agenda items afterwards.',
		'Sitzung anlegen': 'Create meeting',
		'Gespeichert': 'Saved',
		'Früheren TOP wieder aufnehmen …': 'Bring back an earlier item …',
		'abgeschlossen': 'closed',
		'+ TOP hinzufügen': '+ Add item',
		'Gelöschte Zeilen zeigen': 'Show deleted lines',
		'PDF im eingestellten Nextcloud-Ordner speichern': 'Save the PDF in the configured Nextcloud folder',
		'In Nextcloud speichern': 'Save to Nextcloud',
		'Rot = neu oder geändert seit der Sitzung vom {date}.': 'Red = new or changed since the meeting on {date}.',
		'Rot = neu (erste Sitzung).': 'Red = new (first meeting).',
		'Nur TOPs mit Haken bei „Druck“ kommen ins exportierte Protokoll.': 'Only items ticked under “Print” go into the exported minutes.',
		'Top': 'Item',
		'Inhalte': 'Content',
		'Druck': 'Print',
		'Noch keine TOPs. Lege mit „+ TOP hinzufügen“ den ersten an.': 'No items yet. Use “+ Add item” to create the first one.',
		'Sitzung löschen': 'Delete meeting',
		'Klicken zum Bearbeiten': 'Click to edit',
		'Inhalt eingeben …': 'Enter content …',
		'Ins Protokoll übernehmen': 'Include in the minutes',
		'TOP „{title}“ aus dieser Sitzung entfernen?\nIn früheren Sitzungen bleibt er erhalten.': 'Remove item “{title}” from this meeting?\nIt stays in earlier meetings.',
		'neu': 'new',
		'Wird nicht in die nächste Sitzung übernommen': 'Will not be carried over to the next meeting',
		'Nach oben': 'Move up',
		'Nach unten': 'Move down',
		'Wieder öffnen': 'Reopen',
		'TOP abschließen (nicht in nächste Sitzung übernehmen)': 'Close item (do not carry over to the next meeting)',
		'Aus dieser Sitzung entfernen': 'Remove from this meeting',
		'optional': 'optional',
		'AK': 'Team',
		'Exportieren ▾': 'Export ▾',
		'Herunterladen als {ext}': 'Download as {ext}',
		'Titel des neuen TOPs:': 'Title of the new item:',
		'Neuer TOP': 'New item',
		'Sitzung vom {date} wirklich löschen? Das kann nicht rückgängig gemacht werden.': 'Really delete the meeting on {date}? This cannot be undone.',
		'PDF-Bibliothek nicht geladen': 'PDF library not loaded',
		'Rot markiert: neu oder geändert seit der Sitzung vom {date}': 'Marked red: new or changed since the meeting on {date}',
		'Rot markiert: neue Inhalte': 'Marked red: new content',
		'Keine TOPs für den Druck ausgewählt.': 'No items selected for printing.',
		'Seite {i} von {n}': 'Page {i} of {n}',
		'PDF wird erstellt …': 'Creating PDF …',
		'Stattdessen herunterladen': 'Download instead',
		'✓ PDF gespeichert in ': '✓ PDF saved to ',
		'In Dateien öffnen': 'Open in Files',
		'Speichern in Nextcloud fehlgeschlagen: {msg}': 'Saving to Nextcloud failed: {msg}',
		'Reflexion': 'Reflection',
		'+ Reflexion': '+ Reflection',
		'Wie ist es gelaufen? Was nehmen wir mit?': 'How did it go? What do we take away?',
		'Archiv': 'Archive',
		'Alle abgeschlossenen TOPs mit ihrem letzten Stand.': 'All closed items with their latest state.',
		'Suchen in Titel, Inhalt, AK, Datum, Reflexion …': 'Search title, content, team, date, reflection …',
		'Verlauf anzeigen': 'Show history',
		'Verlauf ausblenden': 'Hide history',
		'Zuletzt in der Sitzung vom {date} · in {n} Sitzungen': 'Last in the meeting on {date} · in {n} meetings',
		'Zuletzt in der Sitzung vom {date} · in 1 Sitzung': 'Last in the meeting on {date} · in 1 meeting',
		'Sitzung öffnen': 'Open meeting',
		'Wieder aufnehmen (Sitzung {date})': 'Bring back (meeting {date})',
		'Inhalt löschen': 'Delete content',
		'TOP löschen': 'Delete item',
		'Inhalt von „{title}“ in allen Sitzungen löschen?\nTitel, AK, Datum und Reflexion bleiben erhalten. Das kann nicht rückgängig gemacht werden.': 'Delete the content of “{title}” in all meetings?\nTitle, team, date and reflection are kept. This cannot be undone.',
		'TOP „{title}“ komplett löschen?\nEr verschwindet aus allen Sitzungen, auch aus früheren Protokollen. Das kann nicht rückgängig gemacht werden.': 'Delete item “{title}” completely?\nIt disappears from all meetings, including earlier minutes. This cannot be undone.',
		'Keine Treffer.': 'No results.',
		'Noch keine abgeschlossenen TOPs. Schließe einen TOP in einer Sitzung mit ✓ ab, dann erscheint er hier.': 'No closed items yet. Close an item in a meeting with ✓ and it will appear here.',
		'(Inhalt gelöscht)': '(content deleted)',
		'App-Einstellungen': 'App settings',
		'Ordner für gespeicherte PDFs': 'Folder for saved PDFs',
		'Pfad in deinen Nextcloud-Dateien, z. B. /Protokolle oder /Leiterrunde/Protokolle. Der Ordner wird bei Bedarf angelegt. Liegt der Ordner in einem geteilten Ordner, sehen alle Mitglieder die PDFs.': 'Path in your Nextcloud files, e.g. /Minutes or /Team/Minutes. The folder is created if needed. If it is inside a shared folder, all members see the PDFs.',
		'Dateiname: ': 'File name: ',
		'Datum Titel - Protokollant.pdf': 'Date Title - Minute taker.pdf',
		', z. B. ': ', e.g. ',
		'Die Sprache richtet sich nach deiner Nextcloud-Einstellung (Deutsch, sonst Englisch).': 'The language follows your Nextcloud setting (German, otherwise English).',
		'Speichern': 'Save',
		'Konnte nicht laden: {msg}': 'Could not load: {msg}',
	}

	function T(text, vars) {
		let out = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN, text) ? EN[text] : text
		if (vars) for (const [k, v] of Object.entries(vars)) out = out.split('{' + k + '}').join(String(v))
		return out
	}

	// ------------------------------------------------------------------
	// Basics
	// ------------------------------------------------------------------

	const state = {
		meetings: [],
		currentUser: '',
		meeting: null, // full meeting incl. entries
		allTops: [],
		showRemoved: false,
		view: 'meeting', // meeting | new | archive | settings
		archive: [],
		archiveQuery: '',
		reflectOpen: new Set(), // TOP ids with an open (empty) reflection box
		editing: null, // entry id currently in edit mode
	}

	function url(path) {
		return window.OC.generateUrl('/apps/protokoll/api' + path)
	}

	function requestToken() {
		return (window.OC && window.OC.requestToken) || document.head.dataset.requesttoken || ''
	}

	async function api(method, path, body) {
		const res = await fetch(url(path), {
			method,
			headers: {
				'Content-Type': 'application/json',
				Accept: 'application/json',
				requesttoken: requestToken(),
				'OCS-APIREQUEST': 'true',
			},
			credentials: 'same-origin',
			body: body === undefined ? undefined : JSON.stringify(body),
		})
		if (!res.ok) {
			let msg = T('Fehler {status}', { status: res.status })
			try { msg = T((await res.json()).message || msg) } catch (e) { /* ignore */ }
			throw new Error(msg)
		}
		return res.json()
	}

	function el(tag, attrs, ...children) {
		const node = document.createElement(tag)
		for (const [k, v] of Object.entries(attrs || {})) {
			if (v === undefined || v === null || v === false) continue
			if (k === 'class') node.className = v
			else if (k.startsWith('on')) node.addEventListener(k.slice(2), v)
			else if (k === 'value') node.value = v
			else if (k === 'checked') node.checked = !!v
			else node.setAttribute(k, v === true ? '' : v)
		}
		for (const c of children.flat(Infinity)) {
			if (c === null || c === undefined || c === false) continue
			node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c)
		}
		return node
	}

	function formatDate(iso) {
		const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '')
		if (!m) return iso || ''
		if (LANG === 'de') return `${m[3]}.${m[2]}.${m[1]}`
		const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
		return `${parseInt(m[3], 10)} ${months[parseInt(m[2], 10) - 1]} ${m[1]}`
	}

	function today() {
		const d = new Date()
		const p = (n) => String(n).padStart(2, '0')
		return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
	}

	let statusTimer = null
	function setStatus(text, isError) {
		const s = document.getElementById('protokoll-status')
		if (!s) return
		s.textContent = text
		s.classList.toggle('error', !!isError)
		clearTimeout(statusTimer)
		if (!isError && text) statusTimer = setTimeout(() => { s.textContent = '' }, 2500)
	}

	function fail(e) {
		console.error(e)
		setStatus(T('Fehler: {msg}', { msg: e.message }), true)
	}

	// ------------------------------------------------------------------
	// Line diff: which lines are new compared to the previous Sitzung
	// ------------------------------------------------------------------

	function splitLines(text) {
		return (text || '').replace(/\r\n?/g, '\n').split('\n')
	}

	/**
	 * Returns [{type: 'same'|'add'|'del', text}] in display order.
	 * previous === null means the TOP is new: every line counts as added.
	 */
	function diffLines(previous, current) {
		const b = splitLines(current)
		if (previous === null || previous === undefined) {
			return b.map((text) => ({ type: 'add', text }))
		}
		const a = splitLines(previous)
		const n = a.length
		const m = b.length
		const norm = (s) => s.trim()
		const lcs = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1))
		for (let i = n - 1; i >= 0; i--) {
			for (let j = m - 1; j >= 0; j--) {
				lcs[i][j] = norm(a[i]) === norm(b[j]) ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1])
			}
		}
		const out = []
		let i = 0
		let j = 0
		while (i < n && j < m) {
			if (norm(a[i]) === norm(b[j])) { out.push({ type: 'same', text: b[j] }); i++; j++ } else if (lcs[i + 1][j] >= lcs[i][j + 1]) { out.push({ type: 'del', text: a[i] }); i++ } else { out.push({ type: 'add', text: b[j] }); j++ }
		}
		while (i < n) out.push({ type: 'del', text: a[i++] })
		while (j < m) out.push({ type: 'add', text: b[j++] })
		// empty lines are never highlighted, removed empty lines never shown
		return out
			.filter((l) => !(l.type === 'del' && l.text.trim() === ''))
			.map((l) => (l.type === 'add' && l.text.trim() === '' ? { type: 'same', text: l.text } : l))
	}

	/** Lines for export (no removed lines), trailing empty lines trimmed. */
	function exportLines(entry) {
		const lines = diffLines(entry.previous, entry.content).filter((l) => l.type !== 'del')
		while (lines.length && lines[lines.length - 1].text.trim() === '') lines.pop()
		return lines
	}

	/** AK / Datum of a TOP; changed = differs from the previous Sitzung. */
	function metaItems(entry) {
		const items = [[T('AK'), 'ak', 'previousAk'], [T('Datum'), 'eventDate', 'previousEventDate']]
		return items.map(([label, key, prevKey]) => ({
			label,
			key,
			text: entry[key] || '',
			changed: (entry[key] || '').trim() !== '' && (entry[prevKey] === null || entry[prevKey] === undefined || (entry[prevKey] || '').trim() !== (entry[key] || '').trim()),
		}))
	}

	function isNewTop(entry) {
		return entry.previous === null || entry.previous === undefined
	}

	// ------------------------------------------------------------------
	// Navigation (list of Sitzungen)
	// ------------------------------------------------------------------

	function renderNav() {
		const nav = document.getElementById('protokoll-nav')
		nav.replaceChildren(
			el('button', { class: 'primary protokoll-new', onclick: showNewMeetingForm }, T('+ Neue Sitzung')),
			el('ul', { class: 'protokoll-meetings' },
				state.meetings.length === 0
					? el('li', { class: 'empty' }, T('Noch keine Sitzungen'))
					: state.meetings.map((m) => el('li', { class: state.meeting && state.meeting.id === m.id ? 'active' : '' },
						el('a', { href: '#' + m.id, onclick: (ev) => { ev.preventDefault(); openMeeting(m.id) } },
							el('span', { class: 'date' }, formatDate(m.date)),
							el('span', { class: 'title' }, m.title || T('Protokoll')),
						),
						el('button', {
							class: 'meeting-delete',
							type: 'button',
							title: T('Sitzung löschen'),
							'aria-label': T('Sitzung löschen'),
							onclick: (ev) => { ev.stopPropagation(); deleteMeeting(m) },
						}, trashIcon()),
					)),
			),
			el('ul', { class: 'protokoll-navfoot' },
				el('li', { class: state.view === 'archive' ? 'active' : '' },
					el('a', { href: '#archiv', onclick: (ev) => { ev.preventDefault(); showArchive() } }, T('🗄 Archiv'))),
				el('li', { class: state.view === 'settings' ? 'active' : '' },
					el('a', { href: '#einstellungen', onclick: (ev) => { ev.preventDefault(); showSettings() } }, T('⚙ App-Einstellungen'))),
			),
		)
	}

	/** Simple flat grey trash can (Material Design "delete" outline). */
	function trashIcon() {
		const NS = 'http://www.w3.org/2000/svg'
		const svg = document.createElementNS(NS, 'svg')
		svg.setAttribute('viewBox', '0 0 24 24')
		svg.setAttribute('width', '18')
		svg.setAttribute('height', '18')
		svg.setAttribute('aria-hidden', 'true')
		const path = document.createElementNS(NS, 'path')
		path.setAttribute('fill', 'currentColor')
		path.setAttribute('d', 'M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3H9zM7 6h10v13H7V6zm2 2v9h2V8H9zm4 0v9h2V8h-2z')
		svg.appendChild(path)
		return svg
	}

	async function loadMeetings() {
		const data = await api('GET', '/meetings')
		state.meetings = data.meetings
		state.currentUser = data.currentUser
		renderNav()
	}

	// ------------------------------------------------------------------
	// New Sitzung
	// ------------------------------------------------------------------

	function showNewMeetingForm() {
		state.meeting = null
		state.view = 'new'
		history.replaceState(null, '', '#')
		renderNav()
		const last = state.meetings[0]
		const title = el('input', { type: 'text', value: last ? last.title : T('Protokoll der Leiterrunde') })
		const date = el('input', { type: 'date', value: today() })
		const attendees = el('textarea', { rows: 2, placeholder: T('Namen, durch Komma getrennt'), value: last ? (last.attendees || '') : '' })
		const writer = el('input', { type: 'text', value: state.currentUser })
		const create = async (ev) => {
			ev.preventDefault()
			try {
				const m = await api('POST', '/meetings', { title: title.value, date: date.value, attendees: attendees.value, writer: writer.value })
				await loadMeetings()
				showMeeting(m)
			} catch (e) { fail(e) }
		}
		document.getElementById('protokoll-content').replaceChildren(
			el('form', { class: 'protokoll-newform', onsubmit: create },
				el('h2', {}, T('Neue Sitzung')),
				el('label', {}, T('Titel'), title),
				el('label', {}, T('Datum'), date),
				el('label', {}, T('Anwesend'), attendees),
				el('label', {}, T('Protokollant'), writer),
				el('p', { class: 'hint' }, last
					? T('Alle offenen TOPs aus der Sitzung vom {date} werden übernommen. Was du danach änderst, wird rot markiert.', { date: formatDate(last.date) })
					: T('Das ist die erste Sitzung. Lege danach die TOPs an.')),
				el('button', { type: 'submit', class: 'primary' }, T('Sitzung anlegen')),
				el('p', { id: 'protokoll-status', class: 'status' }),
			),
		)
		title.focus()
	}

	// ------------------------------------------------------------------
	// Sitzung view
	// ------------------------------------------------------------------

	async function openMeeting(id) {
		try {
			const m = await api('GET', '/meetings/' + id)
			showMeeting(m)
		} catch (e) { fail(e) }
	}

	async function showMeeting(m) {
		state.meeting = m
		state.view = 'meeting'
		state.editing = null
		history.replaceState(null, '', '#' + m.id)
		renderNav()
		try { state.allTops = (await api('GET', '/tops')).tops } catch (e) { state.allTops = [] }
		renderMeeting()
	}

	function previousMeetingOf(m) {
		const idx = state.meetings.findIndex((x) => x.id === m.id)
		return idx >= 0 ? state.meetings[idx + 1] : undefined
	}

	function headerField(label, key, type) {
		const m = state.meeting
		const input = type === 'textarea'
			? el('textarea', { rows: 2, value: m[key] })
			: el('input', { type: type || 'text', value: m[key] })
		input.addEventListener('change', async () => {
			try {
				const updated = await api('PUT', '/meetings/' + m.id, { [key]: input.value })
				Object.assign(state.meeting, { title: updated.title, date: updated.date, attendees: updated.attendees, writer: updated.writer })
				if (key === 'title' || key === 'date') await loadMeetings()
				setStatus('Gespeichert')
			} catch (e) { fail(e) }
		})
		return el('label', { class: 'field field-' + key }, el('span', {}, label), input)
	}

	function renderMeeting() {
		const m = state.meeting
		const prev = previousMeetingOf(m)
		const inMeeting = new Set(m.entries.map((e) => e.topId))
		const otherTops = state.allTops.filter((t) => !inMeeting.has(t.id))

		const addSelect = otherTops.length
			? el('select', {
				onchange: async (ev) => {
					const topId = parseInt(ev.target.value, 10)
					if (!topId) return
					try { showMeeting(await api('POST', `/meetings/${m.id}/entries`, { topId })) } catch (e) { fail(e) }
				},
			},
			el('option', { value: '' }, T('Früheren TOP wieder aufnehmen …')),
			otherTops.map((t) => el('option', { value: t.id }, t.title + (t.archived ? ' (' + T('abgeschlossen') + ')' : ''))))
			: null

		const content = document.getElementById('protokoll-content')
		content.replaceChildren(
			el('div', { class: 'protokoll-sheet' },
				el('div', { class: 'protokoll-head' },
					headerField(T('Titel'), 'title'),
					headerField(T('Datum'), 'date', 'date'),
					headerField(T('Anwesend'), 'attendees', 'textarea'),
					headerField(T('Protokollant'), 'writer'),
				),
				el('div', { class: 'protokoll-toolbar' },
					el('button', { onclick: addTop }, T('+ TOP hinzufügen')),
					addSelect,
					el('label', { class: 'toggle' },
						el('input', { type: 'checkbox', checked: state.showRemoved, onchange: (ev) => { state.showRemoved = ev.target.checked; renderMeeting() } }),
						' ' + T('Gelöschte Zeilen zeigen')),
					el('span', { class: 'spacer' }),
					el('button', { class: 'primary', onclick: exportPdf, title: T('PDF im eingestellten Nextcloud-Ordner speichern') }, T('In Nextcloud speichern')),
					exportMenu(),
				),
				el('div', { id: 'protokoll-saved', class: 'saved-box' }),
				el('p', { class: 'hint' },
					prev ? T('Rot = neu oder geändert seit der Sitzung vom {date}.', { date: formatDate(prev.date) }) : T('Rot = neu (erste Sitzung).'),
					' ' + T('Nur TOPs mit Haken bei „Druck“ kommen ins exportierte Protokoll.')),
				el('table', { class: 'protokoll-table' },
					el('thead', {}, el('tr', {},
						el('th', { class: 'col-nr' }, T('Top')),
						el('th', {}, T('Inhalte')),
						el('th', { class: 'col-print' }, T('Druck')),
						el('th', { class: 'col-actions' }, ''),
					)),
					el('tbody', {}, m.entries.length
						? m.entries.map((e, i) => renderEntry(e, i))
						: el('tr', {}, el('td', { colspan: 4, class: 'empty' }, T('Noch keine TOPs. Lege mit „+ TOP hinzufügen“ den ersten an.')))),
				),
				el('div', { class: 'protokoll-footer' },
					el('span', { id: 'protokoll-status', class: 'status' }),
					el('button', { class: 'danger', onclick: deleteMeeting }, T('Sitzung löschen')),
				),
			),
		)
	}

	function renderContent(entry) {
		const lines = diffLines(entry.previous, entry.content)
		const box = el('div', { class: 'content-view', tabindex: 0, title: T('Klicken zum Bearbeiten') })
		let any = false
		for (const l of lines) {
			if (l.type === 'del' && !state.showRemoved) continue
			any = true
			box.appendChild(el('div', { class: 'line line-' + l.type }, l.text === '' ? '\u00a0' : l.text))
		}
		if (!any || entry.content.trim() === '') {
			box.replaceChildren(el('div', { class: 'placeholder' }, T('Inhalt eingeben …')))
		}
		return box
	}

	function renderEntry(entry, index) {
		const m = state.meeting
		const editing = state.editing === entry.id
		const row = el('tr', { class: 'entry' + (entry.included ? '' : ' not-included') + (entry.archived ? ' archived' : '') })

		const title = el('input', { type: 'text', class: 'top-title' + (isNewTop(entry) ? ' is-new' : ''), value: entry.title })
		title.addEventListener('change', async () => {
			try {
				await api('PUT', '/tops/' + entry.topId, { title: title.value })
				entry.title = title.value
				setStatus('Gespeichert')
			} catch (e) { fail(e) }
		})

		let body
		if (editing) {
			body = el('textarea', { class: 'content-edit', value: entry.content, rows: Math.max(4, splitLines(entry.content).length + 1) })
			let timer = null
			const save = async () => {
				clearTimeout(timer)
				if (body.value === entry.content) return
				entry.content = body.value
				try {
					await api('PUT', '/entries/' + entry.id, { content: entry.content })
					setStatus('Gespeichert')
				} catch (e) { fail(e) }
			}
			body.addEventListener('input', () => {
				body.rows = Math.max(4, splitLines(body.value).length + 1)
				clearTimeout(timer)
				timer = setTimeout(save, 1000)
			})
			body.addEventListener('blur', async () => {
				await save()
				if (state.editing === entry.id) {
					state.editing = null
					renderMeeting()
				}
			})
			setTimeout(() => body.focus(), 0)
		} else {
			body = renderContent(entry)
			const startEdit = () => { state.editing = entry.id; renderMeeting() }
			body.addEventListener('click', startEdit)
			body.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); startEdit() } })
		}

		const include = el('input', {
			type: 'checkbox',
			checked: entry.included,
			title: T('Ins Protokoll übernehmen'),
			onchange: async (ev) => {
				entry.included = ev.target.checked
				row.classList.toggle('not-included', !entry.included)
				try { await api('PUT', '/entries/' + entry.id, { included: entry.included }); setStatus('Gespeichert') } catch (e) { fail(e) }
			},
		})

		const move = async (delta) => {
			const list = m.entries
			const j = index + delta
			if (j < 0 || j >= list.length) return
			;[list[index], list[j]] = [list[j], list[index]]
			renderMeeting()
			try { await api('PUT', `/meetings/${m.id}/order`, { entryIds: list.map((x) => x.id) }) } catch (e) { fail(e) }
		}

		const toggleArchive = async () => {
			try {
				await api('PUT', '/tops/' + entry.topId, { archived: !entry.archived })
				entry.archived = !entry.archived
				renderMeeting()
			} catch (e) { fail(e) }
		}

		const remove = async () => {
			if (!window.confirm(T('TOP „{title}“ aus dieser Sitzung entfernen?\nIn früheren Sitzungen bleibt er erhalten.', { title: entry.title }))) return
			try {
				await api('DELETE', '/entries/' + entry.id)
				showMeeting(await api('GET', '/meetings/' + m.id))
			} catch (e) { fail(e) }
		}

		row.append(
			el('td', { class: 'col-nr' }, String(index + 1)),
			el('td', { class: 'col-content' },
				el('div', { class: 'title-row' }, title,
					isNewTop(entry) ? el('span', { class: 'badge new' }, T('neu')) : null,
					entry.archived ? el('span', { class: 'badge done', title: T('Wird nicht in die nächste Sitzung übernommen') }, T('abgeschlossen')) : null),
				renderMeta(entry),
				body,
				renderReflection(entry)),
			el('td', { class: 'col-print' }, include),
			el('td', { class: 'col-actions' },
				el('button', { class: 'icon-btn', title: T('Nach oben'), onclick: () => move(-1), disabled: index === 0 }, '↑'),
				el('button', { class: 'icon-btn', title: T('Nach unten'), onclick: () => move(1), disabled: index === m.entries.length - 1 }, '↓'),
				el('button', { class: 'icon-btn', title: entry.archived ? T('Wieder öffnen') : T('TOP abschließen (nicht in nächste Sitzung übernehmen)'), onclick: toggleArchive }, entry.archived ? '↺' : '✓'),
				el('button', { class: 'icon-btn', title: T('Aus dieser Sitzung entfernen'), onclick: remove }, '✕'),
			),
		)
		return row
	}

	function renderMeta(entry) {
		const row = el('div', { class: 'meta-row' })
		for (const item of metaItems(entry)) {
			const input = el('input', { type: 'text', value: item.text, placeholder: T('optional'), class: item.changed ? 'changed' : '' })
			input.addEventListener('change', async () => {
				entry[item.key] = input.value
				const now = metaItems(entry).find((x) => x.key === item.key)
				input.classList.toggle('changed', now.changed)
				try {
					await api('PUT', '/entries/' + entry.id, { [item.key]: input.value })
					setStatus('Gespeichert')
				} catch (e) { fail(e) }
			})
			row.appendChild(el('label', {}, el('span', {}, item.label + ':'), input))
		}
		return row
	}

	/** Reflexion box (stored per TOP, shared by all Sitzungen). */
	function reflectionEditor(top, onSaved) {
		const ta = el('textarea', { class: 'reflection-edit', value: top.reflection || '', rows: Math.max(2, splitLines(top.reflection).length), placeholder: T('Wie ist es gelaufen? Was nehmen wir mit?') })
		ta.addEventListener('input', () => { ta.rows = Math.max(2, splitLines(ta.value).length) })
		ta.addEventListener('change', async () => {
			try {
				await api('PUT', '/tops/' + (top.topId || top.id), { reflection: ta.value })
				top.reflection = ta.value
				setStatus(T('Gespeichert'))
				if (onSaved) onSaved()
			} catch (e) { fail(e) }
		})
		return ta
	}

	function renderReflection(entry) {
		const open = (entry.reflection || '').trim() !== '' || state.reflectOpen.has(entry.topId)
		if (!open) {
			return el('button', {
				class: 'reflection-add',
				onclick: () => { state.reflectOpen.add(entry.topId); renderMeeting(); const t = document.querySelector(`[data-reflection="${entry.topId}"] textarea`); if (t) t.focus() },
			}, T('+ Reflexion'))
		}
		return el('div', { class: 'reflection-box', 'data-reflection': entry.topId },
			el('div', { class: 'reflection-label' }, T('Reflexion')),
			reflectionEditor(entry))
	}

	function exportMenu() {
		const menu = el('details', { class: 'export-menu' })
		const item = (label, hint, fn) => el('button', {
			type: 'button',
			onclick: () => { menu.open = false; try { fn() } catch (e) { fail(e) } },
		}, el('strong', {}, label), el('span', {}, hint))
		menu.append(
			el('summary', { class: 'button' }, T('Exportieren ▾')),
			el('div', { class: 'export-list' },
				item('PDF', T('Herunterladen als {ext}', { ext: '.pdf' }), () => buildPdf().save(pdfFileName() + '.pdf')),
				item('Word', T('Herunterladen als {ext}', { ext: '.docx' }), exportDocx),
				item('Excel', T('Herunterladen als {ext}', { ext: '.xlsx' }), exportXlsx),
			),
		)
		return menu
	}

	async function addTop() {
		const m = state.meeting
		const title = window.prompt(T('Titel des neuen TOPs:'), '')
		if (title === null) return
		try {
			const updated = await api('POST', `/meetings/${m.id}/tops`, { title: title.trim() || T('Neuer TOP') })
			const newest = updated.entries[updated.entries.length - 1]
			await showMeeting(updated)
			if (newest) { state.editing = newest.id; renderMeeting() }
		} catch (e) { fail(e) }
	}

	async function deleteMeeting(target) {
		const m = target && target.id ? target : state.meeting
		if (!m) return
		if (!window.confirm(T('Sitzung vom {date} wirklich löschen? Das kann nicht rückgängig gemacht werden.', { date: formatDate(m.date) }))) return
		const wasOpen = state.meeting && state.meeting.id === m.id
		try {
			await api('DELETE', '/meetings/' + m.id)
			await loadMeetings()
			if (!wasOpen) {
				// keep the current view; a shown Sitzung may have lost its predecessor
				if (state.meeting) openMeeting(state.meeting.id)
				else if (state.view === 'archive') showArchive()
				return
			}
			state.meeting = null
			if (state.meetings[0]) openMeeting(state.meetings[0].id)
			else showNewMeetingForm()
		} catch (e) { fail(e) }
	}

	// ------------------------------------------------------------------
	// Export helpers
	// ------------------------------------------------------------------

	function exportData() {
		const m = state.meeting
		const tops = m.entries.filter((e) => e.included).map((e, i) => ({
			nr: i + 1,
			title: e.title,
			titleNew: isNewTop(e),
			closed: !!e.archived,
			reflection: (e.reflection || '').replace(/\s+$/, ''),
			meta: metaItems(e).filter((x) => x.text.trim() !== ''),
			lines: exportLines(e),
		}))
		return { m, tops }
	}

	function download(blob, filename) {
		const a = document.createElement('a')
		a.href = URL.createObjectURL(blob)
		a.download = filename
		document.body.appendChild(a)
		a.click()
		setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1000)
	}

	function xmlEsc(s) {
		return String(s)
			.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
			.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
	}

	// ---------- PDF (generated with jsPDF, saved to Nextcloud) ----------

	function pdfFileName() {
		const m = state.meeting
		const parts = [m.date, (m.title || T('Protokoll')).trim()].filter(Boolean).join(' ')
		return m.writer && m.writer.trim() ? `${parts} - ${m.writer.trim()}` : parts
	}

	// Helvetica in PDF only knows the Windows-1252 character set
	function pdfText(s) {
		return String(s)
			.replace(/\t/g, '    ')
			.replace(/[\u2010-\u2012\u2212]/g, '-')
			.replace(/[^\u0000-\u00FF\u20AC\u201A\u201E\u2026\u2020\u2021\u2030\u2039\u203A\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u2122\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC]/g, '?')
	}

	function buildPdf() {
		const { m, tops } = exportData()
		const prev = previousMeetingOf(m)
		const JsPDF = window.jspdf && window.jspdf.jsPDF
		if (!JsPDF) throw new Error(T('PDF-Bibliothek nicht geladen'))
		const doc = new JsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
		doc.setProperties({ title: pdfFileName(), subject: m.title || T('Protokoll'), author: m.writer || '', creator: 'Nextcloud Protokoll' })

		const PAGE_W = 210
		const PAGE_H = 297
		const ML = 20
		const MR = 20
		const MT = 20
		const MB = 22
		const W = PAGE_W - ML - MR
		const ACCENT = [60, 60, 60]
		const RULE = [190, 190, 190]
		const RED = [214, 0, 0]
		const TEXT = [33, 33, 33]
		const MUTED = [110, 110, 110]
		const LH = 5.0 // line height for 10.5pt
		let y = MT

		const ensure = (h) => {
			if (y + h > PAGE_H - MB) { doc.addPage(); y = MT }
		}
		const font = (style, size, color) => {
			doc.setFont('helvetica', style)
			doc.setFontSize(size)
			doc.setTextColor(...(color || TEXT))
		}

		// --- title block ---
		font('bold', 16, TEXT)
		const titleLines = doc.splitTextToSize(pdfText(m.title || T('Protokoll')), W)
		y = MT + 2
		doc.text(titleLines, ML, y)
		y += titleLines.length * 6.5 + 3

		const meta = [[T('Datum'), formatDate(m.date)], [T('Anwesend'), m.attendees], [T('Protokollant'), m.writer]]
		for (const [label, value] of meta) {
			font('bold', 10, MUTED)
			doc.text(label, ML, y)
			font('normal', 10.5, TEXT)
			const lines = doc.splitTextToSize(pdfText(value || '–'), W - 32)
			doc.text(lines, ML + 32, y)
			y += Math.max(1, lines.length) * LH + 1
		}
		y += 1
		doc.setDrawColor(...RULE)
		doc.setLineWidth(0.3)
		doc.line(ML, y, ML + W, y)
		y += 5
		font('italic', 8.5, MUTED)
		doc.setFillColor(...RED)
		doc.circle(ML + 1.1, y - 1.05, 1.1, 'F')
		doc.text(pdfText(prev ? T('Rot markiert: neu oder geändert seit der Sitzung vom {date}', { date: formatDate(prev.date) }) : T('Rot markiert: neue Inhalte')), ML + 3.8, y)
		y += 12

		if (tops.length === 0) {
			font('italic', 10.5, MUTED)
			doc.text(pdfText(T('Keine TOPs für den Druck ausgewählt.')), ML, y)
		}

		// --- TOPs ---
		const TX = ML
		const TW = W
		for (const t of tops) {
			const GREEN = [46, 125, 50]
			const label = T('abgeschlossen')
			font('normal', 8, GREEN)
			const lw = t.closed ? doc.getTextWidth(label) + 3 : 0
			font('bold', 11, TEXT)
			const tl = doc.splitTextToSize(pdfText(`${t.nr}. ${t.title}`), t.closed ? TW - lw - 4 : TW)
			ensure(tl.length * 5.2 + LH * 3)
			font('bold', 11, t.titleNew ? RED : TEXT)
			doc.text(tl, TX, y)
			if (t.closed) {
				// green "abgeschlossen" label on the right, level with the title
				const lx = ML + W - lw
				font('normal', 8, GREEN)
				doc.setDrawColor(...GREEN)
				doc.setLineWidth(0.25)
				doc.roundedRect(lx, y - 3.3, lw, 4.4, 1, 1, 'S')
				doc.text(label, lx + 1.5, y)
			}
			y += tl.length * 5.2 + 1.5

			for (const mItem of t.meta) {
				ensure(LH)
				font('bold', 10, MUTED)
				doc.text(mItem.label + ':', TX, y)
				font('normal', 10.5, mItem.changed ? RED : TEXT)
				const ml = doc.splitTextToSize(pdfText(mItem.text), TW - 16)
				doc.text(ml, TX + 16, y)
				y += ml.length * LH
			}
			if (t.meta.length && t.lines.some((l) => l.text.trim() !== '')) y += 1.5

			for (const l of t.lines) {
				const raw = l.text.replace(/\s+$/, '')
				if (raw.trim() === '') { y += LH * 0.6; continue }
				font('normal', 10.5, l.type === 'add' ? RED : TEXT)
				const wl = doc.splitTextToSize(pdfText(raw), TW)
				ensure(wl.length * LH)
				doc.text(wl, TX, y)
				y += wl.length * LH
			}
			if (t.reflection) {
				y += 1.5
				ensure(LH * 2)
				font('bold', 10, MUTED)
				doc.text(pdfText(T('Reflexion') + ':'), TX, y)
				y += LH
				font('italic', 10.5, TEXT)
				for (const line of splitLines(t.reflection)) {
					if (line.trim() === '') { y += LH * 0.6; continue }
					const wl = doc.splitTextToSize(pdfText(line), TW)
					ensure(wl.length * LH)
					doc.text(wl, TX, y)
					y += wl.length * LH
				}
			}
			y += 3
			if (t !== tops[tops.length - 1]) {
				ensure(4)
				doc.setDrawColor(225, 225, 225)
				doc.setLineWidth(0.2)
				doc.line(ML, y - 1, ML + W, y - 1)
				y += 5.5
			}
		}

		// --- footer on every page ---
		const pages = doc.getNumberOfPages()
		for (let i = 1; i <= pages; i++) {
			doc.setPage(i)
			doc.setDrawColor(200, 200, 200)
			doc.setLineWidth(0.2)
			doc.line(ML, PAGE_H - 14, ML + W, PAGE_H - 14)
			font('normal', 8.5, MUTED)
			doc.text(pdfText(`${m.title || T('Protokoll')} · ${formatDate(m.date)}`), ML, PAGE_H - 9.5)
			doc.text(T('Seite {i} von {n}', { i, n: pages }), ML + W, PAGE_H - 9.5, { align: 'right' })
		}
		return doc
	}

	async function exportPdf(ev) {
		const btn = ev && ev.currentTarget
		if (btn) btn.disabled = true
		setStatus(T('PDF wird erstellt …'))
		let doc
		try {
			doc = buildPdf()
			const dataUri = doc.output('datauristring')
			const data = dataUri.slice(dataUri.indexOf(',') + 1)
			const res = await api('POST', `/meetings/${state.meeting.id}/pdf`, { name: pdfFileName(), data })
			showSaved(res, doc)
		} catch (e) {
			fail(e)
			if (doc) showSaved(null, doc, e.message)
		} finally {
			if (btn) btn.disabled = false
		}
	}

	function showSaved(res, doc, error) {
		const box = document.getElementById('protokoll-saved')
		if (!box) return
		const dl = el('button', { onclick: () => doc.save(pdfFileName() + '.pdf') }, T('Stattdessen herunterladen'))
		if (res) {
			box.replaceChildren(
				el('span', {}, T('✓ PDF gespeichert in '), el('strong', {}, res.path)),
				el('a', { class: 'button', href: window.OC.generateUrl('/f/' + res.fileId), target: '_blank', rel: 'noopener' }, T('In Dateien öffnen')),
			)
			box.className = 'saved-box ok'
			setStatus('')
		} else {
			box.replaceChildren(el('span', {}, T('Speichern in Nextcloud fehlgeschlagen: {msg}', { msg: error })), dl)
			box.className = 'saved-box error'
		}
	}

	// ---------- minimal ZIP writer (stored, no compression) ----------

	const CRC_TABLE = (() => {
		const t = new Uint32Array(256)
		for (let n = 0; n < 256; n++) {
			let c = n
			for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1
			t[n] = c >>> 0
		}
		return t
	})()

	function crc32(bytes) {
		let c = 0xFFFFFFFF
		for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8)
		return (c ^ 0xFFFFFFFF) >>> 0
	}

	function zip(files) {
		const enc = new TextEncoder()
		const chunks = []
		const central = []
		let offset = 0
		const d = new Date()
		const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)
		const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
		for (const [name, content] of Object.entries(files)) {
			const nameBytes = enc.encode(name)
			const data = enc.encode(content)
			const crc = crc32(data)
			const local = new DataView(new ArrayBuffer(30))
			local.setUint32(0, 0x04034b50, true)
			local.setUint16(4, 20, true)
			local.setUint16(6, 0x0800, true)
			local.setUint16(8, 0, true)
			local.setUint16(10, dosTime, true)
			local.setUint16(12, dosDate, true)
			local.setUint32(14, crc, true)
			local.setUint32(18, data.length, true)
			local.setUint32(22, data.length, true)
			local.setUint16(26, nameBytes.length, true)
			local.setUint16(28, 0, true)
			chunks.push(new Uint8Array(local.buffer), nameBytes, data)

			const cen = new DataView(new ArrayBuffer(46))
			cen.setUint32(0, 0x02014b50, true)
			cen.setUint16(4, 20, true)
			cen.setUint16(6, 20, true)
			cen.setUint16(8, 0x0800, true)
			cen.setUint16(10, 0, true)
			cen.setUint16(12, dosTime, true)
			cen.setUint16(14, dosDate, true)
			cen.setUint32(16, crc, true)
			cen.setUint32(20, data.length, true)
			cen.setUint32(24, data.length, true)
			cen.setUint16(28, nameBytes.length, true)
			cen.setUint32(42, offset, true)
			central.push(new Uint8Array(cen.buffer), nameBytes)
			offset += 30 + nameBytes.length + data.length
		}
		const centralSize = central.reduce((s, c) => s + c.length, 0)
		const end = new DataView(new ArrayBuffer(22))
		end.setUint32(0, 0x06054b50, true)
		end.setUint16(8, Object.keys(files).length, true)
		end.setUint16(10, Object.keys(files).length, true)
		end.setUint32(12, centralSize, true)
		end.setUint32(16, offset, true)
		return new Blob([...chunks, ...central, new Uint8Array(end.buffer)])
	}

	// ---------- Word (.docx) ----------

	function exportDocx() {
		const { m, tops } = exportData()
		const run = (text, opts) => {
			opts = opts || {}
			let rPr = ''
			if (opts.bold) rPr += '<w:b/>'
			if (opts.italic) rPr += '<w:i/>'
			if (opts.red) rPr += '<w:color w:val="FF0000"/>'
			if (opts.gray) rPr += '<w:color w:val="808080"/><w:sz w:val="18"/>'
			if (opts.size) rPr += `<w:sz w:val="${opts.size}"/>`
			return `<w:r>${rPr ? '<w:rPr>' + rPr + '</w:rPr>' : ''}<w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`
		}
		const para = (runs, spacingAfter) => `<w:p><w:pPr><w:spacing w:after="${spacingAfter || 0}"/></w:pPr>${runs}</w:p>`
		const cell = (width, paras, shade) => `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${shade ? '<w:shd w:val="clear" w:color="auto" w:fill="EDEDED"/>' : ''}</w:tcPr>${paras || para('')}</w:tc>`
		const W1 = 900
		const W2 = 8738

		let rows = `<w:tr><w:trPr><w:tblHeader/></w:trPr>${cell(W1, para(run(T('Top'), { bold: true })), true)}${cell(W2, para(run(T('Inhalte'), { bold: true })), true)}</w:tr>`
		for (const t of tops) {
			const metaParas = t.meta.map((x) => para(run(x.label + ': ', { bold: true }) + run(x.text, { red: x.changed }))).join('')
			const reflParas = t.reflection ? para('') + para(run(T('Reflexion') + ':', { bold: true })) + splitLines(t.reflection).map((x) => para(run(x, { italic: true }))).join('') : ''
			const contentParas = metaParas + (t.meta.length && t.lines.length ? para('') : '') + (t.lines.length ? t.lines.map((l) => para(run(l.text, { red: l.type === 'add' }))).join('') : '') + reflParas
			rows += `<w:tr><w:trPr><w:cantSplit/></w:trPr>${cell(W1, para(run(String(t.nr), { bold: true })))}${cell(W2, para(run(t.title, { bold: true, red: t.titleNew }) + (t.closed ? run('  (' + T('abgeschlossen') + ')', { gray: true }) : ''), 80) + (contentParas || para('')))}</w:tr>`
		}
		const border = '<w:top w:val="single" w:sz="4" w:color="808080"/><w:left w:val="single" w:sz="4" w:color="808080"/><w:bottom w:val="single" w:sz="4" w:color="808080"/><w:right w:val="single" w:sz="4" w:color="808080"/><w:insideH w:val="single" w:sz="4" w:color="808080"/><w:insideV w:val="single" w:sz="4" w:color="808080"/>'
		const headRow = (label, value) => `<w:tr>${cell(1900, para(run(label, { bold: true })))}${cell(7738, splitLines(value).map((v) => para(run(v))).join(''))}</w:tr>`

		const body = [
			para(run(m.title || T('Protokoll'), { bold: true, size: 32 }), 200),
			`<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid><w:gridCol w:w="1900"/><w:gridCol w:w="7738"/></w:tblGrid>${headRow(T('Datum') + ':', formatDate(m.date))}${headRow(T('Anwesend') + ':', m.attendees)}${headRow(T('Protokollant') + ':', m.writer)}</w:tbl>`,
			para('', 200),
			`<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblBorders>${border}</w:tblBorders><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid><w:gridCol w:w="${W1}"/><w:gridCol w:w="${W2}"/></w:tblGrid>${rows}</w:tbl>`,
			para(''),
		].join('')

		const files = {
			'[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
			'_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
			'word/_rels/document.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
			'word/styles.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="22"/><w:lang w:val="de-DE"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>',
			'word/document.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`,
		}
		download(zip(files), pdfFileName() + '.docx')
	}

	// ---------- Excel (.xlsx), same layout as the original spreadsheet ----------

	function exportXlsx() {
		const { m, tops } = exportData()
		const rows = []
		let r = 0
		const cellStr = (col, row, text, style) => `<c r="${col}${row}" t="inlineStr" s="${style}"><is><t xml:space="preserve">${xmlEsc(text)}</t></is></c>`
		const rich = (col, row, lines, style) => {
			const runs = lines.map((l, i) => {
				const text = l.text + (i < lines.length - 1 ? '\n' : '')
				const color = l.type === 'add' ? '<color rgb="FFFF0000"/>' : ''
				return `<r><rPr>${color}<sz val="11"/><rFont val="Calibri"/></rPr><t xml:space="preserve">${xmlEsc(text)}</t></r>`
			}).join('')
			return `<c r="${col}${row}" t="inlineStr" s="${style}"><is>${runs || '<t></t>'}</is></c>`
		}
		const rowXml = (cells, height) => {
			r++
			const ht = height ? ` ht="${height}" customHeight="1"` : ''
			rows.push(`<row r="${r}"${ht}>${cells(r)}</row>`)
		}
		const estHeight = (lines) => {
			const visual = lines.reduce((s, l) => s + Math.max(1, Math.ceil(l.text.length / 95)), 0)
			return Math.max(15, visual * 15)
		}

		rowXml((n) => cellStr('A', n, m.title || T('Protokoll'), 1), 21)
		rowXml((n) => cellStr('A', n, T('Datum') + ': ', 0) + cellStr('B', n, formatDate(m.date), 0))
		rowXml((n) => cellStr('A', n, T('Anwesend') + ': ', 0) + cellStr('B', n, m.attendees, 5), estHeight(splitLines(m.attendees).map((text) => ({ text }))))
		rowXml((n) => cellStr('A', n, T('Protokollant') + ':', 0) + cellStr('B', n, m.writer, 0))
		rowXml(() => '')
		rowXml((n) => cellStr('A', n, T('Top'), 2) + cellStr('B', n, T('Inhalte'), 2))
		for (const t of tops) {
			rowXml((n) => `<c r="A${n}" s="3"><v>${t.nr}</v></c>` + cellStr('B', n, t.title + (t.closed ? '  (' + T('abgeschlossen') + ')' : ''), t.titleNew ? 6 : 3))
			const cellLines = t.meta.map((x) => ({ type: x.changed ? 'add' : 'same', text: x.label + ': ' + x.text }))
				.concat(t.meta.length && t.lines.length ? [{ type: 'same', text: '' }] : [], t.lines)
				.concat(t.reflection ? [{ type: 'same', text: '' }, { type: 'same', text: T('Reflexion') + ':' }].concat(splitLines(t.reflection).map((x) => ({ type: 'same', text: x }))) : [])
			rowXml((n) => `<c r="A${n}" s="4"/>` + rich('B', n, cellLines, 4), estHeight(cellLines))
		}

		const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><cols><col min="1" max="1" width="12" customWidth="1"/><col min="2" max="2" width="90" customWidth="1"/></cols><sheetData>${rows.join('')}</sheetData><mergeCells count="1"><mergeCell ref="A1:B1"/></mergeCells><pageMargins left="0.7" right="0.7" top="0.78" bottom="0.78" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="portrait" fitToWidth="1" fitToHeight="0"/></worksheet>`
		const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
			+ '<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFF0000"/><name val="Calibri"/></font></fonts>'
			+ '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEDEDED"/><bgColor indexed="64"/></patternFill></fill></fills>'
			+ '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF808080"/></left><right style="thin"><color rgb="FF808080"/></right><top style="thin"><color rgb="FF808080"/></top><bottom style="thin"><color rgb="FF808080"/></bottom><diagonal/></border></borders>'
			+ '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
			+ '<cellXfs count="7">'
			+ '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top"/></xf>'
			+ '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>'
			+ '<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>'
			+ '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>'
			+ '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'
			+ '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'
			+ '<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>'
			+ '</cellXfs><cellStyles count="1"><cellStyle name="Standard" xfId="0" builtinId="0"/></cellStyles></styleSheet>'

		const files = {
			'[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
			'_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
			'xl/workbook.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Protokoll" sheetId="1" r:id="rId1"/></sheets></workbook>',
			'xl/_rels/workbook.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
			'xl/styles.xml': styles,
			'xl/worksheets/sheet1.xml': sheet,
		}
		download(zip(files), pdfFileName() + '.xlsx')
	}

	// ------------------------------------------------------------------
	// Archiv: closed TOPs, searchable
	// ------------------------------------------------------------------

	function highlight(text, q) {
		if (!q) return [text]
		const out = []
		const lower = text.toLowerCase()
		let i = 0
		let k
		while ((k = lower.indexOf(q, i)) !== -1) {
			out.push(text.slice(i, k), el('mark', {}, text.slice(k, k + q.length)))
			i = k + q.length
		}
		out.push(text.slice(i))
		return out
	}

	async function showArchive() {
		state.meeting = null
		state.view = 'archive'
		history.replaceState(null, '', '#archiv')
		renderNav()
		try { state.archive = (await api('GET', '/archive')).tops } catch (e) { state.archive = []; fail(e) }
		renderArchive()
	}

	function renderArchive() {
		const search = el('input', { type: 'search', class: 'search', placeholder: T('Suchen in Titel, Inhalt, AK, Datum, Reflexion …'), value: state.archiveQuery })
		const list = el('div', { class: 'archive-list' })
		const latest = state.meetings[0]

		const renderItem = (t, q) => {
			const hasReflection = (t.reflection || '').trim() !== ''
			const hist = el('div', { class: 'history', hidden: true })
			const reflWrap = el('div', { class: 'reflection-box', hidden: !hasReflection },
				el('div', { class: 'reflection-label' }, T('Reflexion')),
				reflectionEditor(t, () => renderList()))

			const toggleHistory = async (ev) => {
				const btn = ev.currentTarget
				if (!hist.hidden) { hist.hidden = true; btn.textContent = T('Verlauf anzeigen'); return }
				try {
					const h = (await api('GET', `/tops/${t.id}/history`)).history
					hist.replaceChildren(...h.map((x) => el('div', { class: 'h-entry' },
						el('div', { class: 'h-date' }, `${formatDate(x.meetingDate)} · ${x.meetingTitle}`),
						x.ak ? el('div', {}, T('AK') + ': ' + x.ak) : null,
						x.eventDate ? el('div', {}, T('Datum') + ': ' + x.eventDate) : null,
						el('div', { class: 'h-content' }, x.content || '—'))))
					hist.hidden = false
					btn.textContent = T('Verlauf ausblenden')
				} catch (e) { fail(e) }
			}
			const reopen = async () => {
				if (!latest) return
				try {
					await api('POST', `/meetings/${latest.id}/entries`, { topId: t.id })
					showMeeting(await api('GET', '/meetings/' + latest.id))
				} catch (e) { fail(e) }
			}
			const clearContent = async () => {
				if (!window.confirm(T('Inhalt von „{title}“ in allen Sitzungen löschen?\nTitel, AK, Datum und Reflexion bleiben erhalten. Das kann nicht rückgängig gemacht werden.', { title: t.title }))) return
				try {
					await api('POST', `/tops/${t.id}/clear`)
					t.content = ''
					renderList()
					setStatus(T('Gespeichert'))
				} catch (e) { fail(e) }
			}
			const deleteTop = async () => {
				if (!window.confirm(T('TOP „{title}“ komplett löschen?\nEr verschwindet aus allen Sitzungen, auch aus früheren Protokollen. Das kann nicht rückgängig gemacht werden.', { title: t.title }))) return
				try {
					await api('DELETE', `/tops/${t.id}`)
					state.archive = state.archive.filter((x) => x.id !== t.id)
					renderList()
				} catch (e) { fail(e) }
			}
			const toggleReflection = () => {
				reflWrap.hidden = false
				reflWrap.querySelector('textarea').focus()
			}
			const n = t.meetingCount
			return el('div', { class: 'archive-item' },
				el('h3', {}, ...highlight(t.title, q),
					el('span', { class: 'badge done' }, T('abgeschlossen')),
					hasReflection ? el('button', { class: 'badge reflection', type: 'button', onclick: toggleReflection, title: t.reflection }, T('Reflexion')) : null),
				el('div', { class: 'sub' }, n === 1
					? T('Zuletzt in der Sitzung vom {date} · in 1 Sitzung', { date: formatDate(t.lastMeetingDate) })
					: T('Zuletzt in der Sitzung vom {date} · in {n} Sitzungen', { date: formatDate(t.lastMeetingDate), n })),
				t.ak ? el('div', {}, el('strong', {}, T('AK') + ': '), ...highlight(t.ak, q)) : null,
				t.eventDate ? el('div', {}, el('strong', {}, T('Datum') + ': '), ...highlight(t.eventDate, q)) : null,
				t.content ? el('div', { class: 'content' }, ...highlight(t.content, q)) : el('div', { class: 'content muted' }, T('(Inhalt gelöscht)')),
				reflWrap,
				el('div', { class: 'actions' },
					el('button', { onclick: () => openMeeting(t.lastMeetingId) }, T('Sitzung öffnen')),
					el('button', { onclick: toggleHistory }, T('Verlauf anzeigen')),
					hasReflection ? null : el('button', { onclick: toggleReflection }, T('+ Reflexion')),
					latest ? el('button', { onclick: reopen }, T('Wieder aufnehmen (Sitzung {date})', { date: formatDate(latest.date) })) : null,
					el('span', { class: 'danger-zone' },
						el('button', { class: 'danger', onclick: clearContent, disabled: !t.content }, T('Inhalt löschen')),
						el('button', { class: 'danger', onclick: deleteTop }, T('TOP löschen'))),
				),
				hist,
			)
		}

		const renderList = () => {
			const q = state.archiveQuery.trim().toLowerCase()
			const hits = state.archive.filter((t) => !q || [t.title, t.content, t.ak, t.eventDate, t.reflection].join('\n').toLowerCase().includes(q))
			list.replaceChildren(...(hits.length
				? hits.map((t) => renderItem(t, q))
				: [el('p', { class: 'hint' }, state.archive.length ? T('Keine Treffer.') : T('Noch keine abgeschlossenen TOPs. Schließe einen TOP in einer Sitzung mit ✓ ab, dann erscheint er hier.'))]))
		}
		search.addEventListener('input', () => { state.archiveQuery = search.value; renderList() })
		renderList()
		document.getElementById('protokoll-content').replaceChildren(
			el('div', { class: 'protokoll-archive' },
				el('h2', {}, T('Archiv')),
				el('p', { class: 'hint' }, T('Alle abgeschlossenen TOPs mit ihrem letzten Stand.')),
				search,
				el('p', { id: 'protokoll-status', class: 'status' }),
				list,
			),
		)
		search.focus()
	}

	// ------------------------------------------------------------------
	// App-Einstellungen
	// ------------------------------------------------------------------

	async function showSettings() {
		state.meeting = null
		state.view = 'settings'
		history.replaceState(null, '', '#einstellungen')
		renderNav()
		let folder = '/Protokolle'
		try { folder = (await api('GET', '/settings')).folder } catch (e) { fail(e) }
		const input = el('input', { type: 'text', value: folder, placeholder: '/Protokolle' })
		const example = state.meetings[0]
		const save = async (ev) => {
			ev.preventDefault()
			try {
				const res = await api('PUT', '/settings', { folder: input.value })
				input.value = res.folder
				setStatus(T('Gespeichert'))
			} catch (e) { fail(e) }
		}
		document.getElementById('protokoll-content').replaceChildren(
			el('form', { class: 'protokoll-settings', onsubmit: save },
				el('h2', {}, T('App-Einstellungen')),
				el('label', {}, T('Ordner für gespeicherte PDFs'), input),
				el('p', { class: 'hint' }, T('Pfad in deinen Nextcloud-Dateien, z. B. /Protokolle oder /Leiterrunde/Protokolle. Der Ordner wird bei Bedarf angelegt. Liegt der Ordner in einem geteilten Ordner, sehen alle Mitglieder die PDFs.')),
				el('p', { class: 'hint' }, T('Dateiname: '), el('code', {}, T('Datum Titel - Protokollant.pdf')),
					example ? [T(', z. B. '), el('code', {}, `${example.date} ${example.title || T('Protokoll')}${example.writer ? ' - ' + example.writer : ''}.pdf`)] : null),
				el('div', {}, el('button', { type: 'submit', class: 'primary' }, T('Speichern'))),
				el('p', { id: 'protokoll-status', class: 'status' }),
				el('p', { class: 'hint' }, T('Die Sprache richtet sich nach deiner Nextcloud-Einstellung (Deutsch, sonst Englisch).')),
			),
		)
	}

	// ------------------------------------------------------------------
	// Start
	// ------------------------------------------------------------------

	async function init() {
		try {
			await loadMeetings()
			if (location.hash === '#archiv') return showArchive()
			if (location.hash === '#einstellungen') return showSettings()
			const fromHash = parseInt((location.hash || '').slice(1), 10)
			const target = state.meetings.find((m) => m.id === fromHash) || state.meetings[0]
			if (target) await openMeeting(target.id)
			else showNewMeetingForm()
		} catch (e) {
			document.getElementById('protokoll-content').replaceChildren(el('p', { class: 'status error' }, T('Konnte nicht laden: {msg}', { msg: e.message })))
		}
	}

	// exposed for automated tests only
	window.ProtokollApp = { diffLines, zip, state, buildPdf }

	// close export menus when clicking elsewhere
	document.addEventListener('click', (ev) => {
		document.querySelectorAll('details.export-menu[open]').forEach((d) => { if (!d.contains(ev.target)) d.open = false })
	})

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
	else init()
})()
