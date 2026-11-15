# Tài liệu dự án

| File | Nội dung |
|---|---|
| [ideas.md](ideas.md) | Sổ ý tưởng: mọi ý tưởng, kể cả ý tưởng không dùng |
| [decisions.md](decisions.md) | Nhật ký quyết định: chốt gì, vì sao |
| [design-principles.md](design-principles.md) | Thế nào là một game hay: tiêu chí thiết kế (bản nháp, chưa chốt) |
| [brainstorm.html](brainstorm.html) | Bảng brainstorm (mở bằng trình duyệt): mỗi chủ đề thiết kế một phần, chủ đề 01 "Thế nào là 1 game hay?", chủ đề 02 "Con vật nào làm binh chủng nào?", chủ đề 03 "Thế giới của bầy thú vận hành thế nào?", chủ đề 04 "Vì sao bầy thú lên đường?", chủ đề 05 "20 vùng của chuyến đi", chủ đề 06 "Vùng 1: Bí ẩn trong thành phố", chủ đề 07 "Gameplay cho mobile", chủ đề 08 "Sắp xếp và chia phase", chủ đề 09 "Né tránh tính thế nào?", chủ đề 10 "Cứ điểm và tài nguyên", chủ đề 11 "Bố cục màn hình dọc" (ba sơ đồ hình khối), chủ đề 12 "Màn hình lobby" (bốn sơ đồ hình khối), chủ đề 13 "Danh sách và chi tiết binh chủng" (ba sơ đồ hình khối), chủ đề 14 "Binh chủng theo đời thực", chủ đề 15 "Chỉ số của binh lính" (25 gợi ý và một bảng chỉ số) |
| [game-design.md](game-design.md) | Bản thiết kế tổng: hình ảnh, loài, binh chủng, chỉ số, cứ điểm, tài nguyên, màn chơi, giữ chân; mỗi phần ghi rõ ý của ai và làm ở phase nào |
| [gameplay.md](gameplay.md) | Gameplay: vòng lặp một lượt, luật giữ lại từ thể loại, điều chỉnh cho mobile, số liệu bốn quân vùng 1 (bản nháp, chưa chốt; phần số liệu quân đã cũ, bản hiện tại ở units.md) |
| [regions.md](regions.md) | 20 vùng của chuyến đi: số màn, cảnh, loài gia nhập, luật mới của từng vùng (bản nháp, chưa chốt) |
| [reference/README.md](reference/README.md) | Tham khảo hình ảnh từ game gốc: chỉ có link tới trang ảnh chụp và bảng "nên để ý gì khi xem", không chứa file hình |
| [units.md](units.md) | Binh chủng chi tiết: danh sách binh chủng, vũ khí, bảng sát thương vũ khí x lớp giáp, thông số từng quân, cách tính sát thương, di chuyển, khắc chế, item vũ khí, đặc tính con vật cho bộ binh, con vật của 20 vùng (bản nháp, chưa chốt) |
| [chi-so-dot-dau.md](chi-so-dot-dau.md) | Chỉ số đơn vị đợt đầu: phe trong nhà đấu phe ngoài vườn, năm binh chủng (bộ binh, xe jeep, xe tăng, trực thăng, máy bay vận chuyển), công thức sát thương, bảng khắc chế, kết quả mọi cặp đánh, góp ý theo màn |
| [units.html](units.html) | Bản xem bằng trình duyệt của units.md: thẻ cho từng binh chủng, bảng sát thương và bảng khắc chế tô màu, phần "Thử một đòn" để tự tính một đòn đánh, thẻ con vật của 20 vùng. Sinh bằng `node tools/gen-units-html.js`, đừng sửa tay |
| [animals.html](animals.html) | Bản xem bằng trình duyệt của thư mục animals: mỗi loài một thẻ, tìm tên, lọc theo binh chủng và nhóm, tiến độ hình và tiếng. Sinh tự động từ các file md bằng `node tools/gen-animals-html.js`, đừng sửa tay |
| [animals/README.md](animals/README.md) | Con vật: mỗi loài một file (116 loài) gồm phần đầu file cho dev, tính cách, hình ảnh, hoạt ảnh, hiệu ứng, âm thanh; README là quy ước và mục lục theo vùng, _mau.md là file mẫu |
| [roadmap.md](roadmap.md) | Kế hoạch làm game chia mười phase (bản nháp 3, chưa chốt); các bản nháp cũ ở cuối file |

Quy tắc làm việc nằm ở [../CLAUDE.md](../CLAUDE.md).

Script trong thư mục `tools/` ở gốc dự án (chỉ cần Node): `gen-animals-html.js` sinh animals.html từ các file md; `gen-units-html.js` sinh units.html; `gen-units-fauna-md.js` viết lại phần 13 của units.md từ `units-fauna.js` (dữ liệu con vật theo vùng, `units-fauna-section.js` dùng chung cho units.html); `serve-doc.js` mở thư mục doc qua http://localhost:8737 để xem thử.
