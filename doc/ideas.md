# Sổ ý tưởng

Mọi ý tưởng đều được ghi ở đây, kể cả ý tưởng có thể sẽ không dùng. Không xoá dòng nào, chỉ đổi trạng thái.

## Cách ghi

- Mỗi ý tưởng một dòng, mã số tăng dần (`I-001`, `I-002`, ...), không dùng lại mã.
- **Nguồn:** `Chủ dự án` hoặc `Claude`.
- **Trạng thái:**
  - `mới`: vừa ghi, chưa bàn
  - `đang xét`: đang cân nhắc
  - `đã chốt`: quyết định sẽ làm
  - `đã làm`: đã có trong game hoặc trong cách làm việc
  - `gác lại`: chưa dùng lúc này, có thể quay lại
  - `loại`: quyết định không dùng (vẫn giữ lại, ghi lý do)
- Khi đổi trạng thái, ghi lý do ngắn vào cột Ghi chú.
- Ý tưởng cần mô tả dài thì viết thành file riêng trong `doc/` và dẫn link ở cột Ghi chú.

## Quy trình làm việc

| Mã | Ngày | Ý tưởng | Nguồn | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| I-001 | 2026-11-12 | Có thư mục `doc/` chứa mọi tài liệu | Chủ dự án | đã làm | Quy tắc 1 trong `CLAUDE.md` |
| I-002 | 2026-11-12 | Mọi ý tưởng phải được ghi lại và cất, dù có thể không dùng | Chủ dự án | đã làm | Quy tắc 2 trong `CLAUDE.md`; chính là file này |
| I-003 | 2026-11-12 | Dùng git để lưu lịch sử thay đổi của dự án | Claude | đã làm | Chủ dự án đồng ý 2026-11-12; quy tắc 3 trong `CLAUDE.md` (D-003) |
| I-004 | 2026-11-12 | Ghi nhật ký quyết định (`doc/decisions.md`): chốt gì, vì sao | Claude | đã làm | Chủ dự án đồng ý 2026-11-12; quy tắc 4 trong `CLAUDE.md` (D-004) |
| I-005 | 2026-11-12 | Mỗi tính năng phải chơi thử được rồi mới coi là xong | Claude | đã làm | Chủ dự án đồng ý 2026-11-12; quy tắc 5 trong `CLAUDE.md` (D-005) |
| I-006 | 2026-11-12 | Chốt phạm vi theo tuần; ý tưởng mới giữa tuần ghi vào sổ, không chen vào việc đang làm | Claude | đã làm | Chủ dự án đồng ý 2026-11-12; quy tắc 6 trong `CLAUDE.md` (D-006) |
| I-017 | 2026-11-12 | Claude tự commit sau mỗi phần việc xong, không cần hỏi từng lần | Claude | đã làm | Chủ dự án đồng ý 2026-11-12; ghi trong quy tắc 3 của `CLAUDE.md` (D-007) |
| I-018 | 2026-11-12 | Đưa repo lên GitHub để có bản sao online và có link chia sẻ | Claude | mới | Hiện git chỉ ở local, chưa có remote. Cần chọn public hay private; push phải hỏi trước |

## Công nghệ và phát hành

| Mã | Ngày | Ý tưởng | Nguồn | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| I-007 | 2026-11-12 | Dùng Phaser 3 + TypeScript + Vite, đóng gói Android bằng Capacitor | Claude | đang xét | Chạy được trong trình duyệt nên dễ kiểm tra và chơi thử |
| I-008 | 2026-11-12 | Làm Android trước, iOS sau | Claude | đang xét | Máy Windows; build iOS cần máy Mac |
| I-009 | 2026-11-12 | Tạo tài khoản Google Play sớm (khoảng tuần 4) | Claude | mới | Phí 25 USD; cần kiểm tra lại quy định closed test cho tài khoản cá nhân mới |
| I-010 | 2026-11-12 | Quảng cáo / mua trong game để sau bản phát hành đầu | Claude | đang xét | Thêm vào sẽ kéo dài lịch 1–2 tuần |

## Game

| Mã | Ngày | Ý tưởng | Nguồn | Trạng thái | Ghi chú |
|---|---|---|---|---|---|
| I-011 | 2026-11-12 | Lịch trình 6 tuần cho một game casual nhỏ | Claude | đang xét | Chi tiết: [roadmap.md](roadmap.md) |
| I-012 | 2026-11-12 | Game chỉ có một cơ chế chơi chính, mỗi ván 1–3 phút | Claude | đang xét | Giữ phạm vi nhỏ cho game đầu tay |
| I-013 | 2026-11-12 | Thể loại: puzzle | Claude | mới | Một trong các lựa chọn thể loại, chưa chọn |
| I-014 | 2026-11-12 | Thể loại: endless runner | Claude | mới | Một trong các lựa chọn thể loại, chưa chọn |
| I-015 | 2026-11-12 | Thể loại: arcade phản xạ | Claude | mới | Một trong các lựa chọn thể loại, chưa chọn |
| I-016 | 2026-11-12 | Thể loại: idle / clicker | Claude | mới | Một trong các lựa chọn thể loại, chưa chọn |
