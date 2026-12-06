# Binh chủng

**Trạng thái: bản nháp, chưa chốt.** Viết ngày 2026-11-14 để gom mọi thứ về quân vào một chỗ, gồm các binh chủng, vũ khí, khắc chế và thông số. Mọi con số ở đây là số khởi điểm để làm prototype; chúng nằm trong file cấu hình khi code và sẽ đổi sau khi chơi thử (D-032).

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

Phần còn lại là đề xuất. Số hiệu ý tưởng (I-xxx) trỏ về [../ideas.md](../ideas.md).

Bản xem bằng trình duyệt: [units.html](../html/units.html), có thẻ cho từng binh chủng, bảng tô màu và phần "Thử một đòn" để tự tính. File này là nguồn số liệu: sửa số ở đây thì sửa cả units.html. units.html sinh bằng `node tools/gen-units-html.js`; phần 1 đến 12 của nó viết sẵn trong script đó nên phải sửa cả script, phần 13 lấy từ `tools/units-fauna.js` (chạy `node tools/gen-units-fauna-md.js` để viết lại phần 13 của file này).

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

**Chỉ số đợt đầu (2026-11-15):** năm binh chủng của phe trong nhà và phe ngoài vườn có bộ chỉ số riêng, gồm Công và Thủ của từng binh chủng, ở [chi-so-dot-dau.md](chi-so-dot-dau.md). Với đợt đầu, file đó thay cho phần 5 đến 8 của file này.

**Loạt gợi ý về chỉ số (I-394 đến I-418).** Bốn cách làm công và thủ, các chỉ số có thể thêm, cách đặt con số và cách hiện cho người chơi nằm ở [brainstorm.html](../html/brainstorm.html), chủ đề 15. Chưa ý nào được chốt, nên bảng thông số ở phần 5 chưa đổi theo các gợi ý đó.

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
| 10 | Bộ binh súng cối | Bộ binh (bắn xa) | Hamster với ống nhựa bắn hạt đậu (I-348, I-359) | Bắn vòng cầu tầm 2 vào bộ binh | Các vùng sau |

Để dành, chưa có số:

| Binh chủng | Con vật gợi ý | Ý chính |
|---|---|---|
| Công binh (I-342) | Hải ly | Sửa cầu, dựng chướng ngại, gỡ bẫy |
| Bộ binh cơ giới (I-342) | Kiến ngồi xe đồ chơi | Bộ binh ngồi xe: vừa nhanh vừa chiếm được nhà |
| Trực thăng (I-355) | Chuồn chuồn | Quân bay thấp: đánh được cả bộ binh và xe; bộ binh súng bắn tới được ở mức yếu |
| Thuỷ binh | Vịt lái xuồng (I-339) | Câu hỏi mở; cần map có nước |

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
| Pháo phòng không | Pháo và tên lửa phòng không trên xe | Giàn pháo hoa trên xe đẩy (I-378) | Xe phòng không | 1 |
| Máy bắn đá | Pháo binh | Máy bắn đá làm từ cái muỗng và dây thun (I-378) | Pháo binh | 2 đến 3 |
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

Ba mức khả năng (I-170) đọc trên bảng này như sau (I-346):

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
- **Bộ binh đông con thì chiếm nhà nhanh.** Bộ binh súng 30 con chiếm nhà nhỏ 35 máu (D-202) mất 2 lượt; bộ binh chống giáp 15 con mất 3 lượt. Đây là lý do vẫn cần gọi bộ binh súng dù nó yếu.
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
| Gầm tủ, gầm ghế | 2 | – | – | bay qua (1), không đáp | 2 |
| Đồ đạc (bàn, tủ) | 2 | – | – | 1 | 2 |
| Nhà (cứ điểm) | 1 | 1 | 1 | 1 | Theo bảng nhà, 1 đến 4 |
| Lỗ tường | 1 | – | – | – | 0 |
| Nước (vũng nước, chậu, bồn tắm) | 2 | – | – | 1 | 0 |

Đọc bảng:

- **Bộ binh** đi được mọi chỗ, kể cả leo đồ đạc (chậm) và chui gầm tủ. Gầm tủ là chỗ bộ binh trốn xe và máy bay.
- **Xe bánh** nhanh trên sàn nhưng sa lầy trên thảm. **Xe xích** đi thảm bình thường nhưng không leo được gì.
- **Quân bay** bay qua đồ đạc. Gầm thì bay ngang qua được (qua mặt bàn, tốn 1) nhưng không đáp xuống đứng trong gầm (D-164). Quân bay không được che chắn.
- **Nước** (I-365): bộ binh thường lội được, tốn 2 như đồ đạc (D-162, giống núi và sông với bộ binh ở game gốc; trước là 3); xe không vào được. Lội chậm (D-227): bước xuống nước là dừng, đang đứng dưới nước thì mỗi lượt chỉ đi 1 ô. Con vật có đặc tính bơi thì khác, xem phần 12.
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

Theo ý item (I-171) và I-347: trong trận, mua cho một đội một món vũ khí để nó làm được việc vốn không làm được. Item tốn xăng (D-021). Mỗi quân một ô item (I-195). Số nháp (I-358):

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
| Bầy có nhiều loài cùng làm một binh chủng bộ binh thì loài nào ra trận | I-387, D-037 |
| Công và thủ làm theo cách nào; có thêm chỉ số nào không | I-323, I-394 đến I-406 |

## 12. Đặc tính con vật cho bộ binh (đang xét)

Ý tưởng (I-361): thêm đặc tính của con vật, chỉ cho bộ binh. Ví dụ rùa làm bộ binh: trên cạn mỗi lượt đi 2 ô, xuống nước đi 4 ô.

### Vì sao chỉ bộ binh là hợp lý

Lính đi bộ thì cơ thể quyết định đi nhanh hay chậm, bơi hay leo. Lính ngồi trong xe tăng thì xe quyết định, con vật chỉ là người lái. Nên giới hạn ở bộ binh vừa hợp lẽ thường vừa giữ cho phần xe và máy bay gọn.

### Quy tắc đề xuất

