# Công trình

Trang này gom mọi loại công trình (nhà) của game: mỗi loại làm gì, chỉ số bao nhiêu, và trông thế nào ở từng vùng. Luật chiếm nhà, hồi máu, tài nguyên đã chốt vẫn ở [Thiết kế tổng](game-design.md), phần 5; trang này dùng các luật đó và đổi bảng thông số sang thang máu mới (đội kiến 30 con).

## 1. Luật chung: qua vùng khác chỉ đổi hình (D-055)

Mỗi loại công trình có **một bộ chức năng và chỉ số cố định ở mọi vùng**. Sang vùng mới, công trình chỉ đổi hình: nhà lớn ở trong bếp là cái tủ lạnh, ra công viên là thứ khác, nhưng vẫn 90 máu, 3 lương thực mỗi lượt, gọi được quân như nhau.

Vì sao đây là luật tốt:

- Người chơi học một lần là dùng được cả 247 màn. Cái khó của vùng mới nằm ở luật mới và địa hình, không nằm ở việc phải học lại nhà.
- Nhìn bản đồ là tính được ngay: nhà này mấy lượt chiếm xong, cho bao nhiêu, nấp được bao nhiêu (tiêu chí 3: người chơi nhẩm ra kết quả trước khi bấm).
- Làm hình vùng mới không phải cân bằng lại gì.

Để luật này chạy được, hình mỗi vùng phải giữ được ba thứ nhận diện (đề xuất, I-471):

| Giữ cố định | Cách làm |
|---|---|
| Cỡ hình theo loại | Nhà nhỏ chiếm một phần ô, nhà to gần kín ô, nhà lớn tràn lên ô phía trên. Vùng nào cũng vậy |
| Huy hiệu chức năng | Góc hình có huy hiệu nhỏ: số lương thực mỗi lượt, biểu tượng gọi quân nếu gọi được. Huy hiệu giống nhau ở mọi vùng |
| Màu chủ nhà | Cờ hoặc viền màu của phe đang giữ (nối với I-293: quân đứng trên nhà che mất nhà) |

Bảng thông tin khi chạm vào nhà: dòng tên là tên theo hình của vùng (ví dụ "Tủ lạnh"), dòng nhỏ bên dưới là tên loại ("Nhà lớn"), rồi tới khối chỉ số giống hệt ở mọi vùng.

## 2. Các loại công trình

Số là đề xuất, chưa chốt; chỉnh được sau khi chơi thử (D-032). Vùng 1 chỉ dùng ba loại đầu.

| Chỉ số | Nhà nhỏ | Nhà to | Nhà lớn | Nhà cứu thương | Nhà phòng thủ |
|---|---|---|---|---|---|
| Có từ | Vùng 1, màn 1 | Vùng 1, màn 2 | Vùng 1, màn 1 | Phase 5 | Phase 5 |
| Máu (hết thì đổi chủ) | 45 | 60 | 90 | 45 | 90 |
| Kiến (30 con) chiếm mất | 2 lượt | 2 lượt | 3 lượt | 2 lượt | 3 lượt |
| Chuột (15 con) chiếm mất | 3 lượt | 4 lượt | 6 lượt | 3 lượt | 6 lượt |
| Lương thực mỗi lượt | 1 | 2 | 3 | 0 | 0 |
| Xăng mỗi lượt (từ phase 5) | 0 | 1 | 1 | 0 | 0 |
| Thủ cộng cho đơn vị mặt đất đứng trên | +10 | +20 | +30 | +10 | +40 |
| Hồi máu đầu lượt cho đơn vị phe mình đứng trên | 2 phần mười tổng máu | 2 phần mười | 2 phần mười | 4 phần mười | 2 phần mười |
| Gọi quân | Không | Có, mọi binh chủng | Có, mọi binh chủng | Không | Không |
| Chức năng riêng | – | – | Không có luật riêng (D-017) | Hồi máu gấp đôi | Đầu lượt chủ nhà, bắn mọi đơn vị địch đứng kề (số chưa có) |
| Vai trong màn | Nhà lấy chắc ở vòng ngoài, nhà tranh chấp rẻ | Nhà gọi quân thứ hai, đáng tranh | Nhà xuất phát của mỗi phe; nhà lớn trung lập ở giữa là điểm tranh chính (I-208) | Trạm nghỉ giữa đường | Chốt chặn trên lối đi hẹp |

Cách tính ở bảng trên:

- **Chiếm:** mỗi lượt trừ máu nhà đúng bằng số con còn lại của đội (D-027, D-033, D-052). Số lượt ghi ở bảng là khi đội đủ quân; đội đã mất quân thì lâu hơn.
- **Thủ từ nhà:** mỗi điểm che chắn là Thủ +10 (I-396); quân bay không nhận (I-352); xe tăng xuyên 20 (I-436). Tổng Thủ kẹp 60 (D-050): gấu mèo (Thủ 30) nấp nhà lớn là chạm trần.
- **Hồi máu:** tính theo phần mười tổng máu của đơn vị (I-360), mỗi phần mười tốn 10% giá đơn vị (D-029). Giá kiến là 1 nên 10% chưa ra số nguyên; cách xử lý ở I-281 (nhân nền kinh tế lên 10 lần), chưa chốt.
- **Gọi quân:** địch đứng trên nhà thì nhà đó không gọi được (D-027).

So với bảng nháp 2 ở [Thiết kế tổng](game-design.md), phần 5:

- Máu nhà nhân 3 theo thang mới (I-327).
- "Che chắn 1 đến 4" viết lại thành Thủ +10 đến +40 (I-396).
- Hồi máu tính theo phần mười tổng máu thay cho "2 máu" (I-360).
- **Bỏ kháng chiếm của nhà phòng thủ (I-474).** Kháng chiếm trừ thẳng vào lượng chiếm mỗi lượt sẽ phạt nặng đội ít con: kháng 10 thì kiến còn trừ 20 mỗi lượt (5 lượt), chuột chỉ còn trừ 5 (18 lượt). Nhà phòng thủ khó chiếm nhờ Thủ +40 và việc tự bắn quân đứng kề là đủ.

## 3. Hình theo vùng (ví dụ, chưa chốt)

Chỉ để hình dung luật ở phần 1: cùng một loại nhà, mỗi vùng một hình. Bối cảnh vùng 1 là đồ ăn trong nhà bị lấy mất, nên nhà ở vùng 1 là các nguồn thức ăn (I-072, I-473).

| Vùng | Nhà nhỏ | Nhà to | Nhà lớn |
|---|---|---|---|
| 1. Bí ẩn trong khu phố (trong nhà) | Bát thức ăn của thú cưng | Hũ đường, thùng gạo | Tủ lạnh |
| 2. Công viên và hồ | Gói bánh rơi trên ghế đá | Thùng rác công viên | Xe bán kem |
| 4. Vườn nhà ngoại ô | Luống rau | Cây ăn quả | Chuồng gà |
| 5. Đồng lúa | Bó lúa | Đống rơm | Kho thóc |
| 13. Bờ biển | Xô cá | Thuyền thúng | Sạp cá ở làng chài |

## 4. Loại công trình có thể thêm về sau

Chưa đưa vào bảng. Mỗi loại gắn với luật mới của một vùng, đúng tinh thần "mỗi vùng dạy một điều mới". Theo D-055, loại nào đã có thì chức năng giống nhau ở mọi vùng.

| Loại | Làm gì | Hợp với | Ghi chú |
|---|---|---|---|
| Kho xăng | Chỉ cho xăng (ví dụ 2 mỗi lượt), không cho lương thực, không gọi quân | Phase 5, khi có xăng (D-021) | Tạo lựa chọn: tranh nhà cho lương thực hay nhà cho xăng (I-475) |
| Bãi đáp | Chỉ gọi quân bay | Vùng có nhiều quân bay | Nhà to đang gọi được mọi binh chủng; tách riêng thì bản đồ nhỏ dễ bị cứng (D-031: mỗi màn ít nhà). Chỉ nên thêm khi màn đủ rộng (I-476) |
| Bến | Gọi quân dưới nước, đặt sát nước | Vùng 6, bờ sông (thuỷ quân) | I-476 |
| Tháp canh | Mở rộng tầm nhìn cho phe giữ nó | Vùng 9, rừng tre (tầm nhìn, I-026) | I-476 |

## 5. Câu hỏi còn mở

- **Một loại nhà có được chỉnh số riêng ở một màn không?** Trước đây mỗi nhà là một bộ cấu hình, từng màn chỉnh riêng được (I-255) và nhà nào gọi quân là tuỳ cấu hình của nhà đó (D-023). Đề xuất (I-472): một loại nhà ở đâu cũng một bộ số, kể cả giữa các màn; màn nào cần nhà khác số thì làm một loại mới có hình và tên riêng. Lý do: nếu nhà nhỏ ở màn này 45 máu, màn kia 60 máu mà trông y hệt thì người chơi không còn tin vào những gì đã học. Mọi số vẫn nằm trong file cấu hình theo loại (D-032).
- Số sát thương của nhà phòng thủ.
- Có cần nhà cho cả lương thực lẫn xăng ngay từ vùng 1 không (hiện xăng từ phase 5).
