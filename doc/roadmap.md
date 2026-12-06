# Lịch trình làm game

**Trạng thái: bản nháp 3, chia theo phase, chưa chốt.** Đề xuất ngày 2026-11-13 (ý tưởng I-204 trong [ideas.md](ideas.md)), theo yêu cầu: làm theo phase, không làm hết một lần (D-015).

Nội dung của từng phần thiết kế: [thiet-ke/game-design.md](thiet-ke/game-design.md).

## Đang làm: core game (D-112, bắt đầu 2026-11-17)

Gộp phase 0 và phase 1: một ván trọn vẹn trên bản đồ màn 4 vùng 1 (bản Dễ, 12 x 16 ô, kéo để cuộn: D-113), chơi với máy hoặc hai người chung máy (D-117). Công nghệ: Phaser 3 + TypeScript + Vite (D-111), code trong `game/`.

| Việc | Tình trạng |
|---|---|
| Khung dự án, dữ liệu loài sinh từ trang Chỉ số đơn vị | xong |
| Luật trận: đi, đánh, né, phản đòn, chiếm nhà, lương thực, xăng, gọi quân, hồi máu, thắng thua | xong, có 10 bài kiểm tra (`game/test/`) |
| Màn hình trận chơi được trên điện thoại (màn hình dọc) | xong, Claude đã chạy thử ở khung điện thoại |
| Kéo để cuộn, chụm hai ngón để thu phóng bản đồ (D-113, I-616) | xong, Claude đã thử bằng chạm giả lập hai ngón và con lăn chuột |
| Bản đồ thu nhỏ ở góc màn hình (I-618) | xong, Claude đã thử chạm, kéo, ẩn và hiện lại |
| Soát giao diện theo cỡ chạm điện thoại (I-625 đến I-628) | xong, Claude đã thử ở khung điện thoại 375 x 812 |
| Soát lần hai theo skill game-ui-ux (I-629, I-630) | xong, Claude đã thử 4 cỡ màn hình và xoay máy |
| Kế hoạch tối ưu chống nóng máy và danh sách kiểm tra game mobile: trang [Tối ưu điện thoại](toi-uu-mobile.md) | ưu tiên 1 xong (D-115): đứng yên không vẽ, tối đa 30 khung mỗi giây, tự lưu ván; còn lại là kế hoạch; chưa đo trên điện thoại thật |
| Bài thử giao diện tự động (I-636) | xong: 6 bài (đi và chờ, huỷ nước đi, đánh, gọi quân, kết thúc lượt, soát chỗ hở) x 3 cỡ điện thoại |
| Công cụ vẽ bản đồ (D-114) | xong, Claude đã thử vẽ, lưu và chơi thử bản đồ vừa vẽ |
| Công cụ vẽ bản đồ có cổng riêng 5174 (D-129) | xong, chạy bằng pm2, có nút "editor"; Claude đã mở thử |
| Màn 4 thêm nhà to vô chủ (D-128) | xong, toàn bộ bài thử vẫn đạt; Claude đã xem trong công cụ vẽ bản đồ |
| Kéo bản đồ thu nhỏ sang bốn góc, mờ khi đè quân (D-127) | xong, 4 bài giao diện x 3 cỡ điện thoại |
| Màn 4 máy gọi thêm quân, máy nhường nhà gọi quân (D-126) | xong, 1 bài thử máy; đo máy đấu máy 30 ván: Ngoài vườn thắng cả 30; chờ chủ dự án chơi thử độ khó |
| Máy gọi quân chậm lại vì gấu mèo mạnh quá (D-130) | xong, 2 bài thử máy mới, 51 bài luật và 15 bài giao diện máy đều đạt; đo máy đấu máy: gấu mèo đầu vòng 10 từ 7,5 xuống 3,5 con; chờ chủ dự án chơi thử |
| Đổi số mèo 4 x 80, Công 50, Thủ 25 (D-131, D-133) | xong, 51 bài luật đạt; chờ chủ dự án chơi thử màn 4 |
| Màn 1, 2, 3 vùng 1 và chọn màn (D-134) | xong: 12 bài luật mới, 3 bài giao diện x 3 cỡ điện thoại; Claude đã xem cả ba màn trên khung điện thoại và chơi tới vòng 3 màn 3 (sóc xuất hiện đúng). Chưa chơi trọn màn nào bằng tay; độ khó màn 2 phải chơi thử |
| Quân vào trận muộn (D-135) | xong, có trong công cụ vẽ bản đồ |
| Chủ dự án sửa quân màn 1, 2, 3 (D-136) | xong, bài thử đổi theo và đạt; chờ chủ dự án chơi thử |
| Chủ dự án bớt quân địch màn 3, 4 (D-137) | xong, bài thử đạt; máy đấu máy: phe mình thắng cả hai màn 20/20; chờ chủ dự án chơi thử |
| Bản đồ thu nhỏ mặc định ẩn (D-138) | xong, 1 bài giao diện mới x 3 cỡ điện thoại; toàn bộ 153 bài giao diện đạt |
| Màn 3 không có chó sẵn (D-139) | xong, bài thử đổi theo; máy đấu máy gọi chó ở vòng 2, thắng 20/20; chờ chủ dự án chơi thử |
| Câu nhắc theo vòng, màn 3 nhắc gọi chó (D-140) | xong, 2 bài luật mới; Claude đã xem trên khung điện thoại vòng 1 và 2 |
| Màn 1 chỉ còn nhà của chuột (D-141) | xong, bài thử đổi theo |
| Bảng thông tin chỉ hiện khi giữ 1 giây (D-142) | xong, 8 bài giao diện viết lại x 3 cỡ điện thoại |
| Màn 2 vẽ lại bàn ăn (D-143) | xong, bài thử đổi theo |
| Màn 5 đến 10 bản nháp, chở quân, trùm, luật thắng thua riêng (D-144 đến D-147) | xong: 14 bài luật mới (chở quân, trùm, luật riêng, máy tự chơi 6 màn), 2 bài giao diện mới x 3 cỡ điện thoại (chở quân ở màn 8, danh sách 10 màn); Claude đã xem danh sách màn và màn 10 trên khung điện thoại. Chưa ai chơi thử bằng tay; máy cầm phe mình chưa giải được màn 7, 8, 9, 10 trong 30 vòng |
| Giảm Công chuột 17 xuống 14 vì màn 2 khó quá (D-148) | xong, bài thử đổi theo; chờ chủ dự án chơi lại màn 2 |
| Chuột 15 x 20 máu, Công 15, Thủ 14 (D-149) | xong, bài thử đổi theo; mục tiêu "2 kiến hạ 1 chuột trong 1 lượt" chưa đạt, chờ chủ dự án chọn có tăng Công kiến lên 6 không |
| Chuột 20 x 15 máu, Công 10 (D-150) | xong, bài thử đổi theo; mục tiêu "2 kiến hạ 1 chuột trong 1 lượt" vẫn chưa đạt, chờ chủ dự án chọn |
| Kiến Công 6 (D-151) | xong, 2 kiến hạ 1 chuột trong 1 lượt 89%; chờ chủ dự án chơi thử màn 1, 2 |
| Sóc Thủ 8 (D-152) | xong, bài thử đổi theo; chờ chủ dự án chơi thử màn 3, 4 |
| Sóc Thủ 10 (D-153) | xong, bài thử đổi theo; chờ chủ dự án chơi thử |
| Bảng mục tiêu cân bằng có bài thử tự kiểm (D-154) | xong: 15 mục tiêu, đạt cả 15; đã thử cố tình đổi số thì bài thử báo đúng chỗ vỡ |
| Mục tiêu sau nâng cấp và bảng kiến nâng cấp đánh xe (D-155) | xong: 17/17 mục tiêu đạt |
| Tính theo nâng cấp đầy ở vùng 1 (D-156) | xong: 18/18 mục tiêu đạt; "2 kiến hạ 1 chuột" chỉ đúng ở bản Dễ hoặc Thường đã nâng đầy |
| Giả lập màn 2, 3, 4 (npm run gia-lap); màn 3 cho máy gọi quân (D-157) | xong: gọi quân đều tay thắng cả ba màn, không gọi quân thì thua; chờ chủ dự án chơi thử màn 3 |
| Câu nhắc gọi quân màn 2 (D-158) | xong: vòng 1 đến 4, đã xem trong game ở khung điện thoại hẹp; chờ chủ dự án chơi thử |
| Dắt tay màn 1 (D-159), khoá bản đồ màn 1 (D-160) | xong: chơi thử trên trình duyệt, bài thử luật và e2e (3 cỡ điện thoại) qua; thử lưu đè màn 1 bị từ chối; chờ chủ dự án chơi thử |
| Quân vào trận đi vào từ mép bản đồ (D-161) | xong: thấy sóc màn 3 đi vào ở vòng 3 trên trình duyệt; bài thử đường vào cho mọi quân tới muộn ở 10 màn; chờ chủ dự án chơi thử |
| Bộ binh vào đồ đạc, nước tốn 2 bước (D-162) | xong: giả lập màn 2, 3, 4 và bảng cân bằng không lệch; chờ chủ dự án chơi thử |
| Máy địch gọi quân mặc định ở mọi màn (D-163) | xong: màn 5, 6, 7 bật; giả lập màn 5 thắng 99% ở vòng 16, màn 6 không đổi |
| Quân bay bay qua gầm, không đáp (D-164) | xong: thử vẹt bay qua dải gầm bàn ở màn 5 trên trình duyệt; bài thử luật mới |
| Vẹt nhỏ Công 80, Thủ 15 (D-165) | xong: bảng cân bằng 18/18; chờ chủ dự án chơi thử |
| Chim sẻ Công 18, Thủ 10 (D-166) | xong: giả lập vẹt và chim sẻ, bảng cân bằng 18/18; chờ chủ dự án chơi thử |
| Máy hiểu luật màn (D-167), bảng luật khi vào màn (D-168) | xong: thử bảng luật màn 6 trên khung điện thoại; giả lập màn 6 thủ 100% (I-701, chờ chủ dự án chọn cách làm khó) |
| Màn 6: 2 chim sẻ vòng 5, máy gọi chim sẻ từ vòng 3 (D-169) | xong; giả lập vẫn thủ 100%, chờ chủ dự án chọn cách làm khó (I-701) |
| Màn 6: nhà phải giữ là nhà to ô (5, 13), luật holdAt (D-170); công cụ vẽ không lưu đè bản mới hơn (D-171) | xong; giả lập vẫn thủ 100%, chờ chủ dự án chọn cách làm khó tiếp (I-701) |
| Máy đánh màn thủ như phe tấn công (D-172, I-704) | xong; màn 6 không gọi quân thì thua 67%; chờ chủ dự án chơi thử |
| Máy không đứng chắn nhà chuột cần chiếm (D-173) | xong; chờ chủ dự án chơi thử |
| Màn 6 bản chủ dự án vẽ lại (hai khối đồ đạc); khôi phục nhà to phải giữ, 2 chim sẻ vòng 5, chim sẻ từ vòng 3 sau khi bản nháp cũ đè lần 2 | xong; giả lập: không gọi quân thua 70%, gọi đều tay thua 3% |
| Màn 6 vẽ lại lần 3; vòng 5 là 2 chuột vào từ hai bên tường (D-174) | xong; không gọi quân thua 64%, gọi đều tay thắng 100% |
| Màn 6: bỏ thắng sớm bằng một nhà ở cửa sổ, phải chiếm hết nhà (D-175) | xong; chờ chủ dự án chơi thử |
| Máy màn thủ tấn công liên tục, bảo vệ chuột, chặn nhà gọi quân của người chơi (D-176) | xong; chờ chủ dự án chơi thử |
| Màn 6 vẽ lại lần 4: nhà lớn giữa phòng, địch đánh hai phía (D-177) | xong; chạy thử trong trình duyệt được; chờ chủ dự án chơi thử |
| Màn 6: nhà giữa phòng thành nhà to (D-178) | xong; gọi dè dặt thua 40%, chờ chủ dự án chơi thử xem có khó quá không |
| Bỏ mọi giới hạn gọi quân của máy, ưu tiên quân mạnh (D-179) | xong; gọi quân dè dặt thì màn 2 đến 5 thua 40 đến 100%, chờ chủ dự án chơi thử |
| Máy hung hăng chỉ từ màn 6, màn 2 đến 5 giữ D-130; nút "Máy hung hăng" trong công cụ vẽ (D-180) | xong; chờ chủ dự án chơi thử |
| Độ khó Thường, Khó, Siêu khó với bản đồ riêng, mở khoá theo bản trước (D-183) | xong phần game và công cụ vẽ; chờ chủ dự án vẽ bản đồ Khó, Siêu khó |
| Sao theo độ khó (D-184); Siêu khó mặc định máy hung hăng (D-185) | xong |
| Mục tiêu độ khó theo tỉ lệ thắng và bảng độ khó tự động, trang Độ khó (D-186) | xong công cụ; chỉnh từng màn cho đạt mục tiêu là việc tiếp theo |
| Mức máy 1 đến 3 cộng chỉnh tay (D-187); chỉnh màn 4, 5 cho đạt mục tiêu | xong; màn 3 và màn 6 đến 10 còn lại (cần sửa bản đồ hoặc chơi thử) |
| Bản Khó, Siêu khó màn 6 đến 9, chỉnh số máy màn 6, 9 (D-188) | xong bản đầu; màn 8 và màn 7, 9 cần chủ dự án chơi thử |
| Sương mù chỉ ở một số màn, mặc định không có (D-125, thay D-124) | xong, bài thử đổi theo; màn 4 trở lại không có sương mù |
| Mọi màn có sương mù trừ màn 1, 2 vùng 1 (D-124, đã bị D-125 thay) | xong, 1 bài luật và 1 bài giao diện x 3 cỡ điện thoại; Claude đã xem màn 4 mở lại ván dở có sương mù |
| Sương mù (I-669 đến I-672, I-663, D-123) | xong, 7 bài luật, 2 bài cho máy và 6 bài giao diện x 3 cỡ điện thoại; Claude đã xem trong trình duyệt. Màn 4 chưa bật sương mù: bật ở công cụ vẽ bản đồ |
| Vùng nguy hiểm của địch (I-660, D-122) | xong, 2 bài luật và 5 bài giao diện x 3 cỡ điện thoại; Claude đã xem trong trình duyệt |
| Bảng nhỏ chỉ số khi chạm quân (I-667, D-121) | xong, 3 bài giao diện x 3 cỡ điện thoại; Claude đã xem trong trình duyệt cả quân mình đang chọn lẫn quân địch |
| Hiệu ứng quân đi qua từng ô (I-668, D-120) | xong, 5 bài luật dựng đường đi và 6 bài giao diện x 3 cỡ điện thoại, thêm 1 bài cho lượt máy; Claude đã xem quân đang trượt giữa hai ô trong trình duyệt |
| Chạm địch ở xa thì quân tự đi tới ô sát rồi đánh (I-666, D-119) | xong, 5 bài luật cho hàm chọn ô sát và 2 bài giao diện x 3 cỡ điện thoại; Claude đã xem trong trình duyệt |
| Chạm kẻ địch đứng sát để đánh ngay (I-664) và bảng nhỏ thông tin ô (D-118, I-665) | xong, 3 bài giao diện x 3 cỡ điện thoại; Claude đã xem trong trình duyệt đúng tình huống chủ dự án gặp |
| Máy đánh (D-116, D-117): chơi đúng luật, ba hành vi, gọi thêm quân do từng màn bật tắt, lượt máy chạy từng nước có khung cam và tóm tắt | xong: 16 bài luật cho máy (đánh đúng mục tiêu, chiếm nhà, ba hành vi, gọi quân, 60 ván máy đấu máy), 4 bài giao diện x 3 cỡ điện thoại; Claude đã xem máy chơi trong trình duyệt và thử đặt hành vi từ công cụ vẽ bản đồ. Chưa ai chơi thử với máy, các số trong AI_CONFIG là số khởi đầu |
| Sảnh khi mở game, bản gọn (D-191; I-749, I-750, I-754): chủ dự án chọn làm ngay tuần này | xong: 6 bài giao diện x 3 cỡ điện thoại; Claude đã xem trên khung 375 x 812 và 320 x 568 (màn 1, 2, 4, 6, 7, 10, danh sách màn, cài đặt, tắt hình thử); chờ chủ dự án chơi thử |
| Bảng luật bỏ phần Địch tới thêm (D-192) | xong: bài kiểm tra luật sửa theo; Claude đã đọc bảng luật màn 6 trong trình duyệt |
| Câu nhắc thôi báo trước địch tới, trừ màn 3 (D-193): màn 6, 9 cả ba bản | xong: bài kiểm tra mới; Claude đã chạy màn 6 tới vòng 4, câu nhắc hiện khi chim sẻ vừa bay vào; chờ chủ dự án chơi thử |
| Quân vào trận muộn chờ vòng sau mới đi và đánh (D-194) | xong: bài kiểm tra mới; bảng độ khó màn 6, 9 vẫn đạt; Claude đã chạy màn 6 thấy chim sẻ vừa tới đứng yên tới vòng 4; chờ chủ dự án chơi thử |
| Bảng độ khó chấm thêm hoà và độ dài ván (D-195), thêm cột vòng ngã ngũ (D-196); máy đo gọi thả cửa khi thắng thế (D-197) | xong: đã chạy lại cả bảng 80 ván mỗi bản; chờ chủ dự án xem số mục tiêu |
| Máy khôn (D-198): Khó dồn đòn, Siêu khó dồn đòn và nhử, rút về tắt | xong: 4 bài kiểm tra mới; Claude đã thử trên thế cờ nhỏ và chạy lại bảng độ khó; chờ chủ dự án chơi thử bản Khó |
| Tăng số máy Siêu khó màn 5, 6, 9 (D-199) | xong: tỉ lệ thắng về khoảng 40 đến 60%; màn 5, 9 Siêu khó còn hoà nhiều, cần sửa bản đồ; chờ chủ dự án chơi thử |
| Máy cận thị (Thường), đoán nước, bao vây, đổi quân (Siêu khó) (D-200); trang Chơi thử | xong: 4 bài kiểm tra mới, bài thử giao diện 177/177; bảng độ khó chạy lại, chỉnh Siêu khó màn 4, 6; chờ chủ dự án chơi thử theo trang Chơi thử |
| APK bản debug để chơi thử trên điện thoại thật (D-209, I-837): chủ dự án chọn làm ngay | xong: Claude đã cài trên máy ảo Android 15, vào sảnh, vào màn 1, chạm chọn quân được; chưa thử trên máy thật, chưa đo nóng máy và pin |
| Bảng trước trận bản sớm (D-212, I-778): chủ dự án chọn làm ngay | xong: 2 bài giao diện mới x 3 cỡ điện thoại, cả bộ 207/207; Claude đã xem trên khung 375 x 812 và 320 x 568; chờ chủ dự án chơi thử |
| Sảnh bản đầy đủ theo mock 4, số mẫu (D-224, I-870): chủ dự án chọn làm ngay | xong: 4 bài giao diện mới x 3 cỡ điện thoại; Claude đã xem sảnh và mọi tab trên khung 375 x 812 và 320 x 568; chờ chủ dự án chơi thử |
| Bộ nhà thử vùng 1 (I-849): lon sữa, hộp bánh quy, hũ gạo, đèn dầu; bộ biệt thự Đà Lạt (I-851): ca men, hộp bánh mì men, nồi gang men, ấm moka; nút đổi vòng ở Cài đặt | xong bản thử: Claude đã xem trên điện thoại hẹp ở màn 4, 5; chờ chủ dự án chơi thử và chọn bộ |
| Chủ dự án chơi thử, trả lời "đánh nhau có vui không, ván có nhịp không" | chờ |

