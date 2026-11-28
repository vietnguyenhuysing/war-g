# Prompt tạo hình quân

Bộ prompt để đưa vào công cụ tạo hình bằng AI (Midjourney, DALL·E, Stable Diffusion, Gemini, ...), lấy hình ban đầu cho mọi quân đang có trong game: mười loài đợt đầu (D-042) và trùm vùng 1. Hình làm ra dùng để thử cảm giác và làm khuôn cho hoạ sĩ, chưa phải hình cuối.

Prompt viết bằng tiếng Anh vì các công cụ tạo hình hiểu tiếng Anh tốt nhất. Mỗi prompt có lời giải thích tiếng Việt ở trên.

Hướng hình ảnh theo các ý I-722 đến I-739 trong [Sổ ý tưởng](ideas.md): quân kiểu nhãn dán có viền trắng dày (I-725), hình phẳng nét viền đậm (I-726), hai phe khác nhau cả màu lẫn dáng (I-727), đồ nghề làm từ đồ gia dụng (I-205, I-378), bị hạ không chết thảm (I-383).

## 1. Cách dùng

1. Mục 4 là **prompt đầy đủ**: mỗi quân một khối, chép nguyên khối dán vào công cụ là dùng được. Các khối đã gồm sẵn phần phong cách chung, phần phe và phần cần tránh.
2. Công cụ nào có ô "negative prompt" (Stable Diffusion, Leonardo) thì cắt câu "Avoid: ..." ở cuối khối sang ô đó. Midjourney thì đổi câu đó thành `--no` rồi thêm `--ar 1:1` ở cuối.
3. Tạo xong con đầu tiên mà ưng thì giữ lại seed, hoặc đưa hình đó vào làm hình mẫu (Midjourney: `--sref` và `--cref`; ChatGPT, Gemini: gửi kèm hình và nói "same style as this image"), rồi mới tạo các con sau. Nên làm Kiến trước vì đó là quân người chơi gặp đầu tiên.
4. Thử độ dễ đọc: thu hình về cỡ 48 x 48 điểm ảnh (cỡ một ô trên điện thoại) rồi chuyển sang đen trắng. Vẫn nhận ra con gì, phe nào thì giữ (I-722).
5. Muốn thêm tư thế (đánh, né, bị hạ, ngủ gật) thì xem mục 5.
6. Hình ưng thì gửi mình, đặt tên theo mã loài (ghi ở đầu mỗi khối, ví dụ `kien`, `chuot-cong`). Mình gắn vào game thay cho hình thử trong `game/public/art/`.

## 2. Phần phong cách chung

Đã có sẵn trong mọi khối ở mục 4. Để riêng ở đây cho dễ sửa: muốn đổi nét vẽ thì sửa đoạn này rồi thay vào cả bộ.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole character, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, character centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
tiny soldier made from household items, plain transparent background, no text,
mobile strategy game asset, consistent style, high contrast.
```

**Phe Trong nhà:** đồ gia dụng mới, bóng, gọn gàng, dáng tròn; màu ấm; màu phe là xanh dương (#3d7be0, như trong game).
```
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the helmet or bandana.
```

**Phe Ngoài vườn:** đồ nhặt về, chắp vá bằng dây thun, băng keo; dáng lởm chởm; màu đất và lá; màu phe là xanh lá (#4f9d47).
```
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a bandana.
```

## 3. Những thứ cần tránh

```
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details.
```

Quân vẽ một con thì thêm `multiple characters` vào danh sách tránh. Quân vẽ thành nhóm (kiến, chim sẻ) thì không thêm.

Không ghi tên game khác hay tên hoạ sĩ vào prompt: hình phải là của mình (D-008).

## 4. Prompt đầy đủ từng quân

Mỗi quân trên bản đồ hiện 1 đến 3 con đại diện, không vẽ đủ số con (I-226). Quân đông thì vẽ nhóm 3 con, quân ít con thì vẽ 1 con.

### Kiến · `kien` · Trong nhà, bộ binh

30 con mỗi đội, rẻ, chiếm nhà nhanh, yếu khi đánh tay đôi (D-053). Chăm chỉ, kỷ luật, đi đâu cũng xếp hàng. Vẽ nhóm 3 con xếp hàng, con đầu to nhất và đang chào. Mũ nắp chai màu phe, ba lô, súng đồ chơi.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole group, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, group centered and filling the frame,
chunky readable silhouette, big expressive faces, slightly goofy, plain transparent background, no text,
mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the helmets.
Subject: a squad of three tiny dark red-brown ants marching in a tight line, disciplined and serious,
each wearing a royal blue bottle-cap helmet with crimped edges, carrying a little backpack
and an orange-tipped toy rifle; the front ant is bigger, standing proudly and saluting,
antennae poking out through holes in the helmet, big round white eyes.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details.
```

### Chuột cống · `chuot-cong` · Ngoài vườn, bộ binh

