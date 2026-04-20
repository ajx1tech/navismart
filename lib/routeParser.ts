export const LOCATIONS = {
  "Registration Desk": { lat: 28.6352, lng: 77.2240 },
  "Main Gate": { lat: 28.6365, lng: 77.2248 },
  "Food Court": { lat: 28.6360, lng: 77.2255 },
  "First Aid": { lat: 28.6355, lng: 77.2250 },
  "Workshop Hall A": { lat: 28.6362, lng: 77.2238 },
  "Exit": { lat: 28.6368, lng: 77.2242 },
};

const ALIASES: Record<string, keyof typeof LOCATIONS> = {
  "registration": "Registration Desk",
  "reg desk": "Registration Desk",
  "hall a": "Workshop Hall A",
  "workshop": "Workshop Hall A",
  "workshop hall": "Workshop Hall A",
  "food": "Food Court",
  "food court": "Food Court",
  "first aid": "First Aid",
  "medical": "First Aid",
  "exit": "Exit",
  "gate out": "Exit",
  "main gate": "Main Gate",
  "entrance": "Main Gate",
  "entry": "Main Gate",
};

/**
 * Returns hardcoded coordinates for a recognized location.
 */
export function getLocationCoords(name: string): { lat: number; lng: number } | null {
  return LOCATIONS[name as keyof typeof LOCATIONS] || null;
}

/**
 * Maps a potentially colloquial term to an official location name.
 */
function normalizeLocationName(name: string): string | null {
  const normalized = name.toLowerCase().trim();
  // Check exact matches in aliases
  if (ALIASES[normalized]) return ALIASES[normalized];

  // Also try partial matches in aliases
  for (const [alias, official] of Object.entries(ALIASES)) {
    if (normalized.includes(alias)) return official;
  }
  return null;
}

/**
 * Parses user intent to find the origin and destination.
 */
export function parseRouteIntent(input: string): { from: string; to: string } | null {
  const lowerInput = input.toLowerCase();

  // Common regex patterns: "from X to Y", "to Y from X"
  const fromToMatch = lowerInput.match(/from\s+(.+?)\s+to\s+(.+)/);
  const toFromMatch = lowerInput.match(/to\s+(.+?)\s+from\s+(.+)/);

  let fromStr = "";
  let toStr = "";

  if (fromToMatch) {
    fromStr = fromToMatch[1];
    toStr = fromToMatch[2];
  } else if (toFromMatch) {
    toStr = toFromMatch[1];
    fromStr = toFromMatch[2];
  } else {
    // Attempt fallback heuristic (just find any two valid locations in string)
    const foundLocations = new Set<string>();
    for (const alias of Object.keys(ALIASES)) {
      if (lowerInput.includes(alias)) {
        foundLocations.add(ALIASES[alias]);
      }
    }
    const locArr = Array.from(foundLocations);
    if (locArr.length >= 2) {
      return { from: locArr[0], to: locArr[1] };
    }
    return null;
  }

  const from = normalizeLocationName(fromStr);
  const to = normalizeLocationName(toStr);

  if (from && to && from !== to) {
    return { from, to };
  }

  return null;
}
