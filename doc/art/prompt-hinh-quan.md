# Prompt tạo hình quân

> **Trang cũ.** Từ ngày 2026-12-04 dùng trang [Quy chuẩn art](quy-chuan-art.md) (D-215): prompt mới thống nhất hơn, có hình mẫu và nút chép.

Bộ prompt để đưa vào công cụ tạo hình bằng AI (PixelLab, Midjourney, DALL·E, Stable Diffusion, Gemini, ...), lấy hình ban đầu cho mọi quân đang có trong game: mười loài đợt đầu (D-042) và trùm vùng 1. Hình làm ra dùng để thử cảm giác và làm khuôn cho hoạ sĩ, chưa phải hình cuối.

Prompt viết bằng tiếng Anh vì các công cụ tạo hình hiểu tiếng Anh tốt nhất. Mỗi prompt có lời giải thích tiếng Việt ở trên.

Hướng hình ảnh theo các ý I-722 đến I-740 trong [Sổ ý tưởng](../ideas.md): quân kiểu nhãn dán có viền trắng dày (I-725), hình phẳng nét viền đậm (I-726), hai phe khác nhau cả màu lẫn dáng (I-727), đồ nghề làm từ đồ gia dụng (I-205, I-378), bị hạ không chết thảm (I-383).

## 1. Cách dùng

1. Mục 4 là **prompt đầy đủ**: mỗi quân một khối, chép nguyên khối dán vào công cụ là dùng được. Các khối đã gồm sẵn phần phong cách chung, phần phe, phần nhân dạng và phần cần tránh.
2. Công cụ nào có ô "negative prompt" (Stable Diffusion, Leonardo, PixelLab) thì cắt câu "Avoid: ..." ở cuối khối sang ô đó. Midjourney thì đổi câu đó thành `--no` rồi thêm `--ar 1:1` ở cuối.
3. Tạo xong con đầu tiên mà ưng thì giữ lại seed, hoặc đưa hình đó vào làm hình mẫu (PixelLab: ô hình tham khảo; Midjourney: `--sref` và `--cref`; ChatGPT, Gemini: gửi kèm hình và nói "same character and style as this image"), rồi mới tạo tư thế khác và các con sau. Nên làm Kiến trước vì đó là quân người chơi gặp đầu tiên.
4. Thử độ dễ đọc: thu hình về cỡ 48 x 48 điểm ảnh (cỡ một ô trên điện thoại) rồi chuyển sang đen trắng. Vẫn nhận ra con gì, phe nào thì giữ (I-722).
5. Muốn thêm tư thế (đánh, né, bị hạ, ngủ gật) thì xem mục 5.
6. Hình ưng thì gửi mình, đặt tên theo mã loài (ghi ở đầu mỗi khối, ví dụ `kien`, `chuot-cong`). Mình gắn vào game thay cho hình thử trong `game/public/art/`.

**Vì sao mỗi khối tả con vật kỹ tới vậy (rút ra từ lần thử I-740).** Công cụ tạo hình tự chọn mọi thứ mà prompt không nói. Prompt chuột tả kỹ con chuột nên 16 hình ra cùng một con, chỉ khác tư thế. Prompt mèo chỉ ghi "mèo mướp cam", nên 16 hình ra 16 giống mèo, xe 16 màu, có con còn tự đội mũ. Vì vậy mỗi khối giờ có phần **nhân dạng cố định**: màu lông, vằn, mắt, mũ (hoặc ghi rõ không đội mũ), đồ đeo, xe màu gì; và phần **tư thế** riêng, để đổi tư thế mà không đổi con.

- Muốn nhiều hình **cùng một con**: giữ nguyên khối.
- Muốn nhiều **phương án khác nhau** để chọn mặt: xoá bớt phần nhân dạng, chỉ giữ tên con vật và cái xe.
- Xe và đồ mang màu phe luôn phải đúng màu: Trong nhà xanh dương, Ngoài vườn xanh lá. Xe sai màu làm người chơi nhầm phe.

