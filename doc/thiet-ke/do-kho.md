# Độ khó từng màn

Mục tiêu của từng bản: tỉ lệ thắng (D-186), hoà và độ dài ván (D-195), cho người chơi nâng cấp vừa phải theo tiến độ, tức là vừa tới màn đã vào chơi bản khó ngay:

| Bản | Thắng khoảng | Khoảng chấp nhận | Hoà tối đa | Ván thắng tối đa |
|---|---|---|---|---|
| Thường | 90% | 85 đến 95% | 10% | 20 vòng |
| Khó | 80% | 75 đến 85% | 10% | 25 vòng |
| Siêu khó | 50% | 40 đến 60% | 10% | 30 vòng |

Một bản chỉ đạt khi qua cả ba tiêu chí:

- **Thắng** trong khoảng chấp nhận.
- **Hoà** (hết lượt mà chưa ai thắng) không quá 10%. Hoà nhiều là ván lê thê, không phải ván khó.
- **Ván thắng** trung bình không dài quá số vòng trên. 20 vòng ứng với ván 10 đến 15 phút trên điện thoại (design-principles.md); bản khó được dài hơn một chút.

Cột Đạt ghi rõ bản thiếu chỗ nào: khó quá, dễ quá, hoà nhiều, dài quá. Các số mục tiêu sửa ở đầu file game/scripts/bang-do-kho.ts.

Cột **Vòng ngã ngũ** (D-196) chỉ để đọc: vòng đầu tiên bên mình giữ từ 3/4 số nhà trở lên, trung bình trên các ván thắng. Lấy Vòng khi thắng trừ Vòng ngã ngũ là ra **đuôi ván**, tức phần đã thắng thế mà còn phải đánh nốt. Ván dài mà ngã ngũ muộn là hai bên giằng co, nên chỉnh bản đồ hoặc mức máy. Ván dài mà ngã ngũ sớm là đuôi ván dài (I-764). Màn thủ, màn câu đố ít khi tới 3/4 số nhà nên để trống.

Người chơi cày nhiều (nâng cấp mạnh) thì bản Khó dễ như bản Thường: như vậy là đúng ý, không cần chỉnh.

## Cách đo

- Máy chơi thay người chơi với kiểu "người chơi chuẩn": nâng cấp vừa phải, tức quân mình cộng máu và Công đúng bằng phần cấp địch của bản (D-270; bản Thường địch cấp 1 nên là chưa nâng cấp), mỗi lượt gọi tối đa 1 quân, không giới hạn tổng số quân. Từ khi thắng thế (giữ từ 3/4 số nhà) thì gọi thả cửa, như người thật dồn quân kết thúc ván (D-197). Kiểu này giống người vừa tới màn; thử kiểu gọi 2 quân mỗi lượt thì màn 2, 4 đều thắng 100%, không phân biệt được màn dễ màn khó.
- Máy địch chơi đúng như trong game: theo mức máy và chỉnh tay của từng bản đồ (D-187), cột "Mức máy" trong bảng.
- Bản Khó, Siêu khó chưa vẽ bản đồ riêng thì đo trên bản tạm (bản đồ thường, mức máy cao hơn).
- Đây là ước lượng: người thật chơi khác máy. Bản nào lệch mục tiêu thì chơi thử để xác nhận trước khi sửa.
- Số vòng là của máy chơi thay, người thật có thể nhanh hơn, nên "dài quá" cần chơi thử để xác nhận.
- Chạy lại: trong thư mục game, `npm run do-kho` (cả vùng 1) hoặc `npm run do-kho -- 4 5` (vài màn), rồi chạy `node tools/gen-doc-html.js` ở thư mục gốc.

## Cách chỉnh một bản lệch mục tiêu

Hai cách, nên làm theo thứ tự:

1. **Bản đồ** (bạn vẽ): nhà, quân địch đóng ở đâu, quân dự bị ra lúc nào. Đây là cái làm các bản khác nhau thật sự.
2. **Mức máy** (D-187, trong công cụ vẽ, mục Mức máy và Chỉnh tay): máy gọi quân nhiều hay ít. Để tinh chỉnh tỉ lệ thắng.
3. **Cách đánh** (D-198, D-200, mục Cách đánh trong công cụ vẽ): Thường từ màn 4 cận thị; Khó dồn đòn; Siêu khó dồn đòn, nhử, đoán nước, bao vây, đổi quân. Tắt bớt một cách đánh là núm chỉnh nhỏ hơn mức máy: Siêu khó màn 4 tắt đoán nước thì thắng 27% thành 47%, còn bớt một con đông hơn thì nhảy lên 97%. Chi tiết ở trang [Máy đánh](may-danh.md).

