/* Baut den Ordner 3d/ neu: Player (three.js + TalktoFit-Player), Übungsdaten und deutsche Beschriftungen.
   Quelle: https://github.com/cihataykas/talktofit-3d-exercises (MIT), Commit 61230a8e997d0199d31db7978fc77ba22f13c1dd.
   Welche Übungen gebraucht werden, steht nur an einer Stelle: D3_MAP in index.html.

   Aufruf (Node 22+):
     git clone https://github.com/cihataykas/talktofit-3d-exercises /tmp/ttf
     (cd /tmp/ttf && npm ci --ignore-scripts && npm i --no-save --ignore-scripts esbuild@0.28.2)
     node 3d/build.mjs /tmp/ttf
   Danach in sw.js die Nummer von CACHE_3D erhöhen, sonst behalten Handys die alten Dateien. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const OUT = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(process.argv[2] || "");
const DATA = join(SRC, "data");
const SEX = "male";

const MUSCLE = {
  Abductors: "Abduktoren", Adductors: "Adduktoren", Biceps: "Bizeps", Calves: "Waden", Chest: "Brust", Core: "Bauch", Forearms: "Unterarme",
  "Front Delts": "Vordere Schulter", "Side Delts": "Seitliche Schulter", "Rear Delts": "Hintere Schulter", Glutes: "Gesäß", Hamstrings: "Beinbeuger",
  "Hip Flexors": "Hüftbeuger", Lats: "Latissimus", "Lower Back": "Unterer Rücken", Neck: "Nacken", Obliques: "Schräger Bauch", Quads: "Quadrizeps",
  Tibialis: "Schienbein", Traps: "Trapez", Triceps: "Trizeps", "Upper Back": "Oberer Rücken"
};
const MISTAKE = {
  "Elbows flare out": "Ellbogen zu weit außen", "Only half of the way down": "Nur halb abgelassen", "Hips come off the bench": "Hüfte hebt von der Bank ab",
  "Back rounds": "Rücken wird rund", "Body jerks up": "Oberkörper holt Schwung", "Elbows stop too early": "Ellbogen stoppen zu früh",
  "Leaning far back": "Zu weit zurückgelehnt", "Bar stops too high": "Stange stoppt zu hoch", "Hands stop too high": "Hände stoppen zu hoch",
  "Shoulders creep up to the ears": "Schultern hochgezogen", "Chin stays below the bar": "Kinn bleibt unter der Stange", "Chin reaches for the bar": "Kinn wird zur Stange gereckt",
  "Rushing the reps": "Zu schnelles Tempo", "Lower back arches": "Hohlkreuz", "Arms stop short": "Arme nicht ganz gestreckt", "Weight drifts forward": "Gewicht wandert nach vorn",
  "Body swings to help": "Schwung aus dem Körper", "Body swings": "Körper schwingt", "Arms go too high": "Arme zu hoch", "Elbows bend too much": "Ellbogen zu stark gebeugt",
  "Elbows drift forward": "Ellbogen wandern nach vorn", "Wrists bend back": "Handgelenke knicken ab", "Only half of the way": "Nur halber Weg",
  "Elbows spread apart": "Ellbogen gehen auseinander", "Legs lift only a little": "Beine kaum angehoben", "Knees cave in": "Knie fallen nach innen",
  "Chest falls forward": "Brust kippt nach vorn", "Squat is too shallow": "Kniebeuge zu flach", "Not deep enough": "Nicht tief genug",
  "Squatting instead of hinging": "Kniebeuge statt Hüftbeuge", "Leaning back at the top": "Oben ins Hohlkreuz gelehnt", "Hips start too low": "Hüfte startet zu tief",
  "Torso tips over the front leg": "Oberkörper kippt über das vordere Bein", "Back knee stays too high": "Hinteres Knie bleibt zu hoch", "Upper back slouches": "Oberer Rücken sackt ein",
  "Leaning over to push off": "Vorgebeugt abgestoßen", "Body leans forward to help": "Oberkörper hilft nach vorn mit", "Hips lift to help": "Hüfte hebt ab", "Hips bend": "Hüfte knickt ein",
  "Stopping too early": "Zu früh gestoppt", "Heels rise only half of the way": "Fersen nur halb gehoben", "Body rocks forward": "Körper wippt nach vorn",
  "Hips sit back to pull": "Hüfte zieht nach hinten mit", "Back stays flat": "Rücken bleibt gerade statt einzurollen", "Pulling on the neck": "Am Nacken gezogen",
  "Back leaves the pad": "Rücken löst sich vom Polster", "Head drops forward": "Kopf fällt nach vorn", "Elbows bend into a press": "Ellbogen beugen, wird zum Drücken",
  "Elbows bend, it becomes a pushdown": "Ellbogen beugen, wird zum Trizepsdrücken", "Legs kick to help": "Schwung aus den Beinen", "Arms go too far back": "Arme zu weit hinten",
  "Elbows bend into a row": "Ellbogen beugen, wird zum Rudern", "Chest swings up": "Brust schwingt hoch", "Elbows drop": "Ellbogen sinken ab", "Leaning back to pull": "Zum Ziehen zurückgelehnt",
  "Arms do not straighten": "Arme nicht ganz gestreckt", "Leaning on the weight": "Auf das Gewicht gelehnt", "Heels come off the floor": "Fersen heben ab", "Hips stop too low": "Hüfte stoppt zu tief",
  "Going up too far": "Zu weit nach oben", "Head is thrown back": "Kopf in den Nacken", "Knees do not straighten": "Knie nicht ganz gestreckt", "Hips sag": "Hüfte hängt durch", "Hips are too high": "Hüfte zu hoch"
};

const html = readFileSync(join(OUT, "..", "index.html"), "utf8");
const map = JSON.parse(/const D3_MAP = (\{[\s\S]*?\});/.exec(html)[1]);
const all = Object.fromEntries(JSON.parse(readFileSync(join(DATA, "catalog.json"), "utf8")).map(e => [e.id, e]));
const de = (dict, k) => { if (!dict[k]) throw new Error("Übersetzung fehlt: " + k); return dict[k]; };

for (const d of ["clips", "rigs", "equipment", "skins"]) rmSync(join(OUT, d), { recursive: true, force: true });
const catalog = {}, copied = new Set();
for (const id of new Set(Object.values(map))) {
  const e = all[id]; if (!e) throw new Error("Übung fehlt in der Quelle: " + id);
  const clip = `clips/${id}-${SEX}.bin`, b = readFileSync(join(DATA, clip));
  const h = JSON.parse(b.subarray(8, b.readUInt32LE(4)).toString("utf8").replace(/\0+$/, ""));
  const gear = [h.prop, h.stationary, ...(h.pieces || []).map(p => p[0]), ...(h.rigid || [])].filter(Boolean);
  const files = [...new Set([clip, `skins/${SEX}.jpg`, ...[`rigs/${h.rig}`, ...gear.map(g => "equipment/" + g)].flatMap(f => [f + ".json", f + ".bin"])])];
  files.forEach(f => copied.add(f));
  catalog[id] = {
    files,
    muscles: e.muscles.map(m => [de(MUSCLE, m.name), m.share]),
    mistakes: e.mistakes.map(m => ({ id: m.id, region: m.region, label: de(MISTAKE, m.label) }))
  };
}
for (const f of copied) { mkdirSync(dirname(join(OUT, f)), { recursive: true }); cpSync(join(DATA, f), join(OUT, f)); }
writeFileSync(join(OUT, "catalog.json"), JSON.stringify(catalog));

const require = createRequire(join(SRC, "package.json"));
await require("esbuild").build({ entryPoints: [join(SRC, "web/src/player/index.ts")], bundle: true, minify: true, format: "esm", target: "es2020", legalComments: "inline", outfile: join(OUT, "player.js") });

const lic = f => readFileSync(join(SRC, f), "utf8").trim();
writeFileSync(join(OUT, "LICENSES.txt"), [
  "Player, Bewegungen, Körpermodell: TalktoFit 3D Exercises\nhttps://github.com/cihataykas/talktofit-3d-exercises\n\n" + lic("LICENSE"),
  "Fitnessgeräte (equipment/gym-*): gym3d\nhttps://github.com/devteamdrew/gym3d\n\n" + lic("data/equipment/gym3d-LICENSE.txt"),
  "3D-Bibliothek in player.js: three.js\nhttps://github.com/mrdoob/three.js\n\n" + lic("node_modules/three/LICENSE")
].join("\n\n" + "-".repeat(72) + "\n\n") + "\n");
console.log(`${Object.keys(catalog).length} Übungen, ${copied.size} Dateien`);