## 2. Phần phong cách chung

Đã có sẵn trong mọi khối ở mục 4. Để riêng ở đây cho dễ sửa: muốn đổi nét vẽ thì sửa đoạn này rồi thay vào cả bộ.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole character, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, character centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
```

**Bản pixel art.** PixelLab luôn ra pixel art (I-740). Muốn đi hẳn hướng này thì thay đoạn trên bằng đoạn sau trong mọi khối. Viền trắng nhãn dán game tự vẽ thêm được, nên ở bản pixel không bắt buộc.
```
Cute funny pixel art game unit sprite, 64x64, clean dark pixel outline, limited color palette,
simple shading with one shadow tone, 3/4 top-down view seen from slightly above,
character centered and filling the frame, chunky readable silhouette, big expressive face,
slightly goofy and mischievous, plain transparent background, no text, mobile strategy game asset.
```

**Phe Trong nhà:** đồ gia dụng mới, bóng, gọn gàng, dáng tròn; màu ấm; màu phe là xanh dương (#3d7be0, như trong game).
```
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
```

**Phe Ngoài vườn:** đồ nhặt về, chắp vá bằng dây thun, băng keo; dáng lởm chởm; màu đất và lá; màu phe là xanh lá (#4f9d47).
```
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
```

## 3. Những thứ cần tránh

```
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

Quân vẽ một con thì thêm `multiple characters` vào danh sách tránh. Quân vẽ thành nhóm (kiến, chim sẻ) thì không thêm.

Không ghi tên game khác hay tên hoạ sĩ vào prompt: hình phải là của mình (D-008).

## 4. Prompt đầy đủ từng quân

Mỗi quân trên bản đồ hiện 1 đến 3 con đại diện, không vẽ đủ số con (I-226). Quân đông thì vẽ nhóm 3 con, quân ít con thì vẽ 1 con.

Mỗi khối có bốn phần: phong cách, phe, **Character design** (nhân dạng cố định, không đổi giữa các hình), **Pose** (tư thế, đổi được theo mục 5), rồi câu cần tránh.

### Kiến · `kien` · Trong nhà, bộ binh

30 con mỗi đội, rẻ, chiếm nhà nhanh, yếu khi đánh tay đôi (D-053). Chăm chỉ, kỷ luật, đi đâu cũng xếp hàng.

Nhân dạng: kiến đỏ nâu sẫm, ba đốt rõ, mắt trắng to tròn; mũ nắp chai xanh dương có mép răng cưa, hai râu chui qua lỗ trên mũ; ba lô xanh dương nhỏ; súng đồ chơi xám đầu cam. Ba con giống hệt nhau, con đầu to hơn.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole group, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, group centered and filling the frame,
chunky readable silhouette, big expressive faces, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
Character design (keep exactly the same in every image): three identical ants, dark red-brown body
with three clearly separated round segments, six thin black legs, big round white eyes with black pupils,
a royal blue bottle-cap helmet with crimped edges on each ant, two black antennae poking out
through holes in the helmet, a small royal blue backpack, a grey toy rifle with an orange tip.
The front ant is one and a half times bigger than the two behind it.
Pose: marching in a tight line toward the viewer, the front ant standing proudly and saluting.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Chuột cống · `chuot-cong` · Ngoài vườn, bộ binh

20 con, đắt hơn kiến, đánh mạnh: một đội chuột hạ được hai đội kiến (D-053). Ranh mãnh, nhanh, thuộc mọi đường cống. Lần thử I-740 với prompt này đã ra đúng một con, nên giữ gần như nguyên.

