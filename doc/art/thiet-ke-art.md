# Thiết kế hình ảnh (art)

Sổ thiết kế phần hình của game, chia ba phần: giao diện ngoài trận, giao diện trong màn chơi, và từng đơn vị. Lập ngày 2026-12-04. Hướng chung đã chốt ở D-190: **thế giới tí hon nhìn từ tầm con kiến**.

Cách đọc cột tình trạng: `đã làm` là đang có trong game; `đề xuất` là chưa làm, chưa chốt.

Trang liên quan: [Hình ảnh vùng 1](hinh-anh-vung-1.md) (phòng, sàn, đồ đạc, nhà), [Quy chuẩn art](quy-chuan-art.md) (prompt chuẩn để tạo hình bằng AI), [Sơ đồ màn hình](so-do-man-hinh.md), [Mock màn hình](../html/mockup-app.html), [Con vật](../animals/README.md) (tính cách từng loài).

## 0. Quy tắc chung cho mọi hình

1. **Đọc được trước, đẹp sau** (I-722). Nhìn một ô cỡ ngón tay phải biết: quân phe nào, con gì, còn bao nhiêu, đã đi chưa. Cách kiểm: chụp màn hình, chuyển đen trắng, nheo mắt.
2. **Thế giới tí hon** (I-723). Mọi thứ là đồ thật trong nhà nhìn từ tầm con kiến. Cái buồn cười đến từ tỉ lệ.
3. **Nhãn dán** (I-725, I-726). Hình phẳng, nét viền đậm, viền trắng dày quanh nhân vật.
4. **Không chỉ dựa vào màu** (I-727, I-629). Trong nhà: đế **tròn** xanh dương, đồ mới bóng. Ngoài vườn: đế **vuông** xanh lá, đồ chắp vá băng keo, dây thun.
5. **Nền nhạt, quân đậm.** Sàn và đồ vật nền không được tranh mắt với quân.
6. **Vui, không đau.** Bị hạ thì chạy tán loạn hoặc mờ đi, không máu me (I-383).
7. **Tiết kiệm pin** (D-115). Không có hoạt ảnh chạy mãi. Mỗi cử động có điểm dừng: quân trên sa bàn thở và quay cánh quạt (D-261) nhưng thôi sau 30 giây không ai chạm.

### Bảng màu đang dùng

| Việc | Mã màu |
|---|---|
| Phe Trong nhà / ô nhà của phe | `#3d7be0` / `#b9d1f5` |
| Phe Ngoài vườn / ô nhà của phe | `#4f9d47` / `#bfe3b9` |
| Máu còn nhiều (trên một nửa) | `#3fb950` |
| Máu vừa (trên một phần tư) | `#d29922` |
| Máu ít, phần máu sẽ mất | `#f85149` |
| Ô đi tới được | `#2f81f7` mờ |
| Quân đang chọn / quân máy đang điều khiển | `#ffd33d` / `#ff9800` |
| Địch đánh được ngay / đánh được sau khi đi | `#ff3b30` / `#ff9800` |
| Vùng nguy hiểm của địch | `#d1242f`, đậm dần theo số quân với tới |
| Khung và nền trong trận | `#1f2328`, `#2b3138`, nút `#30363d` |
| Nút hành động chính | `#238636` (trận), `#2ea043` (sảnh) |
| Chữ sáng / lương thực | `#e6edf3` / `#ffe08a` |
| Thẻ ở sảnh | `#fffaf0` (kem) |

### Khung màn hình và chữ

- Khung thiết kế rộng **720**, cao từ 1200 đến 1800 theo máy. Một ô bản đồ là **88**, lúc vào trận hiện khoảng 48 điểm trên điện thoại, chụm được từ 34 đến 72.
- Phông hệ thống (Segoe UI, Roboto, Noto Sans); biểu tượng dùng phông emoji của máy. Chữ nhỏ nhất trong khung thiết kế nên từ 22 trở lên.
- Nút chính nằm ở một phần ba dưới, trong tầm ngón cái (I-299).

## 1. Giao diện ngoài trận (các phần của app)

### 1.1. Các màn hình

