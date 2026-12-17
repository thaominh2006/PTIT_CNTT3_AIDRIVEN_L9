# Plan triển khai room-booking

**Spec:** `docs/specs/room-booking.md`

### Task 1: Thêm điều phối và hai lệnh xem
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes `readData`, `writeData`, `today`, `isDate`, `formatDate`, `weekday`; Produces `rooms` và `schedule`.
1. Thêm khối cách dùng có đủ bốn lệnh hợp đồng và lệnh `available`.
2. Khi không có lệnh hoặc lệnh lạ, trả cách dùng và mã thoát 1.
3. Viết `rooms` theo thứ tự dữ liệu.
4. Viết `schedule`, lọc ngày, sắp giờ bắt đầu rồi mã phòng.
Run: `node scripts/try.js rooms`
Expected: in đúng ba dòng `R301 | Sen | 4 chỗ`, `R302 | Mai | 8 chỗ`, `R303 | Đào | 12 chỗ`, rồi `mã thoát 0`.
Run: `node scripts/try.js schedule 2026-12-21`
Expected: in đúng bốn lịch hợp lệ với thứ tự theo giờ và mã phòng, rồi `mã thoát 0`.
Run: `node scripts/try.js schedule 2026-12-19`
Expected: in `Ngày 19/12/2026 không có lịch đặt`, rồi `mã thoát 0`.
Run: `node scripts/try.js schedule 2026-02-30`
Expected: in `Ngày không hợp lệ: 2026-02-30`, rồi `mã thoát 1`.

### Task 2: Triển khai đặt phòng
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes task 1 để điều phối và data store; Produces `book`.
1. Kiểm thiếu tham số, phòng, ngày, giờ, phút, số người, ngày quá khứ, thứ Bảy/Chủ nhật, giờ mở cửa, sức chứa, rồi trùng lịch theo thứ tự hợp đồng.
2. Ghi đặt mới qua `writeData` và tạo mã đặt lớn nhất cộng 1.
Run: `node scripts/try.js book R302 2026-12-21 10:30 60 5 Hà`
Expected: in `Đã đặt D010: R302 Mai, 21/12/2026 10:30-11:30, 5 người`, rồi `mã thoát 0`.
Run: `node scripts/try.js book R301 2026-12-21 09:30 60 3 Hà`
Expected: in `Trùng lịch D004 (09:00-10:00) của Khánh`, rồi `mã thoát 1`.
Run: `node scripts/try.js book R301 2026-12-22 09:00 60 6 Hà`
Expected: in `Phòng R301 Sen chỉ có 4 chỗ`, rồi `mã thoát 1`.

### Task 3: Triển khai hủy lịch
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes task 1 để điều phối; Produces `cancel`.
1. Kiểm thiếu mã, lịch không tồn tại, lịch đã qua, rồi xóa qua `writeData`.
Run: `node scripts/try.js cancel D005`
Expected: in `Đã hủy D005`, rồi `mã thoát 0`.
Run: `node scripts/try.js cancel D099`
Expected: in `Không có lịch đặt D099`, rồi `mã thoát 1`.

### Task 4: Tìm phòng còn trống
**Files:** Modify `src/app.js`.
**Interfaces:** Consumes task 1 và task 2 để dùng cùng quy tắc ngày, giờ, phút, sức chứa và chồng lịch; Produces `available`.
1. Cú pháp `available <ngày> <giờ> <số phút> <số người>`.
2. In từng phòng đủ chỗ và không trùng lịch theo thứ tự `rooms.json`.
3. Nếu không còn phòng, in `Không còn phòng nào` với mã thoát 0.
4. Áp lỗi thứ Bảy/Chủ nhật, ngoài giờ mở cửa, giờ sai và phút sai theo hợp đồng.
Run: `node scripts/try.js available 2026-12-21 11:30 60 5`
Expected: in `R302 | Mai | 8 chỗ` và `R303 | Đào | 12 chỗ`, rồi `mã thoát 0`.
Run: `node scripts/try.js available 2026-12-19 09:00 60 5`
Expected: in `Phòng chỉ mở thứ Hai đến thứ Sáu`, rồi `mã thoát 1`.
Run: `node scripts/try.js available 2026-12-21 09:30 60 13`
Expected: in `Không còn phòng nào`, rồi `mã thoát 0`.
Run: `node scripts/try.js available 2026-12-21 09:15 60 5`
Expected: in `Giờ không hợp lệ: 09:15 (cần HH:MM, phút 00 hoặc 30)`, rồi `mã thoát 1`.
Run: `node scripts/try.js available 2026-12-21 09:00 45 5`
Expected: in `Số phút không hợp lệ: 45 (bội của 30, từ 30 đến 240)`, rồi `mã thoát 1`.

### Task 5: Hoàn tất cách dùng và kiểm hợp đồng
**Files:** Modify `src/app.js`; Modify `AGENTS.md`.
**Interfaces:** Consumes tất cả task trước; Produces app hoàn chỉnh.
1. Cập nhật cách dùng và lệnh thử `available`.
2. Chạy toàn bộ test hợp đồng và các lệnh trong spec.
Run: `npm test`
Expected: `20` ca test đều `pass`.
Run: `node scripts/try.js`
Expected: dòng đầu `Cách dùng:` và mã thoát `1`.
