// Phần dùng chung cho mọi trang HTML trong doc/html/:
//   - thanh liên kết hai tầng: hàng trên là các nhóm, hàng dưới là các trang của nhóm (brainstorm là trang gốc),
//   - nhãn tình trạng ở đầu mỗi trang (đang dùng, một phần đã cũ, ...),
//   - ô tìm kiếm chung, tìm trong mọi trang (dữ liệu ở search-index.js, gen-doc-html.js sinh),
//   - đổi link tới file md thành link tới trang HTML tương ứng,
//   - biến mã I-xxx, D-xxx trong chữ thành link tới sổ ý tưởng và nhật ký quyết định.
// Được gen-doc-html.js, gen-units-html.js, gen-animals-html.js gọi. Liên quan: D-043, D-047.
'use strict';

// Nhóm trên thanh liên kết. Mỗi trang: [file, tên ngắn, tình trạng, ghi chú tình trạng]
// Tình trạng: 'dung' đang dùng, 'mot-phan' một phần đã cũ, 'cu' phần lớn đã cũ, 'nhap' bản nháp
const GROUPS = [
  ['Bắt đầu', [
    ['brainstorm.html', '★ Brainstorm', 'dung', 'Trang gốc: ý tưởng đang bàn, theo chủ đề.'],
    ['tong-quan.html', 'Tổng quan', 'dung', 'Đã chốt những gì, muốn tìm gì thì mở trang nào.'],
    ['changelog.html', 'Changelog', 'dung', 'Những gì đã làm xong và đã chốt, theo ngày, mới nhất ở trên.'],
    ['choi-thu.html', 'Chơi thử', 'dung', 'Danh sách những gì đã làm xong mà chưa chơi thử, xếp theo thứ tự nên chơi; lập ngày 2026-11-29 cho tuần sau.'],
  ]],
  ['Luật chơi', [
    ['chi-so-dot-dau.html', 'Chỉ số đơn vị', 'dung', 'Số đang dùng cho năm binh chủng của đợt đầu; số là đề xuất, chưa chốt.'],
    ['animals.html', 'Con vật', 'mot-phan', 'Vai của 8 loài vùng 1 chưa sửa theo đội hình mới (D-042); xem Chỉ số đơn vị.'],
    ['cong-trinh.html', 'Công trình', 'dung', 'Luật chung đã chốt (D-055); số từng loại nhà là đề xuất.'],
    ['nang-cap.html', 'Nâng cấp', 'nhap', 'Cấp chỉ huy và bảng sao đã có trong game (D-234), bảng cấp 1 tới 70 ở phần 4. Kỹ năng mang theo dùng được trong trận (D-235), luật chi tiết ở mục Kỹ năng trong trận. Cấp binh chủng bằng hạt giống có trong game (D-236, phần 5), bảng trần dời lên một nấc, vùng 1 là cấp 3 (D-237, D-238), giá gấp ba (D-239); quét nhanh từ bản Khó và thể lực có trong game (D-240, D-241, phần 8); thăng hạng chưa có. Bảng số lần chơi lại đã tính lại theo số trong game. Hai nhánh sao và hạt giống, ba độ khó, trần cộng thêm, giá cấp tới 70, số xu, danh sách ô, thể lực, kỹ năng, đường cấp địch, thứ tự mở ô vùng 1 đã chốt (D-079 đến D-109).'],
    ['vung-1.html', 'Vùng 1', 'dung', 'Số màn đã chốt; cả 10 màn đã có bản đồ chơi được; màn 5 đến 10 là bản nháp, chưa chơi thử.'],
  ]],
  ['Cân bằng và máy', [
    ['can-bang.html', 'Mục tiêu cân bằng', 'dung', 'Các câu "phải đúng" về đánh nhau, máy tự kiểm mỗi lần đổi chỉ số (D-154).'],
    ['do-kho.html', 'Độ khó', 'dung', 'Mục tiêu tỉ lệ thắng, hoà, độ dài ván của bản Thường, Khó, Siêu khó và kết quả giả lập từng màn (D-186, D-195).'],
    ['may-danh.html', 'Máy đánh', 'dung', 'Máy nghĩ một nước thế nào, chấm điểm ra sao, mức máy, máy khôn (D-198), máy chơi thay người chơi; kèm số đo từng hành vi.'],
  ]],
  ['Hình ảnh', [
    ['thiet-ke-art.html', 'Thiết kế art', 'dung', 'Sổ art: giao diện ngoài trận, giao diện trong màn chơi, hình từng đơn vị; phần ghi đề xuất là chưa làm, chưa chốt.'],
    ['sa-ban-trong-game.html', 'Sa bàn thử màn 1 đến 4', 'dung', 'Ảnh chụp bản thử sa bàn 2.5D cho màn 1 đến 4 trên nhánh riêng, không gộp code vào game chính; điều rút ra để so với sa bàn có sẵn (D-246).'],
    ['quy-chuan-art.html', 'Quy chuẩn art', 'dung', 'Quy chuẩn và prompt chuẩn để tạo hình bằng AI cho đồng nhất: quân, tư thế, nhà, ô địa hình, giao diện (D-215).'],
    ['hinh-anh-vung-1.html', 'Hình ảnh vùng 1', 'dung', 'Hướng đã chốt (D-190): phòng, sàn, đồ đạc, ánh sáng của 10 màn, hình nhà và quân; có bản thử trong game (I-741 đến I-747).'],
    ['hinh-anh-game.html', 'Kho hình trong game', 'dung', 'Mọi file hình của dự án chia 5 nhóm: vật phẩm, đơn vị, khối môi trường, app, khác; sinh bằng tools/gen-hinh-anh-game.js.'],
    ['cong-cu-art.html', 'Công cụ art', 'dung', 'Trang web, phần mềm, công cụ AI để làm hình, kèm quyền dùng thương mại; tra ngày 2026-12-04, giá và điều khoản cần xem lại trước khi dùng.'],
  ]],
  ['App và giao diện', [
    ['so-do-man-hinh.html', 'Sơ đồ màn hình', 'nhap', 'Mọi màn hình của app: cái nào đã có, cái nào để phase nào làm; chỉ là ý tưởng, chưa code (I-776 đến I-783).'],
    ['mockup-app.html', 'Mock màn hình', 'nhap', 'Bộ mock 26 màn hình của app hoàn chỉnh, từ màn tải tới góp ý, dùng hình tạm của game; chưa code, chưa chốt (I-820).'],
    ['mock-su-kien.html', 'Mock dải sự kiện', 'nhap', 'Mock dải màu xanh dương, xanh lá khi chuyển lượt, quân tới bất ngờ, kết thúc màn, và cảnh thắng màn 6; chưa làm vào game (I-863, I-865).'],
    ['mock-nha-vung-1.html', 'Mock nhà vùng 1', 'nhap', 'Hai bộ nhà (doanh trại đồ chơi, bánh ngọt) đặt thử lên bàn cờ cỡ điện thoại: chọn hình cho từng loại nhà, cỡ hình, dấu phe; bộ doanh trại v3 đã vào game (I-907, D-251).'],
    ['toi-uu-mobile.html', 'Tối ưu điện thoại', 'nhap', 'Kế hoạch tối ưu chống nóng máy và danh sách kiểm tra game mobile; việc ưu tiên 1 đã làm (D-115), còn lại là kế hoạch.'],
  ]],
  ['Sổ sách', [
    ['ideas.html', 'Ý tưởng', 'dung', 'Mọi ý tưởng, kể cả ý bỏ.'],
    ['decisions.html', 'Quyết định', 'dung', 'Đã chốt gì, vì sao. Dòng ghi "thay bởi" là đã có quyết định mới hơn.'],
    ['roadmap.html', 'Lịch phase', 'nhap', 'Bản nháp 3, chưa chốt.'],
    ['design-principles.html', 'Tiêu chí game hay', 'nhap', 'Bản nháp, vẫn dùng để soát ý tưởng.'],
    ['quy-tac.html', 'Quy tắc làm việc', 'dung', ''],
  ]],
  ['Tham khảo', [
    ['reference.html', 'Game gốc', 'dung', 'Link ảnh chụp và số liệu của game gốc: quân, sát thương, công trình.'],
    ['tham-khao-mobile.html', 'Game mobile', 'dung', 'Tra ngày 2026-11-15: nâng cấp, độ khó, cày ở các game mobile; phần gợi ý là đề xuất.'],
  ]],
  ['Bản cũ', [
    ['game-design.html', 'Thiết kế tổng', 'mot-phan', 'Bản tổng hợp ngày 2026-11-13. Luật nhà và tài nguyên vẫn dùng; bảng thông số nhà đã có bản mới ở Công trình; phần chỉ số đã có bản mới ở Chỉ số đơn vị.'],
    ['units.html', 'Binh chủng (kho)', 'mot-phan', 'Kho cho các binh chủng về sau. Với đợt đầu, thông số, sát thương và khắc chế đã thay bởi Chỉ số đơn vị.'],
    ['regions.html', '20 vùng', 'mot-phan', 'Bảng 7 màn của vùng 1 trong trang này đã cũ; bản mới ở trang Vùng 1.'],
    ['gameplay.html', 'Gameplay', 'cu', 'Phần lớn đã cũ; chỉ còn dùng vòng lặp một lượt và điều khiển trên điện thoại.'],
    ['prompt-hinh-quan.html', 'Prompt hình quân', 'cu', 'Đã thay bởi trang Quy chuẩn art (D-215). Giữ lại để xem lịch sử và bài học lần thử I-740.'],
  ]],
];
const PAGES = GROUPS.flatMap(([, list]) => list.map(([f, t]) => [f, t.replace('★ ', '')]));
const INFO = Object.fromEntries(GROUPS.flatMap(([g, list]) => list.map(([f, t, st, note]) => [f, { g, t: t.replace('★ ', ''), st, note }])));
const ST_LABEL = { dung: 'Đang dùng', 'mot-phan': 'Một phần đã cũ', cu: 'Phần lớn đã cũ', nhap: 'Bản nháp' };

