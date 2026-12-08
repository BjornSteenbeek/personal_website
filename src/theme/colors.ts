import { defineSemanticTokens, defineTokens } from "@chakra-ui/react";

export const VOID_RAMP = {
	50: "#F6F5F7",
	100: "#E8E6EA",
	200: "#CFCCD2",
	300: "#ABA8AF",
	400: "#8B8890",
	500: "#64626A",
	600: "#45444C",
	700: "#2E2E35",
	800: "#212126",
	850: "#17171B",
	900: "#0F0F12",
	950: "#09090B",
} as const;

export const SOLAR_RAMP = {
	100: "#FFF1CC",
	200: "#FFDD85",
	300: "#F7C445",
	400: "#E8A317",
	500: "#C98A0A",
	600: "#9C6A06",
	700: "#6B4805",
} as const;

export const FLARE_RAMP = {
	100: "#FFE1D9",
	200: "#FFB8A6",
	300: "#FF8A6E",
	400: "#FF5A36",
	500: "#F03A12",
	600: "#C9280A",
	700: "#8E1B06",
	800: "#5A1307",
	900: "#260704",
} as const;

const SUCCESS_GREEN = "#3DD68C";
const INFO_BLUE = "#5AB8FF";

export const CANVAS_BACKGROUND = VOID_RAMP[950];

function toColorTokens(ramp: Record<number, string>) {
	return Object.fromEntries(
		Object.entries(ramp).map(([step, hex]) => [step, { value: hex }]),
	);
}

export const colorTokens = defineTokens.colors({
	void: toColorTokens(VOID_RAMP),
	solar: toColorTokens(SOLAR_RAMP),
	flare: toColorTokens(FLARE_RAMP),
});

export const semanticColorTokens = defineSemanticTokens.colors({
	bg: {
		canvas: { value: "{colors.void.950}" },
		surface: { value: "{colors.void.900}" },
		raised: { value: "{colors.void.850}" },
		header: { value: "{colors.flare.900}" },
	},
	border: {
		subtle: { value: "{colors.void.800}" },
		strong: { value: "{colors.void.700}" },
		header: { value: "{colors.flare.800}" },
	},
	text: {
		primary: { value: "{colors.void.50}" },
		secondary: { value: "{colors.void.300}" },
		muted: { value: "{colors.void.400}" },
		"on-header": { value: "{colors.flare.100}" },
	},
	action: {
		primary: { value: "{colors.solar.400}" },
		"primary-hover": { value: "{colors.solar.300}" },
		"primary-pressed": { value: "{colors.solar.500}" },
		"on-primary": { value: "{colors.void.950}" },
	},
	accent: { value: "{colors.flare.400}" },
	focus: {
		ring: { value: "{colors.solar.300}" },
	},
	status: {
		danger: { value: "{colors.flare.600}" },
		success: { value: SUCCESS_GREEN },
		info: { value: INFO_BLUE },
	},
	solar: {
		solid: { value: "{colors.solar.400}" },
		contrast: { value: "{colors.void.950}" },
		fg: { value: "{colors.solar.300}" },
		muted: { value: "{colors.solar.600}" },
		subtle: { value: "{colors.solar.700}" },
		emphasized: { value: "{colors.solar.500}" },
		focusRing: { value: "{colors.solar.300}" },
	},
	flare: {
		solid: { value: "{colors.flare.400}" },
		contrast: { value: "{colors.void.950}" },
		fg: { value: "{colors.flare.300}" },
		muted: { value: "{colors.flare.800}" },
		subtle: { value: "{colors.flare.900}" },
		emphasized: { value: "{colors.flare.700}" },
		focusRing: { value: "{colors.flare.400}" },
	},
});
