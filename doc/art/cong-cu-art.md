# Công cụ art

Trang web, phần mềm và công cụ AI có thể dùng để làm hình cho game. Tra ngày 2026-12-04 bằng tìm kiếm trên mạng. **Giá và điều khoản đổi liên tục**: trước khi trả tiền hoặc phát hành thì mở trang chính thức xem lại. Prompt dùng chung ở trang [Quy chuẩn art](quy-chuan-art.md).

## 1. Nên dùng gì cho game mình

| Việc | Chọn trước | Vì sao |
|---|---|---|
| Tạo hình quân, nhà (thử ý và chọn hình) | ChatGPT hoặc Gemini, chọn **một** | Đính kèm được bảng hình mẫu, sửa bằng lời ngay trong cuộc trò chuyện |
| Cần ra thẳng file vector | Recraft (gói trả phí) | Xuất SVG, đúng loại file game đang nạp |
| Sửa hình, dọn nét | Inkscape (miễn phí) | Mở và sửa trực tiếp file SVG trong game |
| Tách nền hồng | Photopea (trên trình duyệt) hoặc rembg (chạy trên máy) | Miễn phí |
| Khi đã có khoảng 20 hình ưng ý | Cân nhắc Scenario | Dạy một mô hình riêng theo nét của game, đồng nhất hơn viết prompt |
| Chuyển động | Làm bằng code trước (I-845) | Chưa cần mua công cụ nào |

Quy tắc quan trọng nhất: **một công cụ tạo hình cho cả bộ**. Đổi công cụ giữa chừng là lệch nét.

## 2. Công cụ AI tạo hình

