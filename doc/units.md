# Binh chủng

**Trạng thái: bản nháp của Claude, chưa chốt.** Viết ngày 2026-11-14 theo yêu cầu của chủ dự án: gom mọi thứ về quân vào một chỗ, gồm các binh chủng, vũ khí, khắc chế và thông số. Mọi con số ở đây là số khởi điểm để làm prototype; chúng nằm trong file cấu hình khi code và sẽ đổi sau khi chơi thử (D-032).

Những gì đã chốt mà file này dựa vào:

| Quyết định | Nội dung |
|---|---|
| D-035 | Binh chủng mô phỏng đời thực (bộ binh, giáp binh, không binh). Con vật chỉ là hình ảnh. Khắc chế là giữa các binh chủng |
| D-033 | Máu và số con là hai chỉ số riêng. Máu hết thì quân bị diệt; số con dùng khi chiếm nhà và giảm theo máu |
| D-034 | Sức đánh của đội giảm theo số con còn lại |
| D-026, D-027 | Chỉ bộ binh chiếm được nhà; mỗi lượt chiếm trừ máu nhà bằng số con của đội |
| D-019 | Né là xác suất cộng dồn, quân nào cũng có; hai chỉ số là tỷ lệ né và mức giảm sát thương |
| D-021 | Quân có máy móc tốn thêm xăng khi gọi; item cũng tốn xăng |
| D-014 | Không có bạo kích |

Phần còn lại là đề xuất. Số hiệu ý tưởng (I-xxx) trỏ về [ideas.md](ideas.md).

Bản xem bằng trình duyệt: [units.html](units.html), có thẻ cho từng binh chủng, bảng tô màu và phần "Thử một đòn" để tự tính. File này là nguồn số liệu: sửa số ở đây thì sửa cả units.html.

## 1. Một quân gồm những gì

Một quân trên bản đồ là **binh chủng + con vật** (I-333):

- **Binh chủng** quyết định mọi thứ về luật: chỉ số, vũ khí, lớp giáp, cách di chuyển, có chiếm nhà không, tốn xăng không.
- **Con vật** chỉ là hình ảnh và giọng điệu. Cùng một binh chủng khoác được nhiều con vật: phe mình mèo lái xe tăng, phe địch gián lái xe tăng. Thêm con vật mới không phải cân bằng lại gì.
- **Đang xét (I-361):** riêng với bộ binh, con vật có thêm đặc tính về di chuyển. Xem phần 12.

Binh chủng chia hai tầng, giống cách quân đội chia (I-340):

| Tầng | Câu hỏi nó trả lời | Các nhóm |
|---|---|---|
| Môi trường | Ai với tới ai, đi được đâu | Mặt đất, trên không. Dưới nước để sau |
| Binh chủng | Mạnh với ai, sợ ai | Bộ binh, giáp binh (xe), pháo binh, phòng không, không binh |

Khắc chế tính theo **vũ khí x lớp giáp** (I-344): mỗi binh chủng mang một vũ khí và có một lớp giáp. Bảng sát thương chỉ cần một ô cho mỗi cặp vũ khí và lớp giáp, không cần một ô cho mỗi cặp binh chủng. Thêm binh chủng mới chỉ việc chọn vũ khí và giáp cho nó. Người chơi cũng đoán được kết quả bằng lẽ thường: súng trường không xuyên được giáp xe tăng.

## 2. Các chỉ số của một binh chủng

| Chỉ số | Nghĩa | Ghi chú |
|---|---|---|
| Số con | Số con (hoặc số chiếc xe, máy bay) lúc đội đủ quân | Dùng khi chiếm nhà và để tính sức đánh (D-033, D-034) |
| Máu mỗi con | Máu của một con | Bộ binh đông con, ít máu mỗi con; xe và máy bay ít chiếc, nhiều máu mỗi chiếc (I-337) |
| Tổng máu | Số con x máu mỗi con | Hết là đội bị diệt |
| Lớp giáp | Một trong bốn lớp: không giáp, giáp nhẹ, giáp nặng, trên không | Quyết định đòn nào đánh đau |
| Vũ khí | Một vũ khí trong bảng ở phần 4 | Hai binh chủng dùng chung một vũ khí được (I-356) |
| Tầm đánh | Số ô tính từ quân tới mục tiêu | 1 là đánh gần; từ 2 trở lên là bắn xa |
| Bước đi | Số điểm di chuyển mỗi lượt | Mỗi ô tốn số điểm tuỳ địa hình và kiểu di chuyển |
| Kiểu di chuyển | Chân, bánh, xích, bay | Bảng ở phần 7 (I-353) |
| Giá | Lương thực, và xăng nếu là quân có máy móc | Xăng chỉ có từ phase 5 (I-196); trước đó bỏ qua cột xăng |
| Chiếm nhà | Có hoặc không | Chỉ bộ binh (D-026) |
| Tỷ lệ né gốc | Tỷ lệ né lúc đầu, cộng dồn mỗi lần bị đánh mà không né được (D-019) | Quân né cao thì các chỉ số khác thấp |
| Mức giảm khi né | Né được thì đòn giảm bao nhiêu phần trăm | |
| Đặc điểm | Luật riêng, ví dụ "bay không được che chắn" | Tối đa hai dòng, để người chơi nhớ được |

