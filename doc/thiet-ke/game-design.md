# Bản thiết kế tổng

**Trạng thái: bản sắp xếp ngày 2026-11-13, phần lớn chưa chốt.** Đây là các ghi chú ý tưởng (I-165 đến I-191 trong [../ideas.md](../ideas.md)) được xếp lại theo logic, kèm đề xuất và câu hỏi còn mở. Cột "Phase" cho biết phần đó làm ở phase nào trong [../roadmap.md](../roadmap.md).

Cách đọc: cột đầu là trạng thái của ý. **Đề xuất** là chưa chốt; **Đã chốt**, **Gác lại**, **Loại** như tên gọi; **?** là câu hỏi chưa có câu trả lời.

## Đã chốt

Nguyên tắc chung (D-032): mọi thứ đều tách nhánh và cấu hình được. Giai đoạn này chỉ liệt kê ý tưởng; các luật và con số dưới đây là hướng đi và điểm xuất phát, chỉnh được khi làm.

| Việc | Quyết định |
|---|---|
| Thể loại | Chiến thuật theo lượt trên bản đồ ô vuông, nội dung tự làm (D-008) |
| Bối cảnh | Thế giới con vật, không thần thoại (D-011); con vật chỉ là hình ảnh, binh chủng theo đời thực (D-035) |
| Cốt truyện | Đơn giản (D-010) |
| Màn hình | Dọc (D-012) |
| Hình ảnh | Động vật nhân hoá, hơi bựa (D-013) |
| Bạo kích | Không có (D-014) |
| Né tránh | Xác suất cộng dồn, mọi quân đều có; hai chỉ số là tỷ lệ né và tỷ lệ giảm sát thương (D-019, thay D-016) |
| Điều kiện thắng | Chiếm được nhà chính 👑 của địch (nhà lớn lúc vào màn), hoặc chiếm hết các cứ điểm trên map; mất nhà chính của mình là thua (D-248, thay D-017). Bên kia hết đường gỡ cũng thắng (D-182, thay D-018) |
| Cách làm | Theo phase (D-015) |
| Xăng | Để gọi quân có máy móc và dùng item; quân thường chỉ tốn lương thực (D-021) |
| Ai chiếm được nhà | Chỉ quân lính bộ (D-026, thay D-022) |
| Luật chiếm nhà | Theo game gốc: chiếm là lệnh riêng thay cho đánh, trừ theo máu của quân, bỏ dở thì về đầy ngay, địch đứng trên nhà thì nhà không gọi được quân (D-027) |
| Nhà nào gọi được quân | Theo loại nhà, màn nào cũng vậy (D-056, thay D-023) |
| Nhà đổi chủ | Đầy máu lại ngay (D-024) |
| Nhà đang bị chiếm dở | Vẫn cho tài nguyên cho chủ hiện tại (D-025) |
| Hồi máu của nhà | Là số máu nhà hồi mỗi đầu lượt cho quân phe mình đứng trên nó; nhà không tự hồi (D-028) |
| Quân đứng trên nhà mình | Nhà nào cũng hồi; mỗi máu tốn 10% giá quân; luật và tỷ lệ sẽ cập nhật thêm khi làm (D-029) |
| Số của các loại nhà | Ít nhất 2 lượt mới chiếm xong; kháng chiếm mặc định 0 trừ nhà phòng thủ (D-030) |
| Số nhà mỗi màn | Ít, không nhiều như game gốc (D-031) |
| Máu và số con | Hai chỉ số riêng: máu hết thì quân bị diệt; số con dùng khi chiếm công trình và giảm theo máu (D-033) |
| Sức đánh | Giảm theo số con còn lại của đội (D-034) |
| Binh chủng | Mô phỏng đời thực (bộ binh, không binh, giáp binh); con vật chỉ là hình ảnh; khắc chế giữa các binh chủng (D-035) |
| Loài và binh chủng | Mỗi loài giữ cố định binh chủng của nó ở mọi nơi; bầy mình không chọn con vật cho bộ binh trước trận (D-037) |

## 1. Hình ảnh

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Đại diện là động vật, nhân hoá và hơi bựa: mèo ngồi trên robot hút bụi cầm bazooka, kiến vác ba lô (I-165) | 4 |
| Đề xuất | Tạm thời bỏ qua cá (I-166) | – |
| Đề xuất | Trang bị và phương tiện làm từ đồ gia dụng: robot hút bụi là xe, nồi làm mũ, lon nước, bật lửa (I-205) | 4, 5 |
| Đã chốt | Mỗi con vật một file chi tiết trong [animals/](../animals/README.md) (D-036). Đề xuất đi kèm: khung xe và vũ khí chung (I-378), hoạt ảnh chuẩn chia phần chung và phần riêng (I-382), bị diệt không chết thảm (I-383) | 4, 5 |
| ? | Vẽ bằng gì: pixel, vẽ tay, hay hình có sẵn? Ai vẽ? | 4 |
| Đề xuất | Hướng hình ảnh I-722 đến I-739: đọc được bàn cờ trước, thế giới tí hon, sàn gạch bông, quân kiểu nhãn dán nét viền đậm, hai phe khác cả màu lẫn dáng. Có bản thử cho cả 10 màn vùng 1 (bật tắt ở Cài đặt ở sảnh, "Hình thử"), thiết kế từng màn ở [Hình ảnh vùng 1](../art/hinh-anh-vung-1.md); prompt tạo hình bằng AI ở [Prompt hình quân](../art/prompt-hinh-quan.md) | 4 |

## 2. Loài và vùng đất

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Mỗi loài đặc trưng cho một vùng: chó, mèo ở thành phố; kiến, gián, rết ở dưới đất. Bàn kỹ khi làm map cụ thể (I-168) | 3, 9 |
| Đề xuất | Thắng một vùng thì loài ở đó gia nhập bầy (I-109); mỗi vùng dạy một luật mới (I-121). Danh sách nháp 20 vùng: [regions.md](regions.md) | 9 |
| Đề xuất | Mỗi vùng 5 đến 8 loài, phủ được tất cả binh chủng (I-370). Danh sách nháp cho 20 vùng và bộ quân Bầy Cống: [units.md](units.md) phần 13 (I-371 đến I-377) | 4, 9 |

