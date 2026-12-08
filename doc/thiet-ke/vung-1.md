# Vùng 1: Bí ẩn trong khu phố

**Trạng thái:** đã chốt đội hình hai phe (D-042), màn nhận từng đơn vị và nội dung màn 1 đến 3 (D-064), xăng có từ màn 3 (D-063), số màn là 10 (D-046). Nội dung từng màn và mọi con số là đề xuất, chưa chốt (I-441 đến I-444); chúng nằm trong file cấu hình của màn khi code và chỉnh được sau khi chơi thử (D-032). Viết ngày 2026-11-15.

Thay cho bảng 7 màn cũ trong [regions.md](regions.md) (I-136), vì đội hình mới tới màn 8 mới có bồ câu.

## 1. Tóm tắt

| Mục | Nội dung |
|---|---|
| Phe mình | Phe trong nhà: kiến, chó, mèo, vẹt nhỏ, bồ câu |
| Đối thủ | Phe ngoài vườn: chuột, sóc, gấu mèo, chim sẻ, ngỗng |
| Câu chuyện | Đồ ăn trong nhà biến mất, đồ đạc bị lục tung. Bầy thú trong nhà lần theo dấu vết và phát hiện phe ngoài vườn đang lẻn vào nhà theo lệnh của một con gấu mèo đầu đàn. Ở màn cuối, trong ổ của nó có một tấm bản đồ cả thành phố: chuyện lớn hơn một ngôi nhà, nên bầy thú lên đường sang vùng 2 |
| Số màn | **10 màn** (đã chốt, D-046). Mỗi màn dạy đúng một điều mới |
| Bản đồ | Màn hình dọc, khung nhìn khoảng 8 x 11 ô; bản đồ được lớn hơn và kéo để cuộn (D-113). Màn 4 trong core game là 12 x 16 |
| Địa hình dùng ở vùng này | Sàn, thảm, gầm tủ và gầm ghế, đồ đạc, nhà, nước (bước tốn: [units.md](units.md) phần 7) |
| Cách thắng mặc định | Chiếm được nhà chính 👑 của địch (nhà lớn của địch lúc vào màn), hoặc chiếm hết nhà trên bản đồ; mất nhà chính của mình là thua (D-248). Màn 1, 6, 7, 10 có mục tiêu riêng, không có nhà chính |
| Loại nhà | Nhà lớn (70 máu, 3.000 lương thực mỗi lượt, gọi được quân), nhà to (50 máu, 2.000 lương thực, gọi được quân), nhà nhỏ (35 máu, 1.000 lương thực) (I-327, D-071, D-202). Đủ chỉ số và hình ở trang [Công trình](cong-trinh.md). Mỗi phe nhiều nhất một nhà lớn (trụ sở), không có nhà lớn vô chủ (D-267) |
| Chấm sao | Màn 1, 2, 3 là màn làm quen: chỉ một độ khó, thắng một lần được luôn 3 sao, không quét nhanh (D-095). Từ màn 4 theo độ khó (D-081): mỗi màn có Dễ, Thường, Khó trên cùng bản đồ; thắng Dễ được 1 sao, Thường 2 sao, Khó 3 sao. Thường địch cao hơn Dễ 2 cấp, Khó cao hơn 4 cấp (D-082): ở vùng 1 là cấp 1, 3, 5. Thắng Dễ mở màn sau và bản Thường, thắng Thường mở bản Khó; bản Khó có thêm một điều kiện riêng (D-083, I-553) |
| Nâng cấp | Mở từ màn 3 (D-080): sao của màn 1 và 2 vẫn tính, 2 sao một cấp của bảng sao (D-079, D-085). Trần cấp binh chủng ở vùng 1 là 2 (D-086). Thứ tự mở ô ở vùng 1: trang [Nâng cấp](nang-cap.md) phần 4 |

## 2. Các màn trong nháy mắt

| Màn | Tên | Cảnh | Đơn vị mới của mình | Đơn vị địch | Loại màn | Dạy điều gì |
|---|---|---|---|---|---|---|
| 1 | Bát cơm trống trơn | Bếp | Kiến | Chuột | Thường, gần như không thể thua | Đi, đánh, chiếm nhà |
| 2 | Tranh bàn ăn | Phòng ăn | – | Chuột | Thường | Gọi quân bằng lương thực |
| 3 | Dấu chân trên thảm | Phòng khách | Chó | Chuột, sóc | Thường | Xe jeep diệt bộ binh; xăng và nguồn xăng |
| 4 | Tiếng gầm trong gara | Gara | Mèo | Chuột, sóc, gấu mèo | Thường | Xe tăng nghiền xe jeep, moi bộ binh khỏi nhà |
| 5 | Bóng lạ trên gác | Gác mái | Vẹt nhỏ | Chuột, gấu mèo | Thường | Trực thăng hạ xe tăng |
| 6 | Chim sẻ ngoài cửa sổ | Phòng ngủ | – | Chuột, sóc, chim sẻ | Phòng thủ | Xe jeep bắn trực thăng; giữ nhà |
| 7 | Đêm mất điện | Hành lang | – | Đủ bốn loài | Giới hạn lượt, câu đố | Thứ tự đi quân, đánh trước, phản đòn |
| 8 | Bồn tắm chia đôi | Phòng tắm | Bồ câu | Chuột, sóc | Thường | Chở bộ binh qua nước |
| 9 | Cửa sau bỏ ngỏ | Hiên sau | – | Đủ năm loài, có ngỗng | Thường | Canh nhà sau lưng; bắn máy bay vận chuyển |
| 10 | Ổ gấu mèo | Góc vườn | – | Gấu mèo đầu đàn và đủ năm loài | Trùm | Dùng hết những gì đã học |

Đơn vị mới của mình: kiến màn 1, chó màn 3, mèo màn 4, vẹt nhỏ màn 5, bồ câu màn 8 (D-064 đổi màn so với D-042). Màn 1 đến 3 đã chốt nội dung (D-064); thứ tự các màn sau là đề xuất (I-502): màn tranh bàn ăn cũ gộp vào màn 2, các màn khác lùi một màn. Từ màn 3, quân máy móc tốn xăng (D-063). Địch có đơn vị mới cùng màn hoặc sau mình một chút, để người chơi luôn có lời giải trong tay (I-441).

## 2b. Độ khó theo màn (điều kiện bản Khó đã chốt: D-096 đến D-104)

