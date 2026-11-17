// Bản đồ có sẵn trong game. Bản đồ vẽ bằng công cụ (editor.html) nằm ở game/maps/*.json (D-114).
// Core game dùng màn 4 vùng 1 "Tiếng gầm trong gara", bản Dễ (doc/vung-1.md, D-096, D-112, D-113).
import man4 from '../../maps/vung-1-man-4.json';
import { MapDef, stateFromMap } from './mapdef';
import { State } from './rules';

export const DEFAULT_MAP = man4 as MapDef;
export const newGame = (m: MapDef = DEFAULT_MAP): State => stateFromMap(m);
