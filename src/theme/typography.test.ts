import { describe, expect, it } from "vitest";
import { system } from "@/theme/system";

function textStyle(name: string) {
	return system._config.theme?.textStyles?.[name]?.value;
}

describe("Event Horizon type scale", () => {
	it.each([
		["display", "heading", "700", "72px", "76px"],
		["h1", "heading", "700", "48px", "54px"],
		["h2", "heading", "600", "32px", "40px"],
		["h3", "heading", "600", "24px", "32px"],
		["body-large", "body", "400", "18px", "28px"],
		["body", "body", "400", "16px", "26px"],
		["small", "body", "500", "14px", "22px"],
		["label", "mono", "500", "12px", "16px"],
		["code", "mono", "400", "14px", "22px"],
	])(
		"%s uses the %s font at weight %s, %s on %s",
		(name, fontFamily, fontWeight, fontSize, lineHeight) => {
			expect(textStyle(name)).toMatchObject({
				fontFamily,
				fontWeight,
				fontSize,
				lineHeight,
			});
		},
	);

	it("tightens the display letter spacing by 1%", () => {
		expect(textStyle("display")).toMatchObject({ letterSpacing: "-0.01em" });
	});

	it("writes labels in capitals with 14% letter spacing", () => {
		expect(textStyle("label")).toMatchObject({
			letterSpacing: "0.14em",
			textTransform: "uppercase",
		});
	});
});

describe("Event Horizon fonts", () => {
	it.each([
		["heading", "--font-space-grotesk"],
		["body", "--font-inter"],
		["mono", "--font-jetbrains-mono"],
	])("the %s font comes from %s", (font, cssVariable) => {
		expect(system.token(`fonts.${font}`)).toContain(`var(${cssVariable})`);
	});
});

describe("Event Horizon radius tokens", () => {
	it.each([
		["sm", "4px"],
		["md", "8px"],
		["lg", "12px"],
		["full", "9999px"],
	])("radius %s is %s", (name, value) => {
		expect(system.token(`radii.${name}`)).toBe(value);
	});
});
