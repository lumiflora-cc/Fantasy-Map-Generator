import type { Label } from "@/model/annotations/labels-generator";
import type { Meaning, Named } from "@/types/names";
import { log } from "@/utils/logger";
import { rn } from "@/utils/number-utils";

/** What a rise of ground is, read off its shape: a mountain, or a range where it runs longer than it is wide */
export const RANGE_KINDS = ["mountain", "range"] as const;

export type RangeKind = (typeof RANGE_KINDS)[number];

/** The word a kind is called by, a locale key */
export const RANGE_KIND_NAMES: Record<RangeKind, string> = {
  mountain: "Mountain",
  range: "Mountain range"
};

/** A named rise of ground: the cells above the mountain line that share one summit */
export interface Range {
  i: number;
  name: string;
  removed?: boolean;
  meaning?: Meaning; // what the name says, kept apart from the name itself
  kind: RangeKind; // what its shape makes it
  cells: number[]; // the cells it takes in
  peak: number; // the cell of its highest point
  height: number; // the peak's height, 0 to 100
  length: number; // its longer side, in map units
  area: number; // in cells
  x: number; // where its label sits
  y: number;
  label?: Label;
  note?: string;
  tags?: string[];
  lock?: boolean; // its name and cells survive regeneration
}

/** The height a cell has to reach to belong to a rise of ground: the line a name reads a mountain at */
const MOUNTAIN_LINE = 62;
/** The ground one name can carry: a mass of mountain ground is read as about this many cells per range, so a chain
 * long enough for several names takes several, and a mass of one name's worth takes one */
const RANGE_CELLS = 70;
/** A rise of fewer cells is a stray bump: no name is given to it */
const MIN_CELLS = 3;
/** How much longer than wide a rise has to be to read as a range rather than a mountain */
const RANGE_RATIO = 2;

/** What a rise of ground is made of: the cells it takes, and how many summits stand within it */
interface Rise {
  cells: number[];
  summits: number;
}

class RangesModule {
  /** Fill the map's ranges: the ground above the mountain line, gathered into the chains a map can name, then named */
  generate(): void {
    const locked = (pack.ranges ?? []).filter(range => range?.lock && !range.removed);
    const rises = this.divide();
    pack.ranges = [...locked, ...rises.map((rise, index) => this.describe(rise, locked.length + index + 1))];
    log.info(`Ranges: ${rises.length} rises of ground, ${locked.length} kept as locked`);
  }

  /** The rises of ground: every high cell climbs the steepest way to a summit, then the summits that stand next to
   * each other are read as one rise, so a chain of peaks carries one name rather than one name per peak */
  private divide(): Rise[] {
    const { h, c } = pack.cells;
    const total = h.length;
    const summitOf = new Int32Array(total).fill(-1);
    const summits = new Map<number, number>();
    const trail: number[] = [];

    const climb = (start: number): number => {
      trail.length = 0;
      let cell = start;
      for (let step = 0; step < total; step++) {
        const known = summitOf[cell];
        if (known !== -1) {
          for (const visited of trail) summitOf[visited] = known;
          return known;
        }
        trail.push(cell);
        let steepest = -1;
        let highest = h[cell];
        for (const neighbour of c[cell] ?? []) {
          if (h[neighbour] <= highest) continue;
          highest = h[neighbour];
          steepest = neighbour;
        }
        if (steepest === -1) {
          // no ground above this cell: the climb ends here, at a summit
          let summit = summits.get(cell);
          if (summit === undefined) {
            summit = summits.size;
            summits.set(cell, summit);
          }
          for (const visited of trail) summitOf[visited] = summit;
          return summit;
        }
        cell = steepest;
      }
      for (const visited of trail) summitOf[visited] = -1;
      return -1;
    };

    for (let cell = 0; cell < total; cell++) if (h[cell] >= MOUNTAIN_LINE) climb(cell);

    const grouped = new Map<number, number[]>();
    for (let cell = 0; cell < total; cell++) {
      if (h[cell] < MOUNTAIN_LINE) continue;
      const summit = summitOf[cell];
      if (summit < 0) continue;
      const cells = grouped.get(summit) ?? [];
      cells.push(cell);
      grouped.set(summit, cells);
    }
    return this.gather(grouped);
  }

