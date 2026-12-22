import { afterEach, describe, expect, it } from "vitest";
import { Ranges } from "./ranges-generator";

/** Two hills of three cells each, joined by one cell of the given height, on a world wide enough for their names */
function twoHills(saddle: number): void {
  const heights = [80, 85, 80, saddle, 80, 85, 80, 0, 0];
  const neighbours = [[1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5], [], []];
  // the last two cells are empty ground far off: they set the width of the world, not a rise of ground
  const positions = [100, 101, 102, 103, 104, 105, 106, 0, 1000].map(x => [x, 0]);
  globalThis.pack = {
    ranges: [],
    cells: {
      i: heights.map((_, index) => index),
      h: heights,
      c: neighbours,
      p: positions
    }
  } as unknown as typeof globalThis.pack;
}

describe("Ranges", () => {
  afterEach(() => {
    globalThis.pack = {} as typeof globalThis.pack;
  });

  it("keeps two hills apart when a valley lies between them", () => {
    twoHills(65); // above the mountain line, below the merge line

    Ranges.generate();

    expect(pack.ranges).toHaveLength(2);
  });

  it("reads two hills joined by high ground as one rise", () => {
    twoHills(72); // the ground between them stays high

    Ranges.generate();

    expect(pack.ranges).toHaveLength(1);
    expect(pack.ranges[0].cells).toHaveLength(7);
  });
});
