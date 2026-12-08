# Chỉ số đơn vị, đợt đầu

**Trạng thái:** thuật ngữ và đội hình hai phe đã chốt (D-041, D-042). Mọi con số là đề xuất, chưa chốt; chúng nằm trong file cấu hình khi code và sẽ đổi sau khi chơi thử (D-032). Viết ngày 2026-11-15.

File này dùng cho các màn đầu: phe trong nhà (phe mình) đấu phe ngoài vườn. Các màn của vùng 1: [vung-1.md](vung-1.md). Nó thay phần số liệu của [units.md](units.md) cho đợt này; units.md vẫn là kho chung cho các binh chủng về sau. Số hiệu I-xxx trỏ về [../ideas.md](../ideas.md), D-xxx trỏ về [../decisions.md](../decisions.md).

## 1. Ba từ cần thống nhất (D-041)

| Từ | Nghĩa | Ví dụ |
|---|---|---|
| **Binh chủng** | Loại đơn vị. Quyết định mọi chỉ số và luật | Bộ binh, xe jeep, xe tăng |
| **Đơn vị** | Một ô quân trên bản đồ, thuộc một binh chủng. Người chơi chọn, đi, ra lệnh cho đơn vị | Một đội kiến cầm súng |
| **Cá thể** | Từng con nhỏ (hoặc từng chiếc xe) trong một đơn vị | 30 con kiến trong đội; 3 chiếc xe tăng |

Binh chủng cho bộ số chính. Con vật chỉnh nhẹ bộ số đó: mỗi loài một điểm mạnh nhỏ và một điểm yếu nhỏ (D-045, phần 3, mục "Đặc tính loài"). Kiến và chuột đều là bộ binh, khắc chế và giá như nhau, nhưng kiến chiếm nhà giỏi hơn còn chuột chạy nhanh hơn.

## 2. Đội hình hai phe (D-042; màn nhận đơn vị theo D-064)

| Binh chủng | Phe trong nhà (mình) | Có từ màn | Phe ngoài vườn (địch) |
|---|---|---|---|
| Bộ binh | Kiến cầm súng | 1 | Chuột |
| Xe jeep | Chó | 3 | Sóc |
| Xe tăng | Mèo | 4 | Gấu mèo |
| Trực thăng | Vẹt nhỏ | 5 | Chim sẻ |
| Máy bay vận chuyển | Bồ câu | 8 | Ngỗng |

## 3. Bảng chỉ số

Mỗi binh chủng có bộ số riêng ở mọi chỉ số (D-044). Không chỉ số nào để mặc định giống nhau cho tất cả; chỗ nào hai binh chủng trùng số là vì cùng vai trò ở chỉ số đó.

### Thẻ từng loài: số dùng trong game (D-048)

Mỗi loài một thẻ, xếp theo cặp cùng binh chủng: bên trái là phe trong nhà, bên phải là phe ngoài vườn. Hai con cùng binh chủng không có bộ số giống hệt nhau: điểm mạnh có dấu ▲, điểm yếu có dấu ▼. Hai con trong một cặp khác nhau nhiều, khác giá, và so thẳng với nhau (D-053, D-054): một con nặng, thắng khi đụng mặt; một con nhẹ, thắng nhờ nhanh, rẻ hoặc đông. Số trên thẻ là số cuối cùng mà game dùng.

