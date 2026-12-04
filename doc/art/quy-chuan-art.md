# Quy chuẩn art và prompt

<!-- Trang sinh bằng tools/gen-prompt-art.js. Đừng sửa tay. -->

Một chỗ duy nhất để tạo hình cho game bằng AI mà vẫn đồng nhất (D-215). Thay trang [Prompt hình quân](prompt-hinh-quan.md). Nhân dạng lấy theo hình đang có trong game (D-214). Thiết kế tổng thể ở trang [Thiết kế art](thiet-ke-art.md).

Mỗi khung chữ có **nút Chép** ở góc: bấm rồi dán nguyên khối vào công cụ. Prompt viết tiếng Anh vì công cụ hiểu tiếng Anh tốt nhất.

## 1. Năm bước để ra hình đồng nhất

1. **Chọn một công cụ và một phiên bản cho cả bộ.** Trộn nhiều công cụ thì nét sẽ lệch dù dùng cùng prompt.
2. **Đính kèm hình mẫu.** Tải [bảng mẫu cả bộ](art-mau/bang-mau.png) làm hình mẫu nét vẽ, và hình riêng của con đang làm (nút "Hình mẫu" ở mỗi mục) làm hình mẫu nhân vật. Đây là cách giữ đồng nhất tốt nhất, hơn mọi câu chữ.
3. **Dán nguyên khối prompt.** Không rút gọn, không thêm tính từ. Muốn đổi tư thế thì chỉ thay dòng `Pose:` (mục 5).
4. **Kiểm theo danh sách ở mục 9.** Không đạt thì tạo lại, đừng sửa tay từng chút.
5. **Lưu lại công thức:** công cụ, phiên bản, seed, prompt của hình được chọn, để tạo tư thế sau vẫn ra đúng con.

## 2. Quy chuẩn bắt buộc

| Mục | Quy định |
|---|---|
| Nét vẽ | Hình phẳng (vector), viền nâu xám đậm đều nét, một tông đổ bóng. Không pixel, không 3D, không vẽ sơn dầu |
| Viền nhãn dán | Quân có viền trắng dày; ô địa hình **không** có |
| Góc nhìn | Quân và nhà: 3/4 từ trên xuống. Ô địa hình: nhìn thẳng từ trên, đồ cao thấy thêm mặt trước |
| Ánh sáng | Từ trên bên trái |
| Màu phe | Trong nhà xanh dương `#3d7be0`; Ngoài vườn xanh lá `#4f9d47`. Phải nằm trên đồ lớn |
| Dáng hai phe | Trong nhà: đồ mới, bóng, tròn. Ngoài vườn: đồ nhặt, chắp vá băng keo, dây thun, lởm chởm |
| Không vẽ | Đế phe, thanh máu, số con, cờ trên nhà, chữ. Game tự vẽ |
| Nền khi tạo | Một màu hồng cánh sen `#ff00ff` để tách nền (không màu nào của quân trùng). Công cụ xuất được nền trong suốt thì thay câu nền bằng `transparent background` |
| Cỡ giao | Quân, nhà: vuông, từ 512 x 512, nền trong suốt sau khi tách. Phải đọc được khi thu về 48 x 48 và chuyển đen trắng |
| Tên file | Đúng mã (`kien`, `nha-to`, ...). Tư thế thêm đuôi: `kien-danh`, `kien-ngu` |
| Bản quyền | Không ghi tên game khác, tên hoạ sĩ, nhãn hiệu vào prompt (D-008) |

## 3. Dán vào từng công cụ

Tên tuỳ chọn của các công cụ thay đổi theo phiên bản và mình chưa kiểm lại ngày lập trang; thấy khác thì theo hướng dẫn hiện hành của công cụ.

| Công cụ | Cách dán | Giữ đồng nhất bằng |
|---|---|---|
| ChatGPT, Gemini (tạo hình) | Đính kèm hình mẫu trước, viết "Use the attached images as the exact style and character reference", rồi dán cả khối | Làm tiếp trong cùng cuộc trò chuyện; mỗi lần một hình |
| Midjourney | Dán khối, bỏ chữ đầu dòng nếu muốn; đoạn `AVOID:` đổi thành `--no` kèm danh sách; thêm `--ar 1:1` | `--sref` với bảng mẫu; hình mẫu nhân vật bằng `--cref` (V6) hoặc `--oref` (V7) |
| Stable Diffusion, Leonardo | Đoạn `AVOID:` bỏ vào ô negative prompt | Giữ seed; img2img hoặc hình tham chiếu từ file mẫu, cùng một model |
| PixelLab và công cụ pixel | Chỉ dùng để thử ý. Bộ chính thức là hình phẳng vector (D-190), pixel sẽ lệch cả bộ (I-740) | Không đưa thẳng vào game |

