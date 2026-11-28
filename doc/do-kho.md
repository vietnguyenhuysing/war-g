# Độ khó từng màn

Tỉ lệ thắng mục tiêu của từng bản (D-186), cho người chơi nâng cấp vừa phải theo tiến độ, tức là vừa tới màn đã vào chơi bản khó ngay:

| Bản | Thắng khoảng | Khoảng chấp nhận |
|---|---|---|
| Thường | 90% | 85 đến 95% |
| Khó | 80% | 75 đến 85% |
| Siêu khó | 50% | 40 đến 60% |

Người chơi cày nhiều (nâng cấp mạnh) thì bản Khó dễ như bản Thường: như vậy là đúng ý, không cần chỉnh.

## Cách đo

- Máy chơi thay người chơi với kiểu "người chơi chuẩn": chưa nâng cấp, mỗi lượt gọi tối đa 1 quân, không giới hạn tổng số quân. Kiểu này giống người vừa tới màn; thử kiểu gọi 2 quân mỗi lượt thì màn 2, 4 đều thắng 100%, không phân biệt được màn dễ màn khó.
- Máy địch chơi đúng như trong game: theo mức máy và chỉnh tay của từng bản đồ (D-187), cột "Mức máy" trong bảng.
- Bản Khó, Siêu khó chưa vẽ bản đồ riêng thì đo trên bản tạm (bản đồ thường, mức máy cao hơn).
- Đây là ước lượng: người thật chơi khác máy. Bản nào lệch mục tiêu thì chơi thử để xác nhận trước khi sửa.
- Chạy lại: trong thư mục game, `npm run do-kho` (cả vùng 1) hoặc `npm run do-kho -- 4 5` (vài màn), rồi chạy `node tools/gen-doc-html.js` ở thư mục gốc.

## Cách chỉnh một bản lệch mục tiêu

Hai cách, nên làm theo thứ tự:

1. **Bản đồ** (bạn vẽ): nhà, quân địch đóng ở đâu, quân dự bị ra lúc nào. Đây là cái làm các bản khác nhau thật sự.
2. **Mức máy** (D-187, trong công cụ vẽ, mục Mức máy và Chỉnh tay): máy gọi quân nhiều hay ít. Để tinh chỉnh tỉ lệ thắng.

| Mức máy | Mỗi lượt gọi tối đa | Đông hơn người chơi tối đa | Chọn quân |
|---|---|---|---|
| 1, hiền (D-130) | 1 quân | 1 con | ưu tiên quân rẻ |
| 2, vừa | 2 quân | 3 con | rẻ và mạnh lẫn lộn |
| 3, hung hăng (D-179) | không giới hạn | không giới hạn | quân mạnh nhất |

Chỉnh tay ghi đè hai cột giữa. Ở màn thủ (màn 6, máy là phe tấn công) không có giới hạn đông hơn; núm chỉnh là số quân gọi mỗi lượt và vòng bắt đầu được gọi quân (luật màn enemyBuildFrom).

Đo thử trước khi ghi vào bản đồ (chỉ in ra, không ghi vào trang):
- `npm run do-kho -- 5 --muc=2 --so=armyLead:1`: mức 2 nhưng chỉ đông hơn 1 con.
- `npm run do-kho -- 6 --muc=2 --so=attackerBuysPerTurn:1 --tu=3`: màn thủ, máy gọi 1 quân mỗi lượt, chỉ từ vòng 3.

Số máy đã chọn (ngày 2026-11-27):

