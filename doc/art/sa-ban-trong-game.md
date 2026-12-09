# Sa bàn 2.5D thử cho màn 1 đến 4

**Tình trạng: bản thử, không có trong game chính.** Ngày 2026-12-08 một phiên Claude làm thử sa bàn nghiêng 50% cho màn 1 đến 4 vùng 1 (cả bản Khó, Siêu khó) trên nhánh riêng `claude/sa-ban-2-5d-man-1-4-ef7cd8` (commit ef4d951). Cùng lúc game chính đã có sa bàn nghiêng cho mọi màn (D-253 đến D-264), nên code của bản thử **không gộp** (D-246). Trang này giữ lại ảnh chụp và những điều rút ra để so với sa bàn có sẵn.

## Bốn màn

| Màn 1 · Bếp | Màn 2 · Phòng ăn |
|---|---|
| ![Màn 1](sa-ban/man-1.jpg) | ![Màn 2](sa-ban/man-2.jpg) |

| Màn 3 · Phòng khách | Màn 4 · Gara |
|---|---|
| ![Màn 3](sa-ban/man-3.jpg) | ![Màn 4](sa-ban/man-4.jpg) |

## So với bản phẳng và nhìn toàn bàn

| Màn 4 bản phẳng | Màn 4 sa bàn, thu nhỏ hết cỡ |
|---|---|
| ![Màn 4 phẳng](sa-ban/man-4-phang.jpg) | ![Màn 4 toàn cảnh](sa-ban/man-4-toan-canh.jpg) |

## Điều rút ra, khác bản mẫu

Có thể áp dụng cho sa bàn của game chính (chưa kiểm sa bàn đó đã có chưa):

- Đồ đạc và gầm **thấp hơn** bản mẫu (khoảng 0,4 ô) để không nuốt quân và ô phía sau.
- Khối **mờ đi** khi che quân, che nhà, hoặc che ô đang được tô (vùng đi, vùng nguy hiểm).
- Nhà vẫn là hình đồ trong nhà (nồi cơm, thùng giấy) đứng thẳng trên ô, không phải khối hộp (D-190).
- Hình đồ đạc đang là hình ô phẳng bẻ lên khối nên có chỗ chưa đẹp, ví dụ dãy khăn bàn ca-rô ở màn 2 trông giống toà nhà nhiều cửa sổ (I-931).

## Chưa kiểm

- Chưa đo trên điện thoại thật: độ mượt khi kéo, thu phóng, độ nóng máy.
- Màn 5 đến 10 chưa chuyển.

## Xem lại bản thử

Nhánh vẫn còn, chưa xoá. Trong thư mục `.claude/worktrees/sa-ban-2-5d-man-1-4-ef7cd8/game` chạy `npx vite --port 5180` rồi mở `http://localhost:5180` (cổng riêng để không đụng game chính); thêm `?saban=0` để so với bản phẳng.
