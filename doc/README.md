# Tài liệu dự án

## Cách sắp xếp (D-043)

- **Thư mục (D-216):** `thiet-ke/` thiết kế game, `art/` hình ảnh, `animals/` từng con vật, `reference/` tham khảo game gốc; sổ sách và cách làm ở thẳng `doc/`. Trang HTML vẫn nằm chung `html/`, tên không đổi.
- **File md trong `doc/` là bản gốc, dùng cho dev.** Mọi nội dung được viết và sửa ở đây; git theo dõi thay đổi trên các file này.
- **Trang HTML trong `doc/html/` là bản để đọc.** Chúng được sinh tự động từ file md, không sửa tay (trừ brainstorm).
- **Trang gốc để đọc là [brainstorm.html](html/brainstorm.html).** Trang nào cũng có thanh liên kết tới mọi trang khác. Mỗi chủ đề brainstorm có link sang trang chi tiết, và mọi mã I-xxx, D-xxx bấm vào là mở đúng dòng trong sổ ý tưởng hay nhật ký quyết định.
- Sửa md xong thì sinh lại HTML:
  - `node tools/gen-doc-html.js`: các trang từ md, và thanh liên kết của brainstorm.
  - `node tools/gen-units-html.js`, sau đó `node tools/gen-animals-html.js`: trang binh chủng và trang con vật. Sửa doc/thiet-ke/chi-so-dot-dau.md thì cũng phải chạy lại gen-animals-html.js, vì thẻ con vật lấy chỉ số từ đó (D-049).
- Xem thử qua máy chủ nhỏ: `node tools/serve-doc.js`, rồi mở http://localhost:8737 (tự vào brainstorm). Mở file HTML bằng cách bấm đúp cũng được.

## File md (bản gốc cho dev)

