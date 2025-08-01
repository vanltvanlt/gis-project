import pandas as pd
from datetime import datetime

# === Load CSV ===
df = pd.read_csv("review.csv")

# === Hàm escape chuỗi và chuẩn hóa NULL ===
def sql_escape(val):
    if pd.isna(val):
        return "NULL"
    val = str(val).replace("'", "''")
    return f"'{val}'"

# === Chuyển đổi định dạng ngày: "31/03/2022 12:02:37," -> "2022-03-31 12:02:37"
def fix_datetime(raw):
    try:
        raw = str(raw).strip().strip(",")  # bỏ dấu phẩy dư
        dt = datetime.strptime(raw, "%d/%m/%Y %H:%M:%S")
        return dt.strftime("%Y-%m-%d %H:%M:%S")
    except:
        return None

# === Xuất SQL, bỏ qua dòng không có user_name ===
with open("insert_reviews.sql", "w", encoding="utf-8") as f:
    for _, row in df.iterrows():
        if pd.isna(row["User"]) or str(row["User"]).strip() == "":
            continue  # bỏ dòng thiếu tên người dùng

        values = [
            row["UserID"] if not pd.isna(row["UserID"]) else "NULL",
            sql_escape(row["User"]),
            sql_escape(fix_datetime(row["Review Time"])),
            row["Rating"] if not pd.isna(row["Rating"]) else "NULL",
            sql_escape(row["Comment"]),
            row["RestaurantID"] if not pd.isna(row["RestaurantID"]) else "NULL",
        ]
        sql = f"INSERT INTO reviews (user_id, user_name, review_time, rating, comment, restaurant_id) VALUES ({', '.join(map(str, values))});\n"
        f.write(sql)
print("✅ Đã xuất file insert_reviews.sql")