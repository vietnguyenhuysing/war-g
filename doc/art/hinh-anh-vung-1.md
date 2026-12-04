# Hình ảnh vùng 1: Bí ẩn trong khu phố

Thiết kế hình ảnh cho 10 màn của vùng 1. Hướng đã chốt ngày 2026-11-29 (D-190); màu, cỡ, độ tối vẫn chỉnh được sau khi chơi thử. Theo hướng ở các ý I-722 đến I-747 trong [Sổ ý tưởng](../ideas.md); prompt tạo hình quân bằng AI ở trang [Prompt hình quân](prompt-hinh-quan.md).

Đã có bản thử trong game cho cả 10 màn: sàn và đồ đạc theo từng phòng, đủ 4 loại nhà, đủ 11 quân. Hình đều là SVG vẽ bằng code, nằm ở `game/public/art/`. Bật tắt ở sảnh, nút Cài đặt, mục "Hình thử" (D-191).

## 1. Nguyên tắc cho cả vùng

1. **Đọc được bàn cờ trước, đẹp sau (I-722).** Sàn luôn nhạt màu, ít tương phản; quân luôn đậm và có viền trắng nhãn dán. Đổi phòng là đổi màu sàn, không đổi độ đậm.
2. **Năm loại ô giữ nguyên cách nhận ra ở mọi phòng**, chỉ đổi đồ vật:
   - Sàn: nền phẳng, nhạt.
   - Thảm: có hoa văn hoặc sọc, màu đậm hơn sàn một chút, các ô liền nhau ghép thành một tấm. Không bao giờ màu xanh lam, để không lẫn với nước (I-744).
   - Gầm (chỗ nấp): luôn tối, có mép đồ đạc chắn ở trên. Không dùng thùng các-tông cho gầm vì nhà nhỏ đã là thùng các-tông.
   - Đồ đạc (chỗ cao, xe không qua): luôn có mặt trên và mặt trước, nhìn là thấy khối nổi lên.
   - Nước: xanh lam, có gợn sóng hoặc viền vũng.
3. **Thế giới tí hon (I-723).** Mọi thứ là đồ thật trong nhà nhìn từ tầm con kiến: nhà là thùng, hộp, nồi; đồ đạc là chân bàn, kệ, chậu cây.
4. **Mỗi phòng một bảng màu, nối thành dải màu của vùng (I-734):** bếp vàng kem, phòng ăn xanh ngọc, phòng khách gỗ mật ong, gara xám, gác mái nâu tối, phòng ngủ gỗ sáng dưới ánh đêm, hành lang tối mất điện, phòng tắm trắng xanh, hiên sau đỏ gạch tàu, góc vườn xanh cỏ. Từ trong nhà đi dần ra ngoài vườn, màu cũng đi từ ấm sạch sang xanh đất.
5. **Ánh sáng kể chuyện:** màn 6 (giữ phòng tới khi trời sáng) phủ ánh đêm xanh nhạt; màn 7 (mất điện) phủ tối, quanh quân mình có quầng đèn pin (I-729). Quân luôn vẽ trên lớp tối nên vẫn rõ.

## 2. Từng màn

| Màn | Phòng | Sàn | Thảm | Gầm | Đồ đạc | Nước | Ánh sáng |
|---|---|---|---|---|---|---|---|
| 1. Bát cơm trống trơn | Bếp | Gạch bông kem, hoa xanh ngọc | Thảm hoa văn thoi đỏ | Gầm tủ bếp gỗ | Mặt tủ bếp gỗ, có núm | Vũng nước trên gạch | Ban ngày |
| 2. Tranh bàn ăn | Phòng ăn | Gạch bông xanh ngọc nhạt | Thảm xanh rêu viền vàng | Gầm bàn ăn | Bàn phủ khăn ca-rô đỏ | Vũng nước trên gạch | Ban ngày |
| 3. Dấu chân trên thảm | Phòng khách | Sàn gỗ màu mật ong | Thảm đỏ hoa văn | Gầm sofa vải xanh rêu | Kệ gỗ óc chó | Vũng nước trên gỗ | Ban ngày |
| 4. Tiếng gầm trong gara | Gara | Xi măng xám, vết dầu | Thảm cao su gân | Gầm kệ sắt | Kệ sắt có lon sơn, hộp đồ nghề | Vũng nước trên xi măng | Ban ngày |
| 5. Bóng lạ trên gác | Gác mái | Ván gỗ thô sẫm, đinh | Chăn cũ chắp vá | Gầm đồ cũ | Rương cũ có đai | Vũng nước trên ván | Ban ngày, hơi tối |
| 6. Chim sẻ ngoài cửa sổ | Phòng ngủ | Sàn gỗ sáng | Thảm lông hồng chấm bi | Gầm giường, mép chăn | Tủ đầu giường sơn trắng | Vũng nước trên gỗ | Đêm, xanh nhạt |
| 7. Đêm mất điện | Hành lang | Gạch ca-rô hai màu | Thảm chạy dài đỏ sẫm có sọc | Gầm tủ giày | Tủ giày có đôi dép trên nóc | Vũng nước trên gạch | Mất điện, quầng đèn pin quanh quân mình |
| 8. Bồn tắm chia đôi | Phòng tắm | Gạch men ô nhỏ trắng xanh | Thảm chùi chân xanh lá, sóng | Gầm tủ lavabo | Tủ lavabo trắng | Nước tràn, gợn sóng phủ kín ô | Ban ngày |
| 9. Cửa sau bỏ ngỏ | Hiên sau | Gạch tàu đỏ | Thảm chùi chân xơ dừa | Gầm ghế gỗ | Chậu cây | Vũng nước mưa | Ban ngày |
| 10. Ổ gấu mèo | Góc vườn | Cỏ | Luống đất có mầm | Gầm bụi rậm | Chậu cây | Vũng nước bùn | Ban ngày |

