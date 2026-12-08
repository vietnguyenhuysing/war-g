# Sơ đồ màn hình app

**Trạng thái: bản nháp, chỉ là ý tưởng, chưa code.** Lập ngày 2026-12-01. Gom mọi màn hình của app vào một chỗ: cái nào đã có trong game, cái nào để phase nào làm (theo [Lịch phase](../roadmap.md)). Không có gì ở đây là đã chốt, trừ các phần ghi mã quyết định D-xxx. Ý tưởng mới nảy ra khi vẽ trang này: I-776 đến I-783.

Mock từng màn hình trong khung điện thoại: trang [Mock màn hình](../html/mockup-app.html) (I-820).

Theo lịch thì phần lớn các màn hình ngoài trận chỉ làm từ phase 6, sau khi ván đấu đã được xác nhận là vui. Trang này để nhìn trước toàn cảnh, tránh làm sảnh và trận theo kiểu về sau phải đập đi.

## 1. Một lần chơi đi qua những đâu

Đường chính, từ lúc mở app tới lúc đánh xong một màn. Màu ô theo chú thích ở phần 2.

<!--luong-->
1. Mở game · phase 4 · Lần đầu: cảnh hạ máy xuống tầm con kiến (I-748), chạm là bỏ qua
2. Sảnh · đã có · Nút to Chơi tiếp hoặc Đánh tiếp (D-191)
3. Bảng trước trận · đã có, bản sớm (D-212) · Mục tiêu, luật màn, độ khó, nút Vào trận (I-302)
4. Trận · đã có · Bản đồ, quân, gọi quân, lượt máy
5. Bảng kết quả · đã có · Thắng: sang màn sau; thua: đánh lại

Quy tắc giữ cho đường này ngắn (I-777): đang có ván dở thì từ sảnh vào trận chỉ một chạm (như bây giờ); chưa có ván dở thì tối đa hai chạm (Chơi tiếp, Vào trận). Màn hình mới chỉ được mọc ra bên cạnh đường này, không được chen vào giữa.

## 2. Cây màn hình

Mỗi ô là một màn hình hoặc một bảng nổi. Ô con là chỗ đi tới từ ô cha. Bảng nổi (trượt lên hoặc hiện đè, đóng lại là về đúng chỗ cũ) được ghi rõ là "bảng".

<!--so-do-->
- Mở game · phase 4 · Lần đầu chạy cảnh hạ máy (I-748), lần sau vào thẳng sảnh. Cầm máy ngang thì nhắc xoay dọc (I-631). Bản có quảng cáo thì lần đầu hỏi đồng ý quảng cáo và quyền riêng tư, sau cảnh mở game (I-783, phase 8)
  - Sảnh · đã có, bản đầy đủ với số mẫu (D-191, D-224) · Tên game, dòng vùng và tổng sao, thẻ màn sắp chơi, sa bàn thu nhỏ của màn (D-262), nút Chơi tiếp, Chọn màn, Cài đặt. Nền là phòng của màn sắp chơi. Phần lớn dần theo phase: xem phần 3
    - Bảng trước trận · đã có, bản sớm (D-212); đủ ở phase 6 · Bảng trượt lên (I-302). Bản sớm: mục tiêu, luật màn (dời bảng luật D-168 ra trước trận), chọn độ khó, nút Vào trận. Phase 6 thêm cấp địch, ba sao, kỹ năng mang theo (D-091), thể lực tốn (D-090), nút Quét nhanh khi màn đã đủ 3 sao (I-778)
      - Trận · đã có · Bản đồ kéo và chụm, bản đồ thu nhỏ, gọi quân, Hoàn tác, Kết thúc lượt, lượt máy có khung cam
        - Bảng luật màn · đã có (D-168) · Vào từ bảng trước trận thì không hiện nữa (D-212); vẫn hiện khi bấm Màn sau hoặc Ván mới trong trận (I-842), và chạm dòng lượt để xem lại
        - Bảng thông tin quân và ô · đã có (D-142) · Giữ 1 giây thì hiện
        - Menu ⋯ · đã có · Bản đồ thu nhỏ, chơi với máy hay hai người, Về sảnh, Ván mới. Phase 4 thêm tắt tiếng nhanh
        - Chuyền máy · đã có (I-614) · Hai người chung máy: che bản đồ khi đổi lượt
        - Chi tiết loài · phase 6 · Nhấn giữ lâu hơn hoặc chạm vào bảng thông tin thì mở trang chi tiết loài (I-320), cùng trang với tab Bầy thú
        - Bảng kết quả: thắng · đã có, bản gọn · Bây giờ: câu thắng, mở bản khó hơn, Màn sau, Chơi lại, Về sảnh. Phase 6 thêm sao, hạt giống, xu, thanh cấp bảng sao. Phase 8 thêm nút xem quảng cáo nhân đôi xu (I-586)
        - Bảng kết quả: thua · đã có, bản gọn · Bây giờ: câu thua, Ván mới, Về sảnh. Phase 6: thua 3 lần cùng màn thì hiện gợi ý cứu trợ khi kẹt (D-093)
      - Kết quả quét nhanh · phase 6 · Bảng nhỏ báo nhận được gì, không vào trận
    - Chọn màn · đã có (D-191) · Ba bản độ khó, 10 màn hai cột, màn có ván dở có dấu ⏸
      - Các vùng · vùng 2 · Khi có vùng 2: chọn màn thành slideshow các vùng, vùng chưa mở có ổ khoá và điều kiện mở (I-307, I-310). Nút Chơi tiếp vẫn nằm dưới (I-309)
        - Trong một vùng · vùng 2 · Đường màn chơi trên cảnh rộng, kéo ngang (I-311)
    - Cài đặt · đã có · Bây giờ: hình thử, chơi với máy hay hai người. Phase 4: nhạc, tiếng, rung. Sau đó: cỡ chữ (I-633), ngôn ngữ
      - Góp ý · phase 7 · Nút gửi góp ý kèm màn, vòng, ảnh chụp màn hình, cho người chơi bản phát hành thử (I-782)
    - Bầy thú (tab) · phase 6 · Lưới thẻ loài ba cột, loài chưa mở có ổ khoá (I-314, I-315)
      - Chi tiết loài · phase 6 · Ba tab Chỉ số, Khắc chế, Cường hoá (I-316 đến I-319); cường hoá bằng hạt giống, thăng hạng ở cấp 4 và 7 (D-077)
      - Bảng sao · phase 6 · Ô nâng, cấp bảng sao, kỹ năng mang theo (D-084, D-091). Đặt chung trong tab Bầy thú để mọi việc làm quân mạnh lên nằm một chỗ (I-779)
    - Nhiệm vụ (tab) · phase 6 · (I-189)
    - Shop (tab) · phase 6 · Bán item, đồ trang bị bằng tiền thắng trận (I-188, I-202). Chỉ thêm tab khi có đủ hàng để bán (I-780)
    - Hết thể lực · phase 6 · Bảng nổi khi bấm vào trận mà không đủ thể lực (D-089): còn bao lâu thì hồi
    - Quà hằng ngày · phase 8 · Nút nổi bên phải sảnh, không tự bật che màn hình, chấm báo chỉ khi có quà nhận ngay (I-186, I-303)
    - Xem quảng cáo nhận thưởng · phase 8 · Nút nổi bên phải sảnh, luôn tự nguyện (I-187, I-583)

