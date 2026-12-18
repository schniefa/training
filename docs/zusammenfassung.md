# Zusammenfassung: Trainingsplan, Ernährung und GymBuddy

Stand: 18.12.2026

## 1. Trainingsplan ([trainingsplan.md](trainingsplan.md))
- **Ziel:** Kraft aufbauen und eine athletische Figur bekommen, im Stil von Hemsworth oder Ritchson. Ausgangsdaten: 105 kg, 187 cm, 34 Jahre. Aktuelle Phase ist **Definition**, ein Lean Bulk folgt ab etwa 90–95 kg.
- **Aufbau:** 4-Tage-Split Oberkörper/Unterkörper, rollierend mit **3 Einheiten pro Woche** (A, B, C, dann D, A, B …). Jede Muskelgruppe kommt so etwa 1,5× pro Woche dran. Jede Übung hat mindestens eine Alternative. Kabel-Schulterübungen sind auf eine reduziert (Seitheben am Kabel).
  - **A, Oberkörper Kraft:** Bankdrücken LH, LH-Rudern, Latzug breit, Military Press stehend, Seitheben Kabel, SZ-Curls und French Press, Hängendes Beinheben
  - **B, Unterkörper Kraft:** Kniebeuge, RDL, Bulgarian Split Squats, Beinbeuger sitzend, Wadenheben stehend, Kabel-Crunch
  - **C, Oberkörper Volumen:** Schrägbank KH 30°, Rudern Maschine, Dips, Latzug eng, Seitheben KH, Reverse Butterfly, Bayesian Curls, Trizeps über Kopf
  - **D, Unterkörper Volumen:** Beinpresse, Hip Thrust, Beinstrecker, Beinbeuger liegend, Wadenheben sitzend, Ab-Wheel
- **Steuerung:** Doppelte Progression und Blöcke aus 6 Runden mit Deload. Die Startgewichte stammen aus dem bisherigen Log.

## 2. Ernährungsplan ([ernaehrungsplan.md](ernaehrungsplan.md))
- **Werte:** Etwa 2.600 kcal und etwa 190 g Protein. Grundlage: TDEE etwa 3.200 kcal. Ziel ist ein Gewichtsverlust von 0,4–0,75 % pro Woche.
- **Rezepte:** Vegetarisch (ovo-lacto), nicht scharf, maximal 20 Minuten. Das ergibt 3 Mahlzeiten und 1 Snack mit Makros sowie einen Wochenplan.
- **Einkaufsliste:** Produkte von Knuspr, z. B. Skyr, körniger Frischkäse, Hüttenkäse, Räuchertofu, Whey, Linsen und Edamame.
- **In der App:** Die Gerichte lassen sich unter *Ernährung heute* antippen. GymBuddy zählt kcal und Protein gegen das Tagesziel.
- **Offene Punkte:** Kreatin war bei Knuspr nicht zu finden. Das Budget von 80–100 € ist geschätzt und nicht geprüft.

## 3. App-Marktanalyse ([app-marktanalyse.md](app-marktanalyse.md))
Verglichen wurden Hevy, Strong, Jefit, Fitbod und Alpha Progression. GymBuddy war schon sehr vollständig, bei Progression, Erholung und Garmin sogar weiter als die meisten Apps.
- **Erste Runde übernommen:** Übung tauschen, Körpergewicht, Zusammenfassung nach dem Training, mehr als 3 Trainingstage.
- **Zweite Runde übernommen:** Serie (Hevy), Trainingskalender (Hevy, Strong), Körpermaße (Strong, Jefit), Ernährung und ein UI nach aktuellen Standards.
- **Bewusst nicht umgesetzt:** Progress-Fotos, Social-Feed, ein KI-Plangenerator und eine Uhr-App.

## 4. Funktionen in GymBuddy

### Training
- **Plan A–D:** 4-Tage-Split Oberkörper/Unterkörper, rollierend.
- **Einheiten pro Woche:** 3 (Standard) oder 4, einstellbar unter *Plan → Trainingsblock*. Danach richten sich Wochenziel, Serie und das Pausenfenster: Bei 3 Einheiten sind bis zu 2 Ruhetage im grünen Bereich (z. B. Fr → Mo). Der bisherige Verlauf bleibt erhalten, mit dem neuen Plan hat ein neuer Block begonnen.
- **Start-Knopf:** Die Karte „Nächstes Training“ zeigt den idealen Zeitpunkt und startet den nächsten Tag direkt.
- **Übungen tauschen:** „⇄ Tauschen“ gilt nur heute oder dauerhaft im Plan. Jede Übung behält ihren eigenen Verlauf.
- **Ausführung:** Jede Karte zeigt einen kurzen Technik-Tipp und eine Animation.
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
- Meldet zu wenig Protein, wenn der Schnitt an mindestens 3 erfassten Tagen der letzten Woche mehr als 25 g unter 190 g liegt.

### Motivation und Verlauf
- **Wochenziel und Serie:** Ein Ring zeigt „x von 3 diese Woche“ und wie viele Einheiten in wie vielen Tagen noch fehlen. Daneben steht, wie viele Wochen in Folge das Ziel erreicht wurde.
- **Trainingskalender:** Unter *Verlauf* die letzten 12 Wochen, Farbe = Tag A–D.

### Körper und Ernährung
- **Körpergewicht und Taille:** Eintrag mit Wochentrend und Abgleich mit dem Ziel (Definition, Rekomposition oder Lean Bulk), dazu der Taillenumfang mit Kurve.
- **Ernährung heute:** Gerichte aus dem Ernährungsplan antippen oder eigene kcal und Protein eintragen.
  - Balken zeigen den Stand gegen 190 g Protein und das Kalorienziel: in der Definition 2.675 kcal am Trainingstag und 2.400 kcal am Ruhetag.
  - Gewicht, Taille und Ernährung gehen über Drive auch in die Google-Tabelle, als Blätter „Körpergewicht“ und „Ernährung“.

### Design
- **Navigation unten:** mit Symbolen, mit dem Daumen erreichbar. Erneutes Antippen scrollt nach oben.
- **Kopfzeile:** großer Titel pro Bereich. Kopfzeile und Navigation sind durchscheinend mit Unschärfe.
- **Training:** Pausentimer und Speichern sitzen in einer schwebenden Leiste.
- **Optik:** weichere Karten, Auswahlschalter im iOS-Stil, sanfte Übergänge. Bei „Bewegung reduzieren“ im System sind die Animationen aus.
- **Farben:** heller und dunkler Modus. Die Tagesfarben folgen den Hantelscheiben.

## 5. Technik und Stand
- Alle Änderungen liegen auf `main`. Damit eine neue Version lädt, die App einmal ganz schließen und wieder öffnen. Der Offline-Speicher ist auf Version v23.
- **Getestet:**
  - Die früheren Funktionen im Browser mit den echten Trainingsdaten.
  - Serie, Kalender, Taille, Ernährung und das neue UI im Browser mit Testdaten, hell und dunkel.
  - Auf dem Handy steht der Test noch aus.
- Zugangsdaten wie das Garmin-Secret sind nicht im Repo.

## 6. Offen
- **Kreatin:** Bei Knuspr nicht gefunden, eine andere Quelle ist nötig.
- **Körpergewicht und Taille:** Gewicht 3–4× pro Woche, Taille 1× pro Woche eintragen. Der Coach braucht die Werte für seine Tipps zum Abnehmtempo.
- **Ernährung:** Die Mahlzeiten möglichst täglich antippen, damit der Protein-Hinweis greift.
- **Neues UI auf dem Handy prüfen,** vor allem die Navigation unten und die schwebende Leiste im Training.
