import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ChakraProvider } from "@/components/ChakraProvider";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { fontVariableClassNames } from "@/theme/fonts";
import { CANVAS_BACKGROUND } from "@/theme/palette";

const DARK_MODE_CLASS_NAME = "dark";

export const metadata: Metadata = {
	title: "Björn Steenbeek",
	description: "Personal website of Björn Steenbeek",
};

export const viewport: Viewport = {
	themeColor: CANVAS_BACKGROUND,
	colorScheme: "dark",
};

type RootLayoutProps = {
	children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
	return (
		<html
			lang="en"
			className={`${DARK_MODE_CLASS_NAME} ${fontVariableClassNames}`}
			style={{ backgroundColor: CANVAS_BACKGROUND, colorScheme: "dark" }}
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