**Còn chỉ số công và thủ (câu hỏi I-323)?** Với cách tính vũ khí x giáp thì không cần hai con số riêng. "Công" chính là hàng của vũ khí trong bảng sát thương; "thủ" là lớp giáp cộng che chắn của ô đang đứng cộng né. Trang chi tiết binh chủng vẫn có thể vẽ hai thanh công và thủ cho dễ nhìn, nhưng chúng được tính ra từ bảng, không phải con số người làm game điền tay.

## 3. Danh sách binh chủng

Mười binh chủng nháp, chia theo nhóm. Con vật chỉ là gợi ý hình ảnh.

| # | Binh chủng | Nhóm | Con vật gợi ý | Vai trò một câu | Khi nào có |
|---|---|---|---|---|---|
| 1 | Bộ binh súng | Bộ binh | Kiến cầm súng | Rẻ, đông con, chiếm nhà nhanh nhất | Prototype |
| 2 | Bộ binh chống giáp | Bộ binh | Chó vác bazooka | Chậm, chiếm nhà, săn xe | Prototype |
| 3 | Xe tăng | Giáp binh | Mèo lái xe tăng, mèo ngồi robot hút bụi | Trâu, mạnh với bộ binh và xe nhẹ | Prototype |
| 4 | Máy bay | Không binh | Bồ câu lái máy bay | Đánh xe từ trên cao, không bị phản đòn | Prototype |
| 5 | Xe phòng không | Giáp binh (phòng không) | Nhím ngồi xe bắn gai (I-359) | Chuyên bắn máy bay, bắn bộ binh cũng tốt | Sau prototype |
| 6 | Xe trinh sát | Giáp binh | Mèo lái moto | Nhanh nhất mặt đất, né cao, dọn bộ binh | Sau prototype |
| 7 | Pháo binh | Pháo binh | Sóc ngồi máy bắn đá bắn hạt dẻ (I-341) | Bắn xa 2 đến 3 ô, giáp mỏng | Sau prototype |
| 8 | Bộ binh súng máy | Bộ binh | Bọ hung ôm súng máy (I-359) | Ít con hơn, đánh bộ binh mạnh hơn, chậm | Các vùng sau |
| 9 | Bộ binh phòng không | Bộ binh | Ếch vác pháo hoa cầm tay (I-348, I-359) | Chỉ bắn được quân bay, ở mức yếu | Các vùng sau |
| 10 | Bộ binh súng cối | Bộ binh (bắn xa) | Chuột hamster với ống nhựa bắn hạt đậu (I-348, I-359) | Bắn vòng cầu tầm 2 vào bộ binh | Các vùng sau |

Để dành, chưa có số:

| Binh chủng | Con vật gợi ý | Ý chính |
|---|---|---|
| Công binh (I-342) | Hải ly | Sửa cầu, dựng chướng ngại, gỡ bẫy |
| Bộ binh cơ giới (I-342) | Kiến ngồi xe đồ chơi | Bộ binh ngồi xe: vừa nhanh vừa chiếm được nhà |
| Trực thăng (I-355) | Chuồn chuồn | Quân bay thấp: đánh được cả bộ binh và xe; bộ binh súng bắn tới được ở mức yếu |
| Thuỷ binh | Vịt lái xuồng (I-339) | Câu hỏi mở của chủ dự án; cần map có nước |

Bốn binh chủng của prototype giữ nguyên bốn con vật cũ của vùng 1 (I-338). Chúng đủ để thử hai vòng khắc chế: bộ binh súng thắng chống giáp, chống giáp thắng xe tăng, xe tăng thắng bộ binh súng; và máy bay thắng xe tăng.

## 4. Vũ khí

