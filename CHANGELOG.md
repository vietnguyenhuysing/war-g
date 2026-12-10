# Changelog

Những gì đã làm xong và đã chốt, theo ngày, mới nhất ở trên. Mã D-xxx là quyết định (doc/decisions.md), I-xxx là ý tưởng (doc/ideas.md); muốn biết vì sao thì mở mã đó.

Cách ghi: mỗi lần làm xong hoặc chốt một việc thì thêm dòng vào ngày hôm đó, trong cùng commit với việc đó (quy tắc ở CLAUDE.md). Mỗi ngày chia nhóm: **Luật chơi**, **Màn chơi**, **Máy đánh**, **Giao diện**, **Hình ảnh**, **Công cụ**, **Tài liệu**; nhóm nào không có thì bỏ.

## 2026-12-10

**Hình ảnh**
- Cất vào `media/` các bộ hình gốc đang dùng để làm art: ô địa hình sa bàn 2.5D tự nối (9 phòng), mặt sàn, nhà và lính ba phe (bản SVG và bản 3), hình 11 loài sa bàn cỡ 64 và 128 điểm ảnh, bộ quy chuẩn giao diện Bảng sao; bỏ một ảnh bồ câu đồ chơi cũ.

## 2026-12-09

**Hình ảnh**
- Thử bản 3 của bộ nhà lính ba phe thay bản đầu: trụ sở mái vòm trắng vương miện vàng, doanh trại lớn, trạm tiền đồn nhỏ, trạm nhiên liệu; vẫn ba hình theo chủ (D-269, I-930).

**Tài liệu**
- Trang Sa bàn thử màn 1 đến 4: ảnh chụp bản thử sa bàn 2.5D trên nhánh riêng và điều rút ra (khối thấp hơn, mờ khối khi che quân, nhà giữ hình đồ trong nhà). Code của bản thử không gộp vì game chính đã có sa bàn (D-246, I-931).

**Luật chơi**
- Quân địch có cấp (D-270, I-720): +3% máu và Công mỗi cấp trên 1; vùng 1 Thường cấp 1, Khó cấp 3 (+6%), Siêu khó cấp 5 (+12%); màn 1 đến 3 và trùm không đổi. Người chưa nâng cấp thấy bản Khó, Siêu khó khó hẳn lên.

**Giao diện**
- Bảng trước trận ghi "Địch cấp N (+x%)" cạnh các loài địch (D-270).
- Làm lại Bảng sao theo gói thiết kế (D-272, I-933): nền kem phân tầng thay viền đen dày; số sao một chỗ ở góc phải; thẻ Cấp chỉ huy có khiên cấp, thanh tiến độ vàng, dải mốc mở khoá và nút Lộ trình; lưới 4 x 2 có hình quân, đếm đã nâng, chấm cam khi nâng được; thẻ nâng cấp ba trạng thái, thanh Bậc I | Bậc II; Đặt lại bảng bấm hai bước Huỷ | Hoàn X sao; icon SVG thay emoji ở đầu trang Bầy thú và thanh tab.
- Bảng sao sát bản mẫu hơn (D-272): thanh tiến độ cấp chỉ huy tính theo sao đã kiếm trên sao tới cấp kế (10/12 là 83%); thanh chọn Đội nhà, Ngoài vườn, Bảng sao có icon; dòng "Chọn nhánh nâng cấp" trên lưới; số dùng chữ đều nét; Lộ trình là chữ có mũi tên và dải mốc chạm được; ô sao có dấu +; màn thấp thì xếp gọn để thẻ nâng cấp vừa.
- Bảng sao cuộn được (D-272): thẻ cấp chỉ huy, lưới nhánh và thẻ nâng cấp xếp thoáng như bản mẫu trên mọi cỡ màn hình, kéo hoặc lăn chuột để xem thẻ phía dưới; đầu trang và thanh Đặt lại đứng yên. Trước đó màn thấp bị nén nên các thẻ khít và chồng nhau.
- Lưới nhánh của Bảng sao dùng hình đại diện của quân (cùng hình ở thẻ Đội nhà) thay cho hình chuyển động trong gói thiết kế (D-272).
- Bố cục Bảng sao mới (D-273, I-934): thẻ cấp chỉ huy gọn và dải nhánh vuốt ngang ghim ở trên, chỉ danh sách thẻ nâng cấp cuộn dọc; thêm binh chủng thì dải dài ra, không đẩy danh sách xuống. Thay lưới 4 x 2.
- Bảng sao đổi tiếp (D-274, I-935): màn chính là danh sách đơn vị (hình đại diện, tên, thanh đã nâng, nhãn "Nâng được"); chạm một đơn vị mới ra bảng nâng cấp riêng của nó, có nút quay lại. Thay dải nhánh vuốt ngang.
- Bảng sao thành một cây dài đi từ dưới lên (D-275, I-936): mỗi nút là Bậc I hoặc Bậc II của một ô (Máu bộ binh, Máu xe jeep, Công bộ binh, ...), nâng đủ 3 lần nút dưới mới mở nút trên; ô nâng không còn mở theo cấp chỉ huy. Trục dọc, vòng tròn hình đơn vị, tự cuộn tới nút đang nâng, nút chuyển Cây nâng cấp | Kỹ năng.
- Mỗi lần nâng là một nút riêng của cây (D-276, I-937): 210 nút, 135 nút Bậc I ở dưới và 75 nút Bậc II ở trên, trộn các ô cho hợp lý (Máu bộ binh, Công bộ binh, Lương thực đầu trận, Máu xe jeep, Máu bộ binh lần 2, ...); nút trên mở khi nút ngay dưới đã nâng. Nút đang mở là thẻ to có nút nâng, nút đã nâng thu gọn, nút chưa mở chìm và ghi giá.
- Nút của cây Bảng sao gọn lại (D-277): ô Máu, Công, Thủ chỉ có icon, mức tăng và số sao cần; chỉ ô đặc biệt (lương thực, nhà, giảm giá gọi quân, hồi máu, xăng) mới ghi thêm tên và mức tăng đầy đủ.

**Công cụ**
- Công cụ vẽ bản đồ có ô "Cấp địch"; bảng độ khó đo người nâng cấp vừa phải, thêm cờ --nguoi=thieu và --cap=1 (D-270).

**Màn chơi**
- Chỉnh độ khó sau khi địch có cấp (D-271): màn 5 Khó gọi quân từ vòng 5, Siêu khó từ vòng 4; màn 10 Khó từ vòng 5, Siêu khó từ vòng 7; màn 7 Siêu khó 8 lượt. Giả lập: màn 5 thắng 100/85/45%, màn 10 thắng 98/90/50%; màn 8 vẫn dễ cả ba bản, cần sửa bản đồ.


## 2026-12-08

**Luật chơi**
- Sóc đi 7 bước (trước 9), chim sẻ đi 6 bước (trước 8): vùng nguy hiểm của chim sẻ không còn phủ gần kín bàn cờ; vẫn nhanh hơn chó, vẹt nhỏ 1 bước (D-268, I-929).
- Mỗi màn hai bên có 1 nhà chính 👑 (nhà lớn lúc vào màn): chiếm được nhà chính của địch là thắng ngay, không phải chiếm hết nhà; mất nhà chính của mình là thua. Màn 1, 6, 7, 10 giữ luật riêng. Bảng luật đầu màn và bảng thông tin khi chạm vào nhà ghi rõ luật này (D-248, I-909).

