# Lịch trình làm game

**Trạng thái: bản nháp, chưa chốt.** Đề xuất ngày 2026-11-12 (ý tưởng I-011 trong [ideas.md](ideas.md)).

Mục tiêu: một game casual nhỏ, phát hành được trên Android trong khoảng 6 tuần.

Công nghệ đề xuất: Phaser 3 + TypeScript + Vite, đóng gói Android bằng Capacitor (I-007).

| Tuần | Mục tiêu | Claude làm | Chủ dự án làm |
|---|---|---|---|
| 1 | Chốt ý tưởng và prototype | Dựng project, code cơ chế chơi chính bằng hình khối đơn giản | Chọn thể loại, chơi thử, trả lời "có vui không?" |
| 2 | Vòng lặp chơi hoàn chỉnh | Điểm số, thua/thắng, chơi lại, độ khó tăng dần | Chơi thử trên điện thoại, góp ý cảm giác điều khiển |
| 3 | Nội dung | Màn chơi, chướng ngại vật, vật phẩm, lưu tiến trình | Quyết định giữ hay bỏ tính năng nào |
| 4 | Hình ảnh và âm thanh | Gắn art, hiệu ứng, âm thanh, menu, cài đặt | Chọn phong cách art (asset miễn phí hoặc tự vẽ) |
| 5 | Đóng gói Android | Build bằng Capacitor, tối ưu hiệu năng, sửa lỗi trên máy thật | Cài Android Studio, thử trên máy thật |
| 6 | Phát hành | Icon, ảnh chụp màn hình, mô tả store, bản build ký số | Tạo tài khoản Google Play, upload game |

## Lưu ý

- Tuần 1 quan trọng nhất: prototype không vui thì đổi ý tưởng ngay.
- Tài khoản Google Play: phí 25 USD một lần; tài khoản cá nhân mới có thể phải chạy closed test trước khi lên production. Cần kiểm tra lại quy định hiện tại trước tuần 4.
- Quảng cáo / mua trong game để sau bản phát hành đầu (I-010).