| File md | Trang để đọc | Nội dung |
|---|---|---|
| [tong-quan.md](tong-quan.md) | [tong-quan.html](html/tong-quan.html) | Tổng quan: đã chốt những gì, muốn tìm gì thì mở trang nào, trang nào đã cũ. Cập nhật mỗi lần chốt |
| [ideas.md](ideas.md) | [ideas.html](html/ideas.html) | Sổ ý tưởng: mọi ý tưởng, kể cả ý tưởng không dùng |
| [decisions.md](decisions.md) | [decisions.html](html/decisions.html) | Nhật ký quyết định: chốt gì, vì sao |
| [design-principles.md](design-principles.md) | [design-principles.html](html/design-principles.html) | Thế nào là một game hay: tiêu chí thiết kế (bản nháp, chưa chốt) |
| [thiet-ke/game-design.md](thiet-ke/game-design.md) | [game-design.html](html/game-design.html) | Bản thiết kế tổng: hình ảnh, loài, binh chủng, chỉ số, cứ điểm, tài nguyên, màn chơi, giữ chân; mỗi ý ghi trạng thái và phase |
| [thiet-ke/gameplay.md](thiet-ke/gameplay.md) | [gameplay.html](html/gameplay.html) | Gameplay: vòng lặp một lượt, luật giữ lại từ thể loại, điều chỉnh cho mobile (bản nháp; phần số liệu quân đã cũ) |
| [thiet-ke/regions.md](thiet-ke/regions.md) | [regions.html](html/regions.html) | 20 vùng của chuyến đi: số màn, cảnh, loài gia nhập, luật mới của từng vùng (bản nháp, chưa chốt) |
| [thiet-ke/vung-1.md](thiet-ke/vung-1.md) | [vung-1.html](html/vung-1.html) | Vùng 1 chi tiết: 10 màn (chuyện, bản đồ, quân hai bên, nhà, lương thực, cách thắng, dạy điều gì) và danh sách đơn vị của vùng |
| [thiet-ke/cong-trinh.md](thiet-ke/cong-trinh.md) | [cong-trinh.html](html/cong-trinh.html) | Công trình: luật chung (qua vùng chỉ đổi hình, D-055), bảng chỉ số từng loại nhà theo thang máu mới, hình theo vùng, loại có thể thêm về sau |
| [thiet-ke/nang-cap.md](thiet-ke/nang-cap.md) | [nang-cap.html](html/nang-cap.html) | Nâng cấp (bản nháp): vòng chơi lại và cày (D-076), huy hiệu và nguyên liệu, cấp binh chủng, địch có cấp theo màn, kỹ năng mang theo ô (khuôn game gốc), ví dụ, cách giữ cày vẫn vui |
| [art/so-do-man-hinh.md](art/so-do-man-hinh.md) | [so-do-man-hinh.html](html/so-do-man-hinh.html) | Sơ đồ màn hình app (bản nháp): đường một lần chơi, cây mọi màn hình tô màu theo phase sẽ làm, sảnh lớn dần theo phase, nguyên tắc chung. Danh sách có dấu `<!--so-do-->` hay `<!--luong-->` được gen-doc-html.js vẽ thành sơ đồ |
| [roadmap.md](roadmap.md) | [roadmap.html](html/roadmap.html) | Kế hoạch làm game chia mười phase (bản nháp 3, chưa chốt); các bản nháp cũ ở cuối file |
| [thiet-ke/units.md](thiet-ke/units.md) | [units.html](html/units.html) | Binh chủng chi tiết: danh sách binh chủng, vũ khí, bảng sát thương, thông số, cách tính sát thương, di chuyển, khắc chế, item vũ khí, đặc tính con vật cho bộ binh, con vật của 20 vùng (bản nháp). units.html có thêm phần "Thử một đòn" để tự tính |
| [thiet-ke/chi-so-dot-dau.md](thiet-ke/chi-so-dot-dau.md) | [chi-so-dot-dau.html](html/chi-so-dot-dau.html) | Chỉ số đơn vị đợt đầu: phe trong nhà đấu phe ngoài vườn, năm binh chủng, công thức sát thương, bảng khắc chế, kết quả mọi cặp đánh, góp ý theo màn |
| [thiet-ke/do-kho.md](thiet-ke/do-kho.md) | [do-kho.html](html/do-kho.html) | Độ khó: tỉ lệ thắng mục tiêu của bản Thường, Khó, Siêu khó và bảng giả lập từng màn; cập nhật bằng npm run do-kho trong game/ (D-186) |
| [thiet-ke/may-danh.md](thiet-ke/may-danh.md) | [may-danh.html](html/may-danh.html) | Máy đánh: một lượt của máy, bảng điểm, độ sợ rủi ro, mức máy, máy khôn (dồn đòn, nhử, rút về) có hình minh hoạ, máy chơi thay người chơi, số đo từng hành vi, chỗ yếu đã biết (D-116, D-187, D-198) |
| [art/thiet-ke-art.md](art/thiet-ke-art.md) | [thiet-ke-art.html](html/thiet-ke-art.html) | Thiết kế art: quy tắc hình chung và bảng màu, giao diện ngoài trận, giao diện trong màn chơi, hình và tư thế của từng đơn vị |
| [art/sa-ban-trong-game.md](art/sa-ban-trong-game.md) | [sa-ban-trong-game.html](html/sa-ban-trong-game.html) | Sa bàn 2.5D thử cho màn 1 đến 4 trên nhánh riêng (không gộp code): ảnh chụp và điều rút ra (D-246) |
| [art/quy-chuan-art.md](art/quy-chuan-art.md) | [quy-chuan-art.html](html/quy-chuan-art.html) | Quy chuẩn art và prompt chuẩn cho công cụ AI (quân, tư thế, nhà, ô địa hình, giao diện); sinh bằng tools/gen-prompt-art.js, hình mẫu ở art-mau/ (tools/gen-art-ref.js) |
| [art/cong-cu-art.md](art/cong-cu-art.md) | [cong-cu-art.html](html/cong-cu-art.html) | Công cụ art: công cụ AI tạo hình và quyền dùng, phần mềm vẽ, chuyển động, kho hình, phông chữ, thuê người vẽ, bản quyền hình AI (tra 2026-12-04) |
| [choi-thu.md](choi-thu.md) | [choi-thu.html](html/choi-thu.html) | Danh sách chơi thử: những gì đã làm xong mà chưa được chủ dự án chơi thử, xếp theo thứ tự nên chơi, có cột ghi kết quả |
| [thiet-ke/can-bang.md](thiet-ke/can-bang.md) | [can-bang.html](html/can-bang.html) | Mục tiêu cân bằng: các câu "phải đúng" về đánh nhau (vòng khắc chế, con nặng con nhẹ, bu đông), kết quả kiểm với chỉ số hiện tại; cập nhật bằng npm run can-bang trong game/ (D-154) |
| [animals/README.md](animals/README.md) | [animals.html](html/animals.html) | Con vật: mỗi loài một file (116 loài) gồm phần đầu file cho dev, tính cách, hình ảnh, hoạt ảnh, hiệu ứng, âm thanh; README là quy ước và mục lục theo vùng, _mau.md là file mẫu |
| [reference/README.md](reference/README.md) | [reference.html](html/reference.html) | Tham khảo hình ảnh từ game gốc: chỉ có link tới trang ảnh chụp, không chứa file hình |
| [tham-khao-mobile.md](tham-khao-mobile.md) | [tham-khao-mobile.html](html/tham-khao-mobile.html) | Tham khảo game mobile: các hướng nâng cấp quân, cách làm địch mạnh dần, cách cho cày mà không cày quá tay (Fire Emblem Heroes, Langrisser Mobile, Arknights, Kingdom Rush, AFK Arena, Epic Seven, Blue Archive) và gợi ý cho game mình |
| [toi-uu-mobile.md](toi-uu-mobile.md) | [toi-uu-mobile.html](html/toi-uu-mobile.html) | Kế hoạch tối ưu để game chạy mát, ít hao pin (số đo hiện tại, việc theo mức ưu tiên, cách đo trên điện thoại thật) và danh sách kiểm tra một game mobile tốt kèm tình trạng hiện tại |
| [art/hinh-anh-vung-1.md](art/hinh-anh-vung-1.md) | [hinh-anh-vung-1.html](html/hinh-anh-vung-1.html) | Hình ảnh vùng 1 (bản đầu): mỗi màn một phòng (sàn, thảm, gầm, đồ đạc, nước, ánh sáng), hình 4 loại nhà và 11 quân; ô địa hình trong game chép bằng tools/gen-o-dia-hinh.js |
| [art/prompt-hinh-quan.md](art/prompt-hinh-quan.md) | [prompt-hinh-quan.html](html/prompt-hinh-quan.html) | Prompt tạo hình quân bằng AI: prompt đầy đủ cho 11 quân (mười loài và trùm vùng 1), câu thay cho các tư thế, bảng nhân vật cả bộ, ô sàn gạch bông và nhà |
| [../CLAUDE.md](../CLAUDE.md) | [quy-tac.html](html/quy-tac.html) | Quy tắc làm việc của dự án |
| [../CHANGELOG.md](../CHANGELOG.md) | [changelog.html](html/changelog.html) | Changelog: những gì đã làm xong và đã chốt, theo ngày |

