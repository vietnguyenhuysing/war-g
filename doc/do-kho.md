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
- Máy địch chơi đúng như trong game: giới hạn gọi quân theo màn, máy hung hăng ở màn có bật (D-180, D-185).
- Bản Khó, Siêu khó chưa vẽ bản đồ riêng thì đo trên bản tạm (bản đồ thường, máy hung hăng).
- Đây là ước lượng: người thật chơi khác máy. Bản nào lệch mục tiêu thì chơi thử để xác nhận trước khi sửa.
- Chạy lại: trong thư mục game, `npm run do-kho` (cả vùng 1) hoặc `npm run do-kho -- 4 5` (vài màn), rồi chạy `node tools/gen-doc-html.js` ở thư mục gốc.

## Kết quả

<!--ket-qua-->

Lần chạy gần nhất: 2026-11-26, 40 ván mỗi bản. **2/23 bản đạt mục tiêu.**

| Màn | Bản | Bản đồ | Thắng | Thua | Hoà (hết lượt) | Vòng trung bình | Mục tiêu thắng | Đạt |
|---|---|---|---|---|---|---|---|---|
| 2 | Thường | bản đồ thường | 95% | 0% | 5% | 32.8 | 90% (85 đến 95%) | ✓ |
| 3 | Thường | bản đồ thường | 100% | 0% | 0% | 18.6 | 90% (85 đến 95%) | ✗ dễ quá |
| 4 | Thường | bản đồ thường | 100% | 0% | 0% | 18.1 | 90% (85 đến 95%) | ✗ dễ quá |
| 4 | Khó | bản đồ riêng | 100% | 0% | 0% | 23.8 | 80% (75 đến 85%) | ✗ dễ quá |
| 4 | Siêu khó | bản đồ riêng | 0% | 100% | 0% | 17.5 | 50% (40 đến 60%) | ✗ khó quá |
| 5 | Thường | bản đồ thường | 100% | 0% | 0% | 17.9 | 90% (85 đến 95%) | ✗ dễ quá |
| 5 | Khó | bản đồ riêng | 100% | 0% | 0% | 26.5 | 80% (75 đến 85%) | ✗ dễ quá |
| 5 | Siêu khó | bản đồ riêng | 0% | 100% | 0% | 29.6 | 50% (40 đến 60%) | ✗ khó quá |
| 6 | Thường | bản đồ thường | 55% | 45% | 0% | 10.2 | 90% (85 đến 95%) | ✗ khó quá |
| 6 | Khó | tạm dùng bản đồ thường | 55% | 45% | 0% | 10.2 | 80% (75 đến 85%) | ✗ khó quá |
| 6 | Siêu khó | tạm dùng bản đồ thường | 55% | 45% | 0% | 10.2 | 50% (40 đến 60%) | ✓ |
| 7 | Thường | bản đồ thường | 38% | 63% | 0% | 8.3 | 90% (85 đến 95%) | ✗ khó quá |
| 7 | Khó | tạm dùng bản đồ thường | 38% | 63% | 0% | 8.3 | 80% (75 đến 85%) | ✗ khó quá |
| 7 | Siêu khó | tạm dùng bản đồ thường | 38% | 63% | 0% | 8.3 | 50% (40 đến 60%) | ✗ khó quá |
| 8 | Thường | bản đồ thường | 0% | 0% | 100% | 100.0 | 90% (85 đến 95%) | ✗ khó quá |
| 8 | Khó | tạm dùng bản đồ thường | 0% | 0% | 100% | 100.0 | 80% (75 đến 85%) | ✗ khó quá |
| 8 | Siêu khó | tạm dùng bản đồ thường | 0% | 0% | 100% | 100.0 | 50% (40 đến 60%) | ✗ khó quá |
| 9 | Thường | bản đồ thường | 3% | 98% | 0% | 36.7 | 90% (85 đến 95%) | ✗ khó quá |
| 9 | Khó | tạm dùng bản đồ thường | 3% | 98% | 0% | 36.7 | 80% (75 đến 85%) | ✗ khó quá |
| 9 | Siêu khó | tạm dùng bản đồ thường | 3% | 98% | 0% | 36.7 | 50% (40 đến 60%) | ✗ khó quá |
| 10 | Thường | bản đồ thường | 0% | 100% | 0% | 31.3 | 90% (85 đến 95%) | ✗ khó quá |
| 10 | Khó | tạm dùng bản đồ thường | 0% | 100% | 0% | 31.3 | 80% (75 đến 85%) | ✗ khó quá |
| 10 | Siêu khó | tạm dùng bản đồ thường | 0% | 100% | 0% | 31.3 | 50% (40 đến 60%) | ✗ khó quá |
<!--/ket-qua-->
