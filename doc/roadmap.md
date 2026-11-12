# Lịch trình làm game

**Trạng thái: bản nháp 2, chưa chốt.** Đề xuất ngày 2026-11-12 (ý tưởng I-022 trong [ideas.md](ideas.md)).

Mục tiêu: một game chiến thuật theo lượt trên bản đồ ô vuông (D-008), bản MVP phát hành được trên Android trong khoảng 9 tuần.

Công nghệ đề xuất: Phaser 3 + TypeScript + Vite, đóng gói Android bằng Capacitor (I-007).

| Tuần | Mục tiêu | Claude làm | Chủ dự án làm |
|---|---|---|---|
| 1 | Prototype lõi | Bản đồ ô vuông, chọn quân, di chuyển, tấn công, đổi lượt; 2 loại quân, 2 người chơi chung máy, hình khối đơn giản | Chơi thử, trả lời "đánh nhau có vui không?" |
| 2 | Luật chơi của MVP | 4 loại quân, địa hình, bảng khắc chế, điều kiện thắng thua | Góp ý cân bằng, chọn bối cảnh game |
| 3 | Đối thủ máy | AI cơ bản biết di chuyển, chọn mục tiêu, chiếm căn cứ | Đấu với máy, báo chỗ máy đánh ngớ ngẩn |
| 4 | Kinh tế | Chiếm công trình, tiền mỗi lượt, mua quân | Quyết định giữ hay bỏ phần kinh tế |
| 5 | Nội dung | 3–5 bản đồ, lưu ván đang chơi, cân bằng | Chơi hết các bản đồ, góp ý độ khó |
| 6 | Hình ảnh và âm thanh | Gắn art, hiệu ứng, âm thanh, giao diện cảm ứng | Chọn phong cách art |
| 7 | Hoàn thiện | Menu, hướng dẫn chơi, cài đặt, sửa lỗi | Đưa bạn bè chơi thử |
| 8 | Đóng gói Android | Build bằng Capacitor, tối ưu, sửa lỗi trên máy thật | Cài Android Studio, thử trên máy thật |
| 9 | Phát hành | Icon, ảnh chụp màn hình, mô tả store, bản build ký số | Tạo tài khoản Google Play, upload game |

## Lưu ý

- Tuần 1 quan trọng nhất: phần di chuyển và đánh nhau không vui thì sửa ngay, chưa làm tiếp.
- Tuần 3 (AI) là phần khó đoán thời gian nhất, có thể kéo sang tuần 4.
- Tài khoản Google Play: phí 25 USD một lần; tài khoản cá nhân mới có thể phải chạy closed test trước khi lên production. Cần kiểm tra lại quy định hiện tại trước tuần 7.
- Quảng cáo / mua trong game để sau bản phát hành đầu (I-010).
- Để sau MVP: sương mù, chỉ huy có kỹ năng, chơi online, trình tạo bản đồ, chiến dịch cốt truyện (I-026, I-027, I-029, I-030, I-031).

---

## Bản nháp 1 (gác lại)

Lịch 6 tuần cho một game casual nhỏ (I-011). Gác lại ngày 2026-11-12 vì thể loại đã đổi sang chiến thuật theo lượt.

| Tuần | Mục tiêu | Claude làm | Chủ dự án làm |
|---|---|---|---|
| 1 | Chốt ý tưởng và prototype | Dựng project, code cơ chế chơi chính bằng hình khối đơn giản | Chọn thể loại, chơi thử, trả lời "có vui không?" |
| 2 | Vòng lặp chơi hoàn chỉnh | Điểm số, thua/thắng, chơi lại, độ khó tăng dần | Chơi thử trên điện thoại, góp ý cảm giác điều khiển |
| 3 | Nội dung | Màn chơi, chướng ngại vật, vật phẩm, lưu tiến trình | Quyết định giữ hay bỏ tính năng nào |
| 4 | Hình ảnh và âm thanh | Gắn art, hiệu ứng, âm thanh, menu, cài đặt | Chọn phong cách art (asset miễn phí hoặc tự vẽ) |
| 5 | Đóng gói Android | Build bằng Capacitor, tối ưu hiệu năng, sửa lỗi trên máy thật | Cài Android Studio, thử trên máy thật |
| 6 | Phát hành | Icon, ảnh chụp màn hình, mô tả store, bản build ký số | Tạo tài khoản Google Play, upload game |
