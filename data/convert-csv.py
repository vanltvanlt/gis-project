import pandas as pd
import re
import json
from datetime import datetime
from time import sleep
import requests

# ====== CONFIG ======
CSV_FILE = "restaurant.csv"  # ⚠️ Đổi tên file CSV tại đây
OUTPUT_JSON = "output_restaurants_geocoding.json"
SLEEP_TIME = 1  # Giới hạn geocoding: 1 request/giây

# ====== GEOCODING CACHE ======
geocode_cache = {}

# ====== CHUẨN HÓA ĐỊA CHỈ ======
def normalize_address(address):
    if not isinstance(address, str):
        return ""
    addr = address.strip()
    addr = re.sub(r'\bTP\.?\s*HCM\b', 'Ho Chi Minh City', addr, flags=re.IGNORECASE)
    addr = re.sub(r'\bTP\.?\s*Thủ Đức\b', 'Thủ Đức City', addr, flags=re.IGNORECASE)
    addr = re.sub(r'\bTP\.?\s*([\w\s]+)', r'Thành phố \1', addr, flags=re.IGNORECASE)
    addr = re.sub(r'\bP\.\s*(\d+)', r'Phường \1', addr, flags=re.IGNORECASE)
    addr = re.sub(r'\bQ\.\s*(\d+)', r'Quận \1', addr, flags=re.IGNORECASE)
    addr = re.sub(r'^[^-–,]*\s*[-–]\s*', '', addr)  # bỏ tên brand
    if "Việt Nam" not in addr:
        addr += ", Việt Nam"
    return addr.strip()

def strip_to_street_only(address):
    if not isinstance(address, str):
        return ""
    addr = address.strip()
    addr = re.sub(r'^[^-–,]*\s*[-–]\s*', '', addr)
    parts = [p.strip() for p in addr.split(",") if p.strip()]
    street = parts[0] if parts else addr
    return f"{street}, Ho Chi Minh City, Vietnam"

# ====== GEOCODING ======
def geocode_address(address):
    if pd.isna(address):
        return None, None
    if address in geocode_cache:
        return geocode_cache[address]
    try:
        url = "https://nominatim.openstreetmap.org/search"
        params = {
            "q": address,
            "format": "json",
            "limit": 1
        }
        headers = {
            "User-Agent": "Mozilla/5.0 (compatible; GeoScript/1.0; +https://yourdomain.com)"
        }
        response = requests.get(url, params=params, headers=headers, timeout=10)
        data = response.json()
        if data:
            lat = float(data[0]["lat"])
            lon = float(data[0]["lon"])
        else:
            print("⚠️ Không có dữ liệu geocoding")
            lat, lon = None, None
        geocode_cache[address] = (lat, lon)
        return lat, lon
    except Exception as e:
        print(f"❌ Lỗi geocoding: {e}")
        return None, None

# ====== GEOCODING VỚI RETRY ======
def geocode_with_retry(address):
    # Lần 1: gốc
    lat, lon = geocode_address(address)
    sleep(SLEEP_TIME)
    if lat is not None:
        return lat, lon


    # Lần 3: chỉ lấy số đường + TP.HCM
    simple = strip_to_street_only(address)
    print(f"↪ Retry với địa chỉ rút gọn: {simple}")
    lat, lon = geocode_address(simple)
    sleep(SLEEP_TIME)
    return lat, lon

# ====== HÀM XỬ LÝ GIỜ & GIÁ ======
def parse_time(time_str):
    parts = re.split(r'\s*[-–]\s*', str(time_str))
    return parts[0].strip() if len(parts) > 0 else None, parts[1].strip() if len(parts) > 1 else None

def parse_price(price_str):
    parts = re.split(r'\s*[-–]\s*', str(price_str).lower().replace('k', '000').replace(',', ''))
    try:
        return float(parts[0]), float(parts[1]) if len(parts) > 1 else float(parts[0])
    except:
        return None, None

# ====== XỬ LÝ TOÀN BỘ FILE ======
df = pd.read_csv(CSV_FILE)

with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
    for idx, row in df.iterrows():
        name = row.get('Restaurant Name')
        address = row.get('Address')
        open_hour, closed_hour = parse_time(row.get('Time'))
        price_min, price_max = parse_price(row.get('Price'))

        latitude, longitude = geocode_with_retry(address)

        restaurant = {
            "name": name,
            "address": address,
            "open_hour": open_hour,
            "closed_hour": closed_hour,
            "price_min": price_min,
            "price_max": price_max,
            "latitude": latitude,
            "longitude": longitude,
            "service_type": 0,
            "create_date": datetime.now().isoformat(),
            "modify_date": None,
            "main_poster": None,
            "id_group": None,
        }

        f.write(json.dumps(restaurant, ensure_ascii=False, indent=2) + "\n\n")
        f.flush()

        print(f"[{idx+1}] ✔ {name}")

print(f"\n✅ Done. Output saved to {OUTPUT_JSON}")