// File md (tính từ doc/) -> trang HTML (trong doc/html/)
const MD = {
  'README.md': 'brainstorm.html',
  '../CLAUDE.md': 'quy-tac.html',
  '../CHANGELOG.md': 'changelog.html',
  'tong-quan.md': 'tong-quan.html',
  'ideas.md': 'ideas.html',
  'decisions.md': 'decisions.html',
  'design-principles.md': 'design-principles.html',
  'thiet-ke/game-design.md': 'game-design.html',
  'thiet-ke/gameplay.md': 'gameplay.html',
  'thiet-ke/regions.md': 'regions.html',
  'roadmap.md': 'roadmap.html',
  'thiet-ke/chi-so-dot-dau.md': 'chi-so-dot-dau.html',
  'thiet-ke/can-bang.md': 'can-bang.html',
  'thiet-ke/do-kho.md': 'do-kho.html',
  'thiet-ke/may-danh.md': 'may-danh.html',
  'choi-thu.md': 'choi-thu.html',
  'thiet-ke/vung-1.md': 'vung-1.html',
  'thiet-ke/cong-trinh.md': 'cong-trinh.html',
  'thiet-ke/nang-cap.md': 'nang-cap.html',
  'tham-khao-mobile.md': 'tham-khao-mobile.html',
  'toi-uu-mobile.md': 'toi-uu-mobile.html',
  'art/prompt-hinh-quan.md': 'prompt-hinh-quan.html',
  'art/hinh-anh-vung-1.md': 'hinh-anh-vung-1.html',
  'art/thiet-ke-art.md': 'thiet-ke-art.html',
  'art/sa-ban-trong-game.md': 'sa-ban-trong-game.html',
  'art/quy-chuan-art.md': 'quy-chuan-art.html',
  'art/cong-cu-art.md': 'cong-cu-art.html',
  'art/so-do-man-hinh.md': 'so-do-man-hinh.html',
  'reference/README.md': 'reference.html',
  'thiet-ke/units.md': 'units.html',
  'animals/README.md': 'animals.html',
  'animals': 'animals.html',
};