<!--the-loai-->
| Chỉ số | Kiến | Chuột | Chó | Sóc | Mèo | Gấu mèo | Vẹt nhỏ | Chim sẻ | Bồ câu | Ngỗng |
|---|---|---|---|---|---|---|---|---|---|---|
| Biểu tượng | 🐜 | 🐭 | 🐕 | 🐿️ | 🐈 | 🦝 | 🦜 | 🐦 | 🕊️ | 🪿 |
| Phe | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn |
| Binh chủng | Bộ binh | Bộ binh | Xe jeep | Xe jeep | Xe tăng | Xe tăng | Trực thăng | Trực thăng | Máy bay vận chuyển | Máy bay vận chuyển |
| Có từ màn | 1 | 1 | 3 | 3 | 4 | 4 | 5 | 6 | 8 | 8 |
| Số cá thể | ▲ 30 (chuột 20) | ▼ 20 (kiến 30) | 4 | 6 | 4 | 4 | 3 | 10 | 3 | 2 |
| Máu mỗi cá thể | 10 | 15 | 70 | 45 | 80 | 100 | 80 | 20 | 150 | 200 |
| Tổng máu | 300 (chuột 300) | 300 (kiến 300) | ▲ 280 (sóc 270) | ▼ 270 (chó 280) | ▼ 320 (gấu mèo 400) | ▲ 400 (mèo 320) | ▲ 240 (chim sẻ 200) | ▼ 200 (vẹt nhỏ 240) | ▲ 450 (ngỗng 400) | ▼ 400 (bồ câu 450) |
| Công mỗi cá thể | ▼ 6 (chuột 10) | ▲ 10 (kiến 6) | ▲ 45 (sóc 25) | ▼ 25 (chó 45) | ▲ 50 (gấu mèo 40) | ▼ 40 (mèo 50) | ▲ 80 (chim sẻ 18) | ▼ 18 (vẹt nhỏ 80) | 0 | 0 |
| Sức đánh khi đủ quân | ▼ 180 (chuột 200) | ▲ 200 (kiến 180) | ▲ 180 (sóc 150) | ▼ 150 (chó 180) | ▲ 200 (gấu mèo 160) | ▼ 160 (mèo 200) | ▲ 240 (chim sẻ 180) | ▼ 180 (vẹt nhỏ 240) | 0 | 0 |
| Thủ gốc | ▼ 10 (chuột 14) | ▲ 14 (kiến 10) | ▲ 15 (sóc 10) | ▼ 10 (chó 15) | ▼ 25 (gấu mèo 30) | ▲ 30 (mèo 25) | ▲ 15 (chim sẻ 10) | ▼ 10 (vẹt nhỏ 15) | ▼ 10 (ngỗng 15) | ▲ 15 (bồ câu 10) |
| Bước đi | ▼ 4 (chuột 5) | ▲ 5 (kiến 4) | ▼ 6 (sóc 7) | ▲ 7 (chó 6) | ▲ 5 (gấu mèo 4) | ▼ 4 (mèo 5) | ▼ 5 (chim sẻ 6) | ▲ 6 (vẹt nhỏ 5) | 7 (ngỗng 7) | 7 (bồ câu 7) |
| Né gốc | ▲ 6% (chuột 4%) | ▼ 4% (kiến 6%) | ▼ 4% (sóc 15%) | ▲ 15% (chó 4%) | ▲ 3% (gấu mèo 0%) | ▼ 0% (mèo 3%) | ▼ 3% (chim sẻ 12%) | ▲ 12% (vẹt nhỏ 3%) | ▲ 8% (ngỗng 0%) | ▼ 0% (bồ câu 8%) |
| Giá: lương thực | ▲ 1.000 (chuột 2.000) | ▼ 2.000 (kiến 1.000) | ▼ 4.000 (sóc 3.000) | ▲ 3.000 (chó 4.000) | ▲ 5.000 (gấu mèo 6.000) | ▼ 6.000 (mèo 5.000) | ▼ 6.000 (chim sẻ 4.000) | ▲ 4.000 (vẹt nhỏ 6.000) | 4.000 (ngỗng 4.000) | 4.000 (bồ câu 4.000) |
| Chiếm nhà | Có: đủ quân trừ 30 máu nhà mỗi lượt | Có: đủ quân trừ 20 máu nhà mỗi lượt | Không | Không | Không | Không | Không | Không | Không | Không |
| Vũ khí | Súng trường | Súng trường | Súng máy | Súng máy | Pháo xe tăng | Pháo xe tăng | Tên lửa | Tên lửa | Không có | Không có |
| Lớp giáp | Không giáp | Không giáp | Giáp nhẹ | Giáp nhẹ | Giáp nặng | Giáp nặng | Bay thấp | Bay thấp | Bay | Bay |
| Nhận Thủ từ ô | Có | Có | Có | Có | Có | Có | Không (bay) | Không (bay) | Không (bay) | Không (bay) |
| Sức phản đòn | 100% | 100% | 70% | 70% | 100% | 100% | 80% | 80% | Không phản đòn | Không phản đòn |
| Xuyên che chắn | 0 | 0 | 0 | 0 | 20 | 20 | 0 | 0 | 0 | 0 |
| Tầm đánh | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | – | – |
| Kiểu đi | Chân | Chân | Bánh | Bánh | Xích | Xích | Bay | Bay | Bay | Bay |
| Giảm khi né | 50% | 50% | 50% | 50% | 30% | 30% | 50% | 50% | 50% | 50% |
| Chở | – | – | – | – | – | – | – | – | 3 bộ binh, 2 xe jeep hoặc 1 xe tăng | 3 bộ binh, 2 xe jeep hoặc 1 xe tăng |
| Giá: xăng (từ vùng 1 màn 3) | 0 | 0 | 10 | 10 | 20 | 20 | 20 | 20 | 10 | 10 |
| Tầm nhìn (để dành) | 2 ô | 2 ô | 4 ô | 4 ô | 2 ô | 2 ô | 4 ô | 4 ô | 3 ô | 3 ô |
| Chỗ (để dành) | 1 | 1 | 2 | 2 | 3 | 3 | 3 | 3 | 2 | 2 |
| Trang con vật | kien | chuot-cong | cho | soc | meo | gau-meo | vet | chim-se | bo-cau | ngong |
| Nét riêng | Đông, rẻ, chiếm nhà nhanh; từng con nhỏ xíu nên đánh tay đôi là thua, phải bu đông mới hạ được chuột | Ít con mà lì, cắn đau: một đội chuột hạ được hai đội kiến; nhưng đắt hơn và chiếm nhà chậm | To, cắn đau, lì: đụng mặt sóc là thắng; nhưng chậm hơn sóc 3 ô và đắt hơn | Nhanh nhất bản đồ, né giỏi, rẻ: chạy vòng ra sau cắn bộ binh; đụng mặt chó là thua | Nhanh, đánh mạnh, rẻ hơn gấu mèo: tới nơi trước để nghiền xe jeep; nhưng mỏng, đụng mặt gấu mèo là thua | Pháo đài: lì đòn, đứng giữ chỗ, thắng mèo khi đụng mặt; nhưng chậm, đắt, đánh xe jeep và bộ binh yếu hơn mèo | Săn xe tăng: ít con nhưng mổ rất đau; chậm và đắt | Bầy 10 con bay nhanh, né giỏi, rẻ: quấy rối khắp nơi; mổ nhẹ, đụng mặt vẹt nhỏ là thua | Nhỏ hơn ngỗng nên đông hơn: 3 con x 150 máu, Thủ 10, né được (D-223) | To hơn bồ câu nên ít con hơn: 2 con x 200 máu, Thủ 15, không né (D-223) |

Dev đọc bảng trên như sau: mỗi cột là một loài; ô có ▲ hoặc ▼ là điểm mạnh hoặc yếu; trong ngoặc là số để so: "gốc x" là số gốc của binh chủng, "chuột x" hay "kiến x" là số của con cùng cặp. Dòng "Trang con vật" là tên file trong doc/animals/, để trang Con vật gắn đúng thẻ vào đúng loài. Đổi số gốc của binh chủng hoặc đặc tính loài thì sửa cả bảng này, bảng số gốc và bảng đặc tính ở dưới.

