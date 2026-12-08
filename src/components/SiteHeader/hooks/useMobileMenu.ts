"use client";

import { type KeyboardEvent, useId, useRef, useState } from "react";

export function useMobileMenu() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const menuId = useId();

	function toggleMenu() {
		setIsMenuOpen((wasMenuOpen) => !wasMenuOpen);
	}

	function closeMenu() {
		setIsMenuOpen(false);
	}

	function closeMenuOnEscape(event: KeyboardEvent) {
		if (event.key !== "Escape" || !isMenuOpen) {
			return;
		}
		closeMenu();
		menuButtonRef.current?.focus();
	}

	return {
		isMenuOpen,
		menuId,
		menuButtonRef,
		toggleMenu,
		closeMenu,
		closeMenuOnEscape,
	};
}
