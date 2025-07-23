'use client';

import { Icon } from '@iconify/react';

export default function Header() {
	return (
		<header className="w-full bg-green-600 text-white px-4 py-2 flex justify-between items-center shadow-md">
			{/* Logo */}
			<div className="flex items-center gap-2">
				<div className="bg-white rounded-md p-1">
					<Icon icon="mdi:food" className="text-green-600" width={24} height={24} />
				</div>
				<span className="text-lg font-semibold">FoodMap</span>
			</div>

			{/* Right Section */}
			<div className="flex items-center gap-4">
				{/* Đăng nhập button
				<button className="border border-white rounded px-3 py-1 hover:bg-white hover:text-green-600 transition">
					Đăng nhập
				</button> */}

				{/* Language toggle VI | EN */}
				<div className="flex items-center bg-white rounded-full px-2 py-1 text-sm font-medium text-green-600">
					<span className="bg-green-700 text-white rounded-full px-2 py-0.5">VI</span>
					<span className="px-2">EN</span>
				</div>

				{/* TP Hồ Chí Minh button */}
				<button className="flex items-center bg-white text-green-600 rounded px-3 py-1">
					<Icon icon="mdi:map-marker" className="mr-1" width={20} height={20} />
					TP. Thủ Đức
				</button>
			</div>
		</header>
	);
}
