import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { AboutMeWithCommitStats } from "@/components/HomeSections/components/AboutMe/AboutMeWithCommitStats";
import { fetchCommitStats } from "@/helpers/commitStats/fetchCommitStats";

vi.mock("@/helpers/commitStats/fetchCommitStats", () => ({
	fetchCommitStats: vi.fn(),
}));

const fetchCommitStatsMock = vi.mocked(fetchCommitStats);

async function renderAboutMeWithCommitStats() {
	render(<ChakraProvider>{await AboutMeWithCommitStats()}</ChakraProvider>);
}

afterEach(() => {
	cleanup();
	fetchCommitStatsMock.mockReset();
});

describe("AboutMeWithCommitStats", () => {
	it("shows the commit stats read from GitHub", async () => {
		fetchCommitStatsMock.mockResolvedValue({ total: 64, averagePerDay: 2 });

		await renderAboutMeWithCommitStats();

		expect(screen.getByText("64")).toBeDefined();
		expect(screen.getByText("2.0")).toBeDefined();
	});

	it("shows dashes when GitHub gave no stats", async () => {
		fetchCommitStatsMock.mockResolvedValue(null);

		await renderAboutMeWithCommitStats();

		expect(screen.getAllByText("—")).toHaveLength(2);
	});
});
