# Zusammenfassung: Trainingsplan, Ernährung und GymBuddy

Stand: 18.12.2026

## 1. Trainingsplan ([trainingsplan.md](trainingsplan.md))
- **Ziel:** Kraft aufbauen und eine athletische Figur bekommen, im Stil von Hemsworth oder Ritchson. Ausgangsdaten: 105 kg, 187 cm, 34 Jahre. Aktuelle Phase ist **Definition**. Der Lean Bulk beginnt, wenn Taille, Fotos und Körperfett-Trend (ca. 12–15 %) passen, nicht bei einem festen Gewicht.
- **Aufbau (Plan v6):** rollierender **3-Tage-Zyklus A → B → C** ohne feste Wochentage, 63 Sätze pro Runde, je 65–70 min. Bei 3 Einheiten pro Woche ist eine Runde eine Woche, jeder Muskel kommt 2–3× dran. Schwerpunkt auf Schultern und Rücken.
  - **A, Ganzkörper Kraft:** Kniebeuge, Bankdrücken LH, Rudern Brustauflage, Beinbeuger sitzend, Seitheben Kabel + Wadenheben, SZ-Curls + French Press
  - **B, Oberkörper:** Military Press, Latzug breit, Schrägbank KH, LH-Rudern, Seitheben KH + Reverse Butterfly, Bayesian Curls + Trizeps über Kopf
  - **C, Ganzkörper Hypertrophie:** RDL, Beinpresse, Dips, Latzug eng, Seitheben Maschine + Face Pulls, Beinstrecker, Kabel-Crunch
- **Basketball-Regel:** Am Tag nach Basketball kommt B dran, danach der ausgelassene Tag.
- **Steuerung:** Doppelte Progression, Blöcke aus 6 Runden (5 Aufbau, 1 Deload), keine Einstiegsrunde mehr. Die Herleitung steht im Bericht unter `reports/`.

## 2. Ernährungsplan ([ernaehrungsplan.md](ernaehrungsplan.md))
- **Werte:** Etwa 2.600 kcal im Schnitt und 170–190 g Protein (Ziel ~180 g). Grundlage: Erhaltungsbedarf etwa 2.950–3.100 kcal. Ziel ist ein Gewichtsverlust von etwa 0,5 % pro Woche.
- **Rezepte:** Vegetarisch (ovo-lacto), nicht scharf, maximal 20 Minuten. Das ergibt 3 Mahlzeiten und 1 Snack mit Makros. Statt eines Wochenplans gibt es 4 Trainingstag- und 3 Ruhetag-Pläne, passend zum rollierenden Training.
- **Einkaufsliste:** Produkte von Knuspr, z. B. Skyr, körniger Frischkäse, Hüttenkäse, Räuchertofu, Whey, Linsen und Edamame.
- **In der App:** Unter *Ernährung heute* Gerichte antippen, GymBuddy zählt kcal und Protein gegen das Tagesziel. Die Seite *Rezepte, Tagespläne & Einkaufsliste* zeigt alle Rezepte mit Zutaten. Jede Zutat ist mit Knuspr verlinkt, ein Tagesplan lässt sich mit einem Tipp erfassen, die Einkaufsliste lässt sich abhaken.
- **Offene Punkte:** Kreatin war bei Knuspr nicht zu finden. Das Budget von 80–100 € ist geschätzt und nicht geprüft.

## 3. App-Marktanalyse ([app-marktanalyse.md](app-marktanalyse.md))
Verglichen wurden Hevy, Strong, Jefit, Fitbod und Alpha Progression. GymBuddy war schon sehr vollständig, bei Progression, Erholung und Garmin sogar weiter als die meisten Apps.
- **Erste Runde übernommen:** Übung tauschen, Körpergewicht, Zusammenfassung nach dem Training, mehr als 3 Trainingstage.
- **Zweite Runde übernommen:** Serie (Hevy), Trainingskalender (Hevy, Strong), Körpermaße (Strong, Jefit), Ernährung und ein UI nach aktuellen Standards.
- **Bewusst nicht umgesetzt:** Progress-Fotos, Social-Feed, ein KI-Plangenerator und eine Uhr-App.

## 4. Funktionen in GymBuddy

### Training
- **Plan A–C (v6):** rollierender 3-Tage-Zyklus. Die App schlägt den nächsten Tag der Runde vor, egal an welchem Wochentag.
- **Tag B vorziehen:** Link unter dem Start-Knopf. Hat Garmin gestern oder heute Basketball erfasst, ist er hervorgehoben. Danach schlägt die App den ausgelassenen Tag vor.
- **Einheiten pro Woche:** 3 (Standard) oder 4, einstellbar unter *Plan → Trainingsblock*. Danach richten sich Wochenziel, Serie und das Pausenfenster: Bei 3 Einheiten sind bis zu 2 Ruhetage im grünen Bereich (z. B. Fr → Mo).
- **Verlauf aus Plan v5:** bleibt erhalten. Alte Trainings tragen den Zusatz „(Plan A–D)“, gestrichene Übungen stehen unter *Fortschritt → Frühere Übungen*. Mit v6 hat ein neuer Block begonnen.
- **Start-Knopf:** Die Karte „Nächstes Training“ zeigt den idealen Zeitpunkt und startet den nächsten Tag direkt.
- **Übungen tauschen:** „⇄ Tauschen“ gilt nur heute oder dauerhaft im Plan. Jede Übung behält ihren eigenen Verlauf.
- **Ausführung:** Jede Karte zeigt einen kurzen Technik-Tipp, eine Animation und einen Link direkt zur passenden Übungsseite auf modusx.de. Für Alternativen ohne eigene Seite öffnet sich die Suche von modusx.de.
  - Die Animation blendet Start- und Endposition im Wechsel über, wie ein GIF.
  - Die Bilder stammen aus der Open-Source-Datenbank free-exercise-db und funktionieren offline.
  - modusx-Bilder wurden wegen des Urheberrechts nicht genutzt, die Anleitungen bleiben als Link.
