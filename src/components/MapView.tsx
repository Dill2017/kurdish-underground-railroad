import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { routeData } from "../data/routeData";

interface MapViewProps {
  activeStep: number;
  onSelect: (index: number) => void;
}

const AMBER = "#f5b942";
const AMBER_FAINT = "rgba(245, 185, 66, 0.28)";

/** Builds a styled div-based marker. The active marker gets a pulsing ring. */
function buildIcon(index: number, isActive: boolean, isVisited: boolean) {
  const size = isActive ? 34 : 22;
  const dotColor = isActive
    ? AMBER
    : isVisited
    ? "rgba(245, 185, 66, 0.85)"
    : "rgba(107, 125, 150, 0.9)";
  const border = isActive ? "#ffcf6b" : "rgba(10,14,20,0.9)";

  const pulse = isActive
    ? `<span class="absolute inset-0 rounded-full animate-pulsering" style="background:${AMBER};"></span>`
    : "";

  const html = `
    <div class="relative flex items-center justify-center" style="width:${size}px;height:${size}px;">
      ${pulse}
      <div class="relative flex items-center justify-center rounded-full font-sans font-semibold"
           style="width:${size}px;height:${size}px;background:${dotColor};
                  border:2px solid ${border};color:#0a0e14;
                  font-size:${isActive ? 14 : 11}px;
                  box-shadow:${isActive ? "0 0 18px 4px rgba(245,185,66,0.6)" : "0 2px 6px rgba(0,0,0,0.6)"};">
        ${index + 1}
      </div>
    </div>`;

  return L.divIcon({
    className: "kur-marker",
    html,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

/** Flies the map camera to the active step whenever it changes. */
function FlyController({ activeStep }: { activeStep: number }) {
  const map = useMap();
  useEffect(() => {
    const step = routeData[activeStep];
    if (!step) return;
    // Resource steps zoom out to reveal the entire journey.
    if (step.kind === "resource") {
      const bounds = L.latLngBounds(
        routeData
          .filter((s) => s.kind === "location")
          .map((s) => s.coords)
      );
      map.flyToBounds(bounds, { padding: [80, 80], duration: 1.8 });
      return;
    }
    map.flyTo(step.coords, step.zoom, {
      duration: 1.8,
      easeLinearity: 0.25,
    });
  }, [activeStep, map]);
  return null;
}

export default function MapView({ activeStep, onSelect }: MapViewProps) {
  const locationSteps = routeData.filter((s) => s.kind === "location");
  const path = locationSteps.map((s) => s.coords);
  const progressPath = routeData
    .filter((s, i) => s.kind === "location" && i <= activeStep)
    .map((s) => s.coords);

  return (
    <MapContainer
      center={routeData[0].coords}
      zoom={7}
      zoomControl
      scrollWheelZoom
      className="absolute inset-0 h-full w-full"
      worldCopyJump
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        subdomains="abcd"
        maxZoom={19}
      />

      {/* Full planned route - faint dashed amber "railroad" line */}
      <Polyline
        positions={path}
        pathOptions={{
          color: AMBER_FAINT,
          weight: 2,
          dashArray: "6 10",
          lineCap: "round",
        }}
      />

      {/* Progress line up to the active step - solid bright amber */}
      {progressPath.length > 1 && (
        <Polyline
          positions={progressPath}
          pathOptions={{
            color: AMBER,
            weight: 3,
            opacity: 0.95,
            lineCap: "round",
          }}
        />
      )}

      {routeData.map((step, i) =>
        step.kind === "location" ? (
          <Marker
            key={step.id}
            position={step.coords}
            icon={buildIcon(i, i === activeStep, i < activeStep)}
            eventHandlers={{ click: () => onSelect(i) }}
            zIndexOffset={i === activeStep ? 1000 : 0}
          />
        ) : null
      )}

      <FlyController activeStep={activeStep} />
    </MapContainer>
  );
}
