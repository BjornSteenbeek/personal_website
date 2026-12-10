import { DevlogPostList } from "@/components/HomeSections/components/DevlogPosts/components/DevlogPostList";
import { loadLatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/loadLatestDevlogPosts";

export async function DevlogPosts() {
	return <DevlogPostList latestPosts={await loadLatestDevlogPosts()} />;
}
