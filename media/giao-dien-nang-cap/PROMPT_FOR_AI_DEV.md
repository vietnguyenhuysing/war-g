# Prompt giao việc cho AI Dev (Dán trực tiếp vào Cursor / Claude / Gemini)

Hãy thiết kế lại màn hình **Bảng sao (nâng cấp theo sao màn chơi)** trong mục **Bầy thú** của game theo đúng bộ quy chuẩn trong thư mục handoff đi kèm (`DESIGN_SPEC.md`, `tokens.css`, `data-schema.json`, `assets/units/*.svg`, `assets/icons/*.svg`).

## Yêu cầu bắt buộc về giao diện & UX:
1. **Giữ đúng logic game hiện tại** (số sao kiếm được, Cấp chỉ huy, 8 nhánh nâng cấp, Bậc I 1–5 và Bậc II 6–10 mở theo Cấp chỉ huy, nút đặt lại bảng hoàn sao), **chỉ nâng cấp giao diện và trải nghiệm chạm**.
2. **Thay viền đen dày lặp lại bằng hệ bề mặt kem ấm có phân tầng**:
   - Nền chính `#FAF4E6`, thẻ mở khóa `#FFFDF8` với viền mềm `#DFD1B8` + bóng đáy `0 2px 0 #E6DAC4`.
   - Thẻ chưa mở khóa dùng nền chìm `#F1E8D6` không bóng đáy để tự tách lớp.
   - Chỉ giữ viền đậm `#2A1A10` / `#92400E` cho **nhánh đang chọn** và **nút nâng cấp đủ sao**.
3. **Gom số sao khả dụng lên duy nhất góc phải Top Bar** (bỏ dòng `Túi ★` bị trùng trong thẻ Cấp chỉ huy).
4. **Nâng cấp thẻ Cấp chỉ huy**:
   - Huy hiệu cấp dạng khiên vàng `60×60px` có chữ `CẤP` + số lớn + sao nhỏ góc trên-phải.
   - Thanh tiến độ ngang có **đổ màu gradient vàng thật** (`#F59E0B → #FDE047`) theo tỷ lệ sao tới cấp kế tiếp.
   - Dải chân thẻ màu `#FEF9E7` làm nổi bật mốc mở khóa tiếp theo + nút `Lộ trình` bấm mở danh sách các mốc cấp.
5. **Đổi 8 nút chữ rời rạc thành lưới 4×2 trực quan**:
   - Gắn 5 sprite SVG thật trong `assets/units/` cho `Bộ binh`, `Xe jeep`, `Xe tăng`, `Trực thăng`, `Máy bay` và 3 icon trong `assets/icons/` cho `Lương thực`, `Xăng`, `Kỹ năng`.
   - Hiển thị tỷ lệ `đã nâng/tối đa` (vd `5/10`) và chấm cam `!` ở góc trên-phải nếu nhánh đó có ô nâng được ngay bằng số sao đang có.
6. **Thiết kế lại thẻ nâng cấp rõ ràng 3 trạng thái**:
   - **Mở & nâng được**: Hiển thị chỉ số `hiện tại → bậc kế` (màu xanh `#15803D` → cam `#B45309`), thanh 2 cụm tách vạch `[5 đoạn Bậc I] | [5 đoạn Bậc II]`, nút nâng cấp vàng `min-h: 44px` có bóng đáy `0 3px 0 #92400E` (khi thiếu sao chuyển xám kem disabled ghi `Thiếu sao`).
   - **Chạm trần Bậc I**: Đầy 5 đoạn vàng Bậc I, bên phải hiện khối khóa mềm `Cấp 29 / mở Bậc II`.
   - **Chưa mở khóa**: Nền chìm `#F1E8D6`, icon khóa, mô tả ngắn, bên phải ghi `Cấp X / để mở khóa`.
7. **Thu gọn nút "Đặt lại bảng"** xuống dòng phụ cùng `Đã phân bổ: ★ X`, bấm vào chuyển sang xác nhận 2 bước `Hủy | Hoàn X ★` (tránh bấm nhầm).
8. **Thay toàn bộ emoji hệ điều hành bằng SVG trong `assets/icons/`** và dùng `font-variant-numeric: tabular-nums` cho mọi con số.
