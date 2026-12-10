# Quy Chuẩn Thiết Kế — Màn Hình "Bảng Sao" (Nâng Cấp Theo Sao Màn Chơi)

Tài liệu này mô tả đầy đủ bố cục, hệ màu, quy tắc trạng thái, tương tác và tài nguyên SVG để AI dev / lập trình viên triển khai chính xác màn hình **Bảng sao** trong game **Bầy thú** (mobile portrait 375–430px, mở rộng tốt trên tablet/web).

---

## 1. Mục tiêu thiết kế (Vấn đề đã giải quyết so với bản cũ)
1. **Giảm ngợp viền đen**: Không vẽ viền đen `2.5–3px` lên mọi thẻ/nút. Dùng viền kem ấm `#DFD1B8` + bóng đáy mềm `0 2px 0 #E6DAC4`; chỉ giữ viền đậm `#2A1A10` hoặc `#92400E` ở **thẻ nhánh đang chọn** và **nút nâng cấp đang bấm được**.
2. **Bỏ trùng lặp số sao**: Gom số sao hiện có (`Túi ★`) lên duy nhất góc phải thanh tiêu đề, giải phóng không gian cho thẻ **Cấp chỉ huy**.
3. **Thanh tiến độ Cấp chỉ huy có đổ màu thật**: Hiển thị rõ tiến độ `totalStarsEarned / nextLevelStars` bằng gradient vàng `#F59E0B → #FDE047`, huy hiệu dạng khiên vàng nổi, kèm dải thông báo mốc mở khóa kế tiếp và bảng **Lộ trình** bấm mở gọn.
4. **Lưới 4×2 có hình quân cờ thực tế**: Thay 8 nút chữ tràn 2 hàng bằng lưới đều `4 cột × 2 hàng` gắn sprite SVG thật (Kiến, Chó, Mèo, Vẹt, Bồ câu + 3 icon Lương thực, Xăng, Kỹ năng), có bộ đếm bậc `spent/max` và dấu `!` màu cam khi nhánh đó có ô nâng được ngay.
5. **Tách rõ Bậc I (1–5) & Bậc II (6–10)**: Thay 10 vòng tròn mờ gây nhầm lẫn bằng thanh 2 cụm có vạch ngăn `|` ở giữa, kèm chữ chỉ số tăng trực tiếp (`0% → +1% máu`) và trạng thái khóa Bậc II rõ ràng (`Cấp 29 · mở Bậc II`).
6. **Thu gọn nút "Đặt lại bảng" có xác nhận 2 bước**: Đưa xuống thanh phụ gọn phía dưới, bấm lần 1 hiện `Hủy | Hoàn X ★` để tránh bấm nhầm.

---

## 2. Cấu trúc bố cục từ trên xuống (Mobile 375–430px)

1. **Top App Bar (cao ~56px)**:
   - Trái: Tiêu đề `Bầy thú` (`22px`, ExtraBold, `#2A1A10`).
   - Phải: 2 cụm tài nguyên dạng viên nhẹ:
     - Mầm/Lương thực: nền `#FFFDF8`, viền `#E2D5BE`, icon `sprout.svg`, số `tabular-nums`.
     - Sao khả dụng (`availableStars`): nền `#FEF3C7`, viền `2px #D97706`, bóng đáy `0 2px 0 #D97706`, icon `star.svg`.
2. **Segmented Control 3 mục (`Đội nhà | Ngoài vườn | Bảng sao`)**:
   - Rãnh ngoài: `rounded-2xl`, nền `#EDE4D2`, viền `1px #DFD2BC`, padding `4px`.
   - Tab active (`Bảng sao`): nền `#FBBF24`, chữ `#2A1A10`, bóng đáy `0 2px 0 #B45309`, `min-height: 38px`.
   - Tab inactive: chữ `#6E5D4F`, không viền.
3. **Hero Card — Cấp chỉ huy**:
   - Khung `rounded-2xl`, nền `#FFFDF8`, viền `1px #DFD1B8`, bóng `0 3px 0 #E5DAC5`.
   - Phần trên (`padding: 14px`):
     - Trái: Khiên cấp độ `60×60px`, `rounded-2xl`, gradient `#FDE047 → #F59E0B`, viền `2px #B45309`, bóng `0 3px 0 #92400E`, chữ nhỏ `CẤP` + số cấp lớn `24px Black`, đính sao nhỏ góc trên-phải.
     - Phải: Tiêu đề `Cấp chỉ huy` + tỷ số sao `10/12 ★`; thanh tiến độ cao `12px` bo tròn đổ màu vàng; dòng dưới `Còn 2 ★ lên cấp 6` + nút `Lộ trình ⌄` bấm xổ danh sách mốc cấp.
   - Dải chân thẻ: nền `#FEF9E7`, viền trên `1px #F0E7D5`, hiện mốc mở khóa kế tiếp (VD: `Cấp 6 mở: Ô mới: Máu trực thăng`).
4. **Lưới 8 nhánh nâng cấp (`grid-cols-4 gap-1.5`)**:
   - Hàng 1 (Quân bộ/cơ giới): `Bộ binh` (`kien`), `Xe jeep` (`cho`), `Xe tăng` (`meo`), `Trực thăng` (`vet`).
   - Hàng 2 (Không quân & Hậu cần): `Máy bay` (`bo-cau`), `Lương thực`, `Xăng`, `Kỹ năng`.
   - Ô đang chọn: viền `2px #2A1A10`, nền `#FFFBEB`, bóng đáy `0 2px 0 #2A1A10`.
   - Ô thường: viền `1px #E4D8C3`, nền `#FFFDF8`.
   - Bên trong mỗi ô: icon/sprite `32×32px` + nhãn `11px` 1 dòng + bộ đếm `spent/max` (`9px mono`).
   - Nếu `hasAffordableUpgrade === true`: hiện huy hiệu tròn `16×16px` nền `#F59E0B` chữ trắng `!` góc trên-phải.