## Trang HTML không có file md

| Trang | Nội dung |
|---|---|
| [mockup-app.html](html/mockup-app.html) | Mock 26 màn hình của app hoàn chỉnh trong khung điện thoại (bản nháp). Bản gốc viết tay là `doc/art/mockup-app.html`; `node tools/gen-mockup-html.js` (gen-doc-html.js cũng gọi) nhúng hình tạm trong `game/public/art/` vào rồi ghi ra `doc/html/` |
| [mock-su-kien.html](html/mock-su-kien.html) | Mock dải sự kiện: dải màu khi chuyển lượt, quân tới bất ngờ, kết thúc màn, cảnh thắng màn 6 (bản gốc doc/art/mock-su-kien.html, I-863, I-865) |
| [mock-nha-vung-1.html](html/mock-nha-vung-1.html) | Mock hai bộ nhà của `art/Vung_1` (doanh trại đồ chơi, bánh ngọt) trên bàn cờ cỡ điện thoại, bộ doanh trại v3 đã vào game theo D-251 (bản gốc doc/art/mock-nha-vung-1.html, hình tách nền ở doc/art/nha-vung-1/, I-907) |
| [brainstorm.html](html/brainstorm.html) | **Trang gốc.** Bảng brainstorm, viết tay: 15 chủ đề thiết kế, từ "Thế nào là 1 game hay?" tới "Chỉ số của binh lính", có sơ đồ hình khối cho các màn hình |

## Script trong `tools/` (chỉ cần Node)