1. **Đặc tính không đụng vào chiến đấu** (I-362). Vũ khí, lớp giáp, bảng sát thương giữ nguyên theo binh chủng. Rùa cầm bazooka đánh xe tăng y như chó cầm bazooka. Bảng khắc chế ở phần 8 không phải sửa.
2. **Đặc tính là một hàng bước tốn riêng** (I-363), thay hàng "Chân" ở phần 7. Không cần luật mới.
3. **Con nào cũng có đánh đổi** (I-364). Không con nào hơn hẳn con khác ở mọi map.
4. **Bản gọn trước:** con vật chỉ đổi di chuyển. **Bản rộng để sau:** con vật đổi thêm số con x máu mỗi con, tức đổi tốc độ chiếm nhà. Nên làm bản gọn, vì bản rộng làm nhoè vai trò "bộ binh súng chiếm nhà nhanh nhất".

### Ví dụ rùa viết thành số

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
| Mèo (không dùng, D-037) | 3 | 1 | 1 | 2 | 1 | – | Leo: đồ đạc như sàn | Không xuống nước |
| Gián (phe địch) | 3 | 1 | 1 | 1 | 2 | 3 | Đứng ở lỗ tường thì sang lỗ tường khác tốn 1 bước (I-141) | Chỉ phe địch có |

Bộ binh chống giáp, bộ binh súng máy và bộ binh súng cối có 2 bước thay vì 3 (phần 5). Khi ghép, giữ nguyên hàng bước tốn của con vật và trừ đi 1 bước, ví dụ rùa cầm bazooka có 3 bước.

Mèo chỉ làm xe trinh sát và xe tăng (D-037) nên hàng mèo không dùng tới. Gợi ý chuyển đặc tính leo sang các loài vốn biết leo: thạch sùng, nhện, tắc kè hoa, khỉ (I-388).

### Loài nào làm bộ binh (D-037)

Đã chốt: bầy mình không chọn con vật cho bộ binh trước trận. Mỗi loài giữ cố định binh chủng của nó ở mọi nơi (I-372): kiến luôn là bộ binh súng và bộ binh phòng không, chó luôn là bộ binh chống giáp và xe phòng không, mèo luôn là xe trinh sát và xe tăng. Hai cách của I-366 (chọn con vật trước trận, mỗi cặp con vật và vũ khí là một quân riêng) đã loại.

Hệ quả:

- **Chỉ loài có binh chủng bộ binh mới cần đặc tính.** Mèo không bao giờ làm bộ binh nên hàng mèo ở bảng trên không dùng tới (I-388).
- **Đặc tính thành công cụ của người làm màn, không còn là lựa chọn của người chơi.** Map nhiều nước mà quân mình có rùa thì người chơi tận dụng được, nhưng không tự đổi kiến thành rùa được.

### Còn bỏ ngỏ: loài nào ra trận (I-387)

Bầy có nhiều loài cùng làm một binh chủng bộ binh thì loài nào ra trận? Cuối game bầy có 26 cặp loài và binh chủng bộ binh: bộ binh súng có kiến và chim sẻ; súng máy, chống giáp, phòng không, súng cối mỗi binh chủng 6 loài.

| Cách | Luật | Nhận xét |
|---|---|---|
| Màn chơi quyết định, nên chọn | Cấu hình của mỗi màn ghi loài nào đảm nhận từng binh chủng. Mặc định là loài bầy nhà (kiến, vẹt, chó, hamster); loài vừa gia nhập được đưa vào các màn sau đó, trên map hợp với đặc tính của nó | Không thêm màn hình chọn nào. Loài mới gia nhập có đất dụng võ (I-369) |
| Loài mới thay hẳn loài cũ | Chim sẻ gia nhập thì từ đó bộ binh súng là chim sẻ | Đơn giản, nhưng mất dần các loài quen như kiến |
| Mỗi cặp là một quân trong menu gọi quân | Bộ binh súng kiến, bộ binh súng chim sẻ, ... là các quân riêng | Người chơi lại được chọn, ngược với D-037; menu dài tới 26 dòng bộ binh |

### Cần để ý

- **Map phải có đất cho đặc tính** (I-369). Map không có nước thì rùa chỉ là bộ binh chậm. Vùng nào mở con vật nào thì map của vùng đó nên có nhiều loại ô hợp với nó.
- **Gặp đặc tính ở phe địch trước** (I-389). Loài giữ cố định binh chủng ở mọi nơi, nên ở vùng 13, rùa của phe bản địa vác bazooka bơi nhanh trong nước; thắng vùng thì rùa gia nhập và bơi cho mình. Người chơi học đặc tính khi bị nó đánh, rồi mới được dùng.
- **Hiện đặc tính rõ:** một biểu tượng nhỏ trên quân (sóng nước cho rùa) và một dòng "Giỏi / Đánh đổi" ở trang chi tiết.
- **Đặc tính theo nhóm** (I-390): leo, bơi, chạy, chui; mỗi loài bộ binh thuộc một nhóm hoặc không có. Bảng nháp ở trên đã khớp: kiến chui, rùa bơi, chó chạy, mèo leo. Người chơi chỉ nhớ bốn biểu tượng thay vì từng loài.
- **Để dành (I-368):** đặc tính chiến đấu gắn với địa hình, ví dụ rùa đứng trong nước được thêm 2 điểm che chắn. Chỉ xét sau khi thử đặc tính di chuyển.
- **Chạm tới D-035:** D-035 nói con vật chỉ là hình ảnh. Nếu chốt ý này thì cần một quyết định mới: với bộ binh, con vật có thêm đặc tính di chuyển, khắc chế vẫn giữa các binh chủng.

## 13. Con vật theo vùng

Yêu cầu (I-370): mỗi vùng 5 đến 8 loài, các loài của một vùng phủ được tất cả binh chủng. Danh sách dưới đây là đề xuất, chưa chốt.

Thông tin chi tiết từng loài (tính cách, hình ảnh, hoạt ảnh, hiệu ứng, âm thanh) nằm trong thư mục [animals/](../animals/README.md), mỗi loài một file (D-036). Bấm tên một loài trong bảng hoặc danh sách dưới đây để mở file của loài đó. Bản xem bằng trình duyệt, mỗi loài một thẻ: [animals.html](../html/animals.html) (I-391).

