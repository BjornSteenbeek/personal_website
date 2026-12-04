"use client";

import {
	ChakraProvider as ChakraUiProvider,
	defaultSystem,
} from "@chakra-ui/react";
import type { ReactNode } from "react";

type ChakraProviderProps = {
	children: ReactNode;
};

export function ChakraProvider({ children }: ChakraProviderProps) {
	return <ChakraUiProvider value={defaultSystem}>{children}</ChakraUiProvider>;
}