Mười binh chủng dùng chín vũ khí. Xe trinh sát dùng chung súng máy với bộ binh súng máy (I-356).

| Vũ khí | Ngoài đời | Hình ảnh trong game | Ai mang | Tầm |
|---|---|---|---|---|
| Súng trường | Súng trường bộ binh | Súng đồ chơi | Bộ binh súng | 1 |
| Súng máy | Súng máy | Súng bắn nước liên thanh | Bộ binh súng máy, xe trinh sát | 1 |
| Bazooka | Súng chống tăng, tên lửa chống tăng vác vai | Ống bazooka bằng ống nước | Bộ binh chống giáp | 1 |
| Tên lửa vác vai | Tên lửa phòng không vác vai | Pháo hoa cầm tay (I-348) | Bộ binh phòng không | 1 |
| Súng cối | Súng cối, bắn vòng cầu | Ống nhựa bắn hạt đậu (I-348) | Bộ binh súng cối | 2 |
| Pháo xe tăng | Pháo xe tăng | Pháo trên robot hút bụi | Xe tăng | 1 |
| Pháo phòng không | Pháo và tên lửa phòng không trên xe | Gai nhím bắn lên trời | Xe phòng không | 1 |
| Máy bắn đá | Pháo binh | Máy bắn đá bắn hạt dẻ | Pháo binh | 2 đến 3 |
| Bom | Bom và tên lửa của máy bay cường kích | Thả bóng nước, thả trứng | Máy bay | 1 |

### Bảng sát thương: vũ khí x lớp giáp (I-350)

Số máu mục tiêu mất khi bên đánh còn đủ quân, đứng trên ô không có che chắn và không bị né. Dấu gạch là không đánh tới.

| Vũ khí | Không giáp | Giáp nhẹ | Giáp nặng | Trên không |
|---|---|---|---|---|
| Súng trường | 110 | 30 | 5 | – |
| Súng máy | 150 | 50 | 10 | 30 |
| Bazooka | 60 | 160 | 150 | – |
| Tên lửa vác vai | – | – | – | 90 |
| Súng cối | 120 | 60 | 20 | – |
| Pháo xe tăng | 150 | 170 | 110 | – |
| Pháo phòng không | 160 | 70 | 20 | 240 |
| Máy bắn đá | 150 | 130 | 90 | – |
| Bom | 120 | 150 | 140 | – |

Ba mức khả năng của chủ dự án (I-170) đọc trên bảng này như sau (I-346):

| Mức | Khoảng số | Ví dụ |
|---|---|---|
| Không làm được | – hoặc dưới 15 | Súng trường bắn xe tăng: 5 |
| Yếu | 15 đến 100 | Tên lửa vác vai bắn máy bay: 90; súng máy bắn máy bay: 30 |
| Mạnh | trên 100 | Pháo phòng không bắn máy bay: 240; bazooka bắn xe tăng: 150 |

Bộ binh khắc chế ở mức yếu, quân chuyên dụng ở mức mạnh. Nếu bộ binh nào cũng bắn máy bay mạnh thì không ai gọi máy bay nữa.

## 5. Thông số từng binh chủng

| Binh chủng | Số con | Máu mỗi con | Tổng máu | Lớp giáp | Vũ khí | Tầm | Bước | Kiểu đi | Lương thực | Xăng | Chiếm nhà | Né gốc | Giảm khi né |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bộ binh súng | 30 | 10 | 300 | Không giáp | Súng trường | 1 | 3 | Chân | 1 | 0 | Có | 2% | 50% |
| Bộ binh chống giáp | 15 | 20 | 300 | Không giáp | Bazooka | 1 | 2 | Chân | 2 | 0 | Có | 1% | 50% |
| Xe tăng | 3 | 120 | 360 | Giáp nặng | Pháo xe tăng | 1 | 4 | Xích | 5 | 2 | Không | 1% | 30% |
| Máy bay | 3 | 100 | 300 | Trên không | Bom | 1 | 6 | Bay | 6 | 3 | Không | 5% | 60% |
| Xe phòng không | 3 | 90 | 270 | Giáp nhẹ | Pháo phòng không | 1 | 4 | Xích | 4 | 1 | Không | 2% | 40% |
| Xe trinh sát | 4 | 60 | 240 | Giáp nhẹ | Súng máy | 1 | 6 | Bánh | 3 | 1 | Không | 10% | 50% |
| Pháo binh | 3 | 80 | 240 | Giáp nhẹ | Máy bắn đá | 2 đến 3 | 3 | Xích | 4 | 1 | Không | 1% | 40% |
| Bộ binh súng máy | 20 | 15 | 300 | Không giáp | Súng máy | 1 | 2 | Chân | 2 | 0 | Có | 1% | 50% |
| Bộ binh phòng không | 15 | 20 | 300 | Không giáp | Tên lửa vác vai | 1 | 3 | Chân | 2 | 0 | Có | 2% | 50% |
| Bộ binh súng cối | 15 | 20 | 300 | Không giáp | Súng cối | 2 | 2 | Chân | 2 | 0 | Có | 2% | 50% |

