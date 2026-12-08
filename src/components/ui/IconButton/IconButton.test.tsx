import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { IconButton } from "@/components/ui/IconButton/IconButton";

afterEach(cleanup);

describe("IconButton", () => {
	it("is a plain button that does not submit forms", () => {
		render(
			<ChakraProvider>
				<IconButton aria-label="Menu" />
			</ChakraProvider>,
		);

		expect(
			screen.getByRole("button", { name: "Menu" }).getAttribute("type"),
		).toBe("button");
	});
});
