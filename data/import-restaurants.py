import json
import psycopg2

# Kết nối tới PostgreSQL
conn = psycopg2.connect(
    host= "localhost",
    port=5432,
    database="postgres",
    user="postgres",
    password="Admin@123"
)
cur = conn.cursor()

# Đọc file JSON
with open('/home/chidai/code/quanan-gis-project/data/restaurants.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for item in data:
    open_hour = item.get('opening_hours', '')
    if open_hour and len(open_hour) > 20:
        open_hour = open_hour[:20]  # cắt chuỗi dài

    cur.execute("""
        INSERT INTO restaurants (name, longitude, latitude, price_max, price_min, create_date, modify_date, service_type, address, open_hour, closed_hour, main_poster)
        VALUES (%s, %s, %s, %s, %s, NOW(), NOW(), %s, %s, %s, %s, %s)
    """, (
        item.get('name'),
        item.get('longitude', 0),
        item.get('latitude', 0),
        item.get('price_max', 0),
        item.get('price_min', 0),
        1,  # service_type
        item.get('address', ''),
        open_hour,  # đã cắt
        '',  # closed_hour
        '',  # main_poster
    ))


conn.commit()
cur.close()
conn.close()
print("Import done!")