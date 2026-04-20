export async function getRoute(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
): Promise<{ path: google.maps.LatLng[]; steps: string[]; duration: string } | null> {
  if (typeof window === "undefined" || !window.google) {
    console.error("Google Maps API is not loaded.");
    return null;
  }

  const directionsService = new window.google.maps.DirectionsService();

  try {
    const result = await directionsService.route({
      origin: from,
      destination: to,
      travelMode: window.google.maps.TravelMode.WALKING,
    });

    if (result.routes.length > 0) {
      const route = result.routes[0];
      const leg = route.legs[0];

      const path = route.overview_path;
      const duration = leg.duration?.text || "Unknown";
      
      // Extract steps and strip HTML tags
      const steps = leg.steps.map(step => 
        step.instructions.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
      );

      return { path, steps, duration };
    }
    return null;
  } catch (error) {
    console.error("Failed to fetch directions", error);
    return null;
  }
}