**Màn chơi**
- Mỗi bên chỉ còn một trụ sở: màn 6 đổi căn phía dưới của địch thành doanh trại lớn, màn 8 đổi hai căn vô chủ. Ván chơi dở của hai màn này bắt đầu lại (D-267, I-928).
- Màn 8 bản Thường và Khó: nhà to của địch ở bờ kia thành nhà lớn, làm nhà chính của địch (D-248).

**Máy đánh**
- Máy biết chiếm nhà chính của người chơi là thắng, nhắm tới nó sớm hơn (nhà trung lập gần vẫn chiếm trước), và dồn đánh quân đang chiếm nhà chính của máy (D-248).

**Giao diện**
- Nhà che quân đứng cạnh; chỉ quân đứng trên nhà mới đè lên nhà. Thanh máu và số con luôn thấy được (D-266, I-927).
- Thẻ màn ở sảnh đổi "Địch chờ" thành "Phe Ta": mỗi loài bạn có trong ván một hình (D-264, I-925).
- Giữa sảnh giờ là sa bàn thu nhỏ của màn sắp chơi (như màn chọn bản đồ của game gốc), kèm số nhà mỗi bên; chạm vào xem luật. Hàng "Đội của bạn" đã bỏ, câu thoại của thú vẫn xem ở Bầy thú (D-262, I-923).

**Hình ảnh**
- Thử bộ nhà mới "lính ba phe": nhà đổi màu theo chủ (xanh dương, xanh lá, vô chủ), ô nhà có chủ tô màu phe; sa bàn nhỏ ở sảnh dùng cùng bộ. Muốn so với bộ doanh trại thì đổi ở Cài đặt (D-265, I-926).
- Sa bàn bày lại theo game gốc: nhìn chính giữa, ô gần vuông, mỗi ô một mảng màu đếm được, nhà gần gọn trong một ô, quân nhỏ lại và chỉ hiện số khi bị thương. Thay kiểu nhìn xéo một bên và nhà to tràn ô làm trước đó trong ngày (D-263, I-924).
- Quân trên sa bàn cử động tại chỗ (thở, cánh quạt quay). Quân đã đi lượt này đứng yên; 30 giây không chạm thì cả bàn nghỉ cho đỡ tốn pin (D-261, I-914).
- Sa bàn trong game nghiêng 50%: hàng xa nhỏ dần, quân và nhà đứng thẳng, số con luôn thấy rõ. Muốn nhìn phẳng như cũ thì đổi ở Cài đặt của sảnh (D-253, I-905).
- Màn 8 làm lại thành bồn tắm cao 4 ô: hai thành bồn đứng được, giữa là 2 hàng nước có vịt, bọt, vòi; cầu ván bắc dài qua bồn. Thành bồn và cầu đi lại, che chắn như thảm; cả ba bản Thường, Khó, Siêu khó đổi theo. Thành bồn chạy liền, nhà ở đầu bồn đặt lên trên thành (D-258, I-917, I-920).
- Địa hình 9 phòng vẽ liền mảng: nước, thảm, đồ đạc, gầm nằm kề nhau nối thành một khối thay vì từng ô rời (D-255, I-918).
- Sa bàn nghiêng giống game gốc hơn: vừa ngả ra sau vừa xéo sang một bên (cạnh phải đứng, cạnh trái xiên) (D-260, I-922).
- Giữa bản đồ và khung có thêm nửa viên gạch, quân không bước vào: nhà ở mép không còn lấn lên khung (D-259, I-921). Thu nhỏ hết cỡ thấy được trọn bàn.
- Quanh bản đồ trận là khung gỗ, nghiêng theo bàn; thay cho viền cắt nửa ô (D-254, I-916).
- Chốt: vào trận giữ cỡ hiện tại, không thu nhỏ cho thấy trọn bàn (D-257, I-918).
- Quanh bản đồ trận chừa nửa ô, các ô và nhà sát mép không còn khít vào khung (D-252, I-915).
- Nhà trong game đổi sang bộ doanh trại đồ chơi: lều, nhà máy bay, nhà chỉ huy, bồn lon nước, vẽ to tràn sang ô bên cạnh. Chủ nhà là đế màu phe dưới chân (tròn Trong nhà, vuông Ngoài vườn), nhà có quân đứng thì mờ bớt, vương miện nhà chính rõ hơn. Bộ nhà cũ vẫn đổi lại được ở Cài đặt (D-251, I-910, I-911, I-912).
- Quân trên sa bàn đổi sang bộ hình mini mới, to và đậm nét hơn, đế phe rộng ra cho dễ phân biệt; sảnh và bảng gọi quân vẫn dùng hình vẽ lớn. Trang [Sa bàn 2.5D](doc/html/sa-ban-2-5d.html) và [Mock nhà vùng 1](doc/html/mock-nha-vung-1.html) đổi theo (D-250, I-913).
- Chốt: hình nhà được vẽ to, tràn sang ô bên cạnh (D-249, I-912). Trang [Mock nhà vùng 1](doc/html/mock-nha-vung-1.html) phóng nhà to hơn, thêm thanh phóng thêm và hai quân đứng trên nhà để xem; chưa đưa vào game.
- Trang [Mock nhà vùng 1](doc/html/mock-nha-vung-1.html) thêm bộ doanh trại v3 không còn nền đất (từ hình nha_v3), nhà đọc to và rõ hơn; trang mở bộ này trước. Chưa đưa vào game (I-911).
- Trang [Mock nhà vùng 1](doc/html/mock-nha-vung-1.html) thêm bộ doanh trại đồ chơi 5 căn (nhà chỉ huy, lều lính, nhà máy bay, kho đạn, bồn nhiên liệu), chuyển qua lại với bộ bánh ngọt; chưa đưa vào game.
- Trang mới [Mock nhà vùng 1](doc/html/mock-nha-vung-1.html): tách nền 20 hình nhà bánh ngọt, đồ uống trong `art/Vung_1` và đặt thử lên bàn cờ đúng cỡ điện thoại, chọn hình cho từng loại nhà, so được với bộ đang dùng; chưa đưa vào game (I-907).

**Công cụ**
- Đặt tên tiếng Việt cho 232 nhóm trong đồ thị Graphify (ví dụ "Sao, thể lực và quét nhanh", "Code: màn đánh"); tên giữ được khi chạy `graphify update .` (D-244).

**Màn chơi**
- Màn 8 qua sông được bằng lối thảm: bản Thường rộng 2 ô ở giữa, bản Khó 1 ô ở giữa, bản Siêu khó hai lối sát hai bên tường; câu nhắc đầu màn sửa theo (D-247).


## 2026-12-07

**Hình ảnh**
- Thiết kế lại bản đồ trận thành sa bàn 2.5D thật (mặt bàn nghiêng có phối cảnh, sông và cầu tự nối, đồ đạc và nhà là khối có bóng, mũi tên đường đi): chốt độ nghiêng 50% và giữ bối cảnh 10 phòng; mới có bản mẫu `doc/html/sa-ban-2-5d.html`, chưa vào game (D-245, I-902, I-903, I-904, I-905).
- Thêm trang `doc/html/hinh-anh-game.html` (sinh bằng `node tools/gen-hinh-anh-game.js`): xem mọi file hình của dự án theo 5 nhóm là vật phẩm, đơn vị, khối môi trường, menu và nút của app, khác.

