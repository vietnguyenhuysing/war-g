#.. 2026-11-16: thay hướng bằng I-547 (địch cao hơn 3 đến 4 cấp, kỹ năng và nhánh bù lại); chờ làm xong hệ thống nâng cấp (D-078) |
2026-11-16: thay hướng bằng I-547 (địch cao hơn 3 đến 4 cấp, kỹ năng và nhánh bù lại); chờ làm xong hệ thống nâng cấp (D-078) |
Sổ ý tưởng

Mọi ý tưởng đều được ghi ở đây, kể cả ý tưởng có thể sẽ không dùng. Không xoá dòng nào, chỉ đổi trạng thái.

## Cách ghi

- Mỗi ý tưởng một dòng, mã số tăng dần (`I-001`, `I-002`, ...), không dùng lại mã.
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

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-001 | 2026-11-12 | Có thư mục `doc/` chứa mọi tài liệu | đã làm | Quy tắc 1 trong `CLAUDE.md` |
| I-002 | 2026-11-12 | Mọi ý tưởng phải được ghi lại và cất, dù có thể không dùng | đã làm | Quy tắc 2 trong `CLAUDE.md`; chính là file này |
| I-003 | 2026-11-12 | Dùng git để lưu lịch sử thay đổi của dự án | đã làm | Đã đồng ý 2026-11-12; quy tắc 3 trong `CLAUDE.md` (D-003) |
| I-004 | 2026-11-12 | Ghi nhật ký quyết định (`doc/decisions.md`): chốt gì, vì sao | đã làm | Đã đồng ý 2026-11-12; quy tắc 4 trong `CLAUDE.md` (D-004) |
| I-005 | 2026-11-12 | Mỗi tính năng phải chơi thử được rồi mới coi là xong | đã làm | Đã đồng ý 2026-11-12; quy tắc 5 trong `CLAUDE.md` (D-005) |
| I-006 | 2026-11-12 | Chốt phạm vi theo tuần; ý tưởng mới giữa tuần ghi vào sổ, không chen vào việc đang làm | đã làm | Đã đồng ý 2026-11-12; quy tắc 6 trong `CLAUDE.md` (D-006) |
| I-017 | 2026-11-12 | Claude tự commit sau mỗi phần việc xong, không cần hỏi từng lần | đã làm | Chủ dự án đồng ý 2026-11-12; ghi trong quy tắc 3 của `CLAUDE.md` (D-007) |
| I-035 | 2026-11-12 | Claude đóng vai chuyên gia game design, không chỉ là người code | đã làm | Ghi ở đầu `CLAUDE.md` (D-009) |
| I-036 | 2026-11-12 | Trước khi làm game, phải trả lời câu hỏi "thế nào là một game hay?" | đang xét | Bản nháp câu trả lời: [design-principles.md](design-principles.md); chờ góp ý |
| I-047 | 2026-11-12 | Có một file HTML trình bày các chủ đề thiết kế theo kiểu brainstorm; chủ đề đầu tiên là "Thế nào là 1 game hay" | đã làm | [brainstorm.html](html/brainstorm.html); chủ đề sau thêm vào cùng file |
| I-018 | 2026-11-12 | Đưa repo lên GitHub để có bản sao online và có link chia sẻ | mới | Hiện git chỉ ở local, chưa có remote. Cần chọn public hay private; push phải hỏi trước |

## Công nghệ và phát hành

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-007 | 2026-11-12 | Dùng Phaser 3 + TypeScript + Vite, đóng gói Android bằng Capacitor | đang xét | Chạy được trong trình duyệt nên dễ kiểm tra và chơi thử |
| I-008 | 2026-11-12 | Làm Android trước, iOS sau | đang xét | Máy Windows; build iOS cần máy Mac |
| I-009 | 2026-11-12 | Tạo tài khoản Google Play sớm (khoảng tuần 4) | mới | Phí 25 USD; cần kiểm tra lại quy định closed test cho tài khoản cá nhân mới |
| I-010 | 2026-11-12 | Quảng cáo / mua trong game để sau bản phát hành đầu | đang xét | Thêm vào sẽ kéo dài lịch 1–2 tuần |

## Game

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-011 | 2026-11-12 | Lịch trình 6 tuần cho một game casual nhỏ | gác lại | Không còn hợp sau khi chọn thể loại chiến thuật theo lượt; thay bằng I-022. Bản cũ vẫn giữ ở cuối [roadmap.md](roadmap.md) |
| I-012 | 2026-11-12 | Game chỉ có một cơ chế chơi chính, mỗi ván 1–3 phút | gác lại | Không hợp thể loại chiến thuật theo lượt (ván dài hơn, nhiều hệ thống hơn); thay bằng I-021 |
| I-013 | 2026-11-12 | Thể loại: puzzle | gác lại | Đã chọn hướng chiến thuật theo lượt (I-019, D-008) |
| I-014 | 2026-11-12 | Thể loại: endless runner | gác lại | Đã chọn hướng chiến thuật theo lượt (I-019, D-008) |
| I-015 | 2026-11-12 | Thể loại: arcade phản xạ | gác lại | Đã chọn hướng chiến thuật theo lượt (I-019, D-008) |
| I-016 | 2026-11-12 | Thể loại: idle / clicker | gác lại | Đã chọn hướng chiến thuật theo lượt (I-019, D-008) |
| I-019 | 2026-11-12 | Game chiến thuật theo lượt trên bản đồ ô vuông, tham khảo cơ chế của Advance Wars (GBA) | đã chốt | D-008 |
| I-020 | 2026-11-12 | Nội dung tự làm hoàn toàn: tên game, bối cảnh, nhân vật, các loại quân, hình ảnh, nhạc, bản đồ. Chỉ tham khảo cơ chế chung của thể loại, không làm lại Advance Wars | đã chốt | Điều kiện khi nhận code (D-008) |
| I-021 | 2026-11-12 | Bản MVP nhỏ: bản đồ nhỏ (khoảng 10x8 ô), 4 loại quân, 1 người đấu với máy, thắng khi diệt hết quân hoặc chiếm căn cứ chính | đang xét | Giữ phạm vi vừa sức cho game đầu tay |
| I-022 | 2026-11-12 | Lịch trình bản 2, khoảng 9 tuần, cho game chiến thuật theo lượt | gác lại | Thay cho I-011. Gác lại ngày 2026-11-13: đổi sang chia theo phase (I-167); thay bằng I-204 |
| I-037 | 2026-11-12 | Bộ sáu tiêu chí game hay: lựa chọn đáng cân nhắc; dễ hiểu khó giỏi; hiểu vì sao thắng thua; lõi vui khi chỉ có hình khối; ván có nhịp và kịch tính đến cuối; hợp với điện thoại | đang xét | Chi tiết: [design-principles.md](design-principles.md) |
| I-038 | 2026-11-12 | Ba câu hỏi kiểm tra sau mỗi lần chơi thử prototype (có phải suy nghĩ không, có hiểu vì sao thua không, có muốn chơi tiếp không) | đang xét | Chi tiết: [design-principles.md](design-principles.md) |
| I-044 | 2026-11-12 | Một game gồm nhiều thành phần (cốt truyện, gameplay, ...); bộ tiêu chí game hay phải xét từng thành phần, không chỉ gameplay | đang xét | Sáu tiêu chí của I-037 chủ yếu nói về gameplay |
| I-045 | 2026-11-12 | Chia game thành năm thành phần: gameplay; cốt truyện và thế giới; hình ảnh và âm thanh; cảm giác điều khiển và giao diện; tiến trình dài hạn | đang xét | Ghi ở phần "Phạm vi" của [design-principles.md](design-principles.md) |
| I-046 | 2026-11-12 | Chọn bối cảnh và cốt truyện sớm (khoảng tuần 2) vì nó quyết định tên và vai trò các loại quân | mới | |

## Cơ chế chơi

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-023 | 2026-11-12 | Chiếm công trình để có tiền mỗi lượt, dùng tiền mua quân | mới | Đề xuất: làm ở tuần 4, sau khi phần đánh nhau đã vui |
| I-024 | 2026-11-12 | Địa hình ảnh hưởng tới di chuyển và phòng thủ (đồng bằng, rừng, núi, sông, đường) | mới | Đề xuất: có trong MVP |
| I-025 | 2026-11-12 | Bảng khắc chế giữa các loại quân (loại này mạnh với loại kia) | mới | Đề xuất: có trong MVP |
| I-026 | 2026-11-12 | Sương mù: chỉ thấy vùng quân mình nhìn được | mới | Đề xuất: để sau MVP |
| I-027 | 2026-11-12 | Chỉ huy có kỹ năng đặc biệt, tích năng lượng rồi kích hoạt | mới | Đề xuất: để sau MVP |
| I-028 | 2026-11-12 | Hai người chơi chung một máy, chuyền tay nhau | mới | Đề xuất: dùng cho prototype tuần 1 vì chưa cần viết AI |
| I-029 | 2026-11-12 | Chơi online với người khác | mới | Đề xuất: để sau, cần máy chủ |
| I-030 | 2026-11-12 | Trình tạo bản đồ cho người chơi | mới | Đề xuất: để sau MVP |
| I-031 | 2026-11-12 | Chế độ chiến dịch có cốt truyện, nhiều màn nối tiếp | mới | Đề xuất: để sau MVP |
| I-039 | 2026-11-12 | Hiện dự báo sát thương, vùng di chuyển và vùng bị tấn công trước khi xác nhận nước đi | mới | Từ tiêu chí 3; đề xuất: có trong MVP |
| I-040 | 2026-11-12 | Hạn chế yếu tố may rủi trong tính sát thương | mới | Từ tiêu chí 3 |
| I-041 | 2026-11-12 | Thiết kế điều kiện thắng và kích thước bản đồ để ván không kéo lê khi kết quả đã rõ | mới | Từ tiêu chí 5 |
| I-042 | 2026-11-12 | Ván 10–15 phút, tự lưu sau mỗi lượt | mới | Từ tiêu chí 6 |
| I-043 | 2026-11-12 | Nút hoàn tác nước đi | mới | Từ tiêu chí 6; cần cân nhắc khi có sương mù |

## Bối cảnh

Game cần bối cảnh riêng (theo I-020). Chưa chọn.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-032 | 2026-11-12 | Bối cảnh: vương quốc fantasy (kiếm sĩ, cung thủ, kỵ binh, pháp sư) | gác lại | Hướng fantasy cũng được nêu khi bàn nhánh cốt truyện, sau đó chọn hướng con vật (I-056, D-011) |
| I-033 | 2026-11-12 | Bối cảnh: khoa học viễn tưởng (robot, cỗ máy chiến đấu, tàu bay) | gác lại | Đã chọn hướng con vật (I-056, D-011) |
| I-034 | 2026-11-12 | Bối cảnh: quân đồ chơi đánh nhau trên bàn học, sân vườn | gác lại | Đã chọn hướng con vật (I-056, D-011) |
| I-048 | 2026-11-12 | Cốt truyện đơn giản, không phức tạp, vì là game mobile | đã chốt | D-010 |
| I-049 | 2026-11-12 | Bối cảnh: chiến tranh hiện đại, giống game tham khảo | gác lại | Đã chọn hướng con vật (I-056, D-011). Nhận xét: vai trò các quân dễ hiểu nhất, nhưng giống game tham khảo nhất nên khó có cá tính riêng |
| I-050 | 2026-11-12 | Bối cảnh: thần thoại | loại | Không muốn kiểu các vị thần đánh nhau mãi (D-011) |
| I-051 | 2026-11-12 | Bối cảnh: thú cưng | gác lại | Phát triển thành I-056: không chỉ thú cưng mà mọi con vật, mỗi con là một binh chủng |
| I-052 | 2026-11-12 | Bốn tiêu chí cho cốt truyện và thế giới: hiểu trong 10 giây; nhìn là biết quân nào làm gì; có cá tính riêng; kể bằng ván chơi, không bằng chữ | đang xét | Chi tiết: [design-principles.md](design-principles.md), tiêu chí 7 đến 10 |
| I-053 | 2026-11-12 | Thần thoại Việt Nam: Sơn Tinh đấu Thủy Tinh, phe núi đấu phe nước | loại | Không muốn hướng thần thoại (D-011) |
| I-054 | 2026-11-12 | Cơ chế nước dâng theo lượt: nước ngập dần các ô thấp, bản đồ thu hẹp, ép hai bên giao tranh | gác lại | Vốn đi kèm I-053 (đã loại). Cơ chế vẫn dùng lại được mà không cần thần thoại, ví dụ mưa lũ; giải quyết tiêu chí 5 và I-041 |
| I-055 | 2026-11-12 | Thú cưng tranh giành ngôi nhà và khu vườn (chó, mèo, chim, chuột, ...) | mới | Một cách cụ thể hoá I-051; không bạo lực, hợp mọi lứa tuổi; có thể ghép với I-034 |
| I-056 | 2026-11-12 | Bối cảnh: các con vật được trừu tượng hoá thành binh chủng. Ví dụ: kiến, mèo, chó là bộ binh; vịt, gà, diều hâu là không quân | đã chốt | D-011. Hướng này gợi ra nhiều ý tưởng tạo binh chủng |
| I-068 | 2026-11-12 | Hai bầy giống hệt nhau, chỉ khác màu (đối xứng) | mới | Đề xuất cho MVP: dễ cân bằng, chỉ phải làm một bộ quân |
| I-069 | 2026-11-12 | Hai phe khác nhau, mỗi phe một bộ quân riêng: thú nhà đấu thú hoang | mới | Đề xuất: để sau MVP, vì phải cân bằng hai bộ quân |
| I-070 | 2026-11-12 | Kích thước cách điệu: quân nào cũng chiếm đúng một ô, bất kể con vật thật to hay nhỏ | mới | Kiến và chó cùng là bộ binh nên cần quy ước này |

## Binh chủng

Theo I-056: mỗi con vật là một loại quân. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 02.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-057 | 2026-11-12 | Nguyên tắc: mỗi con vật một vai trò, lấy từ một đặc tính ai cũng biết của con vật đó (chim thì bay, rùa thì cứng, nhím thì có gai) | đang xét | Phục vụ tiêu chí 8: nhìn là biết quân nào làm gì |
| I-058 | 2026-11-12 | Bốn quân cho MVP: kiến (rẻ, chiếm công trình), chó (cận chiến mạnh), nhím (bắn xa), diều hâu (bay). Vòng khắc chế: chó thắng nhím, nhím thắng diều hâu, diều hâu thắng chó | gác lại | Bầy khởi đầu đã đổi thành chó, mèo, bồ câu, kiến (I-130); thay bằng I-158 |
| I-059 | 2026-11-12 | Kiến là quân bầy đàn: rẻ, đông, từng con yếu; là quân đi chiếm công trình | mới | Kiến nằm trong danh sách ban đầu (bộ binh) |
| I-060 | 2026-11-12 | Mèo là quân trinh sát: đi nhanh, leo trèo vượt được địa hình khó | mới | Mèo nằm trong danh sách ban đầu (bộ binh) |
| I-061 | 2026-11-12 | Vịt là quân lưỡng cư: đi bộ, bơi, bay được quãng ngắn | mới | Vịt nằm trong danh sách ban đầu (không quân) |
| I-062 | 2026-11-12 | Gà là quân mặt đất thay vì không quân, vì gà gần như không bay | mới | Gà đang được xếp vào không quân; chưa thống nhất |
| I-063 | 2026-11-12 | Thiết giáp: rùa, trâu, tê giác (chậm, cứng, đánh mạnh) | mới | |
| I-064 | 2026-11-12 | Quân bắn xa: nhím bắn gai; mạnh từ xa, yếu khi bị áp sát | mới | |
| I-065 | 2026-11-12 | Thuỷ quân: cá, rái cá, cá sấu | mới | Cần bản đồ có sông hồ; đề xuất để sau MVP. Riêng cá: tạm thời bỏ qua (I-166) |
| I-066 | 2026-11-12 | Công binh: chuột chũi đào hầm đi xuyên địa hình, hải ly đắp đập làm đổi địa hình | mới | Đề xuất để sau MVP |
| I-067 | 2026-11-12 | Không quân khác: ong (đi theo bầy), dơi (mạnh trong sương mù) | mới | Dơi đi kèm I-026 |
| I-083 | 2026-11-12 | Gà là quân hỗ trợ: gáy để tăng sức cho quân xung quanh | mới | Một cách giải quyết I-062: gà không cần bay cũng không cần đánh |
| I-084 | 2026-11-12 | Ếch: nhảy qua vật cản và qua đầu quân khác | mới | |
| I-085 | 2026-11-12 | Chồn hôi: xịt mùi lên một vùng, quân địch không dám bước vào trong một lượt | mới | Quân chặn đường |
| I-086 | 2026-11-12 | Tắc kè hoa: tàng hình cho tới khi tấn công | mới | |
| I-087 | 2026-11-12 | Nhện: giăng tơ làm bẫy trên một ô, quân bước vào bị giữ chân | mới | |
| I-088 | 2026-11-12 | Bọ hung: đẩy vật cản, hoặc đẩy quân địch lùi một ô | mới | |
| I-089 | 2026-11-12 | Tê tê: cuộn tròn để phòng thủ rất cứng, đổi lại lượt đó không đánh được | mới | |
| I-090 | 2026-11-12 | Voi: chở quân nhỏ trên lưng, đi qua đâu đạp bằng bụi rậm ở đó | mới | Vận tải mặt đất |
| I-091 | 2026-11-12 | Bồ nông: chở quân bay qua địa hình | mới | Vận tải đường không |
| I-092 | 2026-11-12 | Sóc: quân kinh tế, thu thức ăn nhanh hơn các quân khác | mới | Đi kèm I-072 |
| I-093 | 2026-11-12 | Mối: phá tổ của địch | mới | Đi kèm I-073 |
| I-094 | 2026-11-12 | Đom đóm: soi sáng ban đêm và trong sương mù | mới | Đi kèm I-078, I-026 |
| I-095 | 2026-11-12 | Khỉ: ném đồ từ xa, leo được lên cây | mới | Quân bắn xa thứ hai bên cạnh nhím |
| I-096 | 2026-11-12 | Thằn lằn: đứt đuôi, sống sót qua một đòn lẽ ra bị hạ | mới | |
| I-097 | 2026-11-12 | Ong mật: hồi máu cho quân đứng cạnh | mới | Quân cứu thương |
| I-098 | 2026-11-12 | Cú: không quân mạnh vào ban đêm | mới | Đi kèm I-078 |
| I-099 | 2026-11-12 | Chuột: bộ binh rẻ, chui qua được hàng rào; voi sợ chuột | mới | |

## Thế giới của bầy thú

Các luật chơi lấy từ thế giới con vật thay cho luật của game chiến tranh. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 03.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-071 | 2026-11-12 | Tiền đề một câu: mùa đông sắp đến, hai bầy tranh nhau thức ăn trong khu vườn | mới | Trả lời "vì sao hai bầy đánh nhau"; đạt tiêu chí 7. Chưa chọn, đang nghĩ theo hướng chiến dịch qua nhiều vùng (I-103) |
| I-072 | 2026-11-12 | Tài nguyên là thức ăn thay cho tiền; chiếm các nguồn thức ăn (cây ăn quả, luống rau, thùng rác, ao) | mới | Thay cho I-023 theo bối cảnh con vật |
| I-073 | 2026-11-12 | Căn cứ là tổ; mỗi loại tổ sinh một loại quân (hang cho bộ binh, tổ trên cây cho không quân, ao cho thuỷ quân) | mới | |
| I-074 | 2026-11-12 | Đồng hồ mùa đông: ván kết thúc sau một số lượt định trước, bầy nào trữ được nhiều thức ăn hơn thì thắng | mới | Giải quyết tiêu chí 5, I-041 và I-042: ván có độ dài chắc chắn |
| I-075 | 2026-11-12 | Con đầu đàn: mỗi bầy có một con trên bản đồ, mất đầu đàn là thua | mới | Thay cho ý chỉ huy I-027; tạo kịch tính nhưng khó cân bằng hơn I-074 |
| I-076 | 2026-11-12 | Bảng khắc chế theo quan hệ tự nhiên ai cũng biết: mèo bắt chuột, chó đuổi mèo, diều hâu bắt gà | gác lại | Góp ý ngày 2026-11-14: khắc chế là giữa các binh chủng theo đời thực, không giữa các loài (D-035). Thay cho I-025; phục vụ tiêu chí 8. Nếu dùng thì phải chọn lại bốn quân MVP (I-058) |
| I-077 | 2026-11-12 | Sức mạnh bầy đàn: quân cùng loài đứng cạnh nhau được cộng sức | mới | Tạo lựa chọn về đội hình; đề xuất để sau MVP |
| I-078 | 2026-11-12 | Ngày và đêm luân phiên theo lượt; thú đêm (cú, dơi, mèo) mạnh vào ban đêm | mới | Đơn giản hơn sương mù (I-026); đề xuất để sau MVP |
| I-079 | 2026-11-12 | Thời tiết: mưa làm chim khó bay, vịt và ếch mạnh lên | mới | Có thể ghép với I-054 (mưa lũ); đề xuất để sau MVP |
| I-080 | 2026-11-12 | Mỗi loài một kỹ năng chủ động (tiếng kêu), dùng xong phải chờ vài lượt | mới | Ví dụ: gà gáy, chó sủa đuổi địch lùi; đề xuất để sau MVP |
| I-081 | 2026-11-12 | Địa hình của thế giới con vật: cỏ cao (ẩn nấp), bụi rậm, vũng nước, đá, cây (chim đậu được), hàng rào | mới | Cụ thể hoá I-024 |
| I-082 | 2026-11-12 | Quân sống sót qua nhiều trận thành "lão làng", mạnh hơn một chút | mới | Đề xuất để sau MVP |

## Hình ảnh và tên game

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-100 | 2026-11-12 | Mỗi quân là một huy hiệu tròn có hình bóng con vật, viền theo màu của bầy | gác lại | Đã chọn kiểu nhân hoá và hơi bựa (I-165, D-013) |
| I-101 | 2026-11-12 | Tên game ứng viên: "Giữ Tổ", "Bầy", "Trước Mùa Đông" | mới | Chưa kiểm tra trùng tên trên store |

## Chiến dịch và các vùng

Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 04.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-102 | 2026-11-12 | Khởi đầu là bản đồ thành phố; các con vật quen thuộc trong thành phố đóng vai trò chủ đạo | đang xét | |
| I-103 | 2026-11-12 | Game đi từ màn này qua màn khác, từ vùng này qua vùng khác; cần một phe đối nghịch và một lý do để bầy thú phải lên đường | đang xét | Nêu ra như một câu hỏi cần giải. Liên quan I-031 (chiến dịch) |
| I-104 | 2026-11-12 | Cốt truyện "Giành lại thành phố": một bầy lạ chiếm thành phố, bầy mình bị đuổi ra, đi qua từng vùng gọi đồng minh rồi quay về giành lại nhà | mới | Nên chọn: có phe đối nghịch rõ, có lý do đi, màn cuối quay lại nơi bắt đầu |
| I-105 | 2026-11-12 | Phe đối nghịch "Bầy Cống": chuột cống, gián, quạ, các loài sống bằng rác, tràn lên từ cống ngầm | mới | Đi kèm I-104. Sau đó phe địch được nêu là gồm gián, rắn (I-131) |
| I-106 | 2026-11-12 | Cốt truyện "Di cư tránh mùa đông": thành phố hết thức ăn, bầy đi về phương nam; mỗi vùng có một bầy bản địa chặn đường | mới | Không có kẻ địch cố định; ghép được với I-071, I-074 |
| I-107 | 2026-11-12 | Cốt truyện "Giải cứu": con đầu đàn hoặc đàn con bị bắt mang đi, cả bầy đuổi theo qua các vùng | mới | Dễ gây xúc động, nhưng khó trả lời "đánh nhau với ai" |
| I-108 | 2026-11-12 | Cốt truyện "Rừng mất": thú hoang tràn vào thành phố vì mất rừng; bầy thành phố đi ngược về rừng tìm nguyên nhân | mới | Thú nhà đấu thú hoang (I-069); phức tạp hơn mức "cốt truyện đơn giản" |
| I-109 | 2026-11-12 | Thắng xong một vùng thì loài bản địa ở đó gia nhập bầy: mỗi vùng mở khoá quân mới | mới | Biến "nhiều ý tưởng binh chủng" thành tiến trình dài hạn |
| I-110 | 2026-11-12 | Chuỗi vùng: thành phố, ngoại ô, đồng ruộng, rừng, đầm lầy, núi, rồi quay lại thành phố | gác lại | Chuỗi 7 vùng; được mở rộng thành 20 vùng ở I-120 theo yêu cầu (I-117) |
| I-111 | 2026-11-12 | Hai phe khác hình nhưng cùng chỉ số: mỗi quân phe mình có một quân tương ứng bên địch | mới | Phe địch có cá tính riêng mà không phải cân bằng hai bộ quân; nằm giữa I-068 và I-069 |
| I-112 | 2026-11-12 | Địa hình thành phố: thùng rác (nguồn thức ăn), cống ngầm (đường tắt), mái nhà, hẻm, công viên, dây điện cho chim đậu | mới | Cụ thể hoá I-081 cho vùng thành phố |
| I-113 | 2026-11-12 | Đường có xe chạy: cứ vài lượt xe chạy qua một lần, quân đứng trên đường bị thiệt hại | mới | Mối nguy của riêng bản đồ thành phố; đề xuất để sau MVP |
| I-114 | 2026-11-12 | Bộ quân thành phố: chó, mèo, bồ câu, chim sẻ, thạch sùng, sóc công viên | gác lại | Bầy khởi đầu được nêu riêng: chó, mèo, bồ câu, kiến (I-130) |
| I-115 | 2026-11-12 | MVP chỉ làm vùng thành phố (3 đến 5 bản đồ); mỗi vùng sau là một bản cập nhật | mới | Giữ phạm vi; thay cho ý "chiến dịch để sau MVP" của I-031 |
| I-116 | 2026-11-12 | Mỗi vùng có một con trùm giữ vùng, đánh thắng trùm mới qua vùng | mới | |
| I-117 | 2026-11-12 | Ít nhất 20 vùng, mỗi vùng từ 7 đến 15 màn | đang xét | Danh sách nháp: [regions.md](regions.md) |
| I-118 | 2026-11-12 | Số màn tăng dần: ban đầu 7, sau 2 vùng lên 10, rồi 12, ... | đang xét | Cụ thể hoá ở I-119 |
| I-119 | 2026-11-12 | Phân bổ số màn: vùng 1–2 có 7 màn, vùng 3–6 có 10, vùng 7–11 có 12, vùng 12–16 có 14, vùng 17–20 có 15; tổng 244 màn | mới | Theo I-118. Vùng 1 nay là 10 màn, tổng 247 (D-046) |
| I-120 | 2026-11-12 | Danh sách 20 vùng: khu phố cũ, công viên và hồ, chợ và bến xe, vườn nhà ngoại ô, đồng lúa, bờ sông, miệt vườn cây trái, đồi chè, rừng tre, rừng già, hang đá, rừng ngập mặn, bờ biển, quần đảo, thảo nguyên, đồi cát, đèo núi, núi tuyết, bãi rác lớn, trung tâm thành phố | mới | Chi tiết từng vùng: [regions.md](regions.md). Mở rộng từ I-110 |
| I-121 | 2026-11-12 | Mỗi vùng dạy đúng một luật mới và cho một đến hai loài mới gia nhập | mới | Giữ tiêu chí 2 (dễ hiểu, khó giỏi) dù game có 20 vùng |
| I-122 | 2026-11-12 | Sáu loại màn: thường, giới hạn lượt, phòng thủ, hộ tống, thu thức ăn, trùm | mới | Để 244 màn không lặp lại nhau. 2026-11-16: các kiểu giới hạn lượt, phòng thủ, hộ tống cũng dùng được làm điều kiện của bản Khó (I-553) |
| I-123 | 2026-11-12 | Cấu trúc một vùng: màn đầu giới thiệu loài và luật mới, các màn giữa biến tấu, màn cuối đánh trùm | mới | |
| I-124 | 2026-11-12 | Quạ đổi phe: một quân của Bầy Cống bỏ sang phe mình ở vùng gần cuối | mới | Phụ thuộc I-104, I-105 |
| I-125 | 2026-11-12 | Màn hình bản đồ thế giới để chọn vùng và thấy mình đã đi được bao xa | mới | |
| I-126 | 2026-11-12 | Mỗi màn chấm từ một đến ba sao (thắng, thắng nhanh, không mất quân) để người chơi muốn chơi lại | đã chốt | Thuộc nhánh tiến trình dài hạn. 2026-11-16: vẫn một đến ba sao mỗi màn nhưng tính theo độ khó đã thắng, không theo thành tích (D-081) |
| I-127 | 2026-11-12 | Cần công cụ dựng màn nhanh (trình tạo bản đồ dùng nội bộ) vì 244 màn không thể dựng tay từng cái trong code | mới | Liên quan I-030; nên làm trước khi dựng vùng 2 |
| I-128 | 2026-11-12 | Các loài mới theo vùng: cò, cua, hải âu, cá heo, ngựa, lạc đà, dê núi, sói | mới | Xếp vùng ở [regions.md](regions.md); chưa có vai trò cụ thể |