Cách đọc:

- Ở mỗi vùng, quân của vùng đó khoác hình các loài này. Loài in đậm là loài gia nhập bầy sau khi thắng vùng, lấy theo [regions.md](regions.md); ở vùng 1 là bầy khởi đầu.
- Vùng 1 là bầy nhà (phe mình); đối thủ ở vùng 1 là Bầy Cống. Vùng 19 là sào huyệt của Bầy Cống, vùng 20 là Bầy Cống bản tinh nhuệ.
- Đây là kế hoạch hình ảnh. Binh chủng vẫn mở dần theo vùng (I-339): vùng 1 chỉ có bốn binh chủng của prototype, nên vẹt và hamster chưa cần xuất hiện ngay.

### Cách xếp (I-371 đến I-373)

1. **Mỗi loài đảm nhận 1 đến 2 binh chủng.** 5 loài x 2 = 10, nên 5 đến 8 loài là vừa đủ phủ mười binh chủng.
2. **Xếp theo dáng và tính của con vật**, để nhìn con vật là đoán được việc của nó:

| Dáng, tính | Binh chủng | Ví dụ |
|---|---|---|
| Nhỏ, đông | Bộ binh súng, bộ binh súng máy | Kiến, cào cào, đỉa, gián |
| Có càng, sừng, mỏ to, hay húc | Bộ binh chống giáp | Chó, ngỗng, tê giác, mỏ sừng |
| Có gai, cổ cao, tai to, lưỡi bắn lên | Bộ binh phòng không, xe phòng không | Nhím, hươu cao cổ, thỏ, ếch |
| Biết ném, phun, lao từ trên xuống | Bộ binh súng cối, pháo binh | Sóc, khỉ, bọ xít, bói cá |
| Nhanh | Xe trinh sát | Mèo, thỏ, còng, cáo |
| To, có giáp, có mai | Xe tăng | Trâu, tê tê, rùa, voi |
| Biết bay | Máy bay | Vùng nào cũng có ít nhất một loài bay |

3. **Một loài giữ nguyên binh chủng ở mọi vùng nó xuất hiện, kể cả sau khi gia nhập bầy** (đã chốt, D-037): bói cá ở vùng 6 và 12, còng ở vùng 12 và 13, bọ cạp ở vùng 11 và 16. Loài cùng họ cũng nên giống nhau: nhím, nhím biển, kỳ nhông gai đều là phòng không; cáo sa mạc và cáo tuyết đều là trinh sát và xe phòng không.
4. **Loài đã gia nhập bầy thì không xuất hiện làm quân bản địa ở vùng sau,** để người chơi không nhầm quân mình với quân địch.

### Bảng phủ binh chủng

Mỗi ô là loài đảm nhận binh chủng đó ở vùng đó. In đậm là loài gia nhập bầy (ở vùng 1 là bầy khởi đầu).