| Mức máy | Mỗi lượt gọi tối đa | Đông hơn người chơi tối đa | Chọn quân |
|---|---|---|---|
| 1, hiền (D-130) | 1 quân | 1 con | ưu tiên quân rẻ |
| 2, vừa | 2 quân | 3 con | rẻ và mạnh lẫn lộn |
| 3, hung hăng (D-179) | không giới hạn | không giới hạn | quân mạnh nhất |

**Máy gọi quân bao nhiêu (D-230, D-231):** máy gọi liên tục, mỗi lượt không giới hạn, chỉ dừng khi quân của nó bằng quân người chơi cộng 2 con (Thường), 4 con (Khó), 6 con (Siêu khó). Ví dụ bản Thường người chơi có 4 quân thì máy có tối đa 6. Quân máy còn dưới 25% máu không tính. Mức máy chỉ còn quyết cách chọn quân; bảng mức máy dưới đây chỉ còn đúng cột chọn quân, và số quân gọi mỗi lượt ở màn thủ.

Chỉnh tay ghi đè hai cột giữa. Ở màn thủ (màn 6, máy là phe tấn công) không có giới hạn đông hơn; núm chỉnh là số quân gọi mỗi lượt và vòng bắt đầu được gọi quân (luật màn enemyBuildFrom).

Đo thử trước khi ghi vào bản đồ (chỉ in ra, không ghi vào trang):
- `npm run do-kho -- 5 --muc=2 --so=armyLead:1`: mức 2 nhưng chỉ đông hơn 1 con.
- `npm run do-kho -- 6 --muc=2 --so=attackerBuysPerTurn:1 --tu=3`: màn thủ, máy gọi 1 quân mỗi lượt, chỉ từ vòng 3.

Bảng dưới là số cũ; từ D-230 các ô "đông hơn" không còn dùng, thay bằng 2, 4, 6 con theo bản.

Số máy đã chọn (ngày 2026-11-27; Siêu khó màn 4, 5, 6, 9 sửa ngày 2026-11-29, D-199, D-200; chỉnh lại sau khi giảm máu nhà ngày 2026-12-01, D-206):

| Màn | Thường | Khó | Siêu khó |
|---|---|---|---|
| 4 | mức 2, đông hơn tối đa 4 con | mức 2, đông hơn tối đa 4 con | mức 1, đông hơn tối đa 3 con; tắt đoán nước (D-200) |
| 5 | mức 2, đông hơn tối đa 3 con | mức 1, gọi 2 quân mỗi lượt, từ vòng 4 | mức 2, gọi 3 quân mỗi lượt, đông hơn tối đa 3 con, từ vòng 3 |
| 6 | mức 2, gọi 1 quân mỗi lượt, từ vòng 3 | mức 1, gọi 1 quân mỗi lượt, từ vòng 4 | mức 1, gọi 1 quân mỗi lượt, từ vòng 5 |
| 7 | máy không gọi quân | máy không gọi quân | máy không gọi quân |
| 8 | mức 1 | mức 1, đông hơn tối đa 4 con | mức 1, gọi 2 quân mỗi lượt, đông hơn tối đa 2 con |
| 9 | mức 3 (gọi tự do như người chơi) | mức 2, máy dồn đòn | mức 3, đủ cách đánh khôn |

Thêm lương thực đầu màn cho máy không làm khó hơn: máy bị giới hạn ở số quân gọi, không thiếu tiền (thử ở màn 6, 9 Siêu khó, D-199).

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
| 7 | Câu đố: đúng con đánh đúng con, đúng thứ tự | Chỉ 1 đội kiến (D-099): kiến không được mất quân; có sương mù, 5 lượt (D-222) | 1 đội kiến, có sương mù, mọi quân địch tràn lên tấn công, 7 lượt (D-222) |
| 8 | Chở quân qua nước bằng bồ câu | Không gọi thêm bồ câu (D-100): 2 bồ câu bay tới ở vòng 2, mất là chỉ còn lội nước | Chỉ 1 bồ câu bay tới ở vòng 2; địch giữ sẵn 2 nhà sát mép nước bờ bên kia. Mọi bản: địch có 2 ngỗng tới vòng 2 và biết chở quân (D-225) |
| 9 | Màn thường, đủ năm binh chủng cả hai bên (D-226) | Máy dồn đòn, mức 2 | Máy đủ cách đánh khôn, mức 3, địch thêm 1 chim sẻ |

