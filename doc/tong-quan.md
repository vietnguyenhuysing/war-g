# Tổng quan: game hiện tại là gì

Trang này trả lời hai câu: **đã chốt những gì** và **muốn tìm gì thì mở trang nào**. Mỗi lần chốt một việc thì cập nhật trang này cùng lúc với nhật ký quyết định (D-047). Ô tìm kiếm ở góc trên tìm được trong mọi trang.

## 1. Muốn tìm gì thì mở trang nào

| Muốn tìm | Mở trang |
|---|---|
| Ý tưởng nào cũng có, kể cả ý bỏ | [Ý tưởng](ideas.md) |
| Đã chốt gì, vì sao, ngày nào | [Quyết định](decisions.md) |
| Thẻ chỉ số của từng con (Công, Thủ, máu, bước, giá, điểm mạnh, điểm yếu, thanh phần trăm) | [Chỉ số đơn vị, phần thẻ từng loài](thiet-ke/chi-so-dot-dau.md#the-tung-loai-so-dung-trong-game-d-048); cũng hiện trong thẻ từng loài ở [Con vật](animals/README.md) |
| Số gốc của binh chủng, công thức sát thương, ai khắc ai | [Chỉ số đơn vị](thiet-ke/chi-so-dot-dau.md) |
| Các màn của vùng 1, quân hai bên ở từng màn, trùm | [Vùng 1](thiet-ke/vung-1.md) |
| Danh sách 20 vùng, số màn mỗi vùng, luật mới của từng vùng | [20 vùng](thiet-ke/regions.md) |
| Từng con vật: tính cách, hình, tiếng, vùng xuất hiện | [Con vật](animals/README.md) |
| Các binh chủng dành cho về sau (pháo binh, phòng không, ...), vũ khí, bước đi trên từng loại ô | [Binh chủng (kho)](thiet-ke/units.md) |
| Từng loại công trình: máu, mấy lượt chiếm, lương thực, Thủ, hồi máu, gọi quân, hình ở từng vùng | [Công trình](thiet-ke/cong-trinh.md) |
| Nâng cấp giữa các màn: cấp chỉ huy (cấp 1 tới 70 mở gì), bảng sao, kỹ năng, ô mang, hạt giống | [Nâng cấp](thiet-ke/nang-cap.md) |
| Game mobile khác làm nâng cấp, độ khó, thể lực thế nào | [Game mobile](tham-khao-mobile.md) |
| Luật nhà, chiếm nhà, tài nguyên, giữ chân người chơi | [Thiết kế tổng](thiet-ke/game-design.md), phần 5 đến 8 |
| Một lượt chơi diễn ra thế nào, điều khiển trên điện thoại | [Gameplay](thiet-ke/gameplay.md), hai phần đầu |
| Làm game theo thứ tự nào | [Lịch phase](roadmap.md) |
| App có những màn hình nào, cái nào đã có, cái nào để phase nào làm | [Sơ đồ màn hình](art/so-do-man-hinh.md) |
| Thế nào là game hay (bộ tiêu chí để soát mọi ý) | [Tiêu chí game hay](design-principles.md) |
| Số liệu game gốc: giá, bước, sát thương từng quân, cách tính sát thương, công trình, xăng | [Tham khảo](reference/README.md) |
| Thư mục tài liệu: thiết kế game ở doc/thiet-ke/, hình ảnh ở doc/art/, con vật ở doc/animals/ | D-216 |
| Sổ art: giao diện ngoài trận, giao diện trong màn chơi, hình và tư thế từng đơn vị, bảng màu | [Thiết kế art](art/thiet-ke-art.md) |
| Prompt chuẩn tạo hình bằng AI: quân, tư thế, nhà, ô địa hình, giao diện | [Quy chuẩn art](art/quy-chuan-art.md) |
| Công cụ, trang web, AI để làm art và quyền dùng | [Công cụ art](art/cong-cu-art.md) |
| Hình ảnh từng màn vùng 1 (phòng, sàn, đồ đạc, ánh sáng, hình nhà và quân); prompt tạo hình quân bằng AI | [Hình ảnh vùng 1](art/hinh-anh-vung-1.md), [Prompt hình quân](art/prompt-hinh-quan.md) |
| Ý tưởng đang bàn, xem theo chủ đề có hình | [Brainstorm](html/brainstorm.html) |

## 2. Đã chốt: game là gì

| Chốt | Mã |
|---|---|
| Chiến thuật theo lượt trên bản đồ ô vuông, mượn cơ chế của Advance Wars; tên, bối cảnh, quân, hình, nhạc, bản đồ đều tự làm | D-008 |
| Chơi màn hình dọc | D-012 |
| Nhân vật là động vật, nhân hoá và hơi bựa (mèo ngồi robot hút bụi cầm bazooka) | D-013, D-011 |
| Cốt truyện đơn giản | D-010 |
| Không có bạo kích | D-014 |
| Mọi thứ tách nhánh và cấu hình được; số nào cũng chỉnh được sau khi chơi thử | D-032 |

## 3. Đã chốt: đơn vị và đánh nhau

| Chốt | Mã |
|---|---|
| Ba từ: **binh chủng** là loại; **đơn vị** là một ô quân trên bản đồ; **cá thể** là từng con trong đơn vị | D-041 |
| Binh chủng mô phỏng đời thực (bộ binh, xe, trực thăng, máy bay); khắc chế là giữa các binh chủng | D-035 |
| Mỗi loài giữ cố định binh chủng của nó ở mọi nơi; không chọn con vật trước trận | D-037 |
| Đội hình đợt đầu. Trong nhà: kiến bộ binh (màn 1), chó xe jeep (màn 3), mèo xe tăng (màn 4), vẹt nhỏ trực thăng (màn 5), bồ câu máy bay vận chuyển (màn 8); màn theo D-064. Ngoài vườn: chuột, sóc, gấu mèo, chim sẻ, ngỗng | D-042 |
| Mỗi binh chủng có số riêng ở mọi chỉ số | D-044 |
| Mọi đơn vị có điểm mạnh đi kèm điểm yếu; không đơn vị nào mạnh toàn diện (tiêu chí 11 trong [Tiêu chí game hay](design-principles.md)) | D-051 |
| ~~Hai loài cùng binh chủng chênh nhau một chút, cùng giá~~ (đã thay bởi D-053, D-054) | D-045 |
| Đơn vị đầu game chỉ khác nhau ở chỉ số gốc, không có khả năng đặc biệt; số lượt chiếm nhà chỉ theo số con | D-052 |
| Kiến và chuột khác nhau nhiều: kiến đông, rẻ, chiếm nhà nhanh; chuột ít con mà đánh mạnh, một đội chuột hạ được hai đội kiến | D-053 |
| Mỗi cặp cùng binh chủng có một con nặng (thắng khi đụng mặt) và một con nhẹ (nhanh, rẻ hoặc đông), khác giá | D-054 |
| Cặp xe tăng: mèo nhanh, mạnh, bước 5, giá 5.000; gấu mèo trâu, bước 4, giá 6.000 (bước cộng 1 ở D-207) | D-070 |
| Mỗi loài một thẻ chỉ số với số cuối cùng; bảng binh chủng là số gốc | D-048 |
| Chỉ số phần trăm vẽ thành thanh có mức tối đa; trang Con vật cũng có khối chỉ số | D-049 |
| Mức tối đa: Thủ 60, né 40% (kể cả cộng dồn), giảm khi né 70%, sức phản đòn 100%; không đơn vị nào vượt qua | D-050 |
| Máu và số cá thể là hai chỉ số riêng; mất máu thì mất cá thể | D-033 |
| Sức đánh giảm theo số cá thể còn lại | D-034 |
| Né là xác suất cộng dồn: mỗi lần không né được thì tỷ lệ né tăng thêm, né được thì về gốc | D-019 (thay D-016) |
| Đơn vị có máy móc tốn thêm xăng khi gọi | D-021 |
| Chỉ hai tài nguyên: lương thực và xăng; không thêm loại thứ ba | D-062 |
| Lương thực tính theo hàng nghìn như tiền game gốc: kiến 1.000, nhà nhỏ cho 1.000 mỗi lượt; xăng vẫn là số nhỏ | D-071 |
| Xăng tính theo hàng chục: xe jeep 10, xe tăng 20, nguồn xăng cho 20 mỗi vòng | D-072 |
| Không có lương thực, xăng đầu màn riêng: lượt 1 nhận thu từ nhà đang giữ, như game gốc | D-073 |
| Bám theo game gốc để dễ cân bằng: luật, số mới tra game gốc trước, khác thì ghi lý do | D-075 |
| Có vòng chơi lại và cày màn cũ để nâng cấp; màn sau khó dần (cố ý khác game gốc vì là game điện thoại) | D-076 |
| Thăng hạng binh chủng ở cấp 4 và 7: chọn một trong hai nhánh, đổi nhánh trước mỗi màn | D-077 |
| Thứ tự bàn: hệ thống nâng cấp, rồi độ khó vùng 1, các vùng sau tính sau | D-078 |
| Sao đổi ra cấp chỉ huy, giá giãn dần; tạm thời vùng 1 là 2 sao một cấp | D-079 |
| Vùng 1 mở nâng cấp từ màn 3; màn 1 và 2 chỉ dạy luật | D-080 |
| Sao theo độ khó: mỗi màn ba độ khó, thắng Dễ 1 sao, Thường 2, Khó 3; bỏ sao theo thành tích | D-081 |
| Ba độ khó chênh cấp địch: Thường ít nhất +2, Khó ít nhất +4 so với Dễ; giãn dần theo vùng | D-082, D-108 |
| Thứ tự mở độ khó: thắng Dễ mở màn sau và bản Thường, thắng Thường mở bản Khó; bản Khó thêm điều kiện khác ngoài cấp | D-083 |
| Bảng nâng cấp bằng sao (cấp mở ô, sao nâng ô); máu, Công, Thủ nâng bằng cả sao và hạt giống, trần là tổng các trần nhỏ (+37% máu và Công, +5 Thủ) | D-084 |
| Cấp chỉ huy (cấp bảng sao) tối đa 70, giá mỗi cấp 2, 6, 9, 12, 15, 19 theo dải; tầng 2 mở hết ở cấp 42 (D-234) | D-085 |
| Hạt giống mỗi lần thắng Dễ 100, Thường 150, Khó 200; cấp binh chủng 2 tới 10 tốn tổng 18.500 hạt giống, đã gồm thăng hạng; trần cấp binh chủng theo vùng, cấp 10 từ vùng 16 | D-086 |
| Cấp binh chủng chạy thật: thắng máy nhận hạt giống (Thường 100, Khó 150, Siêu khó 200), nâng ở trang loài, +3% máu và Công mỗi cấp, trần vùng 1 là cấp 3, vùng 2 và 3 là 4, cứ hai vùng thêm 1, cấp 10 từ vùng 14; thăng hạng chưa có | D-236, D-237, D-238 |
| Giá lên cấp binh chủng gấp ba D-086: cấp 2 là 2.700, cấp 3 là 4.200, tới cấp 10 tốn 55.500 mỗi binh chủng | D-239 |
| Quét nhanh mở khi đã thắng bản Khó, nhận và tốn thể lực như bản cao nhất đã thắng; nút ×1 và ×5 ở bảng trước trận | D-240, D-241 |
| Thể lực chạy thật: ván mới Thường 6, Khó 8, Siêu khó 10; thua, bỏ ván trả lại trừ 1; hồi 1 điểm mỗi 6 phút; tối đa 100 cộng cấp chỉ huy | D-241 |
| Danh sách 23 ô của bảng sao, mỗi ô hai tầng, nâng đầy 385 sao; các ô không làm | D-087 |
| Ô giảm lương thực gọi quân theo từng binh chủng (tối đa −10%), thay ô chung; bảng sao thành 27 ô, nâng đầy 399 sao | D-088 |
| Có thể lực, mỗi lần chơi đều tốn | D-089 |
| Số thể lực: hồi 1 điểm mỗi 6 phút, tối đa 100 cộng 1 mỗi cấp bảng sao, mỗi trận Dễ 6, Thường 8, Khó 10, thua được trả lại trừ 1 | D-090 |
| Kỹ năng mang theo: 14 kỹ năng đổi cách chơi (bị động và chủ động), mỗi 5 cấp bảng sao mở 1, ô mang mở ở cấp 5, 15, 30, 50 | D-091 |
| Quân mới gọi phải chờ lượt sau mới đi, đánh được | D-092 |
| Cứu trợ khi kẹt: thua 3 lần thì gợi ý miễn phí; trợ lực cho bản Dễ tạm chưa có, thêm sau khi chơi thử | D-093, D-105 |
| Mục tiêu cân bằng: bản Dễ qua được khi không cày, bản Thường khi nâng cấp bình thường, bản Khó phải cày nhiều | D-094 |
| Màn 1 tới 3 vùng 1 là màn làm quen: một độ khó, thắng là 3 sao, không quét nhanh | D-095 |
| Màn 4 vùng 1 có 2 nguồn xăng; bản Khó cả hai ở gần địch, một nguồn chuột chiếm sẵn | D-096 |
| Bản Khó màn 5 vùng 1: thêm xe jeep sóc canh trời sau hai gấu mèo, phải dụ ra rồi diệt | D-097 |
| Bản Khó màn 6 vùng 1 (màn thủ): mất nhà nào cũng thua | D-098 |
| Màn 7 vùng 1: Dễ và Thường có 3 đội kiến, bản Khó chỉ 1 | D-099 |
| Màn 8 vùng 1: có sẵn 2 bồ câu; bản Khó mất cả 2 bồ câu mới thua, không gọi thêm | D-100, D-101 |
| Bản Khó màn 9 vùng 1: ngỗng tới từ lượt 2 | D-103 |
| Bản Khó màn 10 vùng 1: trùm hồi 75 máu mỗi lượt | D-104 |
| Mỗi màn tối đa 99 lượt, hết lượt là thua; màn có giới hạn riêng thì dùng giới hạn riêng | D-102 |
| Hiện số lượt còn lại, đếm lùi từ giới hạn lượt của màn | D-106 |
| Số lượt đếm tăng dần kiểu "Lượt 05/99" | D-220 |
| Màn 6: máy gọi 2 quân rẻ mỗi lượt, đều tới hết ván, dồn sức chiếm nhà | D-221 |
| Màn 7 bản Khó, Siêu khó có sương mù; Siêu khó địch tràn lên tấn công | D-222 |
| Máy biết chở quân bằng máy bay vận chuyển; màn 8 máy bay vận chuyển của hai bên bay vào ở vòng 2 | D-225 |
| Màn 9 là màn thường: hai bên đủ năm binh chủng, địch gọi được mọi binh chủng | D-226 |
| Quân địch có cấp: +3% máu và Công mỗi cấp; vùng 1 Thường 1, Khó 3, Siêu khó 5 (0%, +6%, +12%); màn 1 đến 3 cấp 1; bảng độ khó giờ đo người nâng cấp vừa phải | D-270 |
| Giao diện Bảng sao theo gói thiết kế media/giao-dien-nang-cap: nền kem, khiên cấp, lưới 4 x 2 có hình quân, thẻ nâng cấp ba trạng thái, đặt lại hai bước | D-272 |
| Bảng sao là một cây dài đi từ dưới lên: mỗi nút là Bậc I hoặc II của một ô, nâng đủ 3 lần nút dưới mới mở nút trên; ô nâng không còn mở theo cấp chỉ huy (thay danh sách đơn vị D-274) | D-275 |
| Mỗi lần nâng là một nút của cây (210 nút, trộn các ô), nút trên mở khi nút ngay dưới đã nâng | D-276 |
| Dải sự kiện xanh dương, xanh lá khi chuyển lượt, quân tới thêm, kết thúc màn; cảnh trời sáng dội bom khi thắng màn 6 | D-231 |
| Hình quân vẽ mới cho 10 loài (kiến, chuột, chó, sóc, mèo, gấu mèo, vẹt nhỏ, chim sẻ, bồ câu, ngỗng) trong game/public/art/quan/; trùm còn hình thử | D-232, D-233 |
| Trên sa bàn dùng hình quân mini (game/public/art/saban/); hình vẽ lớn chỉ còn ở sảnh, bảng gọi quân, dải sự kiện; trùm chưa có hình mini | D-250 |
| Quân trên sa bàn cử động tại chỗ; đã đi lượt này thì đứng yên, 30 giây không chạm thì cả bàn nghỉ | D-261 |
| Bộ binh lội nước: bước xuống là dừng, đang lội thì mỗi lượt 1 ô | D-227 |
| Máy chở quân sang bờ người chơi khi hết nhà trống bên mình; máy bay chở tới đúng đích mới thả | D-228 |
| Màn 8: hai bên gọi được bồ câu, ngỗng từ vòng 2, khi chúng bay vào | D-229 |
| Máy đông quân hơn người chơi tối đa: Thường 2, Khó 4, Siêu khó 6 con | D-230 |
| Máy gọi quân liên tục tới giới hạn trên; quân máy dưới 25% máu không tính | D-231 |
| Phá điều kiện của màn thì thua ngay, nói rõ lý do | D-107 |
| Đường cấp địch 20 vùng (Dễ / Thường / Khó): vùng 1 là 1/3/5, vùng 20 là 6/11/13 | D-108 |
| Thứ tự mở ô bảng sao ở vùng 1: binh chủng vừa ra mắt có ô Máu ngay, ô kinh tế lùi về sau | D-109 |
| Cấp chỉ huy chạy thật trong game: bảng cấp 1 tới 70 (mỗi cấp mở gì), nâng ô bằng sao trong túi, đặt lại miễn phí, có tác dụng từ màn 3, chỉ cho phe mình | D-234 |
| Kỹ năng mang theo chạy thật: chọn mang ở thẻ Kỹ năng, nút ✨ trong trận, 14 kỹ năng có luật chi tiết, từ màn 3, chỉ phe mình | D-235 |
| Tiền nâng cấp binh chủng tên là hạt giống (trước gọi tạm là xu) | D-110 |
| Công nghệ: Phaser 3 + TypeScript + Vite, code trong thư mục game/ | D-111 |
| Đóng gói Android: bọc game web bằng Capacitor, APK debug dựng bằng `npm run apk --prefix game` | D-209 |
| Máy đánh: chơi đúng luật, mỗi lần chọn một nước, quân có ba hành vi (tấn công, giữ chỗ, đứng yên), mỗi màn bật tắt việc máy gọi thêm quân | D-116 |
| Mặc định chơi với máy (người Trong nhà, máy Ngoài vườn), hai người chung máy chuyển trong menu | D-117 |
| Chạm ô địa hình đặc biệt hoặc nhà thì hiện bảng nhỏ thông tin và chỉ số của ô | D-118 |
| Chạm địch ở xa mà đánh được sau khi đi thì quân tự đi tới ô sát (ít bị trả nhất) rồi hiện dự báo; viền cam | D-119 |
| Dự báo đòn đánh: thanh máu trên hai quân, phần sẽ mất nhấp nháy đỏ; câu ở ô dưới không còn số sát thương | D-210 |
| Sau đòn đánh: thanh máu tụt trên quân, chữ "né!", quân bị hạ mờ dần; dòng chữ sau đòn không còn số | D-211 |
| Nhà đang bị chiếm có nhãn ⚑ màu phe đang chiếm, ghi số lượt còn lại, kèm thanh phần đã chiếm; bảng thông tin ghi đã chiếm bao nhiêu máu | D-217 |
| Quân di chuyển thì trượt qua từng ô (người chơi, máy, tự đi tới địch); chạm màn hình để bỏ qua | D-120 |
| Chạm quân thì hiện bảng nhỏ chỉ số (máu, Công, Thủ ở ô, bước, né); quân đang chọn thì chạm xuyên qua được | D-121 |
| Nút ⚠ bật vùng nguy hiểm của địch (đậm theo số quân, lọc theo quân đang chọn) | D-122 |
| Sương mù bật theo từng bản đồ: chỉ thấy quanh quân và nhà mình, địch nấp dưới gầm, đi vào địch ẩn thì bị chặn, máy cũng không thấy hết | D-123 |
| Sương mù chỉ ở một số màn (màn đặc biệt, bản khó); mặc định không có, bật từng màn trong công cụ vẽ bản đồ; chưa chốt màn nào | D-125 |
| Màn 4: máy gọi thêm quân; máy nhường nhà gọi quân | D-126 |
| Màn 2 đến 5: máy gọi quân chậm lại, mỗi lượt tối đa 1 quân, không hơn quân người chơi quá 1 con (D-130). Từ màn 6: máy hung hăng, gọi quân không giới hạn, ưu tiên quân mạnh nhất hợp khắc chế; bật tắt từng màn trong công cụ vẽ | D-130, D-179, D-180 |
| Mèo: 4 x 80 máu, Công 50, Thủ 25 (gấu mèo giữ nguyên) | D-131, D-133 |
| Bảng luật khi vào màn chỉ có Thắng khi, Thua khi; không báo trước địch tới thêm, để địch xuất hiện bất ngờ. Câu nhắc đầu vòng cũng không báo trước (trừ màn 3), chỉ nhắc cách đối phó khi địch vừa tới | D-192 (bỏ một phần D-168), D-193 |
| Mở game là vào sảnh: thẻ màn sắp chơi, nút to Chơi tiếp (có ván dở thì Đánh tiếp), Chọn màn, Cài đặt (hình thử, chơi với máy hay hai người); nền là phòng của màn sắp chơi; trong trận menu ⋯ có Về sảnh | D-191 |
| Màn 1, 2, 3 vùng 1 chơi được; chọn màn ở sảnh (trước ở menu ⋯), mỗi màn một ván lưu, thắng thì sang màn sau | D-134, D-191 |
| Bảng trước trận: bấm Chơi tiếp (không có ván dở), chạm thẻ giấy note ở sảnh hoặc chạm một màn thì hiện bảng giấy kem trượt lên: hình nhỏ bản đồ, Thắng khi, Thua khi, chọn độ khó kèm thưởng 🌱, địch đang chờ, khe Kỹ năng đổi ngay tại chỗ, Quét nhanh, nút Vào trận | D-212, D-241, D-242 |
| Sảnh đầy đủ đồng bộ giấy kem & viền mực: thanh trên (xu là số mẫu; hạt giống thật từ D-236, thể lực thật từ D-241), thanh vùng mở sơ đồ màn theo phòng, nút ⚙, thẻ giấy note, nút Đánh tiếp xanh lam khi có ván dở, nút nổi quà và quảng cáo (mẫu), thanh tab nền kem đế vàng gồm Bầy thú (Đội nhà, Sổ tay Ngoài vườn, Bảng sao thật từ D-234), Đi, Nhiệm vụ và Shop (mẫu) | D-224, D-242 |
| Giữa sảnh là sa bàn thu nhỏ của màn sắp chơi kèm số nhà mỗi bên, chạm vào mở bảng trước trận | D-262 |
| Thẻ màn ở sảnh hiện "Phe Ta": mỗi loài trong ván một hình | D-264 |
| Giao diện trong màn chơi đồng bộ giấy kem & viền mực với Sảnh: thanh trên có chip tài nguyên và nút `⋯` nắp chai (lượt máy nền cam nhạt); khay dưới có thẻ thông tin bo tròn căn giữa chữ và dãy nút kẹo (`↶ Hoàn tác`, `⚠`, `✨`, `Kết thúc lượt  ▸`); mọi bảng nổi trong trận (`Menu ⋯`, `Gọi quân` có hình quân và báo thiếu `🌾`/`⛽`, `Kỹ năng`, `Luật màn`, `Thông tin ô` giấy note, `Chuyền máy`, `Thắng/Thua`) đều dùng giấy kem viền mực | D-243 |
| Sa bàn 2.5D cho bản đồ trận | Bàn cờ trong game đã nghiêng 50% (D-253), đổi về nhìn phẳng ở Cài đặt; nhìn chính giữa, ô gần vuông, mỗi ô một mảng màu (D-263), có lề (D-259), khung gỗ (D-254) và địa hình tự nối (D-255), màn 8 có bồn tắm cao 4 ô với cầu ván (D-258); khối 3D, mũi tên đường đi, con trỏ 4 góc của [bản mẫu](html/sa-ban-2-5d.html) chưa làm (D-245, I-905) |
| Sa bàn 2.5D thử cho màn 1 đến 4 trên nhánh riêng, không gộp code; ảnh và điều rút ra ở trang [Sa bàn thử màn 1 đến 4](html/sa-ban-trong-game.html) | D-246 |
| Màn 8 qua sông bằng lối thảm: Thường 2 ô giữa, Khó 1 ô giữa, Siêu khó 2 lối sát tường | D-247 |
| Quân vào trận muộn (ví dụ sóc tới từ vòng 3 ở màn 3), đặt bằng công cụ vẽ bản đồ; lượt vừa tới chỉ đi vào chỗ đứng, vòng sau mới đi và đánh | D-135, D-194 |
| Màn thủ giữ một nhà chỉ định (màn 6: nhà to ở ô (5, 13)); máy chỉ gọi chim sẻ từ vòng 3 ở màn 6 | D-169, D-170 |
| Công cụ vẽ bản đồ hỏi trước khi lưu đè bản đồ đã bị sửa ở chỗ khác | D-171 |
| Thanh trên cùng luôn hiện tài nguyên của người chơi, không lộ tài nguyên của máy | D-181 |
| Một bên hết quân, hết quân chờ vào trận và hết nhà gọi quân thì bên kia thắng luôn (thay D-018) | D-182 |
| Độ khó: từ màn 4 có bản Thường, Khó, Siêu khó; Khó và Siêu khó có bản đồ riêng (chưa vẽ thì dùng tạm bản thường, máy hung hăng); thắng bản trước mở bản sau; chọn ở sảnh, Chọn màn | D-183 |
| Sao: mỗi màn tối đa 3; thắng Thường 1 sao, Khó thêm 1, Siêu khó thêm 1; màn 1 đến 3 thắng một lần được 3 sao | D-184 |
| Bản Siêu khó luôn mặc định máy hung hăng; bản Khó theo màn (nay là mức máy, D-187) | D-185 |
| Mục tiêu độ khó: thắng Thường khoảng 90%, Khó 80%, Siêu khó 50% (người nâng cấp vừa phải); hoà không quá 10%; ván thắng không quá 20, 25, 30 vòng; có cột vòng ngã ngũ để thấy đuôi ván; đo ở trang Độ khó bằng npm run do-kho | D-186, D-195, D-196 |
| Cách đánh của máy theo bản: Thường (từ màn 4) cận thị, đánh hớ hênh; Khó dồn đòn; Siêu khó dồn đòn, nhử, đoán nước, bao vây, đổi quân; rút về có sẵn nhưng tắt; bật tắt từng bản đồ trong công cụ vẽ. Giải thích ở trang Máy đánh | D-198, D-200 |
| Mức máy 1 đến 3 cho từng bản đồ (thay ô Máy hung hăng), cộng chỉnh tay số quân máy gọi mỗi lượt và độ đông hơn người chơi; màn 4, 5 đã chỉnh theo bảng độ khó | D-187 |
| Bản Khó, Siêu khó màn 6 đến 9 (bản đầu, chờ chơi thử): mỗi bản thêm một khúc mắc, số máy chỉnh theo bảng độ khó; xem trang Độ khó | D-188 |
| Màn thủ: máy đánh như phe tấn công, chuột đi thẳng tới nhà phải giữ, chiếm nhà gọi quân gần đó, gọi tối đa 2 quân mỗi lượt; tấn công liên tục, bảo vệ chuột, đứng lên nhà người chơi để chặn gọi quân | D-172, D-176 |
| Quân có sẵn của màn 1 đến 4 theo bản đồ chủ dự án sửa: màn 2 có 3 kiến đấu 2 chuột, màn 3 có 3 kiến (chó phải gọi) đấu 2 chuột và sóc, màn 4 địch còn 1 sóc | D-136, D-137, D-139 |
| Bản đồ thu nhỏ mặc định ẩn, bật trong menu ⋯ | D-138 |
| Câu nhắc theo vòng của màn (màn 3 nhắc gọi chó) | D-140 |
| Màn 1 chỉ còn nhà nhỏ của chuột | D-141 |
| Bảng thông tin quân, nhà, địa hình: giữ ngón tay 1 giây trên ô; chạm thường không hiện | D-142 |
| Màn 2 vẽ lại bàn ăn, còn 5 nhà | D-143 |
| Màn 2: nhà sát mình là nhà to | D-147 |
| Máy bay vận chuyển chở mọi quân mặt đất: 3 bộ binh, 2 xe jeep hoặc 1 xe tăng (6 chỗ, trộn được); đi vào ô máy bay để lên, nút Thả từng con để xuống, thả lần lượt trong cùng lượt | D-218 (thay một phần D-144) |
| Vẹt nhỏ giá 6.000 | D-218 |
| Bồ câu 3 x 150 = 450 máu, Thủ 10; ngỗng 2 x 200 = 400 máu, Thủ 15; cả hai bước 7, giá 4.000 | D-223 (thay phần máu, Thủ của D-218, D-219) |
| Màn 5 đến 10 vùng 1 có bản đồ nháp, chọn được ở sảnh (hai cột); trùm gấu mèo đầu đàn ở màn 10 | D-145 |
| Luật thắng thua riêng: màn 6 giữ nhà lớn 10 lượt, màn 7 quá giới hạn lượt là thua (Thường 7, Khó 6, Siêu khó 7; D-207), màn 10 chiếm ổ trùm là thắng | D-146 |
| Chuột: 20 x 15 = 300 máu, Công 10, Thủ 14 | D-150 (thay D-148, D-149) |
| Kiến: Công 6 (trước 5); 2 đội kiến hạ được 1 đội chuột trong 1 lượt | D-151 |
| Sóc: Thủ gốc 10 (trước 0) | D-153 (thay D-152) |
| Bảng mục tiêu cân bằng, máy tự kiểm mỗi lần đổi chỉ số: trang Mục tiêu cân bằng | D-154 |
| Bản đồ thu nhỏ: giữ rồi kéo sang bốn góc, nhớ góc; đè lên quân thì mờ | D-127 |
| Màn 4 có thêm nhà to vô chủ ở (2,11) | D-128 |
| Công cụ vẽ bản đồ ở http://localhost:5174 (nút "editor" trong khung trình duyệt) | D-129 |
| Game chạy tiết kiệm điện: chỉ vẽ khi có thay đổi, tối đa 30 khung mỗi giây, tự lưu ván; mở lại vào đúng ván dở | D-115 |
| Bấm "Kết thúc lượt" khi còn quân chưa đi: câu nhắc kèm bàn tay chọc vào từng quân đó, quân ngoài khung nhìn có mũi tên ở mép (chạm thì tới quân đó), chạm câu nhắc thì lướt lần lượt tới từng quân; bấm lần nữa thì sang lượt | D-203, D-204, D-205 |
| Hết quân đi và không gọi được quân nào thì lượt tự kết thúc sau chừng 1 giây | D-213 |
| Core game: một ván trọn vẹn trên bản đồ màn 4 vùng 1, hai người chơi chung máy | D-112 |
| Bản đồ lớn hơn màn hình, kéo để cuộn; khung nhìn khoảng 8 x 11 ô; màn 4 core game là 12 x 16 | D-113 |
| Công cụ vẽ bản đồ (game/editor.html); mỗi màn một file trong game/maps/ | D-114 |

Đang dùng nhưng chưa chốt số: công thức sát thương "số cá thể còn x Công x Khắc chế % x (100 − Thủ) %" (I-425) và toàn bộ con số ở trang [Chỉ số đơn vị](thiet-ke/chi-so-dot-dau.md). Riêng mức tối đa của các chỉ số phần trăm đã chốt (D-050). Mức tối đa cho số con, tổng máu, sức đánh đang là đề xuất (I-457).

## 4. Đã chốt: nhà, tài nguyên, thắng thua

| Chốt | Mã |
|---|---|
| ~~Thắng khi chiếm hết nhà trên bản đồ; nhà chính chỉ là loại nhà mạnh, không phải điều kiện thắng riêng~~ (đã thay bởi D-248) | D-017 |
| Mỗi phe có 1 nhà chính 👑 là nhà lớn lúc vào màn: chiếm được nhà chính của địch là thắng ngay, mất nhà chính của mình là thua; chiếm hết nhà vẫn thắng. Màn 1, 6, 7, 10 giữ luật riêng | D-248 |
| Hình nhà gần gọn trong một ô, loại to hơn vẽ to hơn; quân đủ máu không đeo số và thanh máu | D-263 |
| Nhà trong game đang thử bộ lính ba phe: hình đổi màu theo chủ, ô nhà có chủ tô màu phe; bộ doanh trại bật lại được ở Cài đặt (bản 3) | D-265, D-269 |
| Nhà che quân đứng cạnh; chỉ quân đứng trên nhà mới đè lên nhà | D-266 |
| Mỗi phe nhiều nhất một trụ sở (nhà lớn), không có trụ sở vô chủ | D-267 |
| Quanh bản đồ trận có lề nửa ô (quân không vào), ngoài lề là khung gỗ | D-252, D-254, D-259 |
| Sa bàn ngả ra sau, nhìn chính giữa, ô gần như vuông; mỗi ô một mảng màu của phòng | D-253, D-263 |
| Địa hình 9 phòng vẽ liền mảng; màn 8 là bồn tắm cao 4 ô: thành bồn đứng được, cầu ván, cả hai tính như thảm | D-255, D-258 |
| Vào trận giữ cỡ ô đủ to để chạm, không thu nhỏ cho thấy trọn bàn | D-257 |
| Không kết thúc sớm: phải chiếm hết mới thắng (đã thay bởi D-182: hết đường gỡ là thua) | D-018, D-182 |
| Chỉ bộ binh chiếm được nhà | D-026 (thay D-022) |
| Chiếm theo game gốc: chiếm là lệnh riêng, mỗi lượt trừ máu nhà bằng số cá thể, rời đi thì nhà đầy lại | D-027 |
| Máu nhà: nhỏ 35, to 50, lớn 70, nguồn xăng 35 | D-202 |
| Mọi quân đi thêm 1 ô (kiến 4, chuột 5, chó 6, sóc 9, mèo 5, gấu mèo 4, vẹt nhỏ 5, chim sẻ 8, bồ câu 9, ngỗng 6) để ván ngắn lại | D-207 |
| Chỉnh lại số máy màn 4, 5, 6, 9 sau khi giảm máu nhà; xem trang Độ khó | D-206 |
| Nhà chiếm xong thì đổi chủ và đầy máu lại ngay; nhà đang bị chiếm dở vẫn cho tài nguyên | D-024, D-025 |
| ~~Nhà nào gọi được quân là tuỳ cấu hình của nhà đó~~ (đã thay bởi D-056) | D-023 |
| Đơn vị đứng trên nhà mình được hồi máu, tốn một phần giá đơn vị | D-028, D-029 |
| Nhà nào cũng mất ít nhất 2 lượt mới chiếm xong | D-030 |
| Mỗi màn ít nhà | D-031 |
| Công trình giống nhau ở mọi vùng, chỉ đổi hình; số từng loại ở trang [Công trình](thiet-ke/cong-trinh.md) là đề xuất | D-055 |
| Một loại công trình ở màn nào cũng một bộ số, kể cả gọi quân; cần nhà khác thì làm loại mới | D-056 (thay D-023) |
| Có nguồn xăng (trước gọi là kho xăng): công trình riêng cho xăng khi chiếm | D-057 |
| Chia xăng: nguồn xăng 20 mỗi vòng, nhà lớn 10, nhà to và nhà nhỏ 0 (số theo D-072) | D-058 |
| ~~Xăng và nguồn xăng ra mắt ở vùng 3~~ (đã thay bởi D-063) | D-059 |
| Xăng có từ vùng 1 màn 3, cùng xe jeep; quân máy móc tốn xăng ở mọi vùng | D-063 |
| Mỗi đội một kho xăng chung có mức tối đa, cộng dồn mỗi vòng; xe thiếu xăng đứng trên nhà nào cũng được đổ lại; nguồn xăng làm kho tăng nhanh hơn | D-060 |
| Gọi quân máy móc vẫn tốn xăng, trừ vào kho chung | D-061 |

## 5. Đã chốt: thế giới và màn chơi

| Chốt | Mã |
|---|---|
| 20 vùng, tổng 247 màn; vùng 1 có 10 màn | D-046 |
| Vùng 1: màn 1 dắt tay vòng 1, 3 đòn kiến hạ chuột là thắng, bản đồ đã khoá (D-159, D-160); màn 2 gọi quân bằng lương thực (chỉ kiến, chuột); màn 3 xe jeep và xăng, máy địch gọi quân ở mọi màn trừ màn 1 (D-157, D-163); màn 2 có câu nhắc gọi quân (D-158) | D-064, D-157, D-158, D-159, D-160 |
| Vùng 1: nguồn xăng ra mắt ở màn 3, cùng lúc với xăng và xe jeep | D-074 |
| Vùng 1 màn 1: 3 đội kiến đánh 1 đội chuột đủ quân nấp nhà nhỏ | D-065 |
| Vùng 1 màn 4: người chơi có sẵn 2 xe tăng mèo để đánh dồn 1 gấu mèo đủ quân | D-069 |
| Trùm vùng 1 (gấu mèo đầu đàn) đứng yên trong ổ, không rời ổ, đánh đơn vị trong tầm và đánh trả; không có luật chặn sát thương | D-066 |
| Trùm vùng 1 có 750 máu (vượt trần 600 của đơn vị thường), không hồi máu trong ổ | D-067 |
| Trùm vùng 1 bắn được quân bay bằng súng máy, sát thương một nửa đòn chính (khắc chế 50%) | D-068 |
| Vùng 1 "Bí ẩn trong khu phố": phe trong nhà đấu phe ngoài vườn | D-042 |
| Làm theo phase, mỗi phase kết thúc bằng thứ chơi thử được | D-015 |
| Hình ảnh vùng 1: thế giới tí hon nhìn từ tầm con kiến, mỗi màn một phòng; quân nhãn dán viền trắng trên đế màu phe; nhà là đồ trong nhà, cờ que kem báo chủ nhà; hình hiện là bản tạm vẽ bằng code, bật tắt ở Cài đặt của sảnh | D-190 |
| Hình quân trong game là bản chuẩn nhân dạng từng con vật; hồ sơ con vật giữ phần tính cách | D-214 |
| Tạo hình bằng AI theo trang Quy chuẩn art: prompt chung viết một chỗ, luôn đính kèm bộ hình mẫu | D-215 |

Đang là đề xuất: nội dung 10 màn vùng 1, trùm gấu mèo đầu đàn, cách chấm sao ([Vùng 1](thiet-ke/vung-1.md)); 19 vùng còn lại ([20 vùng](thiet-ke/regions.md)); mười phase ([Lịch phase](roadmap.md)).

## 6. Đã chốt: cách làm việc

| Chốt | Mã |
|---|---|
| File md là bản gốc cho dev; đọc bằng trang HTML; brainstorm là trang gốc | D-043 |
| Có trang Tổng quan này và ô tìm kiếm chung; mỗi trang có nhãn tình trạng | D-047 |
| Mọi ý tưởng ghi vào sổ ý tưởng, không xoá | D-002 |
| Tài liệu không ghi ý tưởng đến từ ai | D-039, D-040 |
| Chơi thử được mới coi là xong | D-005 |
| Tra code và tài liệu bằng đồ thị Graphify (`graphify query`, `graphify update .`); đồ thị ở `graphify-out/`, không vào git | D-244 |

## 7. Trang nào còn dùng, trang nào đã cũ

| Trang | Tình trạng |
|---|---|
| [Tổng quan](tong-quan.md), [Chỉ số đơn vị](thiet-ke/chi-so-dot-dau.md), [Vùng 1](thiet-ke/vung-1.md), [Ý tưởng](ideas.md), [Quyết định](decisions.md), [Brainstorm](html/brainstorm.html) | Đang dùng |
| [20 vùng](thiet-ke/regions.md) | Đang dùng; bảng 7 màn của vùng 1 trong đó đã cũ |
| [Thiết kế tổng](thiet-ke/game-design.md) | Bản tổng hợp ngày 2026-11-13; luật nhà và tài nguyên vẫn dùng; bảng thông số nhà đã có bản mới ở Công trình, phần chỉ số đã có bản mới ở Chỉ số đơn vị |
| [Binh chủng (kho)](thiet-ke/units.md) | Kho cho các binh chủng về sau; với đợt đầu, phần 5 đến 8 đã thay bởi Chỉ số đơn vị |
| [Con vật](animals/README.md) | Đang dùng; vai của 8 loài vùng 1 chưa sửa theo đội hình mới (D-042) |
| [Gameplay](thiet-ke/gameplay.md) | Phần lớn đã cũ; chỉ còn dùng vòng lặp một lượt và điều khiển trên điện thoại |
| [Quy chuẩn art](art/quy-chuan-art.md) | Đang dùng; prompt chưa thử lại trên công cụ AI |
| [Công cụ art](art/cong-cu-art.md) | Đang dùng; tra ngày 2026-12-04, giá và điều khoản cần xem lại |
| [Thiết kế art](art/thiet-ke-art.md) | Đang dùng; phần ghi đề xuất là chưa làm, chưa chốt |
| [Hình ảnh vùng 1](art/hinh-anh-vung-1.md) | Đang dùng; hướng đã chốt (D-190), hình trong game là bản tạm |
| [Prompt hình quân](art/prompt-hinh-quan.md) | Bản nháp, vẫn dùng |
| [Sơ đồ màn hình](art/so-do-man-hinh.md) | Bản nháp, chỉ là ý tưởng; lập ngày 2026-12-01 |
| [Lịch phase](roadmap.md), [Tiêu chí game hay](design-principles.md) | Bản nháp, vẫn dùng |
