# Con vật

Mỗi loài một file, theo yêu cầu của chủ dự án (D-036): để sau này dễ dev, và để gắn dần hình ảnh, clip hiệu ứng, âm thanh cho từng loài.

**Trạng thái: nháp, chưa chốt.** Có 116 loài: 6 loài bầy nhà, 103 loài bản địa, 7 loài Bầy Cống. Danh sách lấy từ [units.md](../units.md) phần 13 (con vật theo vùng).

## Nguyên tắc

- **Con vật chỉ là hình ảnh** (D-035). Chỉ số, vũ khí, khắc chế thuộc về binh chủng, nằm ở [units.md](../units.md). File con vật không ghi chỉ số để 116 file không bị lệch số khi chỉnh cân bằng (I-381).
- **Mỗi loài giữ cố định binh chủng của nó ở mọi nơi** (D-037), kể cả sau khi gia nhập bầy. Bầy mình không chọn con vật cho bộ binh trước trận. Loài không có binh chủng bộ binh thì không có đặc tính di chuyển, ví dụ mèo.
- **Tên file là `id` của loài:** tên tiếng Việt bỏ dấu, nối bằng gạch ngang. Ví dụ `bo-cau.md`, `tac-ke-hoa.md`. Riêng "dế" đổi tên thành "dế mèn" (`de-men.md`) để không trùng với "dê" (`de.md`).
- **Thêm loài mới:** chép [_mau.md](_mau.md), đổi tên file, điền nội dung, thêm vào mục lục cuối file này và vào units.md phần 13.
- **Đổi binh chủng của một loài:** sửa cả front matter của loài đó lẫn units.md phần 13. Về sau có script kiểm tra hai chỗ này khớp nhau (I-380).

## Bản xem bằng trình duyệt (I-391)

- [animals.html](../animals.html): mỗi loài một thẻ, có ô tìm tên (gõ có dấu hay không dấu đều được), lọc theo binh chủng và nhóm, tiến độ hoạt ảnh và âm thanh của từng loài.
- Tên loài trong bảng phủ binh chủng bấm vào được: ở units.md thì mở file md của loài, ở units.html thì mở thẻ của loài trong animals.html.
- **Trang này sinh tự động từ các file md, đừng sửa tay.** Sửa file md xong thì chạy lệnh dưới ở thư mục gốc của dự án:

```bash
node tools/gen-animals-html.js
```

- Có chân dung thì thẻ tự hiện hình: đặt file theo tên `media/<id>/<id>-chan-dung-<mô tả>.png` (hoặc jpg, webp) rồi chạy lại lệnh trên.
- Mở bằng cách bấm đúp file animals.html. Muốn xem qua localhost, ví dụ trong khung xem trước của app, thì chạy `node tools/serve-doc.js` rồi mở http://localhost:8737/animals.html.

## Front matter (phần đầu file, cho dev)

Phần nằm giữa hai dòng `---` ở đầu mỗi file. Khoá viết tiếng Anh, không dấu, để code đọc thẳng; sau này script đọc phần này để tạo file cấu hình cho game (I-380).

| Khoá | Nghĩa | Giá trị |
|---|---|---|
| `id` | Mã loài, trùng tên file | Chữ thường không dấu, gạch ngang |
| `name` | Tên hiện trong game | Tiếng Việt có dấu |
| `faction` | Phe | `bay-nha` (bầy nhà, phe mình), `ban-dia` (bản địa của một vùng), `bay-cong` (Bầy Cống, phe địch) |
| `regions` | Các vùng có loài này | Danh sách số vùng |
| `joins_at` | Vào bầy mình khi nào | `0` là có từ đầu game; số vùng là gia nhập sau khi thắng vùng đó; để trống là không gia nhập |
| `roles` | Binh chủng loài này đảm nhận | Mã binh chủng, bảng dưới |
| `reserve_roles` | Binh chủng để dành có thể đảm nhận | Mã binh chủng để dành, bảng dưới |
| `trait` | Đặc tính di chuyển khi làm bộ binh (I-361, đang xét) | Trùng `id` nếu có; để trống nếu chưa có hoặc loài không làm bộ binh (D-037) |
| `status` | Trạng thái file | `nhap` hoặc `da-chot` |

Mã binh chủng:

| Mã | Binh chủng | Mã | Binh chủng |
|---|---|---|---|
| `bo-binh-sung` | Bộ binh súng | `xe-trinh-sat` | Xe trinh sát |
| `bo-binh-sung-may` | Bộ binh súng máy | `xe-tang` | Xe tăng |
| `bo-binh-chong-giap` | Bộ binh chống giáp | `xe-phong-khong` | Xe phòng không |
| `bo-binh-phong-khong` | Bộ binh phòng không | `phao-binh` | Pháo binh |
| `bo-binh-sung-coi` | Bộ binh súng cối | `may-bay` | Máy bay |

Mã binh chủng để dành: `bo-binh-co-gioi`, `thuy-binh`, `truc-thang`, `cong-binh`, `van-tai`.

## Hình ảnh, clip, âm thanh

