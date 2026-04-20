"use client";

import React, { useRef, useState, useCallback } from "react";
import StadiumMap, { StadiumMapRef } from "@/components/StadiumMap";
import ChatInterface, { Message } from "@/components/ChatInterface";
import { parseRouteIntent, getLocationCoords } from "@/lib/routeParser";
import { getRoute } from "@/lib/directionsService";
import { formatRouteResponse } from "@/lib/crowdSimulator";

export default function Home() {
  const mapRef = useRef<StadiumMapRef>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRouteRequest = useCallback(async (userMessage: string) => {
    // 1. Add user message
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsProcessing(true);

    // 2. Parse Intent
    const intent = parseRouteIntent(userMessage);

    if (!intent) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I can help you navigate between: Registration Desk, Main Gate, Food Court, First Aid, Workshop Hall A, and Exit. Try: 'Guide me from Registration to Hall A'",
        },
      ]);
      setIsProcessing(false);
      return;
    }

    const { from, to } = intent;

    // 4. Get Coords
    const fromCoords = getLocationCoords(from);
    const toCoords = getLocationCoords(to);

    if (!fromCoords || !toCoords) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: `I couldn't locate coordinates for ${from} or ${to}.` },
      ]);
      setIsProcessing(false);
      return;
    }

    // Fetch directions
    const routeData = await getRoute(fromCoords, toCoords);

    if (!routeData) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, I couldn't calculate a route between those locations." },
      ]);
      setIsProcessing(false);
      return;
    }

    // Draw route on map
    if (mapRef.current) {
      mapRef.current.drawRoute(routeData.path);
    }

    // Format response
    const responseText = formatRouteResponse(from, to, routeData.steps, routeData.duration);

    setMessages((prev) => [
      ...prev,
      { role: "assistant", text: responseText },
    ]);
    setIsProcessing(false);

  }, []);

  return (
    <main className="flex flex-col h-screen w-full bg-gray-950 text-white overflow-hidden">
      {/* Header */}
      <header className="h-14 flex items-center px-6 bg-gray-900 border-b border-gray-800 shrink-0 shadow-sm z-10">
        <h1 className="text-xl font-bold tracking-tight">🏟️ NaviSmart — Stadium Navigation Assistant</h1>
      </header>

      {/* Split Screen Container */}
      <section className="flex flex-col flex-1 overflow-hidden">
        {/* TOP HALF (60% height) - Map */}
        <div className="h-[60%] w-full relative">
          <StadiumMap ref={mapRef} />
        </div>

        {/* BOTTOM HALF (40% height) - Chat */}
        <div className="h-[40%] w-full">
          <ChatInterface 
            messages={messages} 
            onRouteRequest={handleRouteRequest} 
            isProcessing={isProcessing}
          />
        </div>
      </section>
    </main>
  );
}
