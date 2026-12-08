const THREE_BARS = "M4 7h16M4 12h16M4 17h16";
const CROSS = "M6 6l12 12M18 6L6 18";

type MenuIconProps = {
	isMenuOpen: boolean;
};

export function MenuIcon({ isMenuOpen }: MenuIconProps) {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			aria-hidden="true"
		>
			<path d={isMenuOpen ? CROSS : THREE_BARS} />
		</svg>
	);
}
