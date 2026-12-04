# Gameplay

**Trạng thái: bản nháp, chưa chốt.** Viết ngày 2026-11-12 theo yêu cầu (I-144 trong [../ideas.md](../ideas.md)): gameplay dựa theo game tham khảo, điều chỉnh cho mobile.

Mọi con số trong file này là số khởi điểm để làm prototype. Chúng sẽ đổi sau khi chơi thử.

**Cập nhật 2026-11-13:** đã có thêm ghi chú về chỉ số, cứ điểm và tài nguyên, được sắp xếp trong [game-design.md](game-design.md). Ba chỗ trong file này đã cũ so với ghi chú đó: luật chiếm (nay là thanh máu của nhà, I-198), điều kiện thắng (nay là chiếm hết cứ điểm, D-017) và tài nguyên (nay có thêm xăng, I-183). Phần vòng lặp một lượt và điều khiển trên điện thoại vẫn dùng được.

**Cập nhật 2026-11-14:** phần số liệu quân trong file này cũng đã cũ, gồm "mỗi quân có 10 máu" (I-146), bảng "Bốn quân của vùng 1" tính theo loài (I-158), bảng sát thương và cách tính đi kèm. Những gì đã chốt sau đó: máu và số con là hai chỉ số riêng (D-033), sức đánh giảm theo số con chứ không theo máu (D-034), chỉ số và khắc chế gắn với binh chủng chứ không gắn với loài (D-035), quân chiếm được nhà là lính bộ nói chung, không còn riêng kiến (D-026). Bản nháp số liệu quân hiện tại nằm ở [units.md](units.md); con số ở đó cũng chưa chốt.

## Một câu

Hai bầy thú lần lượt đi quân trên một bản đồ ô vuông nhỏ; chiếm nguồn thức ăn để gọi thêm quân, dùng địa hình và khắc chế để thắng trong một ván 5 đến 10 phút.

## Vòng lặp một lượt (I-145)

1. Đầu lượt: nhận thức ăn từ các nguồn đang giữ.
2. Với từng quân, theo thứ tự tuỳ ý: chọn quân, di chuyển, rồi làm một việc (tấn công, chiếm, hoặc đứng yên).
3. Gọi quân mới ở ổ nếu đủ thức ăn. Quân mới gọi phải chờ lượt sau mới đi được (đã chốt, D-092).
4. Kết thúc lượt. Tới lượt bầy kia.

## Giữ lại từ thể loại

Đây là những luật làm nên cái hay của game tham khảo, nên giữ nguyên tinh thần:

| Luật | Vì sao giữ |
|---|---|
| Bản đồ ô vuông, hai bên lần lượt đi | Nền của thể loại; dễ hiểu, hợp màn hình cảm ứng |
| Mỗi quân có 10 máu; quân bị thương đánh yếu đi theo số máu còn lại (I-146) | Ai đánh trước thì lợi, nên vị trí và thứ tự đi quân thành lựa chọn đáng cân nhắc (tiêu chí 1) |
| Bị đánh gần thì đánh trả; quân bắn xa không bị đánh trả (I-147) | Tạo khác biệt rõ giữa quân đánh gần và quân bắn xa |
| Địa hình tốn số bước khác nhau và cho che chắn | Bản đồ có ý nghĩa, không chỉ là nền |
| Chiếm công trình để có thu nhập và gọi quân | Cho người chơi mục tiêu ngoài việc đánh nhau |
| Bảng khắc chế giữa các loại quân | Không có quân nào mạnh nhất |

## Đổi cho mobile

| Ở game tham khảo | Ở game mình | Vì sao |
|---|---|---|
| Màn hình ngang, bản đồ lớn phải cuộn | Màn hình dọc; khung nhìn khoảng 8 cột x 11 hàng, bản đồ lớn hơn thì kéo để cuộn (D-113) | Chơi một tay; luôn thấy toàn cảnh |
| Mỗi bên hàng chục quân | Mỗi bên tối đa 6 đến 8 quân trên bản đồ (I-150) | Lượt nhanh; mỗi quân đều quan trọng |
| Ván 20 đến 40 phút | Ván 5 đến 10 phút, khoảng 8 đến 15 lượt (I-151) | Chơi được trong lúc rảnh ngắn (tiêu chí 6) |
| Bấm nút, mở menu nhiều tầng | Hai chạm: chạm quân, chạm ô đích để xem trước, chạm lần nữa để xác nhận (I-152) | Ngón tay che màn hình và dễ bấm nhầm |
| Menu chọn hành động | Hành động theo ngữ cảnh: chạm quân địch trong tầm là tấn công, chạm công trình là chiếm (I-152) | Bớt một bước mỗi lần đi quân |
| Xem thông tin bằng nút riêng | Bấm giữ vào quân hoặc ô để xem thông tin; bấm giữ quân địch để thấy vùng nó đánh tới (I-153) | Không cần thêm nút trên màn hình |
| Mỗi lần đánh có một cảnh riêng | Hoạt ảnh đánh dưới một giây ngay trên bản đồ; lượt của máy tua nhanh được (I-154) | Không bắt người chơi chờ |
| Sát thương theo phần trăm, có chút may rủi | Sát thương là số nguyên từ 0 đến 10, tính sẵn và hiện trước khi xác nhận, không may rủi (I-146, I-039, I-040) | Nhẩm được; thua thì biết vì sao (tiêu chí 3) |
| Tiền tính bằng nghìn | Một tài nguyên là thức ăn; quân giá 1 đến 5; mỗi nguồn cho 1 thức ăn mỗi lượt (I-155) | Số nhỏ, nhìn là hiểu |
| Quân có nhiên liệu và đạn | Bỏ hẳn nhiên liệu và đạn (I-148) | Bớt việc quản lý lặt vặt không hợp ván ngắn |
| Lưu ở điểm lưu | Tự lưu sau mỗi hành động; chơi được khi không có mạng (I-161) | Thoát ra bất cứ lúc nào |
| Hướng dẫn bằng lời thoại dài | Hướng dẫn ngay trong màn chơi, mỗi màn dạy một thứ (I-162) | Người chơi mobile không đọc |

