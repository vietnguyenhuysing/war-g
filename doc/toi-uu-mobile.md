# Tối ưu và danh sách kiểm tra cho game mobile

**Trạng thái:** các việc ưu tiên 1 đã làm ngày 2026-11-17 (D-115); các việc còn lại là kế hoạch. Số đo là đo trên máy tính, phải đo lại trên điện thoại thật.

Trang này có hai phần: kế hoạch để game chạy mát và ít hao pin (phần 1 đến 4), và danh sách những thứ một game mobile tốt cần có (phần 5), kèm tình trạng hiện tại của game mình.

## 1. Tóm tắt

- **Game theo lượt thì phần lớn thời gian là đứng yên** chờ người chơi suy nghĩ. Hiện game vẽ lại cả màn hình khoảng 45 đến 60 lần mỗi giây kể cả khi không có gì đổi. Đây là nguồn nóng máy và hao pin lớn nhất, và cũng dễ sửa nhất: **chỉ vẽ khi có thay đổi**.
- Việc thứ hai là **dừng hẳn khi app chạy ngầm** (nghe điện thoại, chuyển app, tắt màn hình) và lưu ván lại.
- Việc thứ ba là **máy đánh không được làm đứng hình**: tính nước đi chia nhỏ hoặc tính ở luồng riêng.
- Các việc còn lại (gom hình, rút gọn thư viện) làm khi có hình thật và khi đóng gói app.

## 2. Số đo hiện tại (2026-11-17)

Đo bằng Chromium không giao diện trên máy tính Windows, khung 375 x 812, mật độ điểm ảnh 3. Điện thoại yếu hơn máy tính nhiều lần, nên các số này chỉ để so trước và sau khi sửa.

| Chỉ số | Số đo | Nhận xét |
|---|---|---|
| Khung hình mỗi giây khi đứng yên | khoảng 45 (bình thường là 60) | Nên gần 0: không có gì đổi thì không cần vẽ |
| Thời gian vẽ lại toàn bộ sau mỗi thao tác | khoảng 5 mili giây | Xoá rồi tạo lại khoảng 260 hình mỗi lần. Trên điện thoại có thể lên 20 đến 30 mili giây, đủ làm khựng một khung hình |
| Số hình trên màn hình | khoảng 260 | Ổn với bản đồ 12 x 16; bản đồ 30 x 20 sẽ gấp 3 |
| Bộ nhớ JavaScript | khoảng 31 MB | Ổn |
| Ảnh nền (texture) | 43, không tăng sau 50 lần vẽ lại | Không rò bộ nhớ ảnh |
| Cỡ khung vẽ | 720 x 1559 điểm ảnh | Vẽ ở độ phân giải thấp rồi phóng lên màn hình: nhẹ cho card đồ hoạ |
| Dung lượng mã game | khoảng 1,5 MB (nén khoảng 0,35 MB) | Phần lớn là thư viện Phaser |

Sau khi làm ba việc ưu tiên 1 (2026-11-17), đo lại cùng cách:

| Chỉ số | Trước | Sau |
|---|---|---|
| Số lần vẽ trong 5 giây đứng yên | khoảng 225 (45 mỗi giây) | **0** |
| Vòng vẽ khi đứng yên | luôn chạy | nghỉ hẳn |
| Số khung hình tối đa khi kéo bản đồ | 60 mỗi giây | 30 mỗi giây |
| Thời gian máy làm việc trong 5 giây đứng yên | khoảng 0,26 giây (chỉ riêng mã game) | khoảng 0,01 giây |

## 3. Kế hoạch tối ưu

