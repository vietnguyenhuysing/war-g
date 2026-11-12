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
| Cốt truyện và thế giới | Vì sao đánh nhau, mình là ai, đối thủ là ai? | Có: tiêu chí 7 đến 10 |
| Hình ảnh và âm thanh | Game nhìn và nghe ra sao? | Chưa |
| Cảm giác điều khiển và giao diện | Bấm có sướng tay không, có dễ thao tác không? | Một phần: tiêu chí 6 |
| Tiến trình dài hạn | Vì sao ngày mai người chơi mở game lại? | Chưa |

Sáu tiêu chí đầu là tiêu chí cho **gameplay** và một phần giao diện. Tiêu chí 7 đến 10 là cho **cốt truyện và thế giới**. Hình ảnh và âm thanh, tiến trình dài hạn chưa có tiêu chí (I-044).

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

## Tiêu chí cho cốt truyện và thế giới

Bản nháp của Claude ngày 2026-11-12 (I-052), viết sau khi chủ dự án chốt: cốt truyện đơn giản, không phức tạp, vì là game mobile (D-010).

### 7. Hiểu trong 10 giây

Kể được trong một câu vì sao hai bên đánh nhau. Người chơi mobile không đọc đoạn mở đầu dài.

### 8. Nhìn là biết quân nào làm gì

Bối cảnh phải giải thích luật chơi thay cho lời hướng dẫn: nhìn hình là đoán được quân này đi xa hay gần, đánh gần hay bắn xa, mạnh với ai. Đây là chỗ bối cảnh phục vụ trực tiếp cho tiêu chí 2 (dễ hiểu, khó giỏi).

### 9. Có cá tính riêng

Nhìn một tấm ảnh chụp màn hình là nhận ra game mình, không lẫn với game khác cùng thể loại.

### 10. Kể bằng ván chơi, không bằng chữ

Câu chuyện nằm trong bản đồ, trong các loại quân và nhân vật, không nằm trong các đoạn hội thoại bắt người chơi đọc.

### So sánh các hướng bối cảnh

Đánh giá của Claude, chưa chốt.

| Bối cảnh | Hiểu nhanh (7) | Nhìn biết vai trò (8) | Cá tính riêng (9) | Nhận xét |
|---|---|---|---|---|
| Chiến tranh hiện đại (I-049) | Tốt | Rất tốt | Yếu | Lính, xe tăng, pháo ai cũng hiểu, nhưng giống game tham khảo nhất |
| Fantasy (I-032) | Tốt | Tốt | Trung bình | An toàn, nhưng đã có rất nhiều game chiến thuật fantasy |
| Thần thoại (I-050, I-053) | Tốt nếu chọn chuyện ai cũng biết | Khá | Mạnh | Sơn Tinh đấu Thủy Tinh kể được trong một câu và mở ra cơ chế nước dâng (I-054) |
| Thú cưng (I-051, I-055) | Tốt | Trung bình | Mạnh | Dễ thương, rộng người chơi; phải thiết kế kỹ để biết con nào khắc con nào |

**Kết quả (D-011):** chủ dự án không chọn hướng nào trong bảng mà chọn hướng riêng: các con vật được trừu tượng hoá thành binh chủng (I-056). Thần thoại bị loại; các hướng còn lại gác lại. Đối chiếu với tiêu chí: hướng con vật mạnh ở tiêu chí 9 (cá tính riêng), và đạt tiêu chí 8 nếu giữ nguyên tắc mỗi con vật một vai trò lấy từ đặc tính ai cũng biết (I-057).

## Ba câu hỏi để kiểm tra prototype

Sau mỗi lần chơi thử, trả lời ba câu này:

1. Trong ván vừa rồi, có lượt nào mình phải dừng lại suy nghĩ không?
2. Lúc thua (hoặc mất một quân), mình có biết mình sai ở đâu không?
3. Chơi xong mình có muốn chơi thêm ván nữa không?

Cả ba đều "có" thì lõi game ổn và đáng làm tiếp. Có câu nào "không" thì sửa lõi trước, chưa thêm tính năng.