20 con, đắt hơn kiến, đánh mạnh: một đội chuột hạ được hai đội kiến (D-053). Ranh mãnh, nhanh, thuộc mọi đường cống. Vẽ 1 con to, trông lì, cười nhếch mép.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole character, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, character centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a bandana.
Subject: a sly chunky grey street rat with a crooked toothy grin and one raised eyebrow,
big round pink ears, long pink tail curling behind, a leaf green bandana tied around its neck,
a dented tin-can helmet with a leaf stuck on top, holding a wooden slingshot
loaded with a bottle cap, crouching low and ready to pounce, tough street-fighter attitude.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Chó · `cho` · Trong nhà, xe jeep

Xe trinh sát, có 4 con. Trung thành, nóng tính, thấy gì lạ là sủa. Xe là xe máy đồ chơi gắn súng bắn nước (I-378).

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the bandana and the motorbike.
Subject: an excited small tan dog with floppy ears riding a shiny royal blue plastic toy motorbike
with chunky wheels, a big water squirt gun mounted on the handlebars, a royal blue bandana around its neck,
ears flapping in the wind, mouth open barking happily, tongue out, leaning forward at speed.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Sóc · `soc` · Ngoài vườn, xe jeep

Xe trinh sát của phe vườn, nhẹ và nhanh, có 6 con. Nhanh nhảu, hay quên chỗ giấu hạt. Xe nhặt về, chắp vá, bắn hạt dẻ.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a bandana.
Subject: a hyperactive orange-brown squirrel with a huge fluffy tail, cheeks stuffed with nuts,
driving an old scratched toy scooter patched with duct tape and rubber bands,
a slingshot turret on the front loaded with an acorn, a leaf green bandana,
wide excited eyes, one paw waving, a few acorns bouncing out of a basket on the back.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Mèo · `meo` · Trong nhà, xe tăng

Xe tăng nhanh và mạnh, bước 4, giá 5.000 (D-070). Kiêu, lười, nhưng đã chạy thì không ai theo kịp. Hình đã chốt từ đầu: mèo ngồi robot hút bụi gắn pháo (D-013).

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the robot vacuum shell.
Subject: a smug lazy orange tabby cat lounging on top of a shiny round royal blue robot vacuum cleaner,
a small chunky cannon mounted on the front of the vacuum, the cat holds a game controller in one paw,
half-closed bored eyes and a little smirk, tail hanging over the side,
the vacuum's brushes spinning and a small dust cloud behind it.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Gấu mèo · `gau-meo` · Ngoài vườn, xe tăng

Xe tăng trâu, chậm, bước 3, giá 6.000 (D-070). Khéo tay, mê lục thùng rác, chế được mọi thứ. Xe tăng chắp vá từ rác, nhìn nặng nề hơn xe của mèo.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, vehicle centered and filling the frame,
chunky heavy readable silhouette, big expressive face, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a bandana.
Subject: a crafty raccoon with a black eye mask sitting in a heavy junk tank built from a dented metal trash can
on mismatched bottle-cap wheels and a rubber-band track, a paper-towel-tube cannon on top,
patches of duct tape and a banana peel stuck on the side, the raccoon wears welding goggles
pushed up on its head and a leaf green bandana, holding a wrench, proud inventor grin.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Vẹt nhỏ · `vet` · Trong nhà, trực thăng

Trực thăng: bay qua mọi địa hình, có 3 con. Lắm mồm, thích nhại lại lời chỉ huy; nói liên thanh, bắn cũng liên thanh.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the helicopter body.
Subject: a chatty little green parakeet piloting a toy helicopter made from a small royal blue desk fan,
the fan blades spinning on top as the rotor, a tiny toy machine gun under the nose,
the parakeet squawking with its beak wide open, a small pilot headset on its head,
motion lines around the rotor, a soft shadow on the ground far below to show it is flying.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Chim sẻ · `chim-se` · Ngoài vườn, trực thăng

