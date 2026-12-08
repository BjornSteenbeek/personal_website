import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { colorTokens, semanticColorTokens } from "@/theme/colors";

const eventHorizonConfig = defineConfig({
	theme: {
		tokens: {
			colors: colorTokens,
		},
		semanticTokens: {
			colors: semanticColorTokens,
		},
	},
});

export const system = createSystem(defaultConfig, eventHorizonConfig);