Mục tiêu (D-094): bản Dễ qua được khi không cày, bản Thường khi nâng cấp bình thường, bản Khó phải cày nhiều. Màn 1 tới 3 là màn làm quen, chỉ một độ khó (D-095); từ màn 4: Dễ địch cấp 1, Thường cấp 3 (+6% máu và Công), Khó cấp 5 (+12%) cộng một điều kiện riêng (D-082, D-083). Người chơi ở vùng 1 mạnh nhất là +8% (binh chủng cấp 2 là +3%, ô sao tầng 1 là +5%).

**Giả lập** (tools/sim-vung-1.js, chỉ tính đánh nhau thuần): ô ghi tỉ lệ thắng khi không cày / nâng cấp bình thường (+5%) / cày đầy (+8%).

| Trận | Dễ | Thường | Khó |
|---|---|---|---|
| Màn 1: 3 kiến đánh chuột nấp nhà nhỏ, chuột đánh trước | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| Màn 2: 2 kiến đánh chuột ngoài sàn, chuột đánh trước (chuột 20 x 15, Công 10, Thủ 14, D-150; kiến Công 6, D-151) | 100 / 100 / 100 | 100 / 100 / 100 | 93 / 100 / 100 |
| Màn 3: chó đụng sóc, sóc đánh trước (sóc Thủ 10, D-153) | 69 / 87 / 92 | 62 / 70 / 70 | 3 / 60 / 64 |
| Màn 4: 2 mèo đánh gấu mèo giữ nhà to | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| Màn 5: 2 vẹt nhỏ đánh gấu mèo | 100 / 100 / 100 | 100 / 100 / 100 | 100 / 100 / 100 |
| Màn 10: mèo và 2 vẹt nhỏ đánh trùm trong ổ | 100 / 100 / 100 | 100 / 100 / 100 | 76 / 100 / 100 |

Đọc bảng:

- **Đúng đơn vị đánh đúng mục tiêu thì thắng ở mọi độ khó**: khắc chế mạnh hơn chênh cấp. Luật khắc chế vẫn quyết định trận (I-417).
- **Cấp chỉ có tác dụng ở trận ngang ngửa** (bộ binh đụng bộ binh, xe jeep đụng xe jeep): bản Khó không cày gần như thua (14%, 4%), cày đầy thì thắng khoảng 3 phần 4.
- Vì vậy **cái khó thật của bản Khó vùng 1 nằm ở điều kiện riêng**, không ở cấp. Đúng ý bản Khó buộc đổi cách đánh (D-083).

**Ba bản Thường, Khó, Siêu khó (D-183, thay bản Dễ):** bản Khó, Siêu khó có bản đồ riêng. Thiết kế bản đầu cho màn 6 đến 9 và số máy từng bản: xem trang [Độ khó](do-kho.md) (D-188). Bảng dưới là điều kiện bản Khó cũ, dùng làm gốc khi thiết kế.

**Bảng độ khó từng màn:**

| Màn | Dễ và Thường | Điều kiện riêng của bản Khó (I-587) | Vì sao |
|---|---|---|---|
| 1, 2, 3 | Màn làm quen: một độ khó, thắng là 3 sao (D-095) | Không có bản Khó | Chơi lại bài làm quen không dạy thêm gì |
| 4 | 2 nguồn xăng cách đều hai phe | **Cả 2 nguồn xăng ở gần địch, một nguồn có chuột chiếm sẵn** (D-096) | Phải giành xăng trước khi đánh lớn. Không ép: 2 mèo có sẵn vẫn đủ hạ gấu mèo, nhà lớn vẫn cho 10 xăng mỗi vòng |
| 5 | Như thiết kế: địch không có xe jeep, không có trực thăng | **Thêm 1 xe jeep sóc đứng sau hai gấu mèo** (D-097). Lượt địch, sóc đi qua hành lang săn trực thăng trong tầm | Phải dùng vẹt nhỏ làm mồi ở chỗ mèo hoặc chó canh sẵn, dụ sóc ra rồi diệt, sau đó trực thăng mới vào. Giả lập: vẹt nhỏ đánh sóc thắng 0 đến 1%, mèo đánh sóc thắng 100% sau 1 vòng |
| 6 | Giữ nhà lớn qua 10 lượt, hoặc chiếm nhà ở cửa sổ | **Mất nhà nào của mình cũng là thua** (D-098) | Phòng thủ cả ba nhà chứ không chỉ nhà lớn. Chim sẻ không chiếm được nhà, chuột chiếm chậm nên luôn kịp quay về cứu. Chỉnh tiếp sau khi chơi thử |
| 7 | Có sẵn 3 đội kiến; chiếm hết 3 nhà trong 8 lượt | **Chỉ có 1 đội kiến** (D-099), vẫn 8 lượt | Kiến duy nhất phải chiếm lần lượt cả 3 nhà (mỗi nhà nhỏ 2 lượt khi đủ quân), nên phải giữ kiến đủ quân và đi đúng thứ tự. Còn đúng lời giải gọn đã tính. Phải chơi thử xem 8 lượt có đủ |
| 8 | Có sẵn 2 bồ câu, gọi thêm được | **Mất cả 2 bồ câu là thua, không gọi thêm bồ câu** (D-100, D-101; tạm) | Mất 1 con thì chỉ còn 1 con chở, chậm hẳn. Phải thả quân ở chỗ xe jeep sóc không với tới |
| 9 | Ngỗng tới từ lượt 4 | **Ngỗng tới từ lượt 2** (D-103; tạm) | Phải canh sau lưng ngay từ đầu |
| 10 | Trùm 750 máu, không hồi máu | **Trùm hồi 75 máu (1 phần mười) đầu mỗi lượt của nó** (D-104) | Đánh lắt nhắt thì trùm hồi lại, phải dồn quân đánh một lần. Giả lập: mèo + 2 vẹt nhỏ thua cả khi cày đầy; 2 mèo + 2 vẹt nhỏ hoặc mèo + 3 vẹt nhỏ thắng 100% |

Trùm cũng theo độ khó như quân thường: Thường +6%, Khó +12% máu và Công, cộng điều kiện riêng.

Các điều kiện màn 4 đến 9 chưa giả lập được (cần bản đồ và máy chọn nước đi), phải chơi thử.

**Trợ lực khi kẹt ở bản Dễ: tạm chưa có** (D-105), thêm sau khi chơi thử. Đề xuất để dành (I-588): vì bản Dễ vùng 1 địch đã ở cấp thấp nhất, trợ lực là **cả bầy của mình +10% máu và Công trong trận đó** (khoảng bằng cày đầy vùng 1 thêm một chút). Dùng được cho mọi vùng, không phụ thuộc cấp địch.

