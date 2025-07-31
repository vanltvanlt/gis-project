'use client';

import { useState } from "react";
import { Icon } from '@iconify/react';
import SearchBox from "./SearchBox";
import LoginSignup from "./LoginSignup";

export default function Header({ onSelect }) {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="w-full bg-green-600 text-white px-4 py-2 flex justify-between items-center shadow-md flex-wrap gap-2">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-white rounded-md p-1">
            <Icon icon="mdi:food" className="text-green-600" width={24} height={24} />
          </div>
          <span className="text-lg font-semibold">FoodMap</span>
        </div>

        {/* SearchBox ở giữa */}
        <div className="flex-1 px-4 min-w-[200px] max-w-xl">
          <SearchBox onSelect={onSelect} />
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white rounded-full px-2 py-1 text-sm font-medium text-green-600">
            <span className="bg-green-700 text-white rounded-full px-2 py-0.5">VI</span>
            <span className="px-2">EN</span>
          </div>
          <button className="flex items-center bg-white text-green-600 rounded px-3 py-1">
            <Icon icon="mdi:map-marker" className="mr-1" width={20} height={20} />
            TP. Thủ Đức
          </button>

          {/* Nút Đăng nhập */}
          <button
            onClick={() => setShowLogin(true)}
            className="bg-white text-green-600 px-3 py-1 rounded shadow hover:bg-green-50"
          >
            Đăng nhập
          </button>
        </div>
      </header>

      {/* MODAL LOGIN */}
      {showLogin && (
        <div className="fixed inset-0 z-[1000] bg-black/30 backdrop-blur-sm flex justify-center items-center overflow-hidden">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md max-h-[90vh]">

            {/* Nút đóng */}
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-black"
            >
              <Icon icon="mdi:close" width={24} height={24} />
            </button>

            <LoginSignup />
          </div>
        </div>
      )}
    </>
  );
}