Cách chạy: `npm install --prefix game` (lần đầu), rồi `npm run dev --prefix game` và mở http://localhost:5173. Vẽ bản đồ: mở http://localhost:5173/editor.html; chơi thử một bản đồ đã lưu: http://localhost:5173/?map=<tên file>. Kiểm tra luật: `npm test --prefix game`. Thử giao diện tự động: `npm run e2e --prefix game` (lần đầu cần `npx playwright install chromium` trong thư mục game). Đổi số ở trang Chỉ số đơn vị thì chạy `node tools/gen-game-data.js`.

Dựng APK debug cho điện thoại Android: `npm run apk --prefix game` (khoảng 1 phút), file ra ở `game/android/app/build/outputs/apk/debug/app-debug.apk`. Cần Android SDK và Android Studio (lấy Java đi kèm). Sửa game xong thì chạy lại lệnh này rồi cài đè lên điện thoại, ván dở vẫn giữ.

Chơi với máy là mặc định; ?ai=0 để hai người chung máy. Chạy nhiều ván máy đấu máy: `SIM_N=200 npx vitest run test/ai.test.ts` trong thư mục game.

Chưa có trong bản này (D-112): máy bay vận chuyển chở quân, xăng tốn khi đi, nâng cấp, hình vẽ thật.

