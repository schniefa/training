# GymBuddy: Marktanalyse und Änderungen

Stand: 18.12.2026. Verglichen wurden die verbreiteten Trainings-Tracker Hevy, Strong, Jefit, Fitbod und Alpha Progression. Bewertet ist nur, was im Gym am Handy zählt. Social-Feeds, Smartwatch-Apps und KI-Trainer lasse ich bewusst weg.

## Was die Apps bieten
| Funktion | Hevy | Strong | Jefit | Fitbod | Alpha Progr. | GymBuddy vorher | GymBuddy jetzt |
|---|---|---|---|---|---|---|---|
| Pläne / Routinen, eigene Übungen | ✓ (frei max. 4) | ✓ (frei max. 3) | ✓ | generiert | ✓ | ✓ 3 Tage | ✓ **4 Tage** |
| Übung im Training tauschen (Alternativen) | ✓ Replace | – | ✓ | ✓ | Filter nach Gerät | – | ✓ **neu** |
| Letzte Werte je Satz sichtbar | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Gewichts- und Wdh.-Vorschlag | – | – | – | ✓ | ✓ Pro | ✓ doppelte Progression | ✓ |
| RIR / RPE erfassen | Pro | nur RPE | – | – | ✓ | ✓ RIR | ✓ |
| Pausentimer, startet beim Abhaken | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ mit Ton und Vibration | ✓ |
| Aufwärm- und Scheibenrechner | Scheiben | ✓ beides (Pro) | – | – | – | ✓ beides | ✓ |
| Supersätze | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Ausführungshinweise / Anleitung | Video | Bild | Video | Video | Video | Link | Link + **Kurzhinweis in der Karte** |
| Rekorde (PR) | ✓ | ✓ | ✓ | – | ✓ | ✓ Hinweis beim Satz | ✓ |
| Zusammenfassung nach dem Training | ✓ | ✓ | ✓ | ✓ | ✓ | nur kurze Meldung | ✓ **neu**: Dauer, Sätze, Volumen im Vergleich, Rekorde |
| Körpergewicht / Maße | frei: Gewicht | ✓ | ✓ | – | – | – | ✓ **neu**: Gewicht mit Zielrate |
| Sätze pro Muskelgruppe, Erholung | Pro | – | ✓ | ✓ Erholung | ✓ | ✓ inkl. Garmin | ✓ |
| Periodisierung, Deload | – | – | Elite | – | ✓ | ✓ 6 Runden | ✓ |
| Wochenziel | ✓ Streak | – | – | – | – | Anzahl | ✓ **„x von 4“** |
| Offline, Daten exportieren | ✓ | ✓ CSV | ✓ | ✓ | ✓ | ✓ CSV, JSON, Google Sheets | ✓ + Blatt „Körpergewicht“ |
| Dunkler Modus, große Bedienelemente | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

**Ergebnis:** GymBuddy war schon sehr vollständig, bei Progression, Erholung und Garmin sogar weiter als die meisten Apps. Gefehlt haben vier Dinge, die alle großen Apps haben und die für deinen Plan wichtig sind:
1. **Übung tauschen** mit vorgeschlagenen Alternativen, wenn ein Gerät besetzt ist oder etwas zwickt.
2. **Körpergewicht** mit Trend. Ohne das lassen sich Definition oder Aufbau nicht steuern.
3. **Zusammenfassung** direkt nach dem Training.
4. **Mehr als 3 Trainingstage** für den Ober-/Unterkörper-Split.

## Umgesetzte Änderungen
1. **4-Tage-Plan (Plan v5).** Tage A–D (Tag D in Violett), eine Runde = 4 Trainings, ein Block = 6 Runden. Beim ersten Start migriert die App einmalig: Neuer Block, nächster Tag ist A. Alte Einheiten bleiben im Verlauf mit „(alter Plan)“ beschriftet und zählen nicht als neuer Tag A–D. Gleiche Übungen behalten ihre IDs und damit Verlauf, Rekorde und Gewichtsvorschläge.
2. **⇄ Tauschen** in jeder Übungskarte: Alternativen mit „Zuletzt …“-Wert und Anleitung. **Heute** gilt nur für dieses Training, **Im Plan** ersetzt die Übung dauerhaft. Die App erkennt Übungen aus dem alten Plan am Namen, zum Beispiel Schulterdrücken KH sitzend mit deinen 20 kg × 8 vom 10.12. Alternativen und Kurzhinweise lassen sich im Plan-Editor bearbeiten.
3. **Ausführungshinweis** bei wichtigen Übungen direkt unter dem Namen, zum Beispiel Dips nur bis parallel oder Myo-Reps beim letzten Seitheben-Satz.
4. **Zusammenfassung nach dem Speichern:** Minuten, Sätze, Volumen mit Prozentvergleich zum letzten gleichen Tag und neue Rekorde.
5. **Körpergewicht** unter *Analyse*: Eintrag pro Tag, Wochenmittel, Veränderung in % pro Woche, Ziel wählbar (Definition −0,4 bis −0,75 % als Standard, Rekomposition ±0,15 %, Lean Bulk +0,25 bis +0,5 %). Dazu ein konkreter Kalorientipp und eine Kurve. Synchronisiert über Drive und erscheint als eigenes Blatt in der Google-Tabelle.
6. **Erinnerung und Pausenfenster** auf den Wechsel von Ober- und Unterkörper angepasst: ideal nach 1 Tag, spätestens nach 2 Tagen.
7. **Wochenziel** „x von 4 Einheiten“ in der Blockübersicht.
8. Feedback-Abfrage und Satzanpassung beziehen sich nur noch auf Einheiten des neuen Plans.
9. Service-Worker-Cache auf v16, damit das Update auf dem Handy ankommt.

## Bewusst nicht umgesetzt
- **Progress-Fotos:** Sie bräuchten viel Speicher im Drive-Sync. Fotos in der Handy-Galerie reichen.
- **Satztypen** (Aufwärm-, Drop-, Failure-Satz): GymBuddy zeigt Aufwärmsätze getrennt an, Drop-Sätze sieht dein Plan nicht vor.
- **Benachrichtigung bei gesperrtem Bildschirm:** Als Web-App auf dem iPhone nicht zuverlässig. Stattdessen bleibt der Bildschirm während des Trainings an.
- **Social-Feed, KI-Plangenerator, Uhr-App:** Für dich ohne Nutzen. Der Plan ist fest, Garmin ist schon angebunden.

## Quellen
- [Jefit: Fitbod vs Strong vs Jefit vs Hevy (2026)](https://www.jefit.com/blog/fitbod-vs-strong-vs-jefit-vs-hevy) – vom Hersteller Jefit
- [Hevy Features Guide (Help Center)](https://help.hevyapp.com/hc/en-us/articles/33106320824727-Everything-You-Need-to-Know-About-the-Hevy-App-2025-Features-Guide)
- [Strong im App Store](https://apps.apple.com/app/strong/id464254577)
- [Alpha Progression](https://alphaprogression.com/en) und [Alpha Progression vs Hevy](https://alphaprogression.com/en/blog/alpha-progression-vs-hevy) – vom Hersteller
- [Apple Human Interface Guidelines: Workouts](https://developer.apple.com/design/human-interface-guidelines/workouts)
- [Fitness App Design: UI and UX Tips](https://madegooddesigns.com/fitness-app-design/)