**Giới hạn lượt** ở từng màn dưới đây (D-102, D-106): mặc định 99, màn 7 là 8. Thanh trạng thái đếm lùi số lượt còn lại. Phá điều kiện của màn (kể cả điều kiện bản Khó) thì thua ngay và nói rõ lý do (D-107).

**Hành vi máy của quân địch (D-116):** mỗi quân địch được đặt một hành vi (tấn công, giữ chỗ, đứng yên) và mỗi màn bật tắt việc máy gọi thêm quân, bằng công cụ vẽ bản đồ. Đã làm cho cả 10 màn (D-126, D-134, D-145; màn 5 đến 10 là bản nháp, chỉnh sau khi chơi thử):

| Màn | Hành vi đề xuất | Địch gọi thêm quân |
|---|---|---|
| 1 | Chuột nấp nhà nhỏ: đứng yên (đã làm, D-134; bảng cũ ghi giữ chỗ) | không (đã làm) |
| 2 | Quân tấn công (đã làm) | có (đã làm, D-134; bảng cũ ghi không, phần chi tiết màn ghi có) |
| 3 | Chuột giữ nguồn xăng: giữ chỗ; chuột còn lại và sóc (tới từ vòng 3, D-135): tấn công (đã làm) | không (đã làm) |
| 4 | Gấu mèo giữ chỗ, quân khác tấn công (đã làm) | có, từ nhà lớn và nhà to (đã làm, D-126; trước là không) |
| 5 | Hai gấu mèo chắn hành lang: giữ chỗ (đã làm, D-145); bản Khó: sóc đi săn trực thăng, tấn công (D-097) | không (đã làm) |
| 6, 9 | Địch tới từng đợt (màn thủ), quân tấn công (đã làm bằng quân vào trận muộn, D-135, D-145) | màn 6 không; màn 9 có (đã làm) |
| 7 | Địch đứng sẵn giữ chỗ (đã làm, D-145) | không (đã làm) |
| 8 | Chuột giữ nhà nhỏ, sóc tấn công (đã làm, D-145) | không (đã làm) |
| 10 | Trùm đứng yên (D-066); gấu mèo, sóc, chim sẻ, ngỗng canh quanh ổ giữ chỗ (đã làm, D-145) | có, từ 2 nhà to (I-510; đã làm) |

Máy đấu máy trên màn 4 (30 ván mỗi kiểu, cùng bộ óc cho cả hai phe, chỉ để soát không kẹt và so thô): quân cố định thì phần lớn hoà vì hết quân chiếm nhà (Trong nhà thắng 10, Ngoài vườn 2, hoà 18); cho địch gọi thêm quân thì ván dài hơn, trung bình 40 vòng, Trong nhà thắng 18, Ngoài vườn 11, hoà 1. Cho thấy hai mèo có sẵn ở màn 4 đúng là lợi thế của người chơi (D-069); độ khó thật phải chơi thử. Đo lại sau khi máy biết nhường nhà gọi quân (D-126): Ngoài vườn thắng cả 30 ván, trung bình 48 vòng, vì nó có 2 nhà gọi quân còn Trong nhà 1 (trước đó gấu mèo đứng lì trên nhà to nên địch thực ra chỉ gọi được ở 1 nhà).

## 3. Chi tiết từng màn

Bản đồ của cả 10 màn nằm ở game/maps/vung-1-man-<số>.json (màn 1 đến 4: D-134 đến D-143; màn 5 đến 10: bản nháp D-145, luật thắng thua riêng D-146, chở quân D-144). Chọn màn trong game: ở sảnh, nút Chọn màn (D-191).

Số đơn vị ghi theo đội đủ quân. "Gọi được" là binh chủng mình gọi thêm được ở nhà lớn và nhà to.

**Lương thực đầu màn** không đặt riêng mà làm như game gốc (D-073): đầu mỗi lượt, kể cả lượt 1, mỗi phe nhận lương thực và xăng từ những nhà đang giữ. Nên số ghi ở từng màn chính là thu của lượt đầu, tính từ nhà có sẵn lúc vào màn. Muốn người chơi gọi được quân đắt ngay lượt 1 thì cho họ giữ sẵn thêm nhà, chứ không cho tiền không.

**Giả lập trong trang này chỉ tính đánh nhau thuần:** vài đơn vị đứng sát nhau đánh qua lại tới khi một bên hết, có tính né, đánh trả, Thủ của ô đang đứng. Không tính bản đồ, đường đi, ai tới trước, gọi thêm quân, lương thực và xăng, chiếm nhà qua lại, máy chọn nước đi khôn hay dở. Nên con số chỉ trả lời "đụng nhau thì ai thắng", chưa trả lời "màn này dễ hay khó"; cái sau phải chơi thử mới biết (D-005), hoặc dùng giả lập trọn màn khi đã có code (I-517).

### Màn 1: Bát cơm trống trơn

| Mục | Nội dung |
|---|---|
| Chuyện | Bát cơm của cả nhà sáng nào cũng trống trơn. Đàn kiến lần theo vụn cơm và gặp một đám chuột |
| Bản đồ | Bếp: sàn, vài ô thảm chùi chân, gầm tủ bếp. Bản đồ nhỏ, hai bên cách nhau 5 hàng. Đã vẽ (D-134): 8 x 10, game/maps/vung-1-man-1.json. Đã khoá, công cụ vẽ bản đồ không lưu đè được (D-160) |
| Mình có sẵn | 3 đội kiến (D-065), đứng ở (4,6), (2,4), (6,4) để vòng 1 cả ba tới sát chuột (D-159) |
| Gọi được | Không. Màn này chỉ có nhà nhỏ, nhà nhỏ không gọi được quân, nên không bên nào gọi thêm (D-064) |
| Địch | 1 đội chuột đủ quân (15 cá thể) nấp trong nhà nhỏ, đứng giữ nhà, không xông ra (D-065) |
| Nhà | 1 nhà nhỏ của địch (chuột đang giữ) (D-141; bản đầu thêm 2 nhà trống) |
| Lương thực đầu màn | 0 |
| Thắng | Hạ hết quân địch (D-159) hoặc chiếm hết nhà |
| Giới hạn lượt | 99 |
| Dắt tay | Vòng 1 bàn tay chỉ lần lượt 3 đội kiến: chọn kiến, chạm ô sát chuột, bấm Đánh, bấm Đánh!. Chạm chỗ khác không có tác dụng; Hoàn tác và Kết thúc lượt tắt; lúc dắt tay không ai né nên 3 đòn chắc chắn hạ chuột (D-159) |
| Dạy | Chạm đơn vị, chạm ô để đi, chạm địch để đánh (lệnh chiếm chuyển sang màn 2 vì hạ chuột là thắng, D-159). Bu đông: ba đội kiến cùng đánh thì hạ được một đội chuột. Hướng dẫn ngay trong màn, mỗi lần một bước (I-162) |
| Ghi chú thiết kế | Giả lập bằng tools/sim-man-1.js (I-499). 3 đội kiến áp sát và đánh trước: thắng 100%, không mất đội nào. Nếu người chơi đi lỡ vào tầm để chuột đánh trước: vẫn thắng 100% nhưng mất khoảng 1 đội kiến, tức là bị phạt mà không thua. Chỉ 2 đội kiến thì đánh trước vẫn thắng 100%, nhưng để chuột đánh trước chỉ thắng 70%: quá gắt cho màn đầu |

