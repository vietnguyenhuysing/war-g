# Thế nào là một game hay?

**Trạng thái: bản nháp của Claude, chưa chốt.** Viết ngày 2026-11-12 (ý tưởng I-037 trong [ideas.md](ideas.md)). Chủ dự án sửa, thêm, bớt rồi mới thành tiêu chí chính thức.

## Câu trả lời ngắn

Một game hay là game liên tục đặt người chơi trước những **lựa chọn đáng cân nhắc**, cho họ thấy rõ hậu quả của lựa chọn đó, và khiến họ muốn thử lại để làm tốt hơn.

Game hay không phải là game có nhiều tính năng, nhiều nội dung hay hình đẹp. Những thứ đó chỉ làm một game vốn đã hay trở nên hay hơn.

## Phạm vi của bản nháp này

Một game gồm năm thành phần (I-045):

| Thành phần | Trả lời câu hỏi | Bản nháp này đã nói tới chưa |
|---|---|---|
| Gameplay (luật chơi, cơ chế) | Người chơi làm gì, quyết định gì? | Có: tiêu chí 1 đến 5 |
| Cốt truyện và thế giới | Vì sao đánh nhau, mình là ai, đối thủ là ai? | Chưa |
| Hình ảnh và âm thanh | Game nhìn và nghe ra sao? | Chưa |
| Cảm giác điều khiển và giao diện | Bấm có sướng tay không, có dễ thao tác không? | Một phần: tiêu chí 6 |
| Tiến trình dài hạn | Vì sao ngày mai người chơi mở game lại? | Chưa |

Sáu tiêu chí dưới đây vì vậy mới là tiêu chí cho **gameplay** và một phần giao diện. Ba thành phần còn lại chưa có tiêu chí (I-044).

## Sáu tiêu chí

### 1. Mỗi lựa chọn đều đáng cân nhắc

Người chơi luôn có vài phương án, mỗi phương án được cái này mất cái kia, và không có phương án nào luôn đúng. Nếu có một nước đi lúc nào cũng tốt nhất thì đó không còn là lựa chọn.

Với game của mình: mỗi lượt phải có ít nhất hai nước đi khiến người chơi phân vân (tấn công hay giữ vị trí, chiếm công trình hay chặn đường).

### 2. Dễ hiểu, khó giỏi

Luật ít và rõ, học trong vài phút. Chiều sâu đến từ cách các luật kết hợp với nhau, không đến từ số lượng luật.

Với game của mình: ít loại quân nhưng mỗi loại có vai trò riêng rõ rệt; con số nhỏ, dễ nhẩm.

### 3. Người chơi hiểu vì sao mình thắng, vì sao mình thua

Game cho biết trước điều gì sẽ xảy ra (đánh thì mất bao nhiêu máu, đi tới đâu thì bị bắn) và cho thấy rõ điều đã xảy ra. Thua mà không hiểu vì sao thì người chơi bỏ game; thua mà thấy "lẽ ra mình nên làm khác" thì họ chơi lại.

Với game của mình: hiện vùng di chuyển, vùng bị tấn công và dự báo sát thương trước khi người chơi xác nhận. Hạn chế yếu tố may rủi.

### 4. Lõi game vui ngay cả khi chỉ có hình khối

Vòng lặp cốt lõi (chọn quân, di chuyển, đánh, kết thúc lượt) phải vui khi chưa có hình đẹp, âm thanh hay cốt truyện. Nếu lõi không vui thì thêm gì vào cũng không cứu được.

Với game của mình: đây là lý do tuần 1 chỉ làm prototype bằng hình khối.

### 5. Ván chơi có nhịp và có kịch tính đến cuối

Có lúc căng, có lúc thở. Người đang thua vẫn còn cơ hội lật ngược, và khi kết quả đã rõ thì ván kết thúc nhanh, không kéo lê.

Với game của mình: đây là điểm yếu thường gặp của thể loại chiến thuật theo lượt (bên dẫn trước ngày càng mạnh, nửa sau ván chỉ là dọn dẹp). Cần chủ động thiết kế điều kiện thắng và kích thước bản đồ để tránh.

### 6. Hợp với điện thoại, tôn trọng thời gian người chơi

Một ván chơi được trong lúc rảnh ngắn, dừng lúc nào cũng được mà không mất tiến trình, điều khiển thoải mái bằng ngón tay.

Với game của mình: ván 10–15 phút, tự lưu sau mỗi lượt, ô bấm đủ to, có nút hoàn tác nước đi.

## Ba câu hỏi để kiểm tra prototype

Sau mỗi lần chơi thử, trả lời ba câu này:

1. Trong ván vừa rồi, có lượt nào mình phải dừng lại suy nghĩ không?
2. Lúc thua (hoặc mất một quân), mình có biết mình sai ở đâu không?
3. Chơi xong mình có muốn chơi thêm ván nữa không?

Cả ba đều "có" thì lõi game ổn và đáng làm tiếp. Có câu nào "không" thì sửa lõi trước, chưa thêm tính năng.
