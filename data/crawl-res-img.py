from duckduckgo_search import DDGS
import json
import csv
import time
import os

# ====== CONFIG ======
INPUT_FILE = "restaurants_with_id.json"
CSV_FILE = "restaurant_images.csv"
INDEX_FILE = "image_scrape_index.txt"
MAX_RESULTS = 10
SLEEP_TIME = 1  # giây

# ====== Load danh sách nhà hàng ======
with open(INPUT_FILE, encoding="utf-8") as f:
    restaurants = json.load(f)

# ====== Load index nếu đã từng chạy ======
start_index = 0
if os.path.exists(INDEX_FILE):
    with open(INDEX_FILE, "r") as f:
        try:
            start_index = int(f.read().strip())
        except:
            start_index = 0

# ====== Khởi tạo file CSV nếu chưa có ======
file_exists = os.path.exists(CSV_FILE)
csv_file = open(CSV_FILE, "a", encoding="utf-8", newline="")
writer = csv.writer(csv_file)
if not file_exists:
    writer.writerow(["image_id", "restaurant_id", "image_url"])

# ====== Bắt đầu scrape ======
image_id = 1  # có thể tính lại từ file CSV nếu cần

with DDGS() as ddgs:
    for idx, r in enumerate(restaurants[start_index:], start=start_index):
        restaurant_id = r.get("id")
        name = r.get("name", "")
        address = r.get("address", "")
        if not name or not restaurant_id:
            continue

        query = f"{name}"
        try:
            results = ddgs.images(keywords=query, max_results=MAX_RESULTS)
            for result in results:
                image_url = result["image"]
                writer.writerow([image_id, restaurant_id, image_url])
                image_id += 1

            # Save current index
            with open(INDEX_FILE, "w") as f:
                f.write(str(idx + 1))

            time.sleep(SLEEP_TIME)

        except Exception as e:
            print(f"Lỗi khi lấy ảnh cho {name}: {e}")
            continue

# ====== Kết thúc ======
csv_file.close()
print("Hoàn tất scraping hoặc dừng tại chỉ số:", idx + 1)