| Màn | Thường | Khó | Siêu khó |
|---|---|---|---|
| 4 | mức 2 | mức 2 | mức 1, đông hơn tối đa 3 con |
| 5 | mức 2, đông hơn tối đa 1 con | mức 1, gọi 2 quân mỗi lượt | mức 2, đông hơn tối đa 1 con |
| 6 | mức 2, gọi 1 quân mỗi lượt, từ vòng 2 | mức 1, gọi 1 quân mỗi lượt, từ vòng 2 | mức 2, gọi 1 quân mỗi lượt, từ vòng 3 |
| 7 | máy không gọi quân | máy không gọi quân | máy không gọi quân |
| 8 | mặc định (mức 3) | mặc định (mức 3) | mặc định (mức 3) |
| 9 | mức 2, đông hơn tối đa 2 con | mức 2, gọi quân từ vòng 3 | mức 2, gọi 3 quân mỗi lượt, đông hơn tối đa 4 con |

Màn 3 thắng 100% ở cả ba mức (máy gần như không gọi quân), nên muốn khó hơn thì phải sửa bản đồ.

## Thiết kế bản Khó, Siêu khó màn 6 đến 9 (bản đầu, D-188)

Màn 4, 5: bản Khó, Siêu khó do chủ dự án vẽ. Màn 6 đến 9: bản đầu, chờ chơi thử.

Tiêu chí:

1. **Giữ đúng bài học của màn** (cột "Dạy" ở trang Vùng 1): bản khó là đề thi khó hơn của cùng một bài, không dạy bài mới.
2. **Mỗi bản thêm một khúc mắc buộc đổi cách đánh**, không tăng chỉ số quân (chỉ số theo cấp địch là chuyện riêng, D-082, chưa làm). Siêu khó là khúc mắc của Khó cộng thêm một.
3. **Bám điều kiện bản Khó đã chốt** (D-096 đến D-104) và cách game gốc làm bản khó: đổi bố trí, địch có sẵn nhiều quân, nhiều nhà hơn.
4. **Người chơi hiểu vì sao thua**: khúc mắc nhìn thấy trên bản đồ và được báo ở câu nhắc vòng 1.
5. **Thắng được, và đạt mục tiêu 90/80/50** nhờ chỉnh số máy. Chỉ dùng những gì công cụ vẽ có, để chủ dự án sửa tiếp được.

| Màn | Bài học | Bản Khó | Bản Siêu khó |
|---|---|---|---|
| 6 | Phòng thủ; chó bắn chim sẻ | Địch chiếm sẵn 2 nhà to sát phòng, ô (3, 4) và (9, 10), gọi quân ngay cạnh: giữ nhà hay đánh ra chiếm lại | Chiếm sẵn cả 4 nhà to quanh phòng; giữ 12 lượt; thêm 2 sóc vòng 7 vào từ hai bên tường |
| 7 | Câu đố: đúng con đánh đúng con, đúng thứ tự | Chỉ 1 đội kiến (D-099): kiến không được mất quân | Thêm 1 sóc giữ đường giữa, ô (3, 10) |
| 8 | Chở quân qua nước bằng bồ câu | Không gọi thêm bồ câu (D-100): mất bồ câu là chỉ còn lội nước | Chỉ 1 bồ câu; địch giữ sẵn 2 nhà sát mép nước bờ bên kia |
| 9 | Canh sau lưng, bắn rơi ngỗng | Ngỗng tới vòng 2 thay vì vòng 4 (D-103) | Thêm ngỗng thứ hai vòng 4 từ góc dưới bên phải nhắm nhà lớn; địch giữ sẵn nhà nhỏ giữa sân |

Đo được:

- Màn 6, 9: bảng độ khó (bảng dưới).
- Màn 7: bộ giải câu đố (`npx vite-node scripts/giai-man-7.ts -- 10 40 8 --ban=kho`), chơi như người giỏi: Thường thắng 17/20, Khó 7/10, Siêu khó khoảng 5/9. Đều còn lời giải trong 8 lượt.
- Màn 8: chưa đo được, máy chơi thay không biết chở quân (ván nào cũng hoà). Cần chơi thử.
- Màn 9: khúc mắc (ngỗng) gần như không làm máy chơi thay thua thêm, nên độ khó màn 9 hiện chủ yếu nhờ số máy. Cần chơi thử xem người thật có thấy khác không.

