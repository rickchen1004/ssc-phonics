/** 全書目錄。有 id 的課已開放。 */
export interface Entry { chip: string; name: string; sound?: string; id?: string }
export interface Chapter { title: string; en: string; lessons: Entry[] }

const soon = (chip: string, name: string, sound?: string): Entry => ({ chip, name, sound });

export const CHAPTERS: Chapter[] = [
  { title: '短母音', en: 'Short Vowels', lessons: [
    { chip: 'a', name: '短母音 a', sound: '[æ]', id: 'short-a' },
    { chip: 'e', name: '短母音 e', sound: '[ɛ]', id: 'short-e' },
    { chip: 'i', name: '短母音 i', sound: '[ɪ]', id: 'short-i' },
    { chip: 'o', name: '短母音 o', sound: '[ɑ]', id: 'short-o' },
    { chip: 'u', name: '短母音 u', sound: '[ʌ]', id: 'short-u' },
    { chip: '★', name: '五個短母音大挑戰', id: 'short-mix' }] },
  { title: '長母音', en: 'Long Vowels', lessons: [
    { chip: 'a_e', name: 'a_e・ai・ay', id: 'long-a' },
    { chip: 'ee', name: 'ee・ea', id: 'long-e' },
    { chip: 'i_e', name: 'i_e・ie・igh', id: 'long-i' },
    { chip: 'o_e', name: 'o_e・oa・ow', id: 'long-o' },
    { chip: 'u_e', name: 'u_e・ew・ui・ue', id: 'long-u' },
    { chip: '★', name: '五個長母音大挑戰', id: 'long-mix' }] },
  { title: '子音組合', en: 'Consonant Teams', lessons: [
    soon('sh', 'sh・ch'), soon('th', 'th', '[θ] [ð]'), soon('ng', 'ng・nk・ong'), soon('ck', 'ck・ph・wh')] },
  { title: '混合子音', en: 'Blends', lessons: [
    soon('st', 'st sp sk sm sn sw'), soon('bl', 'bl pl gl cl fl'), soon('br', 'br pr gr cr dr tr')] },
  { title: '其他母音', en: 'More Vowels', lessons: [
    soon('oo', 'oo', '[ʊ] [u]'), soon('aw', 'al・au・aw・ough', '[ɔ]'), soon('ou', 'ou・ow', '[aʊ]'), soon('oy', 'oy・oi', '[ɔɪ]')] },
  { title: '母音 + r', en: 'R-controlled', lessons: [
    soon('ar', 'ar・or'), soon('er', 'er・ir・ur', '[ɚ] [ɝ]'), soon('air', 'air・are・ear', '[ɛr]'), soon('eer', 'ear・eer・ere', '[ɪr]')] },
  { title: '進階規則', en: 'Special Rules', lessons: [
    soon('c/g', '軟音 c・g'), soon('si', 'su・si', '[ʒ]'), soon('wr', 'x・y・wr・gh')] },
  { title: '音節與重音', en: 'Syllables & Stress', lessons: [soon('•', '拆音節'), soon('ə', '重音與 [ə]')] },
  { title: '附錄', en: 'Extra', lessons: [soon('?', '單字查詢工具')] },
];

/** 已開放的課，依目錄順序 */
export const OPEN = CHAPTERS.flatMap((c) => c.lessons).filter((l): l is Entry & { id: string } => !!l.id);
