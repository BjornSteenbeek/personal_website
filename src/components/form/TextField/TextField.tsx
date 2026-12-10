"use client";

import {
	Field,
	HStack,
	Input,
	type InputProps,
	Text,
	useSlotRecipe,
	VStack,
} from "@chakra-ui/react";
import type { ReactNode } from "react";
import { textFieldRecipe } from "@/theme/recipes/textField";

type TextFieldProps = InputProps & {
	label: string;
	labelHint?: string;
	helperText?: ReactNode;
	errorText?: string;
	action?: ReactNode;
};

export function TextField({
	label,
	labelHint,
	helperText,
	errorText,
	action,
	...inputProps
}: TextFieldProps) {
	const styles = useSlotRecipe({ recipe: textFieldRecipe })();

	return (
		<Field.Root unstyled invalid={errorText !== undefined}>
			<VStack alignItems="stretch" gap="2" width="full">
				<Field.Label css={styles.label}>
					{label}
					{labelHint && (
						<Text as="span" css={styles.labelHint}>
							{" "}
							· {labelHint}
						</Text>
					)}
				</Field.Label>
				<HStack flexWrap="wrap" gap="2">
					<Input unstyled type="text" css={styles.input} {...inputProps} />
					{action}
				</HStack>
				{errorText && (
					<Field.ErrorText css={styles.errorText}>{errorText}</Field.ErrorText>
				)}
				{helperText && (
					<Field.HelperText css={styles.helperText}>
						{helperText}
					</Field.HelperText>
				)}
			</VStack>
		</Field.Root>
	);
}
