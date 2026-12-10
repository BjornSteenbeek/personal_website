import {
	type Milestone,
	ongoingPeriod,
} from "@/components/HomeSections/components/TimelineSection/helpers/milestones";

export type MilestoneMarker = "highlighted" | "ongoing" | "past";

export function milestoneMarker(milestone: Milestone): MilestoneMarker {
	if (milestone.isHighlighted) return "highlighted";
	if (milestone.period === ongoingPeriod) return "ongoing";
	return "past";
}