Đo được:

- Màn 6, 9: bảng độ khó (bảng dưới).
- Màn 7: bộ giải câu đố (`npx vite-node scripts/giai-man-7.ts -- 20 40 8 --ban=kho`; thêm `--luot=6` để thử giới hạn lượt khác, `--them=gau-meo@5,9` để thử thêm quân), chơi như người giỏi. Từ D-207 (mọi quân đi thêm 1 ô): Thường 7 lượt thắng 90%, Khó 6 lượt 60%, Siêu khó 7 lượt 35%. Trước đó (8 lượt): 17/20, 7/10, khoảng 5/9. Máy chơi thay của bảng dưới chơi câu đố kém hơn bộ giải nhiều.
- Màn 8: chưa đo được, máy chơi thay không biết chở quân (ván nào cũng hoà). Cần chơi thử.
- Màn 9: khúc mắc (ngỗng) gần như không làm máy chơi thay thua thêm, nên độ khó màn 9 hiện chủ yếu nhờ số máy. Cần chơi thử xem người thật có thấy khác không.

## Cấp địch (D-270)

Từ ngày 2026-12-09 quân địch có cấp: vùng 1 Thường cấp 1, Khó cấp 3 (+6% máu và Công), Siêu khó cấp 5 (+12%). Tỉ lệ thắng của máy chơi thay (40 ván, màn 4 đến 10) theo ba kiểu đo:

| Màn | Bản | Cấp địch | Không có cấp địch | Người chơi chuẩn của bản | Chưa nâng cấp gì |
|---|---|---|---|---|---|
| 4 | Thường | 1 | 90% | 90% | 90% |
| 4 | Khó | 3 | 98% | 100% | 53% |
| 4 | Siêu khó | 5 | 40% | 53% | 0% |
| 5 | Thường | 1 | 100% | 100% | 100% |
| 5 | Khó | 3 | 63% | 55% | 10% |
| 5 | Siêu khó | 5 | 33% | 33% | 0% |
| 6 | Thường | 1 | 95% | 95% | 95% |
| 6 | Khó | 3 | 88% | 83% | 78% |
| 6 | Siêu khó | 5 | 63% | 63% | 20% |
| 7 | Thường | 1 | 63% | 63% | 63% |
| 7 | Khó | 3 | 0% | 3% | 3% |
| 7 | Siêu khó | 5 | 3% | 0% | 0% |
| 8 | Thường | 1 | 100% | 100% | 100% |
| 8 | Khó | 3 | 100% | 100% | 98% |
| 8 | Siêu khó | 5 | 98% | 100% | 98% |
| 9 | Thường | 1 | 100% | 100% | 100% |
| 9 | Khó | 3 | 80% | 78% | 50% |
| 9 | Siêu khó | 5 | 75% | 73% | 13% |
| 10 | Thường | 1 | 98% | 98% | 98% |
| 10 | Khó | 3 | 55% | 43% | 18% |
| 10 | Siêu khó | 5 | 18% | 15% | 3% |

Cách đọc:

- **Cột "Người chơi chuẩn của bản"** là bảng kết quả ở dưới. Gần như bằng cột "Không có cấp địch" (lệch trong khoảng nhiễu của 40 ván, khoảng ±13%): hai bên cùng +x% thì cân bằng đã chỉnh vẫn đúng.
- **Cột "Chưa nâng cấp gì"** cho thấy sức nặng của cấp địch: bản Khó và Siêu khó khó hẳn lên, bản Thường giữ nguyên. Bản Khó là chỗ người chơi bắt đầu cần nâng cấp.
- Số của máy chơi thay, người thật nâng cấp không đều giữa các binh chủng nên kết quả sẽ khác; cần chơi thử để xem Khó cấp 3 có công bằng với người vừa thắng Thường không (giá lên cấp binh chủng đã gấp ba, D-239).
- Chạy lại: `npm run do-kho -- 4 5 --nguoi=thieu` (chưa nâng cấp), `npm run do-kho -- 4 5 --cap=1` (như chưa có cấp địch); cả hai chỉ in ra, không ghi vào trang.

