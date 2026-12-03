# Lern-Suite

## Atrium · Latein lernen

Atrium begleitet beide Bände von **ROMA A** (Lektionen 1–30) mit selbst erstellten Übungen zu Wortschatz und Grammatik. In der Übersicht lässt sich die aktuelle Unterrichtslektion einstellen. Die Vorauswahl ist **Lektion 9 „Flucht aus Pompeji“**.

- Zehn Aufgaben pro Tagesrunde: fällige Wiederholungen zuerst, dazu wenige neue Wörter. Falsch gelöste Aufgaben kommen am Rundenende noch einmal.
- Neue Vokabeln werden angekreuzt. Sobald ein Wort zweimal gewusst wurde, wird es eingetippt. Falsche Antworten haben dieselbe Wortart, oft auch ein ähnlich aussehendes Wort.
- Lernformen im Wortschatz (Genitiv und Genus, Stammformen, Adjektivendungen). Bekannte Wörter fragen manchmal nach Genitiv, Genus oder Perfekt.
- Ein Formen-Trainer erzeugt Aufgaben zu Deklination, Konjugation und KNG aus dem Wortschatz bis zur Unterrichtslektion. Zwei Formen-Aufgaben sind in jeder Tagesrunde.
- Eine Satz-Werkstatt mit 90 Sätzen zu den Grammatikthemen aller Lektionen: Prädikat und Subjekt finden, Übersetzungen aus Wortkarten bauen. Ein Satz ist in jeder Tagesrunde.
- Merkhilfen aus Fremdwörtern für rund 400 Vokabeln (*aqua* → Aquarium) und Vorlesen über die Sprachausgabe des Browsers.
- Gemeinsam lernen: Abfragen durch Eltern (sie sehen die Lösung und werten), ein Lateinduell zu zweit an einem Gerät (ohne Einfluss auf den Lernstand) und ein Wochenbericht zum Teilen.
- Bilder zum Lernfortschritt: ein Wappenbild pro Lektion (grau, mit Siegel golden, mit Meistersiegel im Lorbeerkranz) und eine Stadt Rom, die mit den Siegeln um neun Bauwerke wächst. Die Bilder in `atrium/emblems.js` sind vorläufige Platzhalter und müssen ersetzt werden (siehe `OFFENE_PUNKTE.md`).
- Klassenarbeits-Modus: Datum und Lektionen eintragen, Countdown auf der Übersicht, jede Karte aus dem Stoff kommt spätestens am Vortag noch einmal dran. Bei 80 % sicheren Wörtern gibt es einen Münzbonus.
- Ein Lernweg mit einem Siegel pro Lektion (der Lektionscheck prüft Wörter, Grammatik und Formen) und einer Urkunde zum Abschluss.
- Der Fortschritt zeigt, wie viele Wörter pro Lektion sicher sitzen, und listet wackelige Aufgaben zum gezielten Üben. Mit Siegel und 80 % sicheren Wörtern wird ein Lektionssiegel zum Meistersiegel.
- Wagenrennen mit Lateintoren, fünf weitere Minispiele, 45 römische Fundstücke (ihr lateinischer Name kommt als Bonusvokabel ins Lernset) und eine Galerie für eigene Bodenmosaike.

### Starten

Die [Offline-Datei](offline/Atrium-Latein.html) herunterladen und im Browser öffnen. Sie enthält alle für die App benötigten Dateien.

Die [Webfassung auf GitHub Pages](https://abaron-lab.github.io/lern-suite/atrium/) lässt sich direkt im Browser öffnen. Zum lokalen Start der statischen App im Repository ausführen:

```sh
python3 -m http.server --directory atrium 8000
```

Dann [localhost:8000](http://localhost:8000) öffnen. Im Gastmodus speichert Atrium den Lernfortschritt lokal im Browser und pro App-Adresse.

Nach Änderungen an `atrium/` die Offline-Datei mit `python3 tools/build-offline.py` neu erzeugen.

### Grundlagen

Die Lektionstitel und Grammatikthemen folgen den [Arbeitsplänen des ROMA-A-Verlags](https://www.ccbuchner.de/produkt/roma-a-textband-3028). Die Vokabeln sind eine Auswahl für das Training. Die Schriftlizenzen stehen bei [DM Sans](atrium/assets/DM-Sans-OFL.txt) und [Baskervville](atrium/assets/Baskervville-OFL.txt).

### Lernkonten einrichten

Lernkonten sind optional. Mit einer bestätigten E-Mail-Adresse und einem Passwort lässt sich derselbe Lernstand in der Webfassung auf mehreren Geräten nutzen. Bei einem neuen Konto kann der vorhandene Gast-Lernstand übernommen werden. Haben zwei Geräte zeitgleich unterschiedliche Änderungen gespeichert, fragt Atrium, welcher Stand weitergeführt werden soll.

1. Ein Supabase-Projekt anlegen und die [SQL-Migration](supabase/migrations/20261127000000_atrium_progress.sql) ausführen. Die Datenbankregeln erlauben jedem angemeldeten Konto nur den Zugriff auf den eigenen Lernstand.
2. Unter **Authentication → Sign In / Providers → Email** E-Mail-Anmeldung und **Confirm email** aktivieren. Für Registrierungen außerhalb des Projektteams einen eigenen SMTP-Absender konfigurieren. Die Standardvorlagen für die E-Mail-Bestätigung und das Zurücksetzen des Passworts verwenden den Bestätigungslink.
3. In **Authentication → URL Configuration** die beiden GitHub-Pages-Adressen eintragen.
   - **Site URL** `https://abaron-lab.github.io/lern-suite/`
   - **Redirect URLs** `https://abaron-lab.github.io/lern-suite/atrium/` für die E-Mail-Bestätigung und das Zurücksetzen des Passworts. Beim lokalen Test zusätzlich `http://localhost:8000/` freigeben.
4. Im Supabase-Dashboard das Projekt öffnen. Unter **Settings → API Keys** steht der **Publishable key** mit dem Präfix `sb_publishable_`. Die Projekt-URL (`https://<projekt>.supabase.co`) steht im Dialog **Connect**. Beide Werte in [`atrium/account-config.js`](atrium/account-config.js) eintragen. Der Publishable Key ist für den Browser bestimmt. Secret Key und `service_role` gehören ausschließlich auf den Server. Der Webclient lädt die fest versionierte Supabase-Bibliothek über jsDelivr und prüft ihre Prüfsumme.

Ohne diese Konfiguration bleibt Atrium im Gastmodus. Die separate Offline-HTML speichert den Lernstand lokal. Das Lernkonto benötigt weder einen Namen noch das Geburtsdatum oder die Schule. Die E-Mail-Bestätigung prüft den Zugriff auf das angegebene Postfach.
