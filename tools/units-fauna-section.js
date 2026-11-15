// Dựng phần 13 "Con vật theo vùng" cho units.html. Được gen-units-html.js gọi. Liên quan: I-392.
const { ROLES, REGIONS } = require('./units-fauna.js');

module.exports = function faunaSection(esc) {
  const RG = Object.fromEntries(ROLES.map(r => [r.code, r]));
  const lowerFirst = t => t.charAt(0).toLowerCase() + t.slice(1);
  const chip = c => `<span class="chip ${RG[c].g}">${RG[c].short}</span>`;
  // Tên loài trỏ tới thẻ của loài đó trong animals.html (I-391)
  const slug = n => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const link = (s, inner) => `<a href="animals.html#${slug(s.name)}">${inner}</a>`;
  const names = new Set();
  const pairs = new Set();
  REGIONS.forEach(r => r.species.forEach(s => { names.add(s.name); [...s.roles].forEach(c => pairs.add(s.name + c)); }));

  const head = ROLES.map(r => `<th scope="col" class="ctr g-${r.g}">${r.short}</th>`).join('');
  const rows = REGIONS.map(r => `            <tr><th scope="row"><span class="rg">${r.n} · ${esc(r.name)}</span></th>${ROLES.map(role => `<td>${r.species.filter(s => s.roles.includes(role.code)).map(s => link(s, s.join ? `<b>${esc(s.name)}</b>` : esc(s.name))).join(', ')}</td>`).join('')}</tr>`).join('\n');

  const card = r => {
    const cls = r.n === 1 ? ' home' : (r.n >= 19 ? ' enemy' : '');
    const items = r.species.map(s => `
            <li>
              <div class="sp-top"><a class="sp-name" href="animals.html#${slug(s.name)}">${esc(s.name)}</a>${s.join ? `<span class="joined">${r.n === 1 ? 'bầy khởi đầu' : 'gia nhập'}</span>` : ''}</div>
              <div class="chips">${[...s.roles].map(chip).join('')}</div>
              <p class="sp-look">${esc(s.look)}.</p>${s.extra ? `
              <p class="sp-extra">Để dành: ${esc(lowerFirst(s.extra))}.</p>` : ''}
            </li>`).join('');
    return `        <li class="region${cls}">
          <span class="k">Vùng ${r.n} · ${r.species.length} loài</span>
          <h4>${esc(r.name)}</h4>
          <p class="scene">${esc(r.scene)}.${r.side ? ' ' + esc(r.side) + '.' : ''}</p>
          <ul class="sp">${items}
          </ul>
        </li>`;
  };

  return `  <!-- ===================== 13 ===================== -->
  <section class="topic" id="con-vat-vung">
    <div class="topic-head"><span class="topic-num">PHẦN 13</span><h2>Con vật theo vùng</h2></div>
    <span class="stamp">Đề xuất · chưa chốt</span>

    <div class="answer">
      <p class="label">Yêu cầu (I-370)</p>
      <p style="margin-top: 0"><b>Mỗi vùng 5 đến 8 loài, các loài của một vùng phủ được tất cả binh chủng.</b></p>
      <p>Cách làm: mỗi loài đảm nhận 1 đến 2 binh chủng, nên 5 loài × 2 = 10 là vừa đủ phủ mười binh chủng. Tổng cộng ${names.size} loài, ${pairs.size} cặp loài và binh chủng.</p>
      <p>Thông tin chi tiết từng loài (tính cách, hình ảnh, hoạt ảnh, hiệu ứng, âm thanh) nằm trong thư mục <a href="animals/README.md">animals/</a>, mỗi loài một file (D-036). <b>Bấm tên một loài</b> trong bảng phủ hoặc trong thẻ vùng để mở thẻ chi tiết của loài đó ở <a href="animals.html">animals.html</a> (I-391).</p>
      <p class="muted">Ở mỗi vùng, quân của vùng đó khoác hình các loài này. Nhãn "gia nhập" là loài gia nhập bầy sau khi thắng vùng, lấy theo regions.md; ở vùng 1 là bầy khởi đầu. Vùng 1 là bầy nhà; vùng 19 và 20 là Bầy Cống. Đây là kế hoạch hình ảnh: binh chủng vẫn mở dần theo vùng (I-339).</p>
    </div>

    <h3>Cách xếp (I-371 đến I-373)</h3>
    <p>Xếp theo dáng và tính của con vật, để nhìn con vật là đoán được việc của nó:</p>
    <div class="scroll">
      <table class="sticky">
        <thead><tr><th scope="col">Dáng, tính</th><th scope="col">Binh chủng</th><th scope="col">Ví dụ</th></tr></thead>
        <tbody>
          <tr><th scope="row">Nhỏ, đông</th><td>${chip('S')} ${chip('M')}</td><td>Kiến, cào cào, đỉa, gián</td></tr>
          <tr><th scope="row">Có càng, sừng, mỏ to, hay húc</th><td>${chip('G')}</td><td>Chó, ngỗng, tê giác, mỏ sừng</td></tr>
          <tr><th scope="row">Có gai, cổ cao, tai to, lưỡi bắn lên</th><td>${chip('K')} ${chip('A')}</td><td>Nhím, hươu cao cổ, thỏ, ếch</td></tr>
          <tr><th scope="row">Biết ném, phun, lao từ trên xuống</th><td>${chip('C')} ${chip('P')}</td><td>Sóc, khỉ, bọ xít, bói cá</td></tr>
          <tr><th scope="row">Nhanh</th><td>${chip('R')}</td><td>Mèo, thỏ, còng, cáo</td></tr>
          <tr><th scope="row">To, có giáp, có mai</th><td>${chip('T')}</td><td>Trâu, tê tê, rùa, voi</td></tr>
          <tr><th scope="row">Biết bay</th><td>${chip('B')}</td><td>Vùng nào cũng có ít nhất một loài bay</td></tr>
        </tbody>
      </table>
    </div>
    <ul class="plain">
      <li><b>Một loài giữ nguyên binh chủng ở mọi vùng nó xuất hiện, kể cả sau khi gia nhập bầy</b> (đã chốt, D-037): bói cá ở vùng 6 và 12, còng ở vùng 12 và 13, bọ cạp ở vùng 11 và 16. Loài cùng họ cũng nên giống nhau: nhím, nhím biển, kỳ nhông gai đều là phòng không; cáo sa mạc và cáo tuyết đều là trinh sát và xe phòng không.</li>
      <li><b>Loài đã gia nhập bầy thì không xuất hiện làm quân bản địa ở vùng sau,</b> để người chơi không nhầm quân mình với quân địch.</li>
    </ul>

    <h3>Bảng phủ binh chủng</h3>
    <p>Mỗi ô là loài đảm nhận binh chủng đó ở vùng đó. In đậm là loài gia nhập bầy (ở vùng 1 là bầy khởi đầu). Gạch màu dưới tên cột: vàng là bộ binh, cam là xe, xanh là máy bay.</p>
    <div class="scroll">
      <table class="sticky nowrap cover">
        <thead><tr><th scope="col">Vùng</th>${head}</tr></thead>
        <tbody>
${rows}
        </tbody>
      </table>
    </div>

    <h3>Từng vùng</h3>
    <ul class="regions">
${REGIONS.map(card).join('\n')}
    </ul>

    <p class="warn"><b>Bầy Cống (I-374):</b> phe địch xuyên suốt (I-105) gồm gián, rắn, ruồi, chuột cống, gấu mèo, muỗi, quạ. Xuất hiện từ vùng 1 (gián, rắn), làm chủ vùng 19 và 20. Quạ là không quân tinh nhuệ và đổi phe ở vùng 19 (I-124); sau đó muỗi gánh phần máy bay. Đây là câu trả lời nháp cho câu hỏi phe địch dùng binh chủng nào (I-142, I-143).</p>

    <h3>Gợi ý cho các binh chủng để dành (I-377)</h3>
    <div class="scroll">
      <table>
        <thead><tr><th scope="col">Binh chủng để dành</th><th scope="col">Loài gợi ý</th></tr></thead>
        <tbody>
          <tr><th scope="row">Thuỷ binh</th><td>Vịt (vùng 2), rái cá (6), cá sấu (12), rùa (13), cá heo (14)</td></tr>
          <tr><th scope="row">Trực thăng</th><td>Chuồn chuồn (5)</td></tr>
          <tr><th scope="row">Công binh</th><td>Hải ly (6), mối (9), chuột chũi (11)</td></tr>
          <tr><th scope="row">Bộ binh cơ giới</th><td>Kiến ngồi xe đồ chơi (1), lính cưỡi ngựa (15)</td></tr>
          <tr><th scope="row">Vận tải, theo luật mới của vùng 14 và 16</th><td>Bồ nông (14), lạc đà (16)</td></tr>
        </tbody>
      </table>
    </div>

    <h3>Cần để ý</h3>
    <ul class="plain">
      <li><b>Nhận ra binh chủng khi con vật đổi theo vùng (I-375).</b> Người chơi phải nhận ra binh chủng bằng dáng xe và vũ khí, không bằng con vật: mọi xe tăng cùng một dáng, mọi bazooka cùng một ống, huy hiệu số con có thêm biểu tượng binh chủng. Con vật chỉ là người lái, người cầm.</li>
      <li><b>Chi phí vẽ (I-376).</b> ${names.size} loài, ${pairs.size} cặp loài và binh chủng là rất nhiều hình. Cách giảm: vẽ ghép, xe và vũ khí vẽ một lần dùng chung, mỗi loài chỉ vẽ phần con vật gắn vào; và chỉ vẽ cặp nào màn chơi thật sự dùng.</li>
      <li><b>Không có cá</b> vì đang tạm bỏ qua cá (I-166). Cá heo là thú nên vẫn có.</li>
      <li><b>Vùng 15 đến 18 có thú nước ngoài</b> (hươu cao cổ, chim cánh cụt, bò Tây Tạng), vì danh sách vùng đã có ngựa, voi, lạc đà, sói.</li>
      <li><b>Nếu chốt đặc tính con vật cho bộ binh (I-361),</b> các loài bộ binh của mỗi vùng nên có đặc tính hợp với địa hình vùng đó (I-369): đỉa và ốc bươu ở ruộng nước, ba khía ở bãi bùn.</li>
    </ul>
  </section>

`;
};