**Công cụ**
- Cài Graphify để Claude tra code và tài liệu bằng đồ thị tri thức: đã dựng đồ thị code (3.021 nút, 5.939 cạnh, không tốn token), có `.graphifyignore` loại ảnh, build và trang HTML sinh ra; đồ thị ở `graphify-out/` không đưa vào git; sau khi sửa code chạy `graphify update .` (D-244, I-900, I-901).
- Đã đọc ngữ nghĩa 144 trang md trong `doc/` vào đồ thị: nay 4.624 nút, 10.429 cạnh, hỏi "luật thể lực ở đâu, do quyết định nào" ra cả code, quyết định D-xxx và ý tưởng I-xxx (I-901).

## 2026-12-06

**Luật chơi**
- Bồ câu to và chắc hơn: 2 con x 200 máu (400), Thủ 20; trước 200 máu, Thủ 0 nên chim sẻ đánh 2 đòn là rơi. Nay chim sẻ gây khoảng 33% một đòn, chuột khoảng 12% (D-218, I-857).
- Máy bay vận chuyển (bồ câu, ngỗng) chở được mọi quân mặt đất: 3 đội bộ binh, 2 xe jeep hoặc 1 xe tăng, trộn được khi còn chỗ (1 xe jeep + 1 bộ binh). Chở nhiều thì thả lần lượt trong cùng lượt; máy bay rơi thì mọi quân trên đó mất theo (D-218, I-859).
- Vẹt nhỏ giảm giá còn 6.000 lương thực, giữ 20 xăng (D-218, I-860).
- Ngỗng 2 con x 200 máu (400, trước 300), giữ Thủ 20, bằng máu bồ câu (D-219, I-858).
- Bồ câu và ngỗng chỉnh cho xêm xêm nhau: bồ câu 3 con x 150 máu (450), Thủ 10; ngỗng 2 con x 200 máu (400), Thủ 15; cả hai đi 7 bước, giá 4.000 lương thực (D-223, I-869).
- Thêm luật màn `bossHeal` cho phép trùm tự hồi 75 máu đầu mỗi lượt của phe Ngoài vườn ở bản Khó và Siêu khó màn 10 (D-104); bản Thường giữ nguyên không hồi máu (D-067).
- Bộ binh lội sông chậm: bước xuống nước là dừng lại, đang đứng dưới nước thì mỗi lượt chỉ đi được 1 ô; sông 1 hàng mất 2 lượt mới qua. Quân bay qua nước như cũ (D-227, I-871).
- Cấp chỉ huy chạy thật: tổng sao đã kiếm cho cấp (tối đa 70); mỗi cấp mở một ô nâng, tầng hai của một ô hoặc kỹ năng theo bảng cấp 1 tới 70. Sao trong túi dùng nâng ô: Máu, Công, Thủ, giảm giá gọi quân của từng binh chủng, lương thực và xăng đầu trận, nhà cho thêm mỗi lượt, kho xăng chứa thêm, giá hồi máu. Phần cộng chỉ cho phe mình, có từ màn 3 (màn 1, 2 chạy số gốc), ván dở giữ số lúc bắt đầu (D-234, I-878).
- Tầng hai của 15 ô nâng 10 lần mở ở cấp 28 tới 42 (trước ghi tới cấp 50); đặt lại bảng sao miễn phí, trả hết sao về túi (D-234, I-880).
- Kỹ năng mang theo dùng được trong trận, từ màn 3, chỉ phe mình. Chủ động, mỗi trận một lần: Hành quân gấp (đội vừa gọi đi ngay), Kho dự trữ (lương thực 1 lượt), Đổi chỗ (hai đội sát nhau đổi ô), Trạm tiền tiêu (gọi một đội ở nhà nhỏ), Tiếp tế xăng (xăng 1 vòng). Bị động: Bác sĩ thú y (hồi 3 phần mười trên nhà), Thổ địa (đứng trên thảm đánh +10%), Chân quen đường (thảm tốn 1 bước), Đánh rồi lùi (xe jeep đánh xong lùi tối đa 2 ô), Chở khéo (máy bay vận chuyển +1 bước), Cắn trả (đánh trả +20), Băng bó (đứng yên cả lượt hồi 1 phần mười, miễn phí), Phục kích (đứng yên cả lượt, bị đánh lần đầu thì ra đòn trước), Mắt cú (sương mù nhìn xa +1) (D-235, I-883).
- Cấp binh chủng chạy thật: thắng máy nhận hạt giống (bản Thường 100, Khó 150, Siêu khó 200, chơi lại vẫn nhận); mỗi binh chủng phe mình lên cấp bằng hạt giống (cấp 2 giá 900), mỗi cấp +3% máu và Công cả đội (bồ câu chỉ máu). Trần theo vùng: vùng 1 tới cấp 2. Có tác dụng từ màn 3, cộng chung với bảng sao (D-236, I-887).
- Trần cấp binh chủng ở vùng 1 nâng từ cấp 2 lên cấp 3: mỗi binh chủng lên được hai cấp (900 rồi 1.400 hạt giống), tới +6% máu và Công (D-237, I-889).
- Cả bảng trần cấp binh chủng dời lên một nấc để vùng nào cũng có thêm cấp để lên: vùng 2, 3 trần 4, vùng 4, 5 trần 5, rồi cứ hai vùng thêm 1; cấp 10 mở từ vùng 14 (trước là vùng 16) (D-238, I-890).
- Giá lên cấp binh chủng gấp ba: cấp 2 là 🌱 2.700 (trước 900), cấp 3 là 🌱 4.200 (trước 1.400), tới cấp 10 tốn 55.500 mỗi binh chủng; hạt giống mỗi lần thắng giữ nguyên (D-239, I-892).
- Chốt quét nhanh mở khi đã thắng bản Khó của màn, không cần Siêu khó; quét nhận và tốn thể lực như bản cao nhất đã thắng. Quét nhanh chưa có trong game (D-240, I-893).
- Thể lực chạy thật: mỗi ván mới với máy tốn ⚡ (bản Thường 6, Khó 8, Siêu khó 10; màn 1, 2 không tốn), không đủ thì không vào trận; thua, hoà hoặc bỏ ván được trả lại trừ 1; hồi 1 điểm mỗi 6 phút, tối đa 100 cộng cấp chỉ huy, lên cấp chỉ huy hồi đầy (D-241, I-894).
- Quét nhanh chạy thật: màn đã thắng bản Khó quét được ×1 hoặc ×5 ở bảng trước trận, nhận hạt giống và tốn thể lực như bản cao nhất đã thắng (Khó 🌱 150 và ⚡ 8, Siêu khó 🌱 200 và ⚡ 10) (D-240, D-241).

