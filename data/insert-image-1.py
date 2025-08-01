import csv

with open("restaurant_images_part1.csv", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    with open("insert_restaurant_images.sql", "w", encoding="utf-8") as out:
        for row in reader:
            image_id = int(row["image_id"])
            restaurant_id = int(row["restaurants_id"])
            image_url = row["image_url"].replace("'", "''")  # escape dấu nháy đơn
            out.write(f"INSERT INTO image (image_id, restaurants_id, image_url) VALUES ({image_id}, {restaurant_id}, '{image_url}');\n")
