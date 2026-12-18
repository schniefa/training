# Zusammenfassung: Trainingsplan, Ernährung und GymBuddy

Stand: 18.12.2026

## 1. Trainingsplan ([trainingsplan.md](trainingsplan.md))
- **Ziel:** Kraft aufbauen und eine athletische Figur bekommen, im Stil von Hemsworth oder Ritchson. Ausgangsdaten: 105 kg, 187 cm, 34 Jahre. Aktuelle Phase ist **Definition**, ein Lean Bulk folgt ab etwa 90–95 kg.
- **Aufbau:** 4-Tage-Split Oberkörper/Unterkörper. Jede Übung hat mindestens eine Alternative. Kabel-Schulterübungen sind auf eine reduziert (Seitheben am Kabel).
  - **A, Oberkörper Kraft:** Bankdrücken LH, LH-Rudern, Latzug breit, Military Press stehend, Seitheben Kabel, SZ-Curls und French Press, Hängendes Beinheben
  - **B, Unterkörper Kraft:** Kniebeuge, RDL, Bulgarian Split Squats, Beinbeuger sitzend, Wadenheben stehend, Kabel-Crunch
  - **C, Oberkörper Volumen:** Schrägbank KH 30°, Rudern Maschine, Dips, Latzug eng, Seitheben KH, Reverse Butterfly, Bayesian Curls, Trizeps über Kopf
  - **D, Unterkörper Volumen:** Beinpresse, Hip Thrust, Beinstrecker, Beinbeuger liegend, Wadenheben sitzend, Ab-Wheel
- **Steuerung:** Doppelte Progression und Blöcke aus 6 Runden mit Deload. Die Startgewichte stammen aus dem bisherigen Log.

## 2. Ernährungsplan ([ernaehrungsplan.md](ernaehrungsplan.md))
- **Werte:** Etwa 2.600 kcal und etwa 190 g Protein. Grundlage: TDEE etwa 3.200 kcal. Ziel ist ein Gewichtsverlust von 0,4–0,75 % pro Woche.
- **Rezepte:** Vegetarisch (ovo-lacto), nicht scharf, maximal 20 Minuten. Das ergibt 3 Mahlzeiten und 1 Snack mit Makros sowie einen Wochenplan.
- **Einkaufsliste:** Produkte von Knuspr, z. B. Skyr, körniger Frischkäse, Hüttenkäse, Räuchertofu, Whey, Linsen und Edamame.
- **Offene Punkte:** Kreatin war bei Knuspr nicht zu finden. Das Budget von 80–100 € ist geschätzt und nicht geprüft.

## 3. App-Marktanalyse ([app-marktanalyse.md](app-marktanalyse.md))
Verglichen wurden Hevy, Strong, Jefit, Fitbod und Alpha Progression. Was GymBuddy daraus übernommen hat, steht in Abschnitt 4. Bewusst nicht umgesetzt: Progress-Fotos, Social-Feed, ein KI-Plangenerator und eine Uhr-App.

## 4. Neue Funktionen in GymBuddy
- **Neuer Plan A–D:** Der bisherige Verlauf bleibt erhalten, und mit dem neuen Plan hat ein neuer Block begonnen.
- **Übungen tauschen:** „⇄ Tauschen“ gilt nur heute oder dauerhaft im Plan. Jede Übung behält ihren eigenen Verlauf.
- **Ausführungshinweis:** Jede Karte zeigt einen kurzen Tipp zur Technik.
- **Zusammenfassung nach dem Training:** Dauer, Sätze, Volumen im Vergleich zum letzten Mal und neue Bestleistungen.
- **Körpergewicht:** Eintrag mit Trend und Abgleich mit dem Ziel (Definition, Recomp oder Aufbau). Die Werte gehen auch ins Google Sheet.
- **Coach:**
  - Erkennt Stagnation und schlägt einen Neustart mit −10 % vor.
  - Empfiehlt einen frühen Deload, wenn mehrere Übungen stagnieren.
  - Bietet einen „Leichten Tag“ an, wenn die Garmin-Werte schlecht sind.
  - Passt Pausen und Gewicht an, je nachdem wie viele Wiederholungen noch gegangen wären (RIR).
  - Zeigt fällige Gewichtssteigerungen an.
- **Animation zu jeder Übung:** Start- und Endposition werden im Wechsel überblendet, wie ein GIF. Die Bilder stammen aus der Open-Source-Datenbank free-exercise-db und funktionieren offline. modusx-Bilder wurden wegen des Urheberrechts nicht genutzt, die Anleitungen bleiben als Link.
- **Reihenfolge ändern:** Im Sortiermodus steht unten „Reihenfolge übernehmen“ statt „Training speichern“, und „Verwerfen“ ist ausgeblendet.
- **Heute auslassen:** Eine Übung lässt sich für ein einzelnes Training entfernen und mit „Zurückholen“ wieder an ihren Platz holen.

- **Serie und Kalender:** Wochenziel als Ring, Wochen in Folge, Kalender der letzten 12 Wochen.
- **Taillenumfang:** neben dem Gewicht. Der Coach erkennt eine Rekomposition (Taille sinkt, Gewicht steht).
- **Ernährung heute:** Gerichte aus dem Ernährungsplan antippen, kcal und Protein gegen das Ziel. Der Coach meldet zu wenig Protein.
- **Neues UI:** Navigation unten, großer Start-Knopf, schwebende Trainingsleiste, durchscheinende Leisten, Übergänge.

## 5. Technik und Stand
- Alle Änderungen liegen auf `main`. Damit eine neue Version lädt, die App einmal ganz schließen und wieder öffnen.
- Jede Funktion wurde im Browser mit den echten Trainingsdaten getestet. Zugangsdaten wie das Garmin-Secret sind nicht im Repo.

## 6. Offen
- **Kreatin:** Bei Knuspr nicht gefunden, eine andere Quelle ist nötig.
- **Körpergewicht:** Regelmäßig in GymBuddy eintragen. Der Coach braucht diese Werte für seine Tipps zum Abnehmtempo.