**Máy đánh**
- Máy chấm điểm "rẻ, mạnh" khi gọi quân theo một giá chuẩn cố định, để đổi giá vẹt nhỏ không làm đổi cách gọi quân ở các màn (D-218).
- Máy biết chở quân bằng máy bay vận chuyển: quân không đi bộ tới đích (ví dụ xe bị nước chặn) thì máy bay tới đón, chở qua rồi thả; thiếu máy bay thì máy gọi thêm (D-225, I-867).
- Nâng cấp bot địch (`game/src/core/ai.ts`): cộng điểm che chắn địa hình khi hành quân (I-775); không đứng lì chắn trên nhà chưa chiếm hoặc bỏ trống chốt bảo vệ ổ trùm bằng `doiQuan`; sửa kẹt giằng co sau vòng 8 khi hết kèo lời; kiểm tra đường đi qua nước và ưu tiên gọi quân mạnh khi dư từ 12.000 lương thực trở lên (I-765); tránh thả quân vận chuyển vào ô nguy hiểm; quân rẻ đánh phá né trước khi dồn đòn; giảm nhiễu bản Thường (`nearJitter` 600 xuống 320).
- Máy chiếm hết nhà trống bên mình rồi mới dùng ngỗng chở quân sang bờ người chơi đánh nhà; ngỗng đang chở bay thẳng tới chỗ quân cần tới mới thả, hết cảnh chở quân qua lại bên bờ địch rồi đứng yên. Cần chở mà thiếu ngỗng thì máy gọi thêm, trong giới hạn số quân (D-228, D-231, I-872).
- Máy gọi quân liên tục, mỗi lượt không giới hạn, chỉ dừng khi đông hơn người chơi: 2 con ở bản Thường, 4 con ở bản Khó, 6 con ở bản Siêu khó, ở mọi màn (ví dụ bản Thường người chơi 4 quân thì máy tối đa 6). Quân máy còn dưới 25% máu không tính vào giới hạn; ngỗng, bồ câu cũng tính. Trước đây máy mỗi lượt chỉ gọi 1 đến 2 quân và giới hạn đông hơn theo mức máy; màn 6 (màn thủ) giữ số quân gọi mỗi lượt như cũ (D-230, D-231, I-874, I-875).

**Giao diện**
- Máy bay đang chở có hình từng con được chở dọc mép trái ô; mỗi loài được chở có một nút "⬇ Thả" kèm hình con vật; bảng thông tin máy bay ghi đang chở những ai và còn mấy chỗ (D-218).
- Số lượt đếm tăng dần, hiện "Lượt 05/99" thay cho "Còn 95 lượt"; còn 3 lượt trở xuống thì chữ đỏ (D-220, I-862).
- Sảnh bản đầy đủ như mock 4: trên cùng là thể lực, xu, hạt giống (số mẫu, có dấu MẪU) và nút ⚙ Cài đặt; thanh vùng có tổng sao, chạm "Các vùng ›" để chọn màn; nút nổi 🎁 quà và 📺 quảng cáo; nút Chơi tiếp nằm ngay trên thanh tab Bầy thú, Đi, Nhiệm vụ, Shop (D-224, I-870).
- Tab Bầy thú: lưới các loài phe mình, lọc theo binh chủng, loài chưa mở có khoá và ghi màn sẽ gặp; chạm một loài để xem chỉ số và khắc chế thật (loài kỵ nhất khoanh đỏ), chuyển loài bằng mũi tên; cấp loài, nút Nâng và Bảng sao là bản mẫu (D-224, I-314 đến I-319, I-779).
- Tab Nhiệm vụ, Shop, bảng Quà mỗi ngày và bảng Xem quảng cáo là bản mẫu để xem trước: chạm nút chỉ báo "bản mẫu", không đổi gì (D-224).
- Dải sự kiện trong game (xanh dương phe mình, xanh lá phe địch): "Hết lượt", "Lượt của địch", "Lượt của bạn" khi chuyển lượt; "Địch tới!" hoặc "Viện quân!" chia hai phần chữ rồi hình quân khi quân tới thêm; "Chiến thắng", "Thất bại" khi kết thúc màn. Chạm màn hình để bỏ qua (D-231, I-863).
- Màn 6 thắng nhờ giữ đủ 10 vòng: trời sáng, vẹt nhỏ, bồ câu, chó, mèo nhà vào từ bốn phía, dội bom quét sạch quân Ngoài vườn còn lại (D-231, I-865).
- Tab Bầy thú, thẻ Bảng sao là số thật: vòng cấp chỉ huy, thanh tới cấp kế, sao trong túi, cấp kế mở gì; thẻ Bộ binh, Xe jeep, Xe tăng, Trực thăng, Máy bay, Lương thực, Xăng, Kỹ năng; mỗi ô có chấm lần nâng và nút giá ⭐; nút Đặt lại bảng chạm hai lần. Trước màn 3 thẻ khoá. Về sảnh mà vừa lên cấp thì có câu báo; chấm đỏ ở tab Bầy thú khi có ô nâng được; thẻ loài hiện số đã cộng (D-234).
- Trong trận: bảng thông tin quân hiện máu, Công đã cộng; bảng thông tin nhà ghi lương thực đã cộng; thanh trên hiện mức tối đa kho xăng đã cộng (D-234).
- Thẻ Kỹ năng của bảng sao: chạm kỹ năng đã mở để mang (★ nền vàng) hoặc bỏ, ghi "Đang mang 2/2: ..."; hết ô thì thay kỹ năng mang lâu nhất; lên cấp còn ô trống thì kỹ năng mới tự vào. Bảng trước trận có dòng "✨ Kỹ năng: ...", chạm để sang thẻ Kỹ năng (D-235).
- Trong trận: nút ✨ cạnh ⚠ mở bảng kỹ năng (sáng tím khi còn kỹ năng dùng được); kỹ năng chủ động có nút Dùng, đã dùng hoặc chưa dùng được thì ghi lý do; chọn đội bằng viền tím cho Hành quân gấp, Đổi chỗ; xe jeep đánh xong hiện ô xanh để lùi; nhà nhỏ mở bảng gọi quân "✨ Trạm tiền tiêu"; đòn phục kích ghi "Phục kích!". Dùng kỹ năng hoàn tác được (D-235).
- Hạt giống ở thanh trên sảnh và tab Bầy thú là số thật; thẻ loài ghi cấp thật, ▲ khi lên cấp được; trang loài có nút Nâng (giá 🌱, "🔒 Trần 2" khi chạm trần) và thẻ Cường hoá ghi 10 chấm cấp, số đang cộng, giá cấp kế, trần của vùng; bảng thắng ghi "🌱 +150 hạt giống" (D-236).
- Chạm trần ở vùng 1 nay nút Nâng ghi "🔒 Trần 3"; thẻ Cường hoá ghi gọn "Trần vùng 1: cấp 3; cứ hai vùng +1, tối đa 10" (D-237, D-238).
- Thanh trên sảnh hiện thể lực thật "⚡ 50/105"; thẻ màn ghi "tốn ⚡6" hoặc "không tốn ⚡"; nút "▶ Vào trận ⚡6"; hai nút vàng "⚡ Quét nhanh ×1", "×5" ghi sẵn hạt giống nhận và thể lực tốn; câu báo thiếu thể lực kèm giờ hồi điểm kế; bảng thua ghi "⚡ +5 thể lực trả lại" (D-241).
- Đồng bộ toàn bộ giao diện Sảnh sang chất liệu giấy kem ấm & viền mực nâu (`#2a1a10`): thanh vùng nền kem, thanh tab đáy nền kem có đế vàng nổi cho tab đang mở (hết chìm icon 🐾), thẻ màn dạng giấy note dán băng keo ghi thưởng 🌱 và chạm vào mở thẳng Bảng trước trận (kể cả khi đang có ván dở), nút "▶ Đánh tiếp" màu xanh lam khi có ván dở, chạm từng thú trên thảm hiện bong bóng thoại tính cách, và ba bảng nổi (Bảng trước trận, Chọn màn ghi kèm tên phòng từng màn, Cài đặt) chuyển hết từ xám đen sang giấy kem (D-242, I-896).
- Bảng trước trận hiển thị các khe thẻ Kỹ năng mang theo và mở khay chọn/đổi kỹ năng trực tiếp tại chỗ (bấm Xong quay lại đúng Bảng trước trận để vào trận ngay, không nhảy sang tab Bầy thú); các nút chọn độ khó ghi rõ hạt giống thưởng thắng máy (D-242, I-897, I-888).
- Tab Bầy thú thêm Sổ tay phe `🌿 Ngoài vườn` cạnh `🏠 Đội nhà` và `⭐ Bảng sao`: mở dần 6 loài địch (gồm cả trùm vùng 1) theo màn đã tới, xem chỉ số, bảng khắc chế hai chiều và gợi ý quân khắc tinh bên mình ở chân trang; đồng thời sửa lỗi dấu `MẪU` đè số xu, tràn chữ cắt viền ở thẻ `Cường hoá`, lỗ trống lưới 7 ngày ở `Quà mỗi ngày` và mã nội bộ ở bảng quảng cáo (D-242, I-898).
- Đồng bộ toàn bộ giao diện trong màn chơi sang chất liệu giấy kem ấm & viền mực nâu (`#2a1a10`) của Sảnh: thanh trên nền kem (lượt máy đổi cam nhạt) có hai viên tài nguyên kiểu chip giấy và nút `⋯` nắp chai; khay dưới có thẻ thông tin bo tròn kèm vạch màu trái căn giữa chữ và dãy nút kẹo nổi (`↶ Hoàn tác`, `⚠` tam giác vector sắc nét, `✨`, `Kết thúc lượt  ▸` — bỏ ký tự emoji ô vuông xanh `▶️`, đổi sang vàng `Chuyển lượt  ▸` khi nhắc quân chưa đi); toàn bộ bảng nổi trong trận (`Menu ⋯` tạm dừng, `Gọi quân` có hình con vật và báo rõ thiếu `🌾`/`⛽`, `Kỹ năng`, `Bảng luật`, `Thông tin ô` giấy note, `Chuyền máy`, `Bảng kết quả trận` và khung `Bản đồ thu nhỏ`) chuyển hết từ nền tối sang giấy kem (D-243, I-844, I-823).