Trực thăng của phe vườn, 10 con, đông như chợ. Ồn ào, lanh lợi, thích tranh ăn, lái máy bay giấy. Vẽ nhóm 3 con chen nhau.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole group and aircraft, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, group centered and filling the frame,
chunky readable silhouette, big expressive faces, slightly goofy and mischievous,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on bandanas.
Subject: three noisy little brown sparrows squeezed together on a folded newspaper glider
with a bent drinking-straw propeller and taped wings, each with a tiny leaf green bandana,
two of them squabbling over a breadcrumb while the third steers, feathers flying,
a soft shadow on the ground far below to show they are flying.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, cropped, blurry, thin lines, tiny details.
```

### Bồ câu · `bo-cau` · Trong nhà, máy bay vận chuyển

Máy bay vận chuyển: không đánh, chở 1 đội bộ binh (D-144), có 2 con. Tò mò, mê tin đồn, thuộc mọi mái nhà trong phố. Máy bay đồ chơi bằng xốp có ghế chở phía sau.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Indoor team: clean shiny new household gear, neat rounded shapes, warm cozy colors,
royal blue team color on the airplane wings.
Subject: a plump grey pigeon with iridescent neck feathers wearing round pilot goggles and a royal blue scarf,
flying a white foam toy airplane with royal blue wing tips and a red plastic propeller,
an empty little cargo seat with a seatbelt in the back, the pigeon looking sideways with a curious
gossipy expression, a soft shadow on the ground far below to show it is flying.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Ngỗng · `ngong` · Ngoài vườn, máy bay vận chuyển

Máy bay vận chuyển của phe vườn, có 2 con. Hung dữ, không sợ ai, đuổi được cả chó; con vật hung dữ nhất công viên. Máy bay bìa các-tông chắp vá.

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole aircraft and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, aircraft centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a bandana.
Subject: an angry fierce white goose with an orange beak, neck stretched forward honking aggressively,
angry eyebrows, a leaf green bandana, flying a patched-up cardboard box airplane with
duct tape on the wings and a bottle-cap propeller, an empty cargo crate tied on the back with string,
a soft shadow on the ground far below to show it is flying.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

### Gấu mèo đầu đàn · `gau-meo-dau-dan` · Ngoài vườn, trùm vùng 1

Trùm ở màn 10: đứng yên trong ổ, máu rất dày (D-066). Trong game có vương miện để khác gấu mèo thường (I-676). Vẽ to và oai hơn gấu mèo thường, xe tăng rác thành ngai vàng.

```
Cute funny cartoon game boss sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole vehicle and rider, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, boss centered and filling the frame,
big heavy imposing readable silhouette, big expressive face, funny rather than scary,
plain transparent background, no text, mobile strategy game asset, consistent style, high contrast.
Garden team: scavenged patched-up gear held together with rubber bands and duct tape,
scrappy jagged shapes, earthy brown and leaf green colors, leaf green team color on a cape.
Subject: a big fat raccoon king with a black eye mask, wearing a crown made from a golden tuna can
and a leaf green cape made from a torn plastic bag, lounging on a junk throne-tank
built from a stack of trash cans and an old office chair on rubber wheels, two paper-towel-tube cannons,
a chicken drumstick in one paw like a scepter, smug lazy grin, a pile of shiny bottle caps as treasure.
Avoid: realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details.
```

## 5. Tư thế khác

Có hình đứng yên ưng rồi thì tạo thêm tư thế: dùng chính hình đó làm hình mẫu (mục 1, bước 3), lấy lại khối prompt của con đó, thay câu cuối của phần "Subject" bằng một trong các câu sau.

| Tư thế | Dùng khi | Câu thay vào |
|---|---|---|
| Đánh | Khung đánh nhau ngắn (I-226, I-731) | `in an attack pose, firing its weapon, recoil, small cartoon muzzle flash and motion lines` |
| Bị đánh | Bên nhận đòn | `getting hit, flinching with squeezed eyes, a few stars and a puff of dust around it` |
| Né | Né được một phần (I-219) | `dodging dramatically, leaning far back in slow motion, wide surprised eyes` |
| Bị hạ, bộ binh | Đội bị diệt (I-383) | `running away in panic waving a tiny white flag, comic sweat drops, no injury` |
| Bị hạ, xe | Xe bị diệt (I-383) | `the vehicle falls apart with wheels popping off, the animal jumps out and runs away, no injury` |
| Bị hạ, máy bay | Máy bay bị diệt (I-383) | `the aircraft spins down trailing cartoon smoke while the animal floats away under a tiny parachute, no injury` |
| Ngủ gật | Quân đã đi trong lượt (I-728) | `sitting down and dozing off, eyes closed, a big cartoon "zzz" bubble drawn without letters, relaxed` |
| Thắng | Màn hình thắng | `celebrating victory, jumping with arms up, confetti made of paper scraps` |

Câu "Avoid" giữ nguyên. Riêng tư thế ngủ gật có bong bóng "zzz", nên nếu công cụ cứ vẽ chữ thì bỏ bong bóng đi, game tự vẽ chữ z.

## 6. Prompt làm cả bộ một lần (bảng nhân vật)

Dùng khi muốn mười con cùng nét ngay từ đầu. Hình ra sẽ nhỏ hơn, hợp để chọn hướng chứ chưa dùng được ngay.

```
Character sheet of 10 cute funny cartoon animal soldiers for a mobile strategy game,
flat vector, bold outline, thick white sticker border on each, 3/4 top-down view,
arranged in a 5x2 grid on a plain light background, no text.
Top row (indoor team, shiny household gear, royal blue team color): ant squad with bottle-cap helmets,
dog on a toy motorbike with squirt gun, cat on a robot vacuum with cannon,
parakeet in a desk-fan helicopter, pigeon in a foam toy airplane.
Bottom row (garden team, scavenged taped gear, leaf green bandanas): street rat with slingshot,
squirrel on a taped scooter with acorn launcher, raccoon in a trash-can tank,
sparrows on a newspaper glider, goose in a cardboard plane.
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
