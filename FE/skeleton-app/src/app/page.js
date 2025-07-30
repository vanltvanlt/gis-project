"use client";

import { useState } from "react";
import Header from "./components/Header";
// import SearchBox from "./components/SearchBox";
import MapRoute from "./components/MapRoute";
import RestaurantInfoBox from "./components/RestaurantInfoBox";

export default function HomePage() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  return (
    <div className="flex flex-col h-screen">
      <Header onSelect={(item) => setSelectedRestaurant(item)} />
      <RestaurantInfoBox restaurant={selectedRestaurant} />
      <div className="flex-1">
        <MapRoute destination={selectedRestaurant} />
      </div>
    </div>
  );
}
