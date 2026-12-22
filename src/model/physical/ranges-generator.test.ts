import { afterEach, describe, expect, it } from "vitest";
import { Ranges } from "./ranges-generator";

/** A pack holding the given heights, joined as a line */
function line(heights: number[]): void {
  const neighbours = heights.map((_, index) => [index - 1, index + 1].filter(at => at >= 0 && at < heights.length));
  globalThis.pack = {
    ranges: [],
    cells: {
      i: heights.map((_, index) => index),
      h: heights,
      c: neighbours,
      p: heights.map((_, index) => [index, 0])
    }
  } as unknown as typeof globalThis.pack;
}

describe("Ranges", () => {
  afterEach(() => {
    globalThis.pack = {} as typeof globalThis.pack;
  });

  it("gives a small mass of ground one name, however many summits stand on it", () => {
    // two hills of three cells each, joined by a col: barely enough ground for one name
    line([80, 85, 80, 65, 80, 85, 80]);

    Ranges.generate();

    expect(pack.ranges).toHaveLength(1);
    expect(pack.ranges[0].cells).toHaveLength(7);
    expect(pack.ranges[0].kind).toBe("range");
  });

  it("splits a mass long enough for several names into stretches of its own size", () => {
    line(Array.from({ length: 210 }, () => 80));

    Ranges.generate();

    expect(pack.ranges).toHaveLength(3);
    expect(pack.ranges.reduce((total, range) => total + range.cells.length, 0)).toBe(210);
  });

  it("names nothing where no ground reaches the mountain line", () => {
    line([40, 45, 50, 55]);

    Ranges.generate();

    expect(pack.ranges).toHaveLength(0);
  });
});