### Mức tối đa của các chỉ số tính bằng phần trăm (I-454)

Bốn chỉ số dưới đây tính bằng phần trăm. Trên thẻ, mỗi chỉ số là một thanh: cả thanh là mức tối đa, phần tô màu là số của loài, vạch đen là số gốc của binh chủng. Bốn mức dưới đây đã chốt (D-050). Mức tối đa cũng là luật: cộng hết mọi thứ (ô đang đứng, cường hoá, đồ vật, né cộng dồn) cũng không đơn vị nào vượt qua.

<!--muc-toi-da-->
| Chỉ số | Tối đa | Tính vào đâu | Vì sao |
|---|---|---|---|
| Thủ | 60 | Thủ gốc + Thủ từ ô + cường hoá, sau khi trừ xuyên che chắn | Đòn nào cũng còn ít nhất 40% sức; không ai thành bất tử khi nấp nhà (đã có ở phần 6) |
| Né | 40% | Tỷ lệ né lúc bị đánh, kể cả phần cộng dồn (D-019) | Lúc nào bị trúng cũng dễ hơn né được, nên người chơi vẫn tính trước được trận đánh |
| Giảm khi né | 70% | Phần sát thương bớt đi khi né được | Né được vẫn ăn ít nhất 30% đòn, không có cú né "miễn nhiễm" |
| Sức phản đòn | 100% | Sức đánh trả so với sức đánh chủ động | Không ai đánh trả mạnh hơn khi tự mình ra đòn, nên đánh trước luôn có lợi |

Hiện chưa loài nào chạm mức tối đa: Thủ cao nhất là 30 (gấu mèo), né gốc cao nhất 15% (sóc). Sóc né cộng dồn 15, 30 rồi dừng ở 40.

### Đề xuất mức tối đa cho máu, sức đánh, số con (I-457, chưa chốt)

Ba chỉ số này không tính bằng phần trăm. Mức tối đa đặt cho **cả đơn vị**, không đặt cho từng cá thể: một kiến có 5 Công còn một mèo có 60, nên một mức chung cho từng cá thể sẽ không có nghĩa gì với bộ binh.

| Chỉ số | Tối đa | Cao nhất hiện nay | Vì sao chọn số này |
|---|---|---|---|
| Số con | 30 | 30 (kiến) | Chiếm nhà mỗi lượt trừ đúng số con (D-052). Với tối đa 30 con, nhà nhỏ 35 máu vẫn mất ít nhất 2 lượt (D-030, D-202). 30 hình nhỏ cũng là mức còn nhìn rõ trên một ô màn hình điện thoại |
| Tổng máu | 600 | 400 (gấu mèo) | Trần cho đơn vị thường. Trùm được vượt trần: trùm vùng 1 có 750 (D-067), nhìn thanh máu dài hơn hẳn là biết trùm. Các vùng sau khó lên nhờ đông quân, luật mới và địa hình, không nhờ phình máu, để bảng khắc chế lúc nào cũng còn đúng |
| Sức đánh khi đủ quân (số con x Công) | 300 | 255 (chuột) | Bản trước đề xuất 220, nhưng chuột đã lên 255 (D-053) nên nâng lên 300, dư khoảng 18% cho cường hoá. Trần 300 không còn tự chặn việc hạ trọn một đơn vị trong một đòn (xe tăng 300 sức đánh đánh xe jeep là hạ trọn), nên điều đó soát theo từng cặp khắc chế khi đặt số cho từng loài |

Hệ quả cho từng cá thể: máu mỗi cá thể tối đa = 600 chia số con (kiến 30 con thì tối đa 20 máu mỗi con); Công mỗi cá thể tối đa = 300 chia số con (kiến tối đa 10, chuột 15 con tối đa 20, xe tăng 3 con tối đa 100).

Máy bay vận chuyển trước đây mỏng có chủ ý (bồ câu 200 máu, Thủ 0: chim sẻ đánh hai đòn là rơi). Từ 2026-12-06 bồ câu lên 3 x 150 = 450 máu, Thủ 10 (D-218, D-223) vì nó chở được tới 3 đơn vị, rơi một lần là mất cả chuyến; vẫn cần quân đi kèm vì không phản đòn.

Bước đi chưa đề xuất mức tối đa; để tới lúc thiết kế cường hoá (I-456).

### Số gốc của binh chủng

Bảng dưới là bộ số chung của từng binh chủng, trước khi chỉnh theo loài.

| Chỉ số | Bộ binh | Xe jeep | Xe tăng | Trực thăng | Máy bay vận chuyển |
|---|---|---|---|---|---|
| Hình (trong nhà / ngoài vườn) | Kiến / chuột | Chó / sóc | Mèo / gấu mèo | Vẹt nhỏ / chim sẻ | Bồ câu / ngỗng |
| Số cá thể | 30 | 4 | 3 | 3 | 2 |
| Máu mỗi cá thể | 10 | 60 | 120 | 90 | 100 |
| Tổng máu | 300 | 240 | 360 | 270 | 200 |
| Vũ khí | Súng trường | Súng máy | Pháo xe tăng | Tên lửa | Không có |
| Lớp giáp | Không giáp | Giáp nhẹ | Giáp nặng | Bay thấp | Bay |
| Công mỗi cá thể | 5 | 40 | 60 | 55 | 0 |
| Sức đánh khi đủ quân | 150 | 160 | 180 | 165 | 0 |
| Thủ gốc | 0 | 10 | 20 | 10 | 0 |
| Nhận Thủ từ ô | Có | Có | Có | Không (bay) | Không (bay) |
| Sức phản đòn | 100% | 70% | 100% | 80% | Không phản đòn |
| Xuyên che chắn | 0 | 0 | 20 | 0 | 0 |
| Tầm đánh | 1 | 1 | 1 | 1 | – |
| Bước đi | 4 | 7 | 5 | 6 | 7 |
| Kiểu đi | Chân | Bánh | Xích | Bay | Bay |
| Né gốc | 2% | 8% | 1% | 4% | 2% |
| Giảm khi né | 50% | 50% | 30% | 50% | 50% |
| Giá: lương thực | 1.000 | 3.000 | 5.000 | 6.000 | 3.000 |
| Giá: xăng (từ vùng 1 màn 3) | 0 | 10 | 20 | 20 | 10 |
| Chiếm nhà | Có, hệ số 1 | Không | Không | Không | Không |
| Chở | – | – | – | – | 6 chỗ: bộ binh 2 chỗ, xe jeep 3, xe tăng 6 (D-218) |
| Tầm nhìn (để dành) | 2 ô | 4 ô | 2 ô | 4 ô | 3 ô |
| Chỗ (để dành) | 1 | 2 | 3 | 3 | 2 |