## Vùng 1: Bí ẩn trong thành phố

Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 06. Chi tiết 7 màn: [regions.md](regions.md).

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-129 | 2026-11-12 | Vùng khởi đầu là một bí ẩn trong thành phố: các con vật phát hiện những hiện tượng lạ trong nhà, nguyên nhân là một phe khác đang âm mưu gì đó | đang xét | Mở đầu bằng điều tra thay vì đánh nhau ngay |
| I-130 | 2026-11-12 | Bầy khởi đầu: chó, mèo, bồ câu, kiến | đang xét | Thay cho bộ chó, mèo, chim sẻ, thạch sùng xếp ở vùng 1 trước đó |
| I-131 | 2026-11-12 | Phe đứng sau âm mưu: gián, bồ câu, rắn, ... | đang xét | Bồ câu có mặt ở cả hai phe trong ghi chú gốc; chưa rõ là gõ nhầm hay có chủ ý (xem I-140) |
| I-132 | 2026-11-12 | Âm mưu là làm cho con người bỏ đi để chiếm thành phố: cắn dây điện, phá ống nước, trộm thức ăn | mới | Nên chọn: giải thích được mọi hiện tượng lạ trong nhà, và nối thẳng vào "Giành lại thành phố" (I-104) |
| I-133 | 2026-11-12 | Âm mưu là tích trữ thức ăn vì phe kia biết một tai hoạ sắp tới; chúng không hẳn là kẻ xấu | mới | Có cú lật ở cuối game; ghép được với I-071, I-106 |
| I-134 | 2026-11-12 | Âm mưu là nuôi một thứ gì đó dưới cống; nó là con trùm cuối | mới | |
| I-135 | 2026-11-12 | Lý do lên đường "Lần theo âm mưu": mỗi vùng để lại một manh mối dẫn sang vùng sau | mới | Lý do thứ năm bên cạnh I-104, I-106, I-107, I-108; hợp với mở đầu trinh thám |
| I-136 | 2026-11-12 | Bảy màn của vùng 1 đi theo nhịp điều tra: tiếng động trong bếp, đường kiến bị cắt, bóng lạ trên mái, vệt lạ dưới tầng hầm, đêm mất điện, sân sau, miệng cống | mới | Chi tiết: [regions.md](regions.md). Đã thay bằng 10 màn ở vung-1.md (I-442, D-046) |
| I-137 | 2026-11-12 | Bản đồ trong nhà: bếp, phòng khách, mái nhà, tầng hầm, sân sau. Địa hình: gầm tủ (ẩn nấp), bàn ghế (chỗ cao), bát thức ăn (nguồn thức ăn), sàn trơn | mới | Hình ảnh ít game chiến thuật có; phục vụ tiêu chí 9 |
| I-138 | 2026-11-12 | Mỗi bản đồ giấu một manh mối: nhặt được thì mở một mẩu truyện ngắn và được tính một sao | mới | Kể chuyện bằng ván chơi (tiêu chí 10); ghép với I-126 |
| I-139 | 2026-11-12 | Mỗi con vật một nghề thám tử: chó đánh hơi phát hiện quân ẩn, mèo nhìn được trong đêm, bồ câu do thám từ trên cao, kiến chui qua khe hẹp | mới | Vai trò trên bản đồ trùng với vai trò trong truyện |
| I-140 | 2026-11-12 | Bồ câu phản bội: một con bồ câu làm tay trong cho phe địch | mới | Chỉ dùng nếu "bồ câu" ở phe địch (I-131) là có chủ ý |
| I-141 | 2026-11-12 | Quân địch chui ra từ lỗ trên tường và miệng cống giữa ván | mới | "Tiếng sột soạt trong tường" thành luật chơi: phải canh các lỗ |
| I-142 | 2026-11-12 | Rắn là quân ám sát của phe địch: ít, mạnh, nấp trong chỗ khuất | mới | Rắn nằm trong danh sách ban đầu |
| I-143 | 2026-11-12 | Gián là quân bầy đàn của phe địch: yếu, rất đông, mạnh lên khi mất điện | mới | Gián nằm trong danh sách ban đầu |

## Gameplay cho mobile

Bản nháp đầy đủ: [gameplay.md](gameplay.md). Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 07.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-144 | 2026-11-12 | Gameplay dựa theo game tham khảo, nhưng phải nhớ đây là game mobile | đang xét | Yêu cầu dẫn tới bản nháp [gameplay.md](gameplay.md) |
| I-145 | 2026-11-12 | Vòng lặp một lượt: nhận thức ăn, đi và hành động với từng quân, gọi quân mới, kết thúc lượt | mới | |
| I-146 | 2026-11-12 | Mỗi quân 10 máu; quân bị thương đánh yếu đi theo máu còn lại; sát thương là số nguyên 0 đến 10 | gác lại | Giữ từ thể loại; đánh trước có lợi. Gác lại vì đã chốt khác: máu và số con là hai chỉ số riêng, thang máu lớn hơn (D-033); sức đánh giảm theo số con chứ không theo máu (D-034). Cái lợi của việc đánh trước vẫn còn nhờ D-034 |
| I-147 | 2026-11-12 | Bị đánh gần thì đánh trả; quân bắn xa không bị đánh trả | mới | Giữ từ thể loại |
| I-148 | 2026-11-12 | Bỏ hẳn nhiên liệu và đạn | mới | Bớt quản lý lặt vặt, hợp ván ngắn |
| I-149 | 2026-11-12 | Màn hình dọc, chơi một tay; bản đồ khoảng 8 cột x 11 hàng, thấy hết không cần cuộn | đã chốt | Đã chọn màn hình dọc (D-012). Kích thước bản đồ 8 x 11 vẫn là số nháp |
| I-150 | 2026-11-12 | Mỗi bên tối đa 6 đến 8 quân trên bản đồ | mới | Lượt nhanh, mỗi quân đều quan trọng |
| I-151 | 2026-11-12 | Ván 5 đến 10 phút, khoảng 8 đến 15 lượt | mới | Ngắn hơn I-042 (10 đến 15 phút) |
| I-152 | 2026-11-12 | Điều khiển hai chạm (chạm quân, chạm ô đích để xem trước, chạm lần nữa để xác nhận) và hành động theo ngữ cảnh, không menu nhiều tầng | mới | |
| I-153 | 2026-11-12 | Bấm giữ để xem thông tin quân hoặc ô; bấm giữ quân địch để thấy vùng nó đánh tới | mới | |
| I-154 | 2026-11-12 | Hoạt ảnh đánh dưới một giây ngay trên bản đồ, không có cảnh riêng; lượt của máy tua nhanh được | mới | |
| I-155 | 2026-11-12 | Kinh tế số nhỏ: một tài nguyên là thức ăn, quân giá 1 đến 5, mỗi nguồn cho 1 thức ăn mỗi lượt | mới | Cụ thể hoá I-072. Sau đó có hai tài nguyên, lương thực và xăng (I-183) |
| I-156 | 2026-11-12 | Chỉ kiến chiếm được; chiếm mất 2 lượt liên tiếp, bị hạ hoặc rời ô thì chiếm lại từ đầu | gác lại | Nhà cần có thanh máu (I-182); thay bằng I-198. Hai phần của ý này về sau được chốt lại theo game gốc: chỉ lính bộ chiếm (D-026), bỏ dở thì chiếm lại từ đầu (D-027) |
| I-157 | 2026-11-12 | Cảnh báo khi bấm kết thúc lượt mà còn quân chưa đi | mới | |
| I-158 | 2026-11-12 | Số liệu nháp bốn quân vùng 1: kiến (giá 1, đi 3), chó (giá 3, đi 3), mèo (giá 3, đi 5), bồ câu (giá 2, bay 5), kèm bảng sát thương | gác lại | Thay cho I-058 vì bầy khởi đầu đã đổi (I-130). Chi tiết: [gameplay.md](gameplay.md). Gác lại sau D-035: chỉ số gắn với binh chủng chứ không gắn với loài; bốn quân prototype nay là I-338, số nháp ở [units.md](units.md) phần 5 |
| I-159 | 2026-11-12 | Vòng khắc chế vùng 1: chó thắng mèo, mèo thắng bồ câu, bồ câu thắng kiến và quấy được chó | gác lại | Khắc chế theo loài không còn dùng: khắc chế là giữa các binh chủng theo đời thực (D-035). Theo quan hệ tự nhiên (I-076) |
| I-160 | 2026-11-12 | Địa hình trong nhà có số liệu: sàn, thảm, gầm tủ, đồ đạc, bát thức ăn, ổ, lỗ tường | mới | Cụ thể hoá I-137 |
| I-161 | 2026-11-12 | Tự lưu sau mỗi hành động; chơi được khi không có mạng | mới | Mở rộng I-042 |
| I-162 | 2026-11-12 | Hướng dẫn ngay trong màn chơi, mỗi màn dạy một thứ, không có trang chữ | mới | |
| I-163 | 2026-11-12 | Chơi lại màn ngay bằng một nút | mới | |
| I-164 | 2026-11-12 | Nhập hai quân cùng loài bị thương thành một quân khoẻ | mới | Đề xuất để sau vùng 1 |

## Ghi chú ngày 2026-11-13

Một danh sách ý tưởng về hình ảnh, gameplay và giữ chân, kèm yêu cầu sắp xếp lại theo logic và chia phase. Bản sắp xếp: [game-design.md](game-design.md). Kế hoạch phase: [roadmap.md](roadmap.md).

### Hình ảnh

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-165 | 2026-11-13 | Hình ảnh: đại diện là động vật, thể hiện kiểu nhân hoá và hơi bựa. Ví dụ: mèo ngồi trên robot hút bụi cầm bazooka, kiến vác ba lô | đã chốt | D-013. Trả lời câu hỏi "trừu tượng hoá là vẽ thế nào"; thay cho I-100 |
| I-166 | 2026-11-13 | Tạm thời bỏ qua cá | đã chốt | Phần cá của I-065 gác lại |

### Gameplay

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-167 | 2026-11-13 | Sắp xếp ý tưởng theo logic và làm theo phase, không làm hết một lần | đã chốt | D-015. Kế hoạch: I-204 |
| I-168 | 2026-11-13 | Mỗi loài đặc trưng cho một vùng đất hoặc khu vực: chó, mèo ở thành phố; kiến, gián, rết ở dưới đất. Bàn thêm khi làm map cụ thể | mới | Khớp với I-109, I-121 |
| I-169 | 2026-11-13 | Các binh chủng: bộ binh, không binh, thuỷ binh, ...; chia binh chủng nhưng không giới hạn sáng tạo, kết hợp nhiều ý tưởng để tạo điểm mạnh và điểm yếu | mới | |
| I-170 | 2026-11-13 | Mỗi binh chủng có ba mức khả năng: không làm được (kiến không bơi, mèo không bay), làm được nhưng yếu (gà bay được quãng ngắn), mạnh (chim bay vượt địa hình, vượt sông). Trên cánh đồng đa số quân đi được nhiều ô hơn | mới | Cụ thể hoá ở I-192. Giải quyết luôn chuyện gà (I-062): gà bay được nhưng yếu |
| I-171 | 2026-11-13 | Item phụ trợ: giúp một binh chủng làm được việc vốn nó không làm được (mèo gắn thêm tên lửa) | mới | |
| I-172 | 2026-11-13 | Tính sức mạnh bằng các chỉ số công, thủ, né tránh, máu, ...; tham khảo game gốc; tận dụng địa hình để tăng sức mạnh | đang xét | Mới chốt từng phần: né là xác suất cộng dồn (D-019, thay D-016); máu tách thành máu và số con (D-033); sức đánh giảm theo số con (D-034). Công và thủ có là con số riêng hay không thì chưa chốt (I-323), và chưa con số nào của quân được chốt: số trong [units.md](units.md) là số nháp |
| I-173 | 2026-11-13 | Game không làm bạo kích | đã chốt | D-014 |
| I-174 | 2026-11-13 | Cách thắng tuỳ màn, chủ yếu là chiếm được hết các cứ điểm trên map. Một số màn có giới hạn thời gian, tạm thời bỏ qua | đã chốt | D-017: phải chiếm hết cứ điểm. Phần màn có giới hạn thời gian vẫn tạm bỏ qua |
| I-175 | 2026-11-13 | Bố trí màn chơi: lúc mới vào, mỗi phe (người chơi và máy) có gì | mới | Câu hỏi mở; đề xuất ở I-200 |
| I-176 | 2026-11-13 | Quân tham gia một màn là toàn bộ quân người chơi có, hay một số lượng cố định được chọn trước | mới | Câu hỏi mở; đề xuất ở I-200 |
| I-177 | 2026-11-13 | Các vị trí chiếm đóng (toà nhà) chia nhiều loại, mỗi loại một chức năng | mới | |
| I-178 | 2026-11-13 | Nhà chính (nhà lớn): mỗi bên được cấp một căn lúc bắt đầu màn, cho lượng tài nguyên lớn | mới | |
| I-179 | 2026-11-13 | Nhà thường: chia to, vừa, nhỏ; mỗi nhà cho một vài loại tài nguyên cố định, nhiều ít tuỳ loại | mới | |
| I-180 | 2026-11-13 | Nhà cứu thương | mới | |
| I-181 | 2026-11-13 | Nhà phòng thủ mạnh | mới | |
| I-182 | 2026-11-13 | Thông số của nhà: máu (hết thanh máu thì bị bên kia chiếm), tỷ lệ hồi máu, kháng chiếm (tốc độ giảm máu khi bị chiếm), tỷ lệ cộng của từng loại tài nguyên | mới | Gợi ý thêm: I-197 |
| I-183 | 2026-11-13 | Hai tài nguyên: lương thực và xăng | đã chốt | Khác I-155 (một tài nguyên); xem I-196. D-062: chỉ hai tài nguyên này, không thêm loại thứ ba |

### Giữ chân

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-184 | 2026-11-13 | Xác định: bắt đầu game người chơi có gì, qua mỗi màn nhận được gì | mới | Câu hỏi mở |
| I-185 | 2026-11-13 | Cường hoá: tăng sức mạnh cho từng binh chủng đang có, hoặc cường hoá chung | mới | Xem I-201 |
| I-186 | 2026-11-13 | Nhận quà hằng ngày | mới | |
| I-187 | 2026-11-13 | Xem quảng cáo để nhận nhiều thưởng hơn | mới | Liên quan I-010 |
| I-188 | 2026-11-13 | Mua thêm binh chủng trong shop bằng tiền thắng trận | mới | Xem I-202 |
| I-189 | 2026-11-13 | Nhiệm vụ | mới | |
| I-190 | 2026-11-13 | Chơi lại các màn đã qua để nhận tài nguyên; màn đã thắng thì cho skip | mới |. 2026-11-15: thành một phần của vòng cày D-076 (I-537) |
| I-191 | 2026-11-13 | Thể lực: mỗi màn tốn bao nhiêu thể lực, tốc độ hồi thể lực | đã chốt | Xem I-203. 2026-11-16: có thể lực, mỗi lần chơi đều tốn (D-089); số ở I-577 |

### Đề xuất đi kèm

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-192 | 2026-11-13 | Bảng khả năng: năm kiểu di chuyển (đi bộ, leo trèo, bơi, bay, đào) nhân ba mức (không, yếu, mạnh) cho mỗi loài | mới | Sau D-035: bảng khả năng gắn với binh chủng, không gắn với loài. Cụ thể hoá I-170; một bảng duy nhất thay cho nhiều luật riêng lẻ |
| I-193 | 2026-11-13 | Né tránh không dùng xác suất: thay bằng một lượng giảm sát thương cố định cho loài nhanh nhẹn | gác lại | Từng chốt ở D-016, sau đó bị thay bởi D-019 (né cộng dồn có xác suất). Né theo xác suất là may rủi, trái với I-040 và tiêu chí 3 |
| I-194 | 2026-11-13 | Công thức: sát thương = công x máu còn lại / 10, trừ thủ, trừ che chắn địa hình; ra số nguyên | mới | Mở rộng I-146 theo các chỉ số của I-172. Phần nhân theo máu còn lại đã thay bằng số con (D-034, I-330); phần che chắn có đề xuất mới là giảm theo phần trăm (I-351). Công và thủ có là con số riêng hay không thì chưa chốt (I-323) |
| I-195 | 2026-11-13 | Mỗi quân có một ô gắn item; dùng item thì tốn xăng | mới | Nối I-171 với I-183 |
| I-196 | 2026-11-13 | Lương thực để gọi quân, xăng để chạy item và máy móc; các phase đầu chỉ dùng lương thực | mới | Cho hai tài nguyên hai việc khác nhau, và hoãn độ phức tạp |
| I-197 | 2026-11-13 | Thông số nhà gợi ý thêm: điểm che chắn cho quân đứng trong, loại quân gọi được ở nhà đó, tầm nhìn, vùng ảnh hưởng (hồi máu hoặc bắn quân đứng kề), cấp nhà, số lượt nghỉ sau khi đổi chủ, loài nào chiếm được, có tính vào điều kiện thắng không | mới | Theo lời nhờ ở I-182 |
| I-198 | 2026-11-13 | Chiếm bằng thanh máu của nhà: quân đứng trên nhà mỗi lượt trừ máu nhà một lượng bằng máu của quân đó; hết máu thì nhà đổi chủ | đã chốt | D-027 (làm theo game gốc). Hiện thực hoá I-182; thay cho I-156 |
| I-199 | 2026-11-13 | Thắng khi chiếm được nhà chính của địch hoặc chiếm hết cứ điểm, cái nào tới trước | loại | Đã quyết định phải chiếm hết; nhà chính chỉ là một loại nhà mạnh (D-017, I-206). Lo ngại về ván kéo lê chuyển sang I-207 |
| I-200 | 2026-11-13 | Đầu màn mỗi phe có nhà chính và vài quân xếp sẵn theo màn; người chơi chọn trước một số loài cố định (ví dụ 4) được phép gọi trong màn đó | mới | Trả lời I-175, I-176: chọn đội hình là một lựa chọn đáng cân nhắc trước trận, và màn dễ cân bằng hơn. Sau D-035 và D-037: nếu dùng thì chọn binh chủng mang theo, không chọn loài; loài nào ra trận do màn chơi quyết định (đề xuất I-387) |
| I-201 | 2026-11-13 | Cường hoá theo chiều ngang: mở kỹ năng hoặc biến thể mới thay vì cộng thẳng chỉ số; nếu cộng chỉ số thì có trần theo vùng | mới | Cộng chỉ số không trần làm hỏng cân bằng màn chơi và biến chiến thuật thành cày cuốc |
| I-202 | 2026-11-13 | Loài mới mở qua cốt truyện; shop bán item và đồ trang bị bằng tiền thắng trận | mới | Dung hoà I-188 với I-109 |
| I-203 | 2026-11-13 | Bản đầu không có thể lực, hoặc thể lực rất rộng rãi; quảng cáo chỉ là loại tự nguyện xem để nhận thưởng | mới | Game chưa có đủ nội dung thì thể lực chỉ làm người chơi bỏ đi |
| I-204 | 2026-11-13 | Kế hoạch mười phase, mỗi phase kết thúc bằng một thứ chơi thử được | đang xét | Chi tiết: [roadmap.md](roadmap.md); thay cho I-022 |
| I-205 | 2026-11-13 | Trang bị và phương tiện làm từ đồ gia dụng: robot hút bụi là xe, quạt máy, nồi làm mũ, lon nước, bật lửa | mới | Mở rộng ví dụ của I-165; hợp với bản đồ trong nhà (I-137) |
| I-206 | 2026-11-13 | Nhà chính thực ra chỉ là một loại nhà có máu và tài nguyên nhận được mỗi lượt vượt trội. Một số màn có thêm 1 đến 2 nhà loại này trên map để bên chiếm được snowball | đã chốt | D-017. Làm rõ I-178 |
| I-207 | 2026-11-13 | Kết thúc sớm: khi một bên không còn quân và không còn nhà nào gọi được quân thì ván tự kết thúc, bên kia thắng, không phải đi chiếm nốt từng nhà | loại | Đã quyết định không kết thúc sớm, phải chiếm cho hết (D-018) |
| I-208 | 2026-11-13 | Nhà lớn trung lập đặt ở giữa bản đồ, cách đều hai bên, để thành điểm tranh chấp chính của màn | mới | Cách đặt cho I-206: snowball đến từ việc thắng trận giữa bản đồ, không đến từ vị trí xuất phát |
| I-209 | 2026-11-13 | Gọi loại nhà này là "nhà lớn" thay cho "nhà chính", vì nó không còn là nhà duy nhất của mỗi bên | mới | Tên trong tài liệu; tên trong game tính sau |

### Các phương án tính né tránh

Nhiều cách tính được nêu ra để cùng chọn (2026-11-13). Né tránh đã chốt là không dùng xác suất (D-016). So sánh đầy đủ: [game-design.md](game-design.md), phần 4.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-210 | 2026-11-13 | Né phương án A, trừ thẳng: loài có né N thì mỗi đòn nhận vào bị trừ N sát thương | gác lại | Dễ nhất, nhưng trùng vai với chỉ số thủ; đòn nhỏ thành 0 |
| I-211 | 2026-11-13 | Né phương án B, giảm theo phần trăm: né 1 bậc giảm 20%, 2 bậc giảm 40%, làm tròn | gác lại | Công bằng với mọi cỡ đòn, nhưng khó nhẩm và làm tròn hay gây bất ngờ |
| I-212 | 2026-11-13 | Né phương án C, lượt né: mỗi lượt của địch, đòn đầu tiên đánh vào quân có né chỉ gây một nửa sát thương (làm tròn lên); các đòn sau gây đủ | gác lại | Nên chọn: tạo lựa chọn về thứ tự đánh, quân rẻ có việc để làm (đánh trước để phá né) |
| I-213 | 2026-11-13 | Né phương án D, cần chỗ để né: quân có né được trừ 2 sát thương khi còn ít nhất 2 ô trống kề bên; bị vây thì mất né | gác lại | Thưởng cho việc bao vây; khó nhìn ra hơn các phương án khác |
| I-214 | 2026-11-13 | Né phương án E, trần sát thương: quân có né không bao giờ mất quá một số máu nhất định trong một đòn (ví dụ 4) | gác lại | Thủ chặn đòn nhỏ, né chặn đòn lớn: hai chỉ số có hai vai khác hẳn nhau. Lựa chọn thứ hai |
| I-215 | 2026-11-13 | Biến thể cho phương án A: né yếu đi khi quân bị thương (né thực tế = né x máu còn lại / 10) | gác lại | Cùng kiểu với cách tính công; thêm một phép nhân phải nhẩm |
| I-216 | 2026-11-13 | Ở vùng 1 chỉ mèo có né; các loài nhanh nhẹn khác (chuột, sóc, thỏ, chim nhỏ) có né khi xuất hiện | mới | Ít quân có né thì luật mới dễ học |

### Né của một đội

Nêu ngày 2026-11-13, tham khảo game gốc và dòng game Super Robot. Phân tích: [game-design.md](game-design.md), phần 4.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-217 | 2026-11-13 | Mỗi quân trên bản đồ là một đội nhiều con, hiện như game gốc (ví dụ đội chuồn chuồn 10 đến 15 con) | mới | |
| I-218 | 2026-11-13 | Hai dạng né: né một phần (ví dụ 10 sát thương còn 4) và né hoàn toàn | đang xét | Đang phân vân giữa hai dạng |
| I-219 | 2026-11-13 | Né một phần thể hiện bằng một phần số con trong đội thoát được sát thương (ví dụ 40%), để làm hiệu ứng đẹp | mới | |
| I-220 | 2026-11-13 | Khi đội còn ít con: nếu né một phần mà sát thương còn lại vẫn đủ hạ cả đội thì chuyển thành né hoàn toàn. Ví dụ đội còn 4 máu, đòn sau khi né vẫn là 4 thì đội không mất gì | đang xét | Nối hai dạng né của I-218 thành một luật |
| I-221 | 2026-11-13 | Né cần một luật kích hoạt không ngẫu nhiên. Đề xuất: ghép với lượt né (I-212), tức đòn đầu tiên mỗi lượt của địch được né theo I-218 và I-220; các đòn sau trong lượt đó gây đủ sát thương | gác lại | Lúc đầu là phương án nên chọn; sau khi có hai chỉ số (I-227) thì chuyển sang thanh né (I-228), cách này thành phương án gọn nhất. Nếu né luôn kích hoạt thì theo I-220 đội không bao giờ chết; nếu kích hoạt theo xác suất thì trái D-016 |
| I-222 | 2026-11-13 | Cách kích hoạt khác: mỗi đội có một số lần né trong một màn (ví dụ 2), hồi lại ở nhà cứu thương | gác lại | Giống lệnh né chắc chắn một lần ở dòng game robot; thêm một con số phải theo dõi |
| I-223 | 2026-11-13 | Cách kích hoạt khác: chỉ né được đòn bắn xa, đòn đánh gần thì không né được | gác lại | Dễ hiểu ("né đạn"), nhưng quân bắn xa gần như vô dụng trước quân có né |
| I-224 | 2026-11-13 | Biến thể "còn một con": đòn được né không bao giờ hạ cả đội, đội luôn còn ít nhất 1 con, thay cho né hoàn toàn | mới | Tránh chuyện đội còn 4 con lại khoẻ hơn đội còn 5 con sau cùng một đòn |
| I-225 | 2026-11-13 | Máu chính là số con: mỗi đội đúng 10 con, mất 1 máu là mất 1 con | mới | Nhìn số con là biết máu; khớp với I-146 (10 máu) |
| I-226 | 2026-11-13 | Trên bản đồ mỗi đội hiện 1 đến 3 con đại diện kèm con số; cả đội chỉ hiện trong khung đánh nhau ngắn (dưới 1,5 giây, bỏ qua được) | mới | Ô trên điện thoại quá nhỏ cho 10 con. Điều chỉnh I-154 để có chỗ cho hiệu ứng né của I-219 |
| I-227 | 2026-11-13 | Né gồm hai chỉ số: tỷ lệ né (khả năng né được một đòn, không phải 100%, ví dụ 5%) và tỷ lệ giảm sát thương (né được thì giảm bao nhiêu) | đã chốt | Tỷ lệ né hiểu theo nghĩa xác suất thì trái với D-016 (né không dùng xác suất) đã chốt trước đó. Chờ chọn: đảo D-016, hay giữ hai chỉ số nhưng bỏ ngẫu nhiên (I-228) |
| I-228 | 2026-11-13 | Thanh né: giữ đúng hai chỉ số của I-227 nhưng không ngẫu nhiên. Mỗi lần đội bị đánh, thanh né tăng thêm một lượng bằng tỷ lệ né; thanh đầy 100 thì đòn kế tiếp được né (giảm theo tỷ lệ giảm sát thương), rồi thanh về 0. Tỷ lệ né 25% nghĩa là cứ 4 đòn thì né 1 đòn | gác lại | Nên chọn. Cả hai bên nhìn thanh là biết đòn nào sẽ bị né; về lâu dài số đòn né được đúng bằng tỷ lệ |
| I-229 | 2026-11-13 | Nếu dùng xác suất thật: hiện tỷ lệ né ngay trong phần xem trước đòn đánh; lưu sẵn kết quả ngẫu nhiên để thoát game vào lại không đổi được kết quả; không cho hoàn tác sau khi tấn công | mới | Điều kiện tối thiểu để xác suất không bị lợi dụng và người chơi không thấy bị lừa |
| I-230 | 2026-11-13 | Tỷ lệ né 5% là quá thấp để có ý nghĩa trong một ván 8 đến 15 lượt: cả ván có thể không né được lần nào | mới | Nhận xét về con số ví dụ của I-227; dù chọn cách nào thì tỷ lệ cũng nên từ khoảng 20% trở lên, hoặc bỏ hẳn. Với cách cộng dồn của I-231 thì con số này phải tính lại, xem I-232 |
| I-231 | 2026-11-13 | Né cộng dồn: mỗi lần bị đánh mà không né được thì lần sau tỷ lệ né được cộng thêm đúng bằng tỷ lệ né gốc của lính; né được thì về lại tỷ lệ gốc. Ví dụ kiến có tỷ lệ né 2%: lần đầu không né được thì lên 4%, rồi 6%, ...; né được thì về 2% | đã chốt | Biến thể của thanh né (I-228). Vẫn là xác suất, nên nếu chọn thì thay D-016 |
| I-232 | 2026-11-13 | Với né cộng dồn, tỷ lệ né thực tế cao hơn nhiều so với con số gốc: gốc 2% thành khoảng 12%, 5% thành 19%, 10% thành 27%, 20% thành 40% | mới | Đã tính. Con số ghi trên quân vì vậy không phải là tỷ lệ né người chơi cảm nhận được |
| I-233 | 2026-11-13 | Nếu dùng né cộng dồn: tỷ lệ gốc từ 10% đến 20%; luôn hiện tỷ lệ né hiện tại trên quân và trong phần xem trước đòn đánh; có trần cho tỷ lệ (ví dụ 60%) | mới | Gốc 2% thì một đội bị đánh 4 đòn chỉ có 19% khả năng né được ít nhất một lần, gần như không ai thấy né hoạt động |
| I-234 | 2026-11-13 | Quy ước cho né cộng dồn: tính mọi lần nhận sát thương, kể cả khi bị đánh trả; tỷ lệ được giữ qua các lượt; quân mới gọi bắt đầu từ tỷ lệ gốc | mới | Những chỗ luật của I-231 chưa nói tới |
| I-235 | 2026-11-13 | Với né cộng dồn, không dùng luật "còn ít con thì né hoàn toàn" (I-220); thay bằng "còn một con" (I-224) hoặc chỉ giảm sát thương | mới | Ghép hai luật thì đòn kết liễu thành tung xúc xắc: né được thì đội sống nguyên, không thì chết |

### Né cộng dồn đã chốt, và chuyện "mồi né"

