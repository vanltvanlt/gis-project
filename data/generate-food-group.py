import json
import pandas as pd

# === Load data ===
with open("food_group_dict.json", encoding="utf-8") as f:
    food_group_dict = json.load(f)  # list of {keyword, group_name, id}

with open("restaurants_with_id.json", encoding="utf-8") as f:
    restaurants = json.load(f)

df = pd.DataFrame(restaurants)

# === Tạo keyword → (group_name, id)
keyword_map = {entry["keyword"].lower(): (entry["group_name"], entry["id"]) for entry in food_group_dict}

# === Gán group_name, id_group từ từ khóa tên nhà hàng
def match_group(name):
    if not isinstance(name, str):
        return None, None
    name_lower = name.lower()
    for kw, (group_name, group_id) in keyword_map.items():
        if kw in name_lower:
            return group_name, group_id
    return None, None

df[["group_name", "id_group"]] = df["name"].apply(lambda x: pd.Series(match_group(x)))

# === Xuất CSV kết quả
df.to_csv("restaurants_with_group.csv", index=False)

# === Tạo file insert nhóm món ăn (unique group_name, id)
seen = set()
with open("insert_food_group.sql", "w", encoding="utf-8") as f:
    for entry in sorted(food_group_dict, key=lambda x: x["id"]):
        key = (entry["group_name"], entry["id"])
        if key not in seen:
            seen.add(key)
            group_name = entry["group_name"].replace("'", "''")  # escape
            f.write(f"INSERT INTO food_group (id, group_name) VALUES ({entry['id']}, '{group_name}');\n")

# === Tạo file update restaurants
with open("update_restaurants_group.sql", "w", encoding="utf-8") as f:
    for _, row in df[df["id_group"].notnull()].iterrows():
        f.write(f"UPDATE restaurants SET id_group = {int(row['id_group'])} WHERE id = {int(row['id'])};\n")