## Nguyên tắc chia phase

- Mỗi phase kết thúc bằng một thứ chơi thử được, và trả lời một câu hỏi.
- Phase sau chỉ bắt đầu khi câu hỏi của phase trước có câu trả lời "được".
- Thứ gì làm game vui thì làm trước; thứ gì giữ chân và kiếm tiền thì làm sau, vì game chưa vui thì không có gì để giữ.

## Mười phase

| Phase | Tên | Làm gì | Chơi thử được gì | Câu hỏi phải trả lời |
|---|---|---|---|---|
| 0 | Lõi đánh nhau | Bản đồ dọc ô vuông, 4 binh chủng của prototype (bộ binh súng, bộ binh chống giáp, xe tăng, máy bay; hình gợi ý là kiến, chó, mèo, bồ câu, xem [thiet-ke/units.md](thiet-ke/units.md) phần 3), di chuyển, tấn công, đổi lượt. Hình khối, hai người chơi chung máy | Một trận đánh trên một bản đồ | Đánh nhau có vui không? |
| 1 | Một ván trọn vẹn | Bảng khả năng (không, yếu, mạnh), công, thủ, máu, địa hình, nhà chính và nhà thường có thanh máu, lương thực, gọi quân, thắng bằng chiếm cứ điểm | Một ván từ đầu tới lúc phân thắng thua | Ván có nhịp không, có kéo lê không? |
| 2 | Đấu với máy | Đối thủ máy, bố trí đầu màn, chọn loài mang vào màn | Một người chơi được một mình | Máy có đủ khôn để ván còn thú vị không? |
| 3 | Vùng 1 | Công cụ dựng màn, 10 màn (D-046, [thiet-ke/vung-1.md](thiet-ke/vung-1.md)), phe địch, hướng dẫn trong màn, tự lưu, chấm sao | Cả vùng 1 từ màn 1 tới màn trùm | Người mới có tự học được cách chơi không? |
| 4 | Hình và tiếng | Hình động vật nhân hoá hơi bựa, hiệu ứng, âm thanh, giao diện | Vùng 1 với hình và tiếng thật | Nhìn một ảnh có nhận ra game mình không? |
| 5 | Mở rộng luật | Nhà cứu thương, nhà phòng thủ, item phụ trợ, xăng | Vài màn dùng nhà mới và item | Luật mới có thêm lựa chọn hay chỉ thêm rối? |
| 6 | Giữ chân, lớp 1 | Thưởng qua màn, cường hoá, shop bằng tiền thắng trận, nhiệm vụ, chơi lại và skip màn đã thắng | Vòng lặp chơi, nhận thưởng, mạnh lên, chơi tiếp | Người chơi có lý do mở game lại không? |
| 7 | Phát hành thử | Đóng gói Android, tối ưu, thử trên máy thật, closed test trên Google Play | Bản cài được trên điện thoại | Người lạ chơi có hiểu và có thích không? |
| 8 | Giữ chân, lớp 2 | Quà hằng ngày, quảng cáo tự nguyện nhận thưởng, thể lực nếu vẫn muốn | Bản có đủ hệ thống kiếm tiền | Thêm các thứ này có làm người chơi khó chịu không? |
| 9 trở đi | Thế giới | Mỗi vùng mới là một bản cập nhật: loài mới, binh chủng mới (thuỷ binh, ...), luật mới của vùng | Từng vùng một | – |