Cách đặt số (I-357):

- **Tổng máu giữ quanh 240 đến 360** để các con số trong bảng sát thương so được với nhau bằng mắt. Khác biệt giữa các binh chủng nằm ở số con, lớp giáp và vũ khí, không nằm ở tổng máu.
- **Bộ binh đông con thì chiếm nhà nhanh.** Bộ binh súng 30 con chiếm nhà nhỏ 45 máu (I-327) mất 2 lượt; bộ binh chống giáp 15 con mất 3 lượt. Đây là lý do vẫn cần gọi bộ binh súng dù nó yếu.
- **Giá** theo thang nhỏ hiện tại (quân rẻ nhất giá 1, nhà cho 1 đến 3 lương thực mỗi lượt). Nếu nhân nền kinh tế lên 10 lần (I-281) thì nhân mọi giá lên 10.
- **Né:** xe trinh sát né cao nhất (10%) nên giáp nhẹ và đánh xe yếu. Theo bảng của D-019, tỷ lệ gốc 10% cho tỷ lệ né thực tế khoảng 27%; gốc 1% đến 2% gần như không ai thấy né.

Đặc điểm riêng, tối đa hai dòng mỗi binh chủng:

| Binh chủng | Đặc điểm |
|---|---|
| Bộ binh súng | Chiếm nhà nhanh nhất vì đông con nhất |
| Bộ binh chống giáp | Chiếm nhà. Chậm |
| Xe tăng | Giáp nặng: súng trường gần như không làm gì được |
| Máy bay | Bay qua mọi ô trừ gầm tủ và lỗ tường. Không được che chắn của địa hình (I-352). Không đánh được quân bay khác |
| Xe phòng không | Bắn máy bay mạnh nhất game |
| Xe trinh sát | Nhanh nhất mặt đất, né cao nhất |
| Pháo binh | Bắn xa: không phản đòn, không bị phản đòn. Không vừa đi vừa bắn trong một lượt (I-354). Không đánh được quân đứng sát |
| Bộ binh súng máy | Chiếm nhà. Bắn được máy bay ở mức yếu |
| Bộ binh phòng không | Chiếm nhà. Chỉ bắn được quân bay |
| Bộ binh súng cối | Chiếm nhà. Bắn xa tầm 2, luật như pháo binh nhưng yếu hơn |

## 6. Tính sát thương

Các bước (I-351), theo thứ tự:

1. **Lấy số gốc** trong bảng vũ khí x lớp giáp.
2. **Nhân theo số con còn lại** của bên đánh: x số con còn / số con lúc đủ (D-034, I-330).
3. **Trừ che chắn** của ô bên bị đánh đang đứng: mỗi điểm che chắn giảm 10%. Quân bay không được che chắn (I-352).
4. **Né:** bên bị đánh tung tỷ lệ né hiện tại (D-019). Né được thì giảm thêm theo mức giảm khi né, và tỷ lệ về lại gốc; không né được thì tỷ lệ cộng thêm một lần tỷ lệ gốc.
5. **Làm tròn** tới số nguyên gần nhất. Trừ vào tổng máu.
6. **Tính lại số con:** máu còn chia máu mỗi con, làm tròn lên (I-325). Còn 165 máu với 10 máu mỗi con thì là 17 con.
7. **Phản đòn:** nếu cả hai đều đánh gần (tầm 1), bên bị đánh còn sống và vũ khí của nó với tới bên đánh, nó đánh lại theo đúng các bước trên với số con vừa bị giảm.

Phần xem trước khi xác nhận đòn hiện hai kết quả: "không né" và "nếu né được", kèm tỷ lệ né hiện tại của mục tiêu.

### Ví dụ 1: xe tăng đánh kiến cầm súng

Xe tăng đủ 3 chiếc đánh đội bộ binh súng 30 con đứng trên thảm (che chắn 1). Kiến không né được.

