# Máy đánh

Máy đánh là bộ não điều khiển phe Ngoài vườn khi bạn chơi với máy. Bảng độ khó cũng dùng chính bộ não này để chơi thay người chơi. Code nằm ở `game/src/core/ai.ts`; mọi con số chỉnh được nằm trong `AI_CONFIG` ở đầu file.

Liên quan: D-116 (máy đánh), D-130 (máy hiền), D-187 (mức máy), D-197 (máy chơi thay), D-198 (máy khôn), D-200 (cận thị, đoán nước, bao vây, đổi quân). Kết quả đo ở trang [Độ khó](do-kho.md).

## Tóm tắt nhanh

| Câu hỏi | Trả lời |
|---|---|
| Máy có ăn gian không? | Không. Máy đi đúng luật như người: không thêm lương thực, không nhìn xuyên sương mù, quân bạn nó không thấy thì nó không đánh |
| Máy nghĩ mấy nước? | Một nước một lần. Mỗi lần nó chấm điểm mọi nước của mọi quân chưa đi, làm nước điểm cao nhất, rồi chấm lại từ đầu |
| Máy khó hơn bằng cách nào? | Hai đường: **gọi quân** nhiều hơn, mạnh hơn (mức máy) và **cách đánh** khôn hơn (bản Thường cận thị, bản Khó dồn đòn, bản Siêu khó thêm nhử, đoán nước, bao vây, đổi quân) |
| Chỉnh ở đâu? | Từng bản đồ: mục Mức máy, Chỉnh tay, Cách đánh trong công cụ vẽ. Chung cho mọi màn: `AI_CONFIG` |

## Một lượt của máy

```
Đầu lượt máy
  │
  ├─▶ 1. Giao mục tiêu cho từng quân
  │       quân chiếm nhà → chia nhau các nhà
  │       quân đánh      → con địch mình khắc chế
  │
  ├─▶ 2. Với từng quân chưa đi, thử mọi ô đi tới được × mọi việc ở ô đó
  │       (đánh ai, chiếm nhà, thả quân, đứng chờ) → chấm điểm từng cách
  │
  ├─▶ 3. Làm MỘT nước điểm cao nhất
  │       còn quân chưa đi → quay lại bước 1
  │
  ├─▶ 4. Gọi thêm quân (nếu mức máy cho phép)
  │
  └─▶ Hết lượt
```

Mỗi lần chỉ làm một nước nên điện thoại không đứng hình lúc máy nghĩ, và màn hình kịp vẽ từng bước (I-644).

## Máy chấm điểm một nước thế nào

Điểm tính bằng **lương thực**: con chó giá 4.000 thì làm nó mất nửa máu được khoảng 2.000 điểm.

| Cộng điểm | Bao nhiêu |
|---|---|
| Máu gây cho địch | Phần máu mất × giá con địch |
| Hạ hẳn một con | Thêm 35% giá con đó |
| Đánh kẻ đang chiếm nhà mình | Thêm theo giá nhà, nhân 1.5 |
| Bảo vệ quân chiếm nhà của mình (màn thủ) | Thêm theo giá quân chiếm nhà |
| Chiếm nhà | 25% giá nhà khi bắt đầu, phần còn lại theo máu nhà trừ được |
| Chiếm nhà cuối cùng (thắng luôn) | 1.000.000 |
| Đi gần mục tiêu hơn | 140 mỗi bước |
| Đứng trên nhà mình để hồi máu | Theo phần máu hồi được |

| Trừ điểm | Bao nhiêu |
|---|---|
| Máu mình mất do bị đánh trả | Phần máu mất × giá quân mình |
| Rủi ro bị đánh ở ô đứng cuối lượt | Máu có thể mất × độ sợ (bảng dưới) |
| Đổi chỗ không có lý do | 30 |
| Đứng chắn nhà gọi quân của mình | 400 |
| Quân giữ chỗ bỏ vị trí | 1.500 |

Cộng thêm một chút ngẫu nhiên (tối đa 25 điểm) để máy không đi y hệt mỗi ván.

