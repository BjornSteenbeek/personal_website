import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ChakraProvider } from "@/components/ChakraProvider";

export const metadata: Metadata = {
  title: "Björn Steenbeek",
  description: "Personal website of Björn Steenbeek",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ChakraProvider>{children}</ChakraProvider>
      </body>
    </html>
  );
}
