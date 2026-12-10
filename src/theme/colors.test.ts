import { describe, expect, it } from "vitest";
import { system } from "@/theme/system";

function resolvedColor(path: string) {
	return system.token(`colors.${path}`);
}

function semanticReference(path: string) {
	return system.tokens.getByName(`colors.${path}`)?.originalValue;
}

describe("Event Horizon colour ramps", () => {
	it.each([
		["void.950", "#09090B"],
		["void.900", "#0F0F12"],
		["void.850", "#17171B"],
		["void.800", "#212126"],
		["void.700", "#2E2E35"],
		["void.600", "#45444C"],
		["void.500", "#64626A"],
		["void.400", "#8B8890"],
		["void.300", "#ABA8AF"],
		["void.200", "#CFCCD2"],
		["void.100", "#E8E6EA"],
		["void.50", "#F6F5F7"],
		["solar.100", "#FFF1CC"],
		["solar.200", "#FFDD85"],
		["solar.300", "#F7C445"],
		["solar.400", "#E8A317"],
		["solar.500", "#C98A0A"],
		["solar.600", "#9C6A06"],
		["solar.700", "#6B4805"],
		["flare.100", "#FFE1D9"],
		["flare.200", "#FFB8A6"],
		["flare.300", "#FF8A6E"],
		["flare.400", "#FF5A36"],
		["flare.500", "#F03A12"],
		["flare.600", "#C9280A"],
		["flare.700", "#8E1B06"],
		["flare.800", "#5A1307"],
		["flare.900", "#260704"],
	])("%s is %s", (path, hex) => {
		expect(resolvedColor(path)).toBe(hex);
	});
});

describe("Event Horizon semantic colour tokens", () => {
	it.each([
		["bg.canvas", "{colors.void.950}"],
		["bg.surface", "{colors.void.900}"],
		["bg.raised", "{colors.void.850}"],
		["bg.header", "{colors.flare.900}"],
		["bg.deep", "#050506"],
		["border.faint", "{colors.void.850}"],
		["border.subtle", "{colors.void.800}"],
		["border.strong", "{colors.void.700}"],
		["border.header", "{colors.flare.800}"],
		["border.ember", "#3A0E06"],
		["text.primary", "{colors.void.50}"],
		["text.secondary", "{colors.void.300}"],
		["text.muted", "{colors.void.400}"],
		["text.on-header", "{colors.flare.100}"],
		["action.primary", "{colors.solar.400}"],
		["action.primary-hover", "{colors.solar.300}"],
		["action.primary-pressed", "{colors.solar.500}"],
		["action.on-primary", "{colors.void.950}"],
		["accent", "{colors.flare.400}"],
		["focus.ring", "{colors.solar.300}"],
		["status.danger", "{colors.flare.600}"],
		["status.success", "#3DD68C"],
		["status.info", "#5AB8FF"],
		["tag.work", "#5AB8FF"],
		["tag.game-dev", "{colors.solar.400}"],
		["tag.education", "#3DD68C"],
	])("%s points to %s", (path, reference) => {
		expect(semanticReference(path)).toBe(reference);
	});
});
