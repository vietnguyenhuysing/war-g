# Công trình

Trang này gom mọi loại công trình (nhà) của game: mỗi loại làm gì, chỉ số bao nhiêu, và trông thế nào ở từng vùng. Luật chiếm nhà, hồi máu, tài nguyên đã chốt vẫn ở [Thiết kế tổng](game-design.md), phần 5; trang này dùng các luật đó và đổi bảng thông số sang thang máu mới (đội kiến 30 con).

## 1. Luật chung: qua vùng khác chỉ đổi hình (D-055)

Mỗi loại công trình có **một bộ chức năng và chỉ số cố định ở mọi vùng**. Sang vùng mới, công trình chỉ đổi hình: nhà lớn ở trong bếp là cái tủ lạnh, ra công viên là thứ khác, nhưng vẫn 70 máu, 3.000 lương thực mỗi lượt, gọi được quân như nhau.

Vì sao đây là luật tốt:

- Người chơi học một lần là dùng được cả 247 màn. Cái khó của vùng mới nằm ở luật mới và địa hình, không nằm ở việc phải học lại nhà.
- Nhìn bản đồ là tính được ngay: nhà này mấy lượt chiếm xong, cho bao nhiêu, nấp được bao nhiêu (tiêu chí 3: người chơi nhẩm ra kết quả trước khi bấm).
- Làm hình vùng mới không phải cân bằng lại gì.

Để luật này chạy được, hình mỗi vùng phải giữ được ba thứ nhận diện (đề xuất, I-471):

| Giữ cố định | Cách làm |
|---|---|
| Cỡ hình theo loại | Nhà nhỏ chiếm một phần ô, nhà to gần kín ô, nhà lớn tràn lên ô phía trên. Vùng nào cũng vậy. Từ D-249, D-251: mọi nhà vẽ to hơn, tràn sang ô bên cạnh được (nhỏ và xăng 150% cạnh ô, to 165%, lớn 190%) |
| Huy hiệu chức năng | Góc hình có huy hiệu nhỏ: số lương thực mỗi lượt, biểu tượng gọi quân nếu gọi được. Huy hiệu giống nhau ở mọi vùng |
| Màu chủ nhà | Cờ hoặc viền màu của phe đang giữ (nối với I-293: quân đứng trên nhà che mất nhà) |

Bảng thông tin khi chạm vào nhà: dòng tên là tên theo hình của vùng (ví dụ "Tủ lạnh"), dòng nhỏ bên dưới là tên loại ("Nhà lớn"), rồi tới khối chỉ số giống hệt ở mọi vùng.

**Màn nào cũng vậy (D-056).** Một loại nhà ở màn nào cũng một bộ số, kể cả việc gọi được quân hay không. Màn nào cần một nhà khác số thì làm một loại mới, có hình và tên riêng. Như vậy những gì người chơi đã học về một loại nhà luôn đúng. Điều này thay luật cũ "nhà nào gọi quân là tuỳ cấu hình của nhà đó" (D-023).

## 2. Các loại công trình

Số là đề xuất, chưa chốt, trừ dòng xăng mỗi lượt đã chốt (D-058); chỉnh được sau khi chơi thử (D-032). Vùng 1 dùng ba loại đầu và nguồn xăng.

