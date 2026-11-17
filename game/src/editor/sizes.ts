// Cỡ bản đồ các màn chiến dịch của game gốc (rộng x cao, đơn vị ô), lấy từ Advance Wars Wiki, trang "Map Size"
// (https://advancewars.fandom.com/wiki/Map_Size, tra ngày 2026-11-17). Chỉ dùng làm cỡ gợi ý cho công cụ vẽ bản đồ (D-114).
// Game gốc chơi màn hình ngang; công cụ có ô "xoay cho màn hình dọc" để đổi rộng và cao.
export interface SizePreset { name: string; w: number; h: number }
export interface SizeGroup { group: string; items: SizePreset[] }

const p = (rows: string): SizePreset[] => rows.trim().split('\n').map(l => {
  const [name, w, h] = l.split('|').map(s => s.trim());
  return { name, w: +w, h: +h };
});

export const SIZE_GROUPS: SizeGroup[] = [
  { group: 'Hay dùng', items: p(`
Nhỏ nhất của công cụ dựng bản đồ game gốc | 10 | 10
Một màn hình máy GBA | 15 | 10
Màn 4 vùng 1 hiện tại (dọc) | 12 | 16
Lớn nhất của công cụ dựng bản đồ game gốc | 30 | 20`) },
  { group: 'Advance Wars 1: chiến dịch', items: p(`
01 It's War | 19 | 12
02 Gunfighter | 18 | 12
03 Air Ace | 18 | 14
04 Max Strikes | 19 | 12
05 Max's Folly? / Sniper | 19 | 13
06 Olaf's Navy | 19 | 15
06 Blizzard Battle | 19 | 13
07 Olaf's Sea Strike / History Lesson | 19 | 14
08 Sami's Debut | 24 | 12
09 Kanbei Arrives | 19 | 11
10 Mighty Kanbei | 17 | 17
11 Kanbei's Error? | 21 | 11
12 Divide & Conquer! | 15 | 17
13 Sami Marches On | 22 | 13
14 Sonja's Goal | 17 | 17
15 Captain Drake | 15 | 17
15 Captain Drake (Sami) | 15 | 21
16 Naval Clash (Andy) | 27 | 13
16 Naval Clash (Max, Sami) | 17 | 20
17 Wings of Victory | 20 | 13
17 Wings of Victory (Max) | 24 | 13
18 Battle Mystery | 19 | 17
19 Andy Times Two | 17 | 20
20 Enigma | 26 | 17
21 The Final Battle | 21 | 25
22 Rivals | 30 | 17`) },
  { group: 'Advance Wars 2: chiến dịch', items: p(`
Cleanup / Border Skirmish / Orange Dawn / Flak Attack | 15 | 10
Lash Out / Tanks / Sensei's Return | 15 | 15
Andy's Time | 18 | 15
Liberation / Two-Week Test | 20 | 15
Toy Box | 15 | 10
Reclamation | 19 | 10
T-Minus 15 | 25 | 18
Nature Walk | 15 | 30
Neotanks!? | 17 | 20
Factory Blues / A Mirror Darkly | 18 | 20
Silo Scramble | 21 | 18
Show Stopper | 30 | 15
Duty & Honor | 27 | 14
Foul Play | 20 | 30
Sea of Hope | 15 | 28
The Hunt's End | 30 | 20
Sea Fortress | 33 | 10
Sinking Feeling | 20 | 25
Drake's Dilemma | 20 | 32
To The Rescue | 28 | 28
Rain of Fire | 25 | 15
Navy VS Air | 29 | 15
Danger X9 | 17 | 17
Great Sea Battle | 38 | 26
Hot Pursuit | 30 | 18
Final Front | 33 | 38`) },
  { group: 'Dual Strike: chiến dịch', items: p(`
Jake's Trial (và 6 màn đầu) | 16 | 12
Tag Battle | 16 | 15
Victory or Death | 24 | 12
Black Boats Ahoy | 17 | 12
The Long March / Verdant Hills | 17 | 20
Frozen Fortress | 21 | 12
Lash's Test / Spiral Garden | 16 | 20
Snow Hunters | 25 | 16
Omens and Signs | 26 | 16
Into the Woods | 25 | 12
Muck Amok | 16 | 16`) },
  { group: 'Days of Ruin: chiến dịch', items: p(`
C01 Days of Ruin / C24 Crash Landing | 16 | 11
C02 tới C06, C11, C19 | 16 | 12
C07 A Kind of Home / C08 / C20 | 22 | 13
C09 The Beast / C16 Hope Rising | 16 | 16
C10 Almost Home | 22 | 16
C12 History of Hate / C13 | 20 | 14
C14 A Hero's Farewell | 16 | 20
C15 Icy Retreat | 24 | 10
C17 The Creeper | 22 | 12
C18 Panic in the Ranks | 14 | 18
C21 Lin's Gambit | 20 | 20
C22 The Great Owl | 20 | 12
C23 Sacrificial Lamb | 22 | 18
C25 Lab Rats | 30 | 9
C26 Sunrise | 25 | 20`) },
];
