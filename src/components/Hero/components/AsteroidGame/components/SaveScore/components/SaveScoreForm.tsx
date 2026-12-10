"use client";

import { chakra } from "@chakra-ui/react";
import { useForm, useWatch } from "react-hook-form";
import {
	type SaveScoreResult,
	saveLeaderboardScore,
} from "@/actions/saveLeaderboardScore";
import { TextField } from "@/components/form/TextField/TextField";
import {
	keepAllowedNameCharacters,
	maxLeaderboardNameLength,
} from "@/helpers/leaderboard/leaderboardNameCharacters";
import { panelButtonRecipe } from "@/theme/recipes/panelButton";

const SubmitButton = chakra("button", panelButtonRecipe, {
	defaultProps: { type: "submit", variant: "filled" },
});

type SaveScoreFields = {
	name: string;
};

type SaveScoreFormProps = {
	score: number;
	onSaved: (rank: number) => void;
};

const unreachableServerResult: SaveScoreResult = {
	status: "rejected",
	message: "Your score could not be saved. Try again.",
};

function isFilledIn(name: string) {
	return name.trim() !== "" || "Please enter a name.";
}

export function SaveScoreForm({ score, onSaved }: SaveScoreFormProps) {
	const form = useForm<SaveScoreFields>({ defaultValues: { name: "" } });
	const typedName = useWatch({ control: form.control, name: "name" });
	const nameField = form.register("name", {
		validate: isFilledIn,
		onChange: (event) =>
			form.setValue("name", keepAllowedNameCharacters(event.target.value)),
	});

	const saveScore = form.handleSubmit(async ({ name }) => {
		const result = await saveLeaderboardScore(name, score).catch(
			() => unreachableServerResult,
		);
		if (result.status === "rejected") {
			form.setError("name", { message: result.message });
			return;
		}
		onSaved(result.rank);
	});

	return (
		<chakra.form onSubmit={saveScore} noValidate>
			<TextField
				{...nameField}
				label="Your name"
				labelHint={`max ${maxLeaderboardNameLength} characters`}
				maxLength={maxLeaderboardNameLength}
				autoComplete="off"
				placeholder="Player name"
				errorText={form.formState.errors.name?.message}
				helperText={`${typedName.length}/${maxLeaderboardNameLength}`}
				action={
					<SubmitButton disabled={form.formState.isSubmitting}>
						Save score
					</SubmitButton>
				}
			/>
		</chakra.form>
	);
}