## Kết quả

<!--ket-qua-->

Lần chạy gần nhất: 2026-12-09, 40 ván mỗi bản. **2/23 bản đạt mục tiêu.**

| Màn | Bản | Bản đồ | Mức máy | Thắng | Thua | Hoà (hết lượt) | Vòng ngã ngũ | Vòng khi thắng | Đạt |
|---|---|---|---|---|---|---|---|---|---|
| 2 | Thường | bản đồ thường | 1 | 48% | 43% | 10% | 11.2 | 17.9 | ✗ khó quá |
| 3 | Thường | bản đồ thường | 1 | 70% | 15% | 15% | 20.2 | 31.4 | ✗ khó quá, hoà nhiều, dài quá |
| 4 | Thường | bản đồ thường | 2 | 90% | 0% | 10% | 17.9 | 25.0 | ✗ dài quá |
| 4 | Khó | bản đồ riêng | 2 | 100% | 0% | 0% | 23.7 | 28.6 | ✗ dễ quá, dài quá |
| 4 | Siêu khó | bản đồ riêng | 2 | 53% | 20% | 28% | 34.7 | 39.6 | ✗ hoà nhiều, dài quá |
| 5 | Thường | bản đồ thường | 2 | 100% | 0% | 0% | 9.9 | 20.5 | ✗ dễ quá, dài quá |
| 5 | Khó | bản đồ riêng | 3 | 55% | 0% | 45% | 17.2 | 24.2 | ✗ khó quá, hoà nhiều |
| 5 | Siêu khó | bản đồ riêng | 3 | 33% | 38% | 30% | 20.7 | 23.4 | ✗ khó quá, hoà nhiều |
| 6 | Thường | bản đồ thường | 1 | 95% | 5% | 0% | - | 11.0 | ✓ |
| 6 | Khó | bản đồ riêng | 1 | 83% | 18% | 0% | - | 11.0 | ✓ |
| 6 | Siêu khó | bản đồ riêng | 1 | 63% | 38% | 0% | - | 13.0 | ✗ dễ quá |
| 7 | Thường | bản đồ thường | 3 | 63% | 38% | 0% | - | 5.8 | ✗ khó quá |
| 7 | Khó | bản đồ riêng | 3 | 3% | 98% | 0% | - | 5.0 | ✗ khó quá |
| 7 | Siêu khó | bản đồ riêng | 3 | 0% | 100% | 0% | - | - | ✗ khó quá |
| 8 | Thường | bản đồ thường | 1 | 100% | 0% | 0% | 23.4 | 26.8 | ✗ dễ quá, dài quá |
| 8 | Khó | bản đồ riêng | 2 | 100% | 0% | 0% | 29.9 | 32.8 | ✗ dễ quá, dài quá |
| 8 | Siêu khó | bản đồ riêng | 2 | 100% | 0% | 0% | 22.9 | 25.2 | ✗ dễ quá |
| 9 | Thường | bản đồ thường | 3 | 100% | 0% | 0% | 15.7 | 22.5 | ✗ dễ quá, dài quá |
| 9 | Khó | bản đồ riêng | 2 | 78% | 18% | 5% | 27.5 | 33.2 | ✗ dài quá |
| 9 | Siêu khó | bản đồ riêng | 3 | 73% | 23% | 5% | 20.0 | 28.0 | ✗ dễ quá |
| 10 | Thường | bản đồ thường | 2 | 98% | 0% | 3% | 32.2 | 37.6 | ✗ dễ quá, dài quá |
| 10 | Khó | bản đồ riêng | 2 | 43% | 10% | 48% | 40.7 | 44.2 | ✗ khó quá, hoà nhiều, dài quá |
| 10 | Siêu khó | bản đồ riêng | 3 | 15% | 15% | 70% | 50.2 | 57.5 | ✗ khó quá, hoà nhiều, dài quá |
<!--/ket-qua-->