| Vùng | BB súng | BB súng máy | Chống giáp | BB phòng không | Súng cối | Trinh sát | Xe tăng | Xe phòng không | Pháo binh | Máy bay |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 · Bí ẩn trong khu phố | [**Kiến**](../animals/kien.md) | [Vẹt](../animals/vet.md) | [**Chó**](../animals/cho.md) | [**Kiến**](../animals/kien.md) | [Hamster](../animals/hamster.md) | [**Mèo**](../animals/meo.md) | [**Mèo**](../animals/meo.md) | [**Chó**](../animals/cho.md) | [Hamster](../animals/hamster.md) | [**Bồ câu**](../animals/bo-cau.md) |
| 2 · Công viên và hồ | [Cào cào](../animals/cao-cao.md) | [Cào cào](../animals/cao-cao.md) | [Ngỗng](../animals/ngong.md) | [Bọ ngựa](../animals/bo-ngua.md) | [**Sóc**](../animals/soc.md) | [Thỏ](../animals/tho.md) | [Ngỗng](../animals/ngong.md) | [Thỏ](../animals/tho.md) | [**Sóc**](../animals/soc.md) | [**Vịt**](../animals/vit.md) |
| 3 · Chợ và bến xe | [**Chim sẻ**](../animals/chim-se.md) | [Chim sáo](../animals/chim-sao.md) | [Ngan](../animals/ngan.md) | [Chim sáo](../animals/chim-sao.md) | [**Gà**](../animals/ga.md) | [Dê](../animals/de.md) | [Lợn](../animals/lon.md) | [Lợn](../animals/lon.md) | [**Gà**](../animals/ga.md) | [**Chim sẻ**](../animals/chim-se.md) |
| 4 · Vườn nhà ngoại ô | [Sâu](../animals/sau.md) | [**Ong mật**](../animals/ong-mat.md) | [Cóc](../animals/coc.md) | [**Thạch sùng**](../animals/thach-sung.md) | [Bọ xít](../animals/bo-xit.md) | [**Thạch sùng**](../animals/thach-sung.md) | [Ốc sên](../animals/oc-sen.md) | [Cóc](../animals/coc.md) | [Bọ xít](../animals/bo-xit.md) | [**Ong mật**](../animals/ong-mat.md) |
| 5 · Đồng lúa | [Đỉa](../animals/dia.md) | [Đỉa](../animals/dia.md) | [**Trâu**](../animals/trau.md) | [**Ếch**](../animals/ech.md) | [Ốc bươu](../animals/oc-buou.md) | [Lươn](../animals/luon.md) | [**Trâu**](../animals/trau.md) | [**Ếch**](../animals/ech.md) | [Ốc bươu](../animals/oc-buou.md) | [Chuồn chuồn](../animals/chuon-chuon.md) |
| 6 · Bờ sông | [Hến](../animals/hen.md) | [Tôm càng](../animals/tom-cang.md) | [Tôm càng](../animals/tom-cang.md) | [Hến](../animals/hen.md) | [Bói cá](../animals/boi-ca.md) | [**Rái cá**](../animals/rai-ca.md) | [Hải ly](../animals/hai-ly.md) | [**Cò**](../animals/co.md) | [Hải ly](../animals/hai-ly.md) | [**Cò**](../animals/co.md) |
| 7 · Miệt vườn cây trái | [Ve sầu](../animals/ve-sau.md) | [**Nhện**](../animals/nhen.md) | [Kỳ đà](../animals/ky-da.md) | [**Nhện**](../animals/nhen.md) | [Chào mào](../animals/chao-mao.md) | [Cầy hương](../animals/cay-huong.md) | [Kỳ đà](../animals/ky-da.md) | [**Dơi**](../animals/doi.md) | [Chào mào](../animals/chao-mao.md) | [**Dơi**](../animals/doi.md) |
| 8 · Đồi chè | [Rầy](../animals/ray.md) | [Rầy](../animals/ray.md) | [Lợn rừng](../animals/lon-rung.md) | [**Nhím**](../animals/nhim.md) | [**Chồn hôi**](../animals/chon-hoi.md) | [Mèo rừng](../animals/meo-rung.md) | [Lợn rừng](../animals/lon-rung.md) | [**Nhím**](../animals/nhim.md) | [**Chồn hôi**](../animals/chon-hoi.md) | [Họa mi](../animals/hoa-mi.md) |
| 9 · Rừng tre | [Mối](../animals/moi.md) | [Mối](../animals/moi.md) | [Dúi](../animals/dui.md) | [**Tắc kè hoa**](../animals/tac-ke-hoa.md) | [**Tắc kè hoa**](../animals/tac-ke-hoa.md) | [Cheo cheo](../animals/cheo-cheo.md) | [**Tê tê**](../animals/te-te.md) | [Gõ kiến](../animals/go-kien.md) | [Dúi](../animals/dui.md) | [Gõ kiến](../animals/go-kien.md) |
| 10 · Rừng già | [Bọ que](../animals/bo-que.md) | [Vượn](../animals/vuon.md) | [Mỏ sừng](../animals/mo-sung.md) | [Bọ que](../animals/bo-que.md) | [**Khỉ**](../animals/khi.md) | [Mang](../animals/mang.md) | [Gấu](../animals/gau.md) | [**Cú**](../animals/cu.md) | [**Khỉ**](../animals/khi.md) | [**Cú**](../animals/cu.md) |
| 11 · Hang đá | [Dế mèn](../animals/de-men.md) | [Dế mèn](../animals/de-men.md) | [Bọ cạp](../animals/bo-cap.md) | [Kỳ nhông](../animals/ky-nhong.md) | [Bọ cạp](../animals/bo-cap.md) | [Rết](../animals/ret.md) | [**Chuột chũi**](../animals/chuot-chui.md) | [**Đom đóm**](../animals/dom-dom.md) | [**Chuột chũi**](../animals/chuot-chui.md) | [**Đom đóm**](../animals/dom-dom.md) |
| 12 · Rừng ngập mặn | [Ba khía](../animals/ba-khia.md) | [**Cua**](../animals/cua.md) | [**Cua**](../animals/cua.md) | [Ba khía](../animals/ba-khia.md) | [Bói cá](../animals/boi-ca.md) | [Còng](../animals/cong.md) | [**Cá sấu**](../animals/ca-sau.md) | [Diệc](../animals/diec.md) | [Tôm tít](../animals/tom-tit.md) | [Diệc](../animals/diec.md) |
| 13 · Bờ biển | [Ốc mượn hồn](../animals/oc-muon-hon.md) | [Bạch tuộc](../animals/bach-tuoc.md) | [**Rùa**](../animals/rua.md) | [Nhím biển](../animals/nhim-bien.md) | [Bạch tuộc](../animals/bach-tuoc.md) | [Còng](../animals/cong.md) | [**Rùa**](../animals/rua.md) | [Nhím biển](../animals/nhim-bien.md) | [Ốc mượn hồn](../animals/oc-muon-hon.md) | [**Hải âu**](../animals/hai-au.md) |
| 14 · Quần đảo | [Chim yến](../animals/chim-yen.md) | [Chim yến](../animals/chim-yen.md) | [Cua dừa](../animals/cua-dua.md) | [Chim điên](../animals/chim-dien.md) | [Chim điên](../animals/chim-dien.md) | [Thằn lằn](../animals/than-lan.md) | [Tôm hùm](../animals/tom-hum.md) | [**Cá heo**](../animals/ca-heo.md) | [Tôm hùm](../animals/tom-hum.md) | [**Bồ nông**](../animals/bo-nong.md) |
| 15 · Thảo nguyên | [Chó đồng cỏ](../animals/cho-dong-co.md) | [Chó đồng cỏ](../animals/cho-dong-co.md) | [Tê giác](../animals/te-giac.md) | [Hươu cao cổ](../animals/huou-cao-co.md) | [Đà điểu](../animals/da-dieu.md) | [**Ngựa**](../animals/ngua.md) | [**Voi**](../animals/voi.md) | [Hươu cao cổ](../animals/huou-cao-co.md) | [**Voi**](../animals/voi.md) | [Sếu](../animals/seu.md) |
| 16 · Đồi cát | [Châu chấu sa mạc](../animals/chau-chau-sa-mac.md) | [**Bọ hung**](../animals/bo-hung.md) | [Bọ cạp](../animals/bo-cap.md) | [Kỳ nhông gai](../animals/ky-nhong-gai.md) | [Bọ cạp](../animals/bo-cap.md) | [Cáo sa mạc](../animals/cao-sa-mac.md) | [**Lạc đà**](../animals/lac-da.md) | [Cáo sa mạc](../animals/cao-sa-mac.md) | [**Bọ hung**](../animals/bo-hung.md) | [Kền kền](../animals/ken-ken.md) |
| 17 · Đèo núi | [Nhạn](../animals/nhan.md) | [Ong đá](../animals/ong-da.md) | [**Dê núi**](../animals/de-nui.md) | [Nhạn](../animals/nhan.md) | [Voọc](../animals/vooc.md) | [**Dê núi**](../animals/de-nui.md) | [Lửng](../animals/lung.md) | [**Diều hâu**](../animals/dieu-hau.md) | [Voọc](../animals/vooc.md) | [**Diều hâu**](../animals/dieu-hau.md) |
| 18 · Núi tuyết | [Chim cánh cụt](../animals/chim-canh-cut.md) | [**Sói**](../animals/soi.md) | [**Sói**](../animals/soi.md) | [Ngỗng trời](../animals/ngong-troi.md) | [Chim cánh cụt](../animals/chim-canh-cut.md) | [Cáo tuyết](../animals/cao-tuyet.md) | [Bò Tây Tạng](../animals/bo-tay-tang.md) | [Cáo tuyết](../animals/cao-tuyet.md) | [Bò Tây Tạng](../animals/bo-tay-tang.md) | [Ngỗng trời](../animals/ngong-troi.md) |
| 19 · Bãi rác lớn | [Gián](../animals/gian.md) | [Gián](../animals/gian.md) | [Rắn](../animals/ran.md) | [Ruồi](../animals/ruoi.md) | [Chuột cống](../animals/chuot-cong.md) | [Chuột cống](../animals/chuot-cong.md) | [Gấu mèo](../animals/gau-meo.md) | [Muỗi](../animals/muoi.md) | [Gấu mèo](../animals/gau-meo.md) | [Muỗi](../animals/muoi.md), [**Quạ**](../animals/qua.md) |
| 20 · Trung tâm thành phố | [Gián](../animals/gian.md) | [Gián](../animals/gian.md) | [Rắn](../animals/ran.md) | [Ruồi](../animals/ruoi.md) | [Chuột cống](../animals/chuot-cong.md) | [Chuột cống](../animals/chuot-cong.md) | [Gấu mèo](../animals/gau-meo.md) | [Muỗi](../animals/muoi.md) | [Gấu mèo](../animals/gau-meo.md) | [Muỗi](../animals/muoi.md) |

