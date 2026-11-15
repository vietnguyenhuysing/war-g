# Chỉ số đơn vị, đợt đầu

**Trạng thái:** thuật ngữ và đội hình hai phe đã chốt (D-041, D-042). Mọi con số là đề xuất, chưa chốt; chúng nằm trong file cấu hình khi code và sẽ đổi sau khi chơi thử (D-032). Viết ngày 2026-11-15.

File này dùng cho các màn đầu: phe trong nhà (phe mình) đấu phe ngoài vườn. Các màn của vùng 1: [vung-1.md](vung-1.md). Nó thay phần số liệu của [units.md](units.md) cho đợt này; units.md vẫn là kho chung cho các binh chủng về sau. Số hiệu I-xxx trỏ về [ideas.md](ideas.md), D-xxx trỏ về [decisions.md](decisions.md).

## 1. Ba từ cần thống nhất (D-041)

| Từ | Nghĩa | Ví dụ |
|---|---|---|
| **Binh chủng** | Loại đơn vị. Quyết định mọi chỉ số và luật | Bộ binh, xe jeep, xe tăng |
| **Đơn vị** | Một ô quân trên bản đồ, thuộc một binh chủng. Người chơi chọn, đi, ra lệnh cho đơn vị | Một đội kiến cầm súng |
| **Cá thể** | Từng con nhỏ (hoặc từng chiếc xe) trong một đơn vị | 30 con kiến trong đội; 3 chiếc xe tăng |

Binh chủng cho bộ số chính. Con vật chỉnh nhẹ bộ số đó: mỗi loài một điểm mạnh nhỏ và một điểm yếu nhỏ (D-045, phần 3, mục "Đặc tính loài"). Kiến và chuột đều là bộ binh, khắc chế và giá như nhau, nhưng kiến chiếm nhà giỏi hơn còn chuột chạy nhanh hơn.

## 2. Đội hình hai phe (D-042)

| Binh chủng | Phe trong nhà (mình) | Có từ màn | Phe ngoài vườn (địch) |
|---|---|---|---|
| Bộ binh | Kiến cầm súng | 1 | Chuột |
| Xe jeep | Chó | 2 | Sóc |
| Xe tăng | Mèo | 3 | Gấu mèo |
| Trực thăng | Vẹt nhỏ | 4 | Chim sẻ |
| Máy bay vận chuyển | Bồ câu | 8 | Ngỗng |

## 3. Bảng chỉ số

Mỗi binh chủng có bộ số riêng ở mọi chỉ số (D-044). Không chỉ số nào để mặc định giống nhau cho tất cả; chỗ nào hai binh chủng trùng số là vì cùng vai trò ở chỉ số đó.

### Thẻ từng loài: số dùng trong game (D-048)

Mỗi loài một thẻ, xếp theo cặp cùng binh chủng: bên trái là phe trong nhà, bên phải là phe ngoài vườn. Hai con cùng binh chủng không có bộ số giống hệt nhau: điểm mạnh có dấu ▲, điểm yếu có dấu ▼. Các cặp xe jeep, xe tăng, trực thăng, máy bay vận chuyển so với số gốc của binh chủng, mỗi con một điểm mạnh và một điểm yếu nhỏ (D-045). Riêng kiến và chuột khác nhau nhiều và so thẳng với nhau (D-053). Số trên thẻ là số cuối cùng mà game dùng.

