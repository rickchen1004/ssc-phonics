/* 吉祥物與圖示：沿用舊版的 SVG 字串（本機固定內容） */
const svg = (html: string) => <span className="art" dangerouslySetInnerHTML={{ __html: html }} />;

export const MASCOT = svg(`<svg class="mascot" viewBox="0 0 200 200" aria-hidden="true">
<ellipse cx="100" cy="190" rx="52" ry="6" fill="rgba(0,0,0,.16)"/>
<path d="M50 172C22 172 8 155 10 134C12 116 24 106 39 104C34 77 50 55 75 57C83 34 105 24 126 31C146 38 157 54 158 72C179 73 193 91 189 111C201 123 200 145 188 158C178 169 165 172 150 172Z" fill="#fffdf7" stroke="#d9c496" stroke-width="6" stroke-linejoin="round"/>
<path d="M82 52C90 41 102 37 113 39" fill="none" stroke="#e9d8b8" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="70" cy="96" rx="11" ry="14" fill="#2f342a"/><ellipse cx="130" cy="96" rx="11" ry="14" fill="#2f342a"/>
<circle cx="74" cy="90" r="5" fill="#fff"/><circle cx="134" cy="90" r="5" fill="#fff"/><circle cx="66" cy="102" r="2.2" fill="#fff"/><circle cx="126" cy="102" r="2.2" fill="#fff"/>
<ellipse cx="44" cy="120" rx="13" ry="8" fill="#f2b8a2" opacity=".9"/><ellipse cx="156" cy="120" rx="13" ry="8" fill="#f2b8a2" opacity=".9"/>
<path d="M70 116Q100 126 130 116Q126 156 100 156Q74 156 70 116Z" fill="#7f1d1d" stroke="#450a0a" stroke-width="3" stroke-linejoin="round"/><ellipse cx="100" cy="146" rx="15" ry="7" fill="#d98a72"/></svg>`);
export const SPEAKER = svg('<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4zm12-1v8a5 5 0 0 0 0-8z"/></svg>');
export const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z';