Tổng cộng 116 loài, 187 cặp loài và binh chủng.

### Từng vùng

**Vùng 1 · Bí ẩn trong khu phố** (6 loài). Trong nhà, mái nhà, sân sau, miệng cống. Bầy nhà (phe mình). Đối thủ ở vùng này là Bầy Cống.

- [**Kiến**](../animals/kien.md) (bầy khởi đầu): bộ binh súng, bộ binh phòng không. Đàn kiến cầm súng; kiến vác pháo hoa to gấp mấy lần mình. Để dành: bộ binh cơ giới (kiến ngồi xe đồ chơi).
- [Vẹt](../animals/vet.md): bộ binh súng máy. Nói liên thanh, bắn cũng liên thanh.
- [**Chó**](../animals/cho.md) (bầy khởi đầu): bộ binh chống giáp, xe phòng không. Chó vác bazooka; chó ngồi xe phòng không sủa lên trời.
- [Hamster](../animals/hamster.md): bộ binh súng cối, pháo binh. Nhét đầy hạt trong má làm đạn. Gọi là hamster, tránh chữ "chuột" vì chuột thuộc Bầy Cống.
- [**Mèo**](../animals/meo.md) (bầy khởi đầu): xe trinh sát, xe tăng. Mèo lái moto; mèo ngồi robot hút bụi.
- [**Bồ câu**](../animals/bo-cau.md) (bầy khởi đầu): máy bay. Bồ câu lái máy bay.

**Vùng 2 · Công viên và hồ** (6 loài). Bãi cỏ, cây to, hồ nước.

- [Cào cào](../animals/cao-cao.md): bộ binh súng, bộ binh súng máy. Nhảy tanh tách khắp bãi cỏ.
- [Bọ ngựa](../animals/bo-ngua.md): bộ binh phòng không. Giơ hai càng chộp quân bay.
- [Ngỗng](../animals/ngong.md): bộ binh chống giáp, xe tăng. Con vật hung dữ nhất công viên.
- [**Sóc**](../animals/soc.md) (gia nhập): bộ binh súng cối, pháo binh. Ném hạt dẻ từ trên cây; máy bắn đá bắn hạt dẻ.
- [Thỏ](../animals/tho.md): xe trinh sát, xe phòng không. Chạy nhanh; đôi tai dài làm ra-đa.
- [**Vịt**](../animals/vit.md) (gia nhập): máy bay. Bay theo đàn. Để dành: thuỷ binh (vịt lái xuồng).

**Vùng 3 · Chợ và bến xe** (6 loài). Sạp hàng, đường lớn.

- [**Chim sẻ**](../animals/chim-se.md) (gia nhập): bộ binh súng, máy bay. Đông như chợ; lái máy bay giấy.
- [Chim sáo](../animals/chim-sao.md): bộ binh súng máy, bộ binh phòng không. Nói liên thanh; bắn pháo hoa lên trời.
- [Ngan](../animals/ngan.md): bộ binh chống giáp. Ngan hung dữ vác bazooka.
- [**Gà**](../animals/ga.md) (gia nhập): bộ binh súng cối, pháo binh. Gà mái bắn trứng: súng cối và máy bắn trứng.
- [Dê](../animals/de.md): xe trinh sát. Dê buộc ở chợ, nhảy phốc lên xe máy.
- [Lợn](../animals/lon.md): xe tăng, xe phòng không. To như xe tăng; mũi hếch lên trời.

**Vùng 4 · Vườn nhà ngoại ô** (6 loài). Hàng rào, luống rau, chuồng trại.

- [Sâu](../animals/sau.md): bộ binh súng. Sâu xanh đông nghịt luống rau.
- [**Ong mật**](../animals/ong-mat.md) (gia nhập): bộ binh súng máy, máy bay. Chích liên thanh; bay theo đàn.
- [Cóc](../animals/coc.md): bộ binh chống giáp, xe phòng không. Cóc tía vác bazooka; lưỡi bắn lên trời.
- [**Thạch sùng**](../animals/thach-sung.md) (gia nhập): bộ binh phòng không, xe trinh sát. Bắt côn trùng bay; chạy nhanh trên tường.
- [Ốc sên](../animals/oc-sen.md): xe tăng. Chậm mà chắc, vỏ là giáp.
- [Bọ xít](../animals/bo-xit.md): bộ binh súng cối, pháo binh. Bắn mùi hôi vòng cầu.

