// The places of the map as trees: what holds what, for a gazetteer
//
// Two trees stand apart on purpose: the political one says who rules what, and the physical one says what the
// ground is. A range does not belong to a state, and a river runs through several.

import { RANGE_KIND_NAMES } from "@/model/physical/ranges-generator";
import { Names } from "@/model/society/names/names-generator";
import { t } from "@/utils/i18n";

/** One place in a tree: its name, and the places it holds */
export interface PlaceNode {
  name: string;
  kind: string; // what the place is, said in the interface language
  id: number; // the place's id in the map, by its own kind
  children: PlaceNode[];
}

/** What a tree is of, and the places it holds at its root */
export interface PlaceTree {
  name: string;
  kind: string;
  children: PlaceNode[];
}

const byName = (a: PlaceNode, b: PlaceNode) => a.name.localeCompare(b.name);

/** The states, with the provinces they hold, each with its burgs */
export function getPoliticalTree(): PlaceTree {
  const burgs = pack.burgs.filter(burg => burg.i && !burg.removed);
  const provinces = pack.provinces.filter(province => province.i && !province.removed);
  const states = pack.states.filter(state => state.i && !state.removed);

  const burgNode = (id: number): PlaceNode | undefined => {
    const burg = burgs.find(candidate => candidate.i === id);
    if (!burg?.name) return undefined;
    return { name: burg.name, kind: burg.capital ? t("Capital") : t("Burg"), id: burg.i, children: [] };
  };

  // a burg belongs to the province of its cell; a province's seat is its own burg
  const provinceNodes = provinces.map(province => {
    const held = burgs
      .filter(burg => pack.cells.province[burg.cell] === province.i)
      .map(burg => burgNode(burg.i))
      .filter((node): node is PlaceNode => Boolean(node));
    return {
      province,
      node: { name: province.name, kind: t("Province"), id: province.i, children: held.sort(byName) } as PlaceNode
    };
  });

  const children: PlaceNode[] = states.map(state => {
    const held = provinceNodes
      .filter(({ province }) => province.state === state.i)
      .map(({ node }) => node)
      .sort(byName);
    // a state's capital sits above its provinces: it is the seat of them all
    const capital = burgNode(state.capital);
    return {
      name: state.name,
      kind: (state.formName && t(state.formName)) || t("State"),
      id: state.i,
      children: capital ? [capital, ...held] : held
    };
  });

  // a burg of no state is no one's: it stands at the root
  const statelessBurgs = burgs
    .filter(burg => {
      const state = pack.cells.state[burg.cell];
      return !state || pack.states[state]?.removed;
    })
    .map(burg => burgNode(burg.i))
    .filter((node): node is PlaceNode => Boolean(node));

  return {
    name: options.map.lore.name,
    kind: t("Political"),
    children: [...children.sort(byName), ...statelessBurgs.sort(byName)]
  };
}

/** The lands and waters, the ranges of each, and the rivers by the water they carry */
export function getPhysicalTree(): PlaceTree {
  const features = pack.features.filter(feature => feature?.i);
  const ranges = (pack.ranges ?? []).filter(range => !range.removed && range.name);
  const rivers = pack.rivers.filter(river => river.name);

  const featureOfCell = (cell: number) => features.find(feature => feature.i === pack.cells.f[cell]);

  // a range is spoken for by the land or the island it stands on
  const rangesByFeature = new Map<number, PlaceNode[]>();
  const looseRanges: PlaceNode[] = [];
  for (const range of ranges) {
    const node: PlaceNode = {
      name: range.name,
      kind: t(RANGE_KIND_NAMES[range.kind]),
      id: range.i,
      children: []
    };
    const feature = featureOfCell(range.peak);
    if (!feature) {
      looseRanges.push(node);
      continue;
    }
    const held = rangesByFeature.get(feature.i) ?? [];
    held.push(node);
    rangesByFeature.set(feature.i, held);
  }

  // the waters, by the tier they carry
  const waterNodes: PlaceNode[] = rivers.map(river => ({
    name: river.name,
    kind: t(`${river.tier ?? "river"}_tier`), // said shorter than the layer's own name
    id: river.i,
    children: []
  }));

  const landNodes: PlaceNode[] = features
    .filter(feature => feature.type !== "ocean")
    .map(feature => ({
      name: feature.name || t("Unnamed"),
      kind: feature.type === "lake" ? t("Lake") : t("Land"),
      id: feature.i,
      children: [...(rangesByFeature.get(feature.i) ?? [])].sort(byName)
    }));

  return {
    name: `${options.map.lore.name} ${t("Gazetteer")}`,
    kind: t("Physical"),
    children: [
      { name: t("Landforms"), kind: t("Landforms"), id: 0, children: landNodes.sort(byName) },
      { name: t("Waters"), kind: t("Waters"), id: 0, children: waterNodes.sort(byName) },
      ...looseRanges.sort(byName)
    ]
  };
}

/** Both trees, as a gazetteer's record */
export function getPlaceTrees(): { political: PlaceTree; physical: PlaceTree; nameBases: string[] } {
  return {
    political: getPoliticalTree(),
    physical: getPhysicalTree(),
    nameBases: [Names.mapBase().name]
  };
}

/** A tree as an indented text: one place a line, the places it holds below it */
export function formatTree(tree: PlaceTree, indent = ""): string {
  const lines = [`${indent}${tree.name} (${tree.kind})`];
  for (const child of tree.children) lines.push(...formatTree(child, `${indent}  `));
  return lines.join("\n");
}
