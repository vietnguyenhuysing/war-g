# Mục tiêu cân bằng

**Trạng thái:** đang dùng (D-154). Danh sách mục tiêu là bản đầu, gom từ các quyết định đã chốt; chủ dự án thêm, bớt, đổi ngưỡng bất cứ lúc nào.

Mỗi dòng dưới đây là một câu "phải đúng" về đánh nhau. Mỗi lần đổi chỉ số ở trang [Chỉ số đơn vị](chi-so-dot-dau.md), máy tự kiểm lại mọi câu bằng đúng luật đánh của game. Câu nào bị vỡ thì biết ngay câu đó, cặp nào, số hiện tại bao nhiêu. Nhờ vậy không phải dò tay từng cặp mỗi lần chỉnh một con (I-687).

## Cách kiểm

- Đánh thử trên sàn trơn (không Thủ từ ô), mọi đội đủ quân, có né (né cộng dồn, D-019), đánh trả theo sức phản đòn.
- "Đánh trước thì thắng": hai đội đánh qua lại tới khi một bên hết quân, bên được nêu đánh trước, giả lập 2.000 lần với số ngẫu nhiên cố định (chạy lại ra y hệt).
- "Hạ trong 1 lượt": các đội lần lượt đánh cùng một đội địch trong một lượt, tính tỉ lệ địch hết quân.
- Mục tiêu và cách kiểm nằm ở game/test/can-bang.ts. Bài thử game/test/can-bang.test.ts chạy cùng mọi bài thử khác.
- Cập nhật bảng dưới: trong thư mục game chạy `npm run can-bang`, rồi chạy `node tools/gen-doc-html.js` ở thư mục gốc.

## Bảng mục tiêu

<!--ket-qua-->

Kết quả với chỉ số hiện tại: **18/18 mục tiêu đạt**.

| Nhóm | Mục tiêu | Ngưỡng | Hiện tại | Đạt |
|---|---|---|---|---|
| Vòng khắc chế | Xe tăng (mèo, gấu mèo) đánh trước thì thắng xe jeep (chó, sóc) | mọi trận từ 95% | thấp nhất 100% (Mèo đánh Chó) | ✓ |
| Vòng khắc chế | Xe jeep (chó, sóc) đánh trước thì thắng trực thăng (vẹt nhỏ, chim sẻ) | mọi trận từ 90% | thấp nhất 98% (Sóc đánh Vẹt nhỏ) | ✓ |
| Vòng khắc chế | Trực thăng (vẹt nhỏ, chim sẻ) đánh trước thì thắng xe tăng (mèo, gấu mèo), vì xe tăng không bắn được quân bay | mọi trận từ 95% | thấp nhất 100% (Vẹt nhỏ đánh Mèo) | ✓ |
| Vòng khắc chế | Xe jeep (chó, sóc) đánh trước thì thắng bộ binh (kiến, chuột) | mọi trận từ 95% | thấp nhất 100% (Chó đánh Kiến) | ✓ |
| Vòng khắc chế | Bộ binh (kiến, chuột) một đội đánh trước cũng không thắng nổi xe (xe jeep, xe tăng) | mọi trận tới 10% | cao nhất 0% (Kiến đánh Chó) | ✓ |
| Trong cặp | Chó đánh trước thì thắng sóc (chó là con nặng) | từ 90% | 93% | ✓ |
| Trong cặp | Vẹt nhỏ đánh trước thì thắng chim sẻ (vẹt nhỏ là con nặng) | từ 90% | 100% | ✓ |
| Trong cặp | Gấu mèo đánh trước thì thắng mèo (gấu mèo là con nặng) | từ 70% | 82% | ✓ |
| Trong cặp | Kiến và chuột: bên nào đánh trước thì thắng (D-151) | cả hai chiều từ 85% | kiến trước 95%, chuột trước 94% | ✓ |
| Bu đông | 2 đội kiến đủ quân hạ được 1 đội chuột đủ quân đứng trên sàn trong 1 lượt (D-151) | từ 85% (phần thiếu là chuột né) | 89% | ✓ |
| Bu đông | 3 đội kiến hạ được 1 đội chuột trong 1 lượt (màn 1) | từ 95% | 100% | ✓ |
| Bu đông | 2 đội mèo hạ được 1 gấu mèo trong 2 lượt của mèo (màn 4, D-069) | từ 95% | 100% | ✓ |
| Bu đông | 1 đội mèo không hạ nổi gấu mèo một mình trong 2 lượt (con nhẹ phải đánh dồn) | tới 10% | 8% | ✓ |
| Sau nâng cấp | Kiến nâng tối đa (+37% máu và Công, Thủ +5) đánh trước vẫn không thắng xe tăng (mèo, gấu mèo) chưa nâng cấp | mọi trận tới 10% | cao nhất 0% (Kiến đánh Mèo) | ✓ |
| Sau nâng cấp | Kiến nâng tối đa đánh trước vẫn không thắng chó chưa nâng cấp | tới 10% | cao nhất 2% (Kiến đánh Chó) | ✓ |
| Sau nâng cấp | Kiến nâng đầy ở vùng 1 (+8% máu và Công, Thủ +5) đánh trước vẫn không thắng xe jeep, xe tăng bản Dễ | mọi trận tới 10% | cao nhất 0% (Kiến đánh Chó) | ✓ |
| Giới hạn | Không đòn nào (đủ quân, không né, trên sàn) hạ trọn một đội đầy máu | đòn đau nhất dưới 100% | 80% (Mèo đánh Sóc) | ✓ |
| Giá | Trong mỗi cặp đánh nhau, con nhẹ rẻ hơn con nặng (máy bay vận chuyển không chia nặng nhẹ, bồ câu và ngỗng cùng giá, D-223) | cả 4 cặp | đúng cả 4 cặp | ✓ |

