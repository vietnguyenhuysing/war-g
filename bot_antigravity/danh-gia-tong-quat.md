# Đánh giá tổng quát độ khó & thiết kế màn chơi Vùng 1 (Cập nhật 2026-12-06 15:18)

Tài liệu này tổng hợp kết quả kiểm tra lại toàn bộ **10 màn chơi (24 bản Thường / Khó / Siêu khó)** sau đợt cập nhật D-227 đến D-231 (bộ binh lội sông 1 ô/lượt, máy dùng ngỗng chở quân đánh sang, giới hạn quân máy đông hơn người chơi tối đa **2 / 4 / 6 con** theo Thường / Khó / Siêu khó, và bản đồ riêng cho Màn 10 Khó/Siêu khó).

Nguồn dữ liệu:
- **Unit test Vitest (`game/test/`):** **152/152 bài đạt (6/6 file test)** — không còn lỗi nào.
- **Bot Antigravity:** [bot_antigravity/report.md](report.md)

---

## 1. Tiến bộ rõ rệt qua 3 đợt đo

| Chỉ số | 05/12 | 06/12 (13:05) | 06/12 (15:18) |
|---|---|---|---|
| **Unit test Vitest** | – | 143/144 (1 fail Màn 8) | **152/152 (đạt hết)** |
| **Sao mở khoá chiến dịch (1→10)** | 23/30 ⭐ | 27/30 ⭐ | **30/30 ⭐** (đã qua được cả Màn 7 Siêu khó) |
| **Số bản 0% thắng** | 7 bản (7SK, 8×3, 10×3) | 3 bản (7K, 7SK, 10K) | **0 bản** (mọi bản đều đã có lời giải thắng) |
| **Nghịch lý độ khó ngược** | Màn 9 | Màn 8, 9, 10 | **Hầu như hết hẳn** (tỉ lệ thắng giảm đều từ Thường → Khó → Siêu khó) |

---

## 2. Bảng tổng hợp 10 màn chơi (2026-12-06 15:18)

| Màn | Tên màn | Thường | Khó | Siêu khó | Đánh giá nhanh |
|---|---|---|---|---|---|
| **1** | Bát cơm trống trơn | 100% (1v) ✓ | – | – | **Đạt.** |
| **2** | Tranh bàn ăn | 100% (10.2v) | – | – | **Ổn** cho màn làm quen. |
| **3** | Dấu chân trên thảm | 100% (9.7v) | – | – | **Ổn** cho màn làm quen. |
| **4** | Tiếng gầm trong gara | 100% (21.2v) | 100% (36.3v) | 83% (35.8v, hoà 17%) | **Đường cong hợp lý hơn** (Siêu khó đã hạ xuống 83%), nhưng cả 3 bản vẫn **dài quá** (21–36v). |
| **5** | Bóng lạ trên gác | 100% (10.8v) | 100% (18.8v) | 100% (17.2v) | **Dễ quá** ở Khó/Siêu khó, nhưng nhịp ván rất gọn (< 20v). |
| **6** | Chim sẻ ngoài cửa sổ | 100% (11v) | 100% (11v) | 100% (13v) | **Dễ quá** ở Khó/Siêu khó (cả 3 bản vẫn `AI lv1`). |
| **7** | Đêm mất điện | 100% (5.3v) | **80%** giải / 50% bot (5v) | **40%** giải / 10% bot (6–9v) | **Đạt rất đẹp theo `giai-man-7.ts`** (100% → 80% → 40%); 0% trước đó là do bot cũ chưa biết soi sương mù & bỏ qua hướng thắng diệt hết địch. |
| **8** | Bồn tắm chia đôi | 100% (40v) | 100% (65.3v) | **33%** (28v, hoà 67%) | **Phân tầng rõ hơn** nhờ Ngỗng địch chở quân + `AI lv2`, nhưng Thường/Khó **quá dài** (40–65v) và Siêu khó **hoà nhiều** (67%). |
| **9** | Cửa sau bỏ ngỏ | 100% (16.5v) | 100% (28.2v) | **50%** (46.7v, thua 33%, hoà 17%) | **Tỉ lệ thắng Siêu khó trúng đích 50%**, nhưng ván dài (28–47v) và thiếu xăng nặng (152 lượt ở Siêu khó). |
| **10** | Ổ gấu mèo | **100%** (34.8v, 6/6 Trùm) | **67%** (59v, hoà 33%, 4/6 Trùm) | **50%** (54.3v, hoà 50%, 5/6 Trùm) | **Bước nhảy lớn:** đã có bản đồ riêng Khó/Siêu khó, tỉ lệ thắng phân tầng chuẩn (100→67→50%), chỉ còn **dài quá & hoà nhiều** ở Khó/Siêu khó. |

---

## 3. Nhận xét cốt lõi & các điểm cần tinh chỉnh tiếp

### Điểm làm rất tốt ở bản hiện tại
- **Luật giới hạn chênh quân 2 / 4 / 6 con (D-230, D-231)** và **bản đồ Màn 10 Khó/Siêu khó** đã sửa triệt để thế "0% thắng" của Màn 10 và tạo ra đường cong độ khó giảm đều ở Màn 4, 7, 8, 9, 10.
- **Độ ổn định kỹ thuật:** 152/152 unit test qua hết; bot chạy hết 24 bản không lỗi, không kẹt vòng lặp, mở được **29/30 sao**.

### Các điểm còn tồn đọng (ưu tiên giảm dần)
1. **P0 — Kéo ngắn độ dài ván & giảm tỉ lệ hoà (hết 99 lượt) ở nửa sau Vùng 1:**
   - Rất nhiều bản hiện đã đúng hoặc gần đúng tỉ lệ thắng nhưng **ván kéo quá dài / hoà nhiều**:
     - **Màn 8:** Thường 40v, Khó 65.3v, Siêu khó hoà 67%.
     - **Màn 10:** Thường 34.8v, Khó 59v (hoà 33%), Siêu khó 54.3v (hoà 50%).
     - **Màn 9:** Khó 28.2v, Siêu khó 46.7v (hoà 17%).
     - **Màn 4:** Thường 21.2v, Khó 36.3v, Siêu khó 35.8v (hoà 17%).
   - Nguyên nhân chung khi máy gọi quân liên tục mỗi lượt (D-231) kết hợp trần quân chênh 2/4/6: cả hai bên liên tục bổ sung quân ngang ngửa nhau, dẫn tới giằng co lâu mới ngã ngũ hoặc kéo tới vòng 99.
2. **P1 — Màn 7 Siêu khó (40% với `giai-man-7.ts`, 10% với bot nhanh):**
   - Đã đạt biên dưới mục tiêu Siêu khó (40–60%) với 9 lượt; 5/6 ván thua là do thiếu đúng 1 lượt khi địch né đòn. Có thể giữ nguyên 9 lượt, hoặc nới lên 10 lượt nếu chơi thử thấy quá gắt.
3. **P1 — Nghẽn xăng ở Màn 9 (và Màn 5, 6):**
   - Màn 9 ghi nhận **50 / 78 / 152 lượt** dư `≥ 5.000` lương thực nhưng `< 20` xăng; khiến giai đoạn giữa–cuối trận thiếu quân mạnh để dứt điểm nhanh, góp phần kéo dài số vòng.
4. **P2 — Màn 5 & Màn 6 (100% thắng cả 3 bản):**
   - Với người/bot biết chọn đúng khắc chế và đứng giữ nhà, Màn 5 và Màn 6 hiện vẫn thắng tuyệt đối ở cả Khó lẫn Siêu khó (đặc biệt Màn 6 cả 3 bản đều đang `AI lv1`).
