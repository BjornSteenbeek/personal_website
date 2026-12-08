"use client";

import { ChakraProvider as ChakraUiProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { system } from "@/theme/system";

type ChakraProviderProps = {
	children: ReactNode;
};

export function ChakraProvider({ children }: ChakraProviderProps) {
	return <ChakraUiProvider value={system}>{children}</ChakraUiProvider>;
}