| Màn hình | Hình ảnh cần có | Tình trạng |
|---|---|---|
| Màn tải | Hàng kiến khiêng hạt cơm làm thanh tải (I-821), tên game ghép bằng nắp chai (I-822) | đề xuất |
| Mở game lần đầu | Cảnh hạ máy từ tầm người xuống tầm con kiến (I-748), chạm là bỏ qua | đề xuất |
| Sảnh | Nền là phòng của màn sắp chơi; tên game; thẻ màn; sa bàn thu nhỏ của màn (D-262); nút to kiểu kẹo (D-191) | đã làm |
| Bảng trước trận | Bảng trượt lên: hình nhỏ bản đồ, thắng khi, thua khi, chọn độ khó, địch đang chờ, nút Vào trận (D-212) | đã làm |
| Chọn màn | Tab ba độ khó, 10 màn hai cột, sao, dấu ⏸ cho ván dở | đã làm |
| Cài đặt | Bảng nổi: hình thử, chơi với máy | đã làm |
| Bảng thắng, thua | Hiện là chữ trên nền tối; cần tranh con vật ăn mừng hoặc tiu nghỉu, sao bay vào ô (I-825) | đề xuất |
| Bầy thú, chi tiết loài | Lưới thẻ ba cột, thẻ khoá; chân dung từng loài | đề xuất |
| Bảng sao, nâng cấp | Hạt giống, sao, thanh cấp | đề xuất |
| Nhiệm vụ, shop, quà, thể lực | Chỉ vẽ khi có nội dung thật (I-781) | đề xuất |
| Các vùng, đường màn | Slideshow vùng, đường chấm màn mang ô sàn từng phòng (I-833) | đề xuất |

Bố cục từng màn hình đã vẽ thử trong [Mock màn hình](../html/mockup-app.html).

### 1.2. Thành phần dùng lại

| Thành phần | Hình dạng | Dùng ở | Tình trạng |
|---|---|---|---|
| Nút chính | Viên kẹo bo tròn lớn, viền trắng, mép dưới đậm | Sảnh, bảng trước trận | đã làm |
| Nút phụ | Bo tròn, nền tối, viền trắng | Sảnh | đã làm |
| Thẻ | Nền kem, viền trắng, đổ bóng nhẹ | Thẻ màn ở sảnh | đã làm |
| Nhãn viên thuốc | Nền tối mờ, chữ trắng | Dòng vùng, tổng sao, số nhà trên sa bàn nhỏ | đã làm |
| Bảng trượt | Trượt từ dưới lên, có vạch nắm | Bảng trước trận | đã làm |
| Sao | Vàng là đã có, viền rỗng là chưa (D-184) | Chọn màn, sảnh | đã làm |
| Bộ biểu tượng riêng | Vẽ thay emoji: lương thực, xăng, khoá, cài đặt, quà | Mọi nơi | đề xuất |

### 1.3. Hướng nâng cấp giao diện

- Giao diện làm từ đồ trong nhà (I-733): bảng là giấy note dán tủ lạnh, nút là nắp chai, lương thực là bánh quy, xăng là can nhựa nhỏ.
- **Đã đồng bộ ngoài trận và trong trận (D-242, D-243):** cả Sảnh lẫn thanh trên, khay điều khiển dưới và mọi bảng nổi trong màn chơi (`Menu ⋯`, `Gọi quân`, `Kỹ năng`, `Luật màn`, `Thông tin ô`, `Kết quả trận`) đều dùng chung nền giấy kem ấm (`#f7ecd3` / `#fffaf0`), viền mực nâu (`#2a1a10`) và nút kẹo nổi khối (I-844).
- **Hướng sa bàn 2.5D cho bàn cờ (D-245, I-902, I-905):** mặt bàn nghiêng **50%** có phối cảnh trong khung gỗ; sông, thảm, cầu tự nối ô; tủ, nhà, gầm, cây là khối có chiều cao và bóng đổ; mũi tên đường đi đỏ và con trỏ 4 góc. Giữ bối cảnh 10 phòng. Bản mẫu xem ở [Sa bàn 2.5D](../html/sa-ban-2-5d.html). Trong game đã có độ nghiêng (D-253) xéo sang một bên (D-260), lề gạch (D-259), khung gỗ (D-254), địa hình tự nối (D-255) và bồn tắm màn 8 (D-258); khối 3D, mũi tên đường đi chưa làm. Bản thử màn 1 đến 4 (không gộp code, D-246): [Sa bàn thử màn 1 đến 4](sa-ban-trong-game.md).
- **Cách bày đang dùng trong trận (D-263):** nhìn chính giữa, ô gần như vuông; sàn là một màu trơn cho mỗi phòng (bảng `FLOOR_COLOR` trong `game/src/scene/art.ts`) có ô so le và đường kẻ; nhà gần gọn trong một ô; quân đủ máu không đeo số và thanh máu.
- **Nhà đang thử (D-265):** bộ lính ba phe trong `game/public/art/nha-phe/<chủ>/`, màu chủ vẽ trên hình, ô nhà có chủ tô thêm màu phe.

