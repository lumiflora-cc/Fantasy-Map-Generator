// How a place reads in the interface's own language
//
// A name is stored as its people say it, and an interface that is not in that people's tongue says it the way its
// readers read a foreign name. Nothing here changes what is stored: a save keeps the author's own words, and a rename
// still compares one stored string against another.

import { transliterate } from "@/services/transliteration";
import { Catalog, t } from "@/utils/i18n";

/** Tongues whose readers read a Latin name by its letters, not by their sound */
const READS_LATIN = new Set(["en", "nl", "af", "da", "sv", "id", "tr", "vi", "hu", "pl", "cs", "ro", "de", "fr"]);

/** Whether the interface writes foreign names in a script of its own */
export const readsBySound = (): boolean => !READS_LATIN.has(Catalog.language.split("-")[0]);

/** A place's name as the interface says it: its own letters in a Latin tongue, its sound in any other */
export function placeName(name: string | undefined): string {
  if (!name) return "";
  return readsBySound() ? transliterate(name) : name;
}

/** A form of government, a group or a kind as the interface says it, or the id itself where it is the user's own */
export const formName = (form: string | undefined): string => (form ? t(form) : "");

/** A state or a province as the interface names it: its name read in the interface's script and its form after it,
 * so a land is "Kingdom of West" in a Latin tongue and "West王国" in a script of its own. A form the map cannot say
 * leaves the stored full name to say what the land is */
export function stateName(full: string, name: string, form?: string): string {
  // a Latin tongue keeps the author's own wording: "Kalikian Despotate" is not "Despotate of Kalikia"
  if (!readsBySound()) return full || placeName(name);
  const written = placeName(name);
  const said = form ? formName(form) : "";
  if (!said) return placeName(full || written);
  return `${written}${said}`;
}

/** A biome as the interface names it, a biome the user renamed keeping the name they gave it */
export const biomeName = (name: string | undefined): string => (name ? t(name) : "");

/** The words a generated marker name ends in, longest first: a marker says what it is after the place it stands by */
const MARKER_KINDS = [
  "Hot Springs",
  "Guild Hall",
  "Merchant House",
  "Customs House",
  "Palm Grove",
  "Ruined Town",
  "Ruined City",
  "Disturbed Burial",
  "Random encounter",
  "Guild",
  "Inn",
  "Tavern",
  "Bridge",
  "Battlefield",
  "Lighthouse",
  "Waterfall",
  "Volcano",
  "Monument",
  "Obelisk",
  "Statue",
  "Library",
  "Necropolis",
  "Rift",
  "Portal",
  "Monster",
  "Mountain",
  "Forest",
  "Pinery",
  "Circus",
  "Cave",
  "Dungeon",
  "Mirage",
  "Migration"
];

/** A marker's name as the interface says it: the place it stands by read in the interface's script, the kind it is
 * said in the interface's language. A name of none of these shapes keeps its own words */
export function markerName(name: string | undefined): string {
  if (!name) return "";
  if (!readsBySound()) return name;
  // a marker whose whole name is the kind it is: "Dungeon" says what it is and nothing else
  const bare = MARKER_KINDS.find(kind => kind.toLowerCase() === name.toLowerCase());
  if (bare) return t(bare);

  const mined = name.match(/^(.+?) — (?:(old )?(.+?) mine|(.+?) mining town)$/);
  if (mined) return placeName(mined[1]);
  const said = MARKER_KINDS.find(kind => name.endsWith(` ${kind}`));
  const kind = said ?? MARKER_KINDS.find(kind => name.startsWith(`${kind} of `));
  if (!kind) return placeName(name);
  const kindWord = readsBySound() ? t(kind) : ` ${t(kind)}`;
  if (name.startsWith(`${kind} of `)) return `${placeName(name.slice(kind.length + 4))}${kindWord}`;
  return `${placeName(name.slice(0, name.length - kind.length - 1))}${kindWord}`;
}