Thêm ba thứ game tham khảo không có mà mobile cần:

- Nút hoàn tác nước đi, dùng được cho tới khi tấn công (I-043).
- Cảnh báo khi bấm kết thúc lượt mà còn quân chưa đi (I-157).
- Chơi lại màn ngay bằng một nút (I-163), và chấm một đến ba sao theo độ khó đã thắng (I-126, D-081).

## Bốn quân của vùng 1 (I-158)

**Phần này đã cũ** (xem ghi chú ngày 2026-11-14 ở đầu file). Số liệu quân hiện tại: [units.md](units.md), phần 5 và phần 6.

Theo bầy khởi đầu đã chọn (I-130).

| Quân | Giá | Bước đi | Tầm đánh | Vai trò |
|---|---|---|---|---|
| Kiến | 1 | 3 | 1 | Quân duy nhất chiếm được nguồn thức ăn và ổ. Yếu, rẻ |
| Chó | 3 | 3 | 1 | Đánh gần mạnh nhất. Không với tới quân đang bay |
| Mèo | 3 | 5 | 1 | Nhanh, trèo qua được đồ đạc, vồ được quân bay |
| Bồ câu | 2 | 5, bay | 1 | Bay qua mọi địa hình. Yếu, nhưng chỉ mèo và bồ câu đánh tới |

Vòng khắc chế (I-159): chó thắng mèo, mèo thắng bồ câu, bồ câu thắng kiến và quấy được chó vì chó không đánh trả được.

### Bảng sát thương khi người đánh đầy máu

Hàng là quân đánh, cột là quân bị đánh. Dấu gạch là không đánh tới.

| | Kiến | Chó | Mèo | Bồ câu |
|---|---|---|---|---|
| **Kiến** | 5 | 1 | 2 | – |
| **Chó** | 8 | 5 | 7 | – |
| **Mèo** | 7 | 3 | 5 | 8 |
| **Bồ câu** | 6 | 3 | 2 | 5 |

### Cách tính

Sát thương = số trong bảng x máu của quân đánh / 10, làm tròn, rồi trừ đi điểm che chắn của ô quân bị đánh đang đứng. Thấp nhất là 0.

Ví dụ: chó đầy máu đánh mèo đầy máu đứng trên sàn. Mèo mất 7, còn 3 máu. Mèo đánh trả với 3 máu: 3 x 3 / 10 = 0,9, làm tròn thành 1. Chó còn 9 máu. Nếu mèo đánh trước thì kết quả khác hẳn: đó là lý do thứ tự đi quân quan trọng.

## Địa hình trong nhà (I-160)

| Ô | Bước tốn | Che chắn | Ghi chú |
|---|---|---|---|
| Sàn | 1 | 0 | |
| Thảm | 1 | 1 | |
| Gầm tủ, gầm ghế | 2 | 2 | Quân bay không vào được |
| Đồ đạc (bàn, tủ) | – | – | Chỉ mèo và quân bay đi qua được |
| Bát thức ăn | 1 | 1 | Nguồn thức ăn: giữ thì được 1 thức ăn mỗi lượt |
| Ổ | 1 | 2 | Nơi gọi quân. Mất ổ chính là thua |
| Lỗ tường | 1 | 0 | Quân địch có thể chui ra giữa ván (I-141) |

## Chiếm (I-156)

Chỉ kiến chiếm được. Kiến đứng trên bát thức ăn hoặc ổ và chọn chiếm; mất 2 lượt liên tiếp. Nếu kiến bị hạ hoặc rời ô thì phải chiếm lại từ đầu.

## Thắng thua

- Thắng khi chiếm được ổ chính của địch hoặc hạ hết quân địch.
- Mỗi màn tối đa 99 lượt; hết 99 lượt mà chưa thắng thì thua. Màn có giới hạn lượt riêng chặt hơn thì dùng giới hạn riêng (D-102). Thanh trạng thái hiện số lượt còn lại, đếm lùi (D-106).
- Điều kiện của màn bị phá (ví dụ mất đơn vị phải hộ tống) thì thua ngay, màn hình thua nói rõ lý do (D-107).
- Sao chấm theo độ khó, không theo số lượt nữa (D-081).
- Một số màn có mục tiêu riêng: phòng thủ, hộ tống, thu thức ăn (I-122).

## Màn hình

Màn hình dọc (đã chốt, D-012). Từ trên xuống: thanh trạng thái (số lượt còn lại đếm lùi, D-106; thức ăn), bản đồ, hàng nút dưới cùng (hoàn tác, thông tin, kết thúc lượt). Nút kết thúc lượt nằm góc dưới bên phải, vừa tầm ngón cái.

## Để sau, chưa có trong vùng 1

- Quân bắn xa, vận tải, thuỷ quân (đến ở các vùng sau, xem [regions.md](regions.md)).
- Sương mù, ngày đêm, thời tiết.
- Nhập hai quân cùng loài bị thương thành một quân khoẻ (I-164).
- Kỹ năng chủ động của từng loài (I-080).

## Chưa quyết

- Có dùng đồng hồ mùa đông (I-074) làm điều kiện thắng không.
- Giới hạn số quân mỗi bên là bao nhiêu.
- Phe địch ở vùng 1 dùng quân gì và số liệu ra sao (gián, rắn; xem I-142, I-143).