## 2. Giao diện trong màn chơi

### 2.1. Bố cục (từ trên xuống)

```
┌──────────────────────────────────┐
│ ▌Lượt của ... 📜      🌾 5.000 ⋯ │  thanh trên (cao 112)
│ ▌Còn N lượt             ⛽ 40/99 │
├──────────────────────────────────┤
│                                  │
│      Bản đồ, rộng 8 ô            │  kéo để cuộn, chụm để phóng
│                                  │
├──────────────────────────────────┤
│ Một câu hướng dẫn, tối đa 3 dòng │  khung thông tin (108)
├──────────────────────────────────┤
│ ↶ Hoàn tác │ ⚠ │ Kết thúc lượt ▶ │  hàng nút (96)
└──────────────────────────────────┘
```

Nguyên tắc: **bàn cờ là nhân vật chính**. Thông tin nào đọc được ngay trên bàn cờ thì không viết thành chữ (D-210, D-211).

### 2.2. Trên bàn cờ

| Thành phần | Cách vẽ | Tình trạng |
|---|---|---|
| Ô địa hình | Hình theo phòng của màn, khe giữa các ô thành đường kẻ | đã làm |
| Nhà | Đồ trong nhà; cờ que kem màu phe và viền ô cho nhà đã có chủ (I-730) | đã làm |
| Nhà đang bị chiếm | Thanh cam ở đáy ô | đã làm |
| Quân | Đế màu phe (tròn hoặc vuông), hình nhãn dán đứng trên, thanh máu mỏng, số con ở góc dưới phải | đã làm |
| Quân đứng trên nhà | Thu nhỏ, lệch xuống dưới trái để vẫn thấy nóc và cờ (I-739) | đã làm |
| Quân đã đi | Mờ nhẹ, chữ "zz" ngủ gật (I-728) | đã làm |
| Máy bay đang chở | Huy hiệu quân được chở ở góc trên trái | đã làm |
| Chọn quân | Khung vàng, ô đi được tô xanh | đã làm |
| Địch đánh được | Viền đỏ và ⚔ (đánh ngay), viền cam và ⚔ (đi rồi đánh) | đã làm |
| Vùng nguy hiểm | Tô đỏ, đậm dần (nút ⚠) | đã làm |
| Sương mù, mất điện | Phủ tối; màn mất điện có quầng đèn pin quanh quân mình (I-729) | đã làm |
| Bóng đổ theo độ cao | Quân bay có bóng tách xa, quân đứng trên bàn ghế bóng dài hơn (I-737) | đề xuất |
| Bàn tay nhắc, bàn tay dắt | 👆 nhún lên xuống; nên thay bằng bàn tay vẽ riêng | đã làm (dạng emoji) |

### 2.3. Bảng nổi