## 3. Binh chủng và khả năng

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Bộ binh, không binh, thuỷ binh, ...; kết hợp nhiều ý tưởng để tạo điểm mạnh yếu, không bị khuôn binh chủng giới hạn (I-169) | 1, 9 |
| Đã chốt | Binh chủng mô phỏng theo đời thực: bộ binh, không binh, giáp binh. Con vật chỉ để trừu tượng hoá và sáng tạo hình ảnh: kiến cầm súng, mèo lái moto, mèo lái xe tăng, chó cầm bazooka. Khắc chế là giữa các binh chủng, không giữa các loài (I-332, D-035) | 1 |
| Đề xuất | Một quân = binh chủng (chỉ số, khắc chế, chiếm nhà, xăng) + con vật đảm nhận (hình ảnh). Cùng binh chủng khoác được nhiều con vật, kể cả cho phe địch (I-333) | 1 |
| Đề xuất | Sáu binh chủng nháp: bộ binh súng, bộ binh chống giáp, xe trinh sát, xe tăng, xe phòng không, máy bay (I-334). Vòng khắc chế nháp ở bảng bên dưới (I-335) | 1, 5 |
| Đề xuất | Khắc chế làm bằng bảng sát thương theo cặp binh chủng, không bằng công và thủ cộng hệ số (I-336) | 1 |
| Đề xuất | Số con theo binh chủng: bộ binh đông con ít máu; xe và máy bay là số chiếc, ít chiếc nhiều máu (I-337) | 1 |
| Đề xuất | Prototype dùng bốn binh chủng: kiến cầm súng, chó vác bazooka, mèo lái xe tăng, bồ câu lái máy bay (I-338) | 0, 1 |
| Đề xuất | Mỗi vùng mở thêm một binh chủng hoặc một con vật mới làm hình cho binh chủng có sẵn (I-339) | 9 |
| Gác lại | Khắc chế theo quan hệ tự nhiên giữa các loài (I-076, I-159); câu hỏi "loài nào là lính bộ" (I-270) | – |
| Đề xuất | Lục quân dùng được nhiều loại vũ khí để khắc chế các quân khác (I-343) | 1, 5 |
| Đề xuất | Khắc chế tính theo vũ khí x lớp giáp (không giáp, giáp nhẹ, giáp nặng, trên không) thay vì từng cặp binh chủng (I-344) | 1 |
| Đề xuất | Cùng khung bộ binh mang vũ khí khác nhau thành binh chủng khác nhau: súng trường, súng máy, bazooka, tên lửa vác vai, súng cối (I-345) | 1, 9 |
| Đề xuất | Vũ khí bộ binh khắc chế ở mức yếu, quân chuyên dụng ở mức mạnh (I-346). Vũ khí làm item mua trong trận, tốn xăng (I-347) | 5 |
| Đề xuất | Vũ khí bằng đồ gia dụng: pháo hoa cầm tay, ống nhựa bắn hạt đậu, bẫy chuột (I-348). Hiệp đồng binh chủng để dành (I-349) | 4, 5 |
| Đề xuất | Bản chi tiết mười binh chủng, chín vũ khí, bảng sát thương, thông số, cách tính và khắc chế: [units.md](units.md) (I-350 đến I-360) | 1, 5 |
| Đang xét | Thêm đặc tính con vật, chỉ cho bộ binh; ví dụ rùa trên cạn đi 2 ô, dưới nước 4 ô (I-361). Đề xuất: đặc tính chỉ đổi di chuyển, không đụng khắc chế (I-362 đến I-369). Chi tiết ở [units.md](units.md) phần 12 | 1, 9 |
| Đã chốt | Mỗi loài giữ cố định binh chủng của nó ở mọi nơi, kể cả sau khi gia nhập bầy; bầy mình không chọn con vật cho bộ binh trước trận (I-372, D-037). Đề xuất đi kèm: màn chơi quyết định loài nào ra trận khi nhiều loài cùng một binh chủng (I-387), chuyển đặc tính leo trèo của mèo sang các loài vốn biết leo (I-388), gặp đặc tính ở phe địch trước (I-389), đặc tính theo nhóm leo, bơi, chạy, chui (I-390) | 1, 9 |

Vũ khí lục quân ngoài đời và cách dùng trong game (I-343 đến I-346, nháp):

| Vũ khí ngoài đời | Khắc chế gì | Gợi ý trong game |
|---|---|---|
| Súng trường, súng máy | Bộ binh | Vũ khí của bộ binh súng; súng máy mạnh hơn với đội đông con |
| Súng chống tăng, bazooka, tên lửa chống tăng vác vai | Xe | Vũ khí của bộ binh chống giáp |
| Tên lửa phòng không vác vai | Trực thăng, máy bay bay thấp | Bộ binh phòng không, mức yếu; xe phòng không mức mạnh |
| Súng cối | Bộ binh nấp sau vật cản | Bộ binh bắn vòng cầu tầm 2, yếu hơn pháo binh |
| Mìn | Xe và bộ binh đi qua | Bẫy đặt trên ô, của công binh hoặc item |
| Lựu đạn | Công sự | Có thể cho đánh mạnh hơn vào quân đứng trong nhà |

Sáu binh chủng nháp (I-334, I-335). Con vật chỉ là gợi ý hình ảnh:

| Binh chủng | Nhóm | Con vật gợi ý | Chiếm nhà | Xăng | Mạnh với | Sợ |
|---|---|---|---|---|---|---|
| Bộ binh súng | Bộ binh | Kiến cầm súng | Có | Không | Bộ binh chống giáp | Xe tăng, xe trinh sát |
| Bộ binh chống giáp | Bộ binh | Chó vác bazooka | Có | Không | Xe tăng, xe trinh sát | Bộ binh súng đông con, máy bay |
| Xe trinh sát | Giáp binh | Mèo lái moto | Không | Có | Bộ binh | Bộ binh chống giáp, xe tăng |
| Xe tăng | Giáp binh | Mèo lái xe tăng, mèo ngồi robot hút bụi | Không | Có | Bộ binh, xe trinh sát, phòng không | Bộ binh chống giáp, máy bay |
| Xe phòng không | Giáp binh | Chưa chọn | Không | Có | Máy bay | Xe tăng |
| Máy bay | Không binh | Bồ câu lái máy bay | Không | Có | Xe tăng, bộ binh chống giáp | Xe phòng không |

Các ý còn lại của phần 3:

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Ba mức khả năng: không làm được, làm được nhưng yếu, mạnh (I-170) | 1 |
| Đề xuất | Item phụ trợ cho quân làm được việc vốn không làm được: mèo gắn tên lửa (I-171) | 5 |
| Đề xuất | Gom thành một bảng khả năng: năm kiểu di chuyển nhân ba mức (I-192). Xem bảng bên dưới | 1 |
| Đề xuất | Mỗi quân một ô gắn item, dùng item tốn xăng (I-195) | 5 |

Bảng khả năng nháp cho các loài đã nhắc tới (I-192), viết trước D-035; sau D-035 bảng này nên gắn với binh chủng thay vì loài. K là không, Y là yếu, M là mạnh:

| Loài | Đi bộ | Leo trèo | Bơi | Bay | Đào |
|---|---|---|---|---|---|
| Chó | M | K | Y | K | Y |
| Mèo | M | M | K | K | K |
| Kiến | Y | M | K | K | M |
| Bồ câu | Y | K | K | M | K |
| Gà | M | K | K | Y | K |
| Vịt | Y | K | M | Y | K |

Đọc bảng: "yếu" nghĩa là làm được nhưng tốn nhiều bước hơn hoặc chỉ đi được quãng ngắn. Item phụ trợ là thứ nâng một ô từ K lên Y hoặc M trong một thời gian.

## 4. Tính sức mạnh

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Các chỉ số: công, thủ, né tránh, máu, ...; tham khảo game gốc (I-172) | 1 |
| Đã chốt | Không làm bạo kích (I-173, D-014) | – |
| Đề xuất | Tận dụng địa hình để tăng sức mạnh (I-172) | 1 |
| Đề xuất | Sát thương = công x máu còn lại / 10, trừ thủ, trừ che chắn địa hình; ra số nguyên, hiện trước khi xác nhận (I-194). Phần nhân theo máu còn lại đã thay bằng số con (D-034); thứ tự tính nháp mới nhất ở [units.md](units.md) phần 6 (I-351); công và thủ có là con số riêng hay không thì chưa chốt (I-323) | 1 |
| Đã chốt | Máu và số con là hai chỉ số riêng: máu hết thì quân bị diệt; số con dùng khi chiếm công trình và giảm theo máu. Ví dụ kiến 30 con, tổng máu 300, mỗi con 10 máu; mất 100 máu thì còn 200 máu, 20 con (I-324, D-033) | 1 |
| Đề xuất | Số con = máu còn lại chia máu mỗi con, làm tròn lên (I-325). Mỗi loài có số con và máu mỗi con riêng; loài đông con chiếm nhà nhanh hơn (I-326) | 1 |
| Đã chốt | Sức đánh của đội giảm theo số con còn lại (I-328, D-034). Công thức nháp: sát thương lúc đủ đội x số con còn lại / số con ban đầu (I-330) | 1 |
| Đề xuất | Cần để ý khi cân bằng: đánh trước làm đội kia mất con nên đòn phản yếu đi; đội né được thì giữ nguyên số con nên phản đòn đủ lực (I-331) | 1 |
| Đã chốt | Né là xác suất cộng dồn, mọi quân đều có: bị đánh mà không né được thì tỷ lệ cộng thêm đúng bằng tỷ lệ gốc, né được thì về gốc. Quân né cao thì các chỉ số khác thấp (I-231, I-236, I-237, D-019) | 1 |
| Đã thay | Né không dùng xác suất (I-193, D-016): bị thay bởi D-019 | – |
| Gác lại | Năm phương án không ngẫu nhiên ở bên dưới (I-210 đến I-214) và thanh né (I-228) | – |
| Đã chốt | Mồi né (I-238): để nguyên, không thêm luật chặn; thử trên prototype rồi xét lại (D-020) | 1 |
| Đề xuất | Ở vùng 1 chỉ mèo có né (I-216) | 1 |
| Đề xuất | Loạt gợi ý về chỉ số: công và thủ theo cách lai (số gốc lấy từ bảng, Công và Thủ là phần trăm cộng thêm, che chắn nhập vào Thủ) hoặc cách mỗi con một đòn (I-394 đến I-398); các chỉ số có thể thêm như sức phản đòn, xuyên che chắn, hệ số chiếm, chỗ, tầm nhìn (I-399 đến I-406); cách đặt con số (I-407 đến I-410); cách hiện cho người chơi (I-411 đến I-414); cường hoá và độ khó (I-415 đến I-417); các chỉ số khuyên chưa nên thêm (I-418). Chưa ý nào được chốt. Bảng brainstorm: [brainstorm.html](../html/brainstorm.html), chủ đề 15 | 1, 5, 9 |

Lý do của I-193: đã bỏ bạo kích để tránh may rủi thì né theo xác suất cũng là may rủi cùng loại. Một đòn trượt vì xui làm người chơi thấy thua oan, trái với tiêu chí 3 (hiểu vì sao thắng thua).

### Năm phương án tính né tránh

Đề xuất ngày 2026-11-13, chờ chọn. Cả năm đều không dùng xác suất (D-016).

| Phương án | Luật | Điểm mạnh | Điểm yếu |
|---|---|---|---|
| A. Trừ thẳng (I-210) | Mỗi đòn nhận vào bị trừ N sát thương | Dễ hiểu nhất | Giống hệt chỉ số thủ, nên thừa một chỉ số. Đòn nhỏ thành 0: quân yếu vô dụng trước quân có né |
| B. Phần trăm (I-211) | Mỗi đòn giảm 20% hoặc 40%, làm tròn | Công bằng với đòn to lẫn đòn nhỏ | Khó nhẩm; với thang 0 đến 10 thì làm tròn hay cho kết quả bất ngờ |
| C. Lượt né (I-212) | Mỗi lượt của địch, đòn đầu tiên chỉ gây một nửa (làm tròn lên); các đòn sau gây đủ | Thứ tự đánh thành lựa chọn; quân rẻ có việc: đánh trước để phá né | Phải hiện rõ trên quân là còn né hay đã hết |
| D. Cần chỗ để né (I-213) | Trừ 2 sát thương khi còn ít nhất 2 ô trống kề bên; bị vây thì mất né | Thưởng cho việc bao vây, vị trí quan trọng hơn | Khó nhìn ra nhất: phải đếm ô trống quanh quân |
| E. Trần sát thương (I-214) | Một đòn không bao giờ gây quá 4 máu | Khác hẳn thủ: thủ chặn đòn nhỏ, né chặn đòn lớn. Không cần nhớ trạng thái | Quân mạnh mất tác dụng trước quân có né; phải có nhiều đòn nhỏ mới hạ được |

Cùng một tình huống cho cả năm: mèo đầy máu, trong lượt của địch bị chó đánh (7 sát thương) và kiến đánh (2 sát thương).

| Phương án | Chó đánh | Kiến đánh | Mèo mất tổng cộng | Ghi chú |
|---|---|---|---|---|
| Không có né | 7 | 2 | 9 | |
| A, né 2 | 5 | 0 | 5 | Kiến không làm gì được |
| B, giảm 40% | 4 | 1 | 5 | 7 x 0,6 = 4,2 làm tròn 4; 2 x 0,6 = 1,2 làm tròn 1 |
| C, chó đánh trước | 4 | 2 | 6 | Né bị chó "tiêu" mất |
| C, kiến đánh trước | 7 | 1 | 8 | Kiến phá né, chó đánh đủ |
| D, mèo còn chỗ né | 5 | 0 | 5 | Như phương án A |
| D, mèo bị vây | 7 | 2 | 9 | Mất né hoàn toàn |
| E, trần 4 | 4 | 2 | 6 | |