**Màn chơi**
- Màn 6: máy gọi 2 quân rẻ (chủ yếu chuột) mỗi lượt và gọi đều tới hết ván, dồn sức chiếm nhà phải giữ; trước đây chỉ gọi 1 quân nên dư tiền, quân chết dần. Thường gọi từ vòng 4, Khó từ vòng 5, Siêu khó từ vòng 6 (D-221, I-864).
- Màn 7 bản Khó, Siêu khó có sương mù, không thấy địch đứng đâu; bản Khó còn 5 lượt; bản Siêu khó mọi quân địch tràn lên tấn công thay vì đứng giữ chỗ (D-222, I-866).
- Màn 8: bồ câu, ngỗng không có từ đầu; vòng 2 bồ câu của mình bay vào từ mép dưới, 2 ngỗng của địch bay vào từ mép trên và chở quân địch sang bờ mình; số máy chỉnh lại cho ba bản (D-225).
- Màn 9 thành màn thường: hai bên đủ năm binh chủng từ đầu, địch gọi được đủ năm binh chủng như người chơi; bản Thường máy gọi tự do, bản Khó máy dồn đòn, bản Siêu khó địch thêm 1 chim sẻ và đánh khôn hơn (D-226, I-868).
- Cân bằng lại Màn 4 đến 10 theo tiêu chí độ dài ván và tỉ lệ thắng:
  - Màn 4 (Thường, Khó, Siêu khó): mở lối thông giữa các dãy kệ, giảm số công trình từ 16 xuống 8–9 nhà để rút ngắn đuôi ván; chỉnh mức máy và thêm 1 mèo khởi đầu ở Siêu khó.
  - Màn 5 (Thường, Khó, Siêu khó): kéo 2 nguồn xăng ra gần tầm với để không bị kẹt xăng khi gọi vẹt nhỏ, nâng mức máy Khó/Siêu khó (mức 3, giảm nhà góc thừa).
  - Màn 6 (Thường, Khó, Siêu khó): đưa 2 nguồn xăng trung lập lại gần cụm phòng thủ và chỉnh vòng bắt đầu gọi quân bản Thường lên vòng 5.
  - Màn 7 (Khó, Siêu khó): làm rõ lời nhắc bản Khó 5 lượt phải hạ hết quân địch (`checkRout`, D-208/D-222); nâng bản Siêu khó lên 9 lượt để có cửa thắng hợp lý trong sương mù.
  - Màn 8 (Thường, Khó, Siêu khó): khôi phục dải nước ngang toàn hàng 7 để qua bài thử `man-sau.test.ts` và giữ đúng bài học chở quân qua nước; thu gọn số nhà còn 7–9 công trình, trả lại nhà lớn có xăng cho người chơi ở Siêu khó và bỏ `canThi` bị bật nhầm ở bản Khó.
  - Màn 9 (Thường, Khó, Siêu khó): thêm 1 nguồn xăng tranh chấp ở giữa bản đồ để giảm tình trạng thiếu xăng giữa trận.
  - Màn 10 (Thường, Khó, Siêu khó): cân lại bản Thường (mức 2, thêm nhà to và nguồn xăng gần người chơi, địch bớt 1 nhà to gọi quân), và tạo 2 bản đồ riêng cho Khó (`vung-1-man-10-kho.json`) và Siêu khó (`vung-1-man-10-sieu-kho.json`) kèm luật trùm hồi 75 máu/lượt (D-104).
- Màn 8 cả ba bản: hai bên chỉ gọi được bồ câu, ngỗng từ vòng 2, khi bồ câu, ngỗng đầu tiên bay vào; địch nay cũng gọi được ngỗng. Bản Khó, Siêu khó trước đây không gọi thêm được máy bay vận chuyển (D-229, I-873).

**Công cụ**
- Sửa logic bỏ qua chở quân ở `bot_antigravity/bot.ts` khi quân đã đi bộ được sang bờ mục tiêu (`dWalk <= 8`), hết vòng lặp chở quân ở Màn 8.
- Thêm bài thử Vitest cho luật hồi máu trùm màn 10 Khó (D-104) và các cải tiến bot chiến thuật (`test/ai.test.ts`, `test/man-sau.test.ts`).
- Bài thử cấp chỉ huy: 15 bài cho bảng cấp, 27 ô, giá, trần cộng thêm và phần cộng trong trận (game/test/chi-huy.test.ts); 2 bài thử giao diện cho bảng sao và kiến 306 máu trong trận (D-234). tools/tinh-sao.js tính mốc tầng 2 ở cấp 42.
- Bài thử kỹ năng: 21 bài cho chọn mang và từng kỹ năng (game/test/ky-nang.test.ts); bài thử giao diện chọn mang ở thẻ Kỹ năng và dùng Hành quân gấp trong trận trên 3 cỡ máy (D-235).
- Bài thử cấp binh chủng: 9 bài cho giá, trần theo vùng, lên cấp, cộng vào trận (game/test/cap-binh-chung.test.ts); bài thử giao diện lên cấp kiến ở trang loài rồi vào màn 5 kiến 309 máu (D-236).
- Bài thử trần theo vùng sửa theo bảng trần mới (D-238); bài thử giao diện nâng kiến hai lần (🌱 2.400 còn 100), chạm "🔒 Trần 3", vào màn 5 kiến 318 máu (D-237).
- Công cụ tính hạt giống (tools/tinh-xu.js) dùng số trong game: Thường 100, Khó 150, Siêu khó 200, bảng trần mới, ba màn làm quen chỉ có bản Thường (D-236, D-238).
- Công cụ tính hạt giống thử được giá lên cấp nhân lên: node tools/tinh-xu.js 5 tính số lần chơi lại khi giá gấp 5 (I-892).
- Công cụ tính hạt giống (tools/tinh-xu.js) theo giá mới, tính người thắng Khó chơi lại bằng quét nhanh, và số ngày thể lực cho phần chơi lại (D-239, D-240).
- Bài thử thể lực và quét nhanh: 9 bài cho giá, hồi, trả lại, hồi đầy, quét (game/test/the-luc.test.ts); bài thử giao diện quét ×5 màn 4, thiếu thể lực thì ở lại sảnh, vào trận trừ ⚡6 (D-241).

