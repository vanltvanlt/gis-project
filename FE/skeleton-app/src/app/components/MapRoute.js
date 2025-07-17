"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";

export default function MapRoute() {
  const mapRef = useRef(null);

  useEffect(() => {
    // Ngăn lặp map khi component render lại
    if (mapRef.current) return;

    const map = L.map("map").setView([21.0285, 105.8542], 6); // Hà Nội
    mapRef.current = map;

    // Thêm tile OSM
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    // Vẽ tuyến đường từ Hà Nội đến TP. HCM
    L.Routing.control({
      waypoints: [
        L.latLng(10.8565170, 106.7827426),        // Hà Nội
        L.latLng(10.8617630, 106.7794546),    // TP. HCM
      ],
      lineOptions: {
        styles: [{ color: "blue", weight: 4 }],
      },
      router: L.Routing.osrmv1({
        serviceUrl: "https://router.project-osrm.org/route/v1",
      }),
      show: false,
      createMarker: (i, wp, n) => {
        return L.marker(wp.latLng, {
          draggable: false,
        }).bindPopup(i === 0 ? "Hà Nội" : "TP.HCM");
      },
    }).addTo(map);
  }, []);

  return (
    <div id="map" style={{ height: "500px", width: "100%" }}></div>
  );
}