### Màn 2: Tranh bàn ăn

| Mục | Nội dung |
|---|---|
| Chuyện | Bàn ăn là kho đồ ăn lớn nhất nhà. Hai phe cùng nhắm vào nó |
| Bản đồ | Phòng ăn: nhà lớn của mỗi bên ở hai đầu; giữa bản đồ là bàn ăn, ghế (đồ đạc) bao quanh, hai lối vào. Đã vẽ (D-134): 9 x 13, đối xứng xoay quanh tâm, game/maps/vung-1-man-2.json |
| Mình có sẵn | 3 đội kiến, nhà lớn (D-136; bản đầu là 1 đội) |
| Gọi được | Chỉ bộ binh: mình gọi kiến, địch gọi chuột (D-064) |
| Địch | 2 đội chuột, nhà lớn (D-136; bản đầu là 1 đội, giống mình). Máy gọi quân theo lương thực |
| Nhà | 5: nhà lớn mỗi bên, 1 nhà nhỏ sát mỗi bên (còn trống lúc vào màn), giữa bản đồ dưới gầm bàn có 1 nhà to trung lập (D-143; bản đầu có thêm 2 nhà nhỏ dưới gầm bàn, ba vòng nhà theo I-297) |
| Lương thực đầu màn | Lượt 1 nhận 3.000 (nhà lớn), địch cũng vậy (D-073) |
| Thắng | Chiếm hết nhà |
| Giới hạn lượt | 99 |
| Câu nhắc | Vòng 1 đến 4 nhắc gọi quân: chạm nhà lớn để gọi kiến, chiếm nhà to, nhà có quân đứng thì không gọi được, còn lương thực thì gọi (D-158) |
| Dạy | Gọi quân bằng lương thực: nhà nào cho bao nhiêu lương thực, gọi quân ở nhà lớn và nhà to. Lấy nhanh nhà gần để có thêm lương thực, rồi tranh nhà ở giữa |
| Ghi chú thiết kế | Màn đầu tiên hai bên bắt đầu ngang nhau, như một ván đấu thật. Kiến rẻ (giá 1.000) và chiếm nhanh (trừ 30 máu nhà mỗi lượt, chuột 15) nên người chơi lấy nhà giữa trước nếu chịu đi sớm. Chuột đắt hơn nhưng một đội chuột hạ được hai đội kiến, nên vẫn phải bu đông như màn 1. Nhà to ở giữa gọi được quân: ai giữ nó thì gọi quân sát tiền tuyến |

### Màn 3: Dấu chân trên thảm

| Mục | Nội dung |
|---|---|
| Chuyện | Thảm phòng khách đầy dấu chân lạ. Chó canh nhà vào cuộc |
| Bản đồ | Phòng khách: thảm rộng ở giữa, sàn hai bên, gầm ghế sofa. Xe bánh đi thảm tốn 2 bước nên xe jeep phải chạy vòng theo sàn. Đã vẽ (D-134): 9 x 13, game/maps/vung-1-man-3.json |
| Mình có sẵn | 4 đội kiến (bản đồ sửa ngày 2026-11-27), nhà lớn, không có chó sẵn: gọi chó từ vòng 2 (D-139, D-189; bản đầu là 1 kiến, 1 chó; D-136 là 2 kiến, 2 chó) |
| Gọi được | Bộ binh, xe jeep |
| Địch | 2 đội chuột (D-137; D-136 từng tăng lên 3), 1 xe jeep sóc (xuất hiện từ lượt 3; đã làm bằng quân vào trận muộn, D-135). Máy gọi quân theo lương thực (D-157; trước đó không gọi, D-134) |
| Nhà | 6: nhà lớn mỗi bên, nhà nhỏ sát mỗi bên (còn trống lúc vào màn), 1 nhà to ở giữa, 1 nguồn xăng ở giữa có chuột canh (D-074) |
| Lương thực đầu màn | Lượt 1 nhận 3.000 lương thực và 10 xăng (nhà lớn, D-073): chưa đủ gọi xe jeep (4.000 và 10 xăng), phải chiếm thêm nhà nhỏ hoặc để dành một lượt |
| Thắng | Chiếm hết nhà |
| Giới hạn lượt | 99 |
| Dạy | Xăng (D-063, D-074): gọi xe jeep tốn xăng, xe đi thì hao xăng, đứng trên nhà phe mình thì được đổ lại từ kho xăng chung, chiếm nguồn xăng thì kho tăng nhanh (từ 10 lên 30 mỗi vòng). Xe jeep diệt bộ binh: xe jeep chó đánh chuột ngoài trống mất 65%; bộ binh nấp gầm ghế hoặc nhà thì đỡ hơn |
| Ghi chú thiết kế | Sóc tới lượt 3, sau khi người chơi đã tự dùng chó vài lượt: thấy xe jeep của mình mạnh trước rồi mới phải chống xe jeep của địch. Màn này dạy hai thứ (xe jeep và xăng), nên xăng để ở mức dễ: kho đầu màn đủ dùng, bản đồ nhỏ nên xe khó hết xăng. Người chơi chỉ cần thấy xăng có thật và biết về nhà là được đổ. Nguồn xăng ở giữa là mục tiêu chính: chỉ kiến chiếm được, mà chuột đang canh, nên xe jeep chó phải đi hộ tống vì xe jeep diệt bộ binh. Hai bài của màn (xe jeep, xăng) gộp vào một việc. Nguồn xăng giống nhà cho lương thực đã học ở màn 2, chỉ khác thứ nó cho. Không có nguồn xăng thì 10 xăng mỗi vòng chỉ vừa đủ gọi 1 xe jeep, không còn để đổ cho xe đang chạy |

### Màn 4: Tiếng gầm trong gara