## 3. Sảnh lớn dần theo phase

Chỗ nút Chơi tiếp giữ nguyên qua mọi phase (I-300); mục mới chỉ thêm vào chỗ trống.

| Mốc | Sảnh có thêm gì | Ý tưởng |
|---|---|---|
| Đã có | Tên game (tạm "Bầy thú"), dòng vùng và tổng sao, thẻ màn sắp chơi, đội mình, Chơi tiếp, Chọn màn, Cài đặt | D-191 |
| Đã có, số mẫu (D-224) | Bố cục đầy đủ như mock 4: thanh trên thể lực, xu, hạt giống (số mẫu), nút ⚙, thanh vùng mở danh sách màn, nút nổi quà và quảng cáo, thanh tab bốn tab. Chưa có tên game to (chờ logo) | I-870 |
| Phase 4 | Nền phòng bằng hình thật, quân làm trò khi chạm (ngủ gật khi để lâu), tên game ghép bằng đồ vật tí hon, nhạc | I-751, I-752 |
| Phase 6 | Thanh trên: sao, xu, hạt giống, thể lực. Thanh tab dưới cùng, nút Chơi tiếp đứng ngay trên thanh tab | I-301, I-780 |
| Phase 8 | Hai nút nổi bên phải: quà hằng ngày, xem quảng cáo nhận thưởng | I-303 |
| Có vùng 2 | Slideshow các vùng thay cho nút Chọn màn | I-307, I-309 |

## 4. Nguyên tắc cho mọi màn hình

- **Vào trận nhanh:** có ván dở thì một chạm, không có thì hai chạm (I-777).
- **Mỗi màn hình một nút chính:** nút to nhất, nằm ở một phần ba dưới, trong tầm ngón cái (I-299).
- **Việc nhỏ thì dùng bảng nổi, không mở màn hình mới:** đóng lại là về đúng chỗ cũ (I-302). Nhiều bảng chồng nhau thì chỉ bảng trên cùng nhận chạm (I-632).
- **Không tự bật bảng che màn hình khi mở game** (I-303).
- **Không làm màn hình rỗng:** màn hình nào chưa có nội dung thật (shop chưa có hàng, nhiệm vụ chưa có) thì chưa có nút, không để khung "sắp có" (I-781).

## 5. Còn để ngỏ

- Thanh tab ở phase 6 nên có mấy tab. Sảnh mẫu hiện dùng bốn tab như mock 4 (D-224). Ý cũ là năm tab: Shop, Bầy thú, Đi, Nhiệm vụ, Thêm (I-301). Ý mới là bắt đầu với ba tab Bầy thú, Đi, Nhiệm vụ; Cài đặt ở nút góc trên thay cho tab Thêm (I-780).
- Bảng sao đặt trong tab Bầy thú (I-779) hay thành tab riêng. Sảnh mẫu hiện đặt trong tab Bầy thú (D-224).
- Đã xong: bảng trước trận làm bản sớm ngày 2026-12-03 (I-778, D-212), không chờ tới phase 6.
- Tên game và hình logo vẫn chờ chọn (I-101).