| Script | Làm gì |
|---|---|
| `gen-doc-html.js` | Sinh các trang trong `doc/html/` từ file md; gắn thanh liên kết vào brainstorm.html; sinh dữ liệu tìm kiếm `search-index.js` từ mọi trang (nên chạy sau cùng) |
| `doc-links.js` | Phần dùng chung: thanh liên kết chia nhóm, nhãn tình trạng từng trang (sửa ở đây khi một trang cũ đi), ô tìm kiếm chung, đổi link md thành link HTML, biến mã I-xxx, D-xxx thành link |
| `gen-units-html.js` | Sinh units.html. Phần 1 đến 12 viết sẵn trong script, phần 13 lấy từ `units-fauna.js` |
| `gen-units-fauna-md.js` | Viết lại phần 13 của units.md từ `units-fauna.js` (`units-fauna-section.js` dùng chung cho units.html) |
| `gen-animals-html.js` | Sinh animals.html từ các file loài |
| `stat-cards.js` | Phần dùng chung: thẻ chỉ số từng loài, lấy số từ bảng thẻ và bảng mức tối đa trong chi-so-dot-dau.md; dùng cho trang chỉ số, brainstorm chủ đề 15 và trang con vật |
| `sim-kien-chuot.js` | Giả lập kiến đấu chuột: một đòn, tay đôi, một chuột gặp nhiều đội kiến, nhiều đội kiến cùng đánh, chiếm nhà. Thử số khác: `node tools/sim-kien-chuot.js chuot.cong=25` (I-463) |
| `sim-loai.js` | Giả lập đánh nhau giữa 10 loài, lấy số thẳng từ bảng thẻ và bảng khắc chế trong chi-so-dot-dau.md: một đòn đầu của mọi cặp, đấu tay đôi, báo chỗ vượt trần. Thử số khác bằng file JSON (D-054) |
| `sim-man-1.js` | Giả lập màn 1 vùng 1: 1 đến 3 đội kiến đánh 1 đội chuột (đứng sàn, nấp nhà nhỏ, còn 10 con), bên nào đánh trước; in tỉ lệ thắng và số đội kiến mất (I-499) |
| `sim-trum-1.js` | Giả lập trùm vùng 1 đứng yên trong ổ: một đòn của từng loài vào trùm, và các đội hình phe mình cần bao nhiêu vòng để hạ trùm, với máu 600 hoặc 750, có hoặc không hồi máu (I-505, I-506) |
| `so-sanh-loai.js` | So sánh lợi thế giữa các loài vùng 1: đấu tay đôi mọi cặp hai phe (ai đánh trước), máu hiệu dụng và sát thương tính theo giá |
| `hieu-qua-game-goc.js` | Cùng phép đo hiệu quả theo giá cho quân game gốc (Advance Wars 2), lấy bảng sát thương ở reference/README.md, để so với game mình |
| `tinh-cap.js` | Tính đường cấp của trang Nâng cấp: nguyên liệu kiếm được qua từng vùng so với nguyên liệu cần để năm binh chủng bằng cấp địch; so bản nháp đầu với bản rải đều 20 vùng (I-538) |
| `tinh-lech-cap.js` | Ước lượng sức mạnh quân mình so với địch khi địch cao hơn vài cấp, có tính kỹ năng mang theo và nhánh thăng hạng (I-547) |
| `tinh-sao.js` | Tính bảng sao của trang Nâng cấp: mỗi vùng ba kiểu người chơi có bao nhiêu sao, cấp mấy, bao giờ nâng đầy bảng ô (I-570) |
| `tinh-xu.js` | Tính nhánh hạt giống (trước gọi là xu) của trang Nâng cấp theo số trong game: hạt giống kiếm được qua từng vùng so với xu cần để năm binh chủng chạm trần, và phải chơi lại bao nhiêu lần, cho ba kiểu người chơi (I-571) |
| `sim-vung-1.js` | Giả lập các trận đụng độ chính của vùng 1 ở ba độ khó và ba mức nâng cấp của người chơi, kèm điều kiện thử cho bản Khó (I-587) |
| `duong-cap-dich.js` | Tính sức mạnh ba kiểu người chơi ở đầu mỗi vùng và đề xuất cấp địch ba độ khó qua 20 vùng (I-607) |
| `gen-hinh-anh-game.js` | Sinh doc/html/hinh-anh-game.html: mọi file hình trong dự án chia 5 nhóm (vật phẩm, đơn vị, khối môi trường, app, khác); chạy lại khi thêm hoặc đổi hình |
| `gen-art-vung-1.js` | Đã thay bằng `gen-o-dia-hinh.js`, chạy sẽ dừng ngay (trước đây sinh hình thử năm loại ô cho 9 phòng) |
| `gen-o-dia-hinh.js` | Chép bộ ô địa hình tự nối của 9 phòng từ media/ vào game/public/art/<phong>/ (D-255) |
| `gen-quan-sa-ban.js` | Chép hình quân mini từ media/ vào game/public/art/saban/ (bản đứng yên và dải khung cử động, D-250, D-261) và trang sa bàn 2.5D |
| `gen-nha-phe.js` | Chép bộ nhà lính ba phe từ media/ vào game/public/art/nha-phe/ (D-265) |
| `gen-bon-tam.js` | Vẽ các mảnh bồn tắm màn 8 (thành, nước, cầu ván, vịt, vòi) vào game/public/art/phong-tam/ (D-258) |
| `gen-game-data.js` | Sinh dữ liệu loài và bảng khắc chế cho game (`game/src/data/units.json`) từ trang Chỉ số đơn vị (D-111) |
| `game/editor.html` | Công cụ vẽ bản đồ (D-114): chạy `npm run dev --prefix game` rồi mở http://localhost:5173/editor.html; lưu vào `game/maps/` |
| `serve-doc.js` | Mở thư mục doc qua http://localhost:8737 để xem thử |