// Đường dẫn đã chuẩn hoá tính từ doc/ -> href dùng được trong doc/html/
function mapRel(rel, hash) {
  const h = hash ? '#' + hash : '';
  if (MD[rel]) return MD[rel] + h;
  const a = rel.match(/^animals\/([a-z0-9-]+)\.md$/);
  if (a && !a[1].startsWith('_')) return 'animals.html#' + a[1];
  if (rel.startsWith('html/')) return rel.slice(5) + h;
  if (/\.html$/.test(rel) && !rel.includes('/')) return rel + h;
  return '../' + rel + h;
}

const CSS = `
.dl-bar{position:sticky;top:0;z-index:50;background:var(--panel,#fffdf7);border-bottom:1px solid var(--line,#d6cfbc);font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink,#23211c)}
.dl-top{display:flex;align-items:center;gap:8px;padding:6px 10px}
.dl-home{flex:none;padding:4px 12px;border-radius:999px;text-decoration:none;font-weight:700;background:var(--ink,#23211c);color:var(--panel,#fffdf7);white-space:nowrap}
.dl-home.on{box-shadow:0 0 0 2px var(--panel,#fffdf7),0 0 0 4px var(--ink,#23211c)}
.dl-tabs{display:flex;gap:2px;align-items:center;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}
.dl-tabs::-webkit-scrollbar{display:none}
.dl-tabs button{flex:none;font:inherit;border:0;background:none;color:inherit;padding:4px 11px;border-radius:999px;cursor:pointer;white-space:nowrap}
.dl-tabs button:hover{background:var(--line-soft,#e4ddca)}
.dl-tabs button.sel{background:var(--line-soft,#e4ddca)}
.dl-tabs button.cur{font-weight:700;box-shadow:inset 0 -2px 0 var(--ink,#23211c);border-radius:999px 999px 0 0}
.dl-sub{display:flex;flex-wrap:wrap;gap:2px 4px;padding:5px 10px 6px;border-top:1px solid var(--line-soft,#e4ddca);background:var(--bg,#f6f3ea)}
.dl-sub[hidden]{display:none}
.dl-sub a{padding:3px 10px;border-radius:999px;text-decoration:none;color:var(--ink,#23211c);white-space:nowrap}
.dl-sub a:hover{background:var(--line-soft,#e4ddca)}
.dl-sub a.on{background:var(--ink,#23211c);color:var(--panel,#fffdf7);font-weight:700}
.dl-sub a.st-cu,.dl-sub a.st-mot-phan{opacity:.75}
.dl-sub i{font-style:normal;font-size:10px;font-weight:700;letter-spacing:.03em;margin-left:5px;padding:0 5px;border-radius:999px;vertical-align:1px}
.dl-sub .t-nhap{background:#d2c6f7;color:#3a2a75}
.dl-sub .t-mot-phan{background:#f5d08a;color:#5c3c00}
.dl-sub .t-cu{background:#f0a9a9;color:#6b1a1a}
.dl-find{position:relative;flex:none}
.dl-find input{font:inherit;width:190px;padding:5px 10px;border:1px solid var(--line,#d6cfbc);border-radius:999px;background:var(--bg,#f6f3ea);color:var(--ink,#23211c)}
.dl-res{position:absolute;right:0;top:calc(100% + 6px);width:min(560px,calc(100vw - 20px));max-height:70vh;overflow:auto;background:var(--panel,#fffdf7);
  border:1px solid var(--line,#d6cfbc);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:6px;display:none}
.dl-res.open{display:block}
.dl-res a{display:block;padding:7px 9px;border-radius:8px;text-decoration:none;color:var(--ink,#23211c)}
.dl-res a:hover,.dl-res a.sel{background:var(--line-soft,#e4ddca)}
.dl-res .p{font-size:12px;font-weight:700;color:var(--muted,#6a6558)}
.dl-res .x{font-size:14px}
.dl-res mark{background:#ffe27a;color:#23211c;border-radius:3px}
.dl-res .none{padding:8px;color:var(--muted,#6a6558)}
.dl-st{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;padding:6px 14px;font:13px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;border-bottom:1px solid var(--line,#d6cfbc)}
.dl-st b{padding:1px 8px;border-radius:999px;font-size:12px;white-space:nowrap}
.dl-st.st-dung{background:#e3f3e3;color:#1f4d1f}.dl-st.st-dung b{background:#a9dba9}
.dl-st.st-mot-phan{background:#fdf0d5;color:#5c3c00}.dl-st.st-mot-phan b{background:#f5d08a}
.dl-st.st-cu{background:#f8dddd;color:#6b1a1a}.dl-st.st-cu b{background:#f0a9a9}
.dl-st.st-nhap{background:#ece6fb;color:#3a2a75}.dl-st.st-nhap b{background:#d2c6f7}
.dl-st a{color:inherit}
a.dl-code{white-space:nowrap;text-decoration:none;border-bottom:1px dotted currentColor;color:inherit}
@media (max-width:640px){
  .dl-top{flex-wrap:wrap}
  .dl-tabs{order:3;flex:1 0 100%}
  .dl-find{margin-left:auto}
  .dl-find input{width:140px}
}
`;