Nhận xét:

- **Khuyên chọn C.** Nó là phương án duy nhất mà người chơi đối diện quân có né phải nghĩ thêm một bước (đánh bằng con nào trước), tức là thêm lựa chọn đáng cân nhắc (tiêu chí 1) mà không thêm phép tính. Nó cũng cho quân rẻ như kiến một vai trò trong đánh nhau.
- **Lựa chọn thứ hai là E.** Luật một câu, không có trạng thái phải nhớ, và làm thủ với né thành hai chỉ số khác nhau thật sự.
- **Không khuyên A:** nếu né chỉ là trừ thẳng thì nên gộp luôn vào thủ, đỡ một chỉ số.

### Né của một đội (2026-11-13)

Tham khảo game gốc và dòng game Super Robot (I-217 đến I-220):

- Mỗi quân là một **đội** nhiều con, ví dụ chuồn chuồn 10 đến 15 con.
- Có hai dạng né: **né một phần** (10 sát thương còn 4, thể hiện bằng một phần số con thoát được) và **né hoàn toàn**.
- Hai dạng nối với nhau bằng một luật: nếu sau khi né một phần mà sát thương còn lại vẫn đủ hạ cả đội thì chuyển thành né hoàn toàn.

Ví dụ với mức né "10 còn 4" (giảm 60%), đội chuồn chuồn bị bắn một đòn 10 sát thương:

| Đội còn | Sát thương sau khi né một phần | Kết quả | Dạng né |
|---|---|---|---|
| 10 con | 4 | Còn 6 con | Một phần |
| 6 con | 4 | Còn 2 con | Một phần |
| 5 con | 4 | Còn 1 con | Một phần |
| 4 con | 4, đủ hạ cả đội | Còn 4 con | Hoàn toàn |
| 2 con | 4, đủ hạ cả đội | Còn 2 con | Hoàn toàn |

**Chỗ còn thiếu: khi nào né kích hoạt?** Luật trên chưa nói đòn nào được né. Có ba khả năng:

- Né luôn kích hoạt: theo dòng cuối của bảng, đội có né không bao giờ chết.
- Né kích hoạt theo xác suất: trái với D-016 (không dùng xác suất), và ở lúc đội còn ít con nó thành đúng kiểu "hụt hoặc chết" may rủi nhất.
- Né kích hoạt theo một luật cố định mà người chơi nhìn thấy trước. Đây là hướng được đề xuất.

Ba cách kích hoạt cố định:

| Cách | Luật | Nhận xét |
|---|---|---|
| Lượt né (I-221), phương án gọn nhất | Mỗi lượt của địch, đòn đầu tiên đánh vào đội được né; các đòn sau gây đủ | Muốn hạ đội có né phải đánh hai đòn trong một lượt: đòn đầu để phá né, đòn sau để hạ. Người chơi thấy trước toàn bộ |
| Số lần né mỗi màn (I-222) | Mỗi đội có ví dụ 2 lần né, hồi ở nhà cứu thương | Gần với lệnh né chắc chắn của dòng game robot; thêm một con số phải theo dõi trên mỗi đội |
| Chỉ né đòn bắn xa (I-223) | Đòn bắn xa thì né, đòn đánh gần thì không | Dễ hiểu, nhưng quân bắn xa gần như vô dụng trước quân có né |

Ghép ý này với lượt né, đội chuồn chuồn còn 2 con bị hai quân địch bắn trong cùng một lượt:

1. Đòn đầu: 10 sát thương, né một phần còn 4, vẫn đủ hạ cả đội nên né hoàn toàn. Đội còn 2 con.
2. Đòn thứ hai: không còn né, nhận đủ. Đội bị hạ.

**Một điểm lạ của luật "chuyển thành né hoàn toàn":** trong bảng trên, đội còn 5 con kết thúc với 1 con, nhưng đội còn 4 con lại kết thúc với 4 con. Đội yếu hơn ra khỏi cùng một đòn lại khoẻ hơn. Có thể chấp nhận (đội ít con thì dễ lẩn hết), hoặc dùng biến thể I-224: đòn được né không bao giờ hạ cả đội, luôn còn ít nhất 1 con. Với biến thể này đội 5 con và đội 4 con đều còn 1 con.

**Làm rõ thêm (I-227):** né gồm hai chỉ số.

- **Tỷ lệ né:** khả năng né được một đòn, không phải 100% (ví dụ 5%).
- **Tỷ lệ giảm sát thương:** khi né được thì đòn giảm bao nhiêu.

Tỷ lệ né hiểu theo nghĩa xác suất thì trái với D-016. Ba đường đi, chờ chọn:

| Đường | Tỷ lệ né nghĩa là gì | Hệ quả |
|---|---|---|
| Xác suất thật | Mỗi đòn tung ngẫu nhiên | Phải đảo D-016. Đây sẽ là yếu tố may rủi duy nhất trong đánh nhau. Cần các điều kiện ở I-229 |
| Thanh né (I-228), nên chọn | Mỗi lần bị đánh thanh né tăng thêm đúng tỷ lệ né; đầy 100 thì đòn kế được né | Giữ D-016 và giữ đủ hai chỉ số. Tỷ lệ 25% là cứ 4 đòn né 1 đòn, ai cũng thấy trước |
| Đòn đầu mỗi lượt (I-221) | Không còn chỉ số tỷ lệ né, chỉ còn tỷ lệ giảm sát thương | Giữ D-016, luật gọn nhất, nhưng mất một chỉ số |

Ví dụ thanh né với tỷ lệ né 50% và tỷ lệ giảm 60%: đòn thứ nhất trúng đủ, thanh lên 50; đòn thứ hai trúng đủ, thanh lên 100; đòn thứ ba được né, 10 sát thương còn 4, thanh về 0.

Dù chọn đường nào, tỷ lệ né 5% là quá thấp cho một ván 8 đến 15 lượt (I-230).

**Né cộng dồn (I-231, đã chốt ở D-019):** mỗi lần bị đánh mà không né được thì lần sau tỷ lệ né được cộng thêm đúng bằng tỷ lệ gốc; né được thì về lại tỷ lệ gốc. Kiến gốc 2%: 2%, 4%, 6%, ... cho tới khi né được.

Đây là xác suất; D-016 đã bị thay bởi D-019. So với xác suất thường, cách này công bằng hơn: không thể xui mãi, và sau một lần né thì tỷ lệ tụt về gốc nên khó né liên tiếp.

Số đã tính (I-232):

