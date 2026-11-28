# Prompt tạo hình quân (bản đầu)

Bộ prompt để đưa vào công cụ tạo hình bằng AI (Midjourney, DALL·E, Stable Diffusion, Gemini, ...), lấy hình ban đầu cho mười loài của đợt đầu (D-042). Hình làm ra dùng để thử cảm giác và làm khuôn cho hoạ sĩ, chưa phải hình cuối.

Prompt viết bằng tiếng Anh vì các công cụ tạo hình hiểu tiếng Anh tốt nhất. Mỗi prompt có lời giải thích tiếng Việt ở trên.

Hướng hình ảnh theo các ý I-722 đến I-737 trong [Sổ ý tưởng](ideas.md): quân kiểu nhãn dán có viền trắng dày (I-725), hình phẳng nét viền đậm (I-726), hai phe khác nhau cả màu lẫn dáng (I-727), đồ nghề làm từ đồ gia dụng (I-205, I-378).

## 1. Cách dùng

1. Ghép **phần phong cách chung** (mục 2) với **phần con vật** (mục 4). Phần chung giữ nguyên ở mọi hình để các con trông như cùng một bộ.
2. Công cụ nào có ô "negative prompt" thì dán mục 3 vào đó. Công cụ không có ô này (DALL·E, Gemini) thì thêm câu "Avoid: ..." ở cuối prompt.
3. Tạo xong con đầu tiên mà ưng thì giữ lại seed, hoặc đưa hình đó vào làm hình mẫu (Midjourney: `--sref` hoặc `--cref`), rồi mới tạo các con sau.
4. Thử độ dễ đọc: thu hình về cỡ 48 x 48 điểm ảnh (cỡ một ô trên điện thoại) rồi chuyển sang đen trắng. Vẫn nhận ra con gì, phe nào thì giữ (I-722).
5. Màu phe nằm ở khăn quàng, mũ nắp chai và đế tròn. Nên tạo mỗi con một bản, để màu phe dễ tô lại bằng code. Lúc đầu chỉ cần một bản màu, sau này đổi màu sau.

## 2. Phần phong cách chung (dán vào đầu mọi prompt)

```
Cute funny cartoon game unit sticker, flat vector illustration, bold dark outline,
thick white sticker border around the whole character, simple cel shading with one shadow tone,
3/4 top-down view seen from slightly above, character centered and filling the frame,
chunky readable silhouette, big expressive face, slightly goofy and mischievous,
tiny soldier made from household items, plain transparent background, no text,
mobile strategy game asset, consistent style, high contrast
```

Muốn trông Trong nhà hay Ngoài vườn thì thêm một trong hai đoạn sau.

**Phe Trong nhà:** đồ gia dụng mới, bóng, gọn gàng, dáng tròn; màu ấm.
```
clean shiny new household gear, neat rounded shapes, warm cozy colors, blue bandana
```

**Phe Ngoài vườn:** đồ nhặt về, chắp vá bằng dây thun, băng keo; dáng lởm chởm; màu đất và lá.
```
scavenged patched-up gear held together with rubber bands and duct tape, scrappy jagged shapes,
earthy brown and leaf green colors, green leaf bandana
```

## 3. Những thứ cần tránh (negative prompt)

```
realistic, photo, 3d render, gore, blood, scary, text, letters, watermark, logo,
busy background, scenery, multiple characters, cropped, blurry, thin lines, tiny details
```

Không ghi tên game khác hay tên hoạ sĩ vào prompt: hình phải là của mình (D-008).

## 4. Phần con vật

### Kiến (Trong nhà, bộ binh)

Chăm chỉ, kỷ luật. Đội đông, nên hình là một nhóm 3 con xếp hàng, con đầu to nhất.

```
a squad of three tiny ants marching in a line, disciplined and serious, wearing bottle-cap helmets,
carrying little backpacks and toy rifles, the front ant saluting
```

### Chuột cống (Ngoài vườn, bộ binh)

Ranh mãnh, nhanh, ít con mà đánh mạnh. Một con to, trông lì.