**Vùng 5 · Đồng lúa** (6 loài). Ruộng nước, bờ ruộng, đống rơm.

- [Đỉa](../animals/dia.md): bộ binh súng, bộ binh súng máy. Đông nghịt dưới ruộng, bám dai.
- [**Ếch**](../animals/ech.md) (gia nhập): bộ binh phòng không, xe phòng không. Vác pháo hoa; lưỡi bắn lên trời.
- [**Trâu**](../animals/trau.md) (gia nhập): bộ binh chống giáp, xe tăng. Húc như bazooka; to như xe tăng.
- [Ốc bươu](../animals/oc-buou.md): bộ binh súng cối, pháo binh. Bắn trứng hồng vòng cầu.
- [Lươn](../animals/luon.md): xe trinh sát. Trơn, luồn nhanh.
- [Chuồn chuồn](../animals/chuon-chuon.md): máy bay. Bay thấp báo mưa. Để dành: trực thăng.

**Vùng 6 · Bờ sông** (6 loài). Sông lớn chia đôi bản đồ, cầu, bến đò.

- [Hến](../animals/hen.md): bộ binh súng, bộ binh phòng không. Đông; há vỏ bắn pháo hoa.
- [Tôm càng](../animals/tom-cang.md): bộ binh chống giáp, bộ binh súng máy. Càng to như bazooka; kẹp liên thanh.
- [Bói cá](../animals/boi-ca.md): bộ binh súng cối. Lao từ trên xuống như đạn cối.
- [**Rái cá**](../animals/rai-ca.md) (gia nhập): xe trinh sát. Bơi nhanh, chạy nhanh. Để dành: thuỷ binh.
- [Hải ly](../animals/hai-ly.md): xe tăng, pháo binh. Xe tăng bằng khúc gỗ; máy bắn đá bằng cành cây. Để dành: công binh.
- [**Cò**](../animals/co.md) (gia nhập): máy bay, xe phòng không. Bay lả bay la; cổ dài ngóng trời làm ra-đa.

**Vùng 7 · Miệt vườn cây trái** (6 loài). Kênh rạch, cầu khỉ, vườn cây.

- [Ve sầu](../animals/ve-sau.md): bộ binh súng. Kêu inh ỏi, đông như mùa hè.
- [**Nhện**](../animals/nhen.md) (gia nhập): bộ binh súng máy, bộ binh phòng không. Tám chân tám súng; giăng lưới bắt quân bay.
- [Kỳ đà](../animals/ky-da.md): bộ binh chống giáp, xe tăng. To, da dày.
- [Chào mào](../animals/chao-mao.md): bộ binh súng cối, pháo binh. Nhả hạt trái cây vòng cầu.
- [Cầy hương](../animals/cay-huong.md): xe trinh sát. Chạy đêm, nhanh nhẹn.
- [**Dơi**](../animals/doi.md) (gia nhập): máy bay, xe phòng không. Bay đêm; ra-đa siêu âm.

**Vùng 8 · Đồi chè** (6 loài). Đồi bậc thang, cao thấp rõ.

- [Rầy](../animals/ray.md): bộ binh súng, bộ binh súng máy. Rầy xanh hại chè, đông vô số.
- [**Nhím**](../animals/nhim.md) (gia nhập): bộ binh phòng không, xe phòng không. Bắn gai lên trời.
- [Lợn rừng](../animals/lon-rung.md): bộ binh chống giáp, xe tăng. Lao húc.
- [**Chồn hôi**](../animals/chon-hoi.md) (gia nhập): bộ binh súng cối, pháo binh. Bom mùi hôi bắn vòng cầu.
- [Mèo rừng](../animals/meo-rung.md): xe trinh sát. Như mèo nhà: nhanh, lái xe trinh sát.
- [Họa mi](../animals/hoa-mi.md): máy bay. Hót vang trên đồi.

**Vùng 9 · Rừng tre** (6 loài). Tre dày, lối mòn hẹp.

- [Mối](../animals/moi.md): bộ binh súng, bộ binh súng máy. Đông, gặm tre. Để dành: công binh.
- [**Tắc kè hoa**](../animals/tac-ke-hoa.md) (gia nhập): bộ binh phòng không, bộ binh súng cối. Đổi màu tàng hình; lưỡi bắn xa.
- [Dúi](../animals/dui.md): bộ binh chống giáp, pháo binh. Răng gặm tre gặm luôn thép; bắn đốt tre.
- [Cheo cheo](../animals/cheo-cheo.md): xe trinh sát. Con hươu nhỏ nhất, chạy lẹ.
- [**Tê tê**](../animals/te-te.md) (gia nhập): xe tăng. Cuộn tròn trong lớp vảy giáp.
- [Gõ kiến](../animals/go-kien.md): máy bay, xe phòng không. Gõ cộc cộc; mổ máy bay.

**Vùng 10 · Rừng già** (7 loài). Cây cổ thụ, tán lá nhiều tầng.

- [Bọ que](../animals/bo-que.md): bộ binh súng, bộ binh phòng không. Giả làm cành cây.
- [Vượn](../animals/vuon.md): bộ binh súng máy. Hú vang, đu cành bắn liên thanh.
- [Mỏ sừng](../animals/mo-sung.md): bộ binh chống giáp. Cái mỏ to như nòng bazooka.
- [**Khỉ**](../animals/khi.md) (gia nhập): bộ binh súng cối, pháo binh. Ném trái cây, ném đá.
- [Mang](../animals/mang.md): xe trinh sát. Chạy nhanh trong rừng.
- [Gấu](../animals/gau.md): xe tăng. To khoẻ.
- [**Cú**](../animals/cu.md) (gia nhập): máy bay, xe phòng không. Bay đêm; mắt to như ra-đa.

**Vùng 11 · Hang đá** (6 loài). Hang tối, ngách hẹp, thạch nhũ.

