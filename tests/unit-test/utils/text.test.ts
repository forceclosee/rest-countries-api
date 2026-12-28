import { describe, expect, it } from "vitest";

import { normalizeText } from "#/utils/normalize-text";
import { slugify } from "#/utils/slugify";

describe("normalizeText", () => {
	it("lowercases and trims text", () => {
		expect(normalizeText("  GERMANY  ")).toBe("germany");
	});

	it("removes diacritics", () => {
		expect(normalizeText("Åland Islands")).toBe("aland islands");
		expect(normalizeText("Curaçao")).toBe("curacao");
		expect(normalizeText("Réunion")).toBe("reunion");
		expect(normalizeText("Saint Barthélemy")).toBe("saint barthelemy");
	});

	it("handles empty strings", () => {
		expect(normalizeText("")).toBe("");
		expect(normalizeText("   ")).toBe("");
	});
});

describe("slugify", () => {
	it("lowercases and replaces whitespace with hyphens", () => {
		expect(slugify("Europe")).toBe("europe");
		expect(slugify("Antarctic Ocean")).toBe("antarctic-ocean");
		expect(slugify("  ANTARCTIC   OCEAN  ")).toBe("antarctic-ocean");
	});

	it("collapses repeated hyphens and strips punctuation", () => {
		expect(slugify("a -- b")).toBe("a-b");
		expect(slugify("Saint Barthélemy")).toBe("saint-barthlemy");
	});

	it("handles empty strings", () => {
		expect(slugify("")).toBe("");
	});
});
