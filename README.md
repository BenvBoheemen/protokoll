# Protokoll

**Fortlaufende Sitzungsprotokolle direkt in Nextcloud.**
*Running meeting minutes for Nextcloud. [English below](#english).*

Protokoll ist eine Nextcloud-App für Gruppen, die sich regelmäßig treffen und ein fortlaufendes
Protokoll führen, z. B. eine Leiterrunde, einen Vorstand oder ein Team. Tagesordnungspunkte (TOPs) bleiben von Sitzung
zu Sitzung erhalten. Was sich seit dem letzten Treffen geändert hat, wird automatisch rot markiert.
Am Ende entsteht mit einem Klick ein sauberes PDF, das direkt in der Nextcloud abgelegt wird.

![Sitzung bearbeiten](screenshots/sitzung.png)

## Funktionen

- **Fortlaufende TOPs:** Eine neue Sitzung übernimmt alle offenen TOPs samt Inhalt aus der letzten Sitzung.
- **Änderungen in Rot:** Jede Zeile, die seit der letzten Sitzung neu ist oder geändert wurde, wird rot markiert,
  in der App und im Export. Gelöschte Zeilen lassen sich bei Bedarf durchgestrichen einblenden.
- **AK, Datum und Reflexion:** Zu jedem TOP lassen sich optional Arbeitskreis (AK), Datum und eine Reflexion festhalten.
- **Druck-Auswahl:** Pro Sitzung wird per Haken festgelegt, welche TOPs ins Protokoll kommen.
- **TOPs abschließen:** Abgeschlossene TOPs werden nicht mehr in die nächste Sitzung übernommen und im Protokoll grün gekennzeichnet.
- **In Nextcloud speichern:** Das Protokoll wird als PDF direkt in einem Ordner der Nextcloud abgelegt,
  Dateiname `Datum Titel - Protokollant.pdf`. Ältere Stände bleiben als Dateiversionen erhalten.
- **Exportieren:** Herunterladen als PDF, Word (.docx) oder Excel (.xlsx).
- **Archiv:** Alle abgeschlossenen TOPs mit Suche, Verlauf über alle Sitzungen und Reflexionen.
  TOPs lassen sich wieder aufnehmen, nur ihren Inhalt leeren oder ganz löschen.
- **Gemeinsam arbeiten:** Alle angemeldeten Nutzer der Nextcloud sehen und bearbeiten dieselben Protokolle.
- **Deutsch und Englisch:** Die Sprache richtet sich nach der Nextcloud-Einstellung.

| Archiv | PDF |
|---|---|
| ![Archiv](screenshots/archiv.png) | ![PDF-Protokoll](screenshots/pdf.png) |

## Installation

**Aus dem App Store:** In Nextcloud als Admin unter *Apps → Büro & Text* nach „Protokoll“ suchen und
*Herunterladen und aktivieren* klicken. Danach erscheint „Protokoll“ oben in der App-Leiste.

**Manuell** (eigener Server): Den Ordner `protokoll` nach `custom_apps/` kopieren und
`php occ app:enable protokoll` ausführen.

Voraussetzungen: Nextcloud 28 bis 35, PHP 8.0 oder neuer.

## Bedienung in Kürze

1. **+ Neue Sitzung**: Datum, Anwesende und Protokollant eintragen. Offene TOPs der letzten Sitzung werden übernommen.
2. **+ TOP hinzufügen** für neue Punkte, Inhalte per Klick bearbeiten. Die App speichert automatisch.
3. Mit **✓** einen TOP abschließen. Er landet im **Archiv**.
4. **In Nextcloud speichern** legt das PDF im eingestellten Ordner ab (*App-Einstellungen*, Standard `/Protokolle`).
   **Exportieren** lädt PDF, Word oder Excel herunter.

## Daten

Die Daten liegen in drei Tabellen der Nextcloud-Datenbank (`oc_prot_meetings`, `oc_prot_tops`, `oc_prot_entries`)
und werden mit der Nextcloud gesichert. Gespeicherte PDFs liegen als normale Dateien im gewählten Ordner.

## Entwicklung

Eine lokale Test-Nextcloud mit Docker, die VS-Code-Tasks und die Schritte für die Veröffentlichung im App Store
stehen in der [ANLEITUNG.md](ANLEITUNG.md). Die App braucht keinen Build-Schritt: Backend in PHP, Oberfläche in
reinem JavaScript. Für die PDFs ist [jsPDF](https://github.com/parallax/jsPDF) (MIT) eingebunden.

## Lizenz

[AGPL-3.0-or-later](LICENSE)

---

## English

**Protokoll** is a Nextcloud app for running meeting minutes. Agenda items carry over from one meeting to
the next, and anything changed since the last meeting is automatically highlighted in red.

- Agenda items carry over between meetings, with automatic red highlighting of changes
- Optional team, date and reflection per item
- Choose per meeting which items go into the minutes, and close items once they are done
- Save the minutes as a PDF straight into a Nextcloud folder, or export them as PDF, Word or Excel
- Archive of closed items with search, history, and deletion of the content or the whole item
- Shared by all logged-in users. The app follows the Nextcloud language (German, otherwise English).

Install it from the Nextcloud App Store (*Apps → Office & text → Protokoll*). Requires Nextcloud 28–35.
License: AGPL-3.0-or-later.
