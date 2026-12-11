import type { MatchdayResultWithPoints } from "@/lib/types";

export function getMatchdayMvps<T extends Pick<MatchdayResultWithPoints, "points">>(
  results: readonly T[]
): T[] {
  const maxPoints = Math.max(...results.map((result) => result.points));
  return results.filter((result) => result.points === maxPoints);
}