- Mỗi loài một thư mục `media/<id>/`, ví dụ `media/kien/`. Tạo thư mục khi có file đầu tiên.
- Tên file: `<id>-<loại>-<mô tả>.<đuôi>`. Loại là một trong: `chan-dung`, `the`, `sprite`, `clip`, `am-thanh`, `phac-thao`. Ví dụ `kien-sprite-bo-binh-sung-ban.png`, `meo-clip-xe-tang-bi-diet.mp4`.
- Thêm file xong thì ghi một dòng vào bảng "Hình ảnh và clip đã có" của loài đó, và đổi cột "Trạng thái" trong bảng hoạt ảnh.
- Trạng thái dùng chung: **Chưa có**, **Phác thảo**, **Đang vẽ**, **Xong**, **Dùng chung** (vẽ một lần cho mọi loài).
- Clip và hình nặng làm repo phình to. Khi bắt đầu có nhiều file thì xét dùng Git LFS hoặc để ngoài repo (I-386).

## Khung xe và vũ khí chung (I-378)

Để người chơi nhận ra binh chủng bằng dáng xe và vũ khí chứ không bằng con vật (I-375), mỗi binh chủng có một khung vẽ một lần, dùng chung cho mọi loài. Loài chỉ khác ở con vật ngồi trên, và có thể có đạn riêng (hạt dẻ, trứng, viên phân...).

| Binh chủng | Khung chung | Hiệu ứng chung |
|---|---|---|
| Bộ binh súng | Súng đồ chơi | Đạn nhựa |
| Bộ binh súng máy | Súng bắn nước liên thanh | Tia nước liên tục |
| Bộ binh chống giáp | Ống bazooka làm từ ống nước | Quả đạn bay thẳng, nổ bụp |
| Bộ binh phòng không | Pháo hoa cầm tay | Pháo hoa vút lên |
| Bộ binh súng cối | Ống nhựa bắn hạt đậu | Hạt đậu bay vòng cầu |
| Xe trinh sát | Xe máy đồ chơi gắn súng bắn nước | Tia nước liên tục |
| Xe tăng | Robot hút bụi gắn pháo | Phát pháo, khói |
| Xe phòng không | Xe đẩy gắn giàn pháo hoa chĩa lên trời | Chùm pháo hoa nổ trên trời |
| Pháo binh | Máy bắn đá làm từ cái muỗng và dây thun | Vật bắn bay vòng cầu xa |
| Máy bay | Máy bay đồ chơi bằng xốp | Thả bom (bóng nước, trứng...) |

Bảng này làm cụ thể cột "Hình ảnh trong game" ở units.md phần 4. Hai chỗ đã đổi theo: pháo phòng không trước ghi "gai nhím bắn lên trời", nay là giàn pháo hoa trên xe đẩy, còn gai là đạn riêng của nhím; máy bắn đá trước ghi "bắn hạt dẻ", nay là khung muỗng và dây thun, còn hạt dẻ là đạn riêng của sóc.

## Hoạt ảnh chuẩn (I-382)

Mỗi file loài có bảng hoạt ảnh lấy từ danh sách này, tuỳ loài làm bộ binh, xe hay máy bay.

| Nhóm | Hoạt ảnh |
|---|---|
| Mọi loài | Chân dung, thẻ, hình trên bản đồ (1 đến 3 con đại diện kèm số con) |
| Bộ binh | Đứng yên, đi, bị đánh, né, bị diệt, chiếm nhà; thêm "cầm và bắn" cho từng vũ khí |
| Xe | Ngồi lái, bị đánh, né, bị diệt; thêm "chạy và bắn" cho từng loại xe |
| Máy bay | Lái, thả bom, né, bị bắn rơi |

**Bị diệt không chết thảm (I-383):** bộ binh chạy tán loạn khỏi bản đồ, xe bung bánh và con vật nhảy ra chạy mất, máy bay rơi và con vật bung dù. Giữ đúng giọng hơi bựa (D-013) và hợp mọi lứa tuổi.

## Câu hỏi còn mở

- **Bầy có nhiều loài cùng làm một binh chủng bộ binh thì loài nào ra trận (I-387)?** Ví dụ kiến và chim sẻ cùng là bộ binh súng. Đề xuất: màn chơi quyết định, ghi trong cấu hình của màn; người chơi không chọn (D-037).
- **Vẹt và hamster có phải bầy khởi đầu không?** File của hai loài ghi "bầy khởi đầu, có trong bầy từ đầu game". Bảng phủ binh chủng thì không in đậm hai loài này, vì vùng 1 chỉ dùng bốn binh chủng của prototype (súng máy, súng cối, pháo binh mở sau, I-339). Cần thống nhất một cách ghi.
- **Rùa:** đã đổi sang bộ binh chống giáp và xe tăng để khớp ví dụ "rùa làm bộ binh" của chủ dự án (I-384).

## Mục lục theo vùng