Nghĩa từng chỉ số và vì sao mỗi binh chủng một số:

- **Số cá thể, máu mỗi cá thể, tổng máu:** đơn vị mất máu thì mất cá thể. Số cá thể còn = máu còn chia máu mỗi cá thể, làm tròn lên (D-033, I-325). Còn 165 máu với 10 máu mỗi cá thể là 17 cá thể. Bộ binh đông mà mỏng, xe ít mà dày.
- **Công mỗi cá thể:** mỗi cá thể đánh ra bao nhiêu. Đơn vị càng ít cá thể thì đánh càng yếu (D-034). Cường hoá Công cộng vào con số này. "Sức đánh khi đủ quân" là số cá thể x Công, để so nhanh giữa các binh chủng.
- **Thủ gốc:** giảm sát thương nhận vào theo phần trăm. Thủ 20 là chịu 80% đòn. Xe tăng dày nhất; bộ binh và máy bay vận chuyển mỏng nhất. Ô đang đứng và cường hoá cộng thêm vào đây (phần 6).
- **Sức phản đòn (I-435):** bị đánh thì đánh lại bằng bao nhiêu phần trăm sức. Xe jeep 70% vì nó là quân đánh nhanh rồi chạy, không phải quân giữ chỗ; trực thăng 80% vì đang lơ lửng khó ngắm trả. Bộ binh và xe tăng là quân giữ chỗ nên trả đủ 100%.
- **Xuyên che chắn (I-436):** bỏ qua bao nhiêu Thủ mà mục tiêu có nhờ ô đang đứng. Xe tăng 20: pháo bắn sập chỗ nấp, nên đây là quân moi bộ binh ra khỏi nhà. Xe jeep giỏi diệt bộ binh ngoài trống, xe tăng giỏi diệt bộ binh trong nhà.
- **Tầm, bước, kiểu đi:** bảng bước tốn theo kiểu đi và ô dùng bảng ở [units.md](units.md) phần 7.
- **Né gốc, giảm khi né:** theo luật né cộng dồn (D-019). Xe jeep nhanh nên né cao nhất; xe tăng to và chậm nên né thấp nhất và né được cũng chỉ giảm 30%.
- **Giá:** người chơi gặp xăng từ vùng 1 màn 3, cùng xe jeep (D-063); màn 1 và 2 chỉ có bộ binh nên chưa cần xăng. Lương thực tính theo hàng nghìn như tiền của game gốc (D-071): kiến 1.000, nhà nhỏ cho 1.000 mỗi lượt. Xăng tính theo hàng chục (D-072): xe jeep 10, xe tăng 20.
- **Tầm nhìn, chỗ:** để dành, chỉ dùng khi có sương mù (tầm nhìn) hoặc giới hạn quân theo chỗ (chỗ). Đã điền số để thấy vai trò: quân nhanh và quân bay nhìn xa; xe to chiếm nhiều chỗ.

### Mỗi cặp một con nặng, một con nhẹ (D-054)

Bảng số gốc ở trên chỉ còn để tham khảo và để đọc bảng khắc chế; số thật của từng loài nằm trên thẻ. Hai con cùng binh chủng khác nhau nhiều và khác giá (thay D-045). Mỗi cặp có một con **nặng** (thắng khi đụng mặt) và một con **nhẹ** (thắng nhờ nhanh, rẻ hoặc đông). Phe trong nhà có hai con nặng (chó, vẹt nhỏ) và ba con nhẹ (kiến, mèo, bồ câu), nên người chơi có lúc mạnh hơn, có lúc phải dùng mẹo.

| Cặp | Con nặng | Con nhẹ |
|---|---|---|
| Bộ binh | Chuột: 15 con, sức đánh 255, Thủ 20, giá 2.000 | Kiến: 30 con, 300 máu, rẻ (giá 1.000), chiếm nhà nhanh gấp đôi |
| Xe jeep | Chó: 280 máu, sức đánh 180, Thủ 15, giá 4.000 | Sóc: bước 7 (D-268), né 15%, giá 3.000 |
| Xe tăng | Gấu mèo: 400 máu, Thủ 30, giá 6.000 | Mèo: 4 x 80 = 320 máu, Thủ 25, bước 4, sức đánh 200, giá 5.000 (D-070, D-133) |
| Trực thăng | Vẹt nhỏ: sức đánh 240 (D-165), giá 6.000 (D-218; trước 7.000) | Chim sẻ: 10 con, bước 6 (D-268), né 12%, giá 4.000 |
| Máy bay vận chuyển | Ngỗng: 2 x 200 = 400 máu, Thủ 15 (D-223) | Bồ câu: 3 x 150 = 450 máu, Thủ 10, né 8% (D-223). Cặp này cố ý xêm xêm nhau: cùng bước 7, cùng giá 4.000; khác ở dáng (bồ câu nhỏ nên đông con, ngỗng to nên ít con), không chia nặng nhẹ như các cặp khác |