| Tỷ lệ gốc | Trung bình bao nhiêu đòn thì né được một lần | Tỷ lệ né thực tế | Chắc chắn né ở đòn thứ | Khả năng né ít nhất một lần trong 4 đòn |
|---|---|---|---|---|
| 2% | 8,5 | khoảng 12% | 50 | 19% |
| 5% | 5,3 | khoảng 19% | 20 | 42% |
| 10% | 3,7 | khoảng 27% | 10 | 70% |
| 15% | 2,9 | khoảng 34% | 7 | 87% |
| 20% | 2,5 | khoảng 40% | 5 | 96% |

Bốn vấn đề cần biết:

1. **Vẫn là may rủi.** Phần xem trước không còn cho một con số chắc chắn, mà phải cho hai kết quả kèm tỷ lệ.
2. **Con số gốc không phải là tỷ lệ né thật.** Ghi "2%" nhưng thực tế né khoảng 12%. Phải hiện tỷ lệ hiện tại trên quân, không chỉ tỷ lệ gốc (I-233).
3. **Tỷ lệ gốc thấp thì gần như không ai thấy né.** Một đội thường chỉ bị đánh 3 đến 5 đòn là hết. Với gốc 2%, phần lớn các đội chết mà chưa né được lần nào.
4. **Ghép với luật "còn ít con thì né hoàn toàn" (I-220) thì đòn kết liễu thành tung xúc xắc** (I-235): né được thì đội sống nguyên, không thì chết.

Điểm hay của cách này: tỷ lệ tăng dần và ai cũng thấy, nên bên tấn công có một lựa chọn là cho quân rẻ đánh trước vào đội đang có tỷ lệ né cao, để nếu bị né thì chỉ mất đòn rẻ và tỷ lệ tụt về gốc.

**Chuyện mồi né (I-238, đang suy nghĩ):** người chơi cho quân rẻ đánh trước vào đội đang có tỷ lệ né cao, để nếu bị né thì chỉ mất đòn rẻ và tỷ lệ tụt về gốc cho đòn chính.

Phép tính (I-239). Gọi tỷ lệ né hiện tại của mục tiêu là c, tỷ lệ gốc là p:

- Đánh thẳng đòn chính: bị né với khả năng c.
- Mồi trước rồi mới đánh đòn chính: bị né với khả năng c + p − c x c.

Vậy mồi chỉ có lợi khi c lớn hơn căn bậc hai của p. Dưới ngưỡng đó, đòn mồi trượt né sẽ cộng thêm tỷ lệ và làm đòn chính dễ bị né hơn.

| Tỷ lệ gốc | Mồi có lợi khi tỷ lệ hiện tại trên | Tức là sau bao nhiêu đòn liên tiếp không né được |
|---|---|---|
| 1% | 10% | 10 |
| 2% | 14% | 7 |
| 5% | 22% | 4 |
| 10% | 32% | 3 |
| 20% | 45% | 2 |

Hai điều rút ra:

- Với tỷ lệ gốc nhỏ như 1% đến 2% đã chọn, mồi né gần như không bao giờ đáng làm, vì một đội hiếm khi sống qua 7 đến 10 đòn.
- Mồi né đã có giá sẵn (I-247, theo ý phản đòn ở I-246): đội né được thì còn nhiều con hơn nên phản đòn mạnh hơn, và quân mồi cận chiến phải ăn đòn phản đó. Quân bắn xa không bị phản đòn nên thành quân chuyên phá né.

Đã chọn để nguyên và thử trên prototype (D-020). Các cách xử lý dưới đây gác lại, dùng nếu sau khi thử vẫn thấy mồi né là vấn đề:

| Cách | Luật | Nhận xét |
|---|---|---|
| Để nguyên (I-241), nên chọn | Không thêm luật | Mồi là lựa chọn có điều kiện và có giá; thử trên prototype rồi mới quyết |
| Đòn yếu không tính (I-242) | Đòn dưới 2 sát thương không kích hoạt né, không cộng dồn | Chặn việc mồi bằng quân gần như vô hại |
| Né xong giảm một nửa (I-243) | Né được thì tỷ lệ giảm một nửa, không về gốc | Mồi kém hiệu quả; tỷ lệ né thực tế tăng, phải tính lại |
| Cộng dồn trong một lượt (I-244) | Đầu lượt sau về gốc | Ít thứ phải nhớ; né hiếm hơn nhiều |
| Né xong phản mạnh (I-245) | Đội vừa né được thì đòn phản mạnh hơn | Tăng giá của việc đánh hụt |

**Công cụ cân bằng (I-240):** giá trị của né gần bằng tỷ lệ né thực tế nhân tỷ lệ giảm sát thương. Gốc 10% (thực tế 27%) với mức giảm 60% thì đội đó chịu ít hơn khoảng 16% sát thương; các chỉ số khác của nó nên thấp đi tương ứng.

**Về hình ảnh (I-225, I-226):** nên để mỗi đội đúng 10 con và máu chính là số con, để nhìn là biết máu. Ô trên màn hình dọc quá nhỏ cho 10 con, nên trên bản đồ hiện 1 đến 3 con đại diện kèm con số; cả đội và cảnh một phần số con né đi hiện trong một khung đánh nhau ngắn, bỏ qua được.

## 5. Cứ điểm (toà nhà)

