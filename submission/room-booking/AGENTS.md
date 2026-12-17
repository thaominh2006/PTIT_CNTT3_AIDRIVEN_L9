## Lệnh
- `npm test` chạy bộ test hợp đồng.
- `node scripts/try.js rooms` chạy thử app trên bản sao dữ liệu.
- `node scripts/try.js schedule 2026-12-21` xem lịch một ngày.
- `node scripts/try.js book R302 2026-12-21 10:30 60 5 Hà` thử đặt phòng.
- `node scripts/try.js cancel D005` thử hủy lịch.
- `node scripts/try.js cancel D001` thử hủy lịch đã qua.
- `node scripts/try.js available 2026-12-21 09:00 60 5` tìm phòng còn trống.

## Cấu trúc thư mục
- `src/app.js` xử lý lệnh và điều phối.
- `src/store.js` đọc ghi dữ liệu qua `readData`, `writeData`.
- `src/dates.js` dùng `today()` để lấy hôm nay.
- `data/` chứa dữ liệu phòng và lịch thật.
- `docs/contract.md` là hợp đồng không được sửa.

## Quy ước code
- Node CommonJS thuần, không thêm phụ thuộc npm.
- Kết quả thành công dùng `console.log`; lỗi người dùng dùng `console.error` và mã thoát 1.
- Ngày dùng `YYYY-MM-DD`, giờ dùng `HH:MM`, mã dùng viết hoa khi báo kết quả.
- Truy cập JSON qua `readData` và `writeData`, không ghi tay `data/`.

## Không được làm
- Không sửa `data/`, `docs/contract.md` hoặc `test/contract.test.js`.
- Không cài gói npm và không tự commit.
- Không thay đổi các `data/` bằng thao tác trực tiếp; chỉ thử ghi qua bản sao.