Giả lập bằng tools/sim-loai.js (đủ quân, đứng trên sàn, có né, 4000 lần mỗi trận):

- **Trong cặp, con nặng thắng khi đụng mặt:** chó đánh sóc thắng 100%, sóc đánh trước cũng chỉ thắng 11%; gấu mèo thắng mèo cả khi mèo đánh trước (mèo thắng 8%); vẹt nhỏ thắng chim sẻ 100%.
- **Vòng khắc chế vẫn đúng với mọi con:** xe tăng (mèo, gấu mèo) đánh trước thắng cả chó lẫn sóc 100%; xe jeep (chó, sóc) đánh trước thắng cả vẹt nhỏ lẫn chim sẻ 98 đến 100%; trực thăng thắng cả hai xe tăng vì xe tăng không bắn được quân bay.
- **Xe jeep vẫn là sát thủ bộ binh:** sóc đánh trước thắng chuột 99%, chó thắng chuột 100%.
- **Không đòn nào hạ trọn một đơn vị đầy máu.** Đòn đau nhất: chó đánh bồ câu 90%, vẹt nhỏ đánh bồ câu 88%, mèo đánh sóc 87%.

Chiếm nhà theo số hiện nay (nhà nhỏ 35 máu, nhà to 50, nhà lớn 70, D-202; trước là 45, 60, 90 theo I-327), khi đội đủ quân. Mỗi lượt trừ máu nhà đúng bằng số con, không có hệ số riêng (D-052):

| Đội | Nhà nhỏ | Nhà to | Nhà lớn |
|---|---|---|---|
| Kiến (30 con) | 2 lượt | 2 lượt | 3 lượt |
| Chuột (15 con) | 3 lượt | 4 lượt | 5 lượt |

Kiến và chuột đánh nhau (giả lập bằng tools/sim-kien-chuot.js, I-463): đấu tay đôi chuột luôn thắng; chuột ra đòn trước thì hạ được khoảng 2 đội kiến liên tiếp; 3 đội kiến cùng đánh một lượt thì hạ được chuột 99% số lần. Cách chơi kiến là bu đông, không đánh tay đôi.

Đặc điểm riêng, tối đa hai dòng mỗi binh chủng:

| Binh chủng | Đặc điểm |
|---|---|
| Bộ binh | Đơn vị duy nhất chiếm được nhà. Đông cá thể nên chiếm nhanh: nhà nhỏ 35 máu mất 2 lượt (D-202) |
| Xe jeep | Nhanh nhất mặt đất, né cao nhất. Súng máy bắn được cả quân bay |
| Xe tăng | Trâu nhất, đánh xe mạnh nhất, xuyên che chắn nên moi được bộ binh trong nhà. Không bắn được quân bay (I-429) |
| Trực thăng | Bay qua đồ đạc, nước. Khắc xe tăng. Không được che chắn của ô |
| Máy bay vận chuyển | Không có vũ khí. Chở mọi quân mặt đất: 3 bộ binh, 2 xe jeep hoặc 1 xe tăng (phần 8, D-218) |

## 4. Công thức sát thương (I-425)

**Sát thương = số cá thể còn x Công mỗi cá thể x Khắc chế % x (100 − Thủ) %**

Rồi tới né (D-019), làm tròn, trừ vào tổng máu, tính lại số cá thể. Nếu bên bị đánh còn sống, đứng sát và với tới bên đánh thì nó phản đòn theo đúng công thức này, với số cá thể vừa bị giảm, rồi nhân thêm sức phản đòn của nó.

Thủ của bên bị đánh = Thủ gốc + Thủ từ ô đang đứng (đã trừ xuyên che chắn của bên đánh, không xuống dưới 0), kẹp tối đa 60.

Ví dụ 1. Đội kiến đủ 30 cá thể bắn đội chuột đứng trên sàn:

- 30 x 5 x 100% x 100% = **150**. Chuột còn 150 máu, tức 15 cá thể.
- Chuột phản đòn: 15 x 5 x 100% x 100% = **75**. Kiến còn 225 máu, 23 cá thể.

Ví dụ 2. Cùng đòn đó nhưng chuột nấp trong nhà (Thủ +20): 30 x 5 x 100% x 80% = **120**.

Ví dụ 2b. Xe tăng mèo bắn chuột nấp trong nhà: xe tăng xuyên 20 nên Thủ +20 của nhà mất hết. 3 x 60 x 80% x 100% = **144**, y như chuột đứng ngoài trống.

Ví dụ 3. Vẹt trực thăng đủ 3 chiếc đánh xe tăng gấu mèo (Thủ gốc 20): 3 x 55 x 130% x 80% = **172**. Xe tăng mất gần nửa máu và không bắn lại được.

Cách này là cách 3 ở [brainstorm.html](../html/brainstorm.html) chủ đề 15 (I-394), viết lại theo cá thể để mỗi đơn vị có Công và Thủ của riêng nó. So với "Công trừ Thủ" (cách 2): Thủ là phần trăm nên đòn không bao giờ về 0 vì một chút Thủ, và +10% Công luôn là +10% sát thương với mọi mục tiêu.

## 5. Bảng khắc chế (phần trăm)

Hàng là bên đánh, cột là bên bị đánh. Dấu gạch là không với tới.

| Đánh \ Bị đánh | Bộ binh | Xe jeep | Xe tăng | Trực thăng | Máy bay vận chuyển |
|---|---|---|---|---|---|
| **Bộ binh** | 100 | 40 | 10 | 30 | 30 |
| **Xe jeep** | 110 | 100 | 15 | 80 | 100 |
| **Xe tăng** | 80 | 120 | 100 | – | – |
| **Trực thăng** | 80 | 40 | 130 | 60 | 90 |
| **Máy bay vận chuyển** | – | – | – | – | – |

