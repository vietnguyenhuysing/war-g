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

Chỉnh tay ghi đè hai cột giữa. Đo thử trước khi ghi vào bản đồ: `npm run do-kho -- 5 --muc=2 --so=armyLead:1` (mức 2 nhưng chỉ đông hơn 1 con), chỉ in ra, không ghi vào trang.

Mức đã chọn cho màn 4, 5 (ngày 2026-11-27):

| Màn | Thường | Khó | Siêu khó |
|---|---|---|---|
| 4 | mức 2 | mức 2 | mức 1, đông hơn tối đa 3 con |
| 5 | mức 2, đông hơn tối đa 1 con | mức 1, gọi 2 quân mỗi lượt | mức 2, đông hơn tối đa 1 con |

Màn 3 thắng 100% ở cả ba mức (máy gần như không gọi quân), nên muốn khó hơn thì phải sửa bản đồ.

## Kết quả

<!--ket-qua-->

Lần chạy gần nhất: 2026-11-27, 40 ván mỗi bản. **6/23 bản đạt mục tiêu.**

| Màn | Bản | Bản đồ | Mức máy | Thắng | Thua | Hoà (hết lượt) | Vòng trung bình | Mục tiêu thắng | Đạt |
|---|---|---|---|---|---|---|---|---|---|
| 2 | Thường | bản đồ thường | 1 | 95% | 0% | 5% | 32.8 | 90% (85 đến 95%) | ✓ |
| 3 | Thường | bản đồ thường | 1 | 100% | 0% | 0% | 18.6 | 90% (85 đến 95%) | ✗ dễ quá |
| 4 | Thường | bản đồ thường | 2 | 86% | 5% | 9% | 48.7 | 90% (85 đến 95%) | ✓ |
| 4 | Khó | bản đồ riêng | 2 | 81% | 5% | 14% | 53.4 | 80% (75 đến 85%) | ✓ |
| 4 | Siêu khó | bản đồ riêng | 1 | 41% | 36% | 23% | 63.6 | 50% (40 đến 60%) | ✓ |
| 5 | Thường | bản đồ thường | 2 | 88% | 0% | 13% | 42.5 | 90% (85 đến 95%) | ✓ |
| 5 | Khó | bản đồ riêng | 1 | 74% | 0% | 26% | 66.8 | 80% (75 đến 85%) | ✗ khó quá |
| 5 | Siêu khó | bản đồ riêng | 2 | 36% | 0% | 64% | 89.1 | 50% (40 đến 60%) | ✗ khó quá |
| 6 | Thường | bản đồ thường | 3 | 55% | 45% | 0% | 10.2 | 90% (85 đến 95%) | ✗ khó quá |
| 6 | Khó | tạm dùng bản đồ thường | 3 | 55% | 45% | 0% | 10.2 | 80% (75 đến 85%) | ✗ khó quá |
| 6 | Siêu khó | tạm dùng bản đồ thường | 3 | 55% | 45% | 0% | 10.2 | 50% (40 đến 60%) | ✓ |
| 7 | Thường | bản đồ thường | 3 | 38% | 63% | 0% | 8.3 | 90% (85 đến 95%) | ✗ khó quá |
| 7 | Khó | tạm dùng bản đồ thường | 3 | 38% | 63% | 0% | 8.3 | 80% (75 đến 85%) | ✗ khó quá |
| 7 | Siêu khó | tạm dùng bản đồ thường | 3 | 38% | 63% | 0% | 8.3 | 50% (40 đến 60%) | ✗ khó quá |
| 8 | Thường | bản đồ thường | 3 | 0% | 0% | 100% | 100.0 | 90% (85 đến 95%) | ✗ khó quá |
| 8 | Khó | tạm dùng bản đồ thường | 3 | 0% | 0% | 100% | 100.0 | 80% (75 đến 85%) | ✗ khó quá |
| 8 | Siêu khó | tạm dùng bản đồ thường | 3 | 0% | 0% | 100% | 100.0 | 50% (40 đến 60%) | ✗ khó quá |
| 9 | Thường | bản đồ thường | 3 | 3% | 98% | 0% | 36.7 | 90% (85 đến 95%) | ✗ khó quá |
| 9 | Khó | tạm dùng bản đồ thường | 3 | 3% | 98% | 0% | 36.7 | 80% (75 đến 85%) | ✗ khó quá |
| 9 | Siêu khó | tạm dùng bản đồ thường | 3 | 3% | 98% | 0% | 36.7 | 50% (40 đến 60%) | ✗ khó quá |
| 10 | Thường | bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 90% (85 đến 95%) | ✗ khó quá |
| 10 | Khó | tạm dùng bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 80% (75 đến 85%) | ✗ khó quá |
| 10 | Siêu khó | tạm dùng bản đồ thường | 3 | 0% | 100% | 0% | 31.3 | 50% (40 đến 60%) | ✗ khó quá |
<!--/ket-qua-->
