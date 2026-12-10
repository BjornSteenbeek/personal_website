"use client";

import { Box, Image, useSlotRecipe } from "@chakra-ui/react";
import { devlogCoverRecipe } from "@/theme/recipes/devlogCover";

const coverCorners = ["top-left", "top-right", "bottom-left", "bottom-right"];

type DevlogCoverProps = {
	coverImageUrl: string | null;
	isNewest: boolean;
};

export function DevlogCover({ coverImageUrl, isNewest }: DevlogCoverProps) {
	const styles = useSlotRecipe({ recipe: devlogCoverRecipe })({ isNewest });

	if (coverImageUrl) {
		return (
			<Box css={styles.root}>
				<Image src={coverImageUrl} alt="" css={styles.image} />
			</Box>
		);
	}

	return (
		<Box css={styles.root} data-testid="devlog-cover-placeholder">
			{coverCorners.map((corner) => (
				<Box
					key={corner}
					aria-hidden="true"
					data-corner={corner}
					css={styles.corner}
				/>
			))}
		</Box>
	);
}
