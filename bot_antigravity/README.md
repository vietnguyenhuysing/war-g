# Bot Antigravity

Bot chơi thử độc lập cho phe **Trong nhà** (`trong-nha`), dùng để chạy qua toàn bộ danh sách màn chơi Vùng 1 (Màn 1–10, cả Thường, Khó, Siêu khó) và kiểm tra độ khó thực tế cũng như phát hiện các điểm bất thường trong từng màn.

## Cấu trúc
- `bot.ts`: Bộ não bot chiến thuật riêng (độc lập với `game/src/core/ai.ts`), chỉ gọi các hàm luật hợp lệ trong `game/src/core/rules.ts`. Hỗ trợ:
  - Đánh giá khắc chế, dồn đòn (`focus fire`), né rủi ro phản đòn và địa hình che chắn.
  - Tự nhận diện màn thủ (`surviveRounds` / `holdAt`), màn trùm (`winAt` / `boss`), màn giải đố giới hạn lượt (tìm kiếm lookahead nhiều bước cho Màn 7).
  - Chở quân qua sông bằng Bồ câu (`canBoard` + `dropCargo`) cho Màn 8.
  - Gọi quân thông minh (kiểm tra đường đi bộ bị sông chắn, tránh mua xe kẹt bờ, biết để dành tiền mua Mèo / Vẹt nhỏ).
- `run.ts`: Runner chạy toàn bộ danh sách màn chơi, đối chiếu với mục tiêu cân bằng (`Thường` 85–95% / ≤20 vòng, `Khó` 75–85% / ≤25 vòng, `Siêu khó` 40–60% / ≤30 vòng, Hoà ≤10%), và xuất báo cáo chi tiết ra `report.md`.

## Cách chạy

Từ thư mục `game/`:

```powershell
node ./node_modules/vite-node/vite-node.mjs ../bot_antigravity/run.ts
```

Tuỳ chọn:
- `--games=10`: đổi số ván chạy mỗi bản (mặc định: `6`, riêng màn 7 & 8 mặc định `3` để chạy nhanh)
- `--stage=7,8,10`: chỉ chạy một vài màn cụ thể
- `--tier=kho`: chỉ chạy một độ khó (`thuong`, `kho`, `sieu-kho`)
- `--verbose`: in log từng vòng của ván đầu tiên