Ngày 2026-11-13 chốt né là xác suất cộng dồn (D-019, thay D-016). Các phương án I-210 đến I-215, I-221 đến I-223 và I-228 vì vậy chuyển sang gác lại.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-236 | 2026-11-13 | Mọi quân đều có tỷ lệ né, kể cả rất nhỏ (1% đến 2%), để ai hên thì có thể thắng trong những trường hợp tưởng như không thể | đã chốt | D-019 |
| I-237 | 2026-11-13 | Quân nào có tỷ lệ né cao thì các chỉ số khác phải giảm xuống. Đây là phần khó phải cân bằng | đã chốt | D-019. Công cụ để cân: I-240 |
| I-238 | 2026-11-13 | Vấn đề đang suy nghĩ: người chơi cho quân rẻ đánh trước vào đội đang có tỷ lệ né cao | gác lại | Đã quyết định để nguyên, thử trên prototype (D-020). Phân tích: I-239; các cách xử lý: I-241 đến I-245 |
| I-246 | 2026-11-13 | Quân cận chiến còn phản đòn; nếu hên né được nhiều lần liên tiếp thì có khi lật kèo | mới | Phản đòn chính là cái giá tự nhiên của việc mồi né bằng quân cận chiến (I-247) |
| I-239 | 2026-11-13 | Phép tính về mồi né: đánh mồi trước chỉ làm đòn chính dễ trúng hơn khi tỷ lệ né hiện tại của mục tiêu lớn hơn căn bậc hai của tỷ lệ gốc. Gốc 2% thì ngưỡng là 14%, gốc 5% là 22%, gốc 10% là 32%, gốc 20% là 45%. Dưới ngưỡng đó, mồi còn làm đòn chính dễ bị né hơn | mới | Đã tính. Mồi né vì vậy không phải lúc nào cũng có lợi; nó là một lựa chọn có điều kiện |
| I-240 | 2026-11-13 | Ngân sách chỉ số cho né: giá trị của né gần bằng tỷ lệ né thực tế nhân tỷ lệ giảm sát thương. Ví dụ gốc 10% (thực tế 27%) với mức giảm 60% thì đội đó chịu ít hơn khoảng 16% sát thương, nên các chỉ số khác giảm tương ứng | mới | Công cụ để cân bằng theo I-237 |
| I-241 | 2026-11-13 | Cách xử lý mồi né 1: để nguyên, coi mồi là một lựa chọn chiến thuật có giá, rồi thử trên prototype | đã chốt | D-020 |
| I-242 | 2026-11-13 | Cách xử lý mồi né 2: đòn quá yếu (ví dụ dưới 2 sát thương) không kích hoạt né và không cộng dồn | gác lại | Đã chọn để nguyên, thử trên prototype trước (D-020).  Chặn việc mồi bằng quân gần như không gây sát thương |
| I-243 | 2026-11-13 | Cách xử lý mồi né 3: né được thì tỷ lệ chỉ giảm một nửa, không về hẳn gốc | gác lại | Đã chọn để nguyên, thử trên prototype trước (D-020).  Mồi kém hiệu quả hơn; đổi lại tỷ lệ né thực tế cao hơn, phải tính lại số |
| I-244 | 2026-11-13 | Cách xử lý mồi né 4: tỷ lệ cộng dồn chỉ giữ trong một lượt, đầu lượt sau về gốc | gác lại | Đã chọn để nguyên, thử trên prototype trước (D-020).  Ít thứ phải nhớ; né sẽ hiếm hơn nhiều |
| I-245 | 2026-11-13 | Cách xử lý mồi né 5: đội vừa né được thì đòn phản của nó mạnh hơn bình thường | gác lại | Đã chọn để nguyên, thử trên prototype trước (D-020).  Tăng thêm cái giá của việc đánh hụt; hợp với I-246 |
| I-247 | 2026-11-13 | Mồi né đã có giá sẵn nhờ luật hiện có: đội né được thì còn nhiều con hơn nên phản đòn mạnh hơn, và quân mồi cận chiến phải ăn đòn phản đó. Quân bắn xa không bị phản đòn nên thành quân chuyên phá né | mới | Hệ quả của I-146, I-147 ghép với D-019; cho quân bắn xa thêm một vai trò |

### Cứ điểm và tài nguyên (bàn ngày 2026-11-13)

Bốn câu hỏi, mỗi câu kèm vài phương án, đều đã có câu trả lời. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 10.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-248 | 2026-11-13 | Xăng để gọi quân có máy móc: quân thường chỉ tốn lương thực; quân cưỡi máy (mèo ngồi robot hút bụi) tốn thêm xăng khi gọi; item phụ trợ cũng tốn xăng | đã chốt | Đã chọn (D-021). Làm rõ I-183, I-196 |
| I-249 | 2026-11-13 | Xăng chỉ để dùng item, mọi quân chỉ tốn lương thực | gác lại | Đã chọn I-248 |
| I-250 | 2026-11-13 | Xăng để di chuyển: quân có máy mỗi lần đi thì tốn xăng | gác lại | Đã chọn I-248 |
| I-251 | 2026-11-13 | Mọi quân mặt đất đều chiếm được cứ điểm; quân bay thì không | gác lại | Từng chọn (D-022), sau đó đổi sang chỉ lính bộ: I-269, D-026 |
| I-252 | 2026-11-13 | Mọi quân đều chiếm được cứ điểm, kể cả quân bay | gác lại | Đã chọn I-251 |
| I-253 | 2026-11-13 | Chỉ vài loài chuyên chiếm (như kiến) mới chiếm được cứ điểm | gác lại | Đã chọn I-251. Gần với I-156. Sau đó đã chốt hướng gần với ý này: I-269 (D-026) |
| I-254 | 2026-11-13 | Nhà nào gọi được quân là tuỳ nhà đó được cấu hình thế nào | đã chốt | D-023. Không chọn phương án cố định nào trong ba phương án đã nêu. 2026-11-15: D-023 thay bởi D-056, gọi quân thuộc loại nhà |
| I-255 | 2026-11-13 | Mỗi nhà trên bản đồ là một bộ cấu hình: máu, hồi máu, kháng chiếm, tài nguyên mỗi lượt, che chắn, có gọi quân không và gọi được những loài nào. Các loại nhà (lớn, to, vừa, nhỏ, cứu thương, phòng thủ) là các bộ cấu hình mẫu; từng màn chỉnh riêng được | gác lại | Cách hiện thực I-254; hợp với công cụ dựng màn (I-127). 2026-11-15: D-055 chốt công trình giống nhau mọi vùng; chỉnh riêng theo màn đang xét lại ở I-472. 2026-11-15: bỏ phần "từng màn chỉnh riêng" (D-056); mỗi loại nhà một bộ cấu hình dùng chung mọi màn, cần khác thì làm loại mới |
| I-256 | 2026-11-13 | Cấu hình mẫu mặc định: nhà lớn và nhà thường loại to gọi được quân; nhà vừa, nhỏ chỉ cho tài nguyên | mới | Một trong ba phương án đã nêu, nay chỉ là giá trị mặc định của I-255. 2026-11-15: theo D-056 đây là luật của từng loại nhà, không còn là giá trị mặc định chỉnh được theo màn |
| I-257 | 2026-11-13 | Chỉ nhà lớn gọi được quân; hoặc mọi nhà đều gọi được quân | gác lại | Hai phương án cố định còn lại; đã chọn cấu hình theo từng nhà (I-254) |
| I-258 | 2026-11-13 | Nhà bị chiếm xong thì đầy máu lại ngay cho chủ mới | đã chốt | Đã chọn (D-024) |
| I-259 | 2026-11-13 | Nhà bị chiếm xong về tay chủ mới với ít máu rồi hồi dần | gác lại | Đã chọn I-258 |
| I-260 | 2026-11-13 | Nhà đang bị chiếm dở vẫn cho tài nguyên | đã chốt | D-025. Cần nói rõ cách hiểu "chiếm dở" để khỏi nhầm: xem I-261 |
| I-261 | 2026-11-13 | Cách hiểu "chiếm dở": nhà có thanh máu đã bị quân địch đứng trên trừ bớt nhưng chưa về 0, nên chưa đổi chủ. Trong lúc đó tài nguyên mỗi lượt vẫn về tay chủ hiện tại, đủ số, không giảm theo máu còn lại; bên đang chiếm chưa nhận được gì. Nhà trung lập đang bị chiếm dở thì không cho ai. Quân chiếm rời đi hoặc bị hạ thì nhà vẫn của chủ cũ và hồi máu dần theo chỉ số hồi máu | đã chốt | Đã chốt làm theo game gốc (D-027). Bốn điểm đầu trùng game gốc; riêng điểm bỏ dở (hồi dần) bị thay bằng I-266 (về đầy ngay) |
| I-262 | 2026-11-13 | Nhà đang bị chiếm dở thì ngừng cho tài nguyên | gác lại | Phương án còn lại trong câu hỏi; đã chọn vẫn cho (I-260) |
| I-263 | 2026-11-13 | Nhà đang bị chiếm dở cho ít tài nguyên hơn, giảm theo máu còn lại của nhà | gác lại | Không nên: thêm một phép tính người chơi khó nhẩm. Chỉ xét lại nếu "vẫn cho" được hiểu theo nghĩa này |
| I-264 | 2026-11-13 | Quân gọi ra xuất hiện ngay trên ô của nhà, nên khi quân địch đang đứng trên nhà thì chủ nhà không gọi được quân ở nhà đó | đã chốt | D-027 (làm theo game gốc). Cái giá của việc bị chiếm dở: vẫn có tài nguyên nhưng mất chỗ gọi quân. Hệ quả của I-198 ghép với I-260 |
| I-265 | 2026-11-13 | Chiếm là một lệnh riêng: lượt nào ra lệnh chiếm thì quân đó không đánh được | đã chốt | D-027. Cách của game gốc; buộc người chơi chọn giữa chiếm và đánh (tiêu chí lựa chọn đáng cân nhắc). Bảng so sánh với game gốc: game-design.md phần 5 |
| I-266 | 2026-11-13 | Bỏ dở thì thanh chiếm về đầy ngay, thay cho hồi dần theo chỉ số hồi máu | đã chốt | D-027: đã chọn làm theo game gốc. Trước đó nghiêng về giữ hồi dần: đã có thông số tỷ lệ hồi máu (I-182), và hồi dần giữ lại một phần công sức của bên công. Gần với I-156 |
| I-267 | 2026-11-13 | Quân đứng trên nhà của mình thì đầu lượt hồi 2 máu, và tốn tài nguyên theo số máu được hồi | đã chốt | D-029: đã chọn làm như game gốc (I-279). Cách của game gốc; một câu trả lời cho câu hỏi "đứng trong nhà mình có hồi máu không" |
| I-268 | 2026-11-13 | Mỗi loài có chỉ số "sức chiếm" riêng: quân nhỏ và rẻ như kiến chiếm nhanh, quân to xác chiếm chậm | gác lại | Không còn cần: chỉ lính bộ chiếm được (D-026) đã cho quân rẻ vai trò riêng. Lúc nêu ra là để giữ nguyên D-022 (mọi quân mặt đất chiếm được) mà quân rẻ vẫn có vai trò riêng, giống lính bộ ở game gốc |
| I-269 | 2026-11-13 | Chỉ quân lính bộ chiếm được nhà; luật chiếm nhà cứ làm theo game gốc | đã chốt | D-026, D-027. Chốt sau khi xem bảng so sánh với game gốc. Thay I-251 |
| I-270 | 2026-11-13 | "Chiếm được nhà" là một cờ bật tắt theo từng loài. Vùng 1 chỉ kiến chiếm được; chó và mèo thì không, dù cũng xếp vào bộ binh (D-011) | gác lại | Câu hỏi đã hết: lính bộ là một binh chủng, con vật chỉ là hình ảnh (D-035). Trả lời câu "loài nào là lính bộ". Nếu cả kiến, chó, mèo đều chiếm được thì ở vùng 1 ba trong bốn quân chiếm được và luật D-026 mất tác dụng. Khớp với I-059. Ngày 2026-11-13: chưa tính tới chuyện phân chia binh chủng lúc này, phần đó khá lớn; để dành tới khi bàn riêng về binh chủng |
| I-271 | 2026-11-13 | Bỏ thông số "tỷ lệ hồi máu" của nhà | gác lại | Đã chọn giữ thông số và đổi nghĩa (I-272, D-028). Bỏ dở thì thanh chiếm đã về đầy ngay (D-027) nên thông số này không còn việc gì để làm. Thông số này có từ ghi chú gốc (I-182) nên chờ quyết định. Nay nghiêng về I-272 (giữ thông số, đổi nghĩa) hơn là bỏ |
| I-272 | 2026-11-13 | Đổi nghĩa thông số "tỷ lệ hồi máu" của nhà: là số máu nhà hồi mỗi đầu lượt cho quân phe mình đang đứng trên nó, không phải nhà tự hồi máu của chính nó. Số mẫu: nhà lớn 2 (bằng game gốc), nhà thường to 1, nhà thường nhỏ 0, nhà cứu thương 4, nhà phòng thủ 0 | đã chốt | D-028: đã chọn phần đổi nghĩa. Riêng số mẫu (nhà nhỏ và nhà phòng thủ hồi 0) không dùng nữa vì đã chốt nhà nào cũng hồi (D-029); số mẫu mới: I-282. Tham khảo game gốc. Game gốc: nhà nào cũng hồi 2 máu mỗi lượt cho quân mình đứng trên. Cách này trả lời cả I-271 lẫn I-267: giữ được thông số tỷ lệ hồi máu (I-182), và nhà cứu thương (I-180) vẫn có vai trò vì hồi nhiều nhất |
| I-273 | 2026-11-13 | Hồi máu trên nhà không tốn tài nguyên | gác lại | Đã chọn mỗi máu tốn 10% giá quân như game gốc (D-029). Game gốc tính 10% giá quân cho mỗi máu được hồi. Giá quân của mình chỉ từ 1 đến 5 (I-155) nên 10% không ra số nguyên; và ít nhà hồi máu (I-272) thì đã đủ hạn chế |
| I-274 | 2026-11-13 | Hồi máu trên nhà tốn lương thực, ví dụ 1 lương thực mỗi lần hồi; không đủ thì không hồi | gác lại | Đã chọn cách tính của game gốc: 10% giá quân cho mỗi máu (D-029), không phải một giá cố định. Cách gần game gốc hơn. Để dành: dùng nếu prototype cho thấy bên thủ ngồi lì trên nhà để hồi máu |
| I-275 | 2026-11-13 | Nhà nào cũng phải mất ít nhất 2 lượt mới chiếm xong, kể cả với đội đầy máu: nhà thường nhỏ 15 máu thay vì 10 | đã chốt | D-030. Game gốc: mọi nhà 20 điểm, quân đầy máu chiếm 2 lượt, nên bên thủ luôn có một lượt để phản ứng. Nhà 10 máu bị chiếm trong 1 lượt thì không ai kịp làm gì |
| I-276 | 2026-11-13 | Kháng chiếm mặc định bằng 0 cho mọi nhà mẫu, trừ nhà phòng thủ (3). Nhà lớn 30 máu, kháng chiếm 0, đội đầy máu chiếm 3 lượt | đã chốt | D-030. Game gốc không có kháng chiếm. Bản nháp 1 để nhà lớn kháng chiếm 2 thì đội đầy máu mất 4 lượt, đội còn 5 máu mất 10 lượt: quá lâu. Kháng chiếm vẫn là thông số cấu hình được cho màn đặc biệt (I-255) |
| I-277 | 2026-11-13 | Số nhà mỗi màn: khoảng 5% đến 10% số ô của bản đồ. Bản đồ 8 x 11 (88 ô) thì các màn đầu vùng 1 có 3 đến 5 nhà, về sau tăng tới 7 đến 9 nhà | đang xét | Đã đồng ý hướng ít nhà (I-280, D-031); con số cụ thể vẫn là số nháp, chỉnh khi chơi thử. Game gốc: trình dựng màn cho tối đa 60 nhà trên bản đồ lớn nhất 30 x 20, tức trần là 10% số ô. Game mình phải chiếm hết mới thắng (D-018) và chỉ lính bộ chiếm được (D-026), nên mỗi nhà thêm vào là thêm ít nhất 2 lượt; ván mobile nên xong trong khoảng 10 phút |
| I-278 | 2026-11-13 | Bố trí nhà mặc định của một màn: mỗi bên bắt đầu với 1 nhà lớn và 1 nhà thường nhỏ; giữa bản đồ có 1 đến 3 nhà trung lập | mới | Cụ thể hoá I-277; nối với I-200 và I-208 |
| I-279 | 2026-11-13 | Quân đứng trên nhà của mình: nhà nào cũng hồi máu, mỗi máu tốn 10% giá quân. Sau này khi làm sẽ cập nhật thêm luật và tỷ lệ tài nguyên tốn | đã chốt | D-029. Giống game gốc; không chọn đề xuất "không tốn tài nguyên" (I-273) và "có nhà hồi 0" (số mẫu của I-272) |
| I-280 | 2026-11-13 | Không làm nhiều nhà như game gốc (tới 60 nhà): nhiều vậy thì đánh rất lâu mới hết | đã chốt | D-031. 60 là mức trần của bản đồ lớn nhất ở game gốc, không phải số thường gặp. Con số nháp cho game mình: I-277 |
| I-281 | 2026-11-13 | Nhân cả nền kinh tế lên 10 lần để 10% giá quân ra số nguyên: kiến giá 10, bồ câu 20, chó và mèo 30; nhà cho 10, 20, 30 lương thực mỗi lượt. Hồi 1 máu cho kiến tốn 1, cho chó tốn 3 | loại | Giá quân nháp hiện là 1 đến 5 (I-155) nên 10% không ra số nguyên. Để dành tới lúc cập nhật tỷ lệ tài nguyên (I-279). 2026-11-15: chọn nhân 1000 thay vì nhân 10 (D-071) |
| I-282 | 2026-11-13 | Số hồi máu mẫu sau D-029: nhà nào cũng hồi 2 máu mỗi đầu lượt như game gốc, riêng nhà cứu thương hồi 4. Không đủ tài nguyên thì không hồi | đang xét | Thay số mẫu của I-272. Vẫn là thông số cấu hình được cho từng nhà (I-255) |
| I-283 | 2026-11-13 | Mọi thứ đều có thể tách nhánh và cấu hình cho phù hợp; hiện tại chỉ liệt kê ý tưởng | đã chốt | D-032. Nguyên tắc chung, không riêng cho cứ điểm. Các con số và luật đã ghi trong giai đoạn này là điểm xuất phát, chỉnh được về sau |
| I-284 | 2026-11-13 | Khi code: luật và con số nằm trong file dữ liệu (cấu hình loài, cấu hình nhà, cấu hình màn), không viết cứng trong code; từng màn ghi đè được giá trị mặc định | mới | Cách hiện thực I-283 về mặt kỹ thuật; mở rộng I-255 từ nhà ra mọi thứ. Áp dụng từ phase 0 |
| I-285 | 2026-11-13 | Tìm trên mạng và chép các hình ảnh của game gốc về, tạo một thư mục để chứa | gác lại | Không chép hình: hình của game đó có bản quyền, và nội dung game mình phải tự làm (D-008). Phần "có chỗ để tham khảo hình" thì làm theo cách khác: I-286 |
| I-286 | 2026-11-13 | Thư mục `doc/reference/` chứa danh sách link tới các trang có ảnh chụp game gốc, kèm bảng "nên để ý gì khi xem" | đã làm | Thay cho I-285. File: [reference/README.md](reference/README.md) |
| I-287 | 2026-11-13 | Tự vẽ sơ đồ bố cục màn hình dọc của game mình bằng hình khối: bản đồ 8 x 11, thanh tài nguyên, bảng thông tin ô, menu gọi quân | đã làm | Ba sơ đồ trong [brainstorm.html](html/brainstorm.html), chủ đề 11: chọn quân, chiếm nhà, gọi quân. Hình tự làm, dùng để bàn về giao diện mà không cần hình của game khác |

### Bố cục màn hình dọc (vẽ ngày 2026-11-13)

Các ý nảy ra khi vẽ sơ đồ hình khối cho máy rộng 360, cao 780. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 11.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-288 | 2026-11-13 | Bố cục bốn tầng từ trên xuống: thanh trên (lượt, lương thực, xăng, nút menu) cao 56; bản đồ 8 x 11 chiếm trọn bề ngang, mỗi ô 45, cao 495; bảng thông tin quân và ô cao 95; hàng nút hành động cao 50 | mới | Cụ thể hoá I-149. Ô 45 đủ to để ngón tay chạm trúng |
| I-289 | 2026-11-13 | Gọi quân bằng một dải thẻ ngang thay vào chỗ bảng thông tin, không che bản đồ; bốn thẻ vừa một hàng; thiếu tài nguyên thì thẻ bị mờ | mới | Khớp với ý chọn trước 4 loài cho mỗi màn (I-200). Nhiều hơn 4 loài thì vuốt ngang |
| I-290 | 2026-11-13 | Thanh máu của nhà chỉ hiện trên bản đồ khi nhà đang bị chiếm dở; nhà đầy máu thì không vẽ thanh | mới | Bản đồ nhỏ nên phải bớt chi tiết; số đầy đủ nằm ở bảng thông tin |
| I-291 | 2026-11-13 | Phe mình xuất phát ở nửa dưới bản đồ, phe địch ở nửa trên | mới | Quân mình gần ngón cái khi chơi một tay |
| I-292 | 2026-11-13 | Vấn đề: máy màn hình ngắn (360 x 640) chỉ còn chỗ cho khoảng 8 hàng ô 45 sau khi trừ các thanh. Ba hướng: thu ô xuống 40, cho bảng thông tin nổi đè lên bản đồ, hoặc làm bản đồ ít hàng hơn | mới | Câu hỏi mở; lộ ra khi vẽ sơ đồ. Kích thước 8 x 11 vốn là số nháp (D-012) |
| I-293 | 2026-11-13 | Vấn đề: quân đứng trên nhà che gần hết ngôi nhà, khó thấy nhà của phe nào. Hướng xử lý: tô màu cả nền ô theo chủ nhà, hoặc vẽ quân lệch xuống để lộ mái nhà | mới | Câu hỏi mở; lộ ra ở sơ đồ chiếm nhà |
| I-294 | 2026-11-13 | Máu của đội hiện bằng con số ở góc quân, hay vẽ đúng số con vật trong ô | mới | Câu hỏi mở. Vẽ số con vật hợp với ý đội bầy đàn hơn nhưng ô chỉ rộng 45; có thể dùng số trên bản đồ và vẽ bầy ở bảng thông tin |

### Mở màn (ghi ngày 2026-11-14)

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-295 | 2026-11-14 | Ban đầu mỗi phe bắt đầu với 1 nhà chính (nhà lớn). Sau đó dựa vào tài nguyên tích luỹ để tạo thêm quân, rồi đi chiếm các nhà trống xung quanh | mới | Trả lời I-175 (đầu màn mỗi phe có gì). Khác đề xuất cũ: I-278 cho mỗi bên thêm 1 nhà nhỏ, I-200 cho vài quân xếp sẵn. Sơ đồ ở chủ đề 11 đã sửa theo ý này |
| I-296 | 2026-11-14 | Để mở màn không chậm: mỗi phe có sẵn lương thực đủ gọi 1 đến 2 quân ngay lượt đầu, và nhà trống gần nhất chỉ cách nhà lớn 2 đến 3 ô | loại | Đi kèm I-295. Nếu bắt đầu tay trắng thì mấy lượt đầu chỉ có chờ tài nguyên và đi bộ, ván mobile mất nhịp. 2026-11-15: làm như game gốc, lượt 1 nhận thu từ nhà đang giữ (D-073). Phần "nhà trống gần nhất cách nhà lớn 2 đến 3 ô" vẫn dùng được khi dựng bản đồ |
| I-297 | 2026-11-14 | Xếp nhà trống thành ba vòng: vài nhà sát nhà lớn của mỗi phe (lấy chắc), vài nhà ở giữa bản đồ (tranh chấp), để ván đi qua ba nhịp là mở rộng, đụng độ, rồi công nhà | mới | Đi kèm I-295; nối với I-208 (nhà lớn trung lập ở giữa) và I-277 (số nhà mỗi màn) |

### Màn hình lobby (vẽ ngày 2026-11-14)

Tìm gợi ý và vẽ wireframe cho lobby. Ba sơ đồ hình khối nằm trong [brainstorm.html](html/brainstorm.html), chủ đề 12. Gợi ý tra được: nút chơi phải nổi nhất màn hình; việc chính nằm ở một phần ba dưới, trong tầm ngón cái; việc phụ đẩy ra góc hoặc gom vào menu; chấm báo chỉ đặt trên thứ nhận được ngay; nút ở đâu thì ở yên đó; cho thấy tiến trình.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-298 | 2026-11-14 | Lobby chính là con đường của chuyến đi: mỗi vùng một đoạn đường cuộn dọc; màn đã qua có sao, màn kế tiếp nổi bật, màn chưa mở viền đứt | gác lại | Góp ý ngày 2026-11-14: màn hình dọc mà xếp vậy thì bó; thay bằng I-307 và I-308. Lý do lúc đề xuất: game kể chuyện đi qua 20 vùng nên màn hình đầu tiên cho thấy luôn đang ở đâu. Nối với I-126 (chấm sao) |
| I-299 | 2026-11-14 | Một nút to duy nhất ở phần dưới lobby, luôn ghi "Chơi màn kế tiếp"; bấm một lần là tới bảng trước trận | mới | Theo gợi ý: nút chơi phải nổi nhất và nằm trong tầm ngón cái |
| I-300 | 2026-11-14 | Lobby lớn dần theo phase: phase 3 chỉ có con đường và nút chơi; tiền, thể lực, tab, quà thêm vào ở phase 6 đến 8 mà không dời chỗ nút chơi | mới | Khớp với D-015 (làm theo phase) |
| I-301 | 2026-11-14 | Thanh năm tab dưới cùng: Shop, Bầy thú, Đi (lobby), Nhiệm vụ, Thêm. Bầy thú là nơi xem loài và cường hoá; Thêm chứa cài đặt và thứ ít dùng | mới | Gom các mục giữ chân (I-185, I-188, nhiệm vụ) vào một chỗ quen thuộc |
| I-302 | 2026-11-14 | Bảng trước trận trượt từ dưới lên khi chạm vào một màn: bản đồ thu nhỏ, mục tiêu, số nhà, ba điều kiện sao, các loài mang theo, thưởng, nút Vào trận | mới | Không đổi màn hình, đóng lại là về đúng chỗ cũ. Chỗ chọn loài nối với I-200, I-176 |
| I-303 | 2026-11-14 | Quà hằng ngày và xem quảng cáo là hai nút nổi bên phải lobby; không tự bật bảng che màn hình khi mở game; chấm báo chỉ hiện khi có thứ nhận được ngay | mới | Nối với I-203 (quảng cáo tự nguyện) |
| I-304 | 2026-11-14 | Hướng khác cho lobby: một cảnh ổ của bầy thú, các con vật đi lại, mỗi món đồ là một nút (tủ lạnh là shop, bảng ghi chú là nhiệm vụ) | mới | Hợp chất bựa (D-013) nhưng tốn công vẽ và khó thấy tiến trình. Có thể dùng làm tab Bầy thú thay vì lobby |
| I-305 | 2026-11-14 | Hướng khác cho lobby: danh sách cuộn, mỗi dòng một màn | mới | Làm nhanh nhất, nhưng không có cảm giác đang đi đâu. Dùng tạm được cho bản thử đầu tiên |
| I-306 | 2026-11-14 | Câu hỏi: chuyển giữa 20 vùng bằng cách nào. Cuộn một đường dài 244 màn, hay mỗi vùng một trang và có bản đồ tổng để nhảy vùng | đang xét | Đã có câu trả lời ở I-307: slideshow các vùng, kéo ngang. Phần còn lại (nhảy nhanh giữa nhiều vùng): I-313 |
| I-307 | 2026-11-14 | Ở lobby, mỗi vùng thể hiện bằng một hình ảnh hoặc ảnh động tượng trưng; thiết kế kiểu slideshow, kéo từ phải qua trái; vùng nào chưa mở thì có ổ khoá | mới | Góp ý sau khi xem bản vẽ lobby đầu tiên. Thay I-298; trả lời I-306. Sơ đồ 1 và 2 ở chủ đề 12 đã vẽ lại theo ý này |
| I-308 | 2026-11-14 | Màn hình dọc mà xếp đường màn chơi theo chiều dọc thì bó; các màn của một vùng thể hiện theo chiều ngang, và đó là chi tiết chỉ thấy sau khi đã vào vùng | mới | Cùng góp ý với I-307. Sơ đồ 3 ở chủ đề 12 |
| I-309 | 2026-11-14 | Lobby mở ra ở vùng đang chơi; nút "Chơi tiếp màn N" luôn nằm dưới slideshow, kể cả khi đang xem vùng khác thì bấm vẫn về màn kế tiếp | mới | Slideshow thêm một tầng (lobby, vùng, màn); nút này giữ cho việc vào trận vẫn chỉ mất một lần bấm. Kế thừa I-299 |
| I-310 | 2026-11-14 | Thẻ của vùng chưa mở: hình bị làm mờ, ổ khoá ở giữa, vẫn hiện tên vùng, và ghi rõ điều kiện mở (ví dụ "còn 5 màn nữa") | mới | Cụ thể hoá phần ổ khoá của I-307; thấy tên và hình mờ thì tò mò hơn là một thẻ trống |
| I-311 | 2026-11-14 | Trong vùng: đường màn chơi nằm trên một cảnh rộng hơn màn hình, kéo ngang; mở ra ở màn kế tiếp; màn bị cắt ở mép phải và một thanh cuộn nhỏ báo là còn kéo được | mới | Cụ thể hoá I-308. Vùng 7 màn kéo khoảng hai màn hình, vùng 15 màn khoảng bốn |
| I-312 | 2026-11-14 | Khi chưa có hình, thẻ vùng dùng khối màu và tên vùng; 20 hình hoặc ảnh động tượng trưng làm ở phase hình ảnh | mới | Ảnh động cho 20 vùng là khối lượng vẽ đáng kể; có thể làm hình tĩnh trước, thêm chuyển động nhẹ sau |
| I-313 | 2026-11-14 | Nhảy nhanh giữa các vùng: chạm vào số "3 / 20" dưới slideshow thì hiện danh sách vùng để chọn | mới | Kéo từng thẻ qua 20 vùng thì lâu. Chỉ cần khi game đã có nhiều vùng |