### Tham khảo: kiến ở vùng 1 theo độ khó

Kiến không cày và kiến nâng đầy ở vùng 1 đánh địch theo độ khó (Dễ cấp 1, Thường cấp 3 tức +6% máu và Công, Khó cấp 5 tức +12%). Mỗi ô: 1 đội kiến đánh trước thắng tay đôi / 2 đội kiến hạ được trong 1 lượt / 3 đội kiến hạ được trong 1 lượt.

| Kiến | Địch | Chuột | Chó | Sóc | Mèo | Gấu mèo |
|---|---|---|---|---|---|---|
| Không cày | Dễ | 95% / 89% / 100% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |
| Không cày | Thường | 16% / 0% / 99% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |
| Không cày | Khó | 14% / 0% / 99% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |
| Nâng đầy vùng 1 (+8%, Thủ +5) | Dễ | 96% / 89% / 100% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |
| Nâng đầy vùng 1 (+8%, Thủ +5) | Thường | 96% / 89% / 100% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |
| Nâng đầy vùng 1 (+8%, Thủ +5) | Khó | 80% / 0% / 99% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% | 0% / 0% / 0% |

### Tham khảo: kiến nâng cấp tới đâu thì hạ được xe (các vùng sau)

Kiến ở từng mức nâng cấp đánh xe chưa nâng cấp. Mỗi ô ghi hai số: một đội kiến đánh trước thắng tay đôi bao nhiêu / 4 đội kiến bu quanh (tối đa 4 ô sát) hạ được xe trong 1 lượt bao nhiêu. Bảng này không phải mục tiêu, chỉ để xem.

| Kiến | Chó | Sóc | Mèo | Gấu mèo |
|---|---|---|---|---|
| Chưa nâng | 0% / 0% | 0% / 0% | 0% / 0% | 0% / 0% |
| Giữa game (+12%, Thủ +2) | 0% / 0% | 0% / 22% | 0% / 0% | 0% / 0% |
| Cấp binh chủng tối đa (+27%) | 0% / 65% | 4% / 76% | 0% / 0% | 0% / 0% |
| Tối đa (+37%, Thủ +5) | 2% / 97% | 42% / 76% | 0% / 0% | 0% / 0% |
| Tối đa và nhánh Lì (+37%, Thủ +10) | 8% / 97% | 51% / 76% | 0% / 0% | 0% / 0% |

Chỉ số dùng để tính: Kiến 30x10, Công 6, Thủ 10; Chuột 20x15, Công 10, Thủ 14; Chó 4x70, Công 45, Thủ 15; Sóc 6x45, Công 25, Thủ 10; Mèo 4x80, Công 50, Thủ 25; Gấu mèo 4x100, Công 40, Thủ 30; Vẹt nhỏ 3x80, Công 80, Thủ 15; Chim sẻ 10x20, Công 18, Thủ 10; Bồ câu 3x150, Công 0, Thủ 10; Ngỗng 2x200, Công 0, Thủ 15.

<!--/ket-qua-->

## Muốn đổi mục tiêu

Nói với Claude câu mục tiêu mới (ví dụ "chó và sóc thì ai đánh trước thắng" hay "3 đội sóc hạ được 1 đội chó trong 1 lượt") và ngưỡng mong muốn. Mục tiêu nào chủ dự án bỏ thì ghi vào quyết định và gỡ khỏi bảng.