const TAG = { nhap: 'nháp', 'mot-phan': 'cũ một phần', cu: 'cũ' };

function barHtml(current) {
  const curG = GROUPS.findIndex(([, list]) => list.some(([f]) => f === current));
  const showG = curG >= 0 ? curG : 0;
  const tabs = GROUPS.map(([g], i) =>
    `<button type="button" data-g="${i}" class="${[i === showG ? 'sel' : '', i === curG ? 'cur' : ''].filter(Boolean).join(' ')}">${g}</button>`).join('');
  const subs = GROUPS.map(([g, list], i) => `<nav class="dl-sub" data-g="${i}" aria-label="${g}"${i === showG ? '' : ' hidden'}>` + list.map(([f, t, st]) =>
    `<a href="${f}" class="${[f === current ? 'on' : '', 'st-' + st].filter(Boolean).join(' ')}"${f === current ? ' aria-current="page"' : ''}>${t.replace('★ ', '')}${TAG[st] ? `<i class="t-${st}">${TAG[st]}</i>` : ''}</a>`).join('') + '</nav>').join('');
  const info = INFO[current];
  const st = info ? `<div class="dl-st st-${info.st}"><b>${ST_LABEL[info.st]}</b><span>${info.note}${current !== 'tong-quan.html' ? ' Đã chốt gì và tìm ở đâu: <a href="tong-quan.html">Tổng quan</a>.' : ''}</span></div>` : '';
  // Bấm hoặc rê chuột vào tên nhóm thì hàng dưới đổi sang các trang của nhóm đó; rời thanh thì quay về nhóm của trang đang mở.
  const js = `<script>(function(){var bar=document.querySelector('.dl-bar');if(!bar)return;var tabs=bar.querySelectorAll('.dl-tabs button'),subs=bar.querySelectorAll('.dl-sub'),home=${showG};
function show(i){tabs.forEach(function(b){b.classList.toggle('sel',+b.getAttribute('data-g')===i);});subs.forEach(function(s){s.hidden=+s.getAttribute('data-g')!==i;});}
tabs.forEach(function(b){var i=+b.getAttribute('data-g');b.addEventListener('click',function(){show(i);});b.addEventListener('mouseenter',function(){show(i);});b.addEventListener('focus',function(){show(i);});});
bar.addEventListener('mouseleave',function(){show(home);});
var c=bar.querySelector('.dl-tabs button.cur');if(c){var t=c.parentNode;t.scrollLeft=Math.max(0,c.offsetLeft-t.offsetLeft-24);}})();</script>`;
  return `<!--dl-nav--><style>${CSS}</style><div class="dl-bar"><div class="dl-top"><a class="dl-home${current === 'brainstorm.html' ? ' on' : ''}" href="brainstorm.html" title="Trang gốc">★ Brainstorm</a>` +
    `<nav class="dl-tabs" aria-label="Nhóm tài liệu">${tabs}</nav>` +
    `<div class="dl-find"><input id="dl-q" type="search" placeholder="Tìm mọi trang…" autocomplete="off" aria-label="Tìm trong mọi trang"><div class="dl-res" id="dl-res" role="listbox"></div></div></div>${subs}</div>${js}${st}<!--/dl-nav-->`;
}