### Độ sợ rủi ro

| Kiểu quân (đặt trong công cụ vẽ) | Độ sợ | Hành vi |
|---|---|---|
| Tấn công | 0.55 | Đi tìm địch đánh, nhưng tránh chỗ bị nhiều quân bạn đánh tới |
| Giữ chỗ | 0.10 | Quanh quẩn cách nhà không quá 3 ô, ai tới gần thì đánh |
| Đứng yên | 0 | Không đi, chỉ đánh kẻ đứng sát (như trùm) |

**Bớt sợ dần:** từ vòng 8, mỗi vòng độ sợ giảm 7%, thấp nhất còn 30%. Nhờ vậy hai bên không đứng nhìn nhau tới hết lượt.

## Gọi quân: mức máy

| Mức | Mỗi lượt gọi tối đa | Đông hơn bạn tối đa | Tổng quân tối đa | Chọn quân |
|---|---|---|---|---|
| 1, hiền | 1 | 1 con | 14 | ưu tiên quân rẻ |
| 2, vừa | 2 | 3 con | 20 | rẻ và mạnh lẫn lộn |
| 3, hung hăng | không giới hạn | không giới hạn | 99 | quân mạnh nhất |

**Máy gọi quân bao nhiêu (D-230, D-231):** máy gọi liên tục, mỗi lượt không giới hạn, chỉ dừng khi quân của nó bằng quân người chơi cộng 2 con (Thường), 4 con (Khó), 6 con (Siêu khó). Ví dụ bản Thường người chơi có 4 quân thì máy có tối đa 6. Quân máy còn dưới 25% máu không tính. Mức máy chỉ còn quyết cách chọn quân; bảng mức máy dưới đây chỉ còn đúng cột chọn quân, và số quân gọi mỗi lượt ở màn thủ.

Ô **Chỉnh tay** trong công cụ vẽ ghi đè hai cột "mỗi lượt gọi" và "đông hơn". Ở màn thủ (màn 6, máy là bên tấn công) không có giới hạn đông hơn; núm chỉnh là số quân gọi mỗi lượt và vòng bắt đầu được gọi từng loại quân.

**Chọn loài nào:** máy chấm từng loài theo mức khắc chế với quân bạn đang có. Nó cộng điểm nếu còn thiếu quân chiếm nhà, cộng hoặc trừ theo giá tuỳ mức máy, và ưu tiên nhà gọi quân gần chỗ đang đánh.

**Lương thực không phải nút chỉnh:** đo thử thấy cho máy thêm 2.000 hoặc 4.000 lương thực đầu màn không đổi gì, vì máy bị giới hạn ở số quân được gọi chứ không thiếu tiền.

## Cách đánh theo bản (D-198, D-200)

Bảy cách đánh, bật tắt riêng từng cái cho từng bản đồ (mục **Cách đánh** trong công cụ vẽ). Chỉ phe máy dùng; máy chơi thay người chơi không dùng. Màn 1 đến 3 (màn làm quen) tắt cả.

| Cách đánh | Thường (từ màn 4) | Khó | Siêu khó |
|---|---|---|---|
| Cận thị | **bật** | tắt | tắt |
| Dồn đòn | tắt | **bật** | **bật** |
| Nhử | tắt | tắt | **bật** |
| Đoán nước | tắt | tắt | **bật** |
| Bao vây | tắt | tắt | **bật** |
| Đổi quân | tắt | tắt | **bật** |
| Rút về | tắt | tắt | tắt |

Ý chung: bản Thường máy đánh **hớ hênh** để người chơi học cách phạt; bản Khó máy **dứt điểm** gọn; bản Siêu khó máy **tính toán**: gài bẫy, đoán trước, vây, và chịu đổi quân khi đáng.

Bản Siêu khó màn 5, 6, 9 đã tăng số máy để bù phần nhử làm dễ đi (D-199): xem bảng "Số máy đã chọn" ở trang [Độ khó](do-kho.md).

