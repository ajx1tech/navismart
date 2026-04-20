type CrowdLevel = "Low" | "Medium" | "High";

export function getCrowdLevel(locationName: string): { level: CrowdLevel; waitMinutes: number; emoji: string } {
  const levels: Record<string, { level: CrowdLevel; waitMinutes: number; emoji: string }> = {
    "Main Gate": { level: "High", waitMinutes: 8, emoji: "🔴" },
    "Registration Desk": { level: "Medium", waitMinutes: 3, emoji: "🟡" },
    "Food Court": { level: "High", waitMinutes: 10, emoji: "🔴" },
    "First Aid": { level: "Low", waitMinutes: 0, emoji: "🟢" },
    "Workshop Hall A": { level: "Low", waitMinutes: 1, emoji: "🟢" },
    "Exit": { level: "Medium", waitMinutes: 4, emoji: "🟡" },
  };

  return levels[locationName] || { level: "Low", waitMinutes: 0, emoji: "🟢" };
}

export function formatRouteResponse(
  from: string,
  to: string,
  steps: string[],
  duration: string
): string {
  const toCrowd = getCrowdLevel(to);
  const fromCrowd = getCrowdLevel(from);

  const stepsFormatted = steps.map((s, idx) => `${idx + 1}. ${s}`).join("\n");

  let fromAdvice = "";
  if (fromCrowd.level === "High") {
    fromAdvice = "It's quite busy here, try to navigate carefully.";
  } else if (fromCrowd.level === "Medium") {
    fromAdvice = "Moderate crowd, proceed steadily.";
  } else {
    fromAdvice = "Clear path, easy to move.";
  }

  return `🗺️ Route: ${from} → ${to}
⏱️ Est. time: ${duration}
🚦 Crowd at ${to}: ${toCrowd.emoji} ${toCrowd.level} (~${toCrowd.waitMinutes} min wait)
📍 Step-by-step directions:

${stepsFormatted}

💡 Tip: ${from} is currently ${fromCrowd.level} — ${fromAdvice}`;
}