## Ý tưởng nào vào phase nào

| Nhóm ý tưởng | Phase |
|---|---|
| Ba mức khả năng của binh chủng (I-170); công, thủ, máu (I-172); nhà chính, nhà thường, thông số nhà (I-178, I-179, I-182); lương thực (I-183); thắng bằng chiếm cứ điểm (I-174) | 1 |
| Bố trí đầu màn, chọn quân mang vào (I-175, I-176) | 2 |
| Loài theo vùng (I-168), phần thành phố và dưới đất | 3 |
| Hình nhân hoá hơi bựa (I-165) | 4 |
| Item phụ trợ (I-171), nhà cứu thương (I-180), nhà phòng thủ (I-181), xăng (I-183) | 5 |
| Bắt đầu có gì, qua màn được gì (I-184); cường hoá (I-185); shop (I-188); nhiệm vụ (I-189); chơi lại và skip (I-190) | 6 |
| Quà hằng ngày (I-186), quảng cáo (I-187), thể lực (I-191) | 8 |
| Thuỷ binh và các binh chủng khác (I-169), các vùng sau | 9 trở đi |
| Màn có giới hạn thời gian (I-174) | Chưa xếp; tạm bỏ qua |

## Lưu ý

- Chưa ước lượng thời gian cho từng phase. Phase 0 đến 4 gần bằng phần việc của lịch 9 tuần ở bản nháp 2, nhưng luật chơi giờ nhiều hơn nên sẽ dài hơn.
- Theo quy tắc 6, khi bắt đầu một phase thì chia nó thành các tuần và chốt việc của từng tuần ở đây.
- Tài khoản Google Play cần tạo trước phase 7: phí 25 USD một lần; tài khoản cá nhân mới có thể phải chạy closed test trước khi lên production, cần kiểm tra lại quy định lúc đó.

