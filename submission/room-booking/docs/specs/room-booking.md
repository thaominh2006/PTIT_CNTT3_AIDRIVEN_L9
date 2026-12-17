Người duyệt: Nguyễn Văn A · Trạng thái: đã duyệt

## User story
Là lễ tân Thảo, mình muốn tìm phòng còn trống theo ngày, giờ, thời lượng và số người để trả lời nhanh khách mà không đặt thay.

## Tiêu chí chấp nhận
1. `node scripts/try.js rooms` -> in `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ` -> mã thoát `0`.
2. `node scripts/try.js schedule 2026-12-21` -> in `D004 | R301 Sen | 09:00-10:00 | Khánh | 4 người`, `D005 | R302 Mai | 09:30-10:30 | Vy | 5 người`, `D008 | R301 Sen | 10:00-10:30 | Long | 2 người`, `D006 | R302 Mai | 13:00-13:30 | Thảo | 2 người` -> mã thoát `0`.
3. `node scripts/try.js schedule 2026-12-19` -> in `Ngày 19/12/2026 không có lịch đặt` -> mã thoát `0`.
4. `node scripts/try.js schedule 2026-02-30` -> in `Ngày không hợp lệ: 2026-02-30` -> mã thoát `1`.
5. `node scripts/try.js book R302 2026-12-21 10:30 60 5 Hà` -> in `Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người` -> mã thoát `0`.
6. `node scripts/try.js book R301 2026-12-21 09:30 60 3 Hà` -> in `Trùng lịch D004 (09:00-10:00) của Khánh` -> mã thoát `1`.
7. `node scripts/try.js book R301 2026-12-22 09:00 60 6 Hà` -> in `Phòng R301 Sen chỉ có 4 chỗ` -> mã thoát `1`.
8. `node scripts/try.js cancel D005` -> in `Đã hủy D005` -> mã thoát `0`.
9. `node scripts/try.js cancel D099` -> in `Không có lịch đặt D099` -> mã thoát `1`.
10. `node scripts/try.js available 2026-12-21 11:30 60 5` -> in `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ` -> mã thoát `0`.
11. `node scripts/try.js available 2026-12-19 09:00 60 5` -> in `Phòng chỉ mở thứ Hai đến thứ Sáu` -> mã thoát `1`.
12. `node scripts/try.js available 2026-12-21 09:30 60 13` -> in `Không còn phòng nào` -> mã thoát `0`.
13. `node scripts/try.js available 2026-12-21 09:15 60 5` -> in `Giờ không hợp lệ: 09:15 (cần HH:MM, phút 00 hoặc 30)` -> mã thoát `1`.
14. `node scripts/try.js available 2026-12-21 09:00 45 5` -> in `Số phút không hợp lệ: 45 (bội của 30, từ 30 đến 240)` -> mã thoát `1`.

## Ngoài phạm vi
- Không thêm phòng ở tầng 5 hoặc thay đổi dữ liệu phòng, vì lần này chưa chắc có tầng mới.
- Không đặt tự động khi tìm phòng; lệnh `available` chỉ liệt kê phòng đủ điều kiện.
- Không gợi ý khung giờ thay thế khi không còn phòng.