- [Dế mèn](../animals/de-men.md): bộ binh súng, bộ binh súng máy. Gáy rền trong hang.
- [Bọ cạp](../animals/bo-cap.md): bộ binh chống giáp, bộ binh súng cối. Đuôi chích như bazooka, cong như nòng cối.
- [Kỳ nhông](../animals/ky-nhong.md): bộ binh phòng không. Bò trên trần hang, bắn lên.
- [Rết](../animals/ret.md): xe trinh sát. Trăm chân chạy nhanh.
- [**Chuột chũi**](../animals/chuot-chui.md) (gia nhập): xe tăng, pháo binh. Lái máy khoan đất; hất đá vòng cầu. Để dành: công binh.
- [**Đom đóm**](../animals/dom-dom.md) (gia nhập): máy bay, xe phòng không. Bay soi sáng; làm đèn pha phòng không.

**Vùng 12 · Rừng ngập mặn** (7 loài). Bùn, rễ cây, lạch nước.

- [Ba khía](../animals/ba-khia.md): bộ binh súng, bộ binh phòng không. Đông nghịt trên bùn; giơ càng lên trời.
- [**Cua**](../animals/cua.md) (gia nhập): bộ binh chống giáp, bộ binh súng máy. Càng kẹp như bazooka; kẹp liên thanh.
- [Bói cá](../animals/boi-ca.md): bộ binh súng cối. Như ở vùng 6: lao xuống như đạn cối.
- [Còng](../animals/cong.md): xe trinh sát. Chạy ngang thoăn thoắt.
- [**Cá sấu**](../animals/ca-sau.md) (gia nhập): xe tăng. Da như giáp. Để dành: thuỷ binh.
- [Tôm tít](../animals/tom-tit.md): pháo binh. Cú đấm mạnh như đạn pháo.
- [Diệc](../animals/diec.md): máy bay, xe phòng không. Như cò: cổ dài ngóng trời.

**Vùng 13 · Bờ biển** (6 loài). Bãi cát, ghềnh đá, làng chài.

- [Ốc mượn hồn](../animals/oc-muon-hon.md): bộ binh súng, pháo binh. Đông trên bãi cát; bắn vỏ ốc bằng máy bắn đá.
- [Bạch tuộc](../animals/bach-tuoc.md): bộ binh súng máy, bộ binh súng cối. Tám tay bắn liên thanh; phun mực vòng cầu.
- [Nhím biển](../animals/nhim-bien.md): bộ binh phòng không, xe phòng không. Như nhím: gai bắn lên trời.
- [Còng](../animals/cong.md): xe trinh sát. Như ở vùng 12: chạy ngang thoăn thoắt.
- [**Rùa**](../animals/rua.md) (gia nhập): bộ binh chống giáp, xe tăng. Mai rùa là giáp: vác bazooka chậm mà chắc, lái xe tăng càng chắc. Để dành: thuỷ binh.
- [**Hải âu**](../animals/hai-au.md) (gia nhập): máy bay. Lượn trên sóng.

**Vùng 14 · Quần đảo** (7 loài). Nhiều đảo nhỏ cách nhau bởi biển.

- [Chim yến](../animals/chim-yen.md): bộ binh súng, bộ binh súng máy. Đông như tổ yến; ríu rít liên thanh.
- [Cua dừa](../animals/cua-dua.md): bộ binh chống giáp. Cái càng to nhất.
- [Chim điên](../animals/chim-dien.md): bộ binh phòng không, bộ binh súng cối. Lao xuống biển như đạn cối.
- [Thằn lằn](../animals/than-lan.md): xe trinh sát. Chạy nhanh trên đá.
- [Tôm hùm](../animals/tom-hum.md): xe tăng, pháo binh. Giáp dày; càng như nòng pháo.
- [**Cá heo**](../animals/ca-heo.md) (gia nhập): xe phòng không. Sóng âm làm ra-đa. Để dành: thuỷ binh.
- [**Bồ nông**](../animals/bo-nong.md) (gia nhập): máy bay. Túi mỏ chở quân qua biển. Để dành: vận tải (luật mới của vùng).

**Vùng 15 · Thảo nguyên** (7 loài). Đồng cỏ trống trải, không chỗ nấp.

- [Chó đồng cỏ](../animals/cho-dong-co.md): bộ binh súng, bộ binh súng máy. Ló lên từ hang, đông nghịt.
- [Tê giác](../animals/te-giac.md): bộ binh chống giáp. Sừng như bazooka.
- [Hươu cao cổ](../animals/huou-cao-co.md): bộ binh phòng không, xe phòng không. Cổ cao như tháp ra-đa.
- [Đà điểu](../animals/da-dieu.md): bộ binh súng cối. Trứng to làm đạn cối.
- [**Ngựa**](../animals/ngua.md) (gia nhập): xe trinh sát. Phi nước đại. Để dành: bộ binh cơ giới (lính cưỡi ngựa).
- [**Voi**](../animals/voi.md) (gia nhập): xe tăng, pháo binh. To nhất; vòi phun như pháo.
- [Sếu](../animals/seu.md): máy bay. Bay thành hàng.

**Vùng 16 · Đồi cát** (7 loài). Cát nóng, ốc đảo hiếm.

- [Châu chấu sa mạc](../animals/chau-chau-sa-mac.md): bộ binh súng. Kéo đến thành mây.
- [**Bọ hung**](../animals/bo-hung.md) (gia nhập): bộ binh súng máy, pháo binh. Ôm súng máy; lăn viên phân làm đạn pháo.
- [Bọ cạp](../animals/bo-cap.md): bộ binh chống giáp, bộ binh súng cối. Như ở vùng 11: đuôi chích, cong như nòng cối.
- [Kỳ nhông gai](../animals/ky-nhong-gai.md): bộ binh phòng không. Như nhím: gai khắp mình bắn lên trời.
- [Cáo sa mạc](../animals/cao-sa-mac.md): xe trinh sát, xe phòng không. Chạy nhanh; tai to làm ra-đa.
- [**Lạc đà**](../animals/lac-da.md) (gia nhập): xe tăng. Bền, chở được nhiều. Để dành: vận tải, tiếp tế (luật mới của vùng).
- [Kền kền](../animals/ken-ken.md): máy bay. Lượn vòng chờ thời.

**Vùng 17 · Đèo núi** (6 loài). Lối hẹp, vực sâu.