Nhân dạng: chuột lông xám đậm, bụng xám nhạt, tai tròn to lòng hồng, mũi hồng, đuôi dài hồng; mắt đen, một bên mày nhướng; răng cửa trắng lộ khi cười nhếch mép; mũ lon thiếc móp có chiếc lá xanh cắm trên; khăn xanh lá quàng cổ; ná cao su gỗ.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole character, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, character centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): one chunky street rat with dark grey fur
and a light grey belly, big round ears with pink insides, pink nose, long bare pink tail,
small black eyes with one raised eyebrow, two white front teeth showing in a crooked grin,
a dented silver tin-can helmet with one green leaf stuck on top, a leaf green bandana tied around the neck,
a wooden Y-shaped slingshot with a red rubber band in its right paw.
Pose: crouching low, ready to pounce, tough street-fighter attitude.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Chó · `cho` · Trong nhà, xe jeep

Xe trinh sát, có 4 con. Trung thành, nóng tính, thấy gì lạ là sủa. Xe là xe máy đồ chơi gắn súng bắn nước (I-378).

Nhân dạng: chó nhỏ lông vàng nâu, mõm và ngực trắng, tai cụp nâu sẫm, mắt nâu, lưỡi hồng; không đội mũ, đeo kính bảo hộ trên trán; khăn xanh dương. Xe máy đồ chơi vỏ nhựa xanh dương bóng, bánh đen to, súng bắn nước trong suốt bình nước xanh nhạt.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
Character design (keep exactly the same in every image): one small dog with golden tan fur,
white muzzle and white chest, dark brown floppy ears, brown eyes, pink tongue,
no hat, a pair of clear goggles pushed up on its forehead, a royal blue bandana around its neck.
Vehicle (always the same): a toy motorbike with a glossy royal blue plastic body, two chunky black wheels,
silver handlebars, a clear plastic water squirt gun with a light blue water tank mounted on the front.
Pose: riding fast and leaning forward, ears flapping in the wind, mouth open barking happily.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Sóc · `soc` · Ngoài vườn, xe jeep

Xe trinh sát của phe vườn, nhẹ và nhanh, có 6 con. Nhanh nhảu, hay quên chỗ giấu hạt. Xe nhặt về, chắp vá, bắn hạt dẻ.

Nhân dạng: sóc lông cam nâu, bụng kem, đuôi to xù cam có chóp sẫm, má phồng vì ngậm hạt, mắt đen to; không đội mũ; khăn xanh lá. Xe scooter đồ chơi cũ màu xanh lá bạc, dán băng keo xám, bánh nắp chai, tháp ná bắn hạt dẻ phía trước, giỏ hạt phía sau.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): one squirrel with orange-brown fur,
a cream belly, a huge fluffy orange tail with a darker tip, puffed cheeks stuffed with nuts,
big shiny black eyes, no hat, a leaf green bandana around its neck.
Vehicle (always the same): an old faded leaf green toy scooter patched with grey duct tape and rubber bands,
bottle-cap wheels, a wooden slingshot turret on the front loaded with an acorn,
a small wicker basket of acorns on the back.
Pose: driving at full speed, one paw waving, wide excited eyes, a few acorns bouncing out of the basket.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Mèo · `meo` · Trong nhà, xe tăng

Xe tăng nhanh và mạnh, bước 4, giá 5.000 (D-070). Kiêu, lười, nhưng đã chạy thì không ai theo kịp. Hình đã chốt từ đầu: mèo ngồi robot hút bụi gắn pháo (D-013). Lần thử I-740 ra 16 giống mèo, xe 16 màu: bản này tả kỹ lông và xe để chỉ ra một con.