<!--the-loai-->
| Chỉ số | Kiến | Chuột | Chó | Sóc | Mèo | Gấu mèo | Vẹt nhỏ | Chim sẻ | Bồ câu | Ngỗng |
|---|---|---|---|---|---|---|---|---|---|---|
| Biểu tượng | 🐜 | 🐭 | 🐕 | 🐿️ | 🐈 | 🦝 | 🦜 | 🐦 | 🕊️ | 🪿 |
| Phe | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn | Trong nhà | Ngoài vườn |
| Binh chủng | Bộ binh | Bộ binh | Xe jeep | Xe jeep | Xe tăng | Xe tăng | Trực thăng | Trực thăng | Máy bay vận chuyển | Máy bay vận chuyển |
| Có từ màn | 1 | 1 | 2 | 2 | 3 | 3 | 4 | 5 | 8 | 9 |
| Số cá thể | ▲ 30 (chuột 15) | ▼ 15 (kiến 30) | 4 | 4 | 3 | 3 | 3 | 3 | 2 | 2 |
| Máu mỗi cá thể | 10 | 17 | 60 | 60 | 120 | 120 | 90 | 90 | ▼ 90 (gốc 100) | ▲ 120 (gốc 100) |
| Tổng máu | ▲ 300 (chuột 255) | ▼ 255 (kiến 300) | 240 | 240 | 360 | 360 | 270 | 270 | ▼ 180 (gốc 200) | ▲ 240 (gốc 200) |
| Công mỗi cá thể | ▼ 5 (chuột 17) | ▲ 17 (kiến 5) | ▲ 44 (gốc 40) | ▼ 36 (gốc 40) | 60 | 60 | 55 | ▼ 50 (gốc 55) | 0 | 0 |
| Sức đánh khi đủ quân | ▼ 150 (chuột 255) | ▲ 255 (kiến 150) | ▲ 176 (gốc 160) | ▼ 144 (gốc 160) | 180 | 180 | 165 | ▼ 150 (gốc 165) | 0 | 0 |
| Thủ gốc | ▼ 10 (chuột 20) | ▲ 20 (kiến 10) | 10 | 10 | ▼ 15 (gốc 20) | ▲ 25 (gốc 20) | ▲ 15 (gốc 10) | 10 | 0 | 0 |
| Bước đi | ▼ 3 (chuột 4) | ▲ 4 (kiến 3) | 6 | 6 | ▲ 5 (gốc 4) | ▼ 3 (gốc 4) | ▼ 4 (gốc 5) | ▲ 6 (gốc 5) | ▲ 7 (gốc 6) | ▼ 5 (gốc 6) |
| Né gốc | ▲ 6% (chuột 4%) | ▼ 4% (kiến 6%) | ▼ 5% (gốc 8%) | ▲ 12% (gốc 8%) | 1% | 1% | 4% | 4% | 2% | 2% |
| Giá: lương thực | ▲ 1 (chuột 2) | ▼ 2 (kiến 1) | 3 | 3 | 5 | 5 | 6 | 6 | 3 | 3 |
| Chiếm nhà | Có: đủ quân trừ 30 máu nhà mỗi lượt | Có: đủ quân trừ 15 máu nhà mỗi lượt | Không | Không | Không | Không | Không | Không | Không | Không |
| Vũ khí | Súng trường | Súng trường | Súng máy | Súng máy | Pháo xe tăng | Pháo xe tăng | Tên lửa | Tên lửa | Không có | Không có |
| Lớp giáp | Không giáp | Không giáp | Giáp nhẹ | Giáp nhẹ | Giáp nặng | Giáp nặng | Bay thấp | Bay thấp | Bay | Bay |
| Nhận Thủ từ ô | Có | Có | Có | Có | Có | Có | Không (bay) | Không (bay) | Không (bay) | Không (bay) |
| Sức phản đòn | 100% | 100% | 70% | 70% | 100% | 100% | 80% | 80% | Không phản đòn | Không phản đòn |
| Xuyên che chắn | 0 | 0 | 0 | 0 | 20 | 20 | 0 | 0 | 0 | 0 |
| Tầm đánh | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | – | – |
| Kiểu đi | Chân | Chân | Bánh | Bánh | Xích | Xích | Bay | Bay | Bay | Bay |
| Giảm khi né | 50% | 50% | 50% | 50% | 30% | 30% | 50% | 50% | 50% | 50% |
| Chở | – | – | – | – | – | – | – | – | 1 đơn vị bộ binh | 1 đơn vị bộ binh |
| Giá: xăng (từ phase 5) | 0 | 0 | 1 | 1 | 2 | 2 | 2 | 2 | 1 | 1 |
| Tầm nhìn (để dành) | 2 ô | 2 ô | 4 ô | 4 ô | 2 ô | 2 ô | 4 ô | 4 ô | 3 ô | 3 ô |
| Chỗ (để dành) | 1 | 1 | 2 | 2 | 3 | 3 | 3 | 3 | 2 | 2 |
| Trang con vật | kien | chuot-cong | cho | soc | meo | gau-meo | vet | chim-se | bo-cau | ngong |
| Nét riêng | Đông, rẻ, chiếm nhà nhanh; từng con nhỏ xíu nên đánh tay đôi là thua, phải bu đông mới hạ được chuột | Ít con mà lì, cắn đau: một đội chuột hạ được hai đội kiến; nhưng đắt hơn và chiếm nhà chậm | Cắn mạnh; to xác nên khó né | Lanh lẹ nhưng cắn yếu | Nhanh nhẹn, ít lì | To béo, lì đòn, chậm | Bám chắc, ít bị hạ; bay vòng vèo nên chậm | Bay nhanh, mổ nhẹ | Bay đường xa giỏi, thân mảnh | To, chắc, bay chậm |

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