Dùng hình thương mại thì đọc điều khoản của công cụ đang dùng trước khi phát hành.

## 4. Prompt quân

Mỗi khối gồm: nét vẽ chung, phe, nhân dạng, xe, tư thế đứng, đầu ra, phần cần tránh.

### Kiến · Trong nhà, bộ binh

![Kiến](../../game/public/art/kien.svg)

Mã file: `kien`. Nhân dạng: kiến đỏ nâu sẫm, ba đốt rõ, mắt trắng to tròn; mũ nắp chai xanh dương có mép răng cưa, hai râu chui qua lỗ trên mũ; ba lô xanh dương nhỏ; súng đồ chơi xám đầu cam. Ba con giống hệt nhau, con đầu to hơn. [Hình mẫu](art-mau/kien.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole group,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color royal blue #3d7be0 on the large items.
Character design (keep exactly the same in every image): three identical ants, dark red-brown body
with three clearly separated round segments, six thin black legs, big round white eyes with black pupils,
a royal blue bottle-cap helmet with crimped edges on each ant, two black antennae poking out
through holes in the helmet, a small royal blue backpack, a grey toy rifle with an orange tip.
The front ant is one and a half times bigger than the two behind it.
Pose: marching in a tight line toward the viewer, the front ant standing proudly and saluting.
OUTPUT: one single image, square 1:1, group centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described.
```

### Chuột cống · Ngoài vườn, bộ binh

![Chuột cống](../../game/public/art/chuot-cong.svg)

Mã file: `chuot-cong`. Nhân dạng: chuột lông xám đậm, bụng xám nhạt, tai tròn to lòng hồng, mũi hồng, đuôi dài hồng; mắt đen, một bên mày nhướng; răng cửa trắng lộ khi cười nhếch mép; mũ lon thiếc móp có chiếc lá xanh cắm trên; khăn xanh lá quàng cổ; ná cao su gỗ. [Hình mẫu](art-mau/chuot-cong.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole character,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): one chunky street rat with dark grey fur
and a light grey belly, big round ears with pink insides, pink nose, long bare pink tail,
small black eyes with one raised eyebrow, two white front teeth showing in a crooked grin,
a dented silver tin-can helmet with one green leaf stuck on top, a leaf green bandana tied around the neck,
a wooden Y-shaped slingshot with a red rubber band in its right paw.
Pose: crouching low, ready to pounce, tough street-fighter attitude.
OUTPUT: one single image, square 1:1, character centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Chó · Trong nhà, xe jeep

![Chó](../../game/public/art/cho.svg)

Mã file: `cho`. Nhân dạng: chó nhỏ lông vàng nâu, mõm và ngực trắng, tai cụp nâu sẫm, mắt nâu, lưỡi hồng; không đội mũ, đeo kính bảo hộ trên trán; khăn xanh dương. Xe máy đồ chơi vỏ nhựa xanh dương bóng, bánh đen to, súng bắn nước trong suốt bình nước xanh nhạt. [Hình mẫu](art-mau/cho.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole vehicle and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color royal blue #3d7be0 on the large items.
Character design (keep exactly the same in every image): one small dog with golden tan fur,
white muzzle and white chest, dark brown floppy ears, brown eyes, pink tongue,
no hat, a pair of clear goggles pushed up on its forehead, a royal blue bandana around its neck.
Vehicle (always the same): a toy motorbike with a glossy royal blue plastic body, two chunky black wheels,
silver handlebars, a clear plastic water squirt gun with a light blue water tank mounted on the front.
Pose: riding fast and leaning forward, ears flapping in the wind, mouth open barking happily.
OUTPUT: one single image, square 1:1, vehicle and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Sóc · Ngoài vườn, xe jeep

![Sóc](../../game/public/art/soc.svg)

Mã file: `soc`. Nhân dạng: sóc lông cam nâu, bụng kem, đuôi to xù cam có chóp sẫm, má phồng vì ngậm hạt, mắt đen to; không đội mũ; khăn xanh lá. Xe scooter đồ chơi cũ màu xanh lá bạc, dán băng keo xám, bánh nắp chai, tháp ná bắn hạt dẻ phía trước, giỏ hạt phía sau. [Hình mẫu](art-mau/soc.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole vehicle and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): one squirrel with orange-brown fur,
a cream belly, a huge fluffy orange tail with a darker tip, puffed cheeks stuffed with nuts,
big shiny black eyes, no hat, a leaf green bandana around its neck.
Vehicle (always the same): an old faded leaf green toy scooter patched with grey duct tape and rubber bands,
bottle-cap wheels, a wooden slingshot turret on the front loaded with an acorn,
a small wicker basket of acorns on the back.
Pose: driving at full speed, one paw waving, wide excited eyes, a few acorns bouncing out of the basket.
OUTPUT: one single image, square 1:1, vehicle and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Mèo · Trong nhà, xe tăng

![Mèo](../../game/public/art/meo.svg)

Mã file: `meo`. Nhân dạng: mèo mướp cam, vằn cam sẫm trên lưng và đuôi, mõm, ngực và bốn chân trắng, mắt xanh lá lim dim, mũi hồng; không đội mũ; vòng cổ xanh dương có chuông vàng nhỏ. Robot hút bụi tròn, vỏ xanh dương bóng, vòng cản trắng, pháo xám ngắn phía trước, hai chổi đen hai bên. Tay cầm game màu trắng. [Hình mẫu](art-mau/meo.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole vehicle and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color royal blue #3d7be0 on the large items.
Character design (keep exactly the same in every image): one chubby orange tabby cat,
bright orange fur with darker orange stripes on the back and tail, white muzzle, white chest
and four white paws, half-closed green eyes, pink nose, a small smug smirk,
no hat and no helmet, a royal blue collar with a small gold bell, holding a white game controller.
Vehicle (always the same): a round robot vacuum cleaner with a glossy royal blue shell,
a white bumper ring around the edge, a short grey cannon on the front, two black spinning side brushes.
Pose: lounging lazily on top of the vacuum, tail hanging over the side, a small dust cloud behind.
OUTPUT: one single image, square 1:1, vehicle and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters, red, yellow or green vacuum.
```

### Gấu mèo · Ngoài vườn, xe tăng

![Gấu mèo](../../game/public/art/gau-meo.svg)

Mã file: `gau-meo`. Nhân dạng: gấu mèo lông xám, mặt nạ đen quanh mắt, mõm trắng, đuôi khoanh xám đen, bàn tay đen; kính hàn đẩy lên trán (không đội mũ khác); khăn xanh lá; cầm cờ lê bạc. Xe là thùng rác kim loại xám móp sơn vá xanh lá, bánh xích bằng dây thun, ống pháo bằng lõi giấy vệ sinh, dán băng keo, vỏ chuối dính một bên. [Hình mẫu](art-mau/gau-meo.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole vehicle and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): one raccoon with grey fur,
a black mask around the eyes, white muzzle, black-and-grey ringed tail, small black hands,
brown welding goggles pushed up on its forehead and no other hat, a leaf green bandana,
holding a silver wrench, proud inventor grin.
Vehicle (always the same): a heavy junk tank built from a dented grey metal trash can
with leaf green paint patches, a rubber-band track on bottle-cap wheels,
a cardboard paper-towel-tube cannon on top, strips of duct tape, a banana peel stuck on one side.
Pose: sitting in the open lid of the trash can, one hand on the cannon.
OUTPUT: one single image, square 1:1, vehicle and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Vẹt nhỏ · Trong nhà, trực thăng

![Vẹt nhỏ](../../game/public/art/vet.svg)

Mã file: `vet`. Nhân dạng: vẹt yến phụng lông xanh lá tươi, mặt vàng, vằn đen mảnh sau đầu, mỏ cong màu kem, mắt đen; tai nghe phi công xanh dương, không đội mũ khác. Trực thăng làm từ quạt bàn nhỏ vỏ xanh dương, cánh quạt trắng làm cánh quạt trên, súng máy đồ chơi xám dưới mũi. [Hình mẫu](art-mau/vet.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole aircraft and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color royal blue #3d7be0 on the large items.
Character design (keep exactly the same in every image): one little budgie parakeet
with bright green body feathers, a yellow face, thin black stripes on the back of the head,
a cream curved beak, shiny black eyes, a royal blue pilot headset and no other hat.
Vehicle (always the same): a toy helicopter made from a small desk fan with a glossy royal blue body,
white fan blades spinning on top as the rotor, a short tail boom, a grey toy machine gun under the nose.
Pose: flying, squawking with its beak wide open, motion lines around the rotor,
a soft shadow on the ground far below.
OUTPUT: one single image, square 1:1, aircraft and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Chim sẻ · Ngoài vườn, trực thăng

![Chim sẻ](../../game/public/art/chim-se.svg)

Mã file: `chim-se`. Nhân dạng: chim sẻ nhỏ lông nâu, cánh có vằn nâu sẫm, má trắng, mảng đen dưới mỏ, mỏ ngắn xám, mắt đen; mỗi con một khăn xanh lá nhỏ, không đội mũ. Ba con giống hệt nhau. Tàu lượn gấp từ giấy báo cũ, cánh dán băng keo, cánh quạt làm từ ống hút gập. [Hình mẫu](art-mau/chim-se.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole group and aircraft,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): three identical little house sparrows,
brown feathers with dark brown streaks on the wings, white cheeks, a black bib under the beak,
short grey beaks, black eyes, each with a tiny leaf green bandana and no hat.
Vehicle (always the same): a glider folded from old grey newspaper, wings patched with duct tape,
a bent striped drinking-straw propeller on the nose.
Pose: flying, two sparrows squabbling over a breadcrumb while the third steers, a few feathers flying,
a soft shadow on the ground far below.
OUTPUT: one single image, square 1:1, group and aircraft centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described.
```

### Bồ câu · Trong nhà, máy bay vận chuyển

![Bồ câu](../../game/public/art/bo-cau.svg)

Mã file: `bo-cau`. Nhân dạng: bồ câu xám tròn, cổ ánh tím xanh lục, hai vằn đen trên cánh, mắt cam, mỏ xám có mấu trắng; kính phi công tròn, khăn quàng xanh dương, không đội mũ. Máy bay xốp trắng, đầu cánh xanh dương, cánh quạt nhựa đỏ, ghế chở nhỏ có dây an toàn phía sau. [Hình mẫu](art-mau/bo-cau.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole aircraft and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (indoor): clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color royal blue #3d7be0 on the large items.
Character design (keep exactly the same in every image): one plump grey pigeon
with an iridescent purple and green neck, two black bars on each wing, orange eyes,
a grey beak with a white bump, round brown pilot goggles, a royal blue scarf, no hat.
Vehicle (always the same): a white foam toy airplane with royal blue wing tips,
a red plastic propeller, and an empty little cargo seat with a seatbelt in the back.
Pose: flying, looking sideways with a curious gossipy expression, a soft shadow on the ground far below.
OUTPUT: one single image, square 1:1, aircraft and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Ngỗng · Ngoài vườn, máy bay vận chuyển

![Ngỗng](../../game/public/art/ngong.svg)

Mã file: `ngong`. Nhân dạng: ngỗng trắng, mỏ và chân cam, mày cau giận, mắt xanh đen nhỏ; khăn xanh lá, không đội mũ. Máy bay làm từ thùng các-tông nâu, cánh dán băng keo xám, cánh quạt bằng nắp chai, thùng hàng trống buộc dây phía sau. [Hình mẫu](art-mau/ngong.png)

```
STYLE: cute funny cartoon mobile game unit sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole aircraft and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
chunky readable silhouette, big expressive face, slightly goofy,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): one white goose with an orange beak
and orange feet, angry slanted eyebrows, small dark blue eyes, a leaf green bandana, no hat.
Vehicle (always the same): an airplane made from a brown cardboard box, wings patched with grey duct tape,
a bottle-cap propeller, an empty cargo crate tied on the back with string.
Pose: flying, neck stretched forward, honking aggressively, a soft shadow on the ground far below.
OUTPUT: one single image, square 1:1, aircraft and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

### Gấu mèo đầu đàn · Ngoài vườn, trùm vùng 1

![Gấu mèo đầu đàn](../../game/public/art/gau-meo-dau-dan.svg)

Mã file: `gau-meo-dau-dan`. Nhân dạng: như gấu mèo thường (lông xám, mặt nạ đen, đuôi khoanh) nhưng to và béo hơn; vương miện làm từ lon cá ngừ vàng; áo choàng xanh lá làm từ túi ni-lông rách; cầm đùi gà như quyền trượng. [Hình mẫu](art-mau/gau-meo-dau-dan.png)

```
STYLE: cute funny cartoon mobile game boss sticker, flat vector illustration,
thick dark brown-grey outline of even weight, thick white sticker border around the whole vehicle and rider,
simple cel shading with exactly one shadow tone, soft light from the top left,
3/4 top-down view seen from slightly above, face turned toward the viewer,
big heavy imposing readable silhouette, funny rather than scary,
tiny-world feeling: gear made from real household objects seen from an ant's point of view.
TEAM (garden): scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown colors, team color leaf green #4f9d47 on the large items.
Character design (keep exactly the same in every image): one big fat raccoon king with grey fur,
a black mask around the eyes, white muzzle, black-and-grey ringed tail,
a crown made from a golden tuna can with zigzag cut edges, a leaf green cape made from a torn plastic bag,
holding a chicken drumstick like a scepter, smug lazy grin.
Vehicle (always the same): a junk throne-tank built from two stacked dented grey trash cans
and an old office chair on rubber wheels, two paper-towel-tube cannons, a pile of shiny bottle caps as treasure.
Pose: lounging on the throne, belly out, looking down at the viewer.
OUTPUT: one single image, square 1:1, vehicle and rider centered and filling about 85% of the frame,
nothing cropped, isolated on a solid flat pure magenta #ff00ff background (for easy cut-out),
no ground, no base, no health bar, no numbers, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, gradient mesh, painterly, pixel art, gore, blood, scary, text, letters, numbers, watermark, logo, signature, busy background, scenery, floor, circle base, health bar, UI frame, cropped, blurry, thin lines, tiny details, random color variations, different breeds, extra hats or accessories not described, multiple characters.
```

## 5. Tư thế

Lấy khối prompt của con đó, **chỉ thay dòng `Pose:`**, đính kèm hình đứng đã chọn làm hình mẫu. Vẽ trước: đứng, đánh, ngủ gật (I-845).

| Tư thế | Cho quân nào | Dòng thay vào |
|---|---|---|
| Đứng (hình trong bảng) | Mọi quân | Giữ dòng Pose có sẵn |
| Đánh | Quân đánh được | `Pose: attacking, firing its weapon with strong recoil, small cartoon muzzle flash and motion lines.` |
| Ngủ gật (đã đi) | Mọi quân | `Pose: sitting down and dozing off, eyes closed, fully relaxed, small snot bubble, no letters.` |
| Bị đánh | Mọi quân | `Pose: getting hit, flinching with squeezed eyes, a few stars and a puff of dust.` |
| Né | Mọi quân | `Pose: dodging dramatically, leaning far back in slow motion, wide surprised eyes.` |
| Bị hạ, bộ binh | Kiến, chuột | `Pose: running away in comic panic waving a tiny white flag, sweat drops, no injury.` |
| Bị hạ, xe | Xe jeep, xe tăng | `Pose: the vehicle falls apart with wheels popping off while the animal jumps out and runs away, no injury.` |
| Bị hạ, máy bay | Trực thăng, vận chuyển | `Pose: the aircraft spins down trailing cartoon smoke while the animal floats away under a tiny parachute, no injury.` |
| Chiếm nhà | Kiến, chuột | `Pose: proudly planting a popsicle-stick flag into the ground.` |
| Ăn mừng | Bảng thắng | `Pose: celebrating victory, jumping with arms up, confetti made of paper scraps.` |
| Tiu nghỉu | Bảng thua | `Pose: sulking, head hanging low, one small tear, funny rather than sad.` |
| Chân dung | Tab Bầy thú | `Pose: head and shoulders portrait, looking straight at the viewer with a signature expression.` |

## 6. Prompt nhà

Nhà dùng chung mọi vùng và không mang màu phe (D-055, D-190).

### Cách thiết kế một ngôi nhà

Khi chơi, ô nhà bị che gần hết: **cờ chủ nhà che góc trên phải, quân đứng trên che phần giữa và dưới**, thanh chiếm nhà nằm ở đáy. Vì vậy:

1. **Nhận ra bằng phần đỉnh.** Mép trên, nhất là phía trái, phải đủ để biết nhà gì: nắp mở, nắp màu, nắp vung, cổ chai.
2. **Cỡ tăng theo giá trị.** Nhà nhỏ chiếm khoảng 70% ô và thấp; nhà to bè ngang hơn; nhà lớn đầy ô và cao nhất. Nguồn xăng đứng riêng một kiểu: cao và gầy.
3. **Mỗi loại một màu chủ đạo:** nâu các-tông, đỏ cam, trắng, vàng. Chuyển đen trắng vẫn phải khác nhau về dáng.
4. **Có cửa** ở nhà gọi được quân và nhà chiếm được, để nhìn là biết "vào được".
5. **Không dùng xanh dương, xanh lá** làm mảng lớn: đó là màu phe.
6. **Là đồ thật trong nhà** đúng chất vùng, nhìn từ tầm con kiến.

### Làm từng bước

1. Chọn đồ vật cho cả bốn loại cùng lúc (bảng dưới), để cả bộ cân nhau.
2. Chép prompt của loại đó, thay dòng `OBJECT:` bằng đồ muốn thử, đính kèm [bảng mẫu](art-mau/bang-mau.png).
3. Mỗi loại tạo bốn phương án, chọn một.
4. Đặt bốn hình cạnh nhau, thu về 48 x 48, chuyển đen trắng: còn phân biệt được thì nhận.
5. Dán thử cờ ở góc trên phải và một con quân lên giữa: đỉnh còn nhận ra không.

### Phương án đồ vật cho vùng 1

| Loại | Đang có | Phương án khác |
|---|---|---|
| Nhà nhỏ | Thùng các-tông | Lon sữa đặc rỗng |
| Nhà to | Hộp giày | Hộp bánh quy thiếc |
| Nhà lớn | Nồi cơm điện | Hũ gạo sành |
| Nguồn xăng | Chai dầu ăn | Đèn dầu cũ |

Bộ khác này và bộ biệt thự Đà Lạt (ca men, hộp bánh mì men, nồi gang men, ấm moka, I-851) đã có bản thử trong game: chạm "Bộ nhà" ở sảnh, Cài đặt để đổi vòng. So ba bộ, cả lúc có cờ, có quân đứng đè và thu nhỏ đen trắng, ở [bảng so sánh](art-mau/nha-so-sanh.png). Chờ chủ dự án chơi thử rồi chọn.

Prompt đầy đủ cho các phương án khác:

**Nhà nhỏ: Lon sữa đặc rỗng**

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: an empty condensed milk tin can with its lid bent open and a rounded door cut into it.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

**Nhà to: Hộp bánh quy thiếc**

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a wide round butter cookie tin with its lid slightly shifted, a rounded door and two small windows.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

**Nhà lớn: Hũ gạo sành**

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a big glazed clay rice jar with a wooden lid, rice grains spilling at the base and a rounded door.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

**Nguồn xăng: Đèn dầu cũ**

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: an old glass oil lamp filled with golden oil, with a small tap dripping into a bottle cap.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

Bốn khối dưới đây là prompt của **bộ đang dùng**.

### Nhà nhỏ

![Nhà nhỏ](../../game/public/art/nha-nho.svg)

Mã file: `nha-nho`.

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a small brown cardboard box with its two top flaps open, a strip of tape down the front and a rounded door cut into it.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

### Nhà to

![Nhà to](../../game/public/art/nha-to.svg)

Mã file: `nha-to`.

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a wide cream colored shoe box with an orange-red lid as its roof, a rounded cut-out door and two small square cut-out windows.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

### Nhà lớn

![Nhà lớn](../../game/public/art/nha-lon.svg)

Mã file: `nha-lon`.

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a white household electric rice cooker with a domed lid, a thin line of steam, a pink dotted trim, a small black control panel with a red and a yellow light, and a rounded door at the front.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

### Nguồn xăng

![Nguồn xăng](../../game/public/art/nha-xang.svg)

Mã file: `nha-xang`.

```
STYLE: cute cartoon mobile game building, flat vector illustration, thick dark brown-grey outline,
simple cel shading with one shadow tone, soft light from the top left, 3/4 top-down view seen from slightly above,
tiny-world feeling: a real household object seen from an ant's point of view.
OBJECT: a bottle of golden cooking oil with a red cap and an orange label, a small grey tap on its side dripping into a bottle cap.
No team colors and no flag: the game adds flags itself.
OUTPUT: one single object, square 1:1, centered, filling about 85% of the frame, isolated on a solid flat pure magenta #ff00ff background,
no ground, no characters, no text. Must stay readable when shrunk to 48x48 pixels.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, flags, text, letters, brand names, logo, busy background, thin lines, tiny details.
```

## 7. Prompt ô địa hình theo phòng

Mỗi phòng một lần tạo ra đủ năm ô: sàn, thảm, gầm, đồ đạc, nước. Cắt từng ô, giao 256 x 256, tên `san`, `tham`, `gam`, `dodac`, `nuoc` trong thư mục của phòng (phòng bếp nằm ở thư mục gốc).

### Màn 1: Bếp

Thư mục: `art/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: cream traditional Vietnamese encaustic cement tiles with a pale teal flower; very pale, low contrast.
TILE 2 rug: red rug with a diamond pattern; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a wooden kitchen cabinet; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: top of a wooden kitchen cabinet with a knob; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on the tiles; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 2: Phòng ăn

Thư mục: `art/phong-an/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: pale jade green encaustic cement tiles; very pale, low contrast.
TILE 2 rug: moss green rug with a yellow border; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a dining table; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a table covered with a red checkered cloth; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on the tiles; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 3: Phòng khách

Thư mục: `art/phong-khach/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: honey colored wooden floor boards; very pale, low contrast.
TILE 2 rug: red patterned rug; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a moss green fabric sofa; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a walnut wood shelf; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on wood; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 4: Gara

Thư mục: `art/gara/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: grey cement floor with faint oil stains; very pale, low contrast.
TILE 2 rug: ribbed black rubber mat; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a metal shelf; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a metal shelf with paint cans and a toolbox; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on cement; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 5: Gác mái

Thư mục: `art/gac-mai/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: rough dark wooden planks with old nails; very pale, low contrast.
TILE 2 rug: an old patchwork blanket; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under stacked old junk; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: an old chest with iron straps; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on planks; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 6: Phòng ngủ

Thư mục: `art/phong-ngu/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: light wooden floor boards; very pale, low contrast.
TILE 2 rug: fluffy pink rug with polka dots; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a bed with a hanging blanket edge; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a white painted bedside cabinet; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on wood; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 7: Hành lang

Thư mục: `art/hanh-lang/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: two-tone checkered floor tiles; very pale, low contrast.
TILE 2 rug: a long dark red runner rug with stripes; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a shoe cabinet; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a shoe cabinet with a pair of flip-flops on top; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a small water puddle on tiles; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 8: Phòng tắm

Thư mục: `art/phong-tam/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: small white and pale blue ceramic mosaic tiles; very pale, low contrast.
TILE 2 rug: a green bath mat with wave pattern; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a washbasin cabinet; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a white washbasin cabinet; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: water covering the whole tile with ripples; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 9: Hiên sau

Thư mục: `art/hien-sau/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: red terracotta Vietnamese patio tiles; very pale, low contrast.
TILE 2 rug: a coconut fibre doormat; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a wooden bench; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a plant pot with leaves; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a rain water puddle; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

### Màn 10: Góc vườn

Thư mục: `art/goc-vuon/`.

```
STYLE: flat vector tile set for a mobile strategy game, tiny-world house seen from an ant's point of view,
top-down view, soft light from the top left, simple shapes, thin soft outlines.
LAYOUT: five square tiles of equal size in one horizontal row, small gaps between them, each tile seamless with copies of itself.
TILE 1 floor: short green grass; very pale, low contrast.
TILE 2 rug: a soil garden bed with small sprouts; slightly darker than the floor, never blue.
TILE 3 hideout: dark space under a bushy shrub; clearly dark inside, with a furniture edge across the top.
TILE 4 raised furniture: a plant pot with leaves; show both the top surface and the front face so it reads as a raised block.
TILE 5 water: a muddy water puddle; blue with a visible ripple or puddle edge.
READABILITY: the background must stay calm and muted so that unit stickers placed on top stand out.
OUTPUT: solid flat pure magenta #ff00ff between the tiles, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, animals, text, high contrast patterns, thick white sticker borders, cardboard boxes.
```

## 8. Prompt giao diện và tranh

### Bộ biểu tượng

Thay emoji. Cắt từng ô thành từng file.

```
STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.
SUBJECT: a sheet of 12 game icons in a 4x3 grid, all the same size and style:
small sack of rice (food), bottle of golden cooking oil (fuel), padlock, cog wheel (settings), wrapped gift,
gold five-pointed star, empty star outline, curved undo arrow, warning triangle, popsicle-stick flag,
pointing cartoon hand, house made of a cardboard box.
OUTPUT: each icon isolated with a thick white sticker border on solid flat pure magenta #ff00ff, no text.
AVOID: realistic, photo, 3d render, pixel art, text, letters, numbers, gradients, thin lines.
```

### Nút và thẻ

Nút chính kiểu kẹo, nút phụ, thẻ kem, bảng trượt. Chữ do game viết.

```
STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.
SUBJECT: a UI kit sheet: one big green candy-like primary button with a darker bottom edge and white rim,
one dark secondary rounded button with white rim, one cream colored card panel #fffaf0 with soft shadow,
one slide-up bottom sheet panel with a small grab handle, one dark pill label.
All elements empty, ready to be stretched.
OUTPUT: elements well separated on solid flat pure magenta #ff00ff, no text.
AVOID: text, letters, icons inside buttons, realistic, 3d render, glossy plastic, thin lines.
```

### Nền sảnh theo phòng

Thay [ROOM] bằng một phòng trong bảng ở mục 7. Chừa giữa và dưới cho thẻ màn, quân, nút.

```
STYLE: flat vector background illustration for a cozy mobile game, tiny-world house seen from an ant's point of view,
giant furniture, soft muted colors, soft light from the top left.
SCENE: [ROOM] floor seen from ant height, giant furniture legs and household objects framing the top and sides.
COMPOSITION: portrait 9:16, the middle and bottom two thirds stay calm and empty for menus and characters.
OUTPUT: full bleed illustration, no characters, no text.
AVOID: realistic, photo, 3d render, pixel art, characters, text, logo, high contrast, clutter in the center.
```

### Màn tải

Hàng kiến khiêng hạt cơm làm thanh tải (I-821). Thanh tải do game vẽ.

```
STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.
SUBJECT: a single row of identical cute ants with royal blue bottle-cap helmets marching to the right,
together carrying one giant grain of cooked rice.
OUTPUT: wide 3:1 image, isolated on solid flat pure magenta #ff00ff, no text.
AVOID: text, letters, realistic, photo, 3d render, scenery.
```

### Chữ tên game

Công cụ AI viết chữ hay sai, nhất là tiếng Việt: chỉ tạo nắp chai trơn, chữ do game đặt lên (I-822).

```
STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.
SUBJECT: seven blank metal bottle caps seen from the front, each a different cheerful color, slightly tilted in different directions.
OUTPUT: caps well separated in one row, isolated on solid flat pure magenta #ff00ff, completely blank, no text.
AVOID: text, letters, numbers, brand names, logos, realistic photo.
```

### Biểu tượng ứng dụng

Phải nhận ra ở cỡ rất nhỏ.

```
STYLE: cozy cartoon mobile game UI, flat vector, thick dark brown-grey outline, rounded chunky shapes,
simple cel shading with one shadow tone, warm household materials, matching cute animal sticker characters.
SUBJECT: close-up face of one cute determined ant wearing a royal blue bottle-cap helmet, huge eyes.
OUTPUT: square 1:1 app icon, face filling the frame, simple warm cream background, no text, no rounded corner mask.
AVOID: text, letters, many characters, small details, realistic, 3d render.
```

## 9. Kiểm hình trước khi nhận

| Câu hỏi | Không đạt thì |
|---|---|
| Thu về 48 x 48 và chuyển đen trắng còn nhận ra con gì không? | Bỏ chi tiết nhỏ, tạo lại |
| Nhìn là biết phe nào (màu và dáng)? | Tăng màu phe trên đồ lớn |
| Đúng nhân dạng: màu lông, mũ, đồ đeo, xe? Có tự mọc thêm đồ không? | Tạo lại, đính kèm hình mẫu |
| Cùng góc nhìn, cùng độ dày nét, cùng hướng sáng với bảng mẫu? | Tạo lại cùng công cụ, cùng bảng mẫu |
| Có chữ, số, đế, bóng nền, khung nào không? | Tạo lại hoặc xoá khi tách nền |
| Đặt cạnh các con khác có to nhỏ hợp lý không? | Chỉnh cỡ khi cắt |
| Ô địa hình ghép bốn ô cạnh nhau có lộ đường nối, có tranh mắt với quân không? | Tạo lại nhạt hơn |

## 10. Đưa hình vào game

1. Tách nền, cắt vuông, đặt tên theo mã.
2. Gửi hình cho Claude: game hiện nạp file SVG ở `game/public/art/`; hình PNG cần sửa một chỗ nhỏ trong code để nạp.
3. Chơi thử trên điện thoại ở ít nhất màn 1 và màn 10 (nền cỏ khó nhất cho phe xanh lá).
4. Hình được nhận thành bản chuẩn mới (D-214): chạy `node tools/gen-art-ref.js` để làm lại bộ hình mẫu.