| Công cụ | Hợp làm gì | Bản miễn phí và quyền dùng (theo kết quả tra) | Nguồn |
|---|---|---|---|
| ChatGPT (tạo hình của OpenAI) | Quân, nhà, tranh; sửa bằng lời | Điều khoản giao quyền đối với hình tạo ra cho người dùng; câu chữ của bản người dùng thường cần xem lại. Người khác có thể nhận hình na ná | [Điều khoản OpenAI](https://openai.com/policies/terms-of-use/) |
| Gemini (Nano Banana) | Giữ cùng một con qua nhiều tư thế bằng hình tham chiếu | Gói miễn phí có hạn mức; hình có dấu chìm SynthID. Quyền dùng thương mại chưa tra được | [Google giới thiệu](https://blog.google/technology/ai/nano-banana-pro/) |
| Midjourney | Hình đẹp, thử nhiều phương án | Dùng thương mại cần gói trả phí; doanh nghiệp doanh thu trên 1 triệu đô một năm cần gói cao | [Điều khoản](https://docs.midjourney.com/docs/terms-of-service), [dùng thương mại](https://docs.midjourney.com/hc/en-us/articles/27870375276557-Using-Images-Commercially) |
| Recraft | Xuất SVG, bộ biểu tượng, giữ một bộ nét | **Bản miễn phí không được dùng thương mại**, hình thuộc Recraft. Gói trả phí mới có quyền; hình tạo lúc miễn phí không được chuyển quyền khi nâng cấp | [Quyền sở hữu](https://www.recraft.ai/docs/plans-and-billing/commercial-rights-ownership-and-copyright) |
| Leonardo.Ai | Hình game, có ô negative prompt | Bản miễn phí được dùng thương mại nhưng hình **công khai** và Leonardo giữ quyền sở hữu; trả phí mới riêng tư | [Trang Leonardo](https://www.leonardo.ai/news/can-you-use-ai-generated-images-commercially) |
| Adobe Firefly | Tranh nền, chỉnh sửa; Adobe nói dạy trên nội dung có giấy phép | Có bản miễn phí theo lượt mỗi ngày; Adobe cho phép dùng thương mại | [Gói Firefly](https://www.adobe.com/za/products/firefly/plans.html) |
| Scenario | Dạy mô hình theo nét riêng của game | Hình tạo ở gói miễn phí không có quyền thương mại dù sau đó nâng cấp; giá các nguồn ghi khác nhau | [Gói và giá](https://help.scenario.com/en/articles/pricing-plans/) |
| Stable Diffusion, Flux (chạy qua ComfyUI hoặc tương tự) | Toàn quyền điều khiển, giữ seed, hình tham chiếu | Chạy trên máy mạnh có card đồ hoạ; giấy phép tuỳ từng mô hình, đọc trước khi dùng. Chưa tra trong lần này | |
| PixelLab | Pixel art, bảng tư thế | Chỉ dùng thử ý vì bộ chính thức là vector (I-740). Giá chưa xác minh được | |

## 3. Phần mềm vẽ và sửa

Các dòng không có nguồn là hiểu biết chung, chưa tra lại trong lần này.

| Công cụ | Làm gì | Giá |
|---|---|---|
| [Inkscape](https://inkscape.org) | Vẽ và sửa vector, SVG | Miễn phí, mã mở |
| [Affinity](https://canva.com/newsroom/news/all-new-affinity) | Vector, ảnh, dàn trang trong một phần mềm | Miễn phí từ cuối 2025, cần tài khoản Canva; tính năng AI trả phí |
| [Figma](https://www.figma.com) | Thiết kế giao diện, mock màn hình | Có bản miễn phí |
| [Penpot](https://penpot.app) | Thiết kế giao diện, mã mở | Miễn phí |
| [Krita](https://krita.org) | Vẽ tay, tô màu | Miễn phí, mã mở |
| [Photopea](https://www.photopea.com) | Sửa ảnh trên trình duyệt, tách nền | Miễn phí, có quảng cáo |
| [rembg](https://github.com/danielgatis/rembg) | Tách nền hàng loạt trên máy | Miễn phí |
| [Aseprite](https://www.aseprite.org) | Pixel art | Trả một lần |

## 4. Chuyển động

| Công cụ | Làm gì | Giá |
|---|---|---|
| Code trong game (nhún, rung, nhảy lệch) | Đủ cho đi, bị đánh, né | Không tốn thêm |
| [Spine](https://esotericsoftware.com/spine-purchase) | Hoạt ảnh xương khớp cho game | Bản Essential trả một lần, trang chính thức ghi 69 đô (giá thường 99) |
| [Rive](https://rive.app/pricing) | Hoạt ảnh giao diện tương tác | Soạn miễn phí; bản xuất miễn phí có màn chào của Rive |
| DragonBones | Xương khớp, miễn phí | Ít được cập nhật, chưa tra lại |

## 5. Kho hình, phông chữ, màu, nén

| Trang | Lấy gì | Điều kiện |
|---|---|---|
| [Kenney](https://kenney.nl) | Hình game, nút, biểu tượng, âm thanh | CC0, dùng tự do |
| [game-icons.net](https://game-icons.net) | Hàng nghìn biểu tượng | CC BY, **phải ghi công** |
| [OpenGameArt](https://opengameart.org) | Hình và âm thanh | Mỗi tác phẩm một giấy phép, đọc từng cái |
| [itch.io](https://itch.io/game-assets) | Gói hình của hoạ sĩ độc lập | Tuỳ gói |
| [Google Fonts](https://fonts.google.com/?subset=vietnamese) | Phông có tiếng Việt: Baloo 2, Nunito, Quicksand, Be Vietnam Pro | Giấy phép mở |
| [Coolors](https://coolors.co) | Phối bảng màu | Miễn phí cơ bản |
| [Squoosh](https://squoosh.app), [TinyPNG](https://tinypng.com) | Nén ảnh cho app nhẹ | Miễn phí cơ bản |
| [SVGOMG](https://jakearchibald.github.io/svgomg/) | Làm gọn file SVG | Miễn phí |

Hình lấy từ kho phải khớp nét của mình; trộn nhiều kho dễ thành chắp vá. Chỉ nên lấy biểu tượng và nút tạm.

## 6. Thuê người vẽ

| Chỗ tìm | Hợp việc gì |
|---|---|
| ArtStation, Behance | Xem tay nghề, tìm hoạ sĩ nét hợp |
| Fiverr, Upwork | Đặt việc nhỏ theo gói |
| Nhóm hoạ sĩ game Việt Nam trên mạng xã hội | Trao đổi tiếng Việt, hiểu chất đồ gia dụng Việt |

Khi đặt: gửi trang [Thiết kế art](thiet-ke-art.md), [bảng hình mẫu](art-mau/bang-mau.png), danh sách tư thế, và ghi rõ trong thoả thuận là chuyển quyền dùng cho game, kèm file nguồn.

## 7. Bản quyền hình do AI tạo

- Cơ quan bản quyền Mỹ cho rằng hình **chỉ từ câu lệnh** thì không được bảo hộ; phần con người chọn lọc, sửa đáng kể thì có thể được xét từng trường hợp ([phân tích](https://www.jonesday.com/en/insights/2025/02/copyrightability-of-ai-outputs-us-copyright-office-analyzes-human-authorship-requirement)). Luật nước khác, kể cả Việt Nam, chưa tra.
- Hệ quả cho game: được dùng hình chưa chắc đã cấm được người khác chép. Những thứ là bộ mặt của game (linh vật kiến, logo, biểu tượng ứng dụng) nên có người vẽ lại hoặc sửa kỹ, và giữ file các bước làm.
- Không ghi tên game khác, tên hoạ sĩ, nhãn hiệu vào prompt (D-008).
- Lưu lại cho mỗi hình được nhận: công cụ, gói đang trả, ngày, prompt.
- Chợ ứng dụng có thể yêu cầu khai báo nội dung AI; kiểm khi chuẩn bị phát hành.