Nhân dạng: mèo mướp cam, vằn cam sẫm trên lưng và đuôi, mõm, ngực và bốn chân trắng, mắt xanh lá lim dim, mũi hồng; **không đội mũ**; vòng cổ xanh dương có chuông vàng nhỏ. Robot hút bụi tròn, vỏ xanh dương bóng, vòng cản trắng, pháo xám ngắn phía trước, hai chổi đen hai bên. Tay cầm game màu trắng.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
Character design (keep exactly the same in every image): one chubby orange tabby cat,
bright orange fur with darker orange stripes on the back and tail, white muzzle, white chest
and four white paws, half-closed green eyes, pink nose, a small smug smirk,
no hat and no helmet, a royal blue collar with a small gold bell, holding a white game controller.
Vehicle (always the same): a round robot vacuum cleaner with a glossy royal blue shell,
a white bumper ring around the edge, a short grey cannon on the front, two black spinning side brushes.
Pose: lounging lazily on top of the vacuum, tail hanging over the side, a small dust cloud behind.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described,
red, yellow or green vacuum.
```

### Gấu mèo · `gau-meo` · Ngoài vườn, xe tăng

Xe tăng trâu, chậm, bước 3, giá 6.000 (D-070). Khéo tay, mê lục thùng rác, chế được mọi thứ. Xe tăng chắp vá từ rác, nhìn nặng nề hơn xe của mèo.

Nhân dạng: gấu mèo lông xám, mặt nạ đen quanh mắt, mõm trắng, đuôi khoanh xám đen, bàn tay đen; kính hàn đẩy lên trán (không đội mũ khác); khăn xanh lá; cầm cờ lê bạc. Xe là thùng rác kim loại xám móp sơn vá xanh lá, bánh xích bằng dây thun, ống pháo bằng lõi giấy vệ sinh, dán băng keo, vỏ chuối dính một bên.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky heavy readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): one raccoon with grey fur,
a black mask around the eyes, white muzzle, black-and-grey ringed tail, small black hands,
brown welding goggles pushed up on its forehead and no other hat, a leaf green bandana,
holding a silver wrench, proud inventor grin.
Vehicle (always the same): a heavy junk tank built from a dented grey metal trash can
with leaf green paint patches, a rubber-band track on bottle-cap wheels,
a cardboard paper-towel-tube cannon on top, strips of duct tape, a banana peel stuck on one side.
Pose: sitting in the open lid of the trash can, one hand on the cannon.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Vẹt nhỏ · `vet` · Trong nhà, trực thăng

Trực thăng: bay qua mọi địa hình, có 3 con. Lắm mồm, thích nhại lại lời chỉ huy; nói liên thanh, bắn cũng liên thanh.

Nhân dạng: vẹt yến phụng lông xanh lá tươi, mặt vàng, vằn đen mảnh sau đầu, mỏ cong màu kem, mắt đen; tai nghe phi công xanh dương, không đội mũ khác. Trực thăng làm từ quạt bàn nhỏ vỏ xanh dương, cánh quạt trắng làm cánh quạt trên, súng máy đồ chơi xám dưới mũi.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
Character design (keep exactly the same in every image): one little budgie parakeet
with bright green body feathers, a yellow face, thin black stripes on the back of the head,
a cream curved beak, shiny black eyes, a royal blue pilot headset and no other hat.
Vehicle (always the same): a toy helicopter made from a small desk fan with a glossy royal blue body,
white fan blades spinning on top as the rotor, a short tail boom, a grey toy machine gun under the nose.
Pose: flying, squawking with its beak wide open, motion lines around the rotor,
a soft shadow on the ground far below.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Chim sẻ · `chim-se` · Ngoài vườn, trực thăng

Trực thăng của phe vườn, 10 con, đông như chợ. Ồn ào, lanh lợi, thích tranh ăn, lái máy bay giấy. Vẽ nhóm 3 con chen nhau.

Nhân dạng: chim sẻ nhỏ lông nâu, cánh có vằn nâu sẫm, má trắng, mảng đen dưới mỏ, mỏ ngắn xám, mắt đen; mỗi con một khăn xanh lá nhỏ, không đội mũ. Ba con giống hệt nhau. Tàu lượn gấp từ giấy báo cũ, cánh dán băng keo, cánh quạt làm từ ống hút gập.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole group and aircraft, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, group centered and filling the frame,
chunky readable silhouette, big expressive faces, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): three identical little house sparrows,
brown feathers with dark brown streaks on the wings, white cheeks, a black bib under the beak,
short grey beaks, black eyes, each with a tiny leaf green bandana and no hat.
Vehicle (always the same): a glider folded from old grey newspaper, wings patched with duct tape,
a bent striped drinking-straw propeller on the nose.
Pose: flying, two sparrows squabbling over a breadcrumb while the third steers, a few feathers flying,
a soft shadow on the ground far below.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Bồ câu · `bo-cau` · Trong nhà, máy bay vận chuyển

Máy bay vận chuyển: không đánh, chở 1 đội bộ binh (D-144), có 2 con. Tò mò, mê tin đồn, thuộc mọi mái nhà trong phố. Máy bay đồ chơi bằng xốp có ghế chở phía sau.

Nhân dạng: bồ câu xám tròn, cổ ánh tím xanh lục, hai vằn đen trên cánh, mắt cam, mỏ xám có mấu trắng; kính phi công tròn, khăn quàng xanh dương, không đội mũ. Máy bay xốp trắng, đầu cánh xanh dương, cánh quạt nhựa đỏ, ghế chở nhỏ có dây an toàn phía sau.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
team color is royal blue.
Character design (keep exactly the same in every image): one plump grey pigeon
with an iridescent purple and green neck, two black bars on each wing, orange eyes,
a grey beak with a white bump, round brown pilot goggles, a royal blue scarf, no hat.
Vehicle (always the same): a white foam toy airplane with royal blue wing tips,
a red plastic propeller, and an empty little cargo seat with a seatbelt in the back.
Pose: flying, looking sideways with a curious gossipy expression, a soft shadow on the ground far below.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Ngỗng · `ngong` · Ngoài vườn, máy bay vận chuyển

Máy bay vận chuyển của phe vườn, có 2 con. Hung dữ, không sợ ai, đuổi được cả chó; con vật hung dữ nhất công viên. Máy bay bìa các-tông chắp vá.

Nhân dạng: ngỗng trắng, mỏ và chân cam, mày cau giận, mắt xanh đen nhỏ; khăn xanh lá, không đội mũ. Máy bay làm từ thùng các-tông nâu, cánh dán băng keo xám, cánh quạt bằng nắp chai, thùng hàng trống buộc dây phía sau.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): one white goose with an orange beak
and orange feet, angry slanted eyebrows, small dark blue eyes, a leaf green bandana, no hat.
Vehicle (always the same): an airplane made from a brown cardboard box, wings patched with grey duct tape,
a bottle-cap propeller, an empty cargo crate tied on the back with string.
Pose: flying, neck stretched forward, honking aggressively, a soft shadow on the ground far below.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

### Gấu mèo đầu đàn · `gau-meo-dau-dan` · Ngoài vườn, trùm vùng 1

Trùm ở màn 10: đứng yên trong ổ, máu rất dày (D-066). Trong game có vương miện để khác gấu mèo thường (I-676). Cùng giống với gấu mèo thường nhưng to, béo và oai hơn; xe tăng rác thành ngai vàng.

Nhân dạng: như gấu mèo thường (lông xám, mặt nạ đen, đuôi khoanh) nhưng to và béo hơn; vương miện làm từ lon cá ngừ vàng; áo choàng xanh lá làm từ túi ni-lông rách; cầm đùi gà như quyền trượng.

```
Cute funny cartoon game boss sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, boss centered and filling the frame,
big heavy imposing readable silhouette, big expressive face, funny rather than scary,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, team color is leaf green.
Character design (keep exactly the same in every image): one big fat raccoon king with grey fur,
a black mask around the eyes, white muzzle, black-and-grey ringed tail,
a crown made from a golden tuna can with zigzag cut edges, a leaf green cape made from a torn plastic bag,
holding a chicken drumstick like a scepter, smug lazy grin.
Vehicle (always the same): a junk throne-tank built from two stacked dented grey trash cans
and an old office chair on rubber wheels, two paper-towel-tube cannons, a pile of shiny bottle caps as treasure.
Pose: lounging on the throne, belly out, looking down at the viewer.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details,
random color variations, different breeds, extra hats or accessories not described.
```

## 5. Tư thế khác

Có hình đứng yên ưng rồi thì tạo thêm tư thế: dùng chính hình đó làm hình mẫu (mục 1, bước 3), lấy lại khối prompt của con đó, **chỉ thay dòng "Pose: ..."** bằng một trong các dòng sau. Phần "Character design" và "Vehicle" giữ nguyên để không đổi con.

| Tư thế | Dùng khi | Dòng thay vào |
|---|---|---|
| Đánh | Khung đánh nhau ngắn (I-226, I-731) | `Pose: attacking, firing its weapon, recoil, small cartoon muzzle flash and motion lines.` |
| Bị đánh | Bên nhận đòn | `Pose: getting hit, flinching with squeezed eyes, a few stars and a puff of dust around it.` |
| Né | Né được một phần (I-219) | `Pose: dodging dramatically, leaning far back in slow motion, wide surprised eyes.` |
| Bị hạ, bộ binh | Đội bị diệt (I-383) | `Pose: running away in panic waving a tiny white flag, comic sweat drops, no injury.` |
| Bị hạ, xe | Xe bị diệt (I-383) | `Pose: the vehicle falls apart with wheels popping off, the animal jumps out and runs away, no injury.` |
| Bị hạ, máy bay | Máy bay bị diệt (I-383) | `Pose: the aircraft spins down trailing cartoon smoke while the animal floats away under a tiny parachute, no injury.` |
| Ngủ gật | Quân đã đi trong lượt (I-728) | `Pose: sitting down and dozing off, eyes closed, relaxed, a small snot bubble.` |
| Thắng | Màn hình thắng | `Pose: celebrating victory, jumping with arms up, confetti made of paper scraps.` |

Câu "Avoid" giữ nguyên. Chữ "zzz" của tư thế ngủ gật thì game tự vẽ, không cần công cụ vẽ.

PixelLab có thể ra cả bảng nhiều tư thế của cùng một con như lần thử chuột (I-740): khi đó chọn ô hợp với từng dòng trong bảng trên là đủ, không cần tạo riêng từng tư thế.

## 6. Prompt làm cả bộ một lần (bảng nhân vật)

Dùng khi muốn mười con cùng nét ngay từ đầu. Hình ra sẽ nhỏ hơn, hợp để chọn hướng chứ chưa dùng được ngay.

```
Character sheet of 10 cute funny cartoon animal soldiers for a mobile strategy game,
flat vector, bold outline, thick white sticker border on each, 3/4 top-down view,
arranged in a 5x2 grid on a plain light background, no text.
Top row (indoor team, shiny household gear, royal blue team color): red-brown ant squad with blue bottle-cap helmets,
tan dog on a blue toy motorbike with squirt gun, orange tabby cat with no hat on a blue robot vacuum with cannon,
green parakeet in a blue desk-fan helicopter, grey pigeon in a white foam toy airplane with blue wing tips.
Bottom row (garden team, scavenged taped gear, leaf green bandanas): grey street rat with tin-can helmet and slingshot,
orange squirrel on a taped green scooter with acorn launcher, grey raccoon in a trash-can tank,
brown sparrows on a newspaper glider, white goose in a cardboard plane.
```

## 7. Ô sàn và nhà (thêm, nếu cần)

Sàn phải nhạt màu, ít tương phản để quân nổi lên trên (I-722).

```
seamless square floor tile, traditional Vietnamese encaustic cement tile pattern,
muted faded cream and pale terracotta colors, low contrast, flat vector, top-down view, no text
```

```
small cardboard box house with a door cut into the side and a popsicle-stick flag on top,
cute cartoon game building, flat vector, bold outline, 3/4 top-down view, transparent background
```