Bản Khó, Siêu khó của một màn dùng chung phòng với bản Thường. Màn nào không có trong bảng (bản đồ thử, bản đồ mới) dùng phòng bếp.

## 3. Nhà

Nhà giống nhau ở mọi vùng, chỉ đổi hình (D-055). Ở vùng 1, nhà là đồ dùng trong bếp và trong nhà. Hình nhà không mang màu phe; chủ nhà hiện bằng cờ que kem màu phe và viền ô (I-730).

Đang thử hai bộ khác: lon sữa đặc, hộp bánh quy thiếc, hũ gạo sành, đèn dầu (I-849); và bộ biệt thự Đà Lạt: ca men, hộp bánh mì men, nồi gang men, ấm moka (I-851). Đổi ở sảnh, Cài đặt, "Bộ nhà"; so ba bộ ở [bảng so sánh](art-mau/nha-so-sanh.png).

| Nhà | Hình | Vì sao |
|---|---|---|
| Nhà nhỏ | Thùng các-tông khoét cửa | Đồ dễ kiếm nhất, nhỏ nhất |
| Nhà to | Hộp giày nắp đỏ cam, có cửa và hai cửa sổ khoét | To hơn thùng, dài, gọi được quân |
| Nhà lớn | Nồi cơm điện | Kho cơm của cả nhà: hợp chuyện "bát cơm trống trơn" của màn 1, và là thứ hai phe tranh nhau |
| Nguồn xăng | Chai dầu ăn có vòi nhỏ giọt | "Xăng" của đồ chơi máy móc là dầu ăn trong bếp |

## 4. Quân

Mỗi quân một hình nhãn dán viền trắng, đứng trên đế màu phe (tròn là Trong nhà, vuông là Ngoài vườn, I-629). Nhân dạng từng con giống với prompt ở trang [Prompt hình quân](prompt-hinh-quan.md), để hình vẽ bằng code và hình tạo bằng AI khớp nhau.

| Quân | Hình |
|---|---|
| Kiến | Ba con xếp hàng, mũ nắp chai xanh, súng đồ chơi |
| Chuột cống | Một con lì, mũ lon có lá, khăn lá, ná cao su |
| Chó | Ngồi xe máy đồ chơi xanh dương gắn súng bắn nước, kính bảo hộ trên trán |
| Sóc | Lái scooter xanh lá bạc màu dán băng keo, đuôi to cong, giỏ hạt dẻ |
| Mèo | Mèo mướp cam nằm trên robot hút bụi xanh dương gắn pháo, cầm tay cầm game |
| Gấu mèo | Ngồi trong xe tăng thùng rác, bánh xích dây thun, pháo lõi giấy |
| Vẹt nhỏ | Lái trực thăng quạt bàn xanh dương, đeo tai nghe |
| Chim sẻ | Ba con trên tàu lượn giấy báo, cánh quạt ống hút |
| Bồ câu | Lái máy bay xốp trắng đầu cánh xanh, có ghế chở phía sau |
| Ngỗng | Lái máy bay thùng các-tông, cổ vươn ra kêu, thùng hàng buộc dây |
| Gấu mèo đầu đàn | Vương miện lon cá ngừ, áo choàng túi ni-lông, ngồi ngai xe tăng làm từ thùng rác và ghế văn phòng, cầm đùi gà |

Quân bay có bóng nhỏ tách xa dưới đất để biết là đang bay (I-737). Trùm có vương miện vẽ sẵn trong hình nên không cần thêm biểu tượng 👑 khi bật hình thử.

## 5. Còn bỏ ngỏ

- Hình hiện là SVG vẽ bằng code để thử bố cục và độ dễ đọc. Hình cuối do hoạ sĩ vẽ hoặc tạo bằng AI (I-738, I-740), giữ cùng tên file.
- Phòng gắn theo số màn trong code. Nếu muốn chọn phòng trong công cụ vẽ bản đồ thì thêm sau.
- Chưa có hình riêng cho ổ trùm ở màn 10: ổ đang dùng hình nhà lớn.
- Chưa có hiệu ứng động (quân đi, đánh, bị hạ); xem I-382, I-383, I-731.