// Biến I-xxx, D-xxx thành link; ô tìm kiếm chung (nạp search-index.js khi cần)
function scripts(current) {
  return `<!--dl-codes--><script>(function(){var cur=${JSON.stringify(current)};
var re=/\\b([ID])-(\\d{3})\\b/g,skip={A:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1};
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
for(var p=n.parentNode;p&&p!==document.body;p=p.parentNode){if(skip[p.nodeName]||(p.classList&&p.classList.contains('dl-bar')))return NodeFilter.FILTER_REJECT;}
re.lastIndex=0;return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;}});
var list=[];while(w.nextNode())list.push(w.currentNode);
list.forEach(function(n){var s=n.nodeValue,f=document.createDocumentFragment(),last=0,m;re.lastIndex=0;
while((m=re.exec(s))){f.appendChild(document.createTextNode(s.slice(last,m.index)));
var page=m[1]==='I'?'ideas.html':'decisions.html',a=document.createElement('a');
a.href=(page===cur?'':page)+'#'+m[0];a.className='dl-code';a.textContent=m[0];f.appendChild(a);last=re.lastIndex;}
f.appendChild(document.createTextNode(s.slice(last)));n.parentNode.replaceChild(f,n);});
// Tìm mọi trang
var q=document.getElementById('dl-q'),box=document.getElementById('dl-res');if(!q)return;
var norm=function(s){return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();};
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var idx=null,loading=false,sel=-1,waiting=[];
function load(cb){if(idx)return cb();waiting.push(cb);if(loading)return;loading=true;var sc=document.createElement('script');sc.src='search-index.js';
sc.onload=function(){idx=(window.DOC_INDEX||[]).map(function(r){return{p:r[0],t:r[1],h:r[2],a:r[3],x:r[4],n:norm(r[1]+' '+r[2]+' '+r[4])};});var w=waiting;waiting=[];w.forEach(function(f){f();});};
sc.onerror=function(){box.innerHTML='<div class="none">Chưa có dữ liệu tìm kiếm. Chạy node tools/gen-doc-html.js.</div>';box.classList.add('open');};document.head.appendChild(sc);}
// norm từng ký tự để vị trí trong chữ không dấu khớp với chữ gốc
function normEach(text){var out='';for(var i=0;i<text.length;i++){var c=norm(text[i]);out+=c.length===1?c:(c[0]||' ');}return out;}
function mark(text,words){var nt=normEach(text),on=new Array(text.length).fill(false);
words.forEach(function(w){var i=nt.indexOf(w);while(i>=0){for(var k=i;k<i+w.length;k++)on[k]=true;i=nt.indexOf(w,i+w.length);}});
var out='',open=false;for(var i=0;i<text.length;i++){if(on[i]&&!open){out+='<mark>';open=true;}if(!on[i]&&open){out+='</mark>';open=false;}out+=esc(text[i]);}
return out+(open?'</mark>':'');}
function snip(x,w){var i=normEach(x).indexOf(w[0]);var a=Math.max(0,i-60);return(a>0?'…':'')+x.slice(a,a+200)+(x.length>a+200?'…':'');}
function run(){var v=norm(q.value.trim());if(v.length<2){box.classList.remove('open');return;}
load(function(){var words=v.split(/\\s+/).filter(Boolean);var res=[];
for(var i=0;i<idx.length&&res.length<40;i++){var r=idx[i],ok=true;for(var j=0;j<words.length;j++){if(r.n.indexOf(words[j])<0){ok=false;break;}}if(ok)res.push(r);}
sel=-1;box.innerHTML=res.length?res.map(function(r){var s=snip(r.x,words);
return '<a href="'+r.p+(r.a?'#'+r.a:'')+'"><div class="p">'+esc(r.t)+(r.h?' · '+esc(r.h):'')+'</div><div class="x">'+mark(s,words)+'</div></a>';}).join('')
:'<div class="none">Không thấy. Thử gõ ít chữ hơn.</div>';box.classList.add('open');});}
q.addEventListener('input',run);q.addEventListener('focus',function(){load(function(){});if(q.value)run();});
q.addEventListener('keydown',function(e){var items=box.querySelectorAll('a');if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();
sel=Math.max(0,Math.min(items.length-1,sel+(e.key==='ArrowDown'?1:-1)));items.forEach(function(a,i){a.classList.toggle('sel',i===sel);});if(items[sel])items[sel].scrollIntoView({block:'nearest'});}
else if(e.key==='Enter'&&items.length){(items[sel>=0?sel:0]).click();}else if(e.key==='Escape'){box.classList.remove('open');q.blur();}});
document.addEventListener('click',function(e){if(!e.target.closest('.dl-find'))box.classList.remove('open');});
document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();q.focus();}});
})();</script><!--/dl-codes-->`;
}