- **Reihenfolge ändern:** Im Sortiermodus steht unten „Reihenfolge übernehmen“ statt „Training speichern“, „Verwerfen“ ist ausgeblendet.
- **Heute auslassen:** Eine Übung lässt sich für ein einzelnes Training entfernen und mit „Zurückholen“ wieder an ihren Platz holen.
- **Satz abhaken:** Der Haken federt kurz, die Werte werden grün. Auf Android vibriert das Handy kurz.
- **Zusammenfassung nach dem Training:** Dauer, Sätze, Volumen im Vergleich zum letzten Mal und neue Bestleistungen.

### Coach
- Erkennt Stagnation und schlägt einen Neustart mit −10 % vor.
- Empfiehlt einen frühen Deload, wenn mehrere Übungen stagnieren.
- Bietet einen „Leichten Tag“ an, wenn die Garmin-Werte schlecht sind.
- Passt Pausen und Gewicht an, je nachdem wie viele Wiederholungen noch gegangen wären (RIR).
- Zeigt fällige Gewichtssteigerungen an.
- Gleicht das Abnehmtempo mit dem Ziel ab. Sinkt die Taille, während die Waage steht, rät er, die Kalorien nicht zu senken, denn dann läuft eine Rekomposition.
- Meldet zu wenig Protein, wenn der Schnitt an mindestens 3 erfassten Tagen der letzten Woche unter 160 g liegt.

### Motivation und Verlauf
- **Wochenziel und Serie:** Ein Ring zeigt „x von 3 diese Woche“ und wie viele Einheiten in wie vielen Tagen noch fehlen. Daneben steht, wie viele Wochen in Folge das Ziel erreicht wurde.
- **Trainingskalender:** Unter *Verlauf* die letzten 12 Wochen, Farbe = Tag A, B oder C.

### Körper und Ernährung
- **Körpergewicht und Taille:** Eintrag mit Wochentrend und Abgleich mit dem Ziel (Definition, Rekomposition oder Lean Bulk), dazu der Taillenumfang mit Kurve.
- **Ernährung heute:** Gerichte aus dem Ernährungsplan antippen oder eigene kcal und Protein eintragen.
  - Balken zeigen den Stand gegen 180 g Protein und das Kalorienziel: in der Definition 2.675 kcal am Trainingstag und 2.400 kcal am Ruhetag.
  - Rezepte mit Knuspr-Links, 7 Tagespläne und eine Einkaufsliste zum Abhaken (bleibt nur auf dem Handy, nicht in Drive).
  - Gewicht, Taille und Ernährung gehen über Drive auch in die Google-Tabelle, als Blätter „Körpergewicht“ und „Ernährung“.

### Design
- **Navigation unten:** mit Symbolen, mit dem Daumen erreichbar. Erneutes Antippen scrollt nach oben.
- **Kopfzeile:** großer Titel pro Bereich. Kopfzeile und Navigation sind durchscheinend mit Unschärfe.
- **Training:** Pausentimer und Speichern sitzen in einer schwebenden Leiste.
- **Optik:** weichere Karten, Auswahlschalter im iOS-Stil, sanfte Übergänge. Bei „Bewegung reduzieren“ im System sind die Animationen aus.
- **Farben:** heller und dunkler Modus. Die Tagesfarben folgen den Hantelscheiben.

## 5. Technik und Stand
- Alle Änderungen liegen auf `main`. Damit eine neue Version lädt, die App einmal ganz schließen und wieder öffnen. Der Offline-Speicher ist auf Version v25.
- **Getestet:**
  - Die früheren Funktionen im Browser mit den echten Trainingsdaten.
  - Serie, Kalender, Taille, Ernährung und das neue UI im Browser mit Testdaten, hell und dunkel.
  - Plan v6 im Browser: Umstellung von A–D, Reihenfolge A → B → C, „Tag B vorziehen“ und Rundenwechsel.
  - Auf dem Handy steht der Test noch aus.
- Zugangsdaten wie das Garmin-Secret sind nicht im Repo.

## 6. Offen
- **Kreatin:** Bei Knuspr nicht gefunden, eine andere Quelle ist nötig.
- **Körpergewicht und Taille:** Gewicht 3–4× pro Woche, Taille 1× pro Woche eintragen. Der Coach braucht die Werte für seine Tipps zum Abnehmtempo.
- **Ernährung:** Die Mahlzeiten möglichst täglich antippen, damit der Protein-Hinweis greift.
- **Neues UI auf dem Handy prüfen,** vor allem die Navigation unten und die schwebende Leiste im Training.