| Mục | Nội dung |
|---|---|
| Chuyện | Gara có tiếng gầm gừ mỗi đêm. Mèo lái chiếc xe tăng đồ chơi đi xem |
| Bản đồ | Gara: sàn rộng, kệ đồ (đồ đạc) chia ba làn đường, vài thùng các-tông (gầm) |
| Mình có sẵn | 1 đội kiến, 1 xe jeep chó, 2 xe tăng mèo, nhà lớn (D-069) |
| Gọi được | Bộ binh, xe jeep, xe tăng |
| Địch | 2 đội chuột, 1 xe jeep sóc (D-137; bản đầu là 2), 1 xe tăng gấu mèo đủ quân đứng giữ nhà to của địch |
| Nhà | 8: nhà lớn mỗi bên, 1 nhà nhỏ mỗi bên, 1 nhà to ở góc địch, 1 nhà to vô chủ bên trái làn kệ phía mình (D-128), 2 nguồn xăng (D-096). Dễ và Thường: hai nguồn cách đều hai phe. Khó: cả hai ở gần địch, một nguồn có chuột chiếm sẵn |
| Lương thực đầu màn | Lượt 1 nhận 3.000 lương thực và 10 xăng (nhà lớn, D-073) |
| Thắng | Chiếm hết nhà |
| Giới hạn lượt | 99 |
| Dạy | Xe tăng nghiền xe jeep (mèo đánh sóc 87%); xe jeep và bộ binh gần như không làm gì được xe tăng (sóc đánh gấu mèo 4%, chuột 5%); xe tăng xuyên che chắn nên moi được chuột nấp trong nhà; mèo là con nhẹ nên phải hai mèo đánh dồn mới hạ được gấu mèo |
| Ghi chú thiết kế | Địch chỉ có 1 xe tăng và mình có sẵn 2 xe tăng (I-431, D-069): người chơi không bao giờ bị kẹt trước xe tăng mà không có gì để đánh. Xe tăng gấu mèo chỉ đứng giữ nhà, không lao lên, để màn này là màn của xe tăng mình. Một mèo đánh gấu mèo đủ quân chỉ thắng 9% (D-054); hai mèo đánh dồn thì thắng 100% sau 2 vòng, không mất con nào, kể cả khi gấu mèo đánh trước. Cùng bài với màn 1: con nhẹ phải bu đông |

### Màn 5: Bóng lạ trên gác

| Mục | Nội dung |
|---|---|
| Chuyện | Gác mái bị chiếm làm kho. Hai xe tăng gấu mèo canh cửa, mặt đất không qua nổi. Vẹt nhỏ bay lên |
| Bản đồ | Gác mái: nhiều thùng và đồ cũ (đồ đạc) chặn lối, chỉ một hành lang cho xe. Quân bay bay qua đồ đạc được |
| Mình có sẵn | 1 đội kiến, 1 xe tăng mèo, 1 trực thăng vẹt nhỏ, nhà lớn |
| Gọi được | Bộ binh, xe jeep, xe tăng, trực thăng |
| Địch | 2 đội chuột, 2 xe tăng gấu mèo chắn hành lang. Không có xe jeep, không có trực thăng |
| Nhà | 5: nhà lớn mỗi bên, 2 nhà nhỏ, 1 nhà to sau lưng hai xe tăng |
| Lương thực đầu màn | Lượt 1 nhận 3.000 lương thực và 10 xăng (nhà lớn, D-073): gọi thêm 1 trực thăng (7.000 và 20 xăng) phải để dành khoảng 3 lượt. Muốn có trực thăng thứ hai sớm hơn thì cho người chơi giữ sẵn thêm nhà |
| Thắng | Chiếm hết nhà |
| Giới hạn lượt | 99 |
| Dạy | Trực thăng đánh xe tăng mà xe tăng không bắn lại được (vẹt đánh gấu mèo 44%); quân bay vượt đồ đạc |
| Ghi chú thiết kế | Ở bản Dễ và Thường, địch cố ý không có xe jeep và trực thăng (bản Khó thêm 1 sóc, D-097), để trực thăng là lời giải cho câu đố "hai xe tăng chắn đường" (I-431). Chuột vẫn bắn được vẹt (bộ binh đánh trực thăng 30%: chuột đánh vẹt 29%), nên vẹt nên tránh chuột hoặc để kiến lo chuột |

### Màn 6: Chim sẻ ngoài cửa sổ

