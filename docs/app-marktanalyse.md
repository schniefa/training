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
| Ausführungshinweise / Anleitung | Video | Bild | Video | Video | Video | Link | Link, Kurzhinweis und **3D-Modell mit richtiger und falscher Ausführung** |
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

## Update „intelligenter“ (Coach)
Fitbod und Alpha Progression passen das Training selbst an. GymBuddy wusste vieles schon (Stagnation, Erholung, Gewichtstrend), zeigte es aber nur als Zahl. Jetzt zieht die App selbst Schlüsse daraus:
1. **Coach-Karte** auf der Startseite mit höchstens 3 Hinweisen, die wichtigsten zuerst. Jeder Hinweis lässt sich mit ✕ ausblenden.
   - **Stagnation je Übung:** Bewertet werden mindestens 4 vergleichbare Einheiten ohne Deload. Liegt das beste e1RM der letzten 3 nicht über dem Bestwert davor, schlägt der Coach vor, einmal mit 10 % weniger Gewicht neu aufzubauen (Knopf **Nächstes Mal −10 %**) oder gegen die erste Alternative zu tauschen. Ausreißer durch Gerätewechsel oder Tippfehler (über 25 % Sprung) zählen nicht. Wer das obere Wdh.-Ende erreicht, stagniert nicht: Dort ist die Steigerung fällig. *(Seit 29.12.2026 geändert: In der Definition zählt nur ein Rückgang, und −10 % ist der letzte von vier Schritten, siehe [Trainingsplan](trainingsplan.md).)*
   - **Vorgezogener Deload:** wenn ab Runde 3 drei oder mehr Übungen gleichzeitig stagnieren.
   - **Gewicht und Kraft zusammen:** Sinkt das Gewicht schneller als geplant und stagnieren dabei Grundübungen, empfiehlt der Coach 200 kcal pro Tag mehr, um Muskeln zu schützen. Sonst gilt der normale Kalorientipp, wenn das Gewicht außerhalb des Ziels liegt.
   - **Erinnerung:** Fehlt das Körpergewicht seit über einer Woche, erinnert der Coach daran.
   - **Was ansteht:** Der Coach nennt die Steigerungen, die im nächsten Training fällig sind.
2. **Leichter Tag:** Meldet Garmin wenig Erholung, bietet der Coach einen leichten Tag an. Im Training geht das auch von Hand über „Müde? Leichter Tag“. Dann fällt je Übung ein Satz weg (mindestens 2 bleiben), Ziel RIR 3. Rückgängig mit „Normal trainieren“.
3. **RIR steuert den nächsten Satz:** Gibst du RIR 4+ an, rechnet GymBuddy über das e1RM inklusive Reserve das passende Gewicht für den nächsten Satz aus (+1 bis +2 Stufen). Bei RIR 0 in einer Grundübung erinnert die App daran, dass RIR 1–2 reicht.
4. **RIR steuert die Pause:** Bei RIR 0 läuft die volle maximale Pause, bei RIR 3 oder mehr nur die Mindestpause.