### Màn hình danh sách và chi tiết binh chủng (vẽ ngày 2026-11-14)

Thiết kế sơ bộ, cứ thoải mái đề xuất, sẽ sửa khi làm thật. Ba sơ đồ hình khối nằm trong [brainstorm.html](html/brainstorm.html), chủ đề 13. Số trong sơ đồ lấy từ bảng nháp bốn quân vùng 1 trong gameplay.md.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-314 | 2026-11-14 | Danh sách binh chủng (tab Bầy thú) là lưới thẻ ba cột: mỗi thẻ có hình, tên, giá gọi. Loài chưa mở là thẻ viền đứt có ổ khoá, ghi vùng sẽ gặp loài đó | mới | Cùng cách với thẻ vùng chưa mở ở lobby (I-310). Một màn hình thấy 12 loài |
| I-315 | 2026-11-14 | Hàng nút lọc phía trên danh sách: Tất cả, Mặt đất, Bay, Nước | mới | Sau D-035 đổi thành lọc theo binh chủng: Tất cả, Bộ binh, Giáp binh, Không binh. Tên các nút chỉ là tạm |
| I-316 | 2026-11-14 | Trang chi tiết binh chủng: hình động lớn của cả đội ở trên, kéo ngang hoặc bấm mũi tên để sang loài kế; bên dưới là ba tab Chỉ số, Khắc chế, Cường hoá | mới | Chia tab để một màn hình không phải nhồi hết mọi thứ |
| I-317 | 2026-11-14 | Tab Chỉ số: năm thanh (máu tức số con, công, thủ, bước đi, tầm đánh); hai ô riêng cho né (tỷ lệ né, mức giảm sát thương khi né được); một hàng năm kiểu di chuyển, mỗi kiểu hai chấm (hai là mạnh, một là yếu, không chấm là không làm được); giá gọi bằng lương thực và xăng; nhãn đặc điểm như "Chiếm được nhà" | mới | Hiển thị cho D-019 (né hai chỉ số), I-192 (bảng khả năng), D-021 (hai tài nguyên), D-026 (lính bộ chiếm nhà) |
| I-318 | 2026-11-14 | Tab Khắc chế: một hàng "loài này đánh ai, địch mất bao nhiêu máu" và một hàng "ai đánh loài này, mình mất bao nhiêu máu", lấy thẳng từ bảng sát thương; loài kỵ nhất được khoanh lại; thêm ba dòng đặc điểm | mới | Thứ người chơi cần nhất khi chọn loài; không bắt tự suy ra từ công và thủ |
| I-319 | 2026-11-14 | Mỗi loài có một câu giới thiệu bựa dài một dòng, đặt dưới hình ở trang chi tiết | mới | Chỗ để giọng điệu của game lộ ra (D-013). Ví dụ cho kiến: "Đông, rẻ, và lúc nào cũng đói." |
| I-320 | 2026-11-14 | Trong trận, nhấn giữ một quân (kể cả quân địch) thì mở đúng trang chi tiết này | mới | Người chơi không phải nhớ chỉ số, và chỉ cần học một màn hình |
| I-321 | 2026-11-14 | Nút "Thử trong bãi tập" ở trang chi tiết: một bản đồ nhỏ để thử loài đó với vài quân địch đứng yên | mới | Để dành; có ích khi game đã có nhiều loài |
| I-322 | 2026-11-14 | Loài vừa mở có nhãn "Mới" trên thẻ cho tới khi người chơi mở trang chi tiết của nó | mới | Để dành |
| I-323 | 2026-11-14 | Câu hỏi: công và thủ là con số gì. Nếu game chỉ dùng bảng sát thương (I-146) thì bỏ hai thanh công và thủ ở tab Chỉ số, để tab Khắc chế gánh phần này | mới | Câu hỏi mở; nối với việc công thức công thủ chưa có |

### Tách máu và số con (ghi ngày 2026-11-14)

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-324 | 2026-11-14 | Tách máu và số con thành hai chỉ số, vì số con ảnh hưởng tới việc chiếm công trình: máu hết thì quân coi như bị diệt; số con là thứ dùng khi chiếm công trình (dù chỉ lính bộ chiếm được nhà). Ví dụ: kiến có 30 con, tổng máu 300, tức mỗi con 10 máu; bị mèo đánh mất 100 máu thì còn 200 máu và 20 con; bị chó táp mất 150 máu thì còn 150 máu và 15 con | đã chốt | D-033. Thay cho ý "máu chính là số con, mỗi đội đúng 10 con" (I-225, I-226). Làm rõ D-027: lượng trừ máu nhà mỗi lượt là số con. Sơ đồ ở chủ đề 11 và 13 đã sửa theo |
| I-325 | 2026-11-14 | Số con = tổng máu còn lại chia cho máu mỗi con, làm tròn lên: một con đang bị thương vẫn tính là còn | mới | Các ví dụ đã nêu đều chia hết; đây là cách xử lý khi không chia hết (còn 195 máu thì tính 20 con). Làm tròn lên thì đội không bao giờ còn 0 con khi vẫn còn máu |
| I-326 | 2026-11-14 | Mỗi loài có số con và máu mỗi con riêng: loài nhỏ thì đông con, mỗi con ít máu (kiến 30 con x 10 máu); loài to thì ít con, mỗi con nhiều máu (ví dụ chó 5 con x 60 máu). Tổng máu có thể ngang nhau nhưng loài đông con chiếm nhà nhanh hơn | mới | Sau D-035: số con và máu mỗi con gắn với binh chủng, không gắn với loài (I-337). Hệ quả của I-324: tự nó cho lính bộ đông con vai trò chiếm nhà, không cần thêm chỉ số "sức chiếm" (I-268) |
| I-327 | 2026-11-14 | Tính lại máu của nhà theo thang mới: với đội kiến 30 con, nhà thường nhỏ 45, nhà thường to 60, nhà lớn 90, để vẫn mất ít nhất 2 lượt mới chiếm xong (D-030). Hồi máu trên nhà tính theo phần trăm tổng máu thay vì "2 máu" | mới | Số nháp. Bảng thông số nhà bản nháp 2 đang theo thang cũ (đội 10 máu); D-029 (10% giá quân cho mỗi máu) cũng cần đổi đơn vị, ví dụ theo từng con |
| I-328 | 2026-11-14 | Câu hỏi: sức đánh của đội giảm theo số con còn lại, giảm theo máu còn lại, hay không giảm | đã chốt | Đã chọn: sức đánh giảm theo số con (D-034). Bản nháp cũ: sát thương nhân với máu còn lại / 10 (I-194). Giảm theo số con thì dễ hiểu nhất: còn nửa đội thì đánh bằng nửa |
| I-329 | 2026-11-14 | Hiển thị: trên bản đồ, con số ở góc quân là số con; thanh máu và tổng máu hiện ở bảng thông tin; trang chi tiết binh chủng tách hai dòng "Số con" và "Máu" | mới | Trả lời một phần I-294 (hiện số hay hiện số con vật) |
| I-330 | 2026-11-14 | Công thức nháp cho D-034: sát thương gây ra = sát thương lúc đủ đội x số con còn lại / số con ban đầu. Ví dụ đội kiến 30 con đánh ra 100; còn 15 con thì đánh ra 50 | mới | Thay phần "x máu còn lại / 10" của I-194. Làm tròn thế nào thì tính sau |
| I-331 | 2026-11-14 | Hệ quả của D-034 cần để ý khi cân bằng: bên đánh trước làm đội kia mất con nên đòn phản yếu đi, tức đánh trước rất lợi; và đội né được thì giữ nguyên số con nên phản đòn đủ lực | mới | Nối với I-247 (mồi né đã có giá sẵn nhờ đòn phản) và D-019. Nếu đánh trước lợi quá thì chỉnh bằng che chắn của địa hình và nhà |

### Binh chủng theo đời thực (ghi ngày 2026-11-14)

Làm rõ lại chỗ binh chủng. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 14.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-332 | 2026-11-14 | Động vật chỉ để trừu tượng hoá và sáng tạo hình ảnh. Binh chủng mô phỏng theo đời thực: bộ binh, không binh, giáp binh. Ví dụ kiến cầm súng, mèo lái moto, mèo lái xe tăng, chó cầm bazooka. Các binh chủng này mới khắc nhau, không phải các loài | đã chốt | D-035. Làm rõ D-011 và I-169. Các ý khắc chế theo loài (I-076, I-159) gác lại |
| I-333 | 2026-11-14 | Một quân = binh chủng (quyết định chỉ số, khắc chế, chiếm nhà, tốn xăng hay không) + con vật đảm nhận (chỉ là hình ảnh và giọng điệu). Cùng một binh chủng có thể khoác nhiều con vật: phe mình mèo lái xe tăng, phe địch gián lái xe tăng | mới | Cách hiện thực I-332. Thêm con vật mới không phải cân bằng lại gì |
| I-334 | 2026-11-14 | Bộ binh chủng nháp đầu tiên, sáu loại: bộ binh súng (kiến cầm súng; rẻ, đông con, chiếm nhà), bộ binh chống giáp (chó vác bazooka; chậm, chiếm nhà, đánh xe mạnh), xe trinh sát (mèo lái moto; nhanh, mạnh với bộ binh, giáp mỏng), xe tăng (mèo lái xe tăng hoặc ngồi robot hút bụi; mạnh với bộ binh và xe nhẹ), xe phòng không (chưa chọn con vật; chuyên bắn quân bay), máy bay (bồ câu lái máy bay; đánh xe từ trên cao, sợ phòng không) | mới | Số nháp, để bàn. Xe và máy bay tốn xăng khi gọi (D-021) |
| I-335 | 2026-11-14 | Vòng khắc chế nháp: xe tăng thắng bộ binh súng và xe trinh sát; bộ binh chống giáp thắng xe tăng; máy bay thắng xe tăng và bộ binh chống giáp; phòng không thắng máy bay; xe tăng thắng phòng không; xe trinh sát thắng bộ binh và đi nhanh để chặn đường | mới | Không binh chủng nào thắng tất cả; mỗi loại có một khắc tinh rõ ràng, nhìn hình là đoán được |
| I-336 | 2026-11-14 | Khắc chế làm bằng bảng sát thương theo cặp binh chủng (mỗi cặp một con số), không làm bằng công và thủ cộng hệ số | mới | Số binh chủng ít (6 đến 12) nên bảng gọn; số con vật có thể nhiều mà không phải đụng tới bảng. Trả lời một phần I-323. Thủ khi đó chủ yếu đến từ che chắn của địa hình và nhà |
| I-337 | 2026-11-14 | Số con theo binh chủng: bộ binh đông con, mỗi con ít máu (30 kiến x 10 máu); xe và máy bay là số chiếc, ít chiếc, mỗi chiếc nhiều máu (ví dụ 3 xe tăng x 100 máu). Xe không chiếm nhà nên số chiếc chỉ ảnh hưởng sức đánh (D-034) | mới | Đưa D-033 và D-034 sang thang binh chủng; thay phần "theo loài" của I-326 |
| I-338 | 2026-11-14 | Bốn quân cho prototype giữ nguyên bốn con vật cũ, đổi thành bốn binh chủng: kiến cầm súng (bộ binh súng), chó vác bazooka (bộ binh chống giáp), mèo lái xe tăng (giáp binh), bồ câu lái máy bay (không binh) | mới | Thay cho I-158. Đủ để thử hai vòng khắc chế; phòng không và xe trinh sát thêm sau |
| I-339 | 2026-11-14 | Mỗi vùng mở thêm một binh chủng mới hoặc một con vật mới làm hình cho binh chủng có sẵn (ví dụ vùng hồ có vịt lái xuồng) | mới | Thay cho ý "thắng một vùng thì loài ở đó gia nhập bầy" (I-109) theo cách hiểu mới; giữ phần thưởng qua vùng |
| I-340 | 2026-11-14 | Chia quân hai tầng giống cách quân đội chia: tầng trên là nhóm theo môi trường (mặt đất, trên không, dưới nước; giống quân chủng lục quân, không quân, hải quân), quyết định ai với tới ai; tầng dưới là binh chủng theo vai trò (bộ binh, cơ giới và thiết giáp, pháo binh, phòng không, ...), quyết định khắc chế | mới | Nảy ra từ câu hỏi quân đội chia binh chủng thế nào. Nút lọc ở danh sách binh chủng (I-315) có thể lọc theo tầng trên |
| I-341 | 2026-11-14 | Thêm pháo binh vào bộ binh chủng nháp: bắn xa 2 đến 3 ô, không bị phản đòn, không đánh được quân đứng sát, giáp mỏng. Gợi ý hình: sóc ngồi máy bắn đá bắn hạt dẻ | mới | Bộ sáu binh chủng nháp (I-334) đang thiếu quân bắn xa. Quân bắn xa cũng là quân chuyên phá né (I-247) |
| I-342 | 2026-11-14 | Công binh (sửa cầu, dựng chướng ngại, gỡ bẫy) và bộ binh cơ giới (bộ binh ngồi xe, vừa nhanh vừa chiếm được nhà) để dành cho các vùng sau | mới | Hai binh chủng có thật ngoài đời, mỗi cái mở một kiểu lối chơi mới; hợp với ý mỗi vùng mở một binh chủng (I-339) |
| I-343 | 2026-11-14 | Lục quân dùng được nhiều loại vũ khí để khắc chế các quân khác. Ngoài đời: súng trường và súng máy đánh bộ binh; súng chống tăng, bazooka, tên lửa chống tăng vác vai đánh xe; tên lửa phòng không vác vai đánh trực thăng và máy bay bay thấp; súng cối bắn vòng cầu qua vật cản; mìn chặn đường xe và bộ binh; lựu đạn đánh công sự | mới | Có tra thêm ngoài đời. Nguyên tắc chung ngoài đời (hiệp đồng binh chủng): quân nào đi một mình cũng có điểm yếu, xe tăng không có bộ binh đi kèm thì dễ bị chống tăng phục |
| I-344 | 2026-11-14 | Khắc chế tính theo vũ khí x lớp giáp: mỗi binh chủng có một vũ khí và một lớp giáp (không giáp, giáp nhẹ, giáp nặng, trên không). Bảng sát thương chỉ cần vũ khí x lớp giáp, ví dụ 6 vũ khí x 4 lớp là 24 ô, thay vì từng cặp binh chủng | mới | Gọn hơn I-336 khi có nhiều binh chủng. Thêm binh chủng mới chỉ cần chọn vũ khí và giáp. Người chơi cũng đoán được: súng không xuyên giáp nặng |
| I-345 | 2026-11-14 | Cùng một khung bộ binh (đi bộ, chiếm nhà, đông con) mang vũ khí khác nhau thành các binh chủng khác nhau: súng trường, súng máy, bazooka, tên lửa vác vai, súng cối | mới | Hệ quả của I-343 và I-344; bộ binh không chỉ có một loại |
| I-346 | 2026-11-14 | Vũ khí bộ binh khắc chế ở mức "yếu", quân chuyên dụng ở mức "mạnh", dùng đúng ba mức khả năng (I-170). Ví dụ bộ binh mang tên lửa vác vai bắn máy bay ở mức yếu, xe phòng không ở mức mạnh | mới | Nếu bộ binh nào cũng bắn máy bay mạnh thì máy bay mất giá trị; giữ cho quân chuyên dụng vẫn đáng gọi |
| I-347 | 2026-11-14 | Vũ khí làm item phụ trợ: trong trận mua cho một đội bộ binh một món vũ khí như tên lửa vác vai, tốn xăng, dùng được một số lần | mới | Nối với ý về item cho quân làm được việc vốn không làm được (I-171) và D-021 (item tốn xăng). Phase 5 |
| I-348 | 2026-11-14 | Hình ảnh vũ khí làm từ đồ gia dụng: tên lửa vác vai là pháo hoa cầm tay, súng cối là ống nhựa bắn hạt đậu, mìn là bẫy chuột, lựu đạn là quả trứng thối | mới | Nối với I-205 (trang bị từ đồ gia dụng) và D-013 (hơi bựa) |
| I-349 | 2026-11-14 | Hiệp đồng binh chủng: quân đứng kề một quân khác binh chủng của phe mình thì được hỗ trợ, ví dụ xe tăng có bộ binh đứng kề thì bị bộ binh chống giáp đánh vào giảm sát thương | mới | Để dành; thêm một luật nên chỉ xét nếu prototype cho thấy người chơi hay cho từng quân đi lẻ |

### Chi tiết binh chủng (ghi ngày 2026-11-14)

Một file chi tiết về quân: binh chủng, vũ khí, khắc chế, thông số. File: [units.md](units.md). Các ý dưới đây nảy ra khi viết file đó.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-350 | 2026-11-14 | Bảng số nháp chín vũ khí x bốn lớp giáp (súng trường, súng máy, bazooka, tên lửa vác vai, súng cối, pháo xe tăng, pháo phòng không, máy bắn đá, bom), số là máu mục tiêu mất khi bên đánh đủ quân. Ba mức khả năng đọc theo khoảng số: dưới 15 là không làm được, 15 đến 100 là yếu, trên 100 là mạnh. Máy bay không đánh được quân bay khác | mới | Số cụ thể cho I-344 và I-346. Bảng ở units.md phần 4 |
| I-351 | 2026-11-14 | Thứ tự tính một đòn: số gốc trong bảng, nhân số con còn / số con đủ, trừ che chắn theo phần trăm (mỗi điểm che chắn giảm 10%), tung né, làm tròn tới số nguyên gần nhất, tính lại số con, rồi phản đòn. Xem trước hiện hai kết quả "không né" và "nếu né được" | mới | Thay phép trừ thẳng che chắn của thang cũ (I-194), vì thang mới sát thương tính bằng trăm. Nối D-019, D-034, I-325, I-330 |
| I-352 | 2026-11-14 | Quân bay không được che chắn của địa hình | mới | Giống thể loại; bù cho việc quân bay đi qua mọi địa hình |
| I-353 | 2026-11-14 | Bốn kiểu di chuyển theo binh chủng: chân, bánh, xích, bay, mỗi kiểu một hàng số bước tốn trên từng loại ô. Bộ binh leo được đồ đạc (chậm) và chui gầm tủ; xe bánh sa lầy trên thảm; xe xích không leo được gì; quân bay không chui gầm | mới | Thay phần di chuyển của bảng khả năng theo loài (I-192) sau D-035 |
| I-354 | 2026-11-14 | Quân bắn xa (pháo binh, bộ binh súng cối) không được vừa đi vừa bắn trong cùng một lượt, không phản đòn, không bị phản đòn, không đánh được quân đứng sát | mới | Luật quen của thể loại; cho xe trinh sát việc đuổi pháo |
| I-355 | 2026-11-14 | Trực thăng là quân bay thấp tách khỏi máy bay: đánh được cả bộ binh lẫn xe, bộ binh súng bắn tới được ở mức yếu. Gợi ý hình: chuồn chuồn | mới | Để dành. Ngoài đời trực thăng là thứ tên lửa vác vai bắn được; tách ra thì có thêm một lớp giáp "bay thấp" |
| I-356 | 2026-11-14 | Mỗi binh chủng mang một vũ khí; hai binh chủng dùng chung một vũ khí được, ví dụ xe trinh sát và bộ binh súng máy cùng dùng súng máy | mới | Hệ quả của I-344: bảng không phình ra khi thêm binh chủng |
| I-357 | 2026-11-14 | Tổng máu mọi binh chủng giữ quanh 240 đến 360 để các số trong bảng sát thương so được bằng mắt; khác biệt nằm ở số con, giáp, vũ khí. Số nháp: bộ binh súng 30 x 10, chống giáp 15 x 20, xe tăng 3 x 120, máy bay 3 x 100, xe phòng không 3 x 90, xe trinh sát 4 x 60, pháo binh 3 x 80 | mới | Bảng thông số đầy đủ ở units.md phần 5 |
| I-358 | 2026-11-14 | Số nháp cho item vũ khí: pháo hoa cầm tay cho đội bộ binh bắn được quân bay, 2 lần, 1 xăng; trứng thối cho đòn kế bỏ qua che chắn của nhà, 1 lần, 1 xăng; bẫy chuột đặt ở ô kề, địch không thấy, quân mặt đất đi vào thì dừng và mất 60 máu, 1 lần, 1 xăng | mới | Cụ thể hoá I-347 và I-348. Phase 5 |
| I-359 | 2026-11-14 | Con vật gợi ý cho các binh chủng mới: nhím ngồi xe bắn gai (xe phòng không), bọ hung ôm súng máy (bộ binh súng máy), ếch vác pháo hoa (bộ binh phòng không), chuột hamster với ống nhựa bắn hạt đậu (bộ binh súng cối), hải ly (công binh), kiến ngồi xe đồ chơi (bộ binh cơ giới) | mới | Chỉ là hình ảnh (D-035); đổi thoải mái |
| I-360 | 2026-11-14 | Hồi máu trên nhà theo phần mười tổng máu: mỗi đầu lượt hồi tối đa 2 phần mười (nhà cứu thương 4), mỗi phần mười tốn 10% giá quân. Đây là D-029 đổi sang thang máu mới | mới | Trả lời phần đơn vị của I-327. Cần nhân nền kinh tế lên 10 lần (I-281) để ra số nguyên |

### Đặc tính con vật cho bộ binh (ghi ngày 2026-11-14)

Câu hỏi: nếu thêm đặc tính của con vật vào, chỉ cho bộ binh, thì sao. Chi tiết: [units.md](units.md), phần 12.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-361 | 2026-11-14 | Thêm đặc tính của con vật, chỉ tính cho bộ binh. Ví dụ rùa làm bộ binh: trên cạn mỗi lượt đi 2 ô, xuống nước đi 4 ô | đang xét | Bổ sung cho D-035 (con vật chỉ là hình ảnh): với bộ binh, con vật có thêm đặc tính; khắc chế vẫn giữa các binh chủng. Nếu chốt thì cần một quyết định mới. Làm sống lại một phần I-192 (khả năng theo loài) và I-326 (số con theo loài), nhưng chỉ cho bộ binh |
| I-362 | 2026-11-14 | Đặc tính con vật không đụng vào vũ khí, lớp giáp, bảng sát thương. Bản gọn: chỉ đổi cách di chuyển trên từng loại ô. Bản rộng: đổi thêm cách chia số con x máu mỗi con (tổng máu giữ nguyên), tức đổi cả tốc độ chiếm nhà | mới | Giữ bảng khắc chế vũ khí x giáp gọn (I-344). Rùa cầm bazooka vẫn là bộ binh chống giáp, đánh xe tăng y như chó cầm bazooka. Nên làm bản gọn trước: bản rộng làm nhoè vai trò "bộ binh súng chiếm nhà nhanh nhất" |
| I-363 | 2026-11-14 | Làm đặc tính di chuyển bằng bảng bước tốn riêng của con vật, thay hàng "Chân" mặc định. Ví dụ rùa thành: rùa 4 bước, ô cạn tốn 2, ô nước tốn 1. Đường lẫn cạn và nước tự tính được: 1 ô cạn + 2 ô nước = 4 bước | mới | Không cần luật mới, chỉ cần một hàng số. Ô sáng lên khi chọn quân đã cho người chơi thấy đi được tới đâu, không phải tự nhẩm |
| I-364 | 2026-11-14 | Mỗi con vật phải có đánh đổi, không con nào hơn hẳn con khác ở mọi map: rùa nhanh dưới nước nhưng chậm trên cạn; mèo leo giỏi nhưng không xuống nước | mới | Nếu có con hơn hẳn thì người chơi chỉ dùng con đó và các con khác thành thừa |
| I-365 | 2026-11-14 | Thêm ô nước vào địa hình (vũng nước, chậu, bồn tắm; ngoài trời là mương, hồ): bộ binh thường lội tốn 3, xe không vào được, quân bay bay qua, không che chắn | mới | Cần có để đặc tính bơi của rùa có ý nghĩa |
| I-366 | 2026-11-14 | Cách chọn con vật: trước trận, mỗi binh chủng bộ binh chọn một con vật sẽ đảm nhận (ví dụ map nhiều nước thì bộ binh súng là rùa); trong trận menu gọi quân giữ nguyên như cũ. Cách khác: mỗi cặp con vật + vũ khí là một quân riêng trong danh sách | loại | Loại theo D-037: đã chọn giữ cố định, nên cả hai cách đều không dùng. Cách đầu ít chạm hơn trong trận và biến việc chọn con vật thành một quyết định trước trận theo map. Cách sau dễ làm nhưng danh sách phình ra (5 con x 5 vũ khí = 25 quân) |
| I-367 | 2026-11-14 | Bảng đặc tính nháp cho bộ binh: kiến (30 con, chui gầm và leo đồ đạc dễ, không xuống nước), rùa (bơi giỏi, chậm trên cạn), chó (chạy nhanh trên sàn, không leo), mèo (leo giỏi, không xuống nước), gián của phe địch (chui từ lỗ tường này sang lỗ tường khác) | mới | Số ở units.md phần 12. Gián nối với I-141. Hàng mèo không dùng tới vì mèo chỉ làm xe (D-037); gợi ý chuyển: I-388 |
| I-368 | 2026-11-14 | Để dành: đặc tính chiến đấu gắn với địa hình, ví dụ rùa đứng trong nước được thêm 2 điểm che chắn | mới | Chỉ xét sau khi thử đặc tính di chuyển; thêm vào chiến đấu thì bảng khắc chế khó đọc hơn |
| I-369 | 2026-11-14 | Map của mỗi vùng có nhiều loại ô hợp với đặc tính của con vật vùng đó (vùng có rùa thì nhiều nước), để con vật mới mở có đất dụng võ | mới | Nối I-168 (mỗi loài đặc trưng một vùng) và I-339 (mỗi vùng mở một con vật hoặc binh chủng mới) |

### Con vật theo vùng (ghi ngày 2026-11-14)

