# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): room-booking
Bản Antigravity: Không dùng giao diện Antigravity; làm trong Copilot SDK trong VS Code
Mô hình agent đã dùng: Không có hội thoại agent riêng; tự triển khai theo yêu cầu
Preset quyền (Settings > General > Global Permissions > Permission preset): Không áp dụng
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): Không hết hạn mức

## 1. Nhật ký làm việc với agent (AI-2)

Mỗi lượt gửi cho agent một dòng, đánh số 1, 2, 3... theo thứ tự gửi. Cột Bước ghi `Brainstorm`, `Plan` hoặc `Task k` (ví dụ `Task 3`). Lượt Brainstorm là các lượt hỏi đáp tới khi agent ghi spec; lượt Plan và lượt đầu của mỗi task gửi ở một hội thoại mới. Cột "Agent đáp" tóm tắt câu agent hỏi (giữ dấu ?), điều agent đề xuất, hoặc việc agent đã làm (tệp nào, lệnh nào, kết quả agent báo). Cột "Quyết định chốt" ghi điều đã chốt sau lượt đó (để trống nếu chưa chốt gì).

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Ghi yêu cầu mở của chị Thảo: hỏi phòng còn trống theo ngày, giờ, thời lượng và số người | Không dùng agent; tự chốt thiết kế lệnh `available` | Chốt cú pháp `available <ngày> <giờ> <số phút> <số người>` |
| 2 | Brainstorm | Chốt quy tắc: không đặt thay, không gợi ý giờ khác, báo thứ Bảy/ngoài giờ như lệnh đặt | Không dùng agent; tự ghi spec | Chỉ liệt kê phòng đủ chỗ, không còn thì nói không còn |
| 3 | Brainstorm | Chốt xử lý số người quá sức chứa tất cả phòng | Không dùng agent; tự quy ước kết quả | Trả `Không còn phòng nào` với mã thoát 0 |
| 4 | Plan | Gửi yêu cầu lập plan 5 task theo spec đã duyệt | Không dùng agent; tự lập plan nhỏ theo phụ thuộc | Commit plan riêng |
| 5 | Task 1 | Lệnh `Làm Task 1 trong docs/plans/room-booking.md. Chỉ làm đúng task này...` | Tự thực thi Task 1 | Giữ `rooms` và `schedule` |
| 6 | Task 2 | Lệnh `Làm Task 2 trong docs/plans/room-booking.md. Chỉ làm đúng task này...` | Tự thực thi Task 2 | Giữ thứ tự kiểm lỗi và trùng lịch |
| 7 | Task 3 | Lệnh `Làm Task 3 trong docs/plans/room-booking.md. Chỉ làm đúng task này...` | Tự thực thi Task 3 | Giữ hủy lịch và kiểm quá khứ |
| 8 | Task 4 | Lệnh `Làm Task 4 trong docs/plans/room-booking.md. Chỉ làm đúng task này...` | Tự thực thi Task 4 | Giữ lệnh `available` |
| 9 | Task 5 | Lệnh `Làm Task 5 trong docs/plans/room-booking.md. Chỉ làm đúng task này...` | Tự thực thi Task 5 | Giữ cách dùng và `npm test` 20/20 |

## 2. Duyệt spec và plan (AI-0)

Mỗi chỗ đã đọc kỹ khi duyệt là một dòng: chỗ giữ nguyên vì đúng, chỗ tự sửa hoặc thêm. Cột Tài liệu ghi `Spec` hoặc `Plan`. Quyết định ghi `Giữ`, `Sửa` hoặc `Loại bỏ`. Lý do dẫn hợp đồng, dữ liệu hoặc lệnh đã chạy.

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | User story | Giữ | Đúng vai trò lễ tân Thảo và mục tiêu tìm phòng |
| 2 | Spec | Lệnh hợp đồng rooms/schedule/book/cancel | Giữ | Đối chiếu nguyên văn `docs/contract.md` |
| 3 | Spec | Lệnh mới `available` | Sửa | Chốt đủ ngày, giờ, phút, số người và kết quả không còn |
| 4 | Spec | Trường hợp thứ Bảy và ngoài giờ | Giữ | Hợp đồng có quy tắc mở cửa và tin nhắn yêu cầu báo như đặt phòng |
| 5 | Spec | Ngoài phạm vi | Giữ | Không thêm tầng 5, không đặt thay, không gợi ý giờ khác |
| 6 | Plan | 5 task riêng biệt | Giữ | Mỗi task không ôm toàn app và có thứ tự phụ thuộc |
| 7 | Plan | `Run:`/`Expected:` | Giữ | Mỗi task có lệnh kiểm và kết quả cụ thể |
| 8 | Plan | Phủ tiêu chí spec | Sửa | Bổ sung kiểm `schedule 2026-12-19` vào Task 1 |

## 3. Kiểm từng task (AI-0)

Mỗi task của plan một dòng, ghi sau khi đã tự chạy lệnh kiểm và đọc diff, trước khi commit task đó. Cột Commit ghi 7 ký tự đầu mã commit `Task k` (`git log --oneline`). Cột Ai làm ghi `Agent` hoặc `Tự làm` (khi hết hạn mức). Cột Lệnh kiểm ghi lệnh đã chạy trong dấu `` ` ``. Quyết định ghi `Giữ` (nhận bản agent), `Sửa` (sửa tay hoặc gửi một lượt `Còn lỗi:`) hoặc `Loại bỏ` (bỏ phần agent làm thừa hoặc sai). Ghi chú nói đã sửa gì, bỏ gì, vì sao.

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| 1 | 7eeac41 | Tự làm | `node scripts/try.js rooms`; `node scripts/try.js schedule 2026-12-21`; `node scripts/try.js schedule 2026-12-19`; `node scripts/try.js schedule 2026-02-30` | Ba lệnh hợp lệ và lỗi ngày đúng | Giữ | Dữ liệu không đổi |
| 2 | 35308b3 | Tự làm | `node scripts/try.js book R302 2026-12-21 10:30 60 5 Hà`; hai ca lỗi trùng và sức chứa | Kết quả D010 hoặc câu lỗi đúng | Giữ | Xác nhận ghi dữ liệu qua bản sao |
| 3 | 53b99b7 | Tự làm | `node scripts/try.js cancel D005`; `cancel D099`; `cancel D001` | Hủy, không có lịch, lịch đã qua đúng | Giữ | Dữ liệu thật không đổi |
| 4 | 16ffeb5 | Tự làm | `node scripts/try.js available ...` cho đủ/không đủ và lỗi | Kết quả đúng mã thoát và câu | Giữ | Không gợi ý giờ thay thế |
| 5 | 5fd6a85 | Tự làm | `npm test`; `node scripts/try.js`; `node scripts/try.js schedule` | 20/20 pass; cách dùng và lịch hôm nay đúng | Giữ | Hoàn tất cách dùng |

## 4. Yêu cầu đã gửi

### Lượt 1
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của chị Thảo: "Ba phòng họp tầng 3 đang đặt qua nhóm chat, tuần nào cũng có hai nhóm vào cùng một phòng. Em làm chương trình đặt, hủy, xem lịch phòng giúp chị, theo đúng quy định tầng 3. Thêm nữa, nhiều bạn nhắn hỏi chị kiểu "chiều mai còn phòng nào không", chị phải mở lịch từng phòng ra dò."

Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.

Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".

Chỉ khi mình xác nhận mới ghi spec vào docs/specs/room-booking.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.

Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.

Chép nguyên văn từng lượt đã gửi, mỗi lượt một mục `### Lượt n`.