| Mục | Nội dung |
|---|---|
| Chuyện | Chim sẻ bay vào qua cửa sổ phòng ngủ, cùng chuột và sóc tràn vào. Giữ phòng tới khi trời sáng |
| Bản đồ | Phòng ngủ: giường lớn (đồ đạc) ở giữa, gầm giường, thảm. Địch vào từ cửa sổ phía trên. Bản chủ dự án vẽ lại ngày 2026-11-26: thay giường bằng hai khối đồ đạc nhỏ hai bên, giữa là lối đi thẳng; thêm thảm; 2 nguồn xăng trống ở giữa bản đồ. Lần 3 (D-174): giữa phòng trống, chỉ còn 2 ô đồ đạc ở (4, 8) và (7, 8), thảm hai bên; không còn nhà trống; sau thêm 2 nhà to trống ở (3, 8) và (8, 8) (D-175) |
| Mình có sẵn | 2 đội kiến, 1 xe jeep chó, 1 xe tăng mèo, nhà lớn, 2 nhà nhỏ |
| Gọi được | Bộ binh, xe jeep, xe tăng, trực thăng |
| Địch | Máy hung hăng từ màn này (D-180): gọi quân không giới hạn, ưu tiên quân mạnh nhất. Từng đợt: chuột và sóc lượt 1, 2 trực thăng chim sẻ lượt 3, thêm 2 chuột lượt 5 vào từ hai bên tường, ô (1, 7) và (10, 7) (D-174; trước là 2 chim sẻ, D-169, và trước nữa là 1 chuột). Máy gọi quân, chỉ gọi được chim sẻ từ lượt 3 (D-169). Máy đánh như phe tấn công (D-172): chuột đi thẳng tới nhà phải giữ, chiếm nhà gọi quân gần đó rồi gọi chuột ra, mỗi lượt gọi tối đa 2 quân. Máy tấn công liên tục (D-176): bớt sợ rủi ro, bắn trước kẻ đe doạ chuột, đứng lên nhà gọi quân của người chơi để chặn. Giả lập bản D-176, 200 ván: không gọi quân thua 56%, gọi dè dặt thua 25%, gọi đều tay thua 4%. Bản vẽ lại lần 4 (D-177): địch đánh từ trên và dưới; 2 chim sẻ vòng 3 ở (9, 1) và (4, 14), 2 chuột vòng 5 ở (1, 5) và (11, 8); giả lập không gọi quân thua 59%, gọi dè dặt thua 9%, gọi đều tay thua 10%. Nhà giữa phòng thành nhà to (D-178): không gọi quân thua 82%, gọi dè dặt thua 40%, gọi đều tay thua 12%. Bản chủ dự án sửa ngày 2026-11-26 (lần 2: nhà của mình ở ô (5, 13) thành nhà to, D-170): địch có 3 nhà lớn và 2 gấu mèo, mình 1 nhà lớn và 2 nhà to, 2 kiến, 2 chó, 2 mèo |
| Nhà | 13 (D-178, bản rộng 11 ô): mình 1 nhà to giữa phòng (D-177 là nhà lớn); thêm 2 nhà to trống ở (3, 4), (9, 10) và 2 nguồn xăng trống ở (3, 8), (9, 6); địch nhà lớn ở trên (6, 1), nhà to ở dưới (6, 14) (D-267; trước là nhà lớn), 2 nguồn xăng; 4 nhà to trống quanh giữa phòng. Trước đó (D-174): mình 3 nhà to, địch 2 nhà lớn ở cửa sổ |
| Lương thực đầu màn | Lượt 1 nhận 5.000 lương thực và 10 xăng (nhà lớn, 2 nhà nhỏ; D-073) |
| Thắng | Giữ nhà to giữa phòng, ô (6, 7), qua 10 lượt (D-178; D-177 là nhà lớn; trước là nhà to ở ô (5, 13), D-170), hoặc chiếm hết nhà (D-175). Mất nhà đó là thua |
| Giới hạn lượt | 99 |
| Dạy | Xe jeep bắn trực thăng có lời (chó đánh chim sẻ 72%, chim sẻ đánh chó chỉ 15%); trực thăng của mình lao vào xe jeep địch thì lỗ (vẹt đánh sóc 29%, sóc đánh vẹt 45%) |
| Ghi chú thiết kế | Đây là màn phòng thủ đầu tiên (I-122). Có thêm đường thắng sớm (chiếm nhà ở cửa sổ) cho người chơi thích tấn công. Từ D-175 bỏ đường này: chỉ chiếm hết nhà mới thắng sớm |

### Màn 7: Đêm mất điện

| Mục | Nội dung |
|---|---|
| Chuyện | Cả nhà mất điện. Địch chặn hành lang để khiêng đồ ra. Phải phá vòng vây trước khi đèn sáng lại |
| Bản đồ | Hành lang dài, hẹp, hai bên là tủ giày (đồ đạc) và gầm tủ |
| Mình có sẵn | 3 đội kiến (bản Khó chỉ 1, D-099), 1 xe jeep chó, 1 xe tăng mèo, 1 trực thăng vẹt nhỏ. Không có nhà gọi quân |
| Gọi được | Không gọi quân |
| Địch | 2 đội chuột trong 2 nhà nhỏ, 1 xe jeep sóc, 1 xe tăng gấu mèo, 1 trực thăng chim sẻ, đứng sẵn |
| Nhà | 3 nhà nhỏ của địch |
| Lương thực đầu màn | 0 |
| Thắng | Chiếm hết 3 nhà, hoặc hạ hết quân địch (D-208), trong 7 lượt; quá 7 lượt là thua (8 lượt trước D-207) |
| Giới hạn lượt | 7 (quá 7 lượt là thua; bản Khó 6, bản Siêu khó 7, D-207) |
| Dạy | Màn câu đố: đúng đơn vị đánh đúng mục tiêu, đúng thứ tự (xe tăng đánh xe jeep, trực thăng đánh xe tăng, xe jeep đánh trực thăng), và để kiến sống sót đi chiếm |
| Lời giải (I-684) | Tính bằng bộ giải game/scripts/giai-man-7.ts (mỗi lượt thử 40 cách đi, mỗi cách đánh thử 10 lần tới hết ván): thắng 19/20 ván, gần như đều xong đúng ở vòng 8, nên màn rất sát giờ. Sau khi tăng vẹt nhỏ (D-165) và chim sẻ (D-166): thắng 17/20 ván, vẫn xong ở vòng 8. Thứ tự: vòng 1 chó lao lên đánh sóc trước, mèo tiến sát nhà nhỏ giữa (6,10); vòng 2 mèo đánh nốt sóc, một đội kiến vào nhà (6,10) chiếm (xong vòng 3); vòng 3 và 4 vẹt nhỏ và mèo dồn đánh gấu mèo, vẹt sang đánh chim sẻ, kiến đánh chuột; vòng 5 và 6 kiến chiếm nhà (2,6); vòng 7 và 8 kiến chiếm nhà (4,2) sau khi mèo đánh chuột giữ nhà đó. Toạ độ đếm từ 1 như dòng thông tin trong game. Câu nhắc vòng 1 hiện ghi "chó đánh chim sẻ", khác lời giải (chó đánh sóc trước) |
| Ghi chú thiết kế | Có một lời giải gọn đã tính trước; hoàn tác nước đi (I-043) giúp thử lại không bực. Lời giải phải tính lại theo số mới: mèo không thắng nổi gấu mèo đủ quân, nên gấu mèo phải do vẹt nhỏ lo (I-515) |

### Màn 8: Bồn tắm chia đôi