| Chỉ số | Nhà nhỏ | Nhà to | Nhà lớn | Nhà cứu thương | Nhà phòng thủ | Nguồn xăng |
|---|---|---|---|---|---|---|
| Có từ | Vùng 1, màn 1 | Vùng 1, màn 2 | Vùng 1, màn 1 | Phase 5 | Phase 5 | Vùng 1, màn 3, cùng lúc có xăng (D-074) |
| Máu (hết thì đổi chủ; D-202) | 35 | 50 | 70 | 45 (chưa đổi) | 90 (chưa đổi) | 35 |
| Kiến (30 con) chiếm mất | 2 lượt | 2 lượt | 3 lượt | 2 lượt | 3 lượt | 2 lượt |
| Chuột (20 con) chiếm mất | 2 lượt | 3 lượt | 4 lượt | 3 lượt | 5 lượt | 2 lượt |
| Lương thực mỗi lượt | 1.000 | 2.000 | 3.000 | 0 | 0 | 0 |
| Xăng cộng vào kho chung mỗi vòng (từ vùng 1 màn 3, D-058, D-063, D-072) | 0 | 0 | 10 | 0 | 0 | 20 |
| Thủ cộng cho đơn vị mặt đất đứng trên | +10 | +20 | +30 | +10 | +40 | +10 |
| Hồi máu đầu lượt cho đơn vị phe mình đứng trên | 2 phần mười tổng máu | 2 phần mười | 2 phần mười | 4 phần mười | 2 phần mười | 2 phần mười |
| Gọi quân | Không | Có, mọi binh chủng | Có, mọi binh chủng | Không | Không | Không |
| Chức năng riêng | – | – | Nhà lớn của mỗi phe lúc vào màn là nhà chính 👑: bị chiếm là thua (D-248, thay D-017) | Hồi máu gấp đôi | Đầu lượt chủ nhà, bắn mọi đơn vị địch đứng kề (số chưa có) | Làm kho xăng chung tăng nhanh hơn (D-057, D-060) |
| Vai trong màn | Nhà lấy chắc ở vòng ngoài, nhà tranh chấp rẻ | Nhà gọi quân thứ hai, đáng tranh | Trụ sở: nhà xuất phát của mỗi phe, nhiều nhất một căn mỗi phe, không đặt vô chủ (D-267) | Trạm nghỉ giữa đường | Chốt chặn trên lối đi hẹp | Phe nào muốn dùng nhiều xe, máy bay thì phải giữ được nó |

Cách tính ở bảng trên:

- **Chiếm:** mỗi lượt trừ máu nhà đúng bằng số con còn lại của đội (D-027, D-033, D-052). Số lượt ghi ở bảng là khi đội đủ quân; đội đã mất quân thì lâu hơn.
- **Thủ từ nhà:** mỗi điểm che chắn là Thủ +10 (I-396); quân bay không nhận (I-352); xe tăng xuyên 20 (I-436). Tổng Thủ kẹp 60 (D-050): gấu mèo (Thủ 30) nấp nhà lớn là chạm trần.
- **Hồi máu:** tính theo phần mười tổng máu của đơn vị (I-360), mỗi phần mười tốn 10% giá đơn vị (D-029). Lương thực tính theo hàng nghìn (D-071) nên luôn ra số nguyên: hồi một phần mười cho kiến tốn 100 lương thực, cho vẹt nhỏ tốn 700.
- **Gọi quân:** địch đứng trên nhà thì nhà đó không gọi được (D-027).
- **Xăng (D-057 đến D-060):** xem phần 3.

So với bảng nháp 2 ở [Thiết kế tổng](game-design.md), phần 5:

- Máu nhà nhân 3 theo thang mới (I-327).
- "Che chắn 1 đến 4" viết lại thành Thủ +10 đến +40 (I-396).
- Hồi máu tính theo phần mười tổng máu thay cho "2 máu" (I-360).
- **Bỏ kháng chiếm của nhà phòng thủ (I-474).** Kháng chiếm trừ thẳng vào lượng chiếm mỗi lượt sẽ phạt nặng đội ít con: kháng 10 thì kiến còn trừ 20 mỗi lượt (5 lượt), chuột chỉ còn trừ 5 (18 lượt). Nhà phòng thủ khó chiếm nhờ Thủ +40 và việc tự bắn quân đứng kề là đủ.

## 3. Xăng: kho chung của mỗi đội (D-060, D-061)

Người chơi gặp xăng ở vùng 1 màn 3, cùng lúc với xe jeep (D-063). Màn 1 và 2 chỉ có bộ binh nên chưa cần xăng.

**Luật đã chốt:**

