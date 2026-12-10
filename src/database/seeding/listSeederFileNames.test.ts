import { describe, expect, it } from "vitest";
import {
	listSeederFileNames,
	seederNameFromFileName,
} from "./listSeederFileNames";

describe("listSeederFileNames", () => {
	it("sorts the seeders by file name", () => {
		expect(
			listSeederFileNames(["0002_pages.ts", "0010_links.ts", "0001_posts.ts"]),
		).toEqual(["0001_posts.ts", "0002_pages.ts", "0010_links.ts"]);
	});

	it("leaves out tests and files that are not seeders", () => {
		expect(
			listSeederFileNames([
				".gitkeep",
				"0001_posts.ts",
				"0001_posts.test.ts",
				"README.md",
			]),
		).toEqual(["0001_posts.ts"]);
	});
});

describe("seederNameFromFileName", () => {
	it("drops the file extension", () => {
		expect(seederNameFromFileName("0001_posts.ts")).toBe("0001_posts");
	});
});
