import json
import pandas as pd

# ==== BƯỚC 1: Đọc JSON không chuẩn (nhiều object nối tiếp) ====
json_objects = []
with open('output_restaurants_geocoding.json', 'r', encoding='utf-8') as f:
    buffer = ''
    for line in f:
        if line.strip() == '':
            if buffer:
                try:
                    json_objects.append(json.loads(buffer))
                except json.JSONDecodeError as e:
                    print("Lỗi JSON:", e)
                buffer = ''
        else:
            buffer += line
    if buffer:  # xử lý object cuối cùng
        try:
            json_objects.append(json.loads(buffer))
        except json.JSONDecodeError as e:
            print("Lỗi JSON cuối:", e)

# ==== BƯỚC 2: Đọc CSV chứa RestaurantID ====
df_csv = pd.read_csv('restaurant.csv')
df_csv = df_csv.rename(columns={
    'RestaurantID': 'id',
    'Restaurant Name': 'name',
    'Address': 'address'
})

# ==== BƯỚC 3: Merge dữ liệu JSON + ID từ CSV ====
df_json = pd.DataFrame(json_objects)
df_merged = pd.merge(df_json, df_csv[['id', 'name', 'address']], on=['name', 'address'], how='left')

# ==== BƯỚC 4: Xuất lại ra JSON chuẩn ====
df_merged.to_json('restaurants_with_id.json', orient='records', force_ascii=False, indent=2)

# ==== BƯỚC 5: Xuất ra CSV nếu cần ====
df_merged.to_csv('restaurants_with_id.csv', index=False, encoding='utf-8-sig')

print("✅ Đã xuất xong JSON và CSV với ID.")