1. Mỗi đội có một **kho xăng chung** dùng cho cả màn. Kho có **mức trữ tối đa** (số tính sau).
2. Qua mỗi vòng, kho được cộng thêm xăng, cộng dồn cho tới mức tối đa.
3. Đơn vị nào thiếu xăng thì đứng trên **bất kỳ nhà nào** cũng được đổ lại, lấy từ kho chung.
4. Gọi quân máy móc vẫn **tốn xăng**, trừ vào kho chung (D-061, giữ D-021). Kho có hai chỗ tiêu giành nhau: gọi xe mới hay đổ cho xe đang có.
5. Chiếm thêm **nguồn xăng** (mỏ dầu, cây xăng, ...: hình khác nhau, công năng như nhau, D-055) thì kho chung tăng nhanh hơn.

Đầu màn kho chưa có gì; đầu lượt 1 kho nhận phần của lượt đó như mọi lượt khác (D-073). Lượng cộng mỗi vòng theo D-058, tính theo hàng chục (D-072): mỗi nhà lớn +10, mỗi nguồn xăng +20. Ví dụ đội giữ 1 nhà lớn và 1 nguồn xăng thì kho tăng 30 mỗi vòng.

Công trình ở D-057 trước gọi là "kho xăng"; nay đổi tên thành **nguồn xăng**, vì "kho xăng" là kho chung của cả đội (I-492).

**Chi tiết đề xuất, chưa chốt:**

| Điểm | Đề xuất | Vì sao |
|---|---|---|
| Ai có lượng xăng riêng | Chỉ đơn vị máy móc (xe jeep, xe tăng, trực thăng, máy bay vận chuyển). Bộ binh không dùng xăng (I-488) | Bộ binh là quân rẻ, phải luôn dùng được |
| Tốn xăng lúc nào | Chỉ khi đi, quân bay cũng vậy; số xăng mỗi ô tính sau cùng với sức chứa của mỗi xe. Đứng yên không tốn (I-488) | Một luật cho mọi quân, dễ nhẩm. Game gốc bắt quân bay tốn xăng mỗi ngày cả khi đứng yên: thêm một thứ phải nhớ |
| Hết xăng | Đứng yên, vẫn đánh và đánh trả được. Quân bay không rơi (I-488) | Mất trắng một quân vì quên xăng là thua do bị bẫy, không phải thua do đánh kém |
| "Bất kỳ nhà nào" | Mọi nhà của phe mình, loại nào cũng được; nhà trung lập và nhà địch thì không (I-489) | Giữ được nhà gần tiền tuyến thì có giá trị hơn |
| Đổ lúc nào | Tự động đầu lượt, cùng lúc hồi máu, không tốn lệnh. Kho không đủ thì đổ phần có, xe ít xăng nhất được đổ trước (I-489) | Không bắt người chơi bấm thêm |
| Giao diện | Thanh trên hiện "Xăng 120/300 (+30)"; mỗi xe có vạch xăng nhỏ; lúc chọn đường đi, ô nào làm xe không về kịp nhà phe mình thì có viền cảnh báo (I-491) | Người chơi không phải tự đếm |

Mức tối đa của kho có hai tác dụng: không để dành xăng mãi được, nên người chơi phải tiêu; và khi kho đã đầy thì nguồn xăng tạm mất giá trị, bên kia có cơ hội giành lại.

## 4. Hình theo vùng (ví dụ, chưa chốt)

Chỉ để hình dung luật ở phần 1: cùng một loại nhà, mỗi vùng một hình. Bối cảnh vùng 1 là đồ ăn trong nhà bị lấy mất, nên nhà ở vùng 1 là các nguồn thức ăn (I-072, I-473).