Đọc nhanh (I-428):

- **Ba xe khắc nhau thành vòng:** xe tăng thắng xe jeep, xe jeep thắng trực thăng, trực thăng thắng xe tăng.
- **Xe jeep là sát thủ của bộ binh**, xe tăng đứng thứ hai. Bộ binh không thắng ai, nhưng rẻ và là đơn vị duy nhất chiếm được nhà, nên ván nào cũng cần.
- **Máy bay vận chuyển** dễ chết dưới xe jeep và trực thăng: phải có đơn vị đi kèm bảo vệ.

## 6. Thủ lấy từ đâu (I-426)

| Nguồn | Thủ cộng thêm | Ai được |
|---|---|---|
| Thủ gốc của binh chủng | Bảng ở phần 3 | Mọi đơn vị |
| Ô đang đứng | Mỗi điểm che chắn +10: thảm +10, gầm tủ +20, đồ đạc +20, nhà +10 đến +40 (I-396). Bên đánh có xuyên che chắn thì trừ bớt phần này | Đơn vị mặt đất. Quân bay không được (I-352) |
| Cường hoá, item | Để sau (phase 5, 6) | |

Tổng Thủ kẹp tối đa 60, tức đòn nào cũng còn ít nhất 40% sức: không đơn vị nào thành bất tử khi nấp nhà.

## 7. Kết quả một lần đánh

Cả hai bên đủ quân, bên bị đánh đứng trên sàn, không ai né. Phần trăm là phần trăm tổng máu của bên bị trúng. Cột cuối ghi máu còn và số cá thể còn.

| Bên đánh | Bên bị đánh | Gây ra | | Phản lại | | Bên đánh còn | Bên bị đánh còn |
|---|---|---|---|---|---|---|---|
| Bộ binh | Bộ binh | 150 | 50% | 75 | 25% | 225 (23) | 150 (15) |
| Bộ binh | Xe jeep | 54 | 23% | 123 | 41% | 177 (18) | 186 (4) |
| Bộ binh | Xe tăng | 12 | 3% | 144 | 48% | 156 (16) | 348 (3) |
| Bộ binh | Trực thăng | 41 | 15% | 106 | 35% | 194 (20) | 229 (3) |
| Bộ binh | Máy bay vận chuyển | 45 | 23% | 0 | 0% | 300 (30) | 155 (2) |
| Xe jeep | Bộ binh | 176 | 59% | 23 | 10% | 217 (4) | 124 (13) |
| Xe jeep | Xe jeep | 144 | 60% | 50 | 21% | 190 (4) | 96 (2) |
| Xe jeep | Xe tăng | 19 | 5% | 194 | 81% | 46 (1) | 341 (3) |
| Xe jeep | Trực thăng | 115 | 43% | 32 | 13% | 208 (4) | 155 (2) |
| Xe jeep | Máy bay vận chuyển | 160 | 80% | 0 | 0% | 240 (4) | 40 (1) |
| Xe tăng | Bộ binh | 144 | 48% | 6 | 2% | 354 (3) | 156 (16) |
| Xe tăng | Xe jeep | 194 | 81% | 3 | 1% | 357 (3) | 46 (1) |
| Xe tăng | Xe tăng | 144 | 40% | 96 | 27% | 264 (3) | 216 (2) |
| Trực thăng | Bộ binh | 132 | 44% | 23 | 9% | 247 (3) | 168 (17) |
| Trực thăng | Xe jeep | 59 | 25% | 81 | 30% | 189 (3) | 181 (4) |
| Trực thăng | Xe tăng | 172 | 48% | 0 | 0% | 270 (3) | 188 (2) |
| Trực thăng | Trực thăng | 89 | 33% | 71 | 26% | 199 (3) | 181 (3) |
| Trực thăng | Máy bay vận chuyển | 149 | 75% | 0 | 0% | 270 (3) | 51 (1) |

Những điều bảng này cho thấy:

- **Không đòn nào hạ gọn một đội đầy máu:** đòn nặng nhất là xe tăng đánh xe jeep (gây 194, 81% máu) và xe jeep đánh máy bay vận chuyển (gây 160, 80% máu). Một sai lầm không mất trắng một đội; muốn hạ gọn phải dồn hai đòn vào cùng một con (máy khôn ở bản Khó làm đúng việc này, D-198).
- **Ai đánh trước rất lợi:** hai đội bộ binh đánh nhau, bên đánh trước mất 25%, bên kia mất 50%. Vị trí và thứ tự đi quân là lựa chọn đáng cân nhắc.
- **Đánh sai mục tiêu thì bị phạt nặng:** xe jeep lao vào xe tăng mất 81% máu, chỉ gây được 5%.
- **Trực thăng đánh xe jeep là lỗ** (gây 25%, mất 30%); ngược lại xe jeep đánh trực thăng thì lời (gây 43%, chỉ mất 13%).
- **Sức phản đòn tạo hai kiểu quân:** bộ binh đánh xe jeep chỉ mất 41% (xe jeep trả 70% sức), nhưng xe jeep đánh bộ binh vẫn gây 59%. Xe jeep mạnh khi chủ động, yếu khi bị bắt.
- **Bộ binh không đấu tay đôi với quân cơ giới:** bộ binh đánh xe tăng chỉ gây 3% mà bị trả 48%; đánh xe jeep gây 23%, bị trả 41%. Bộ binh mạnh khi bu đông và đi chiếm nhà, không phải khi lao vào xe.
- **Nấp nhà thì sợ xe tăng:** đội chuột trong nhà (Thủ +20) bị xe jeep đánh mất 47%, bị xe tăng đánh vẫn mất 48% như đứng ngoài trống, vì xe tăng xuyên che chắn. Nấp giúp bộ binh trước xe jeep, không giúp được trước xe tăng.
- **Máy bay vận chuyển bất lực khi bị áp sát:** không trả đòn, bị xe jeep đánh mất 80%, bị trực thăng đánh mất 75% (bộ binh chỉ gây 23%). Chở quân phải có quân khác che chắn, vì vậy bản Khó màn 8 không cho gọi thêm bồ câu (D-100) là đòi người chơi hộ tống cẩn thận.

