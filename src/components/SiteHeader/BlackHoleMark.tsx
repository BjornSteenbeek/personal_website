import { chakra } from "@chakra-ui/react";

const MARK_SIZE = "28px";

export function BlackHoleMark() {
	return (
		<chakra.svg
			width={MARK_SIZE}
			height={MARK_SIZE}
			viewBox="0 0 32 32"
			fill="none"
			aria-hidden="true"
			flexShrink={0}
		>
			<chakra.ellipse
				cx="16"
				cy="16"
				rx="15"
				ry="5"
				stroke="accent"
				strokeWidth="2"
			/>
			<chakra.circle
				cx="16"
				cy="16"
				r="7"
				fill="black"
				stroke="action.primary"
				strokeWidth="2"
			/>
		</chakra.svg>
	);
}