| Bước | Tính | Kết quả |
|---|---|---|
| Số gốc | Pháo xe tăng vào không giáp | 150 |
| Số con bên đánh | 3 / 3 | 150 |
| Che chắn | 150 x 0,9 | 135 |
| Kiến còn | 300 − 135 | 165 máu, 17 con |
| Phản đòn | Súng trường vào giáp nặng: 5 x 17 / 30 | 3 |
| Xe tăng còn | 360 − 3 | 357 máu, 3 chiếc |

Kiến mất gần nửa đội và gần như không làm xước xe tăng. Muốn hạ xe tăng phải gọi chó vác bazooka hoặc máy bay.

### Ví dụ 2: chó vác bazooka đánh xe tăng

Đội bộ binh chống giáp đủ 15 con đánh xe tăng đủ 3 chiếc đứng trên sàn. Không ai né.

| Bước | Kết quả |
|---|---|
| Bazooka vào giáp nặng | 150 |
| Xe tăng còn | 210 máu, 2 chiếc |
| Phản đòn: pháo xe tăng vào không giáp, 150 x 2 / 3 | 100 |
| Chó còn | 200 máu, 10 con |

Đội chó giá 2 đổi được hơn 40% máu của xe tăng giá 5. Nếu xe tăng đánh trước thì kết quả ngược lại: chó mất 150 máu, còn 8 con, phản lại chỉ 80. Ai đánh trước rất lợi (I-331).

### Kết quả một lần đánh giữa bốn quân prototype

Bên đánh và bên bị đánh đều đủ quân, đứng trên sàn, không ai né. Cột cuối là máu còn lại của cả hai sau đòn và đòn phản.

| Bên đánh | Bên bị đánh | Gây ra | Phản lại | Bên đánh còn | Bên bị đánh còn |
|---|---|---|---|---|---|
| Bộ binh súng | Bộ binh súng | 110 | 70 | 230 (23 con) | 190 (19 con) |
| Bộ binh súng | Bộ binh chống giáp | 110 | 40 | 260 (26 con) | 190 (10 con) |
| Bộ binh súng | Xe tăng | 5 | 150 | 150 (15 con) | 355 (3 chiếc) |
| Bộ binh chống giáp | Bộ binh súng | 60 | 88 | 212 (11 con) | 240 (24 con) |
| Bộ binh chống giáp | Xe tăng | 150 | 100 | 200 (10 con) | 210 (2 chiếc) |
| Xe tăng | Bộ binh súng | 150 | 3 | 357 (3 chiếc) | 150 (15 con) |
| Xe tăng | Bộ binh chống giáp | 150 | 80 | 280 (3 chiếc) | 150 (8 con) |
| Xe tăng | Xe tăng | 110 | 110 | 250 (3 chiếc) | 250 (3 chiếc) |
| Máy bay | Bộ binh súng | 120 | 0 | 300 (3 chiếc) | 180 (18 con) |
| Máy bay | Bộ binh chống giáp | 120 | 0 | 300 (3 chiếc) | 180 (9 con) |
| Máy bay | Xe tăng | 140 | 0 | 300 (3 chiếc) | 220 (2 chiếc) |

Không ai trong bốn quân prototype bắn được máy bay. Ở prototype đó là chủ ý để thử máy bay mạnh cỡ nào; nếu máy bay quá mạnh thì thêm xe phòng không sớm hơn.

## 7. Di chuyển và địa hình

Bốn kiểu di chuyển (I-353), thay cho phần di chuyển trong bảng khả năng theo loài (I-192). Số trong ô là số bước tốn để vào ô đó; dấu gạch là không vào được. Địa hình lấy theo bản nháp trong nhà (I-160).

| Ô | Chân | Bánh | Xích | Bay | Che chắn |
|---|---|---|---|---|---|
| Sàn | 1 | 1 | 1 | 1 | 0 |
| Thảm | 1 | 2 | 1 | 1 | 1 |
| Gầm tủ, gầm ghế | 2 | – | – | – | 2 |
| Đồ đạc (bàn, tủ) | 3 | – | – | 1 | 2 |
| Nhà (cứ điểm) | 1 | 1 | 1 | 1 | Theo bảng nhà, 1 đến 4 |
| Lỗ tường | 1 | – | – | – | 0 |
| Nước (vũng nước, chậu, bồn tắm) | 3 | – | – | 1 | 0 |

Đọc bảng:

- **Bộ binh** đi được mọi chỗ, kể cả leo đồ đạc (chậm) và chui gầm tủ. Gầm tủ là chỗ bộ binh trốn xe và máy bay.
- **Xe bánh** nhanh trên sàn nhưng sa lầy trên thảm. **Xe xích** đi thảm bình thường nhưng không leo được gì.
- **Quân bay** bay qua đồ đạc nhưng không chui gầm được, và không được che chắn.
- **Nước** (I-365): bộ binh thường lội được nhưng tốn 3, tức mỗi lượt qua được đúng một ô; xe không vào được. Con vật có đặc tính bơi thì khác, xem phần 12.
- So với bản nháp cũ: trước đây chỉ mèo leo được đồ đạc. Sau D-035 leo trèo là việc của kiểu di chuyển, không của loài.

## 8. Khắc chế

### Bảng kết quả: ai đánh ai mất bao nhiêu phần trăm máu

Tính từ bảng vũ khí x lớp giáp và tổng máu ở phần 5. Bên đánh đủ quân, mục tiêu đứng trên sàn, không né. Hàng là bên đánh, cột là bên bị đánh.

| Đánh \ Bị đánh | BB súng | BB súng máy | BB chống giáp | BB phòng không | BB súng cối | Xe trinh sát | Xe tăng | Xe phòng không | Pháo binh | Máy bay |
|---|---|---|---|---|---|---|---|---|---|---|
| **BB súng** | 37% | 37% | 37% | 37% | 37% | 13% | 1% | 11% | 13% | – |
| **BB súng máy** | 50% | 50% | 50% | 50% | 50% | 21% | 3% | 19% | 21% | 10% |
| **BB chống giáp** | 20% | 20% | 20% | 20% | 20% | 67% | 42% | 59% | 67% | – |
| **BB phòng không** | – | – | – | – | – | – | – | – | – | 30% |
| **BB súng cối** | 40% | 40% | 40% | 40% | 40% | 25% | 6% | 22% | 25% | – |
| **Xe trinh sát** | 50% | 50% | 50% | 50% | 50% | 21% | 3% | 19% | 21% | 10% |
| **Xe tăng** | 50% | 50% | 50% | 50% | 50% | 71% | 31% | 63% | 71% | – |
| **Xe phòng không** | 53% | 53% | 53% | 53% | 53% | 29% | 6% | 26% | 29% | 80% |
| **Pháo binh** | 50% | 50% | 50% | 50% | 50% | 54% | 25% | 48% | 54% | – |
| **Máy bay** | 40% | 40% | 40% | 40% | 40% | 63% | 39% | 56% | 63% | – |

BB là bộ binh. Bảng này là thứ tab Khắc chế ở trang chi tiết binh chủng lấy ra để hiện (I-318).

### Mạnh với ai, sợ ai

| Binh chủng | Mạnh với | Sợ |
|---|---|---|
| Bộ binh súng | Bộ binh chống giáp: đánh mất 37%, chỉ bị phản 13% | Mọi loại xe, máy bay |
| Bộ binh chống giáp | Mọi loại xe: 42% đến 67% | Bộ binh súng, súng máy, máy bay |
| Xe tăng | Bộ binh súng (50%, gần như không bị phản), xe nhẹ (63% đến 71%) | Bộ binh chống giáp, máy bay |
| Máy bay | Mọi xe, không bị phản đòn | Xe phòng không (80%), bộ binh phòng không |
| Xe phòng không | Máy bay (80%), bộ binh (53%) | Xe tăng, bộ binh chống giáp, pháo binh |
| Xe trinh sát | Bộ binh (50%), và nhanh nên chặn đường, đuổi pháo | Xe tăng, bộ binh chống giáp, máy bay |
| Pháo binh | Mọi quân mặt đất từ xa, không bị phản | Bất cứ thứ gì áp sát được: xe trinh sát, xe tăng, máy bay |
| Bộ binh súng máy | Bộ binh (50%) | Mọi loại xe, máy bay |
| Bộ binh phòng không | Máy bay, ở mức yếu (30%) | Mọi quân mặt đất, vì không bắn được ai |
| Bộ binh súng cối | Bộ binh từ xa (40%) | Xe trinh sát, máy bay |

### Các vòng khắc chế chính

- **Vòng bộ binh và xe:** bộ binh súng thắng bộ binh chống giáp, bộ binh chống giáp thắng xe tăng, xe tăng thắng bộ binh súng.
- **Vòng trên không:** máy bay thắng xe tăng, xe phòng không thắng máy bay, xe tăng thắng xe phòng không.
- **Vòng bắn xa:** pháo binh thắng mọi quân đứng yên ở xa, xe trinh sát và máy bay lao tới hạ pháo binh.