### So sánh lợi thế giữa các loài (số trên thẻ, 2026-11-15)

Bảng trên dùng số gốc của binh chủng; phần này dùng số thật trên thẻ từng loài. Chạy lại bằng tools/so-sanh-loai.js. Chỉ là đánh nhau thuần: đủ quân, đứng sàn, có né, không có bản đồ, đường đi hay tiền (xem ghi chú ở trang Vùng 1).

**Phe mình đánh trước** (hàng đánh cột), phần trăm số lần thắng tới chết:

| Mình \ Địch | Chuột | Sóc | Gấu mèo | Chim sẻ | Ngỗng |
|---|---|---|---|---|---|
| Kiến | 3% | 0% | 0% | 6% | 100% |
| Chó | 100% | 100% | 0% | 100% | 100% |
| Mèo | 100% | 100% | 8% | không với tới | không với tới |
| Vẹt nhỏ | 100% | 0% | 100% | 100% | 100% |

**Địch đánh trước**, phần trăm số lần địch thắng:

| Địch \ Mình | Kiến | Chó | Mèo | Vẹt nhỏ | Bồ câu |
|---|---|---|---|---|---|
| Chuột | 100% | 0% | 0% | 0% | 100% |
| Sóc | 100% | 11% | 0% | 98% | 100% |
| Gấu mèo | 100% | 100% | 82% | không với tới | không với tới |
| Chim sẻ | 99% | 0% | 100% | 0% | 100% |

**Theo giá** (máu hiệu dụng là máu tính cả Thủ; đòn trung bình là một đòn đủ quân lên năm loài phe kia, tính cả loài không đánh được là 0):

| Loài | Giá | Máu hiệu dụng mỗi 1.000 lương thực | Đòn trung bình mỗi 1.000 lương thực | Bước |
|---|---|---|---|---|
| Kiến | 1.000 | 333 | 54 | 4 |
| Chuột | 2.000 | 159 | 49 | 5 |
| Sóc | 3.000 + 10 xăng | 90 | 37 | 7 |
| Chó | 4.000 + 10 xăng | 82 | 32 | 6 |
| Mèo | 5.000 + 20 xăng | 85 | 20 | 5 |
| Gấu mèo | 6.000 + 20 xăng | 95 | 14 | 4 |
| Chim sẻ | 4.000 + 20 xăng | 50 | 22 | 6 |
| Vẹt nhỏ | 6.000 + 20 xăng | 44 | 21 | 5 |

Lợi thế của từng binh chủng:

| Binh chủng | Thắng | Thua | Lợi thế thật |
|---|---|---|---|
| Bộ binh | Gần như không thắng ai khi đánh tay đôi (chuột thắng kiến) | Mọi đơn vị chiến đấu | Rẻ nhất, bền nhất và gây nhiều sát thương nhất tính theo giá; đơn vị duy nhất chiếm được nhà. Mạnh khi bu đông |
| Xe jeep | Bộ binh, trực thăng, máy bay vận chuyển; con nặng (chó) thắng con nhẹ (sóc) | Xe tăng | Toàn diện nhất: đánh được cả năm loại, nhanh. Chó thắng 4 trên 5 loài địch khi đánh trước |
| Xe tăng | Xe jeep, bộ binh; gấu mèo thắng mèo | Trực thăng (không với tới quân bay) | Lì đòn: gấu mèo bền nhất tính theo giá sau bộ binh. Nhưng gây ít sát thương nhất theo giá |
| Trực thăng | Xe tăng, bộ binh; vẹt nhỏ thắng chim sẻ | Xe jeep | Đánh mạnh, bay qua đồ đạc, nhưng mỏng và đắt nhất tính theo độ bền |
| Máy bay vận chuyển | Không đánh | Mọi loại đánh được nó | Bay 7 bước, chở tới 3 đội bộ binh, 2 xe jeep hoặc 1 xe tăng qua chỗ đi bộ không tới (D-218) |

Điểm cần để ý khi chơi thử:

- **Game gốc thì sao:** cùng phép đo cho Advance Wars 2 ở trang [Tham khảo](../reference/README.md) phần 4. Dáng giống nhau (bộ binh hời nhất theo giá, quân nặng kém hời), khác lớn nhất là xe jeep của mình gánh cả việc của xe phòng không (I-521).
- **Chó mạnh toàn diện** (I-519): đánh trước thắng 4 trên 5 loài địch; bị đánh trước thì chỉ thua gấu mèo. Sóc chỉ hơn chó ở 1 bước đi (D-268; trước là 3), mà giả lập này không có bản đồ nên chưa thấy được. Nếu chơi thử thấy chó quá dễ dùng thì xem lại.
- **Vẹt nhỏ đắt và mỏng nhất theo giá** (I-520), nhưng là lời giải chính cho gấu mèo (đánh không bị trả, 100%). Giá 7.000 lương thực + 20 xăng làm người chơi phải cân nhắc trước khi gọi. Ngày 2026-12-06 giảm còn 6.000 sau khi chơi thử (D-218).
- **Kiến thua cả chim sẻ** khi đánh tay đôi (6%): đúng ý, kiến mạnh nhờ đông và rẻ, không nhờ đánh tay đôi.
- Vòng khắc chế vẫn đúng: xe tăng thắng xe jeep (gây 81%, chỉ bị trả 1%), xe jeep thắng trực thăng (gây 43%, bị trả 13%), trực thăng thắng xe tăng (gây 48%, không bị trả vì xe tăng không bắn được quân bay); xe jeep là sát thủ của bộ binh (gây 59%, nhiều nhất trong các loại đánh bộ binh).

