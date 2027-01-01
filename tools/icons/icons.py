"""課程單字卡的自繪 SVG 圖示（取代意思不貼切的 emoji）。
風格：64×64、粗外框用 currentColor（深色模式自動變亮）、柔和填色。
比較類（big、fat）：灰色是對照，彩色是答案。"""

S = 'stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
GRAY = '#cbd5e1'


def drop(x, y, color='#2563eb'):
    return f'<path d="M{x} {y}c-2.5 3.5-4 6-4 7.5a4 4 0 0 0 8 0c0-1.5-1.5-4-4-7.5z" fill="{color}"/>'


ICONS = {
    'argue': f'''<path d="M4 10h28v20H18l-9 8v-8H4z" fill="#e2b6a2" {S}/><path d="M32 30h28v20h-5v8l-9-8H32z" fill="#abc3b8" {S}/><path d="M18 15v7M18 26v.5M46 35v7M46 46v.5" {S}/>''',
    'value': f'''<path d="M16 12h32l12 16-28 30L4 28z" fill="#abc3b8" {S}/><path d="M4 28h56M22 28l10 30 10-30-10-16z" {S}/>''',
    'barbecue': f'''<path d="M8 30h48c0 12-10 20-24 20S8 42 8 30z" fill="#8a8f80" {S}/><path d="M20 49l-6 11M44 49l6 11M10 30h44" {S}/><circle cx="22" cy="24" r="5" fill="#a4502f" {S}/><circle cx="34" cy="24" r="5" fill="#a4502f" {S}/><path d="M44 20c-4-5 4-8 0-13M54 22c-4-5 4-8 0-13" stroke="#c8913f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>''',
    'knee': f'''<path d="M22 6l10 28-6 24h12" {S}/><circle cx="32" cy="34" r="11" stroke="#c8913f" stroke-width="4"/>''',
    'bean': f'''<path d="M14 22c10-14 34-10 36 8s-14 30-26 26-6-14-8-18-6-10-2-16z" fill="#a4502f" {S}/><path d="M26 28q10 0 10 14" stroke="#fff" stroke-width="3" fill="none"/>''',
    'line': f'''<path d="M8 50L56 14" stroke="#c8913f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="8" cy="50" r="4" fill="currentColor"/><circle cx="56" cy="14" r="4" fill="currentColor"/>''',
    'high': f'''<path d="M10 58V44h12v14" fill="{GRAY}" {S}/><path d="M30 58V10h14v48" fill="#e5a857" {S}/><path d="M54 40V14M49 20l5-7 5 7" stroke="#c8913f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>''',
    'fill': f'''<path d="M18 22h28l-4 34H22z" {S}/><path d="M20 36h24l-3 20H23z" fill="#60a5fa"/><path d="M32 4v24M25 21l7 8 7-8" stroke="#c8913f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>''',
    'rope': f'''<path d="M6 50c12 0 14-34 28-34s14 24 0 24-10-18 4-16 8 26 20 26" stroke="#c8913f" stroke-width="7" stroke-linecap="round" fill="none"/>''',
    'slow': f'''<path d="M10 42c0-22 36-22 36 0z" fill="#86a86b" {S}/><circle cx="54" cy="36" r="7" fill="#bccba6" {S}/><path d="M18 42v10M40 42v10" {S}/>''',
    'cute': f'''<circle cx="32" cy="34" r="22" fill="#f6d5c8" {S}/><circle cx="23" cy="30" r="4" fill="currentColor"/><circle cx="41" cy="30" r="4" fill="currentColor"/><path d="M25 42q7 7 14 0" {S}/><path d="M50 8c-6-6-12 3 0 10 12-7 6-16 0-10z" fill="#e2685a"/>''',
    'tube': f'''<path d="M18 12h28l-6 36H24z" fill="#abc3b8" {S}/><path d="M26 48h12v10H26zM18 12V6h28v6" {S}/>''',
    'flute': f'''<path d="M6 52L54 12l5 6-48 40z" fill="#cbd5e1" {S}/><circle cx="24" cy="42" r="2" fill="currentColor"/><circle cx="33" cy="34" r="2" fill="currentColor"/><circle cx="42" cy="27" r="2" fill="currentColor"/><path d="M14 16v16M14 16l10-4" stroke="#c8913f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="11" cy="32" r="4" fill="#c8913f"/>''',
    'new': f'''<path d="M32 4l7 13 14-4-4 14 11 7-12 7 4 15-14-4-6 12-7-12-14 4 4-15-10-8 12-6-4-14 14 4z" fill="#f2c14e" {S}/><path d="M24 40V26l16 14V26" {S}/>''',
    'few': f'''<circle cx="12" cy="44" r="7" fill="#c8913f" {S}/><circle cx="30" cy="44" r="7" fill="#c8913f" {S}/><g fill="none" stroke="{GRAY}" stroke-width="3" stroke-dasharray="4 4"><circle cx="50" cy="44" r="7"/><circle cx="14" cy="22" r="7"/><circle cx="32" cy="22" r="7"/><circle cx="50" cy="22" r="7"/></g>''',
    'glue': f'''<path d="M20 24h24v34H20z" fill="#fff" {S}/><path d="M26 24l4-18h4l4 18z" fill="#e2685a" {S}/><path d="M20 34h24v14H20z" fill="#abc3b8"/>''',
    # 大門：兩扇柵欄門
    'gate': f'''<path d="M8 56V14M56 56V14" {S}/><path d="M13 24h17v30H13zM34 24h17v30H34z" fill="#e5a857" {S}/>
<path d="M21 24v30M43 24v30M13 38h17M34 38h17" {S}/>''',
    # 膠帶
    'tape': f'''<circle cx="28" cy="32" r="21" fill="#e5bd8e" {S}/><circle cx="28" cy="32" r="9" fill="#fff" {S}/>
<path d="M28 53h30l-4-5 4-5H44" fill="#e5bd8e" {S}/>''',
    # 討厭：皺眉、吐舌、打叉
    'hate': f'''<circle cx="28" cy="34" r="22" fill="#e2b6a2" {S}/><path d="M17 25l8 5M39 25l-8 5M19 46q9-8 18 0" {S}/>
<path d="M46 6l12 12M58 6L46 18" stroke="#b91c1c" stroke-width="5" stroke-linecap="round"/>''',
    # 尾巴：灰色身體，彩色尾巴是答案
    'tail': f'''<ellipse cx="22" cy="44" rx="17" ry="12" fill="{GRAY}" {S}/><circle cx="12" cy="30" r="9" fill="{GRAY}" {S}/>
<path d="M38 42c18 2 20-12 14-18s-2-14 6-12" stroke="#c8913f" stroke-width="7" stroke-linecap="round" fill="none"/>''',
    # 主要的：中間大而彩色，旁邊小而灰
    'main': f'''<circle cx="10" cy="40" r="7" fill="{GRAY}"/><circle cx="54" cy="40" r="7" fill="{GRAY}"/>
<path d="M32 8l7 15 16 2-12 11 3 17-14-8-14 8 3-17L9 25l16-2z" fill="#f2c14e" {S}/>''',
    # 可以、也許：打勾與問號
    'may': f'''<path d="M6 36l9 10 16-22" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path d="M40 24c0-12 18-12 18 0 0 8-9 7-9 16" stroke="#c8913f" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="49" cy="52" r="3.5" fill="#c8913f"/>''',
    # 點：很多空心中的一個實心點（圈起來）
    'dot': f'''<circle cx="32" cy="32" r="9" fill="currentColor"/><circle cx="32" cy="32" r="21" stroke="#c8913f" stroke-width="4" stroke-dasharray="6 6"/>''',

    # 拖把
    'mop': f'''<path d="M46 6L28 40" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>
<path d="M20 36l18 9-2 5-18-9z" fill="#94a3b8" {S}/>
<path d="M18 42L8 56M23 45l-7 13M29 48l-3 12M35 50v10" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>''',

    # 點頭：頭和上下箭頭
    'nod': f'''<circle cx="28" cy="32" r="18" fill="#fde68a" {S}/><path d="M20 30h4M32 30h4M22 40q6 4 12 0" {S}/>
<path d="M54 14v34M48 21l6-7 6 7M48 41l6 7 6-7" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>''',

    # 但是：直走的路轉彎
    'but': f'''<path d="M8 48h22c14 0 6-30 22-30" stroke="#c8913f" stroke-width="6" stroke-linecap="round"/>
<path d="M46 10l10 8-10 8" {S}/><path d="M36 48h20" stroke="{GRAY}" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 9"/>''',

    # 小圓麵包
    'bun': f'''<path d="M8 40c0-16 10-24 24-24s24 8 24 24c0 8-6 10-24 10S8 48 8 40z" fill="#e5a857" {S}/>
<path d="M20 26l4 6M32 23v7M44 26l-4 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>''',

    # 泥巴
    'mud': f'''<path d="M6 46c0-6 8-6 12-10s10-2 14 0 12-2 16 4 12 4 10 10-14 8-26 8S6 54 6 46z" fill="#8b5e3c" {S}/>
<circle cx="16" cy="24" r="4" fill="#8b5e3c"/><circle cx="34" cy="16" r="5" fill="#8b5e3c"/><circle cx="50" cy="26" r="3" fill="#8b5e3c"/>''',

    # 搓、擦：手掌大小的海綿來回擦
    'rub': f'''<rect x="18" y="24" width="28" height="18" rx="6" fill="#fde68a" {S}/><path d="M6 52h52" {S}/>
<path d="M12 33H4M8 28l-5 5 5 5M52 33h8M56 28l5 5-5 5" stroke="#16a34a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>''',

    # 大的：小球（灰）對大球（彩）
    'big': f'''<path d="M4 56h56" {S}/>
<circle cx="15" cy="47" r="7" fill="{GRAY}" {S}/>
<circle cx="41" cy="36" r="18" fill="#fdba74" {S}/>
<path d="M32 27a9 9 0 0 1 8-5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>''',

    # 胖的：瘦（灰）對胖（彩）
    'fat': f'''<path d="M4 57h56" {S}/>
<circle cx="14" cy="17" r="5" fill="{GRAY}" {S}/>
<rect x="10" y="24" width="8" height="31" rx="4" fill="{GRAY}" {S}/>
<ellipse cx="42" cy="40" rx="18" ry="15" fill="#fdba74" {S}/>
<circle cx="42" cy="18" r="7" fill="#fde68a" {S}/>''',

    # 電風扇
    'fan': f'''<path d="M32 42v11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
<rect x="20" y="52" width="24" height="6" rx="3" fill="#93c5fd" {S}/>
<circle cx="32" cy="24" r="19" fill="#e0f2fe" {S}/>
<g fill="#7dd3fc" stroke="currentColor" stroke-width="2">
<ellipse cx="32" cy="15" rx="5" ry="8"/>
<ellipse cx="32" cy="15" rx="5" ry="8" transform="rotate(120 32 24)"/>
<ellipse cx="32" cy="15" rx="5" ry="8" transform="rotate(240 32 24)"/></g>
<circle cx="32" cy="24" r="3.5" fill="currentColor"/>''',

    # 坐：人坐在椅子上
    'sit': f'''<path d="M12 37h24M12 37V14M14 37v19M34 37v19" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
<path d="M27 21l-5 13h18l2 20M27 26l10 6" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="29" cy="13" r="6" fill="#fde68a" {S}/>''',

    # 濕的：滴水的衣服
    'wet': f'''<path d="M22 12l-12 8 5 9 6-4v27h22V25l6 4 5-9-12-8c-2 4-6 6-10 6s-8-2-10-6z" fill="#7dd3fc" {S}/>
{drop(27, 34)}{drop(37, 42)}{drop(10, 40, '#60a5fa')}{drop(54, 46, '#60a5fa')}''',

    # 打：球棒打到球
    'hit': f'''<path d="M8 56l7-7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
<path d="M15 49l19-19" stroke="#d97706" stroke-width="9" stroke-linecap="round"/>
<circle cx="45" cy="19" r="8" fill="#fff" {S}/>
<path d="M41 13c2 3 2 9 0 12M49 13c-2 3-2 9 0 12" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
<path d="M36 10l-3-4M56 26l5 2M54 9l4-4M38 30l-2 4" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>''',

    # 蓋子：鍋子（灰）上方掀起的蓋子（彩）
    'lid': f'''<path d="M12 34h40v14a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="{GRAY}" {S}/>
<path d="M12 39H7M52 39h5" {S}/>
<path d="M10 24a22 8 0 0 1 44 0z" fill="#fdba74" {S}/>
<circle cx="32" cy="13" r="3.5" fill="#fdba74" {S}/>
<path d="M6 16l-2-4M58 16l2-4" {S}/>''',

    # 混合：碗裡攪拌
    'mix': f'''<path d="M8 30h48a24 22 0 0 1-48 0z" fill="#c4b5fd" {S}/>
<ellipse cx="32" cy="30" rx="24" ry="5" fill="#fde68a" {S}/>
<path d="M22 30c4-3 12-3 16 0s-6 3-8 0" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
<path d="M38 29L52 5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
<path d="M10 16a18 18 0 0 1 12-8" {S}/><path d="M18 6l4 2-2 4" {S}/>''',

    # 尖端：鉛筆尖（圈起來）
    'tip': f'''<g transform="rotate(-35 32 32)">
<rect x="6" y="26" width="34" height="12" rx="2" fill="#fde68a" {S}/>
<path d="M40 26l14 6-14 6z" fill="#fed7aa" {S}/>
<path d="M49.5 30l4.5 2-4.5 2z" fill="currentColor"/></g>
<circle cx="50" cy="19.5" r="9" stroke="#ec4899" stroke-width="3" stroke-dasharray="4 3"/>''',

    # 讓：打開的門，箭頭請進
    'let': f'''<rect x="16" y="8" width="28" height="48" rx="2" fill="#334155" {S}/>
<path d="M16 8L7 13v38l9 5z" fill="#fdba74" {S}/>
<circle cx="11" cy="33" r="1.8" fill="currentColor"/>
<path d="M60 32H34M42 24l-8 8 8 8" stroke="#22c55e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>''',

    # 得到：雙手接住禮物
    'get': f'''<rect x="20" y="6" width="24" height="18" rx="3" fill="#f9a8d4" {S}/>
<path d="M32 6v18M20 14h24" stroke="#be185d" stroke-width="3"/>
<path d="M32 29v7M28 33l4 4 4-4" {S}/>
<path d="M8 43c0 8 10 13 24 13s24-5 24-13z" fill="#fde68a" {S}/>
<path d="M20 46v4M28 47v4M36 47v4M44 46v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>''',

    # 一組：三個一樣的杯子加括號
    'set': ''.join(f'<path d="M{x} 14h13l-2 24h-9z" fill="#86efac" {S}/>' for x in (8, 25.5, 43)) +
           f'<path d="M9 46v5h46v-5M32 51v5" {S}/>',

    # 還（沒）：沙漏
    'yet': f'''<path d="M17 7h30M17 57h30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
<path d="M21 7c0 12 9 16 9 25s-9 13-9 25h22c0-12-9-16-9-25s9-13 9-25z" fill="#e0f2fe" {S}/>
<path d="M24 13h16c-1 6-6 10-8 12-2-2-7-6-8-12z" fill="#fbbf24"/>
<path d="M32 32v14" stroke="#fbbf24" stroke-width="2"/>
<path d="M26 55c1-5 3-7 6-7s5 2 6 7z" fill="#fbbf24"/>''',

    # 是、對：對話框打勾
    'yes': f'''<path d="M10 10h44a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H28l-10 10V42h-8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="#bbf7d0" {S}/>
<path d="M20 26l8 8 16-16" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>''',

    # 挖：鏟子插進土堆
    'dig': f'''<path d="M4 57c8-14 20-17 28-17s20 3 28 17z" fill="#d6a77a" {S}/>
<path d="M45 8L33 36" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
<path d="M40 6h10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
<path d="M28 33l11 5-4 11c-4 2-10 0-11-4z" fill="#94a3b8" {S}/>''',
}


def svg(name):
    return (f'<svg viewBox="0 0 64 64" fill="none" role="img" aria-label="{name}" '
            f'xmlns="http://www.w3.org/2000/svg">{ICONS[name]}</svg>').replace('\n', '')
