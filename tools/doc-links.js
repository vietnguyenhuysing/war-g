// Phần dùng chung cho mọi trang HTML trong doc/html/:
//   - thanh liên kết tới mọi trang (brainstorm là trang gốc),
//   - đổi link tới file md thành link tới trang HTML tương ứng,
//   - biến mã I-xxx, D-xxx trong chữ thành link tới sổ ý tưởng và nhật ký quyết định.
// Được gen-doc-html.js, gen-units-html.js, gen-animals-html.js gọi. Liên quan: D-043, I-433.
'use strict';

// Thứ tự hiện trên thanh liên kết
const PAGES = [
  ['brainstorm.html', 'Brainstorm'],
  ['ideas.html', 'Ý tưởng'],
  ['decisions.html', 'Quyết định'],
  ['design-principles.html', 'Tiêu chí game hay'],
  ['game-design.html', 'Thiết kế tổng'],
  ['gameplay.html', 'Gameplay'],
  ['regions.html', '20 vùng'],
  ['vung-1.html', 'Vùng 1'],
  ['roadmap.html', 'Lịch phase'],
  ['units.html', 'Binh chủng'],
  ['chi-so-dot-dau.html', 'Chỉ số đợt đầu'],
  ['animals.html', 'Con vật'],
  ['reference.html', 'Tham khảo'],
  ['quy-tac.html', 'Quy tắc làm việc'],
];

// File md (tính từ doc/) -> trang HTML (trong doc/html/)
const MD = {
  'README.md': 'brainstorm.html',
  '../CLAUDE.md': 'quy-tac.html',
  'ideas.md': 'ideas.html',
  'decisions.md': 'decisions.html',
  'design-principles.md': 'design-principles.html',
  'game-design.md': 'game-design.html',
  'gameplay.md': 'gameplay.html',
  'regions.md': 'regions.html',
  'roadmap.md': 'roadmap.html',
  'chi-so-dot-dau.md': 'chi-so-dot-dau.html',
  'vung-1.md': 'vung-1.html',
  'reference/README.md': 'reference.html',
  'units.md': 'units.html',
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
  if (/\.html$/.test(rel) && !rel.includes('/')) return rel + h; // trang cùng thư mục
  return '../' + rel + h; // file khác trong doc/ (ít gặp)
}

const NAV_CSS = `
.dl-nav{position:sticky;top:0;z-index:50;display:flex;gap:4px;overflow-x:auto;scrollbar-width:thin;padding:6px 10px;
  background:var(--panel,#fffdf7);border-bottom:1px solid var(--line,#d6cfbc);font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.dl-nav a{flex:none;padding:4px 10px;border-radius:999px;text-decoration:none;color:var(--ink,#23211c);white-space:nowrap}
.dl-nav a:hover{background:var(--line-soft,#e4ddca)}
.dl-nav a.on{background:var(--ink,#23211c);color:var(--panel,#fffdf7);font-weight:700}
.dl-nav a.home{font-weight:700}
a.dl-code{white-space:nowrap;text-decoration:none;border-bottom:1px dotted currentColor;color:inherit}
`;

function navHtml(current) {
  const links = PAGES.map(([f, t], i) =>
    `<a href="${f}"${f === current ? ' class="on" aria-current="page"' : i === 0 ? ' class="home"' : ''}>${i === 0 ? '★ ' : ''}${t}</a>`).join('');
  return `<!--dl-nav--><style>${NAV_CSS}</style><nav class="dl-nav" aria-label="Các trang tài liệu">${links}</nav><!--/dl-nav-->`;
}

// Biến I-xxx, D-xxx trong chữ (không nằm trong link sẵn có) thành link
function codeScript(current) {
  return `<!--dl-codes--><script>(function(){var cur=${JSON.stringify(current)};
var re=/\\b([ID])-(\\d{3})\\b/g,skip={A:1,SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1};
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
for(var p=n.parentNode;p&&p!==document.body;p=p.parentNode){if(skip[p.nodeName])return NodeFilter.FILTER_REJECT;}
re.lastIndex=0;return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;}});
var list=[];while(w.nextNode())list.push(w.currentNode);
list.forEach(function(n){var s=n.nodeValue,f=document.createDocumentFragment(),last=0,m;re.lastIndex=0;
while((m=re.exec(s))){f.appendChild(document.createTextNode(s.slice(last,m.index)));
var page=m[1]==='I'?'ideas.html':'decisions.html',a=document.createElement('a');
a.href=(page===cur?'':page)+'#'+m[0];a.className='dl-code';a.textContent=m[0];f.appendChild(a);last=re.lastIndex;}
f.appendChild(document.createTextNode(s.slice(last)));n.parentNode.replaceChild(f,n);});
})();</script><!--/dl-codes-->`;
}

// Hoàn thiện một trang: đổi link md, gắn thanh liên kết và script mã I-, D-.
// srcDir: thư mục (tính từ doc/) mà các link tương đối trong trang được viết theo.
function finish(html, current, srcDir = '.') {
  const path = require('path').posix;
  html = html.replace(/<!--dl-nav-->[\s\S]*?<!--\/dl-nav-->/g, '').replace(/<!--dl-codes-->[\s\S]*?<!--\/dl-codes-->/g, '');
  html = html.replace(/href="(?:\.\.\/)?html\/([^"]+)"/g, 'href="$1"');
  html = html.replace(/href="([^"#:]+\.md|animals\/?)(?:#([^"]*))?"/g, (m, p, hash) => {
    let rel = path.normalize(path.join(srcDir, p)).replace(/\/$/, '');
    return `href="${mapRel(rel, hash)}"`;
  });
  // Chữ của link là tên file md (ví dụ "units.md") thì đổi thành tên trang
  const TITLE = Object.fromEntries(PAGES);
  html = html.replace(/(<a [^>]*href="([^"]*)"[^>]*>)([^<]*\.md)(<\/a>)/g, (m, open, href, text, close) => {
    const file = href.split('#')[0] || current;
    return TITLE[file] ? open + TITLE[file] + close : m;
  });
  html = html.replace(/<body([^>]*)>/, (m) => m + '\n' + navHtml(current));
  html = html.replace(/<\/body>/, codeScript(current) + '\n</body>');
  return html;
}

module.exports = { PAGES, MD, mapRel, finish, navHtml };
