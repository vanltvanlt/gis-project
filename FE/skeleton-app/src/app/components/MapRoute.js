"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";

export default function MapRoute({ destination }) {
  const mapRef = useRef(null);
  const routingRef = useRef(null);
  const [currentLocation, setCurrentLocation] = useState(null);

  // Lấy vị trí người dùng và khởi tạo map
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentLocation({ lat: latitude, lng: longitude });

        if (!mapRef.current) {
          const map = L.map("map", {
            center: [latitude, longitude],
            zoom: 15,
            zoomControl: false, // Ẩn mặc định để dời vị trí
          });
          mapRef.current = map;

          // Thêm tile layer
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
          }).addTo(map);

          // Thêm zoom control ở góc dưới trái
          L.control.zoom({ position: "bottomleft" }).addTo(map);

          // Marker vị trí người dùng
          L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup("Bạn đang ở đây")
            .openPopup();
        }
      },
      (err) => {
        console.error("Lỗi định vị:", err);
      }
    );
  }, []);

  // Vẽ route đến quán ăn
  useEffect(() => {
    if (!mapRef.current || !currentLocation || !destination) return;
    const { latitude, longitude } = destination;

    if (!latitude || !longitude) return;

    // Xóa tuyến cũ
    if (routingRef.current) {
      mapRef.current.removeControl(routingRef.current);
      routingRef.current = null;
    }

    // Pan tới quán ăn
    mapRef.current.panTo([latitude, longitude]);

    // Tạo tuyến đường
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(currentLocation.lat, currentLocation.lng),
        L.latLng(latitude, longitude),
      ],
      lineOptions: {
        styles: [{ color: "blue", weight: 4 }],
      },
      router: L.Routing.osrmv1({
        serviceUrl: "https://router.project-osrm.org/route/v1",
      }),
      show: false,
      createMarker: (i, wp) => {
        return L.marker(wp.latLng, { draggable: false }).bindPopup(
          i === 0 ? "Vị trí của bạn" : "Quán ăn"
        );
      },
    }).addTo(mapRef.current);

    routingRef.current = routingControl;
  }, [currentLocation, destination]);

  return (
    <div className="w-full h-full">
      <div id="map" className="w-full h-full" />
    </div>
  );
}
