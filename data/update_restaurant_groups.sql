DELETE FROM food_groups;
TRUNCATE TABLE food_groups RESTART IDENTITY CASCADE;

INSERT INTO food_groups (group_name) VALUES
('Hải sản'),
('Khác'),
('Lẩu'),
('Món Việt'),
('Đồ chay'),
('Đồ nướng'),
('Đồ uống');

UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Bạn Tôi';
UPDATE restaurants SET id_group = 2 WHERE name = 'Nhà hàng Năm Nhỏ';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm cây me Anh Thư';
UPDATE restaurants SET id_group = 4 WHERE name = 'Phở Thiên Ân làng đại học';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm gà xối mỡ Green';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm tấm Ngô Quyền';
UPDATE restaurants SET id_group = 1 WHERE name = 'Bò City Làng Đại Học Quốc Gia';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Thiện Duyên';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quê Ta 3';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún Đậu Lá';
UPDATE restaurants SET id_group = 4 WHERE name = 'Quán cơm An Ninh';
UPDATE restaurants SET id_group = 2 WHERE name = 'Mì Cay NAGA';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún đậu mắm tôm Nam Hải';
UPDATE restaurants SET id_group = 3 WHERE name = 'LẨU NƯỚNG CẦN GIỜ';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Tâm Diệu';
UPDATE restaurants SET id_group = 2 WHERE name = 'Phố Ẩm Thực Làng Vũ Đại';
UPDATE restaurants SET id_group = 2 WHERE name = 'Mì Cay Sasin';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Ăn Vặt Cô Hoa';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Hằng Thiện';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mộc Lan Quán - Cơm thố & Mì
                                                  Singapore Làng đại học Thủ Đức';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Hằng Thiện';
UPDATE restaurants SET id_group = 3 WHERE name = 'Vua lẩu chay 9 Món MỊ CHÂU cơ sở
                                                  1';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mộc Lan Quán - Cơm thố & Mì
                                                  Singapore Làng đại học Thủ Đức';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Cá 44';
UPDATE restaurants SET id_group = 2 WHERE name = 'Bánh canh cá lóc bột gạo Khoai
                                                  Lang 5 | Làng Đại Học';
UPDATE restaurants SET id_group = 2 WHERE name = 'Hủ tiếu 71 làng đại học';
UPDATE restaurants SET id_group = 2 WHERE name = 'IDOL Quán';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mì Cay SEOUL Làng Đại Học';
UPDATE restaurants SET id_group = 2 WHERE name = 'Bánh xèo Cây Sung 7k';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Hương Giang 6';
UPDATE restaurants SET id_group = 3 WHERE name = 'Quán Hoa Sứ ốc lẩu nướng';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Hoằng Đạt 2 (cs5)';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Nhà Chang';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm nhà';
UPDATE restaurants SET id_group = 2 WHERE name = 'KOOL BÒ NÉ 3 NGON LÀNG ĐẠI HỌC';
UPDATE restaurants SET id_group = 2 WHERE name = 'Tàu hủ đường Thể Dục Thể Thao';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún đậu VĂN';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu cá 79';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún riêu làng đại học';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Ăn Ông Tám';
UPDATE restaurants SET id_group = 4 WHERE name = 'Quán chờ 6686 cơm phần 25k';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Bò Giáo Toàn';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Cây Tùng';
UPDATE restaurants SET id_group = 3 WHERE name = 'Quán Lẩu Dê Dũng Mập';
UPDATE restaurants SET id_group = 2 WHERE name = 'Nhà hàng Hoa viên Sơn Thuỷ';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Hữu Duyên';
UPDATE restaurants SET id_group = 6 WHERE name = 'BÒ NƯỚNG PHỐ - BBQ ( Làng Đại Học
                                                  Quốc Gia)';
UPDATE restaurants SET id_group = 2 WHERE name = 'Combo Lan Anh 2';
UPDATE restaurants SET id_group = 1 WHERE name = 'Quán ốc A3 làng đại học';
UPDATE restaurants SET id_group = 3 WHERE name = 'QUÁN lẩu gà nòi | QUÁN NHẬU LÀNG
                                                  ĐẠI HỌC | QUÁN ĂN SINH VIÊN';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Hoằng Đạt 2';
UPDATE restaurants SET id_group = 3 WHERE name = 'LẨU NƯỚNG CÔ LIÊN LÀNG ĐH KHU B';
UPDATE restaurants SET id_group = 2 WHERE name = 'Dê thật hoàng diệu 2';
UPDATE restaurants SET id_group = 2 WHERE name = 'BÁNH CANH BỘT GẠO KHOAI LANG 6 |
                                                  Làng Đại Học';
UPDATE restaurants SET id_group = 4 WHERE name = 'Quán cơm sinh viên';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu gà Phúc Thanh 3';
UPDATE restaurants SET id_group = 2 WHERE name = 'NAI VÀNG NEW';
UPDATE restaurants SET id_group = 1 WHERE name = 'Nhà Hàng Hương Biển';
UPDATE restaurants SET id_group = 2 WHERE name = 'PaPa Xốt Singapore 3';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mì quảng';
UPDATE restaurants SET id_group = 6 WHERE name = 'Vịt Nướng Vân Đình';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Trúc Lâm';
UPDATE restaurants SET id_group = 7 WHERE name = 'CAFE';
UPDATE restaurants SET id_group = 7 WHERE name = 'Bò Né Chibi (Beefsteak)';
UPDATE restaurants SET id_group = 4 WHERE name = 'Phở Hoa làng đại học';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán Dở Hơi - Bánh cuốn Bình Định';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Cá Cải Chua';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay & Trà Sữa HOA SEN';
UPDATE restaurants SET id_group = 2 WHERE name = 'QUÁN ĂN FOODYONE';
UPDATE restaurants SET id_group = 3 WHERE name = 'Vua lẩu chay 9 món Mị Châu cơ sở
                                                  3';
