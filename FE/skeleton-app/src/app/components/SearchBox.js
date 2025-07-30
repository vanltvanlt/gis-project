"use client";

import { useState, useEffect } from "react";

export default function SearchBox({ onSelect }) {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  // Gọi API mỗi khi keyword thay đổi
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (keyword.trim() === "") {
        setResults([]);
        return;
      }

      const fetchResults = async () => {
        setLoading(true);
        try {
          const encoded = encodeURIComponent(keyword);
          const res = await fetch(`/api/search?keyword=${encoded}`);    
          const data = await res.json();
          setResults(data);
        } catch (err) {
          console.error("Lỗi khi gọi API search:", err);
          setResults([]);
        } finally {
          setLoading(false);
        }
      };

      fetchResults();
    }, 400); // debounce 400ms

    return () => clearTimeout(delayDebounce);
  }, [keyword]);

  const handleSelect = (item) => {
    setSelected(item);
    setKeyword(item.name);
    setResults([]);
    console.log("Selected coordinates:", item.latitude, item.longitude);
  // truyền tọa độ vào nè
    // if (onSelect) onSelect({ latitude: item.latitude, longitude: item.longitude }); 
    if (onSelect) onSelect(item);

  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            triggerSearch(keyword);
          }
        }}
        placeholder="Tìm quán ăn..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-500"
      />

      {/* {loading && <p className="text-sm text-gray-400 mt-1">Đang tìm kiếm...</p>}

      {results.length > 0 && (
        <ul className="absolute z-[1000] w-full bg-white border border-gray-200 rounded-md shadow-md max-h-60 overflow-y-auto mt-1">
          {results.map((item) => (
            <li
              key={item.id}
              className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
              onClick={() => {
                handleSelect(item);
                onSelect?.(item); // ✅ Gửi ra ngoài
              }}
            >
              {item.name}
            </li>
          ))}
        </ul>
      )} */}
      {(loading || results.length > 0) && (
        <div className="absolute z-[1000] w-full bg-white text-gray-900 border border-gray-200 rounded-md shadow-md max-h-72 overflow-y-auto mt-1">
          {loading && (
            <p className="text-sm text-gray-500 px-4 py-2 italic">Đang tìm kiếm...</p>
          )}
          <ul>
            {results.map((item) => (
              <li
                key={item.id}
                className="px-4 py-2 text-gray-900 hover:bg-blue-100 hover:text-blue-900 cursor-pointer transition-colors"
                onClick={() => handleSelect(item)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* {selected && (
        <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-md">
          <p><strong>Đã chọn:</strong> {selected.name}</p>
          <p>📍 Lat: {selected.latitude}</p>
          <p>📍 Lng: {selected.longitude}</p>
        </div>
      )} */}
    </div>
  );

}