- [Nhạn](../animals/nhan.md): bộ binh súng, bộ binh phòng không. Làm tổ trên vách đá, đông; bắn lên trời.
- [Ong đá](../animals/ong-da.md): bộ binh súng máy. Như ong mật: chích liên thanh.
- [**Dê núi**](../animals/de-nui.md) (gia nhập): bộ binh chống giáp, xe trinh sát. Húc như bazooka; nhảy vách nhanh như xe địa hình.
- [Voọc](../animals/vooc.md): bộ binh súng cối, pháo binh. Như khỉ: ném đá từ vách, gây đá lở.
- [Lửng](../animals/lung.md): xe tăng. Cứng đầu, không sợ gì.
- [**Diều hâu**](../animals/dieu-hau.md) (gia nhập): máy bay, xe phòng không. Mắt tinh như ra-đa.

**Vùng 18 · Núi tuyết** (5 loài). Tuyết dày, mặt băng.

- [Chim cánh cụt](../animals/chim-canh-cut.md): bộ binh súng, bộ binh súng cối. Trượt bụng trên băng; ném cầu tuyết vòng cầu.
- [**Sói**](../animals/soi.md) (gia nhập): bộ binh chống giáp, bộ binh súng máy. Săn theo bầy.
- [Cáo tuyết](../animals/cao-tuyet.md): xe trinh sát, xe phòng không. Như cáo sa mạc: nhanh, tai thính.
- [Bò Tây Tạng](../animals/bo-tay-tang.md): xe tăng, pháo binh. Lông dày như giáp; kéo máy bắn cầu tuyết.
- [Ngỗng trời](../animals/ngong-troi.md): máy bay, bộ binh phòng không. Bay cao nhất; vác pháo hoa.

**Vùng 19 · Bãi rác lớn** (7 loài). Núi rác, ống cống, băng chuyền. Sào huyệt của Bầy Cống.

- [Gián](../animals/gian.md): bộ binh súng, bộ binh súng máy. Rất đông, mạnh lên khi mất điện (I-143).
- [Rắn](../animals/ran.md): bộ binh chống giáp. Ít, mạnh, nấp chờ phục kích (I-142).
- [Ruồi](../animals/ruoi.md): bộ binh phòng không. Bu quanh quân bay.
- [Chuột cống](../animals/chuot-cong.md): bộ binh súng cối, xe trinh sát. Ném rác vòng cầu; chạy nhanh trong cống.
- [Gấu mèo](../animals/gau-meo.md): xe tăng, pháo binh. Xe tăng chắp vá từ rác; máy bắn đá bắn rác.
- [Muỗi](../animals/muoi.md): máy bay, xe phòng không. Vo ve; vòi chích như nòng pháo phòng không.
- [**Quạ**](../animals/qua.md) (gia nhập): máy bay. Không quân tinh nhuệ của Bầy Cống, đổi phe ở vùng này (I-124).

**Vùng 20 · Trung tâm thành phố** (6 loài). Nhà cao tầng, quảng trường. Bầy Cống bản tinh nhuệ, không có loài mới; thêm trùm cuối.

- [Gián](../animals/gian.md): bộ binh súng, bộ binh súng máy. Bản tinh nhuệ.
- [Rắn](../animals/ran.md): bộ binh chống giáp. Bản tinh nhuệ.
- [Ruồi](../animals/ruoi.md): bộ binh phòng không. Bản tinh nhuệ.
- [Chuột cống](../animals/chuot-cong.md): bộ binh súng cối, xe trinh sát. Bản tinh nhuệ.
- [Gấu mèo](../animals/gau-meo.md): xe tăng, pháo binh. Bản tinh nhuệ.
- [Muỗi](../animals/muoi.md): máy bay, xe phòng không. Bản tinh nhuệ; quạ đã đổi phe nên muỗi gánh phần máy bay.

### Bầy Cống (I-374)

Phe địch xuyên suốt (I-105): gián, rắn, ruồi, chuột cống, gấu mèo, muỗi, quạ. Xuất hiện từ vùng 1 (gián, rắn), làm chủ vùng 19 và 20. Quạ là không quân tinh nhuệ và đổi phe ở vùng 19 (I-124); sau đó muỗi gánh phần máy bay. Đây là câu trả lời nháp cho câu hỏi phe địch dùng binh chủng nào (I-142, I-143).

### Gợi ý cho các binh chủng để dành (I-377)

| Binh chủng để dành | Loài gợi ý |
|---|---|
| Thuỷ binh | Vịt (vùng 2), rái cá (6), cá sấu (12), rùa (13), cá heo (14) |
| Trực thăng | Chuồn chuồn (5) |
| Công binh | Hải ly (6), mối (9), chuột chũi (11) |
| Bộ binh cơ giới | Kiến ngồi xe đồ chơi (1), lính cưỡi ngựa (15) |
| Vận tải, theo luật mới của vùng 14 và 16 | Bồ nông (14), lạc đà (16) |

### Cần để ý

- **Nhận ra binh chủng khi con vật đổi theo vùng (I-375).** Người chơi phải nhận ra binh chủng bằng dáng xe và vũ khí, không bằng con vật: mọi xe tăng cùng một dáng, mọi bazooka cùng một ống, huy hiệu số con có thêm biểu tượng binh chủng. Con vật chỉ là người lái, người cầm.
- **Chi phí vẽ (I-376).** 116 loài, 187 cặp loài và binh chủng là rất nhiều hình. Cách giảm: vẽ ghép, xe và vũ khí vẽ một lần dùng chung, mỗi loài chỉ vẽ phần con vật gắn vào; và chỉ vẽ cặp nào màn chơi thật sự dùng.
- **Không có cá** vì đang tạm bỏ qua cá (I-166). Cá heo là thú nên vẫn có.
- **Vùng 15 đến 18 có thú nước ngoài** (hươu cao cổ, chim cánh cụt, bò Tây Tạng), vì danh sách vùng đã có ngựa, voi, lạc đà, sói.
- **Nếu chốt đặc tính con vật cho bộ binh (I-361),** các loài bộ binh của mỗi vùng nên có đặc tính hợp với địa hình vùng đó (I-369): đỉa và ốc bươu ở ruộng nước, ba khía ở bãi bùn.