## Kết quả

<!--ket-qua-->

Lần chạy gần nhất: 2026-11-28, 80 ván mỗi bản. **11/23 bản đạt mục tiêu.**

| Màn | Bản | Bản đồ | Mức máy | Thắng | Thua | Hoà (hết lượt) | Vòng trung bình | Mục tiêu thắng | Đạt |
|---|---|---|---|---|---|---|---|---|---|
| 2 | Thường | bản đồ thường | 1 | 95% | 0% | 5% | 32.8 | 90% (85 đến 95%) | ✓ |
| 3 | Thường | bản đồ thường | 1 | 100% | 0% | 0% | 19.4 | 90% (85 đến 95%) | ✗ dễ quá |
| 4 | Thường | bản đồ thường | 2 | 86% | 5% | 9% | 48.7 | 90% (85 đến 95%) | ✓ |
| 4 | Khó | bản đồ riêng | 2 | 81% | 5% | 14% | 53.4 | 80% (75 đến 85%) | ✓ |
| 4 | Siêu khó | bản đồ riêng | 1 | 41% | 36% | 23% | 63.6 | 50% (40 đến 60%) | ✓ |
| 5 | Thường | bản đồ thường | 2 | 88% | 0% | 13% | 42.5 | 90% (85 đến 95%) | ✓ |
| 5 | Khó | bản đồ riêng | 1 | 74% | 0% | 26% | 66.8 | 80% (75 đến 85%) | ✗ khó quá |
| 5 | Siêu khó | bản đồ riêng | 2 | 36% | 0% | 64% | 89.1 | 50% (40 đến 60%) | ✗ khó quá |
| 6 | Thường | bản đồ thường | 2 | 94% | 6% | 0% | 10.9 | 90% (85 đến 95%) | ✓ |
| 6 | Khó | bản đồ riêng | 1 | 84% | 16% | 0% | 10.7 | 80% (75 đến 85%) | ✓ |
| 6 | Siêu khó | bản đồ riêng | 2 | 44% | 56% | 0% | 11.7 | 50% (40 đến 60%) | ✓ |
| 7 | Thường | bản đồ thường | 3 | 38% | 63% | 0% | 8.3 | 90% (85 đến 95%) | ✗ khó quá |
| 7 | Khó | bản đồ riêng | 3 | 50% | 50% | 0% | 8.0 | 80% (75 đến 85%) | ✗ khó quá |
| 7 | Siêu khó | bản đồ riêng | 3 | 3% | 98% | 0% | 9.0 | 50% (40 đến 60%) | ✗ khó quá |
| 8 | Thường | bản đồ thường | 3 | 0% | 0% | 100% | 100.0 | 90% (85 đến 95%) | ✗ khó quá |
| 8 | Khó | bản đồ riêng | 3 | 0% | 0% | 100% | 100.0 | 80% (75 đến 85%) | ✗ khó quá |
| 8 | Siêu khó | bản đồ riêng | 3 | 0% | 0% | 100% | 100.0 | 50% (40 đến 60%) | ✗ khó quá |
| 9 | Thường | bản đồ thường | 2 | 89% | 1% | 10% | 47.5 | 90% (85 đến 95%) | ✓ |
| 9 | Khó | bản đồ riêng | 2 | 81% | 1% | 18% | 51.2 | 80% (75 đến 85%) | ✓ |
| 9 | Siêu khó | bản đồ riêng | 2 | 51% | 11% | 38% | 67.8 | 50% (40 đến 60%) | ✓ |
| 10 | Thường | bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 90% (85 đến 95%) | ✗ khó quá |
| 10 | Khó | tạm dùng bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 80% (75 đến 85%) | ✗ khó quá |
| 10 | Siêu khó | tạm dùng bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 50% (40 đến 60%) | ✗ khó quá |
<!--/ket-qua-->
