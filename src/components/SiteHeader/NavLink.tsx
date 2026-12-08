"use client";

import { chakra } from "@chakra-ui/react";
import NextLink from "next/link";
import { navLinkRecipe } from "@/theme/recipes/navLink";

export const NavLink = chakra(NextLink, navLinkRecipe);