Không binh chủng nào thắng tất cả; mỗi loại có một khắc tinh rõ ràng (I-335).

Một chỗ cần thử: máy bay đánh trước xe phòng không thì sau đòn và đòn phản máy bay còn 140 máu, xe phòng không còn 120. Máy bay chỉ lời trong một đòn; tới lượt sau xe phòng không bắn lại 160 và hạ máy bay. Nếu chơi thử thấy máy bay vẫn quá mạnh thì giảm bom vào giáp nhẹ.

## 9. Vũ khí làm item (phase 5)

Theo ý item của chủ dự án (I-171) và I-347: trong trận, mua cho một đội một món vũ khí để nó làm được việc vốn không làm được. Item tốn xăng (D-021). Mỗi quân một ô item (I-195). Số nháp (I-358):

| Item | Vũ khí ngoài đời | Tác dụng | Lần dùng | Xăng |
|---|---|---|---|---|
| Pháo hoa cầm tay | Tên lửa phòng không vác vai | Đội bộ binh bắn được quân bay như bộ binh phòng không | 2 | 1 |
| Trứng thối | Lựu đạn | Đòn kế tiếp bỏ qua che chắn của nhà mà mục tiêu đang đứng | 1 | 1 |
| Bẫy chuột | Mìn | Đặt ở một ô kề; quân mặt đất của địch đi vào thì dừng lại và mất 60 máu. Địch không thấy bẫy | 1 | 1 |

Hiệp đồng binh chủng (I-349) để dành: chỉ xét nếu chơi thử thấy người chơi hay cho từng quân đi lẻ.

## 10. Hồi máu trên nhà theo thang mới

D-029 nói mỗi máu hồi tốn 10% giá quân. Thang cũ là đội 10 máu, nên "2 máu" là 2/10 đội. Thang mới là đội 300 máu, nên luật cần đổi đơn vị (I-327). Đề xuất (I-360): hồi theo phần mười tổng máu.

- Mỗi đầu lượt, quân đứng trên nhà phe mình hồi tối đa 2 phần mười tổng máu (nhà cứu thương 4 phần mười).
- Mỗi phần mười tốn 10% giá quân. Đây đúng là D-029 đổi sang thang mới.
- Ví dụ: xe tăng 360 máu giá 5 còn 210 máu, đứng trên nhà thường: hồi 72 máu lên 282, tốn 1 lương thực.
- Với giá theo thang nhỏ, 10% của giá 1 không ra số nguyên. Muốn tính gọn phải nhân nền kinh tế lên 10 lần (I-281).

## 11. Còn bỏ ngỏ

| Câu hỏi | Liên quan |
|---|---|
| Có thuỷ binh không, map nào có nước | I-169, I-339 |
| Có tách trực thăng khỏi máy bay không | I-355 |
| Số con làm tròn lên hay theo cách khác | I-325 |
| Máu của nhà theo thang mới | I-327 |
| Có nhân nền kinh tế lên 10 lần không | I-281, I-360 |
| Con vật nào cho xe phòng không và các binh chủng mới | I-359 |
| Tab Cường hoá cộng vào chỉ số nào, có trần không | I-185, I-201 |
| Phe địch dùng binh chủng nào | I-142, I-143 |
| Có thêm đặc tính con vật cho bộ binh không; bản gọn hay bản rộng | I-361, I-362 |
| Chọn con vật trước trận hay mỗi cặp con vật + vũ khí là một quân riêng | I-366 |

## 12. Đặc tính con vật cho bộ binh (đang xét)

Ý của chủ dự án (I-361): thêm đặc tính của con vật, chỉ cho bộ binh. Ví dụ rùa làm bộ binh: trên cạn mỗi lượt đi 2 ô, xuống nước đi 4 ô.

### Vì sao chỉ bộ binh là hợp lý

Lính đi bộ thì cơ thể quyết định đi nhanh hay chậm, bơi hay leo. Lính ngồi trong xe tăng thì xe quyết định, con vật chỉ là người lái. Nên giới hạn ở bộ binh vừa hợp lẽ thường vừa giữ cho phần xe và máy bay gọn.

### Quy tắc đề xuất

