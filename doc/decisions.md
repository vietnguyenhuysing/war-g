# Nhật ký quyết định

Mỗi quyết định một dòng, mã số tăng dần (`D-001`, `D-002`, ...). Không sửa đè quyết định cũ: khi đổi ý, ghi một dòng mới và ghi `thay bởi D-xxx` vào cột Ghi chú của dòng cũ.

| Mã | Ngày | Quyết định | Vì sao | Ý tưởng liên quan | Ghi chú |
|---|---|---|---|---|---|
| D-001 | 2026-11-12 | Mọi tài liệu đặt trong thư mục `doc/` | Chủ dự án yêu cầu | I-001 | |
| D-002 | 2026-11-12 | Mọi ý tưởng đều ghi vào `doc/ideas.md`, không xoá | Chủ dự án yêu cầu; ý tưởng chưa dùng vẫn có thể có ích về sau | I-002 | |
| D-003 | 2026-11-12 | Dùng git để lưu lịch sử thay đổi | Xem lại và quay lui được khi làm hỏng | I-003 | |
| D-004 | 2026-11-12 | Ghi nhật ký quyết định vào file này | Về sau biết vì sao đã chốt như vậy | I-004 | |
| D-005 | 2026-11-12 | Tính năng phải chơi thử được mới coi là xong | Code viết xong chưa chắc chạy đúng hay chơi vui | I-005 | |
| D-006 | 2026-11-12 | Chốt phạm vi theo tuần; ý tưởng mới giữa tuần để tuần sau xét | Tránh phình phạm vi, giữ đúng lịch | I-006 | |
| D-007 | 2026-11-12 | Claude tự commit sau mỗi phần việc xong, không hỏi từng lần; push và đổi lịch sử vẫn phải hỏi | Chủ dự án chọn "Tự commit"; đỡ gián đoạn, lịch sử vẫn đầy đủ | I-017 | |
| D-008 | 2026-11-12 | Thể loại: chiến thuật theo lượt trên bản đồ ô vuông, tham khảo cơ chế của Advance Wars. Nội dung (tên, bối cảnh, quân, hình, nhạc, bản đồ) tự làm hoàn toàn | Chủ dự án chọn hướng này; phần nội dung tự làm là điều kiện của Claude: chỉ làm game cùng thể loại, không làm lại một game có sẵn | I-019, I-020 | Các thể loại I-013 đến I-016 gác lại |
| D-009 | 2026-11-12 | Claude đóng vai chuyên gia game design bên cạnh việc code; chủ dự án vẫn quyết định cuối | Chủ dự án yêu cầu | I-035 | |
| D-010 | 2026-11-12 | Cốt truyện đơn giản, không làm cốt truyện phức tạp | Chủ dự án quyết định: game mobile không cần cốt truyện phức tạp | I-048 | Bối cảnh cụ thể chưa chọn |
| D-011 | 2026-11-12 | Bối cảnh: các con vật được trừu tượng hoá thành binh chủng (kiến, mèo, chó là bộ binh; vịt, gà, diều hâu là không quân). Không theo hướng thần thoại | Chủ dự án quyết định: không muốn kiểu các vị thần đánh nhau mãi; hướng con vật gợi ra nhiều ý tưởng tạo binh chủng | I-056 | Loại I-050, I-053. Gác lại I-032, I-033, I-034, I-049, I-051, I-054 |
| D-012 | 2026-11-12 | Game chơi ở màn hình dọc | Chủ dự án chọn. Lý do Claude nêu khi đề xuất: chơi được một tay, thấy hết bản đồ không cần cuộn | I-149 | Kích thước bản đồ 8 x 11 ô vẫn là số nháp |
| D-013 | 2026-11-13 | Hình ảnh: đại diện là động vật, thể hiện kiểu nhân hoá và hơi bựa (mèo ngồi trên robot hút bụi cầm bazooka, kiến vác ba lô). Tạm thời bỏ qua cá | Chủ dự án quyết định | I-165, I-166 | I-100 (huy hiệu hình bóng) gác lại |
| D-014 | 2026-11-13 | Game không có bạo kích | Chủ dự án quyết định | I-173 | Né tránh theo xác suất hay không thì chưa quyết (I-193) |
| D-015 | 2026-11-13 | Làm theo phase: sắp xếp ý tưởng theo logic, mỗi phase một phần, không làm hết một lần | Chủ dự án yêu cầu | I-167, I-204 | Kế hoạch mười phase trong roadmap.md là bản nháp, chưa chốt. Lịch 9 tuần (I-022) gác lại |
| D-016 | 2026-11-13 | Né tránh không dùng xác suất: là một lượng giảm sát thương cố định cho loài nhanh nhẹn | Chủ dự án đồng ý với đề xuất của Claude: đã bỏ bạo kích để tránh may rủi thì né theo xác suất cũng là may rủi; người chơi phải hiểu vì sao thắng thua (tiêu chí 3) | I-193, I-172 | Cùng với D-014, phần đánh nhau không còn yếu tố ngẫu nhiên nào. Con số cụ thể chưa có. **Thay bởi D-019** |
| D-017 | 2026-11-13 | Điều kiện thắng là chiếm hết các cứ điểm trên map. Nhà chính không phải điều kiện thắng riêng: nó chỉ là một loại nhà có máu và tài nguyên mỗi lượt vượt trội. Một số màn có thêm 1 đến 2 nhà loại này trên map | Chủ dự án quyết định: nhà lớn là để bên chiếm được snowball, không phải là "vua" của bàn cờ | I-174, I-206 | Đề xuất I-199 (chiếm nhà chính cũng thắng) bị loại |
| D-018 | 2026-11-13 | Không có kết thúc sớm: dù một bên đã hết quân và hết nhà gọi quân, bên kia vẫn phải chiếm cho hết cứ điểm mới thắng | Chủ dự án quyết định | I-207 | Làm rõ D-017. Đề xuất I-207 (kết thúc sớm) bị loại |
| D-019 | 2026-11-13 | Né là xác suất cộng dồn và mọi quân đều có: mỗi lần bị đánh mà không né được thì tỷ lệ né cộng thêm đúng bằng tỷ lệ gốc, né được thì về gốc. Né có hai chỉ số là tỷ lệ né và tỷ lệ giảm sát thương. Quân có tỷ lệ né cao thì các chỉ số khác phải thấp hơn | Chủ dự án quyết định: muốn có những lần thắng nhờ may trong tình huống tưởng không thể, kể cả với tỷ lệ rất nhỏ 1% đến 2%; chấp nhận đây là phần khó phải cân bằng | I-227, I-231, I-236, I-237 | Thay D-016. Bạo kích vẫn không có (D-014). Claude đã nêu lo ngại về may rủi trước khi chốt (I-232 đến I-235) |
| D-020 | 2026-11-13 | Chuyện mồi né (cho quân rẻ đánh trước để làm tụt tỷ lệ né): để nguyên, không thêm luật chặn; thử trên prototype rồi mới xét lại | Chủ dự án đồng ý với đề xuất của Claude: phép tính cho thấy mồi chỉ có lợi trên một ngưỡng và đã có giá sẵn là đòn phản | I-238, I-241 | Bốn luật chặn (I-242 đến I-245) gác lại. Xét lại ở phase 1 |
| D-021 | 2026-11-13 | Xăng dùng để gọi quân có máy móc: quân thường chỉ tốn lương thực, quân cưỡi máy tốn thêm xăng; item phụ trợ cũng tốn xăng | Chủ dự án chọn trong ba phương án Claude nêu | I-248, I-183 | Xăng xuất hiện từ phase 5 cùng với item và quân có máy |
| D-022 | 2026-11-13 | Mọi quân mặt đất chiếm được cứ điểm; quân bay thì không | Chủ dự án chọn. Lý do Claude nêu: quân bay nhanh, nếu chiếm được thì ván thành đua chiếm nhà | I-251 | |
| D-023 | 2026-11-13 | Nhà nào gọi được quân là tuỳ cấu hình của nhà đó, không có luật cố định theo loại nhà | Chủ dự án quyết định | I-254 | Cách hiện thực đề xuất: I-255 |
| D-024 | 2026-11-13 | Nhà bị chiếm xong (thanh máu về 0) thì đổi chủ và đầy máu lại ngay | Chủ dự án chọn. Lý do Claude nêu: mỗi lần chiếm được là một bước tiến chắc chắn | I-258 | |
| D-025 | 2026-11-13 | Nhà đang bị chiếm dở vẫn cho tài nguyên | Chủ dự án quyết định | I-260 | Cách hiểu "chiếm dở" của Claude ghi ở I-261, chờ chủ dự án xác nhận |