```
a sly street rat with a crooked grin, wearing a torn sock as a scarf and a tin-can helmet,
holding a slingshot loaded with a bottle cap, crouching ready to pounce
```

### Chó (Trong nhà, xe jeep)

Trung thành, nóng tính. Xe trinh sát là xe máy đồ chơi gắn súng bắn nước (I-378).

```
an excited small dog riding a shiny red toy motorbike with a water squirt gun mounted on the front,
ears flapping in the wind, barking happily
```

### Sóc (Ngoài vườn, xe jeep)

Nhanh nhảu, hay quên. Xe nhặt về, bắn hạt dẻ.

```
a hyperactive squirrel driving an old patched toy scooter held together with tape,
with a slingshot turret that shoots acorns, cheeks stuffed with nuts
```

### Mèo (Trong nhà, xe tăng)

Kiêu, lười. Ngồi chễm chệ trên robot hút bụi gắn pháo (D-013).

```
a smug lazy cat sitting on top of a round robot vacuum cleaner that has a small cannon attached,
paw on a game controller, half-closed bored eyes
```

### Gấu mèo (Ngoài vườn, xe tăng)

Khéo tay, mê lục thùng rác. Xe tăng chắp vá từ rác, nặng và trâu.

```
a crafty raccoon in a junk tank built from a dented trash can on rubber wheels,
with a paper-towel-tube cannon, goggles on its head, wrench in hand
```

### Vẹt nhỏ (Trong nhà, trực thăng)

Lắm mồm, nhại lời chỉ huy, bắn liên thanh.

```
a chatty little parakeet flying a toy helicopter made from a small desk fan,
squawking with its beak wide open, tiny propeller spinning
```

### Chim sẻ (Ngoài vườn, trực thăng)

Ồn ào, đông như chợ, lái máy bay giấy. Hình là nhóm 3 con chen nhau.

```
three noisy sparrows squeezed together on a folded newspaper glider with a bent straw propeller,
squabbling over a breadcrumb
```

### Bồ câu (Trong nhà, máy bay vận chuyển)

Tò mò, mê tin đồn. Máy bay đồ chơi bằng xốp, có chỗ chở một đội kiến (D-144).

```
a gossipy pigeon wearing pilot goggles flying a white foam toy airplane,
with a small cargo seat in the back, looking around curiously
```

### Ngỗng (Ngoài vườn, máy bay vận chuyển)

Hung dữ, không sợ ai. Máy bay chắp vá.

```
an angry fierce goose flying a patched-up cardboard airplane with tape on the wings,
honking aggressively, neck stretched forward
```

## 5. Prompt làm cả bộ một lần (bảng nhân vật)

Dùng khi muốn mười con cùng nét vẽ ngay từ đầu. Hình ra sẽ nhỏ hơn, hợp để chọn hướng chứ chưa dùng được ngay.

```
Character sheet of 10 cute funny cartoon animal soldiers for a mobile strategy game,
flat vector, bold outline, thick white sticker border on each, 3/4 top-down view,
arranged in a 5x2 grid on a plain light background, no text.
Top row (indoor team, shiny household gear, blue bandanas): ant squad with bottle-cap helmets,
dog on a toy motorbike with squirt gun, cat on a robot vacuum with cannon,
parakeet in a desk-fan helicopter, pigeon in a foam toy airplane.
Bottom row (garden team, scavenged taped gear, green leaf bandanas): street rat with slingshot,
squirrel on a taped scooter with acorn launcher, raccoon in a trash-can tank,
sparrows on a newspaper glider, goose in a cardboard plane.
```

## 6. Ô sàn và nhà (thêm, nếu cần)

Sàn phải nhạt màu, ít tương phản để quân nổi lên trên (I-722).

```
seamless square floor tile, traditional Vietnamese encaustic cement tile pattern,
muted faded cream and terracotta colors, low contrast, flat vector, top-down view, no text
```

```
small cardboard box house with a door cut into the side and a popsicle-stick flag on top,
cute cartoon game building, flat vector, bold outline, 3/4 top-down view, transparent background
```
