import { afterEach, describe, expect, it } from "vitest";
import { Catalog } from "@/utils/i18n";
import { biomeName, placeName, stateName } from "./place-names";

describe("place-names", () => {
  afterEach(() => Catalog.use("en", {}, {}));

  it("keeps the author's own wording in a Latin tongue", () => {
    Catalog.use("en", {}, {});

    // the stored full name keeps the adjective form the map wrote: "Despotate of Kalis" would say it otherwise
    expect(stateName("Kalikian Despotate", "Kalis", "Despotate")).toBe("Kalikian Despotate");
    expect(stateName("Kingdom of West", "West", "Kingdom")).toBe("Kingdom of West");
  });

  it("says a state's form in the interface's language, after the name", () => {
    Catalog.use("zh", { Despotate: "专制国" }, { Despotate: "Despotate" });

    expect(stateName("Despotate of Kalis", "Kalis", "Despotate")).toMatch(/专制国$/);
  });

  it("leaves a name in another script alone", () => {
    Catalog.use("zh", {}, {});

    expect(placeName("长江")).toBe("长江");
  });

  it("says a biome's name in the interface's language, and an unknown one as it is", () => {
    Catalog.use("zh", { Tundra: "苔原" }, { Tundra: "Tundra" });

    expect(biomeName("Tundra")).toBe("苔原");
    expect(biomeName("My own biome")).toBe("My own biome");
  });
});