| Vùng | Loài |
|---|---|
| 1 · Bí ẩn trong khu phố | [Kiến](kien.md), [Vẹt](vet.md), [Chó](cho.md), [Hamster](hamster.md), [Mèo](meo.md), [Bồ câu](bo-cau.md) |
| 2 · Công viên và hồ | [Cào cào](cao-cao.md), [Bọ ngựa](bo-ngua.md), [Ngỗng](ngong.md), [Sóc](soc.md), [Thỏ](tho.md), [Vịt](vit.md) |
| 3 · Chợ và bến xe | [Chim sẻ](chim-se.md), [Chim sáo](chim-sao.md), [Ngan](ngan.md), [Gà](ga.md), [Dê](de.md), [Lợn](lon.md) |
| 4 · Vườn nhà ngoại ô | [Sâu](sau.md), [Ong mật](ong-mat.md), [Cóc](coc.md), [Thạch sùng](thach-sung.md), [Ốc sên](oc-sen.md), [Bọ xít](bo-xit.md) |
| 5 · Đồng lúa | [Đỉa](dia.md), [Ếch](ech.md), [Trâu](trau.md), [Ốc bươu](oc-buou.md), [Lươn](luon.md), [Chuồn chuồn](chuon-chuon.md) |
| 6 · Bờ sông | [Hến](hen.md), [Tôm càng](tom-cang.md), [Bói cá](boi-ca.md), [Rái cá](rai-ca.md), [Hải ly](hai-ly.md), [Cò](co.md) |
| 7 · Miệt vườn cây trái | [Ve sầu](ve-sau.md), [Nhện](nhen.md), [Kỳ đà](ky-da.md), [Chào mào](chao-mao.md), [Cầy hương](cay-huong.md), [Dơi](doi.md) |
| 8 · Đồi chè | [Rầy](ray.md), [Nhím](nhim.md), [Lợn rừng](lon-rung.md), [Chồn hôi](chon-hoi.md), [Mèo rừng](meo-rung.md), [Họa mi](hoa-mi.md) |
| 9 · Rừng tre | [Mối](moi.md), [Tắc kè hoa](tac-ke-hoa.md), [Dúi](dui.md), [Cheo cheo](cheo-cheo.md), [Tê tê](te-te.md), [Gõ kiến](go-kien.md) |
| 10 · Rừng già | [Bọ que](bo-que.md), [Vượn](vuon.md), [Mỏ sừng](mo-sung.md), [Khỉ](khi.md), [Mang](mang.md), [Gấu](gau.md), [Cú](cu.md) |
| 11 · Hang đá | [Dế mèn](de-men.md), [Bọ cạp](bo-cap.md), [Kỳ nhông](ky-nhong.md), [Rết](ret.md), [Chuột chũi](chuot-chui.md), [Đom đóm](dom-dom.md) |
| 12 · Rừng ngập mặn | [Ba khía](ba-khia.md), [Cua](cua.md), [Bói cá](boi-ca.md), [Còng](cong.md), [Cá sấu](ca-sau.md), [Tôm tít](tom-tit.md), [Diệc](diec.md) |
| 13 · Bờ biển | [Ốc mượn hồn](oc-muon-hon.md), [Bạch tuộc](bach-tuoc.md), [Nhím biển](nhim-bien.md), [Còng](cong.md), [Rùa](rua.md), [Hải âu](hai-au.md) |
| 14 · Quần đảo | [Chim yến](chim-yen.md), [Cua dừa](cua-dua.md), [Chim điên](chim-dien.md), [Thằn lằn](than-lan.md), [Tôm hùm](tom-hum.md), [Cá heo](ca-heo.md), [Bồ nông](bo-nong.md) |
| 15 · Thảo nguyên | [Chó đồng cỏ](cho-dong-co.md), [Tê giác](te-giac.md), [Hươu cao cổ](huou-cao-co.md), [Đà điểu](da-dieu.md), [Ngựa](ngua.md), [Voi](voi.md), [Sếu](seu.md) |
| 16 · Đồi cát | [Châu chấu sa mạc](chau-chau-sa-mac.md), [Bọ hung](bo-hung.md), [Bọ cạp](bo-cap.md), [Kỳ nhông gai](ky-nhong-gai.md), [Cáo sa mạc](cao-sa-mac.md), [Lạc đà](lac-da.md), [Kền kền](ken-ken.md) |
| 17 · Đèo núi | [Nhạn](nhan.md), [Ong đá](ong-da.md), [Dê núi](de-nui.md), [Voọc](vooc.md), [Lửng](lung.md), [Diều hâu](dieu-hau.md) |
| 18 · Núi tuyết | [Chim cánh cụt](chim-canh-cut.md), [Sói](soi.md), [Cáo tuyết](cao-tuyet.md), [Bò Tây Tạng](bo-tay-tang.md), [Ngỗng trời](ngong-troi.md) |
| 19 · Bãi rác lớn | [Gián](gian.md), [Rắn](ran.md), [Ruồi](ruoi.md), [Chuột cống](chuot-cong.md), [Gấu mèo](gau-meo.md), [Muỗi](muoi.md), [Quạ](qua.md) |
| 20 · Trung tâm thành phố | [Gián](gian.md), [Rắn](ran.md), [Ruồi](ruoi.md), [Chuột cống](chuot-cong.md), [Gấu mèo](gau-meo.md), [Muỗi](muoi.md) |
