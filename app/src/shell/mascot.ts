/* 封面和目錄的吉祥物（沿用舊版 SVG，本機固定內容） */
export const MOUTH: Record<string, string> = {"a": "<path d=\"M62 114Q100 128 138 114Q134 168 100 168Q66 168 62 114Z\" fill=\"#7f1d1d\" stroke=\"#450a0a\" stroke-width=\"3\"/><path d=\"M72 118Q100 127 128 118L126 130Q100 137 74 130Z\" fill=\"#fff\"/><ellipse cx=\"100\" cy=\"156\" rx=\"19\" ry=\"9\" fill=\"#d98a72\"/>", "e": "<path d=\"M58 118Q100 134 142 118Q138 154 100 154Q62 154 58 118Z\" fill=\"#7f1d1d\" stroke=\"#450a0a\" stroke-width=\"3\"/><path d=\"M68 121Q100 131 132 121L130 131Q100 139 70 131Z\" fill=\"#fff\"/><ellipse cx=\"100\" cy=\"146\" rx=\"15\" ry=\"6\" fill=\"#d98a72\"/>", "i": "<path d=\"M50 122Q100 142 150 122Q146 142 100 144Q54 142 50 122Z\" fill=\"#7f1d1d\" stroke=\"#450a0a\" stroke-width=\"3\"/><path d=\"M62 125Q100 138 138 125L136 133Q100 142 64 133Z\" fill=\"#fff\"/>", "o": "<ellipse cx=\"100\" cy=\"140\" rx=\"19\" ry=\"23\" fill=\"#7f1d1d\" stroke=\"#450a0a\" stroke-width=\"3\"/><ellipse cx=\"100\" cy=\"150\" rx=\"11\" ry=\"7\" fill=\"#d98a72\"/>", "u": "<ellipse cx=\"100\" cy=\"140\" rx=\"11\" ry=\"12\" fill=\"#7f1d1d\" stroke=\"#d98a72\" stroke-width=\"6\"/>"};

export const mascot = (blink: boolean, mouth = MOUTH.a, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 200 200" aria-hidden="true">
<ellipse cx="100" cy="190" rx="52" ry="6" fill="rgba(0,0,0,.16)"/>
<path d="M50 172C22 172 8 155 10 134C12 116 24 106 39 104C34 77 50 55 75 57C83 34 105 24 126 31C146 38 157 54 158 72C179 73 193 91 189 111C201 123 200 145 188 158C178 169 165 172 150 172Z" fill="#fffdf7" stroke="#d9c496" stroke-width="6" stroke-linejoin="round"/>
<path d="M82 52C90 41 102 37 113 39" fill="none" stroke="#e9d8b8" stroke-width="6" stroke-linecap="round"/>
<g class="${blink ? 'eyes' : ''}"><ellipse cx="70" cy="96" rx="11" ry="14" fill="#2f342a"/><ellipse cx="130" cy="96" rx="11" ry="14" fill="#2f342a"/>
<circle cx="74" cy="90" r="5" fill="#fff"/><circle cx="134" cy="90" r="5" fill="#fff"/><circle cx="66" cy="102" r="2.2" fill="#fff"/><circle cx="126" cy="102" r="2.2" fill="#fff"/></g>
<ellipse cx="44" cy="120" rx="13" ry="8" fill="#f2b8a2" opacity=".9"/><ellipse cx="156" cy="120" rx="13" ry="8" fill="#f2b8a2" opacity=".9"/>
<g class="mouth">${mouth}</g></svg>`;