| Ưu tiên | Việc | Vì sao | Đạt khi | Làm lúc |
|---|---|---|---|---|
| 1 | **Đã làm** (D-115). **Chỉ vẽ khi có thay đổi** (I-641): đứng yên thì cho vòng vẽ nghỉ; chạm, kéo, thu phóng, hiệu ứng thì đánh thức; hiệu ứng chạy xong thì nghỉ lại | Nguồn nóng máy lớn nhất | Đứng yên gần 0 khung hình mỗi giây | Ngay, trước máy đánh |
| 1 | **Đã làm** (D-115), trừ nhạc vì chưa có âm thanh. **Dừng khi chạy ngầm** (I-642): tab ẩn hoặc app vào nền thì dừng vẽ, dừng nhạc, lưu ván; mở lại thì vào đúng chỗ | Không hao pin khi không chơi; không mất ván khi có cuộc gọi | Chuyển app 1 phút rồi quay lại: ván còn nguyên, máy không nóng | Ngay |
| 1 | **Đã làm** (D-115). **Card đồ hoạ chế độ tiết kiệm** (I-643): xin card đồ hoạ tiết kiệm điện, giới hạn tối đa 30 khung hình mỗi giây khi có hiệu ứng | Game theo lượt không cần 60 khung hình | Hiệu ứng vẫn mượt, máy mát hơn | Ngay |
| 1 | **Đã làm** (D-116). **Máy đánh không làm đứng hình** (I-644): chia việc tính nước đi theo từng khung hình hoặc tính ở luồng riêng (Web Worker); giới hạn thời gian nghĩ mỗi lượt | Tính cả đội hình cùng lúc dễ đứng hình vài giây trên máy yếu | Lượt máy không có khoảng nào đứng hình quá 100 mili giây | Khi làm máy đánh |
| 2 | **Không xoá vẽ lại toàn bộ** (I-645, I-652): giữ các hình, chỉ sửa cái đổi (ô tô vùng đi, quân vừa đi, thanh máu); thay 192 hình nhận chạm bằng một vùng nhận chạm | Bớt việc cho bộ thu gom rác, bớt khựng | Mỗi thao tác dưới 2 mili giây trên máy tính | Khi bản đồ lớn hơn hoặc thấy khựng |
| 2 | **Gom hình vào một tấm (atlas), ảnh nén** (I-646): khi có hình thật (phase 4), gom hình nhân vật, ô, nhà vào vài tấm lớn; dùng định dạng nén; cỡ ảnh vừa đủ | Ít lần vẽ, ít bộ nhớ, tải nhanh | Dưới khoảng 20 lần vẽ mỗi khung | Phase 4 |
| 2 | **Chữ số bằng phông ảnh (bitmap font)** (I-647): số con trên quân, số lương thực | Mỗi chữ thường tạo một khung vẽ riêng, tốn bộ nhớ | Số trên quân không tạo khung vẽ mới | Phase 4 |
| 3 | **Rút gọn thư viện Phaser** (I-648): bản dựng chỉ gồm phần game dùng | Mã 1,5 MB, app tải và mở chậm hơn | Mã dưới 1 MB | Phase 7 |
| 3 | **Tải dần theo vùng** (I-649): hình và âm thanh của vùng nào tải khi vào vùng đó | Mở game nhanh, ít bộ nhớ | Mở game dưới 3 giây trên máy tầm trung | Phase 7 |

**Lưu ý cho hiệu ứng về sau (I-651):** khi vòng vẽ đang nghỉ thì hiệu ứng (tween) cũng đứng yên. Mỗi hiệu ứng phải đánh thức vòng vẽ trong lúc chạy (hàm `wake` của cảnh trận) rồi để nó nghỉ lại khi xong. Quên bước này thì hiệu ứng bị đơ.

## 4. Đo trên điện thoại thật

- **Máy thử:** ít nhất một máy Android yếu (RAM 3 đến 4 GB, Android 10 hoặc 11) và một máy tầm trung. Game chạy tốt trên máy yếu thì mát trên máy tốt.
- **Cách đo khi còn là trang web:** cắm điện thoại vào máy tính qua cáp, bật gỡ lỗi USB, mở Chrome trên máy tính ở chrome://inspect để xem khung hình mỗi giây, thời gian vẽ, bộ nhớ ngay trên điện thoại.
- **Cách đo khi đã là app (phase 7):** công cụ đo hiệu năng của Android Studio (CPU, bộ nhớ, năng lượng).
- **Thử nóng máy:** chơi liền 20 đến 30 phút, ghi phần trăm pin trước và sau, sờ máy; thử cả khi bật chế độ tiết kiệm pin (máy sẽ hạ tốc độ).
- **Thêm vào bài thử tự động** (I-650): một bài đo khung hình khi đứng yên và thời gian vẽ lại, báo hỏng nếu vượt ngưỡng, để không lỡ tay làm game nặng lên.

## 5. Danh sách kiểm tra một game mobile tốt

Cột "Hiện tại" là tình trạng ngày 2026-11-17. Phase theo trang Lịch phase.

### Hiệu năng, pin, nhiệt

| Mục | Hiện tại | Phase |
|---|---|---|
| Đứng yên thì không vẽ lại | **có** (D-115, có bài thử tự động) | xong |
| Chạy ngầm thì dừng hẳn | **có** (D-115); nhạc thì chờ phase 4 | xong |
| Không đứng hình khi máy tính nước đi | **có** (D-116): mỗi lần chỉ tính một nước, chậm nhất 4,5 mili giây trên máy tính; chưa đo điện thoại thật | xong |
| Chạy mượt trên máy Android yếu | chưa thử máy thật | 2 trở đi |
| Bộ nhớ không tăng dần khi chơi lâu | ảnh nền không tăng; chưa thử chơi lâu | 3 |

### Màn hình và chạm

| Mục | Hiện tại | Phase |
|---|---|---|
| Nút đủ lớn (khoảng 44 đến 48 điểm), việc chính trong vùng ngón cái | có (I-625, I-626) | xong |
| Chừa tai thỏ, thanh vuốt | có | xong |
| Nhiều cỡ màn hình, xoay máy | có (I-630); máy ngang chưa nhắc xoay dọc (I-631) | 3 |
| Không chỉ dùng màu để phân biệt | có (I-629) | xong |
| Khoá màn hình dọc khi là app | chưa | 7 |
| Nút Quay lại của Android: lùi một bước hoặc hỏi thoát game, không thoát ngay | chưa | 7 |