1. **Đặc tính không đụng vào chiến đấu** (I-362). Vũ khí, lớp giáp, bảng sát thương giữ nguyên theo binh chủng. Rùa cầm bazooka đánh xe tăng y như chó cầm bazooka. Bảng khắc chế ở phần 8 không phải sửa.
2. **Đặc tính là một hàng bước tốn riêng** (I-363), thay hàng "Chân" ở phần 7. Không cần luật mới.
3. **Con nào cũng có đánh đổi** (I-364). Không con nào hơn hẳn con khác ở mọi map.
4. **Bản gọn trước:** con vật chỉ đổi di chuyển. **Bản rộng để sau:** con vật đổi thêm số con x máu mỗi con, tức đổi tốc độ chiếm nhà. Mình khuyên bản gọn, vì bản rộng làm nhoè vai trò "bộ binh súng chiếm nhà nhanh nhất".

### Ví dụ của chủ dự án viết thành số

Rùa có 4 bước. Ô cạn tốn 2, ô nước tốn 1.

| Đường đi trong một lượt | Bước tốn | Đi được |
|---|---|---|
| Toàn trên cạn | 2 + 2 | 2 ô |
| Toàn dưới nước | 1 + 1 + 1 + 1 | 4 ô |
| 1 ô cạn rồi xuống nước | 2 + 1 + 1 | 3 ô |

Đường lẫn cạn và nước tự tính được, không cần luật riêng. Khi chọn quân, các ô đi tới được sáng lên, nên người chơi không phải tự nhẩm.

### Bảng đặc tính nháp (I-367)

Số trong ô là bước tốn; dấu gạch là không vào được. Hàng đầu là bộ binh không có đặc tính, để so.

| Con vật | Bước | Sàn | Thảm | Gầm tủ | Đồ đạc | Nước | Giỏi | Đánh đổi |
|---|---|---|---|---|---|---|---|---|
| Mặc định | 3 | 1 | 1 | 2 | 3 | 3 | – | – |
| Kiến | 3 | 1 | 1 | 1 | 2 | – | Chui gầm, leo đồ đạc dễ | Không xuống nước |
| Rùa | 4 | 2 | 2 | 2 | – | 1 | Bơi: 4 ô dưới nước | Chậm trên cạn, không leo |
| Chó | 4 | 1 | 1 | 3 | – | 2 | Chạy: 4 ô trên sàn | Không leo, chui gầm khó |
| Mèo | 3 | 1 | 1 | 2 | 1 | – | Leo: đồ đạc như sàn | Không xuống nước |
| Gián (phe địch) | 3 | 1 | 1 | 1 | 2 | 3 | Đứng ở lỗ tường thì sang lỗ tường khác tốn 1 bước (I-141) | Chỉ phe địch có |

Bộ binh chống giáp và bộ binh súng máy có 2 bước thay vì 3 (phần 5). Khi ghép, giữ nguyên hàng bước tốn của con vật và trừ đi 1 bước, ví dụ rùa cầm bazooka có 3 bước.

### Chọn con vật thế nào (I-366)

| Cách | Luật | Nhận xét |
|---|---|---|
| Chọn trước trận, mình khuyên | Trước trận, mỗi binh chủng bộ binh chọn con vật đảm nhận, ví dụ map nhiều nước thì bộ binh súng là rùa. Trong trận, menu gọi quân giữ nguyên | Thêm một quyết định đáng cân nhắc trước trận theo map, không thêm chạm nào trong trận |
| Mỗi cặp là một quân | Kiến cầm súng, rùa cầm súng, rùa cầm bazooka, ... là các quân riêng | Dễ làm, nhưng danh sách phình ra: 5 con vật x 5 vũ khí là 25 quân |

### Cần để ý

- **Map phải có đất cho đặc tính** (I-369). Map không có nước thì rùa chỉ là bộ binh chậm. Vùng nào mở con vật nào thì map của vùng đó nên có nhiều loại ô hợp với nó.
- **Hiện đặc tính rõ:** một biểu tượng nhỏ trên quân (sóng nước cho rùa) và một dòng "Giỏi / Đánh đổi" ở trang chi tiết.
- **Để dành (I-368):** đặc tính chiến đấu gắn với địa hình, ví dụ rùa đứng trong nước được thêm 2 điểm che chắn. Chỉ xét sau khi thử đặc tính di chuyển.
- **Chạm tới D-035:** D-035 nói con vật chỉ là hình ảnh. Nếu chốt ý này thì cần một quyết định mới: với bộ binh, con vật có thêm đặc tính di chuyển, khắc chế vẫn giữa các binh chủng.
