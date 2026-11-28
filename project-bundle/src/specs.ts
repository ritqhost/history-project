import type {GenericSpec} from './scenes/Generic';
import type {MapSpec} from './scenes/MapScene';
import type {CardsSpec} from './scenes/CardsScene';
import {RED} from './lib';

export type Spec = (GenericSpec | MapSpec | CardsSpec) & {id: string; frames: number};
const S = (id: string, sec: number, spec: GenericSpec | MapSpec | CardsSpec): Spec => ({...spec, id, frames: Math.round(sec * 30)});

// Part 1 - Boi canh lich su (S02-S11). Durations come from scenes.json (text length).
export const SPECS: Spec[] = [
  S('S03', 7.7, {kind: 'cards', title: 'NƯỚC NGA DƯỚI CHẾ ĐỘ NGA HOÀNG', ghost: 'nicholas',
    cards: [{label: 'CHÍNH TRỊ', icon: 'crown', photo: 'nicholas', pos: 'center 14%', at: 22},
            {label: 'KINH TẾ', icon: 'factory', photo: 'brodsky', pos: 'center 45%', at: 80},
            {label: 'XÃ HỘI', icon: 'people', photo: 'women_1917', pos: 'center 45%', at: 138}],
    badge: {text: 'MÂU THUẪN', at: 196}}),
  S('S04', 5.3, {kind: 'generic',
    cuts: [{src: 'women_1917', len: 80}, {src: 'brodsky', len: 79, whip: 260}],
    kickers: [{text: 'VÔ CÙNG KHÓ KHĂN', at: 5, until: 80, size: 140}, {text: 'CÔNG NHÂN · NÔNG DÂN', at: 84, size: 120, color: RED}], hits: [80]}),
  S('S09', 6.5, {kind: 'generic',
    cuts: [{src: 'women_1917', len: 65}, {src: 'brodsky', len: 65, whip: -260}, {src: 'crowd', len: 65, whip: 260}],
    kickers: [{text: 'KINH TẾ BỊ TÀN PHÁ', at: 5, until: 65, size: 130}, {text: 'SẢN XUẤT ĐÌNH TRỆ', at: 68, until: 130, size: 130},
      {text: 'ĐỜI SỐNG THIẾU THỐN', at: 133, size: 130, color: RED}], hits: [65, 130]}),
  S('S10', 8.0, {kind: 'map',
    lit: [{names: ['Ukraine'], at: 24}, {names: ['Russia'], at: 74}, {names: ['Belarus'], at: 124}, {names: ['Georgia', 'Armenia', 'Azerbaijan'], at: 172}],
    kickers: [{text: 'CÁC NƯỚC CỘNG HÒA XÔ VIẾT', at: 8, size: 92, top: 56}]}),
  S('S11', 5.0, {kind: 'map', litAll: true,
    lit: [{names: ['Ukraine'], at: 0}, {names: ['Russia'], at: 0}, {names: ['Belarus'], at: 0}, {names: ['Georgia', 'Armenia', 'Azerbaijan'], at: 0}],
    lines: [{from: ['Ukraine', 'Belarus', 'Georgia', 'Armenia', 'Azerbaijan'], at: 14, len: 46}],
    kickers: [{text: 'NHU CẦU LIÊN KẾT', at: 6, until: 84, size: 92, top: 56}, {text: 'NGÀY CÀNG CẤP THIẾT', at: 84, size: 92, top: 56, color: RED}]}),
];