## Update: Ausführung als Animation
Hevy, Jefit und Fitbod zeigen zu jeder Übung ein kurzes Loop-Video. GymBuddy macht das jetzt auch:
- Jede Übungskarte hat ein kleines bewegtes Vorschaubild. Ein Tipp darauf öffnet die große Animation mit dem Link zur ausführlichen Anleitung.
- Die Alternativen unter „⇄ Tauschen“ zeigen ebenfalls eine Vorschau, damit du vor dem Tausch die Übung erkennst.
- Die Animation blendet Start- und Endposition im Wechsel über, wie ein GIF.
- Bildquelle: [free-exercise-db](https://github.com/yuhonas/free-exercise-db), eine Open-Source-Übungsdatenbank. Alle Übungen und Alternativen des Plans sind abgedeckt.
- Die Bilder liegen nicht im Repo. Sie werden beim ersten Anzeigen geladen und danach vom Service Worker offline gespeichert, also auch ohne Netz im Gym verfügbar.
- Für die Bilder nennt die Datenbank keine eindeutige Lizenz. Für eine private App ist das unkritisch.
- **Nicht genutzt:** modusx-Bilder. Sie sind urheberrechtlich geschützt. Eine daraus gebaute Animation läge im öffentlichen Repo, das wäre eine Weiterverbreitung. Die modusx-Anleitungen bleiben als Link „↗“.
- Eigene Übungen ohne Bild in der Datenbank zeigen keine Animation.

## Update: Ausführung als 3D-Modell

- Ein Tipp auf das Vorschaubild öffnet jetzt ein drehbares 3D-Modell mit richtiger Ausführung, typischen Fehlern und beteiligten Muskeln.
- Die Bildanimation bleibt für Übungen ohne Modell (Ab-Wheel) und als Ersatz, wenn 3D auf dem Gerät nicht läuft.
- Quelle: TalktoFit 3D Exercises und gym3d, beide MIT-Lizenz. Die nötigen Dateien (rund 33 MB) liegen im Repo, die App lädt nur, was sie braucht.

## Update: Was noch gefehlt hat, und neues UI (18.12.2026)
Ein zweiter Abgleich mit Hevy, Strong, Jefit und Fitbod hat vier Lücken gezeigt, die zu deinem Ziel passen:

| Funktion | Vorbild | In GymBuddy |
|---|---|---|
| **Serie (Streak)** | Hevy | Ring „x von 3 diese Woche“ (Ziel 3 oder 4 einstellbar) mit Hinweis, wie viele Einheiten in wie vielen Tagen fehlen, und die Zahl der Wochen in Folge mit erreichtem Ziel. Wochen im alten 3-Tage-Plan zählen mit 3 Einheiten. |
| **Trainingskalender** | Hevy, Strong | Unter *Verlauf* die letzten 12 Wochen als Raster, Farbe = Tag A–D. Antippen zeigt Datum und Tag. |
| **Körpermaße** | Strong, Jefit | **Taillenumfang** neben dem Gewicht, mit Kurve. Steht die Waage in der Definition still, die Taille ist aber in 3 Wochen mindestens 1 cm schmaler, rät der Coach, die Kalorien *nicht* zu senken (Rekomposition). Erscheint als Spalte im Blatt „Körpergewicht“. |
| **Ernährung** | MacroFactor-Idee, in Trainings-Apps selten | Karte *Ernährung heute* auf der Startseite: Gerichte aus deinem Ernährungsplan (F1–A5, Snacks) antippen, dazu eigene Einträge mit kcal und Protein. Balken gegen 180 g Protein (Spanne 170–190 g) und das Kalorienziel (Trainingstag 2.675, Ruhetag 2.400 in der Definition). Liegt das Protein an mindestens 3 erfassten Tagen der letzten Woche im Schnitt unter 160 g, meldet sich der Coach. Synchronisiert über Drive, eigenes Blatt „Ernährung“. |
| **Haptik** | alle | Kurze Vibration beim Abhaken eines Satzes (nur Android, iOS erlaubt das Web-Apps nicht). |

### Neues UI nach aktuellen Standards
- **Navigation unten** mit Symbolen und aktivem Indikator (Apple Tab Bar, Material 3 Navigation Bar): mit dem Daumen erreichbar. Erneutes Antippen scrollt nach oben.
- **Großer Titel** pro Bereich (Large Title), Kopfzeile und Navigation **durchscheinend mit Unschärfe**.
- **Start-Knopf** direkt in der Karte „Nächstes Training“, mit der Farbe des Tages, wie „Start Workout“ bei Hevy und Strong.
- **Schwebende Trainingsleiste** mit Pausentimer und Speichern, abgerundet und abgesetzt vom Inhalt.
- **Sätze:** größere Flächen, der Haken springt beim Abhaken kurz auf, erledigte Werte werden grün.
- **Segmentierte Auswahl** im iOS-Stil, weichere Karten (Radius 18 px, feine Schatten), Eingabefelder mit Fokus-Ring.
- **Übergänge** zwischen den Bereichen (View Transitions) und sanftes Einblenden. Bei „Bewegung reduzieren“ im System ist alles aus.
- Dunkler Modus mit tieferem Schwarz, Tageskarten und Farben der Hantelscheiben bleiben.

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
