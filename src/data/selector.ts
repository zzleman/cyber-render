import { planBySlug, type Plan, type PlanSlug } from "./plans";

export const workloadIds = [
  "interior",
  "animation",
  "vray",
  "corona",
  "blender",
  "heavyScene",
] as const;

export const weightIds = ["medium", "heavy", "extreme"] as const;

export type WorkloadId = (typeof workloadIds)[number];
export type WeightId = (typeof weightIds)[number];

/**
 * The selector opens on the most common job we get asked about, so the result
 * column always holds a real machine instead of empty placeholders.
 */
export const defaultWorkload: WorkloadId = "interior";
export const defaultWeight: WeightId = "medium";

const matrix: Record<WorkloadId, Record<WeightId, PlanSlug>> = {
  interior: { medium: "solo", heavy: "turbo", extreme: "prime" },
  animation: { medium: "studio", heavy: "cluster", extreme: "render-farm" },
  vray: { medium: "turbo", heavy: "prime", extreme: "studio" },
  corona: { medium: "turbo", heavy: "prime", extreme: "cluster" },
  blender: { medium: "solo", heavy: "turbo", extreme: "prime" },
  heavyScene: { medium: "prime", heavy: "studio", extreme: "cluster" },
};

export function recommendPlan(
  workload: WorkloadId,
  weight: WeightId,
): PlanSlug {
  return matrix[workload][weight];
}

/** Every cell of the matrix maps to a real plan, so this always resolves. */
export function recommendMachine(
  workload: WorkloadId,
  weight: WeightId,
): Plan {
  const slug = recommendPlan(workload, weight);
  const plan = planBySlug(slug);

  if (!plan) {
    throw new Error(`Recommendation matrix points at a missing plan: ${slug}`);
  }

  return plan;
}
