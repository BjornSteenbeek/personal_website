import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ChakraProvider } from "@/components/ChakraProvider";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { fontVariableClassNames } from "@/theme/fonts";
import { canvasBackground } from "@/theme/palette";

export const metadata: Metadata = {
	title: "Björn Steenbeek",
	description: "Personal website of Björn Steenbeek",
};

export const viewport: Viewport = {
	themeColor: canvasBackground,
	colorScheme: "dark",
};

type RootLayoutProps = {
	children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
	return (
		<html
			lang="en"
			className={`dark ${fontVariableClassNames}`}
			style={{ backgroundColor: canvasBackground, colorScheme: "dark" }}
			suppressHydrationWarning
		>
			<body>
				<ChakraProvider>
					<SiteHeader />
					{children}
				</ChakraProvider>
			</body>
		</html>
	);
}
