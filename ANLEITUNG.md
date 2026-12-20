# Protokoll – Anleitung für Test und Veröffentlichung

Fortlaufende Sitzungsprotokolle direkt in Nextcloud, aufgebaut wie das bisherige
Excel-Protokoll (Kopf mit Datum, Anwesenden und Protokollant, darunter die TOPs).

- **TOPs bleiben erhalten:** Eine neue Sitzung übernimmt alle offenen TOPs samt Inhalt aus der letzten Sitzung.
- **Änderungen werden rot markiert:** Jede Zeile, die seit der letzten Sitzung neu ist oder geändert wurde, erscheint rot (auch im Export). Ganz neue TOPs sind komplett rot.
- **Druck-Auswahl:** Pro Sitzung per Haken festlegen, welche TOPs ins Protokoll kommen.
- **TOP abschließen (✓):** Der TOP wird in die nächste Sitzung nicht mehr übernommen, kann aber jederzeit über „Früheren TOP wieder aufnehmen“ zurückgeholt werden.
- **AK und Datum:** Zu jedem TOP lassen sich optional Arbeitskreis und Datum eintragen (Änderungen ebenfalls rot).
- **In Nextcloud speichern:** Erzeugt ein PDF und legt es direkt im eingestellten Ordner ab, Dateiname
  `Datum Titel - Protokollant.pdf`. Wird erneut gespeichert, ersetzt die neue Datei die alte (die alte bleibt als Version erhalten).
- **Exportieren:** Herunterladen als PDF, Word (.docx) oder Excel (.xlsx).
- **App-Einstellungen:** Zielordner für die PDFs (voreingestellt `/Protokolle`), pro Nutzer änderbar.
- **Reflexion:** Zu jedem TOP kann eine Reflexion festgehalten werden (in der Sitzung über „+ Reflexion“ oder im Archiv). Sie erscheint auch im Export.
- **Archiv:** Alle abgeschlossenen TOPs durchsuchen (auch in der Reflexion), Verlauf über alle Sitzungen ansehen und bei Bedarf wieder aufnehmen.
  Ein lila „Reflexion“-Hinweis zeigt, wo eine Reflexion vorhanden ist (anklicken zum Lesen/Bearbeiten).
  Löschen in zwei Stufen: **Inhalt löschen** (Titel, AK, Datum und Reflexion bleiben) oder **TOP löschen** (verschwindet aus allen Sitzungen).
- **Sprache:** Deutsch oder Englisch, automatisch passend zur Sprache in Nextcloud (Deutsch, sonst Englisch).
- **Alle Nutzer:** Jede angemeldete Person der Nextcloud sieht und bearbeitet dieselben Protokolle.
- Unterstützt Nextcloud 28 bis 35.

Die Daten liegen in drei Tabellen der Nextcloud-Datenbank (`oc_prot_meetings`, `oc_prot_tops`,
`oc_prot_entries`). Läuft die Nextcloud mit SQLite, ist das eine SQLite-Datenbank; bei Hetzner ist es
die Datenbank, die Hetzner für die Nextcloud verwendet.

---

## 1. Lokal testen (Windows + VS Code)

Einmalig installieren:

1. [Docker Desktop](https://www.docker.com/products/docker-desktop/) installieren und starten.
2. [VS Code](https://code.visualstudio.com/) installieren.

Dann:

1. Den Ordner `protokoll` in VS Code öffnen (*Datei → Ordner öffnen*).
2. *Terminal → Task ausführen … → „Test-Nextcloud starten“*.
   (Alternativ im Terminal: `docker compose -f dev/docker-compose.yml up -d`)
3. Etwa 1–2 Minuten warten, dann im Browser **http://localhost:8080** öffnen.
4. Anmelden mit **admin** / **admin-test-1234**. Oben in der Leiste erscheint „Protokoll“.
   Ein zweiter Nutzer zum Ausprobieren: **testnutzer** / **test-1234-test**.

Code-Änderungen in VS Code sind nach einem Neuladen der Seite (F5) sofort sichtbar.

**Neue App-Version eingespielt?** Einfach „Test-Nextcloud aktualisieren“ ausführen (oder Docker-Container neu starten).
Die Datenbank wird beim Start automatisch angepasst.

Weitere Tasks: „Test-Nextcloud stoppen“, „… zurücksetzen (alle Testdaten löschen)“, „… Log anzeigen“.

Eine bestimmte Nextcloud-Version testen (z. B. die von Hetzner): im Terminal
`$env:NC_VERSION="31"; docker compose -f dev/docker-compose.yml up -d` (PowerShell).

---

## 2. Im Nextcloud App Store veröffentlichen

Bei Hetzner Storage Share lassen sich nur Apps aus dem offiziellen App Store installieren.
Die App-ID `protokoll` ist dort noch frei (Stand 18.12.2026). Der Ablauf, einmalig:

1. **GitHub-Repository anlegen** (öffentlich), `github.com/BenvBoheemen/protokoll`, und diesen Ordner hochladen.
   (`appinfo/info.xml` verweist bereits auf `github.com/BenvBoheemen/protokoll`.)
2. **Schlüssel und Zertifikatsanfrage erzeugen** (z. B. in Git Bash oder WSL):
   ```
   mkdir -p ~/.nextcloud/certificates && cd ~/.nextcloud/certificates
   openssl req -nodes -newkey rsa:4096 -keyout protokoll.key -out protokoll.csr -subj "/CN=protokoll"
   ```
   Die Datei `protokoll.key` geheim halten und nie hochladen.
3. **Zertifikat beantragen:** Pull Request an
   [nextcloud/app-certificate-requests](https://github.com/nextcloud/app-certificate-requests)
   mit der Datei `protokoll/protokoll.csr`. Nach der Prüfung (meist einige Tage) kommt `protokoll.crt` zurück.
4. **Auf [apps.nextcloud.com](https://apps.nextcloud.com) anmelden** (mit GitHub) und unter
   *Developer → Register app* das Zertifikat einfügen sowie die Signatur der App-ID:
   ```
   echo -n "protokoll" | openssl dgst -sha512 -sign ~/.nextcloud/certificates/protokoll.key | openssl base64
   ```
5. **Release bauen:** In VS Code Task „Release-Paket bauen (protokoll.tar.gz)“ → `build/protokoll.tar.gz`.
   Auf GitHub ein Release (z. B. `v1.0.0`) anlegen und die Datei dort anhängen.
6. **Release signieren und hochladen:**
   ```
   openssl dgst -sha512 -sign ~/.nextcloud/certificates/protokoll.key build/protokoll.tar.gz | openssl base64
   ```
   Auf apps.nextcloud.com unter *Developer → Upload app release* den Download-Link des GitHub-Release
   und diese Signatur eintragen.
7. **In der Hetzner-Nextcloud installieren:** *Apps → Büro & Text* (oder Suche „Protokoll“) → *Herunterladen und aktivieren*.

Für spätere Updates: Versionsnummer in `appinfo/info.xml` erhöhen, Schritte 5 und 6 wiederholen.
Nextcloud bietet das Update dann automatisch an.

Offizielle Doku: <https://nextcloudappstore.readthedocs.io/en/latest/developer.html>