## 8. Máy bay vận chuyển (I-430)

- Chở mọi quân mặt đất (D-218, thay "một đơn vị bộ binh" của D-144). Máy bay có 6 chỗ: bộ binh chiếm 2 chỗ, xe jeep 3, xe tăng 6. Tức là chở được 3 bộ binh, hoặc 2 xe jeep, hoặc 1 xe tăng; trộn được khi còn chỗ (1 xe jeep + 1 bộ binh). Quân bay và trùm không lên được.
- Quân đi vào ô máy bay để lên. Máy bay chưa đi trong lượt đó thì vẫn bay được, tới nơi thả quân xuống ô kề mà loài đó đi vào được (xe không thả xuống nước, đồ đạc); quân vừa xuống thì đứng yên tới hết lượt.
- Chở nhiều thì thả lần lượt trong cùng một lượt, mỗi đơn vị một ô. Đã thả một đơn vị thì máy bay không bay nữa; hết quân hoặc hết ô thả thì máy bay hết lượt, còn thì bấm Chờ để giữ lại trên máy bay. Game gốc: trực thăng chở 1 bộ binh, tàu đổ bộ chở 2 quân mặt đất bất kỳ và thả cả hai trong một lần.
- Máy bay bị hạ thì mọi đơn vị đang ngồi trên đó mất theo. Chở 3 đội là dồn trứng một giỏ: đó là cái giá của chuyến chở lớn.
- Không có vũ khí, không phản đòn.
- Giá trị của nó nằm ở bản đồ: chỉ đáng gọi khi có nhà ở xa hoặc bị chia cắt (nước, đồ đạc chặn đường) mà bộ binh đi bộ 3 bước không tới kịp.

## 9. Góp ý thiết kế theo từng màn

- **Màn 1, chỉ có bộ binh, không gọi quân:** dạy đi, đánh, chiếm nhà. 3 đội kiến đánh 1 đội chuột nấp nhà nhỏ: đánh trước thì thắng mà không mất đội nào, để chuột đánh trước thì vẫn thắng nhưng mất khoảng 1 đội (tools/sim-man-1.js). Đủ rõ để thấy đánh trước có lợi.
- **Màn 2, vẫn chỉ có bộ binh:** dạy gọi quân bằng lương thực; hai bên bắt đầu ngang nhau.
- **Màn 3, thêm xe jeep và xăng:** dạy "bộ binh sợ xe". Nên để phe địch có sóc ngay màn này, để người chơi bị xe jeep đánh trước rồi mới tự dùng (giống I-389).
- **Màn 4, thêm xe tăng: cần để ý (I-431).** Trước màn 5 chưa có gì hạ được xe tăng ngoài xe tăng: bộ binh gây 3%, xe jeep 5%. Nếu địch có xe tăng mà mình không đủ lương thực gọi xe tăng thì màn đó vô vọng. Gợi ý: màn 3 chỉ cho địch xe tăng khi mình cũng có, hoặc để màn 3 là bài học "xe tăng của mình nghiền xe jeep địch".
- **Màn 5, thêm trực thăng:** đóng vòng khắc chế. Nên dựng màn có xe tăng địch rất khó chịu ở màn 4 rồi cho trực thăng ở màn 5 làm lời giải.
- **Màn 6 và 7:** chưa có binh chủng mới; hợp để luyện kết hợp đủ bốn binh chủng.
- **Màn 8, thêm máy bay vận chuyển (I-432):** bản đồ màn 8 phải có nhà ở chỗ bộ binh đi bộ không tới kịp, nếu không máy bay vận chuyển chẳng có việc gì làm.

## 10. Chỗ khác với tài liệu cũ

Đội hình mới đổi vai của một số loài so với bản nháp loài theo vùng ([units.md](units.md) phần 13 và các file trong [animals/](../animals/README.md)). Hai chỗ đó chưa sửa theo:

| Loài | Bản nháp cũ | Nay (D-042) |
|---|---|---|
| Chó | Bộ binh chống giáp, xe phòng không | Xe jeep |
| Vẹt | Bộ binh súng máy | Trực thăng |
| Bồ câu | Máy bay | Máy bay vận chuyển |
| Chuột | Chuột cống, Bầy Cống | Bộ binh phe ngoài vườn |
| Sóc | Bản địa vùng 2, súng cối và pháo binh | Xe jeep phe ngoài vườn |
| Gấu mèo | Bầy Cống, xe tăng và pháo binh | Xe tăng phe ngoài vườn |
| Chim sẻ | Bản địa vùng 3, bộ binh súng và máy bay | Trực thăng phe ngoài vườn |
| Ngỗng | Bản địa vùng 2, chống giáp và xe tăng | Máy bay vận chuyển phe ngoài vườn |

Binh chủng cũng đổi: xe jeep thay vai xe trinh sát; trực thăng (trước để dành, I-355) và máy bay vận chuyển được dùng ngay; bộ binh chống giáp và máy bay ném bom chưa có trong đợt này.

## 11. Còn bỏ ngỏ

- Phe ngoài vườn là đối thủ của vùng 1, thay chỗ Bầy Cống trước đây? Bầy Cống còn dùng ở vùng sau không?
- Sửa units.md phần 13 và các file loài theo đội hình mới.
- Có giới hạn số đơn vị mỗi bên không.
- Cường hoá cộng bao nhiêu Công, Thủ mỗi cấp.
