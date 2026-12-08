import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin"],
	variable: "--font-space-grotesk",
});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const jetBrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains-mono",
});

export const fontVariableClassNames = [
	spaceGrotesk.variable,
	inter.variable,
	jetBrainsMono.variable,
].join(" ");