| Mục | Nội dung |
|---|---|
| Chuyện | Nước bồn tắm tràn ra chia đôi phòng tắm. Đồ ăn bị giấu bên kia vũng nước. Bồ câu tới giúp chở quân |
| Bản đồ | Phòng tắm: một dải nước ngang giữa bản đồ (bộ binh lội: bước xuống là dừng, mỗi lượt 1 ô, D-227; xe không qua được), hai bên là sàn gạch. Có lối thảm bắc qua: Thường rộng 2 ô ở giữa, Khó 1 ô ở giữa, Siêu khó hai lối 1 ô sát hai bên tường (D-247). Dải nước là lòng bồn tắm; hai hàng ngay trên và dưới nó là thành bồn (đứng được, tính như thảm), lối bắc ngang là cầu ván dài 4 ô, cũng tính như thảm (D-258) |
| Mình có sẵn | Kiến, chó, vẹt nhỏ, nhà lớn; 2 bồ câu bay vào từ mép dưới ở vòng 2 (D-225; trước là có sẵn từ đầu, D-100) |
| Gọi được | Bộ binh, xe jeep, xe tăng, trực thăng; máy bay vận chuyển từ vòng 2, khi bồ câu bay vào (D-229). Địch gọi được bộ binh, xe jeep; ngỗng từ vòng 2 |
| Địch | Chuột, sóc, chim sẻ, gấu mèo, giữ nhà ở bờ bên kia; 2 ngỗng bay vào từ mép trên ở vòng 2, máy biết chở quân qua nước (D-225); chiếm hết nhà trống bên mình thì chở quân sang đánh nhà mình (D-228) |
| Nhà | Nhà lớn của mình ở bờ này, nhà lớn và 2 nhà nhỏ của địch ở bờ kia, cùng nhà trung lập hai bờ. Bản Thường, Khó: nhà to của địch đổi thành nhà lớn để làm nhà chính (D-248). Hai nhà lớn vô chủ hai bên đổi thành nhà to (D-267) |
| Lương thực đầu màn | Lượt 1 nhận 3.000 lương thực và 10 xăng (nhà lớn, D-073) |
| Thắng | Chiếm nhà chính 👑 của địch, hoặc chiếm hết nhà (D-248) |
| Giới hạn lượt | 99 |
| Dạy | Lên máy bay, bay qua nước, thả bộ binh xuống cạnh nhà địch. Máy bay bồ câu bị xe jeep sóc bắn mất 75% máu nên phải thả ở chỗ xe jeep sóc chưa với tới |
| Ghi chú thiết kế | Bản đồ có nhà ở chỗ đi bộ không tới kịp (I-432). Lội nước vẫn được nhưng mỗi lượt chỉ một ô, để người chơi tự thấy máy bay nhanh hơn hẳn |

### Màn 9: Cửa sau bỏ ngỏ

| Mục | Nội dung |
|---|---|
| Chuyện | Cửa sau bị mở toang. Phe ngoài vườn kéo vào đủ mặt, hai bên đánh nhau bằng đủ mọi binh chủng (D-226; trước là ngỗng chở chuột đánh tập hậu) |
| Bản đồ | Hiên sau: bậc thềm, chậu cây (đồ đạc), vài vũng nước mưa. Nhà của mình ở hai đầu bản đồ |
| Mình có sẵn | Đủ năm binh chủng: kiến, chó, mèo, vẹt nhỏ, bồ câu; nhà lớn, 1 nhà to ở đầu kia (D-226) |
| Gọi được | Đủ năm binh chủng |
| Địch | Đủ năm binh chủng: chuột, sóc, gấu mèo, chim sẻ, ngỗng; gọi quân tự do như người chơi (D-226) |
| Nhà | 7 |
| Lương thực đầu màn | Lượt 1 nhận 5.000 lương thực và 10 xăng (nhà lớn, nhà to; D-073) |
| Thắng | Chiếm hết nhà |
| Giới hạn lượt | 99 |
| Dạy | Dùng đủ mọi binh chủng cùng lúc, đúng con đánh đúng con; bắn rơi ngỗng trước khi nó thả quân (D-226) |
| Ghi chú thiết kế | Người chơi bị máy bay vận chuyển của địch dùng lên mình trước, rồi mới tới màn cuối dùng tự do. Bắn rơi ngỗng (300 máu) trong một lượt cần dồn 2 đến 3 đơn vị: chó 48%, vẹt nhỏ 47%, kiến 12%; nên ngỗng báo trước một lượt (I-514) |

### Màn 10: Ổ gấu mèo (trùm)

| Mục | Nội dung |
|---|---|
| Chuyện | Lần theo dấu, bầy thú ra tới góc vườn: ổ của gấu mèo đầu đàn. Trong ổ có tấm bản đồ cả thành phố |
| Bản đồ | Góc vườn: luống đất, chậu cây, vũng nước, ổ trùm ở hàng trên cùng |
| Mình có sẵn | 1 đội kiến, 1 xe jeep chó, 1 xe tăng mèo, 1 trực thăng vẹt nhỏ, nhà lớn |
| Gọi được | Đủ năm binh chủng |
| Địch | Gấu mèo đầu đàn đứng yên trong ổ (D-066), cùng đủ năm loài, gọi thêm quân từ 2 nhà to |
| Nhà | 8, có ổ trùm là một nhà lớn |
| Lương thực đầu màn | Lượt 1 nhận 3.000 lương thực và 10 xăng (nhà lớn, D-073) |
| Thắng | Hạ gấu mèo đầu đàn và chiếm ổ |
| Giới hạn lượt | 99 |
| Dạy | Dùng hết những gì đã học |
| Ghi chú thiết kế | Gấu mèo đầu đàn đứng yên trong ổ chờ người chơi tới, không bao giờ rời ổ (D-066). Ai đứng sát ổ thì bị nó đánh mỗi lượt, đánh nó thì bị đánh trả. Nó là xe tăng nên không bắn được quân bay: trực thăng là lời giải chính, nhưng địch có chim sẻ và sóc canh trời quanh ổ nên phải dọn chúng trước. Trùm đứng trong ổ nên ổ không gọi được quân (I-509); tiếp viện của địch ra từ 2 nhà to, nên người chơi phải cắt tiếp viện trước (đứng lên hoặc chiếm 2 nhà to) rồi mới vây trùm (I-510) |

Gấu mèo đầu đàn (D-066, D-067, D-068; Công và Thủ là đề xuất):

| Chỉ số | Số |
|---|---|
| Binh chủng | Xe tăng |
| Số cá thể x máu | 3 x 250 = 750 (D-067); vượt trần 600 của đơn vị thường |
| Công mỗi cá thể | 60 |
| Thủ gốc | 30 |
| Bước | 0: đứng yên trong ổ, không rời ổ (D-066) |
| Đặc biệt | Tới lượt địch thì đánh đơn vị đứng trong tầm (sát ổ); bị đánh thì đánh trả như thường. Có súng máy bắn được quân bay, sát thương bằng một nửa đòn chính, tức khắc chế 50% lên trực thăng (D-068); xe tăng thường thì không bắn được quân bay. Không có luật chặn sát thương (bỏ luật 40%, D-066). Không hồi máu trong ổ (D-067); riêng bản Khó hồi 75 máu đầu mỗi lượt (D-104) |

Giả lập trùm 750 máu, không hồi máu, đứng trong ổ (Thủ 30 + ổ 30, tools/sim-trum-1.js). Một đòn của mèo gây 117 máu, vẹt nhỏ 101, kiến 6, chó 11:

