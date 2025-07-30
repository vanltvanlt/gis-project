'use client';

export default function RestaurantInfoBox({ restaurant }) {
  if (!restaurant) return null;

  const {
    name,
    address,
    openHour,
    closedHour,
    priceMin,
    priceMax,
    // rating chưa có
  } = restaurant;

  return (
    <div className="absolute top-[72px] left-4 z-[999] bg-white rounded-lg shadow-lg p-4 w-80">
      <h2 className="text-xl font-bold text-green-700 mb-2">{name}</h2>
      <p className="text-sm text-gray-600 mb-1">{address}</p>
      <p className="text-sm text-gray-600 mb-1">Giờ mở cửa: {openHour || 'Không rõ'}</p>
      <p className="text-sm text-gray-600 mb-1">Giờ đóng cửa: {closedHour || 'Không rõ'}</p>
      <p className="text-sm text-gray-600 mb-1">
        Giá: {priceMin}₫ – {priceMax}₫
      </p>
      <p className="text-sm text-yellow-500 italic">Rating: chưa có</p>
    </div>
  );
}