---

## Bản nháp 2 (gác lại)

Lịch 9 tuần (I-022). Gác lại ngày 2026-11-13 vì đổi sang chia theo phase và phạm vi game đã lớn hơn nhiều.

Mục tiêu: một game chiến thuật theo lượt trên bản đồ ô vuông (D-008), bản MVP phát hành được trên Android trong khoảng 9 tuần.

Công nghệ đề xuất: Phaser 3 + TypeScript + Vite, đóng gói Android bằng Capacitor (I-007).

| Tuần | Mục tiêu | Claude làm | Chủ dự án làm |
|---|---|---|---|
| 1 | Prototype lõi | Bản đồ ô vuông, chọn quân, di chuyển, tấn công, đổi lượt; 2 loại quân, 2 người chơi chung máy, hình khối đơn giản | Chơi thử, trả lời "đánh nhau có vui không?" |
| 2 | Luật chơi của MVP | 4 loại quân, địa hình, bảng khắc chế, điều kiện thắng thua | Góp ý cân bằng, chọn bối cảnh game |
| 3 | Đối thủ máy | AI cơ bản biết di chuyển, chọn mục tiêu, chiếm căn cứ | Đấu với máy, báo chỗ máy đánh ngớ ngẩn |
| 4 | Kinh tế | Chiếm công trình, tiền mỗi lượt, mua quân | Quyết định giữ hay bỏ phần kinh tế |
| 5 | Nội dung | 3–5 bản đồ, lưu ván đang chơi, cân bằng | Chơi hết các bản đồ, góp ý độ khó |
| 6 | Hình ảnh và âm thanh | Gắn art, hiệu ứng, âm thanh, giao diện cảm ứng | Chọn phong cách art |
| 7 | Hoàn thiện | Menu, hướng dẫn chơi, cài đặt, sửa lỗi | Đưa bạn bè chơi thử |
| 8 | Đóng gói Android | Build bằng Capacitor, tối ưu, sửa lỗi trên máy thật | Cài Android Studio, thử trên máy thật |
| 9 | Phát hành | Icon, ảnh chụp màn hình, mô tả store, bản build ký số | Tạo tài khoản Google Play, upload game |