**Hình ảnh**
- Trang Mock dải sự kiện (bản nháp chờ duyệt): dải màu xanh dương cho phe mình, xanh lá cho phe địch khi chuyển lượt, quân tới bất ngờ, kết thúc màn, và cảnh thắng màn 6 quân nhà bay vào bốn phía dội bom (I-863, I-865).
- Mock dải sự kiện sửa theo góp ý: dải địch tới, viện quân chia hai phần (chữ rồi lướt sang hình quân to); cảnh thắng màn 6 thêm chó, mèo vào từ bốn phía, chỉ đứng vào ô trống (I-863, I-865).
- Quân trong game dùng hình vẽ mới cho kiến, chuột, chó, mèo, gấu mèo, vẹt nhỏ, chim sẻ, bồ câu (tách nền, thu về 256 x 256); sóc, ngỗng, trùm vẫn hình cũ (D-232, I-876).
- Thêm hình vẽ mới cho ngỗng (máy bay thùng các-tông đắp băng keo) và sóc (xe jeep băng keo, hai chú sóc, súng máy hạt dẻ), thay hình bồ câu bằng bản mới (máy bay trắng cánh xanh, kính phi công); chỉ còn trùm dùng hình thử (D-233, I-877).

**Tài liệu**
- Thanh menu đầu mọi trang tài liệu làm lại hai tầng: hàng trên là 8 nhóm (Bắt đầu, Luật chơi, Cân bằng và máy, Hình ảnh, App và giao diện, Sổ sách, Tham khảo, Bản cũ), bấm hoặc rê chuột vào nhóm thì hàng dưới hiện các trang của nhóm; nút "★ Brainstorm" luôn ở góc trái. Trang cũ, bản nháp có nhãn nhỏ cạnh tên. Các trang cũ gom hết vào nhóm "Bản cũ" cho menu gọn.
- Trang Nâng cấp: bảng cấp chỉ huy 1 tới 70 (mỗi cấp cần bao nhiêu sao, mở gì) và mục "Trong game" (D-234).
- Trang Nâng cấp: mục "Kỹ năng trong trận" ghi cách chọn mang, nút ✨ và luật chi tiết 14 kỹ năng (D-235).
- Trang Nâng cấp, phần 5: mục "Trong game" của cấp binh chủng; D-086 ghi chuyển số hạt giống sang ba bản Thường, Khó, Siêu khó (D-236).
- Trang Nâng cấp, phần 5: tính lại bảng số lần chơi lại để cả năm binh chủng chạm trần theo từng vùng; vùng 1 và 2 nặng nhất (chỉ thắng Thường phải chơi lại 10 tới 12 lần mỗi màn), ghi ý tưởng I-891 để bớt cày đầu game.
- Trang Nâng cấp: bảng giá lên cấp mới, bảng số lần chơi lại tính lại theo giá gấp ba và quét nhanh từ bản Khó (vùng tăng trần nào cũng khoảng một tuần thể lực), luật quét nhanh ở phần 8 (D-239, D-240).
- Trang Nâng cấp, phần 8: mục "Trong game" của thể lực và quét nhanh (D-241).


## 2026-12-04

**Giao diện**
- Nhà đang bị chiếm hiện rõ (D-217, I-854): nhãn ⚑ màu phe đang chiếm ghi số lượt còn lại, thanh phần đã chiếm; bảng thông tin ghi đã chiếm bao nhiêu máu; lệnh Chiếm báo còn mấy lượt.

**Hình ảnh**
- Sổ thiết kế art: quy tắc hình chung và bảng màu, giao diện ngoài trận, giao diện trong màn, hình và tư thế từng đơn vị.
- Hình quân trong game là bản chuẩn nhân dạng (D-214, I-846); sửa dòng nét nhận diện của kiến, chuột, chó, mèo, vẹt, bồ câu.
- Trang Quy chuẩn art (D-215, I-847): prompt chuẩn cho công cụ AI (11 quân, tư thế, 4 nhà, ô địa hình 10 phòng, giao diện), hình mẫu, nút Chép.
- Trang Công cụ art (I-848): công cụ AI và quyền dùng thương mại, phần mềm vẽ, chuyển động, kho hình, thuê người vẽ.
- Bộ nhà thử vùng 1 (I-849): lon sữa đặc, hộp bánh quy thiếc, hũ gạo sành, đèn dầu; bộ nhà biệt thự Đà Lạt (I-851, I-853): ca men, hộp bánh mì men, nồi gang men, ấm moka. Nút Bộ nhà ở Cài đặt của sảnh để đổi khi chơi thử.

**Tài liệu**
- Changelog này, và quy tắc cập nhật nó mỗi lần xong việc.
- Chia thư mục tài liệu (D-216): thiết kế game vào doc/thiet-ke/, hình ảnh vào doc/art/; thanh liên kết có nhóm Hình ảnh riêng. Tên các trang đọc không đổi.

## 2026-12-03

**Luật chơi**
- Tự kết thúc lượt khi hết việc (D-213, I-843): quân cuối hành động xong, không còn quân nào đi được và không gọi được quân nào thì lượt tự kết thúc sau chừng 1 giây. Bấm Hoàn tác hay mở bảng gọi quân trong lúc chờ thì thôi.

**Giao diện**
- Thanh máu tụt trên quân sau đòn đánh, chữ "né!", bỏ dòng số sát thương (D-211, I-841).
- Bảng trước trận bản sớm (D-212, I-778): hình nhỏ bản đồ, thắng khi, thua khi, chọn độ khó, địch đang chờ, nút Vào trận.

## 2026-12-02

**Luật chơi**
- Mọi quân (trừ trùm) đi thêm 1 ô để ván ngắn lại (D-207, I-835): kiến 4, chuột 5, chó 6, sóc 9, mèo 5, gấu mèo 4, vẹt nhỏ 5, chim sẻ 8, bồ câu 9, ngỗng 6. Ván thắng bản Thường ngắn đi 4 đến 11 vòng.

**Màn chơi**
- Màn 7 rút giới hạn lượt: Thường 7, Khó 6, Siêu khó 7; bản Siêu khó thay con sóc thêm bằng gấu mèo đứng giữ nhà thứ ba (D-207).
- Màn 7: hạ hết quân địch cũng là thắng, ghi rõ ở điều kiện thắng, câu nhắc và bảng luật đầu trận (D-208, I-836).
- Chỉnh lại số máy màn 4, 5, 6, 9 sau khi quân đi xa hơn (D-207).