  /** The summits' ground gathered into the rises a map can name. The ground of a summit is the ground that drains to
   * it, so its edges follow the ridges and valleys themselves; a rise then takes in the smaller ground beside it
   * until it carries about RANGE_CELLS, which leaves a long chain of peaks with several names and one massif with one */
  private gather(grouped: Map<number, number[]>): Rise[] {
    const { h, c } = pack.cells;

    // the ground of each summit, and the summit it stands highest at
    const parts = [...grouped.values()].map(cells => {
      let peak = cells[0];
      for (const cell of cells) if (h[cell] > h[peak]) peak = cell;
      return { cells, peak };
    });

    // which summit's ground each high cell lies in, and which grounds stand beside which
    const home = new Map<number, number>();
    parts.forEach((part, index) => {
      for (const cell of part.cells) home.set(cell, index);
    });
    const beside = parts.map(() => new Set<number>());
    for (const [cell, index] of home) {
      for (const next of c[cell] ?? []) {
        const other = home.get(next);
        if (other === undefined || other === index) continue;
        beside[index].add(other);
        beside[other].add(index);
      }
    }

    // the tallest summit starts a rise, and the grounds beside it join while the rise has room for them
    const taken = new Uint8Array(parts.length);
    const byHeight = parts.map((_, index) => index).sort((a, b) => h[parts[b].peak] - h[parts[a].peak]);
    const rises: Rise[] = [];

    for (const start of byHeight) {
      if (taken[start]) continue;
      taken[start] = 1;
      const members = [start];
      let load = parts[start].cells.length;
      const queue = [start];

      while (queue.length) {
        const from = queue.shift()!;
        for (const next of beside[from]) {
          if (taken[next]) continue;
          if (load + parts[next].cells.length > RANGE_CELLS) continue; // no room for another ground
          taken[next] = 1;
          members.push(next);
          load += parts[next].cells.length;
          queue.push(next);
        }
      }

      const cells = members.flatMap(index => parts[index].cells);
      if (cells.length >= MIN_CELLS) rises.push({ cells, summits: members.length });
    }

    return rises;
  }

  /** What one rise of ground is, from the cells it takes and the summits standing in it */
  private describe({ cells, summits }: Rise, i: number): Range {
    const { h, p } = pack.cells;
    let peak = cells[0];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let sumX = 0;
    let sumY = 0;
    for (const cell of cells) {
      const [x, y] = p[cell];
      if (h[cell] > h[peak]) peak = cell;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
      sumX += x;
      sumY += y;
    }

    const width = Math.max(maxX - minX, 1);
    const breadth = Math.max(maxY - minY, 1);
    const ratio = Math.max(width, breadth) / Math.min(width, breadth);
    // peaks that stand together make a range, however wide or narrow their ground is
    const kind: RangeKind = summits > 1 || ratio >= RANGE_RATIO ? "range" : "mountain";

    // a chain can bend around a valley, so the middle of its box may fall off the ridge: the name sits on the
    // ground nearest to the middle of the rise instead
    const middleX = sumX / cells.length;
    const middleY = sumY / cells.length;
    let anchor = cells[0];
    let nearest = Infinity;
    for (const cell of cells) {
      const [x, y] = p[cell];
      const distance = (x - middleX) ** 2 + (y - middleY) ** 2;
      if (distance >= nearest) continue;
      nearest = distance;
      anchor = cell;
    }
    const [x, y] = p[anchor];

    return {
      i,
      name: "",
      kind,
      cells: [...cells].sort((a, b) => a - b),
      peak,
      height: h[peak],
      length: rn(Math.max(width, breadth), 1),
      area: cells.length,
      x: rn(x, 1),
      y: rn(y, 1)
    };
  }

  /** The ranges the map holds */
  list(): Range[] {
    return (pack.ranges ?? []).filter(range => range && !range.removed);
  }

  find(id: number): Range | undefined {
    return (pack.ranges ?? []).find(range => range.i === id && !range.removed);
  }

  /** Rename a range; the old name's meaning goes with it */
  rename(id: number, name: string): void {
    const range = this.require(id);
    range.name = name;
    delete range.meaning;
  }

  /** Rename a range and set what the name says: with no meaning it is a proper name */
  setName(id: number, named: Named): void {
    const range = this.require(id);
    range.name = named.name;
    range.meaning = named.meaning;
  }

  /** Make a range keep its name and cells through a regeneration, or stop keeping them */
  setLocked(id: number, locked: boolean): void {
    const range = this.require(id);
    if (locked) range.lock = true;
    else delete range.lock;
  }

  private require(id: number): Range {
    const range = this.find(id);
    if (!range) throw new Error(`The range ${id} does not exist`);
    return range;
  }
}

export const Ranges = new RangesModule();
