import { useCallback, useState } from "react";
import LandingPage from "./components/LandingPage";
import OwnerBrief from "./components/OwnerBrief";

export default function App() {
  const [mode, setMode] = useState<"site" | "brief">("site");
  const [events, setEvents] = useState<Record<string, number>>({});

  const handleTrack = useCallback((event: string, label?: string) => {
    setEvents((prev) => ({ ...prev, [event]: (prev[event] ?? 0) + 1 }));
    // Single analytics hook — wire to GA4 / Meta Pixel at launch:
    // gtag?.("event", event, { label }); fbq?.("trackCustom", event, { label });
    if (typeof window !== "undefined") {
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push?.({ event, label });
    }
  }, []);

  if (mode === "brief") {
    return (
      <div className="grain">
        <OwnerBrief onBack={() => setMode("site")} events={events} />
      </div>
    );
  }

  return (
    <div className="grain">
      <LandingPage onTrack={handleTrack} onOpenBrief={() => setMode("brief")} />
    </div>
  );
}