| Phe mình đánh sát ổ | Hạ trùm sau | Mất |
|---|---|---|
| Mèo + vẹt nhỏ | khoảng 7 vòng | mèo |
| Mèo + 2 vẹt nhỏ | 3 vòng | mèo |
| 2 mèo + 2 vẹt nhỏ | 2 vòng | gần như không mất |
| Kiến + chó + mèo + vẹt nhỏ | 6 vòng | cả ba đơn vị mặt đất |

Nếu trùm được hồi máu trong ổ như đơn vị thường (2 phần mười mỗi lượt) thì mèo + vẹt nhỏ không bao giờ hạ được, cần ít nhất 3 đơn vị mạnh đánh dồn (I-506, không dùng).

Nếu chỉ dùng vẹt nhỏ (một đòn vẹt gây 101 máu; tối đa 4 đơn vị đứng sát ổ, ổ ở mép thì 3; I-508). Trùm đủ quân bắn vẹt nhỏ mất khoảng 81 máu, tức một phần ba đội vẹt:

| Số vẹt nhỏ | Trùm có súng máy, một nửa sát thương (D-068) | Để so: trùm không bắn được quân bay |
|---|---|---|
| 1 | không hạ được, mất vẹt | 8 lượt, không mất gì |
| 2 | không hạ được, mất cả 2 | 4 lượt, không mất gì |
| 3 | 3 lượt, mất trung bình 0,6 vẹt | 3 lượt, không mất gì |
| 4 | 2 lượt, không mất gì | 2 lượt, không mất gì |

Không đội hình nào hạ được trùm trong 1 lượt. Gọi thêm 3 vẹt nhỏ tốn 21.000 lương thực và 60 xăng. Đội hình trộn khi trùm có súng máy: mèo + vẹt nhỏ không hạ được và mất cả hai; mèo + 2 vẹt hạ sau khoảng 4 vòng, mất 1 con; 2 mèo + 2 vẹt hạ sau 2 vòng.

## 4. Danh sách đơn vị của vùng 1

Đội hình đã chốt (D-042). Bấm tên loài để mở thẻ chi tiết của nó. Số là đề xuất ở [chi-so-dot-dau.md](chi-so-dot-dau.md): mỗi cặp cùng binh chủng có một con nặng và một con nhẹ, khác nhau nhiều và khác giá (D-053, D-054).

| Loài | Phe | Binh chủng | Có từ màn | Cá thể x máu | Công mỗi cá thể | Thủ gốc | Bước | Né gốc | Phản đòn | Xuyên che chắn | Giá | Điểm mạnh | Điểm yếu |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [Kiến](chi-so-dot-dau.md#loai-kien) | Trong nhà | Bộ binh | 1 | 30 x 10 | 6 | 10 | 3 | 6% | 100% | 0 | 1.000 | Đông, rẻ, chiếm nhà nhanh | Đánh yếu, Thủ thấp, chậm |
| [Chó](chi-so-dot-dau.md#loai-cho) | Trong nhà | Xe jeep | 3 | 4 x 70 | 45 | 15 | 5 | 4% | 70% | 0 | 4.000 | Lì, cắn đau, thắng sóc khi đụng mặt | Chậm hơn sóc, đắt hơn |
| [Mèo](chi-so-dot-dau.md#loai-meo) | Trong nhà | Xe tăng | 4 | 4 x 80 | 50 | 25 | 4 | 3% | 100% | 20 | 5.000 | Nhanh, đánh mạnh, rẻ hơn gấu mèo | Mỏng, thua gấu mèo khi đụng mặt |
| [Vẹt nhỏ](chi-so-dot-dau.md#loai-vet-nho) | Trong nhà | Trực thăng | 5 | 3 x 80 | 65 | 10 | 4 | 3% | 80% | 0 | 7.000 | Mổ rất đau, thắng chim sẻ | Chậm, đắt |
| [Bồ câu](chi-so-dot-dau.md#loai-bo-cau) | Trong nhà | Máy bay vận chuyển | 8 | 2 x 100 | 0 | 0 | 8 | 8% | – | 0 | 3.000 | Bay xa nhất, rẻ | Mỏng |
| [Chuột](chi-so-dot-dau.md#loai-chuot) | Ngoài vườn | Bộ binh | 1 | 20 x 15 | 10 | 14 | 4 | 4% | 100% | 0 | 2.000 | Đánh mạnh, Thủ cao, nhanh hơn | Ít con, chiếm nhà chậm, đắt |
| [Sóc](chi-so-dot-dau.md#loai-soc) | Ngoài vườn | Xe jeep | 3 | 6 x 45 | 25 | 10 | 8 | 15% | 70% | 0 | 3.000 | Nhanh nhất, né giỏi, rẻ | Thua chó khi đụng mặt |
| [Gấu mèo](chi-so-dot-dau.md#loai-gau-meo) | Ngoài vườn | Xe tăng | 4 | 4 x 100 | 40 | 30 | 3 | 0% | 100% | 20 | 6.000 | Lì đòn, thắng mèo khi đụng mặt | Chậm, đắt |
| [Chim sẻ](chi-so-dot-dau.md#loai-chim-se) | Ngoài vườn | Trực thăng | 6 | 10 x 20 | 12 | 0 | 7 | 12% | 80% | 0 | 4.000 | Bầy đông, bay nhanh, né giỏi, rẻ | Mổ nhẹ, thua vẹt nhỏ |
| [Ngỗng](chi-so-dot-dau.md#loai-ngong) | Ngoài vườn | Máy bay vận chuyển | 9 | 2 x 150 | 0 | 20 | 5 | 0% | – | 0 | 5.000 | To, chắc, khó bắn rơi | Bay chậm, đắt |

Giá tính bằng lương thực, theo hàng nghìn như tiền của game gốc (D-071); từ màn 3, quân máy móc tốn thêm xăng (D-063), tính theo hàng chục (D-072): xe jeep 10, xe tăng 20, trực thăng 20, máy bay vận chuyển 10 (giá xăng là đề xuất). Bảng khắc chế giữa các binh chủng: [chi-so-dot-dau.md](chi-so-dot-dau.md) phần 5.

## 5. Còn bỏ ngỏ

- Phe ngoài vườn là đối thủ của vùng 1 thay cho Bầy Cống (I-424). Bầy Cống có còn xuất hiện ở các vùng sau không.
- Giới hạn số đơn vị mỗi bên trên bản đồ (I-150 đề xuất 6 đến 8).
- Tên màn, câu chuyện và lời thoại là bản nháp để hình dung, sẽ viết lại khi làm phần hình và tiếng (phase 4).
- Bố trí ô cụ thể của từng bản đồ: làm khi có công cụ dựng màn (phase 3).
