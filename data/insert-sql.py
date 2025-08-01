import pandas as pd
from datetime import datetime

# Đọc dữ liệu CSV đã merge id
df = pd.read_csv('restaurants_with_id.csv')
df = df.drop_duplicates(subset='id', keep='first')
# Hàm escape chuỗi để tránh lỗi khi có dấu nháy đơn
def escape_string(value):
    if pd.isna(value):
        return 'NULL'
    return f"'{str(value).replace('\'', '\'\'')}'"

# Tạo danh sách câu lệnh insert
insert_statements = []
for _, row in df.iterrows():
    statement = f"""INSERT INTO restaurants (
        name, address, open_hour, closed_hour,
        price_min, price_max, latitude, longitude,
        service_type, create_date, modify_date,
        main_poster, id_group, id
    ) VALUES (
        {escape_string(row['name'])},
        {escape_string(row['address'])},
        {escape_string(row['open_hour'])},
        {escape_string(row['closed_hour'])},
        {row['price_min'] if not pd.isna(row['price_min']) else 'NULL'},
        {row['price_max'] if not pd.isna(row['price_max']) else 'NULL'},
        {row['latitude'] if not pd.isna(row['latitude']) else 'NULL'},
        {row['longitude'] if not pd.isna(row['longitude']) else 'NULL'},
        {int(row['service_type']) if not pd.isna(row['service_type']) else 'NULL'},
        {escape_string(row['create_date'])},
        {escape_string(row['modify_date'])},
        {escape_string(row['main_poster'])},
        {int(row['id_group']) if not pd.isna(row['id_group']) else 'NULL'},
        {int(row['id']) if not pd.isna(row['id']) else 'NULL'}
    );"""
    insert_statements.append(statement)

# Ghi ra file .sql
with open('insert_restaurants.sql', 'w', encoding='utf-8') as f:
    for stmt in insert_statements:
        f.write(stmt + '\n')

print("✅ Đã xuất file insert_restaurants.sql")