| | Nội dung | Phase |
|---|---|---|
| Đề xuất | Nhiều loại nhà, mỗi loại một chức năng (I-177) | 1, 5 |
| Đề xuất | Nhà chính: mỗi bên một căn lúc đầu màn, cho nhiều tài nguyên (I-178) | 1 |
| Đã chốt | Nhà chính chỉ là một loại nhà có máu và tài nguyên mỗi lượt vượt trội, không có luật riêng. Một số màn có thêm 1 đến 2 nhà loại này trên map để bên chiếm được snowball (I-206, D-017) | 1 |
| Đã thay | Mỗi phe một trụ sở (nhà lớn), không có nhà lớn vô chủ (D-267). Ý cũ: ~~nhà lớn trung lập đặt giữa bản đồ làm điểm tranh chính~~ (I-208) | 1, 3 |
| Đề xuất | Nhà thường: to, vừa, nhỏ; cho tài nguyên cố định tuỳ loại (I-179) | 1 |
| Đề xuất | Nhà cứu thương (I-180) | 5 |
| Đề xuất | Nhà phòng thủ mạnh (I-181) | 5 |
| Đề xuất | Thông số: máu, tỷ lệ hồi máu, kháng chiếm, tỷ lệ cộng từng loại tài nguyên (I-182) | 1 |
| Đề xuất | Thông số gợi ý thêm (I-197), xem bảng bên dưới | 1, 5 |
| Đã chốt | Chỉ quân lính bộ chiếm được nhà (I-269, D-026, thay D-022) | 1 |
| Đề xuất | Loài nào là lính bộ: "chiếm được nhà" là một cờ theo loài; vùng 1 chỉ kiến chiếm được, chó và mèo thì không (I-270). Để dành: sẽ bàn khi tới phần phân chia binh chủng | 1 |
| Đã chốt | Luật chiếm theo game gốc (D-027): chiếm là một lệnh riêng, lượt đó quân không đánh được (I-265); mỗi lượt trừ máu nhà một lượng bằng máu của quân đang chiếm (I-198); quân chiếm rời ô hoặc bị hạ thì máu nhà về đầy ngay (I-266); quân địch đang đứng trên nhà thì nhà đó không gọi được quân (I-264) | 1 |
| Đã chốt | Nhà bị chiếm xong thì đổi chủ và đầy máu lại ngay (I-258, D-024) | 1 |
| Đã thay | ~~Nhà nào gọi được quân là tuỳ cấu hình của nhà đó (I-254, D-023)~~. Nay gọi quân thuộc loại nhà, màn nào cũng vậy (D-056) | 1 |
| Đề xuất | Mỗi nhà là một bộ cấu hình; các loại nhà trong bảng dưới chỉ là cấu hình mẫu, từng màn chỉnh riêng được (I-255, I-256) | 1, 3 |
| Đã chốt | Nhà đang bị chiếm dở vẫn cho tài nguyên (I-260, D-025) | 1 |
| Đã chốt | "Chiếm dở" nghĩa là: thanh máu nhà đã bị trừ nhưng chưa về 0 nên chưa đổi chủ; tài nguyên vẫn về chủ hiện tại, đủ số; bên đang chiếm chưa nhận gì; nhà trung lập không cho ai (I-261, D-027) | 1 |
| Đã chốt | "Tỷ lệ hồi máu" của nhà đổi nghĩa: là số máu nhà hồi mỗi đầu lượt cho quân phe mình đứng trên nó; nhà không tự hồi (I-272, D-028) | 1 |
| Đã chốt | Quân đứng trên nhà mình: nhà nào cũng hồi, mỗi máu tốn 10% giá quân; luật và tỷ lệ sẽ cập nhật thêm khi làm (I-279, D-029) | 1 |
| Đề xuất | Số hồi mẫu: nhà nào cũng 2 máu mỗi lượt, nhà cứu thương 4; không đủ tài nguyên thì không hồi (I-282) | 1, 5 |
| Đã thay | ~~Nhân nền kinh tế lên 10 lần (I-281)~~. Đã chốt nhân 1000: lương thực tính theo hàng nghìn như tiền game gốc (D-071) | 1 |
| Đã chốt | Nhà nào cũng mất ít nhất 2 lượt mới chiếm xong: nhà nhỏ 15 máu (I-275). Kháng chiếm mặc định 0, trừ nhà phòng thủ (I-276). D-030 | 1 |
| Đã chốt | Số nhà mỗi màn ít, không nhiều như game gốc (I-280, D-031) | 1 |
| Đề xuất | Con số nháp: bản đồ 8 x 11 có 3 đến 5 nhà ở các màn đầu, về sau 7 đến 9 (I-277). Mỗi bên bắt đầu với 1 nhà lớn và 1 nhà nhỏ, giữa bản đồ 1 đến 3 nhà trung lập (I-278) | 1, 3 |
| Gác lại | Bỏ hẳn thông số hồi máu (I-271); hồi máu không tốn tài nguyên (I-273); hồi máu tốn một giá cố định (I-274) | – |
| Gác lại | Nhà bị chiếm dở ngừng cho tài nguyên (I-262), hoặc cho ít dần theo máu còn lại (I-263) | – |
| Gác lại | Mọi quân mặt đất chiếm được nhà (I-251, D-022 đã bị thay); chỉ số "sức chiếm" theo loài (I-268) | – |

Ví dụ một lần chiếm theo số nháp: nhà thường to của bên A có 20 máu, mỗi lượt cho 2 lương thực. Đội kiến 8 con của bên B đứng lên nhà và ra lệnh chiếm mỗi lượt. Nếu giữa chừng đội kiến rời ô hoặc bị hạ thì máu nhà về lại 20 ngay.

| Lượt | Máu nhà | Chủ nhà | Lương thực về ai |
|---|---|---|---|
| Trước khi bị chiếm | 20 | A | A nhận 2 |
| B chiếm lượt 1 | 12 | A (đang bị chiếm dở) | A vẫn nhận 2 |
| B chiếm lượt 2 | 4 | A (đang bị chiếm dở) | A vẫn nhận 2 |
| B chiếm lượt 3 | 0, đầy lại 20 | B | B nhận 2 |

### So với game gốc (tra ngày 2026-11-13)

Sau khi xem bảng này, đã chốt làm theo game gốc ở phần luật chiếm nhà (D-026, D-027). Bảng dưới đã cập nhật theo đó; các dòng còn "Khác" là chỗ cố ý khác game gốc và vẫn giữ.