### Dồn đòn

```
M = mèo máy, C = chó của bạn (280 máu), x = chó đã bị hạ

Máy thường:   M C   chó còn 76
              M C   chó còn 76
  Mỗi mèo đánh một con: bạn còn 2 chó, về nhà hồi máu được.

Máy khôn:     M C   chó còn 280 (không bị đánh)
              M x   hai mèo dồn vào con này, hạ gọn
  Bạn mất hẳn 1 chó.
```

Cách chấm: đánh kẻ đã mất máu thì điểm được nhân thêm, kẻ càng ít máu nhân càng nhiều (tới 1.6 lần). Đòn chưa hạ được nhưng các quân máy chưa đi đủ sức hạ nốt trong lượt thì được thưởng thêm 25% giá kẻ đó.

### Nhử

```
. M .     M = mèo máy (canh sẵn)
M s .     s = sóc máy, mồi (giá 3.000)
. . .
. . C     C = chó của bạn (giá 4.000)

Chó lao vào đánh sóc → lượt sau hai mèo xông ra đánh chó.
```

Một ô được tính là nhử khi đủ ba điều:

1. Con mồi **rẻ hơn** con địch bị nhử, và **không phải quân chiếm nhà** (kiến, chuột còn việc đi chiếm).
2. Con địch **đánh tới được** con mồi ở ô đó.
3. Mọi ô con địch có thể đứng để đánh đều có **từ 2 quân máy còn khoẻ** đánh tới ở lượt sau.

Đủ ba điều thì nước đó được cộng nửa giá con địch bị nhử.

### Cận thị (bản Thường)

Máy chỉ sợ rủi ro ở chỗ đứng bằng 35% so với bình thường, và cộng thêm phần ngẫu nhiên lớn (tới 600 điểm, trong khi một con quân giá 1.000 đến 7.000). Kết quả: phần lớn nước vẫn hợp lý, nhưng thỉnh thoảng máy đứng hớ hênh hoặc bỏ lỡ một đòn. Cùng một thế cờ, máy thường luôn đi đúng một nước; máy cận thị có lúc đánh, có lúc đứng chờ.

### Đoán nước (bản Siêu khó)

Máy thường sợ **mọi** quân bạn đánh tới được chỗ nó đứng, cộng dồn hết. Thực ra mỗi quân bạn chỉ đánh được một lần, và sẽ chọn miếng ngon nhất. Máy đoán nước chỉ sợ những quân bạn mà **nó là miếng ngon nhất** (hoặc gần ngon nhất, từ 80% trở lên).

```
. M .     M = mèo máy (giá 5.000), c = chuột máy (giá 2.000)
. . c     C = chó của bạn
. C .

Chó đánh chuột lời hơn đánh mèo (xe jeep thắng bộ binh, thua xe tăng).
Máy thường: mèo sợ chó, không dám đứng đó.
Máy đoán nước: chó sẽ đánh chuột, mèo cứ đứng.
```

Nhờ vậy máy bớt sợ hão, tiến lên mạnh hơn, và chỉ dè chừng đúng chỗ quân mình là miếng ngon.

### Bao vây (bản Siêu khó)

Quân bạn còn từ nửa máu trở xuống, hoặc đang chiếm nhà của máy, thì máy được thưởng khi đứng sát chặn một lối của nó (15% giá con đó), thêm 30% nếu chặn nốt lối cuối, vây kín. Quân không đi xuyên qua quân địch, nên bị vây kín là không về nhà hồi máu được.

```
. s .     s = sóc máy
s k s     k = kiến của bạn, còn ít máu
. s .     Bốn lối đều chặn: kiến không thoát, không ai tới cứu được.
```

### Đổi quân (bản Siêu khó)

Đòn hạ chắc được một quân **đắt hơn** quân máy, hoặc quân **đang chiếm nhà** của máy, thì được thưởng thêm 40% giá con đó, và rủi ro bị đánh ở chỗ đứng sau đòn chỉ tính 40%. Máy chịu đứng vào chỗ nguy hiểm để đổi một con chuột lấy một con chó của bạn.