Liệt kê con vật cho từng vùng. Danh sách đầy đủ: [units.md](units.md) phần 13, bản xem: [units.html](html/units.html#con-vat-vung).

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-370 | 2026-11-14 | Liệt kê con vật cho từng vùng: mỗi vùng 5 đến 8 loài, các loài của một vùng phủ được tất cả binh chủng | mới | Đã có danh sách nháp cho 20 vùng: 116 loài, 187 cặp loài và binh chủng. Giữ đúng các loài gia nhập trong regions.md; xếp luôn các loài còn trôi nổi (mối vùng 9, hải ly vùng 6, thằn lằn vùng 14, ong vùng 4 và 17) |
| I-371 | 2026-11-14 | Mỗi loài đảm nhận 1 đến 2 binh chủng, xếp theo dáng và tính của con vật: nhỏ và đông là bộ binh súng; có càng, sừng, hay húc là chống giáp; có gai, cổ cao, tai to, lưỡi bắn lên là phòng không; biết ném, phun, lao từ trên xuống là súng cối và pháo binh; nhanh là trinh sát; to, có giáp là xe tăng; biết bay là máy bay | mới | 5 loài x 2 = 10 nên 5 đến 8 loài là vừa đủ phủ mười binh chủng. Nhìn con vật là đoán được việc của nó |
| I-372 | 2026-11-14 | Một loài giữ nguyên binh chủng ở mọi vùng nó xuất hiện (bói cá, còng, bọ cạp); loài cùng họ cũng nên giống nhau (nhím, nhím biển, kỳ nhông gai đều là phòng không) | đã chốt | D-037. Người chơi học một lần là nhớ; hình vẽ dùng lại được |
| I-373 | 2026-11-14 | Loài đã gia nhập bầy thì không xuất hiện làm quân bản địa ở vùng sau | mới | Tránh nhầm quân mình với quân địch. Cùng lý do: gọi "chuột hamster" là hamster, vì chuột thuộc Bầy Cống |
| I-374 | 2026-11-14 | Bộ quân Bầy Cống phủ đủ binh chủng: gián (bộ binh súng, súng máy), rắn (chống giáp), ruồi (bộ binh phòng không), chuột cống (súng cối, trinh sát), gấu mèo (xe tăng, pháo binh), muỗi (máy bay, xe phòng không), quạ (máy bay, đổi phe ở vùng 19) | mới | Câu trả lời nháp cho I-142, I-143 (phe địch dùng binh chủng nào). Ruồi, muỗi, gấu mèo là loài mới thêm vào Bầy Cống (I-105) |
| I-375 | 2026-11-14 | Nhận ra binh chủng bằng dáng xe và vũ khí, không bằng con vật: mọi xe tăng cùng một dáng, mọi bazooka cùng một ống; huy hiệu số con có thêm biểu tượng binh chủng | mới | Cần khi mỗi vùng một bộ con vật khác nhau (I-370). Nối I-333 |
| I-376 | 2026-11-14 | Vẽ ghép: xe và vũ khí vẽ một lần dùng chung, mỗi loài chỉ vẽ phần con vật gắn vào; chỉ vẽ cặp loài và binh chủng nào màn chơi thật sự dùng | mới | 116 loài, 187 cặp là quá nhiều để vẽ riêng từng cặp |
| I-377 | 2026-11-14 | Loài gợi ý cho các binh chủng để dành: thuỷ binh (vịt, rái cá, cá sấu, rùa, cá heo), trực thăng (chuồn chuồn), công binh (hải ly, mối, chuột chũi), bộ binh cơ giới (kiến ngồi xe đồ chơi, lính cưỡi ngựa), vận tải (bồ nông, lạc đà) | mới | Nối I-342, I-355 và luật vận tải của vùng 14, 16 |

### Thư mục con vật (ghi ngày 2026-11-14)

Mỗi con vật một file thông tin chi tiết riêng. Thư mục: [animals/](animals/README.md).

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-378 | 2026-11-14 | Khung xe và vũ khí chung cho mọi loài: xe trinh sát là xe máy đồ chơi gắn súng bắn nước, xe tăng là robot hút bụi gắn pháo, xe phòng không là xe đẩy gắn giàn pháo hoa, pháo binh là máy bắn đá làm từ cái muỗng và dây thun, máy bay là máy bay đồ chơi bằng xốp; vũ khí bộ binh theo units.md phần 4. Mỗi loài chỉ khác ở con vật ngồi trên và đạn riêng | mới | Làm cụ thể I-375. units.md phần 4 đổi hai ô theo: pháo phòng không (trước là gai nhím), máy bắn đá (trước là bắn hạt dẻ) |
| I-379 | 2026-11-14 | Tạo thư mục con vật, mỗi con một file md thông tin chi tiết riêng, để sau này dễ dev và còn cập nhật hình ảnh, clip hiệu ứng | đã chốt | D-036. Thư mục doc/animals/ gồm 116 file loài, README (quy ước, mục lục) và file mẫu _mau.md. Đã viết nháp tính cách, câu giới thiệu (I-319), nét nhận diện, tiếng đặc trưng, đạn riêng cho cả 116 loài |
| I-380 | 2026-11-14 | Front matter cho dev ở đầu mỗi file loài: id, name, faction, regions, joins_at, roles, reserve_roles, trait, status; tên file chính là id, viết không dấu. Phase 0 viết script đọc front matter ra file cấu hình của game và kiểm tra khớp với units.md phần 13 | mới | "Dế" đổi tên thành "dế mèn" để tên file không trùng với "dê" |
| I-381 | 2026-11-14 | File con vật không ghi chỉ số, chỉ trỏ về binh chủng trong units.md | mới | Theo D-035. Nếu ghi số thì mỗi lần cân bằng phải sửa 116 file và dễ lệch |
| I-382 | 2026-11-14 | Danh sách hoạt ảnh chuẩn theo nhóm (bộ binh, xe, máy bay), mỗi hoạt ảnh chia phần chung vẽ một lần và phần riêng của loài; hiệu ứng vũ khí dùng chung, loài chỉ có đạn riêng và tiếng riêng | mới | Cụ thể hoá I-376 (vẽ ghép) |
| I-383 | 2026-11-14 | Bị diệt không chết thảm: bộ binh chạy tán loạn khỏi bản đồ, xe bung bánh và con vật nhảy ra chạy mất, máy bay rơi và con vật bung dù | mới | Hợp giọng hơi bựa (D-013) và hợp mọi lứa tuổi |
| I-384 | 2026-11-14 | Đổi rùa sang bộ binh chống giáp và xe tăng; ốc mượn hồn sang bộ binh súng và pháo binh | mới | Cho khớp ví dụ "rùa làm bộ binh" (I-361). Trước đó rùa là xe tăng và pháo binh, ốc mượn hồn là bộ binh súng và chống giáp |
| I-385 | 2026-11-14 | Câu hỏi: bầy của mình có được chọn con vật cho từng binh chủng bộ binh trước trận không (I-366), hay mỗi loài giữ cố định binh chủng của nó (I-372) | đã chốt | Câu trả lời quyết định đặc tính di chuyển của mèo (đang làm xe) có dùng tới không. Đã chọn giữ cố định (D-037), nên đặc tính của mèo không dùng tới; gợi ý chuyển: I-388 |
| I-386 | 2026-11-14 | Hình và clip nặng làm repo phình to: khi bắt đầu có nhiều file thì xét dùng Git LFS hoặc để ngoài repo | mới | Để dành tới lúc có file thật |
| I-391 | 2026-11-14 | Bản xem bằng trình duyệt cho thư mục con vật (animals.html): mỗi loài một thẻ chi tiết, sinh ra từ các file md; tên loài trong bảng phủ binh chủng (units.md và units.html phần 13) bấm vào là tới thẻ của loài đó | đã làm | Nảy ra từ câu hỏi bảng phủ binh chủng đã có thiết kế chi tiết từng con chưa. Bảng chỉ có tên, chi tiết nằm ở 116 file md riêng, chưa ô nào có link. File md vẫn là nguồn, giống units.md với units.html. Làm luôn (D-038): doc/animals.html sinh bằng tools/gen-animals-html.js; tên loài trong bảng phủ và thẻ vùng đã có link |
| I-392 | 2026-11-14 | Đưa các script sinh units.html và phần 13 của units.md vào tools/ của repo, như gen-animals-html.js | đã làm | Làm ngày 2026-11-15: tools/gen-units-html.js, gen-units-fauna-md.js, units-fauna.js, units-fauna-section.js; chạy lại ra đúng units.html và units.md đang có. Script gen-animals.js (tạo các file loài lần đầu) không đưa vào, vì nay các file md trong animals/ là nguồn và chạy lại sẽ ghi đè. Vẫn còn: nội dung phần 1 đến 12 viết sẵn trong gen-units-html.js. Lý do ban đầu: các script này đang nằm ở thư mục tạm của phiên làm việc, có thể bị xoá; khi đó muốn sửa units.html phải sửa tay. Script sinh units.html còn chứa luôn nội dung phần 1 đến 12, tức là một nguồn thứ hai bên cạnh units.md |
| I-393 | 2026-11-14 | Thẻ con vật tự hiện chân dung khi có file `media/<id>/<id>-chan-dung-...` (png, jpg, webp); chưa có thì hiện chữ cái đầu trên nền màu của phe | đã làm | Có trong animals.html (D-038). Vẽ xong một con là thấy ngay trên thẻ, không phải sửa trang |

### Giữ cố định binh chủng của loài (ghi ngày 2026-11-14)

Câu trả lời cho I-385: mỗi loài giữ cố định binh chủng của nó, bầy mình không chọn con vật cho bộ binh trước trận (D-037). Các ý dưới đây là hệ quả.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-387 | 2026-11-14 | Bầy có nhiều loài cùng làm một binh chủng bộ binh thì màn chơi quyết định loài nào ra trận, ghi trong cấu hình của màn; người chơi không chọn. Mặc định là loài bầy nhà (kiến, vẹt, chó, hamster); loài vừa gia nhập được đưa vào các màn sau đó, trên map hợp với đặc tính của nó | mới | Cuối game bầy có 26 cặp loài và binh chủng bộ binh: bộ binh súng có kiến và chim sẻ; súng máy, chống giáp, phòng không, súng cối mỗi binh chủng 6 loài. Cách khác: loài mới thay hẳn loài cũ (mất dần các loài quen như kiến, không nên); mỗi cặp là một quân trong menu gọi quân (người chơi lại được chọn, ngược D-037, và menu dài tới 26 dòng bộ binh) |
| I-388 | 2026-11-14 | Chuyển đặc tính leo trèo nháp của mèo (đồ đạc tốn 1 bước như sàn, không xuống nước) sang các loài có làm bộ binh và vốn biết leo: thạch sùng (gia nhập sau vùng 4), nhện (sau vùng 7), tắc kè hoa (sau vùng 9), khỉ (sau vùng 10) | mới | Mèo chỉ làm xe nên hàng này bỏ phí (D-037). Ô đồ đạc che chắn 2 nên lên đó nhanh là một kiểu chơi đáng giữ, ví dụ thạch sùng nấp trên tủ bắn pháo hoa vào máy bay. Vùng 10 có luật leo cây: quân trên tán chỉ bị quân bay và quân leo đánh tới (regions.md). Đặc tính leo cho luật đó biết ai là quân leo, và người chơi đã có thạch sùng, nhện, tắc kè hoa từ trước thì được thưởng ở vùng này |
| I-389 | 2026-11-14 | Gặp đặc tính ở phe địch trước: ở vùng của một loài, quân bản địa dùng đặc tính của loài đó trên map hợp với nó (rùa bơi nhanh ở vùng nước); thắng vùng thì loài gia nhập và đánh cho mình với đúng đặc tính ấy | mới | Có được nhờ D-037: loài giữ cố định binh chủng ở mọi nơi nên quân bản địa và quân mình cùng một đặc tính. Người chơi học đặc tính khi bị nó đánh, rồi mới được dùng. Nối I-369 và cách mỗi vùng dạy một luật mới (regions.md) |
| I-390 | 2026-11-14 | Đặc tính làm thành vài nhóm dùng chung thay vì mỗi loài một hàng riêng: leo, bơi, chạy, chui. Mỗi loài bộ binh thuộc một nhóm hoặc không có. Bảng nháp hiện có đã khớp: kiến là chui, rùa là bơi, chó là chạy, mèo là leo; riêng gián giữ luật lỗ tường của nó | mới | Người chơi chỉ phải nhớ bốn biểu tượng thay vì từng loài trong 26 cặp bộ binh của bầy, hợp với I-372 (học một lần là nhớ). Thêm loài mới chỉ cần chọn nhóm, giống cách vũ khí x lớp giáp (I-344) |

### Gợi ý về chỉ số của binh lính (ghi ngày 2026-11-14)

Một loạt gợi ý về chỉ số cho binh lính, làm khi chưa con số nào của quân được chốt. Bảng brainstorm: [brainstorm.html](html/brainstorm.html), chủ đề 15. Trong các ý dưới đây, Công và Thủ viết hoa là hai con số phần trăm của cách lai (I-394). Mọi con số là số nháp để dễ hình dung.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-394 | 2026-11-14 | Công và thủ theo cách lai: số gốc vẫn lấy từ bảng vũ khí x lớp giáp; mỗi quân có thêm hai con số Công và Thủ tính bằng phần trăm, mặc định 0. Sát thương = số gốc x số con còn / số con đủ x (100 + Công của bên đánh − Thủ của bên bị đánh)%, kẹp trong khoảng 30% đến 200%; sau đó mới tới né. Địa hình, nhà, item, cường hoá đều cộng vào hai con số này | mới | Gợi ý chính. Với Công và Thủ bằng 0 thì ra đúng kết quả của bản nháp trong units.md, nên không phải đổi số nào. Một hướng trả lời cho I-323: ghi chú công, thủ (I-172) có hai con số thật mà khắc chế vẫn dễ đoán (tiêu chí 3). Ví dụ: gốc 110, Thủ 20 thì 110 x 80% = 88 |
| I-395 | 2026-11-14 | Công và thủ theo cách "mỗi con một đòn": mỗi con có sát thương riêng, giáp của mục tiêu trừ vào từng đòn; sát thương = số con còn x (đòn mỗi con − giáp), ít nhất 1 mỗi con. Ví dụ 30 kiến mỗi con đánh 4: gặp bộ binh ra 120, gặp xe tăng giáp 3 còn 30; 15 chó mỗi con đánh 13: gặp xe tăng ra 150 | mới | Đáng thử trên giấy. Được: đông mà yếu thì sợ giáp, đúng lẽ thường, và khớp sẵn với D-034. Mất: bazooka bắn bộ binh cũng mạnh như bắn xe (15 x 13 = 195) nên phải thêm luật riêng; quân bay vẫn cần luật ai với tới ai |
| I-396 | 2026-11-14 | Che chắn của địa hình và nhà nhập vào Thủ: mỗi điểm che chắn là Thủ +10 (thảm +10, gầm tủ +20, nhà +10 đến +40). Quân bay vẫn không nhận Thủ từ ô đang đứng | mới | Đi kèm I-394. Con số không đổi so với I-351 (mỗi điểm che chắn giảm 10%), chỉ đổi cách gọi để người chơi nhớ một con số thay vì hai |
| I-397 | 2026-11-14 | Chỗ cao cộng sức mạnh: quân đứng trên đồ đạc (bàn, tủ) đánh quân đứng thấp hơn thì Công +10; quân bắn xa đứng trên đó thì tầm +1 | mới | Cụ thể hoá ý "tận dụng địa hình để tăng sức mạnh" (I-172). Chỉ bộ binh leo được đồ đạc, và bộ binh 2 bước hiện không leo nổi (tốn 3), nên ý này ăn khớp với đặc tính leo (I-388): khỉ, tắc kè hoa cầm súng cối. Đồ đạc đang có che chắn 2; thêm cả Công thì thành pháo đài, nên bớt còn 1 nếu dùng |
| I-398 | 2026-11-14 | Công gốc và Thủ gốc của mọi binh chủng mặc định bằng 0; chỉ đặt khác 0 khi cần tách hai binh chủng dùng chung vũ khí hoặc chung lớp giáp. Ví dụ xe trinh sát Công −20 để bắn yếu hơn bộ binh súng máy dù cùng dùng súng máy | loại | Thay bởi D-044 (I-434): mỗi binh chủng có số riêng ở mọi chỉ số. Ghi chú cũ: Đi kèm I-394 và I-356. Càng ít số khác 0 càng tốt: mỗi số là một ngoại lệ người chơi phải nhớ (tiêu chí 2) |
| I-399 | 2026-11-14 | Hệ số chiếm: mỗi lượt nhà mất số máu bằng số con x hệ số chiếm, mặc định 1 | mới | Cho phép chỉnh tốc độ chiếm mà không đụng số con, vốn còn quyết định sức đánh (D-033, D-034). Ví dụ công binh sau này là 2. Chỉ dùng khi cần chỉnh |
| I-400 | 2026-11-14 | Sức phản đòn: phần trăm sức đánh khi đánh trả, mặc định 100. Nháp: bộ binh súng máy 130 (quân giữ chốt), xe trinh sát 70 (quân đánh nhanh) | mới | Nên thử ở prototype. Tạo hai kiểu quân, giữ chỗ và xung kích, bằng một con số; đánh thẳng vào ổ súng máy thì đau nên phải gọi quân bắn xa (tiêu chí 1). Phần xem trước vốn đã hiện đòn phản nên không thêm gì trên màn hình. Cho bộ binh súng máy cái đỉnh nó đang thiếu (I-408) |
| I-401 | 2026-11-14 | Xuyên che chắn: bỏ qua một phần Thủ đến từ ô mục tiêu đang đứng (địa hình và nhà). Nháp: súng cối và bom bỏ qua 20 | mới | Nên thử ở prototype. Thắng là phải chiếm hết nhà (D-017, D-018) nên ván nào cũng có quân cố thủ trong nhà; cần một quân chuyên moi chúng ra. Bản item của ý này là trứng thối (I-358) |
| I-402 | 2026-11-14 | Sát thương lan: súng cối, máy bắn đá, bom gây thêm 30% sát thương lên các ô kề mục tiêu; không trúng quân mình | mới | Để dành tới phase 5. Buộc người chơi giãn đội hình (tiêu chí 1), nhưng bản đồ 8 x 11 quân hay đứng sát nhau nên rất mạnh, và phần xem trước phải hiện nhiều con số hơn |
| I-403 | 2026-11-14 | Tầm nhìn là chỉ số của quân, chỉ dùng ở các vùng có sương mù hoặc bóng tối. Nháp: bộ binh 2 ô, xe 3, máy bay 4, xe trinh sát 5; đứng trên đồ đạc +1 | mới | Để dành tới vùng 9 (tàng hình và tầm nhìn) và vùng 11 (bóng tối). Đi kèm I-026. Cho xe trinh sát đúng nghề trinh sát. Trước đó game không hiện chỉ số này |
| I-404 | 2026-11-14 | Chỉ số "chỗ": nếu có giới hạn số quân mỗi bên thì tính bằng chỗ, ví dụ mỗi bên 8 chỗ; bộ binh chiếm 1, xe và máy bay chiếm 2 | mới | Chỉ cần khi chốt có giới hạn quân (I-150). Cuối ván thừa lương thực cũng không gọi được toàn quân đắt, và một lượt không dài ra (tiêu chí 6); đỡ phải tăng giá |
| I-405 | 2026-11-14 | Sao kinh nghiệm trong trận: đội hạ được một đội địch thì lên 1 sao, tối đa 3; mỗi sao Công +5, Thủ +5; hết trận là mất | mới | Để dành. Cho người chơi lý do giữ quân sống, nhưng bên đang thắng lại càng mạnh, ngược với tiêu chí 5 |
| I-406 | 2026-11-14 | Đi tiếp sau khi đánh: xe trinh sát đánh xong được đi nốt số bước còn lại | mới | Để dành. Ra kiểu đánh rồi rút, nhưng thêm một thao tác trên điện thoại và làm nút hoàn tác (I-043) rắc rối hơn; xe trinh sát vốn đã có bước 6 và né cao |
| I-407 | 2026-11-14 | Mọi đội đúng 300 máu lúc đủ quân; độ bền khác nhau nằm ở lớp giáp và Thủ, không nằm ở tổng máu. Nháp: xe tăng 3 x 100, xe phòng không 3 x 100, xe trinh sát 4 x 75, pháo binh 3 x 100 | mới | Phương án khác của I-357 (đang để 240 đến 360). Được: một phần mười luôn là 30 máu (khớp cách hồi máu I-360), thanh máu của mọi quân so được với nhau, 150 trong bảng sát thương luôn là nửa cây máu. Mất: bớt một cần chỉnh độ bền |
| I-408 | 2026-11-14 | Phép thử "một đỉnh, một đáy": mỗi binh chủng có đúng một thứ nhất game và ít nhất một thứ thuộc hàng tệ nhất, để người chơi nhớ được nó bằng một câu | mới | Tiêu chí 2. Soát bản nháp trong units.md: bộ binh súng máy và bộ binh phòng không chưa có đỉnh rõ; tám binh chủng còn lại đạt |
| I-409 | 2026-11-14 | Giá tính từ điểm chỉ số: quy mỗi chỉ số ra điểm rồi cộng lại thành giá; giá đặt tay lệch nhiều so với công thức thì xem lại | mới | Công cụ cho người làm game, người chơi không thấy. Mở rộng I-240 (đã làm cho né) ra mọi chỉ số; khỏi đoán giá khi thêm binh chủng thứ 11 |
| I-410 | 2026-11-14 | Số tròn để nhẩm được: số gốc trong bảng là bội của 5 hoặc 10; Công và Thủ đi từng bậc 5 hoặc 10; máu mỗi con chia hết tổng máu | mới | Tiêu chí 3: người chơi nhẩm ra kết quả trước khi bấm. Bản nháp trong units.md đã theo đúng |
| I-411 | 2026-11-14 | Ba tầng hiển thị chỉ số: trên quân chỉ có số con và thanh máu; bảng thông tin khi chọn quân có vũ khí, lớp giáp, Công, Thủ, bước, tầm, tỷ lệ né hiện tại; trang chi tiết (bấm giữ, I-320) có mọi thứ còn lại | mới | Không bắt người chơi đọc mười mấy chỉ số cùng lúc (tiêu chí 2, tiêu chí 6). Khớp với bảng thông tin trong sơ đồ bố cục (chủ đề 11) |
| I-412 | 2026-11-14 | Năm thanh tóm tắt ở tab Chỉ số: Đánh bộ binh, Đánh xe, Đánh máy bay, Bền, Cơ động; mỗi thanh 1 đến 5 nấc, game tự tính từ file cấu hình (bảng sát thương, tổng máu, lớp giáp, bước đi) | mới | Phương án khác cho năm thanh của I-317 (máu, công, thủ, bước, tầm). Trả lời I-323: người làm game không điền tay hai thanh công và thủ |
| I-413 | 2026-11-14 | Chỉ số đổi màu khi đang được cộng trừ: Thủ hiện màu xanh khi ô đang đứng cộng thêm, màu đỏ khi bị trừ; chạm vào thì hiện từng nguồn (thảm +10, nhà +10) | mới | Người chơi thấy địa hình đang giúp mình bao nhiêu (tiêu chí 3); đi kèm I-396 |
| I-414 | 2026-11-14 | Phần xem trước đòn đánh: mặc định chỉ hiện kết quả; bấm giữ thì hiện cách ra số theo từng dòng (gốc 110, còn 20 trên 30 con, Thủ 20, ra 59) | mới | Mở rộng I-351. Phục vụ tiêu chí 3 mà không làm rối màn hình của người không cần xem |
| I-415 | 2026-11-14 | Cường hoá chỉ cộng Công, Thủ và máu mỗi con, mỗi bậc một lượng nhỏ (Công +5, Thủ +5 hoặc máu +5%), có trần theo vùng; không bao giờ cộng bước đi và tầm đánh | mới | Trả lời một phần câu hỏi "cường hoá cộng vào chỉ số nào" (I-185, I-201). Bước đi và tầm đánh quyết định bản đồ: đổi hai số này là hỏng các màn đã dựng |
| I-416 | 2026-11-14 | Mỗi binh chủng có hai nhánh cường hoá, chọn một, đổi lại lúc nào cũng được. Ví dụ bộ binh súng: Đông hơn (+3 con, chiếm nhanh hơn) hoặc Lì hơn (Thủ +10) | đã chốt | Cụ thể hoá phần "biến thể" của I-201. Người chơi chọn theo màn sắp đánh thay vì cày cho đủ (tiêu chí 1). 2026-11-15: thành thăng hạng ở cấp 4 và 7, đổi nhánh trước mỗi màn (D-077) |
| I-417 | 2026-11-14 | Màn khó hơn nhờ đội hình địch, bản đồ và số nhà, không nhờ nhân chỉ số của địch. Nếu buộc phải cộng chỉ số cho địch thì không quá 20 (Công hoặc Thủ) và ghi rõ ở bảng trước trận | mới | Lời cảnh giác: địch được nhân chỉ số thì cường hoá thành bắt buộc và chiến thuật thành cày cuốc (I-201). 2026-11-15: sau D-076, đề xuất cho địch có cấp theo màn (I-534), cùng một khoản cộng như cấp của mình nên luật khắc chế không đổi |
| I-418 | 2026-11-14 | Các chỉ số chưa nên thêm: đạn và nhiên liệu trong trận; sĩ khí; chỉ số tốc độ quyết định ai đánh trước; phí nuôi quân mỗi lượt | mới | Ghi lại để sau này xét. Lý do lần lượt: ván ngắn, thêm một thứ phải canh (đã đề xuất bỏ ở I-148); khó hiện rõ trên màn hình nhỏ, quân tự yếu đi mà người chơi không hiểu vì sao; luật "ai tới lượt thì đánh trước" đã đủ rõ, thêm vào thì phần xem trước khó đoán; kinh tế đang là số nhỏ (I-155), trừ thêm mỗi lượt làm ván dài ra trong khi phải chiếm hết nhà mới thắng (D-018) |
| I-421 | 2026-11-15 | Nếu chọn cách "Công trừ Thủ" (cách 2 ở chủ đề 15) thì vá lỗi đòn bằng 0 theo một trong hai kiểu: sát thương ít nhất bằng 10% Công sau khắc chế; hoặc đổi phép trừ thành phép chia, sát thương = Công x Công / (Công + Thủ) | mới | Phép trừ thẳng làm một thay đổi nhỏ của Thủ (nấp nhà, cường hoá) lật quân từ "trầy xước" thành "bất tử", và cùng +10 Công lại tăng sát thương nhiều ít khác nhau tuỳ mục tiêu. Kiểu ít nhất 10% vẫn nhẩm được; kiểu phép chia không bao giờ ra 0 nhưng khó nhẩm (tiêu chí 3). Cách 3 (I-394) không gặp lỗi này vì Công, Thủ là phần trăm và có kẹp |

### Cách trình bày bảng brainstorm (ghi ngày 2026-11-14)

Khi xem chủ đề 15, chủ dự án bảo bỏ các ghi chú "Claude" và "chủ dự án": không cần biết ý tưởng tới từ đâu.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-419 | 2026-11-14 | Bỏ các ghi chú "Claude" và "chủ dự án" trên bảng brainstorm: không cần biết ý tưởng tới từ đâu | đã làm | D-039. Đã gỡ khỏi cả 15 chủ đề của brainstorm.html; thẻ chỉ còn ghi trạng thái của ý (đề xuất, đang xét, đã chốt, để dành) |
| I-420 | 2026-11-14 | Bỏ luôn phần ghi nguồn ở các tài liệu còn lại: cột "Nguồn" của ideas.md, cột đầu của game-design.md, và các câu như "ý của chủ dự án", "bản nháp của Claude" trong units.md và các file khác | đã làm | D-040. Cột Nguồn của ideas.md đã bỏ; cột đầu của game-design.md nay ghi trạng thái (Đề xuất, Đã chốt, Gác lại, Loại, ?). Giữ lại: nhật ký quyết định (ai quyết là lý do của quyết định) và bảng phân việc trong lịch tuần cũ của roadmap.md |

### Chỉ số đơn vị đợt đầu (ghi ngày 2026-11-15)

Chi tiết: [chi-so-dot-dau.md](chi-so-dot-dau.md).

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-422 | 2026-11-15 | Thuật ngữ: binh chủng là loại; đơn vị là một ô quân trên bản đồ, thuộc một binh chủng; cá thể là từng con nhỏ (hoặc từng chiếc xe) trong đơn vị | đã chốt | D-041. Thay cho "quân" và "con" trong các tài liệu cũ; tài liệu cũ chưa đổi chữ |
| I-423 | 2026-11-15 | Đội hình phe trong nhà theo màn: màn 1 kiến (bộ binh cầm súng), màn 2 chó (xe jeep), màn 3 mèo (xe tăng), màn 4 vẹt nhỏ (trực thăng), màn 8 bồ câu (máy bay vận chuyển, chở bộ binh) | đã chốt | D-042. Đổi vai của chó, vẹt, bồ câu so với units.md phần 13 |
| I-424 | 2026-11-15 | Phe ngoài vườn (đối thủ): chuột (bộ binh), sóc (xe jeep), gấu mèo (xe tăng), chim sẻ (trực thăng), ngỗng (máy bay vận chuyển) | đã chốt | D-042. Tên "gấu mèo" đọc từ chữ "đấu mèo", chờ xác nhận. Chưa rõ phe này thay chỗ Bầy Cống (I-105, I-374) ở vùng 1 hay không |
| I-425 | 2026-11-15 | Sát thương = số cá thể còn x Công mỗi cá thể x Khắc chế % x (100 − Thủ) %; mỗi binh chủng có Công mỗi cá thể và Thủ gốc riêng | mới | Cách 3 (I-394) viết lại theo cá thể, khớp D-034. Thủ là phần trăm nên không ra đòn 0 như "Công trừ Thủ" (I-421) |
| I-426 | 2026-11-15 | Thủ = Thủ gốc + che chắn của ô (mỗi điểm +10, chỉ đơn vị mặt đất) + cường hoá; tổng kẹp tối đa 60 | mới | Đi kèm I-425, I-396. Kẹp 60 để không đơn vị nào thành bất tử khi nấp nhà, vì phải chiếm hết nhà mới thắng (D-018) |
| I-427 | 2026-11-15 | Hai phe dùng chung chỉ số theo binh chủng: kiến và chuột cùng là bộ binh nên giống hệt nhau; khác biệt nằm ở màn chơi (số đơn vị, vị trí, lương thực) | loại | Thay bởi D-045 (I-438, I-439): hai loài cùng binh chủng chênh nhau chút ít. Ghi chú cũ: Theo D-035. Người chơi học một bảng là đọc được cả quân địch (tiêu chí 3) |
| I-428 | 2026-11-15 | Vòng khắc chế của ba xe: xe tăng thắng xe jeep, xe jeep thắng trực thăng, trực thăng thắng xe tăng; xe jeep là sát thủ của bộ binh | mới | Số nháp: xe tăng đánh xe jeep 81%, xe jeep đánh trực thăng 43%, trực thăng đánh xe tăng 48% |
| I-429 | 2026-11-15 | Xe tăng không bắn được quân bay | mới | Giữ vòng khắc chế I-428 rõ ràng: trực thăng là lời giải cho xe tăng |
| I-430 | 2026-11-15 | Máy bay vận chuyển chở một đơn vị bộ binh, không vũ khí; bị hạ thì đơn vị trên đó mất theo; bộ binh vừa được thả xuống thì đứng yên tới hết lượt | mới | Dễ chết dưới xe jeep (80%) và trực thăng (75%), nên phải có đơn vị đi kèm |
| I-431 | 2026-11-15 | Màn 3: trước khi có trực thăng thì chỉ xe tăng hạ được xe tăng; màn 3 chỉ cho địch xe tăng khi mình cũng có, hoặc làm màn đó thành bài học "xe tăng nghiền xe jeep" | mới | Bộ binh gây 3%, xe jeep 5% lên xe tăng. Màn 4 có thể dựng xe tăng địch thật khó chịu để trực thăng là lời giải |
| I-432 | 2026-11-15 | Bản đồ màn 8 phải có nhà ở chỗ bộ binh đi bộ không tới kịp (nước, đồ đạc chặn đường), để máy bay vận chuyển có việc | mới | Bộ binh chỉ đi 3 bước |

### Cách sắp xếp tài liệu (ghi ngày 2026-11-15)

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-433 | 2026-11-15 | File md để dành cho dev; mọi tài liệu có bản HTML để đọc, gom trong doc/html/. Trang gốc là brainstorm.html; mọi trang có thanh liên kết tới các trang khác, mỗi chủ đề brainstorm có link sang trang chi tiết, mã I-xxx và D-xxx bấm vào là mở đúng dòng | đã làm | D-043. Trang HTML sinh từ md bằng tools/gen-doc-html.js nên md vẫn là bản gốc duy nhất; trang bảng dài có ô tìm kiếm (gõ không dấu được) và lọc theo trạng thái |

### Chỉ số riêng cho từng binh chủng (ghi ngày 2026-11-15)

Khi xem bảng chỉ số ở chủ đề 15 (Công 0, Thủ 0, phản đòn 100%, xuyên 0 giống nhau ở mọi binh chủng): các chỉ số phải khác nhau theo từng binh chủng.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-434 | 2026-11-15 | Mỗi binh chủng có bộ số riêng ở mọi chỉ số (Công, Thủ, sức phản đòn, xuyên che chắn, né, tầm nhìn, chỗ, ...); không chỉ số nào để mặc định giống nhau cho tất cả | đã chốt | D-044. Thay I-398. Bảng ở chi-so-dot-dau.md phần 3 và brainstorm chủ đề 15 |
| I-435 | 2026-11-15 | Sức phản đòn theo binh chủng: bộ binh 100%, xe jeep 70%, xe tăng 100%, trực thăng 80%, máy bay vận chuyển không phản đòn | mới | Cụ thể hoá I-400 cho đợt đầu. Xe jeep thành quân đánh nhanh rồi chạy: chủ động thì mạnh, bị bắt thì yếu |
| I-436 | 2026-11-15 | Xe tăng xuyên che chắn 20: bỏ qua 20 Thủ mà mục tiêu có nhờ ô đang đứng; các binh chủng khác 0 | mới | Cụ thể hoá I-401. Xe jeep diệt bộ binh ngoài trống, xe tăng moi bộ binh trong nhà; cho xe tăng việc riêng với bộ binh |
| I-437 | 2026-11-15 | Trực thăng đánh xe jeep chỉ 40% khắc chế (trước là 60%) | mới | Xe jeep phản đòn yếu (I-435) làm trực thăng đánh xe jeep thành có lời, vòng khắc chế I-428 mờ đi; 40% thì trực thăng đánh xe jeep lỗ (gây 25%, mất 30%) |
| I-438 | 2026-11-15 | Hai loài cùng binh chủng (kiến và chuột cùng bộ binh) có chênh nhau chút ít về số hay không | đã chốt | D-045: chọn "chênh một chút", mỗi loài một điểm mạnh và một điểm yếu nhỏ (I-439). Hiện hai phe dùng chung số theo binh chủng (I-427, D-035). Nếu muốn khác: chỉ cho khác ở đặc tính di chuyển (I-361), để bảng khắc chế vẫn đọc được |
| I-439 | 2026-11-15 | Đặc tính loài: mỗi loài lấy số của binh chủng rồi chỉnh một điểm mạnh và một điểm yếu, mỗi điểm khoảng 10 đến 20%; cùng giá, cùng vũ khí, cùng hàng khắc chế. Kiến chiếm nhà x1,2 nhưng không né; chuột bước 4 nhưng chiếm x0,8; chó Công 44 nhưng né 5%; sóc né 12% nhưng Công 36; mèo bước 5 nhưng Thủ 15; gấu mèo Thủ 25 nhưng bước 3; vẹt nhỏ Thủ 15 nhưng bước 4; chim sẻ bước 6 nhưng Công 50; bồ câu bước 7 nhưng máu 180; ngỗng máu 240 nhưng bước 5 | đã chốt | D-045 chốt cách làm; từng con số vẫn là đề xuất. Vẹt nhỏ lúc đầu định là Công 60, đổi sang Thủ 15 vì Công 60 làm vẹt đánh sóc có lời, mờ vòng khắc chế I-428 |

### Vùng 1 chi tiết (ghi ngày 2026-11-15)

Chi tiết: [vung-1.md](vung-1.md).

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-440 | 2026-11-15 | Vùng 1 có 10 màn thay vì 7: màn 1 đến 4 mỗi màn một binh chủng mới, màn 5 đến 7 luyện kết hợp, màn 8 bồ câu, màn 9 đủ năm loài, màn 10 trùm | đã chốt | D-046. Đội hình D-042 tới màn 8 mới có bồ câu nên 7 màn không đủ. Tổng số màn cả game thành 247 (I-119) |
| I-441 | 2026-11-15 | Địch có đơn vị mới cùng màn hoặc sau mình: sóc màn 2 (từ lượt 3), gấu mèo màn 3, chim sẻ màn 5, ngỗng màn 9 | mới | Người chơi luôn có lời giải trong tay trước khi gặp mối đe doạ mới; riêng ngỗng ở màn 9 dùng lên mình trước khi màn 10 cho dùng tự do |
| I-442 | 2026-11-15 | Nội dung 10 màn của vùng 1: Bát cơm trống trơn, Dấu chân trên thảm, Tiếng gầm trong gara, Bóng lạ trên gác, Chim sẻ ngoài cửa sổ (phòng thủ), Tranh bàn ăn, Đêm mất điện (câu đố giới hạn lượt), Bồn tắm chia đôi, Cửa sau bỏ ngỏ, Ổ gấu mèo (trùm) | mới | Thay bảng 7 màn I-136. Mỗi màn dạy đúng một điều (I-121) |
| I-443 | 2026-11-15 | Trùm vùng 1: gấu mèo đầu đàn, xe tăng 3 x 200 máu, Thủ 30, không bị hạ quá 40% máu trong một đòn, cứ 2 lượt lao ra đánh rồi về ổ | đã chốt | Trả lời câu hỏi "con trùm vùng 1 là con gì" trong regions.md. 2026-11-15: D-066 sửa lại: bỏ luật 40%, trùm đứng yên trong ổ, không lao ra; máu đề xuất 750 (I-505) |
| I-444 | 2026-11-15 | Chấm sao: 1 sao khi thắng, 2 sao khi thắng trong số lượt mục tiêu, 3 sao khi thêm điều kiện không mất đơn vị nào | loại | Cụ thể hoá I-126. 2026-11-16: có thể bị thay bởi sao theo độ khó (I-549). 2026-11-16: bỏ hẳn, sao tính theo độ khó (D-081) |

### Bố cục lại tài liệu (ghi ngày 2026-11-15)

Tài liệu nhiều lên, sắp không biết thông tin nằm ở trang nào.

| Mã | Ngày | Ý tưởng | Trạng thái | Ghi chú |
|---|---|---|---|---|
| I-445 | 2026-11-15 | Trang Tổng quan: đã chốt những gì (theo chủ đề, mỗi dòng kèm mã D-xxx) và bảng "muốn tìm gì thì mở trang nào"; cập nhật mỗi lần chốt | đã làm | D-047. tong-quan.md |
| I-446 | 2026-11-15 | Thanh liên kết chia bốn nhóm: Bắt đầu, Thiết kế, Sổ sách, Cách làm | đã làm | D-047 |
| I-447 | 2026-11-15 | Nhãn tình trạng ở đầu mỗi trang: đang dùng, một phần đã cũ, phần lớn đã cũ, bản nháp; kèm một câu nói phần nào đã cũ và bản mới ở đâu | đã làm | D-047. Khai báo trong tools/doc-links.js |
| I-448 | 2026-11-15 | Ô tìm kiếm chung trên mọi trang: tìm trong mọi trang cùng lúc, gõ không dấu được, bấm kết quả là nhảy tới đúng mục; phím / để nhảy tới ô tìm | đã làm | D-047. Dữ liệu sinh ra ở doc/html/search-index.js |
| I-449 | 2026-11-15 | Gộp hẳn các trang chồng nhau: chuyển phần còn dùng của gameplay.md và game-design.md vào các trang theo chủ đề (Luật chơi, Đơn vị, Nhà và tài nguyên, Thế giới), phần cũ chuyển sang một trang Lưu trữ | gác lại | 2026-11-15: chọn dùng thử Tổng quan, nhãn tình trạng và ô tìm kiếm (D-047) vài hôm trước; vẫn rối thì quay lại ý này. Bước sau nếu nhãn tình trạng và ô tìm kiếm vẫn chưa đủ. Tốn công hơn và đổi chỗ nhiều nội dung, nên để chủ dự án quyết |
| I-450 | 2026-11-15 | Trang chỉ số có mỗi loài một thẻ, xếp theo cặp cùng binh chủng (kiến/chuột, chó/sóc, mèo/gấu mèo, vẹt nhỏ/chim sẻ, bồ câu/ngỗng). Thẻ ghi số cuối cùng của loài đó; điểm mạnh tô xanh (▲), điểm yếu tô đỏ (▼), kèm số gốc của binh chủng | đã làm | D-048. Bảng nguồn nằm trong chi-so-dot-dau.md phần 3, ngay dưới dòng chú thích the-loai |
| I-451 | 2026-11-15 | Tên loài trong danh sách đơn vị của trang Vùng 1 là link tới thẻ chi tiết của loài đó | đã làm | D-048 |
| I-452 | 2026-11-15 | Chủ đề 15 của brainstorm cũng hiện thẻ từng loài như trang chỉ số, sinh từ cùng một bảng nguồn; bảng số gốc theo binh chủng thu vào mục mở ra được | đã làm | D-048. Thẻ chèn vào brainstorm.html giữa hai dòng chú thích lc-cards khi chạy tools/gen-doc-html.js |
| I-453 | 2026-11-15 | Chỉ số tính bằng phần trăm (Thủ, né, giảm khi né, sức phản đòn) vẽ thành thanh trên thẻ: cả thanh là mức tối đa, phần tô là số của loài, vạch đen là số gốc của binh chủng | đã làm | D-049 |
| I-454 | 2026-11-15 | Mỗi chỉ số phần trăm có một mức tối đa mà không đơn vị nào vượt qua, kể cả khi cộng ô, cường hoá, đồ vật, né cộng dồn. Đề xuất: Thủ 60, né 40%, giảm khi né 70%, sức phản đòn 100% | đã chốt | D-050. Thủ 60 đã có từ trước (I-426). Bảng ở chi-so-dot-dau.md, phần 3, dưới dòng chú thích muc-toi-da; đổi số ở đó thì thanh trên mọi thẻ đổi theo |
| I-455 | 2026-11-15 | Trang Con vật: thẻ của 10 loài đã có chỉ số hiện thêm khối Chỉ số giống thẻ ở trang chỉ số (ô số lớn, thanh phần trăm, điểm mạnh, điểm yếu), có link sang thẻ so với con cùng binh chủng | đã làm | D-049. Vai binh chủng cũ trên thẻ con vật (chip màu) vẫn chưa sửa theo D-042 |
| I-456 | 2026-11-15 | Mức tối đa cho cả các chỉ số không tính bằng phần trăm (Công mỗi cá thể, máu mỗi cá thể, bước) để cường hoá về sau không đẩy đơn vị nào lên quá mạnh | mới | Để xét khi thiết kế cường hoá; lúc đó mới biết cường hoá cộng bao nhiêu. 2026-11-15: máu, sức đánh, số con đã có đề xuất ở I-457; còn bước |
| I-457 | 2026-11-15 | Mức tối đa cho cả đơn vị: số con 30, tổng máu 600, sức đánh khi đủ quân 220. Đặt cho cả đơn vị chứ không cho từng cá thể; trùm vùng 1 chạm đúng trần máu; sức đánh 220 là mức cao nhất chưa hạ trọn đơn vị chiến đấu đầy máu nào trong một đòn | đề xuất | chi-so-dot-dau.md phần 3. Máy bay vận chuyển là ngoại lệ có chủ ý. 2026-11-15: chuột lên sức đánh 255 (D-053) nên đề xuất trần sức đánh đổi từ 220 thành 300; việc không hạ trọn một đơn vị trong một đòn chuyển sang soát theo từng cặp |
| I-458 | 2026-11-15 | Khi chốt mức tối đa cho máu, sức đánh, số con thì ba chỉ số này trên thẻ cũng vẽ thành thanh như các chỉ số phần trăm | mới | Chờ I-457 |
| I-459 | 2026-11-15 | Mức tối đa là trần cho cả game, không phải số để nhắm tới. Số gốc của đơn vị thường nên dừng khoảng hai phần ba mức tối đa (máu khoảng 400, Thủ khoảng 35), phần còn lại để dành cho ô đứng, cường hoá và đồ vật; chỉ trùm mới chạm trần | đề xuất | Nảy ra khi bàn voi có nên 600 máu, 60 Thủ không. Nếu đơn vị thường chạm trần thì cường hoá vào chỉ số đó vô ích, nấp nhà không thêm gì, và khắc chế mất tác dụng. 2026-11-15: ngoại lệ là đơn vị mà cả vai trò là bức tường và có khắc chế rõ, như voi chở quân (I-461) |
| I-460 | 2026-11-15 | Voi là xe tăng (theo D-037 mỗi loài một binh chủng), chênh một chút như mọi loài (D-045): điểm mạnh máu mỗi con 140, tổng 420 (gốc 360); điểm yếu bước 3 (gốc 4). Cảm giác "to" đến từ hình, tiếng, rung màn hình khi đi, không từ việc chạm trần | loại | voi.md đang ghi hai binh chủng cũ (xe tăng, pháo binh), chưa sửa. Nếu muốn một đơn vị nặng hẳn thì làm binh chủng mới "xe tăng hạng nặng" với bảng khắc chế riêng, ở phase sau. 2026-11-15: chủ dự án muốn voi là xe chở quân bọc thép, không phải xe tăng (I-461) |
| I-461 | 2026-11-15 | Ví dụ minh hoạ: voi là xe chở quân bọc thép, máu và Thủ chạm trần, chỉ có 1 con, đánh yếu bằng súng máy, chở quân và hứng đòn thay; đổi lại ăn đòn rất đau từ xe tăng, bom phá giáp, bazooka | gác lại | Chủ dự án nêu làm ví dụ cho nguyên tắc mạnh đi kèm yếu (I-462). Voi chưa xuất hiện và còn thiếu thông tin nên chưa đặt số; xét lại khi làm tới vùng có voi |
| I-462 | 2026-11-15 | Mọi đơn vị đều có điểm mạnh đi kèm điểm yếu: công quá cao thì thủ thấp hoặc bị giới hạn di chuyển; quá cơ động thì thủ thấp, sát thương vừa phải; rất lì đòn thì đánh yếu và có quân khắc rõ | đã chốt | D-051. Thành tiêu chí 11 trong design-principles.md, có bảng soát đội hình đợt đầu |
| I-463 | 2026-11-15 | Kiến và chuột khác nhau nhiều, không chỉ chênh một chút: kiến 30 con, 300 máu, Công và Thủ cả đội chỉ bằng nửa chuột, chậm hơn 1 ô, né 6%, rẻ, chiếm nhà nhanh (1 đến 2 lượt); chuột 10 con, 260 máu, né 4%, đánh trực diện một đội chuột hạ được 2 đến 3 đội kiến | đã chốt | D-053. Giả lập: tools/sim-kien-chuot.js. Với chuột Công 30 mỗi con (sức đánh gấp đôi kiến) thì chuột đánh trước gây 90% máu kiến, hạ liền 4 đội kiến: quá tay; Công 25 thì hạ khoảng 2 đội, vẫn thắng tay đôi 100%. Nếu Công tính theo từng con (kiến 5, chuột 10) thì kiến thắng hết, sai ý. 3 đội kiến cùng đánh hạ được 1 chuột trong một lượt, nên giá hợp lý: kiến 1, chuột 2. Chuột 10 con chiếm nhà lớn mất 9 lượt, mà chuột là quân chiếm nhà duy nhất của phe ngoài vườn, nên cần hệ số chiếm khoảng 1,5 đến 2. Khác D-045 (chênh một chút, cùng giá): nếu theo hướng này thì thay D-045. 2026-11-15: chủ dự án không thêm hệ số chiếm (D-052); số lượt chiếm chỉ theo số con, chuột chiếm chậm là chấp nhận. Thử giảm đàn kiến (chuột Công 25): nếu giữ tổng máu 300 và sức đánh 150 thì đánh nhau y hệt 30 con, chỉ chiếm nhà chậm đi (25 con: nhà nhỏ 2, to 3, lớn 4 lượt; 20 con: 3, 3, 5 lượt); nếu giữ 10 máu và Công 5 mỗi con thì kiến yếu hẳn (25 con: chuột đánh trước hạ liền khoảng 4 đội, 3 đội kiến cùng đánh chỉ hạ chuột 78% số lần; 20 con: chuột một đòn xoá trọn đội kiến, 3 đội kiến không hạ nổi chuột). Kết luận: giữ 30 con. Thử chuột 15 con cho bớt thọt khi chiếm nhà: giữ cả đội gần như cũ (15 con x 17 máu = 255, Công 17 mỗi con, sức đánh 255) thì đánh nhau gần y hệt bản 10 con (chuột đánh trước hạ khoảng 2 đội kiến, 3 đội kiến cùng đánh hạ chuột 99%), chiếm nhà nhỏ, to, lớn còn 3, 4, 6 lượt (kiến 2, 2, 3). Giữ 26 máu và Công 25 mỗi con thì chuột thành 390 máu, một đòn xoá trọn đội kiến: không dùng. Bản áp vào thẻ: kiến 30 con x 10 máu, Công 5, Thủ 10, né 6%, bước 3, giá 1; chuột 15 con x 17 máu, Công 17, Thủ 20, né 4%, bước 4, giá 2 |
| I-464 | 2026-11-15 | Đơn vị đầu game chỉ khác nhau ở chỉ số gốc, không có khả năng hay hệ số đặc biệt; số lượt chiếm nhà chỉ do số con quyết định. Khả năng đặc biệt để dành cho đơn vị về sau để chúng còn "đáng có" | đã chốt | D-052. Cũng hợp tiêu chí 2 (dễ hiểu, khó giỏi): vùng đầu người chơi chỉ cần đọc vài con số |
| I-465 | 2026-11-15 | Cả bốn cặp còn lại cũng khác nhau nhiều như kiến, chuột: mỗi cặp một con nặng (thắng khi đụng mặt) và một con nhẹ (thắng nhờ nhanh, rẻ hoặc đông), khác giá. Chó nặng, sóc nhẹ; gấu mèo nặng, mèo nhẹ; vẹt nhỏ nặng, chim sẻ nhẹ (bầy 10 con); ngỗng nặng, bồ câu nhẹ | đã chốt | D-054. Số thử bằng tools/sim-loai.js: không đòn nào hạ trọn đơn vị đầy máu, vòng khắc chế đúng với mọi con, xe jeep vẫn diệt bộ binh. Phe trong nhà có hai con nặng, ba con nhẹ |
| I-466 | 2026-11-15 | Tham khảo số của game gốc để cân tỉ lệ: giá, bước đi, tầm nhìn từng loại quân; trong game gốc, bản nặng của cùng vai (bộ binh có súng chống xe, xe tăng hạng trung) đắt gấp 2 đến 3 lần và đi chậm hơn 1 ô | mới | Ghi link và điều học được ở reference/README.md. Chỉ học tỉ lệ, không chép bảng số (D-008) |
| I-467 | 2026-11-15 | Che chắn của ô yếu đi khi đơn vị mất quân (như game gốc: mỗi sao che chắn nhân với máu còn), để đơn vị sắp chết nấp đâu cũng khó sống | mới | Học từ trang Tham khảo, phần cách tính sát thương. Hiện Thủ từ ô của mình không đổi theo số con |
| I-468 | 2026-11-15 | Trang Tham khảo gom số liệu game gốc phần 2: thông số 19 loại quân, bảng sát thương đầy đủ, công thức tính, công trình, che chắn, tốn bước; mỗi quân có link sang trang wiki có hình, không chép hình | đã làm | reference/README.md. Nguồn: Advance Wars Wiki (CC BY-SA), AWBW, StrategyWiki |
| I-469 | 2026-11-15 | Mỗi xe có bình xăng riêng như game gốc: đi thì tốn xăng, hết xăng thì đứng yên nhưng vẫn bắn và đánh trả được; quân bay hết xăng thì rơi | đã chốt | Hiện xăng chỉ là tiền để gọi quân có máy (D-021), không có bình xăng từng xe. Màn chơi trên điện thoại ngắn nên bình xăng ít khi cạn mà lại thêm một con số phải nhớ; để dành cho vùng có luật riêng (ví dụ màn sa mạc thiếu xăng). 2026-11-15: phần "mỗi xe một lượng xăng riêng" thành D-060, theo cách khác game gốc: đổ ở mọi nhà phe mình, lấy từ kho xăng chung. Phần "quân bay hết xăng thì rơi": đề xuất không dùng (I-488) |
| I-470 | 2026-11-15 | Công trình qua các vùng chỉ đổi hình ảnh hiển thị; chức năng và chỉ số giữ như cũ | đã chốt | D-055. Trang cong-trinh.md phần 1 |
| I-471 | 2026-11-15 | Giữ nhận diện công trình khi đổi hình theo vùng: cỡ hình cố định theo loại (nhà nhỏ chiếm một phần ô, nhà lớn tràn lên ô trên), huy hiệu chức năng ở góc (số lương thực, biểu tượng gọi quân) giống nhau mọi vùng, cờ hoặc viền màu chủ nhà. Bảng thông tin: tên theo hình của vùng, dòng nhỏ là tên loại | đề xuất | Để D-055 chạy được. Nối với I-293 (quân che mất nhà) |
| I-472 | 2026-11-15 | Một loại nhà ở đâu cũng một bộ số, kể cả giữa các màn; màn nào cần nhà khác số thì làm loại mới có hình và tên riêng | đã chốt | D-056. Câu hỏi mở ở cong-trinh.md phần 5. Nếu chốt thì làm hẹp I-255 (từng màn chỉnh riêng) và D-023 (gọi quân theo cấu hình từng nhà) |
| I-473 | 2026-11-15 | Hình công trình theo vùng là nguồn thức ăn hợp bối cảnh. Vùng 1: nhà nhỏ là bát thức ăn thú cưng, nhà to là hũ đường hoặc thùng gạo, nhà lớn là tủ lạnh. Vùng 2: gói bánh trên ghế đá, thùng rác công viên, xe bán kem. Vùng 4: luống rau, cây ăn quả, chuồng gà. Vùng 5: bó lúa, đống rơm, kho thóc. Vùng 13: xô cá, thuyền thúng, sạp cá | mới | Cụ thể hoá I-072 theo D-055. Ví dụ, chưa chốt |
| I-474 | 2026-11-15 | Bỏ kháng chiếm của nhà phòng thủ: trừ thẳng vào lượng chiếm thì phạt nặng đội ít con (kháng 10: kiến 5 lượt, chuột 18 lượt). Nhà phòng thủ khó chiếm nhờ Thủ +40 và tự bắn quân đứng kề | đề xuất | Đổi một phần D-030 (kháng chiếm mặc định 0, trừ nhà phòng thủ) nếu chốt |
| I-475 | 2026-11-15 | Kho xăng: công trình chỉ cho xăng (ví dụ 2 mỗi lượt), không cho lương thực, không gọi quân; tạo lựa chọn tranh nhà lương thực hay nhà xăng | đã chốt | D-057. Phase 5, khi có xăng (D-021) |
| I-476 | 2026-11-15 | Công trình gắn với luật vùng về sau: bãi đáp (chỉ gọi quân bay, khi bản đồ đủ rộng), bến (gọi quân dưới nước, vùng 6), tháp canh (mở tầm nhìn, vùng 9) | mới | cong-trinh.md phần 4. Bãi đáp tách khỏi nhà to dễ làm bản đồ nhỏ bị cứng (D-031) |
| I-477 | 2026-11-15 | Chia xăng giữa các loại nhà: kho xăng 2 xăng mỗi lượt, nhà lớn 1 xăng để phe nào cũng gọi được ít xe, nhà to và nhà nhỏ không cho xăng | đã chốt | D-058. Đi kèm D-057. Kho xăng thành nguồn chính nên đáng tranh; nhà lớn giữ 1 để không bị khoá hẳn |
| I-478 | 2026-11-15 | Hình kho xăng theo vùng: vùng 1 bình ga dưới bếp, vùng 3 cây xăng ở bến xe, vùng 5 can dầu máy cày, vùng 13 thùng dầu thuyền máy | mới | Ví dụ cho D-055, chưa chốt. 2026-11-15: công trình đổi tên thành nguồn xăng (I-492); thêm mỏ dầu ở vùng 16. Bình ga vùng 1 không dùng vì vùng 1 chưa có xăng (D-059) |
| I-479 | 2026-11-15 | Quân càng nặng càng tốn xăng khi gọi: xe jeep ít, xe tăng nhiều hơn, máy bay nhiều nhất. Sửa máu cho quân có máy móc cũng tốn xăng theo cùng tỷ lệ | mới | Học từ vật liệu của Game Boy Wars 3 (bộ binh 10, xe tăng 46, máy ném bom 100). Đi kèm D-021, D-029, D-057 |
| I-480 | 2026-11-15 | Công trình cho sức mạnh: mỗi cái phe mình giữ thì cả phe đánh mạnh thêm một chút (game gốc: tháp liên lạc +10% sức đánh mỗi tháp) | mới | Để dành cho vùng sau; đầu game chỉ dùng chỉ số gốc (D-052). Nếu làm thì cộng dồn phải có trần |
| I-481 | 2026-11-15 | Công trình dùng một lần: bộ binh đứng lên thì dùng được một lần, ví dụ trừ máu mọi quân trong một vùng nhưng không giết (game gốc: kho tên lửa trừ 3 máu trong vòng 2 ô, cả phe mình) | mới | Thêm mục tiêu trên bản đồ ngoài tài nguyên |
| I-482 | 2026-11-15 | Công trình phải phá trong màn trùm: không chiếm được, có máu, phá hết thì thắng màn; có cái tự bắn mỗi lượt, có cái hồi máu cho quân trùm quanh nó (game gốc: pháo đen, pha lê đen) | mới | Hợp với trùm vùng 1 (I-443) và các vùng sau. Khác điều kiện thắng mặc định "chiếm hết nhà" (D-017), nên chỉ dùng như mục tiêu riêng của màn |
| I-483 | 2026-11-15 | Vùng 1 và 2 chưa có xăng (quân máy móc chỉ tốn lương thực); xăng và kho xăng ra mắt ở vùng 3 "Chợ và bến xe", có một màn dạy riêng (kho xăng là cây xăng ở bến xe) | loại | D-059. Mỗi vùng dạy một điều mới; người chơi mới chỉ phải lo một tài nguyên. Đi kèm D-057, D-058, I-478. 2026-11-15: D-059 thay bởi D-063, xăng có từ vùng 1 màn 3 |
| I-484 | 2026-11-15 | Mỗi màn bắt đầu với một ít xăng để dành (ví dụ đủ gọi 1 xe tăng), để mở màn không bị kẹt khi chưa chiếm được kho xăng | mới | Giảm độ khó của D-058 |
| I-485 | 2026-11-15 | Rủi ro snowball khi mất kho xăng: hiện mọi khắc chế của quân máy móc đều là quân máy móc (xe tăng thua trực thăng, trực thăng thua xe jeep), chỉ bộ binh không tốn xăng mà bộ binh không thắng ai. Hướng xử lý: có ít nhất một quân không tốn xăng khắc được xe (ví dụ bộ binh chống giáp trong kho binh chủng), hoặc nhà lớn luôn cho 1 xăng như D-058 | mới | Soát khi xăng ra mắt. Với giá xăng hiện tại (xe jeep 1, xe tăng 2, trực thăng 2), chỉ giữ nhà lớn vẫn gọi được 1 xe tăng mỗi 2 lượt nên chưa kẹt hẳn |
| I-486 | 2026-11-15 | Giao diện xăng rõ ràng: thanh trên hiện xăng đang có và xăng mỗi lượt; quân thiếu xăng trong menu gọi quân bị mờ và ghi "thiếu 1 xăng"; chạm kho xăng thấy ngay "+2 xăng mỗi lượt" | mới | Đi kèm I-288 (thanh trên có xăng), I-471 (huy hiệu công trình) |
| I-487 | 2026-11-15 | Kho xăng chung của mỗi đội cho cả màn, có mức trữ tối đa; mỗi vòng cộng dồn; đơn vị thiếu xăng đứng trên bất kỳ nhà nào thì được đổ lại; chiếm nguồn xăng (mỏ dầu, cây xăng, hình khác công năng như nhau) thì kho tăng nhanh hơn | đã chốt | D-060. Mức tối đa tính sau |
| I-488 | 2026-11-15 | Lượng xăng riêng chỉ có ở đơn vị máy móc; bộ binh không dùng xăng. Chỉ tốn khi đi, mỗi ô 1 xăng, quân bay cũng vậy, đứng yên không tốn. Hết xăng thì đứng yên, vẫn đánh và đánh trả; quân bay không rơi | đề xuất | Đi kèm D-060. Khác game gốc (quân bay tốn xăng mỗi ngày, hết thì rơi) để người chơi không mất trắng quân vì quên xăng |
| I-489 | 2026-11-15 | "Bất kỳ nhà nào" là mọi nhà của phe mình, loại nào cũng được; nhà trung lập và nhà địch không đổ. Đổ tự động đầu lượt cùng lúc hồi máu; kho không đủ thì đổ phần có, xe ít xăng nhất được đổ trước | đề xuất | Đi kèm D-060 |
| I-490 | 2026-11-15 | Gọi quân máy móc vẫn tốn xăng từ kho chung (D-021), nên kho có hai chỗ tiêu giành nhau: đổ cho xe đang có hay gọi xe mới | đã chốt | D-061. Câu hỏi mở sau D-060 |
| I-491 | 2026-11-15 | Giao diện xăng theo D-060: thanh trên hiện "Xăng 12/30 (+3)"; mỗi xe có vạch xăng nhỏ; lúc chọn đường đi, ô nào làm xe không về kịp nhà phe mình thì có viền cảnh báo | mới | Mở rộng I-486 |
| I-492 | 2026-11-15 | Đổi tên công trình cho xăng (D-057) từ "kho xăng" thành "nguồn xăng", vì "kho xăng" giờ là kho chung của cả đội (D-060). Hình theo vùng: cây xăng, mỏ dầu, can dầu, thùng dầu thuyền máy | đã làm | Trang Công trình, 20 vùng, Tổng quan, Thiết kế tổng, Tham khảo đã đổi theo. Các dòng D-057 đến D-059 giữ nguyên chữ cũ |
| I-493 | 2026-11-15 | Xăng của game mình thay cho "vật liệu" của Game Boy Wars 3: là tài nguyên thứ hai để gọi quân nặng, và cũng là xăng để đổ cho xe. Không thêm tài nguyên vật liệu riêng vì quá phức tạp cho người chơi | đã chốt | D-062. Một tài nguyên làm hai việc; quân càng nặng càng tốn xăng (I-479) là cách học đúng điều hay của vật liệu |
| I-494 | 2026-11-15 | Chỗ vênh của D-059: xe jeep (vùng 1 màn 2), xe tăng (màn 3), trực thăng (màn 4), máy bay vận chuyển (màn 8) là quân máy móc nhưng ở vùng 1 và 2 không tốn xăng, sang vùng 3 mới tốn. Cùng một đơn vị đổi giá giữa chừng là trái tinh thần D-055, D-056 (điều đã học phải luôn đúng) | đã chốt | Chủ dự án nêu. Bốn phương án: I-495, I-496, I-497, I-498. 2026-11-15: gỡ bằng D-063 (xăng từ vùng 1, cùng xe jeep) |
| I-495 | 2026-11-15 | Xăng ra mắt ở vùng 1 màn 2, cùng lúc với xe jeep; mọi quân máy móc tốn xăng từ đầu | đã chốt | Nhất quán. Nhưng màn 2 dạy hai thứ một lúc (xe jeep và xăng), và người mới phải lo hai tài nguyên ngay vùng 1 (lý do của D-059). 2026-11-15: D-063. Màn có xe jeep nay là màn 3 (D-064) |
| I-496 | 2026-11-15 | Xe jeep không tốn xăng | loại | Chỉ đẩy chỗ vênh sang màn 3 (xe tăng), màn 4 (trực thăng), màn 8 (máy bay vận chuyển). 2026-11-15: chọn D-063 |
| I-497 | 2026-11-15 | Năm binh chủng đợt đầu (bộ binh, xe jeep, xe tăng, trực thăng, máy bay vận chuyển) không bao giờ tốn xăng, ở mọi vùng. Xăng chỉ dành cho binh chủng nặng ra mắt từ vùng 3 trở đi (pháo binh, xe phòng không, ... trong kho binh chủng). Lý giải trong truyện: xe của vùng 1 là đồ chơi chạy pin, robot hút bụi; xe về sau mới chạy xăng | loại | Khuyến nghị. Hợp D-052 (đơn vị đầu game chỉ có chỉ số gốc, để đơn vị về sau còn đáng có) và I-479 (quân càng nặng càng tốn). Mất: xăng không chạm tới quân đợt đầu, nên kho xăng chỉ quan trọng khi có quân nặng. 2026-11-15: chọn D-063, xăng có từ vùng 1 |
| I-498 | 2026-11-15 | Giá xăng của quân cố định từ đầu (xe jeep 1, xe tăng 2, ...), nhưng ở vùng 1 và 2 kho xăng luôn đầy và không giới hạn; sang vùng 3 kho mới có mức tối đa và phải chiếm nguồn xăng | loại | Giữ giá quân không đổi; cái thay đổi là luật của vùng. Nhưng xe vẫn có lượng xăng riêng nên vẫn có thể hết xăng ở vùng 1: người mới vẫn phải để ý. 2026-11-15: chọn D-063 |
| I-499 | 2026-11-15 | Màn 1 vùng 1: chỉ có nhà nhỏ (3 nhà), 3 đội kiến đánh 1 đội chuột đủ quân nấp trong nhà nhỏ; chuột đứng giữ nhà, không xông ra. Giả lập: kiến đánh trước thắng 100% không mất đội; chuột đánh trước vẫn thắng 100% nhưng mất khoảng 1 đội. 2 đội kiến thì chuột đánh trước chỉ thắng 70% (nấp nhà) hoặc 89% (ngoài trống) | đã chốt | D-065. D-064 chốt khung "vài đội kiến đánh 1 chuột, không gọi quân"; số đội là đề xuất. tools/sim-man-1.js |
| I-500 | 2026-11-15 | Màn 2 vùng 1: nhà lớn mỗi bên, vài nhà ở giữa, chỉ gọi được kiến và chuột; dạy gọi quân bằng lương thực | đã chốt | D-064. Bản nháp chi tiết: 7 nhà (nhà lớn mỗi bên, 1 nhà nhỏ sát mỗi bên, 1 nhà to và 2 nhà nhỏ trung lập giữa bản đồ), 2 lương thực đầu màn |
| I-501 | 2026-11-15 | Nguồn xăng ở vùng 1 là can xăng trong gara, ra mắt ở màn gara (màn 4) như một nhà phụ ở giữa bản đồ | loại | Đi kèm D-063. Màn 4 đã dạy xe tăng, nên nguồn xăng ở đây chỉ là phụ; dời sang màn khác cũng được. 2026-11-15: nguồn xăng ra mắt ở màn 3 (D-074) |
| I-502 | 2026-11-15 | Thứ tự 10 màn vùng 1 sau D-064: 1 kiến đánh chuột; 2 gọi quân (gộp màn tranh bàn ăn cũ); 3 xe jeep và xăng; 4 xe tăng; 5 trực thăng; 6 phòng thủ; 7 câu đố mất điện; 8 bồ câu; 9 đủ năm loài; 10 trùm | đề xuất | Màn 1 đến 3 đã chốt (D-064); màn 4 đến 10 lùi theo, vẫn 10 màn (D-046) |
| I-503 | 2026-11-15 | Bỏ luật "gấu mèo đầu đàn không bị hạ quá 40% máu trong một đòn": với 600 máu thì đòn đau nhất của phe mình chỉ 30% (vẹt nhỏ đánh khi trùm đứng sàn; mèo 23%), trong ổ còn 20%, nên luật này không bao giờ xảy ra. Bớt một luật là người chơi bớt một thứ phải đọc | đã chốt | Sửa I-443. Trùm vẫn khác đơn vị thường ở chỉ số (máu chạm trần 600, Công 60) và một kiểu hành động (cứ 2 lượt lao ra đánh rồi về ổ). D-066 |
| I-504 | 2026-11-15 | Trùm báo trước lượt lao ra: lượt trước khi gấu mèo đầu đàn lao ra, hiện dấu cảnh báo trên những ô nó sẽ tới được, để người chơi kịp lùi hoặc chặn | loại | Đi kèm I-443. Trùm có nhịp đều và báo trước thì người chơi thua là do mình, không phải do bị bất ngờ. 2026-11-15: trùm không lao ra nữa, đứng yên trong ổ (D-066) |
| I-505 | 2026-11-15 | Trùm vùng 1 có 3 x 250 = 750 máu và không hồi máu khi đứng trong ổ. Giả lập (tools/sim-trum-1.js): mèo + vẹt nhỏ hạ trùm sau khoảng 7 vòng, mất mèo; thêm 1 vẹt nhỏ thì 3 vòng; 2 mèo + 2 vẹt nhỏ thì 2 vòng. Trùm được vượt trần máu 600 (I-457), vì trần là cho đơn vị thường | đã chốt | Đi kèm D-066. Trùm là xe tăng nên không bắn được quân bay: vẹt nhỏ đánh nó không bị đánh trả, nên chim sẻ và sóc canh trời quanh ổ là phần câu đố chính. D-067 |
| I-506 | 2026-11-15 | Trùm vùng 1 giữ 600 máu nhưng được hồi máu khi đứng trong ổ như mọi đơn vị trên nhà phe mình (D-029: 2 phần mười tổng máu mỗi lượt, tức 120). Giả lập: mèo + vẹt nhỏ không bao giờ hạ được; cần ít nhất 3 đơn vị mạnh đánh dồn | loại | Phương án khác của I-505. Thành bài thi "dồn đòn trong một lượt", nhưng dễ làm người chơi nản khi thấy máu trùm hồi đầy lại. 2026-11-15: chọn 750 không hồi (D-067) |
| I-507 | 2026-11-15 | Trùm vùng 1 có thêm súng máy bắn được quân bay (riêng trùm, đơn vị xe tăng thường vẫn không bắn được, I-429), khắc chế 30% lên trực thăng như bộ binh, và đánh trả quân bay. Để người chơi không chỉ gom vẹt nhỏ đánh trùm mà không mất gì. Giả lập (tools/sim-trum-1.js, chỉ dùng vẹt nhỏ): 1 vẹt mất trắng, 2 vẹt chỉ 28% hạ được trong 4 lượt, 3 vẹt hạ trong 3 lượt và 4 vẹt trong 2 lượt mà không mất con nào. Bản khó hơn: khắc chế 50% (2 vẹt mất trắng, mèo + vẹt không hạ được) | đã chốt | Đi kèm D-066, D-067. Không có súng máy thì 2 vẹt hạ trùm trong 4 lượt, 3 vẹt 3 lượt, 4 vẹt 2 lượt, không mất gì; không bao giờ hạ được trong 1 lượt. 2026-11-15: chốt mức 50%, tức một nửa sát thương chính (D-068) |
| I-508 | 2026-11-15 | Số ô sát ổ trùm là cần chỉnh độ khó: ổ giữa bản đồ có 4 ô sát nên tối đa 4 đơn vị đánh trùm mỗi lượt; ổ ở mép có 3 ô, ở góc có 2 ô. Với 750 máu, 4 vẹt nhỏ (4 x 101 = 404 máu) hay 4 mèo (468) đều không hạ được trùm trong một lượt | mới | Bản đồ màn 10 đang để ổ ở hàng trên cùng, tức 3 ô sát: nhanh nhất 3 lượt nếu chỉ dùng vẹt nhỏ |
| I-509 | 2026-11-15 | Ô nhà đang có đơn vị đứng, kể cả đơn vị phe mình, thì nhà đó không gọi được quân, vì quân gọi ra xuất hiện ngay trên ô nhà và mỗi ô chỉ một đơn vị (I-264). Game gốc cũng vậy. Hệ quả: trùm đứng yên trong ổ thì ổ không bao giờ gọi được quân | đề xuất | Nói rõ thêm cho D-027, vốn chỉ ghi "quân địch đứng trên nhà". Người chơi cũng phải nhớ dọn quân khỏi nhà mình trước khi muốn gọi quân ở đó |
| I-510 | 2026-11-15 | Màn trùm vùng 1: quân tiếp viện của địch ra từ 2 nhà to (ổ bị trùm đứng nên không gọi được, I-509). Địch còn lương thực và xăng thì cứ gọi sóc và chim sẻ, tức là quân bắn được vẹt nhỏ. Người chơi phải cắt tiếp viện trước: đứng lên nhà to của địch để nhà đó không gọi được (D-027) hoặc chiếm hẳn, rồi mới vây trùm. Xăng của địch giới hạn nhịp gọi: chim sẻ tốn 2 xăng, sóc 1 xăng, mà ổ chỉ cho địch 1 xăng mỗi lượt (D-058) | mới | Đi kèm D-066, I-507. Đây là cái chặn việc gom vẹt nhỏ đánh trùm ngay cả khi trùm không có súng máy; súng máy chỉ còn cần cho lúc người chơi đã cắt hết tiếp viện |
| I-511 | 2026-11-15 | Màn 4 vùng 1: xe tăng gấu mèo của địch đã mất 1 con (3 x 100 = 300 máu). Gấu mèo đủ quân thì mèo đánh trước cũng chỉ thắng 8% (D-054), người chơi bị kẹt vì trước màn 5 chưa có trực thăng; còn 3 con thì mèo đánh trước thắng 100% (còn 55% máu), để gấu mèo đánh trước thì mèo thua 62%. Dạy thêm: xe tăng đánh xe tăng thì bên đánh trước có lợi | loại | Cách khác: cho người chơi có sẵn 2 mèo, dạy "con nhẹ đánh dồn để hạ con nặng" giống kiến bu chuột ở màn 1. 2026-11-15: chọn cách cho người chơi có sẵn 2 mèo (D-069) |
| I-512 | 2026-11-15 | Dời nguồn xăng khỏi màn 4 (màn đó đã dạy xe tăng) sang màn 8: nguồn xăng là một trong các nhà ở bờ bên kia mà đi bộ không tới kịp, thêm một lý do để bay qua | loại | Thay I-501 nếu chọn. Mỗi màn dạy một điều. 2026-11-15: nguồn xăng ra mắt ở màn 3 (D-074) |
| I-513 | 2026-11-15 | Thêm dòng "Xăng đầu màn" cho màn 3 đến 10 vùng 1 và tính lại lương thực, xăng đầu màn theo giá hiện tại (chó 4 + 1 xăng, mèo 5 + 2, vẹt nhỏ 7 + 2, bồ câu 3 + 1) | mới | Nhiều màn đang ghi số theo giá cũ; màn 5 đã sửa thành 7 lương thực, 2 xăng |
| I-514 | 2026-11-15 | Màn 9 vùng 1: ngỗng chở chuột báo trước một lượt (hiện đường bay từ mép bản đồ), vì bắn rơi ngỗng (300 máu) trong một lượt cần dồn 2 đến 3 đơn vị (chó 48%, vẹt nhỏ 47%, kiến 12%) | đề xuất | Cùng tinh thần I-504: người chơi thua là do mình, không do bất ngờ |
| I-515 | 2026-11-15 | Màn 7 vùng 1 (câu đố mất điện) phải giải lại theo số mới: mèo không thắng nổi gấu mèo đủ quân, nên trong lời giải gấu mèo phải do vẹt nhỏ lo, mèo lo sóc | mới | Làm khi có công cụ dựng màn (phase 3) để thử từng nước |
| I-516 | 2026-11-15 | Màn 4 vùng 1: người chơi có sẵn 2 xe tăng mèo để đánh dồn 1 xe tăng gấu mèo đủ quân giữ nhà to. Giả lập: thắng 100% sau 2 vòng, không mất mèo nào, còn 50 đến 61% máu | đã chốt | D-069 |
| I-517 | 2026-11-15 | Khi bắt đầu code, viết phần luật thành một lõi chạy được không cần hình (đi, đánh, gọi quân, chiếm nhà, lương thực, xăng, lượt). Có lõi đó thì cho máy đấu máy chơi trọn một màn hàng nghìn lần để đo tỉ lệ thắng, số lượt, màn nào kẹt, rồi mới cân số. Các giả lập hiện tại (tools/sim-*.js) chỉ tính đánh nhau thuần, không có bản đồ, gọi quân, chiếm qua chiếm lại | mới | Chưa làm cho tới khi chủ dự án cho bắt đầu code. Lõi luật tách khỏi hình cũng là cách làm tốt cho code game nói chung |
| I-518 | 2026-11-15 | Mèo nhỏ hơn gấu mèo nhưng nhanh và mạnh hơn; gấu mèo không nhanh không mạnh nhưng trâu hơn. Mèo bước 4, gấu mèo bước 3; mèo giá 5, gấu mèo giá 6 | đã chốt | D-070. Sửa số của D-054 (mèo bước 5, gấu mèo giá 7) |
| I-519 | 2026-11-15 | Chó (xe jeep nặng) mạnh toàn diện: đánh trước thắng 4 trên 5 loài địch (chuột, sóc, chim sẻ, ngỗng), bị đánh trước chỉ thua gấu mèo. Sóc chỉ hơn chó ở 3 bước đi. Xem lại khi chơi thử nếu chó quá dễ dùng | đang xét | tools/so-sanh-loai.js; chi-so-dot-dau.md phần 7 |
| I-520 | 2026-11-15 | Vẹt nhỏ đắt và mỏng nhất tính theo giá (38 máu hiệu dụng mỗi 1 lương thực, kiến 333), nhưng là lời giải chính cho gấu mèo. Giữ giá 7 + 2 xăng để người chơi phải cân nhắc trước khi gọi | đang xét | tools/so-sanh-loai.js |
| I-521 | 2026-11-15 | Xe jeep của mình gánh hai vai của game gốc: diệt bộ binh (xe trinh sát) và bắn trực thăng (xe phòng không). Đó là lý do chó toàn diện (I-519). Khi xe phòng không trong kho binh chủng ra mắt ở vùng sau, có thể giảm khắc chế xe jeep lên trực thăng (đang 80%) để xe phòng không có việc riêng | mới | So sánh ở reference/README.md phần 4. Không đổi gì cho vùng 1: vùng 1 chưa có xe phòng không nên xe jeep phải là quân chống trực thăng |
| I-522 | 2026-11-15 | Lương thực tính theo hàng nghìn như tiền G của game gốc: nhân 1000 mọi giá, thu nhập nhà, lương thực đầu màn. Xăng giữ số nhỏ (1, 2) | đã chốt | D-071. Thay I-281 (nhân 10). Trên màn hình điện thoại có thể viết gọn 1k nếu chật (để xét khi làm giao diện) |
| I-523 | 2026-11-15 | Xăng tính theo hàng chục: nhân 10 mọi số xăng (giá, xăng mỗi vòng, xăng đầu màn). Lương thực hàng nghìn, xăng hàng chục: nhìn số là biết loại nào | đã chốt | D-072 |
| I-524 | 2026-11-15 | Nguồn xăng ra mắt ngay ở màn 3 vùng 1, cùng lúc với xăng, để người chơi học trọn bộ xăng trong một màn: gọi xe tốn xăng, kho chung, về nhà đổ xăng, chiếm nguồn xăng để kho tăng nhanh. Nguồn xăng đặt giữa bản đồ làm mục tiêu chính: kiến đi chiếm, xe jeep chó hộ tống vì xe jeep diệt bộ binh (chuột) đang canh. Hai bài của màn 3 (xe jeep và xăng) gộp vào một việc | đã chốt | Thay I-501 (màn 4) và I-512 (màn 8) nếu chọn. Nguồn xăng giống nhà cho lương thực đã học ở màn 2, chỉ khác thứ nó cho, nên không phải bài mới. Có xăng từ bản đồ ngay từ màn 3 thì màn 4 đến 7 không phải dồn nhiều xăng đầu màn. D-074 |
| I-525 | 2026-11-15 | Không có lương thực, xăng đầu màn riêng: đầu mỗi lượt, kể cả lượt 1, nhận thu từ nhà đang giữ, như game gốc (vào màn có đúng thu của ngày đầu). Muốn phe nào mạnh hơn lúc đầu thì cho giữ sẵn thêm nhà | đã chốt | D-073. Thay I-296 |
| I-526 | 2026-11-15 | Bám theo game gốc để dễ cân bằng: luật và số mới tra game gốc trước, khác thì ghi lý do | đã chốt | D-075 |
| I-527 | 2026-11-15 | Nâng cấp: dùng tiền thắng được sau mỗi màn để nâng cấp nhà và đơn vị | đang xét | Nối I-185, I-188, I-201, I-415, I-416. Game gốc không có nâng cấp kiểu này; gần nhất là kỹ năng của tướng ở phần 3 (I-528) |
| I-528 | 2026-11-15 | Nâng cấp theo kiểu kỹ năng ở phần 3 game gốc: mở dần qua các màn, mang tối đa 4 cái một lúc, đổi trước mỗi màn; mỗi cái là một khoản cộng nhỏ cho cả phe (đánh +5%, thủ +8%, ...), bậc cao hơn thì +8% đến +12%; vẫn chịu các mức tối đa (D-050) | đề xuất | Cách hiện thực I-527 theo D-075. Có lựa chọn (mang gì, bỏ gì) thay vì cộng mãi |
| I-529 | 2026-11-15 | Tiền trong màn (lương thực, xăng) không mang sang màn sau, như game gốc (D-073). "Tiền thắng màn" là một loại điểm riêng, nhận theo kết quả màn (số sao, I-126), chỉ dùng ngoài trận | đề xuất | Đi kèm I-527. Tên điểm tính sau |
| I-530 | 2026-11-15 | Nâng cấp nhà là khoản cộng của phe mình lên mọi nhà đang giữ, không đổi bộ số của loại nhà (giữ D-056): ví dụ mỗi nhà cho thêm 10% lương thực, gọi quân rẻ hơn 5%, hồi thêm 1 phần mười máu, chiếm nhanh hơn. Bảng thông tin của nhà hiện rõ phần cộng thêm (màu xanh), giống kỹ năng kinh tế của phần 3 game gốc | đề xuất | Đi kèm I-527, I-528 |
| I-531 | 2026-11-15 | Vùng 1 chưa mở nâng cấp, để người chơi học luật trên số gốc (cùng tinh thần D-052); điểm thắng màn vẫn tích từ vùng 1, mở chỗ nâng cấp từ đầu vùng 2 | loại | Đi kèm I-527. Màn vùng 1 vì vậy cân theo số gốc, không lo người chơi đã nâng cấp. 2026-11-16: thay bởi D-080, vùng 1 mở nâng cấp từ màn 3 |
| I-532 | 2026-11-15 | Bản nháp nâng cấp cụ thể: huy hiệu theo sao mới đạt (100 mỗi sao, trùm 300, một vùng tối đa 3.300); ô mang 1 đến 4 mở theo vùng (vùng 2, 3, 5, 8); kỹ năng hai bậc chia ba nhóm (đánh và thủ, nhà và kinh tế, di chuyển), mỗi cái cộng 5% đến 10%; địch không có kỹ năng; màn nào cũng thắng được khi không mang kỹ năng | đề xuất | Trang nang-cap.md. Cụ thể hoá I-527 đến I-531. 2026-11-15: phần "chỉ thưởng cho sao mới đạt, không cày" thay bởi D-076; trang nang-cap.md đã viết lại |
| I-533 | 2026-11-15 | Game điện thoại nên cần chơi lại và cày: chơi lại màn cũ kiếm thứ nâng cấp; màn sau khó dần, cày vài màn trước thì dễ thở hơn | đã chốt | D-076 |
| I-534 | 2026-11-15 | Địch có cấp, ghi ở mỗi màn, cũng là cấp gợi ý cho mình. Hai bên cùng cấp thì cộng như nhau nên mọi bảng cân bằng, vòng khắc chế, giả lập giữ nguyên; lệch một cấp chênh khoảng 6% mỗi đòn. Vùng 1 cấp 1, mỗi vùng sau thêm khoảng 1 cấp ở màn cuối, tới cấp 10 | đề xuất | Cách làm "màn sau khó dần" của D-076 mà không phải cân lại từng cặp. 2026-11-15: đường cấp đổi thành lên 1 mỗi 2 vùng, cấp 10 ở vùng 19 và 20 (I-538) |
| I-535 | 2026-11-15 | Cấp của binh chủng 1 đến 10, nâng bằng nguyên liệu (5, 10, 15, 25, 35, 50, 70, 95, 125); mỗi cấp Công và máu mỗi cá thể +3%, tới cấp 10 là +27%; không cộng bước, né, khắc chế. Trần cấp theo vùng (vùng n tối đa cấp n) | đề xuất | Đi kèm D-076. Cần tính lại mức tối đa I-457 (chuột cấp 10 sức đánh 324). 2026-11-15: giá lên cấp đổi thành 40, 25, 30, 30, 30, 35, 35, 35, 35 (tổng 295 mỗi binh chủng) và trần cấp là cấp địch của vùng cộng 1, theo I-538 |
| I-536 | 2026-11-15 | Phần thưởng mỗi màn: thắng lần đầu 100 huy hiệu và 3 nguyên liệu, mỗi sao mới thêm 100 và 1, chơi lại thắng 20 và 1. Nguyên liệu theo binh chủng: mỗi màn rơi nguyên liệu của một hai binh chủng chính trong màn, ghi sẵn để người chơi biết cày màn nào | loại | Đi kèm D-076. 2026-11-16: huy hiệu và nguyên liệu được thay bằng sao và xu (I-548, D-084) |
| I-537 | 2026-11-15 | Cày không nhàm: màn đã 3 sao cho quét nhanh (nhận thưởng chơi lại không cần đánh) và mở một thử thách (ví dụ thắng trong 8 lượt, không dùng trực thăng), thắng lần đầu thưởng gấp 3 | đề xuất | Đi kèm D-076, I-190 |
| I-538 | 2026-11-15 | Rải đường cấp ra cả 20 vùng: địch lên 1 cấp mỗi 2 vùng, cấp 10 ở vùng 19 và 20; giá mỗi cấp gần đều (tổng 295 mỗi binh chủng, 1.475 cho cả 5). Tính bằng tools/tinh-cap.js: vùng lẻ phải chơi lại thêm khoảng 40 đến 90 lần, vùng chẵn tự bắt kịp, max cấp đúng lúc hết game. Bản trước (cấp 10 ở vùng 10, giá dốc) bắt cày tới khoảng 1.500 lần ở vùng 10 và nửa sau game không còn cấp để lên | đề xuất | Trả lời câu hỏi "đi được bao nhiêu vùng thì max cấp" |
| I-539 | 2026-11-15 | Thăng hạng binh chủng ở cấp 4 và cấp 7: đến mốc thì chọn một trong hai nhánh (ví dụ bộ binh đông hơn hay lì hơn, I-416), cần nguyên liệu hiếm rơi từ màn Khó; kiểu chuyển lớp của Langrisser Mobile và thăng hạng của Arknights | đã chốt | tham-khao-mobile.md phần 4. D-077, cho đổi nhánh trước mỗi màn. Nhánh mẫu ở nang-cap.md vẫn là đề xuất; "Pháo to" bậc 2 nên hạ xuống +12% vì +16% làm mèo hạ trọn sóc |
| I-540 | 2026-11-15 | Mỗi màn đã thắng mở bản Khó trên cùng bản đồ, địch cao hơn 2 cấp, rơi nguyên liệu hiếm để thăng hạng; thay cho thử thách của I-537. Kiểu ba độ khó trên cùng bản đồ của Fire Emblem Heroes | loại | tham-khao-mobile.md phần 4. 2026-11-16: gộp vào sao theo ba độ khó (D-081); bản Khó cao hơn Dễ 4 cấp (D-082); nguyên liệu hiếm bỏ vì chỉ còn sao và xu (I-548) |
| I-541 | 2026-11-15 | Cứu trợ khi kẹt: thua cùng một màn 3 lần thì màn hình gợi ý binh chủng nên nâng và màn nên cày. Kiểu AFK Arena hạ cấp địch khi nhiều người đã qua, nhưng ở đây chỉ gợi ý, không hạ địch | đã chốt | tham-khao-mobile.md phần 4. 2026-11-16: D-093 |
| I-542 | 2026-11-15 | Thể lực rộng rãi, đủ chơi thoải mái 30 đến 45 phút một lần; màn Khó tốn gấp đôi màn thường; quét nhanh tốn như đánh thật | loại | Đi kèm I-191, I-203. Fire Emblem Heroes: độ khó cao nhất thường tốn 10, màn thường 2 đến 7. 2026-11-16: xem lại cùng I-574 đến I-576. 2026-11-16: số mới ở I-577. 2026-11-16: thay bởi số thể lực đã chốt (D-090) |
| I-543 | 2026-11-15 | Màn Khó của mỗi màn chơi tối đa 3 lần mỗi ngày, để nguyên liệu hiếm không cày một mạch được; kiểu màn Khó của Blue Archive | loại | Đi kèm I-540. 2026-11-16: nên bỏ, vì bản Khó giờ chỉ cho sao một lần và xu như màn khác, không còn nguyên liệu hiếm (D-081, D-086). 2026-11-16: bản Khó không còn nguyên liệu hiếm, thể lực đã giữ nhịp (D-089) |
| I-544 | 2026-11-15 | Không dùng màn tài nguyên mở theo ngày trong tuần (Arknights) và thưởng treo máy (AFK Arena): thêm hệ thống mà game theo lượt không cần, người chơi điện thoại dễ ngợp | đề xuất | tham-khao-mobile.md phần 4 |
| I-545 | 2026-11-16 | Địch đi trước 1 cấp so với đường I-538, từ vùng 3: vùng 3 và 4 cấp 3, vùng 5 và 6 cấp 4, ..., vùng 17 và 18 cấp 10, vùng 19 và 20 cấp 11 (thêm cấp 11 để hai vùng cuối vẫn còn cấp để lên). Tính lại: không cày thì thấp hơn địch 2 đến 3 cấp, chơi lại mỗi màn 1 lần thì thấp hơn 1 đến 2, chơi lại 2 lần thì thấp hơn khoảng 1, chơi lại 4 lần thì bằng hoặc hơn 1. Đường hiện tại chỉ lệch 1 đến 2 và 0 đến 1. Mục đích: người không cày hoặc cày ít phải thấy khó rõ | đề xuất | Chủ dự án muốn tăng cấp địch để không cày thì khó |
| I-546 | 2026-11-16 | Tăng phần cộng mỗi cấp từ 3% lên 5% Công và máu, để mỗi cấp chênh lệch thấy rõ hơn: lệch 2 cấp thì tỉ lệ sức mạnh 1,21 thay vì 1,12, lệch 3 cấp là 1,32 thay vì 1,19 | đề xuất | Cách khác hoặc đi kèm I-545 |
| I-547 | 2026-11-16 | Mặc định địch cao hơn quân mình 3 đến 4 cấp, vì địch chỉ mạnh lên nhờ cấp, còn mình có thêm kỹ năng mang theo và nhánh thăng hạng bù lại. Tính bằng tools/tinh-lech-cap.js: kỹ năng và nhánh dùng đủ thì cộng khoảng 30 đến 45% sức mạnh, ngang 5 đến 6 cấp; mà huy hiệu để mở kỹ năng ai thắng lần đầu cũng có, nên nếu không chặn thì người không cày vẫn ngang địch (tỉ lệ khoảng 1,0). Muốn người không cày thấy khó thì nhánh phải cần nguyên liệu hiếm của bản Khó (I-540) và kỹ năng bậc 2 phải đủ đắt để cần chơi lại: khi đó người không cày còn khoảng 0,9 lần sức địch, chơi lại mỗi màn 1 lần khoảng 1,1, cày nhiều khoảng 1,2 đến 1,3. Đường thử: lệch 1 ở vùng 2 và 3, lệch 2 ở vùng 4 và 5, lệch 3 ở vùng 6 tới 13, lệch 4 từ vùng 14, địch tới cấp 14 ở vùng 20 | loại | Chủ dự án nêu: địch chỉ có một đường tăng sức mạnh. Thay hướng I-545, I-546. Chủ dự án muốn làm xong hệ thống nâng cấp và vùng 1 trước, các vùng sau tính sau. 2026-11-16: thay bởi mục tiêu cân bằng D-094: bản Dễ qua được khi không cày, chỉ bản Khó bắt cày nhiều |
| I-548 | 2026-11-16 | Nâng cấp chia hai nhánh. Nhánh sao: cứ 2 sao là 1 cấp (tạm gọi cấp chỉ huy), mỗi cấp được 1 điểm để mở hoặc nâng kỹ năng, ô mang, nhà; sao có tổng cố định nên nhánh này không cày được, chỉ lên nhờ qua màn khó hơn (kiểu sao của Kingdom Rush). Nhánh xu: thắng trận nào cũng được xu, chơi lại vẫn được, dùng nâng cấp binh chủng; đây là nhánh cày. Hai nhánh nuôi nhau: cày xu để quân mạnh, đủ mạnh thì qua bản Khó lấy sao. Thay ba thứ (huy hiệu, nguyên liệu, nguyên liệu hiếm) bằng hai thứ (sao, xu) | đề xuất | Thay cách thưởng của I-536; điểm sao thay huy hiệu của I-532. 2026-11-16: phần giá sao của cấp chỉ huy đã chốt ở D-079 |
| I-549 | 2026-11-16 | Sao theo độ khó: mỗi màn có ba độ khó trên cùng bản đồ, thắng Dễ được sao 1, thắng Thường sao 2, thắng Khó sao 3. Độ khó khác nhau ở cấp địch, ví dụ Thường cao hơn Dễ 2 cấp, Khó cao hơn 4 cấp. Thắng Dễ là mở màn sau; Thường mở sau khi thắng Dễ, Khó sau Thường | đã chốt | Gộp I-540 (bản Khó). Thay cách chấm sao theo thành tích của I-444 (thắng, thắng nhanh, không mất quân). 2026-11-16: chốt phần sao theo ba độ khó và bỏ sao theo thành tích (D-081). Chênh cấp địch giữa các độ khó và thứ tự mở vẫn là đề xuất. 2026-11-16: chốt Thường +2, Khó +4 (D-082). 2026-11-16: chốt thứ tự mở (D-083) |
| I-550 | 2026-11-16 | Chỉ cho quét nhanh (bỏ qua trận) khi màn đã đủ 3 sao, tức đã thắng bản Khó. Ai chưa thắng Khó mà muốn cày xu ở Dễ, Thường thì phải đánh thật | mới | Giống I-537 nhưng 3 sao giờ là thắng Khó (I-549) |
| I-551 | 2026-11-16 | Giá sao của cấp chỉ huy giãn dần thay vì đều 2 sao một cấp: vùng đầu 1 đến 2 sao một cấp để thấy tiến bộ nhanh, vùng sau đắt dần (kiểu Kingdom Rush, Gardenscapes, Cut the Rope). Tổng giá để mua hết mọi thứ khoảng nửa tới hai phần ba số sao cả game, để người không lấy hết sao vẫn mua gần đủ. Cho trả lại toàn bộ điểm để chọn lại | đã chốt | Từ trang Game mobile phần 5. Cả game có 741 sao, đều 2 sao một cấp thì ra khoảng 370 cấp, quá nhiều thứ để mua. 2026-11-16: chốt giãn dần, tạm thời vùng 1 là 2 sao một cấp (D-079). Giá vùng sau, tổng giá so với tổng sao và việc trả lại điểm chưa chốt |
| I-552 | 2026-11-16 | Mở nâng cấp (cấp chỉ huy) giữa vùng 1, từ màn 3; màn 1 và 2 chỉ dạy luật. Mỗi cấp ở vùng 1 chỉ cho thứ nhỏ như mở ô mang đầu tiên hay kỹ năng bậc 1, vì vùng 1 có tới 15 cấp | đã chốt | D-080 |
| I-553 | 2026-11-16 | Điều kiện thêm cho bản Khó, mỗi màn chọn 1 (nhiều nhất 2) cái hợp với bài học của màn, báo rõ trước trận. Nhóm thiếu thốn: lương thực đầu màn ít hơn, nhà cho ít lương thực hơn, kho xăng nhỏ hơn, đội hình có sẵn ít hơn. Nhóm cấm: không gọi được một loài hoặc binh chủng, chỉ gọi được tối đa N đội. Nhóm thời gian: thắng trong N lượt, địch đi trước. Nhóm địch: địch có sẵn thêm quân hoặc thêm nhà, địch có quân tiếp viện ra giữa trận, địch mang 1 kỹ năng (ngoại lệ của luật địch không có kỹ năng), trùm thêm máu. Nhóm nhiệm vụ: không được mất một đội đánh dấu (hộ tống), giữ một căn nhà tới lượt N (phòng thủ). Nhóm bản đồ: sương mù hoặc bóng tối ở vùng có (I-403), thêm vật cản. Nên ưu tiên điều kiện đổi cách đánh (cấm, thời gian, nhiệm vụ) hơn điều kiện chỉ làm yếu đi, vì cấp +4 đã lo phần sức mạnh | đề xuất | D-083. Lấy từ các kiểu màn của I-122 |
| I-554 | 2026-11-16 | Cấp chỉ huy cho bốn thứ: (1) mỗi cấp 1 điểm chỉ huy để mua kỹ năng, bậc 1 giá 1 điểm, bậc 2 giá 2 điểm, mua rồi là có mãi, trả lại được để mua lại; (2) mốc mở ô mang: ô 1 ở cấp 1, ô 2 ở cấp 8, ô 3 và ô 4 ở các vùng sau; (3) mốc đưa kỹ năng mới vào cửa hàng, theo đúng thứ người chơi vừa học (gọi quân rồi mới có kỹ năng gọi quân rẻ, có xăng rồi mới có kỹ năng kho xăng); (4) trần cấp binh chủng (I-555). Sức mạnh bị giới hạn bởi 4 ô mang, nên cây kỹ năng to ra chỉ thêm lựa chọn, không thêm sức mạnh thô. Mẫu vùng 1 (30 sao, 2 sao một cấp, mở từ màn 3): chỉ thắng Dễ được 5 cấp, thắng thêm Thường 10 cấp, thắng cả Khó 15 cấp. Cấp 1 mở ô 1, Răng sắc, Da dày; cấp 2 mở Kho đầy, Chợ quen; cấp 4 mở Bình to; cấp 6 mở Thổ địa, Bác sĩ thú y; cấp 8 mở ô 2; cấp 10 mở Chân quen đường; cấp 12 mở Chở khéo. Vùng 1 chỉ có bậc 1, bậc 2 mở từ vùng 2 | loại | Trả lời "cấp chỉ huy được gì" (D-079). 2026-11-16: thay bởi bảng sao (I-560, D-084): cấp mở ô, sao nâng ô, không có điểm chỉ huy riêng |
| I-555 | 2026-11-16 | Trần cấp binh chủng đi theo cấp chỉ huy (kiểu cấp tài khoản chặn cấp nhân vật ở game mobile): cày xu bao nhiêu cũng không nâng binh chủng quá trần, muốn trần cao hơn thì phải lấy thêm sao ở bản Thường, bản Khó. Nối hai nhánh với nhau và thay trần cấp theo vùng (I-201) | loại | Đi kèm I-554. 2026-11-16: trần cấp binh chủng đi theo vùng (I-572, D-086) |
| I-556 | 2026-11-16 | Cây kỹ năng lớn dần theo game: mỗi vùng có cơ chế mới thì thêm 1 kỹ năng gắn với cơ chế đó, có thể thêm bậc 3 ở nửa sau game. Cần vì 9 kỹ năng hiện có chỉ tốn khoảng 23 điểm, chưa hết vùng 2 đã mua xong; cả game khoảng 15 đến 20 kỹ năng là vừa với số cấp chỉ huy | đề xuất | Đi kèm I-554, I-551 |
| I-557 | 2026-11-16 | Cách khác cho cấp chỉ huy: không có điểm để mua, mỗi cấp tự mở đúng một thứ (một kỹ năng, một bậc 2, một ô mang, hoặc nâng trần cấp binh chủng), kiểu dải mốc sao của Kingdom Rush 6. Lựa chọn của người chơi nằm ở việc mang kỹ năng nào vào màn. Gọn hơn (không mua rồi lại mang, không cần trả lại điểm), cấp nào cũng có quà; đổi lại người chơi không tự chọn thứ tự mở | loại | Phương án so với I-554. 2026-11-16: thay bởi bảng sao (I-560, D-084), lấy ý mỗi cấp mở một thứ |
| I-558 | 2026-11-16 | Vùng 1 chỉ mở 3 đến 4 kỹ năng (ví dụ Răng sắc, Da dày, Kho đầy, Bình to) thay vì 8, để vùng dạy luật không phải học quá nhiều thứ cùng lúc; các cấp còn lại ở vùng 1 dùng để nâng trần cấp binh chủng | mới | Sửa mẫu vùng 1 của I-554 |
| I-559 | 2026-11-16 | Chống kẹt khi trần cấp binh chủng đi theo sao (I-555): sao bản Dễ phải đủ nâng trần lên mức cần để thắng bản Dễ của vùng sau, để người chỉ chơi Dễ và cày xu không bao giờ bị khoá | loại | Đi kèm I-555. 2026-11-16: không cần nữa, trần theo vùng nên cày ở bản Dễ vẫn chạm trần (D-086) |
| I-560 | 2026-11-16 | Bảng nâng cấp bằng sao: tổng sao đã kiếm quyết định cấp (2 sao một cấp ở vùng 1, D-079), tiêu sao không làm tụt cấp; mỗi cấp mới mở khoá 1 ô nâng; sao trong túi dùng để nâng các ô đã mở. Mỗi ô nâng một thứ cụ thể, mỗi lần nâng chỉ cộng nhẹ, có trần riêng. Ô mẫu (bước mỗi lần nâng, tối đa 10 lần): mỗi binh chủng có máu +1%, Công +1%, Thủ +1 (tối đa +5); lương thực đầu trận +100; nhà nhỏ +10 lương thực mỗi lượt, nhà to +20, nhà lớn +30; nguồn xăng +1 xăng mỗi vòng (tối đa +5); kho xăng tối đa +5%; giá gọi quân −1%; nhà hồi thêm máu. Thứ tự mở theo thứ vừa học ở vùng 1 (bộ binh trước, xe jeep từ màn 3, xe tăng màn 4, quân bay màn 5, 6, máy bay vận chuyển màn 8) | đã chốt | Chủ dự án nêu: tăng 1 cấp mở 1 ô nâng, dùng sao để nâng, nâng tổng quát nhiều thứ mà mỗi cấp tăng nhẹ, theo đúng đơn vị muốn tăng. Số trong ô mẫu là minh hoạ, cấu hình được. 2026-11-16: D-084. Danh sách ô và số trong ô vẫn là đề xuất |
| I-561 | 2026-11-16 | Giữ tổng cộng thêm có trần: chỉ số binh chủng có thể được cộng từ cả bảng sao (I-560) lẫn cấp binh chủng bằng xu; cần một trần tổng (ví dụ máu và Công cộng thêm tối đa 40%) để đường cấp địch (I-547) còn tính được | đã chốt | Đi kèm I-560. 2026-11-16: cụ thể ở I-564, trần là tổng các trần nhỏ. 2026-11-16: D-084, trần là tổng các trần nhỏ (I-564) |
| I-562 | 2026-11-16 | Chia vai rõ: bảng sao chỉ nâng thứ chung (kinh tế, nhà, gọi quân), còn Máu, Công, Thủ của binh chủng chỉ nâng bằng xu; mỗi loại tiền một việc, người chơi không phải nghĩ nên tiêu sao hay xu cho máu bộ binh | loại | Phương án khác của I-560. 2026-11-16: chủ dự án chọn cả sao lẫn xu cùng nâng chỉ số, có trần (D-084) |
| I-563 | 2026-11-16 | Kỹ năng mang theo ô lấy từ bảng nâng cấp bằng sao: cứ 5 đến 10 cấp thì mở 1 kỹ năng (cùng mốc đó có thể mở thêm ô mang). Kỹ năng chỉ cộng số (Răng sắc, Da dày, Kho đầy, Chợ quen, Bình to) chuyển thành ô nâng thường trực trong bảng (Công, Thủ, thu nhà, giá gọi quân, kho xăng); kỹ năng còn lại là loại đổi cách chơi (Chân quen đường, Thổ địa, Chở khéo, Bác sĩ thú y, và kỹ năng mới theo cơ chế từng vùng, I-556). Vùng 1 có 15 cấp nên mở 1 đến 3 kỹ năng (cấp 5, 10, 15): chỉ thắng Dễ thì có 1 kỹ năng, khớp ý vùng 1 ít kỹ năng (I-558) | đã chốt | Chủ dự án nêu: kỹ năng mang theo ô nhận từ cây nghiên cứu, 5 đến 10 cấp một cái. 2026-11-16: D-091 |
| I-564 | 2026-11-16 | Trần cộng thêm là tổng các trần nhỏ, không có trần chung ẩn: cấp binh chủng bằng xu tối đa +27% máu và Công (cấp 10, 3% mỗi cấp); ô binh chủng trong bảng sao tối đa +10% máu, +10% Công, +5 Thủ; nhánh thăng hạng cộng theo nhánh. Các nguồn cộng theo phép cộng (27% + 10% = 37%), không nhân. Tối đa không tính nhánh là +37% máu và Công, +5 Thủ, gần bằng địch cấp 14 (+39%), nên người cày đầy ngang địch cấp cao nhất và hơn nhờ Thủ, nhánh, kỹ năng. Ví dụ chuột: gốc 255 máu, 255 sức đánh, Thủ 20; giữa game (cấp 5, sao +5%, Thủ +2) 298, 298, 22; tối đa 349, 349, 25. Chuột tối đa vượt mức 300 của I-457, nên trần của I-457 áp cho số gốc | đã chốt | Trả lời "trần như thế nào", cụ thể hoá I-561. 2026-11-16: D-084 |
| I-565 | 2026-11-16 | Máy bay vận chuyển không đánh nên chỉ có ô máu và Thủ, không có ô Công trong bảng sao | đã chốt | Soát danh sách ô của I-560. 2026-11-16: D-087 |
| I-566 | 2026-11-16 | Mỗi ô trong bảng sao chia hai tầng: tầng 1 (lần nâng 1 tới 5) mở khi ô mở, tầng 2 (lần 6 tới 10) mở ở một cấp sau. Thành khoảng 46 mốc mở ô, cộng kỹ năng và ô mang, đủ để cấp nào cũng có quà; tổng khoảng 60 đến 70 cấp cho cả game, là mốc để tính giá cấp các vùng sau | đã chốt | Soát danh sách ô của I-560, đi kèm D-079. 2026-11-16: D-087. 2026-11-16: số mốc đúng là 42 (27 ô tầng 1, 15 ô 10 lần nâng có tầng 2); ô chỉ 5 lần nâng không có tầng 2 |
| I-567 | 2026-11-16 | Thêm ô xăng đầu trận (+2 mỗi lần, tối đa +10), vì kho xăng bắt đầu rỗng (D-073) | đã chốt | Soát danh sách ô của I-560. 2026-11-16: D-087 |
| I-568 | 2026-11-16 | Bỏ ô "nhà hồi thêm máu" vì trùng kỹ năng Bác sĩ thú y; thay bằng ô giá hồi máu trên nhà rẻ hơn (−5% mỗi lần, tối đa −50%). Ô lo phần tiền, kỹ năng lo phần lượng máu hồi | đã chốt | Soát danh sách ô của I-560. 2026-11-16: D-087 |
| I-569 | 2026-11-16 | Các ô không nên có trong bảng sao: tốc độ chiếm nhà (D-052), bước đi và tầm đánh (I-415), né (D-050), máu nhà phe mình (đổi số lượt địch chiếm nhà, cùng lý do D-052) | đã chốt | Soát danh sách ô của I-560. 2026-11-16: D-087 |
| I-570 | 2026-11-16 | Giá cấp theo số thứ tự của cấp: cấp 1 tới 15 mỗi cấp 2 sao, 16 tới 25 mỗi cấp 6, 26 tới 35 mỗi cấp 10, 36 tới 45 mỗi cấp 14, 46 tới 55 mỗi cấp 18, 56 tới 65 mỗi cấp 22; cả game 741 sao nên cấp tối đa 65. Cấp 1 tới 23 mở tầng 1 của 23 ô, cấp 24 tới 50 mở tầng 2, cấp 51 tới 65 mở kỹ năng, ô mang, ô theo vùng. Nâng đầy bảng (385 sao, cấp 50): thắng cả ba độ khó thì ở vùng 13, thắng Dễ và Thường thì ở vùng 18, chỉ thắng Dễ thì không bao giờ (hết game được khoảng 64%). Tính bằng tools/tinh-sao.js | đã chốt | Trả lời "tầm cấp mấy thì đầy nâng cấp"; cụ thể hoá D-079 cho các vùng sau. 2026-11-16: chủ dự án nâng cấp tối đa lên 70; giá mỗi cấp đổi thành 2, 6, 9, 12, 15, 19 cho các dải 1 tới 15, 16 tới 25, 26 tới 35, 36 tới 45, 46 tới 55, 56 tới 70 (cấp 70 cần 735 sao). Vẫn đầy bảng ở cấp 50; thắng cả ba thì đầy ở vùng 12, thắng Dễ và Thường ở vùng 17, chỉ thắng Dễ hết game đạt cấp 40. 2026-11-16: D-085 |
| I-571 | 2026-11-16 | Số xu: mỗi lần thắng Dễ 100, Thường 150, Khó 200, lần đầu hay chơi lại như nhau, quét nhanh như thắng Khó (thưởng lần đầu là sao). Giá lên cấp 2 tới 10 của một binh chủng: 900, 1.400, 1.800, 2.000, 2.200, 2.400, 2.500, 2.600, 2.700 (tổng 18.500, cả năm binh chủng 92.500); giá cấp 4 và cấp 7 đã gồm thăng hạng. Tính bằng tools/tinh-xu.js: để cả năm binh chủng chạm trần, người thắng Dễ và Thường phải chơi lại khoảng 3 lần mỗi màn ở vùng trần tăng (khoảng 300 lần cả game), người thắng cả ba và quét nhanh khoảng 40 lần, người chỉ chơi Dễ khoảng 740 lần. Bản tính đầu (giá 600 tới 3.000, thăng hạng tốn riêng 1.500 và 3.000) bị dồn cày ở vùng 4 và vùng 10 nên bỏ | đã chốt | Trả lời "số xu". 2026-11-16: D-086 |
| I-572 | 2026-11-16 | Trần cấp binh chủng theo vùng: vùng 1 là 2, vùng 2 và 3 là 3, vùng 4 và 5 là 4, ..., vùng 14 và 15 là 9, vùng 16 trở đi là 10. Đơn giản, không ai bị kẹt (cày ở bản Dễ vẫn chạm trần được), thay cho trần đi theo cấp bảng sao (I-555) | đã chốt | Đi kèm I-571. 2026-11-16: D-086 |
| I-573 | 2026-11-16 | Mỗi binh chủng có ô giảm lương thực để gọi quân, thay cho ô giá gọi quân chung: −2% mỗi lần nâng, 5 lần, tối đa −10% (ví dụ kiến 1.000 còn 900, mèo 5.000 còn 4.500); xăng để gọi quân không giảm. Theo binh chủng chứ không theo loài, để số ô không phình theo số loài. Bảng thành 27 ô (thêm 5, bỏ 1), nâng đầy 399 sao thay vì 385; mốc đầy bảng vẫn cấp 50: thắng cả ba thì đầy ở vùng 13, thắng Dễ và Thường ở vùng 17. Mở tầng: cấp 1 tới 27 mở 27 ô, ô 10 lần có thêm tầng 2 (15 ô) mở trong cấp 28 tới 50 | đã chốt | Chủ dự án nêu: các đơn vị có thêm giảm lương thực để tạo quân. Sửa D-087. 2026-11-16: D-088 |
| I-574 | 2026-11-16 | Không có thể lực: đánh thật lúc nào cũng được, không giới hạn. Lý do: một trận chiến thuật mất 5 đến 15 phút nên thời gian của người chơi đã là giới hạn tự nhiên; sức mạnh đã có trần cấp theo vùng (D-086) và tổng sao có hạn nên cày nhiều không phá cân bằng; theo tính toán người thắng Dễ và Thường chơi lại khoảng 300 lần cả game, không cần chặn thêm. Lý do quay lại mỗi ngày làm bằng việc khác (thưởng đăng nhập, nhiệm vụ ngày) | loại | Bàn thể lực, cùng hướng I-203. 2026-11-16: chủ dự án chọn mỗi lần chơi đều tốn thể lực (D-089) |
| I-575 | 2026-11-16 | Thể lực chỉ dùng cho quét nhanh: đánh thật miễn phí, mỗi lần quét tốn thể lực. Ví dụ tối đa 60, hồi 1 điểm mỗi 6 phút (đầy sau 6 giờ), mỗi lần quét tốn 6, tức 10 lần quét (2.000 xu) mỗi lần đầy | loại | Phương án giữa của I-574. 2026-11-16: D-089, đánh thật cũng tốn |
| I-576 | 2026-11-16 | Hết thể lực vẫn được chơi nhưng trận đó không nhận xu (kiểu vài game nhập vai): không khoá người chơi, chỉ khoá phần thưởng | loại | Phương án khác của I-574. 2026-11-16: D-089, hết thể lực thì không vào trận |
| I-577 | 2026-11-16 | Số thể lực: hồi 1 điểm mỗi 6 phút (240 mỗi ngày, như Arknights, Honkai: Star Rail, Blue Archive); tối đa 100 cộng 1 mỗi cấp bảng sao (170 ở cấp 70); lên cấp bảng sao thì hồi đầy; mỗi trận tốn Dễ 6, Thường 8, Khó 10, quét nhanh 10 (như bản Khó); thua hoặc bỏ giữa trận thì trả lại hết trừ 1 điểm; màn 1 và 2 vùng 1 không tốn. Mỗi ngày hồi đủ khoảng 30 trận Thường, trong khi một trận thật mất 5 đến 15 phút, nên đánh thật gần như không bị chặn; cái bị chặn chủ yếu là quét nhanh. Người thắng Dễ và Thường cả game đánh khoảng 800 trận (494 trận thắng lần đầu và khoảng 300 lần chơi lại), tốn khoảng 6.000 điểm, tức khoảng 25 ngày hồi | đã chốt | D-089; học từ trang Game mobile phần 6. 2026-11-16: D-090 |
| I-578 | 2026-11-16 | Mốc kỹ năng mang theo: mỗi 5 cấp bảng sao mở 1 kỹ năng (14 kỹ năng ở cấp 5 tới 70); ô mang mở ở cấp 5, 15, 30, 50. Chỉ thắng Dễ thì hết game có 8 kỹ năng, 3 ô; thắng Dễ và Thường có 11 kỹ năng, 4 ô (ô 4 ở vùng 17); thắng cả ba có đủ 14, ô 4 ở vùng 12 | đã chốt | Cụ thể hoá I-563. 2026-11-16: D-091 |
| I-579 | 2026-11-16 | Danh sách 14 kỹ năng mang theo, chia bị động (luôn có tác dụng) và chủ động (một lần mỗi trận, người chơi tự bấm): Hành quân gấp (chủ động, một đội vừa gọi được đi ngay), Bác sĩ thú y, Thổ địa, Chân quen đường, Đánh rồi lùi (xe jeep đánh xong đi tiếp tối đa 2 ô), Kho dự trữ (chủ động, nhận ngay thu nhập 1 lượt), Chở khéo, Cắn trả (đánh trả +20%), Đổi chỗ (chủ động, hai đội cạnh nhau đổi chỗ), Trạm tiền tiêu (chủ động, gọi một đội ở nhà nhỏ), Băng bó (đứng yên cả lượt hồi 1 phần mười máu), Phục kích (đứng yên từ lượt trước thì lần đầu bị đánh ra đòn trước), Mắt cú (tầm nhìn +1 trong sương mù), Tiếp tế xăng (chủ động, nhận ngay xăng 1 vòng). Không bậc. Thứ tự mở theo thứ người chơi vừa học | đã chốt | Cụ thể hoá I-563, I-556. 2026-11-16: D-091 |
| I-580 | 2026-11-16 | Trợ lực ở bản Dễ khi kẹt: thua cùng một màn bản Dễ 3 lần thì cho bật trợ lực cho lần sau (ví dụ địch thấp hơn 1 cấp, hoặc thêm lương thực đầu trận). Chỉ ở bản Dễ, vì Dễ là đường đi tiếp cốt truyện, không được khoá ai; vẫn được sao như thường | đã chốt | Mở rộng I-541. 2026-11-16: D-093, bật bằng quảng cáo tự nguyện hoặc lượt miễn phí mỗi ngày |
| I-581 | 2026-11-16 | Xem cách đánh mẫu: thua một màn vài lần thì cho xem một đoạn gợi ý nước đi đầu (ví dụ 2 lượt đầu nên làm gì), không cho xem hết lời giải | mới | Mở rộng I-541 |
| I-582 | 2026-11-16 | Trợ lực khi kẹt ở bản Dễ (I-580) bật bằng cách xem một quảng cáo tự nguyện: thua cùng một màn bản Dễ 3 lần thì hiện nút "Xem quảng cáo để nhận trợ lực" cho lần đánh sau. Gợi ý (I-541) vẫn miễn phí. Nên có thêm đường không cần quảng cáo (ví dụ mỗi ngày 1 lần trợ lực miễn phí) để người không xem được quảng cáo vẫn không bị khoá | đã chốt | Chủ dự án: chỗ kẹt là lúc cho quảng cáo xuất hiện. Đi kèm I-187, I-203. 2026-11-16: D-093 |
| I-583 | 2026-11-16 | Các chỗ khác có thể đặt quảng cáo tự nguyện: nhân đôi xu sau một trận thắng; hồi một ít thể lực (giới hạn vài lần mỗi ngày); nhận thêm một lần dùng kỹ năng chủ động trong trận. Không đặt quảng cáo bắt buộc giữa các trận | mới | Liệt kê để bàn khi làm phần kiếm tiền; đi kèm I-187, I-303. 2026-11-16: nhân đôi xu sau trận thắng tách thành I-586 |
| I-584 | 2026-11-16 | Kiếm tiền bằng ba lớp: (1) quảng cáo tự nguyện có thưởng là nguồn chính (trợ lực khi kẹt D-093, nhân đôi xu, hồi thể lực, quà ngày; I-583); (2) quảng cáo xen giữa các trận, có giới hạn: chỉ sau khi trận kết thúc, không giữa trận, không ở vùng 1, tối đa 1 lần mỗi 3 trận hoặc mỗi vài phút, không hiện ngay sau khi thua; (3) mua trong game: gói bỏ quảng cáo xen giữa (mua một lần, quảng cáo có thưởng vẫn tuỳ chọn), gói khởi đầu, gói thể lực. Không dùng quảng cáo dải (banner) vì màn hình dọc 8 x 11 ô cần hết chỗ cho bản đồ (I-149). Không bán thẳng sức mạnh (I-203) | mới | Chủ dự án: game mobile phải có quảng cáo để kiếm tiền. Mở rộng I-010, I-187 |
| I-585 | 2026-11-16 | Xem quảng cáo để đi lại một lượt (hoàn tác lượt vừa đi), giới hạn 1 lần mỗi trận | mới | Đi kèm I-043 (nút hoàn tác), I-584 |
| I-586 | 2026-11-16 | Xem quảng cáo để nhân đôi xu sau một trận thắng, giới hạn số lần mỗi ngày (ví dụ 5 lần). Số xu đã chốt (D-086) tính khi không xem quảng cáo; xem quảng cáo chỉ làm cày nhanh hơn, nhất là để lên bản Khó | mới | Chủ dự án nêu: sẽ có quảng cáo để người chơi nhân đôi thưởng. Đi kèm I-584, D-094 |
| I-587 | 2026-11-16 | Điều kiện riêng của bản Khó vùng 1: màn 1 chỉ có 2 đội kiến; màn 2 địch đi trước; màn 3 sóc có mặt từ lượt 1; màn 4 không gọi được xe tăng; màn 5 thắng trong 10 lượt; màn 6 mất nhà nào cũng thua; màn 7 trong 6 lượt; màn 8 không được mất bồ câu, không gọi thêm; màn 9 ngỗng tới từ lượt 2; màn 10 trùm 900 máu. Giả lập (tools/sim-vung-1.js): đúng đơn vị đánh đúng mục tiêu thì thắng ở mọi độ khó, cấp chỉ có tác dụng ở trận ngang ngửa, nên cái khó thật của bản Khó vùng 1 là điều kiện | đề xuất | Thiết kế độ khó vùng 1 (D-078, D-094) |
| I-588 | 2026-11-16 | Trợ lực khi kẹt ở bản Dễ (D-093) là cả bầy của mình +10% máu và Công trong trận đó, thay vì hạ cấp địch: bản Dễ vùng 1 địch đã ở cấp thấp nhất, và cách này dùng được cho mọi vùng | đề xuất | Cụ thể hoá D-093 |
| I-589 | 2026-11-16 | Bỏ dòng "Lượt mục tiêu" ở từng màn vùng 1, vì sao không còn chấm theo số lượt (D-081); số lượt chỉ giữ ở màn có điều kiện thời gian | đề xuất | Dọn trang Vùng 1 |
