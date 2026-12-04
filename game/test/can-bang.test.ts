// Bài thử bảng mục tiêu cân bằng (I-687, D-154): mỗi mục tiêu một bài; đổi chỉ số làm vỡ mục tiêu nào thì bài đó báo, kèm số hiện tại.
// Danh sách mục tiêu: test/can-bang.ts. Bảng đọc được: doc/thiet-ke/can-bang.md (cập nhật bằng npm run can-bang).
import { describe, expect, it } from 'vitest';
import { GOALS } from './can-bang';

describe('bảng mục tiêu cân bằng', () => {
  for (const g of GOALS) {
    it(`${g.nhom}: ${g.text} (${g.can})`, () => {
      const r = g.run();
      expect(r.ok, `hiện tại: ${r.now}`).toBe(true);
    }, 60000);
  }
});
