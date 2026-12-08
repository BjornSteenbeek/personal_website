import { defineSemanticTokens, defineTokens } from "@chakra-ui/react";
import {
	FLARE_RAMP,
	INFO_BLUE,
	SOLAR_RAMP,
	SUCCESS_GREEN,
	VOID_RAMP,
} from "@/theme/palette";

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
