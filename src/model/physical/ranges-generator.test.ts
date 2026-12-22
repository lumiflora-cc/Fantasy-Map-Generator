import { afterEach, describe, expect, it } from "vitest";
import { Ranges } from "./ranges-generator";

/** A pack holding the given heights as a grid of the given width */
function grid(width: number, heights: number[]): void {
  const neighbours = heights.map((_, index) => {
    const x = index % width;
    const y = Math.floor(index / width);
    return [
      [x - 1, y],
      [x + 1, y],
      [x, y - 1],
      [x, y + 1]
    ]
      .filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < width && ny * width + nx < heights.length)
      .map(([nx, ny]) => ny * width + nx);
  });
  globalThis.pack = {
    ranges: [],
    cells: {
      i: heights.map((_, index) => index),
      h: heights,
      c: neighbours,
      p: heights.map((_, index) => [index % width, Math.floor(index / width)])
    }
  } as unknown as typeof globalThis.pack;
}

/** Ground falling away from the given summits, as hills do */
function cones(width: number, points: { x: number; y: number; top: number }[]): number[] {
  const heights: number[] = [];
  for (let y = 0; y < width; y++) {
    for (let x = 0; x < width; x++) {
      let best = 0;
      for (const point of points)
        best = Math.max(best, point.top - 6 * (Math.abs(x - point.x) + Math.abs(y - point.y)));
      heights.push(Math.max(best, 40));
    }
  }
  return heights;
}

describe("Ranges", () => {
  afterEach(() => {
    globalThis.pack = {} as typeof globalThis.pack;
  });

  it("reads ground that stands together as one rise, however many summits stand on it", () => {
    grid(
      30,
      Array.from({ length: 210 }, () => 80)
    ); // one mass of 210 cells

    Ranges.generate();

    expect(pack.ranges).toHaveLength(1);
    expect(pack.ranges[0].cells).toHaveLength(210);
  });

  it("reads ground broken by a valley as two rises", () => {
    // two masses of three cells each, with ground below the mountain line between them
    grid(8, [80, 85, 80, 40, 40, 80, 85, 80]);

    Ranges.generate();

    expect(pack.ranges).toHaveLength(2);
    expect(pack.ranges[0].cells).toHaveLength(3);
    expect(pack.ranges[1].cells).toHaveLength(3);
  });

  it("calls a rise with one summit a mountain", () => {
    grid(5, cones(5, [{ x: 2, y: 2, top: 95 }]));

    Ranges.generate();

    expect(pack.ranges).toHaveLength(1);
    expect(pack.ranges[0].kind).toBe("mountain");
  });

  it("calls a rise with several summits a range", () => {
    grid(
      5,
      cones(5, [
        { x: 1, y: 2, top: 95 },
        { x: 3, y: 2, top: 95 }
      ])
    );

    Ranges.generate();

    expect(pack.ranges).toHaveLength(1);
    expect(pack.ranges[0].kind).toBe("range");
  });

  it("names nothing where no ground reaches the mountain line", () => {
    grid(4, [40, 45, 50, 55]);

    Ranges.generate();

    expect(pack.ranges).toHaveLength(0);
  });
});
