// Bản đồ cố định cho bài thử (bản sao màn 4 vùng 1 ngày 2026-11-19). Bài thử dựa vào chỗ đứng của quân ở đây,
// nên chủ dự án sửa màn 4 thật bằng công cụ vẽ bản đồ thì bài thử không hỏng theo.
import raw from './ban-do-bai-thu.json';
import { MapDef, stateFromMap } from '../src/core/mapdef';
import { State } from '../src/core/rules';

export const BAI_THU = raw as unknown as MapDef;
export const testGame = (): State => stateFromMap(BAI_THU);