| Bảng | Nội dung | Tình trạng |
|---|---|---|
| Gọi quân | Thẻ loài, giá; thẻ không đủ tiền mờ đi và ghi thiếu gì (I-823) | đã làm, phần ghi thiếu gì là đề xuất |
| Thông tin quân và ô | Giữ 1 giây thì hiện (D-142) | đã làm |
| Luật màn | Thắng khi, thua khi (D-192) | đã làm |
| Menu ⋯ | Mọc từ dưới lên, gần ngón cái | đã làm |
| Bản đồ thu nhỏ | Kéo tới bốn góc được | đã làm |
| Chuyền máy | Che bản đồ khi đổi lượt chơi hai người | đã làm |
| Thắng, thua | Xem mục 1.1 | đã làm bản gọn |

### 2.4. Chuyển động

| Chuyển động | Thời gian | Tình trạng |
|---|---|---|
| Quân đi | 0,09 giây mỗi ô, tối đa 0,6 giây (I-668) | đã làm |
| Quân mới vào trận đi từ mép bản đồ | 0,17 giây mỗi ô, tối đa 1,8 giây (D-161) | đã làm |
| Dự báo đòn | Thanh máu to, phần sẽ mất nháy đỏ xanh 6 nhịp rồi đứng yên (D-210) | đã làm |
| Sau đòn | Phần vừa mất đứng 0,25 giây rồi tụt trong 0,55 giây; né thì chữ "né!" bay lên; bị hạ thì bóng mờ dần (D-211) | đã làm |
| Nhắc quân chưa đi | Bàn tay chọc 3 lần rồi đứng yên (D-203) | đã làm |
| Đánh nhau | Khung truyện tranh hai ô, chữ "BÙM", "CHÍU", "ỐI" (I-731) | đề xuất |
| Cờ đổi chủ | Rút cờ cũ, cắm cờ mới (I-730) | đề xuất |
| Cử động khi đứng yên | Chỉ cho quân đang chọn (I-736) | đề xuất |

## 3. Art từng đơn vị

> **Trên sa bàn (D-250):** quân vẽ bằng bộ hình mini trong `game/public/art/saban/` (chép từ `media/sa-ban-11-loai-svg-128px/` bằng `node tools/gen-quan-sa-ban.js`). Quân cử động tại chỗ bằng dải 32 khung mỗi loài chụp từ cử động của hình gốc (D-261). Phần dưới đây tả hình lớn, dùng ở sảnh, bảng gọi quân, dải sự kiện.

### 3.1. Khuôn chung

| Mục | Quy định |
|---|---|
| File hiện nay | SVG khung 128 x 128, trong `game/public/art/`, tên file là mã loài. Thay file cùng tên là game dùng hình mới |
| Hình từ hoạ sĩ hoặc AI | Nền trong suốt, vẽ ở 256 x 256 trở lên (dùng PNG thì phải sửa thêm danh sách hình trong code) |
| Trong hình **không** vẽ | Đế màu phe, thanh máu, số con, nền cảnh. Game tự vẽ |
| Viền | Viền tối trong, viền trắng nhãn dán ngoài |
| Góc nhìn | 3/4 từ trên xuống, mặt quay ra để thấy biểu cảm |
| Cỡ khi chơi | Khoảng 45 điểm trên điện thoại; đứng trên nhà còn nhỏ hơn. Chi tiết nhỏ hơn một phần mười hình sẽ biến mất |
| Số con trong hình | Quân đông (kiến, chim sẻ) vẽ 3 con; còn lại 1 con (I-226) |
| Màu phe | Phải có ở đồ lớn (xe, mũ, khăn): Trong nhà xanh dương, Ngoài vườn xanh lá |

### 3.2. Bộ tư thế

| Tư thế | Ai cần | Cách làm đề xuất (I-845) |
|---|---|---|
| Đứng | Mọi quân | Vẽ |
| Đánh | Mọi quân đánh được | Vẽ |
| Ngủ gật (đã đi) | Mọi quân | Vẽ |
| Đi | Mọi quân đi được | Nhún nghiêng bằng code |
| Bị đánh, né | Mọi quân | Rung, nhảy lệch bằng code |
| Bị hạ | Mọi quân | Vẽ sau; trước mắt mờ dần như hiện nay |
| Chiếm nhà | Chỉ bộ binh (kiến, chuột) | Vẽ sau: cắm cờ |
| Chân dung | Mọi quân | Khi làm tab Bầy thú |