// Hoàn thiện một trang: đổi link md, gắn thanh liên kết, nhãn tình trạng, tìm kiếm, link mã I-, D-.
// srcDir: thư mục (tính từ doc/) mà các link tương đối trong trang được viết theo.
function finish(html, current, srcDir = '.') {
  const path = require('path').posix;
  // Bỏ cả dòng xuống mà lần chèn trước thêm vào, để chạy lại nhiều lần không sinh thêm dòng trống
  html = html.replace(/\n?<!--dl-nav-->[\s\S]*?<!--\/dl-nav-->/g, '').replace(/<!--dl-codes-->[\s\S]*?<!--\/dl-codes-->\n?/g, '');
  html = html.replace(/href="(?:\.\.\/)?html\/([^"]+)"/g, 'href="$1"');
  html = html.replace(/href="([^"#:]+\.md|animals\/?)(?:#([^"]*))?"/g, (m, p, hash) => {
    const rel = path.normalize(path.join(srcDir, p)).replace(/\/$/, '');
    return `href="${mapRel(rel, hash)}"`;
  });
  // Chữ của link là tên file md (ví dụ "units.md") thì đổi thành tên trang
  const TITLE = Object.fromEntries(PAGES);
  html = html.replace(/(<a [^>]*href="([^"]*)"[^>]*>)([^<]*\.md)(<\/a>)/g, (m, open, href, text, close) => {
    const file = href.split('#')[0] || current;
    return TITLE[file] ? open + TITLE[file] + close : m;
  });
  html = html.replace(/<body([^>]*)>/, (m) => m + '\n' + barHtml(current));
  html = html.replace(/<\/body>/, scripts(current) + '\n</body>');
  return html;
}

module.exports = { GROUPS, PAGES, INFO, MD, mapRel, finish };
