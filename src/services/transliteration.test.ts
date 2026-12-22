import { describe, expect, it } from "vitest";
import { transliterate } from "./transliteration";

describe("transliterate", () => {
  it("reads a Latin name by its sound", () => {
    expect(transliterate("Zulandi")).toBe("祖兰迪");
    expect(transliterate("Mat-Girni")).toBe("马特·吉尔尼");
    expect(transliterate("Sándor")).toBe("桑多尔");
  });

  it("keeps a name written in another script as it is", () => {
    expect(transliterate("长江")).toBe("长江");
    expect(transliterate("Киев")).toBe("Киев");
  });

  it("says nothing of an empty name", () => {
    expect(transliterate("")).toBe("");
  });
});
