import { describe, expect, it } from "vitest";
import { configuredCommitSources } from "@/helpers/commitStats/commitSources";

function sourceNames(environment: Record<string, string | undefined>) {
	return configuredCommitSources(environment).map((source) => source.name);
}

describe("configuredCommitSources", () => {
	it("counts both GitHub accounts when both have a token", () => {
		expect(
			sourceNames({
				GITHUB_PERSONAL_TOKEN: "personal",
				GITHUB_ENRISE_TOKEN: "enrise",
			}),
		).toEqual(["GitHub BjornSteenbeek", "GitHub bjornsteenbeekEnrise"]);
	});

	it("leaves out a source without a token", () => {
		expect(
			sourceNames({
				GITHUB_PERSONAL_TOKEN: "personal",
				GITHUB_ENRISE_TOKEN: "",
			}),
		).toEqual(["GitHub BjornSteenbeek"]);
	});

	it("has no sources without tokens", () => {
		expect(sourceNames({})).toEqual([]);
	});
});