**Giao diện**
- Dự báo đòn đánh bằng thanh máu nhấp nháy thay cho chữ số (D-210; I-840, I-841).

**Công cụ**
- Dựng APK debug bằng Capacitor để chơi thử trên điện thoại (D-209, I-837), lệnh npm run apk.
- Bảng độ khó thử được số ô đi (--buoc); bộ giải màn 7 thử được giới hạn lượt và thêm bớt quân (--luot, --them, --bo).

## 2026-12-01

**Luật chơi**
- Giữ luật chiếm nhà theo game gốc (D-201): bấm Chiếm là trừ máu nhà ngay; đội chiếm bị hạ hoặc rời ô thì nhà đầy máu lại.
- Giảm máu nhà: nhà nhỏ 35, nhà to 50, nhà lớn 70, nguồn xăng 35 (D-202, I-787). Chuột chiếm nhanh hơn hẳn, kiến đủ quân gần như không đổi.

**Màn chơi**
- Chỉnh lại số máy màn 4, 5, 6, 9 sau khi giảm máu nhà (D-206): 10/12 bản về khoảng tỉ lệ thắng mục tiêu.

**Giao diện**
- Bấm "Kết thúc lượt" khi còn quân chưa đi: bàn tay chỉ vào từng quân đó (D-203); quân ngoài khung nhìn có mũi tên ở mép (D-204); chạm câu nhắc thì khung nhìn lướt tới từng quân (D-205).

**Tài liệu**
- Trang Sơ đồ màn hình app (I-776 đến I-783) và trang Mock màn hình (I-820 đến I-834): 26 màn hình trong khung điện thoại.

**Công cụ**
- Bảng độ khó đo được từng bản riêng (--ban).

## 2026-11-29

**Màn chơi**
- Quân vào trận muộn dùng lượt vừa tới để đi vào chỗ đứng, vòng sau mới đánh (D-194, I-756).
- Câu nhắc đầu vòng thôi báo trước địch tới, trừ màn 3 (D-193, I-757); bảng luật khi vào màn bỏ phần "Địch tới thêm" (D-192, I-755).
- Tăng số máy Siêu khó màn 5, 6, 9 để bù máy khôn (D-199).

**Máy đánh**
- Máy khôn (D-198, I-767): dồn đòn, nhử, rút về hồi máu; bật tắt riêng từng hành vi cho từng bản đồ.
- Máy cận thị ở bản Thường; đoán nước, bao vây, đổi quân ở bản Siêu khó (D-200; I-769, I-770, I-772, I-773); mục Cách đánh trong công cụ vẽ.

**Giao diện**
- Sảnh khi mở game, bản gọn (D-191): thẻ màn sắp chơi, địch đang chờ, ván dở, nút to Chơi tiếp hoặc Đánh tiếp.

**Hình ảnh**
- Giữ hướng hình ảnh vùng 1 theo bản thử (D-190): thế giới tí hon, mỗi màn một phòng, quân nhãn dán trên đế màu phe, nhà là đồ trong nhà, cờ que kem.

**Công cụ**
- Bảng độ khó chấm thêm hoà tối đa 10% và độ dài ván thắng (D-195), cột vòng ngã ngũ (D-196); máy đo gọi thả cửa khi đã thắng thế (D-197).

**Tài liệu**
- Trang Máy đánh: máy nghĩ một nước thế nào, bảng điểm, mức máy, máy khôn.
- Trang Chơi thử: những gì đã làm mà chưa chơi thử, xếp theo thứ tự nên chơi.

## 2026-11-28

**Màn chơi**
- Màn 3 bỏ chó có sẵn, giữ câu nhắc gọi chó (D-189).

**Hình ảnh**
- Hình thử cho cả 10 màn vùng 1 (I-723 đến I-747): mỗi màn một phòng có sàn, thảm, gầm, đồ đạc, nước riêng; kiến, chuột kiểu nhãn dán; quân đã đi ngủ gật.
- Trang Prompt hình quân: prompt cho 11 quân với phần nhân dạng cố định, có bản pixel art.

## 2026-11-27

**Màn chơi**
- Mục tiêu độ khó tính bằng tỉ lệ thắng: Thường 90%, Khó 80%, Siêu khó 50% (D-186).
- Mức máy 1 đến 3 cho từng bản đồ, cộng chỉnh tay số quân máy gọi mỗi lượt và độ đông hơn người chơi (D-187), thay ô Máy hung hăng.
- Bản Khó, Siêu khó màn 6 đến 9 bản đầu (D-188, I-721): màn 6 địch chiếm sẵn nhà to sát phòng; màn 7 một đội kiến; màn 8 không gọi thêm bồ câu; màn 9 ngỗng tới sớm.
- Bản Khó, Siêu khó màn 4, 5 vẽ riêng; số máy màn 4, 5 theo bảng độ khó.

**Công cụ**
- Bảng độ khó tự động (npm run do-kho) và trang Độ khó.
- Script in bản đồ ra chữ (scripts/in-ban-do.ts).

## 2026-11-26

**Luật chơi**
- Hết đường gỡ là thua (D-182, thay D-018): một bên hết quân, hết quân chờ vào trận và hết nhà gọi quân thì bên kia thắng luôn.
- Quân bay bay qua gầm, không đáp (D-164).
- Vẹt nhỏ Công 80, Thủ 15 (D-165); chim sẻ Công 18, Thủ 10 (D-166).

**Màn chơi**
- Ba bản Thường, Khó, Siêu khó (D-183): Khó, Siêu khó có bản đồ riêng; thắng bản trước mở bản sau; mỗi bản một ván lưu.
- Sao theo độ khó (D-184): mỗi màn 3 sao, thắng Thường 1, Khó thêm 1, Siêu khó thêm 1.
- Màn 6 vẽ lại nhiều lần: nhà to giữa phòng phải giữ 10 lượt, địch đánh hai phía, chim sẻ và chuột vào từng đợt (D-169 đến D-178).
- Luật thắng thua riêng của màn: giữ nhà ở ô chỉ định (holdAt), máy chỉ gọi một số quân từ vòng nào đó (enemyBuildFrom).

**Máy đánh**
- Máy hiểu luật riêng của màn (D-167).
- Máy đánh màn thủ như phe tấn công (D-172, D-176): chuột đi thẳng tới nhà phải giữ, không đứng chắn nhà chuột cần chiếm (D-173), bắn trước kẻ đe doạ chuột.
- Máy hung hăng từ màn 6 (D-179, D-180): bỏ giới hạn gọi quân, gọi quân mạnh nhất.

**Giao diện**
- Bảng luật khi vào màn có luật riêng, chạm 📜 để xem lại (D-168).
- Thanh trên cùng luôn hiện lương thực, xăng của người chơi, không lộ tài nguyên của máy (D-181).

**Công cụ**
- Công cụ vẽ bản đồ không lưu đè bản đồ đã bị sửa ở chỗ khác (D-171).
- Công cụ theo dõi một ván và đếm lý do máy không gọi quân.

## 2026-11-25

**Luật chơi**
- Bộ binh vào đồ đạc, nước tốn 2 bước như game gốc (D-162).
- Máy địch gọi quân mặc định ở mọi màn trừ màn 1 (D-163).