Hiện chưa loài nào chạm mức tối đa: Thủ cao nhất là 25 (gấu mèo), né gốc cao nhất 12% (sóc). Sóc né cộng dồn 12, 24, 36 rồi dừng ở 40.

### Đề xuất mức tối đa cho máu, sức đánh, số con (I-457, chưa chốt)

Ba chỉ số này không tính bằng phần trăm. Mức tối đa đặt cho **cả đơn vị**, không đặt cho từng cá thể: một kiến có 5 Công còn một mèo có 60, nên một mức chung cho từng cá thể sẽ không có nghĩa gì với bộ binh.

| Chỉ số | Tối đa | Cao nhất hiện nay | Vì sao chọn số này |
|---|---|---|---|
| Số con | 30 | 30 (kiến) | Chiếm nhà mỗi lượt trừ đúng số con (D-052). Với tối đa 30 con, nhà nhỏ 45 máu vẫn mất ít nhất 2 lượt (D-030). 30 hình nhỏ cũng là mức còn nhìn rõ trên một ô màn hình điện thoại |
| Tổng máu | 600 | 360 (mèo, gấu mèo); trùm gấu mèo đầu đàn 600 | Trùm vùng 1 chạm đúng trần: nhìn thanh máu đầy là biết trùm. Các vùng sau khó lên nhờ đông quân, luật mới và địa hình, không nhờ phình máu, để bảng khắc chế lúc nào cũng còn đúng |
| Sức đánh khi đủ quân (số con x Công) | 300 | 255 (chuột) | Bản trước đề xuất 220, nhưng chuột đã lên 255 (D-053) nên nâng lên 300, dư khoảng 18% cho cường hoá. Trần 300 không còn tự chặn việc hạ trọn một đơn vị trong một đòn (xe tăng 300 sức đánh đánh xe jeep là hạ trọn), nên điều đó soát theo từng cặp khắc chế khi đặt số cho từng loài |

Hệ quả cho từng cá thể: máu mỗi cá thể tối đa = 600 chia số con (kiến 30 con thì tối đa 20 máu mỗi con); Công mỗi cá thể tối đa = 300 chia số con (kiến tối đa 10, chuột 15 con tối đa 20, xe tăng 3 con tối đa 100).

Ngoại lệ có chủ ý: máy bay vận chuyển mỏng, cần có quân đi kèm. Xe jeep đánh bồ câu đã gây 98% máu; xe jeep được cường hoá lên quá 180 sức đánh là hạ bồ câu trong một đòn.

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
| Bước đi | 3 | 6 | 4 | 5 | 6 |
| Kiểu đi | Chân | Bánh | Xích | Bay | Bay |
| Né gốc | 2% | 8% | 1% | 4% | 2% |
| Giảm khi né | 50% | 50% | 30% | 50% | 50% |
| Giá: lương thực | 1 | 3 | 5 | 6 | 3 |
| Giá: xăng (từ phase 5) | 0 | 1 | 2 | 2 | 1 |
| Chiếm nhà | Có, hệ số 1 | Không | Không | Không | Không |
| Chở | – | – | – | – | 1 đơn vị bộ binh |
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
- **Giá:** xăng chỉ có từ phase 5 (I-196); trước đó bỏ qua. Nếu nhân nền kinh tế lên 10 lần (I-281) thì nhân mọi giá lên 10.
- **Tầm nhìn, chỗ:** để dành, chỉ dùng khi có sương mù (tầm nhìn) hoặc giới hạn quân theo chỗ (chỗ). Đã điền số để thấy vai trò: quân nhanh và quân bay nhìn xa; xe to chiếm nhiều chỗ.

### Đặc tính loài: chênh một chút (D-045)

Bảng số gốc ở trên là số của binh chủng. Riêng kiến và chuột khác nhau nhiều, khác giá (D-053, thay D-045 cho cặp này). Các loài khác lấy đúng bộ số đó rồi chỉnh **một điểm mạnh và một điểm yếu**, mỗi điểm khoảng 10 đến 20% (I-439). Hai loài cùng binh chủng vẫn cùng giá, cùng vũ khí, cùng hàng trong bảng khắc chế, nên người chơi vẫn chỉ cần học một bảng khắc chế.

