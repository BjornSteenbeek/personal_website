import { connection } from "next/server";
import type { LatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPost";
import { readLatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/readLatestDevlogPosts";

export async function loadLatestDevlogPosts(): Promise<LatestDevlogPosts> {
	await connection();
	try {
		return { status: "loaded", posts: await readLatestDevlogPosts() };
	} catch (error) {
		console.error("Reading the latest devlog posts failed.", error);
		return { status: "unavailable" };
	}
}
