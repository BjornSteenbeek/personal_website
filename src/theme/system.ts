import {
	createSystem,
	defaultConfig,
	defineConfig,
	defineTokens,
} from "@chakra-ui/react";
import { colorTokens, semanticColorTokens } from "@/theme/colors";
import { radiusTokens } from "@/theme/radii";
import { textStyles } from "@/theme/typography";

const fontTokens = defineTokens.fonts({
	heading: { value: "var(--font-space-grotesk), system-ui, sans-serif" },
	body: { value: "var(--font-inter), system-ui, sans-serif" },
	mono: { value: "var(--font-jetbrains-mono), ui-monospace, monospace" },
});

export const SPACE_KEPT_FREE_FOR_STICKY_HEADER = "120px";

const eventHorizonConfig = defineConfig({
	globalCss: {
		"html, body": {
			backgroundColor: "bg.canvas",
			color: "text.primary",
		},
		html: {
			scrollPaddingTop: SPACE_KEPT_FREE_FOR_STICKY_HEADER,
		},
	},
	theme: {
		tokens: {
			colors: colorTokens,
			fonts: fontTokens,
			radii: radiusTokens,
		},
		semanticTokens: {
			colors: semanticColorTokens,
		},
		textStyles,
	},
});

export const system = createSystem(defaultConfig, eventHorizonConfig);