Hiện game chỉ có hình **đứng** cho cả 11 quân. Ba tư thế vẽ trước là đứng, đánh, ngủ gật: 11 quân thì thêm khoảng 20 hình, ít mà đổi cảm giác nhiều.

### 3.3. Nhận nhau từ xa

| Binh chủng | Trong nhà | Ngoài vườn | Dấu hiệu binh chủng |
|---|---|---|---|
| Bộ binh | Kiến | Chuột | Con vật đứng bằng chân, không xe |
| Xe jeep | Chó | Sóc | Xe hai bánh nhỏ, thấp |
| Xe tăng | Mèo | Gấu mèo | Khối thấp, bè, có nòng pháo |
| Trực thăng | Vẹt nhỏ | Chim sẻ | Có cánh quạt, bóng dưới đất |
| Máy bay vận chuyển | Bồ câu | Ngỗng | Cánh dang ngang, có chỗ chở phía sau, không súng |

Hai con cùng một hàng phải khác nhau rõ về dáng, vì cùng binh chủng nhưng khác phe.

### 3.4. Từng đơn vị

Số liệu (số con, bước, giá) lấy từ game ngày 2026-12-04, để hoạ sĩ biết con nào đông, nhanh, đắt. Đắt thì nên trông "oai" hơn.

| Hình | Quân | Đội | Nhân dạng cố định | Tính cách để vẽ biểu cảm | Tư thế đánh (đề xuất) | Ngủ gật (đề xuất) |
|---|---|---|---|---|---|---|
| ![Kiến](../../game/public/art/kien.svg) | **Kiến** `kien` · Trong nhà · bộ binh | 30 con · 4 bước · 1.000 | Ba con xếp hàng, kiến nâu đỏ sẫm, mắt trắng to; mũ nắp chai xanh, ba lô nhỏ, súng đồ chơi đầu cam | Chăm chỉ, kỷ luật, lúc nào cũng đói | Cả hàng cùng giơ súng, hô "một, hai" | Ngủ dựa lưng vào nhau |
| ![Chuột](../../game/public/art/chuot-cong.svg) | **Chuột** `chuot-cong` · Ngoài vườn · bộ binh | 20 con · 5 bước · 2.000 | Lông xám đậm, tai tròn lòng hồng, đuôi hồng dài; mũ lon móp cắm lá, khăn xanh lá, ná cao su | Ranh mãnh, cười nhếch mép | Kéo căng ná, nheo một mắt | Ôm đuôi làm gối |
| ![Chó](../../game/public/art/cho.svg) | **Chó** `cho` · Trong nhà · xe jeep | 4 con · 6 bước · 4.000 | Chó vàng nâu, mõm ngực trắng, tai cụp; kính bảo hộ trên trán, khăn xanh dương; xe máy đồ chơi xanh, súng bắn nước | Trung thành, nóng tính, thấy gì lạ là sủa | Chồm tới sủa, súng nước phun | Gục mõm lên ghi đông, lưỡi thè |
| ![Sóc](../../game/public/art/soc.svg) | **Sóc** `soc` · Ngoài vườn · xe jeep | 6 con · 9 bước · 3.000 | Cam nâu, đuôi xù to, má phồng; khăn xanh lá; scooter xanh lá bạc màu dán băng keo, giỏ hạt dẻ | Nhanh nhảu, hay quên | Ném hạt dẻ, đuôi dựng đứng | Trùm đuôi lên đầu |
| ![Mèo](../../game/public/art/meo.svg) | **Mèo** `meo` · Trong nhà · xe tăng | 4 con · 5 bước · 5.000 | Mướp cam, mắt xanh lim dim, không mũ, vòng cổ chuông; nằm trên robot hút bụi xanh gắn pháo, tay cầm game | Kiêu, lười | Bấm tay cầm, pháo khạc, mắt vẫn lim dim | Cuộn tròn trên robot |
| ![Gấu mèo](../../game/public/art/gau-meo.svg) | **Gấu mèo** `gau-meo` · Ngoài vườn · xe tăng | 4 con · 4 bước · 6.000 | Mặt nạ đen, đuôi khoanh; kính hàn trên trán, khăn lá, cờ lê; xe tăng thùng rác, xích dây thun, pháo lõi giấy | Khéo tay, mê lục rác | Hạ kính hàn xuống, nòng giật lùi | Chui nửa người vào thùng |
| ![Vẹt nhỏ](../../game/public/art/vet.svg) | **Vẹt nhỏ** `vet` · Trong nhà · trực thăng | 3 con · 5 bước · 7.000 | Xanh lá, mặt vàng, mỏ cong; tai nghe phi công xanh; trực thăng quạt bàn xanh | Lắm mồm, nhại lệnh | Há mỏ hô "Rõ!", súng dưới mũi khạc | Đầu rúc cánh, quạt ngừng |
| ![Chim sẻ](../../game/public/art/chim-se.svg) | **Chim sẻ** `chim-se` · Ngoài vườn · trực thăng | 10 con · 8 bước · 4.000 | Ba con nâu nhỏ, má trắng, khăn xanh lá; tàu lượn giấy báo, cánh quạt ống hút | Ồn ào, tranh ăn | Cả ba chúi xuống cùng lúc | Ba con chen một chỗ ngủ |
| ![Bồ câu](../../game/public/art/bo-cau.svg) | **Bồ câu** `bo-cau` · Trong nhà · máy bay vận chuyển | 2 con · 9 bước · 3.000 | Xám tròn, cổ ánh tím; kính phi công, không mũ, khăn xanh; máy bay xốp trắng đầu cánh xanh, ghế chở phía sau | Tò mò, mê tin đồn | Không đánh: tư thế thả quân, vẫy cánh | Kéo kính xuống che mắt |
| ![Ngỗng](../../game/public/art/ngong.svg) | **Ngỗng** `ngong` · Ngoài vườn · máy bay vận chuyển | 2 con · 6 bước · 5.000 | Trắng, mỏ chân cam, mày cau; khăn xanh lá; máy bay thùng các-tông, cánh quạt nắp chai | Hung dữ, không sợ ai | Không đánh: tư thế thả quân, vươn cổ quát | Cổ cuộn tròn lên lưng |
| ![Gấu mèo đầu đàn](../../game/public/art/gau-meo-dau-dan.svg) | **Gấu mèo đầu đàn** `gau-meo-dau-dan` · trùm vùng 1 | 3 con · đứng yên · không gọi được | Gấu mèo to béo; vương miện lon cá ngừ, áo choàng ni-lông, ngai xe tăng thùng rác, đùi gà | Ông chủ ổ rác, khoái chí | Vung đùi gà, cả ngai rung | Ngáy, vương miện tụt che mắt |

