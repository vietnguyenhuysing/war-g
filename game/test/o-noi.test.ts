import { describe, expect, it } from 'vitest';
import { autoTiles, roomTiles, tubTile } from '../src/scene/art';

const grid = (rows: string[]) => rows.map(r => [...r].map(c => ({ n: 'nuoc', t: 'tham', '.': 'san' })[c]!));

describe('ô địa hình tự nối (D-255)', () => {
  it('sàn và ô đứng một mình', () => {
    const g = grid(['...', '.n.', '...']);
    expect(autoTiles(g, 0, 0)).toEqual(['san']);
    expect(autoTiles(g, 1, 1)).toEqual(['san', 'nuoc']);
  });

  it('chỉ nối với ô cùng loại: trên 1, phải 2, dưới 4, trái 8; mép bản đồ không tính', () => {
    const g = grid(['ntt', 'nn.', 'n..']);
    expect(autoTiles(g, 0, 1)).toEqual(['san', 'nuoc-7', 'nuoc-goc-tr', 'nuoc-goc-br']); // nối trên, phải, dưới; hai ô chéo không phải nước
    expect(autoTiles(g, 0, 0)).toEqual(['san', 'nuoc-4']); // bên phải là thảm nên không nối
    expect(autoTiles(g, 1, 0)).toEqual(['san', 'tham-2']);
  });

  it('nước góc trong: hai cạnh nối mà ô chéo không phải nước thì thêm miếng góc, thảm thì không', () => {
    expect(autoTiles(grid(['.n', 'nn']), 1, 1)).toEqual(['san', 'nuoc-9', 'nuoc-goc-tl']);
    expect(autoTiles(grid(['nn', 'nn']), 1, 1)).toEqual(['san', 'nuoc-9']);
    expect(autoTiles(grid(['.t', 'tt']), 1, 1)).toEqual(['san', 'tham-9']);
  });
});

describe('bồn tắm (D-258)', () => {
  const part = (g: string[][], y: number) => g[y].map((_, x) => tubTile(g, x, y)?.part ?? '-').join(' ');
  const files = (g: string[][], x: number, y: number) => tubTile(g, x, y)!.files.filter(f => f !== 'san').join(' ');

  it('hai hàng nước, thảm trên dưới là thành bồn, thảm bắc ngang là cầu dài 4 ô', () => {
    const g = grid(['ttttttttt.', 'nnnnttnnnn', 'nnnnttnnnn', '.ttttttttt']);
    expect(part(g, 0)).toBe('thanh thanh thanh thanh cau cau thanh thanh thanh -');
    expect(part(g, 1)).toBe('nuoc nuoc nuoc nuoc cau cau nuoc nuoc nuoc nuoc');
    expect(part(g, 3)).toBe('- thanh thanh thanh cau cau thanh thanh thanh thanh');
    expect(files(g, 0, 0)).toBe('bon-thanh-t bon-xa-phong'); // chạm khung gỗ thì không bo đầu
    expect(files(g, 8, 0)).toBe('bon-thanh-t-phai'); // bên cạnh là ô nhà: bo đầu
    expect(files(g, 1, 3)).toBe('bon-thanh-b-trai');
    expect(files(g, 4, 1)).toBe('bon-nuoc-t bon-cau-giua');
    expect(files(g, 4, 3)).toBe('bon-thanh-b bon-cau-b');
    expect(files(g, 1, 1)).toBe('bon-nuoc-t bon-vit');
    expect(files(g, 9, 1)).toBe('bon-nuoc-t bon-voi');
  });

  it('thảm sát hai bên tường nằm ngoài bồn, hai đầu bồn có thành', () => {
    const g = grid(['........', 'tnnnnnnt', 'tnnnnnnt', '........']);
    expect(part(g, 1)).toBe('- nuoc nuoc nuoc nuoc nuoc nuoc -');
    expect(files(g, 1, 2)).toBe('bon-nuoc-b bon-dau-trai bon-bot');
    expect(part(g, 0)).toBe('- - - - - - - -'); // sàn cạnh nước không thành thành bồn
  });

  it('nước 1 hàng hay 3 hàng không phải bồn; phòng khác không có bồn', () => {
    expect(tubTile(grid(['....', 'nnnn', '....']), 1, 1)).toBeNull();
    expect(tubTile(grid(['nnnn', 'nnnn', 'nnnn']), 1, 1)).toBeNull();
    expect(roomTiles('hien-sau', grid(['nnn', 'nnn']), 0, 0)).toEqual(['san', 'nuoc-6']);
    expect(roomTiles('phong-tam', grid(['nnn', 'nnn']), 0, 0)).toEqual(['san', 'bon-nuoc-t', 'bon-bot']);
  });
});