### Rút về (đang tắt)

```
N . .     N = nhà của máy
↑ . .     m = mèo máy còn 60/320 máu
↑ . .     k = kiến của bạn
m . .
. k .     Kiến đánh tới được ô của mèo → mèo chạy 3 ô về nhà N
```

Quân máy chỉ rút khi đủ ba điều: còn từ 3/10 máu trở xuống; đang đứng chỗ quân bạn đánh tới được; trong tầm đi có nhà của máy. Khi rút, nó thôi tiến lên và đứng trên nhà để đầu lượt sau hồi máu (máy trả lương thực như người).

Đang tắt vì đo được làm máy yếu đi: quân rút về bỏ trận vài lượt, bạn tranh thủ lấn tới. Rút về làm máy **trông** khôn hơn, chưa chắc làm máy **khó** hơn.

## Đo dồn đòn, rút về, nhử (D-198)

Tỉ lệ thắng của người chơi chuẩn, 40 ván mỗi ô, đo ngày 2026-11-29 (sau khi cấm quân chiếm nhà làm mồi và chỉ rút khi bị doạ). **Số càng nhỏ (ô càng nhạt) thì máy càng khó.**

| Bản \ Kiểu máy | Tắt | Chỉ dồn đòn | Chỉ rút về | Chỉ nhử | Cả ba |
|---|---|---|---|---|---|
| Màn 4 Khó | 100% | 98% | 93% | 68% | 60% |
| Màn 5 Khó | 70% | 73% | 70% | 78% | 80% |
| Màn 5 Siêu khó | 48% | 70% | 70% | 80% | 83% |
| Màn 9 Khó | 85% | 75% | 95% | 93% | 93% |
| Màn 9 Siêu khó | 57% | 63% | 78% | 70% | 70% |
| Màn 6 Siêu khó | 48% | 43% | 57% | 50% | 68% |

Đọc bảng:

- **Dồn đòn** giữ hoặc tăng độ khó (màn 9 Khó, màn 6 Siêu khó). Màn 5 Siêu khó lệch, có thể do 40 ván còn dao động.
- **Nhử** tuỳ bản đồ: màn 4 Khó khó hơn hẳn, màn 5, 9 lại dễ đi. Máy chơi thay người chơi tính rủi ro nên ít khi cắn mồi; người thật có thể dễ bị nhử hơn, cần chơi thử.
- **Rút về** làm máy yếu đi ở hầu hết các bản.

## Máy chơi thay người chơi (bảng độ khó)

Bảng độ khó cho máy chơi phe Trong nhà theo kiểu **người chơi chuẩn**, giống người vừa mở tới màn:

| Lúc | Gọi quân |
|---|---|
| Chưa thắng thế | Mỗi lượt tối đa 1 quân |
| Đã thắng thế (giữ từ 3/4 số nhà) | Thả cửa, như người dồn quân kết thúc ván (D-197) |

Máy chơi thay dùng chung bộ não với máy địch nhưng **không** dùng máy khôn, không đọc câu nhắc, không bị bất ngờ khi quân địch tới muộn. Vì vậy số trong bảng độ khó là ước lượng; con số thật phải chơi thử.

## Chỗ yếu đã biết

| Chỗ yếu | Hậu quả | Ý tưởng |
|---|---|---|
| Không tính chuỗi nhiều nước; đoán nước chỉ đoán người chơi đánh ai, chưa thử hết lượt người chơi | Không có mưu nhiều bước | I-767, I-770 (đã làm một phần) |
| Tích lương thực không tiêu khi đang thua thế | Cuối ván địch có 40.000 đến 50.000 lương thực để không | I-765 |
| Không biết cho quân lên máy bay vận chuyển | Màn 8 máy chơi thay ván nào cũng hoà | |
| Chưa có tính cách riêng theo trùm, theo màn | Máy màn nào cũng đánh một kiểu | I-768 |