UPDATE restaurants SET id_group = 2 WHERE name = 'Tiệm ăn vặt MLEM MLEM';
UPDATE restaurants SET id_group = 3 WHERE name = 'LẨU NƯỚNG CODA';
UPDATE restaurants SET id_group = 2 WHERE name = 'Cần Giờ Buffet 139k';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Hữu Duyên - cơ sở 5';
UPDATE restaurants SET id_group = 7 WHERE name = 'Miss Tea';
UPDATE restaurants SET id_group = 2 WHERE name = 'PHONG CHILL 3';
UPDATE restaurants SET id_group = 2 WHERE name = 'Đại Dương Quán';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Phúc An- Làng Đại Học
                                                  Quốc Gia TP.HCM';
UPDATE restaurants SET id_group = 2 WHERE name = 'ẨM THỰC XIÊN QUE 211';
UPDATE restaurants SET id_group = 2 WHERE name = 'Gà Ủ Muối làng Đại Học';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún đậu mắm tôm phúc kỳ 3 - Bún
                                                  chả Hà Nội';
UPDATE restaurants SET id_group = 4 WHERE name = 'Phở Lâm Viên';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mì Quảng Phú Chiêm';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mì Cay Asan Hoàng Diệu 2';
UPDATE restaurants SET id_group = 2 WHERE name = 'Kami Làng Đại Học Thủ Đức';
UPDATE restaurants SET id_group = 1 WHERE name = 'Căn tin ĐH Quốc Tế';
UPDATE restaurants SET id_group = 2 WHERE name = 'Vũ Đại Quán - Ẩm Thực Làng Vũ Đại';
UPDATE restaurants SET id_group = 4 WHERE name = 'Quán Cơm Ngô Quyền 3';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm tấm - Tâm Gia Phát';
UPDATE restaurants SET id_group = 2 WHERE name = 'NHÀ HÀNG HAI TÙNG';
UPDATE restaurants SET id_group = 4 WHERE name = 'BÚN ĐẬU THẰNG BỜM - DĨ AN';
UPDATE restaurants SET id_group = 4 WHERE name = 'CƠM CHIÊN - NUI XÀO - MÌ XÀO LÀNG
                                                  ĐẠI HỌC';
UPDATE restaurants SET id_group = 2 WHERE name = 'Sành Garden 2 - Khu Ẩm Thực
                                                  Vinhome';
UPDATE restaurants SET id_group = 1 WHERE name = 'Ốc 30k Khoa Học Tự Nhiên';
UPDATE restaurants SET id_group = 5 WHERE name = 'Hằng Thiện Chay - Vegetarian
                                                  Restaurant';
UPDATE restaurants SET id_group = 5 WHERE name = 'Quán chay Hoàng Đạt';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu chay Hoằng Đạt 2 Cơ sở 3';
UPDATE restaurants SET id_group = 7 WHERE name = 'B Coffee 24h - Hotpot - Rooftop';
UPDATE restaurants SET id_group = 4 WHERE name = 'Cơm Tấm Làng';
UPDATE restaurants SET id_group = 2 WHERE name = 'Hủ tiếu mực Hai Râu';
UPDATE restaurants SET id_group = 7 WHERE name = 'Hồng Trà Ngô Gia Làng Đại Học Khu
                                                  A';
UPDATE restaurants SET id_group = 2 WHERE name = 'Bò Né Hương Việt';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu bò 355 Man Thiện';
UPDATE restaurants SET id_group = 2 WHERE name = 'Quán ăn Hà vịt';
UPDATE restaurants SET id_group = 2 WHERE name = 'Nhà hàng Thập Phương';
UPDATE restaurants SET id_group = 4 WHERE name = 'Quán Phở Thiên';
UPDATE restaurants SET id_group = 4 WHERE name = 'Mì Cay Seoul Dĩ An';
UPDATE restaurants SET id_group = 3 WHERE name = 'Lẩu Chay Hoằng Đạt 2 ( cơ sở 2)';
UPDATE restaurants SET id_group = 2 WHERE name = 'Nem Việt Nam';
UPDATE restaurants SET id_group = 3 WHERE name = 'Bò chảo - Lẩu tá lả Thủ Đức';
UPDATE restaurants SET id_group = 1 WHERE name = 'Ốc tam hà';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún đậu mắm tôm Gánh';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún Đậu Mắm Tôm Phúc Hưng';
UPDATE restaurants SET id_group = 2 WHERE name = 'Bò Né Thiên Ân | Bò Né Ngon Bình
                                                  Dương';
UPDATE restaurants SET id_group = 7 WHERE name = 'Chill Zone Beer & Coffee';
UPDATE restaurants SET id_group = 3 WHERE name = 'Quán Ốc sinh viên - Lẩu nướng
                                                  Tuấn còi';
UPDATE restaurants SET id_group = 7 WHERE name = 'CHIT 🌱- Coffee & Dining';
UPDATE restaurants SET id_group = 7 WHERE name = 'Ơ BISTRO Thủ Đức - Steak | Pasta
                                                  | Bò Né';
UPDATE restaurants SET id_group = 2 WHERE name = 'Khu ăn vặt Đại học nông lâm';
UPDATE restaurants SET id_group = 4 WHERE name = 'Bún Riêu Út Nhỏ';