### Gián đoạn và lưu

| Mục | Hiện tại | Phase |
|---|---|---|
| Tự lưu ván sau mỗi việc; tắt app mở lại vẫn chơi tiếp | **có** (D-115): lưu trong bộ nhớ của trình duyệt, có số phiên bản và dấu vân tay của bản đồ | xong (bản app Android cần thử lại) |
| Có cuộc gọi, chuyển app: tạm dừng, không mất gì | **có** trên trình duyệt (ẩn thì lưu, hiện thì vẽ tiếp); chưa thử trên điện thoại thật | 3 |
| Cập nhật app không mất tiến độ (dữ liệu lưu có số phiên bản) | một phần: ván lưu đã có số phiên bản, đổi số thì bỏ ván cũ chứ chưa chuyển đổi; tiến độ dài hạn chưa có | 6 |
| Sao lưu tiến độ lên mạng (tài khoản Google) | chưa | 8 |

### Âm thanh, rung, cài đặt

| Mục | Hiện tại | Phase |
|---|---|---|
| Nhạc và tiếng hiệu ứng chỉnh riêng, tắt được | chưa có âm thanh | 4 |
| Dừng âm thanh khi chạy ngầm | chưa | 4 |
| Rung nhẹ khi đánh trúng, tắt được | chưa | 4 |
| Màn cài đặt: âm lượng, rung, cỡ chữ (I-633), ngôn ngữ, xoá dữ liệu | chưa | 6 |

### Người mới và nội dung

| Mục | Hiện tại | Phase |
|---|---|---|
| Dạy chơi trong màn đầu, không đọc chữ dài | đã thiết kế (màn 1 đến 3 vùng 1 là màn làm quen, D-095) | 3 |
| Chữ tách khỏi code để dịch về sau | chưa (chữ đang viết thẳng trong code) | 6 |
| Không mạng vẫn chơi được (trừ quảng cáo) | có, game chạy hết trên máy | giữ |

### Ổn định và báo lỗi

| Mục | Hiện tại | Phase |
|---|---|---|
| Bài thử luật và bài thử giao diện chạy được bằng một lệnh | có (10 bài luật, 18 lần chạy giao diện) | giữ |
| Báo lỗi tự động khi game bị văng trên máy người chơi | chưa | 7 |
| Thống kê tối thiểu (màn nào nhiều người bỏ), có xin phép và ghi trong chính sách quyền riêng tư | chưa | 7 |

### Lên Google Play (cần tra lại quy định lúc làm phase 7)

| Mục | Ghi chú |
|---|---|
| Tài khoản nhà phát triển | Phí một lần; tài khoản cá nhân mới phải cho người thử kín một thời gian trước khi phát hành chính thức (đã ghi ở Lịch phase) |
| Bản dựng nhắm phiên bản Android mới theo quy định của Google | Google nâng mức này hằng năm |
| Trang chính sách quyền riêng tư và mục "an toàn dữ liệu" | Bắt buộc, nhất là khi có quảng cáo (I-584) |
| Phân loại độ tuổi | Có quảng cáo, mua trong game thì phải khai đúng; nếu nhắm cả trẻ em thì quảng cáo phải theo quy định riêng cho gia đình |
| Mua trong game qua hệ thống thanh toán của Google, xác minh giao dịch | Khi làm mua trong game |
| Biểu tượng, ảnh chụp màn hình, ảnh bìa, mô tả | Có thể dùng skill web-asset-generator (I-637) |

### Gian lận và bảo mật

| Mục | Ghi chú | Phase |
|---|---|---|
| Dữ liệu lưu trên máy khó sửa tay (sao, hạt giống) | Game chơi một mình nên chỉ cần mức nhẹ | 6 |
| Thưởng quảng cáo và mua trong game xác nhận được | Tránh nhận thưởng không xem quảng cáo | 8 |

## 6. Thứ tự đề xuất

1. **Đã làm 2026-11-17**: ba việc ưu tiên 1 (chỉ vẽ khi có thay đổi, dừng khi chạy ngầm, chế độ tiết kiệm) và bài đo tự động (I-650). Máy đánh sẽ chạy trên nền đã nhẹ.
2. Khi làm máy đánh: máy đánh không làm đứng hình.
3. Phase 3: tự lưu, tạm dừng khi có cuộc gọi, thử máy Android thật.
4. Phase 4: gom hình, phông ảnh cho số, âm thanh và rung có nút tắt.
5. Phase 6 và 7: cài đặt, dịch, rút gọn thư viện, báo lỗi, các mục của Google Play.