### 3.5. Bản chuẩn nhân dạng (D-214)

**Hình đang có trong game là bản chuẩn** về hình dáng, màu và đồ đeo của từng con. Đặt hoạ sĩ hoặc tạo hình mới thì vẽ theo hình trong game và bảng ở mục 3.4. [Hồ sơ con vật](../animals/README.md) giữ phần tính cách, tiếng kêu, hoạt ảnh; dòng "Nét nhận diện" của kiến, chuột, chó, mèo, vẹt nhỏ, bồ câu đã sửa theo hình ngày 2026-12-04.

Đổi nhân dạng một con thì đổi hình trong game trước, rồi sửa bảng 3.4 và hồ sơ.

## 4. Việc nên làm tiếp, theo thứ tự

1. **Bộ biểu tượng riêng và bàn tay vẽ riêng**, thay emoji, vì emoji mỗi máy một kiểu.
2. **Tư thế đánh và ngủ gật** cho kiến và chuột trước (hai con gặp đầu tiên), chơi thử rồi mới làm tiếp.
3. **Bảng thắng, thua có tranh**: khoảnh khắc đáng thưởng nhất mà hiện chỉ có chữ.
4. **Đưa chất của sảnh vào trong trận** (nút, bảng nổi).

Chưa có phần âm thanh trong sổ này; tiếng của từng loài nằm ở hồ sơ con vật.