5. **Danh sách thẻ nâng cấp (3 trạng thái rõ rệt)**:
   - **Trạng thái A — Đã mở & còn nâng được**:
     - Nền `#FFFDF8`, viền `1px #DFD1B8`, bóng `0 2px 0 #E6DAC4`, `padding: 12px`.
     - Trái: Hộp icon `44×44px` (`rounded-xl`) phối màu pastel theo loại chỉ số (Hồng cho Máu, Tím cho Công, Xanh dương cho Thủ, Xanh lá cho Giá/Lương thực, Cam cho Xăng).
     - Giữa: Tên nâng cấp (`13.5px ExtraBold`), dòng chỉ số `<hiện tại> → <bậc kế>` (màu xanh `#15803D` → cam `#B45309`) + `Bậc X/Y`, thanh bậc 2 cụm `[5 đoạn Bậc I] | [5 đoạn Bậc II]` (đoạn đã nâng màu `#F59E0B` ở Bậc I, `#EA580C` ở Bậc II; cụm Bậc II giảm opacity `0.45` khi chưa đủ cấp).
     - Phải: Nút nâng cấp `min-h: 44px; min-w: 74px`:
       - Đủ sao: gradient vàng `#FDE047 → #F59E0B`, viền `2px #92400E`, bóng `0 3px 0 #92400E`, hiển thị `★ <cost>` + chữ `Nâng cấp`, bấm có hiệu ứng lún `translateY(2px)`.
       - Thiếu sao: nền `#F2EADF`, viền `1px #DDD1BC`, chữ `#9A8A78`, hiển thị `★ <cost>` + `Thiếu sao`, disabled.
   - **Trạng thái B — Đã chạm trần Bậc I (VD: Công bộ binh 5/5, chờ cấp 29 mở Bậc II)**:
     - Giữ thẻ sáng, hiện đầy 5 đoạn vàng Bậc I và chỉ số `+5% công`.
     - Bên phải hiển thị khối khóa mềm nền `#F4ECE0`: `🔒 Cấp 29` / `mở Bậc II`.
   - **Trạng thái C — Chưa mở khóa (VD: Thủ bộ binh cấp 12, Giảm giá cấp 14)**:
     - Nền chìm `#F1E8D6` (opacity 85%), viền `1px #E4D9C5`, không bóng đáy để tự động lùi mắt về sau.
     - Hộp icon khóa `#EAE2D2`, mô tả ngắn hiệu ứng (`+1 Thủ mỗi bậc`), bên phải hiện `🔒 Cấp 12` / `để mở khóa`.
6. **Thanh tiện ích phụ (trên Bottom Nav)**:
   - Trái: `Đã phân bổ: ★ <starsSpent>`.
   - Phải: Nút nhỏ gọn `Đặt lại bảng` (`min-h: 36px`, viền mềm `#DFD1B8`). Khi bấm chuyển ngay sang 2 nút `Hủy` và `Hoàn X ★` (màu đỏ `#DC2626`).
7. **Bottom Navigation Bar (4 tab: `Bầy thú | Đi | Nhiệm vụ | Shop`)**:
   - Nền `#FFFDF8`, viền trên `1px #E2D5BE`, tổng chiều cao `~60px` (luôn < 15% màn hình mobile).
   - Tab active (`Bầy thú`): nền vàng kem `#FEF3C7`, icon `#B45309`, nhãn `#2A1A10` ExtraBold.
   - Tab có thông báo (`Nhiệm vụ`): chấm đỏ tròn `#EF4444` số `2` góc trên-phải icon.

---

## 3. Quy tắc tương tác & cảm giác bấm (Game Feel)
- **Phản hồi khi nâng cấp**: Thẻ vừa nâng nháy viền `#D97706` + scale `1.01` trong `300ms` (`cubic-bezier(0.16, 1, 0.3, 1)`), số sao ở góc phải giảm mượt và thanh bậc tô thêm 1 đoạn ngay lập tức.
- **Vùng chạm tối thiểu**: Mọi nút nâng cấp `>= 44×44px`, mọi tab đáy `>= 50px` chiều cao.
- **Chữ số căn đều**: Toàn bộ số sao, cấp độ, phần trăm, `spent/max` dùng `font-variant-numeric: tabular-nums`.
- **Không dùng Emoji hệ điều hành**: Thay toàn bộ `🏠 🌿 ⭐ ❤️ ⚔️ 🔒 🌱` bằng SVG trong thư mục `assets/icons/` và `assets/units/` đi kèm.

---

## 4. Danh sách tệp trong gói Handoff
- `DESIGN_SPEC.md` — Tài liệu quy chuẩn thiết kế đầy đủ.
- `PROMPT_FOR_AI_DEV.md` — Prompt sẵn sàng dán cho AI dev để code ngay.
- `tokens.css` & `tokens.json` — Hệ màu, font, bo góc, bóng đáy và kích thước chạm.
- `data-schema.json` — Cấu trúc dữ liệu 8 nhánh, mốc Cấp chỉ huy và danh sách nâng cấp mẫu.
- `assets/units/*.svg` — 5 hình quân cờ SVG (`bo-binh-kien.svg`, `xe-jeep-cho.svg`, `xe-tang-meo.svg`, `truc-thang-vet.svg`, `may-bay-bo-cau.svg`).
- `assets/icons/*.svg` — 16 icon vector sạch đồng bộ (sao, mầm, tim, kiếm, khiên, xu, lửa xăng, sét, khóa, v.v.).
- `reference/original-before.png` — Ảnh màn hình cũ để AI dev nắm bối cảnh trước khi sửa.
