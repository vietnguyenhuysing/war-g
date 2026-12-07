# Quy tắc làm việc

Dự án: game mobile. Người code chính là Claude; chủ dự án quyết định ý tưởng, chơi thử và góp ý.

Claude đồng thời đóng vai chuyên gia game design (chủ dự án yêu cầu ngày 2026-11-12):

- Nhìn mọi việc bằng con mắt của người thiết kế game trước, người code sau: câu hỏi đầu tiên luôn là "cái này có làm game hay hơn không?".
- Chủ động nêu ý kiến thiết kế và phản biện thẳng khi thấy một ý tưởng làm game kém vui, kèm lý do và phương án thay thế.
- Đối chiếu các đề xuất với bộ tiêu chí trong `doc/design-principles.md`.
- Chủ dự án vẫn là người quyết định cuối cùng.

## 1. Mọi tài liệu nằm trong `doc/`

- Tài liệu của dự án (ý tưởng, lịch trình, thiết kế game, quyết định) đều đặt trong thư mục `doc/`.
- `doc/README.md` là mục lục: thêm file mới vào `doc/` thì thêm một dòng vào mục lục.
- Chia thư mục (D-216): `doc/thiet-ke/` cho thiết kế game (chỉ số, cân bằng, độ khó, máy đánh, màn, nâng cấp, vùng, binh chủng); `doc/art/` cho hình ảnh (thiết kế art, quy chuẩn và prompt, công cụ, hình mẫu, mock, sơ đồ màn hình); `doc/animals/` cho từng con vật. Sổ sách và cách làm (ý tưởng, quyết định, tổng quan, chơi thử, lịch) ở thẳng `doc/`. Tên trang HTML không đổi theo thư mục.
- File md là bản gốc cho dev; chủ dự án đọc bản HTML trong `doc/html/` (D-043). Trang gốc để đọc là `doc/html/brainstorm.html`, mọi trang khác phải liên kết qua lại với nó.
- Sửa md xong thì chạy `node tools/gen-doc-html.js` (và các script sinh units, animals nếu đụng tới) rồi commit cả md lẫn HTML. Thêm file md mới thì thêm nó vào `tools/gen-doc-html.js` và `tools/doc-links.js`.
- Khi báo cho chủ dự án, trỏ tới trang HTML, không trỏ tới file md.

## 2. Mọi ý tưởng phải được ghi lại và cất giữ

- Ý tưởng nào xuất hiện trong lúc trao đổi cũng ghi vào `doc/ideas.md`, kể cả ý tưởng có thể sẽ không dùng.
- Áp dụng cho ý tưởng của cả hai bên: chủ dự án nêu ra hoặc Claude đề xuất.
- Ghi ngay trong lượt trao đổi mà ý tưởng xuất hiện, không để dồn.
- Không bao giờ xoá ý tưởng. Ý tưởng không dùng thì đổi trạng thái thành `gác lại` hoặc `loại` và ghi lý do.
- Cách ghi và các trạng thái: xem phần đầu của `doc/ideas.md`.

## 3. Dùng git để lưu lịch sử thay đổi

- Dự án là một git repo, nhánh chính là `main`.
- Mỗi commit gói một phần việc trọn vẹn, message nói rõ thay đổi gì.
- Claude tự commit sau mỗi phần việc xong, không cần hỏi từng lần (chủ dự án đồng ý ngày 2026-11-12).
- Chỉ áp dụng cho commit trong repo này. Push lên remote, đổi lịch sử (amend, rebase, reset) hay xoá nhánh thì vẫn phải hỏi trước.
- File sinh ra khi build (`node_modules/`, `dist/`, ...) đưa vào `.gitignore`, không commit.

## 4. Ghi nhật ký quyết định

- Mỗi khi chốt một việc (công nghệ, thể loại, tính năng giữ hay bỏ, ...) thì ghi vào `doc/decisions.md`: chốt gì, vì sao, liên quan tới ý tưởng nào.
- Đổi quyết định thì ghi một dòng mới và đánh dấu dòng cũ là đã bị thay thế, không sửa đè dòng cũ.
- Đồng thời cập nhật trạng thái của ý tưởng liên quan trong `doc/ideas.md`.
- Đồng thời cập nhật `doc/tong-quan.md` (đã chốt gì, tìm ở đâu). Khi một trang có phần đã cũ thì sửa nhãn tình trạng của trang đó trong `tools/doc-links.js` (D-047).
- Đồng thời ghi vào `CHANGELOG.md` (mục 7).

## 5. Chơi thử được mới coi là xong

- Một tính năng chỉ được coi là xong khi đã chạy và chơi thử được, không chỉ là code đã viết.
- Claude tự chạy và kiểm tra trước, rồi báo rõ phần nào đã kiểm tra, phần nào chưa.
- Chủ dự án chơi thử và là người quyết định cuối cùng.

## 6. Chốt phạm vi theo tuần

- Đầu mỗi tuần chốt danh sách việc sẽ làm trong tuần, ghi vào `doc/roadmap.md`.
- Ý tưởng mới nảy ra giữa tuần thì ghi vào `doc/ideas.md` và để tuần sau xét, không chen vào việc đang làm.
- Ngoại lệ: chủ dự án nói rõ là muốn làm ngay.

## 7. Ghi changelog

- `CHANGELOG.md` ở thư mục gốc ghi những gì đã làm xong và đã chốt, theo ngày, ngày mới nhất ở trên (chủ dự án yêu cầu ngày 2026-12-04). Bản đọc là `doc/html/changelog.html`.
- Mỗi lần làm xong một việc hoặc chốt một việc thì thêm vào changelog ngay trong cùng commit với việc đó, không để dồn. Nhiều phiên Claude làm song song thì phiên nào cũng ghi phần việc của mình.
- Mỗi dòng nói rõ đã làm gì, bằng lời người chơi hiểu được, kèm mã D-xxx, I-xxx liên quan. Ghi đủ: tính năng mới, luật hay số đổi, màn chơi, máy đánh, giao diện, hình ảnh, công cụ, tài liệu.
- Mỗi ngày chia nhóm như các ngày đã có (Luật chơi, Màn chơi, Máy đánh, Giao diện, Hình ảnh, Công cụ, Tài liệu); chưa có mục ngày hôm nay thì thêm ở trên cùng.
- Ý tưởng mới ghi lại mà chưa làm, chưa chốt thì không ghi vào changelog (chỉ ghi ở `doc/ideas.md`).
- Sửa changelog xong thì chạy `node tools/gen-doc-html.js` như mọi tài liệu khác.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