| Vùng | Nhà nhỏ | Nhà to | Nhà lớn |
|---|---|---|---|
| 1. Bí ẩn trong khu phố (trong nhà) | Bát thức ăn của thú cưng | Hũ đường, thùng gạo | Tủ lạnh |
| 2. Công viên và hồ | Gói bánh rơi trên ghế đá | Thùng rác công viên | Xe bán kem |
| 4. Vườn nhà ngoại ô | Luống rau | Cây ăn quả | Chuồng gà |
| 5. Đồng lúa | Bó lúa | Đống rơm | Kho thóc |
| 13. Bờ biển | Xô cá | Thuyền thúng | Sạp cá ở làng chài |

Nguồn xăng theo vùng (I-478): vùng 1 là can xăng, vùng 3 là cây xăng ở bến xe, vùng 5 là can dầu của máy cày, vùng 13 là thùng dầu của thuyền máy, vùng 16 (đồi cát) là mỏ dầu.

## 5. Loại công trình có thể thêm về sau

Chưa đưa vào bảng (nguồn xăng đã vào bảng ở phần 2, D-057). Mỗi loại gắn với luật mới của một vùng, đúng tinh thần "mỗi vùng dạy một điều mới". Theo D-055, loại nào đã có thì chức năng giống nhau ở mọi vùng.

| Loại | Làm gì | Hợp với | Ghi chú |
|---|---|---|---|
| Bãi đáp | Chỉ gọi quân bay | Vùng có nhiều quân bay | Nhà to đang gọi được mọi binh chủng; tách riêng thì bản đồ nhỏ dễ bị cứng (D-031: mỗi màn ít nhà). Chỉ nên thêm khi màn đủ rộng (I-476) |
| Bến | Gọi quân dưới nước, đặt sát nước | Vùng 6, bờ sông (thuỷ quân) | I-476 |
| Tháp canh | Mở rộng tầm nhìn cho phe giữ nó | Vùng 9, rừng tre (tầm nhìn, I-026) | I-476 |

## 6. So với game gốc

Số liệu đầy đủ ở trang [Tham khảo](../reference/README.md), phần 4.

| Điểm | Game gốc | Game mình |
|---|---|---|
| Đổi hình theo nơi | Phần 4: mỗi công trình bốn bản vẽ (thường, đổ nát, tuyết, sa mạc), chức năng giữ nguyên | Như vậy: đổi hình theo vùng (D-055) |
| Công trình khác nhau ở đâu | Mọi công trình cho tiền như nhau; khác nhau ở gọi quân gì, sửa quân gì | Khác nhau cả ở máu, tài nguyên, Thủ, gọi quân |
| Xăng | Không công trình nào cho xăng; mỗi quân có bình riêng, đứng trên nhà mình thì đổ đầy miễn phí | Gần giống: xe có lượng xăng riêng, đứng trên nhà phe mình thì được đổ lại. Khác: đổ ở nhà loại nào cũng được, nhưng lấy từ kho xăng chung của đội; kho có mức tối đa, nguồn xăng làm kho tăng nhanh hơn (D-060) |
| Tài nguyên thứ hai | Chỉ Game Boy Wars 3 có (vật liệu), lấy từ nhà máy; quân càng nặng càng tốn | Xăng giữ đúng vai đó: gọi quân máy móc tốn xăng, và xăng còn dùng để đổ cho xe. Chỉ có hai tài nguyên, không thêm loại thứ ba (D-062). Đề xuất quân càng nặng càng tốn xăng (I-479) |
| Công trình cho sức mạnh | Tháp liên lạc: mỗi tháp +10% sức đánh cho cả phe | Chưa có; để dành cho vùng sau (I-480), vì đơn vị đầu game chỉ dùng chỉ số gốc (D-052) |
| Công trình dùng một lần | Kho tên lửa: bộ binh phóng một lần, trừ 3 máu trong vòng 2 ô, không giết | Chưa có (I-481) |
| Công trình phải phá | Pháo đen, pha lê đen của phe trùm: 99 máu, không chiếm được | Chưa có; hợp với màn trùm (I-482) |

## 7. Câu hỏi còn mở

- Số sát thương của nhà phòng thủ.
