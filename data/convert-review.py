import pandas as pd

# ==== CONFIG ====
INPUT_CSV = 'review.csv'           # File đầu vào
OUTPUT_SQL = 'insert_users.sql'     # File chứa câu lệnh SQL
OUTPUT_CSV = 'users.csv'            # File chứa danh sách user
DEFAULT_PASSWORD_HASH = "$2b$10$PLwQLpr8zvN11aQGCxeIeu.HHds6LE0hfwUMpasfWm5ZHmmSsnLFS"

# ==== 1. Đọc dữ liệu gốc ====
df = pd.read_csv(INPUT_CSV)

# ==== 2. Lọc user duy nhất ====
users = df[['UserID', 'User']].drop_duplicates().rename(columns={'UserID': 'id', 'User': 'user_name'})

# ==== 3. Làm sạch dữ liệu user_name ====
users['user_name'] = users['user_name'].fillna('Unknown').astype(str)

# ==== 4. Thêm cột password và last_login ====
users['user_password'] = DEFAULT_PASSWORD_HASH
users['last_login'] = pd.NaT  # hoặc None

# ==== 5. Ghi ra users.csv ====
users.to_csv(OUTPUT_CSV, index=False)
print(f"✅ Đã lưu danh sách user vào '{OUTPUT_CSV}'")

# ==== 6. Sinh câu lệnh SQL ====
sql_lines = []
for _, row in users.iterrows():
    user_id = int(row['id'])
    user_name = row['user_name'].replace("'", "''")  # escape dấu nháy đơn
    sql = (
        f"INSERT INTO users (id, user_name, user_password, last_login) "
        f"VALUES ({user_id}, '{user_name}', '{DEFAULT_PASSWORD_HASH}', NULL);"
    )
    sql_lines.append(sql)

with open(OUTPUT_SQL, 'w', encoding='utf-8') as f:
    f.write('\n'.join(sql_lines))

print(f"✅ Đã xuất {len(sql_lines)} câu lệnh SQL vào '{OUTPUT_SQL}'")