**Màn chơi**
- Màn 1 dắt tay vòng 1 (D-159): bàn tay chỉ 3 đội kiến đánh chuột; khoá bản đồ màn 1 (D-160).
- Màn 2 có câu nhắc gọi quân vòng 1 đến 4 (D-158); màn 3 cho máy gọi quân (D-157).
- Quân vào trận muộn đi vào từ mép bản đồ (D-161).
- Lời giải màn 7 bằng bộ giải (I-684).

**Công cụ**
- Giả lập máy đấu máy theo màn (npm run gia-lap).

## 2026-11-21

**Luật chơi**
- Chỉnh chỉ số: chuột 20 con, Công 10 (D-150); kiến Công 6 (D-151); sóc Thủ 10 (D-153).

**Công cụ**
- Bảng mục tiêu cân bằng (D-154 đến D-156): 15 câu phải đúng về đánh nhau, bài thử tự kiểm mỗi lần đổi chỉ số.

## 2026-11-20

**Màn chơi**
- Màn 1, 2, 3 chơi được (D-134): chọn màn, mỗi màn một ván lưu, thắng thì sang màn sau; quân vào trận muộn (D-135).
- Câu nhắc theo vòng của màn (D-140).
- Màn 5 đến 10 bản nháp chơi được (D-145): máy bay vận chuyển chở bộ binh (D-144), trùm gấu mèo đầu đàn có vương miện, luật thắng thua riêng của màn (D-146).

**Giao diện**
- Bản đồ thu nhỏ mặc định ẩn, bật trong menu ⋯ (D-138).
- Bảng thông tin quân, nhà, địa hình hiện khi giữ ngón tay 1 giây (D-142).

## 2026-11-19

**Luật chơi**
- Đổi số mèo: 4 con x 80 máu, Công 50, Thủ 25 (D-131, D-133).

**Máy đánh**
- Máy gọi quân chậm lại: mỗi lượt tối đa 1 quân, không đông hơn người chơi quá 1 con (D-130).

**Giao diện**
- Bản đồ thu nhỏ kéo sang bốn góc, đè lên quân thì mờ đi (D-127).

**Công cụ**
- Công cụ vẽ bản đồ có cổng riêng (D-129); bài thử dùng bản đồ cố định riêng.

## 2026-11-18

**Máy đánh**
- Máy đánh (D-116, D-117): chơi đúng luật, chọn từng nước theo điểm; ba hành vi tấn công, giữ chỗ, đứng yên; máy nhường nhà gọi quân (D-126).

**Giao diện**
- Chạm thẳng địch đứng sát để đánh; chạm địch ở xa thì quân tự đi tới ô sát rồi hiện dự báo (D-119).
- Quân trượt qua từng ô khi di chuyển (D-120); bảng nhỏ chỉ số khi chạm quân (D-121).
- Nút vùng nguy hiểm của địch (D-122).
- Sương mù bật theo từng bản đồ, mặc định không có (D-123, D-125).

## 2026-11-17

**Luật chơi**
- Mỗi màn tối đa 99 lượt (D-102); đếm lùi số lượt còn lại (D-106).
- Điều kiện riêng bản Khó từng màn vùng 1 (D-096 đến D-104); đường cấp địch 20 vùng (D-108); tên tiền nâng cấp binh chủng là hạt giống (D-110).

**Giao diện**
- Dựng core game (D-111): Phaser 3, TypeScript, Vite; một ván trọn vẹn, hai người chơi chung máy (D-112).
- Bản đồ lớn hơn màn hình, kéo để cuộn (D-113), chụm hai ngón để thu phóng; bản đồ thu nhỏ ở góc.
- Soát giao diện điện thoại theo cỡ chạm; chống nóng máy: chỉ vẽ khi có thay đổi, tối đa 30 khung mỗi giây (D-115).

**Công cụ**
- Công cụ vẽ bản đồ (D-114): lưu vào game/maps/*.json, game dựng trận từ file bản đồ.
- Bài thử giao diện tự động bằng Playwright trên 3 cỡ điện thoại.

## 2026-11-16

**Luật chơi**
- Hệ nâng cấp: sao đổi ra cấp (D-079), sao theo ba độ khó (D-081, D-082), bảng nâng cấp bằng sao và trần cộng thêm (D-084 đến D-088), thể lực (D-089, D-090), kỹ năng mang theo (D-091), quân mới gọi chờ lượt sau (D-092), cứu trợ khi kẹt (D-093), mục tiêu cân bằng ba độ khó (D-094).
- Màn 1 đến 3 vùng 1 là màn làm quen: một độ khó, thắng là 3 sao (D-095).

## 2026-11-15

**Luật chơi**
- Chỉ số đơn vị đợt đầu: phe trong nhà đấu phe ngoài vườn (D-041, D-042); mỗi cặp binh chủng một con nặng, một con nhẹ (D-053, D-054); đơn vị đầu game chỉ dùng chỉ số gốc (D-052).
- Mức tối đa các chỉ số phần trăm (D-050); mạnh ở đâu yếu ở đó (D-051).
- Công trình giống nhau mọi vùng, chỉ đổi hình (D-055, D-056).
- Xăng: kho chung mỗi đội, có từ vùng 1 màn 3 cùng xe jeep (D-057 đến D-063, D-074); chỉ hai tài nguyên lương thực và xăng (D-062); lương thực theo hàng nghìn, xăng theo hàng chục (D-071, D-072); lượt 1 nhận thu từ nhà đang giữ (D-073).
- Trùm vùng 1 đứng yên trong ổ, 750 máu, có súng máy bắn quân bay (D-066 đến D-068).
- Bám theo game gốc để dễ cân bằng (D-075); có vòng chơi lại và cày (D-076); thăng hạng binh chủng (D-077).

**Màn chơi**
- Vùng 1 có 10 màn (D-046); đầu vùng: màn 1 kiến đánh chuột, màn 2 gọi quân, màn 3 xe jeep và xăng (D-064, D-065).

**Tài liệu**
- md cho dev, HTML trong doc/html để đọc, brainstorm là trang gốc (D-043); trang Tổng quan, thanh liên kết, ô tìm kiếm chung (D-047); thẻ chỉ số từng loài (D-048, D-049).

## 2026-11-14

**Luật chơi**
- Tách máu và số con (D-033); sức đánh giảm theo số con (D-034); binh chủng theo đời thực, con vật là hình ảnh (D-035); mỗi loài cố định một binh chủng (D-037).

**Tài liệu**
- Bố cục màn hình dọc, wireframe sảnh, màn danh sách binh chủng; trang Đơn vị (units.html); thư mục 116 loài con vật (D-036, D-038).
- Bỏ ghi nguồn ý tưởng ở mọi tài liệu (D-039, D-040).

## 2026-11-13

**Luật chơi**
- Né cộng dồn có xác suất (D-019, thay D-016).
- Thắng khi chiếm hết cứ điểm (D-017); luật cứ điểm và tài nguyên (D-021 đến D-031); chỉ bộ binh chiếm nhà, chiếm theo game gốc (D-026, D-027).
- Mọi thứ tách nhánh và cấu hình được (D-032).

**Tài liệu**
- Chia mười phase; trang tham khảo game gốc.

## 2026-11-12

**Tài liệu**
- Quy tắc làm việc và thư mục doc.
- Chốt thể loại chiến thuật theo lượt; tiêu chí "thế nào là game hay"; cốt truyện đơn giản; con vật làm binh chủng; 20 vùng; màn hình dọc (D-012).
