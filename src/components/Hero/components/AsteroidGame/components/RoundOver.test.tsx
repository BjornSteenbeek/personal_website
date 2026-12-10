import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { saveLeaderboardScore } from "@/actions/saveLeaderboardScore";
import { ChakraProvider } from "@/components/ChakraProvider";
import { RoundOver } from "@/components/Hero/components/AsteroidGame/components/RoundOver";

vi.mock("@/actions/saveLeaderboardScore", () => ({
	saveLeaderboardScore: vi.fn(),
}));

const saveLeaderboardScoreMock = vi.mocked(saveLeaderboardScore);

function renderRoundOver(score: number) {
	render(
		<ChakraProvider>
			<RoundOver score={score} onPlayAgain={() => {}} onBackToSite={() => {}} />
		</ChakraProvider>,
	);
}

function nameField() {
	return screen.getByRole<HTMLInputElement>("textbox", { name: /Your name/ });
}

function typeName(name: string) {
	fireEvent.change(nameField(), { target: { value: name } });
}

async function saveScore() {
	await act(async () => {
		fireEvent.click(screen.getByRole("button", { name: "Save score" }));
	});
}

afterEach(() => {
	cleanup();
	saveLeaderboardScoreMock.mockReset();
});

describe("saving a score on the Time's up screen", () => {
	it("offers a name field of at most 12 characters for a score above 0", () => {
		renderRoundOver(1_240);

		expect(nameField().maxLength).toBe(12);
		expect(screen.getByRole("button", { name: "Save score" })).toBeDefined();
	});

	it("offers no way to save a score of 0", () => {
		renderRoundOver(0);

		expect(screen.queryByRole("textbox")).toBeNull();
		expect(screen.queryByRole("button", { name: "Save score" })).toBeNull();
	});

	it("drops characters that are not allowed while typing and counts the rest", () => {
		renderRoundOver(1_240);

		typeName("Björn <3!");

		expect(nameField().value).toBe("Bjrn 3");
		expect(screen.getByText("6/12")).toBeDefined();
	});

	it("asks for a name instead of saving an empty one", async () => {
		renderRoundOver(1_240);

		typeName("   ");
		await saveScore();

		expect(screen.getByText("Please enter a name.")).toBeDefined();
		expect(saveLeaderboardScoreMock).not.toHaveBeenCalled();
	});

	it("replaces the form with the rank once the score is saved", async () => {
		saveLeaderboardScoreMock.mockResolvedValue({ status: "saved", rank: 34 });
		renderRoundOver(1_240);

		typeName("Nova");
		await saveScore();

		expect(saveLeaderboardScoreMock).toHaveBeenCalledWith("Nova", 1_240);
		expect(screen.getByRole("status").textContent).toBe("You placed #34");
		expect(screen.queryByRole("textbox")).toBeNull();
		expect(screen.queryByRole("button", { name: "Save score" })).toBeNull();
	});

	it("adds Top 10! for a rank of 10 or better", async () => {
		saveLeaderboardScoreMock.mockResolvedValue({ status: "saved", rank: 10 });
		renderRoundOver(1_240);

		typeName("Nova");
		await saveScore();

		expect(screen.getByRole("status").textContent).toBe(
			"You placed #10 Top 10!",
		);
	});

	it("shows why the server refused and keeps the name for another try", async () => {
		saveLeaderboardScoreMock.mockResolvedValue({
			status: "rejected",
			message: "Please wait a moment before saving another score.",
		});
		renderRoundOver(1_240);

		typeName("Nova");
		await saveScore();

		expect(
			screen.getByText("Please wait a moment before saving another score."),
		).toBeDefined();
		expect(nameField().value).toBe("Nova");
		expect(screen.getByRole("button", { name: "Save score" })).toBeDefined();
	});

	it("says the score could not be saved when the server cannot be reached", async () => {
		saveLeaderboardScoreMock.mockRejectedValue(
			new TypeError("Failed to fetch"),
		);
		renderRoundOver(1_240);

		typeName("Nova");
		await saveScore();

		expect(
			screen.getByText("Your score could not be saved. Try again."),
		).toBeDefined();
		expect(nameField().value).toBe("Nova");
	});
});