| Loài | Phe | Binh chủng | Điểm mạnh | Điểm yếu | Vì sao |
|---|---|---|---|---|---|
| Kiến | Trong nhà | Bộ binh | Đông (30 con), nhiều máu hơn (300), rẻ (giá 1), né 6%, chiếm nhà nhanh | Sức đánh và Thủ chỉ bằng khoảng nửa chuột, chậm hơn 1 ô | Khác nhiều, so với chuột (D-053) |
| Chuột | Ngoài vườn | Bộ binh | Sức đánh 255, Thủ 20, bước 4: một đội chuột hạ được hai đội kiến | Ít con (15) nên chiếm nhà chậm, ít máu hơn (255), đắt hơn (giá 2), né 4% | Khác nhiều, so với kiến (D-053) |
| Chó | Trong nhà | Xe jeep | Công 44 (thay 40) | Né gốc 5% (thay 8%) | Cắn mạnh; to xác nên khó né |
| Sóc | Ngoài vườn | Xe jeep | Né gốc 12% (thay 8%) | Công 36 (thay 40) | Lanh lẹ nhưng cắn yếu |
| Mèo | Trong nhà | Xe tăng | Bước 5 (thay 4) | Thủ gốc 15 (thay 20) | Nhanh nhẹn, ít lì |
| Gấu mèo | Ngoài vườn | Xe tăng | Thủ gốc 25 (thay 20) | Bước 3 (thay 4) | To béo, lì đòn, chậm |
| Vẹt nhỏ | Trong nhà | Trực thăng | Thủ gốc 15 (thay 10) | Bước 4 (thay 5) | Bám chắc, ít bị hạ; bay vòng vèo nên chậm |
| Chim sẻ | Ngoài vườn | Trực thăng | Bước 6 (thay 5) | Công 50 (thay 55) | Bay nhanh, mổ nhẹ |
| Bồ câu | Trong nhà | Máy bay vận chuyển | Bước 7 (thay 6) | Máu mỗi cá thể 90, tổng 180 | Bay đường xa giỏi, thân mảnh |
| Ngỗng | Ngoài vườn | Máy bay vận chuyển | Máu mỗi cá thể 120, tổng 240 | Bước 5 (thay 6) | To, chắc, bay chậm |

Thử hai loài cùng binh chủng đánh nhau (cả hai đủ quân, đứng trên sàn, không né):

| Trận | Bên đánh gây ra | Bị trả lại |
|---|---|---|
| Chó đánh sóc | 66% | 19% |
| Sóc đánh chó | 54% | 23% |
| Mèo đánh gấu mèo | 38% | 28% |
| Gấu mèo đánh mèo | 43% | 25% |
| Vẹt nhỏ đánh chim sẻ | 33% | 23% |
| Chim sẻ đánh vẹt nhỏ | 29% | 26% |

Chênh lệch nhỏ và có bù: chó đánh mạnh hơn nhưng sóc né nhiều hơn (né không tính trong bảng); gấu mèo lì hơn nhưng mèo tới nơi trước một lượt. Vòng khắc chế giữa các binh chủng không đổi: vẹt nhỏ đánh sóc vẫn lỗ (gây 25%, mất 26%).

Chiếm nhà theo số nháp (nhà nhỏ 45 máu, nhà to 60, nhà lớn 90, I-327), khi đội đủ quân. Mỗi lượt trừ máu nhà đúng bằng số con, không có hệ số riêng (D-052):

| Đội | Nhà nhỏ | Nhà to | Nhà lớn |
|---|---|---|---|
| Kiến (30 con) | 2 lượt | 2 lượt | 3 lượt |
| Chuột (15 con) | 3 lượt | 4 lượt | 6 lượt |

Kiến và chuột đánh nhau (giả lập bằng tools/sim-kien-chuot.js, I-463): đấu tay đôi chuột luôn thắng; chuột ra đòn trước thì hạ được khoảng 2 đội kiến liên tiếp; 3 đội kiến cùng đánh một lượt thì hạ được chuột 99% số lần. Cách chơi kiến là bu đông, không đánh tay đôi.

Đặc điểm riêng, tối đa hai dòng mỗi binh chủng:

| Binh chủng | Đặc điểm |
|---|---|
| Bộ binh | Đơn vị duy nhất chiếm được nhà. Đông cá thể nên chiếm nhanh: nhà nhỏ 45 máu mất 2 lượt (I-327) |
| Xe jeep | Nhanh nhất mặt đất, né cao nhất. Súng máy bắn được cả quân bay |
| Xe tăng | Trâu nhất, đánh xe mạnh nhất, xuyên che chắn nên moi được bộ binh trong nhà. Không bắn được quân bay (I-429) |
| Trực thăng | Bay qua đồ đạc, nước. Khắc xe tăng. Không được che chắn của ô |
| Máy bay vận chuyển | Không có vũ khí. Chở một đơn vị bộ binh (phần 8) |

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

Cách này là cách 3 ở [brainstorm.html](html/brainstorm.html) chủ đề 15 (I-394), viết lại theo cá thể để mỗi đơn vị có Công và Thủ của riêng nó. So với "Công trừ Thủ" (cách 2): Thủ là phần trăm nên đòn không bao giờ về 0 vì một chút Thủ, và +10% Công luôn là +10% sát thương với mọi mục tiêu.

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

- **Ai đánh trước rất lợi:** hai đội bộ binh đánh nhau, bên đánh trước mất 25%, bên kia mất 50%. Vị trí và thứ tự đi quân là lựa chọn đáng cân nhắc.
- **Đánh sai mục tiêu thì bị phạt nặng:** xe jeep lao vào xe tăng mất 81% máu, chỉ gây được 5%.
- **Trực thăng đánh xe jeep là lỗ** (gây 25%, mất 30%); ngược lại xe jeep đánh trực thăng thì lời (gây 43%, chỉ mất 13%).
- **Sức phản đòn tạo hai kiểu quân:** bộ binh đánh xe jeep chỉ mất 41% (xe jeep trả 70% sức), nhưng xe jeep đánh bộ binh vẫn gây 59%. Xe jeep mạnh khi chủ động, yếu khi bị bắt.
- **Nấp nhà thì sợ xe tăng:** đội chuột trong nhà (Thủ +20) bị xe jeep đánh mất 47%, bị xe tăng đánh vẫn mất 48% như đứng ngoài trống, vì xe tăng xuyên che chắn.

## 8. Máy bay vận chuyển (I-430)

- Chở được một đơn vị bộ binh. Bộ binh đi vào ô máy bay để lên. Máy bay chưa đi trong lượt đó thì vẫn bay được, tới nơi thả bộ binh xuống một ô kề; bộ binh vừa xuống thì đứng yên tới hết lượt.
- Máy bay bị hạ thì đơn vị đang ngồi trên đó mất theo.
- Không có vũ khí, không phản đòn.
- Giá trị của nó nằm ở bản đồ: chỉ đáng gọi khi có nhà ở xa hoặc bị chia cắt (nước, đồ đạc chặn đường) mà bộ binh đi bộ 3 bước không tới kịp.

## 9. Góp ý thiết kế theo từng màn

- **Màn 1, chỉ có bộ binh:** hợp để dạy hai thứ, chiếm nhà và nấp nhà (Thủ +20). Bộ binh đánh bộ binh 50% là đủ rõ để thấy đánh trước có lợi.
- **Màn 2, thêm xe jeep:** dạy "bộ binh sợ xe". Nên để phe địch có sóc ngay màn này, để người chơi bị xe jeep đánh trước rồi mới tự dùng (giống I-389).
- **Màn 3, thêm xe tăng: cần để ý (I-431).** Trước màn 4 chưa có gì hạ được xe tăng ngoài xe tăng: bộ binh gây 3%, xe jeep 5%. Nếu địch có xe tăng mà mình không đủ lương thực gọi xe tăng thì màn đó vô vọng. Gợi ý: màn 3 chỉ cho địch xe tăng khi mình cũng có, hoặc để màn 3 là bài học "xe tăng của mình nghiền xe jeep địch".
- **Màn 4, thêm trực thăng:** đóng vòng khắc chế. Nên dựng màn có xe tăng địch rất khó chịu ở màn 3 rồi cho trực thăng ở màn 4 làm lời giải.
- **Màn 5 đến 7:** chưa có binh chủng mới; hợp để luyện kết hợp đủ bốn binh chủng.
- **Màn 8, thêm máy bay vận chuyển (I-432):** bản đồ màn 8 phải có nhà ở chỗ bộ binh đi bộ không tới kịp, nếu không máy bay vận chuyển chẳng có việc gì làm.

## 10. Chỗ khác với tài liệu cũ

Đội hình mới đổi vai của một số loài so với bản nháp loài theo vùng ([units.md](units.md) phần 13 và các file trong [animals/](animals/README.md)). Hai chỗ đó chưa sửa theo:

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