Chỉ tham khảo cơ chế. Nguồn: [StrategyWiki](https://strategywiki.org/wiki/Advance_Wars%3A_Dual_Strike/Gameplay), [GameSpot](https://www.gamespot.com/articles/advance-wars-2-black-hole-rising-walkthrough/1100-6072205), [Advance Wars Wiki](https://advancewars.fandom.com/wiki/Base_Capture). Dòng 7 là theo trí nhớ về game, các nguồn tra được không nói thẳng.

| # | Điểm | Game gốc | Game mình | |
|---|---|---|---|---|
| 1 | Ai chiếm được | Chỉ hai loại lính bộ | Chỉ quân lính bộ (D-026) | Giống |
| 2 | Thanh chiếm | Mọi nhà đều 20 điểm | Mỗi nhà một lượng máu riêng, có kháng chiếm (I-182) | Khác |
| 3 | Mỗi lượt trừ | Bằng máu hiện tại của quân, tối đa 10 | Bằng máu của quân, tức số con còn lại của đội (D-027) | Giống |
| 4 | Chiếm và đánh | Chiếm là lệnh riêng, lượt đó không đánh được | Như game gốc (D-027) | Giống |
| 5 | Bỏ dở (rời ô hoặc bị hạ) | Thanh chiếm về đầy ngay | Như game gốc (D-027) | Giống |
| 6 | Chiếm xong | Đổi chủ, thanh chiếm đầy lại | Đổi chủ, đầy máu lại ngay (D-024) | Giống |
| 7 | Đang bị chiếm dở | Vẫn là của chủ cũ, vẫn cho tiền đủ số | Vẫn cho tài nguyên (D-025) | Giống |
| 8 | Địch đứng trên nhà gọi quân | Nhà đó không gọi được quân | Như game gốc (D-027) | Giống |
| 9 | Quân đứng trên nhà mình | Đầu lượt hồi 2 máu, tốn tiền theo số máu hồi | Chưa bàn (I-267) | ? |
| 10 | Thắng | Chiếm nhà chính hoặc diệt hết quân | Chiếm hết cứ điểm, không kết thúc sớm (D-017, D-018) | Khác |
| 11 | Tài nguyên | Một loại, mỗi nhà cho như nhau | Hai loại, mỗi nhà cho một lượng riêng (D-021, I-182) | Khác |

### Bốn điểm còn bỏ ngỏ, tham khảo game gốc (tra ngày 2026-11-13)

Bốn điểm này tham khảo game gốc. Cột cuối là đề xuất ban đầu. Kết quả: điểm 1 và 3 chốt theo đề xuất (D-028, D-030); điểm 2 chọn theo game gốc, nhà nào cũng hồi và tốn 10% giá quân mỗi máu (D-029); điểm 4 chốt hướng ít nhà (D-031). Nguồn: [Giant Bomb](https://www.giantbomb.com/games/3030-12719/), [StrategyWiki](https://strategywiki.org/wiki/Advance_Wars%3A_Dual_Strike/Gameplay), [RPGHQ](https://rpghq.org/forums/viewtopic.php?p=49696), [Destructoid](https://www.destructoid.com/what-is-the-biggest-map-size-you-can-make-in-advance-wars-12-re-boot-camp/), [ludo.guide](https://www.ludo.guide/guide/advance-wars/design-map-restrictions). Chưa tìm được số nhà của từng màn trong chiến dịch của game gốc.

| Điểm | Game gốc | Đề xuất cho game mình |
|---|---|---|
| Nhà tự hồi máu | Không có. Thanh chiếm chỉ có hai trạng thái: đang bị chiếm, hoặc đầy | Bỏ nghĩa cũ; giữ thông số nhưng đổi nghĩa thành hồi máu cho quân (I-272) |
| Quân đứng trên nhà mình | Đầu lượt hồi 2 máu; mỗi máu tốn 10% giá quân; nhà nào cũng hồi (nhà thường cho quân mặt đất, sân bay cho quân bay, cảng cho tàu) | Mỗi nhà một số hồi riêng: nhà lớn 2, nhà to 1, nhà nhỏ 0, cứu thương 4. Không tốn tài nguyên (I-272, I-273) |
| Số của các loại nhà | Nhà nào cũng như nhau: 20 điểm chiếm, cho 1000 tiền mỗi lượt (bằng giá quân rẻ nhất), che chắn 3 sao, nhà chính 4 sao. Khác nhau ở chức năng | Giữ máu và tài nguyên khác nhau; sửa hai chỗ theo game gốc: tối thiểu 2 lượt mới chiếm xong, kháng chiếm mặc định 0 (I-275, I-276) |
| Số nhà mỗi màn | Trình dựng màn: bản đồ tối đa 30 x 20, tối đa 60 nhà, tức trần 10% số ô | 5% đến 10% số ô: 3 đến 5 nhà ở màn đầu, tới 7 đến 9 về sau (I-277, I-278) |

Lưu ý sau D-033 (tách máu và số con): bảng dưới còn theo thang cũ, đội 10 máu. Theo thang mới thì lượng trừ mỗi lượt là số con; số nháp cho đội kiến 30 con là nhà thường nhỏ 45, nhà thường to 60, nhà lớn 90 (I-327).

Bảng thông số nhà theo thang máu mới đã chuyển sang trang [Công trình](cong-trinh.md) (D-055). Hai bảng dưới giữ để đối chiếu.

Bảng thông số nhà, bản nháp 2 (theo D-028 đến D-030; con số vẫn chỉnh được khi chơi thử):

| Thông số | Nghĩa | Nhà lớn | Nhà thường nhỏ | Nhà thường to | Nhà cứu thương | Nhà phòng thủ |
|---|---|---|---|---|---|---|
| Máu | Hết thì đổi chủ | 30 | 15 | 20 | 15 | 30 |
| Kháng chiếm | Giảm lượng máu bị trừ mỗi lượt | 0 | 0 | 0 | 0 | 3 |
| Số lượt chiếm | Với đội đầy 10 máu | 3 | 2 | 2 | 2 | 5 |
| Hồi máu cho quân | Mỗi đầu lượt, cho quân phe mình đứng trên nhà; nhà nào cũng hồi (D-029). Số mẫu: I-282 | 2 | 2 | 2 | 4 | 2 |
| Giá hồi máu | 10% giá quân cho mỗi máu (D-029); tỷ lệ sẽ cập nhật khi làm | như nhau | như nhau | như nhau | như nhau | như nhau |
| Lương thực mỗi lượt | Quân rẻ nhất giá 1 | 3 | 1 | 2 | 0 | 0 |
| Xăng mỗi lượt | Từ phase 5 | 1 | 0 | 1 | 0 | 0 |
| Che chắn | Giảm sát thương cho quân đứng trong | 3 | 1 | 2 | 1 | 4 |
| Gọi quân | Mặc định của cấu hình mẫu; từng nhà chỉnh được (D-023) | Có | Không | Có | Không | Không |
| Chức năng riêng | | Không có (D-017) | – | – | Hồi máu nhiều nhất | Bắn quân địch đứng kề |

Bảng thông số nhà, bản nháp 1 (I-182 và I-197), đã cũ sau D-027; giữ lại để đối chiếu:

| Thông số | Nghĩa | Nhà chính | Nhà thường nhỏ | Nhà thường to | Nhà cứu thương | Nhà phòng thủ |
|---|---|---|---|---|---|---|
| Máu | Hết thì đổi chủ | 30 | 10 | 20 | 15 | 30 |
| Hồi máu | Mỗi lượt không bị chiếm thì hồi. Không còn tác dụng sau D-027, chờ quyết (I-271) | 5 | 5 | 5 | 5 | 10 |
| Kháng chiếm | Giảm lượng máu bị trừ mỗi lượt | 2 | 0 | 0 | 0 | 3 |
| Lương thực mỗi lượt | | 3 | 1 | 2 | 0 | 0 |
| Xăng mỗi lượt | Từ phase 5 | 1 | 0 | 1 | 0 | 0 |
| Che chắn | Giảm sát thương cho quân đứng trong | 3 | 1 | 2 | 1 | 4 |
| Gọi quân | Mặc định của cấu hình mẫu; từng nhà chỉnh được (D-023) | Có | Không | Có | Không | Không |
| Chức năng riêng | | Không có (D-017) | – | – | Hồi 2 máu mỗi lượt cho quân đứng trong | Bắn quân địch đứng kề |

## 6. Tài nguyên

| | Nội dung | Phase |
|---|---|---|
| Đã chốt | Chỉ hai loại: lương thực và xăng; không thêm tài nguyên thứ ba. Xăng giữ vai của "vật liệu" trong Game Boy Wars 3 (I-183, D-062) | 1, 5 |
| Đề xuất | Mỗi loại một việc: lương thực để gọi quân, xăng để chạy item và máy móc. Các phase đầu chỉ có lương thực (I-196) | 1, 5 |
| Đã chốt | Xăng để gọi quân có máy móc: quân thường chỉ tốn lương thực, quân cưỡi máy tốn thêm xăng; item cũng tốn xăng (I-248, D-021) | 5 |
| Đã chốt | Có nguồn xăng (trước gọi là kho xăng): loại công trình riêng, chiếm được thì cho xăng mỗi vòng; số ở trang [Công trình](cong-trinh.md) (I-475, D-057) | 5 |
| Đã chốt | Mỗi đội một kho xăng chung có mức tối đa, cộng dồn mỗi vòng; xe thiếu xăng đứng trên nhà nào cũng được đổ lại; nguồn xăng làm kho tăng nhanh hơn. Chi tiết ở trang [Công trình](cong-trinh.md), phần 3 (I-487, D-060) | 5 |

## 7. Màn chơi

| | Nội dung | Phase |
|---|---|---|
| Đã chốt | Thắng bằng cách chiếm hết cứ điểm trên map (I-174, D-017). Màn có thời gian thì tạm bỏ qua | 1 |
| ? | Đầu màn mỗi phe có gì? (I-175) | 2 |
| Đề xuất | Mở màn: mỗi phe bắt đầu với 1 nhà chính (nhà lớn); dựa vào tài nguyên tích luỹ để tạo thêm quân, rồi chiếm các nhà trống xung quanh (I-295) | 1 |
| Đã thay | Lương thực và xăng đầu màn làm như game gốc: không đặt riêng, lượt 1 nhận thu từ nhà đang giữ như mọi lượt (D-073). Ý cũ: ~~có sẵn lương thực đủ gọi 1 đến 2 quân ngay lượt đầu~~; nhà trống gần nhất cách nhà lớn 2 đến 3 ô (I-296) | 1 |
| Đề xuất | Nhà trống xếp thành ba vòng: sát nhà mình, giữa bản đồ, sát nhà địch; ván đi qua ba nhịp mở rộng, đụng độ, công nhà (I-297) | 1, 3 |
| ? | Mang toàn bộ quân hay một số cố định chọn trước? (I-176) | 2 |
| Loại | Thắng khi chiếm nhà chính của địch (I-199): không chọn | – |
| Loại | Kết thúc sớm khi một bên hết quân và hết nhà gọi quân (I-207): không chọn, phải chiếm cho hết (D-018) | – |
| Đề xuất | Đầu màn: nhà chính và vài quân xếp sẵn theo màn. Người chơi chọn trước một số loài cố định, ví dụ 4, được gọi trong màn đó (I-200) | 2 |
| Gác lại | Mục 5 trong ghi chú gốc còn một gạch đầu dòng viết dở ("có"): chỉ có một chữ, không đoán được ý; nhớ ra thì ghi thành ý mới | – |

Vòng lặp một lượt và cách điều khiển trên điện thoại: xem [gameplay.md](gameplay.md).

## 8. Giữ chân

| | Nội dung | Phase |
|---|---|---|
| ? | Bắt đầu game có gì, qua mỗi màn nhận được gì? (I-184) | 6 |
| Đề xuất | Cường hoá từng binh chủng hoặc cường hoá chung (I-185) | 6 |
| Đề xuất | Mua thêm binh chủng trong shop bằng tiền thắng trận (I-188) | 6 |
| Đề xuất | Nhiệm vụ (I-189) | 6 |
| Đề xuất | Chơi lại màn đã qua để nhận tài nguyên; màn đã thắng cho skip (I-190) | 6 |
| Đề xuất | Quà hằng ngày (I-186) | 8 |
| Đề xuất | Xem quảng cáo nhận thêm thưởng (I-187) | 8 |
| Đề xuất | Thể lực: mỗi màn tốn bao nhiêu, hồi nhanh chậm thế nào (I-191) | 8 |
| Đề xuất | Cường hoá theo chiều ngang (mở kỹ năng, biến thể), hoặc cộng chỉ số có trần theo vùng (I-201) | 6 |
| Đề xuất | Loài mới mở qua cốt truyện; shop bán item và trang bị (I-202) | 6 |
| Đề xuất | Bản đầu không có thể lực hoặc rất rộng rãi; quảng cáo chỉ là loại tự nguyện (I-203) | 8 |
| Đề xuất | Bản đồ thế giới (I-125). Đã chốt: một đến ba sao mỗi màn theo độ khó đã thắng (D-081) | 3, 6 |
| Đã chốt | Có vòng chơi lại và cày; màn sau khó dần, cày thì dễ thở hơn (D-076). Chi tiết đề xuất ở trang [Nâng cấp](nang-cap.md) | 6 |
| Đang xét | Nâng cấp nhà và đơn vị bằng điểm thắng màn (I-527); theo kiểu kỹ năng của phần 3 game gốc: tối đa 4 ô, mỗi cái cộng nhỏ 5% đến 12% (I-528); tiền trong màn không mang sang (I-529); nâng cấp nhà là khoản cộng của phe, không đổi số loại nhà (I-530); mở từ vùng 2 (I-531) | 6 |

Hai điểm cần cẩn thận ở phần này:

- **Cường hoá và cân bằng.** Game chiến thuật hay ở chỗ thắng bằng nước đi. Nếu cộng chỉ số không giới hạn thì màn nào cũng thắng được bằng cách cày, và việc dựng màn cho vừa sức trở nên bất khả thi vì không biết người chơi mạnh cỡ nào.
- **Thể lực.** Thể lực giới hạn số màn chơi mỗi ngày. Với game mới ra, ít nội dung, nó thường đuổi người chơi đi trước khi họ kịp thích game.

## Chỗ ghi chú mới khác với các bản nháp trước

| Bản nháp trước | Ghi chú ngày 2026-11-13 | Xử lý |
|---|---|---|
| Một tài nguyên (I-155) | Lương thực và xăng (I-183) | Đã đổi; xăng vào từ phase 5 (I-196) |
| Chỉ kiến chiếm được, mất 2 lượt (I-156) | Nhà có thanh máu (I-182) | Đã đổi (I-198); I-156 gác lại |
| Thắng khi chiếm ổ chính hoặc diệt hết ([gameplay.md](gameplay.md)) | Chủ yếu là chiếm hết cứ điểm (I-174) | Phải chiếm hết (D-017); I-199 loại |
| Huy hiệu hình bóng con vật (I-100) | Nhân hoá, hơi bựa (I-165) | Đã đổi; I-100 gác lại |
| Không may rủi (I-040) | Có chỉ số né tránh (I-172) | Đã chọn né cộng dồn có xác suất (D-019, thay D-016). Bạo kích vẫn không có |