### Lưu ý của bản nháp 2

- Tuần 1 quan trọng nhất: phần di chuyển và đánh nhau không vui thì sửa ngay, chưa làm tiếp.
- Tuần 3 (AI) là phần khó đoán thời gian nhất, có thể kéo sang tuần 4.
- Tài khoản Google Play: phí 25 USD một lần; tài khoản cá nhân mới có thể phải chạy closed test trước khi lên production. Cần kiểm tra lại quy định hiện tại trước tuần 7.
- Quảng cáo / mua trong game để sau bản phát hành đầu (I-010).
- Để sau MVP: sương mù, chỉ huy có kỹ năng, chơi online, trình tạo bản đồ, chiến dịch cốt truyện (I-026, I-027, I-029, I-030, I-031).

---

## Bản nháp 1 (gác lại)

Lịch 6 tuần cho một game casual nhỏ (I-011). Gác lại ngày 2026-11-12 vì thể loại đã đổi sang chiến thuật theo lượt.

| Tuần | Mục tiêu | Claude làm | Chủ dự án làm |
|---|---|---|---|
| 1 | Chốt ý tưởng và prototype | Dựng project, code cơ chế chơi chính bằng hình khối đơn giản | Chọn thể loại, chơi thử, trả lời "có vui không?" |
| 2 | Vòng lặp chơi hoàn chỉnh | Điểm số, thua/thắng, chơi lại, độ khó tăng dần | Chơi thử trên điện thoại, góp ý cảm giác điều khiển |
| 3 | Nội dung | Màn chơi, chướng ngại vật, vật phẩm, lưu tiến trình | Quyết định giữ hay bỏ tính năng nào |
| 4 | Hình ảnh và âm thanh | Gắn art, hiệu ứng, âm thanh, menu, cài đặt | Chọn phong cách art (asset miễn phí hoặc tự vẽ) |
| 5 | Đóng gói Android | Build bằng Capacitor, tối ưu hiệu năng, sửa lỗi trên máy thật | Cài Android Studio, thử trên máy thật |
| 6 | Phát hành | Icon, ảnh chụp màn hình, mô tả store, bản build ký số | Tạo tài khoản Google Play, upload game |
