"use client";

import React, { forwardRef, useImperativeHandle, useState } from "react";
import { GoogleMap, useJsApiLoader, Marker, Polyline } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100%",
};

const center = {
  lat: 28.6358,
  lng: 77.2245, // Jawaharlal Nehru Stadium, Delhi
};

const MARKERS = [
  { lat: 28.6352, lng: 77.2240, label: "📋 Registration" },
  { lat: 28.6365, lng: 77.2248, label: "🚪 Main Gate" },
  { lat: 28.6360, lng: 77.2255, label: "🍔 Food Court" },
  { lat: 28.6355, lng: 77.2250, label: "🏥 First Aid" },
  { lat: 28.6362, lng: 77.2238, label: "🎓 Hall A" },
  { lat: 28.6368, lng: 77.2242, label: "🚶 Exit" },
];

export interface StadiumMapRef {
  drawRoute: (path: google.maps.LatLng[]) => void;
}

const StadiumMap = forwardRef<StadiumMapRef>((props, ref) => {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const [routePath, setRoutePath] = useState<google.maps.LatLng[]>([]);

  useImperativeHandle(ref, () => ({
    drawRoute: (path: google.maps.LatLng[]) => {
      setRoutePath(path);
    },
  }));

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        <span className="ml-3">Loading Map...</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full" aria-label="Interactive stadium map">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={17}
        options={{
          disableDefaultUI: true,
          zoomControl: true,
        }}
      >
        {MARKERS.map((m, idx) => (
          <Marker
            key={idx}
            position={{ lat: m.lat, lng: m.lng }}
            label={{
              text: m.label,
              fontSize: "14px",
              fontWeight: "bold",
              className: "bg-white px-1 rounded shadow-sm text-black"
            }}
          />
        ))}

        {routePath.length > 0 && (
          <Polyline
            path={routePath}
            options={{
              strokeColor: "#3B82F6",
              strokeWeight: 4,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
});

StadiumMap.displayName = "StadiumMap";

export default StadiumMap;
