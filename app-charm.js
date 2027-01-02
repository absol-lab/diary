/* Damplow: split from index.html in v5.23 (2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
/* ===== 人間的魅力（v2.64–2.65）: 図鑑アプリから丸ごと移植。
   章データ（production.json）と Dan Koe 全文は図鑑側のファイルを読みに行く（同じサイト内）。
   起動時には何も実行しない（開いた時に初めて描画・取得する）。 ===== */
const IMG_SIZE = { thumb:400, plate:800, viewer:1600 };
const MODES = ['wide','def','compact','mini','micro'];
const MODE_GRIDS = { wide:1, def:2, compact:3, mini:4, micro:5 };
const MODE_LABELS = { wide:'ワイド', def:'標準', compact:'コンパクト', mini:'ミニ', micro:'マイクロ' };
function modeIcon(m){
  const n = MODE_GRIDS[m] || 2;
  const pad = 3, gap = 1.6, cell = (24 - pad * 2 - gap * (n - 1)) / n;
  let r = '';
  for(let y = 0; y < n; y++) for(let x = 0; x < n; x++)
    r += '<rect x="' + (pad + x * (cell + gap)).toFixed(1) + '" y="' + (pad + y * (cell + gap)).toFixed(1) + '" width="' + cell.toFixed(1) + '" height="' + cell.toFixed(1) + '" rx="1"/>';
  return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + r + '</svg>';
}
function modeLabel(m){ return MODE_LABELS[m] || m; }
function noPhotoHTML(){
return '<span class="nophoto" role="img" aria-label="写真なし"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.7" cy="9.7" r="1.4"/><path d="M4.2 17.8 L9 13.4 L12.2 16 L14.8 13.8 L19.8 17.8"/><path d="M5.2 3.8 L18.8 20.2"/></svg></span>';
}
let imgSeq = 0;
function imgFileId(work){
if(!work || !work.img) return '';
if(work.img.fileId) return String(work.img.fileId);
const u = String(work.img.url || '');
const m = /[?&]id=([^&]+)/.exec(u) || /lh3\.googleusercontent\.com\/d\/([^=/?&]+)/.exec(u);
if(!m) return '';
try{ return decodeURIComponent(m[1]); }catch(e){ return m[1]; }
}
function directThumbUrl(work, w){
const id = imgFileId(work);
if(!id) return '';
return 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(id) + '=w' + (w || 1200);
}
function sizedThumbUrl(url, w){
/* v7.537: a stored lh3 URL kept its baked-in =w1200 in grids
   (only drive-thumbnail URLs were resized), so list cards
   downloaded viewer-size images. Rewrite the size on lh3
   URLs too, and turn drive-thumbnail URLs into the lh3
   direct form (the thumbnail redirect fails in the
   home-screen app). */
const s = String(url||'');
if(!w) return s;
const lh = /^(https:\/\/lh3\.googleusercontent\.com\/d\/[^=/?&]+)(?:=w\d+)?/.exec(s);
if(lh) return lh[1] + '=w' + w;
const th = /^https:\/\/drive\.google\.com\/thumbnail\?[^#]*[?&]id=([^&]+)/.exec(s)
  || /^https:\/\/drive\.google\.com\/thumbnail\?id=([^&]+)/.exec(s);
if(th){ try{ return 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(decodeURIComponent(th[1])) + '=w' + w; }catch(e){ return 'https://lh3.googleusercontent.com/d/' + th[1] + '=w' + w; } }
return s;
}
function workImgKey(work){
if(!work) return 'c:';
const id = imgFileId(work);
if(id) return 'f:' + id;
if(work.img && work.img.url) return 'u:' + String(work.img.url);
if(work.file) return 'l:' + String(work.file);
return 'c:' + String(work.caption || '');
}
function imgHTML(work, size){
/* v5.41.1 (design change — see hydrateImg): the holder is born
   with a REAL <img> whose src is candidate 0 of the ladder, so
   the browser's own loader starts the fetch at first paint —
   no JS scheduler gates it, and native lazy loading gives the
   viewport priority for free. alt is EMPTY on purpose: the
   caption already renders as the card's own caption text, and
   a broken <img> painting its alt text inside the frame is
   what doubled captions on his device (the v5.41.0 recording:
   the caption rendered inside the photo frame AND below it).
   The loading label rides along as before (v29.1: the holder
   is a loading state from its first paint) and comes off when
   the image lands. A work with no image source at all gets the
   label-only holder, exactly as before — hydrateImg settles it
   to the plate at wiring time. */
const id = 'im'+(++imgSeq);
const cap = work? (work.caption||''): '';
const cands = imgCandidates(work, size || 0);
/* v7.537: the holder is born WITHOUT src. Native loading=lazy
   still started 54 of 240 grid images before any scroll
   (measured), and they competed with the visible cards.
   data-src + the IntersectionObserver below is the gate:
   nothing off-screen is fetched. The registry + rAF lookup
   makes every holder self-wiring, so a call site that
   forgets the pairing loop still loads on approach. */
const img = cands.length? '<img data-src="'+escA(cands[0].u)+'" alt="" loading="lazy" decoding="async" data-wkey="'+escA(workImgKey(work))+'">': '';
if(cands.length && work){
  imgWorkRegistry[id] = work;
  requestAnimationFrame(()=>{
    const el = document.getElementById(id);
    if(!el){ delete imgWorkRegistry[id]; return; }
    if(!el._work) el._work = imgWorkRegistry[id];
    if(imgObserver) imgObserver.observe(el); else hydrateImg(el, el._work);
  });
}
return '<span class="imgholder" id="'+id+'" data-cap="'+escA(cap)+'"'+(size? ' data-size="'+size+'"': '')+'">'+img+'<span class="imgload">読み込んでいます…</span></span>';
}
const imgWorkRegistry = {};
const imgObserver = ('IntersectionObserver' in window)? new IntersectionObserver(entries=>{
entries.forEach(en=>{
if(en.isIntersecting){
const el = en.target; imgObserver.unobserve(el);
if(el.tagName === 'IMG'){ if(el.dataset.src && !el.getAttribute('src')){ try{ el.fetchPriority = (el.getBoundingClientRect().top > window.innerHeight)? 'low': 'auto'; }catch(e){} el.src = el.dataset.src; } }
else hydrateImg(el, el._work);
}
});
}, { rootMargin:'600px'}): null;
function wireLazyThumbs(root){
  if(!root) return;
  root.querySelectorAll('img.lazythumb[data-src]').forEach(img=>{
    if(imgObserver) imgObserver.observe(img);
    else if(!img.getAttribute('src')) img.src = img.dataset.src;
  });
}
function wireDTabs(v){
const bar = v.querySelector('.dtabs'); if(!bar) return;
const upd = ()=>{ bar.classList.toggle('more', bar.scrollWidth - bar.clientWidth - bar.scrollLeft > 4); };
bar._fadeUpd = upd;
bar.addEventListener('scroll', upd, { passive:true });
requestAnimationFrame(upd); setTimeout(upd, 400);
}
let bizFigStore = [];
function wireBizFigs(el){
  el.querySelectorAll('[data-bfig]').forEach(ph=>{
    const w = bizFigStore[+ph.dataset.bfig]; if(!w) return;
    const span = ph.querySelector('.imgholder'); if(span){ span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); }
  });
}
function bizFigSVG(f){
  const T = (x, y, s, size, anchor, weight)=>'<text x="' + x + '" y="' + y + '" font-size="' + (size || 12) + '" fill="var(--text)" text-anchor="' + (anchor || 'middle') + '"' + (weight? ' font-weight="' + weight + '"': '') + ' font-family="var(--serif)">' + esc(s || '') + '</text>';
  const S = (x, y, s, anchor)=>'<text x="' + x + '" y="' + y + '" font-size="9.5" fill="var(--muted)" text-anchor="' + (anchor || 'middle') + '">' + esc(s || '') + '</text>';
  /* v32.5.0 (item 9): sub-labels wrap to two lines. SVG text
     never wraps, so a long sub-label used to spill out of its
     box and collide with its neighbours and the axis captions
     (measured: 4 collisions in the axes figure of the master
     chapter). sSplit breaks at a natural point near the
     middle, else halves the string. */
  const sSplit = (s, max)=>{ s = String(s || ''); if(s.length <= max) return [s];
    let cut = -1; const lo = Math.floor(s.length * 0.35), hi = Math.ceil(s.length * 0.68);
    for(let i = lo; i < hi && i < s.length; i++){ if('・、）」はがをにのでは'.indexOf(s[i]) >= 0) cut = i + 1; }
    if(cut < 0) cut = Math.ceil(s.length / 2);
    return [s.slice(0, cut), s.slice(cut)]; };
  const S2 = (x, y, s, max)=>sSplit(s, max).map((ln, i)=>'<text x="' + x + '" y="' + (y + i * 13.5) + '" font-size="9.5" fill="var(--muted)" text-anchor="middle">' + esc(ln) + '</text>').join('');
  const box = (x, y, w, h, fill)=>'<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (fill || 'var(--card)') + '" stroke="var(--line)"/>';
  /* v32.8.0: T2 = wrapped serif title (for the cycle nodes and
     other boxes whose titles run past one line). */
  const T2 = (x, y, s, max, size)=>sSplit(s, max || 11).map((ln, i)=>'<text x="' + x + '" y="' + (y + i * 15) + '" font-size="' + (size || 12) + '" font-weight="600" fill="var(--text)" text-anchor="middle" font-family="var(--serif)">' + esc(ln) + '</text>').join('');
  if(f.kind === 'trio'){
    const items = (f.items || []).slice(0, 3); if(items.length < 2) return '';
    const bw = 104, gap = 8, W = bw * items.length + gap * (items.length - 1) + 8, cx = W / 2;
    let s = '<svg viewBox="0 0 ' + W + ' 128" role="img">';
    items.forEach((it, i)=>{ const x = 4 + i * (bw + gap); s += box(x, 6, bw, 58) + T(x + bw / 2, 27, it.t, 13.5, 'middle', 600) + S2(x + bw / 2, 42, it.s, 10); });
    s += '<path d="M' + cx + ' 64 L' + cx + ' 80" stroke="var(--accent)" stroke-width="1.6"/><path d="M' + (cx - 4) + ' 74 L' + cx + ' 82 L' + (cx + 4) + ' 74" fill="none" stroke="var(--accent)" stroke-width="1.6"/>';
    s += '<rect x="' + (cx - 62) + '" y="84" width="124" height="38" rx="9" fill="var(--accent)"/>' + '<text x="' + cx + '" y="108" font-size="14.5" font-weight="700" fill="var(--bg)" text-anchor="middle" font-family="var(--serif)">' + esc(f.result || '') + '</text>';
    return s + '</svg>';
  }
  if(f.kind === 'flow'){
    const steps = f.steps || []; if(steps.length < 2) return '';
    if(steps.length >= 3){
      /* v32.16.0 (fix 1): 3+ steps reflow VERTICALLY. The
         horizontal chain for a 5-step flow is 662 units wide;
         at a ~358px phone column its 12px titles landed at
         ~6.5px (his 2026-11-16 22:04 screenshot of the money
         flow in 「懐と生活」). Stacked full-width boxes keep
         titles at 13.5 units and subs at 11 — full size at the
         same column width. 2-step flows stay horizontal (260
         units wide, they scale UP to the column). */
      const W = 340, bx = 4, bw2 = W - 8, cx = W / 2, agap = 16;
      let y = 4, body = '';
      steps.forEach((st, i)=>{
        const tl = sSplit(st.t, 16), sl = st.s? sSplit(st.s, 24): [];
        const bh2 = 12 + tl.length * 15 + (sl.length? 3 + sl.length * 14.5: 0) + 8;
        body += box(bx, y, bw2, bh2);
        body += tl.map((ln, li)=> '<text x="' + cx + '" y="' + (y + 12 + 13.5 + li * 15) + '" font-size="13.5" font-weight="600" fill="var(--text)" text-anchor="middle" font-family="var(--serif)">' + esc(ln) + '</text>').join('');
        body += sl.map((ln, li)=> '<text x="' + cx + '" y="' + (y + 12 + tl.length * 15 + 3 + 12 + li * 14.5) + '" font-size="12" fill="var(--muted)" text-anchor="middle">' + esc(ln) + '</text>').join('');
        if(i < steps.length - 1) body += '<path d="M' + cx + ' ' + (y + bh2 + 2) + ' L' + cx + ' ' + (y + bh2 + agap - 2) + '" stroke="var(--accent)" stroke-width="1.6"/><path d="M' + (cx - 4) + ' ' + (y + bh2 + agap - 7) + ' L' + cx + ' ' + (y + bh2 + agap - 1) + ' L' + (cx + 4) + ' ' + (y + bh2 + agap - 7) + '" fill="none" stroke="var(--accent)" stroke-width="1.6"/>';
        y += bh2 + agap;
      });
      return '<svg viewBox="0 0 ' + W + ' ' + (y - agap + 4) + '" role="img">' + body + '</svg>';
    }
    const bw = 118, bh = 62, gap = 16, W = steps.length * bw + (steps.length - 1) * gap + 8, H = bh + 16;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    steps.forEach((st, i)=>{ const x = 4 + i * (bw + gap); s += box(x, 8, bw, bh) + T(x + bw / 2, 30, st.t, 12, 'middle', 600) + S2(x + bw / 2, 45, st.s, 11); if(i < steps.length - 1) s += '<path d="M' + (x + bw + 2) + ' ' + (8 + bh / 2) + ' L' + (x + bw + gap - 2) + ' ' + (8 + bh / 2) + '" stroke="var(--accent)" stroke-width="1.6"/><path d="M' + (x + bw + gap - 7) + ' ' + (8 + bh / 2 - 4) + ' L' + (x + bw + gap - 2) + ' ' + (8 + bh / 2) + ' L' + (x + bw + gap - 7) + ' ' + (8 + bh / 2 + 4) + '" fill="none" stroke="var(--accent)" stroke-width="1.6"/>'; });
    return s + '</svg>';
  }
  if(f.kind === 'steps'){
    const steps = f.steps || []; if(steps.length < 2) return '';
    const bw = 96, gap = 14, base = 126, maxH = 80, W = steps.length * bw + (steps.length - 1) * gap + 8;
    let s = '<svg viewBox="0 0 ' + W + ' 158" role="img">';
    steps.forEach((st, i)=>{ const x = 4 + i * (bw + gap); const h = Math.max(8, Math.round((st.h || 0.3) * maxH)); s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + bw + '" height="' + h + '" rx="5" fill="var(--accent)" opacity="' + (0.45 + 0.55 * (st.h || 0.3)).toFixed(2) + '"/>' + T(x + bw / 2, base - h - 34, st.v, 11.5, 'middle', 700) + S2(x + bw / 2, base - h - 18.5, st.s, 9) + T(x + bw / 2, base + 16, st.t, 11, 'middle', 600); });
    s += '<line x1="2" y1="' + base + '" x2="' + (W - 2) + '" y2="' + base + '" stroke="var(--line)"/>';
    return s + '</svg>';
  }
  if(f.kind === 'axes'){
    const cells = f.cells || []; if(cells.length < 4) return '';
    const W = 320, H = 196, gx = 34, gy = 8, gw = W - gx - 6, gh = H - gy - 30, cw = gw / 2, ch = gh / 2;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    s += '<line x1="' + (gx + cw) + '" y1="' + gy + '" x2="' + (gx + cw) + '" y2="' + (gy + gh) + '" stroke="var(--line)"/><line x1="' + gx + '" y1="' + (gy + ch) + '" x2="' + (gx + gw) + '" y2="' + (gy + ch) + '" stroke="var(--line)"/>';
    cells.forEach((c, i)=>{ const col = i % 2, row = i < 2? 0: 1; const x = gx + col * cw + cw / 2, y = gy + row * ch; s += T(x, y + ch / 2 - 12, c.t, 12, 'middle', 600) + S2(x, y + ch / 2 + 2, c.s, 13); });
    s += '<text x="' + (gx + gw / 2) + '" y="' + (H - 4) + '" font-size="10.5" fill="var(--muted)" text-anchor="middle">' + esc(f.x || '') + ' →</text>';
    s += '<text x="12" y="' + (gy + gh / 2) + '" font-size="10.5" fill="var(--muted)" text-anchor="middle" transform="rotate(-90 12 ' + (gy + gh / 2) + ')">' + esc(f.y || '') + ' →</text>';
    return s + '</svg>';
  }
  if(f.kind === 'pyramid'){
    const layers = f.layers || []; if(layers.length < 2) return '';
    const W = 320, lh = 40, H = layers.length * lh + 8, cx = W / 2;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    layers.forEach((l, i)=>{ const w = 90 + i * ((W - 110) / Math.max(1, layers.length - 1)); const x = cx - w / 2, y = 4 + i * lh; s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (lh - 7) + '" rx="8" fill="var(--card)" stroke="var(--accent)"/>' + T(cx, y + 20, l.t, 12, 'middle', 600) + S2(cx, y + 33, l.s, 18); });
    return s + '</svg>';
  }

  /* ---- v32.8.0: the seven new guide figure kinds (+ compare /
     hline for the mentorship chapter). All in the app's visual
     language: card/line/accent vars, serif titles, 9.5px muted
     sub-labels, wrapped via sSplit so nothing spills. ---- */
  if(f.kind === 'scale'){
    const W = 340, x0 = 6, bw = W - 12;
    const zones = (f.zones && f.zones.length)? f.zones: null;
    const steps = f.steps || 10;
    const lerp = t=>{ const a = [246, 240, 228], b = [16, 12, 9]; return 'rgb(' + a.map((v, i)=> Math.round(v + (b[i] - v) * t)).join(',') + ')'; };
    const y = 26;
    let s = '<svg viewBox="0 0 ' + W + ' ' + (f.band2? 118: 84) + '" role="img">';
    if(zones){
      zones.forEach(z=>{ const zx = x0 + z.from * bw, zw = (z.to - z.from) * bw; s += '<rect x="' + zx + '" y="' + y + '" width="' + zw + '" height="20" fill="' + lerp((z.from + z.to) / 2) + '" stroke="var(--line)"/>' + '<text x="' + (zx + zw / 2) + '" y="' + (y + 35) + '" font-size="10.5" fill="var(--muted)" text-anchor="middle">' + esc(z.label || '') + '</text>'; });
    } else {
      for(let i = 0; i < steps; i++){ s += '<rect x="' + (x0 + i * bw / steps) + '" y="' + y + '" width="' + (bw / steps + 0.5) + '" height="20" fill="' + lerp(steps === 1? 0: i / (steps - 1)) + '"/>'; }
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + bw + '" height="20" fill="none" stroke="var(--line)"/>';
    }
    (f.marks || []).forEach(mk=>{
      if(mk.range){ const mx = x0 + mk.range[0] * bw, mw = (mk.range[1] - mk.range[0]) * bw; s += '<rect x="' + mx + '" y="' + (y - 3) + '" width="' + mw + '" height="26" fill="none" stroke="var(--accent)" stroke-width="2"/>' + '<text x="' + (mx + mw / 2) + '" y="' + (y - 8) + '" font-size="10.5" font-weight="700" fill="var(--accent)" text-anchor="middle">' + esc(mk.label || '') + '</text>'; }
      else if(mk.at != null){ const mx = x0 + mk.at * bw; const anch = mk.at < 0.25? 'start': (mk.at > 0.75? 'end': 'middle'); if(mk.below){ s += '<path d="M' + mx + ' ' + (y + 20) + ' L' + mx + ' ' + (y + 27) + '" stroke="var(--accent)" stroke-width="1.6"/><text x="' + mx + '" y="' + (y + 41) + '" font-size="10.5" font-weight="700" fill="var(--accent)" text-anchor="middle">' + esc(mk.label || '') + '</text>'; } else { s += '<path d="M' + mx + ' ' + y + ' L' + mx + ' ' + (y - 6) + '" stroke="var(--accent)" stroke-width="1.6"/><text x="' + mx + '" y="' + (y - 9) + '" font-size="10.5" font-weight="700" fill="var(--accent)" text-anchor="' + anch + '">' + esc(mk.label || '') + '</text>'; } }
    });
    if(f.left) s += sSplit(f.left, 13).map((ln, i)=>'<text x="' + x0 + '" y="' + (y + 37 + i * 12.5) + '" font-size="9.5" fill="var(--muted)" text-anchor="start">' + esc(ln) + '</text>').join('');
    if(f.right) s += sSplit(f.right, 13).map((ln, i)=>'<text x="' + (x0 + bw) + '" y="' + (y + 37 + i * 12.5) + '" font-size="9.5" fill="var(--muted)" text-anchor="end">' + esc(ln) + '</text>').join('');
    if(f.band2){ const b2y = y + 58; const bx = x0 + f.band2.range[0] * bw, bw2 = (f.band2.range[1] - f.band2.range[0]) * bw; s += '<rect x="' + bx + '" y="' + b2y + '" width="' + bw2 + '" height="14" fill="' + lerp((f.band2.range[0] + f.band2.range[1]) / 2) + '" stroke="var(--line)"/><text x="' + x0 + '" y="' + (b2y + 27) + '" font-size="9.5" fill="var(--muted)" text-anchor="start">' + esc(f.band2.label || '') + '</text>'; }
    return s + '</svg>';
  }
  if(f.kind === 'stack'){
    const layers = f.layers || []; if(layers.length < 2) return '';
    const W = 340, lh = 36, H = layers.length * lh + 8;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    layers.forEach((l, i)=>{ const y = 4 + i * lh; s += '<rect x="6" y="' + y + '" width="' + (W - 12) + '" height="' + (lh - 5) + '" rx="6" fill="' + (l.fill || 'var(--card)') + '" stroke="var(--line)"/>' + '<text x="16" y="' + (y + 20) + '" font-size="11.5" font-weight="600" fill="var(--text)" font-family="var(--serif)">' + esc(l.t || '') + '</text>' + (l.s? '<text x="' + (W - 16) + '" y="' + (y + 20) + '" font-size="9.5" fill="var(--muted)" text-anchor="end">' + esc(l.s) + '</text>': ''); });
    return s + '</svg>';
  }
  if(f.kind === 'cycle'){
    const items = (f.items || []).slice(0, 4); if(items.length < 3) return '';
    const W = 340, H = 184, bw = 148, bh = 58;
    const pos = [[8, 8], [W - 8 - bw, 8], [W - 8 - bw, H - 8 - bh], [8, H - 8 - bh]];
    const arrow = (x1, y1, x2, y2)=>{ const ang = Math.atan2(y2 - y1, x2 - x1); const hx = x2 - Math.cos(ang) * 2, hy = y2 - Math.sin(ang) * 2; return '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="var(--accent)" stroke-width="1.6"/><path d="M' + (hx - Math.cos(ang - 0.45) * 8) + ' ' + (hy - Math.sin(ang - 0.45) * 8) + ' L' + hx + ' ' + hy + ' L' + (hx - Math.cos(ang + 0.45) * 8) + ' ' + (hy - Math.sin(ang + 0.45) * 8) + '" fill="none" stroke="var(--accent)" stroke-width="1.6"/>'; };
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    s += arrow(pos[0][0] + bw, 8 + bh / 2, pos[1][0], 8 + bh / 2);
    s += arrow(W - 8 - bw / 2, 8 + bh, W - 8 - bw / 2, H - 8 - bh);
    s += arrow(pos[2][0], H - 8 - bh / 2, pos[3][0] + bw, H - 8 - bh / 2);
    s += arrow(8 + bw / 2, H - 8 - bh, 8 + bw / 2, 8 + bh);
    items.forEach((it, i)=>{ const x = pos[i][0], y = pos[i][1]; s += box(x, y, bw, bh) + T2(x + bw / 2, y + 25, it.t, 11) + (it.s? S2(x + bw / 2, y + bh - 7, it.s, 12): ''); });
    return s + '</svg>';
  }
  if(f.kind === 'spandrel'){
    const W = 340, sq = 150, x0 = 10, y0 = 10;
    const cxq = x0 + sq * 0.72, cyq = y0 + sq * 0.28;
    let s = '<svg viewBox="0 0 ' + W + ' 176" role="img">';
    s += '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + sq) + ' ' + y0 + ' L' + (x0 + sq) + ' ' + (y0 + sq) + ' Q' + cxq + ' ' + cyq + ' ' + x0 + ' ' + y0 + ' Z" fill="var(--accent)" opacity="0.25"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + sq + '" height="' + sq + '" fill="none" stroke="var(--text)" stroke-width="1.4"/>';
    s += '<path d="M' + (x0 + sq) + ' ' + (y0 + sq) + ' Q' + cxq + ' ' + cyq + ' ' + x0 + ' ' + y0 + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
    s += '<text x="' + (x0 + sq + 16) + '" y="' + (y0 + 32) + '" font-size="11.5" font-weight="600" fill="var(--text)" font-family="var(--serif)">' + esc(f.label1 || 'マス（正方形）を置く') + '</text>';
    s += '<text x="' + (x0 + sq + 16) + '" y="' + (y0 + 64) + '" font-size="11.5" font-weight="600" fill="var(--text)" font-family="var(--serif)">' + esc(f.label2 || '角と角を対角の弧で結ぶ') + '</text>';
    s += '<text x="' + (x0 + sq + 16) + '" y="' + (y0 + 96) + '" font-size="11.5" font-weight="600" fill="var(--accent)" font-family="var(--serif)">' + esc(f.label3 || '負の三角＝スパンドレル') + '</text>';
    s += S(x0 + sq + 16, y0 + 118, f.sub || '図は負の形の残りから発生する', 'start');
    return s + '</svg>';
  }
  if(f.kind === 'print4'){
    const items = (f.items || []).slice(0, 4); if(items.length < 2) return '';
    const W = 340, mw = 80, gap = 5, x00 = 4;
    let s = '<svg viewBox="0 0 ' + W + ' 148" role="img">';
    items.forEach((it, i)=>{
      const x = x00 + i * (mw + gap), cx = x + mw / 2;
      s += '<rect x="' + x + '" y="8" width="' + mw + '" height="52" fill="var(--bg2)" stroke="var(--line)"/>';
      if(it.k === 'relief'){ s += '<rect x="' + (x + 8) + '" y="30" width="' + (mw - 16) + '" height="10" fill="var(--card)" stroke="var(--line)"/><rect x="' + (x + 8) + '" y="26" width="' + (mw - 16) + '" height="4" fill="var(--accent)"/><rect x="' + (x + 20) + '" y="40" width="' + (mw - 40) + '" height="12" fill="var(--card)" stroke="var(--line)"/>'; }
      else if(it.k === 'intaglio'){ s += '<rect x="' + (x + 8) + '" y="26" width="' + (mw - 16) + '" height="14" fill="var(--card)" stroke="var(--line)"/><path d="M' + (x + 16) + ' 40 L' + (x + 24) + ' 30 L' + (x + 32) + ' 40 L' + (x + 40) + ' 30 L' + (x + 48) + ' 40 L' + (x + 56) + ' 30 L' + (x + 64) + ' 40" fill="none" stroke="var(--accent)" stroke-width="2"/>'; }
      else if(it.k === 'plano'){ s += '<rect x="' + (x + 8) + '" y="30" width="' + (mw - 16) + '" height="8" fill="var(--card)" stroke="var(--line)"/><rect x="' + (x + 14) + '" y="30" width="18" height="8" fill="var(--accent)" opacity="0.75"/><rect x="' + (x + 44) + '" y="30" width="18" height="3" fill="#7fa6c9" opacity="0.8"/>'; }
      else { s += '<rect x="' + (x + 8) + '" y="26" width="' + (mw - 16) + '" height="14" fill="none" stroke="var(--text)"/><path d="M' + (x + 14) + ' 26 L' + (x + 20) + ' 40 M' + (x + 26) + ' 26 L' + (x + 32) + ' 40 M' + (x + 38) + ' 26 L' + (x + 44) + ' 40 M' + (x + 50) + ' 26 L' + (x + 56) + ' 40 M' + (x + 62) + ' 26 L' + (x + 66) + ' 38" stroke="var(--line)" stroke-width="1.2"/><rect x="' + (x + 22) + '" y="29" width="10" height="7" fill="var(--accent)"/>'; }
      s += '<rect x="' + (x + 6) + '" y="64" width="' + (mw - 12) + '" height="5" fill="#e8e0cd"/>';
      s += T(cx, 88, it.t, 12, 'middle', 600) + S2(cx, 101, it.s, 8);
    });
    s += '<text x="' + x00 + '" y="140" font-size="9.5" fill="var(--muted)">' + esc(f.legend || '版（板）／インク（金色）／紙（白い帯）の位置は4図とも同じ') + '</text>';
    return s + '</svg>';
  }
  if(f.kind === 'faces'){
    const items = (f.items || []).slice(0, 3); if(!items.length) return '';
    const cw = items.length === 1? 168: (items.length === 2? 150: 106);
    const gap = 8, W = cw * items.length + gap * (items.length - 1) + 8, H = 158;
    const ink = 'var(--text)', acc = 'var(--accent)';
    const P = (d, w, c, o)=>'<path d="' + d + '" fill="none" stroke="' + (c || ink) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (o? ' opacity="' + o + '"': '') + '/>';
    const glyph = (k, cx)=>{
      let g = '';
      if(k === 'sign'){
        g += '<circle cx="' + cx + '" cy="56" r="25" fill="none" stroke="' + ink + '" stroke-width="2"/>';
        g += P('M' + (cx - 12) + ' 20 L' + (cx - 6) + ' 29 L' + cx + ' 21 L' + (cx + 6) + ' 29 L' + (cx + 12) + ' 20', 2, acc);
        g += '<circle cx="' + (cx - 10) + '" cy="50" r="3" fill="' + ink + '"/><circle cx="' + (cx + 10) + '" cy="50" r="3" fill="' + ink + '"/>';
        g += P('M' + cx + ' 53 L' + cx + ' 63');
        g += P('M' + (cx - 9) + ' 70 L' + (cx + 9) + ' 70');
      } else if(k === 'scratch'){
        g += P('M' + (cx - 4) + ' 24 L' + (cx + 16) + ' 29 L' + (cx + 24) + ' 49 L' + (cx + 16) + ' 73 L' + (cx - 2) + ' 82 L' + (cx - 20) + ' 71 L' + (cx - 25) + ' 47 L' + (cx - 18) + ' 28 Z', 2.4);
        g += P('M' + (cx - 18) + ' 35 L' + (cx + 11) + ' 31 M' + (cx - 20) + ' 45 L' + (cx + 17) + ' 41 M' + (cx - 15) + ' 58 L' + (cx + 13) + ' 62', 1.1, ink, 0.55);
        g += P('M' + (cx - 14) + ' 43 L' + (cx - 8) + ' 49 M' + (cx - 8) + ' 43 L' + (cx - 14) + ' 49 M' + (cx + 8) + ' 43 L' + (cx + 14) + ' 49 M' + (cx + 14) + ' 43 L' + (cx + 8) + ' 49', 1.8);
        g += P('M' + (cx - 8) + ' 65 L' + (cx - 3) + ' 62 L' + (cx + 2) + ' 65 L' + (cx + 7) + ' 62', 1.8);
      } else if(k === 'smear'){
        g += '<ellipse cx="' + cx + '" cy="54" rx="26" ry="30" fill="none" stroke="' + ink + '" stroke-width="1.6" opacity="0.45"/>';
        g += P('M' + (cx - 16) + ' 45 L' + (cx - 4) + ' 44 M' + (cx + 6) + ' 43 L' + (cx + 17) + ' 42', 2.4);
        g += P('M' + (cx - 12) + ' 27 L' + (cx - 10) + ' 75 M' + (cx + 14) + ' 29 L' + (cx + 12) + ' 73', 1.1, ink, 0.4);
        g += P('M' + (cx - 20) + ' 63 Q' + cx + ' 53 ' + (cx + 21) + ' 64', 7, acc, 0.5);
      } else if(k === 'shift'){
        g += '<ellipse cx="' + cx + '" cy="54" rx="26" ry="30" fill="none" stroke="' + ink + '" stroke-width="1.8"/>';
        g += '<line x1="' + cx + '" y1="26" x2="' + cx + '" y2="82" stroke="' + ink + '" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>';
        g += '<circle cx="' + (cx - 11) + '" cy="47" r="3.6" fill="none" stroke="' + ink + '" stroke-width="2"/>';
        g += P('M' + cx + ' 42 L' + (cx + 13) + ' 55 L' + cx + ' 60', 2.2, acc);
        g += P('M' + (cx - 12) + ' 69 L' + (cx - 2) + ' 69 M' + (cx + 2) + ' 69 L' + (cx + 10) + ' 69', 2);
      } else if(k === 'upside'){
        g += '<ellipse cx="' + cx + '" cy="52" rx="26" ry="30" fill="none" stroke="' + ink + '" stroke-width="2"/>';
        g += '<circle cx="' + (cx - 10) + '" cy="64" r="3" fill="' + ink + '"/><circle cx="' + (cx + 10) + '" cy="64" r="3" fill="' + ink + '"/>';
        g += P('M' + (cx - 9) + ' 40 Q' + cx + ' 32 ' + (cx + 9) + ' 40', 2);
        g += P('M' + (cx - 16) + ' 76 L' + (cx - 13) + ' 84 M' + (cx - 4) + ' 79 L' + (cx - 2) + ' 87 M' + (cx + 8) + ' 78 L' + (cx + 11) + ' 85', 1.8, acc);
      } else if(k === 'scribble'){
        g += P('M' + (cx - 20) + ' 42 Q' + (cx - 27) + ' 20 ' + (cx - 4) + ' 25 Q' + (cx + 17) + ' 16 ' + (cx + 22) + ' 35 Q' + (cx + 29) + ' 55 ' + (cx + 12) + ' 63 Q' + (cx + 25) + ' 77 ' + (cx + 2) + ' 81 Q' + (cx - 19) + ' 87 ' + (cx - 23) + ' 67 Q' + (cx - 31) + ' 53 ' + (cx - 16) + ' 51', 2);
        g += P('M' + (cx - 13) + ' 45 q3 -4 6 0 q-3 4 -6 0 M' + (cx + 8) + ' 44 q3 -4 6 0 q-3 4 -6 0', 1.7);
        g += P('M' + (cx - 7) + ' 62 Q' + cx + ' 58 ' + (cx + 8) + ' 63', 1.7, acc);
      } else if(k === 'planes'){
        g += '<ellipse cx="' + cx + '" cy="54" rx="26" ry="30" fill="none" stroke="' + ink + '" stroke-width="1.6"/>';
        g += '<polygon points="' + (cx - 23) + ',41 ' + (cx + 2) + ',27 ' + (cx + 2) + ',55 ' + (cx - 23) + ',59" fill="' + acc + '" opacity="0.28"/>';
        g += '<polygon points="' + (cx + 2) + ',27 ' + (cx + 23) + ',42 ' + (cx + 17) + ',72 ' + (cx + 2) + ',55" fill="' + ink + '" opacity="0.14"/>';
        g += '<polygon points="' + (cx - 23) + ',59 ' + (cx + 2) + ',55 ' + (cx + 17) + ',72 ' + (cx - 2) + ',83" fill="' + acc + '" opacity="0.12"/>';
        g += P('M' + (cx - 15) + ' 48 L' + (cx - 7) + ' 48 L' + (cx - 11) + ' 53 Z', 1.6);
        g += P('M' + (cx + 8) + ' 47 L' + (cx + 16) + ' 47 L' + (cx + 12) + ' 52 Z', 1.6);
        g += P('M' + (cx - 6) + ' 70 L' + (cx + 8) + ' 69', 2);
      } else if(k === 'comic'){
        g += '<circle cx="' + cx + '" cy="54" r="27" fill="none" stroke="' + ink + '" stroke-width="3"/>';
        g += '<circle cx="' + (cx + 2) + '" cy="44" r="9" fill="none" stroke="' + ink + '" stroke-width="2.4"/>';
        g += '<circle cx="' + (cx + 2) + '" cy="44" r="2.6" fill="' + ink + '"/>';
        g += P('M' + (cx + 25) + ' 56 q6 3 1 8', 2.4);
        g += P('M' + (cx - 5) + ' 71 L' + (cx + 10) + ' 72', 2.4);
        g += P('M' + (cx - 14) + ' 24 q4 -5 9 -2 M' + (cx + 4) + ' 21 q5 -3 9 1', 2, acc);
      }
      return g;
    };
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    items.forEach((it, i)=>{
      const x = 4 + i * (cw + gap), cx = x + cw / 2;
      s += '<rect x="' + x + '" y="6" width="' + cw + '" height="96" fill="var(--bg2)" stroke="var(--line)"/>';
      s += glyph(it.k, cx);
      s += T(cx, 124, it.t, 12, 'middle', 600) + S2(cx, 139, it.s, 9);
    });
    return s + '</svg>';
  }
  if(f.kind === 'contrast'){
    const chip = f.chip || '#8a8a8a';
    const W = 340, pw = 162, ph2 = 92;
    let s = '<svg viewBox="0 0 ' + W + ' 128" role="img">';
    [[6, f.left || {}], [W - 6 - pw, f.right || {}]].forEach(pair=>{
      const x = pair[0], p = pair[1];
      s += '<rect x="' + x + '" y="6" width="' + pw + '" height="' + ph2 + '" fill="' + (p.bg || 'var(--card)') + '" stroke="var(--line)"/>';
      s += '<rect x="' + (x + pw / 2 - 23) + '" y="' + (6 + ph2 / 2 - 17) + '" width="46" height="34" fill="' + chip + '"/>';
      s += S(x + pw / 2, 6 + ph2 + 16, p.label || '');
    });
    return s + '</svg>';
  }
  if(f.kind === 'lines'){
    const W = 340, H = 168, x0 = 30, x1 = W - 10, y0 = 16, y1 = H - 26;
    const eye = [[0, 0.52], [0.22, 0.52], [0.3, 0.72], [0.52, 0.72], [0.6, 0.88], [0.82, 0.88], [1, 0.97]];
    const hand = [[0, 0.3], [0.3, 0.42], [0.55, 0.55], [0.8, 0.68], [1, 0.8]];
    const px = p=> (x0 + p[0] * (x1 - x0)).toFixed(1), py = p=> (y1 - p[1] * (y1 - y0)).toFixed(1);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    s += '<line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="var(--line)"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="var(--line)"/>';
    s += '<path d="M' + eye.map(p=> px(p) + ' ' + py(p)).join(' L') + '" fill="none" stroke="var(--accent)" stroke-width="2"/>';
    s += '<path d="M' + hand.map(p=> px(p) + ' ' + py(p)).join(' L') + '" fill="none" stroke="var(--muted)" stroke-width="2"/>';
    const gx = x0 + 0.41 * (x1 - x0), gyT = y1 - 0.72 * (y1 - y0), gyB = y1 - 0.485 * (y1 - y0);
    s += '<rect x="' + (gx - 26) + '" y="' + gyT + '" width="52" height="' + (gyB - gyT) + '" fill="var(--accent)" opacity="0.14"/>';
    s += '<text x="' + gx + '" y="' + ((gyT + gyB) / 2 + 3.5) + '" font-size="10" fill="var(--accent)" text-anchor="middle">スランプ</text>';
    s += '<text x="' + (x1 - 2) + '" y="' + (py(eye[eye.length - 1]) - 6) + '" font-size="10.5" font-weight="600" fill="var(--accent)" text-anchor="end">鑑賞眼</text>';
    s += '<text x="' + (x1 - 2) + '" y="' + (py(hand[hand.length - 1]) + 14) + '" font-size="10.5" fill="var(--muted)" text-anchor="end">手の技術</text>';
    s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 6) + '" font-size="9.5" fill="var(--muted)" text-anchor="middle">時間 →</text>';
    return s + '</svg>';
  }
  if(f.kind === 'compare'){
    const L = f.left || {}, R = f.right || {};
    const rows = Math.max((L.items || []).length, (R.items || []).length, 1);
    const colY = 62, colH = 30 + rows * 25 + 6, W = 340, H = colY + colH + 6;
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    s += box(130, 6, 80, 30, 'var(--card2)') + T(170, 25, '師', 13, 'middle', 700);
    s += '<path d="M150 36 L88 ' + (colY - 4) + '" stroke="var(--accent)" stroke-width="1.8"/><path d="M84 ' + (colY - 12) + ' L88 ' + (colY - 3) + ' L96 ' + (colY - 8) + '" fill="none" stroke="var(--accent)" stroke-width="1.8"/>';
    s += '<path d="M190 36 L248 50" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="3 3"/>';
    s += '<path d="M246 44 L256 54 M256 44 L246 54" stroke="var(--muted)" stroke-width="1.8"/>';
    const col = (x, w, C)=>{ let o = box(x, colY, w, colH); o += T(x + w / 2, colY + 20, C.t, 12, 'middle', 700); o += '<line x1="' + (x + 10) + '" y1="' + (colY + 28) + '" x2="' + (x + w - 10) + '" y2="' + (colY + 28) + '" stroke="var(--line)"/>'; (C.items || []).forEach((it, i)=>{ const iy = colY + 46 + i * 25; o += '<text x="' + (x + 10) + '" y="' + iy + '" font-size="11.5" font-weight="600" fill="var(--text)" font-family="var(--serif)">' + esc(it.t || '') + '</text>' + '<text x="' + (x + 10) + '" y="' + (iy + 12.5) + '" font-size="9.5" fill="var(--muted)">' + esc(it.s || '') + '</text>'; }); return o; };
    s += col(6, 164, L) + col(170, 164, R);
    return s + '</svg>';
  }
  if(f.kind === 'hline'){
    const pts = (f.points || []).slice(0, 3); if(pts.length < 2) return '';
    const W = 340, H = 86, ay = 58;
    const xs = pts.map((p, i)=> 56 + i * (W - 112) / Math.max(1, pts.length - 1));
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    if(f.link){ s += '<path d="M' + xs[0] + ' 22 L' + xs[xs.length - 1] + ' 22" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="4 3"/>'; xs.forEach(x=>{ s += '<path d="M' + x + ' 22 L' + x + ' 30" stroke="var(--line)" stroke-dasharray="2 3"/>'; }); s += S(W / 2, 12, f.link); }
    s += '<line x1="10" y1="' + ay + '" x2="' + (W - 14) + '" y2="' + ay + '" stroke="var(--line)"/><path d="M' + (W - 22) + ' ' + (ay - 4) + ' L' + (W - 12) + ' ' + ay + ' L' + (W - 22) + ' ' + (ay + 4) + '" fill="none" stroke="var(--muted)" stroke-width="1.4"/>';
    pts.forEach((p, i)=>{ s += '<circle cx="' + xs[i] + '" cy="' + ay + '" r="4" fill="var(--accent)"/>' + T(xs[i], ay - 14, p.t, 12, 'middle', 600) + S(xs[i], ay + 16, p.s); });
    return s + '</svg>';
  }
  if(f.kind === 'edges'){
    /* v32.12.0: the three edge treatments of one dark disc on a
       light ground — hard (crisp), soft (feathered), lost (the
       boundary dissolves into the ground on one side). Gradient
       ids are suffixed per render (figUid) so several figures
       can share a page. Panel colours are literal, like the
       contrast figure's: the panel carries its own ground. */
    const uid = 'eg' + (++figUid);
    const W = 340, pw = 106, ph = 100, gap = 7, y0 = 6;
    const ground = '#e9e2cf', ink = '#39404d';
    let s = '<svg viewBox="0 0 ' + W + ' 152" role="img">';
    s += '<defs>'
      + '<radialGradient id="' + uid + 's"><stop offset="52%" stop-color="' + ink + '"/><stop offset="76%" stop-color="' + ink + '" stop-opacity="0.55"/><stop offset="100%" stop-color="' + ink + '" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="' + uid + 'l" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="' + ink + '"/><stop offset="52%" stop-color="' + ink + '"/><stop offset="100%" stop-color="' + ink + '" stop-opacity="0"/></linearGradient>'
      + '</defs>';
    const panels = [
      { t: 'ハード', s: '締める——図が立つ', draw: cx=> '<circle cx="' + cx + '" cy="' + (y0 + ph / 2) + '" r="30" fill="' + ink + '"/>' },
      { t: 'ソフト', s: 'つなぐ——空気が通る', draw: cx=> '<circle cx="' + cx + '" cy="' + (y0 + ph / 2) + '" r="34" fill="url(#' + uid + 's)"/>' },
      { t: 'ロスト', s: '溶かす——地に消える', draw: cx=> '<circle cx="' + cx + '" cy="' + (y0 + ph / 2) + '" r="30" fill="url(#' + uid + 'l)"/>' }
    ];
    panels.forEach((p, i)=>{
      const x = 4 + i * (pw + gap), cx = x + pw / 2;
      s += '<rect x="' + x + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="' + ground + '" stroke="var(--line)"/>';
      s += p.draw(cx);
      s += T(cx, y0 + ph + 20, p.t, 12.5, 'middle', 600) + S(cx, y0 + ph + 35, p.s);
    });
    return s + '</svg>';
  }
  if(f.kind === 'decay'){
    /* v32.14.0: two decay curves over time (the school-brand
       figure of the art-schools chapter). curves[0] is the slow
       line (accent, solid), the rest are dashed muted. Points are
       [t, v] in 0..1 space. The figure carries its own 模式図
       label — the curves are a schematic of a structural claim,
       never statistics. */
    const curves = f.curves || []; if(curves.length < 2) return '';
    const W = 340, H = 196, x0 = 34, x1 = W - 8, y0 = 14, y1 = H - 30;
    const px = t=> (x0 + t * (x1 - x0)).toFixed(1), py = v=> (y1 - v * (y1 - y0)).toFixed(1);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
    s += '<line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="var(--line)"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="var(--line)"/>';
    s += '<text x="' + (x1 - 2) + '" y="' + (y0 + 8) + '" font-size="9.5" fill="var(--muted)" text-anchor="end">模式図</text>';
    curves.forEach((c, i)=>{
      const pts = (c.pts || []).filter(p=> Array.isArray(p) && p.length >= 2); if(pts.length < 2) return;
      const col = i === 0? 'var(--accent)': 'var(--muted)';
      s += '<path d="M' + pts.map(p=> px(p[0]) + ' ' + py(p[1])).join(' L') + '" fill="none" stroke="' + col + '" stroke-width="2"' + (i === 0? '': ' stroke-dasharray="5 4"') + '/>';
      const last = pts[pts.length - 1];
      s += '<text x="' + (x1 - 2) + '" y="' + (py(last[1]) - 6) + '" font-size="10.5" font-weight="600" fill="' + col + '" text-anchor="end">' + esc(c.label || '') + '</text>';
    });
    s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 6) + '" font-size="9.5" fill="var(--muted)" text-anchor="middle">' + esc(f.x || '卒業後の年数') + ' →</text>';
    s += '<text x="12" y="' + ((y0 + y1) / 2) + '" font-size="10.5" fill="var(--muted)" text-anchor="middle" transform="rotate(-90 12 ' + ((y0 + y1) / 2) + ')">' + esc(f.y || '学校名の効き目') + ' →</text>';
    return s + '</svg>';
  }
  if(f.kind==='obscura'){const W=340,H=168;
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<rect x="150" y="24" width="172" height="124" rx="4" fill="rgba(0,0,0,.25)" stroke="var(--line)"/>'
  +'<line x1="150" y1="24" x2="150" y2="76" stroke="var(--line)"/><line x1="150" y1="96" x2="150" y2="148" stroke="var(--line)"/>'
  +'<ellipse cx="150" cy="86" rx="3" ry="10" fill="none" stroke="var(--accent)" stroke-width="1.5"/>'
  +'<line x1="44" y1="52" x2="306" y2="136" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3" opacity=".85"/>'
  +'<line x1="44" y1="120" x2="306" y2="36" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3" opacity=".85"/>'
  +'<line x1="44" y1="52" x2="44" y2="120" stroke="#e8e0d0" stroke-width="2.5"/><polygon points="44,43 38.5,56 49.5,56" fill="#e8e0d0"/><line x1="36" y1="120" x2="52" y2="120" stroke="#e8e0d0" stroke-width="2"/>'
  +'<line x1="306" y1="36" x2="306" y2="136" stroke="#e8c890" stroke-width="2.5"/><polygon points="306,145 300.5,132 311.5,132" fill="#e8c890"/>'
  +T(44,30,f.obj||'',10.5,'middle','700')+T(296,16,f.screen||'',10.5,'middle','700')
  +S(150,164,f.lens||'','middle')+S(240,164,f.body||'','middle')
  +'</svg>';}
 if(f.kind==='slash'){const W=340,H=146;let ticks='';for(let x=40;x<316;x+=16)ticks+='<line x1="'+x+'" y1="100" x2="'+x+'" y2="116" stroke="rgba(232,200,144,.22)"/>';
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<rect x="24" y="30" width="124" height="22" fill="var(--accent)" opacity=".85"/><rect x="192" y="30" width="124" height="22" fill="var(--accent)" opacity=".85"/>'
  +'<rect x="24" y="56" width="124" height="14" fill="#d8cdbb"/><rect x="192" y="56" width="124" height="14" fill="#d8cdbb"/>'
  +'<rect x="158" y="30" width="24" height="40" fill="#120b06"/>'
  +'<line x1="148" y1="30" x2="158" y2="70" stroke="#2a1c10" stroke-width="1.5" opacity=".55"/><line x1="192" y1="30" x2="182" y2="70" stroke="#2a1c10" stroke-width="1.5" opacity=".55"/>'
  +'<line x1="170" y1="70" x2="170" y2="100" stroke="var(--line)" stroke-dasharray="3 3"/>'
  +'<rect x="24" y="100" width="292" height="16" fill="#241a12" stroke="var(--line)"/>'+ticks
  +S(24,22,f.paint||'','start')+S(24,88,f.canvas||'','start')+S(316,88,f.cut||'','end')+S(24,134,f.gauze||'','start')
  +'</svg>';}
 if(f.kind==='squeegee'){const W=340,H=148;
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<rect x="20" y="52" width="118" height="14" fill="#96503c"/><rect x="20" y="68" width="118" height="14" fill="#c99a4a"/><rect x="20" y="84" width="118" height="14" fill="#6d7f5c"/>'
  +'<rect x="134" y="84" width="18" height="14" fill="#c99a4a"/>'
  +'<rect x="152" y="88" width="158" height="10" fill="#a8763f"/>'
  +'<line x1="166" y1="80" x2="306" y2="80" stroke="#96503c" stroke-width="3" opacity=".45"/><line x1="176" y1="72" x2="300" y2="72" stroke="#6d7f5c" stroke-width="2" opacity=".4"/>'
  +'<line x1="198" y1="28" x2="152" y2="96" stroke="#d8cdbb" stroke-width="5"/><line x1="198" y1="28" x2="234" y2="12" stroke="#a9805a" stroke-width="6" stroke-linecap="round"/>'
  +'<line x1="238" y1="50" x2="294" y2="50" stroke="var(--accent)" stroke-width="2"/><polygon points="294,50 284,45 284,55" fill="var(--accent)"/>'
  +'<line x1="20" y1="100" x2="320" y2="100" stroke="var(--line)"/>'
  +S(79,44,f.layers||'','middle')+S(266,40,f.dir||'','middle')+S(248,120,f.under||'','middle')+S(170,140,f.blade||'','middle')
  +'</svg>';}
 if(f.kind==='phscale'){const W=340,H=104;let zs='',mk='';
  (f.zones||[]).forEach(z=>{const x1=24+(z.from/14)*300,x2=24+(z.to/14)*300;zs+='<rect x="'+x1.toFixed(1)+'" y="36" width="'+(x2-x1).toFixed(1)+'" height="24" fill="'+z.color+'"/>';if(z.label)zs+=S((x1+x2)/2,52,z.label,'middle','#f5ecd9');});
  (f.marks||[]).forEach(m=>{const x=24+(m.at/14)*300;mk+='<line x1="'+x.toFixed(1)+'" y1="28" x2="'+x.toFixed(1)+'" y2="34" stroke="var(--accent)"/>'+S(x,20,m.label,'middle');});
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'+zs+mk
  +S(24,84,f.left||'','start')+S(324,84,f.right||'','end')+'</svg>';}
 if(f.kind==='mirror'){const W=340,H=176;
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<line x1="40" y1="24" x2="168" y2="66" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 4"/>'
  +'<line x1="168" y1="66" x2="298" y2="22" stroke="var(--accent)" stroke-width="2"/><polygon points="298,22 287,22 293,31" fill="var(--accent)"/>'
  +'<rect x="60" y="66" width="220" height="7" fill="#8a7a5c"/><rect x="60" y="73" width="220" height="9" fill="#c9ccd4"/><rect x="60" y="82" width="220" height="15" fill="#241a12"/><rect x="60" y="97" width="220" height="20" fill="#4a3a28"/>'
  +S(110,16,f.ray||'','middle')+S(298,12,f.eye||'','end')+S(290,70,f.coat||'','start')+S(290,92,f.metal||'','start')+S(290,110,f.base||'','start')+S(170,142,f.support||'','middle')+S(170,160,f.order||'','middle')
  +'</svg>';}
 if(f.kind==='thermo'){const W=340,H=152;
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<rect x="16" y="34" width="132" height="62" fill="'+(f.cold||'#46689c')+'" stroke="var(--line)"/><rect x="192" y="34" width="132" height="62" fill="'+(f.warm||'#ddd3bd')+'" stroke="var(--line)"/>'
  +'<line x1="156" y1="65" x2="186" y2="65" stroke="var(--accent)" stroke-width="2"/><polygon points="186,65 176,60 176,70" fill="var(--accent)"/>'
  +S(82,26,f.coldLabel||'','middle')+S(258,26,f.warmLabel||'','middle')+S(171,52,f.at||'','middle')
  +'<line x1="16" y1="136" x2="324" y2="136" stroke="var(--line)"/><line x1="'+(f.mark||170)+'" y1="130" x2="'+(f.mark||170)+'" y2="142" stroke="var(--accent)" stroke-width="2"/>'
  +S(16,124,f.coldT||'','start')+S((f.mark||170),124,f.markT||'','middle')+S(324,124,f.warmT||'','end')
  +'</svg>';}
 if(f.kind==='retro'){const W=340,H=168;
  return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">'
  +'<rect x="16" y="98" width="308" height="16" fill="#3a2c1c" stroke="var(--line)"/>'
  +'<circle cx="40" cy="20" r="4" fill="var(--accent)"/>'
  +'<line x1="40" y1="20" x2="160" y2="86" stroke="var(--ink2)" stroke-width="1.5"/>'
  +'<line x1="160" y1="86" x2="180" y2="110" stroke="var(--accent)" stroke-width="2"/>'
  +'<line x1="180" y1="110" x2="52" y2="26" stroke="var(--accent)" stroke-width="2"/><polygon points="52,26 62,26 56,34" fill="var(--accent)"/>'
  +'<circle cx="170" cy="98" r="17" fill="rgba(232,200,144,.30)" stroke="var(--ink2)"/>'
  +'<line x1="262" y1="86" x2="252" y2="52" stroke="var(--ink2)" stroke-width="1" stroke-dasharray="4 3"/><line x1="262" y1="86" x2="284" y2="56" stroke="var(--ink2)" stroke-width="1" stroke-dasharray="4 3"/>'
  +S(66,16,f.back||'','start')+S(170,132,f.bead||'','middle')+S(266,132,f.flat||'','middle')
  +'</svg>';}
 /* ---- v5.60.0: three figure kinds for the expanded skill
    chapter (guide-ch-skill). Panel colours are literal, like
    the edges / contrast figures: each panel carries its own
    ground. Gradient ids are suffixed per render (figUid). ---- */
 if(f.kind==='edgehard'){
  /* one motif (disc + horizon + block) drawn twice: every
     boundary hard vs only ONE hard edge — the rest soft or
     lost into the ground. */
  const uid='eh'+(++figUid);
  const W=340,pw=162,ph=100,y0=6,ground='#e9e2cf',ink='#39404d';
  let s='<svg viewBox="0 0 '+W+' 142" role="img">';
  s+='<defs>'
   +'<radialGradient id="'+uid+'s"><stop offset="55%" stop-color="'+ink+'"/><stop offset="82%" stop-color="'+ink+'" stop-opacity="0.45"/><stop offset="100%" stop-color="'+ink+'" stop-opacity="0"/></radialGradient>'
   +'<linearGradient id="'+uid+'h" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="'+ink+'" stop-opacity="0.75"/><stop offset="100%" stop-color="'+ink+'" stop-opacity="0"/></linearGradient>'
   +'</defs>';
  let x=6;
  s+='<rect x="'+x+'" y="'+y0+'" width="'+pw+'" height="'+ph+'" fill="'+ground+'" stroke="var(--line)"/>';
  s+='<rect x="'+(x+10)+'" y="'+(y0+62)+'" width="'+(pw-20)+'" height="3.5" fill="'+ink+'"/>';
  s+='<circle cx="'+(x+pw/2)+'" cy="'+(y0+38)+'" r="24" fill="'+ink+'"/>';
  s+='<rect x="'+(x+pw-44)+'" y="'+(y0+12)+'" width="20" height="20" fill="'+ink+'"/>';
  s+=S(x+pw/2,y0+ph+18,(f.left||{}).label||'全部の輪郭が同じ硬さ');
  s+=S(x+pw/2,y0+ph+33,(f.left||{}).sub||'目はどこにも止まれない');
  x=W-6-pw;
  s+='<rect x="'+x+'" y="'+y0+'" width="'+pw+'" height="'+ph+'" fill="'+ground+'" stroke="var(--line)"/>';
  s+='<rect x="'+(x+10)+'" y="'+(y0+62)+'" width="'+(pw-20)+'" height="3.5" fill="url(#'+uid+'h)"/>';
  s+='<circle cx="'+(x+pw/2)+'" cy="'+(y0+38)+'" r="27" fill="url(#'+uid+'s)"/>';
  s+='<path d="M'+(x+pw/2-17)+' '+(y0+38-17)+' A24 24 0 0 1 '+(x+pw/2+4)+' '+(y0+38-23.7)+'" fill="none" stroke="'+ink+'" stroke-width="3"/>';
  s+='<rect x="'+(x+pw-44)+'" y="'+(y0+12)+'" width="20" height="20" fill="'+ink+'" opacity="0.28"/>';
  s+=S(x+pw/2,y0+ph+18,(f.right||{}).label||'硬いきわは1か所だけ');
  s+=S(x+pw/2,y0+ph+33,(f.right||{}).sub||'目がそこへ集まる');
  return s+'</svg>';}
 if(f.kind==='palette'){
  /* palette restriction: 12 chips of equal weight vs
     4 broken colours + 1 high note. Literal colours. */
  const W=340;
  const rowA=['#c8452c','#d97b29','#e3c33c','#7ba23f','#3f7f5e','#2f7f8f','#33549e','#5b3a8e','#8e3a6e','#a03a4a','#6e5636','#4a4a52'];
  const rowB=['#8a7f6a','#6f7a72','#7d6a5e','#5e6a7d'];
  let s='<svg viewBox="0 0 '+W+' 124" role="img">';
  rowA.forEach((c,i)=>{ s+='<rect x="'+(6+i*27.4).toFixed(1)+'" y="8" width="25" height="26" fill="'+c+'" stroke="var(--line)"/>'; });
  s+=S(170,50,f.a||'12色が同格——率いる色が無い');
  rowB.forEach((c,i)=>{ s+='<rect x="'+(6+i*66)+'" y="66" width="62" height="26" fill="'+c+'" stroke="var(--line)"/>'; });
  s+='<rect x="'+(6+4*66)+'" y="66" width="62" height="26" fill="#d43a2a" stroke="var(--line)"/>';
  s+='<text x="'+(6+4*66+31)+'" y="60" font-size="10" font-weight="700" fill="var(--accent)" text-anchor="middle">高い音</text>';
  s+=S(170,110,f.b||'4色に制限＋高い音1点——1色の動きが事件になる');
  return s+'</svg>';}
 if(f.kind==='stain'){
  /* stain vs cover: the same shape in two relations to
     the ground — bleeding into it, or sitting on it as a
     film with a crisp edge. */
  const uid='st'+(++figUid);
  const W=340,pw=162,ph=100,y0=6,ground='#e9e2cf',ink='#39404d';
  let s='<svg viewBox="0 0 '+W+' 142" role="img">';
  s+='<defs><radialGradient id="'+uid+'g"><stop offset="30%" stop-color="'+ink+'" stop-opacity="0.62"/><stop offset="72%" stop-color="'+ink+'" stop-opacity="0.30"/><stop offset="100%" stop-color="'+ink+'" stop-opacity="0"/></radialGradient></defs>';
  let x=6;
  s+='<rect x="'+x+'" y="'+y0+'" width="'+pw+'" height="'+ph+'" fill="'+ground+'" stroke="var(--line)"/>';
  s+='<ellipse cx="'+(x+pw/2+4)+'" cy="'+(y0+54)+'" rx="52" ry="34" fill="url(#'+uid+'g)"/>';
  s+='<ellipse cx="'+(x+pw/2)+'" cy="'+(y0+50)+'" rx="42" ry="27" fill="url(#'+uid+'g)"/>';
  s+=S(x+pw/2,y0+ph+18,(f.left||{}).label||'染みる——地が最後まで絵の一部');
  s+=S(x+pw/2,y0+ph+33,(f.left||{}).sub||'輪郭は染みの際に決まる');
  x=W-6-pw;
  s+='<rect x="'+x+'" y="'+y0+'" width="'+pw+'" height="'+ph+'" fill="'+ground+'" stroke="var(--line)"/>';
  s+='<ellipse cx="'+(x+pw/2+2)+'" cy="'+(y0+53)+'" rx="42" ry="27" fill="'+ink+'" opacity="0.18"/>';
  s+='<ellipse cx="'+(x+pw/2)+'" cy="'+(y0+50)+'" rx="42" ry="27" fill="'+ink+'"/>';
  s+='<path d="M'+(x+pw/2-30)+' '+(y0+50-21)+' A50 32 0 0 1 '+(x+pw/2+28)+' '+(y0+50-22)+'" fill="none" stroke="#e9e2cf" stroke-width="2.4" opacity="0.55"/>';
  s+=S(x+pw/2,y0+ph+18,(f.right||{}).label||'被さる——膜の縁で形が立つ');
  s+=S(x+pw/2,y0+ph+33,(f.right||{}).sub||'地は覆われて消える');
  return s+'</svg>';}
 /* v5.82.62: exam-year timeline — two tracks (第1次・素描 /
    第2次・絵画), one column per year, short labels above and
    below the tracks. items: [{y, a, b}] oldest first. */
 if(f.kind==='ytimeline'){const items=(f.items||[]).slice(0,8); if(items.length<3) return ''; const W=340,H=158,n=items.length,step=(W-36)/(n-1); let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(f.title||'')+'">';
  items.forEach((it,i)=>{const x=18+i*step; s+=T(x,14,it.y,10.5,'middle','700');});
  s+=S(14,34,'第1次・素描','start');
  s+='<line x1="14" y1="58" x2="326" y2="58" stroke="var(--line)"/>';
  items.forEach((it,i)=>{const x=18+i*step; s+='<circle cx="'+x+'" cy="58" r="3.5" fill="var(--accent)"/>'+S2(x,48,it.a,'middle',8.5);});
  s+=S(14,96,'第2次・絵画','start');
  s+='<line x1="14" y1="118" x2="326" y2="118" stroke="var(--line)"/>';
  items.forEach((it,i)=>{const x=18+i*step; s+='<circle cx="'+x+'" cy="118" r="3.5" fill="#d8cdbb"/>'+S2(x,132,it.b,'middle',8.5);});
  return s+'</svg>';}
 return '';
}
function bizFigsHTML(figs){
  if(!Array.isArray(figs) || !figs.length) return '';
  return figs.map(f=>{
    if(!f || !f.type) return '';
    if(f.type === 'problems'){
      /* v5.82.66: predicted-problem cards (exam-ch11 予想問題).
         One problem = one card in the mock-exam sheet's own
         format （モチーフ／課題／紙／画材／場所／時間）, plus the
         assumed 出題意図， the past pattern it is built on, and
         a practice memo. Same card shell as the year cards.
         These are NOT official problems — practice only, and
         the chapter says so at every level. */
      const rows = [['モチーフ','motif'], ['課題','q'], ['紙','paper'], ['画材','tools'], ['場所','place'], ['時間','time'], ['出題意図','intent'], ['型と根拠','base'], ['練習メモ','memo']];
      return '<div class="bizfig">' + (f.title ? '<div class="bizfigtitle">' + esc(f.title) + '</div>' : '')
        + (f.items || []).map(c=>{
            let b = rows.map(r=> c[r[1]] ? '<div class="yrow"><div class="ylab">' + r[0] + '</div><div class="yval">' + esc(c[r[1]]) + '</div></div>' : '').join('');
            return '<details class="ycard"><summary class="ycardhead"><span class="ycardy">' + esc(c.n) + '</span><span class="ycardera">第1次・素描</span><span class="ycardtags">' + (c.tag ? '<span class="ycardt">' + esc(c.tag) + '</span>' : '') + '</span><span class="ycardchev">▽</span></summary><div class="ycardbody">' + b + '</div></details>';
          }).join('')
        + (f.note ? '<div class="bizfignote">' + esc(f.note) + '</div>' : '') + '</div>';
    }
    if(f.type === 'years'){
      /* v5.82.62: year cards — one card per exam year, the
         出題／合格作品／評価 set complete inside the card;
         detail rows (incl. 出典 links) open with the card. */
      const rows = [['出題・第1次','q1'], ['出題・第2次','q2'], ['面接','inter'], ['合格作品','work'], ['評価','ev'], ['読みどころ','read']];
      return '<div class="bizfig">' + (f.title ? '<div class="bizfigtitle">' + esc(f.title) + '</div>' : '')
        + (f.years || []).map(c=>{
            let b = rows.map(r=> c[r[1]] ? '<div class="yrow"><div class="ylab">' + r[0] + '</div><div class="yval">' + esc(c[r[1]]) + '</div></div>' : '').join('');
            if((c.src || []).length) b += '<div class="yrow"><div class="ylab">出典</div><div class="yval">' + c.src.map(s=> '<a href="' + escA(s.u) + '" target="_blank" rel="noopener">' + esc(s.t) + '</a>').join('／') + '</div></div>';
            return '<details class="ycard"><summary class="ycardhead"><span class="ycardy">' + esc(c.y) + '</span><span class="ycardera">' + esc(c.era || '') + '</span><span class="ycardtags">' + (c.t1 ? '<span class="ycardt">一次 ' + esc(c.t1) + '</span>' : '') + (c.t2 ? '<span class="ycardt">二次 ' + esc(c.t2) + '</span>' : '') + '</span><span class="ycardchev">▽</span></summary><div class="ycardbody">' + b + '</div></details>';
          }).join('')
        + (f.note ? '<div class="bizfignote">' + esc(f.note) + '</div>' : '') + '</div>';
    }
    if(f.type === 'works'){
      const cards = [];
      (f.items || []).forEach(it=>{
        const r = bizFigResolve(it.artist, it.work, it.drawing); if(!r) return;
        const ix = bizFigStore.length; bizFigStore.push(r.w);
        cards.push('<div class="figwork" data-figdetail=(\'' + r.ds + '\',\'' + escA(r.a.id) + '\')"><figure class="work"><div class="ph" data-bfig="' + ix + '">' + imgHTML(r.w, IMG_SIZE.plate) + '</div></figure><div class="fwcap">' + esc(it.label || (r.w.caption || '')) + '</div><div class="fwartist">' + esc(dispName(r.a)) + '</div></div>');
      });
      if(!cards.length) return '';
      return '<div class="bizfig">' + (f.title? '<div class="figcap"><b>' + esc(f.title) + '</b></div>': '') + '<div class="figworks' + (f.stack? ' stack': '') + '">' + cards.join('') + '</div>' + (f.note? '<div class="figcap">' + esc(f.note) + '</div>': '') + '</div>';
    }
    if(f.type === 'table'){
      const head = (f.head || []).map(c=>'<th>' + esc(c) + '</th>').join('');
      const rows = (f.rows || []).map(r=>'<tr>' + r.map(c=>'<td>' + esc(c) + '</td>').join('') + '</tr>').join('');
      return '<div class="bizfig">' + (f.title? '<div class="figcap"><b>' + esc(f.title) + '</b></div>': '') + '<div class="figtablewrap zoomable" onclick="openFigZoom(this)"><table class="figtable">' + (head? '<tr>' + head + '</tr>': '') + rows + '</table></div>' + (f.note? '<div class="figcap">' + esc(f.note) + '</div>': '') + '</div>';
    }
    if(f.type === 'svg'){
      const inner = bizFigSVG(f); if(!inner) return '';
      return '<div class="bizfig">' + (f.title? '<div class="figcap"><b>' + esc(f.title) + '</b></div>': '') + '<div class="figsvg zoomable" onclick="openFigZoom(this)">' + inner + '</div>' + (f.note? '<div class="figcap">' + esc(f.note) + '</div>': '') + '</div>';
    }
    if(f.type === 'annotated'){
      const r = bizFigResolve(f.artist, f.work); if(!r) return '';
      const ix = bizFigStore.length; bizFigStore.push(r.w);
      const marks = (f.markers || []).map((m, i)=>
        '<button class="figmark" style="left:' + (+m.x) + '%;top:' + (+m.y) + '%" data-x="' + (+m.x) + '" data-y="' + (+m.y) + '" data-call="' + escA(m.callout || '') + '" data-text="' + escA(m.text || '') + '" onclick="annSelect(event,this)" aria-label="マーカー' + (i + 1) + '">' + (i + 1) + '</button>').join('');
      return '<div class="bizfig figann" data-sel="">'
        + (f.title? '<div class="figcap"><b>' + esc(f.title) + '</b></div>': '')
        + '<div class="figannunit"><div class="figannstage" data-bfig="' + ix + '" onclick="annStageTap(event,this)">'
        + imgHTML(r.w, IMG_SIZE.plate)
        + '<div class="figannhole hidden"></div>' + marks + '</div>'
        + '<div class="figanncard"><div class="figannchead"><span class="figanncount"></span><span class="figannnav"><button class="figannbtn" onclick="annStep(event,this,-1)">前へ</button><button class="figannbtn" onclick="annStep(event,this,1)">次へ</button></span></div>'
        + '<div class="figanncall"></div><div class="figanntext">' + esc(f.intro || '') + '</div></div></div>'
       
        + (f.note? '<div class="figcap">' + esc(f.note) + '</div>': '') + '</div>';
    }
    return '';
  }).join('');
}
function openFigZoom(el){
  const stage = $('fzstage'), ov = $('figzoom'); if(!stage || !ov) return;
  const src = el.querySelector('svg') || el.querySelector('table'); if(!src) return;
  stage.innerHTML = '';
  const clone = src.cloneNode(true);
  if(clone.tagName.toLowerCase() === 'svg'){
    const vb = (clone.getAttribute('viewBox') || '').split(/\s+/).map(Number);
    const wrap = document.createElement('div'); wrap.className = 'figsvg';
    if(vb.length === 4 && vb[2] > 0){ clone.style.width = Math.round(vb[2] * 1.9) + 'px'; clone.style.height = 'auto'; }
    wrap.appendChild(clone); stage.appendChild(wrap);
  } else {
    stage.appendChild(clone);
  }
  ov.classList.remove('hidden');
  stage.scrollTop = 0; stage.scrollLeft = 0;
}
function closeFigZoom(){
  const ov = $('figzoom'); if(ov) ov.classList.add('hidden');
  const stage = $('fzstage'); if(stage) stage.innerHTML = '';
}
function annSetSel(root, i){
  const marks = [...root.querySelectorAll('.figmark')];
  const n = marks.length; if(!n) return;
  i = ((i % n) + n) % n;
  root.dataset.sel = i;
  marks.forEach((m, j)=> m.classList.toggle('on', j === i));
  root.querySelectorAll('.figannitem').forEach((it, j)=> it.classList.toggle('on', j === i));
  const m = marks[i];
  const hole = root.querySelector('.figannhole');
  if(hole){ hole.classList.remove('hidden'); hole.style.left = m.dataset.x + '%'; hole.style.top = m.dataset.y + '%'; }
  const cnt = root.querySelector('.figanncount'); if(cnt) cnt.textContent = (i + 1) + ' / ' + n;
  const call = root.querySelector('.figanncall'); if(call) call.textContent = m.dataset.call || '';
  const txt = root.querySelector('.figanntext'); if(txt) txt.textContent = m.dataset.text || '';
}
function annSelect(ev, btn){
  if(ev) ev.stopPropagation();
  const root = btn.closest('.figann'); if(!root) return;
  const isItem = btn.classList.contains('figannitem');
  const set = [...root.querySelectorAll(isItem? '.figannitem': '.figmark')];
  const i = set.indexOf(btn); if(i < 0) return;
  annSetSel(root, i);
  if(isItem){ const st = root.querySelector('.figannstage'); if(st) st.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
}
function annStep(ev, btn, dir){
  if(ev) ev.stopPropagation();
  const root = btn.closest('.figann'); if(!root) return;
  const cur = (root.dataset.sel === '' || root.dataset.sel == null)? (dir > 0? -1: 0): +root.dataset.sel;
  annSetSel(root, cur + dir);
}
function annStageTap(ev, stage){
  if(ev.target.closest('.figmark')) return;
  openAnnZoom(stage);
}
function openAnnZoom(stage){
  const img = stage.querySelector('.imgholder img'); if(!img) return;
  const st = $('fzstage'), ov = $('figzoom'); if(!st || !ov) return;
  st.innerHTML = '';
  const wrap = document.createElement('div'); wrap.className = 'figannz';
  const clone = img.cloneNode(false);
  clone.removeAttribute('id'); clone.classList.add('imgok');
  clone.style.width = Math.round((img.clientWidth || stage.clientWidth) * 1.9) + 'px';
  wrap.appendChild(clone); st.appendChild(wrap);
  ov.classList.remove('hidden');
  st.scrollTop = 0; st.scrollLeft = 0;
}
let guideData = null, guideError = false, guideView = 'howto', guideMajorId = null, guideChapterId = null, guideTermName = null, guideDictQ = '';
let guideLoading = false, guideRetryN = 0, guideRetryTimer = null;
let guideLinkIdx = null;
const GUIDE_ALIASES = [["テンペラ","卵テンペラ"],["銀尖筆","シルバーポイント"],["石版","リトグラフ"],["スクリーンプリント","シルクスクリーン"],["ウッドエングレーヴィング","木口木版"],["死色","デッドカラリング"],["脂肪分過多の原則","ファット・オーバー・リーン"],["リンシードオイル","亜麻仁油"],["蝋画","エンカウスティーク"],["サイズ引き","サイズ"],["膠引き","サイズ"],["兎膠","膠"],["透明水彩","水彩"],["防蝕膜","グランド"],["マニエール・ノワール","メゾチント"],["黒の技法","メゾチント"],["ブオン・フレスコ","フレスコ"],["インテナコ","フレスコ"],["無機顔料","顔料（鉱物系）"],["有機顔料","顔料（有機系）"],["レイキ","レーキ"],["レイキ顔料","レーキ"],["オイルアウト","シンキングイン"],["乾燥促進剤","シッカチーフ"],["乾燥剤","シッカチーフ"],["グアッシュ","ガッシュ"],["エンコースト","エンカウスティーク"],["ディステンパー","ディスティンパー"],["スクンブリング","スカンブリング"],["サイジング","サイズ"],["兎皮膠","膠"]];
function guideGlossary(){ return (guideData && Array.isArray(guideData.glossary))? guideData.glossary: []; }
function guideLinkIndex(){
  if(guideLinkIdx) return guideLinkIdx;
  const have = new Set(guideGlossary().map(e=> e.term));
  const pairs = [];
  guideGlossary().forEach(e=>{ if(e.term) pairs.push([e.term, e.term]); });
  GUIDE_ALIASES.forEach(p=>{ if(have.has(p[1]) && p[0] !== p[1]) pairs.push([p[0], p[1]]); });
  pairs.sort((a, b)=> b[0].length - a[0].length); /* longest match first */
  guideLinkIdx = pairs;
  return pairs;
}

/* v7.546 (2026-12-28 16:17 「あとルビふってね」): ruby on
   hard-to-read words only, display-side; source text unchanged. */
const CHARM_RUBY = [
  /* v7.547 (2026-12-28 16:43 「わかる言葉にルビが振ってある。なかなか出てこない言葉とかにルビ振ってね」「常用漢字がいらないよ」): only rare / non-joyo words. */
  ['疎遠','そえん'], ['愚痴','ぐち'], ['話術','わじゅつ'], ['威厳','いげん'], ['神秘','しんぴ'], ['検閲','けんえつ'], ['機知','きち'], ['狡い','ずるい'], ['溢れ','あふれ'], ['擦る','こする'], ['嘘','うそ'], ['丼','どんぶり'], ['寿司','すし'], ['海鮮','かいせん'], ['物差し','ものさし'], ['見栄','みえ'], ['口説','くど'], ['辛口','からくち'], ['抱負','ほうふ'], ['規律','きりつ'], ['熟成','じゅくせい'], ['凡人','ぼんじん'], ['強者','きょうしゃ'], ['土地勘','とちかん'], ['句読点','くとうてん'], ['未検証','みけんしょう'], ['憧れ','あこがれ']
];
function charmRubyHTML(t){
  const s = String(t == null? '': t);
  let out = '', i = 0;
  while(i < s.length){
    let hit = null;
    for(const [w, r] of CHARM_RUBY){ if(s.startsWith(w, i)){ hit = [w, r]; break; } }
    if(hit){ out += '<ruby>' + esc(hit[0]) + '<rt>' + esc(hit[1]) + '</rt></ruby>'; i += hit[0].length; }
    else { out += esc(s[i]); i += 1; }
  }
  return out;
}
function guideTermLinkHTML(t){
  const s = String(t == null? '': t);
  const idx = guideLinkIndex();
  if(!idx.length) return charmRubyHTML(s);
  let out = '', i = 0, plain = '';
  const flush = ()=>{ if(plain){ out += charmRubyHTML(plain); plain = ''; } };
  while(i < s.length){
    let hit = null;
    for(let k = 0; k < idx.length; k++){
      const surf = idx[k][0];
      if(surf.length && s.startsWith(surf, i)){ hit = idx[k]; break; }
    }
    if(hit){
      flush();
      out += '<a class="gtermlink" data-gterm="' + escA(hit[1]) + '">' + charmRubyHTML(hit[0]) + '</a>';
      i += hit[0].length;
    } else {
      plain += s[i];
      i += 1;
    }
  }
  flush();
  return out;
}
function guideLinkHTML(t){
  const s = String(t == null? '': t);
  /* v5.81.6: chapter-link tokens — [[chapter-id|label]] or
     [[chapter-id#tab label|label]] — are split out first and
     rendered as the same underlined anchors (data-gchap,
     handled by the same delegated #gpbody click handler);
     the text between tokens goes through the glossary-term
     scan unchanged. The token syntax never occurs in ordinary
     prose, so every existing chapter renders exactly as
     before. */
  const re = /\[\[([A-Za-z0-9\-]+)(?:#([^\]|]+))?\|([^\]]+)\]\]/g;
  let out = '', last = 0, m;
  while((m = re.exec(s)) !== null){
    out += guideTermLinkHTML(s.slice(last, m.index));
    out += charmChapterById(m[1])? '<a class="gtermlink" data-gchap="' + escA(m[1]) + '"' + (m[2]? ' data-gtab="' + escA(m[2]) + '"': '') + '>' + esc(m[3]) + '</a>': esc(m[3]);
    last = m.index + m[0].length;
  }
  out += guideTermLinkHTML(s.slice(last));
  return out;
}
function guideParasHTML(paras){ return (paras || []).map(p=> '<p class="bodytext bizp">' + guideLinkHTML(p) + '</p>').join(''); }
function guideCasesHTML(cases){
  if(!Array.isArray(cases) || !cases.length) return '';
  return cases.map(c=> '<div class="casebox"><div class="casetitle">' + esc(c.title || '') + '</div><div class="bodytext">' + guideLinkHTML(c.body || '') + '</div></div>').join('');
}
function guideSectionBodyHTML(sec){
  const paras = sec.paras || [], cases = sec.cases || [], figs = sec.figs || [];
  const byAfter = {}, byCase = {}, tail = [];
  figs.forEach(f=>{ if(!f) return; if(f.beforeCase != null && cases[f.beforeCase]) (byCase[f.beforeCase] = byCase[f.beforeCase] || []).push(f); else if(f.after != null && paras[f.after] != null) (byAfter[f.after] = byAfter[f.after] || []).push(f); else tail.push(f); });
  let h = '';
  paras.forEach((p, i)=>{ h += guideParasHTML([p]); if(byAfter[i]) h += bizFigsHTML(byAfter[i]); if(sec.fulltext && sec.fulltext.after === i) h += '<div style="margin:0 0 12px"><button class="bookread" onclick="openStockReader(\'' + escA(sec.fulltext.src) + '\')">' + esc(sec.fulltext.label) + ' ›</button></div>'; });
  cases.forEach((c, i)=>{ if(byCase[i]) h += bizFigsHTML(byCase[i]); h += guideCasesHTML([c]); });
  h += bizFigsHTML(tail);
  return h;
}
let stockData = null, stockLoading = null;
function openStockReader(src){
  const render = ()=>{
    if(!stockData) return;
    const body = $('srbody'); if(!body) return;
    let h = '<div class="srtitle">' + esc(stockData.title) + '</div>';
    if(stockData.meta) h += '<div class="srmeta">' + esc(stockData.meta) + '</div>';
    h += (stockData.blocks || []).map(b=>{
      if(b.t === 'h'){
        return '<h3 class="drh">' + esc(b.text) + '</h3>';
      }
      if(b.t === 'q') return '<blockquote class="drquote">' + charmRubyHTML(b.text).replace(/\n/g, '<br>') + '</blockquote>';
      return '<p class="drp">' + esc(b.text).replace(/\n/g, '<br>') + '</p>';
    }).join('');
    body.innerHTML = h;
    body.scrollTop = 0;
    const ov = $('stockreader'); if(ov) ov.classList.remove('hidden');
  };
  if(stockData){ render(); return; }
  if(!stockLoading) stockLoading = fetch(src, { cache: 'no-cache' }).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).then(d=>{ stockData = d; }).catch(()=>{ stockData = { title: '読み込めませんでした', meta: '', blocks: [] }; });
  stockLoading.then(render);
}
function closeStockReader(){
  const ov = $('stockreader'); if(ov) ov.classList.add('hidden');
}
const KANJI_VARIANTS = { '會':'会','齋':'斎','斉':'斎','櫻':'桜','邊':'辺','髙':'高','淸':'清','瀨':'瀬','澤':'沢','廣':'広','德':'徳','眞':'真','龍':'竜','龜':'亀','亞':'亜','國':'国','圓':'円','繪':'絵','絲':'糸','黑':'黒','﨑':'崎','嶋':'島','嶌':'島','藝':'芸','檜':'桧','冨':'富','瀧':'滝',
/* v8.5 (search audit): the forms a Japanese speaker actually
   types — 彌生 for 彌生 (Kusama), 齊 for the three 斎 names,
   禮/惠/榮 and the rest of the audit's expansion list. */
'彌':'弥','齊':'斎','禮':'礼','榮':'栄','惠':'恵','藏':'蔵','靜':'静','寬':'寛','將':'将','壽':'寿','穰':'穣','遙':'遥','凜':'凛','峯':'峰','嶽':'岳','祢':'禰','濱':'浜','曽':'曾' };
const KANJI_VARIANT_RE = new RegExp('[' + Object.keys(KANJI_VARIANTS).join('') + ']', 'g');
const DIACRITICS = { 'á':'a','à':'a','â':'a','ä':'a','ã':'a','å':'a','ā':'a','ă':'a','ą':'a','é':'e','è':'e','ê':'e','ë':'e','ē':'e','ĕ':'e','ė':'e','ę':'e','ě':'e','í':'i','ì':'i','î':'i','ï':'i','ī':'i','ĭ':'i','į':'i','ı':'i','ó':'o','ò':'o','ô':'o','ö':'o','õ':'o','ō':'o','ŏ':'o','ő':'o','ú':'u','ù':'u','û':'u','ü':'u','ū':'u','ŭ':'u','ů':'u','ű':'u','ų':'u','ý':'y','ÿ':'y','ñ':'n','ń':'n','ç':'c','ć':'c','č':'c','ś':'s','š':'s','ş':'s','ź':'z','ż':'z','ž':'z','ł':'l','đ':'d','ð':'d','þ':'th','æ':'ae','œ':'oe','ø':'o','ß':'ss' };
const DIACRITIC_RE = new RegExp('[' + Object.keys(DIACRITICS).join('') + ']', 'g');
const SMALL_KANA = { 'ァ':'ア','ィ':'イ','ゥ':'ウ','ェ':'エ','ォ':'オ','ャ':'ヤ','ュ':'ユ','ョ':'ヨ','ッ':'ツ','ヮ':'ワ','ヵ':'カ','ヶ':'ケ' };
function normSearch(s){
let t = String(s||'');
t = t.replace(/[Ａ-Ｚａ-ｚ０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
t = t.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
t = t.toLowerCase();
t = t.replace(KANJI_VARIANT_RE, c => KANJI_VARIANTS[c] || c);
t = t.replace(DIACRITIC_RE, c => DIACRITICS[c] || c);
/* v8.5: long vowels fold on BOTH sides (index and query), so a
   dropped long vowel still lands: コウジ＝コジ (koji),
   ソウタツ＝ソタツ (sotatsu), リュウ＝リュ. The generalised
   rules drop ウ after any o-row kana and イ after any e-row
   kana — that is also what makes デイ＝デ, hence "deviddo"
   reach デイヴィッド (the audit's flagship miss). */
t = t.replace(/オウ/g, 'オ').replace(/オオ/g, 'オ').replace(/エイ/g, 'エ').replace(/エエ/g, 'エ').replace(/ウウ/g, 'ウ').replace(/イイ/g, 'イ').replace(/アア/g, 'ア').replace(/ュウ/g, 'ュ').replace(/ョウ/g, 'ョ');
t = t.replace(/([オコソトノホモヨロヲゴゾドボポ])ウ/g, '$1').replace(/([エケセテネヘメレゲゼデベペ])イ/g, '$1');
/* v8.5: the ヴ fold must catch ヴ + LARGE vowel too (ヴイ for
   ヴィ) — the small-only patterns let ブイ through (audit V5c). */
t = t.replace(/ヴ[ァア]/g, 'バ').replace(/ヴ[ィイ]/g, 'ビ').replace(/ヴ[ェエ]/g, 'ベ').replace(/ヴ[ォオ]/g, 'ボ').replace(/ヴ/g, 'ブ');
t = t.replace(/ヂ/g, 'ジ').replace(/ヅ/g, 'ズ');
t = t.replace(/[ァィゥェォャュョッヮヵヶ]/g, c => SMALL_KANA[c] || c);
/* v8.5: ＝ and ＆ join the stripped separators (audit V1b:
   14 names could not be hit with the separators dropped). */
t = t.replace(/[・･\s　\-‐ー―–—_＝＆=&]/g, '');
return t;
}
const ROMAJI_MAP = { a:'あ', i:'い', u:'う', e:'え', o:'お',
ka:'か', ki:'き', ku:'く', ke:'け', ko:'こ', sa:'さ', shi:'し', su:'す', se:'せ', so:'そ',
ta:'た', chi:'ち', tsu:'つ', te:'て', to:'と', na:'な', ni:'に', nu:'ぬ', ne:'ね', no:'の',
ha:'は', hi:'ひ', fu:'ふ', he:'へ', ho:'ほ', ma:'ま', mi:'み', mu:'む', me:'め', mo:'も',
ya:'や', yu:'ゆ', yo:'よ', ra:'ら', ri:'り', ru:'る', re:'れ', ro:'ろ', wa:'わ', wo:'を',
ga:'が', gi:'ぎ', gu:'ぐ', ge:'げ', go:'ご', za:'ざ', ji:'じ', zu:'ず', ze:'ぜ', zo:'ぞ',
da:'だ', de:'で', do:'ど', ba:'ば', bi:'び', bu:'ぶ', be:'べ', bo:'ぼ',
pa:'ぱ', pi:'ぴ', pu:'ぷ', pe:'ぺ', po:'ぽ',
kya:'きゃ', kyu:'きゅ', kyo:'きょ', sha:'しゃ', shu:'しゅ', sho:'しょ', cha:'ちゃ', chu:'ちゅ', cho:'ちょ',
nya:'にゃ', nyu:'にゅ', nyo:'にょ', hya:'ひゃ', hyu:'ひゅ', hyo:'ひょ', mya:'みゃ', myu:'みゅ', myo:'みょ',
rya:'りゃ', ryu:'りゅ', ryo:'りょ', gya:'ぎゃ', gyu:'ぎゅ', gyo:'ぎょ', ja:'じゃ', ju:'じゅ', jo:'じょ',
bya:'びゃ', byu:'びゅ', byo:'びょ', pya:'ぴゃ', pyu:'ぴゅ', pyo:'ぴょ',
/* v8.5 (search audit, the biggest hole: 143 full-name misses):
   the loanword morae the old table lacked — ティ/ディ/トゥ/
   ドゥ/ファ行/ヴァ行/ウィ/ウェ/シェ/ジェ/チェ/デュ/テュ/ツァ行. */
ti:'てぃ', di:'でぃ', tu:'とぅ', du:'どぅ', si:'し', zi:'じ',
fa:'ふぁ', fi:'ふぃ', fe:'ふぇ', fo:'ふぉ', va:'ゔぁ', vi:'ゔぃ', ve:'ゔぇ', vo:'ゔぉ',
je:'じぇ', she:'しぇ', che:'ちぇ', dyu:'でゅ', tyu:'てゅ',
wi:'うぃ', we:'うぇ', tsa:'つぁ', tsi:'つぃ', tse:'つぇ', tso:'つぉ',
vya:'ゔゃ', vyu:'ゔゅ', vyo:'ゔょ' };
function romajiParse(s, nAlt, woAlt){
if(!/^[a-z]+$/.test(s)) return null;
const MAP = ROMAJI_MAP;
let out = '', i = 0;
while(i < s.length){
if(i + 1 < s.length && s[i] === s[i + 1] && 'aeioun'.indexOf(s[i]) < 0){ out += 'っ'; i++; continue; }
if(s[i] === 'n'){
const nx = s[i + 1];
/* nAlt: also read n+vowel as ん (genichiro = ゲンイチロウ) */
if(nx === undefined || 'aeiouy'.indexOf(nx) < 0 || nAlt){ out += 'ん'; i++; continue; }
}
if(woAlt && s.substr(i, 2) === 'wo'){ out += 'うぉ'; i += 2; continue; }
let hit = null;
for(const len of [3, 2, 1]){ const sub = s.substr(i, len); if(MAP[sub]){ hit = MAP[sub]; i += len; break; } }
if(!hit) return null;
out += hit;
}
return out;
}
function romajiToKanaVariants(s){
const out = [];
[[false, false], [true, false], [false, true], [true, true]].forEach(fl=>{
const kv = romajiParse(s, fl[0], fl[1]);
if(kv && out.indexOf(kv) < 0) out.push(kv);
});
return out;
}
function imgCandidates(work, sz){
const attempts = [];
const push = (u)=>{ if(u && !attempts.some(a=> a.u === u)) attempts.push({ t:'url', u }); };
/* v7.537: short ladder. The old one queued w1200 and the
   drive-thumbnail redirect behind every thumb; on any error
   the card walked them one by one (the redirect is known to
   fail in the home-screen app), so a bad image stayed in
   "loading" through three doomed fetches. Sized lh3 direct,
   then the stored URL resized, then one retry. */
const lhSized = directThumbUrl(work, sz || 1200);
push(lhSized);
let primaryUrl = '';
if(work && work.img && work.img.url){
primaryUrl = sizedThumbUrl(String(work.img.url), sz || 1200);
push(primaryUrl);
}
const primary = lhSized || primaryUrl;
if(primary) push(primary + (primary.indexOf('?') >= 0? '&': '?') + 'retry=1');
return attempts;
}
function keyWork(key, caption, plItem){
  const k = String(key || '');
  const w = /^https?:\/\//.test(k)? { img: { url: k }, caption: caption || '' }: { img: { url: 'https://lh3.googleusercontent.com/d/' + k + '=w1200', fileId: k }, caption: caption || '' };
  if(plItem && plItem.code) w.plItem = plItem;
  return w;
}

function hydrateImg(span, work){
  if(!span || span._hydrated) return;
  span._hydrated = true;
  if(span.id) delete imgWorkRegistry[span.id];
  const cands = imgCandidates(work, +(span.dataset.size || 0) || 0).filter(c=> c.t === 'url');
  let img = span.querySelector('img');
  if(!cands.length){ span.innerHTML = noPhotoHTML(); return; }
  if(!img){ img = document.createElement('img'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; span.insertBefore(img, span.firstChild); }
  if((+(span.dataset.size || 0)) >= 800) img.fetchPriority = 'high';
  else { try{ img.fetchPriority = (span.getBoundingClientRect().top > window.innerHeight)? 'low': 'auto'; }catch(e){} }
  let i = Math.max(0, cands.findIndex(c=> c.u === (img.getAttribute('src') || img.dataset.src)));
  const settle = ()=>{ const l = span.querySelector('.imgload'); if(l) l.remove(); img.classList.add('imgok'); };
  img.onload = settle;
  img.onerror = ()=>{ i++; if(i < cands.length){ img.src = cands[i].u; } else { span.innerHTML = noPhotoHTML(); } };
  if(img.complete && img.naturalWidth > 0) settle();
  else if(!img.getAttribute('src')) img.src = cands[0].u;
}

const ZUKAN_BASE = 'https://absol-lab.github.io/zukan/artists/';
function guideEnsure(){
  if(guideData || guideError || guideLoading) return;
  guideLoading = true;
  fetch(ZUKAN_BASE + 'production.json', { cache: 'no-cache' })
    .then(r=>{ if(!r.ok) throw new Error('production.json'); return r.json(); })
    .then(j=>{ guideLoading = false; guideRetryN = 0; if(guideRetryTimer){ clearTimeout(guideRetryTimer); guideRetryTimer = null; } guideData = j; guideLinkIdx = null; if(typeof actressPrivateMerge === 'function') actressPrivateMerge();
      if(currentView === 'charm' && charmTab !== 'humor') renderHumor(); })
    .catch(()=>{ guideLoading = false; guideError = true;
      if(currentView === 'charm' && charmTab !== 'humor') renderHumor();
      if(guideRetryN < 5 && !guideRetryTimer){ const delays = [3000, 8000, 20000, 45000, 90000]; const d = delays[Math.min(guideRetryN, delays.length - 1)]; guideRetryN++; guideRetryTimer = setTimeout(()=>{ guideRetryTimer = null; if(!guideData){ guideError = false; guideEnsure(); } }, d); } });
}

function toast(msg, ms){
  const t = $('charmtoast'); if(!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._tm); toast._tm = setTimeout(()=>{ t.classList.remove('show'); }, ms || 2600);
}
function sheetLockSync(){
  const s = $('modelsheet');
  document.body.style.overflow = (s && !s.classList.contains('hidden'))? 'hidden': '';
}
let cvPlItem = null;
function openViewer(ws, idx, artistId){
  const w = (ws || [])[idx || 0]; if(!w) return;
  const cands = imgCandidates(w, 1600).filter(c=> c.t === 'url');
  const ov = $('charmviewer'); if(!ov || !cands.length) return;
  cvPlItem = (w.plItem && w.plItem.code)? w.plItem: null;
  ov.classList.toggle('haspl', !!cvPlItem);
  ov.innerHTML = '<button class="cvclose" onclick="closeCharmViewer()" aria-label="閉じる">×</button>'
    + '<img src="' + escA(cands[0].u) + '" alt="">'
    + (w.caption? '<div class="cvcap">' + esc(w.caption) + '</div>': '')
    + (cvPlItem? '<div class="cvplrow"><button class="cvplbtn" onclick="toggleCvPlPanel()">プレイリストに追加</button></div><div class="cvplpanel" id="cvplpanel" style="display:none"></div>': '');
  ov.onclick = (e)=>{
    if(e.target.closest('.cvplbtn') || e.target.closest('.cvclose')) return;
    const panel = $('cvplpanel');
    if(panel && panel.style.display !== 'none'){
      if(e.target.closest('.cvplitem') || e.target.closest('.cvplplus') || e.target.closest('.cvplnew')) return;
      panel.style.display = 'none'; return;
    }
    if(e.target === ov || e.target.closest('.cvcap') || e.target.closest('.cvplrow')) closeCharmViewer();
  };
  ov.classList.remove('hidden');
}
function toggleCvPlPanel(){
  const p = $('cvplpanel'); if(!p) return;
  if(p.style.display !== 'none'){ p.style.display = 'none'; return; }
  buildCvPlPanel();
  p.style.display = '';
}
function buildCvPlPanel(){
  const p = $('cvplpanel'); if(!p || !cvPlItem) return;
  const pls = actressPlaylistsAll();
  p.innerHTML = pls.map((pl, i)=>{
    const eff = actressPlaylistEffective(pl);
    const on = eff.items.some(it=> it.code === cvPlItem.code);
    return '<div class="cvplitem"><input type="checkbox"' + (on? ' checked': '') + ' onchange="cvPlToggleIdx(' + i + ', this.checked)"><span class="cvplname" onclick="cvPlRenameStart(' + i + ', this)">' + esc(pl.disp || pl.name) + '</span><span class="cvplcount">' + eff.items.length + '件</span></div>';
  }).join('')
    + '<div class="cvplplus" id="cvplplus"><button onclick="cvPlShowNew()" aria-label="新しいプレイリストを作る">＋</button></div>'
    + '<div class="cvplnew" id="cvplnew" style="display:none"><input id="cvplnewname" type="text" placeholder="新しいプレイリスト名" maxlength="30" onkeydown="if(event.key===\'Enter\') cvPlCreate()"><button onclick="cvPlCreate()">作成</button></div>';
}
function cvPlToggleIdx(i, checked){
  const pls = actressPlaylistsAll();
  const pl = pls[i]; if(!pl || !cvPlItem) return;
  const code = cvPlItem.code, name = pl.name;
  const add = plAddGet(); const list = add[name] || [];
  const mv = plMoveGet(); const e = mv[name] = mv[name] || { promoted: [], demoted: [], deleted: [] };
  if(checked){
    if(!list.some(x=> x.code === code)) list.push({ code: code, title: cvPlItem.title || '', img: cvPlItem.img || '', url: cvPlItem.url || '' });
    add[name] = list;
    e.demoted = e.demoted.filter(c=> c !== code);
    e.deleted = e.deleted.filter(c=> c !== code);
  } else {
    add[name] = list.filter(x=> x.code !== code);
    e.promoted = e.promoted.filter(c=> c !== code);
    if(e.demoted.indexOf(code) < 0) e.demoted.push(code);
  }
  plAddSave(add); plMoveSave(mv);
  buildCvPlPanel();
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function cvPlShowNew(){
  const plus = $('cvplplus'), form = $('cvplnew'), inp = $('cvplnewname');
  if(plus) plus.style.display = 'none';
  if(form) form.style.display = '';
  if(inp) inp.focus();
}
function cvPlCreate(){
  const inp = $('cvplnewname'); if(!inp) return;
  const name = inp.value.trim(); if(!name) return;
  let idx = actressPlaylistsAll().findIndex(pl=> pl.name === name || (pl.disp || pl.name) === name);
  if(idx < 0){
    const st = plNewGet(); st.push({ name: name }); plNewSave(st);
    idx = actressPlaylistsAll().length - 1;
  }
  cvPlToggleIdx(idx, true);
}
function cvPlRenameStart(i, span){
  const pls = actressPlaylistsAll(); const pl = pls[i]; if(!pl || !span) return;
  const cur = pl.disp || pl.name;
  span.innerHTML = '<input type="text" maxlength="30" value="' + escA(cur) + '">';
  const inp = span.querySelector('input'); if(!inp) return;
  inp.focus(); inp.select();
  let done = false;
  const commit = (save)=>{
    if(done) return; done = true;
    const name = inp.value.trim();
    if(save && name && name !== cur){
      if(actressPlaylistsAll().some((p, j)=> j !== i && (p.disp || p.name) === name)){ toast('その名前はすでに使われてる'); }
      else { const ren = plRenameGet(); ren[pl.name] = name; plRenameSave(ren); }
    }
    buildCvPlPanel();
    const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
  };
  inp.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') commit(true); else if(e.key === 'Escape') commit(false); });
  inp.addEventListener('blur', ()=> commit(true));
}
function closeCharmViewer(){ const ov = $('charmviewer'); if(ov){ ov.classList.add('hidden'); ov.innerHTML = ''; } }
function figOpenDetail(ds, id){ /* 図鑑へは飛ばない（2026-12-10 本人指示） */ }
function bizFigResolve(artistName, workSub, drawing){ return null; }
function dispName(a){ return a? String(a.name || ''): ''; }

const LS_REQ_OUTBOX = 'zukan.requests.outbox';
const LS_REQ_CACHE = 'zukan.requests.cache';
let REQOUT_MEM = null, REQOUT_SRC = null, REQCACHE_MEM = null, REQCACHE_SRC = null, _reqFlushP = null, _reqFlushAgain = false;
function reqOutbox(){
  const raw = storeGet(LS_REQ_OUTBOX);
  if(REQOUT_MEM && REQOUT_SRC === raw) return REQOUT_MEM;
  let a = null; try{ a = JSON.parse(raw || '[]'); }catch(e){}
  REQOUT_MEM = Array.isArray(a)? a: []; REQOUT_SRC = raw;
  return REQOUT_MEM;
}
function reqSaveOutbox(a){ REQOUT_MEM = a; const s = JSON.stringify(a); REQOUT_SRC = s; storeSet(LS_REQ_OUTBOX, s); }
function reqCache(){
  const raw = storeGet(LS_REQ_CACHE);
  if(REQCACHE_MEM && REQCACHE_SRC === raw) return REQCACHE_MEM;
  let d = null; try{ d = JSON.parse(raw || 'null'); }catch(e){}
  REQCACHE_MEM = (d && Array.isArray(d.requests))? d: { requests: [] }; REQCACHE_SRC = raw;
  return REQCACHE_MEM;
}
function reqAllItems(){
  const remote = reqCache().requests || [];
  const ids = {}; remote.forEach(r=>{ ids[r.id] = 1; });
  const local = reqOutbox().filter(r=> !ids[r.id]).map(r=> Object.assign({}, r, { _local: true }));
  return remote.concat(local).sort((a, b)=> String(b.requested_at || '').localeCompare(String(a.requested_at || '')));
}
async function flushArtistRequests(){
  if(_reqFlushP){ _reqFlushAgain = true; return _reqFlushP; }
  _reqFlushP = (async()=>{
    do{ _reqFlushAgain = false;
      try{
        if(!relayReady()) break;
        const got = await relayCall('get', 'zukan-requests.json');
        const data = JSON.parse(got.content);
        if(!data || !Array.isArray(data.requests)) break;
        const ids = {}; data.requests.forEach(r=>{ ids[r.id] = 1; });
        let changed = false;
        reqOutbox().forEach(r=>{ if(!ids[r.id]){ data.requests.push(r); changed = true; } });
        if(changed){
          data.updatedAt = new Date().toISOString();
          await relayCall('put', 'zukan-requests.json', JSON.stringify(data));
        }
        REQCACHE_MEM = data; const cs = JSON.stringify(data); REQCACHE_SRC = cs; storeSet(LS_REQ_CACHE, cs);
        const landed = {}; data.requests.forEach(r=>{ landed[r.id] = 1; });
        reqSaveOutbox(reqOutbox().filter(r=> !landed[r.id]));
      }catch(e){}
    }while(_reqFlushAgain);
  })();
  try{ await _reqFlushP; }catch(e){}
  _reqFlushP = null;
}

document.addEventListener('click', function(e){
  if(currentView !== 'charm') return;
  const t = e.target.closest && e.target.closest('[data-gterm]');
  if(t){
    const ent = guideGlossary().find(x=> x.term === t.dataset.gterm);
    if(ent) sheetInfo(ent.term + (ent.reading? '（' + ent.reading + '）': ''), ent.def || ent.short || '');
    return;
  }
  const c = e.target.closest && e.target.closest('[data-gchap]');
  if(c){
    const ch = charmChapterById(c.dataset.gchap);
    if(ch){ const sec = CHARM_SECTIONS.find(s=> charmChapterById('guide-ch-' + s.key) === ch); if(sec){ setCharmTab(sec.key); return; } }
  }
});

function openHumorArtist(id){
  /* v5.82.215: the artist-page ユーモア tab is abolished (his
     call, 2026-12-05) — callers (charm quote cards) now simply
     open the artist page, landing on 作品 as usual. */
  /* 図鑑へは飛ばない（2026-12-10 本人指示「図鑑に飛ぶやつは一旦やらなくていいよ」） */
}
/* v5.82.31: the 人間的魅力 page carries a pill tab bar under its
   heading (his call, 2026-11-26: 「上にユーモアタブ作って。今後
   増えてく予定」). Sections are data-driven: a tab renders ONLY
   when its section has material — today that is ユーモア alone, so
   one pill shows. A future section of human appeal slots in as a
   new CHARM_SECTIONS entry with its own hasData/render; nothing
   renders for sections without data (no placeholder tabs). */
/* v5.82.33: the page becomes two-layer (his calls via Social Labo,
   2026-11-26 19:44–19:45). Layer 1 is DATA: the cross-artist
   humour cards. Layer 2 is READING: his own material, moved OUT
   of the production guide — the 「社会性」 and 「セルフプロデュース」
   chapters now live in production.json's charmChapters (removed
   from chapters + GUIDE_TAX in the same ship; the guide no longer
   carries them). Integrations: セルフプロデュース 二「切れ味と
   ユーモア」 renders inside the ユーモア tab above the artist
   cards; 六「オーラは揃えるもの」 IS the オーラを稼ぐ tab; the
   セルフプロデュース tab keeps slim cross-reference rows where
   those two sections sat. ロールモデル is static editorial cards
   (CHARM_MODELS below). Reading sections reuse the guide's own
   section renderer (guideSectionBodyHTML), so figures, cases and
   term links behave exactly as they did in the guide. */
let charmTab = 'status';
function charmChapterById(id){ return (guideData && Array.isArray(guideData.charmChapters))? (guideData.charmChapters.find(c=> c.id === id) || null): null; }
function charmSecByHead(ch, frag){ return (ch && Array.isArray(ch.sections))? (ch.sections.find(s=> String(s.h || '').includes(frag)) || null): null; }
function charmLoadingHTML(){
  if(guideError) return '<div class="empty" style="margin-top:26px">読み込めませんでした。<br><button class="txtbtn" style="margin-top:10px" onclick="charmRetry()">再試行</button></div>';
  guideEnsure();
  return '<div class="empty" style="margin-top:26px">読み込み中…</div>';
}
function charmRetry(){ guideRetryN = 0; if(guideRetryTimer){ clearTimeout(guideRetryTimer); guideRetryTimer = null; } guideError = false; guideEnsure(); renderHumor(); }
function charmSecHTML(sec){ return (sec.h? '<h3 class="subhead">' + esc(sec.h) + '</h3>': '') + guideSectionBodyHTML(sec); }
/* v5.82.36: the reading chapters no longer stack every section
   into one long scrolling wall (his verdict, 2026-11-26: 「文章が
   羅列してる状態で極めて見にくい」). They use the guide's own
   true section tabs — a .gsecrow/.gsec pill row with one section
   at a time, swapped in place (the production guide's chapters
   work exactly this way: guideSetSection + guideSecSel). The
   reader sees the section map first, then one bounded section.
   Selection persists per tab for the session, like guideSecSel
   persists per chapter. Pill labels are the full section
   headings — they are short, and the row scrolls sideways
   rather than cutting a label mid-word. */
let charmSecSel = {};
let charmSecBuilders = {};
function charmSecLabel(h){ const t=String(h || ''); return t.indexOf('素材——')===0? t.replace('素材——','素材・'): t.split('——')[0]; }
/* v7.587 (2027-01-02 21:27 「前提とかのタブを右下に新しく…の
   透けたボタン作ってそこの中に移して欲しい」): meta chapters
   (前提 / 結論 / 条件系) leave the chapter pill row, which keeps
   only the main chapters. They live behind a translucent round
   「…」 button floating at the bottom right; tapping it opens a
   bottom sheet listing them, and picking one opens that chapter
   in place. Prev/next walks the main chapters, or the meta
   chapters while one of those is open (with a way back to the
   main text), so the reading order never strands the reader. */
const CHARM_META_LABELS = { '前提':1, '結論':1, '壊れる条件・残る条件':1, '壊れた条件・残った条件':1, '壊れる型':1 };
function charmIsMetaSec(it){ return !!(it && CHARM_META_LABELS[it.label]); }
function charmSecIndices(items, meta){
  const out = [];
  items.forEach((it, i)=>{ if(charmIsMetaSec(it) === meta) out.push(i); });
  return out;
}
function charmSecNavHTML(tabKey, sel, items){
  const meta = charmIsMetaSec(items[sel]);
  const seq = charmSecIndices(items, meta);
  const pos = seq.indexOf(sel);
  if(pos < 0) return '';
  if(!meta && seq.length < 2) return '';
  const mainFirst = charmSecIndices(items, false)[0];
  const prevI = pos > 0? seq[pos - 1]: null;
  const nextI = pos < seq.length - 1? seq[pos + 1]: null;
  const prev = prevI != null
    ? '<button class="charmsecnavbtn" onclick="charmSetSec(\'' + tabKey + '\',' + prevI + ',true)">‹ 前の章</button>'
    : (meta && mainFirst != null
      ? '<button class="charmsecnavbtn" onclick="charmSetSec(\'' + tabKey + '\',' + mainFirst + ',true)">‹ 本編へ</button>'
      : '<span></span>');
  const next = nextI != null
    ? '<button class="charmsecnavbtn" onclick="charmSetSec(\'' + tabKey + '\',' + nextI + ',true)">次の章 ›</button>'
    : '<span></span>';
  const prog = meta? esc(items[sel].label) : (pos + 1) + ' / ' + seq.length + '章';
  return '<div class="charmsecnav">' + prev + '<span class="charmsecprog">' + prog + '</span>' + next + '</div>';
}
function charmMetaFabHTML(tabKey, items, sel){
  if(!charmSecIndices(items, true).length || !charmSecIndices(items, false).length) return '';
  return '<button class="charmmetafab' + (charmIsMetaSec(items[sel])? ' on': '') + '" aria-label="前提などの章" onclick="charmOpenMetaSheet(\'' + tabKey + '\')">…</button>';
}
function charmOpenMetaSheet(tabKey){
  const items = charmSecBuilders[tabKey];
  if(!items || typeof openSheet !== 'function') return;
  const sel = charmSecSel[tabKey];
  const rows = charmSecIndices(items, true).map(i=>
    '<button class="charmmetaitem' + (i === sel? ' on': '') + '" onclick="charmPickMeta(\'' + tabKey + '\',' + i + ')">'
    + esc(items[i].full || items[i].label) + '<span class="charmmetago">›</span></button>').join('');
  openSheet('<h3>前提などの章</h3><div class="charmmetalist">' + rows + '</div>');
}
function charmPickMeta(tabKey, i){
  if(typeof closeSheet === 'function') closeSheet();
  charmSetSec(tabKey, i, true);
}
function charmSubNavHTML(tabKey, items){
  charmSecBuilders[tabKey] = items;
  const mainIdx = charmSecIndices(items, false);
  const metaIdx = charmSecIndices(items, true);
  const split = mainIdx.length && metaIdx.length;
  let sel = charmSecSel[tabKey];
  if(sel == null || sel >= items.length || sel < 0) sel = split? mainIdx[0]: 0;
  charmSecSel[tabKey] = sel;
  const pillIdx = split? mainIdx: items.map((it, i)=> i);
  let h = '<div class="gsecrow charmsecrow">' + pillIdx.map(i=> '<button class="gsec' + (i === sel? ' on': '') + '" data-csec="' + i + '" onclick="charmSetSec(\'' + tabKey + '\',' + i + ')">' + esc(items[i].label) + '</button>').join('') + '</div>';
  h += '<div id="charmsecbody"' + (split? ' class="charmhasmeta"': '') + '>' + (items[sel]? items[sel].build(): '') + charmSecNavHTML(tabKey, sel, items) + '</div>';
  h += charmMetaFabHTML(tabKey, items, sel);
  return h;
}
function charmSetSec(tabKey, i, toTop){
  const items = charmSecBuilders[tabKey]; if(!items || !items[i]) return;
  charmSecSel[tabKey] = i;
  const row = document.querySelector('#viewHumor .charmsecrow');
  if(row) row.querySelectorAll('.gsec').forEach(b=> b.classList.toggle('on', +b.dataset.csec === i));
  const host = $('charmsecbody');
  if(host){ host.innerHTML = items[i].build() + charmSecNavHTML(tabKey, i, items); wireBizFigs(host); }
  const fab = document.querySelector('#viewHumor .charmmetafab');
  if(fab) fab.classList.toggle('on', charmIsMetaSec(items[i]));
  /* keep the pill row where it is; only nudge when the selected
     pill is actually off-screen (never snap back to the left) */
  const onBtn = document.querySelector('.charmsecrow .gsec.on');
  if(onBtn && row){ const br = row.getBoundingClientRect(), r = onBtn.getBoundingClientRect();
    if(r.left < br.left + 2 || r.right > br.right - 2) row.scrollLeft = Math.max(0, row.scrollLeft + (r.left - br.left) - 12); }
  if(toTop){ const v = $('viewHumor'); if(v) v.scrollIntoView({ block:'start' }); window.scrollTo(0, 0); }
}
function charmChapterNavHTML(ch, tabKey, skip, extraItems){
  let h = '';
  if(ch.lead) h += '<p class="bodytext">' + guideLinkHTML(ch.lead) + '</p>';
  if(ch.leadFigs) h += bizFigsHTML(ch.leadFigs);
  const items = (Array.isArray(ch.sections)? ch.sections: []).map(sec=>{
    const sk = skip && skip.find(x=> x.sec === sec);
    if(sk) return { label: charmSecLabel(sec.h), full: sec.h, build: ()=> '<button class="charmxref" onclick="setCharmTab(\'' + sk.tab + '\')">' + esc(sec.h || '') + '<span class="charmxrefgo">「' + sk.label + '」タブで読む ›</span></button>' };
    return { label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmSecHTML(sec) };
  });
  if(Array.isArray(extraItems)) items.push.apply(items, extraItems);
  if(items.length) h += charmSubNavHTML(tabKey, items);
  return h;
}
const CHARM_SECTIONS = [
  { key:'status', label:'ステータス', hasData: ()=> true, render: renderCharmStatus },
  { key:'dankoe', label:'Dan Koe', hasData: ()=> true, render: renderCharmDanKoe },
  { key:'humor', label:'ユーモア',
    hasData: ()=> true,
    render: renderCharmHumor },
  { key:'wit', label:'ウィット', hasData: ()=> true, render: renderCharmWit },
  { key:'culture', label:'教養', hasData: ()=> true, render: renderCharmCulture },
  { key:'cultivation', label:'教養を身につける', hasData: ()=> true, render: renderCharmCultivation },
  { key:'aura', label:'オーラを稼ぐ', hasData: ()=> true, render: renderCharmAura },
  { key:'sociality', label:'社会性', hasData: ()=> true, render: renderCharmSociality },
  { key:'society', label:'世間との関わり方', hasData: ()=> true, render: renderCharmSociety },
  { key:'artistsocial', label:'芸術家の社交', hasData: ()=> true, render: renderCharmArtistSocial },
  { key:'selfproduce', label:'セルフプロデュース', hasData: ()=> true, render: renderCharmSelfProduce },
  { key:'dignity', label:'威厳と神秘', hasData: ()=> true, render: renderCharmDignity },
  { key:'stature', label:'小物と大物', hasData: ()=> true, render: renderCharmStature },
  { key:'survival', label:'内向型の生存戦略', hasData: ()=> true, render: renderCharmSurvival },
  { key:'tachiba', label:'余計な敵を作らない', hasData: ()=> true, render: renderCharmTachiba },
  { key:'nigemichi', label:'謝りやすい負け方', hasData: ()=> true, render: renderCharmNigemichi },
  { key:'machiavelli', label:'マキャベリ', hasData: ()=> true, render: renderCharmMachiavelli },
  { key:'williamjames', label:'ウィリアム・ジェームズ', hasData: ()=> true, render: renderCharmWilliamJames },
  { key:'himmel', label:'ヒンメル戦法', hasData: ()=> true, render: renderCharmHimmel },
  { key:'neuroplasticity', label:'神経可塑性', hasData: ()=> true, render: renderCharmNeuro },
  { key:'jikan', label:'20代の時間と貯金', hasData: ()=> true, render: renderCharmJikan },
  { key:'tairyoku', label:'体力お化け', hasData: ()=> true, render: renderCharmTairyoku },
  { key:'shitto', label:'三木清・嫉妬', hasData: ()=> true, render: renderCharmShitto },
  { key:'junansei', label:'両方持てる幅', hasData: ()=> true, render: renderCharmJunansei },
  { key:'allure', label:'性的魅力', hasData: ()=> true, render: renderCharmAllure },
  { key:'courtship', label:'女の口説き方', hasData: ()=> true, render: renderCharmCourtship },
  { key:'sex', label:'セックスについて', hasData: ()=> true, render: renderCharmSex },
  { key:'episodes', label:'友達からセフレ実例', hasData: ()=> true, render: renderCharmEpisodes },
  { key:'sextalk', label:'下の方の話題への入り方', hasData: ()=> true, render: renderCharmSextalk },
  { key:'topicbook', label:'話題帳', hasData: ()=> true, render: renderCharmTopicbook },
  { key:'experienced', label:'慣れてる人の構造', hasData: ()=> true, render: renderCharmExperienced },
  { key:'homeinvite', label:'家への誘い方', hasData: ()=> true, render: renderCharmHomeinvite },
  { key:'character', label:'キャラクター', hasData: ()=> true, render: renderCharmCharacter },
  { key:'nerves', label:'緊張', hasData: ()=> true, render: renderCharmNerves },
  { key:'models', label:'ロールモデル', hasData: ()=> true, render: renderCharmModels },
  { key:'capital', label:'変えられない資本', hasData: ()=> true, render: renderCharmCapital },
  { key:'lie', label:'嘘のうまさ', hasData: ()=> true, render: renderCharmLie },
  { key:'diag', label:'診断', hasData: ()=> true, render: renderCharmDiag },
  { key:'problems', label:'抱える問題', hasData: ()=> true, render: renderCharmProblems },
  { key:'mindset', label:'マインドセット', hasData: ()=> true, render: renderCharmMindset }
  ,{ key:'people', label:'人物メモ', hasData: ()=> true, render: renderCharmPeople }
  ,{ key:'actress', label:'Secret', hasData: ()=> true, render: renderCharmActress }
];
let charmPrevTab = 'status';
/* v7.587 (2027-01-02 21:29 「心の型とかの見出しだけ出して、
   押したら中身表示されるようにして」「他のやつ表示してる時は
   他のは閉じてね」): the 秘伝書 top shows genre headings only;
   tapping one opens its item list, and opening one closes the
   others (exclusive accordion). The open genre survives the
   trip into an item and back, so the return scroll restore
   lands where he left. */
let charmHidenOpenGenre = null;
let charmHidenGenreOf = {};
function charmToggleHidenGenre(g){
  charmHidenOpenGenre = charmHidenOpenGenre === g? null: g;
  const y = window.scrollY;
  renderHumor();
  window.scrollTo(0, y);
}
function setCharmTab(k){ if(typeof stCaptureDraft === 'function') stCaptureDraft();
  if(k === 'actress' && charmTab !== 'actress') charmPrevTab = charmTab;
  if(k !== 'actress' && charmTab === 'actress') actressUnlocked = false; /* leaving Secret relocks it */
  if(charmTab === 'hiden' && k !== 'hiden') window._charmHidenScroll = window.scrollY;
  if(k === 'hiden' && charmHidenGenreOf[charmTab]) charmHidenOpenGenre = charmHidenGenreOf[charmTab];
  charmTab = k; renderHumor();
  if(k === 'hiden' && window._charmHidenScroll) window.scrollTo(0, window._charmHidenScroll); else window.scrollTo(0, 0);
}
function actressBack(){ actressUnlocked = false; actressLockPin = ''; setCharmTab(charmPrevTab || 'status'); }
/* v5.82.53: speakers in first-appearance order, for the speaker
   card grid at the head of the ユーモア tab (the card-format rule:
   the group presentation is cards, the quotes stay the hero below). */
let _charmSpkIndex = null;
function charmSpkIndex(){ if(!_charmSpkIndex){ _charmSpkIndex = {}; CHARM_QUOTES.forEach(q=>{ if(!(q.who in _charmSpkIndex)) _charmSpkIndex[q.who] = Object.keys(_charmSpkIndex).length; }); } return _charmSpkIndex; }
let spkMode = storeGet('zukan.spkmode') || 'def'; if(!MODES.includes(spkMode)) spkMode = 'def';
function setSpkMode(m){ spkMode = m; storeSet('zukan.spkmode', m); const y = window.scrollY; renderHumor(); window.scrollTo(0, y); }
function openSpeakerQuotes(si){
  const el = document.querySelector('#viewHumor .quotecard[data-spk="' + si + '"]');
  if(!el) return;
  el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  el.classList.remove('quoteflash'); void el.offsetWidth; el.classList.add('quoteflash');
}
function charmQuoteCardHTML(q){
  const who = '<span class="quotewho">' + esc(q.who) + '</span>';
  return '<div class="quotecard" data-spk="' + charmSpkIndex()[q.who] + '">'
    + '<div class="quoteq">「' + esc(q.q) + '」</div>'
    + (q.orig? '<div class="quoteorig">' + esc(q.orig) + '</div>': '')
    + '<div class="quotemeta">' + who + (q.den? '<span class="quoteden">伝聞</span>': '') + '</div>'
    + (q.scene? '<div class="quotescene">' + esc(q.scene) + '</div>': '')
    + '</div>';
}
function renderCharmHumor(){
  /* v7.547 (2026-12-28 16:40 「ここのユーモアのタブいったん
     中身空っぽにして」「代わりに話術ってのを中に作って
     https://youtu.be/jKRj7Kopllo これいれといて」): the quote
     collection is emptied for now (backup kept outside the public
     repo) and the tab holds one 話術 video. Embed is www.youtube.com
     (not nocookie) with no autoplay, so the in-app YouTube sign-in /
     Premium route keeps working and the first play is his tap. */
  let html = '<h3 class="subhead">話術</h3>';
  html += '<div class="talkvideo"><iframe src="https://www.youtube.com/embed/jKRj7Kopllo?rel=0&playsinline=1" title="話術一本で数百万稼ぐ俺が面白い話し方教えてやるよ" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  html += '<p class="bodytext bizp kaisssrc">出典：<a href="https://www.youtube.com/watch?v=jKRj7Kopllo" target="_blank" rel="noopener">YouTube「話術一本で数百万稼ぐ俺が面白い話し方教えてやるよ」</a> ↗。タイトルの実績の主張は未検証。</p>';
  return { html, wiring: [] };
}

/* v7.547 (2026-12-28 16:39 「秘伝書に登録して出荷して」
   「全部入れていいよ」): 内向型の生存戦略55個を秘伝書「人との
   関わり」へ。要約形＋出典リンクで、写真は公開側に置かない。 */
const CHARM_SURVIVAL = [
  ['人間関係（1〜12）', [
    '会う人数は3人まで。4人を超えると会話が早い者勝ちになる',
    '飲み会は「1次会で帰ります」と先に言っておく',
    '集まりには早めに着く。人が少ないうちなら1対1で話せる',
    '誘いの返事は翌日にする',
    '会う店は自分から提案する。落ち着ける店を3軒知っておく',
    '雑談のネタではなく質問を3つ用意する',
    '前に会ったときの会話をメモしておく',
    '年に1回しか会わない友人を疎遠だと思わない',
    '大人数の場で話せなかった相手には、翌日に1通だけ連絡する',
    '愚痴を聞く時間に上限を決める。30分を過ぎたら付き合い残業',
    '会話の沈黙を自分のせいにしない。責任は半分',
    '苦手な人とは、嫌いになる前に会う回数を減らす'
  ]],
  ['仕事（13〜24）', [
    '会議の議題は事前にもらい、意見を1つ書いてから出席する',
    '会議では最初の5分で1回発言しておく',
    '「確認して明日お返事します」を口ぐせにする',
    '言えなかった意見は当日中にメールで送る',
    '込み入った用件は電話より文章で伝える',
    '成果は数字と日付で記録する。記録に代弁してもらう',
    '目立つ役より「いないと困る役」をねらう',
    '議事録係に手を挙げる',
    '打ち合わせを連続で入れない。間に30分空ける',
    '1人で昼食をとる日を決めておく',
    '頼みごとは早めに文章で送る',
    '得意な仕事を1つだけ周囲に覚えてもらう'
  ]],
  ['疲れと回復（25〜34）', [
    '人と会った翌日の午前は空けておく',
    '疲れ切ってからではなく、疲れる予定の前に休む',
    '自分が何時間で人疲れするか知っておく',
    '外出先で1人になれる場所を見つけておく',
    '1人の時間にSNSを見続けない',
    'イヤホンを持ち歩く。音を減らすだけで残る体力が変わる',
    '通知は基本オフ、返信の時間を1日2回に決める',
    '「楽しかったのに疲れた」を矛盾だと思わない',
    '家族や恋人には元気なうちに説明しておく',
    '眠い日に人生を考えない'
  ]],
  ['思考と学び（35〜44）', [
    '考えごとは紙に書く',
    '反省は1回15分まで。それ以上は自分いじめ',
    '気になった違和感をメモに残す',
    '行きづまったら散歩に出る',
    '流行の本を10冊より、好きな本を3回読む',
    '1つのテーマを3年追いかける',
    'わからないことを、わからないまま抱えておく',
    '本屋には目的を決めずに行く',
    '人に会うのがつらい時期は本の著者に会う',
    '学んだことは誰か1人に説明するつもりで書いてみる'
  ]],
  ['発信とお金（45〜50）', [
    '話すのが苦手なら書く。文章なら3日かけて直せる',
    '顔も本名も出さずに始める',
    '全員に好かれる文章を目指さない。100人いれば十分',
    '欠点だと思っていることをネタにする',
    '人脈づくりの代わりに作品を増やす',
    '生活費の半年分を貯めておく。断れるかどうかは貯金で決まる'
  ]],
  ['考え方（51〜55）', [
    '外向的になろうとしない。必要な場面で2時間だけ演じる',
    '「暗い」と言われたら「落ち着いている」と読みかえる',
    '明るい人と自分を比べない。比べるなら去年の自分',
    '変わる努力の前に、いる場所を変えてみる',
    '1人が好きなことを、誰にも謝らない'
  ]]
];
function renderCharmSurvival(){
  let h = '<h3 class="subhead">内向型の生存戦略55個</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯は「性格を変えるな、消耗を減らして回復を増やせ」。外向型向けのやり方をそのままやると、成果の前に消耗する。場面ごとの小さい型を55個並べたものとして置く。') + '</p>';
  let n = 0;
  CHARM_SURVIVAL.forEach(([head, items])=>{
    h += '<h3 class="subhead">' + esc(head) + '</h3>';
    h += '<div class="survlist">' + items.map(it=>{ n += 1; return '<div class="survrow"><span class="survnum">' + n + '</span><span class="survtext">' + charmRubyHTML(it) + '</span></div>'; }).join('') + '</div>';
  });
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/notetetsugaku/status/2137363951012938032" target="_blank" rel="noopener">内向哲学（@notetetsugaku）2026-12-28</a>／<a href="https://note.com/yumaevo/n/nfe9088376dad" target="_blank" rel="noopener">note「内向型の生存戦略（完全版17000字）」</a> ↗。ここでは要約形で置く。著者の実績の主張は未検証。</p>';
  return { html: h, wiring: [] };
}
/* v7.553 (2026-12-29 12:07 「マキャベリの出番だ。登録しといて」):
   @paramuhendsili のトルコ語スレッド「マキャベリの富の哲学」10項目を
   要約形＋出典リンクで秘伝書「心の型」へ。マキャベリ本人の
   言葉として紹介されているが現代の解釈であり、引用の真偽は未検証と
   明記する。肖像は古い絵画（投稿写真の縮小版）。 */
const CHARM_MACHIAVELLI = [
  ['正義への執着を捨てる','世界は「値するから」報いるとは限らない。返ってくるのは、生んだ価値、時機を捉えた一手、技量、役立ち方、影響の大きさに対してだ。投稿者はこう言う。貧しい者は不公平を嘆き、成功する者は規則を読んで動く、と。'],
  ['力の近くにいる','金は偶然には回らない。資本は会社の所有者、投資家、大口の客、決定権を持つ者へ流れる。金が誰の手を渡るかを見つけ、その人たちに価値を提供する。'],
  ['自分の力に頼る','マキャベリは、支配者が他人の軍に頼るなと言った。金も同じで、雇用主・客・収入源・技能のどれか一つにぶら下がらない。一つの決定で全部崩れるなら、主導権は自分にない。'],
  ['仕組みを持つ側になる','働く者は仕事の分だけ得て、仕組みを作る者は同じ仕事から繰り返し得る。読者・客・強い関係を作り、機会を探す側ではなく、機会を配る側になる。'],
  ['利害を同じ向きに揃える','人はこれを忠誠と呼ぶ。だが多くの場合、利害が同じ向きにあるだけだ。相手に儲け、時間の節約、危険の減少、新しい客をもたらす。感情は変わる。共通の利害は、関係を長持ちさせることが多い。'],
  ['見え方を管理する','評判は、人が君をどう思うかだけの話ではない。協力、売上、機会、信頼に直接効く。信頼される者は機会を得やすく、信頼を失った者は、新しい関係のたびに信頼を証明し直すことになる。'],
  ['寛大であれ、お人好しであるな','人に価値を与え、得たものを分かち合う。だが境界と規則を決め、危険からは自分を守る。誰もが自分の利害で動く。善意だけでは足りず、残るのは規則と仕組みだ。'],
  ['全員に好かれようとするな','大事なのは、客に信頼され、仕事相手に尊敬され、一緒に働きたいと思われること。好かれるのは感情の問題で、欠かせない存在であることは強みになる。ただし憎まれてはならない。'],
  ['運を戦略に変える','運にも取り分はある。市場は変わり、機会は消え、人は予想外の決定をする。運に頼る者は条件が変わると窮地に立つ。選択肢を増やし、知識と関係と資産を積み、悪い時に備える。'],
  ['ゲームに残る','多くの人は、早く勝とうとして負ける。借りすぎ、相手を間違えて信じ、使いすぎ、慌てて動く。まず生き残ること。富は、ゲームの外に出ずに長く判断を続けられた者に積もる。']
];
function renderCharmMachiavelli(){
  let h = '<h3 class="subhead">マキャベリ風・富の10則（現代の解釈）</h3>';
  h += '<div class="machiph"><img src="data:image/jpeg;base64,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OhjjMaIFXpxXR3N6r7dzVhavKPLO0+1clWV2dGHlNv3jitT09JFYbQf615B4804Q3A2AAdef1r2PUroIrAn2+leV+PGFxGJdw3K2B6murASaqLsd2JhenqeY3EbIxBFQHPTNXrxg20gYqiwr6iDuj5asrSGYINdv4QuRNp/lZG6NyAPbqP61xGfaul8FSlbqePjBUHH41GKjencnDu0rHaxHJ6Y4qQfe5HynrUUb5f5senFSsMYwcA815S3O97CTRq3GB8w7dqo4CyFf1q9ITg46j9KiaMOAxxu/lVkLcrsqkAkY7cUyVFXqMjrUzKRnjr1xUJ5HPSgb2IXwSOKazBemM09hknpimsgAB/lVkEe71GPpTsbvrTgABxg59KkijJ7HFK47ESg55HX2psigdKsMnBwe+KjC8ZPalcdghjwvJOahkGWAPFTgEDrnPSoJQdwPp601uJkbYJIHr3qNl5xUhPsPcinFcJ6e9UBVZDgj064FVpFYE7h3rQ81EjIIJY+oqi7Fn+blj1FVFiIQFB46U1yCcfjTypwfTFV24Ykgj/GtEDEYgLk4Heq7DOefyqwV38L0qEqDyfwqloBD1P8A9amvntUjDnjnNNIOM1omS0RAYPvS52460o5pX+UAenNMRWmJZhg44opZlywOe1FWtjJ7g2RSd+lOcUzsKa2BhSjnHakycAUo4P4UxITg96cBzgUdT0pR14pMpIUcU4LkDmkC7iRnGKlKEAD6UrlIYI+c8VIFx09aQDkjvTienv3qWMkTnkVKqblPsOPeoY8j/PWrAP7vOCPwqJFxDA8tc9KXJZeO1MOSMY/OnRkgc9MVIxyjC5Gcegpqr83TPGak425BxTUXJPP/ANegBApByB1GOalaPaemPp1NOQBm3Z4FRyljLuDEntzSHbW4uODweaTHyg4P1zUowV5OOOc0kce7bgE/youNojwRznn+VOBbaD39akeIDvuJHam8hc8E5+uKLk2EwBjk5POKd0JGMc80gwSBntQD97P1oEiSPpj0FX4SAc5+X1zWcjFgOuatwMDEW9OfrWUkND7N/L1eJ84DNivpfw46tZoWYEgDGfSvmS2USTs2clHUj86+jfDEUrWEIC9EXPPTivLzJfCenhF+7dzroJdrcHAq0knBwAOO9ULezlC/MR09aumBgen6V50W0ZziriJKdjde1QyyfPjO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" alt="ニッコロ・マキャベリの肖像" loading="lazy"></div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('これはマキャベリの言葉ではない。『君主論』の権力の読み方を現代の金儲けに当てはめたX投稿の要約だ。「ブランド」「客」「仕組み」は原典にない。第3・6・8・9項だけ原典に根があり、第7項は原典と逆向きですらある。マキャベリ本人は失職して田舎に引っ込み、力の近くに戻れないまま死んだ。その上で、読み物として置く。芯はこうだ。富は公平さへの期待ではなく、力と利害と仕組みの読みで決まることが多い、とこの投稿は言う。') + '</p>';
  h += '<div class="survlist">' + CHARM_MACHIAVELLI.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('力の近くにいることと、力にぶら下がることは違う。評判を整えることと、全員に好かれようとすることも違う。今は絵と受験が先で、これは合格後の話として読む。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/paramuhendsili/status/2137454755353874885" target="_blank" rel="noopener">@paramuhendsili 2026-12-28</a>／<a href="https://x.com/itualperen/status/2137487191525999098" target="_blank" rel="noopener">引用した投稿</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}
/* v7.557 (2026-12-29 23:13 X投稿を貼付「魅力のどっかについかさて」):
   @valormental のスペイン語スレッド「ウィリアム・ジェームズの方法」
   自己返信16件まで全文取得。要約形＋出典リンクで秘伝書「心の型」へ。
   習慣の格言は『心理学原理』(1890)「習慣」章に根があるが、
   「10日」は投稿側の言い方で、自動化には数か月かかることも明記する。 */
const CHARM_WILLIAMJAMES = [
  ['目標ではなく、行動で書く','「志望校に受かる」ではなく、毎日繰り返せる最小の行動を決める。立派に聞こえるもの、誰かに見せられるものではなく、実際に繰り返すもの。'],
  ['願いではなく、時刻として書く','「もっと描きたい」ではなく「月・水・金、朝7時から30分」のように書く。時刻まで決めるのはジェームズの主張ではなく、現代の付け足しだ。だが行動が変わるのは、決断が要らなくなった時だ、という読みは使える。'],
  ['最初は強く始める','ゆるく始めない。前の晩に全部用意しておく、誰かに知らせる、初回は今日やる。ジェームズの言い方では、できるだけ強い勢いで乗り込むこと。'],
  ['例外を許さないつもりで始める','新しい習慣が根づくまで例外を許すな、とジェームズは警告した。ただし1回欠けても習慣は崩れない、と後の研究は言う。例外は失敗ではなく、翌日に戻る理由だ。この方法の芯は根性ではなく、毎朝の交渉を取り除くこと。'],
  ['不快さは失敗ではない','最初の数日は妙な感じがする。そこで大半がやめる。だが不快さは、習慣が入り込む途中の感覚であって、失敗の印ではない。'],
  ['頭は二つの日常を同時に支えない','やりたいことと迷いが同時にあると、頭には「やれ」と「今日はやめろ」の二つの命令が入る。動き続けるのに、方向へは進まない。話し合いをやめたものだけが、実行される。']
];
function renderCharmWilliamJames(){
  let h = '<h3 class="subhead">ジェームズ風・習慣の方法（現代の解釈）</h3>';
  h += '<div class="machiph"><img src="data:image/jpeg;base64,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" alt="ウィリアム・ジェームズの肖像" loading="lazy"></div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('これはジェームズの方法そのものではない。6項目のうち原典に根があるのは3と4だけで、残りは現代の投稿の付け足しだ。ジェームズは意志を否定しておらず、努力する力を毎日の小さな鍛錬で生かせ、とも言った。引用の正確な形は「教育で大きなことは、神経系を敵ではなく味方にすること。日常の細部を自動化に任せれば、高次の力が本来の仕事に解放される」。自動化すべきは絵そのものではなく、用意・着席・開始のような周辺だ。') + '</p>';
  h += '<div class="survlist">' + CHARM_WILLIAMJAMES.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。「10日やれば変なことが起きる」は投稿側の煽りで、自動化の目安は中央値66日、幅は18日から254日という研究もある。出典は最後に自分のサイトへ誘導する集客アカウントで、学者の言葉ではない。目標は受験校や締切を決めるために要るし、質の点検がなければ悪い癖まで自動化する。使える芯は一つだけ。毎朝の交渉を取り除き、開始を自動にすること。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/valormental/status/2137617126122787258" target="_blank" rel="noopener">@valormental 2026-12-28</a> ↗</p>';
  return { html: h, wiring: [] };
}
/* v7.558 (2026-12-30 00:49 X投稿を貼付):
   @awawa_adhd「ヒンメル戦法」。自己返信なし、写真なし。
   リンク先noteは有料メンバーシップで本文未読のため、投稿と引用3件の
   範囲だけを要約形＋出典リンクで秘伝書「心の型」へ。 */
const CHARM_HIMMEL = [
  ['先延ばしは、自制心の弱さではない','先延ばし癖のある人は自制心が弱いのではなく、誘惑を感じる回数が多いだけだ、という研究があると投稿は言う。問題は意志の量ではなく、誘惑に触れる回数だという主張だ。'],
  ['「○○さんならどうするか」と一回だけ問う','迷った瞬間に、憧れの人ならどうするかと一回だけ問う。『葬送のフリーレン』の勇者ヒンメルならどうするか、という形だ。答えは座るか座らないかの二択で、考えたら即座る。長く考えると空想や比較に化ける。'],
  ['使うのは「始める」判断だけ','その人ならどう描くか、までは借りない。借りるのは机に座るかどうかだけだ。比べるな、借りるだけ。生存戦略の「明るい人と自分を比べない」とも、ここで両立する。'],
  ['自分のヒンメルを一人決める','実在の人でも物語の人でもいい。迷った時に思い浮かぶ顔を一人決めておく。規模の大きすぎる人を選ぶと潰れるので、日常の判断を借りられる人を選ぶ。']
];
function renderCharmHimmel(){
  let h = '<h3 class="subhead">ヒンメル戦法（なりたい人の基準で動く）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('これはADHD向け発信者の主張で、研究の出典は示されていない。リンク先は有料noteへの案内で、本文は読めていない。ジェームズが始める前の設計なら、こちらは迷った瞬間の割り込みだ。') + '</p>';
  h += '<div class="survlist">' + CHARM_HIMMEL.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。「誘惑を感じる回数」の研究と、「問えば集中が上がる」は別の主張で、後者の根拠は投稿者の体験談だけだ。3と4は君向けの当てはめ。試すなら、迷ったら問い、座れた日だけを一週間数える。効かなければ、戦法が合わないだけだ。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/awawa_adhd/status/2137836780191891527" target="_blank" rel="noopener">@awawa_adhd 2026-12-29</a> ↗</p>';
  return { html: h, wiring: [] };
}
/* v7.559 (2026-12-30 07:29 X投稿を貼付「なにこれ」):
   @_tomakarentoma が引用した @corleoneYC の神経可塑性スレッドと
   X記事「Neuroplasticidade: por que voce sempre volta para o mesmo lugar」。
   ポルトガル語原文を読み、要約形＋出典リンクで秘伝書「心の型」へ。
   末尾の書籍販売部分は入れていない。 */
const CHARM_NEURO = [
  ['脳は繰り返しを自動化する','脳はエネルギーを節約するため、繰り返される行動をひとまとめにして自動で回す。良い習慣も悪い習慣も同じ仕組みで固まる。脳が見ているのは善悪ではなく頻度だ。'],
  ['道は通るほど太くなる','神経のつながりは、一緒に使われるほど強くなる。藪の中の道と同じで、最初は鉈が要るが、千回通れば舗装道路になる。疲れた時ほど古い太い道を通る。意志は鉈であって、一日中振り回すものではない。'],
  ['古い道は消えない','新しい習慣を作っても、古い習慣の学習は消えず、上に新しい学習が乗るだけだ。環境が変わる、時間が経つ、昔の報酬に触れる、で古い道は戻ってくる。戻るのは性格の失敗ではなく、予測できる現象だ。'],
  ['頻度が強度に勝つ','毎日20分は、日曜の英雄的な一日より道を作る。悪い日は量を減らしてよい。大事なのは「起きたこと」そのものだ。自動化の目安は平均66日で、1日欠けても崩れない。'],
  ['自分より地形を変える','古い習慣は環境に住んでいる。携帯を寝室の外へ、本を枕の上へ、机に向かう形を先に作る。古い道に小さな障害を、新しい道に小さな近道を置く方が、明日の自分に約束するより安い。'],
  ['崩れた翌日の型を決めておく','崩れることは前提にして、翌日に何をするかを先に書いておく。1回の滑りはデータで、2回続くと古い道が太り始める。翌日に戻れば、新しい道も消えていないので、開拓し直しにはならない。']
];
function renderCharmNeuro(){
  let h = '<h3 class="subhead">神経可塑性（なぜ同じ場所に戻るのか）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('変われないのは性格のせいではない。脳は繰り返したことを自動化し、古い道は消えずに残る。だから崩れるのは予測できることで、責める材料ではない。新しい道を太くし、古い道を通りにくくするのが仕事だ。') + '</p>';
  h += '<div class="survlist">' + CHARM_NEURO.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。研究の引用（ロンドンのタクシー運転手、ジャグリング、平均66日）は実在の研究に根があるが、この記事自体は最後に自分の本を売るための文章だ。売り文句の部分は切り、仕組みの部分だけを残した。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/corleoneYC/status/2130437311183921494" target="_blank" rel="noopener">@corleoneYC 2026-12-08</a> ↗</p>';
  return { html: h, wiring: [] };
}
/* v7.562 (2026-12-31 02:01 X投稿を貼付):
   @sorewakkaru「地頭のいい人が世渡りまで上手い理由 第一位」。
   自己返信なし、写真なし、引用1件（@think_hacking）。
   要約形＋出典リンクで秘伝書「人との関わり」へ。 */
const CHARM_TACHIBA = [
  ['評価されるか、だけ見ない','何をすれば自分が評価されるかだけ考えると、正しいことを言ったはずなのに敵が増える。評価の計算は、自分の得しか見ていないからだ。'],
  ['誰の立場が悪くなるか想像する','その一言、その提案、その正しさで、誰の顔が潰れるか。誰が「自分の仕事が否定された」と感じるか。そこまで想像できると、言い方と順番を変えられる。内容は変えなくていい。'],
  ['物事を立体的に捉える','引用先の主張も同じ向きだ。引用先は、頭の回転の速さではなく、物事を奥行きのあるものとして捉える癖だという。目の前の出来事だけでなく、まだ起きていないことまで見える。'],
  ['余計な敵を作らずに進める','敵を作らないのは、媚びることではない。全員に好かれようとすることでもない。勝たなくていい場面で勝たない、潰さなくていい立場を潰さない、というだけだ。ただし理不尽な相手の立場まで守る話ではない。線の引き方は「謝りやすい負け方」の5。'],
  ['立場を読みすぎて萎縮しない','逆の罠もある。誰かの立場が悪くなるかばかり考えると、何も言えなくなる。読むのは言い方と順番を決めるためで、言うかどうかを決めるためではない。']
];
function renderCharmTachiba(){
  let h = '<h3 class="subhead">余計な敵を作らない（誰の立場が悪くなるか）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。何をすれば評価されるかだけでなく、何をすると誰の立場が悪くなるのかまで想像できる人は、余計な敵を作らずに物事を進められる。') + '</p>';
  h += '<div class="survlist">' + CHARM_TACHIBA.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。投稿にあるのは芯の一文と、3の引用先の主張だけ。1・2・4・5は君向けの当てはめで、投稿者の言葉ではない。「第一位」の続きはなく、根拠も示されていない。「謝りやすい負け方」と重なるので、整理の時に統合候補。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/sorewakkaru/status/2138197660314329102" target="_blank" rel="noopener">@sorewakkaru 2026-12-30</a>／<a href="https://x.com/think_hacking/status/2138191107276369989" target="_blank" rel="noopener">引用先 @think_hacking</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}
/* v7.563 (2026-12-31 02:02 X投稿を貼付「なかなかいいヒント。
   人間的魅力にとりあえず追加しといて。後で整理する」):
   @sorewakkaru「頭のいい人間が喧嘩するときにすること 第一位」。
   自己返信なし、写真なし、引用1件（@think_hacking）。
   要約形＋出典リンクで秘伝書「人との関わり」へ。
   同アカウント別投稿の「余計な敵を作らない」の隣に置く。 */
const CHARM_NIGEMICHI = [
  ['矛盾を全部並べると、相手は守りに入る','相手の矛盾を全部指摘してしまうと、相手は自分の非を認めることよりも、自尊心を守ることに必死になる。論点は「何が正しいか」から「自分が潰されるかどうか」にすり替わり、謝る余地が消える。'],
  ['謝りやすい程度の負け方をさせる','勝ち切るのではなく、相手が謝れる大きさの負けを用意する。逃げ道を残すと、相手は士気を落として降りられる。完全包囲は、窮鼠猫を噛むで反撃を強くするだけだ。'],
  ['正しくても、言わない知性','引用先の主張も同じ向きだ。正しいけど言ってはいけないことを言わずにいられるか。正論を振りかざす人は、相手のためと言いながら、自分が正しいことを証明したいだけのことがある。知性は、正しさを見せびらかしたい欲望に勝てることだという。'],
  ['目的は勝つことではなく、終わらせること','喧嘩の目的を「相手を言い負かす」から「関係と用事を前に進める」に置き直す。指摘は一番効く一つに絞り、残りは言わない。言わなかった矛盾は、負けではなく手札を残しただけだ。'],
  ['ただし、線は引く','逃げ道を用意するのは、媚びることでも、理不尽を飲むことでもない。安全や約束や大事な事実が関わる場面では、はっきり言う。相手の自尊心を守るのは言い方の設計であって、結論を曲げることではない。']
];
function renderCharmNigemichi(){
  let h = '<h3 class="subhead">謝りやすい負け方（逃げ道を残す）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。相手の矛盾を全部指摘すると、相手は非を認めるより自尊心を守ることに必死になる。だから、あえて謝りやすい程度の負け方をさせる。') + '</p>';
  h += '<div class="survlist">' + CHARM_NIGEMICHI.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。「第一位」とあるが続きは投稿されておらず、根拠も示されていない単発の主張だ。3は引用先の主張、4と5は君向けの当てはめ。後で整理する前提で、とりあえず「余計な敵を作らない」の隣に置いた。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/sorewakkaru/status/2137906090662924499" target="_blank" rel="noopener">@sorewakkaru 2026-12-29</a>／<a href="https://x.com/think_hacking/status/2137843818875769286" target="_blank" rel="noopener">引用先 @think_hacking</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}
/* v7.563 (2026-12-31 02:02「この人のポスト他にもいいの探しといて」。並行便と統合):
   @sorewakkaru「人生で一番もったいない貯金 第1位」。
   自己返信なし、写真なし、引用1件（@think_hackingの記事リンク）。
   要約形＋出典リンクで秘伝書「心の型」へ。 */
const CHARM_JIKAN = [
  ['20代でしか買えない時間がある','同世代の作家と並んで描く時間、展示を自分の足で見ること、失敗しても助言される立場。金で後から買い戻せないものが、20代にはある。これは君向けの当てはめだ。'],
  ['目的のない貯金は、時間を替えている','何のためか決まっていない貯金は、今しか買えない時間を老後の金に替えているだけかもしれない。貯めること自体が目的になると、使える頃には買いたいものが変わっている。'],
  ['目的のある貯金は別だ','家賃、入学手続、引っ越し。いつ・何に・いくら要るか決まっている金は、未来の選択肢を残す金だ。これは老後への両替ではない。未来のお金マップに載っている分は、まず確保する。'],
  ['両方に名前と額を付ける','未来のお金マップの分を先に引いて、残りが今の経験に使う枠。枠の中は罪悪感なしで使っていい。枠の外は、名前と額を付けてからでないと使わない。']
];
function renderCharmJikan(){
  let h = '<h3 class="subhead">20代の時間と貯金（使っていい金の線引き）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。人生で一番もったいない貯金は、20代でしか買えない時間を老後の金に替えることだ、とこの投稿は言う。') + '</p>';
  h += '<div class="survlist">' + CHARM_JIKAN.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。投稿は「20代でしか買えない時間を老後の金に替える」の一文だけ。目的のある貯金については投稿は何も言っておらず、2〜4の線引きは私たちが付けたもので、投稿者が言ったことではない。引用先の記事は未読。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/sorewakkaru/status/2103324921388810719" target="_blank" rel="noopener">@sorewakkaru 2026-09-25</a>／<a href="https://x.com/i/article/2102163175697473537" target="_blank" rel="noopener">引用先の記事（未読）</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}
/* v7.565 (2026-12-31 04:03 X投稿を貼付):
   @nanyasann「Muse行き」の写真が指す有枕 @rmkra5 のnote
   「今から『体力お化け』になるには」(2026-12-27)。
   自己返信なし、写真1枚、引用1件。note本文を読み、
   要約形＋出典リンクで秘伝書「心の型」へ。 */
const CHARM_TAIRYOKU = [
  ['まず睡眠7時間を1週間試す','運動より先に睡眠。7時間以上を最低1週間試す所がスタートライン。必要な睡眠量には個人差がある。受験期は起きる時刻を揃える方が効く。試験直前に大きく変えず、できなかった日を負債として数えて責めない。'],
  ['次に食事。欠食しない、減らさない','著者は消費分に少し多めに摂ると言うが、それは運動を始めてからの話。受験期は欠食しない、減らさない程度でいい。記録は負担ならやめていい。'],
  ['運動は3番目。有酸素から','土台が安定してから運動を始める。最初から運動に手を出すと体調を崩して「自分には向いていない」と勘違いしやすい。有酸素はウォーキングでいい。少なくとも2週間は同じ量に留めて、徐々に増やす。焦らない。'],
  ['筋トレは余力ができてから','有酸素に慣れて落ち着いたら筋トレ。著者はBIG3（スクワット・ベンチプレス・デッドリフト）を週1回から週2回へ、1回1時間で十分だと言う。フォームを習うのが先で、痛みが出たら止める。具体策は受験が終わってから別途決める。'],
  ['順番が本体だ','睡眠→食事→有酸素→筋トレ。受験期は睡眠と食事まで。普段歩いている分はそのままで、新しい運動を足さないだけ。運動を始めるのは受験が全部終わってからで遅くない。']
];
function renderCharmTairyoku(){
  let h = '<h3 class="subhead">体力お化け（睡眠→食事→運動の順）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。体力お化けとは「最大体力が大きい」と「回復が早い」の両方。作る順番は運動からではなく、睡眠、食事、それから運動だ。著者本人の経験談で、想定は運動経験のない30代。受験期の君は1と2だけ読めばいい。3と4は受験後の地図だ。') + '</p>';
  h += '<div class="survlist">' + CHARM_TAIRYOKU.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。1〜4は著者の要約、冒頭の受験期向け一文と5は私たちの当てはめ。根拠の研究は示されておらず、段階を進める基準も示されていない。食事の細かい数字は個人差が大きいので省いた。持続する不眠、強い眠気、食事が摂れない状態があれば、この型より受診が先だ。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://note.com/rmkra5/n/n6a2fee292346" target="_blank" rel="noopener">有枕「今から『体力お化け』になるには」note 2026-12-27</a>／紹介投稿 <a href="https://x.com/nanyasann/status/2138278798986813745" target="_blank" rel="noopener">@nanyasann 2026-12-30</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}

/* v7.566 (2026-12-31 04:07 X投稿を貼付):
   @hasegawafusao2 が三木清『人生論ノート』「嫉妬について」
   （青空文庫で無料）を紹介した自己返信3件＋引用2件。
   原文を読み、要約形＋出典リンクで秘伝書「心の型」へ。
   envy/jealous の整理は投稿者の紹介で三木の言葉ではなく、
   英語の通常の使い分けともずれるため、事実として書かない。 */
const CHARM_SHITTO = [
  ['嫉妬は近い相手に起きる','三木清は言う。嫉妬は自分より高い所にいる者へ起きるが、その差が絶対的ではなく「自分もああなれる」と思えることが要る。全く異質な相手には起きない。遠い世界の成功に何も感じないのに、近い同世代の合格や評価に刺さるのは、そのためだ。'],
  ['向きは上ではなく平均へ','嫉妬は相手の位置まで自分を高めるのではなく、相手を自分の位置まで低めようとする、と三木は言う。対象は個性ではなく量で測れるもの——順位、数字、成功。幸福は各人のものだが、成功は量で比べられるので嫉妬を呼びやすい。'],
  ['道徳の顔をして来る','投稿者の指摘。嫉妬は道徳の言葉の形を取ることがあり、自分が不幸になっても相手を道連れにしようとする所まで行くと恐ろしい。だから「正義の話か、嫉妬の話か、両方か」と分けて見る。本物の不公平への怒りまで嫉妬にしない。'],
  ['作ることで自信が生まれる','三木の結論。自信は、自分で物を作ることによって生まれる。嫉妬からは何も作られない。人間は物を作ることで自己を作り、個性になる。ただし三木は、合格を目指す競争心や功名心は嫉妬とは別だとも言う。競うこと自体は病気ではない。嫉妬した日が「個性がない」という判定になるわけでもない。'],
  ['ただし個性は万能薬ではない','投稿者は、三木の考えは個人の生き方としては同意しつつ、個性や質の差をすぐ搾取して平均化してしまう資本主義の末期には牧歌的だとも言う。AIで「生産的であること」が難しくなった、とも。ここから当てはめ。だから「作る」は市場で売れる生産性でなくていい。小さくても自分の手で作った物が一つ増えることが、ここで言う作るだ。']
];
function renderCharmShitto(){
  let h = '<h3 class="subhead">三木清・嫉妬（作ることで個性になる）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。嫉妬は近い相手に起き、相手を低めて平均化しようとする。抜け方は、自分で物を作って個性になることだ。受験期の読み方として、合格を目指す競争心は嫉妬とは分けて読むこと。合格作品や他作家を見る勉強は、見る勉強でいい。三木清『人生論ノート』の「嫉妬について」は青空文庫で無料で読める。原文はこのカードよりずっと辛口だ。') + '</p>';
  h += '<div class="survlist">' + CHARM_SHITTO.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。1・2・4の前半は三木清の要約（2の幸福と成功は次章「成功について」から）。3・5の前半は投稿者の指摘と批判。各項目の締めは私たちの当てはめ。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://www.aozora.gr.jp/cards/000218/files/1914_63525.html#midashi10" target="_blank" rel="noopener">三木清『人生論ノート』「嫉妬について」青空文庫</a>／紹介投稿 <a href="https://x.com/hasegawafusao2/status/2138071943098364083" target="_blank" rel="noopener">@hasegawafusao2 2026-12-30</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}

/* v7.567 (2026-12-31 05:06 X投稿を貼付):
   @ainochameleon が引用元 @123firstdream の「相反する性質」
   列挙に、心理的柔軟性・知的謙虚さの枠付けを付けた投稿。
   自己返信なし・写真なし。辛口批評を受け、未熟/成熟の採点と
   性格診断を本文から外し、柔軟性に「踏みとどまる」を戻し、
   八方美人との線引きを具体例で書いた。要約形＋出典リンク。 */
const CHARM_JUNANSEI = [
  ['両面が見える人','品格があるのに堅苦しくない。自信があるのに偉そうじゃない。真面目なのに冗談が通じる。どちらか一方の印象に固定されないから意外性がある、というのが引用元の列挙だ。同時に両方を演じる話ではない。場面ごとに違う面が出せる、という話だ。'],
  ['心理的柔軟性','投稿者は、状況や目的に応じて考え方や振る舞いを切り替えられる能力と説明する。意見は持っているけど間違いを認める。堂々としているけど、知らないことは素直に教わる。ただし、ここに当てはめを足す。柔軟性には、大事なもののために曲げずに踏みとどまることも含まれる。合わせることだけが柔軟なのではない。'],
  ['決めつけが選択肢を奪う','「謝る＝負け」「ふざける＝軽い人間」「知らない＝恥」と決めつけると、その場で必要な振る舞いができなくなる。性格そのものが悪いわけではなく、等式が固まっているだけだ。等式を緩めれば、性格はそのままでも動けるようになる。'],
  ['知的謙虚さ','自分が正しいとは限らないと分かっている姿勢のこと。他人の意見を全部受け入れることではなく、検討できることだ。強い意見を持つこととは両立する。正しさや自分のキャラを守るのに必死でない分、守るものが減って余裕が生まれる。'],
  ['幅は八方美人ではない','ここは私たちの当てはめ。不当な扱いに笑って流す、間違っていないのに謝る、意見を隠して場を収める。これは柔軟性ではなく、自分を小さくすることだ。謝るのは行為についてで、存在を下げることではない。「自分はこういう人間だから」は、変化を避ける言い訳にも、自分の前提を守る境界にもなる。どちらに使っているかで意味が変わる。']
];
function renderCharmJunansei(){
  let h = '<h3 class="subhead">両方持てる幅（心理的柔軟性と知的謙虚さ）</h3>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('芯はこれだ。魅力は一つのキャラに固定されることではなく、場面で出し方を選べる幅。ただし、媚びて合わせることではない。幅の利益は見る側ではなく本人の側にある。選べるから、固まらずに済む。') + '</p>';
  h += '<div class="survlist">' + CHARM_JUNANSEI.map(([head, body], i)=> '<div class="survrow"><span class="survnum">' + (i + 1) + '</span><span class="survtext"><b>' + esc(head) + '</b><br>' + charmRubyHTML(body) + '</span></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">' + charmRubyHTML('正直な注記。両面の列挙は引用元、心理用語の枠付けは投稿者の借用で、研究の出典は示されていない。項目2の後半・3・5は私たちの当てはめ。投稿にあった「未熟／成熟」の採点は、根拠がないため本文から外した。') + '</p>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://x.com/ainochameleon/status/2138217531517329752" target="_blank" rel="noopener">@ainochameleon 2026-12-30</a>／引用元 <a href="https://x.com/123firstdream/status/2137888737447285195" target="_blank" rel="noopener">@123firstdream</a> ↗。要約形。</p>';
  return { html: h, wiring: [] };
}
function renderCharmAura(){
  const sp = charmChapterById('guide-ch-self-produce');
  const sec = charmSecByHead(sp, 'オーラは揃えるもの');
  if(!sec) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmSecHTML(sec), wiring: [] };
}
function renderCharmSociality(){
  const ch = charmChapterById('guide-ch-sociality');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmChapterNavHTML(ch, 'sociality', null), wiring: [] };
}
function renderCharmSociety(){
  const ch = charmChapterById('guide-ch-society');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmChapterNavHTML(ch, 'society', null), wiring: [] };
}
/* v5.82.114: 「芸術家の社交」 tab (his call via Social Labo,
   2026-11-30) — the artists' own social forms as models: Bacon
   (the regular spot, listening/giving side), Warhol (questions),
   Matisse (wildness only inside the work). Data lives in
   production.json charmChapters as guide-ch-artist-social,
   rendered exactly like the 世間との関わり方 chapter. */
function renderCharmArtistSocial(){
  const ch = charmChapterById('guide-ch-artist-social');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmChapterNavHTML(ch, 'artistsocial', null), wiring: [] };
}
/* v5.82.115: 「抱える問題」 tab (his call via Social Labo,
   2026-11-30) — his own 12 problems, each with the breakdown
   reached that night, as a shelf he can look back at instead of
   carrying them all in his head. Sits right after 診断, whose
   results it continues. Data: production.json charmChapters
   guide-ch-problems, same render path as the other chapters. */
function renderCharmProblems(){
  const ch = charmChapterById('guide-ch-problems');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmChapterNavHTML(ch, 'problems', null), wiring: [] };
}
function renderCharmCultivation(){
  const ch = charmChapterById('guide-ch-cultivation');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  return { html: charmChapterNavHTML(ch, 'cultivation', null), wiring: [] };
}
/* v5.82.138: 「マインドセット」 tab (his call via Social Labo,
   2026-12-01) — the premises he acts on, reached in Social Labo:
   決める／自分を守る／見る／振る舞う, 12 items as 型+根拠.
   Data: production.json charmChapters guide-ch-mindset. */
/* v7.541 (2026-12-27 11:06: 「マインドセットかな」):
   海鮮丼 note の節をマインドセットの最後に足す。章データ本体は
   production.json 側なので、ここでは節を1枚だけ差し込む。
   著者の実績主張は未検証なので事実として書かない。 */
function mindsetKaisendonHTML(){
  let h = '<h3 class="subhead">海鮮丼——素材を盛る勝ち筋</h3>';
  h += '<p class="bodytext bizp kaisssrc">出典は下のリンク。著者の実績の主張は未検証なので、ここでは物差しとしてだけ置く。</p>';
  h += '<p class="bodytext bizp">「真面目な凡人は寿司を握ろうとし、狡い強者は海鮮丼を売る」。絵でも同じで、型と理論に神経をすり減らす前に、自分から溢れている素材——毎日描く手、目、集める量、作る速度——を盛る丼を先に決める。量が質を作り、寿司は後から付いてくる。</p>';
  const sushiSvg = '<svg class="kaisart" viewBox="0 0 120 54" aria-hidden="true"><ellipse cx="34" cy="40" rx="26" ry="10" fill="var(--card2)" stroke="var(--line)"/><rect x="12" y="22" width="44" height="14" rx="7" fill="var(--accent)" opacity=".55"/><ellipse cx="86" cy="40" rx="26" ry="10" fill="var(--card2)" stroke="var(--line)"/><rect x="64" y="22" width="44" height="14" rx="7" fill="var(--accent)" opacity=".8"/></svg>';
  const bowlSvg = '<svg class="kaisart" viewBox="0 0 120 54" aria-hidden="true"><path d="M18 24h84c-3 16-18 26-42 26S21 40 18 24z" fill="var(--card2)" stroke="var(--accent)" stroke-width="2"/><circle cx="38" cy="20" r="10" fill="var(--accent)"/><circle cx="60" cy="14" r="11" fill="var(--accent)" opacity=".7"/><circle cx="82" cy="20" r="10" fill="var(--accent)" opacity=".45"/><circle cx="50" cy="24" r="7" fill="var(--text)" opacity=".35"/><circle cx="72" cy="24" r="7" fill="var(--text)" opacity=".2"/></svg>';
  h += '<div class="kaisfig">'
    + '<div class="kaisgrid">'
    + '<div class="kaiscard"><div class="kaist">寿司</div>' + sushiSvg + '<ul><li>技術勝負</li><li>神経がすり減る</li><li>毎日100%が要る</li></ul></div>'
    + '<div class="kaiscard hot"><div class="kaist">海鮮丼<span class="kaistag">勝ち筋</span></div>' + bowlSvg + '<ul><li>素材を盛れば完成</li><li>大変な日でも出せる</li><li>盛るほど人が集まる</li></ul></div>'
    + '</div>'
    + '<div class="kaisflow"><span>溢れている素材</span><b>↓</b><span>苦痛のない形で擦り続ける</span><b>↓</b><span>量が質を作る</span><b>↓</b><span>寿司も握れる</span></div>'
    + '</div>';
  h += '<p class="bodytext bizp">理論は要らないのではない。量を出す方向を建設的にするためのものだ。勝負の主体は海鮮丼で、寿司はここぞという時に握る。</p>';
  h += '<div class="nrvmemo"><div class="nrvmt">最後の問い</div><div class="nrvml">自分にとっての海鮮丼は何か。簡単に作れる丼はなんだろうか。</div></div>';
  h += '<p class="bodytext bizp kaisssrc">出典：<a href="https://note.com/nutridr/n/ncc2b48ba9a47" target="_blank" rel="noopener">nutridr「真面目な凡人は寿司を握ろうとし、狡い強者は海鮮丼を売る」</a>（2026-12-22）↗</p>';
  return h;
}
function renderCharmMindset(){
  const ch = charmChapterById('guide-ch-mindset');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  const hasKais = (ch.sections || []).some(sec=> String(sec.h || '').includes('海鮮丼'));
  const extra = hasKais? []: [{ label:'素材を盛る', build: mindsetKaisendonHTML }];
  return { html: charmChapterNavHTML(ch, 'mindset', null, extra), wiring: [] };
}
/* v5.82.204 (his call via Social Labo, 2026-12-05): the Dan Koe
   full text leaves the mindset stock and becomes its own tab,
   second in the row, right after ステータス. The text itself is
   unchanged — the same dankoe-fulltext.json the stock reader
   fetched — split at its chapter headings into the charm tabs'
   usual section pills, the full heading kept at the head of
   each section at the top of its chapter.
   Pill labels are shortened from the headings; the headings
   themselves stay whole in the body. */
let dankoeData = null, dankoeLoading = null;
function dankoeEnsure(){
  if(dankoeData || dankoeLoading) return;
  dankoeLoading = fetch('https://absol-lab.github.io/zukan/artists/dankoe-fulltext.json', { cache: 'no-cache' }).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(d=>{ dankoeData = d; if(charmTab === 'dankoe') renderHumor(); })
    .catch(()=>{ dankoeData = { title: '読み込めませんでした', meta: '', blocks: [] }; if(charmTab === 'dankoe') renderHumor(); });
}
const DAN_KOE_LABELS = ['はじめに', 'I 人間になっていない', 'II いたくない', 'III 怖い', 'IV 心のレベル', 'V 知性とは', 'VI 新しい人生へ発進', 'VII ビデオゲームに変えよ'];
/* v7.552 (2026-12-29 12:04 「朗読いらないかな」): narration
   players removed from the screen (Dan Koe + stock reader).
   Audio files themselves are untouched. */
function renderCharmDanKoe(){
  if(!dankoeData){ dankoeEnsure(); return { html: '<div class="empty" style="margin-top:26px">読み込み中…</div>', wiring: [] }; }
  const d = dankoeData;
  let h = '<div class="srtitle">' + esc(d.title) + '</div>';
  if(d.meta) h += '<div class="srmeta">' + esc(d.meta) + '</div>';
  const secs = [{ head: null, blocks: [] }];
  (d.blocks || []).forEach(b=>{
    if(b.t === 'h') secs.push({ head: b.text, blocks: [] });
    else secs[secs.length - 1].blocks.push(b);
  });
  const items = secs.map((s, i)=> ({ label: DAN_KOE_LABELS[i] || charmSecLabel(s.head), build: ()=>{
    let x = '';
    if(s.head) x += '<h3 class="drh">' + esc(s.head) + '</h3>';
    x += s.blocks.map(b=> dkBlockHTML(b)).join('');
    return x;
  } }));
  /* v5.82.206: no separate protocol screen — the answer fields
     are embedded in the chapter-VI text (dkBlockHTML). The head
     button jumps straight to that chapter. */
  const viIdx = secs.findIndex(s=> s.head && s.head.indexOf('VI ') === 0);
  h += '<div style="margin:0 0 12px"><button class="bookread" onclick="charmSetSec(\'dankoe\', ' + (viIdx < 0? items.length - 1: viIdx) + ')">第VI章のプロトコル（問いと回答欄） ›</button></div>';
  h += charmSubNavHTML('dankoe', items);
  return { html: h, wiring: [] };
}
/* The chapter-VI protocol questions carry their answer fields
   inside the reading text itself, directly under each question
   (his call, 2026-12-05 — a separate protocol screen was the
   .204 form; he asked for them embedded in the article). The
   five question blocks are recognised by their opening words;
   every numbered line in them is one question and gets a field.
   Answers live only on this device (zukan.dkAnswers, the same
   on-device manners as the status tab's zukan.st* keys) and are
   never sent anywhere. The part-2 daytime interrupts stay plain
   text — they are reminders, answered by the day itself. */
const DK_Q_BLOCKS = [
  { match: '君がともに生きることを学んだ', ids: ['d1', 'd2', 'd3', 'd4'] },
  { match: '今後5年間、絶対に何も変わらないとしたら', ids: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7'] },
  { match: '実用性は1分間忘れてほしい', ids: ['v1', 'v2', 'v3'] },
  { match: '今日を経て、君が行き詰まってきた理由', ids: ['n1', 'n2', 'n3', 'n4'] },
  { match: '1年のレンズ：', ids: ['g1', 'g2', 'g3'] }
];
function dkAnswers(){ try{ return JSON.parse(storeGet('zukan.dkAnswers') || '{}'); }catch(e){ return {}; } }
function dkSave(el){ const a = dkAnswers(); a[el.dataset.dk] = el.value; storeSet('zukan.dkAnswers', JSON.stringify(a)); }
function dkBlockHTML(b){
  if(b.t === 'q') return '<blockquote class="drquote">' + charmRubyHTML(b.text).replace(/\n/g, '<br>') + '</blockquote>';
  const spec = DK_Q_BLOCKS.find(q=> (b.text || '').indexOf(q.match) >= 0);
  if(!spec) return '<p class="drp">' + charmRubyHTML(b.text).replace(/\n/g, '<br>') + '</p>';
  const ans = dkAnswers();
  let qi = 0;
  return (b.text || '').split('\n').map(ln=>{
    let x = '<p class="drp">' + charmRubyHTML(ln) + '</p>';
    if(/^\d+\.\s/.test(ln) && qi < spec.ids.length){
      const id = spec.ids[qi++];
      x += '<textarea class="textin dkta" rows="4" data-dk="' + id + '" oninput="dkSave(this)">' + esc(ans[id] || '') + '</textarea>';
    }
    return x;
  }).join('');
}

function renderCharmSelfProduce(){
  const ch = charmChapterById('guide-ch-self-produce');
  if(!ch) return { html: charmLoadingHTML(), wiring: [] };
  bizFigStore = [];
  const skip = [];
  /* v7.547: ユーモア emptied, so 切れ味とユーモア reads here again */
  const as = charmSecByHead(ch, 'オーラは揃えるもの'); if(as) skip.push({ sec: as, tab: 'aura', label: 'オーラを稼ぐ' });
  return { html: charmChapterNavHTML(ch, 'selfproduce', skip), wiring: [] };
}
/* ロールモデル: static editorial data (Social Labo material,
   2026-11-26 — the 棚 in adult-sociality-material.md, plus the
   five models the tab already carried, all supported elsewhere
   in that file). Who each model is + his own commentary,
   shortened faithfully; img is the one best photo per model
   (Drive 図鑑画像 folder, bare fileId; Bacon's is his artist
   portrait). Nothing here is per-artist data. */
const CHARM_MODELS = [
  { name:'フランシス・ベーコン', img:'1gzPNuuOx4ZlHB2X5g38kzN21O5Gdag8D', who:'画家（1909–1992）。大人の社交と雄弁の型。',
    hook:'挨拶は短く普通に。会話の中身と切れ味で人を掴む',
    pts:['挨拶は短く普通に。落ち着いた声と間で、会話の中身と切れ味で人を掴む',
         '同じ酒場の常連でいることで、関係が積み上がる仕組みを持っていた',
         '人前では気前よく奢る側に回る。読まれるのは金額ではなく、出す時の迷いのなさ',
         '雄弁さは才能ではなく、長年の会話と定番の言い回しの蓄積の上に立つ'] },
  { name:'デヴィッド・ボウイ', img:'1aKsnGByjYlZTXOYFl8xO4fTOYH-b4-5G', who:'ミュージシャン（1947–2016）。',
    hook:'変わり続けた人。自分と少し重なる',
    pts:['変わり続けた人',
         '自分と少し重なる部分があって入れた',
         'ただし「なりたい理想」とは少し違う'] },
  { name:'カート・コバーン', img:'1tHU_bM6BdEiPRqRl8V8dN4z9iH_2VHyg', who:'ニルヴァーナ（1967–1994）。',
    hook:'高校時代に衝撃。ファッションから真似した',
    pts:['高校時代に出会って衝撃を受けた',
         'ファッションから真似した',
         '「Nirvana」というカッコ良すぎるバンド名にも負けず、カッコ良すぎる音楽を作っている',
         '漫画のキャラクターすぎる'] },
  { name:'ジョン・レノン', img:'16d6OM5I7TGq8--_HEp5ss8r5MnydUG16', who:'ビートルズ（1940–1980）。',
    hook:'伝説を刻んだ、面白い変人。人間的魅力が凄まじい',
    pts:['ビートルズという伝説を刻んだ',
         '面白い変人である',
         '人間的魅力が凄まじい',
         'インタビューに出る不真面目さが好き'] },
  { name:'ジェフ・バックリィ', img:'1LcZzX0kEZy8zhDIKuLydpkLBxtX3V7O-', who:'ミュージシャン（1966–1997）。',
    hook:'完全に音楽の世界観。『Grace』のジャケに憧れた',
    pts:['完全に音楽の世界観',
         '『Grace』のジャケ写の世界観に憧れた'] },
  { name:'デヴィッド・リンチ', img:'113zdBJ3ypIm-SIA335KWrnsI6z9Meyu_', who:'映画監督（1946–2025）。',
    hook:'世界観とムード',
    pts:['世界観とムード'] },
  { name:'ジャン・コクトー', img:'1rQVlvumxoTaSbZzxxKIH5kbNeeMULFBx', who:'詩人・映画作家（1889–1963）。',
    hook:'腕が何本もある写真＝多方面で評価された人',
    pts:['腕が何本もある写真が表すように、いろいろなことで評価された',
         '「二兎を追う者は〜」のことわざを打破してすごい',
         '生き様は知らない'] },
  { name:'ディーン・コルソ', img:'1R_faG666HVF7NYt6_z_GLBKRsPo6pCMo', who:'『ナインス・ゲート』の古書買い付け屋（ジョニー・デップ）。',
    hook:'風貌・佇まい・ムードがカッコ良すぎる',
    pts:['風貌・佇まい・ムードがカッコ良すぎる',
         '黒よりのグレーなことをしているのも痺れる',
         'タバコの付け方がいい'] },
  { name:'ラウル・デューク', img:'1smDFjUlp5G4owbTOpSnbawMHs14GJ_o7', who:'『ラスベガスをやっつけろ』の記者（ジョニー・デップ）。',
    hook:'全て魅力的。自由すぎて好き。俺もああなりたい',
    pts:['全て魅力的',
         '後先考えず、生きるために手段を問わない',
         'ファッションも喋りも最高',
         'ハゲてんのに魅力的',
         '自由すぎて好き。「俺もああなりたい」'] },
  { name:'ネオ', img:'1xm-ugOhOrSuNpFN561rNn5gFzEYcJ3Pl', who:'『マトリックス』（キアヌ・リーブス）。',
    hook:'ビジュアル',
    pts:['ビジュアル'] },
  { name:'ジョン・コンスタンティン', img:'19p88pglVJ8ap3KDXoZzp2448n0NaEFT_', who:'『コンスタンティン』の悪魔祓い（キアヌ・リーブス）。',
    hook:'スーツに悪魔祓い。佇まいとオーラがやばい',
    pts:['ビジュアルも超イケてる',
         'いつもスーツで、悪魔祓いをしているのが最高',
         '佇まいもオーラもやばい。人柄も',
         'タバコの付け方がいい'] },
  { name:'ブルース・ウェイン', img:'1lrcRGTmpKLSn3bNpOG-sjpBv0fGtfkux', who:'『THE BATMAN』（ロバート・パティンソン）。',
    hook:'全てに絶望しながらも生きて戦う',
    pts:['全てに絶望しながらも生きて、バットマンとして戦っている感じ',
         '風貌も格闘も好き',
         '「Something in the Way」と相まって世界観が印象的で、影響を受けている'] },
  { name:'ソルジャーボーイ', img:'1iICmfpbRr1yyG13RgvGIunv9yDmmJbb8', who:'『ザ・ボーイズ』（ジェンセン・アクレス）。',
    hook:'古き良き強い男。ギガチャド',
    pts:['カッコ良すぎる',
         '古き良き強い男、ギガチャド',
         '堂々として、嫌われることを気にせず自分のままで居続ける'] },
  { name:'タイラー・ダーデン', img:'1jg5YTUiMCUQ7yi7-Z-ky4C6Ph6D6lkpb', who:'『ファイト・クラブ』（ブラッド・ピット）。',
    hook:'無鉄砲で後先考えなそう、と思いきや。男としての憧れ',
    pts:['ビジュアル',
         '無鉄砲で後先考えず生きてそう',
         'と思いきやプロジェクト・メイヘムでとんでもないことをする',
         '男としての憧れ。魅力がすごい'] },
  { name:'ディエゴ・ブランドー', img:'1mRuZcgg1kJG1tE2wmHYXTlSoX0jb9Meo', who:'『スティール・ボール・ラン』の騎手。',
    hook:'紳士的なのに中身はDIO。飢えている',
    pts:['紳士的なのに中身はDIO',
         '飢えていて、ビジュアルも最高',
         '「飢えることの良さ」を植え付けられた'] },
  { name:'岸辺露伴', img:'1dY8YjDs3DV99idWEZn496gUpRBzQAGz3', who:'『ジョジョの奇妙な冒険』の漫画家。',
    hook:'絶対的なこだわりを持っていて譲らない',
    pts:['創作という面で素晴らしい',
         '一瞬で仕事を終わらせる',
         '若くして人気を博し、20代前半で大きな家を買って住んでいる',
         '漫画のために手段を選ばない',
         '絶対的なこだわりを持っていて譲らない'] },
  { name:'ハル・ジョーダン', img:'1BncP4QPXub5UXp5MYNfH_30F4qE47o6z', who:'『ランタンズ』のグリーン・ランタン（カイル・チャンドラー）。',
    hook:'存在そのもの。言動や振る舞いが好き',
    pts:['存在そのもの',
         '言動や振る舞いがとても好き。生き様や性格も含めて',
         'ちょっと不器用なところも'] },
  { name:'スパイク', img:'1a2ewWperjHBp-cfjchh2pwsxpx0p1Es5', who:'映画『ノッティングヒルの恋人』の同居人。ユーモアの型。',
    hook:'思ったことを削らずに出す。隠さないことが面白さの正体',
    pts:['思ったことを削らずに出す。隠していないことが、面白さの正体',
         '空気を読まない奇抜さと、人懐っこい温かさが両立している',
         'ぶっ飛びは性格の改造ではなく出力の許可。安全な場で、最初に浮かんだ変な連想を声に出す'] },
  { name:'クリフ・ブース', img:'1eC71_Wg9F5NAlLVDYa8v4f4-EW7VtN5K', who:'映画『ワンス・アポン・ア・タイム・イン・ハリウッド』のスタントマン。',
    hook:'余裕があって、ちょっと危ない香りがする',
    pts:['余裕があり、誰にも媚びない。大きく見せようとしない',
         'ちょっと危ない香りがする',
         '強さは体格ではなく態度。軍隊上がりで普通に強い',
         '嘘が上手いところも生き上手',
         '友人への忠義を、言葉ではなく行動で置く'] },
  { name:'ビートルズの4人', img:'1WbE7eVZHxRQhZW0ST-wnS42ymmOwGkW5', who:'記者会見の受け答えが、切れ味の見本になる。',
    hook:'全員一言で短く、自分で笑わず、説明しない',
    pts:['共通点は、全員一言で短く、自分で笑わず、説明しないこと',
         'レノン：馬鹿な質問を、質問の形ごと返す',
         'マッカートニー：評価ごとひっくり返して、相手を守る余裕',
         'ハリスン：暴漢に刺されて重傷の場面でも、平常の挨拶を崩さない',
         'リンゴ：自分の出番の少なさを、事実として短く置く乾いた自己言及'] },
  { name:'有田哲平', img:'1u6Z_x3L0djQ3AkckfpooVRtV6-9v-lye', who:'場を回す側のユーモア。',
    hook:'質問を設計し、言い換えて要約し直すことで場が笑う',
    pts:['自分がピエロになるのではなく、質問を設計し、相手の言葉を言い換えて要約し直すことで場が笑う',
         '声を張らず、落ち着いた立ち位置のまま到達できる大人のユーモア',
         '好きな分野の深い在庫が、そのまま切れ味の土台になる'] }
];
let charmModelMode = storeGet('zukan.cmodelmode') || 'def';
if(!MODES.includes(charmModelMode)) charmModelMode = 'def';
function setModelMode(m){
  charmModelMode = m; storeSet('zukan.cmodelmode', m);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
/* Private list tab: data is fetched after unlock (below). */
let ACTRESS_BATCHES = [], ACTRESS_POOL_SEED = [], ACTRESS_DEFAULT_CHECKS = [];
/* Private list data lives outside the public files and is fetched
   through the relay only after the calculator lock opens. Guest /
   unsynced devices never receive it (the relay refuses personal
   files for them), so they see nothing past the lock. */
let actressPrivateState = 'idle'; /* idle | loading | ready | error */
let actressPrivatePending = null;
function actressPrivateMerge(){
  if(!actressPrivatePending || !guideData) return;
  Object.keys(actressPrivatePending).forEach(k=>{ if(k.indexOf('actress') === 0) guideData[k] = actressPrivatePending[k]; });
}
function actressPrivateEnsure(force){
  if(actressPrivateState === 'loading') return Promise.resolve(false);
  if(actressPrivateState === 'ready' && !force) return Promise.resolve(true);
  const wasReady = actressPrivateState === 'ready';
  if(!wasReady) actressPrivateState = 'loading';
  return relayCall('get', 'zukan-private-data.json').then(got=>{
    const j = JSON.parse((got && got.content) || '{}');
    ACTRESS_BATCHES = Array.isArray(j.actressBatches)? j.actressBatches: [];
    ACTRESS_POOL_SEED = Array.isArray(j.actressPoolSeed)? j.actressPoolSeed: [];
    ACTRESS_DEFAULT_CHECKS = Array.isArray(j.actressDefaultChecks)? j.actressDefaultChecks: [];
    actressPrivatePending = j;
    actressPrivateMerge();
    actressPrivateState = 'ready';
    actressUserMemoEnsure();
    if(currentView === 'charm' && charmTab === 'actress') renderHumor();
    return true;
  }).catch(()=>{ if(!wasReady) actressPrivateState = 'error';
    if(currentView === 'charm' && charmTab === 'actress') renderHumor();
    return false; });
}
function actressChecksGet(){
  /* defaults first (the missav favourites + batch 1's picks),
     then the device's saved choices laid over them — so a
     later-shipped default still lands checked on a device
     that already has saved state, while an explicit uncheck
     (saved as false) is respected. */
  const c = {};
  ACTRESS_DEFAULT_CHECKS.forEach(id=>{ c[id] = true; });
  try{ const j = JSON.parse(localStorage.getItem('actressChecks') || 'null');
    if(j && typeof j === 'object' && !Array.isArray(j)) Object.keys(j).forEach(id=>{ c[id] = !!j[id]; });
  }catch(e){}
  return c;
}
/* v7.542: a memo the owner can paste on a person detail.
   v7.549: it lives in its own tab (right of the work filter
   tabs) as a stack of thin bands -- type in the band under
   the tabs, Enter saves one entry, entries pile up old to
   new. Stored per person on-device first, then synced
   through the relay in its own small file (never by
   rewriting the big private data file, so a memo save
   cannot clobber other records).
   Data: { personId: { items: [{id,t,c,u,del?}], u } }.
   The v7.542 form { t, u } (one memo per person) and the
   even older plain-string form migrate to a single
   'legacy' item, so every device derives the same item id
   and the merge dedupes instead of doubling. Merge is per
   item by updated_at; a deleted item stays as a tombstone
   so the deletion syncs instead of resurrecting. */
const LS_ACTRESS_USERMEMO = 'zukan.actressusermemo.v1';
let actressMemoEditId = null, actressMemoEditItem = null, actressMemoDelArm = null;
let actressMemoSyncP = null, actressMemoSyncAgain = false, actressMemoLoaded = false;
function actressMemoNormEntry(e){
  let items = [];
  if(typeof e === 'string'){
    if(e) items = [{ id: 'legacy', t: e, c: '', u: '' }];
  } else if(e && typeof e === 'object'){
    if(Array.isArray(e.items)){
      items = e.items.filter(it=> it && typeof it === 'object' && it.id).map(it=>({
        id: String(it.id), t: String(it.t || ''), c: String(it.c || it.u || ''),
        u: String(it.u || ''), del: it.del? 1: 0
      }));
    } else if(typeof e.t === 'string'){
      /* v7.542 single memo (t may be '' = its tombstone) */
      items = [{ id: 'legacy', t: e.t, c: String(e.u || ''), u: String(e.u || ''),
                 del: e.t? 0: 1 }];
    }
  }
  items.sort((a, b)=> a.c < b.c? -1: a.c > b.c? 1: (a.id < b.id? -1: a.id > b.id? 1: 0));
  const u = items.reduce((mx, it)=> it.u > mx? it.u: mx, '');
  return { items, u };
}
function actressUserMemosGet(){
  try{ const j = JSON.parse(localStorage.getItem(LS_ACTRESS_USERMEMO) || 'null');
    if(j && typeof j === 'object' && !Array.isArray(j)){
      const o = {};
      Object.keys(j).forEach(id=>{ o[id] = actressMemoNormEntry(j[id]); });
      return o;
    }
  }catch(e){}
  return {};
}
function actressUserMemosSet(o){
  try{ localStorage.setItem(LS_ACTRESS_USERMEMO, JSON.stringify(o)); }catch(e){}
}
function actressUserMemoMergeInto(base, incoming){
  let changed = false;
  Object.keys(incoming || {}).forEach(id=>{
    const inc = actressMemoNormEntry(incoming[id]);
    if(!inc.items.length) return;
    if(!base[id]) base[id] = { items: [], u: '' };
    const byId = {};
    base[id].items.forEach(it=>{ byId[it.id] = it; });
    inc.items.forEach(it=>{
      const cur = byId[it.id];
      if(!cur || it.u > cur.u){ byId[it.id] = it; changed = true; }
    });
    base[id] = actressMemoNormEntry({ items: Object.keys(byId).map(k=> byId[k]) });
  });
  return changed;
}
async function actressUserMemoSync(){
  if(actressMemoSyncP){ actressMemoSyncAgain = true; return actressMemoSyncP; }
  actressMemoSyncP = (async()=>{
    do{ actressMemoSyncAgain = false;
      try{
        if(!relayReady()) break;
        let remote = {};
        try{
          const got = await relayCall('get', 'zukan-private-memos.json');
          const j = JSON.parse((got && got.content) || '{}');
          if(j && j.memos && typeof j.memos === 'object') remote = j.memos;
        }catch(e){ /* first save: the file may not exist yet */ }
        const merged = {};
        actressUserMemoMergeInto(merged, remote);
        const localChanged = actressUserMemoMergeInto(merged, actressUserMemosGet());
        const remoteNorm = {};
        actressUserMemoMergeInto(remoteNorm, remote);
        const remoteChanged = JSON.stringify(merged) !== JSON.stringify(remoteNorm);
        if(localChanged) actressUserMemosSet(merged);
        if(remoteChanged || !Object.keys(remote).length){
          await relayCall('put', 'zukan-private-memos.json',
            JSON.stringify({ memos: merged, updatedAt: new Date().toISOString() }));
        }
        actressMemoLoaded = true;
      }catch(e){ /* device copy remains the fallback */ }
    }while(actressMemoSyncAgain);
  })();
  try{ await actressMemoSyncP; }catch(e){}
  actressMemoSyncP = null;
}
function actressUserMemoEnsure(){
  if(actressMemoLoaded || actressMemoSyncP) return;
  actressUserMemoSync().then(()=>{
    if(currentView === 'charm' && charmTab === 'actress' && actressDetailId && !actressMemoEditId){
      const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
    }
  });
}
/* Display mode linkifies http/https (and already-brave://)
   URLs only -- the text is tokenised on the raw string and
   every piece is escaped, so memo text can never inject
   markup; editing always shows the raw text. A link tap
   opens Brave's private tab through its open-url scheme
   (the same route the work links already use; the private
   query arg is handled by Brave iOS itself), with a timed
   fallback to the plain URL when Brave is absent. */
function actressMemoLinkify(text){
  const re = /(?:https?:\/\/|brave:\/\/)[^\s<>"']+/g;
  let out = '', last = 0, mm;
  while((mm = re.exec(text))){
    let url = mm[0];
    const trail = url.match(/[.,;:!?\u3001\u3002\u30fb\uff09\u3011\u300d\u300f]+$/);
    if(trail) url = url.slice(0, url.length - trail[0].length);
    if(!url) continue;
    out += esc(text.slice(last, mm.index));
    out += '<a class="pfmemolink" href="' + esc(url) + '" onclick="return actressMemoLinkOpen(this)">' + esc(url) + '</a>';
    last = mm.index + url.length;
    re.lastIndex = last;
  }
  out += esc(text.slice(last));
  return out;
}
function actressMemoLinkOpen(a){
  const url = a && a.href? String(a.href): '';
  const isBrave = /^brave:\/\//i.test(url);
  if(!isBrave && !/^https?:\/\//i.test(url)) return false;
  /* already in brave:// form: open as-is, never wrap it again.
     The plain address inside it (if any) is the fallback.
     Fallback shape matches the existing playlist route: if the
     page is still visible shortly after, open the plain URL. */
  let fallback = isBrave? '': url;
  if(isBrave){
    const mm = url.match(/[?&]url=([^&]+)/);
    if(mm){ try{ fallback = decodeURIComponent(mm[1]); }catch(e){ fallback = ''; } }
    if(!/^https?:\/\//i.test(fallback)) fallback = '';
  }
  if(fallback) setTimeout(()=>{
    if(document.visibilityState === 'visible') window.open(fallback, '_blank');
  }, 1200);
  location.href = isBrave? url
    : 'brave://open-url?url=' + encodeURIComponent(url) + '&private=true';
  return false;
}
function actressMemoItemsOf(m){
  const entry = actressUserMemosGet()[m.id];
  return entry? entry.items.filter(it=> !it.del && it.t): [];
}
function actressMemoHTML(m){
  const items = actressMemoItemsOf(m);
  let h = '<div class="pfmemopanel">'
    + '<div class="pfmemobandrow"><textarea id="actressmemonew" class="pfmemoband" rows="1" maxlength="4000" placeholder="メモを貼り付け・入力" onkeydown="actressMemoBandKey(event,\'' + m.id + '\',null)"></textarea>'
    + '<button class="pfmemobtn pfmemobandbtn" onclick="actressMemoAdd(\'' + m.id + '\')">追加</button></div>';
  if(!items.length){
    h += '<div class="pfmemotext pfmemoempty" style="margin-top:8px">メモはまだありません</div>';
  }
  items.forEach(it=>{
    if(actressMemoEditId === m.id && actressMemoEditItem === it.id){
      h += '<div class="pfmemoitem editing"><textarea id="actressmemoin" class="pfmemoband" rows="2" maxlength="4000" onkeydown="actressMemoBandKey(event,\'' + m.id + '\',\'' + it.id + '\')">' + esc(it.t) + '</textarea>'
        + '<div class="pfmemorow"><button class="pfmemobtn on" onclick="actressMemoSave(\'' + m.id + '\',\'' + it.id + '\')">保存</button>'
        + '<button class="pfmemobtn" onclick="actressMemoCancel()">やめる</button>'
        + '<button id="pfmemodelbtn" class="pfmemobtn pfmemodelbtn" onclick="actressMemoDelete(\'' + m.id + '\',\'' + it.id + '\')">' + (actressMemoDelArm === it.id? '本当に削除': '削除') + '</button></div></div>';
    } else {
      h += '<div class="pfmemoitem"><div class="pfmemotext">' + actressMemoLinkify(it.t) + '</div>'
        + '<button class="pfmemobtn pfmemoeditbtn" onclick="actressMemoEdit(\'' + m.id + '\',\'' + it.id + '\')">編集</button></div>';
    }
  });
  return h + '</div>';
}
function actressMemoFocus(id){
  const inp = document.getElementById(id);
  if(inp){ try{ inp.focus({ preventScroll: true }); }catch(e){ try{ inp.focus(); }catch(e2){} }
    try{ inp.setSelectionRange(inp.value.length, inp.value.length); }catch(e){} }
}
function actressMemoRerender(focusId){
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
  if(focusId) actressMemoFocus(focusId);
}
function actressMemoEditReset(){
  actressMemoEditId = null; actressMemoEditItem = null; actressMemoDelArm = null;
}
function actressMemoEdit(id, itemId){
  actressMemoEditId = id; actressMemoEditItem = itemId; actressMemoDelArm = null;
  actressMemoRerender('actressmemoin');
}
function actressMemoCancel(){
  actressMemoEditReset();
  actressMemoRerender(null);
}
function actressMemoBandKey(ev, id, itemId){
  /* Enter saves; Shift+Enter is a newline, and an IME
     composition-confirm Enter must not save. */
  if(ev.key !== 'Enter' || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
  ev.preventDefault();
  if(itemId) actressMemoSave(id, itemId); else actressMemoAdd(id);
}
function actressMemoAdd(id){
  const inp = document.getElementById('actressmemonew');
  const text = String((inp && inp.value) || '').slice(0, 4000);
  if(!text.trim()) return;
  const now = new Date().toISOString();
  const o = actressUserMemosGet();
  if(!o[id]) o[id] = { items: [], u: '' };
  o[id].items.push({ id: 'm' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36),
                     t: text, c: now, u: now, del: 0 });
  o[id] = actressMemoNormEntry(o[id]);
  actressUserMemosSet(o);
  actressMemoRerender('actressmemonew');
  actressUserMemoSync();
}
function actressMemoSave(id, itemId){
  const inp = document.getElementById('actressmemoin');
  const text = String((inp && inp.value) || '').slice(0, 4000);
  const o = actressUserMemosGet();
  const entry = o[id]; if(!entry) return;
  const it = entry.items.find(x=> x.id === itemId); if(!it) return;
  it.t = text; it.u = new Date().toISOString(); it.del = text.trim()? 0: 1;
  o[id] = actressMemoNormEntry(entry);
  actressUserMemosSet(o);
  actressMemoEditReset();
  actressMemoRerender(null);
  actressUserMemoSync();
}
function actressMemoDelete(id, itemId){
  /* two-step: first tap arms, second tap deletes, so a
     stray tap in edit mode cannot erase an entry. */
  if(actressMemoDelArm !== itemId){
    actressMemoDelArm = itemId;
    const btn = document.getElementById('pfmemodelbtn');
    if(btn) btn.textContent = '本当に削除';
    return;
  }
  const o = actressUserMemosGet();
  const entry = o[id]; if(!entry) return;
  const it = entry.items.find(x=> x.id === itemId); if(!it) return;
  it.t = ''; it.u = new Date().toISOString(); it.del = 1;
  o[id] = actressMemoNormEntry(entry);
  actressUserMemosSet(o);
  actressMemoEditReset();
  actressMemoRerender(null);
  actressUserMemoSync();
}
let actressQuery = '';
function onActressSearch(q){
  actressQuery = q.trim();
  const b = document.getElementById('actsearchclear'); if(b) b.classList.toggle('hidden', !actressQuery);
  const grid = document.querySelector('.actgrid');
  const cards = Array.prototype.slice.call(document.querySelectorAll('.actgrid figure.actcard'));
  if(!actressQuery){ cards.forEach(f=>{ f.style.display = ''; }); if(grid) cards.slice().sort((a, b)=> (+a.getAttribute('data-aord') || 0) - (+b.getAttribute('data-aord') || 0)).forEach(f=> grid.appendChild(f)); return; }
  const toks = actressQuery.split(/\s+/).map(normSearch).filter(Boolean);
  const scored = cards.map((f, i)=>{
    const fields = [normSearch(f.getAttribute('data-aname') || ''), normSearch(f.getAttribute('data-akana') || '')].filter(Boolean);
    let score = -1;
    const allHit = toks.every(t=>{
      if(fields.some(x=> x.indexOf(t) >= 0)) return true;
      return romajiToKanaVariants(t).some(kv=>{ const nk = normSearch(kv); return nk && fields.some(x=> x.indexOf(nk) >= 0); });
    });
    if(allHit){
      score = 0;
      const qn = normSearch(actressQuery);
      fields.forEach(x=>{
        if(x === qn) score = Math.max(score, 100);
        else if(x.indexOf(qn) === 0) score = Math.max(score, 80);
        else if(x.indexOf(qn) >= 0) score = Math.max(score, 60);
      });
      if(!score) score = 40;
    }
    return { f, i, score };
  });
  scored.forEach(o=>{ o.f.style.display = o.score >= 0? '': 'none'; });
  if(grid) scored.slice().sort((a, b)=> (b.score - a.score) || (a.i - b.i)).forEach(o=> grid.appendChild(o.f));
}
function clearActressSearch(){ const s = document.getElementById('actsearchbox'); if(!s) return; s.value = ''; onActressSearch(''); try{ s.focus({ preventScroll:true }); }catch(e){ try{ s.focus(); }catch(e2){} } }
function toggleActressCheck(id){
  const c = actressChecksGet();
  c[id] = !c[id];
  if(id.indexOf('fav-') === 0 && !c[id]){ const nm = id.slice(4); actressFavsSet(actressFavsGet().filter(f=> f.name !== nm)); }
  try{ localStorage.setItem('actressChecks', JSON.stringify(c)); }catch(e){}
  /* v5.82.108: a check moves the card between tabs at once —
     liked leaves 未登録 for the like list, unliked comes back.
     v5.82.111: the toggle is the ☆ star on the photo, exactly
     where the artist cards carry theirs (his order). */
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
let actressMode = storeGet('zukan.actressmode') || 'def';
if(!MODES.includes(actressMode)) actressMode = 'def';
function setActressMode(m){
  actressMode = m; storeSet('zukan.actressmode', m);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
let actressTab = storeGet('zukan.actresstab.v2') || 'new';
if(actressTab !== 'like' && actressTab !== 'new' && actressTab !== 'all') actressTab = 'new';
let actressSubTab = storeGet('zukan.actresssubtab') || 'list';
if(actressSubTab !== 'list' && actressSubTab !== 'playlists' && actressSubTab !== 'genres' && actressSubTab !== 'today') actressSubTab = 'list';
function setActressSubTab(t){
  actressSubTab = t; storeSet('zukan.actresssubtab', t);
  actressDetailId = null;
  actressPlaylistDetail = null;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
let actressRegion = storeGet('zukan.actressregion') || 'jp';
if(actressRegion !== 'jp' && actressRegion !== 'foreign') actressRegion = 'jp';
function setActressRegion(r){
  actressRegion = r; storeSet('zukan.actressregion', r);
  actressDetailId = null;
  actressPlaylistDetail = null;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function actressRegionSeg(){
  return '<div class="seg mini" role="group" aria-label="地域切替" style="margin-left:auto">'
    + '<button class="' + (actressRegion === 'jp'? 'on': '') + '" onclick="setActressRegion(\'jp\')">日本</button>'
    + '<button class="' + (actressRegion === 'foreign'? 'on': '') + '" onclick="setActressRegion(\'foreign\')">海外</button>'
    + '</div>';
}
function actressForeignMembers(){
  const list = (guideData && Array.isArray(guideData.actressForeign))? guideData.actressForeign: [];
  if(guideData && !guideData.actressMeta) guideData.actressMeta = {};
  return list.map(m=>{
    if(guideData && guideData.actressMeta && !guideData.actressMeta[m.name]){
      guideData.actressMeta[m.name] = { birth: m.birth || '', debut: m.debut || '', height: m.height || '', kana: m.kana || '' };
    }
    return { id: 'fr-' + String(m.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'), name: m.name, img: m.img || '', memo: m.note || '', foreign: true, photos: Array.isArray(m.photos)? m.photos: [], videos: Array.isArray(m.videos)? m.videos: [], sns: Array.isArray(m.sns)? m.sns: [] };
  });
}
function actressForeignEmpty(subSeg, msg){
  const modebar = '<div class="modebar">' + MODES.map(mo=> '<button data-m="' + mo + '"' + (actressMode===mo? ' class="on"': '') + ' onclick="setActressMode(\'' + mo + '\')" aria-label="' + modeLabel(mo) + '">' + modeIcon(mo) + '</button>').join('') + '</div>';
  return { html: modebar + subSeg + '<div class="small" style="margin:4px">' + msg + '</div>', wiring: [], actWiring: [], actNames: [], actMembers: [] };
}
let actressDetailId = null;
let actressDetailImg = null;
let actressGenreTab = null;
let actressDetailMember = null;
let actressListScrollY = 0;
let actressSort = storeGet('zukan.actresssort') || 'reg';
if(['reg','name','age','debut'].indexOf(actressSort) < 0) actressSort = 'reg';
let actressSortDir = storeGet('zukan.actresssortdir') || 'asc';
if(actressSortDir !== 'asc' && actressSortDir !== 'desc') actressSortDir = 'asc';
function setActressSort(s){
  actressSort = s; storeSet('zukan.actresssort', s);
  actressSortDir = (s === 'debut')? 'desc': 'asc'; storeSet('zukan.actresssortdir', actressSortDir);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function toggleActressSortDir(){
  actressSortDir = actressSortDir === 'asc'? 'desc': 'asc'; storeSet('zukan.actresssortdir', actressSortDir);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
let actressPlaylistSel = 0;
function setActressPlaylist(i){
  actressPlaylistSel = i;
  actressPlaylistDetail = null;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
/* Playlist item detail (his call, 2026-11-30): tapping a work's
   code opens its detail — big jacket, code, full title, missav. */
let actressPlaylistDetail = null;
function openPlaylistDetail(itemIdx){
  actressPlaylistDetail = { src: 'pl', idx: itemIdx };
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function openPlaylistRecDetail(itemIdx){
  actressPlaylistDetail = { src: 'rec', idx: itemIdx };
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function closePlaylistDetail(){
  actressPlaylistDetail = null;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function playlistDetailItem(){
  if(actressPlaylistDetail == null) return null;
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel]; if(!pl) return null;
  const eff = actressPlaylistEffective(pl);
  if(actressPlaylistDetail.src === 'rec'){
    return eff.recs[actressPlaylistDetail.idx] || null;
  }
  return eff.items[actressPlaylistDetail.idx] || null;
}
function playlistItemOpen(){
  const it = playlistDetailItem();
  if(!it || !it.url) return;
  location.href = 'brave://open-url?url=' + encodeURIComponent(it.url) + '&private=true';
  setTimeout(()=>{ if(document.visibilityState === 'visible') window.open(it.url, '_blank'); }, 1200);
}
/* v5.82.121: per-playlist recommendation gathering. The button
   files a request through the same outbox as artist requests;
   gathered recs come back as production.json actressPlaylistRecs
   and render in the playlist's おすすめ section. */
function requestPlaylistRecs(){
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel];
  if(!pl){ toast('プレイリストが開かれていません'); return; }
  if(reqAllItems().some(r=> r.kind === 'playlist-recommend' && r.name === pl.name && (r._local || r.status === 'pending'))){ toast('「' + (pl.disp || pl.name) + '」のおすすめはすでに依頼中です'); return; }
  const item = { id: 'rq' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: 'playlist-recommend', name: pl.name, requested_at: new Date().toISOString(), status: 'pending' };
  const ob = reqOutbox(); ob.push(item); reqSaveOutbox(ob);
  flushArtistRequests();
  toast('「' + (pl.disp || pl.name) + '」のおすすめ収集を依頼しました', 3000);
  renderHumor();
}
/* v5.82.142: actress request + add-by-code (his order). Both
   file through the same outbox as artist requests; the actress
   joins like with a verified photo, the code joins the open
   playlist with its jacket, when the request is processed. */
let actressReqFormOpen = false;
let actressCodeFormOpen = false;
function toggleActressReqForm(){
  const q = (actressQuery || '').trim();
  if(q){ submitActressRequestNamed(q); return; }
  actressReqFormOpen = !actressReqFormOpen; renderHumor();
}
function toggleActressCodeForm(){ actressCodeFormOpen = !actressCodeFormOpen; renderHumor(); }
function submitActressRequest(){
  const inp = document.getElementById('actressreqname');
  submitActressRequestNamed(((inp && inp.value) || '').trim());
}
function submitActressRequestNamed(name){
  if(!name){ toast('名前を入れてください'); return; }
  if(Object.values(actressById || {}).some(m=> m && m.name === name)){ toast('「' + name + '」はもう登録されています'); return; }
  if(reqAllItems().some(r=> r.kind === 'actress-add' && r.name === name && (r._local || r.status === 'pending'))){ toast('「' + name + '」はすでに依頼中です'); return; }
  const item = { id: 'rq' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: 'actress-add', name, requested_at: new Date().toISOString(), status: 'pending' };
  const ob = reqOutbox(); ob.push(item); reqSaveOutbox(ob);
  flushArtistRequests();
  actressReqFormOpen = false;
  toast('「' + name + '」のリクエストを送りました', 3000);
  renderHumor();
}
function submitActressCodeAdd(){
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel];
  if(!pl){ toast('プレイリストが開かれていません'); return; }
  const inp = document.getElementById('actresscodeinp');
  const code = ((inp && inp.value) || '').trim().toUpperCase();
  if(!code){ toast('品番を入れてください'); return; }
  if(actressPlaylistEffective(pl).items.some(it=> ((it.code || '')).toUpperCase() === code)){ toast(code + ' はすでにこの棚にあります'); return; }
  if(reqAllItems().some(r=> r.kind === 'playlist-code-add' && r.name === pl.name && ((r.code || r.note || '')).toUpperCase() === code && (r._local || r.status === 'pending'))){ toast(code + ' はすでに依頼中です'); return; }
  const item = { id: 'rq' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: 'playlist-code-add', name: pl.name, code, note: code, requested_at: new Date().toISOString(), status: 'pending' };
  const ob = reqOutbox(); ob.push(item); reqSaveOutbox(ob);
  flushArtistRequests();
  actressCodeFormOpen = false;
  toast(code + ' の追加を依頼しました', 3000);
  renderHumor();
}
/* v5.82.134: save a recommended item into its playlist. The
   semi-transparent plus at the card photo's top-right files a
   'playlist-rec-save' request through the same outbox; the item
   is moved from actressPlaylistRecs into the playlist itself
   when the request is processed. */
/* v5.82.136: playlist membership is an on-device toggle, not a
   request. Checking a rec moves it up into the playlist at
   once; unchecking moves it back down. Items already in the
   playlist render checked. Long-press deletes (no confirm). */
/* v5.82.137: recs are served from a pre-dug bench in windows
   of 10. The round-arrow button burns the visible bench items
   and shows the next 10 instantly; only when the bench runs
   out does it fall back to filing a refill request. */
function recBurnGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actressrecburn.v1') || '{}'); }catch(e){ return {}; }
}
function recBurnSave(st){
  try{ localStorage.setItem('zukan.actressrecburn.v1', JSON.stringify(st)); }catch(e){}
}
function refreshPlaylistRecs(){
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel];
  if(!pl){ return; }
  const st = plMoveGet()[pl.name] || { promoted: [], demoted: [], deleted: [] };
  const burnAll = recBurnGet();
  const burn = burnAll[pl.name] || [];
  const recsAll = (guideData && guideData.actressPlaylistRecs) || {};
  const baseRecs = Array.isArray(recsAll[pl.name])? recsAll[pl.name]: [];
  const has = (arr, code)=> arr.indexOf(code) >= 0;
  const avail = baseRecs.filter(it=> !has(st.deleted, it.code) && !has(st.promoted, it.code) && !has(burn, it.code));
  if(avail.length > 10){
    burnAll[pl.name] = burn.concat(avail.slice(0, 10).map(it=> it.code));
    recBurnSave(burnAll);
    const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
  } else {
    requestPlaylistRecs();
  }
}
function plMoveGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actressplmove.v1') || '{}'); }catch(e){ return {}; }
}
function plMoveSave(st){
  try{ localStorage.setItem('zukan.actressplmove.v1', JSON.stringify(st)); }catch(e){}
}
function plAddGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actresspladd.v1') || '{}'); }catch(e){ return {}; }
}
function plAddSave(st){
  try{ localStorage.setItem('zukan.actresspladd.v1', JSON.stringify(st)); }catch(e){}
}
function plNewGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actressplnew.v1') || '[]'); }catch(e){ return []; }
}
function plNewSave(st){
  try{ localStorage.setItem('zukan.actressplnew.v1', JSON.stringify(st)); }catch(e){}
}
function plRenameGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actressplrename.v1') || '{}'); }catch(e){ return {}; }
}
function plRenameSave(st){
  try{ localStorage.setItem('zukan.actressplrename.v1', JSON.stringify(st)); }catch(e){}
}
function actressPlaylistsAll(){
  const base = (guideData && Array.isArray(guideData.actressPlaylists))? guideData.actressPlaylists: [];
  const names = {}; base.forEach(pl=> names[pl.name] = 1);
  const ren = plRenameGet();
  const all = base.concat(plNewGet().filter(p=> p && p.name && !names[p.name]).map(p=> ({ name: p.name, items: [] })));
  return all.map(pl=> Object.assign({}, pl, { disp: ren[pl.name] || pl.name }));
}
function actressPlaylistEffective(pl){
  const st = plMoveGet()[pl.name] || { promoted: [], demoted: [], deleted: [] };
  const recsAll = (guideData && guideData.actressPlaylistRecs) || {};
  const baseRecs = Array.isArray(recsAll[pl.name])? recsAll[pl.name]: [];
  const baseItems = pl.items || [];
  const has = (arr, code)=> arr.indexOf(code) >= 0;
  const items0 = baseItems.filter(it=> !has(st.deleted, it.code) && !has(st.demoted, it.code))
    .concat(baseRecs.filter(it=> has(st.promoted, it.code) && !has(st.deleted, it.code)));
  const added = plAddGet()[pl.name] || [];
  const haveCode = {}; items0.forEach(it=> haveCode[it.code] = 1);
  const items = items0.concat(added.filter(it=> !haveCode[it.code] && !has(st.deleted, it.code) && !has(st.demoted, it.code)));
  const addedCodes = added.map(it=> it.code);
  const burn = recBurnGet()[pl.name] || [];
  const benchAvail = baseRecs.filter(it=> !has(st.deleted, it.code) && !has(st.promoted, it.code) && !has(burn, it.code) && !has(addedCodes, it.code));
  const recs = benchAvail.slice(0, 10)
    .concat(baseItems.filter(it=> has(st.demoted, it.code) && !has(st.deleted, it.code)));
  return { items, recs };
}
function togglePlaylistMembership(code, checked){
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel];
  if(!pl){ return; }
  const st = plMoveGet();
  const e = st[pl.name] = st[pl.name] || { promoted: [], demoted: [], deleted: [] };
  e.promoted = e.promoted.filter(c=> c !== code);
  e.demoted = e.demoted.filter(c=> c !== code);
  if(checked) e.promoted.push(code); else e.demoted.push(code);
  plMoveSave(st);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function deletePlaylistItem(code){
  const pls = actressPlaylistsAll();
  const pl = pls[actressPlaylistSel];
  if(!pl){ return; }
  const st = plMoveGet();
  const e = st[pl.name] = st[pl.name] || { promoted: [], demoted: [], deleted: [] };
  e.promoted = e.promoted.filter(c=> c !== code);
  e.demoted = e.demoted.filter(c=> c !== code);
  if(e.deleted.indexOf(code) < 0) e.deleted.push(code);
  plMoveSave(st);
  closePlDeleteMenu();
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function closePlDeleteMenu(){
  const d = document.getElementById('pldelmenu');
  if(d) d.remove();
}
function showPlDeleteMenu(fig, code){
  closePlDeleteMenu();
  const ph = fig.querySelector('.ph');
  if(!ph) return;
  const d = document.createElement('div');
  d.id = 'pldelmenu';
  d.style.cssText = 'position:absolute; left:0; right:0; bottom:0; z-index:6; display:flex; justify-content:center; padding:8px; background:rgba(20,14,8,.8)';
  const b = document.createElement('button');
  b.textContent = '\u524a\u9664\u3059\u308b';
  b.style.cssText = 'background:transparent; border:1px solid #fff; color:#fff; border-radius:999px; padding:9px 24px; font-size:14px; cursor:pointer';
  b.addEventListener('click', (e)=>{ e.stopPropagation(); deletePlaylistItem(code); });
  d.appendChild(b);
  ph.appendChild(d);
  setTimeout(()=>{ document.addEventListener('click', function h(e){ if(!d.contains(e.target)){ closePlDeleteMenu(); e.stopPropagation(); e.preventDefault(); document.removeEventListener('click', h, true); } }, true); }, 0);
}
function actressAge(birth){
  if(!birth) return null;
  if(/^\d{4}$/.test(birth)) return new Date().getFullYear() - parseInt(birth, 10);
  const b = new Date(birth + 'T00:00:00'); if(isNaN(b)) return null;
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  if((now.getMonth() - b.getMonth()) < 0 || ((now.getMonth() === b.getMonth()) && now.getDate() < b.getDate())) age--;
  return age;
}
function actressSortedList(list){
  const dir = actressSortDir === 'asc'? 1: -1;
  if(actressSort === 'reg') return dir === 1? list: list.slice().reverse();
  if(actressSort === 'name'){
    /* v5.82.170: sort by the READING (actressMeta kana, added for
       search in v5.82.165), not by the kanji string — localeCompare
       on kanji orders by a default reading that often differs from
       the person's actual name reading, so 名前順 was not really
       name order (his 2026-12-02 check). Kana is stored hiragana;
       normSearch folds it to katakana so mixed entries compare
       consistently. Names without kana fall back to the name. */
    const meta = (guideData && guideData.actressMeta) || {};
    const key = (m)=>{ const k = (meta[m.name] || {}).kana; return k? normSearch(k): m.name; };
    return list.slice().sort((a, b)=> dir * key(a).localeCompare(key(b), 'ja') || a.name.localeCompare(b.name, 'ja'));
  }
  if(actressSort === 'age' || actressSort === 'debut'){
    const meta = (guideData && guideData.actressMeta) || {};
    return list.slice().sort((a, b)=>{
      let av, bv;
      if(actressSort === 'age'){ av = actressAge((meta[a.name] || {}).birth); bv = actressAge((meta[b.name] || {}).birth); }
      else { const ad = (meta[a.name] || {}).debut, bd = (meta[b.name] || {}).debut; av = ad? String(ad).slice(0, 4): null; bv = bd? String(bd).slice(0, 4): null; }
      if(av != null && bv != null) return dir * (av < bv? -1: av > bv? 1: 0);
      if(av != null) return -1;
      if(bv != null) return 1;
      return 0;
    });
  }
  return list;
}
const ACTRESS_FOREIGN_SITE_ICONS = {"pornhub": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAHlBMVEX/kAD/kAABAAD/lADAbQBeNQArGADoggD7jgCeWADt1JQoAAAAAXRSTlO4hVzj2AAAARxJREFUWIXtl8sSgyAMRYUkEP7/h4vyKCDaULrotFzHRTPhcBsi4rapKW2T4z1hARZgAT4HsK0YAFICx1g1qgh6AJNpRESYRmAMQQlAHYIcAbond6QChl+mBKTgPUAbDpO9DdDGXgCUEKBpzIHDXc6RyQTbr8GFAwTlA34FARPC137AAeYc4ATgQQeZ4FIZR5axBOAtQODgHiBw0PkLpV4W0aYiPr349c1CugBE2byMLk/WVQOggKeqkdQA4CwHc4BjD5gA7PPnImpz3OESAQirnjHVnuduAfuW5nc0qFtK1EiFuOlaYSf6rKrnLxy8fhbOuYPPwnLwhw5UeL1r7I0Hwes9HTC4B5AcMNr2lwvUtxyyFmABfgEw+/n/AK8ZHNnGGYYbAAAAAElFTkSuQmCC", "xvideos": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAS1BMVEVHcEz////////hNR/////////////////////////////gIQD0xcLhLBH+9vX65eT31NLuopzfEwDlWk3ocWjrjYbjSTnyt7LqgHi7fi3nAAAACnRSTlMAvJL/kbuQ1BuJmdyi6AAAAkBJREFUWIWll+GigiAMhb3XuiUEqCX5/k96RQ3OYJAF/wr4GNthc02zjGt3ER+PS3dt9nH6fPc2frf952/3C/FTdb4bp+X+NfuFuDZdHaBrvvA/jktDfuobjnhxz01SgLiP0o8xIhjJzUUAM7Z+qHsEV35KDiIDEFNY1Y49zgwy7J9FFqAlmPBAB4QJYloMwINaGUzQwLW6BBAta8IjXE0ZUQQ80QST/ilpcFIAelvt3jKwfxDvAH1qgvVMDEAOQO47uT8mj4y1wQMMmqBpaPURAKppvbL/LftkLQsgatJB4PKZrmUBRLbOhM0rcQAKAGFBTmIPjHxwKzOAG5jg7F60oSy7MgNANdkdmASgCOgjEywTgCIA1eRMGJgAlAEm+3wOAor6PQSAFDJm7l8GgBekya/KA4IaOQW/B/Q+was4BRwCmPCaXA7lRVQCBCWuCrpnvZABzMEB7gkOI/uQ8oAn1cDij5ySeUBw4JbSSmLiACChVcWrIHKx5ADgwAnucxgAj8C9Q6PAm0cAWMVc8HxRkawYEkBcxUJAtyLzDoBlfI09fLKwbyoGQCLakiAUGcWpKQIMSR7SQOTURAGYzV83nsEERk0EYOA0XwVIqU3VRAAWimpwGJjAqAkB4EA8ipiQqAkA4EDqb4xMoqYAgCcYlTGckbGaPMBkP1FJoUzU1DCLkouiCbGaXoA58yXLmNBzgAE+81Uq+Rt2AZYDYCvBZT/SiBAP17c81U1XddtX13j+Vba+5615/qs6v7b9/wemgJK7abWdSAAAAABJRU5ErkJggg==", "xhamster": "data:image/png;base64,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", "spankbang": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAP1BMVEVHcEwAAADkP1oAAAAAAAAXBQgAAAAAAAAAAAAAAACkLEDpQVy4Mkg5DhXaO1VdGCSEIzPtgZPKNk/oW3HrcYWffbrDAAAACnRSTlMAYf//oPw75xbJbbobrQAAArpJREFUWIXVV0mC4yAMbGPjjTUk/3/rSGIJq5P2XGZ0yAFUhUoIyfn5+cdsn5blOJZlWpv149hgZ9qv4NMxg/GZfpc3x0rrwbYhx7rNpR2eYj+q9Xnp4he/yQ2YihQLWFy31qaNqRVPx3PrmEDT0hRnxnWhT89x1OGT8BO8Xk+GBq42wQ1ssGBCOOLeikysuKQcwB9Pllx1iMJK6Vhm4qRoM4YdzzeMPR8ZPnnORkqpi3WtSgbUb0SDB0/ZDQHM5HlY+udnDBBCvWPe14kJUIR/1V5Rha00oKGKNQlwiH+IlsAfxVsNzEURE54g2KsbAITg6IJbDcKGEI4UQA8PjsZfRLvjQ9gxAM0egwBCHlWHgELYScFJATRXEI3TPTRZpCxMeIfKYQYGCoKGs0MgFN4kpMA4MVYQQu0SGEzChgSXCqgUugTAvH1BwOSAgAEz9xKGVfRFBJhEKT4S9G4hEXCpX+NLIL9eHVASF3pKpxav4SXQbXUrEQsEHiQWavNSctOjSpT+MWA36KU4+Z1zPweogId2cBmC8h3B1Vl2saUclIXrAFBD5UIVvv98DoHPsbOWjVW+e9pBk6NbB0KkAVN2VoGpnUNf3uehCPGeLrOCPOg0YVQ+4CYS2WHABHDS4ANRCoYUWdaUY2NvGQSD87mj1wxD0ShjoeQSfstnG3ZmFXejfAdhKo3ZOgULw/V9fjkcabhxe7qgEVxxPnNEapxahakGH8a7svakVLvT8jSUhdWf8RkDGH5jWMtiwF+cXzFIZBkV5whfxoAmu6U1xrcMLVpc4huG5n34D4sxvmaoe8hnfGToa/gGXzG4Dv4aXjOI3+NLBn0DXzCkUvD4+vP0C4Zb+JxB38JnDKTh9/iM4Sb+zQAdRvMb+MQg7+ITg7uLjwz38fFv0H18ZLiP9wx/gwdb188+/7v9AaE1NUXr9u7RAAAAAElFTkSuQmCC", "eporner": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAY1BMVEWuAAH////z2NgbAADQ0NAQAABMAADY2NioqKhsAAEmAADrv7/v7+/g4ODjqKg5AADlv7+kAAEjAAB1dXX39/fw0NC/NDVqYGCDAAFgYGA8PDwFAACLAAGxqKjTdXbe2Ni/v78Zv52vAAAAcklEQVQ4jdXSxw6AIBBFUWyIKGDv7f+/0oBueSzUGO/6kMyQIeRvpZ4pL2zAP0FcukAAQMYYqxAII0ppgoD19WOgDpumRUDX9Q4woC1qIcQI15w45zMC7//DfZAtUq4I6DbqAPaLuo52t8+hIpNCg37QATyYA7aYh2qHAAAAAElFTkSuQmCC"};
const ACTRESS_SNS_ICONS = {"x": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAY1BMVEUAAAD////X19fT09NdXV3c3NyCgoL7+/vExMTt7e2ysrLp6en19fV2dnYXFxfi4uKjo6O4uLg5OTkfHx+Tk5Orq6vNzc1TU1MuLi6MjIxFRUVpaWmamppKSkonJydvb28PDw8Fgb+oAAABn0lEQVRYhe2Wy7KCMBBEByIIgqKIKL7//yvNPAJELZK4uXfB2UxVoAfpdAYBZmZm/iGLKu5JNh+XFa3vpzpk0UD1fjGh5cv0b8hHHQ7fmqeOl7jTs7M2+3jYlvRbhx7ggbfpusY6siElfebUA6z0fbmuO12LfnVB+sRDD1DJkwpdV7JWkz730sNTvNpjffDSkho8/Rrwz63FDtp13pvaU8+Gl8B2oA0cgIW3HiDW97fAduw8A2CD79wAbFDZegbA4oaaG8DFpNInABaNFi11PUQBAbBoRVYFBMCm5Bd/hhso1LJ1lIrTLx1SCZ9JRTiZTJXkl10gSjlOv9pwjeQ4HcNOgmEtGbpzq2AbjiaEGAJzOAI4kbgwBuLh6IIa8AjZGAPpcJwD9EUkCjNdmjAb4qgf6yZHSlflq9+RvhuatdDPCB84AP2HSZRnmRFuOADDrpnp0smMcMEBGH9azXTBGRE79RwA23AzXXC8X10NOABvfwLwWJUavHSc1vcBsKijgWkbRgGwSEcdpiZslyil4m+hP8TKkKynX2JmZuZveAH7kQy9Z0xa3AAAAABJRU5ErkJggg==", "instagram": "data:image/png;base64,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", "onlyfans": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAXVBMVEUAru/////M7/wArO8Aqu4AsO/R8fz3/f/y+/7E7fxyzfWV1/ee3vm76vtEvvLI7vzp+P6x5vqP2PdSwfOq4/rg9v0st/Hb8vxgxfSm3vg4uvG14/l90fbK6/tsyvWOzhF0AAABk0lEQVRYhe2Vy3KDMAxFAckG8zAEKI+E5P8/syYkYCNE00VX9V2Qgcm5I/nKdhB4eXl5/aUAQQhhntsXQPMmNp3R0KV5oZQq8rRbPAB1VvRVEr8VPoDlUbdSymiW+W01mk9DH+7EVgAif9HRyyMXOO7xUCHHX5WNPy2KG+HDK8friKj8onzLFdCV1CCifM8u4GVfvymgInzVMRFASvmDAnrBRniA0xXIuP4DTN38lrfYxW8dywdwsXBVT/WcqLTg5D4JNOIMxFaArAUCmpkqE4vPh6YZpnFiHKBZDeQrZ2xlSMVtAysDqZf/gD4Yophdgmk1KN9bRdAh4FOwDKLVICZ8wg4BPGgLAy2g4Q00XcQ74VN+DNwYAxMj1KT+4YR3B6mcB2l/Do3BGX8wylYGSX9LxSk+97DfSFYGzhHN9jC529kaQ34Lug6F7WDt5Ooz3hxpTAfcEURL0Icd8MNDHbZjfe0g+QVvXyzvo0D9mN5O2CxX29KBPJ09pgicL1fTQXXPrh+kf+xhLvPnhe7l5fWP9A3JdhHL7nhQiQAAAABJRU5ErkJggg==", "fansly": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAY1BMVEUVFhoaqegaqOgVAAAare4VFBcVDQsVAwAVBgAWMUAao+AVERIVCgYVGR4aoNsYfqwWNUYXWXgZiLoWPlMXUm8Zj8MXXX8Zls0XTmkWRFsXaI0WLTsYb5cVIisZg7MWKTUYd6Js38+oAAADDElEQVRYhe1WYbOiMAyEpi3YQhUREBT0///KS1taA+Kdvpv3zYwzT1/Y7SbZVJPkG9/4hRBaFlKLD1MxJOjDqTrVJRSrB0UBZW1TCciXHDI/Hxm3kTatLmiq0FWT+tTxlMttPNQd5yy1gTTmBPEkAWcTUkjT9bCJH5CeBL/nM4PI7ssMH7LnMuAajojPTZ5B5HuerlLXJw1ZxVO2fswxCAh4hhFS7YpB72wSX5wrE+vlkxYi24dPmFK2TEdz0MsCJm75GT/2pSwP85mM37PMZtz7fY2pevIpfoSlgFlfi1MWQsNZuafMDpn9iekZUI6Q0LpPbCkhH6yAlA+BNusd/gJWvyOIo8NpMdfHjFbQOILuYbK8j3h7XNrn0RR559R1pAahjS0Bx0tE1d0NQv8I3sm1/1LJwwtidC3gZ+pRDdv4RPbcqRoXBE5BTwns/OapN0CNp2tPcCMEpXIKKrJA1n/zYjA+0eWUJ0fAiIIEfF/2sMCn0YALBvCbYei62mqZnW2ogeh3Bgl7YSu4MO9S6iSvCkdTanI+8/b2Fg0atOi4r3fRMJyjY2gcAzl/vZtaNL6FJllsdN7OFu8Sjfs3Bby7gwiD0M384EAna6+8kEANedwlc62qa2enwSxDocv42Ppm1KMJKR3xLbioogaYn+Lqttxm28ebmhnmvynvIS/7Hiuq4/3gGZjabdyr8jIjw+V5hbxNeYr7DQOnGvgmHhl2hvQevZ6f8S5AHUKjUyPDzahDsYXHy3/B0EFmO4ZL3hTge+f8kN22z19ocD2HUnkMG+296g2Ftz089Y/2IWrgDUjvLvQMMYY6/AVvZxEZjMSvCoe5Q2ZmYVxdXupfa+CnXBytE5vSdjOc/6J/G31ITSl1NU2VkML42b6DJwy8GyEDfI3Bv2/hKYMadkVxGYLB3sSTPuC3PFPxe07t3sQvpslY+kn9T1V4CvYpnjJ4CZ/iPQPz9rf3+sd478n4c+KD/hGGhydf7P8/GXbh/vpcP2X4Od4z/A8eGca2HX9UfwhRrH80f+MbvxJ/AKilJsrzuVoWAAAAAElFTkSuQmCC", "tiktok": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADgElEQVRYhe2Xa2hbZRjHfznn5NI2bdOmWTK0mc28xLR1dENQmeAFtlnbKbjCivOCYkUcflAEFcQvQxEG9oOCePngZYKMCY4qbo6t2K0Kc5oNS/0w6SrtXNKmjdMsl3N5/NBY283EpKnWD3vgwHnPed7n+Z33Pe/zf18bYAE2VsiUlUp8GeB/A6BV0lmtrcXX+wA1Xi82EZKfDzBzKopVZhwLkKVc6iq/3H7wiHyVSsvJnC5Dr78ntzoby4pR8RQ4RWh3ObjBrrGxaxNdkY6y+i/LP2BJ/mZNgG0vPE2bN/DfAiy00H2d7H77TdZ2rAe7vaQ+Ff0DWw4cloRhysUWnZiUnR99LOHue8WBrVic5QOw0lkRy5qHMETkpw8+lUfcwYIxSl6GNqcLe3Mzmj+AZLOkoycQkUU+5rEoZ0d+xNt7NzU+LyoQclQR1KoKxv1nAEXBfctGfD3bCa/fQMdqP6vPxTm14zH2pGKLXX/9nU927ebbD99h55Z7iLS2Uh09XVTqigLYNI3G+x/k+r4nePiaEF2eOvx2DTQnw/VB9l2YYuEY2BSFjGmy5/gQXxwfpt3lIeRwM5o7vzSAus2dtD75FC9du5Y76t1/vTDNS4Z/HiL/tQlMBjMJBjOJYikKA2hNTQR2PERfS3AuuWlhDn2HfuBrkuMTxGdnsJZhF1EQwNW+jnVtrXR66gAwPhti8vnXeGP8JAcz00yLTqrJU/FOpiCAsyXEjY0NNGgqZHWy+w7RPx6lPzU+76Py99NQjhWshIrdzhVOx1zDMJhJJjmUmb7ISQVlQQjDoFymggB6PI5lmnON6irUtquxrMVC62wJUeP1ouWzWucSZAx9eQBSIz8wFsuvcxv4+3rYvLUbXC6wO3CGI/gefZybVvmoVVXI6WS/H+WMfqEsAChUilVV7nz5VZlZUFrjs7Py4v4Bue3d92XTkWOy6+ezMpXTRUTEPBqV05GtErG7yy3phbXA1RyUtw4PLhIZS0SmTEtiuiFG/pk5EZN0z7PyiicsSnHhKV+MrrwuLAP7B0R0Qy4xyxLzxKiktz8ne30bJKA6yxY0GyUcTAL1DTzTvY3eu7oJtKxBVRTkl2myw1EmvzzK3jMj9P82RszMljf5+cQlnYwUIOKo4+Z6P1fZq5Gszlj6PN/kkowaKawl1oSSAf4tW/FzwWWAP8WoclVZov0BohAe2JhCX+YAAAAASUVORK5CYII=", "youtube": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAP1BMVEVHcEz/ADP/ADP/ADP/ADP/ADP/ADP/ADP/ADP/ADP/ADP/ADP/////ACL/DET/6+//d4z/RGP/ztf/p7b/H0lIm6rfAAAAC3RSTlMA8qrfw32QQV8rFe+8ZdcAAAFWSURBVFiF7ZbLcsMgDEVBCMQrduL4/7+10Ew8bhMEsbrowndnMzoj0FOpU6f+lWIg8tY6AERjjNY67VQ+y09EAGe9Jwrxl7ktRj8seBUa2r35uOleG8Ids0/JCe2fPhy3T0nowMMFlABQqWAkABNV+CD8r9JBkcQ+JVJeBvDtIEzTCMAqaB2ty+3SB7h2FKec730EsoA8Xy8dBKpmGlRARfAA0wPkvEycE0Y18+gJKE+xthF6BMA9hW4X8w5Q7nFtEQYB9R5CQF7e+zAKaIZzDMC84lAUmJTW/UTKbFH1M7Fcns9EtpjyfO9UU6ca+y0B2w1lyvNAR4F2S1u5GtrkmMk8YF57orgri+eCeDJF0WzEKJzOUMa76BWpbhiCR9DfKw4dJmh6bFmHI0nblgoHnNAQdqsmecBPNlUET+qNYgjkfVmZrSuCTfWr/CxHFF7W5FOn/kBfKO10MBVOgVMAAAAASUVORK5CYII="};
const ACTRESS_SNS_NAMES = {"x": "X", "instagram": "Instagram", "onlyfans": "OnlyFans", "fansly": "Fansly", "tiktok": "TikTok", "youtube": "YouTube"};
function actressForeignSnsHTML(m){
  const sns = Array.isArray(m.sns)? m.sns: [];
  if(!sns.length) return '';
  return '<div style="display:flex;gap:10px;margin:12px 4px 0;align-items:center">' + sns.map(s=> '<button class="actrefresh" style="width:48px;height:48px;padding:5px;display:flex;align-items:center;justify-content:center" title="' + esc(ACTRESS_SNS_NAMES[s.site] || s.site) + '" aria-label="' + esc(ACTRESS_SNS_NAMES[s.site] || s.site) + '" onclick="actressForeignVideoOpen(\'' + esc(s.url || '') + '\')"><img src="' + (ACTRESS_SNS_ICONS[s.site] || '') + '" alt="' + esc(ACTRESS_SNS_NAMES[s.site] || s.site) + '" style="width:34px;height:34px;object-fit:contain;border-radius:6px;pointer-events:none"></button>').join('') + '</div>';
}

/* 1人 / 対戦 switch (his correction 2026-12-24: not genres,
   solo vs with-partner). Classified from the work title.
   v7.550 (his word 2026-12-29): only with-partner works are
   shown, in the daily picks and on each person's page alike.
   Solo works stay in the data, just never displayed; the old
   全て / ソロ tabs are gone and stored values migrate. */
let actressForeignKind = storeGet('zukan.actressforeignkind') || 'partner';
if(['partner','memo'].indexOf(actressForeignKind) < 0) actressForeignKind = 'partner';
function setActressForeignKind(k){
  if(k !== 'partner' && k !== 'memo') k = 'partner';
  if(k !== 'memo') actressMemoEditReset();
  actressForeignKind = k; storeSet('zukan.actressforeignkind', k);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
/* v7.554: rejudged with more signals + solo veto (precision
   first: ambiguous stays hidden). The data side carries the
   judged kind/kindWhy per work; this title classifier is the
   fallback for works without a judged kind yet. */
const ACTRESS_PARTNER_RE = /blow ?job|deepthroat|cock|dick|\bfuck|sex|creampie|bwc|bbc|boyfriend|husband|partner|threesome|gang ?bang|\banal\b|cowgirl|doggy|missionary|hand ?job|tit ?job|swallow|facial|bukkake|orgy|lesbian|girl.?girl|riding|rides|pounding|railed|drilled|backshots|face ?fuck|throat|gagging|choking|spitroast|double penetration|\bdp\b|creampied|filled|stretch/i;
const ACTRESS_STRONG_RE = /\bgg\b|threeway|foursome|\bbbg\b|\bbgg\b|scissoring|strap ?-?on|eat each other|penetrate each other|girl on girl|share a dildo|double dildo|\bbj\b|blow ?job|rimjob|footjob|double ended dildo|slammed|pounded|pounds her|rammed|plowed|destroyed by|dominated by|banged|bangs .* by|\bcim\b|load on her .*face|who sucks better|hardcore collaboration|hard hookup|hookup with|make \w+ cum|cum in her|made his .* pregnant|used like a .* by|lose control under|broke her bed|masturbation with her friends|make their .* squirt|filled (by|with .*cum)|got filled|stretched by|filled her .* by/i;
const ACTRESS_CO_RE = /\b(?:[Aa]nd|[Ww]ith)\s+(?!Dildo\b|Vibrator\b|Her\b|Huge\b|Sex\b|Uses\b|Rides\b|Riding\b|Squirting\b|Teases\b|Blows\b|Oils\b|Sucks\b|Sucking\b|Hot\b|Wet\b|Red\b|Nude\b|Sloppy\b|Anal\b|Pink\b|Wall\b|Deep\b|Fuck\b|Joi\b|JOI\b|Girl\b|Girls\b|Pool\b|Shower\b|Bed\b)([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?|[A-Z][a-z]*\d|Littlepolishangel|Maddison Twins|her friends|her roommate)/;
const ACTRESS_CO_ACT_RE = /lesbian|threesome|foursome|gg\b|scissoring|strap|nuru|massage|dildo|masturbat|squirt|joi|submissive|dominated|penetrat|eat .* out|make out|collab/i;
const ACTRESS_SOLO_VETO_RE = /\bsolo\b|sex toys?|sex machine|\bjoi\b|jerk off instruction|masturbat|(dildo|vibrator).{0,30}(fuck|riding|rides|suck|stretch|play|masturbat|use|session)|(fuck|riding|rides|suck|stretch|anal|creampie).{0,30}(dildo|vibrator)|dildo (fuck|play|riding|masturbation|session|stretching|suck)|stretching (tight|her)|pussy stretching|controls your|for gooners|try not to cum|when you cum|worship you|let me worship/i;
const ACTRESS_WEAK_OLD_RE = /blow ?job|deepthroat|cock|dick|\bfuck|sex|creampie|bwc|bbc|boyfriend|husband|partner|threesome|gang ?bang|anal|cowgirl|doggy|missionary|hand ?job|tit ?job|swallow|facial|bukkake|orgy|lesbian|girl.?girl|pounding|railed|drilled|backshots|face ?fuck|gagging|choking|spitroast|double penetration|\bdp\b|creampied/i;
function actressForeignVideoKind(v){
  if(v && (v.kind === 'partner' || v.kind === 'solo')) return v.kind;
  const t = String((v && v.title) || '');
  const co = ACTRESS_CO_RE.test(t);
  if(ACTRESS_STRONG_RE.test(t)){
    if(/dildo (blowjob|footjob)|(blowjob|footjob) dildo|dildo a .*footjob/i.test(t) && !co) return 'solo';
    return 'partner';
  }
  if(ACTRESS_PARTNER_RE.test(t)){
    const veto = ACTRESS_SOLO_VETO_RE.test(t);
    const coAct = co && ACTRESS_CO_ACT_RE.test(t) && !/\bsolo\b/i.test(t);
    if(veto && !coAct) return 'solo';
    if(!ACTRESS_WEAK_OLD_RE.test(t) && !co) return 'solo';
    return 'partner';
  }
  return 'solo';
}
function actressForeignKindHTML(counts, withMemo){
  const tabs = [['partner','デュオ']];
  if(withMemo) tabs.push(['memo','メモ']);
  return '<div style="display:flex;gap:6px;margin:10px 4px 4px">'
    + tabs.map(o=>{
        const on = withMemo? actressForeignKind === o[0]: o[0] === 'partner';
        return '<button class="actrefresh" style="flex:1;min-width:0;padding:9px 0;white-space:nowrap;font-size:13px;letter-spacing:0;font-weight:' + (on? '700': '400') + ';' + (on? 'outline:2px solid #c9a227;outline-offset:-2px;': '') + '" onclick="setActressForeignKind(\'' + o[0] + '\')">' + o[1] + (counts && counts[o[0]] != null? '（' + counts[o[0]] + '）': '') + '</button>';
      }).join('')
    + '</div>';
}
function actressForeignVideosHTML(m){
  const vids = Array.isArray(m.videos)? m.videos: [];
  const counts = { all: vids.length, solo: 0, partner: 0 };
  vids.forEach(v=> counts[actressForeignVideoKind(v)]++);
  if(actressForeignKind === 'memo'){
    return '<div class="small" style="margin:4px 4px 8px;font-weight:700">メモ</div>'
      + actressForeignKindHTML(counts, true) + actressMemoHTML(m);
  }
  const shown = vids.map((v, vi)=> [v, vi]).filter(p=> actressForeignVideoKind(p[0]) === 'partner');
  let h = '<div class="modebar">' + MODES.map(mo=> '<button data-m="' + mo + '"' + (actressMode===mo? ' class="on"': '') + ' onclick="setActressMode(\'' + mo + '\')" aria-label="' + modeLabel(mo) + '">' + modeIcon(mo) + '</button>').join('') + '</div>'
    + '<div class="small" style="margin:4px 4px 8px;font-weight:700">作品（' + shown.length + '）</div>' + actressForeignKindHTML(counts, true)
    + (shown.length? '': '<div class="small" style="margin:8px 4px">該当する作品はまだありません。</div>')
    + '<div class="grid ' + actressMode + ' actgrid">';
  shown.forEach(p=>{ const v = p[0], vi = p[1];
    h += '<figure class="work actcard"><div class="ph" style="position:relative" onclick="actressForeignPlay(' + vi + ')">'
      + (v.img? '<img class="lazythumb" data-src="https://lh3.googleusercontent.com/d/' + encodeURIComponent(v.img) + '=w400" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover" alt="">': noPhotoHTML())
      + '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none"><span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;padding-left:3px">▶</span></span>'
      + '</div><figcaption><div class="sub" style="white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical" onclick="actressForeignPlay(' + vi + ')">' + esc(v.title || '') + '</div>'
      + '<div class="plrow"><span class="plcode">' + esc(v.site || '') + (v.dur? ' ' + esc(v.dur): '') + '</span></div></figcaption></figure>';
  });
  return h + '</div>';
}
function actressDetailSection(m, all, mainImg, activeTab){
  const actWiring = [], actNames = [], actMembers = [], actImgs = [];
  let html = '';
  if(activeTab === 'memo'){
    return { html: actressMemoHTML(m), actWiring, actNames, actMembers, actImgs, actMainWork: keyWork(mainImg, m.name) };
  }
  if(activeTab === 'photo'){
    html += (m.foreign? '': '<div class="actressmainph actmainph">' + imgHTML(keyWork(mainImg, m.name), IMG_SIZE.plate) + '</div>')
      + (m.foreign
        ? actressForeignSnsHTML(m) + '<div style="display:flex;gap:10px;margin:12px 4px 16px;align-items:center">' + [['pornhub','Pornhub'],['xvideos','XVideos'],['xhamster','xHamster'],['spankbang','SpankBang'],['eporner','Eporner']].map(s2=> '<button class="actrefresh" style="width:48px;height:48px;padding:5px;display:flex;align-items:center;justify-content:center" title="' + s2[1] + '" aria-label="' + s2[1] + 'で検索" onclick="actressForeignOpen(\'' + m.id + '\',\'' + s2[0] + '\')"><img src="' + ACTRESS_FOREIGN_SITE_ICONS[s2[0]] + '" alt="' + s2[1] + '" style="width:34px;height:34px;object-fit:contain;border-radius:6px;pointer-events:none"></button>').join('') + '</div>' + actressForeignVideosHTML(m)
        : '<div style="margin:12px 4px 16px"><button class="actrefresh" onclick="actressMissavOpenById(\'' + m.id + '\')">missav で開く（Brave）</button></div>')
      + (m.foreign? '': '<div class="grid ' + actressMode + ' actgrid">');
    (m.foreign? []: all.filter(g=> g !== mainImg)).forEach(g=>{
      const w = keyWork(g, m.name); actWiring.push(w); actNames.push(m.name); actMembers.push(m); actImgs.push(g);
      html += '<figure class="work actcard"><div class="ph">' + imgHTML(w, IMG_SIZE.thumb) + '</div></figure>';
    });
    if(!m.foreign) html += '</div>';
  } else {
    const gw = actressGwFor(m.name);
    const g = gw[activeTab];
    actressGwItems = [];
    html += '<div class="grid ' + actressMode + ' actgrid" style="margin-top:12px">';
    ((g && g.items) || []).forEach(it=>{
      const w = it.img? keyWork(it.img, it.title || it.code || ''): null;
      if(w){ actWiring.push(w); actNames.push(''); actMembers.push(null); actImgs.push(null); }
      actressGwItems.push(it);
      const gwi = actressGwItems.length - 1;
      html += '<figure class="work actcard" data-gwi="' + gwi + '"><div class="ph" onclick="actressGenreZoom(' + gwi + ')">' + (w? imgHTML(w, IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption>' + (it.title? '<div class="sub" onclick="actressGenreOpen(\'' + (it.url || '') + '\')">' + esc(it.title) + '</div>': '') + '<div class="plrow"><span class="plcode" onclick="actressGenreOpen(\'' + (it.url || '') + '\')">' + esc(it.code || '') + '</span>' + actressSampleBtn(it.code) + '</div></figcaption></figure>';
    });
    html += '</div>';
  }
  return { html, actWiring, actNames, actMembers, actImgs, actMainWork: keyWork(mainImg, m.name) };
}
function wireActressSection(root, out){
  root.querySelectorAll('.actgrid .imgholder').forEach((span, k)=>{
    const w = (out.actWiring || [])[k]; if(!w) return;
    span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w);
    const ph = span.closest('.ph');
    if(ph){ ph.style.cursor = 'pointer'; ph.addEventListener('click', ()=>{ const g = (out.actImgs || [])[k]; const mem = (out.actMembers || [])[k]; if(mem && g) setActressMain(mem.id, g); }); }
  });
  root.querySelectorAll('.actmainph .imgholder').forEach((span)=>{
    const w = out.actMainWork; if(!w) return;
    span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w);
  });
}
function setActressGenreTab(t){
  /* v5.82.171: partial swap — rebuild ONLY the section under the
     tab strip instead of the whole detail view. The full rebuild
     re-created the header, profile photo and strip on every tap,
     which flickered at the switch moment (his 2026-12-02 video
     report). The strip is left untouched, so its scroll position
     can no longer reset either (the v5.82.169 capture/restore is
     unnecessary now). Falls back to a full render when the
     section container is absent. */
  if(t !== 'memo') actressMemoEditReset();
  actressGenreTab = t;
  const body = document.getElementById('actsecbody');
  const m = actressDetailMember;
  if(!body || !m){ renderHumor(); return; }
  const gw = actressGwFor(m.name);
  const eff = (t === 'photo' || t === 'memo' || (typeof t === 'number' && gw[t]))? t: (gw.length? 0: 'photo');
  const strip = document.querySelector('#viewHumor .detailhead .dtabs');
  if(strip){ const btns = strip.querySelectorAll('button'); btns.forEach((b, i)=>{ const on = (eff === 'memo')? (i === btns.length - 1): (eff === 'photo')? (i === btns.length - 2): (i === eff); b.classList.toggle('on', !!on); }); if(strip._fadeUpd) strip._fadeUpd(); }
  const gal = m.foreign? (m.photos || []): ((guideData && guideData.actressGallery && Array.isArray(guideData.actressGallery[m.name]))? guideData.actressGallery[m.name]: []);
  const all = [m.img].concat(gal.filter((g, i)=> g && g !== m.img && gal.indexOf(g) === i));
  actressDetailAllImgs = all;
  const mainImg = (actressDetailImg && all.indexOf(actressDetailImg) >= 0)? actressDetailImg: m.img;
  const sec = actressDetailSection(m, all, mainImg, eff);
  body.innerHTML = sec.html;
  wireActressSection(body, sec);
  wireLazyThumbs(body);
  if(typeof mqScan === 'function') mqScan();
}

function openActressDetail(id, imgSel){
  if(actressDetailId !== id) actressListScrollY = window.scrollY;
  actressDetailId = id; actressDetailImg = imgSel || null;
  actressGenreTab = null; actressMemoEditReset();
  renderHumor(); window.scrollTo(0, 0);
}
/* His call (2026-11-30): tapping a photo in the detail grid makes it
   her main photo (サムネ) — persisted on-device, applied to the list
   cards and the detail alike. */
function actressMainGet(){
  try{ return JSON.parse(localStorage.getItem('zukan.actressmain.v1') || '{}'); }catch(e){ return {}; }
}
function actressApplyMain(m){
  const o = actressMainGet();
  if(o[m.id] && o[m.id] !== m.img) return Object.assign({}, m, { img: o[m.id] });
  return m;
}
function setActressMain(id, img){
  const o = actressMainGet(); o[id] = img;
  try{ localStorage.setItem('zukan.actressmain.v1', JSON.stringify(o)); }catch(e){}
  actressDetailImg = img;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function closeActressDetail(){
  actressDetailId = null; actressDetailImg = null; actressDetailMember = null; actressMemoEditReset();
  renderHumor(); window.scrollTo(0, actressListScrollY || 0);
}
function setActressTab(t){
  actressTab = t; storeSet('zukan.actresstab.v2', t);
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
/* v5.82.83: the 未登録 tab is a candidate pool. The live
   pool rides production.json's actressPool {version,
   items} (fetched by guideEnsure with no-cache) and is
   cached on-device; the baked seed is pool version 0.
   Adopting a newer pool first graduates the outgoing
   pool's checked members into the like side (stored
   on-device as full records); the rest simply go. */
let actressPoolMsg = '';
let actressPoolPending = false;
let actressPoolSeenVer = -1;
let actressById = {};
function actressPoolCacheGet(){ try{ const p = JSON.parse(localStorage.getItem('actressPool') || 'null'); return (p && Array.isArray(p.items) && p.items.length)? p: null; }catch(e){ return null; } }
function actressGradsGet(){ try{ const g = JSON.parse(localStorage.getItem('actressGrads') || '[]'); return Array.isArray(g)? g: []; }catch(e){ return []; } }
function actressPoolAdopt(remote){
  /* Flush the current pool: checked members graduate to like
     (full records on-device), unchecked are discarded, and the
     next batch takes their place. */
  let cur = actressPoolCacheGet() || { version: 0, items: ACTRESS_POOL_SEED };
  if(!remote || !Array.isArray(remote.items) || !remote.items.length || !(remote.version > cur.version)) return cur;
  const checks = actressChecksGet();
  const grads = actressGradsGet();
  const have = new Set(grads.map(g=> g.id));
  cur.items.forEach(m=>{ if(checks[m.id] && !have.has(m.id)){ grads.push(m); have.add(m.id); } });
  try{ localStorage.setItem('actressGrads', JSON.stringify(grads)); }catch(e){}
  cur = { version: remote.version, items: remote.items };
  try{ localStorage.setItem('actressPool', JSON.stringify(cur)); }catch(e){}
  return cur;
}
function actressPoolGet(){
  const remote = (guideData && guideData.actressPool && Array.isArray(guideData.actressPool.items) && guideData.actressPool.items.length)? guideData.actressPool: null;
  return actressPoolAdopt(remote);
}
function actressRefreshPool(){
  /* The pool now rides the private relay file, not the public
     guide data — re-fetch that file (force) and let
     actressPoolGet adopt a newer version (graduating checked
     members as before). */
  actressPoolPending = true;
  actressPoolMsg = '新しいリストを確認しています…';
  const seenVer = actressPoolGet().version;
  renderHumor();
  actressPrivateEnsure(true).then(ok=>{
    actressPoolPending = false;
    /* The next batch waits in the private file as
       actressPoolNext; only this button advances to it. */
    const next = (actressPrivatePending && actressPrivatePending.actressPoolNext)? actressPrivatePending.actressPoolNext: null;
    const pool = ok? actressPoolAdopt(next): actressPoolGet();
    actressPoolMsg = !ok? '新しいリストを確認できませんでした（通信エラー）': (pool.version > seenVer? '新しいリスト（' + pool.items.length + '人）に入れ替わりました。チェックした人は like に移っています。': '新しいリストはまだ届いていません');
    if(currentView === 'charm' && charmTab === 'actress') renderHumor();
  });
}
function renderCharmActress(){
  const checks = actressChecksGet();
  const actWiring = [];
  const actNames = [];
  const actMembers = [];
  const actUrls = [];
  const foreign = actressRegion === 'foreign';
  const pool = foreign? { version: 0, items: [] }: actressPoolGet();
  actressPoolSeenVer = pool.version;
  const likeItems = foreign? []: (ACTRESS_BATCHES.find(b=> b.label === 'like') || { items: [] }).items.slice();
  const likeIds = new Set(likeItems.map(m=> m.id));
  /* v5.82.143: dedupe by name as well as id — the same person
     can arrive under a pool id and a like id (his duplicate
     report: pool 4's member vs the like copy added later). */
  const likeNames = new Set(likeItems.map(m=> m.name));
  if(!foreign) actressGradsGet().forEach(m=>{ if(!likeIds.has(m.id) && !likeNames.has(m.name)){ likeItems.push(m); likeIds.add(m.id); likeNames.add(m.name); } });
  /* v5.82.108: checked pool members already belong to the
     like list (his call) — 未登録 shows only the unchecked. */
  pool.items.forEach(m=>{ if(checks[m.id] && !likeIds.has(m.id) && !likeNames.has(m.name)){ likeItems.push(m); likeIds.add(m.id); likeNames.add(m.name); } });
  if(!foreign) actressFavsGet().forEach(f=>{ if(!likeNames.has(f.name)){ const fm = { id: 'fav-' + f.name, name: f.name, img: f.img || '' }; likeItems.push(fm); likeIds.add(fm.id); likeNames.add(f.name); } });
  let newItems = pool.items.filter(m=> !checks[m.id]);
  if(foreign){
    actressForeignMembers().forEach(m=>{ if(checks[m.id]){ likeItems.push(m); likeIds.add(m.id); likeNames.add(m.name); } else newItems.push(m); });
  }
  for(let i = 0; i < likeItems.length; i++) likeItems[i] = actressApplyMain(likeItems[i]);
  for(let i = 0; i < newItems.length; i++) newItems[i] = actressApplyMain(newItems[i]);
  actressById = {};
  likeItems.forEach(m=>{ actressById[m.id] = m; });
  newItems.forEach(m=>{ actressById[m.id] = m; });
  const subSeg = '<div class="wrrow"><div class="seg mini" role="group" aria-label="Secret切替">'
    + '<button class="' + (actressSubTab === 'today'? 'on': '') + '" onclick="setActressSubTab(\'today\')">今日のおすすめ</button>'
    + '<button class="' + (actressSubTab === 'list'? 'on': '') + '" onclick="setActressSubTab(\'list\')">女優リスト</button>'
    + '<button class="' + (actressSubTab === 'playlists'? 'on': '') + '" onclick="setActressSubTab(\'playlists\')">プレイリスト</button>'
    + '<button class="' + (actressSubTab === 'genres'? 'on': '') + '" onclick="setActressSubTab(\'genres\')">ジャンル別</button>'
    + '</div></div>';
  if(foreign && actressSubTab === 'today') return renderActressForeignToday(subSeg);
  if(foreign && actressSubTab === 'playlists') return actressForeignEmpty(subSeg, '海外のプレイリストはまだ届いていません。');
  if(foreign && actressSubTab === 'genres') return actressForeignEmpty(subSeg, '海外のジャンルは指定待ちです。');
  if(actressSubTab === 'today') return renderActressToday(subSeg);
  if(actressSubTab === 'playlists') return renderActressPlaylists(subSeg);
  if(actressSubTab === 'genres') return renderActressGenres(subSeg);
  if(actressDetailId && actressById[actressDetailId]) return renderActressDetail(actressById[actressDetailId], subSeg, checks);
  const allItems = likeItems.concat(newItems.filter(m=> !likeItems.some(l=> l.id === m.id || l.name === m.name)));
  const items = actressSortedList(actressTab === 'like'? likeItems: actressTab === 'all'? allItems: newItems);
  let html = '<div class="modebar">' + MODES.map(mo=> '<button data-m="' + mo + '"' + (actressMode===mo? ' class="on"': '') + ' onclick="setActressMode(\'' + mo + '\')" aria-label="' + modeLabel(mo) + '">' + modeIcon(mo) + '</button>').join('') + '</div>';
  html += subSeg;
  html += '<div class="searchrow"><div class="searchwrap"><input type="search" id="actsearchbox" placeholder="名前から検索" value="' + esc(actressQuery) + '" oninput="onActressSearch(this.value)"><button id="actsearchclear" class="searchclear' + (actressQuery? '': ' hidden') + '" onclick="clearActressSearch()" aria-label="検索をクリア"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>';
  html += '<div class="wrrow"><div class="seg mini" role="group" aria-label="リスト切替">'
    + '<button class="' + (actressTab === 'new'? 'on': '') + '" onclick="setActressTab(\'new\')">未登録（' + newItems.length + '）</button>'
    + '<button class="' + (actressTab === 'like'? 'on': '') + '" onclick="setActressTab(\'like\')">like（' + likeItems.length + '）</button>'
    + '<button class="' + (actressTab === 'all'? 'on': '') + '" onclick="setActressTab(\'all\')">全て（' + allItems.length + '）</button>'
    + '</div></div>';
  html += '<div class="wrrow"><div class="seg mini" role="group" aria-label="並び替え">'
    + '<button class="' + (actressSort === 'reg'? 'on': '') + '" onclick="setActressSort(\'reg\')">登録順</button>'
    + '<button class="' + (actressSort === 'name'? 'on': '') + '" onclick="setActressSort(\'name\')">名前順</button>'
    + '<button class="' + (actressSort === 'age'? 'on': '') + '" onclick="setActressSort(\'age\')">年齢順</button>'
    + '<button class="' + (actressSort === 'debut'? 'on': '') + '" onclick="setActressSort(\'debut\')">デビュー順</button>'
    + '<button onclick="toggleActressSortDir()">' + (actressSortDir === 'asc'? '昇順 ▲': '降順 ▼') + '</button>'
    + '</div></div>';
  html += '<div class="grid ' + actressMode + ' actgrid">';
  items.forEach((m, mord)=>{
    const on = !!checks[m.id];
    const meta = (guideData && guideData.actressMeta && guideData.actressMeta[m.name]) || {};
    const age = actressAge(meta.birth);
    const star = '<button class="actstar' + (on? ' on': '') + '" onclick="event.stopPropagation(); toggleActressCheck(\'' + m.id + '\')" aria-label="好き">' + (on? '★': '☆') + '</button>';
    const cap = '<figcaption><div class="actnmrow"><div class="nm">' + esc(m.name) + '</div>' + (age != null? '<span class="actage">' + age + '歳</span>': '') + '</div></figcaption>';
    const kana = meta.kana || '';
    const gwNone = !(guideData && guideData.actressGenreWorks && Array.isArray(guideData.actressGenreWorks[m.name]) && guideData.actressGenreWorks[m.name].length);
    const ahide = actressQuery && !(()=>{ const fs = [normSearch(m.name), normSearch(kana)].filter(Boolean); return actressQuery.split(/\s+/).map(normSearch).filter(Boolean).every(t=> fs.some(x=> x.indexOf(t) >= 0) || romajiToKanaVariants(t).some(kv=>{ const nk = normSearch(kv); return nk && fs.some(x=> x.indexOf(nk) >= 0); })); })();
    if(!m.img){ html += '<figure class="work actcard' + (on? ' on': '') + (gwNone? ' gwnone': '') + '" data-aname="' + esc(m.name) + '" data-akana="' + esc(kana) + '" data-aord="' + mord + '"' + (ahide? ' style="display:none"': '') + '><div class="ph noplate">' + noPhotoHTML() + star + '</div>' + cap + '</figure>'; return; }
    const w = keyWork(m.img, m.name); actWiring.push(w); actNames.push(m.name); actMembers.push(m); actUrls.push(m.foreign? 'https://www.pornhub.com/video/search?search=' + encodeURIComponent(String(m.name).toLowerCase().replace(/ /g, '+')): null);
    html += '<figure class="work actcard' + (on? ' on': '') + (gwNone? ' gwnone': '') + '" data-aname="' + esc(m.name) + '" data-akana="' + esc(kana) + '" data-aord="' + mord + '"' + (ahide? ' style="display:none"': '') + '><div class="ph">' + imgHTML(w, IMG_SIZE.thumb) + star + '</div>' + cap + '</figure>';
  });
  html += '</div>';
  html += '<div class="actrefreshwrap"><button class="actrefresh" onclick="toggleActressReqForm()">女優をリクエスト</button>'
    + (actressReqFormOpen? '<div style="display:flex; gap:8px; margin-top:10px"><input id="actressreqname" type="text" placeholder="女優の名前" style="flex:1; min-width:0; font-size:16px; padding:10px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink)"><button class="actrefresh" onclick="submitActressRequest()">送る</button></div>': '')
    + '</div>';
  if(actressTab === 'new' && !foreign){
    html += '<div class="actrefreshwrap"><button class="actrefresh" onclick="actressRefreshPool()">リストを更新する</button>'
      + (actressPoolMsg? '<div class="actpoolmsg">' + esc(actressPoolMsg) + '</div>': '') + '</div>';
  }
  return { html, wiring: [], actWiring, actNames, actMembers, actUrls };
}
/* v5.82.109: name tap opens a detail sheet — big photo, the
   person's other photos (production.json's actressGallery,
   name-keyed Drive fileIds), a 好き toggle and the missav
   button. One photo alone does not tell him enough (his
   words), so the gallery is the point of the sheet. */
/* v5.82.189: long-press a work in an actress's genre list to edit
   which of his genres it belongs to. The popup lists ALL 28 genres
   with checkboxes; memberships are stored on-device
   (zukan.actressgwedit.v1 = {name: {CODE: [genre,...]}}) and merged
   over the shipped data by actressGwFor, so the shipped shelves stay
   the base and his edits ride on top. */
const ACTRESS_GENRES_ALL = ['乳首責め','姉','妹','媚薬','快楽堕ち','痴女','誘惑','NTR','逆NTR','浮気不倫','尺八','小悪魔','発情','乳首舐め騎乗位','射精管理','わからせ','奉仕','甘々','オナホ','家庭教師','先輩','後輩','同窓会','サークル','中出し','ナース','エステ','上司','ジャンルなし'];
let actressGwLpAt = 0;
function actressGwEditsGet(){ try{ const j = JSON.parse(localStorage.getItem('zukan.actressgwedit.v1') || '{}'); return (j && typeof j === 'object')? j: {}; }catch(e){ return {}; } }
function actressGwEditsSet(o){ try{ localStorage.setItem('zukan.actressgwedit.v1', JSON.stringify(o)); }catch(e){} }
function actressGwBase(name){ return (guideData && guideData.actressGenreWorks && Array.isArray(guideData.actressGenreWorks[name]))? guideData.actressGenreWorks[name]: []; }
function actressGwFor(name){
  const base = actressGwBase(name);
  const edits = (actressGwEditsGet()[name]) || {};
  if(!Object.keys(edits).length) return base;
  const itemByCode = {};
  base.forEach(g=> (g.items || []).forEach(it=>{ const c = (it.code || '').toUpperCase(); if(c && !itemByCode[c]) itemByCode[c] = it; }));
  const out = [];
  ACTRESS_GENRES_ALL.forEach(genre=>{
    const items = [];
    base.forEach(g=>{ if(g.genre !== genre) return; (g.items || []).forEach(it=>{ const c = (it.code || '').toUpperCase(); if(!(c in edits)) items.push(it); }); });
    Object.keys(edits).forEach(c=>{ if(edits[c].indexOf(genre) >= 0 && itemByCode[c]) items.push(itemByCode[c]); });
    if(items.length) out.push({ genre: genre, items: items });
  });
  return out;
}
function actressGwGenresOf(name, code){
  const c = (code || '').toUpperCase(); const set = [];
  actressGwFor(name).forEach(g=>{ if((g.items || []).some(it=> (it.code || '').toUpperCase() === c)) set.push(g.genre); });
  return set;
}
let actressGwEditCtx = null;
function openActressGwEdit(gwi){
  const it = actressGwItems[gwi];
  const m = actressDetailMember || (it && it._name? { name: it._name }: null);
  if(!m || !it) return;
  actressGwLpAt = Date.now();
  const code = (it.code || '').toUpperCase();
  actressGwEditCtx = { name: m.name, code: code, set: actressGwGenresOf(m.name, code) };
  let pop = document.getElementById('gweditpop');
  if(pop) pop.remove();
  pop = document.createElement('div'); pop.id = 'gweditpop';
  const rows = ACTRESS_GENRES_ALL.map(g=> '<label class="gwedrow"><span>' + esc(g) + '</span><input type="checkbox" data-g="' + esc(g) + '"' + (actressGwEditCtx.set.indexOf(g) >= 0? ' checked': '') + '></label>').join('');
  pop.innerHTML = '<div class="gwedbackdrop" onclick="closeActressGwEdit()"></div><div class="gwedsheet"><div class="gwedhead"><div class="gwedcode">' + esc(code) + '</div><div class="gwedtitle">' + esc(it.title || '') + '</div></div><div class="gwedlist">' + rows + '</div><button class="gweddone" onclick="closeActressGwEdit()">完了</button></div>';
  document.body.appendChild(pop);
  pop.querySelectorAll('input[type=checkbox]').forEach(cb=> cb.addEventListener('change', ()=> toggleActressGwGenre(cb.getAttribute('data-g'), cb.checked)));
}
function toggleActressGwGenre(genre, on){
  const ctx = actressGwEditCtx; if(!ctx) return;
  const i = ctx.set.indexOf(genre);
  if(on && i < 0) ctx.set.push(genre);
  if(!on && i >= 0) ctx.set.splice(i, 1);
  ctx.set = ACTRESS_GENRES_ALL.filter(g=> ctx.set.indexOf(g) >= 0);
  const baseSet = []; actressGwBase(ctx.name).forEach(g=>{ if((g.items || []).some(it=> (it.code || '').toUpperCase() === ctx.code)) baseSet.push(g.genre); });
  const edits = actressGwEditsGet();
  const same = baseSet.length === ctx.set.length && baseSet.every(g=> ctx.set.indexOf(g) >= 0);
  if(same){ if(edits[ctx.name]) delete edits[ctx.name][ctx.code]; }
  else { if(!edits[ctx.name]) edits[ctx.name] = {}; edits[ctx.name][ctx.code] = ctx.set.slice(); }
  if(edits[ctx.name] && !Object.keys(edits[ctx.name]).length) delete edits[ctx.name];
  actressGwEditsSet(edits);
}
function closeActressGwEdit(){
  const pop = document.getElementById('gweditpop'); if(pop) pop.remove();
  actressGwEditCtx = null;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
/* delegated long-press on genre work cards */
(function(){
  let timer = null;
  const clear = ()=>{ if(timer){ clearTimeout(timer); timer = null; } };
  document.addEventListener('pointerdown', e=>{
    const f = e.target && e.target.closest? e.target.closest('#actsecbody figure[data-gwi]'): null;
    if(!f) return;
    clear();
    const gwi = parseInt(f.getAttribute('data-gwi'), 10);
    timer = setTimeout(()=>{ timer = null; openActressGwEdit(gwi); }, 550);
  }, { passive: true });
  ['pointerup','pointercancel','pointermove'].forEach(ev=> document.addEventListener(ev, clear, { passive: true }));
  document.addEventListener('contextmenu', e=>{ if(e.target && e.target.closest && e.target.closest('#actsecbody figure[data-gwi]')) e.preventDefault(); });
})();
let actressGwItems = [];
function actressGenreZoom(i){ if(Date.now() - actressGwLpAt < 900) return; const it = actressGwItems[i]; if(!it || !it.img) return; openViewer([keyWork(it.img, it.title || it.code || '', { code: it.code || '', title: it.title || '', img: it.img, url: it.url || '' })], 0, null); }
function actressGenreOpen(url){ if(Date.now() - actressGwLpAt < 900) return;
  if(!url) return;
  location.href = 'brave://open-url?url=' + encodeURIComponent(url) + '&private=true';
  setTimeout(()=>{ if(document.visibilityState === 'visible') window.open(url, '_blank'); }, 1200);
}
function actressSampleUrl(code){
  const m = /^([A-Za-z][A-Za-z0-9]*)-(\d+)$/.exec((code || '').trim());
  if(!m) return '';
  const num = ('00000' + m[2]).slice(-Math.max(5, m[2].length));
  const cid = m[1].toLowerCase() + num;
  return 'https://cc3001.dmm.co.jp/litevideo/freepv/' + cid.charAt(0) + '/' + cid.slice(0, 3) + '/' + cid + '/' + cid + '_sm_w.mp4';
}
function actressSampleBtn(code){
  if(!actressSampleUrl(code)) return '';
  return '<button class="plsample" data-code="' + esc(code) + '" aria-label="サンプル再生" onclick="event.stopPropagation(); actressSampleOpen(this)">▶</button>';
}
function actressSampleOpen(btn){
  const u = actressSampleUrl(btn.getAttribute('data-code')); if(!u) return;
  closeActressSample();
  const pop = document.createElement('div'); pop.id = 'samplepop';
  pop.innerHTML = '<div class="gwedbackdrop" onclick="closeActressSample()"></div><div class="samplebox"><video controls autoplay playsinline src="' + u + '"></video><div class="samplemsg" style="display:none">この作品のサンプルは見つからなかった</div><button class="gweddone" onclick="closeActressSample()">閉じる</button></div>';
  document.body.appendChild(pop);
  const v = pop.querySelector('video');
  v.addEventListener('error', ()=>{ v.style.display = 'none'; pop.querySelector('.samplemsg').style.display = 'block'; });
}
function closeActressSample(){
  const p = document.getElementById('samplepop'); if(!p) return;
  const v = p.querySelector('video'); if(v){ try{ v.pause(); }catch(e){} v.removeAttribute('src'); try{ v.load(); }catch(e){} }
  p.remove();
}
function actressForeignOpen(id, site){
  const m = actressById[id]; if(!m) return;
  const q = encodeURIComponent(String(m.name).toLowerCase().replace(/ /g, '+'));
  const targets = {
    pornhub: 'https://www.pornhub.com/video/search?search=' + q,
    xvideos: 'https://www.xvideos.com/?k=' + q,
    xhamster: 'https://xhamster.com/search/' + q,
    spankbang: 'https://spankbang.com/s/' + q + '/',
    eporner: 'https://www.eporner.com/search/' + q + '/'
  };
  const target = targets[site] || targets.pornhub;
  location.href = 'brave://open-url?url=' + encodeURIComponent(target) + '&private=true';
}
function actressMissavOpenById(id){
  const m = actressById[id]; if(!m) return;
  const target = 'https://missav.ws/ja/actresses/' + encodeURIComponent(m.name);
  location.href = 'brave://open-url?url=' + encodeURIComponent(target) + '&private=true';
  setTimeout(()=>{ if(document.visibilityState === 'visible') window.open(target, '_blank'); }, 1200);
}
/* v5.82.110: the actress detail is a full page in the artist
   page's own form (his order: 「作家図鑑と同じにして」) —
   .detailhead with the ‹ 一覧へ戻る bar, .dname, the .profband
   (portrait thumb + 年齢/身長/デビュー fact rows from
   production.json's actressMeta) and a .dtabs strip; below it
   the selected photo large (whole photo, contain — the old
   sheet's cover crop was 「アップすぎ」) and the photo grid.
   Tapping a grid photo makes it the large one. */
let actressDetailMainImg = null;
let actressDetailAllImgs = [];
function actressProfileZoom(){
  const m = actressDetailMember; if(!m) return;
  const all = (actressDetailAllImgs && actressDetailAllImgs.length)? actressDetailAllImgs: [m.img];
  let cur = actressDetailMainImg || m.img;
  if(all.indexOf(cur) < 0) cur = all[0];
  closeActressProfileZoom();
  const pop = document.createElement('div'); pop.id = 'actzoompop';
  pop.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:calc(env(safe-area-inset-top,0px) + 12px) 12px calc(env(safe-area-inset-bottom,0px) + 12px);box-sizing:border-box';
  const big = document.createElement('img');
  big.style.cssText = 'max-width:100%;height:calc(100dvh - 190px);max-height:calc(100dvh - 190px);object-fit:contain;border-radius:10px;flex:0 1 auto;min-height:0';
  big.fetchPriority = 'high';
  big.src = 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(cur) + '=w1200';
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;width:100%;max-width:100%;margin-top:10px;padding:6px 2px;box-sizing:border-box;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;flex:0 0 auto';
  all.forEach(g=>{
    const t = document.createElement('img');
    t.className = 'lazythumb'; t.loading = 'lazy'; t.decoding = 'async';
    t.dataset.src = 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(g) + '=w200';
    t.style.cssText = 'width:64px;height:64px;object-fit:cover;border-radius:8px;flex:0 0 auto;cursor:pointer;border:2px solid ' + (g === cur? '#fff': 'transparent');
    t.addEventListener('click', ev=>{ ev.stopPropagation(); cur = g; big.src = 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(g) + '=w1200'; row.querySelectorAll('img').forEach(x=> x.style.borderColor = 'transparent'); t.style.borderColor = '#fff'; counter.textContent = (all.indexOf(g) + 1) + ' / ' + all.length; });
    row.appendChild(t);
  });
  const counter = document.createElement('div');
  counter.style.cssText = 'color:#fff;font-size:13px;margin-top:8px;flex:0 0 auto';
  counter.textContent = (all.indexOf(cur) + 1) + ' / ' + all.length;
  pop.appendChild(big); pop.appendChild(counter); pop.appendChild(row);
  wireLazyThumbs(row);
  const sel = row.children[all.indexOf(cur)]; if(sel) setTimeout(()=> sel.scrollIntoView({ inline: 'center', block: 'nearest' }), 50);
  pop.addEventListener('click', closeActressProfileZoom);
  document.body.appendChild(pop);
}
function closeActressProfileZoom(){ const p = document.getElementById('actzoompop'); if(p) p.remove(); }
let actressForeignTodayPicks = [];
function renderActressForeignToday(subSeg){
  /* 海外 今日のおすすめ: date-seeded daily picks (32) across all
     foreign with-partner works only (v7.550). Stable within the day. */
  const members = actressForeignMembers().filter(m=> (m.videos || []).length);
  const pool = [];
  members.forEach(m=> m.videos.forEach((v, vi)=>{ if(actressForeignVideoKind(v) === 'partner') pool.push({ m, v, vi }); }));
  const now = new Date();
  const dayKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
  let seed = 7; const sk = 'foreign-' + dayKey;
  for(let i = 0; i < sk.length; i++) seed = (seed * 31 + sk.charCodeAt(i)) >>> 0;
  const rnd = ()=>{ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for(let i = pool.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  /* spread across people: cap 6 per person in the first pass */
  const picks = [], per = {};
  pool.forEach(p=>{ if(picks.length < 32 && (per[p.m.name] || 0) < 6){ picks.push(p); per[p.m.name] = (per[p.m.name] || 0) + 1; } });
  if(picks.length < 32) pool.forEach(p=>{ if(picks.length < 32 && picks.indexOf(p) < 0) picks.push(p); });
  actressForeignTodayPicks = picks;
  let html = subSeg + actressForeignKindHTML(null) + '<div class="small" style="margin:2px 4px 10px">' + esc(dayKey) + ' のおすすめ（海外・' + picks.length + '本）</div>';
  if(!picks.length) html += '<div class="small" style="margin:4px">海外のおすすめはまだ届いていません。</div>';
  html += '<div class="grid ' + actressMode + ' actgrid">';
  picks.forEach((p, pi)=>{
    const v = p.v;
    html += '<figure class="work actcard"><div class="ph" style="position:relative" onclick="actressForeignTodayPlay(' + pi + ')">'
      + (v.img? '<img class="lazythumb" data-src="https://lh3.googleusercontent.com/d/' + encodeURIComponent(v.img) + '=w400" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover" alt="">': noPhotoHTML())
      + '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none"><span style="width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;padding-left:3px">▶</span></span>'
      + '</div><figcaption><div class="sub" style="white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical" onclick="actressForeignTodayPlay(' + pi + ')">' + esc(v.title || '') + '</div>'
      + '<div class="plwho">' + esc(p.m.name) + '</div>'
      + '<div class="plrow"><span class="plcode">' + esc(v.site || '') + (v.dur? ' ' + esc(v.dur): '') + '</span></div></figcaption></figure>';
  });
  html += '</div>';
  return { html, wiring: [], actWiring: [], actNames: [], actMembers: [], actUrls: [] };
}
function actressForeignTodayPlay(pi){
  const p = actressForeignTodayPicks[pi]; if(!p) return;
  actressDetailMember = p.m;
  actressForeignPlay(p.vi);
}
/* Direct-stream resolvers: embed iframes (ThotPlay etc.) show an
   advertising landing page on his device, so resolve the real
   HLS/mp4 at play time and use native <video>. */
function actMd5(bytes){
  const S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K=[]; for(let i=0;i<64;i++) K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296);
  const msg=Array.from(bytes); const bitLen=msg.length*8;
  msg.push(0x80); while(msg.length%64!==56) msg.push(0);
  for(let i=0;i<8;i++) msg.push(Math.floor(bitLen/Math.pow(2,8*i))%256);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  const rot=(x,c)=>(x<<c)|(x>>>(32-c));
  for(let off=0;off<msg.length;off+=64){
    const M=[]; for(let i=0;i<16;i++) M[i]=msg[off+i*4]|(msg[off+i*4+1]<<8)|(msg[off+i*4+2]<<16)|(msg[off+i*4+3]<<24);
    let A=a0,B=b0,C=c0,D=d0;
    for(let i=0;i<64;i++){
      let F,g;
      if(i<16){ F=(B&C)|(~B&D); g=i; }
      else if(i<32){ F=(D&B)|(~D&C); g=(5*i+1)%16; }
      else if(i<48){ F=B^C^D; g=(3*i+5)%16; }
      else { F=C^(B|~D); g=(7*i)%16; }
      const tmp=D; D=C; C=B;
      B=(B+rot((A+F+K[i]+M[g])|0,S[i]))|0; A=tmp;
    }
    a0=(a0+A)|0; b0=(b0+B)|0; c0=(c0+C)|0; d0=(d0+D)|0;
  }
  const out=[]; [a0,b0,c0,d0].forEach(x=>{ for(let i=0;i<4;i++) out.push((x>>(8*i))&255); });
  return new Uint8Array(out);
}
async function actDecryptCryptoJS(encB64, passphrase){
  const raw=Uint8Array.from(atob(encB64), c=>c.charCodeAt(0));
  const salt=raw.subarray(8,16), data=raw.subarray(16);
  const pw=new TextEncoder().encode(passphrase);
  let derived=new Uint8Array(0), prev=new Uint8Array(0);
  while(derived.length<48){
    const buf=new Uint8Array(prev.length+pw.length+salt.length);
    buf.set(prev,0); buf.set(pw,prev.length); buf.set(salt,prev.length+pw.length);
    prev=actMd5(buf);
    const nd=new Uint8Array(derived.length+prev.length);
    nd.set(derived,0); nd.set(prev,derived.length); derived=nd;
  }
  const key=await crypto.subtle.importKey('raw',derived.subarray(0,32),{name:'AES-CBC'},false,['decrypt']);
  const pt=await crypto.subtle.decrypt({name:'AES-CBC',iv:derived.subarray(32,48)},key,data);
  return new TextDecoder().decode(pt);
}
async function actressForeignResolveStream(v){
  if(v.stream) return v.stream;
  const embed=v.embed||'';
  if(embed.indexOf('thotplay.com/e/')>=0){
    const html=await (await fetch(embed,{referrerPolicy:'no-referrer'})).text(); /* thotplay serves its ad landing page when Referer is github.io; no-referrer gets the real player page (2026-12-24 device bug: resolve failed -> Brave) */
    const enc=(html.match(/videoURL = '([^']+)'/)||[])[1];
    const key=(html.match(/decryptLink\(videoURL, '([^']+)'\)/)||[])[1];
    if(!enc||!key) throw new Error('resolve');
    return await actDecryptCryptoJS(enc,key);
  }
  if(embed.indexOf('vidara.to/e/')>=0){
    const code=embed.split('/e/')[1].split(/[?#]/)[0];
    const res=await fetch('https://vidara.to/api/stream',{method:'POST',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({filecode:code,device:'mobile',codecs:[]})});
    const j=await res.json();
    if(!j.streaming_url) throw new Error('resolve');
    return j.streaming_url;
  }
  return null;
}
function actressForeignPlay(vi){
  const m = actressDetailMember; if(!m || !m.videos || !m.videos[vi]) return;
  const v = m.videos[vi];
  if(!v.stream && !v.embed){ actressForeignVideoOpen(v.url || ''); return; }
  closeActressForeignPlay();
  const pop = document.createElement('div'); pop.id = 'actplaypop';
  pop.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;box-sizing:border-box';
  const title = document.createElement('div');
  title.style.cssText = 'color:#fff;font-size:13px;margin:0 0 10px;max-width:100%;text-align:center;line-height:1.4';
  title.textContent = v.title || '';
  const box = document.createElement('div');
  box.style.cssText = 'position:relative;width:100%;max-width:960px;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden';
  if(v.img){ const im = document.createElement('img'); im.src = 'https://lh3.googleusercontent.com/d/' + encodeURIComponent(v.img) + '=w800'; im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'; box.appendChild(im); }
  const btn = document.createElement('button');
  btn.textContent = '▶';
  btn.setAttribute('aria-label', '再生');
  btn.style.cssText = 'position:absolute;inset:0;margin:auto;width:76px;height:76px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:32px;padding-left:6px;cursor:pointer';
  btn.addEventListener('click', async ev=>{
    ev.stopPropagation();
    btn.textContent = '…';
    let stream = null;
    try { stream = await actressForeignResolveStream(v); } catch(e) { stream = null; }
    if(!stream){ actressForeignVideoOpen(v.url || v.embed || ''); return; }
    box.innerHTML = '';
    const vid = document.createElement('video');
    vid.referrerPolicy = 'no-referrer'; vid.src = stream; vid.controls = true; vid.playsInline = true; vid.autoplay = true;
    vid.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
    box.appendChild(vid);
    const pr = vid.play(); if(pr && pr.catch) pr.catch(()=>{});
  });
  box.appendChild(btn);
  const bar = document.createElement('div');
  bar.style.cssText = 'display:flex;gap:10px;margin-top:14px';
  const brave = document.createElement('button');
  brave.textContent = 'Braveで開く';
  brave.style.cssText = 'padding:10px 18px;border-radius:8px;border:1px solid #555;background:#222;color:#fff;font-size:14px;cursor:pointer';
  brave.addEventListener('click', ev=>{ ev.stopPropagation(); actressForeignVideoOpen(v.url || ''); });
  const close = document.createElement('button');
  close.textContent = '閉じる';
  close.style.cssText = brave.style.cssText;
  close.addEventListener('click', ev=>{ ev.stopPropagation(); closeActressForeignPlay(); });
  bar.appendChild(brave); bar.appendChild(close);
  pop.appendChild(title); pop.appendChild(box); pop.appendChild(bar);
  pop.addEventListener('click', closeActressForeignPlay);
  document.body.appendChild(pop);
}
function closeActressForeignPlay(){ const p = document.getElementById('actplaypop'); if(p) p.remove(); }
function actressForeignVideoOpen(url){
  if(!url) return;
  location.href = 'brave://open-url?url=' + encodeURIComponent(url) + '&private=true';
}
function renderActressDetail(m, subSeg, checks){
  actressDetailMember = m;
  const gal = m.foreign? (m.photos || []): ((guideData && guideData.actressGallery && Array.isArray(guideData.actressGallery[m.name]))? guideData.actressGallery[m.name]: []);
  const all = [m.img].concat(gal.filter((g, i)=> g && g !== m.img && gal.indexOf(g) === i));
  const mainImg = (actressDetailImg && all.indexOf(actressDetailImg) >= 0)? actressDetailImg: m.img;
  actressDetailMainImg = mainImg;
  actressDetailAllImgs = all;
  const meta = (guideData && guideData.actressMeta && guideData.actressMeta[m.name]) || {};
  const rows = [];
  const age = actressAge(meta.birth);
  if(age != null) rows.push(['年齢', age + '歳（' + String(meta.birth).replace(/-/g, '/') + '生）']);
  else if(meta.birth) rows.push(['生年月日', String(meta.birth).replace(/-/g, '/')]);
  if(meta.height) rows.push(['身長', meta.height + 'cm']);
  if(meta.debut) rows.push(['デビュー', String(meta.debut).slice(0, 4) + '年']);
  const on = !!checks[m.id];
  const actWiring = [], actNames = [], actMembers = [], actImgs = [];
  const gw = actressGwFor(m.name);
  let activeTab = 'photo';
  if(actressGenreTab === 'memo') activeTab = 'memo';
  else if(gw.length){ activeTab = (actressGenreTab === 'photo' || (typeof actressGenreTab === 'number' && gw[actressGenreTab]))? actressGenreTab: 0; }
  let html = subSeg
    + '<div class="detailhead"><div class="dhbar"><button class="backbtn" onclick="closeActressDetail()">‹ 一覧へ戻る</button><div style="float:right"><button class="favbtn" style="' + (on? 'color:var(--accent)': '') + '" onclick="toggleActressCheck(\'' + m.id + '\')" aria-label="好き">' + (on? '★': '☆') + '</button></div></div>'
    + '<h2 class="dname">' + esc(m.name) + '</h2>'
    + '<div class="profband"><div class="pfthumb"><span class="ph actmainph" style="cursor:pointer" onclick="actressProfileZoom()" title="拡大">' + imgHTML(keyWork(mainImg, m.name), IMG_SIZE.thumb) + '</span></div>'
    + '<div class="pfside">'
    + (rows.length? '<div class="pfrows">' + rows.map(r=> '<span class="pfk">' + r[0] + '</span><span class="pfv">' + esc(r[1]) + '</span>').join('') + '</div>': '')
    + '</div></div>'
    + (m.memo? '<div class="small" style="margin:6px 4px 0">' + esc(m.memo) + '</div>': '')
    + (m.foreign? '': '<div class="dtabs">' + gw.map((g, gi)=> '<button class="' + (activeTab === gi? 'on': '') + '" onclick="setActressGenreTab(' + gi + ')">' + esc(g.genre) + '（' + (g.items || []).length + '）</button>').join('') + '<button class="' + (activeTab === 'photo'? 'on': '') + '" onclick="setActressGenreTab(\'photo\')">写真（' + all.length + '）</button><button class="' + (activeTab === 'memo'? 'on': '') + '" onclick="setActressGenreTab(\'memo\')">メモ</button></div>') + '</div>';
  const sec = actressDetailSection(m, all, mainImg, activeTab);
  html += '<div id="actsecbody">' + sec.html + '</div>';
  return { html, wiring: [], actWiring: sec.actWiring, actNames: sec.actNames, actMembers: sec.actMembers, actImgs: sec.actImgs, actDetailMode: true, actMainWork: sec.actMainWork };
}
function actressFavsGet(){ try{ const j = JSON.parse(localStorage.getItem('zukan.actressfav.v1') || '[]'); return Array.isArray(j)? j.filter(f=> f && f.name): []; }catch(e){ return []; } }
function actressFavsSet(l){ try{ localStorage.setItem('zukan.actressfav.v1', JSON.stringify(l)); }catch(e){} }
function actressIsFav(name){
  const m = actressMemberByName(name);
  if(m && String(m.id).indexOf('fav-') !== 0) return !!actressChecksGet()[m.id];
  return actressFavsGet().some(f=> f.name === name);
}
function toggleActressFavByName(name, img){
  const m = actressMemberByName(name);
  if(m && String(m.id).indexOf('fav-') !== 0){ toggleActressCheck(m.id); return; }
  let favs = actressFavsGet();
  if(favs.some(f=> f.name === name)){
    actressFavsSet(favs.filter(f=> f.name !== name));
    const c = actressChecksGet();
    if(c['fav-' + name]){ delete c['fav-' + name]; try{ localStorage.setItem('actressChecks', JSON.stringify(c)); }catch(e){} }
  } else {
    favs.push({ name: name, img: img || '' }); actressFavsSet(favs);
    const c = actressChecksGet(); c['fav-' + name] = true; try{ localStorage.setItem('actressChecks', JSON.stringify(c)); }catch(e){}
    if(!reqAllItems().some(r=> r.kind === 'actress-add' && r.name === name && (r._local || r.status === 'pending'))){
      const item = { id: 'rq' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), kind: 'actress-add', name: name, requested_at: new Date().toISOString(), status: 'pending' };
      const ob = reqOutbox(); ob.push(item); reqSaveOutbox(ob); flushArtistRequests();
    }
    toast('「' + name + '」を like に追加しました', 2500);
  }
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function actressMemberByName(name){
  const norm = s=> String(s || '').replace(/（.*?）/g, '');
  const lists = [];
  (ACTRESS_BATCHES || []).forEach(b=> (b.items || []).forEach(m=> lists.push(m)));
  try{ (actressPoolGet().items || []).forEach(m=> lists.push(m)); }catch(e){}
  actressGradsGet().forEach(m=> lists.push(m));
  actressFavsGet().forEach(f=> lists.push({ id: 'fav-' + f.name, name: f.name, img: f.img || '' }));
  return lists.find(m=> m.name === name || norm(m.name) === norm(name)) || null;
}
/* v5.82.110: the プレイリスト sub-tab — a complete copy of
   his missav playlists, delivered via production.json's
   actressPlaylists ([{name, items:[{code, title, img, url}]}],
   jackets on Drive). A jacket tap opens the video's missav
   page in Brave (same private-tab route as the actresses). */
let actressGenreSel = null;
function setActressGenreSel(g){
  actressGenreSel = g;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
let actressGenreSegOpen = true;
function toggleActressGenreSeg(){
  actressGenreSegOpen = !actressGenreSegOpen;
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
}
function renderActressGenres(subSeg){
  const actWiring = [], actNames = [], actMembers = [], actImgs = [];
  const gwAll = (guideData && guideData.actressGenreWorks) || {};
  const byGenre = {};
  Object.keys(gwAll).forEach(name=>{
    actressGwFor(name).forEach(g=>{
      (g.items || []).forEach(it=>{ (byGenre[g.genre] = byGenre[g.genre] || []).push({ name: name, it: it }); });
    });
  });
  const genres = ACTRESS_GENRES_ALL.filter(g=> (byGenre[g] || []).length);
  if(!genres.length){
    return { html: subSeg + '<div class="small" style="margin:4px">ジャンル分けされた作品はまだ届いていません。</div>', wiring: [], actWiring, actNames, actMembers, actImgs };
  }
  if(!actressGenreSel || !byGenre[actressGenreSel]) actressGenreSel = genres[0];
  let html = subSeg;
  if(actressGenreSegOpen){
    html += '<div class="wrrow"><div class="seg mini" role="group" aria-label="ジャンル切替">'
      + genres.map(g=> '<button class="' + (g === actressGenreSel? 'on': '') + '" onclick="setActressGenreSel(\'' + esc(g) + '\')">' + esc(g) + '（' + byGenre[g].length + '）</button>').join('')
      + '</div></div>'
      + '<div style="margin:0 4px 8px;text-align:right"><button class="actrefresh" style="padding:4px 12px;font-size:12px" onclick="toggleActressGenreSeg()">ジャンルをたたむ</button></div>';
  } else {
    html += '<div style="display:flex;align-items:center;margin:0 4px 10px"><div style="flex:1;font-weight:700">' + esc(actressGenreSel) + '（' + byGenre[actressGenreSel].length + '）</div><button class="actrefresh" style="padding:4px 12px;font-size:12px" onclick="toggleActressGenreSeg()">ジャンルを選ぶ</button></div>';
  }
  actressGwItems = [];
  html += '<div class="grid ' + actressMode + ' actgrid">';
  byGenre[actressGenreSel].forEach(en=>{
    const it = en.it;
    const w = it.img? keyWork(it.img, it.title || it.code || ''): null;
    if(w){ actWiring.push(w); actNames.push(''); actMembers.push(null); actImgs.push(null); }
    actressGwItems.push({ code: it.code, title: it.title, img: it.img, url: it.url, _name: en.name });
    const gwi = actressGwItems.length - 1;
    html += '<figure class="work actcard" data-gwi="' + gwi + '"><div class="ph" onclick="actressGenreZoom(' + gwi + ')">' + (w? imgHTML(w, IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption>' + (it.title? '<div class="sub" onclick="actressGenreOpen(\'' + (it.url || '') + '\')">' + esc(it.title) + '</div>': '') + '<div class="plwho">' + esc(en.name) + '</div><div class="plrow"><span class="plcode" onclick="actressGenreOpen(\'' + (it.url || '') + '\')">' + esc(it.code || '') + '</span>' + actressSampleBtn(it.code) + '</div></figcaption></figure>';
  });
  html += '</div>';
  return { html, wiring: [], actWiring, actNames, actMembers, actImgs };
}
function renderActressToday(subSeg){
  /* 今日のおすすめ: date-seeded daily picks from the rec bench
     (his favourite genres), excluding anything already owned
     (playlists / shelves) or passed over. Stable within the day. */
  const actWiring = [], actNames = [], actMembers = [], actUrls = [], actPlItemIdx = [], actPlRecIdx = [], actPlCodes = [];
  const owned = new Set();
  actressPlaylistsAll().forEach(pl=> actressPlaylistEffective(pl).items.forEach(it=> owned.add(it.code)));
  const gw = (guideData && guideData.actressGenreWorks) || {};
  Object.keys(gw).forEach(name=> (gw[name] || []).forEach(g=> (g.items || []).forEach(it=> owned.add(it.code))));
  const burnAll = recBurnGet();
  const recsAll = (guideData && guideData.actressPlaylistRecs) || {};
  const now = new Date();
  const dayKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
  let seed = 0; for(let i = 0; i < dayKey.length; i++) seed = (seed * 31 + dayKey.charCodeAt(i)) >>> 0;
  const rnd = ()=>{ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let html = subSeg + '<div class="small" style="margin:2px 4px 10px">' + esc(dayKey) + ' のおすすめ（好きなジャンルから、まだ持っていないもの）</div>';
  let any = false;
  Object.keys(recsAll).forEach(genre=>{
    const burn = new Set(burnAll[genre] || []);
    const avail = (recsAll[genre] || []).filter(it=> !owned.has(it.code) && !burn.has(it.code));
    for(let i = avail.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); const t = avail[i]; avail[i] = avail[j]; avail[j] = t; }
    const picks = avail.slice(0, 2);
    if(!picks.length) return;
    any = true;
    html += '<h3 class="dname" style="font-size:17px;margin:14px 4px 8px">' + esc(genre) + '</h3><div class="grid ' + actressMode + ' actgrid">';
    picks.forEach(it=>{
      if(it.img){ const w = keyWork(it.img, it.title || it.code || ''); actWiring.push(w); actNames.push(it.title || ''); actMembers.push(null); actUrls.push(it.url || null); actPlItemIdx.push(null); actPlRecIdx.push(null); actPlCodes.push(it.code); }
      const who = (guideData && guideData.actressCasts && it.code && Array.isArray(guideData.actressCasts[it.code]))? guideData.actressCasts[it.code].map(c=> c.name).filter(Boolean).join('、'): '';
      html += '<figure class="work actcard"><div class="ph">' + (it.img? imgHTML(keyWork(it.img, it.title || ''), IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption>' + (it.title? '<div class="sub">' + esc(it.title) + '</div>': '') + (who? '<div class="plwho">' + esc(who) + '</div>': '') + '<div class="plrow"><span class="plcode">' + esc(it.code || '') + '</span>' + actressSampleBtn(it.code) + '</div></figcaption></figure>';
    });
    html += '</div>';
  });
  if(!any) html += '<div class="small" style="margin:4px">おすすめの在庫がまだ届いていません。</div>';
  return { html, wiring: [], actWiring, actNames, actMembers, actUrls, actPlItemIdx, actPlRecIdx, actPlCodes };
}

function renderActressPlaylists(subSeg){
  const pls = actressPlaylistsAll();
  const actWiring = [], actNames = [], actMembers = [], actUrls = [], actPlItemIdx = [], actPlRecIdx = [], actPlCodes = [];
  if(!pls.length){
    return { html: subSeg + '<div class="small" style="margin:4px">プレイリストはまだ届いていません。</div>', wiring: [], actWiring, actNames, actMembers, actUrls, actPlItemIdx, actPlRecIdx, actPlCodes };
  }
  if(actressPlaylistSel >= pls.length) actressPlaylistSel = 0;
  const pl = pls[actressPlaylistSel];
  let html = subSeg + '<div class="wrrow"><div class="seg mini" role="group" aria-label="プレイリスト切替">'
    + pls.map((p, i)=> '<button class="' + (i === actressPlaylistSel? 'on': '') + '" onclick="setActressPlaylist(' + i + ')">' + esc(p.disp || p.name) + '（' + actressPlaylistEffective(p).items.length + '）</button>').join('')
    + '</div></div>';
  const recPending = reqAllItems().some(r=> r.kind === 'playlist-recommend' && r.name === pl.name && (r._local || r.status === 'pending'));
  const eff = actressPlaylistEffective(pl);
  const recs = eff.recs;
  if(!recs.length){
    html += '<div style="margin:0 4px 10px"><button class="actrefresh" onclick="requestPlaylistRecs()">おすすめを集める</button>' + (recPending? '<span class="small" style="margin-left:8px">依頼中</span>': '') + '</div>';
  }
  if(actressPlaylistDetail != null && playlistDetailItem()){
    const it = playlistDetailItem();
    const w = it.img? keyWork(it.img, it.title || it.code || ''): null;
    html += '<div class="detailhead"><div class="dhbar"><button class="backbtn" onclick="closePlaylistDetail()">‹ 一覧へ戻る</button></div>'
      + '<h2 class="dname" style="font-size:21px">' + esc(it.code || '') + '</h2></div>'
      + (w? '<div class="actressmainph actmainph">' + imgHTML(w, IMG_SIZE.plate) + '</div>': '')
      + (it.title? '<p class="bodytext bizp" style="margin:12px 4px 4px">' + esc(it.title) + '</p>': '')
      + '<div class="small" style="margin:2px 4px 0">プレイリスト：' + esc(pl.disp || pl.name) + (actressPlaylistDetail.src === 'rec'? '（おすすめ）': '') + '</div>';
    const cast = (guideData && guideData.actressCasts && it.code && Array.isArray(guideData.actressCasts[it.code]))? guideData.actressCasts[it.code]: [];
    const cWiring = [], cNames = [], cMembers = [], cUrls = [], cNulls = [];
    if(cast.length){
      html += '<h3 class="dname" style="font-size:17px;margin:16px 4px 8px">出演</h3><div class="grid ' + actressMode + ' actgrid">'
        + cast.map(c=>{
            const cw = c.img? keyWork(c.img, c.name): null;
            if(cw){ cWiring.push(cw); cNames.push(c.name); cMembers.push(actressMemberByName(c.name)); cUrls.push(null); cNulls.push(null); }
            const fon = actressIsFav(c.name);
            return '<figure class="work actcard"><div class="ph">' + (cw? imgHTML(cw, IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption><div class="castnm"><span class="castname">' + esc(c.name) + '</span><button class="caststar' + (fon? ' on': '') + '" onclick="event.stopPropagation(); toggleActressFavByName(\'' + esc(c.name) + '\', \'' + (c.img || '') + '\')" aria-label="好き">' + (fon? '★': '☆') + '</button></div></figcaption></figure>';
          }).join('')
        + '</div>';
    }
    if(it.url) html += '<div style="margin:14px 4px 16px"><button class="actrefresh" onclick="playlistItemOpen()">missav で開く（Brave）</button></div>';
    return { html, wiring: [], actWiring: cWiring, actNames: cNames, actMembers: cMembers, actUrls: cUrls, actPlItemIdx: cNulls, actPlRecIdx: cNulls, actPlCodes: [], actMainWork: w };
  }
  html += '<div style="margin:0 4px 10px"><button class="actrefresh" onclick="toggleActressCodeForm()">＋ 品番で追加</button>'
    + (actressCodeFormOpen? '<div style="display:flex; gap:8px; margin-top:10px"><input id="actresscodeinp" type="text" placeholder="品番" autocapitalize="characters" style="flex:1; min-width:0; font-size:16px; padding:10px; border:1px solid var(--line); border-radius:10px; background:var(--card); color:var(--ink)"><button class="actrefresh" onclick="submitActressCodeAdd()">追加を依頼</button></div>': '')
    + '</div>';
  html += '<div class="grid ' + actressMode + ' actgrid">';
  eff.items.forEach((it, ii)=>{
    if(it.img){ const w = keyWork(it.img, it.title || it.code || ''); actWiring.push(w); actNames.push(it.title || ''); actMembers.push(null); actUrls.push(it.url || null); actPlItemIdx.push(ii); actPlRecIdx.push(null); actPlCodes.push(it.code); }
    const CHKED = true;
    const who1 = (guideData && guideData.actressCasts && it.code && Array.isArray(guideData.actressCasts[it.code]))? guideData.actressCasts[it.code].map(c=> c.name).filter(Boolean).join('、'): '';
    html += '<figure class="work actcard"><div class="ph">' + (it.img? imgHTML(keyWork(it.img, it.title || ''), IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption>' + (it.title? '<div class="sub">' + esc(it.title) + '</div>': '') + (who1? '<div class="plwho">' + esc(who1) + '</div>': '') + '<div class="plrow"><span class="plcode">' + esc(it.code || '') + '</span>' + actressSampleBtn(it.code) + '<label class="plchk" onclick="event.stopPropagation()"><input type="checkbox"' + (CHKED? ' checked': '') + ' onchange="togglePlaylistMembership(\'' + it.code + '\', this.checked)"></label></div></figcaption></figure>';
  });
  html += '</div>';
  if(recs.length){
    html += '<div style="display:flex; align-items:center; margin:18px 4px 8px"><h3 class="dname" style="font-size:17px;margin:0;flex:1">おすすめ</h3>' + (recPending? '<span class="small" style="margin-right:8px">依頼中</span>': '') + '<button onclick="refreshPlaylistRecs()" aria-label="おすすめを更新する" style="width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0">\u27f3</button></div><div class="grid ' + actressMode + ' actgrid">';
    recs.forEach((it, ii)=>{
      if(it.img){ const w = keyWork(it.img, it.title || it.code || ''); actWiring.push(w); actNames.push(it.title || ''); actMembers.push(null); actUrls.push(it.url || null); actPlItemIdx.push(null); actPlRecIdx.push(ii); actPlCodes.push(it.code); }
      const CHKED = false;
      const who2 = (guideData && guideData.actressCasts && it.code && Array.isArray(guideData.actressCasts[it.code]))? guideData.actressCasts[it.code].map(c=> c.name).filter(Boolean).join('、'): '';
      html += '<figure class="work actcard"><div class="ph">' + (it.img? imgHTML(keyWork(it.img, it.title || ''), IMG_SIZE.thumb): noPhotoHTML()) + '</div><figcaption>' + (it.title? '<div class="sub">' + esc(it.title) + '</div>': '') + (who2? '<div class="plwho">' + esc(who2) + '</div>': '') + '<div class="plrow"><span class="plcode">' + esc(it.code || '') + '</span>' + actressSampleBtn(it.code) + '<label class="plchk" onclick="event.stopPropagation()"><input type="checkbox"' + (CHKED? ' checked': '') + ' onchange="togglePlaylistMembership(\'' + it.code + '\', this.checked)"></label></div></figcaption></figure>';
    });
    html += '</div>';
  }
  return { html, wiring: [], actWiring, actNames, actMembers, actUrls, actPlItemIdx, actPlRecIdx, actPlCodes };
}

function renderCharmModels(){
  /* v5.82.39: the artist list's card grid (his standing rule:
     cards + size switch wherever they fit) — big photo, name,
     who/role and a one-line hook per card; the full commentary
     lives in the bottom sheet (openModelSheet), not on the grid.
     Photos pair through renderHumor's .modelgrid wiring loop,
     the same observer path as the artist headers. */
  const modelWiring = [];
  let html = '<div class="modebar">' + MODES.map(mo=> '<button data-m="' + mo + '"' + (charmModelMode===mo? ' class="on"': '') + ' onclick="setModelMode(\'' + mo + '\')" aria-label="' + modeLabel(mo) + '">' + modeIcon(mo) + '</button>').join('') + '</div>';
  html += '<div class="grid ' + charmModelMode + ' modelgrid">';
  CHARM_MODELS.forEach((m, i)=>{
    const w = keyWork(m.img, m.name); modelWiring.push(w);
    html += '<figure class="work" onclick="openModelSheet(' + i + ')"><div class="ph">' + imgHTML(w, IMG_SIZE.thumb) + '</div><figcaption><div class="nm">' + esc(m.name) + '</div><div class="sub">' + esc(m.who) + '</div><div class="modelhook">' + esc(m.hook) + '</div></figcaption></figure>';
  });
  html += '</div>';
  return { html, wiring: [], modelWiring };
}
function openModelSheet(i){
  const m = CHARM_MODELS[i]; if(!m) return;
  const w = keyWork(m.img, m.name);
  $('modelSheetBody').innerHTML =
    '<div class="modelsheetph">' + imgHTML(w, IMG_SIZE.plate) + '</div>'
    + '<div class="tsterm">' + esc(m.name) + '</div>'
    + '<div class="modelwho">' + esc(m.who) + '</div>'
    + '<ul class="modelpts">' + m.pts.map(p=> '<li>' + esc(p) + '</li>').join('') + '</ul>';
  $('modelsheet').classList.remove('hidden'); sheetLockSync();
  const tsc=document.querySelector('#modelsheet .tscard'); if(tsc){ tsc.style.transform=''; if(typeof attachSheetDrag==='function') attachSheetDrag(tsc, closeModelSheet); }
  const holder = $('modelSheetBody').querySelector('.imgholder');
  if(holder){ holder._work = w; if(imgObserver) imgObserver.observe(holder); else hydrateImg(holder, w); }
  $('modelSheetBody').scrollTop = 0;
}
function closeModelSheet(){ const s = $('modelsheet'); if(s) s.classList.add('hidden'); sheetLockSync(); }
let modelSheetTouchY = null;
function modelSheetTouchStart(e){ modelSheetTouchY = e.touches && e.touches.length? e.touches[0].clientY: null; }
function modelSheetTouchMove(e){
  if(modelSheetTouchY == null || !e.touches || !e.touches.length) return;
  const dy = e.touches[0].clientY - modelSheetTouchY;
  const b = $('modelSheetBody');
  if(dy > 80 && b && b.scrollTop <= 0){ modelSheetTouchY = null; closeModelSheet(); }
}
/* 嘘のうまさ: NEW editorial text drafted for this tab (his call via
   Social Labo, 2026-11-26 19:55) — NOT moved from the guide; no
   guide chapter carried this material. The stance lines are his
   recorded ones: 演じることは嘘ではない (kept chapters 人間としての地
   / 顔つきと威厳）, 自分を安くしない, and the 加害の線. Drafted
   2026-11-26 for his review. */
/* v5.82.40: the ユーモア tab's core dataset — actual utterances by
   actual people, collected as quotes (his call, 2026-11-26:
   「ユーモアのページ、イメージと違う。実際の人の発言とかそういうの
   まとめて欲しい」). Speakers are NOT limited to encyclopedia
   artists; this is one cross-person collection. Wording verified
   against ~/workspace/social-labo/humour-research.md (2026-11-26
   research, Wikiquote / Quote Investigator / Beatles Interviews
   Database cross-checked); items whose attribution rests on
   hearsay carry den:true and render with a 伝聞 chip. Bacon's
   lines come from the Sylvester interviews — the two research-
   verified ones plus quote-form conversions of his registered
   humour items (anecdote-form items stay on his artist page).
   Duchamp is excluded from this page entirely (his call,
   2026-11-26: 「デュシャンのユーモアいらない」) — his artist-page
   ユーモア tab and canonical humor data are untouched. */
const CHARM_QUOTES = []; /* v7.547: emptied at his call; backup: ~/workspace/damplow-humor-backup-20261228/ (outside public repo) */
const CHARM_LIE = [
  { h:'なぜ下手か', paras:[
    '嘘が下手なのは、嘘の内容が悪いのではない。反応が先に出るからだ。驚き、罪悪感、訂正したさが、言葉より先に顔と声に出る。漏れているのは嘘そのものではなく、「今、嘘をついている」という自分の反応の方だ。',
    '隠そうとする動作も漏らす。普段より丁寧に説明する、目が泳ぐ、間が不自然に空く。検閲が強い人ほど、隠す動作そのものが目立つ。'
  ]},
  { h:'嘘と演技は別だ', paras:[
    'なりたい自分を先に演じるのは、嘘ではない。演じた形に中身が後から追いつくことがある（「人間としての地」）。堂々とした振る舞いを演技として先に置くのは、形の先行であって、誰かを騙すことではない。',
    'ここで扱う嘘は小さい。場を守る、相手を楽にする、自分のプライバシーを守る。そのための、事実の小さな調整だけだ。'
  ]},
  { h:'上手い嘘の条件', paras:[
    '一貫性。オーラと同じ条件で、後から話が食い違うと崩れる。ついた嘘は覚えておく。覚えていられない大きさの嘘は、つかない。',
    '細部を作り込みすぎない。説明が多い嘘ほど怪しい。本当のことを話す時は、人は要点しか言わない。短く置く。切れ味の話と同じで、言い切って、説明しない。',
    '真実に混ぜる。骨格は全部本当で、ずらすのは一点だけにする。作り話の割合が増えるほど、維持費が上がる。',
    '自分が信じられる形にする。「たぶん」「確か」といった置き方で、自分の側の確信のなさを正直に出す方が、断言する嘘より崩れない。',
    '手本はクリフ・ブースの道具としての嘘だ。場を守り、相手を楽にし、自分の値段は下げない。条件はこのタブの最初から最後まで同じで、線は二つ——自分を安くしないことと、人を傷つけないこと。'
  ]},
  { h:'顔と体の管理', paras:[
    '嘘の瞬間だけ表情を作らない。平常の顔のまま置く。漏れるのは内容ではなく変化だから、変えるべきは中身ではなく、平常との差だ。',
    '視線、間、速度を変えない。オーラの一貫性と同根で、歩き方や物の扱いまで含めた「いつも通り」の総和が、そのまま読みにくさになる。'
  ]},
  { h:'使う嘘、使わない嘘', duo:{
    use:['場を守る嘘：その場を壊さないための建前と相槌',
         'プライバシーを守る嘘：言いたくないことを、それ以上掘らせない',
         '相手を楽にする嘘：相手の不安を取り除き、驚かせない',
         '時間を稼ぐ嘘：「確認します」で即答を避け、考える時間を作る'],
    avoid:['得を取る嘘：金、評価、実績を盛る',
           '責任から逃げる嘘：人を傷つけ、傷を他人に押し付ける',
           '自分を安くする嘘：媚びの相槌、思ってもいない称賛']
  }, paras:[
    '線は二つ。「自分を安くしない」ことと、人を傷つけないこと。この二つを越えない嘘だけが、人間的魅力の側に残る。'
  ]},
  { h:'練習の形', paras:[
    '最上位は、嘘をつかずに済ますことだ。言わない、話題を置き換える、質問の形を変える。嘘は、その残りのための道具にすぎない。',
    '反応の遅延を作る。驚いた時ほど、まず一呼吸置いてから受ける。その一拍が、顔に出る反応を言葉の管理下に取り戻す。',
    '言い回しの在庫を持つ。感想に困る時、予定を断る時、知らないことを聞かれた時。場面は予測できるから、短い定型を先に用意しておく。即興の8割は準備、はここでも同じだ。'
  ]},
  /* v5.82.45: 嘘のうまさ data layer (expansions 9+10, 2026-11-27).
     The draft sections above stay as the "how to lie well" core;
     the sections below add the research roundup. Verdict chips use
     the same visual language as the 教養 stock (LIE_VERDICTS):
     研究で支持 / 一部だけ正しい / 諸説あり / 俗説. Sources: DePaulo
     et al. 2003 (cues meta-analysis), Bond & DePaulo 2006
     (detection accuracy), Serota et al. 2010 (frequency), Talwar &
     Lee (development), NRC 2003 (polygraph), Vrij et al. (cognitive
     approach), Hartwig et al. 2006 (SUE), Logan 2020 (Abagnale). */
  { h:'嘘の心理学', types:[
    '利己的な嘘：自分の得のために事実をずらす。盛る、隠す、ごまかす',
    '社交の嘘：場と相手を守るための建前。日常の嘘の大半はこっち側',
    '自己防衛の嘘：罰、恥、責任から逃げるための嘘。バレた時の代償が一番重い',
    '手段としての嘘：時間を作る、場を動かす、流れを変えるための道具の嘘'
  ], paras:[
    '人はなぜ嘘をつくか。得を取りたい時、罰や恥を避けたい時、相手を傷つけたくない時、場の調子を保ちたい時。研究で日常の嘘を集めると、大半は小さな社交の嘘で、深刻な嘘は少数派だ。',
    '頻度について。「人は1日に1〜2回嘘をつく」という数字は平均の話で、実態を隠す。セロタらの調査（米国の成人1,000人）では、60%が「過去24時間に嘘はゼロ」と答え、報告された嘘のほぼ半分は、わずか5%の「よくつく人」たちが出していた。嘘は均等に配られていない。',
    '発達について。嘘は2〜3歳で始まる（タルワーとリーの研究）。4歳頃には相手の思い込みを計算に入れた嘘になり、7〜8歳になると、追及されても話の一貫性を保てる段階に入る。嘘の能力は、心の理論（相手の心を読む力）と実行機能の発達と結びついている。つまり嘘は、発達の通過点であって、性格の欠陥ではない。'
  ]},
  { h:'仕草とサイン', paras:[
    '「嘘をついている人の仕草」は、研究の世界では一番の俗説の巣だ。デポーロらのメタ分析（158種類の手がかり）が示したのは、手がかりはどれも弱く、単独で決め手になるものはない、ということ。以下、言われるサインごとに判定を付ける。'
  ], cues:[
    { n:'目をそらす', v:'myth', d:'嘘と視線回避の間に関連はなかった、というのがメタ分析の結論。それでも世界58か国の調査では64%の人が「嘘つきは目をそらす」と信じていて、最も広まった俗説になっている。' },
    { n:'そわそわする・手足がよく動く', v:'myth', d:'実際は逆の傾向が出ている。嘘をつく人は、手や腕や脚の動きがむしろ減る。「落ち着きなく動く」は嘘つきの像であって、実測ではない。' },
    { n:'声がわずかに高くなる・張る', v:'fact', d:'声の緊張は、比較的出やすい手がかりの一つ。ただし効果は小さく、その人の平常の声を知らなければ使えない。' },
    { n:'話が短くなり、具体性が落ちる', v:'fact', d:'嘘の話は詳細が少なく、出来が落ち、言い訳の要素が増える。体の動きより、言葉の中身の方が手がかりとしては強い、というのが研究の大きな流れ。' },
    { n:'間が空く・言い淀む', v:'disputed', d:'効果は弱く、研究によって結果が揺れる。緊張している正直な人も同じように淀むので、これだけで切り分けることはできない。' },
    { n:'微表情で見抜ける', v:'disputed', d:'エクマンの主張する「微表情」や、ほぼ完璧に見抜ける「ウィザード」の存在は、再現性への批判が強い。訓練で判定が劇的に上がるという話は、額面通りには受け取れない。' }
  ]},
  { h:'見抜き方と限界', fig:true, paras:[
    '土台の数字はボンドとデポーロのメタ分析（2006年、206の研究、約24,500人の判定）。人間の嘘の判定は、平均54%。偶然の50%をわずかに上回るだけだ。',
    '上げる方法はある。認知負荷をかける——逆の順番で語らせる、予期しない質問を挟む。嘘は作りながら話す分だけ頭の負担が重く、負荷を上げると差が開く。メタ分析では正答率71%対、通常の聞き方56%。ただし効果の大きさには再検討の批判もあり、万能ではない。',
    '証拠の戦略的な使い方（SUE）——持っている証拠を伏せて先に語らせ、後から食い違いを突く。実験室の条件では、訓練を受けた警察官の正答率が85%まで上がった報告がある。検証可能性も同じ方向で、確認できる細部（誰がいたか、何が残っているか）を求めると、嘘の側は検証できる細部を避けるため、差が出る。',
    '嘘発見器（ポリグラフ）については、米国研究評議会の2003年の報告書が基準になる。特定の事件についての検査なら「偶然よりは上、完璧には遠い」。大勢をふるいにかけるスクリーニングに使うには根拠が足りない。そして大前提として、嘘に特有の体の反応というものは存在しない。測っているのは覚醒——緊張や動揺——だけで、それは正直な人にも出る。',
    '限界ははっきりしている。どの方法も、「この一言が嘘だ」と一対一で断定できる精度には届かない。見抜く側の現実的な使い道は、確率を少し上げることと、相手の話を検証できる形に持っていくことだ。'
  ]},
  { h:'身分を演じる', paras:[
    '映画『キャッチ・ミー・イフ・ユー・キャン』型の、身分そのものを作って会話を持続させる演技は、魔法ではなく部品の組み立てだ。分解すると五つになる。',
    '一、物の証拠を味方に。制服、道具、バッジ、持ち物——目に見える物は全部、物語と一致していなければならない。逆に、目に見える矛盾が一つあるだけで、その場の全員が違和感に気づく。',
    '自分のケース。研修中のバッジをつけたまま「大学4年生です」と言った夜がある。崩れた理由は三つ。バッジという物の証拠が物語と食い違っていたこと。その場に長く留まって、ほころびの出る時間を与えたこと。そして相手が、その世界の本物の住人だったこと。本物ほど、浅い知識の継ぎ目に速く気づく。',
    '二、最初の数分の語彙。その世界の専門語彙と儀礼を、浅く、しかし正確に。深さが試されることは滅多にない。なぜなら三つ目が働くからだ。',
    '三、相手が台本を運んでくれる。その世界の住人は、役の側に能力を投影し、自分の世界の仕組みを向こうから説明してくれる。だから演じる側の主道具は主張ではなく質問になる。質問は、主張と違って「間違っている」と判定されることがない。',
    '四、時間を区切る。長居しない。露出が短ければ、試される深さも浅くて済む。出口は入る前に用意する。',
    '五、詰められた時。守らない、説明しない。笑いでかわすか、害のない小さな穴だけを認める。部分的な本当は、全面否定より崩れない。',
    'この型の元祖とされるフランク・アバグネイルについては、正直な但し書きが要る。自伝と映画の物語は、記録と照らすと大半に裏付けがない。最も派手な詐欺を働いたとされる時期、彼は州の刑務所に収監されていたという記録が残っている（ローガンの調査『The Greatest Hoax on Earth』、2020年）。記録で確かめられるのは、少額の小切手詐欺と、釈放後の短期間の航空会社乗務員へのなりすましまでだ。「嘘についての嘘」が一番大きい、というのがこの型の落ちになる。',
    '転用先は正当な舞台にある。画廊の受付、展示のオープニング——「その場にいるのが当然の人間」として部屋に入る技術は、同じ部品でできている。物の一致、最初の数分の語彙、質問で相手に運ばせる、長居しない。道具は同じで、目的と線引きが違うだけだ。'
  ]},
  /* Expansion 11 (2026-11-27 00:47): the practice layer. Drills
     staged low-risk first, on the baito floor (his framing:
     バイト先は道場 — strangers, short interactions, low stakes).
     Mapped to tonight's 4-part decomposition （在庫／平常運転／
     設計／かわし） plus the Catch Me-type drills continuing from
     身分を演じる. Each drill: やること / 場 / 成功の形 / 落とし穴.
     The 大学生-lie failure case is NOT duplicated — its analysis
     lives in 身分を演じる （自分のケース）; the drills reference
     its three death causes （物の証拠の不一致／出口なし／相手が
     本物）. Guardrails stay visible: 短く、安くしない、加害の線を
     越えない — harmless social territory only. */
  { h:'嘘をつく練習', paras:[
    '練習の場はバイト先の居酒屋だ。相手は他人で、会話は短く、失敗しても明日には消える。道場として条件が揃っている。段階は三つに分ける。第一段階は、一行で済む社交の嘘とかわし。第二段階は、出口まで設計した短い作り話。第三段階は、「身分を演じる」の持続する演技だ。低い段から登る。',
    '守る線は練習でも同じ。短く置くこと。自分を安くしないこと。加害の線を越えないこと。練習の範囲は、無害な社交の中だけに限る。'
  ], drills:[
    { g:'在庫を使う練習', n:'在庫から一行返す', lines:[
      'やること：バイト中の定番の質問（混み具合、おすすめ、天気）に、準備しておいた一行で即座に返す',
      '場：接客中の雑談全般',
      '成功の形：間が空かず、声の調子が平常のまま会話が流れる',
      '落とし穴：在庫にない質問で固まること。固まったら、かわしの在庫（ドリル7・8）へ逃がす'
    ]},
    { g:'在庫を使う練習', n:'感想の定型を持つ', lines:[
      'やること：感想を求められたら、全開の称賛ではなく、具体を一つだけ拾って短く置く',
      '場：賄いや試食の感想、客の持ち物への反応を求められた時',
      '成功の形：相手が納得して次へ進む。自分の言葉の値段も下がらない',
      '落とし穴：思ってもいない称賛は「自分を安くする嘘」。使う嘘の側には入らない'
    ]},
    { g:'平常運転の練習', n:'平常のまま置く', lines:[
      'やること：ずらす点を一つだけ決めて、声・速度・視線を平常のまま答える。嘘の瞬間だけ何も変えない',
      '場：年齢、学校、シフトの入り具合など、軽い個人情報を聞かれた時',
      '成功の形：相手が何も引っかからず、会話がそのまま流れる',
      '落とし穴：嘘の瞬間だけ丁寧になる、説明が増える。漏れるのは内容ではなく「変化」の方'
    ]},
    { g:'平常運転の練習', n:'一呼吸の遅延', lines:[
      'やること：意表を突く質問が来たら、相槌か相手の言葉の復唱で一拍作ってから答える',
      '場：想定外の質問が飛んできた時全般',
      '成功の形：顔に反応が出る前に、言葉の管理下に戻れる',
      '落とし穴：黙り込むと逆に目立つ。一拍は「間」ではなく「受け」の形にする'
    ]},
    { g:'設計の練習', n:'一点だけずらす', lines:[
      'やること：骨格は全部本当のまま、ずらすのは一点だけにする。何をずらしたか自分で覚えていられる大きさに限る',
      '場：予定や経歴の軽い話題',
      '成功の形：話が短く終わり、後日どこからも食い違いが出ない',
      '落とし穴：楽しくなって作り話を増やすこと。作る割合が増えるほど維持費が上がる'
    ]},
    { g:'設計の練習', n:'出口つきの作り話', lines:[
      'やること：短い理由と出口をセットで置く（「明日朝早いので」＋実際に席を立つ、作業に戻る）',
      '場：誘いを断る時、その場を離れたい時',
      '成功の形：相手が引き留めず、自分もその話に戻らない',
      '落とし穴：出口なしで話を続けること。「身分を演じる」に置いた自分のケースの、死因の一つがこれだった'
    ]},
    { g:'かわし・誤魔化しの練習', n:'質問で返す', lines:[
      'やること：答えたくないことは答えず、相手への質問に置き換える。質問は、主張と違って間違わない',
      '場：プライバシーに踏み込まれた時、知らないことを聞かれた時',
      '成功の形：話題の主語が相手に移り、相手が語り始める',
      '落とし穴：質問を重ねすぎると尋問になる。一つ返したら、相手に語らせる'
    ]},
    { g:'かわし・誤魔化しの練習', n:'笑いに溶かす', lines:[
      'やること：詰められたら守らず説明せず、自分の穴の方を先に笑いに変える',
      '場：ほころびが見えた時、追及されそうになった時',
      '成功の形：場が笑いに移って、追及そのものが消える',
      '落とし穴：自虐で自分を安くしない。笑う対象は状況であって、自分の値段ではない'
    ]},
    { g:'身分を演じるの練習', n:'物の総ざらい', lines:[
      'やること：シフト前に、名札・バッジ・持ち物・服装が、その日の自分の物語と全部一致しているか確認する',
      '場：バイトに入る前、誰かと会う前',
      '成功の形：目に見える矛盾がゼロの状態で場に入れる',
      '落とし穴：不一致が一つあるだけで全部崩れる。自分のケースの死因の一つ目'
    ]},
    { g:'身分を演じるの練習', n:'最初の3分の語彙', lines:[
      'やること：相手の世界の語彙と儀礼を、浅く正確に用意しておき、入りの3分を乗り切る',
      '場：常連客、業者、その世界の住人との会話の入り口',
      '成功の形：3分を過ぎる頃、相手が自分の世界の説明役に回ってくれる',
      '落とし穴：深さを試される前に、時間を区切って去ること（次のドリル）と必ずセットにする'
    ]},
    { g:'身分を演じるの練習', n:'質問で運ばせる', lines:[
      'やること：主張せず、質問だけで会話を前に進める。相手に自分の世界を語らせる',
      '場：知らない話題の会話全般、初対面の場',
      '成功の形：自分はほとんど語っていないのに、会話が持続し、相手の満足度が高い',
      '落とし穴：知ったかぶりの主張を一つ入れると、崩れるのはそこから'
    ]},
    { g:'身分を演じるの練習', n:'時間を区切って去る', lines:[
      'やること：入る前に出口（次の作業、次の客、決めた時間）を用意し、その時点で実際に去る',
      '場：長くなりそうな会話全般',
      '成功の形：一番いい印象の所で会話が終わる',
      '落とし穴：楽しくて長居すること。露出が増えるほどほころびが出る。自分のケースの死因の二つ目'
    ]}
  ], tail:[
    '失敗した時は、振り返りの物差しが決まっている。「身分を演じる」に置いた自分のケースの三つの死因——物の証拠の不一致、出口なし、相手が本物——のどれだったか。失敗を分類できれば、次に直すドリルは一つに絞れる。'
  ]}
];
const LIE_VERDICTS = { fact:'研究で支持', exagg:'一部だけ正しい', disputed:'諸説あり', myth:'俗説' };
function charmLieSecHTML(sec){
  let html = '<h3 class="subhead">' + esc(sec.h) + '</h3>';
  if(sec.duo){
    html += '<div class="modelcard"><div class="modelname">使う嘘</div><ul class="modelpts">' + sec.duo.use.map(p=> '<li>' + esc(p) + '</li>').join('') + '</ul></div>';
    html += '<div class="modelcard"><div class="modelname">使わない嘘</div><ul class="modelpts">' + sec.duo.avoid.map(p=> '<li>' + esc(p) + '</li>').join('') + '</ul></div>';
  }
  if(sec.types){
    html += '<div class="modelcard"><div class="modelname">嘘の4つの型</div><ul class="modelpts">' + sec.types.map(t=> '<li>' + esc(t) + '</li>').join('') + '</ul></div>';
  }
  (sec.paras || []).forEach(p=>{ html += '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>'; });
  if(sec.fig){
    html += '<div class="witfig"><div class="witfigrow"><div class="witbox">観察だけで判定した正答率<strong>54%</strong></div><div class="witop">vs</div><div class="witbox">偶然で当たる確率<strong>50%</strong></div></div><div class="witfigcap">しかも内訳は偏っている。本当の話は61%当てられるのに、嘘は47%しか当てられない。人は相手を正直だと仮定して聞く（真実バイアス）からで、嘘の判定は偶然以下に沈む。警察官・裁判官・税関職員でも、素人と成績は変わらない。</div></div>';
  }
  if(sec.cues){
    html += sec.cues.map(c=> '<div class="stockcard"><div class="stockhead"><span class="stockname">' + esc(c.n) + '</span><span class="vchip v-' + c.v + '">' + LIE_VERDICTS[c.v] + '</span></div><div class="stocktxt">' + esc(c.d) + '</div></div>').join('');
  }
  if(sec.drills){
    let g = '';
    sec.drills.forEach(d=>{
      if(d.g !== g){ g = d.g; html += '<h4 class="drillgroup">' + esc(g) + '</h4>'; }
      html += '<div class="witcard"><div class="witname">' + esc(d.n) + '</div>' + d.lines.map(l=> '<div class="witline">' + esc(l) + '</div>').join('') + '</div>';
    });
  }
  (sec.tail || []).forEach(p=>{ html += '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>'; });
  return html;
}
function renderCharmLie(){
  /* v5.82.36: same section-tab treatment as the chapters — the
     six sections were a stacked wall; now the pill row is the
     map and one section renders at a time. The duo cards inside
     「使う嘘、使わない嘘」 stay cards. */
  const items = CHARM_LIE.map(sec=> ({ label: charmSecLabel(sec.h), build: ()=> charmLieSecHTML(sec) }));
  return { html: charmSubNavHTML('lie', items), wiring: [] };
}
/* v5.82.51: 性的魅力 tab (his call, 2026-11-27). Framing is his
   own, set 2026-11-15 in Social Labo and binding: this is
   presentation and raising the odds （見せ方と確率を上げる話）,
   NOT a manipulation technique collection. Sources:
   adult-sociality-material.md （距離の詰め方 2026-11-19 Canon
   analysis + Social Labo reading; なりたい姿 2026-11-18) and
   humour-research.md chapter 4 (attraction/status research).
   Research is presented as findings; his principles
   （踏み込みと押し通しは別物、引いたら止める) as his stance. */
/* v7.576 (2027-01-02): his instruction — no academic
   writing in the 男女 section, and the main axis is the
   practical path: how it actually gets to sex, in order.
   Plain direct language, no researcher names or years.
   Premise unchanged and binding: the other person wanting
   it is the whole foundation; if they pull back, stop;
   never push through ambiguity; no tactics that use
   alcohol or situations to dull judgement. */
const CHARM_ALLURE = [
  { h:'前提——操る話じゃない', paras:[
    'ここに書くのは、相手を操るテクニックじゃない。自分の見せ方を整えて、うまくいく確率を上げる話だ。',
    '相手には相手の自由と判断がある。自分にできるのは、材料を整えること、踏み込むべき場面で踏み込むこと、そして相手が引いたら止めること。そこまでだ。',
    'セックスまでの持ってき方は、順番で書いてある。距離を縮める、二人で会う約束を作る、雰囲気を作る、気持ちを伝える、反応を読む、合意を取る、その先へ進む、終わった後の振る舞い。このタブは入口で、順番の本編は「女の口説き方」と「セックスについて」に続く。'
  ]},
  { h:'距離は「核に触れる質問」で縮む', paras:[
    '距離は、当たり障りのない雑談を長く続けても縮まらない。縮むのは、相手の人生や大事にしてるものに触れる質問を一つ置けた時だ。',
    '「何を描いてるの」「最近よかった展示は」「なんでその作家が好きなの」。相手が時間と情熱を使ってるものを聞く質問は、際どくなくても核に届く。',
    '踏み込むことと押し通すことは別物だ。返事が短い、体が引く、話題を変える。そういう気配があったら止めるのが大人の側。踏み込まなければ嫌われないけど、近づきもしない。その緊張を引き受けるのが、踏み込む側の役目だ。'
  ]},
  { h:'笑わせる側が選ばれる', paras:[
    '「ユーモアのセンス」は、男女とも相手に求めるものの最上位に来る。ただし中身は対称じゃない。女の人は「笑わせてくれる男」を好んで、男は「自分の笑いに笑ってくれる女の人」を好む傾向がある。口説く側は、笑わせる側に回るのが仕事だ。',
    '笑わせる力は、頭の良さと発想力の証拠として読まれる。ごまかしが利きにくい能力だからこそ、信号として信頼される。逆に言えば、付け焼き刃の台詞では作れない。観察と言葉の蓄積が、そのまま材料になる。',
    '実務はシンプルだ。相手の言葉を拾って返す。聞く力がそのまま笑いの材料になる。滑ることを恐れて黙らない。当たった一言は自信と能力の評価を上げるけど、場に合わない笑いは逆に下げる。笑いは強い武器で、扱いを間違えると自分に返ってくる。'
  ]},
  { h:'自分を笑うのは、余裕がある時だけ', paras:[
    '自分を笑う側のユーモアは、他人を攻撃するユーモアより「信頼できる」「配慮がある」と評価される。攻撃的な笑いは、笑いなしより評価が低い。',
    'ただし効くのは、余裕のある人間が自分の小さな欠点を笑う時だけだ。好かれるために自分を貶める自虐は、逆に「余裕がない」と読まれる。同じ自分イジりでも、発信者の余裕で読みが逆転する。',
    '上げるのは「余裕のある者の欠点笑い」。下げるのは「好かれるための自虐」。ここを間違えないこと。'
  ]},
  { h:'目標——会えたら嬉しい人間', paras:[
    '「人が俺に遭遇したら嬉しいような人間になりたい。えっ、しょうまじゃん！って近づいてくるみたいな」。魅力の目標は、評価されることじゃなくて、会えたことが相手にとって小さな出来事になることだ。',
    '要素は分解できる。見つけてもらえる見た目と存在感。近づいても大丈夫だという安心感。近づいた後に得があること——短い面白い一言、相手への関心。そして、前回会った時に良い記憶が残っていること。',
    'これは操作の話じゃなくて、会うたびに相手側に残るものを整える話だ。その積み重ねが、二人で会う約束に繋がる。'
  ]},
  /* v7.572 (2027-01-02): a material card he asked to file
     under 人間的魅力. No person registration, no name, and
     no thumbnail: identity/adult status could not be
     verified from public sources, so the entry is a text
     card linking to the original public post only. */
  { h:'素材——受け取る側の魅力', paras:[
    '魅力は仕掛ける側だけのものじゃない、という素材を一つ置く。キスの場面で、相手の言葉が終わるのを待っている側。その「待っている」こと自体が欲望の表示になっていて、受け取る側が場の温度を決めている、という読みができる。',
    '踏み込む側の技術とは逆側の力だ。待たせること、待つこと、受け取る姿勢そのものが相手を動かす。攻めと受けは固定じゃなくて、場面の中で入れ替わる。'
  ], material:{
    title:'史上いちばん美味しいキス',
    note:'待っている側が場を支配する、受け取る側の魅力の素材。',
    url:'https://x.com/IsaRicci_ok/status/2043753127476629598'
  } },
  /* v7.573 (2027-01-02): material card he asked to file
     under 人間的魅力 — conversation as intimacy. */
  { h:'素材——会話はセックスである', paras:[
    '深い対話は、それ自体が身体の関係に似ている、という素材を置く。二人の境界線を越えて互いの中に入り込み、相手の思考や感情を味わい、共鳴し合う会話は、触れ合うことと地続きの親密さを持つ、という読みだ。',
    '鍵は聴き手の側にある。素敵な聴き手がいれば会話は色めく。話題の量じゃなくて、相手の中に入り込める聴き方が、距離を一気に縮める。'
  ], material:{
    title:'会話はセックスである',
    note:'境界線を越えて入り込み、共鳴する対話の親密さ。鍵は聴き手の側にある。',
    url:'https://x.com/amaiyoru_oui/status/2138803035040334309'
  } },
  /* v7.585 (2027-01-02): material card he asked to file
     under 人間的魅力 — words as foreplay. */
  { h:'素材——言葉は前戯になる', paras:[
    '言葉そのものが前戯になる、という素材を置く。しっかり噛み合った気持ちのいい会話は、身体に触れる前から相手の中に入り込んでいて、ほぼセックスみたいなものだ、という読みだ。だから言葉は大事に扱った方がいい。',
    '反対に、相手を見ずに自己主張だけを投げつける言葉は、相手と噛み合っていない分、ただの自慰行為でしかない。会話が前戯になるかどうかは、相手の反応を見て言葉を合わせられるかで決まる。'
  ], material:{
    title:'言葉は前戯になる',
    note:'噛み合った会話はほぼセックス。相手を見ない自己主張は自慰行為でしかない。',
    url:'https://x.com/nerson_manvilla/status/2139015592304902472'
  } }
];
function charmOpenMaterial(url){
  /* v7.574 (2027-01-02): his instruction — material cards
     open straight in the X app, not via Brave. twitter://
     is the X app's own scheme; if the app is absent the
     page stays visible and we fall back to the web URL. */
  const m = String(url).match(/\/status\/(\d+)/);
  if(!m){ window.open(url, '_blank'); return; }
  location.href = 'twitter://status?id=' + m[1];
  setTimeout(()=>{ if(document.visibilityState === 'visible') window.open(url, '_blank'); }, 1200);
}
function renderCharmAllure(){
  const items = CHARM_ALLURE.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> '<h3 class="subhead">' + esc(sec.h) + '</h3>' + sec.paras.map(p=> '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>').join('')
    + (sec.material? '<button class="charmxref" onclick="charmOpenMaterial(\'' + escA(sec.material.url) + '\')"><span><span class="modelname">' + esc(sec.material.title) + '</span><br><span class="charmxrefgo">' + esc(sec.material.note) + '</span></span><span class="charmxrefgo">開く ›</span></button>': '') }));
  return { html: charmSubNavHTML('allure', items), wiring: [] };
}
/* v7.580 (2027-01-02): topic book tab in 男女.
   v7.579 (2027-01-02): sexual-topic entry patterns tab in 男女.
   v7.578 (2027-01-02): episode collection tab in 男女.
   v7.577 (2027-01-02): direct route as the main axis.
   v7.576 (2027-01-02): plain-language rewrite, ordered
   as the practical path — close the distance, make the
   two-person plan, read the reaction, take the refusal
   well. No researcher names, no years. Premise binding:
   not manipulation; the other person's freedom first;
   no guaranteed technique, only better odds. */
const CHARM_COURTSHIP = [
  { h:'前提——肩書きがない側の武器', paras:[
    '口がうまければ世界を制することができる。このタブは、口説きを小手先の台詞集じゃなくて、言葉で場を制する力の一対一への応用として扱う。',
    '条件は一般的なものとして置く。学生、駆け出し、転身したばかり。肩書きも金も後ろ盾もない側が、資本のある側と同じ土俵に立つ場面は珍しくない。その条件で実際に効くのは、大きく四つ。言葉の質、存在の安定、笑わせる力、そして相手への関心の具体性。どれも資本なしで鍛えられる。',
    '枠を固定する。これは相手を操ったり騙したりする技術の話じゃない。相手には相手の自由と判断がある。自分にできるのは、言葉と存在の質を上げること、踏み込む場面で踏み込むこと、引かれたら威厳を持って引くことまでだ。保証される技術はない。あるのは、水準を上げた分だけ確率が上がるという話で、このマニュアルの主張は全部その形を取る。',
    '根拠のない型も置かない。返信をわざと遅らせる、冷たくして気を引く。いわゆる駆け引きは効かない。やるべきは逆で、好意は具体的に示して、重さだけを削ることだ。'
  ], figs:[
    { type:'table', title:'資本の有無で、使える武器が違う', head:['', '資本がある側', '資本がない側'], rows:[
      ['決め手', '肩書き・収入・場の所有', '言葉・存在・ユーモア・関心の具体性'],
      ['選ばれ方', '条件で選ばれる', '会った時の質で選ばれる'],
      ['鍛え方', '地位を上げる（年単位の話）', '言葉と振る舞いを磨く（今日から）'],
      ['弱点', '資本を失えば崩れる', '場数が要る。当たらない日もある']
    ], note:'無い側の武器は、いまの条件のまま鍛えられる。' }
  ]},
  { h:'率直ルート——恋愛のふりをしない', paras:[
    'このタブの主軸は、回りくどい恋愛ルートじゃない。興味のない会話を続けて、なんとなく恋愛になっていく流れを待つんじゃなくて、率直にセックスへ持って行く。それがここでの基本の進め方だ。',
    '率直さは失礼じゃない。むしろ逆で、恋愛のふりをして体だけ狙う方が不誠実だ。相手は恋愛だと思って時間と気持ちを使っているのに、こっちは最初から違う目的だった。それが一番相手を傷つける。最初から本音を置けば、相手は本音で選べる。選ぶ権利を相手に渡すことが、率直さの正体だ。',
    '会話の役割も整理しておく。会話は、相手を知るため、安心してもらうため、合意を取るためのものだ。恋愛ごっこの儀式じゃない。興味のない話題で無理に盛り上げる必要はないし、趣味が合わないことを埋めるために何週間も回り道する必要もない。短くても、本音のある会話の方が温度は上がる。',
    '率直と、露骨・強引は別物だ。率直は、早い段階で、短く、断りやすい形で、自分の希望をはっきり言うこと。露骨は、相手の準備を無視して単語だけぶつけること。強引は、答えを待たずに進めること。目指すのは率直だけだ。',
    '言い方の例。「君に惹かれてる。正直、そういう関係になりたいと思ってる。そっちはどう？」「恋人としてじゃなくて、お互い納得した上でそういう関係って、あり？ 無理なら全然いいよ」。希望と、断っていいという余地を、同じ一言の中に入れる。長く説明しない。言い訳も付けない。',
    'タイミングは、初対面でいきなりぶつけるのとは違う。好意の表示があって、二人で会う約束があって、距離の表示があったら、その温度があるうちに言葉にする。何ヶ月も引っ張って恋愛の形に寄せていく必要はない。率直に言えば、答えもはっきり返る。それが利点だ。曖昧に続けるより、相手の時間も自分の時間も奪わない。',
    '断られたら、その場で明るく引く。「そっか、分かった。言ってくれてありがとう」。理由を聞かない、不機嫌にならない、関係を壊さない。率直に言って率直に引けることが、次に率直に言える前提になる。前提は変わらない。相手も望んでいることが全てで、引いたら止まる。'
  ], cards:[
    { name:'率直の型', pts:['早い段階で言う', '短く言う', '希望と「断っていい」を同じ一言に', '言い訳を付けない'] },
    { name:'やらないこと', pts:['恋愛のふりをして体だけ狙う', '興味のない会話で回り道する', '答えを待たずに進める', '断られて不機嫌になる'] }
  ]},
  { h:'言葉の力は「聞く力」', paras:[
    '核は三つの部品に分解できる。言葉の精度、余裕、聞く力。',
    '一番効くのは質問だ。特に、相手の答えを受けて掘る質問。「へえ、それってどういうこと？」「なんでそう思ったの？」。質問を多くする人ほど好かれて、「ちゃんと聞いてくれてる」と評価される。二度目の約束が取れるかどうかも、ここで差がつく。質問は尋問と紙一重だけど、相手の言葉を材料にする限り、関心の表示として働く。',
    '親密さの核は、相手が「自分のことを理解して、認めて、気にかけてくれてる」と感じることだ。質の高い聞き方をされた人は、考えが整理されて、相手への態度が開く。雄弁さは喋る量じゃなくて、この応答の質だ。',
    '精度とは、相手のことを正確に言い当てる力だ。誰にでも言える褒め言葉は情報量がゼロで届かない。観察に基づく具体的な一言——相手の選択や趣味や仕事の進め方への言及——は、「見られてる」という事実を作る。言葉は「あなたにだけ言える」形の時に届く。',
    '声と速度にもコツがある。適度に速く、淀みなく、間を恐れずに話せる人は有能に聞こえる。速すぎれば落ち着きがなく聞こえる。要は速度そのものより、慌てていないことだ。',
    '余裕は、結果に飢えていないことの表示だ。返事の速さに一喜一憂しない。沈黙を埋めようとしない。断られても顔が崩れない。聞く、相手の関心事を話す、名前を覚える。昔から言われてる実務の知恵は、結局ここに集まる。'
  ], figs:[
    { type:'svg', kind:'trio', title:'言葉の力の三つの部品', items:[
      { t:'言葉の精度', s:'観察に基づく具体性' },
      { t:'余裕', s:'結果に飢えない表示' },
      { t:'聞く力', s:'拾って、返して、深める' }
    ], result:'言葉の力' }
  ]},
  { h:'会話の入り方、深め方', paras:[
    '入口は、共通の物と場に置く。作品、展示、その場の出来事、相手の持ち物。目の前にある具体的な物への一言は、最も警戒されず、最も続きやすい。似ているもの同士は惹かれ合う。共通の対象への関心は、最初に確認できる「似ている」だ。',
    '保つ技術は、相手の言葉を拾うことだ。相手が言った言葉の中の固有名詞と感情の言葉を、次の自分の文に使って返す。拾われた側は「聞かれてる」と感じて、会話は深まる。自分の話を挟むのは、相手の話が一巡してからでいい。',
    '深まりの実態は、開示の交換だ。自分を開く人は好かれる。人は好きな相手にこそ開く。そして人は、自分が開示した相手を好きになる。深さは量より効く。段階的に深くなる話を交互に交換すると、初対面同士でも親密さが生まれる。一方が長く語る形より、交互に開く方が好意が生まれる。',
    '場面ごとに、入口と失敗の型は違う。展示のオープニングでは、作品の前での作品についての一言が入口になる。失敗は、知識の展示と、作家本人の前での批評の披露だ。バーでは、輪の外側からの短い一言。失敗は、割り込んでの長話と、奢りの見せつけだ。職場やバイト先は、会う回数自体が好意を上げる場だけど、相手に逃げ場がない分、踏み込み過ぎは評判として残る。友人の紹介は、共通の知人という安心が既にある場で、失敗は紹介者の手前を潰す振る舞いだ。',
    '閉じ方も設計する。会話が一番温かいところで、自分から切る。「もっと話したいけど、そろそろ戻らないと」。名残を残して切ることが、次の接触の入口になる。温まり切って話題が尽きてから崩れるより、余韻のある終わりの方が強い。'
  ], figs:[
    { type:'table', title:'場面別の入口と失敗', head:['場面', '入口', 'よくある失敗'], rows:[
      ['展示のオープニング', '作品の前で、作品についての一言', '知識の展示／本人の前での批評'],
      ['バー・酒場', '輪の外側から短く一言', '割り込んで長話／奢りの見せつけ'],
      ['職場・バイト先', '仕事の中の小さな具体性', '逃げ場のない相手への踏み込み過ぎ'],
      ['友人の紹介', '紹介者の文脈と共通の話題', '紹介者の手前を潰す振る舞い']
    ], note:'場が違えば、効く一言も、致命傷も違う。' }
  ]},
  { h:'色気のある会話——下ネタより距離', paras:[
    '色気は下ネタの量じゃない。落ち着いた話し方、目を見ること、沈黙を恐れないこと、好意を隠しすぎないこと、媚びないこと、自分の世界を持っていること。性的な単語を出さずに「あなたを特別な対象として見ている」と伝わる会話が、色気のある会話だ。',
    '具体形は三つ。五感や距離に触れる一言——「さっきから声がすごく心地いいね」「隣にいると、ちょっと距離近くてドキドキするな」。好意の軽い提示——「話しててすごく楽しいから、もう少し一緒にいたいなって思ってる」。そして相手の言葉を拾って返すこと。質問だけだと面接になる。聞く側に、自分の感覚や気持ちを少しだけ言葉にして見せる自己開示をセットにする。',
    '褒めは評価じゃなくて目撃証言だ。見た事実＋自分の気持ち＋質問。本人が選んだもの、気遣い、話し方みたいな「選んだこと・したこと」を具体的に言う。「笑ったとき雰囲気変わるね」みたいに、その人だけに言える形。体型や顔のパーツ、年齢、他の人との比較は避ける。',
    '恋愛の話題へは一段だけ移す。いきなり過去の恋愛や傷に踏み込まない。深さの順番は、事実→好み→感情→価値観。相手も乗ってきている言葉や返しがある時だけ、もう一段。楽しんでいないのに性的な話題を続けるのは色気じゃなくて押し付けだ。',
    '核心はこれだ。欲望を持ちながらも、その欲望に振り回されない人には色気がある。自信のある人は、自分の価値を証明するために相手を必要としない。'
  ]},
  { h:'距離の詰め方——踏み込みと押し通しは別物', paras:[
    '距離は、安全な雑談の長さでは縮まらない。縮むのは、自分のことも相手のことも、一段深い層が交換された時だ。当たり障りのない会話を長く続けることは、深さの交換を先延ばしにしているだけのことが多い。',
    '踏み込みの実体は、関心の具体性だ。「何を描いてるの」「最近よかった展示は」「なんでその作家が好きなの」。相手が何に時間と情熱を使ってるかを聞く質問は、際どくなくても核に届く。出会い方や別れ方のような際どい話題は、その人の生き方を聞く形にはなるけど、好意の気配と場を選ぶ。際どさ自体は目的じゃない。',
    '手順は三つ。まず観察で材料を集める。持ち物、言葉の選び方、笑いのツボ。次に、材料に基づく具体的な質問か、自分の側の小さな開示を一つ置く。こちらが一段開けば、相手も一段開きやすい。そして相手の反応を読む。答えが広がるなら進む。返しが短い、体が引く、話題を変える。その気配があれば、その場はそれ以上行かない。',
    '踏み込むことと押し通すことは別物だ。引かれたら止めるのが大人の側で、それは敗北じゃない。止められること自体が、余裕と威厳の表示になる。踏み込まなければ嫌われないけど、近づきもしない。その緊張を引き受けるのが、踏み込む側の役目だ。',
    '好意は隠さない方が得だ。人は、自分に好意を示してくれる相手を好きになりやすい。隠す必要があるのは好意じゃなくて、必死さの方だ。'
  ], figs:[
    { type:'svg', kind:'axes', title:'踏み込みと反応の四つの場面', x:'踏み込みの深さ', y:'相手の反応の温度', cells:[
      { t:'雑談で終わる', s:'安全だが距離は動かない' },
      { t:'距離が縮む', s:'深さの交換が起きた形' },
      { t:'無難に終わる', s:'害はないが何も起きない' },
      { t:'押し通しになる', s:'引かれたら止めるのが大人の側' }
    ] }
  ]},
  { h:'誘い方——二人で会う約束の作り方', paras:[
    'セックスまでの道で、最初の関門はここだ。グループや偶然の場から、「二人で会う約束」に移れるかどうか。誘いは会話の延長じゃなくて、設計だ。要件は三つ。短いこと。具体的なこと。断れる形であること。',
    '短い——誘いの文は一文で言い切る。理由や言い訳を重ねるほど、重さと必死さが伝わる。具体性——日時、場所、所要時間を言い切る。「今度ご飯でも」が弱いのは、相手の側に判断材料がなくて、返事のコストが高いからだ。「来週の土曜、〇〇の展示に行くけど一緒にどう。昼から2時間くらい」なら、相手は予定と照らして即答できる。',
    '断れる形——「ダメなら全然大丈夫」を添える。返事を急かさない。断られた時の受け方まで先に決めておく。逃げ道を残すのは弱さじゃない。相手に逃げ道を渡せること自体が、余裕の証明になる。断る側のコストを下げる設計が、結果として誘いの確率を上げる。',
    '内容は、相手の核に接続したものにする。距離を詰める場面で聞いた、その人が好きなもの。展示でも食事でも、相手にとって「誘われた内容自体が嬉しい」形が最も強い。自分の行きたい場所への付き添いじゃなくて、相手の興味への招待として設計する。',
    '場所と時間帯にも意味がある。最初の二人は、昼間の明るい場所がいい。カフェ、展示、散歩。相手が安心して来られて、帰りたくなったら帰れる形。それが「この人は安全だ」という表示になって、次の約束に繋がる。いきなり夜の密室に誘うのは、相手の警戒を上げるだけで得がない。',
    '誘いのサイズは小さく始める。初回は30分から1時間のコーヒー、次は2時間の食事、その次に半日。理由を一言添えると通りやすい。「前に言ってた展示、今週までだから」。日程は二択で聞くと相手の判断が小さくなるけど、「選ばない選択肢」も必ず言葉にする。二択だけだと逃げ道が消えて圧力になる。「土曜か日曜、どう？ どっちも無理なら、また今度で全然いいよ」。確信が持てるまで待たない。確かめるのは気持ちじゃなくて、予定への反応だ。',
    '駆け引きの検証もしておく。「つれない態度が気を引く」は効かない。手に入りにくい相手が魅力的に見えるのは、「他の人には手に入りにくいけど、自分にはそうじゃない」という選択的な形だけだ。返信を遅らせる、冷たくする類の操作は逆効果。やるべきは逆で、好意は具体的に示して、重さだけを削ることだ。'
  ], figs:[
    { type:'table', title:'誘いの形——重い形と軽い形', head:['', '重い形', '軽い形'], rows:[
      ['文の作り', '理由と前置きが長い', '一文で言い切る'],
      ['具体性', '「今度」「そのうち」', '日時・場所・所要時間を言う'],
      ['断りやすさ', '断ると気まずい空気', '「ダメなら全然大丈夫」を添える'],
      ['内容', '自分の都合への付き添い', '相手の好きなものへの招待'],
      ['場所と時間', 'いきなり夜の密室', '昼間の明るい場所から']
    ], note:'断る側のコストを下げることが、誘う側の確率を上げる。' }
  ]},
  { h:'断られた時の引き際', paras:[
    '断られることは、この勝負の通常の経過だ。確率を上げる話をしている以上、当たらない回数の方が多い。問題は断られることそのものじゃなくて、断られた後の振る舞いが、その人の値段を決めることだ。',
    '受け方は先に決めておく。一拍置いて、軽く笑って、「そっか、ありがとう」とだけ返す。理由を聞かない。説得を始めない。表情を崩さない。小さい場面の振る舞いがその人の大きさとして読まれるのは、口説きの場でも同じだ。',
    '場の構造も関係する。展示の場、バー、職場——口説きの起きる場所はたいてい、同じ顔ぶれが繰り返し会う小さな世界だ。会う回数が好意を育てるのと同じ回路で、振る舞いは評判として蓄積する。断られた場面での態度は、その場にいた全員への表示でもある。引いた後は蒸し返さない。挨拶が普通にできる、共通の場で自然に振る舞える。その変わらなさが、次の機会の前提になる。',
    '自分を安くしない線はここでも同じだ。好かれるために自分を貶めない。想像上の気まずさに謝り続けない。相手の機嫌を取りに行かない。威厳を持って引けることが、口説きの最後の技術になる。'
  ], cards:[
    { name:'しないこと', pts:['理由を聞く、説得する', '表情と態度を崩す', '後から蒸し返す、避ける', '自分を貶めて機嫌を取る'] },
    { name:'すること', pts:['一拍置いて軽く受ける', '「ありがとう」で締める', '次の機会まで態度を変えない', '自分の仕事と生活に戻る'] }
  ], figs:[
    { type:'svg', kind:'flow', title:'断られた時の四つの動き', steps:[
      { t:'一拍置く', s:'即座に反応しない' },
      { t:'軽く受ける', s:'笑って「ありがとう」' },
      { t:'場を汚さず引く', s:'説得も弁解もしない' },
      { t:'態度を変えない', s:'関係は在庫として残る' }
    ] }
  ]},
  { h:'セフレの作り方——形を言葉で決める', paras:[
    'セフレは、曖昧な流れで始めるものじゃない。はっきりした合意で成立する関係だ。合意は二層ある。その場その場の同意と、関係の形そのものへの同意。両方が要る。',
    '切り出し方は、「セフレ」という単語をぶつけるより、求める距離感を描写する方が伝わる。相手の魅力は認めていること、今の自分は恋人の枠に入るつもりがないこと、それでも会いたいと思っていること。その三つを正直に言って、選ぶ権利は相手に渡す。恋愛を望まないのに、隠して恋人候補みたいに振る舞うのは嘘になる。希望が近い人と出会う方が、結局は早いし壊れない。',
    'ルールは抽象的な言葉じゃなくて、行動のレベルで決める。連絡の頻度、会う頻度と時間帯、泊まりの可否、家への出入り、お金の負担、他の相手の可否、SNSや写真の可否、避妊と性感染症の検査、そして終わり方。連絡の頻度そのものが、関係への期待の水準を調整している。恋人みたいに毎日連絡すれば、期待も恋人の水準になる。',
    '「感情を持ったら負け」みたいな禁止ルールは、破綻しやすい。感情は禁止で消えるものじゃない。持った時にどうするか——言う、距離を置く、形を変える——を決めておく方が現実的だ。',
    '壊れる最大の理由は、期待のズレだ。片方は割り切っているつもりで、もう片方は恋愛に進むつもりだった。そのズレは、始める前に言葉で潰しておく。気持ちが変わったら、すぐ言う。数回に一度、服を着ている時に「今の関係、無理してない？ 変えたいルールとか違和感はない？」と点検する。',
    '終わり方も始める前に設計する。どちらかに恋人ができた、恋愛感情が芽生えた。その時は隠したり引き伸ばしたりせず、正直に言って、責めずに綺麗に終えるか距離を置く。最初にそう合意しておくと、終わりが裏切りにならない。恋人じゃないからといって、敬意を省略していいわけじゃない。「体だけ」と扱われた瞬間に、人は冷める。'
  ], cards:[
    { name:'決めること', pts:['連絡と会う頻度・時間帯', '泊まり・家への出入り・お金', '他の相手の可否', '避妊と検査', '終わり方と点検の間隔'] },
    { name:'壊さないために', pts:['期待のズレを先に言葉で潰す', '気持ちが変わったらすぐ言う', '服を着ている時に定期点検', '「体だけ」と扱わない'] }
  ]},
  { h:'長い目で——言葉と実績', paras:[
    '言葉は最初、単独で戦う。やがて実績が言葉の後ろに立つと、同じ言葉の重みが変わる。実績は言葉の通訳として働いて、言葉は実績の届く範囲を広げる。互いの増幅器だ。だから長い目では、言葉を磨くことと、自分の仕事で実績を作ることは、別の話じゃなくなる。',
    '順番を間違えない。実績ができるまで待つのが先じゃない。今の条件で言葉、存在、ユーモア、関心の具体性で戦って、場数を踏んで、並行して実績を作る。待つ側に回った瞬間、どちらの資本も育たない。',
    'このページの読み手にとっての実績は、まず作品だ。絵で見る者を圧倒する力。それが最終的に、言葉の側の最強の資本になる。'
  ], figs:[
    { type:'svg', kind:'pyramid', title:'資本が積み上がる順番', layers:[
      { t:'言葉の質', s:'今日から鍛えられる' },
      { t:'場数', s:'遭遇のたびに積む' },
      { t:'実績', s:'言葉の裏付けになる' },
      { t:'圧倒', s:'実績が通訳になる' }
    ] }
  ]}
];
function renderCharmCourtship(){
  bizFigStore = [];
  const items = CHARM_COURTSHIP.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('courtship', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'allure\')">性的魅力——見せ方と確率を上げる前提<span class="charmxrefgo">「性的魅力」タブで読む ›</span></button>';
  return { html, wiring: [] };
}/* v5.82.55: 威厳と神秘 tab + 小物と大物 tab (his calls via
   Social Labo, 2026-11-27). 威厳と神秘: how an artist's dignity
   and mystique are born and deliberately made — dignity as
   never cheapening yourself (his standing principle), bearing
   as an amplifier of evaluation (his words, 2026-11-27 01:38),
   mystique as the design of what is shown and how much
   (Warhol's silence in interviews; Picasso's supply control —
   his cited model for protecting a work's value), and myth
   growing through OTHER people's testimony (the Sylvester
   interviews carrying Bacon's eloquence). The production
   guide's 「制作時の顔つきと、作家の威厳」 chapter stays in
   the guide and covers the making-side stance; this tab is
   the charm-side piece — how dignity and mystique are READ
   by others — and does not repeat the chapter's text.
   小物と大物: his question 「小物感の正体ってなんだろう」
   decomposed — smallness is read from behaviour in small
   moments, not from ability or status: visible lack of
   composure plus the gap between the asserted self-image and
   actual behaviour; stature is the reverse （茂木哲也's
   「今日中って言った僕が悪いんです」, shared 2026-11-17;
   人前で貧乏くさい・情けないことをしない, 2026-11-18).
   Sources: adult-sociality-material.md （威厳の線 / オーラ /
   風格・オーラ・威厳の必然 / 人前でしないこと / 茂木哲也
   case). Both tabs sit right after セルフプロデュース:
   the "how one is read" cluster next to オーラを稼ぐ. */
/* v7.576 (2027-01-02): plain-language rewrite as the
   practical path to sex, in order — atmosphere, saying
   it, reading the reaction, consent, what comes after,
   safety, afterwards. Body knowledge only as much as
   the path needs. Premise binding: the other person
   wanting it is the foundation; if they pull back, stop;
   never push through ambiguity; no tactics that use
   alcohol or situations to dull judgement. */
const CHARM_SEX = [
  { h:'前提——相手も望んでることが全て', paras:[
    'セックスまでの持ってき方を、順番で書く。主軸は率直ルートだ。回りくどく恋愛の形に寄せていくんじゃなくて、早い段階で、短く、断りやすい形で、自分の希望をはっきり言う。雰囲気を作る、気持ちを伝える、反応を読む、合意を取る、その先へ進む、終わった後の振る舞い。',
    '前提を最初に固定する。相手も望んでいることが全てだ。引いたら止まる。曖昧なまま押し切らない。酒や状況で相手の判断を鈍らせて進める手口は、ここには書かないし、やらない。操るテクニック集でもない。',
    '目指す形は「どうにかして」じゃなくて、「向こうもしたいと思って、はっきり合意する」形だ。その形でしか、後で自己嫌悪にならないし、相手も傷つかないし、関係も壊れにくい。',
    '身体の仕組みの知識は、持ってき方に必要な分だけ入れる。焦ると体はついてこない。リラックスが先。男女で温まり方が違う。その三つを押さえれば、順番の意味が分かる。'
  ]},
  { h:'率直に言う——早い段階で、短く、断りやすく', paras:[
    '率直に言うことは、失礼なことじゃない。恋愛のふりをして体だけ狙う方が不誠実だ。興味のない会話を続けて恋愛になっていくのを待つより、自分の希望を早い段階で言葉にして、相手に選んでもらう方が誠実で、早い。',
    'ただし率直と露骨・強引は別物だ。率直は、希望をはっきり言って、答えを相手に委ねること。露骨は、相手の準備を無視して単語だけぶつけること。強引は、答えを待たずに進めること。形は三つ。早い段階で言う。短く言う。断りやすい形で言う。',
    '誘いの言い方の例。「正直、君とそういう関係になりたいと思ってる。そっちはどう？」「今日、もう少し二人でいたい。もしよかったら、この後も一緒にいない？ 帰りたいなら全然無理しないでね」。希望と、断っていいという余地を、同じ一言に入れる。',
    '関係の形の伝え方の例。「一緒にいるのは楽しいし、惹かれてる。ただ、今は恋人という関係は求めてないんだ。お互い納得できる形なら、そういう関係でいたいと思ってる。無理なら、はっきり言ってくれていいよ」。恋愛を望まないのに恋人候補みたいに振る舞わない。形を先に言葉にすることが、後で相手を傷つけないための前提だ。',
    '断られたら、即座に引く。「そっか、分かった。大丈夫だよ」「教えてくれてありがとう」。理由を問い詰めない、繰り返さない、急に冷たくならない。率直に言ったからこそ、断りもはっきり返る。その答えを綺麗に受け取ることが、関係を壊さない引き際だ。',
    '会話は、相手を知るため、安心してもらうため、合意を取るためのものだ。恋愛ごっこの儀式じゃない。興味のない話題を続ける必要はないし、回り道で温度を上げる必要もない。本音を一つ置いて、相手の答えを受け取る。それが率直ルートの全部だ。前提は変わらない。相手も望んでいることが全て、引いたら止まる、曖昧なまま押し切らない。'
  ], cards:[
    { name:'言い方の型', pts:['早い段階で、短く', '希望＋「断っていい」を同じ一言に', '関係の形も先に言葉にする', '言い訳・説明を長くしない'] },
    { name:'断られたら', pts:['「そっか、分かった。大丈夫だよ」', '理由を聞かない', '繰り返さない', '関係を壊さず引く'] }
  ]},
  { h:'雰囲気の作り方——二人きりの時間', paras:[
    '二人で会う約束が取れたら、次は雰囲気だ。雰囲気は偶然じゃなくて、場所と時間と余裕で作る。',
    '場所は、相手が安心できる所から始める。昼間のカフェ、展示、散歩。会話が深まって、距離が縮んで、次は少し長く、少し静かな場所へ。急に密室へ連れて行こうとすると、相手の警戒が上がって、温度は逆に下がる。',
    '時間に余裕を持つ。次の予定が詰まってる、終電が近い、そういう焦りは相手に伝わる。体も同じで、興奮の立ち上がりには先にリラックスが要る。不安や焦り、「うまくやらなければ」という緊張が勃起や潤滑を妨げるのは、気合いの問題じゃなくて体の配線の問題だ。だから場を急がないことが、そのまま体の準備になる。',
    '距離は少しずつ詰める。並んで歩く、隣に座る、手が触れる距離。相手が距離を保とうとするなら、その距離が今の答えだ。近づいてくる、もたれてくる、手を握ってくる。そういう表示があったら、受け止めて返す。こっそり先へ進めるんじゃなくて、寄ってきた分をちゃんと返すのが正解だ。',
    '酒を雰囲気作りの道具にはしない。相手が酔って判断が怪しい状態で進めるのは、前提違反だ。自分も、酔いに任せて踏み込む形は取らない。'
  ], figs:[
    { type:'svg', kind:'flow', title:'雰囲気ができる順番', steps:[
      { t:'安心できる場所', s:'昼間・明るい所から' },
      { t:'時間の余裕', s:'焦りは相手にも体にも伝わる' },
      { t:'距離を少しずつ', s:'相手の表示に合わせて' },
      { t:'寄ってきたら返す', s:'こっそり進めない' }
    ], note:'急がないことが、そのまま体の準備になる。' }
  ]},
  { h:'気持ちの伝え方——言葉にする', paras:[
    '雰囲気ができても、言葉にしなければ「なあなあ」で終わる。いい感じのまま何もしないと、温度は自然に下がる。必要なのは、エッチな方向へ話を拡大させることじゃなくて、本音を一つ置くことだ。',
    '言い方は、嘘のない短い一言でいい。「昨日みたいにくっつかれるの、正直嬉しい」「君と話してる時間が好きだ」「もっと近づきたい」。大げさな告白じゃなくて、今の気持ちの表示だ。',
    '謝りすぎないことも大事だ。何かで謝る場面があったとしても、「とんでもないことをした」まで自分を責めると、相手は安心させるために「たまたまだよ」と誤魔化すしかなくなる。お互いに「あれは事故でした」という建前に逃げ込むと、次に近づく理由がなくなる。謝るべきことは謝って、その後は本音を置く。「嬉しかった」と「楽しかった」は、建前を外す言葉だ。',
    '伝えたら、相手の返しを待つ。乗ってくる、照れる、距離が近くなる。そういう返しなら進める。はぐらかす、距離を取る、話題を変える。そういう返しなら、その場はそれ以上行かない。言葉にした時点で、君の側の仕事は終わってる。後は相手の答えを受け取るだけだ。'
  ]},
  { h:'誘いの言葉——要求じゃなく招待', paras:[
    '気持ちを伝えたら、次は誘いの言葉だ。形は要求じゃなくて招待。自分の希望をはっきり言って、相手が自由に判断できる余地を残す。遠回しに家へ連れてきて意図を明かすより、正直に言う方が誠実で、通りもいい。',
    '言い方の例。「もう少し一緒にいたいんだけど、どう？」「正直、今日はもっと親密になりたいと思ってる。そっちはどう？」「この後、もう少し二人でいたい。明日早いとか、今日は帰りたいなら全然無理しないでね」。触れる前にも短い言葉を足す。「手、繋いでもいい？」「すごく触れたいと思ってるんだけど、嫌じゃない？」。相手の動きが止まったり、考え込んだりしたら、それ以上進めずに手を引く。',
    '事前の確認は、移動する前や酒を飲む前、まだシラフの段階で軽く済ませておく。避妊のこと、体調のこと、今夜は泊まるのか帰るのか。直前になってからだと、確認そのものが圧力になる。先に済んだ確認は、不安を消して場を軽くする。ただし事前確認は同意の予約じゃない。その場で相手が引いたら、前に何を話していても止まる。',
    '大胆さと強引さは別物だ。大胆は、希望を言葉にして、答えを相手に委ねること。強引は、答えを待たずに進めること。好意的な態度も、二人きりでいることも、家に来ることも、同意とは別物だ。'
  ]},
  { h:'相手の反応の読み方', paras:[
    '反応は読むものだけど、過信しない。手がかりはある。自分から近づいてくる、体を寄せる、手を握る、目が合う時間が長い、次に会う話に乗ってくる。そういう表示が重なれば、好意の可能性は高い。',
    '逆の表示もはっきりしてる。返事が短い、体が引く、距離を取る、話題を変える、手を引く。その気配があったら止める。線は相手が引いた所にある。',
    '読み違いやすい所を二つ。まず、くっつきたい・甘えたいと、セックスしたいは別だ。腕を掴んで寝る、もたれかかる、恋人繋ぎする。それは「甘えたい」の表示であって、その先の合意じゃない。「好きだけど、そこまではまだ」という状態は普通にある。',
    'もう一つ、身体の反応は同意の証明じゃない。潤滑がある、勃起してる、そういう体の反応は刺激への反射でも起きる。特に女性では、体の反応と「求めている」は一致しにくい。判断材料は体のサインより、本人の言葉と態度だ。',
    '見るのは、断られたかどうかより断り方だ。代替案が出るか、話が具体化してくるか。そういう返しなら、温度はある。流れたら、その場は引く。もう一度誘うのは、相手から具体的な返しがあった時だけだ。曖昧な笑顔や言いよどみは同意じゃない。声や表情が気持ちよさそうでも、本音とは限らない。相手を傷つけたくなくて、不満を言えない人は少なくない。だからこそ、断れる空気を先に作ることが、反応を正しく読む前提になる。',
    'みんながいる場での大胆さも、読み方に注意が要る。周りがいるからこそ、安全に甘えられる面がある。二人だけになった時に同じ温度かどうかは、別に確かめるものだ。だから二人で会う約束が関門になる。'
  ], figs:[
    { type:'table', title:'反応の読み方——表示と注意', head:['表示', '意味しやすいこと', '注意'], rows:[
      ['自分から近づく・寄せる・握る', '好意・甘えたい気持ち', 'その先の合意とは別'],
      ['次に会う話に乗ってくる', '関係を進めたい表示', '具体的な約束まで進める'],
      ['返事が短い・距離を取る', '今は引いている', 'その場はそれ以上行かない'],
      ['手を引く・体が固まる', '線を越えた表示', 'すぐ止める。言い訳しない'],
      ['体の反応がある', '刺激への反射のことも', '同意の証明にはならない']
    ], note:'サインは仮説。確定は言葉で取る。' }
  ]},
  { h:'合意の取り方——聞く、確認する', paras:[
    '合意は、雰囲気で察するものじゃなくて、言葉で取るものだ。格好悪いことじゃない。むしろ、はっきり聞けることが余裕と誠実さの表示になる。',
    '聞き方は短く、断れる形で。「キスしていい？」「このまま続けていい？」「今日はここまでにしようか」。相手が「うん」と言える形と、「やめよう」と言える形を、両方用意する。断れない聞き方は、聞いたことにならない。',
    '合意は一回取れば終わりじゃない。段階が進むごとに、その都度あるものだ。キスがOKでも、その先がOKとは限らない。途中で相手が引いたら、そこで止まる。理由を聞かない。機嫌を悪くしない。止められることが、次の機会の前提になる。',
    '避妊の確認も合意の一部だ。事前に言葉にできることは、相手の身体を預かる側の資格の話だ。直前ではなく、落ち着いた場面で。「壊す」のは雰囲気じゃなくて不安の方で、確認済みのことは最中に考えなくて済む。',
    '合意は毎回取るものだ。過去の関係は、次の同意にならない。沈黙は同意じゃない。途中で変わったら、その時点で止まる。話す場所はベッドの外がいい。散歩、食器洗い。帰れない密室では聞かない。正面から見合わない方が、短く軽く話せる。',
    '相手が酔ってる、眠ってる、判断が怪しい。そういう状態では合意は取れない。寝てる相手に触れるのは、好意があってもやらない。起きてる時に、言葉で向き合うのが一番強いし、後で青ざめることもない。'
  ], figs:[
    { type:'svg', kind:'flow', title:'合意の取り方', steps:[
      { t:'短く聞く', s:'断れる形で' },
      { t:'答えを受け取る', s:'「うん」も「やめよう」も' },
      { t:'段階ごとに確認', s:'一回で終わりじゃない' },
      { t:'引いたら止まる', s:'理由を聞かない' }
    ], note:'聞けることが、余裕と誠実さの表示になる。' }
  ]},
  { h:'断られた時——1秒で明るく引く', paras:[
    '断られたら、「そっか、分かった。大丈夫だよ」でいい。曖昧な返事は「今はNO」として扱う。理由を問い詰める、繰り返す、急に冷たくなる、不機嫌になる、奢りを持ち出す、冗談で責める。全部ダメだ。落ち込む感情を、相手の責任にしない。',
    '受け方の型は、1秒で明るく引くこと。「あ、そっか！ 急にごめんね。じゃあ今日はここで解散しよう」「教えてくれてありがとう、全然気にしないで」。すねる、理由を問いつめる、翌日まで引きずる。この三つが、次の「したい」を消す。',
    '距離を取りたい表示がなかった場合だけ、翌日に通常運転の連絡を一つ置く。「昨日は楽しかった、ありがとう。ゆっくり休んでね」。断っても関係が壊れない、という信頼が残る。その信頼が、次の機会の前提になる。断られたことは自分の否定じゃない。タイミングと相性の話だ。'
  ]},
  { h:'安全——避妊と性病予防', paras:[
    '避妊の効果は「通常の使い方」で見る。1年間使って妊娠する割合は、コンドームで理想的な使用なら約2%、通常の使用では約13%。低用量ピルは通常約7%で、飲み忘れが効く。子宮内避妊具は1%未満で最も確実な部類だ。何もしない場合は約85%。数字の差は大きい。',
    'コンドームの失敗の主因は、サイズの不適合、油性の潤滑剤で素材が劣化すること、二重に着けること。潤滑剤は水性かシリコーン系を使う。着けるタイミングは、接触の前からだ。',
    '緊急避妊薬は、避妊に失敗した後の手段としてある。72時間以内、早いほど有効で、入手の経路は地域で違う。知らないことは不安になるので、要る前に知っておく側の知識だ。',
    '性病予防でコンドームが担う範囲は大きいけど、完全じゃない。クラミジアと淋病は無症状のまま進んで、放置すれば不妊の原因になる。梅毒、性器ヘルペス、HPVは皮膚や粘膜の接触で移るため、覆えない範囲からは防ぎきれない。HPVにはワクチンがある。検査は保健所で無料・匿名で受けられるものがあり、オーラルセックスでも感染は起こる。',
    '安全の話は、雰囲気を壊す話じゃない。事前に言葉にできることは、相手の身体を預かる側の資格の話だ。'
  ], figs:[
    { type:'table', title:'避妊法の比較（1年間の妊娠率）', head:['方法', '理想的な使用', '通常の使用', '性病予防'], rows:[
      ['コンドーム', '約2%', '約13%', '大幅に下げる（完全ではない）'],
      ['低用量ピル', '約0.3%', '約7%', 'なし'],
      ['子宮内避妊具', '1%未満', '1%未満', 'なし'],
      ['何もしない', '—', '約85%', 'なし']
    ], note:'性病予防を担うのはコンドームだけ。' }
  ]},
  { h:'その先の進め方——焦らない', paras:[
    '合意が取れたら、その先は焦らないことが全部だ。男女で温まり方が違う。男は比較的早く立ち上がるけど、女の人の興奮の立ち上がりは時間がかかるのが普通だ。欲求が最初から湧いてるのではなく、親密さの中で刺激を受けて、体が反応して、そこから欲求が生まれる順番も普通にある。「誘われ方で変わる」のは気分の問題じゃなくて、体の仕組みだ。',
    '数字を先に置く。挿入だけで達する女性は約2割弱。多くの人にとって、挿入は中心じゃなくて、前戯とクリトリスへの刺激の方が中心にある。順番を逆に組むと、構造として届かない。体の準備が整う前に進めると、摩擦と痛みの体験になる。痛みの記憶は次の興奮を妨げるから、急ぐことは長期でも損になる。',
    'クリトリスは、見えている先端が全体じゃない。内部に大きく広がる器官で、先端には感じる力が非常に集中している。密度が高いということは、直接の強い刺激は快感より先に痛みや痺れになりやすいということでもある。周辺から、圧は弱く、が基本だ。',
    'リズムは一定に保つ。興奮が高まってきた瞬間に速く・強く変えるのは、最もよくある失敗だ。高まってきた時ほど変えない。変えるのは、相手の言葉があった時だけにする。',
    '膣の感度は入口側と前壁側に寄っている。いわゆるGスポットは、独立した器官としては確立していない。前壁への圧が効く人がいる、という程度の置き方が正確だ。深さより、角度と当たり方。',
    '潤滑が足りなければ、潤滑剤を使う。それは負けじゃなくて標準の道具だ。摩擦は痛みになって、痛みは興奮を止める。道具で消せる摩擦は、道具で消す。',
    '最中の聞き方は、選択肢の形が効く。「気持ちいい？」の連呼は相手に評価の圧をかける。「このまま」か「もっとゆっくり」か、のように答えが次の動きに直結する聞き方をする。自分の快感も言葉で返す。反応が返ってくることは、相手側の興奮と安心の材料になる。'
  ], figs:[
    { type:'svg', kind:'trio', title:'効く側の三原則', items:[
      { t:'圧', s:'弱く、一定に' },
      { t:'リズム', s:'高まってきた時ほど変えない' },
      { t:'場所', s:'周辺から、中心へ' }
    ], result:'気持ちよさ' }
  ]},
  { h:'終わった後——そこまでが一回', paras:[
    '終わった後には、アフターケアの時間がある。抱擁、会話、水分。達した後は情緒が揺れやすくて、終わった後の接し方の長さと質が、その夜の満足と関係の満足の両方に効く。終わり方までが一回の出来事の内側にある。',
    '男と女で、終わった後の体の形も違う。男にはしばらく再び勃起できない時間がある。女の人は、刺激が続けば再び高まれる。この違いを知らないと、「終わった後」の齟齬が生まれる。自分が終わったから終わり、じゃない。相手がどうしたいかを聞く。',
    'その後の連絡も大事だ。翌日に短くても「昨日は楽しかった」と送る。何もないと、相手は「結局それだけだったのか」と読む。次に会う話まで置ければ、関係は続く形になる。',
    '関係の形の話も、曖昧にしない方がいい。付き合いたいのか、そういう関係でいたいのか。自分の望みを正直に言って、相手の望みも聞く。形が合わないなら、合わないまま進めると誰かが傷つく。合意は体のことだけじゃなくて、関係の形にも要る。'
  ]},
  { h:'セフレを続ける——点検と出口', paras:[
    '割り切った関係を続ける側の話。壊さないために一番大事なのは三つ。友達としての敬意と、恋人ではない線引きを両立させること。服を着ている時に定期点検すること。感情が動いた時の安全な出口を、最初に決めておくこと。',
    '点検は短くていい。「今の関係、無理してない？」「変えたいルールとか、違和感はない？」。聞かれた側が本音を言えるのは、言っても関係が壊れないと分かっている時だけだ。言ったことが次に変わる、その実績が信頼になる。',
    '感情が生まれたら、合意に固執せず見直す。恋愛感情が芽生えた、恋人ができた。その時は隠さず言って、責めずに終えるか、形を変えるか、二人で決め直す。長く続く割り切った関係は少数派で、たいていは形が変わるか終わる。終わり方を設計しておくことが、続けることと同じくらい大事だ。'
  ]},
  { h:'思い込みを外す', paras:[
    '大きさ。男性器の大きさと女性側の満足の関係は、弱いか無い側に寄っている。膣の感度は入口側に集中していて、効くのは寸法より当たり方と動きだ。不安の産業は、実測より不安で商売をしている。',
    '持続時間。挿入から射精までは、真ん中あたりで約5分半。「長いほど良い」に根拠はなくて、長すぎる側は潤滑の枯渇と摩擦、痛みに倒れる。望ましい長さは二人ごとに違う、が正確な言い方だ。',
    '同時に達するのは、映画の演出であって体の標準じゃない。到達のタイミングは別々が普通で、どちらが先かを設計できる方が現実的だ。女性側が先、が多数派の身体には合う。',
    'ポルノは教科書じゃない。演技、編集、選ばれた身体、演出された反応と音声。記録じゃなくて作品だ。実際の相手の反応がポルノと違うのは、相手が悪いのではなく、比べる物が違う。',
    '最後に、技術の位置。性的満足に強く効くのは、特定の技術より、関係の質とコミュニケーションだ。注意が相手に向いていること、言葉が通ること。その土台の上にだけ、技術が乗る。'
  ], figs:[
    { type:'table', title:'思い込みと、実際のところ', head:['思い込み', '実際のところ'], rows:[
      ['大きさが決める', '満足との関係は弱い〜無い。感度は入口側に集中'],
      ['長いほど良い', '真ん中あたりで約5分半。長すぎは摩擦と痛みに倒れる'],
      ['同時が理想', '演出。到達は別々が標準で、順番は設計できる'],
      ['ポルノが手本', '演技と編集の作品。実際の反応とは別物'],
      ['技術が全て', '強く効くのは関係の質とコミュニケーション']
    ], note:'外すのは不安の方で、相手ではない。' }
  ]}
];
function renderCharmSex(){
  bizFigStore = [];
  const items = CHARM_SEX.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('sex', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'courtship\')">言葉で距離を詰める側の話<span class="charmxrefgo">「女の口説き方」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.578 (2027-01-02): friend-to-FWB episode collection, pattern
   chapters built from public first-person accounts (summaries only). */
const CHARM_EPISODES = [
 {
  "h": "前提——実例の読み方と数字",
  "paras": [
   "ここは、実際に友人だった女性とセフレになったエピソードの実例集だ。日本語と英語の公開体験談を61件集めて、重複を除いた約53件を経緯のパターン別に整理した。女性側の視点と、壊れた失敗談も入れてある。",
   "先に数字を置く。192人を1年追った研究では、1年後にセフレ継続26%、恋愛関係15%、友人に戻った28%、関係なし31%だった。友人に戻りたいと望んだ人の59%は実現したが、恋愛になりたいと望んだ人の実現は15%だけだった。日本の調査でも、友達と関係を持った人の行き先は、セフレ継続45%、友達に戻る25%、交際22.5%、友達関係が続けられなくなった7.5%と分かれている。",
   "実例全体で一番はっきりした傾向はこれだ。うまく残った関係ほど、始める前か直後に言葉で定義していた。壊れた関係ほど、定義が曖昧なまま親密さだけが増えていた。セックスそのものより、認識のズレが関係を壊している。",
   "前提は変わらない。相手も望んでいることが全て、引いたら止まる、曖昧なまま押し切らない、酒や状況で判断を鈍らせる手口は使わない、寝てる相手に触れない。実例の中には酒の勢いや流れで始まったものも多いが、それは手本ではなく、壊れた条件として読むこと。"
  ],
  "cards": [
   {
    "name": "数字の読み方",
    "pts": [
     "1年後：継続26%／恋愛15%／友人28%／関係なし31%",
     "友人に戻りたい人の59%は実現",
     "恋愛になりたい人の実現は15%だけ",
     "行き先は最初に言葉にした形に寄る"
    ]
   },
   {
    "name": "実例全体の傾向",
    "pts": [
     "残った関係は定義を言葉にしていた",
     "壊れた関係は定義が曖昧だった",
     "壊すのはセックスより認識のズレ",
     "酒と流れの開始は壊れやすい"
    ]
   }
  ]
 },
 {
  "h": "率直に提案した——合意が明確な型",
  "paras": [
   "【小学校以来の友人・女性から提案】20代半ば、週に何度か男性宅を訪れるようになっていた女性が、数週間後に「訪問時にセックスもしないか」と直接提案した。恋愛にはしない、互いに独身で欲求を満たすだけ、と最初に強く線引きした。3〜4か月続いて終了し、その後も非常に良い友人のまま。互いの結婚式で重要な役割を務めるほどで、今は夫婦同士でも親しい。",
   "【大学の親友・冗談から真剣な話し合いへ】互いの性生活も話せる親友同士、両者独身。友人たちが帰った後「数か月セックスしていない」という話になり、男性が冗談めかして「じゃあ自分たちですればいいのでは」と提案した。女性は笑った後、真剣に検討して合意。始める前に互いの好みをかなり事務的に話し合った。数か月で自然に終了し、双方とも結婚して今も良い友人。",
   "【「感情が出たら止める」と先に決めた】互いに他で満たされない時期に開始。開始前に、セックスだけであること、感情が出たら友情を守るために止めること、恋人ができたら止めることを共有していた。セックスをしない日も通常の友人として過ごし、互いの恋愛相談にも乗った。友情に悪影響はなく、後悔していないという結論。",
   "【離婚後、昔の同僚・友人と】離婚して互いに独身になった後、「欲求があるか、自分もある」という非常に率直な確認から始まった。恋愛的な約束や束縛は求めない形で、人生の話もできる気楽な関係として継続中。大きな問題は語られていない。",
   "【長年の友人・対等な取り決め】互いに深夜に連絡し合う関係で、非独占であることを受け入れ、他の相手と関係を持った場合も互いに知らせていた。結婚する相手が現れるまでは互いの支えになる、という約束。女性が落ち着き、男性が引っ越したことで、大きな儀式もなく終了。友情は壊れなかった。",
   "【大学で知り合い、形を変えた】女性は直前の恋愛を終えたばかりで真剣な交際の準備ができていなかった。中途半端に恋愛を試した後、双方が本当に望むのは友情にセックスを加えた形だと話し合って決めた。互いに独身の時期だけ関係を持ち、数年続いた。女性が現在の夫と出会って終了し、今も食事をする友人。",
   "この型の共通点は、提案が短く、線引きが先に言葉になっていることだ。率直に言ったからこそ、断ることも、終わらせることも、友人に戻ることもできた。率直ルートが実例でも一番綺麗に残っている。"
  ],
  "cards": [
   {
    "name": "うまくいった条件",
    "pts": [
     "提案が短く率直だった",
     "恋愛にしない線引きを先に言った",
     "感情が出たら止める、を先に決めた",
     "恋人ができたら止める、を共有した"
    ]
   },
   {
    "name": "言い方の型",
    "pts": [
     "「恋愛にはしないけど、そういう関係はどう？」",
     "希望と「断っていい」を同じ一言に",
     "終わらせ方まで先に言葉にする"
    ]
   }
  ]
 },
 {
  "h": "宅飲み・終電・泊まり——流れで越えた型",
  "paras": [
   "【宅飲みの残り二人】仲間内の男友達の家で宅飲み。他の参加者が帰って二人きりになり、下ネタや「最近していない」という話から空気が変わった。男性が条件付きで提案し、女性は酔っていたこともあって応じたが、結局最後まで進んだ。その後は礼を言って済ませ、友人関係と時々会う関係が続いた。条件を途中で変えた点と飲酒が絡むため、合意の取り方としては不十分な例だ。",
   "【終電を逃して泊まった】グループでよく泊まり合う仲良しの一人が終電を逃し、女性の部屋に泊まった。深夜に恋愛映画を見た後、別々の布団でも眠れず、男性の「もう寝た？」という声がきっかけで関係を持った。その後も時々泊まりに来る関係が続いたが、女性には彼氏がいて友人には秘密。第三者への裏切りが前提の、やらないことの例だ。",
   "【サークルの友人と帰り道に】大学サークルの男友達と飲み会帰りに帰路が重なり、公園で話し続けて手つなぎ、キスへ進んだ。男性が自分の家で寝るかと誘い、その夜は女性も応じた。ところが翌日、男性が自己嫌悪から「酒の勢いだった」「もうする気はない」と拒否し、ほぼ音信不通に。友人関係に亀裂が入った。酒と勢いで越えると、翌日の認識が一致しない。",
   "【自宅飲み会で深く酔って】男友達が多い女性が自宅に複数の友人を呼んで飲み、かなり酔った。気づいた時には残った友人の一人と関係を持っていた。その相手とは全くその気がなかったため驚き、翌日以降の再会希望も受け流した。望んでいなかった相手と深い酔いが絡んでおり、成功談として扱えない例だ。",
   "【学生時代からの男友達と飲んで】複数人で飲み、女性がかなり酔った状態で男性から誘いがあり、女性はあまり覚えていないと述べている。その後セフレ関係になり、ずるずると続いていた。記憶が曖昧になるほどの飲酒状態では、望んでいるかを確認できたとは言えない。",
   "この型は実例の数としては一番多い。でも壊れた例も一番多い。流れで越えた関係は、翌日に「あれは何だったのか」を二人で定義し直さないと、後悔と回避で友情ごと壊れる。流れが来たら、翌日に言葉で定義し直すこと。それがこの型の唯一の救い方だ。"
  ],
  "cards": [
   {
    "name": "壊れた条件",
    "pts": [
     "深い酔いで記憶が曖昧",
     "条件を途中で変えた",
     "翌日に後悔して回避・音信不通",
     "恋人がいる相手との秘密"
    ]
   },
   {
    "name": "流れが来たら",
    "pts": [
     "翌日に言葉で定義し直す",
     "望んでいたかを確認する",
     "続けるか友人に戻るか決める",
     "定義しないまま次回に進まない"
    ]
   }
  ]
 },
 {
  "h": "相談・失恋・破局——支え合いから",
  "paras": [
   "【同僚の恋愛相談から】仕事帰りに車で送ってもらう途中、男性の家で彼の彼女についての相談に乗った。相談中に男性の見る目が変わり、そのまま関係を持った。女性自身も「女として見られたかったのかもしれない」と振り返っているが、事前の明示的な合意はない。翌日から通常の同僚に戻り、普通に話せた。相談相手という立場を利用する形になりやすく、再現すべき経緯ではない。",
   "【10年以上の親友、同時期の破局後】女性には過去に好意があったが、男性は長く恋愛関係にあり友人として見ていた。双方がほぼ同時期に大きな破局・離婚を経験し、支え合うために頻繁に会うようになった。ある夜、女性がベッドで抱き合うことを求めてキスを始め、男性も応じた。事後によく話し合い、恋愛感情はなく一時的な関係であること、どちらかが本格的に誰かと向き合う段階になれば止めることを確認した。嫉妬や所有欲はないと述べられている。",
   "【失恋直後の女性、解放された例】ひどい失恋直後の女性が、共通の友人である男性と関係を持った。女性は反動以上のものとして前向きに捉え、真剣な関係は今必要ないと自覚していた。笑顔を取り戻し、自由で解放された感覚があったという。関係終了後も友情は存続し、友人グループも壊れなかった。女性側の目的が明確で、執着に転じなかったことが要因だ。",
   "【恋愛相談をしていた共通の男友達から迫られた】元彼と共通の男友達に、彼氏と別れそうだと相談していた女性が、友達の家へ連れて行かれ、相談中にキスを迫られ身体も求められた。女性は「男女の友情は成立しないと感じた瞬間」として否定的に振り返っている。弱っている相談相手を家へ連れて行き迫る形は、前提に反するやらないことだ。",
   "【バイト先の先輩、線を引いて止めた好例】就活相談に乗ってもらっていた先輩と雰囲気が変わりキスをした。1か月半後に再び飲んだ際、先輩は「今は彼女はいらない」「友達で十分」と言い、帰路では遠回しにホテル方向へ誘った。女性は、初めては彼氏がいいこと、以前から先輩が好きだったことを言葉で伝えた。先輩は「わかった、帰ろう」と誘いを中止した。引いたら止まる、理由を言葉で伝える、が実際に機能した例だ。",
   "相談と支え合いは距離を縮める。でも弱っている時に進めるのは、相手の判断が弱っている時を狙う形になる。支え合いで近づいたら、落ち着いた時に言葉で確認すること。それが相談型の分かれ目だ。"
  ],
  "cards": [
   {
    "name": "うまくいった条件",
    "pts": [
     "事後に言葉で定義し直した",
     "女性側の目的が明確だった",
     "引いたら即座に止まった",
     "止める条件を先に共有した"
    ]
   },
   {
    "name": "壊れた条件",
    "pts": [
     "弱っている相談相手を家へ連れて行く",
     "相談の立場を利用する",
     "明示的な合意なしに進める"
    ]
   }
  ]
 },
 {
  "h": "再会——元彼・旧友・同級生",
  "paras": [
   "【学生時代の元彼と再会】久しぶりに再会して食事をし、具体的な言葉はなく流れで関係を持った。その後月1回程度会う関係になったが、男性には新しい彼女がいた。元恋人同士の気安さに加え、現在の恋人への裏切りが含まれている、やらないことの例だ。",
   "【同級生と再会、昼食から】同じ学校を卒業した旧友と数年後にSNSで再接続し、職場が近いことが分かった。昼休みに会うようになり、次第にセックス目的でも定期的に会うようになった。数か月後、女性が感情を持ち「望む形では一緒にいられないので続けられない」と涙ながらに伝えた。男性は受け入れ、SNS上では友人のまま。後に互いのパートナー同伴で偶然再会し、普通に会話できた。感情が変わった時点で言葉にしたことが、友情を残した。",
   "【13歳からの親友、同じ街に戻って】進学・海外生活・遠距離勤務で離れていたが連絡は途絶えなかった親友同士。女性が大学を卒業し、男性も海外勤務から戻って同じ街に住むようになり、双方独身でセフレとして始まった。次第に愛称で呼び合い、家族行事にも一緒に行くようになり、約1年後に「実は交際していた」と自覚した。交際5年を経て結婚と子どもを計画する段階にある。恋愛に発展した例だが、長年の信頼と双方の感情変化が重なった結果で、手口として再現できるものではない。",
   "【性的な夢の冗談メールから】長年のプラトニックな友人で居住地は離れていた。女性が「あなたが出てくる性的な夢を見た」という冗談めかしたメッセージを送り、文章上のやり取りに発展して、実際に会って確かめる話になった。再会時にはどちらかに恋人がいて実現せず、数年後、双方が大きな破局直後で旅行を共にした際に実現した。翌朝も通常の友人として行動し、関係はその旅行で終了。今も失恋を最初に伝える相手である。",
   "【大学時代から10年、断続的な関係】年に1〜2回程度、散発的に会って関係を持っていた。20代後半、女性が独身の時期に頻度が増えて強い感情を持ったが、男性は恋愛関係を断った。女性は連絡を絶ち、友人関係も終了した。長期化しても、感情が発生した場合の扱いが共有されていなかった。",
   "再会型は、昔の信頼がそのまま使える分、入りやすい。でも昔の関係の定義をそのまま持ち込むと、現在の期待とずれる。再会したら、今の形を言葉で決め直すことだ。"
  ],
  "cards": [
   {
    "name": "うまくいった条件",
    "pts": [
     "感情が変わった時点で言葉にした",
     "双方独身で現在の恋人がいない",
     "今の形を決め直した"
    ]
   },
   {
    "name": "壊れた条件",
    "pts": [
     "現在の恋人がいるのに再会で越える",
     "昔の定義のまま進める",
     "感情発生時の扱いを決めていない"
    ]
   }
  ]
 },
 {
  "h": "相手から来た——女性主導の型",
  "paras": [
   "【率直な提案は女性からも多い】小学校以来の友人への直接提案、性的な夢を冗談として送る形、ベッドで抱き合うことを求める形など、開始の主導は男性側だけではなかった。実例では、女性側からの率直な提案の方が、定義が明確で綺麗に残っている例が多い。",
   "【「利用されたように感じた」と伝えた例】長年の親しい友人で、パーティーでいちゃついたことはあったがベッドを共にしたことはなかった。女性が遠方から訪ねてきた際に初めて関係を持った。男性は距離があるため複雑にならないと考え、女性が関係をどう捉えているか確認しなかった。翌朝、女性は「誰でもよかったように感じた」と伝えた。友人関係は維持されたが、パーティーでいちゃつくことはなくなった。身体の合意とは別に、扱われ方の認識が共有されていなかった例だ。",
   "【彼氏のように振る舞う相手を切った例】数か月のセフレで、彼は部屋に居座り、朝の挨拶連絡、別れ際のキス、家族にも存在を知られ、周囲に交際中と思われるほどだった。女性は、彼氏でないのに彼氏のように振る舞い心を混乱させるな、という怒りを残して突然連絡を絶った。定義は軽いのに行動は重い、その落差が感情を振り回した。",
   "【親友との関係、雑な切り方で傷つけた例】友情の最初からセフレだった親友同士で、女性は彼と初体験だった。1年後、女性に新しい交際相手ができ、旅行中のビデオ通話で「もうしない」とだけ返した。彼は「身体面の重要さや自分の気持ちを考えていない」と言い、修復できるか分からないと述べた。終了自体より、突然で一方的な伝え方が友情を傷つけた。",
   "相手から来た場合でも、やることは同じだ。希望を言葉で確認して、形を決めて、終わらせ方まで共有すること。主導がどちらでも、定義を言葉にした関係が残っている。"
  ],
  "cards": [
   {
    "name": "女性側の本音として出た声",
    "pts": [
     "誰でもよかったように感じた",
     "彼氏でないのに彼氏のように振る舞うな",
     "突然の切り方が一番傷ついた",
     "気持ちを隠して続けるのが一番痛い"
    ]
   },
   {
    "name": "受け取る側の型",
    "pts": [
     "どう捉えているか確認する",
     "形と終わらせ方を言葉にする",
     "扱われ方まで含めて合意する"
    ]
   }
  ]
 },
 {
  "h": "同居・ルームメイト・同僚——生活が近い型",
  "paras": [
   "【ルームメイト兼親友、アプリ疲れから】大学で知り合い、授業や仕事も共にした親友で、後に家を共有するルームメイトになった。双方がオンラインの出会いに疲れ、互いの不満を話す中で「探すのをやめて、自分たちで済ませればいい」という合意に至った。数週間後、女性が過去および現在の感情を伝えた際、男性は「友情を壊したくないので交際はしない」と明確に答えた。女性は当初傷ついたが受け入れ、男性が引っ越して終了。今も友人として連絡を取り合う。",
   "【同居者と7〜8年、独身の時だけ】20代の同居相手と同居中に肉体関係が始まり、どちらかが恋愛関係にある時期は止める形で7〜8年にわたり断続的に継続した。破綻したという記述はない。止める条件がはっきりしていたことが長続きの要因だ。",
   "【定義しないまま数年、認識のズレが爆発】4年間同居するルームメイトで、働いていた女性が経済的に多く支え、男性は家事を多く担っていた。同居開始から約1年後に身体関係が始まったが、男性はセフレだと思い、女性はカップルだと考えていた。男性が職場で知り合った別の女性と連絡を取り始めたことで対立し、友人関係の継続も危うくなった。生活・経済・家事の共有が、恋愛関係と受け取れる状態を作っていた。",
   "【同僚・メンター、仕事まで壊した】新入社員の女性と、仕事を教える同僚男性。当初男性には恋人がいた。出張や残業を共にし、男性が恋人と別れたことを打ち明けた後、距離が縮まった。出張中に成り行きで関係を持ち、境界や独占の有無を決めないまま継続。男性は他の男性との会話に嫉妬し、連絡先や交友関係まで管理しようとした。最終的に女性が関係を切り、退職し、SNSもブロックした。",
   "【学園祭のために先輩の家へ泊まった】普段から家に遊びに行っていた大学の先輩宅へ2泊3日で泊まり、同じベッドで寝るのが当たり前になっていた。家事を手伝う女性へ「奥さんみたい」と言い、夜に誘う素振りを見せた。数週間、呼び出されれば通い家事もする関係が続いた後、先輩から「依存している」「都合の良い通い妻みたいな関係は終わりにしよう」と言われ終了。女性は割り切ったつもりだったが、実際はかなり依存していたと振り返った。",
   "生活が近い型は、関係を止めても相手から離れられない。住居・仕事・日常の接触が続くため、壊れた時の代償が一番大きい。この型こそ、定義と止める条件を最初に言葉にすることだ。"
  ],
  "cards": [
   {
    "name": "壊れた条件",
    "pts": [
     "生活費・家事の共有で恋愛と受け取れる状態",
     "境界と独占を決めないまま継続",
     "嫉妬と交友関係の管理",
     "家事・生活支援まで含む非対称"
    ]
   },
   {
    "name": "残った条件",
    "pts": [
     "恋人ができたら止める、が明確",
     "交際はしない、と明確に答えた",
     "引っ越しという出口があった"
    ]
   }
  ]
 },
 {
  "h": "告白・好意が先にあった型",
  "paras": [
   "【気になっていた先輩へ告白した直後】初めて二人で食事し、女性が告白した。男性の返事は「ありがとう」だけで、付き合うかどうかを明言しなかった。そのまま男性の家へ行き、女性は好意を受け入れられたと解釈したが、翌日以降も告白への返答はなかった。男性からは身体の関係を誘う連絡が来るようになり、女性は悩んでいた。曖昧な返事を残したまま進める典型例で、双方の認識が一致していない。",
   "【地元の男友達の告白から】一緒に飲んでいた時、男性が「ずっと好きだった」と告白し、その勢いで身体の関係を持った。その後月に何回か飲んでは関係を持つようになった。女性にも気持ちが入り、付き合ってもいいと思うようになった頃、男性から「彼女ができたから友達に戻ろう」と一方的に告げられた。告白という重い言葉で始めたのに定義がなく、終了も一方通行だった。",
   "【長年の友人、好きになってしまった】気心が知れていて一緒にいると楽な相手と関係を持ち、女性は当初、付き合いたいわけではないと自分に言い聞かせて割り切ったつもりだった。会うたびに好きになり、連絡ひとつで精神状態が大きく揺れるようになった。やめたいが長年の友人なのでブロックできず、友達に戻れるか悩んでいた。友達だから縁を切りたくないことが、終了を難しくしている。",
   "【気持ちを隠して続けて、ひどい終わり方】気持ちが生まれたのに、ないふりをして続けた女性の例。やり直せるなら、気持ちが出てきたと正直に伝えるべきだったと述べている。当初の軽い関係という前提が、気持ちの変化後も更新されなかったことが壊れた原因だ。",
   "【告白したら「友達のままがいい」】本気で好きになり告白した女性に、相手は友達のままがいいと言い、その後はたまに連絡するだけになった。感情の非対称が言語化された後、旧来の関係にも戻れなかった例だ。",
   "好意が先にある場合、割り切りの枠は一番崩れやすい。告白の言葉を使ったら、その言葉の責任として定義をはっきりさせること。曖昧な返事のまま身体だけ進めるのが、一番相手を傷つける形だ。"
  ],
  "cards": [
   {
    "name": "壊れた条件",
    "pts": [
     "告白への返事を曖昧にしたまま進める",
     "告白で始めて定義がない",
     "気持ちを隠して旧条件で続ける",
     "終了が一方的"
    ]
   },
   {
    "name": "やること",
    "pts": [
     "告白の言葉を使ったら定義を決める",
     "気持ちが変わったら言葉にする",
     "曖昧な返事を都合よく解釈しない"
    ]
   }
  ]
 },
 {
  "h": "壊れた条件・残った条件——実例の結論",
  "paras": [
   "実例を全部並べると、壊れ方はほぼ同じ形をしている。一つ目は定義の曖昧さだ。気持ちが変わっても旧条件のまま続けると、隠す側だけが苦しむ。二つ目は、実態が恋人同等なのに建前だけ軽いこと。毎日の連絡、泊まり、朝の生活感、家族や将来の話は、枠を超えた期待を必然的に生む。三つ目は酒と流れで始めたものが、翌日の後悔で壊れること。四つ目は終了の伝え方で、突然・一方的・消失は友情の亀裂を決定的にする。五つ目は第三者の出現で、非独占の合意が本心とずれていたことが露呈することだ。",
   "逆に残った関係の共通点もはっきりしている。開始前か直後に、恋愛ではないこと、感情が出たら止めること、恋人ができたら止めることを言葉にしていた。感情が変わった時点で言葉にした。終了理由が明確で、双方の価値観が近かった。研究でも、初期にルールや境界をよく話し合っていた人ほど何らかの関係が残り、話し合い不足と希望の不一致が終了理由として多かった。",
   "月1回、3年続いた割り切った関係の例もある。双方独身で恋人なし、女性は恋愛感情がなく付き合いたいとも思っていない。身体の相性がよく、事後の会話も楽しんでいる。ただし避妊の合意が不十分な可能性も含まれていた。長く続く関係でも、安全の合意は別に言葉にする必要がある。",
   "結論はシンプルだ。友達からセフレになる経緯は、流れで越える形が一番多い。でも綺麗に残るのは、率直に提案して定義を言葉にした形だ。流れが来たら翌日に定義し直す。気持ちが変わったら言葉にする。終わらせる時は突然ではなく、理由と感謝を言葉にする。それが実例53件の結論だ。"
  ],
  "cards": [
   {
    "name": "壊れた条件",
    "pts": [
     "定義が曖昧なまま親密さだけ増える",
     "実態は恋人同等、建前だけ軽い",
     "酒と流れで始めて翌日に後悔",
     "終了が突然・一方的・消失",
     "第三者の出現で本心のズレが露呈"
    ]
   },
   {
    "name": "残った条件",
    "pts": [
     "開始前後に定義を言葉にした",
     "感情が出たら止める、を共有した",
     "気持ちの変化を言葉にした",
     "終了理由が明確だった",
     "安全の合意も言葉にした"
    ]
   }
  ]
 }
];
function renderCharmEpisodes(){
  bizFigStore = [];
  const items = CHARM_EPISODES.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('episodes', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'sex\')">持ってき方の順番はこちら<span class="charmxrefgo">「セックスについて」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.579 (2027-01-02): how to naturally bring up sexual topics,
   pattern chapters from 151 public sources (summaries only). */
const CHARM_SEXTALK = [
 {
  "h": "前提——下ネタの量じゃない",
  "paras": [
   "ここは、会話の中で下の方の話題へ自然に入っていく方法の集大成だ。日本語と英語の書籍・記事・体験談・女性側の声・研究を合わせて151件集めて、型別に整理した。",
   "先に結論を置く。色気のある会話は下ネタの多い会話じゃない。女性100人の調査で、男に冷めた理由の最多は「下ネタ・デリカシーなし」で44票だった。別の調査では、会う前や初デートで下ネタを出す男に引く女性が52.2%いた。早すぎる下ネタは、目的を疑われて安全性まで不安にさせる。",
   "うまい入り方の共通形はこれだ。小さい一歩を置く、断りやすい形にする、反応を見て同じ水準で返す、引いたら即座に通常会話へ戻る。この反復でしかない。露骨さは、相手が楽しんでいる証拠の分だけ上げる。",
   "性の話ができる関係ほど満足度が高いことは研究でもはっきりしている。ただし効くのは回数より質だ。93の研究をまとめた分析でも、質の関連が頻度を上回った。話せない理由の主因は、恥ずかしさ、相手を傷つけたくない、きっかけがない、の三つ。だからきっかけの作り方がこの項目の全部になる。",
   "前提は変わらない。相手も望んでいることが全て、引いたら止まる、曖昧なまま押し切らない、性的な話題は相手も楽しんでいる場合だけ、断りやすい形にする。反応を試す駆け引きや、貶めて反応を見る手口は、研究でも有害で好意も上がらないと分かっているので入れていない。"
  ],
  "cards": [
   {
    "name": "数字の読み方",
    "pts": [
     "冷めた理由の最多は下ネタ・デリカシーなし",
     "初デートの下ネタに引く女性は半数超",
     "効くのは回数より質",
     "話せない主因は恥・配慮・きっかけ不足"
    ]
   },
   {
    "name": "共通の形",
    "pts": [
     "小さい一歩を置く",
     "断りやすい形にする",
     "反応と同じ水準で返す",
     "引いたら通常会話へ戻る"
    ]
   }
  ]
 },
 {
  "h": "相手が開いた扉に乗る——同じ温度で一段だけ",
  "paras": [
   "一番安全で一番自然なのは、相手が先に開いた扉に乗る型だ。相手が砕けた冗談や恋バナを出したら、同じ温度で一段だけ深く返す。相手が二段目を出したら、こちらも二段目へ。深さは相手が足した分だけ増やす。",
   "壊れるのは逆向きだ。こちらが試しに際どい一言を投げて、反応を待つ「試し行為」。相手は品定めされている感覚になる。会う前や初デートでの下ネタが目的を疑われるのはこのためだ。",
   "女性側の体験談でも、色気があったのは「ブレーキが下がっている」場面だった。安心感、余裕、断っても空気が悪くならないこと。色気の調査でも、雰囲気と話し方が上位で、内面では「心に余裕」が最多だった。興奮はアクセルを踏むより、ブレーキを外す方が先に来る。",
   "日常の小さいからかいを積み重ねる形も強い。必ず行為に至らなくてよい、会話の往復そのものが魅力になる。突然の飛躍にしないことが、自然さの正体だ。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "相手が先に砕けた話を出した",
     "同じ温度で一段だけ返す",
     "深さは相手が足した分だけ",
     "断っても空気が悪くならない"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "試しに投げて反応を待つ",
     "会う前・初デートでの下ネタ",
     "相手より二段深く行く",
     "品定めされている感覚を与える"
    ]
   }
  ]
 },
 {
  "h": "恋愛話・価値観から——段階を踏む",
  "paras": [
   "下の方へ直接行かず、恋愛話と価値観から段階を踏む型だ。距離感の希望を先に聞く。自分のスタンスを価値観の言葉で置く。「恋愛ではこういう距離感が好き」から入れば、その先の話も同じ地続きになる。",
   "会話の深さには段階がある。事実、何が好きか、なぜ好きか、何を大切にしているか、どんな自分を見せられるか。この順番を一段ずつ上がる。いきなり過去の恋愛や傷に踏み込むのは、深い話ではなく無遠慮だ。",
   "壊れるのは、元恋人の詳細、経験人数、容姿の比較を持ち出すこと。相手は比べられている、品定めされていると感じる。恋愛話は相手を知るためであって、過去を審査するためじゃない。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "距離感の希望を先に聞く",
     "自分のスタンスを価値観で置く",
     "事実から感覚の交換へ移る",
     "深さは一段ずつ上がる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "元恋人の詳細を掘る",
     "経験人数を聞く",
     "容姿や過去を比べる",
     "傷にいきなり踏み込む"
    ]
   }
  ]
 },
 {
  "h": "共通話題——映画・本・記事を主語にする",
  "paras": [
   "映画、本、記事、ドラマを主語にする型だ。第三者が主語なら、二人とも感想を言う側に立てる。登場人物について話す方が、自分について話すよりずっと易しい。",
   "映画を観た後の感想共有、記事を一緒に見て「こういうの、どう？」と聞く、質問カードに聞かせる。カード型は、スキップできることが条件だ。答えたくない質問を飛ばせる形なら、質問の責任をカードに背負わせられる。",
   "壊れるのは、作品を口実に相手個人へ急に踏み込むこと。露骨な作品の不意打ちも同じだ。感想を「本音の証拠」として詰めるのも壊れる。作品選びも一緒にやることが、この型の礼儀だ。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "映画の感想から入る",
     "記事を一緒に見て感想を聞く",
     "質問カードに聞かせる",
     "スキップできる形にする"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "作品を口実に個人へ踏み込む",
     "露骨な作品の不意打ち",
     "感想を本音として詰める",
     "作品選びを一方的に決める"
    ]
   }
  ]
 },
 {
  "h": "質問の形——二択と分類",
  "paras": [
   "質問の形で入る型だ。二択が強い。「どっちが好き？」なら答えが小さく、どちらも正解になる。「いいね／たぶん／なし」の分類も同じで、「なし」に理由を聞かないことが約束になる。",
   "正常化の前置きも効く。「こういう話、普通にするものだと思うんだけど」から開かれた質問へ。掘るのは一度に一つだけ。質問攻めは面接になる。",
   "壊れるのは、YesかNoで迫ること、尋問になること、答えを強要すること。相手だけに答えさせて自分は開かない形も壊れる。質問は往復で初めて会話になる。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "二択で答えを小さくする",
     "「なし」に理由を聞かない",
     "正常化の前置きを置く",
     "掘るのは一度に一つだけ"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "YesかNoで迫る",
     "尋問になる",
     "答えを強要する",
     "相手だけに答えさせる"
    ]
   }
  ]
 },
 {
  "h": "褒めから——観察と影響を名指しする",
  "paras": [
   "褒めから入る型だ。効く褒めは三部構成になる。その人固有の仕草や選んだものを名指しする観察、それが自分にどう響いたかの影響、そして見返りを求めない選択。「笑ったとき、すごく雰囲気変わるね」は、相手自身を見ていることが伝わる。",
   "具体的で、本当で、一回だけ。褒めたら会話に戻る。反応が薄ければ褒めを重ねず、通常会話へ戻る。内面、努力、センスへの褒めは身体への褒めより長く残る。",
   "壊れるのは、容姿や身体の褒めの連呼、他者との比較、下心が透ける褒め、褒めた直後の要求だ。褒めが取引の前金になると、相手は品定めと値踏みを感じる。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "その人固有のものを名指しする",
     "自分にどう響いたかを添える",
     "具体的・本当・一回だけ",
     "褒めたら会話に戻る"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "身体の褒めを連呼する",
     "他者と比べる",
     "下心が透ける",
     "褒めた直後に要求する"
    ]
   }
  ]
 },
 {
  "h": "冗談・からかい・含み——笑いの対象は自分",
  "paras": [
   "冗談とからかいの型だ。笑いの対象は自分だけにする。情けない失敗談、自分の自虐。際どい質問には「答えるけど盛らない」と返す。ユーモアは魅力の研究でも上位に来るが、効くのは貶めない肯定的なユーモアだ。",
   "含みで止める形も強い。「君、ちょっと危ないね」で止めて、相手に拾わせる。覚えたギャグより、その場の機知の方が効く。双方向で両方が楽しいことが条件になる。",
   "壊れるのは、自慢、身体のジャッジ、ウケた後の追撃、内輪ノリ、反応の強要だ。冗談を盾にして押し切るのも壊れる。笑いは信頼のサインであって、押し切りの道具じゃない。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "笑いの対象は自分だけ",
     "情けない失敗談を出す",
     "含みで止めて拾わせる",
     "双方向で両方楽しい形"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "自慢や身体ジャッジ",
     "ウケた後の追撃",
     "内輪ノリ",
     "冗談を盾に押し切る"
    ]
   }
  ]
 },
 {
  "h": "経験談の交換——先に小さく開く",
  "paras": [
   "経験談の交換と自己開示の型だ。先に自分の弱みを少し出し、相手に同量を求めない。初恋のような、直結しない恋愛経験から入る。「友達の話なんだけど」と第三者経由にするのも、圧を下げる形だ。",
   "自己開示は、交互の往復が独白に勝つことが研究でも分かっている。応答があって初めて近さになる。ただし早すぎる開示、深すぎる開示は逆効果だ。段階が合っていることが条件になる。",
   "壊れるのは、経験人数と武勇伝だ。空想の話も、話せない主因は「認められない恐れ」だと調査で分かっている。だから相手の開示には、まず受け止める応答を返す。品定めの反応を返した瞬間に、扉は閉まる。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "先に自分の弱みを少し出す",
     "同量の開示を求めない",
     "直結しない恋愛経験から",
     "第三者経由で圧を下げる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "経験人数や武勇伝",
     "早すぎ・深すぎる開示",
     "開示に品定めで返す",
     "独白になる"
    ]
   }
  ]
 },
 {
  "h": "雰囲気・距離・場——視線の圧を下げる",
  "paras": [
   "場と距離から入る型だ。ベッドの外、横並び、散歩、車内、家事をしながら。視線の圧が低く、終わりが見える場の方が、際どい話はしやすい。定期的に「何でも話せる場」を先に作っておく形も強い。",
   "言葉を減らす形もある。声のトーン、間、名前を呼ぶ、一語で置く。興奮の立ち上がりにはリラックスが先に要る。場を急がないことが、そのまま体の準備になる。",
   "壊れるのは、寝室、夜遅く、行為直前の切り出しだ。「このまま求められる」という警戒がブレーキを強くする。身体の反応を同意と読むのも壊れる。反応と同意は別物だ。"
  ],
  "cards": [
   {
    "name": "入り方",
    "pts": [
     "横並び・散歩・車内で話す",
     "視線の圧を下げる",
     "何でも話せる場を先に作る",
     "言葉を減らして間を使う"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "寝室や行為直前に切り出す",
     "夜遅くに持ち出す",
     "身体反応を同意と読む",
     "逃げ場のない場で言う"
    ]
   }
  ]
 },
 {
  "h": "率直に言う——提案と確認",
  "paras": [
   "率直に言う型だ。主語は自分にする。責めない、比べない、要求しない。「○○したいな。どう思う？」の提案と確認の形が基本になる。二択の誘いも同じで、「少しからかってもいい？それとも今日はゆっくり？」のように、選ばない選択肢も言葉にする。",
   "苦情ではなく願いとして言うことも効く。「最近全然しないよね」ではなく「君ともっと近づきたい」。継続のチェックインも同じ形で、定期的に短く確認する。",
   "断られた時の言い方まで含めて型になる。「そっか、分かった。大丈夫だよ」で止める。謝って止める、理由を問い詰めない、不機嫌にならない。断りへの応答が、次の扉を開くかどうかを決める。",
   "壊れるのは、「したい？」と迫る形、「他の人は普通」と比べる形、断りへの不機嫌だ。率直さと強引さは別物で、境目は断る出口があるかどうかだ。"
  ],
  "cards": [
   {
    "name": "言い方の型",
    "pts": [
     "主語は自分にする",
     "「したいな。どう思う？」",
     "選ばない選択肢も言葉にする",
     "苦情ではなく願いとして言う"
    ]
   },
   {
    "name": "断られたら",
    "pts": [
     "「そっか、分かった。大丈夫だよ」",
     "理由を問い詰めない",
     "不機嫌にならない",
     "謝って止める"
    ]
   }
  ]
 },
 {
  "h": "反応の読み方と引き方——サインは往復で見る",
  "paras": [
   "乗っているサインは往復で見る。相手から質問を返す、自分の話を足す、話題を自分で一段深める、返答が伸びる、からかい返す、共有の笑いがある。単独のサインに決定的なものはなく、友好的な好意と区別がつかないことも研究で分かっている。だから一段ずつ確認する。",
   "引いているサインは、返答が短い、トーンが下がる、返信の間が空く、愛想笑いだけ、話題を変える、黙る、体の硬さ。愛想笑いを乗っていると誤読して重ねるのが、一番多い失敗だ。男は相手の性的関心を過大評価しやすいことも分かっている。",
   "引く時の言い方は短く明るく。「ごめん、今のは流して」「答えなくて大丈夫、別の話しよ」「答えはいらない、気持ちだけ伝えたかった」。追いかけず、話題変更に乗る。不機嫌にならない、詰問しない。",
   "深める時は一度に一段、相手が足した分だけ。露骨さの梯子も同じで、音や反応への賞賛から、欲求、実況へと段階を上がる。合意のない攻撃的な言葉は、調査でも5人に1人が中断の理由に挙げている。"
  ],
  "cards": [
   {
    "name": "乗っているサイン",
    "pts": [
     "質問を返してくる",
     "自分の話を足す",
     "話題を自分で深める",
     "返答が伸びる・笑いが共有される"
    ]
   },
   {
    "name": "引いているサインと引き方",
    "pts": [
     "短い返事・愛想笑いだけ・話題転換",
     "「ごめん、今のは流して」",
     "追いかけず話題変更に乗る",
     "不機嫌にならない"
    ]
   }
  ]
 },
 {
  "h": "壊れる条件・残る条件——結論",
  "paras": [
   "151件を通して、壊れる条件ははっきりしている。段階に見合わない早さと露骨さ。詰問、品定め、空想の押し付け。愛想笑いを誤読して重ねること。嫌だと言われた後の逆ギレ、説得、繰り返しは最大の破壊要因だ。合意のない攻撃的な言葉、断れない状況で持ち出すこと、正解探しで相手の反応を見ていないことも壊れる。",
   "残る条件もはっきりしている。相手も楽しんでいる往復が確認できること。段階が合い、乗った分だけ深くすること。ブレーキが下がっていること、つまり安心できて、断っても空気が悪くならないこと。相手の快感と境界への関心が言葉にあること。貶めないユーモア。日常の小さい積み重ねで、突然の飛躍にしないこと。余裕があってガツガツしていないこと。",
   "女性側の数字も置いておく。話したかったのに話さなかった女性は55.4%いた。不満を伝えられていない人も多い。つまり扉は、こちらが正しく開ければ開く側にある。ただし「断られなかった」と「したかった」は別物だ。気乗りしない行為に応じる女性も多いことが調査で分かっている。",
   "結論は前提に戻る。相手も望んでいることが全て、引いたら止まる、曖昧なまま押し切らない、性的な話題は相手も楽しんでいる場合だけ、断りやすい形にする。下の方の話題への自然な入り方は、テクニックの数ではなく、この前提の上で小さい一歩を往復させることだ。"
  ],
  "cards": [
   {
    "name": "壊れる条件",
    "pts": [
     "段階に見合わない早さ・露骨さ",
     "詰問・品定め・押し付け",
     "愛想笑いの誤読と追撃",
     "嫌の後の逆ギレ・説得・繰り返し"
    ]
   },
   {
    "name": "残る条件",
    "pts": [
     "楽しんでいる往復が確認できる",
     "乗った分だけ深くする",
     "断っても空気が悪くならない",
     "日常の小さい積み重ね"
    ]
   }
  ]
 }
];
function renderCharmSextalk(){
  bizFigStore = [];
  const items = CHARM_SEXTALK.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('sextalk', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'courtship\')">言葉で距離を詰める側の話<span class="charmxrefgo">「女の口説き方」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.580 (2027-01-02): topic book tab in 男女, 136 topics by genre
   from public sources (summaries only). */
const CHARM_TOPICBOOK = [
 {
  "h": "前提——話題帳の使い方",
  "paras": [
   "ここは話題帳だ。日本語と英語の書籍・記事・note・ポッドキャスト・動画・体験談・女性側の声から、いい話題を136件集めてジャンル別に整理した。各話題に切り出し方、深め方、注意点を付けてある。",
   "使い方の前提は一つ。話題の数より、受け止め方が効く。質問だけ投げる形が一番相手を疲れさせる。自分の答えを短く先に出して、相手も同じ深さで返せる形にする。",
   "会話は事実の交換から感覚の交換へ。「どこ出身？」で終わらず「地元のどこが落ち着く？」まで行くと人柄が見える。深掘りは一つだけ。いつ、誰と、きっかけ、どこが良かった、のどれか一つで十分だ。全部聞くと尋問になる。",
   "深い話ほど軽い口調で置く。真顔で将来を聞くのは面接だ。雑談のトーンでふと投げて、答えが曖昧でも受け入れる。深くしたら軽い話に戻す。",
   "引く合図を読む。答えが短くなる、質問が返ってこない、視線やスマホが増える。その時は話題を変えるか、軽く切り上げる。沈黙を許すことも会話のうちだ。下の方の話題は、相手も望んでいることが全てで、引いたら止まる。"
  ],
  "cards": [
   {
    "name": "共通原則",
    "pts": [
     "自分の答えを先に出す",
     "事実から感覚の交換へ",
     "深掘りは一つだけ",
     "深い話ほど軽い口調で"
    ]
   },
   {
    "name": "引く合図",
    "pts": [
     "答えが短くなる",
     "質問が返ってこない",
     "視線・スマホが増える",
     "話題を変えるか切り上げる"
    ]
   }
  ]
 },
 {
  "h": "初対面・軽い話題（17件）",
  "paras": [
   "【コンビニでつい買うもの】切り出し：「俺、コンビニ行くとついプリン買っちゃうんだけど、そういう“つい買うもの”ある？」 深め方：「それいつから？」「頑張った日用？普段用？」のどちらか1つ。感覚へ: 「それ食べると一息つく感じ？」 注意：食べる量・体型に触れない（「よく食べるね」は地雷という声あり）。短答なら深追いせず自分の話で閉じる。",
   "【最近ハマっている小さいこと】切り出し：「趣味って聞かれると困るけど、最近ちょっとハマってるものなら俺は◯◯。そっちは？」 深め方：きっかけを1つ聞く。「何が良かった？」で感覚へ。 注意：「趣味は？」単体はハードルが高いという書籍要約の指摘あり。「最近」「小さい」で下げる。",
   "【今日ここまでの道のり・今の気分】切り出し：「来る途中、俺は◯◯でちょっと笑ったんだけど、そっちは順調だった？」 深め方：相手の答えの感情語を拾う。「疲れた」→「どこで一番疲れた？」 注意：場所・住まいを詮索しない。移動手段の特定につながる質問は避ける。",
   "【飲み物の好み二択】切り出し：「俺は朝はコーヒー派なんだけど、カフェだと何頼むことが多い？」 深め方：「甘い派？すっきり派？」「家でも作る？」どちらか。 注意：健康・カロリー説教をしない。好みは否定しない。",
   "【学生時代の部活・習い事】切り出し：「俺は学生時代◯◯で、今は全然やってないけど。何かやってた？」 深め方：「その頃の自分、今と似てる？」で感覚へ。 注意：成績・学校名の格付けにしない。言いたくなさそうなら即引く。",
   "【天気・季節の感覚】切り出し：「今日の空気、俺はちょっと好きなんだけど、暑いのと寒いのどっちが苦手？」 深め方：「苦手な季節の乗り切り方ある？」→ご褒美・習慣の話へ。 注意：天気の事実確認で終わらせない。訂正（「来週は暖かいよ」）は会話を止める。",
   "【同じ場面への一言】切り出し：「この列、いつもこんな感じなんですかね。私、初めて来たんですけど」——共有している場面（列・天気・会場・食べ物）を材料にする。 深め方：「前にも来たことあるんですか？」「今日はどういうきっかけで？」と、場面から相手の事情へ少しだけ寄せる。自分の事情も一言添える。 注意：相手がイヤホン・スマホ・短い返事なら即引く。目標は「一言＋一問＋気持ちいい出口」で十分。",
   "【主催者・場所との関係を聞く】切り出し：「主催の人とはどういう知り合いなんですか？ 私は〇〇経由で来てて」 深め方：共通の知人・来た理由から、その人の普段の生活圏へ。「普段はこの辺で過ごすことが多いんですか？」 注意：身元調査にならないよう、自分の経路を先に出す。答えが曖昧なら掘らない。",
   "【持ち物・服装への具体的な褒め＋質問】切り出し：「その帽子、色がすごくいいですね。どこで見つけたんですか？」——褒めは具体的に、質問は一つ。 深め方：入手先の話から好み・旅・買い物の癖へ。「そういうの、探すの上手いタイプですか？ 私は偶然見つける派で」 注意：身体そのものへの言及は避け、選んだ物・センスに寄せる。褒めっぱなしで終わらせず、相手が返せる質問を付ける。",
   "【おすすめを教えてもらう】切り出し：「この辺で、コーヒー飲むならどこがいいと思います？ 私は酸味少なめが好きで」 深め方：「そこ、どういうところがいいんですか？」と理由を聞くと、味の好み・雰囲気の好みという感覚の話になる。 注意：おすすめを否定しない。教えてもらったら後日「行ってきました」と報告できると関係が続く。",
   "【最近の小さな出来事】切り出し：「今週、何か小さくてもいいことありました？ 私はやっと〇〇が終わって」 深め方：「それ、どういう流れで？」と物語を引き出す。事実より「その時どう感じたか」を聞く。 注意：「週末どうでした？」だけだと「普通」で終わる。自分の小さな出来事を先に出して、答えやすい大きさを示す。",
   "【初心者として教えを請う】切り出し：「私これ初めてで全然分かってないんですけど、まず何を見ればいいですか？」 深め方：教えてもらった内容に「それ、最初に知った時どうでした？」と相手の経験を重ねる。 注意：知らないふりの演技はしない。本当に知らない所だけ開く。分からないと言えることが信頼になる。",
   "【最近ハマっている小さなもの】切り出し：「最近、地味にハマってるものある？俺は〇〇で、理由がくだらなくて」 深め方：「いつから？」「きっかけは？」「一番好きな瞬間はどこ？」 注意：自分の話を先に短く出すと答えやすい。相手の答えを評価・格付けしない。",
   "【休日の理想の半日】切り出し：「休みの日、半日だけ自由ならどう過ごすのが一番幸せ？」 深め方：「家派・外派は日による？」「その過ごし方の何が回復する？」 注意：「休日何してるの？」の事実確認で終わらせない。理想を聞くと価値観が見える。",
   "【食の小さなこだわり】切り出し：「食べ物で、譲れない小さなこだわりある？俺は〇〇」 深め方：「そのこだわり、いつ生まれた？」「誰かと揉めたことある？」 注意：好き嫌いの審査にしない。最後の一個を無言で取る等の振る舞いが話題より残る。",
   "【今の場所・共通の文脈】切り出し：「この辺、よく来る？俺は初めてで、〇〇が気になってる」 深め方：「この街で好きな場所は？」「逆に避けてる場所は？」 注意：共通文脈は最も安全な入口。知らないふり・知ったかぶりをしない。",
   "【季節の好き・苦手と生活】切り出し：「一番好きな季節と、苦手な季節ってある？」 深め方：「その季節の何が好き？匂い？行事？服？」 注意：天気の話で終わらせず、生活・記憶へ一歩だけ進める。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "答えやすい小ささ",
     "自分の答えを先に出す",
     "感覚の話へ一歩だけ",
     "短答なら深追いしない"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "身元調査になる質問",
     "体型・食べる量への言及",
     "好みの否定・説教",
     "質問の連打"
    ]
   }
  ]
 },
 {
  "h": "相手を知る話題（17件）",
  "paras": [
   "【休日の理想の1日】切り出し：「俺の理想の休日は昼まで寝て◯◯なんだけど、そっちの“これができたら最高”ってどんな1日？」 深め方：「一人で過ごすのと誰かといるの、比率はどれくらい？」 注意：休日の過ごし方を評価しない。インドアを地味扱いしない。",
   "【頑張った日のご褒美】切り出し：「俺はしんどい日は◯◯で回復するんだけど、ご褒美って決めてるものある？」 深め方：「それは誰かと？一人で味わう派？」 注意：仕事の愚痴大会にしない。相手が疲れていそうな日は労いを先に。",
   "【子どもの頃の遊び】切り出し：「俺は子どもの頃◯◯ばっかりしてた。今でも残ってる好きなものってある？」 深め方：「その頃の性格、今も出る？」 注意：家庭事情の詮索にしない。家族構成は相手が出した範囲だけ。",
   "【友達から言われる性格】切り出し：「俺は友達に◯◯って言われがち。そっちはどんな人って言われる？」 深め方：「自分でもそう思う？意外？」 注意：否定的なラベルを貼らない。「人見知りっぽい」等の決めつけ禁止。",
   "【最近心が動いたこと】切り出し：「最近、俺は◯◯でちょっと感動して。最近笑ったこととか、心が動いたことある？」 深め方：「どの場面が残った？」 注意：大きな感動を要求しない。小さい出来事で十分と先に示す。",
   "【仕事の面白い瞬間】切り出し：「仕事って大変な面もあるけど、俺は◯◯の瞬間が好きで。そっちはどんな時に“悪くないな”って思う？」 深め方：「それは人と関わる時？一人で集中する時？」 注意：年収・会社名・肩書きの審査にしない。自慢と愚痴の両方を避ける。",
   "【理想の普通の一日】切り出し：「休みの日じゃなくて、普通の平日で『今日いい日だったな』ってなるのはどんな日ですか？ 私は朝ゆっくりできると大体勝ちです」 深め方：「その中で一番欠かせないのはどれですか？」と優先順位を聞くと生活の価値観が見える。 注意：夢の大盤振る舞い（宝くじ等）より日常の方が人柄が出る。相手の答えを評価・添削しない。",
   "【今の仕事・活動を選んだ理由】切り出し：「今やってることって、どういうきっかけで始めたんですか？ 私は成り行き半分で」 深め方：「始めてみて、一番意外だったことは？」「続けてる理由は最初と変わりました？」 注意：肩書き・収入・格付けの話にしない。選んだ理由と感じ方だけを聞く。",
   "【第一印象の答え合わせ】切り出し：「私の第一印象って、どんな感じでした？ 私はあなたのこと、〇〇な人かなって思ってました」 深め方：「そう見えたのはどこから？」と根拠を聞くと、お互いの見え方のズレが笑いになる。 注意：外見の品評会にしない。性格・雰囲気・話し方に寄せる。ネガティブな印象は言い方を選ぶか伏せる。",
   "【子どもの頃の夢と今】切り出し：「子どもの頃なりたかったものって覚えてます？ 私は〇〇で、今とは全然違うんですけど」 深め方：「その夢のどこに惹かれてたんだと思います？」——職業名より、その頃の欲求（自由・承認・探検など）が今に残っているかを見る。 注意：「夢を諦めた人」扱いをしない。今の生活への接続を相手が語る形にする。",
   "【大事にしている物・宝物】切り出し：「値段じゃなくて、手放せない物ってありますか？ 私は〇〇がそれで」 深め方：「それ、いつから持ってるんですか？」「無くしたら何が一番困ります？」 注意：高価自慢の競い合いにしない。物にまつわる人・時期の話へ寄せる。",
   "【友達から見た自分】切り出し：「友達に紹介される時、なんて紹介されることが多いですか？ 私はだいたい〇〇って言われます」 深め方：「その紹介、当たってると思います？ 本当はどういう人だと思ってほしいですか？」 注意：履歴書的な経歴より、関係の中でどう見えるかを見る質問。自己卑下が始まったら深追いせず、具体的なエピソードへ戻す。",
   "【仕事・学びの「いい日」】切り出し：「仕事（勉強）で、いい日ってどんな日？」 深め方：「逆に消耗する日は？」「周りに誤解されてる部分ある？」 注意：職種・収入・学歴のチェックリストにしない。自慢も愚痴の連打も冷める。",
   "【子どもの頃の遊び・地元】切り出し：「子どもの頃、放課後何して遊んでた？」 深め方：「地元で今も恋しいものは？」「大人になって変わったと思う所は？」 注意：家族の傷・複雑な家庭事情へ初回から踏み込まない。相手が出したら受ける。",
   "【推し・作品の「布教ポイント」】切り出し：「人に布教したい作品ある？入口はどこからがいい？」 深め方：「その作品の何が刺さった？」「自分と重なる部分ある？」 注意：知識量マウントにしない。相手の好みを「女の子らしい」等で括らない。",
   "【小さな日常の儀式】切り出し：「朝とか夜に、なんとなく続いてる小さな習慣ある？」 深め方：「それがない日はどうなる？」「いつから続いてる？」 注意：生活を監視する聞き方にしない。答えにくい習慣は追わない。",
   "【動物・ペットの笑える話】切り出し：「動物と暮らしたことある？一番笑った事件は？」 深め方：「その子の性格、人間に例えると？」 注意：ペットロスの可能性に配慮。いない人に無理に広げない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "理想・回復・心が動いたこと",
     "自己開示とセット",
     "追質問は一つだけ",
     "相手の言葉を拾う"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "肩書き・収入の審査",
     "家庭事情の詮索",
     "性格の決めつけ",
     "評価・格付け"
    ]
   }
  ]
 },
 {
  "h": "恋愛の話題（17件）",
  "paras": [
   "【大事にされてると感じる瞬間】切り出し：「俺は◯◯されると大事にされてるなって感じる。そっちはどんな時？」 深め方：「言葉派？行動派？」 注意：相手への要求リストにしない。自分の答えを先に出す。",
   "【連絡の心地よい頻度】切り出し：「連絡って、俺は◯◯くらいが落ち着く。まめな方？放っておく方？」 深め方：「返信が遅い時、気になる？気にならない？」 注意：返信速度を愛情テストにしない。初期に約束を迫らない。",
   "【人を好きになるきっかけ】切り出し：「俺は◯◯な瞬間に惹かれがち。どこを見て好きになることが多い？」 深め方：「第一印象派？じわじわ派？」 注意：「好きなタイプは？」の条件審査にしない。外見条件の列挙を求めない。",
   "【過去の恋愛から学んだこと】切り出し：「俺は前の恋愛で◯◯を学んだ気がして。そういう“学んだこと”ってある？」 深め方：「今は大事にしたいことが変わった？」 注意：元恋人の詳細・人数・期間を掘らない。初回デートでは出さないという女性側の声が強い。",
   "【理想のデートの空気感】切り出し：「デートって、俺は◯◯みたいな空気が好き。にぎやか派？落ち着く派？」 深め方：「計画しっかり派？その場で決める派？」 注意：次の約束を迫る口実にしすぎない。答えをそのまま自分の売り込みに使わない。",
   "【嫉妬と安心の境界】切り出し：「嫉妬って、俺は◯◯くらいなら可愛いと思うけど、そっちはどこからしんどい？」 深め方：「安心できる伝え方ってある？」 注意：浮気の境界詰問にしない。関係が浅いうちは軽い二択程度に留める。",
   "【愛情の示し方・受け取り方】切り出し：「大事にされてるなって感じるのって、どんな時ですか？ 私は言葉より、覚えててくれた時が刺さります」 深め方：「逆に、自分が示す時はどういう形が多いですか？」——示す形と受け取る形のズレが話の核。 注意：「愛の言語」診断の当てはめで終わらせない。具体的な場面の話にする。",
   "【関係の中の近さと一人の時間】切り出し：「誰かと一緒にいる時と、一人の時間のバランスって、どれくらいが心地いいですか？」 深め方：「一人でやりたいことは何ですか？」「一緒にやりたいことは？」と具体化する。 注意：初期に「束縛しないでほしい」の宣言大会にしない。好みの話として軽く置く。",
   "【過去の恋愛から学んだこと】切り出し：「昔の恋愛で、今思えば学んだなってことあります？ 私は〇〇を学びました」 深め方：「それが今の選び方・関わり方にどう出てますか？」 注意：元恋人の悪口・詳細な経歴調査にしない。学びに限定し、相手が話したくない空気なら即引く。人数や時期の詮索は地雷。",
   "【「どういうところが変か」を笑って話す】切り出し：「私、恋愛だと〇〇な癖があるんですけど、あなたはどういうところがちょっと変だと思います？」——de Botton の言う「How are you crazy?」を柔らかく翻案した形。 深め方：「それ、自分ではいつ気づきました？」「相手にどう扱ってほしいですか？」 注意：病名・診断の話にしない。自分の癖を先に出し、笑える範囲に留める。相手を試す質問として使わない。",
   "【褒められたいところ】切り出し：「もっと気づいてほしい・褒められたいところってありますか？ 私は頑張った過程を見てほしいタイプで」 深め方：「逆に、褒められても響かないのはどういう褒め方ですか？」 注意：承認欲求の告白大会にしない。一つだけ、具体的に。",
   "【理想のデートと現実の好み】切り出し：「映画みたいなデートと、だらだら過ごすデート、どっちが性に合いますか？」 深め方：「今までで一番よかったデートって、どんな感じでした？」と実例へ。 注意：相手への要求リストにしない。自分の好みも同量出す。",
   "【惹かれる人の「振る舞い」】切り出し：「人を好きになる時、見た目以外で『あ、いいな』ってなる振る舞いある？」 深め方：「逆に一気に冷める振る舞いは？」 注意：元恋人の人数・詳細を聞かない。相手の答えを自分への採点として過剰に受け取らない。",
   "【理想の距離感・連絡頻度】切り出し：「付き合ったら連絡って、毎日派？用事がある時派？」 深め方：「一人の時間はどれくらい要る？」 注意：その場で約束を取り付けようとしない。価値観のすり合わせとして軽く。",
   "【デートで嬉しかった小さな配慮】切り出し：「今までのデートで、地味に嬉しかった配慮ってある？」 深め方：「逆に、良かれと思ってやられて困ったことは？」 注意：元相手の悪口大会にしない。配慮の話に絞る。",
   "【恋愛で大事にしたい言葉・態度】切り出し：「言われて嬉しい言葉って、どんな系？褒め言葉？感謝？ねぎらい？」 深め方：「逆に言われると萎える言葉は？」 注意：その場で連発して媚びない。聞いたことは後日、自然な場面で使う。",
   "【二人でやってみたいこと（軽い妄想）】切り出し：「いつか二人でやったら楽しそうなこと、妄想でいいからある？」 深め方：「旅行なら観光派？食い倒れ派？」 注意：初回から旅行の約束を迫らない。妄想として楽しむ段階に留める。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "大事にされる瞬間から",
     "距離感・連絡の希望",
     "自分の線を先に出す",
     "軽い口調で置く"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "元恋人の詳細・人数",
     "条件審査のタイプ聞き",
     "愛情テスト",
     "約束を迫る"
    ]
   }
  ]
 },
 {
  "h": "深い話——価値観・人生（17件）",
  "paras": [
   "【価値観が合わない時、どこまで歩み寄れるか】切り出し：「価値観って全部は合わないと思うけど、俺は◯◯は譲れなくて。ここだけは合いたいってある？」 深め方：「違っても面白いと思える違いは？」 注意：正解探しの討論にしない。違いを否定せず受け止める。",
   "【お金は使う派・貯める派】切り出し：「お金って、俺は◯◯には使うけど◯◯は抑える派。使う派？貯める派？」 深め方：「ここにはかけたい、ってものある？」 注意：収入・貯金額を聞かない。金銭感覚の審査にしない。",
   "【仕事は何のためにしているか】切り出し：「仕事って、俺は◯◯のためにやってる感覚があって。そっちはどういう位置づけ？」 深め方：「仕事と私生活、どっちを守りたい時期？」 注意：夢・将来を真顔で迫らない。答えが曖昧でも受け入れる。",
   "【嘘はどこまでありか】切り出し：「優しい嘘って、俺は◯◯ならありだと思うけど、そっちは？」 深め方：「逆に、これは嘘じゃなく言ってほしいってある？」 注意：相手の誠実さを試す罠にしない。自分の線を先に出す。",
   "【「好き」の終わり・続く理由】切り出し：「好きって気持ちが続く理由って何だと思う？俺は◯◯かなって最近考えてて」 深め方：「ときめきと安心、どっちが土台？」 注意：哲学講義にしない。相手の経験を一般論で裁かない。",
   "【一人時間と誰かといる時間】切り出し：「俺は一人時間がないと回復しなくて。そっちはどっちが大事？」 深め方：「一人時間って何してる時が一番回復する？」 注意：「私と会うより一人？」という詰めに使わない。",
   "【長く夢見てきたことと、やっていない理由】切り出し：「ずっとやりたいと思ってるのに、まだやってないことってありますか？ 私は〇〇で、理由はだいたい腰の重さです」 深め方：「何があれば一歩目が踏めそうですか？」——言い訳の追及ではなく条件の話にする。 注意：実行を迫るコーチングにしない。夢の大きさを笑わない。",
   "【人生で一番の達成と、その裏側】切り出し：「今までで一番『やったな』って思えることって何ですか？」 深め方：「その時、一番しんどかったのはどこでした？」「終わった後、気持ちはどう変わりました？」 注意：成果の格付け比べにしない。過程と感情を聞く。",
   "【家族との関係の距離感】切り出し：「実家とは今、どれくらいの距離感なんですか？ 私は〇〇くらいで」 深め方：「子どもの頃の家の空気って、今の自分に残ってるなと思うところありますか？」 注意：家族の事情は地雷になりやすい。相手が短く答えたらそれ以上掘らない。自分の話も重くしすぎない。",
   "【お金・仕事・自由の優先順位】切り出し：「お金、自由な時間、やりがい——今の自分だと順番どうなりますか？ 私は最近〇〇が上がってきて」 深め方：「その順番が変わったきっかけってありますか？」 注意：収入額の詮索はしない。優先順位という価値観だけを聞く。",
   "【泣いた話・弱さの話】切り出し：「最近、ぐっと来て泣きそうになったことあります？ 私は〇〇でやられました」 深め方：「それのどこが刺さったんだと思います？」 注意：関係が浅い段階では重すぎる。相手の自己開示の深さに合わせ、一段だけ深くするのが上限。",
   "【残りの人生で変えたいこと】切り出し：「3年後の自分が今と違ってたら嬉しいのって、どういうところですか？」 深め方：「逆に、変わってほしくないところは？」 注意：死を直接持ち出す版は初対面〜初期には重い。未来の話として置く。",
   "【完璧な一日】切り出し：「何の制約もない『完璧な一日』って、どんな流れ？」 深め方：「その日の中で一番大事な要素は？人？場所？自由？」 注意：36の質問系は相互に答える。自分も同じ深さで答える。",
   "【感謝していること・宝物の記憶】切り出し：「人生で『あれがあって良かった』って思う出来事ある？」 深め方：「その記憶の、どの場面が一番残ってる？」 注意：つらい記憶（最悪の記憶）は関係ができてから。初回に掘らない。",
   "【友情・人付き合いで大事なこと】切り出し：「友達関係で、これだけは大事って思うことある？」 深め方：「逆に、離れるきっかけになるのはどんな時？」 注意：共通の知人の悪口に発展させない。",
   "【長くやりたいのにやっていないこと】切り出し：「ずっとやりたいのに、まだやってないことある？理由も含めて」 深め方：「一番の壁は何だと思う？」「小さく始めるなら何から？」 注意：説教・コンサル口調にしない。応援は具体的に、押し付けず。",
   "【最近誇らしいこと・学んでいること】切り出し：「最近、自分で『ちょっと誇らしい』って思えたことある？」 深め方：「それ、どうやって乗り越えた？」「次はどうしたい？」 注意：良い知らせには熱意で応じる。話を自分の自慢に奪わない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "雑談トーンでふと投げる",
     "違いを受け止める",
     "曖昧な答えも受け入れる",
     "深くしたら軽い話へ戻す"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "真顔の面接",
     "正解探しの討論",
     "収入・貯金額を聞く",
     "誠実さを試す罠"
    ]
   }
  ]
 },
 {
  "h": "笑える話題（17件）",
  "paras": [
   "【小さい失敗談】切り出し：「俺、この前◯◯で盛大にやらかして。最近の小さい失敗ある？」 深め方：「その時どう誤魔化した？」 注意：自虐を長引かせない。相手の失敗をいじり続けない（1〜2回でフォローして終わる）。",
   "【不条理な二択】切り出し：「一生◯◯しか食べられないのと、一生◯◯しか飲めないの、どっちがマシ？俺は◯◯」 深め方：「理由が面白い。条件を少し変えたら？」 注意：誰も傷つかない題材だけ。恋愛・容姿・金銭の二択は初期は避ける。",
   "【黒歴史を消すか未来を見るか】切り出し：「過去の黒歴史を全部消せるのと、10年後をちょっと見られるの、どっち選ぶ？」 深め方：「消したい黒歴史、言える範囲で1つだけ？」 注意：言いたくない黒歴史を掘らない。笑って流せる範囲で止める。",
   "【思ったことを一言で返す実況】切り出し：目の前のメニュー・景色・音に「これ、◯◯みたいじゃない？」と感想を一言。 深め方：相手の感想に乗る。「その例え、わかる」 注意：正解の面白さを狙いすぎない。動画でも「正解を求めすぎると固まる」が主旨だった。",
   "【子どもの頃の勘違い】切り出し：「俺は子どもの頃◯◯だと本気で思ってた。そういう勘違いある？」 深め方：「いつ気づいた？」 注意：知識マウントにしない。相手を馬鹿にする笑いにしない。",
   "【方向音痴・運動音痴などの受け入れ二択】切り出し：「受け入れるなら方向音痴と運動音痴どっち？俺はもう◯◯確定で」 深め方：「それで困ったエピソードある？」 注意：コンプレックスに触れそうなら自分の話だけで閉じる。",
   "【恥ずかしいけど好きな曲】切り出し：「人には言いにくいけど、実はめちゃくちゃ好きな曲あります？ 私は〇〇を全力で歌えます」 深め方：「それ、いつから好きなんですか？」「カラオケで歌ったことあります？」 注意：相手の趣味を笑いものにしない。笑うのは「言いにくさ」の方で、曲そのものではない。",
   "【どうでもいいのに譲れない主張】切り出し：「どうでもいいことなのに、絶対譲れない主張あります？ 私は〇〇派で、理由は……」 深め方：相手の主張に本気で反論ごっこをする。勝ち負けではなく熱量の笑い。 注意：政治・宗教・属性など本当に譲れない領域には持ち込まない。食べ物の食べ方、生活の小技レベルに留める。",
   "【子どもの頃信じていた変なこと】切り出し：「子どもの頃、本気で信じてた変なことあります？ 私は〇〇だと思ってました」 深め方：「いつ、どうやって真実を知ったんですか？」——発覚の場面が一番面白い。 注意：家族の信仰や家庭事情を笑いにしない。自分の話を先に大きく出す。",
   "【無駄な特技・変な才能】切り出し：「何の役にも立たないけど、ちょっと上手いことあります？ 私は〇〇ができます」 深め方：その場で実演してもらう／する。実演は会話を体験に変える。 注意：特技自慢の競演にしない。無駄さこそが笑いどころ。",
   "【最悪の髪型・服装の黒歴史】切り出し：「昔の写真で一番『うわ』ってなる髪型・服装、どんなでした？ 私は〇〇期がありました」 深め方：「当時はかっこいいと思ってたんですか？」と当時の美意識を聞く。 注意：現在の外見への言及に転じない。写真を見せるかどうかは本人の自由。",
   "【動物が喋れたら一番口が悪いのは】切り出し：「動物が喋れたら、一番口が悪そうなのって何だと思います？ 私は〇〇一択です」 深め方：理由を聞く。理由にその人の観察眼とユーモアの型が出る。 注意：答えのない問いなので、相手の答えを否定せず乗る。連続で仮定質問を投げるとクイズ大会になるので1〜2問まで。",
   "【自分の小さな失敗談（先に笑われる）】切り出し：「俺、最近〇〇で大失敗して。聞いて笑って」 深め方：相手が乗ったら「そっちの失敗談も聞きたい。無理のない範囲で」 注意：自虐を長引かせて慰めを要求しない。短く、笑いで閉じる。",
   "【二択バトル（くだらない版）】切り出し：「海と山、どっち派？理由が大事」 深め方：「じゃあ、朝型・夜型は？」「映画館派・家派は？」 注意：連打するとクイズ大会になる。2〜3問で理由の話へ。",
   "【絶対に譲れない食べ物・分けたくないもの】切り出し：「絶対に分けたくない食べ物ある？俺は〇〇だけは守る」 深め方：「逆に、喜んで分けるものは？」 注意：相手の食べ物を奪う冗談に発展させない。",
   "【架空の相棒・キャラクター】切り出し：「架空のキャラで友達になれるなら誰？理由は？」 深め方：「そのキャラと何して遊ぶ？」 注意：相手が作品を知らない場合は自分の説明を長くしない。",
   "【変な特技・無駄な知識】切り出し：「役に立たない特技とか、無駄に詳しい分野ある？」 深め方：「披露できるやつ？」「どうやって身につけた？」 注意：相手の特技をバカにしない。笑う対象は状況であって相手ではない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "笑いの対象は自分",
     "小さい失敗を先に出す",
     "くだらない二択",
     "1〜2回でフォローして終わる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "相手をいじり続ける",
     "自虐の長引き",
     "決めつけ笑い",
     "反応を強要する"
    ]
   }
  ]
 },
 {
  "h": "下の方の話題（17件）",
  "paras": [
   "【スキンシップの好み（手をつなぐ・寄りかかる等）】切り出し：「俺は◯◯くらいの距離感が落ち着くけど、そっちはくっつく派？あっさり派？」 深め方：「人前ではどう？二人きりでは？」 注意：触る許可と混同しない。答え＝同意ではない。嫌そうなら即引く。",
   "【ドキッとする仕草・声のトーン】切り出し：「俺は◯◯な仕草にドキッとする。そっちはどんな瞬間？」 深め方：「言葉で言われるのと、態度で伝わるのどっち？」 注意：自分を当てはめて迫らない（「俺はどう？」連打禁止）。",
   "【呼ばれ方・あだ名の好み】切り出し：「恋人には何て呼ばれたい？俺は◯◯って呼ばれると照れる」 深め方：「二人だけの呼び方ってあり派？」 注意：勝手にあだ名を付けない。嫌がったら戻す。",
   "【大人っぽい空気の作り方（場所・時間・香り）】切り出し：「夜の◯◯みたいな空気、俺は好きなんだけど、落ち着く場所ってある？」 深め方：「香りとか音楽とか、雰囲気で大事なものある？」 注意：ホテル・自宅への誘導に直結させない。空気の話として楽しむ。",
   "【境界と「止めてほしい」の伝え方】切り出し：「近づきすぎて嫌な時は、どう伝えてもらえると分かりやすい？俺は◯◯って言ってもらえると助かる」 深め方：「逆に、安心できる合図ってある？」 注意：これは確認であって交渉ではない。「冗談だよ」で誤魔化さない。",
   "【甘え方・甘えられ方】切り出し：「甘えるの得意？俺は◯◯な時だけ甘えられる」 深め方：「甘えられるのは好き？困る？」 注意：依存の押し付けにしない。相手の疲れている日に重ねない。",
   "【ドキッとする褒め言葉】切り出し：「言われるとドキッとする褒め言葉ってありますか？ 私は〇〇って言われると弱いです」 深め方：「逆に、言われても響かないのは？」——好みの輪郭が見える。 注意：相手の身体への直接的な言及から入らない。言葉の好みの話として置く。",
   "【近づきたい時のサイン】切り出し：「好きな人に近づきたい時、自分からどういうサイン出しちゃいますか？ 私はやたら話しかけます」 深め方：「逆に、相手のどういうサインに気づきやすいですか？」 注意：相手の現在の気持ちを詰問する形にしない。一般論として話し、相手が自分に寄せてきたら受ける。",
   "【触れられることの好みと境界】切り出し：「手をつなぐとか、肩に触れるとか、そういうのって好きな方ですか？ 私は〇〇くらいが心地いいです」 深め方：「逆に、苦手な距離感ってありますか？」——境界を先に知ることが安心につながる。 注意：触れる許可の交渉を会話の駆け引きにしない。答えはそのまま尊重し、説得しない。",
   "【初めてのキス・初恋の記憶】切り出し：「初恋ってどんな感じでした？ 私は〇〇で、今思うとだいぶ青かったです」 深め方：「その頃の自分と今の自分、恋愛の仕方で変わったところありますか？」 注意：相手の経験人数・具体的な相手の詮索は地雷。記憶の雰囲気だけを共有する。",
   "【言ってほしい一言・もらいたいメッセージ】切り出し：「こんなメッセージ来たら嬉しいな、っていうのありますか？ 私は〇〇みたいなのが来ると一日機嫌いいです」 深め方：「逆に、送る側だとどういう文章になりがちですか？」 注意：その場で送らせる約束を取り付けない。好みの話で終わらせる。",
   "【恥ずかしさと安心の条件】切り出し：「親密な話をする時、どういう空気だと安心できますか？ 私は笑いがあると話しやすいです」 深め方：「逆に、こういう聞かれ方は苦手、っていうのはありますか？」 注意：この話題自体が同意確認の役割を持つ。相手が乗り気でなければ、ここで話題を閉じるのが正解。",
   "【言葉の好み（軽い確認）】切り出し：「こういう話、平気な方？苦手ならすぐやめる」 深め方：平気と言われた範囲内だけで、好みの言葉遣いの話に留める。 注意：確認自体を何度も繰り返して圧にしない。「平気」は無制限の許可ではない。",
   "【ロマンチックな雰囲気の好み】切り出し：「ムードって、どんな雰囲気が好き？明るい感じ？静かな感じ？」 深め方：「音楽とか、場所の好みある？」 注意：その場の誘いに直結させない。好みの話として聞く。",
   "【褒められて嬉しいポイント】切り出し：「褒められるなら、見た目と中身、どっちが嬉しい？」 深め方：「逆に、言われると困る褒め方は？」 注意：身体への直接的な言及は相手が開いた範囲を超えない。",
   "【キス・距離のタイミング観（価値観として）】切り出し：「距離が縮まるタイミングって、人それぞれだよね。慎重派？流れ派？」 深め方：相手の答えを受け止めるだけ。自分の希望を押し付けない。 注意：初対面・初デートでは出さない。答えを「許可」と解釈しない。",
   "【笑える範囲の「あるある」】切り出し：恋愛ドラマや漫画の「あるある」を笑う形で。実体験の暴露にしない。 深め方：相手が乗った分だけ。乗らなければ通常の話題へ戻る。 注意：生々しい実話・過去の相手の話は引かれやすい（女性向け記事でも生々しさが境界とされた）。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "関係が温まってから",
     "境界確認が先",
     "相手も楽しんでいる場合だけ",
     "引いたら通常会話へ戻る"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "初回・早すぎる下ネタ",
     "詰問・品定め",
     "露骨な言葉の不意打ち",
     "断れない圧のある聞き方"
    ]
   }
  ]
 },
 {
  "h": "電話で盛り上がる話題（17件）",
  "paras": [
   "【今日いちばん長く考えていたこと】切り出し：「今日いちばん頭に残ってること、俺は◯◯だった。そっちは？」 深め方：「それでどうなった？」 注意：5分電話でも使える短さに。長さは先に伝える（「5分だけ話せる？」）。",
   "【明日が急に休みになったら】切り出し：「明日急に休みになったら何する？俺は◯◯」 深め方：「それ、今度ほんとにやろうか」 注意：もしもの話は現実の約束に変えすぎない。軽く置く。",
   "【変だった夢・寝る前に考えること】切り出し：「最近見た変な夢ある？俺は◯◯」 深め方：「寝る前って何考えてることが多い？」 注意：夢占いで断定しない。眠そうなら切り上げる。",
   "【一緒に何かする電話（同時視聴・同じもの食べる）】切り出し：「同じ動画、せーので再生しない？感想言い合おう」 深め方：場面ごとに一言感想を交換する。 注意：話題が尽きた時の切り替えとして使う。沈黙＝失敗ではない。",
   "【夜の思い出・子どもの頃の夜】切り出し：「子どもの頃、夜って何してた？俺は◯◯が怖くて」 深め方：「今の夜の過ごし方と似てる？」 注意：家庭の事情に踏み込まない。相手が出した範囲だけ。",
   "【次に会う日の最初に食べたいもの】切り出し：「次会う日、最初に何食べたい？俺は◯◯の気分」 深め方：「じゃあそこ調べとくね」で閉じる。 注意：電話を長引かせる口実にしない。決めたら気持ちよく終わる。",
   "【今日のベストとワースト】切り出し：「今日一番よかったことと、一番イラッとしたこと、どっちから聞きたい？ 私は……」 深め方：良いニュースには大げさなくらい喜んで反応する。Gottman 系の研究紹介でも、良い知らせへの熱い反応（active-constructive responding）が親密さと結びつくとされる。 注意：報告の羅列にしない。出来事より気持ちを聞く。",
   "【今いる場所の実況】切り出し：「今、周りに何があります？ 私は机の上がこんな感じで」 深め方：「その部屋で一番お気に入りの場所は？」——見えない相手の日常を想像できる材料を交換する。 注意：監視・詮索にならないよう、自分の実況を先に出す。",
   "【送ろうとして送らなかったメッセージ】切り出し：「最近、私に送ろうとしてやめたメッセージあります？ 私は〇〇を送りかけてやめました」 深め方：「なんでやめたんですか？」——遠慮の理由に気持ちが出る。 注意：重い告白を引き出す罠にしない。笑える範囲のものを先に出す。",
   "【一緒に聴く・観る同時体験】切り出し：「今から同じ曲かけて、聴き終わったら感想言い合いませんか？」 深め方：「その曲のどこが好きですか？」「これ聴くと何思い出します？」 注意：電話は「話す」だけだと疲れる。沈黙が許される共同作業（同じ物を食べる、散歩しながら話す等）を混ぜる。",
   "【会えたら最初にしたいこと】切り出し：「次会えたら、最初に何したいですか？ 私は〇〇がしたいです」 深め方：「その次は？」と小さな計画を積み上げる。未来の具体像が会話の燃料になる。 注意：約束の取り付け・日程の詰問にしない。妄想として楽しむ範囲に留める。",
   "【声だけで分かる相手の変化】切り出し：「今日の声、ちょっと疲れてる感じしますけど、どうですか？ 私は〇〇な一日でした」 深め方：「疲れた日は、話を聞いてほしい派ですか、笑わせてほしい派ですか？」 注意：体調・メンタルを決めつけない。気づきは質問の形で置く。",
   "【今日一番の出来事（具体版）】切り出し：「今日一番笑った（驚いた）こと何だった？」 深め方：「その時どう感じた？」「誰と一緒だった？」 注意：「今日どうだった？」の漠然とした問いは短答で終わる。具体化する。",
   "【一緒に見る・聞く（同時体験）】切り出し：「今、同じ動画（曲）再生しながら話さない？」 深め方：感想をその場で交換する。 注意：長時間の拘束にしない。終わり時間を先に軽く決める。",
   "【思い出の掘り起こし】切り出し：「この前話してた〇〇、その後どうなった？」 深め方：前回の話を覚えていること自体が追質問になる。 注意：覚えていないふり・知ったかぶりをしない。",
   "【妄想旅行プラン】切り出し：「来月、急に連休取れたらどこ行く？プラン組もう」 深め方：「移動手段は？」「絶対食べたいものは？」 注意：実際の約束と混同させない。妄想として楽しむ。",
   "【安心する瞬間・眠る前の話】切り出し：「一日の終わりに、一番安心する瞬間って何？」 深め方：「逆に、寝る前に考えちゃうことは？」 注意：深夜の重い相談を毎回にしない。相手の眠気・翌日の予定を優先し、切り上げる勇気を持つ。「明日早い」と言われたら引き止めない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "声の温度を大事にする",
     "相手の良い知らせに熱意で応じる",
     "沈黙を許す",
     "終わりの合図を読み取る"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "質問攻めで面接化",
     "否定・訂正・アドバイス連打",
     "長電話を強要する",
     "スマホ片手間の相づち"
    ]
   }
  ]
 },
 {
  "h": "デートで使える話題（17件）",
  "paras": [
   "【メニュー選びの好み】切り出し：「俺は◯◯に目が行ったけど、気になるのある？」 深め方：「シェアする派？自分のをしっかり食べる派？」 注意：食べる量・注文内容を評価しない。会計の話で空気を壊さない。",
   "【また行きたい旅行先】切り出し：「今までで一番良かった旅行、俺は◯◯。もう一度行きたい場所ある？」 深め方：「誰と行ったか」より「どこが良かったか」を先に聞く。 注意：誰と行ったかを詮索しない。元恋人との旅行話にしない。",
   "【どこにでも住めるなら】切り出し：「どこにでも住めるなら、俺は◯◯。海派？山派？都市派？」 深め方：「その場所の朝ってどんな感じがいい？」 注意：引っ越し・同棲の詰問にしない。想像として楽しむ。",
   "【最近見た映画・ドラマの好きな場面】切り出し：「最近見た中で、俺は◯◯の場面が残ってて。面白かったのある？」 深め方：「どの場面が良かった？」 注意：ネタバレ配慮。趣味の格付け・知識マウントをしない。",
   "【カフェ・お店の空気の好み】切り出し：「俺は落ち着いた店が好きなんだけど、にぎやかな店とどっちが好き？」 深め方：「お気に入りの店ってある？」 注意：次の約束への圧にしない。「今度行こう」は軽く1回まで。",
   "【今日のデートの小さな感想交換】切り出し：「今日、俺は◯◯が一番楽しかった。そっちはどの瞬間が良かった？」 深め方：「次は◯◯もしてみたいね」で未来を少しだけ置く。 注意：評価・採点を求めない（「楽しかった？」連打禁止）。感想が薄ければ引く。",
   "【この店・この場所を選んだ理由の交換】切り出し：「ここ、前から来てみたかったんです。〇〇が気になってて。あなたはこういう店、普段来ますか？」 深め方：メニュー・内装・客層など、その場の物を材料に好みを聞く。観察を共有すると会話が途切れにくい。 注意：店の格付け・値段の話にしない。選んだ理由は相手への配慮として伝わる範囲で。",
   "【歩きながら見る物への連想】切り出し：歩きながら目に入った物に「あれ見ると〇〇思い出すんですけど、あなたはどうですか？」 深め方：連想から思い出・好みへ。移動中は視線が合わない分、少し深い話もしやすい。 注意：相手の反応が薄い物を引っ張らない。材料は次々に替えてよい。",
   "【映画・本・音楽の「刺さった理由」】切り出し：「最近観た／聴いたもので、刺さったのありますか？ 私は〇〇の〇〇なところが」 深め方：作品名で終わらせず「どこが刺さったか」を聞く。好みの理由に人柄が出る。 注意：自分の知識披露・マウントにしない。相手の好きなものを否定しない。",
   "【旅の思い出と行きたい場所】切り出し：「今までで一番よかった旅ってどこですか？ 私は〇〇で、〇〇が忘れられなくて」 深め方：「次に行くなら、にぎやかな所と静かな所どっちですか？」と旅の型を聞く。 注意：行った国の数・ホテルの格の自慢比べにしない。場面の記憶を聞く。",
   "【小さな選択の二択ゲーム】切り出し：「朝型と夜型、どっちですか？ 私は完全に夜型で」 深め方：「それで困ることあります？」と生活の実感へ。二択は答えやすく、理由が面白い。 注意：二択を連発するとクイズになる。1問ごとに理由と自分の話を挟む。",
   "【今日の感想と次への小さな橋】切り出し：「今日、思ってたより楽しかったです。〇〇の話が特に。あなたはどうでした？」 深め方：「次は〇〇とかどうですか？」と、今日の話題から自然に次を提案する。 注意：人は相手が自分をどれだけ楽しんだか過小評価しがち（liking gap）なので、楽しかったことは言葉で伝える。ただし返事を迫らず、断れる形で提案する。",
   "【店・場所選びの理由交換】切り出し：「この店、どういう所が好き？俺は〇〇で選んだ」 深め方：「次に行ってみたい店ある？」 注意：「女の子はこういうの好きでしょ」と決めつけない。相手が事前に言った好みを優先する。",
   "【歩きながらの観察ゲーム】切り出し：「この通りで一番気になる店、せーので指さそう」 深め方：「なんでそれ？」から好みの話へ。 注意：隣の客を笑いものにしない。大きな声で周囲を巻き込まない。",
   "【作品を一緒に見た後の感想戦】切り出し：「一番残った場面どこ？俺は〇〇」 深め方：「あの登場人物、自分と重なる所あった？」 注意：正解を押し付ける評論合戦にしない。",
   "【次の楽しみの種まき】切り出し：「今日の感じだと、次は〇〇とかも楽しそうじゃない？」 深め方：相手の反応が良ければ具体化、薄ければ引く。 注意：その場で返事を迫らない。帰宅後の連絡で改めて。",
   "【感謝と振り返り（帰り際）】切り出し：「今日、〇〇の話が一番面白かった。ありがとう」 深め方：具体的な場面を一つ挙げる。 注意：漠然とした「楽しかった」より具体が残る。長々と引き止めない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "共通の文脈・場面から",
     "おすすめを教えてもらう",
     "感想を言う側に並ぶ",
     "次の約束は軽く置く"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "場所・住まいの詮索",
     "おすすめの否定",
     "売り込みに使う",
     "計画を一方的に決める"
    ]
   }
  ]
 }
];
function renderCharmTopicbook(){
  bizFigStore = [];
  const items = CHARM_TOPICBOOK.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('topicbook', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'sextalk\')">下の方へ入る型の話<span class="charmxrefgo">「下の方の話題への入り方」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.584 (2027-01-02): experienced-person structure tab in 男女,
   49 public sources (summaries only). */
const CHARM_EXPERIENCED = [
 {
  "h": "前提——慣れてる人の構造",
  "paras": [
   "ここは、超慣れている人がどうやって女の子とセックスに至るのか、その構造の話だ。日本語と英語の書籍・記事・ポッドキャスト・動画・体験談・女性側の声から49件集めて整理した。",
   "結論から言うと、慣れてる人の強さは口説き文句じゃない。順序が崩れないことだ。会う母数を日常に置いて、相互に惹かれている相手だけに絞る。好意は早く軽く示す。反応を読んで、引いたら止まる。段取りで摩擦を消す。断られても態度が変わらない。清潔感と生活は日常の初期値。この積み重ねで、相手が安心して自分の意思で近づける状態を作る。",
   "前提は変わらない。相手も望んでいることが全て、引いたら止まる、曖昧なまま押し切らない、酒や状況で判断を鈍らせる手口は使わない。ネギングや駆け引き、酔わせる系は調べた上で外してある。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "相互に乗り気な相手だけ選ぶ",
     "好意は早く、軽く、具体的に",
     "段取りで摩擦を消す",
     "断られても態度が変わらない"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "全員を落とそうとする",
     "好意を隠しすぎる／量で迫る",
     "曖昧な反応を都合よく読む",
     "断られた途端に冷たくなる"
    ]
   }
  ]
 },
 {
  "h": "母数と選別——全員を落とそうとしない",
  "paras": [
   "慣れてる人は、出会いの母数を生活の副産物として作っている。趣味、仕事、友人の輪、行きつけの場所。女の子のためだけに動くのではなく、生活が回っているから人と会う。その上で、相互に惹かれている相手だけに絞る。全員を落とそうとしないから、一人ひとりに執着しないし、引き際も綺麗になる。",
   "【生活の副産物で会う】入口：自分の生活が充実している場所に身を置く。絵、音楽、映画、仕事、友人の集まり。そこで会う人は、最初から共通の文脈を持っている。注意：出会いのためだけに無理な場所へ行くと、必死さが伝わる。",
   "【相互に乗り気だけ選ぶ】見分け方：相手からも質問が返る、距離が縮まる、次の約束に前向き。そういう相手にだけ時間を使う。注意：魅力を感じていない相手を会話術で振り向かせるのは、効率も悪いし健全でもない。",
   "【曖昧は手放す】判断：反応が曖昧なまま続く相手は、今は乗り気じゃないと読んで手放す。追いかけると余裕が消える。注意：曖昧を都合よく「脈あり」と読むのが一番の失敗だ。",
   "【選択的な好意】入口：誰にでも優しいのではなく、この人だから、という好意の示し方をする。選ばれた感覚は返ってくる。注意：全員に同じ褒め言葉を配ると、誰にも刺さらない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "生活が回っているから会う",
     "相互の乗り気を待つ",
     "曖昧な相手を手放せる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "母数がゼロで一人に執着",
     "全員に同じアプローチ",
     "曖昧を追いかける"
    ]
   }
  ]
 },
 {
  "h": "好意の表明——早く、軽く、具体的に",
  "paras": [
   "慣れてる人は好意の表明が早い。ただし重い告白じゃない。「楽しい」「また会いたい」程度の軽さで、具体的に示す。隠しすぎると無関心に見えるし、量で迫ると怖さになる。初期は態度、中期は具体的な褒めと次の約束、後期は決断を迫らない言葉、という段階がある。",
   "【早く軽く言う】言い方：「今日楽しかった。また会いたい」くらいで十分だ。早い段階で異性として見ていることを伝える。注意：重い告白を早い段階でぶつけると、相手は答えを迫られて引く。",
   "【具体的に褒める】言い方：「可愛い」の連発より「笑ったとき雰囲気変わるね」「その感覚、好きだな」。その人自身を見ていることが伝わる。注意：身体の品定めになる褒めは冷める。",
   "【誘いは一文で具体的に】言い方：活動と曜日と時刻を入れた一文で誘う。「土曜の昼、カフェ行かない？」曖昧な「今度ご飯でも」は実現しない。注意：日程の二択には、選ばない選択肢も言葉にする。二択だけだと圧力になる。",
   "【好意は隠しすぎない】判断：好意を隠して友達のふりを続けると、相手は無関心と読むか、後で裏切られた感覚になる。注意：率直さと露骨さは別物。短く、断りやすい形で言う。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "早く、軽く、具体的に",
     "褒めはその人限定",
     "誘いは活動と日時を入れる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "好意を隠して友達のふり",
     "重い告白で答えを迫る",
     "曖昧な誘いで実現しない"
    ]
   }
  ]
 },
 {
  "h": "反応の読み方と引き際",
  "paras": [
   "反応は単独の合図で断定しない。返信の速さ、質問が返るか、代替案が出るか、距離の詰まり方。複数の合図の重なりで読む。言葉と行動が一致しているかを見るのが一番確かだ。曖昧な反応は「今は乗り気じゃない」と読む。引いたら止まる。それが慣れてる人の読み方だ。",
   "【複数の合図で読む】見分け方：質問が返る、相手から話題が出る、次の約束に代替案が出る。重なって初めて乗り気と読む。注意：一つの合図だけで断定すると読み違える。",
   "【代替案なしの断り】判断：「忙しい」だけで代替案が出ない断りが続いたら、乗り気じゃないと読んで引く。注意：理由を問い詰めない。追うと余裕が消える。",
   "【確認の言葉を挟む】言い方：「もっと近づきたいと思ってる。そっちはどう？」確認は雰囲気を壊さない。むしろ安心感になる。注意：沈黙や固まり、曖昧な返事は同意じゃない。",
   "【引いたら即戻る】引き方：相手が引いたら、その場で通常の会話に戻る。態度を変えない。注意：引かれた後に冷たくなる、不機嫌になる、奢りを持ち出す、は全部器の小ささとして残る。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "合図の重なりで読む",
     "曖昧は今は乗り気じゃない",
     "引いたら即通常会話へ"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "単独の合図で断定",
     "代替案なしを追いかける",
     "引かれて態度が変わる"
    ]
   }
  ]
 },
 {
  "h": "段取り——摩擦を消す",
  "paras": [
   "慣れてる人は段取りで摩擦を消す。二人で会う約束は、日時候補、場所、長さ、理由、帰りの見通しを先に渡す。初回は短く、低圧力で、公共の場所で、帰りやすい設計にする。自宅へ誘う時は内容を正直に言って、断る自由を安くして、二度聞かない。帰れる段取りがあるから、相手は安心して近づける。",
   "【約束は具体的に渡す】段取り：日時候補を二つ、場所、だいたいの長さ、誘う理由を一言添える。相手が判断しやすい形にする。注意：断る自由も言葉にする。「無理なら大丈夫だよ」の一言が圧力を消す。",
   "【初回は短く帰りやすく】段取り：昼間、公共の場所、短時間。終わりが見えていると相手は安心する。注意：最初から長時間・密室・帰れない状況を作ると警戒される。",
   "【自宅へ誘う時】言い方：内容を正直に言う。遠回しに連れてきて意図を明かすより誠実だ。断られたら二度聞かない。注意：家に来ることと同意は別物。段階ごとに言葉で確認する。",
   "【帰りの見通し】段取り：終電、タクシー、送るかどうか。帰れる安心感が、その場の距離を縮める。注意：帰れない状況を意図的に作るのは手口として外してある。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "日時・場所・長さ・理由を先に渡す",
     "初回は短く公共で帰りやすく",
     "断る自由を言葉にする"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "曖昧な約束で摩擦が増える",
     "帰れない状況を作る",
     "遠回しに連れてきて意図を明かす"
    ]
   }
  ]
 },
 {
  "h": "断られても態度が変わらない",
  "paras": [
   "ここに器が出る。断られた時の返しは短く温かく、質問なし。「そっか、分かった。大丈夫だよ」でいい。落ち込むこと自体は自然だけど、その感情を相手の責任にしない。余裕の正体は、生活の充実と母数だ。一人に執着していないから、断られても態度が変わらない。",
   "【短く受け止める】言い方：「そっか、分かった。大丈夫だよ」理由を問い詰めない、同じ誘いを繰り返さない。注意：冗談にして相手を責めるのも同じだ。",
   "【態度を変えない】判断：断られた後も普通に接する。急に冷たくなる、不機嫌になる、奢ったことを持ち出す、は全部冷める材料になる。注意：態度が変わると、それまでの優しさが演技として再解釈される。",
   "【余裕の正体】入口：余裕は演技じゃなく、生活が充実していて母数があることの副産物だ。自分の世界を持っている人は、断られても自分の価値が揺れない。注意：自信のある人は、自分の価値を証明するために相手を必要としない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "短く温かく受け止める",
     "断られた後も態度が同じ",
     "生活と母数が余裕を作る"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "理由を問い詰める",
     "急に冷たくなる",
     "奢りや時間を持ち出す"
    ]
   }
  ]
 },
 {
  "h": "身だしなみと生活の見せ方",
  "paras": [
   "清潔感は造形じゃなく手入れの信号だ。髪、肌、爪、服のサイズ感、匂い。会う前だけ整えるのではなく、日常の初期値として整っている。生活の見せ方も同じで、盛らずに実物を見せる。部屋、仕事、趣味の密度。女性側の声でも、慣れているは経験の誇示ではなく、生活の整いとして読まれている。",
   "【清潔感は初期値】入口：髪型、眉、肌、爪、服の清潔さとサイズ感、匂い。普段から整っていることが信号になる。注意：会う日だけ気合を入れると、普段との落差が見える。",
   "【生活は盛らない】入口：自分の世界（絵、音楽、映画、仕事）の密度をそのまま見せる。知識の披露より、相手の世界にも興味を持てること。注意：自慢ばかり、他人を見下す、は自信じゃなく傲慢さとして読まれる。",
   "【部屋と段取り】入口：人を呼ぶなら、清潔な部屋、飲み物、帰りの段取り。細部が安心感になる。注意：生活の乱れが見えると、関係の扱いも雑だと読まれる。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "清潔感が日常の初期値",
     "生活を盛らず実物を見せる",
     "細部の段取りが安心感になる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "会う日だけ整える",
     "自慢と見下し",
     "生活の乱れが見える"
    ]
   }
  ]
 },
 {
  "h": "女性側から見た境目と失敗の型",
  "paras": [
   "女性側の声を集めると、境目は失敗そのものより失敗直後の対応にある。演技は不一致で見抜かれる。安全な言葉だけ言って態度が伴わない、技術自慢、経験の誇示。満足度を決めるのは推測ではなく、コミュニケーションの質と同意の安心感だ。止まれること自体が上手さの一部として読まれている。",
   "【演技は見抜かれる】失敗：慣れてるふり、安全な言葉の演技、ポルノ的な型の押し付け。言葉と態度の不一致で崩れる。注意：実物でいる方が強い。",
   "【失敗直後の対応】判断：うまくいかなかった時、笑って受け止められるか、態度が変わらないか。そこが境目になる。注意：焦りと自己満足の表明は冷める。",
   "【事後の態度】失敗：終わった後に冷淡になる、連絡が消える。それまでの全部が演技として再解釈される。注意：事後まで一貫した態度が、次に繋がる。",
   "【止まれることが上手さ】判断：無理な日は引く、相手の反応で止まる。それは弱さじゃなく、読めている証拠として受け取られる。注意：押し切る強引さは、慣れてるの正反対だ。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "言葉と態度が一致している",
     "失敗直後も態度が同じ",
     "止まれることが読めている証拠"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "慣れてるふりの演技",
     "技術自慢と経験の誇示",
     "事後の冷淡と消失"
    ]
   }
  ]
 },
 {
  "h": "結論——構造を回す",
  "paras": [
   "慣れてる人の構造は循環だ。生活の副産物として会う母数を作る。相互に乗り気な相手だけ選ぶ。好意は早く軽く具体的に示す。反応を読んで、引いたら止まる。段取りで摩擦を消す。断られても態度が変わらない。清潔感と生活は初期値。この循環が回っている人は、一回ごとの成否に振り回されない。",
   "欲望を持ちながらも、その欲望に振り回されない人には色気がある。技の数ではなく、この構造を日常に置くことが近道だ。"
  ],
  "cards": [
   {
    "name": "循環の順番",
    "pts": [
     "母数を作る",
     "相互に乗り気だけ選ぶ",
     "好意は早く軽く具体的に",
     "反応を読んで引いたら止まる",
     "段取りで摩擦を消す",
     "断られても態度が変わらない"
    ]
   }
  ]
 }
];
function renderCharmExperienced(){
  bizFigStore = [];
  const items = CHARM_EXPERIENCED.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('experienced', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'courtship\')">言葉で距離を詰める側の話<span class="charmxrefgo">「女の口説き方」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.586 (2027-01-02): home-invite patterns tab in 男女,
   125 public sources (summaries only). */
const CHARM_HOMEINVITE = [
 {
  "h": "前提——家は同意の別物",
  "paras": [
   "ここは、相手を家に誘う／相手の家へ行く口実と言い方の話だ。日本語と英語の書籍・記事・体験談・女性側の声から125件集めて整理した。自分の家へ誘う方も、相手の家へ行く方も、同じ重さで入れてある。",
   "結論から言うと、効くのは口実の巧さじゃない。場所ではなく活動を主語にして、何をして何時に終わるかを先に出し、断っても関係が壊れない形で一度だけ誘うことだ。日本では家は私的な領域で、誘い自体が大きな一歩として受け取られやすい。言葉が軽くても場所が重い。",
   "前提は変わらない。家に来ること、家に行くこと、泊まること、体の接触は、それぞれ別の同意だ。引いたら止まる。曖昧なまま押し切らない。酒や終電などの状況で判断を鈍らせる手口は使わない。帰りたいと言われたらすぐ帰す。嘘の口実で連れてきて意図を明かす形は、手本ではなく壊れる条件として書いてある。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "活動を主語にする",
     "何をして何時に終わるかを先に出す",
     "外の代替案を同じ文に入れる",
     "断られたらあっさり外へ切り替える"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "目的を言わない・深夜・突然",
     "嘘の口実で連れてくる",
     "断られた後に説得する",
     "帰れない状況を作る"
    ]
   }
  ]
 },
 {
  "h": "活動を主語に——作品・映画・音楽",
  "paras": [
   "「家に来ない？」だけだと、空白を相手が想像で埋める。「前に話したあの映画を一緒に観ない？」のように、することと相手の興味との接点を先に出す。活動が本当にあり、実際にその活動をする場合だけが、口実ではなく提案になる。",
   "【作品・コレクションを見せる】言い方：「前に話してたレコード、家にあるから今度聴きに来る？昼に1時間くらい。外でお茶でもいいよ」条件：相手が実際に興味を示した後の流れで、実物でしか分からない理由（音、質感、大きさ）がある。注意：興味確認なしの披露や自慢の長時間は壊れる。断りやすい形：「写真で送るのでもいい」と家に来なくても目的が果たせる代替を出す。帰り：見る物の数や時間を先に区切る。",
   "【映画・音楽を一緒に楽しむ】言い方：「この前話してた作品、配信で観られるようになったよ。土曜の昼に家で1本観ない？夕方解散で。映画館でもいいよ」条件：作品名が具体的で好みが合っている、座る距離を選べる。注意：観る気がないのに映画を建前にして開始直後に距離を詰める形は、嘘の口実として最も壊れる。帰り：上映時間がそのまま区切りになる。終わったら感想を話しながら外へ。",
   "【ゲーム・漫画・本】言い方：「新しいボードゲーム、二人でやってみない？昼に1時間くらい」条件：家でやる理由がある物（テレビにつなぐゲーム、テーブルに広げるボードゲーム、蔵書）。協力型は会話が増える。注意：スマホで外でもできる物は家である理由が弱い。長時間の拘束も壊れる。帰り：1ゲーム・1巻など単位で区切る。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "相手が興味を示した活動",
     "実際にその活動をする",
     "終わりの目安を先に言う"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "興味確認なしの披露",
     "活動は建前で意図は別",
     "終わった後の空白だけが残る"
    ]
   }
  ]
 },
 {
  "h": "料理・お茶——一緒に作る、短く寄る",
  "paras": [
   "料理とお茶は、家でやる理由が自然に立つ型だ。一緒に作る共同作業は手を動かす分、沈黙と距離の圧が下がる。お茶は短時間・低負担で区切れるのが強みだ。",
   "【料理を振る舞う／一緒に作る】言い方：「得意なパスタ、今度昼に作るから食べに来ない？夕方には駅まで送るよ。外ご飯でもいい」「餃子、一緒に包んでみない？」条件：買い出しから一緒だと家に入る前段が自然になる。苦手食材・アレルギー確認は必須。注意：一方的な披露、相手に片付けや世話役を期待する、酒を前提にする、は壊れる。帰り：買い出し→作る→食べる→片付け→解散の流れ自体が時間割になる。",
   "【お茶・コーヒーで短く寄る】言い方：「取り寄せたお菓子があるから、お茶しに来ない？30分くらいで。カフェでもいいよ」条件：短時間、昼間、共通の話題（豆の飲み比べ、好きな店の菓子）がある。注意：「コーヒー飲みに来ない？」の繰り返しは下心の定型句として読まれる。名目だけで長時間引き留める形も壊れる。帰り：1杯・30〜60分と区切り、おかわりで延ばさない。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "共同作業で手を動かす",
     "短時間で区切れる",
     "外の店も同格に提示する"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "酒を前提にする",
     "世話役を期待する",
     "おかわりで引き留める"
    ]
   }
  ]
 },
 {
  "h": "短い用事——近くの店・渡す物",
  "paras": [
   "短い用事の型は、滞在の範囲を小さく区切れるのが強みだ。ただし近くの店から寄る型は、安全系で最も警戒される型でもある。使い方を間違えると計画的連れ込みと読まれる。",
   "【近くの店・帰り道から寄る】言い方：「この辺、うちが近いんだけど、少し寄ってお茶してく？もちろん今日は帰っても大丈夫」条件：相手が既に前向きで、距離が本当に近く、時間も早く、寄る目的が具体的。提案は一度だけ。注意：最初から自分の家の近くをデート場所に指定して寄らせる流れは、注意例として名指しされる。初回・夜・酒の後は壊れる。帰り：寄る前に「今日はここで解散でも全然いい」と解散を先に成立させる。",
   "【忘れ物・渡す物・貸し借り】言い方：「預かってた本、家にあるから今度渡すね。駅で渡すのでも、送るのでもいいよ」条件：物が実在し、受け渡し方法を相手が選べる。玄関先・駅・郵送など、家に上がらない選択肢が同等にある。注意：プレゼントを家に置いて「取りに来て」と断りにくくする形は不採用。断りにくさの利用は壊れる。帰り：受け渡し完了＝解散を既定にする。上がるかどうかは別の提案として分ける。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "滞在の範囲が小さい",
     "受け渡し方法を相手が選べる",
     "解散を先に成立させる"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "家の近くに呼び寄せて寄らせる",
     "断りにくさを利用する",
     "初回・夜・酒の後"
    ]
   }
  ]
 },
 {
  "h": "率直に誘う——口実なしと布石",
  "paras": [
   "口実を作りすぎるより、率直な方が誠実に見える場合がある。希望があるなら希望として言い、答えを相手に委ねる。ただし率直さは順序の問題で、信頼の土台がない段階では単に唐突さとして受け取られる。",
   "【率直に誘う】言い方：「口実なしで言うと、うちでゆっくり話したい。土曜の昼、2時間くらい。まだ早ければ外で会おう」条件：既に信頼があり、外で会う回数を重ね、相手も好意を示している。「一緒にいたい」という気持ちと、何をして何時に終わるかの具体性は両立させる。注意：関係が浅い段階の「うち来る？」単体、深夜の率直さ、気持ちを理由に断る自由を奪う形は壊れる。帰り：率直な誘いほど、終わりの時刻と帰り方を具体的に言う。泊まりは別の提案として分ける。",
   "【いつか将来形の布石】言い方：「いつかうちにも遊びに来て」「いつかおうちで一緒に過ごしてみたいな」条件：即時の返答を求めず、希望だけを置く。相手が前向きなら相手から時期の話が出る。注意：「いつか」を繰り返して返答を迫ると圧力になる。相手が流したら、それが答えとして受ける。帰り：具体化する時に時刻と解散をセットで出す。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "信頼の土台がある",
     "希望を言って答えを委ねる",
     "終わりの時刻を具体的に言う"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "浅い段階での唐突さ",
     "気持ちで断る自由を奪う",
     "率直さを免罪符に粘る"
    ]
   }
  ]
 },
 {
  "h": "集団・ペット・昼の訪問——前段の形",
  "paras": [
   "二人きりが不安な段階では、家という場所自体に慣れる前段の形がある。集団、ペット、昼の短い訪問は、いずれも滞在の範囲と終わりが見えやすい。",
   "【友人を交えた集まり】言い方：「今度みんなで鍋しない？二人きりが緊張するなら、最初はその形で」条件：本当に複数人が来る。人数・参加者・場所・時間を事前に全部伝える。途中退出が自由。注意：集まりと聞いて行ったら二人きりだった、という嘘は最も壊れる。帰り：解散時刻を先に決め、帰りは各自・友人と一緒など複数経路を残す。",
   "【ペットに会わせる】言い方：「うちの猫、前に写真見て会いたいって言ってたよね。今度昼に会いに来る？アレルギー大丈夫？」条件：相手が動物好きで自分から会いたいと言った流れ。短時間で成立する。注意：ペットを餌にする形は見抜かれる。全員に同じ誘いを送る形は強い拒否。帰り：30〜60分で区切り、その後は外でお茶か解散する。",
   "【昼の短い訪問】言い方：「引っ越したから、昼に30分だけ見に来る？お茶出すよ」条件：昼間・短時間・目的が明確で、夜の誘いと混同されない。部屋の清潔さ、トイレ、座る場所の有無が安心感の判断材料になる。注意：昼の訪問を夜まで引き延ばすと壊れる。帰り：「30分」「昼ご飯まで」と区切り、区切りで自分から見送る。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "本当に複数人が来る",
     "昼間・短時間・目的が明確",
     "途中退出が自由"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "集団のふりで二人きり",
     "ペットを餌にする",
     "昼を夜まで引き延ばす"
    ]
   }
  ]
 },
 {
  "h": "相手の家へ行く——言い方",
  "paras": [
   "相手の家へ行く方も、同じ重さで考える。相手の家は相手のプライベート空間で、住所を知られること、片付けの負担、家族構成まで含めて相手が決める。希望と目的と断れる余白の3点セットが基本の型だ。",
   "【いつか行きたいと伝える】言い方：「いつかおうちにも遊びに行ってみたいな。難しかったら外で会うので全然いいよ」条件：「いつか」を付けると即時の圧が下がる。希望＋目的＋断れる余白をセットにする。注意：「今から行っていい？」の突然の訪問希望、住所を聞き出す、断られたのに理由を詰める、は壊れる。帰り：具体化したら帰る時刻を先に言う。",
   "【活動を理由に提案する】言い方：「家で一緒に映画観るのも楽しそう。都合のいい時があったら教えて」「前に話してた漫画、君の家にあるんだよね。いつか読みに行っていい？」条件：相手の家でやる理由がある活動で、相手が前に興味や話題を出した流れ。注意：相手の趣味の披露を一方的に求める形、長時間の拘束は壊れる。断りやすい形：「貸してくれるのでも、外で観るのでもいい」と代替を出す。",
   "【手伝い・用事で伺う】言い方：「棚の組み立て、手伝いに行くよ。昼のうちに終わらせて、ご飯は外でどう？」条件：用事が実在し、昼間・短時間で終わる。注意：用事を口実に長時間居座る、奥の部屋へ勝手に入る、は壊れる。帰り：用事が終わったら解散を既定にする。続きは別の提案として分ける。",
   "【誘われた時】言い方：「行くよ。何か持って行く物ある？何時くらいに帰ればいい？」条件：誘いを性的同意と決めつけて行かない。料理と会話だけの夜も普通にある。行く側も断れる。「今日は外にしよう」は失礼ではない。注意：誘われたことを期待の証明として扱うと、相手は二度と誘えなくなる。帰り：到着前に帰る目安を共有し、自分の帰りの手段を持つ。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "希望＋目的＋断れる余白",
     "相手が時期を決める",
     "帰る時刻を先に言う"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "突然の訪問希望",
     "住所を聞き出す",
     "誘いを同意と決めつける"
    ]
   }
  ]
 },
 {
  "h": "相手の家では相手の領域",
  "paras": [
   "相手の家では相手が主導権を持つ。案内を待つ、奥の部屋には入らない、冷蔵庫を勝手に開けない。住所や生活の情報を詮索しない。帰ってほしい合図が出たら、理由を聞かずに帰る。",
   "【案内を待つ】振る舞い：玄関で靴を脱ぎ、座る場所は相手の案内に従う。寝室など奥の部屋には入らない。台所や洗面所も、使う前に一言聞く。注意：家全体を見て回る、棚や冷蔵庫を開ける、は領域侵犯として残る。日本では特に重く読まれる。",
   "【詮索しない】振る舞い：住所を詳しく聞かない、家族構成や同居人を詮索しない、部屋の物から生活を詮索しない。見えた物への感想は、相手が話題にした範囲で。注意：住所を知ることは取り消せない個人情報の開示だ。その重さを軽く扱わない。",
   "【手土産と負担】振る舞い：手土産は軽い物が喜ばれやすい。重い贈り物で返礼の圧を作らない。片付けは手伝いを申し出て、断られたら従う。注意：もてなしを当然として受け取る、世話役を期待する、は壊れる。",
   "【帰る合図を尊重する】振る舞い：相手が疲れた、時計を見る、話が途切れる、帰りの話題を出す。そういう合図が出たら自分から区切る。「そろそろ帰るね。今日はありがとう」注意：帰ってほしい素振りに気づかないふりをして居座るのが、相手の家で最も壊れる形だ。帰り：玄関・駅までの見送りも相手の希望に合わせる。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "案内を待つ",
     "詮索しない",
     "合図が出たら自分から帰る"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "奥の部屋・冷蔵庫を勝手に見る",
     "居座る",
     "住所や生活を詮索する"
    ]
   }
  ]
 },
 {
  "h": "壊れる型——保証・終電・酒",
  "paras": [
   "調べた中で、女性側の声と安全系の資料が一致して警戒していた型を並べる。これらは手本ではなく、壊れる条件として読む。",
   "【何もしないから保証型】言い方：「何もしないから家に来て」「映画を見るだけだから大丈夫」判定：善意でも、言われた側は断りにくくなり、意図を先に言語化することで警戒が上がる。実際に何かしようとすれば嘘だったことになり、信頼が決定的に壊れる。直すなら否定形の保証をやめ、「昼に映画1本、夕方解散、外でもいい」と予定の具体性で伝える。",
   "【終電・天候・疲れ・休憩】言い方：終電がなくなった、寒いから温かいお茶、疲れたから休憩。判定：終電まで付き合わせて来ざるを得なくする形は「最初から狙っていた」と強く嫌われる。本当に天候や体調の問題がある場合も、タクシーや店で休む等の選択肢を全部出して相手が選んだかどうかが分かれ目だ。帰る手段の提示を、家への誘いより先に言う。",
   "【宅飲み・酒を中心に置く】言い方：家で飲もう、という誘い。判定：付き合う前の宅飲み提案は、体目的と警戒されやすい。度数の高い酒を勧める、21時以降開始、終電を意識させる時間設定は、判断力を奪う意図として読まれる。採用できる形は、食事が主で酒は任意、昼〜早い夜、解散時刻が決まっている、複数人、に限られる。飲まない選択を最初から正常な選択として置く。"
  ],
  "cards": [
   {
    "name": "うまくいく条件",
    "pts": [
     "予定の具体性で伝える",
     "帰る手段を先に提示する",
     "酒は任意で食事が主"
    ]
   },
   {
    "name": "壊れる条件",
    "pts": [
     "何もしない保証",
     "終電を逃させる設計",
     "酒で判断を鈍らせる"
    ]
   }
  ]
 },
 {
  "h": "結論——断られた時と帰り",
  "paras": [
   "口実の種類より、断った時の反応で人柄が判定される。あっさり外へ切り替える人はペースを尊重できる人として残り、不機嫌・説得・連絡減は「家が目的だった」と読まれる。誘いの言葉より、断られた後の態度の方が重い。",
   "【断られた時】言い方：「そっか、分かった。じゃあ外で会おう」理由を問い詰めない、同じ誘いを繰り返さない、態度を変えない。注意：「そのうちね」のような曖昧な返事は承諾ではない。まだ決めていない、として扱う。",
   "【帰りの見通し】段取り：終わりの時刻、帰り方、送るかどうかを、誘う時点で先に渡す。帰りたいと言われたら理由を追及せずすぐ帰す。駅までの送りやタクシー手配は提案までで、断られたら従う。注意：荷物とスマホが手元にあること、ドアを塞がれないことが、安心の具体条件として挙がる。",
   "【家デートの後】判断：家に行った後に外で会う提案がなくなり、毎回「うち来る？」だけになる展開は、関係が軽く扱われている感覚につながる。家デートの後も外のデートを混ぜることが、関係の格を保つ。部屋の清潔さと丁寧な扱いは判定材料だが、もてなしと好意は別に判定される。"
  ],
  "cards": [
   {
    "name": "結論の順番",
    "pts": [
     "活動を主語にする",
     "何をして何時に終わるかを先に出す",
     "断る自由を言葉にする",
     "断られたらあっさり外へ切り替える",
     "帰りたいと言われたらすぐ帰す"
    ]
   }
  ]
 }
];
function renderCharmHomeinvite(){
  bizFigStore = [];
  const items = CHARM_HOMEINVITE.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) + bizFigsHTML(sec.figs || []) }));
  let html = charmSubNavHTML('homeinvite', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'experienced\')">誘う前の構造の話<span class="charmxrefgo">「慣れてる人の構造」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v7.583 (2027-01-02 「全部書いたのを積むんじゃなくて、
   詳しいことは押したら表示するようにして」): item-style
   sections (paras headed 【name】 -- topic book, episodes,
   sexual-topic entries) render as a compact 3-column card
   grid, name only; the detail (切り出し/深め方/注意 etc.)
   opens in a bottom sheet (pull down / backdrop to close,
   no close button), so the list scroll position is untouched.
   Condition cards (sec.cards) join the same grid. Prose
   chapters keep their paragraphs: they are read in flow, one
   chapter at a time behind the chapter pills, and cutting
   them into cards would break the argument. */
let charmCardStore = [];
function charmCardDetailHTML(body){
  return charmRubyHTML(body)
    .replace(/(切り出し|深め方|注意|転機|言い方|反応|合意|その後|条件|失敗|入口|引き方|見分け方|深め|感覚へ)([：:])/g,
      '<br><strong>$1$2</strong>')
    .replace(/^<br>/, '');
}
function charmOpenCard(i){
  const c = charmCardStore[i];
  if(!c || typeof openSheet !== 'function') return;
  openSheet('<h3>' + esc(c.name) + '</h3>'
    + '<p class="bodytext bizp charmcarddetail">' + c.html + '</p>');
}
function charmCardGridHTML(cards){
  if(!cards.length) return '';
  return '<div class="charmcardgrid">' + cards.map(c=>{
    const i = charmCardStore.push(c) - 1;
    return '<button class="charmcard" onclick="charmOpenCard(' + i + ')"><span class="charmcardname">' + esc(c.name) + '</span></button>';
  }).join('') + '</div>';
}
function charmStaticSecHTML(sec){
  charmCardStore = [];
  let html = '<h3 class="subhead">' + esc(sec.h) + '</h3>';
  let pending = [];
  const flush = ()=>{ html += charmCardGridHTML(pending); pending = []; };
  (sec.paras || []).forEach(p=>{
    const m = String(p).match(/^【([^】]+)】([\s\S]*)$/);
    if(m) pending.push({ name: m[1], html: charmCardDetailHTML(m[2].trim()) });
    else { flush(); html += '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>'; }
  });
  flush();
  if(sec.cards && sec.cards.length){
    html += charmCardGridHTML(sec.cards.map(c=>({
      name: c.name,
      html: '<ul class="modelpts charmcardpts">' + c.pts.map(pt=> '<li>' + esc(pt) + '</li>').join('') + '</ul>'
    })));
  }
  (sec.tail || []).forEach(p=>{ html += '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>'; });
  return html;
}
const CHARM_DIGNITY = [
  { h:'威厳は「安くしない」こと', paras:[
    '「どこまで行っても自分を安くしない。自分の価値を下げない」——本人の原則で、威厳の芯はここにある。',
    '威厳は固くなることではない。笑うこと、笑わせることは威厳を壊さない。壊すのは媚びと安売りだ。好かれるために自分をいじる、想像上の気まずさに謝る、好意を買うためにへりくだる。そういう動きが、作家の輪郭を安くしていく。',
    '制作に向かう時の真剣な態度も、同じ総和の一要素として人の目に読まれる。ベーコンが「よっすー！こんちゃっす！」とは言わない、という本人の見立て（2026-11-17）は、態度の側の威厳の話だ。'
  ]},
  { h:'風格は評価の増幅器', paras:[
    '「俺は風格やオーラ、威厳がある人間にならなければならない。もしベーコンがナードボーイみたいな見た目してたら評価されなかったと思う」——本人の言葉（2026-11-27）。',
    '整理すると、風格は作品の代替にはならない。増幅する中身がなければ、増幅器は空回りする。ただし生前の受容の速度と規模は変える。同じ作品でも、誰の手から出てきたかで、読まれ方と届く範囲が変わる。',
    'ベーコンの場合、雄弁さそのものが評価装置の一部だった。シルヴェスターとの対談は1962年から断続的に行われ、1975年に『Interviews with Francis Bacon』として刊行された。彼はそこで、自分の作品の読み方を自分の言葉で世の中に置いた。人格が、作品の解釈の枠として働いた。',
    '逆の型もある。ゴッホのように、生前の風格や発信と無関係に、死後にだけ評価される道は実在する。ただしそれは、生きている間の勝負を自分から降りる道でもある。増幅器を持つかどうかは、本人が選べる側の話だ。'
  ]},
  { h:'神秘性は「見せる量と質」の設計', paras:[
    '神秘性は、隠すことそのものではない。何を、どれだけ、どの順番で見せるかを設計することだ。全部を説明すれば、作品の前に本人の解説が立ち、作品が喋る余地がなくなる。作品に喋らせるには、本人が一歩引く場面が要る。'
  ], cards:[
    { name:'出すもの', pts:['選んだ作品——量ではなく、選んだもの', '研がれた短い言葉——作品の読み方を置く一言', '姿を見せること自体——ただし頻度は絞る'] },
    { name:'出さないもの', pts:['制作の過程の全部と、迷いの実況', '値段や売れ行きへの一喜一憂', '説明しすぎる自作解説'] }
  ], tail:[
    'ウォーホールは沈黙の型だった。インタビューでは「Yes」「No」「分からない」とだけ答え、相手が自分の説を語り出すと「その通り」と返した。解釈は相手側に作らせ、自分は空白のままでいる。語らないこと自体が、彼の神秘性の材料になった。',
    'ピカソは、露出と供給の管理の型だった。作品を出す量と相手を自分で握り、値段を守り続けた。本人がピカソから学ぶ型として置いているのが、この供給管理だ。出す量を絞ることは、作品の値段だけでなく、作家本人の値段も守る。',
    '線引きははっきりしている。神秘性は「隠れて得をする」技術ではない。輪郭をぼかして媚びることの、ちょうど正反対にある。見せるものは厳しく選び、選んだものは堂々と出す。残りが神秘性として読まれる。'
  ]},
  { h:'神話は他人の口から育つ', paras:[
    '自分の神話は、自分では宣言できない。「すごい作家だ」と本人が口にした瞬間に、それは安くなる。神話は、他人の言葉が運ぶ時にだけ育つ。',
    'ベーコンの神話もそうだった。シルヴェスターの対談が彼の言葉と雄弁さを残し、周囲の人々の証言——酒場での姿、気前の良さ、制作をめぐる逸話——が「ベーコン」という人物像を大きくしていった。本人の側がしたのは、証言に値する振る舞いと、繰り返し語れる言葉を持ち続けることだ。',
    'だから設計できるのは、神話そのものではなく材料の側になる。一貫した振る舞い。引用できる短い言葉。そして何より、証言の裏付けになる作品。他人の口は、材料が揃った時にだけ動き出す。'
  ]}
];
function renderCharmDignity(){
  const items = CHARM_DIGNITY.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) }));
  let html = charmSubNavHTML('dignity', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'aura\')">オーラを稼ぐ——振る舞いの総和として読まれる側<span class="charmxrefgo">「オーラを稼ぐ」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
const CHARM_STATURE = [
  { h:'小物感は、小さい場面で読まれる', paras:[
    '「小物感の正体ってなんだろう」——本人の問い（2026-11-27）。答えの置き方はこうなる。小物感は、能力や肩書きからは読まれない。読まれるのは、小さい場面での振る舞いだ。'
  ], cards:[
    { name:'小物感が出る場面', pts:['小さい金額で慌てる、値切る、人前で揉める', '言い訳と、他人のせいが先に出る', '認められたい気持ちが前に出すぎる', '些細な無礼に即座に反応する', '実績より言葉の方が大きい', 'いつも急いでいる、時間に追われている'] },
    { name:'大物感が出る場面', pts:['小さい場面ほど、静かで気前がいい', '責任を自分の側に置く', '場面の大きさで態度が変わらない', '急がない。間を恐れない', '説明しすぎない', '沈黙に耐えられる'] }
  ]},
  { h:'正体——余裕のなさと、言動の落差', paras:[
    '核は2つある。1つは、余裕のなさが目に見えること。目先の損得で顔が動くこと自体が、小物感として読まれる。',
    'もう1つは落差だ。自分で言っている自分の像と、実際の振る舞いの間に隙間がある。その隙間が見えた瞬間、言葉の大きさの分だけ小さく見える。裏付けのない大きな言葉は、借金のようなものだ。',
    '逆に、小物感は「小さい失敗」では生まれない。失敗しても慌てず、言い訳せず、責任を自分の側に置く人間は、その場面でむしろ大きく見える。読まれているのは結果ではなく、結果への態度だ。'
  ]},
  { h:'大物感は、場面の大きさで変わらないこと', paras:[
    '大物感は逆向きの総和だ。相手が誰でも、金額が小さくても大きくても、振る舞いが変わらない。急がず、説明しすぎず、小さい場面で気前がいい。',
    '茂木哲也の型が実例になる（本人が共有した動画、2026-11-17）。若手の「今日中」という曖昧な納品を諭す時に、怒鳴らず、論点は一つに絞り、最後は「今日中って言った僕が悪いんです」と、曖昧な言い方をした自分の側にも責任を置いて締めた。自分に責任がある部分を認めるのは、自分を安くすることではない。立場を下げるのではなく、上げる動きだ。',
    '沈黙に耐えられることも同じ側にある。間を埋めようと喋り続ければ、言葉の値段は下がる。言わなくていい場面で言わないでいられることが、余裕として読まれる。'
  ]},
  { h:'肩書きとは無関係', paras:[
    '有名でも小物感の出る人はいるし、無名でも大物感のある人はいる。小物と大物は、地位の物差しではなく、振る舞いの物差しだ。',
    '「人前で貧乏くさいことや情けないことをしない」という本人の決め（2026-11-18）も、同じ線の上にある。小さい金額で人前に見える形で揉める、値段への不平を口に出す、無料のものに必死になる——そういう「小ささの広告」を、人前では出さない。',
    '風格が評価の増幅器なら、小物感は逆向きの増幅器だ。作品が読まれる前に、振る舞いの方が先に読まれてしまう。だからこれは愛嬌や人柄の話ではなく、作家の値段の話になる。'
  ]}
];
function renderCharmStature(){
  const items = CHARM_STATURE.map(sec=> ({ label: charmSecLabel(sec.h), full: sec.h, build: ()=> charmStaticSecHTML(sec) }));
  let html = charmSubNavHTML('stature', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'dignity\')">威厳と神秘——風格は評価の増幅器<span class="charmxrefgo">「威厳と神秘」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v5.82.41: キャラクター tab (his call, 2026-11-27: 「俺は自分を
   本気で作り込んでいかなければならない」). Theme: integrating the
   multiple role models into ONE core (土台) of his own; flexibility
   sits on top of the foundation. Text is his recorded words and
   the agreed readings in adult-sociality-material.md
   (「キャラクターを作り込む」2026-11-27 00:00, 「キャラクター性」
   23:33, ペコペコ 23:24, レノンの不真面目さ 23:50, plus the 麻生
   and しゃべくり007 case decompositions). Distinction kept:
   セルフプロデュース = appearance/manner/aura maintenance;
   キャラクター = designing and integrating the self-character. */
const CHARM_CHARACTER = [
  { h:'作り込むしかない', paras:[
    '「俺は自分を本気で作り込んでいかなければならない。真に理想的な人間になるには作り込まなければ」——本人の言葉（2026-11-27）。',
    '出発点の自己評価も本人から出ている。「俺は本当はつまらない」。やっていることが面白い時はあるかもしれないが、人間性として見ると一貫性がなく、キャラクター性がない——それが本人の診断だ（2026-11-26 23:33）。',
    '処方も本人が出した。土台（核）を先に作れば、臨機応変に対応できる。臨機応変は土台の代わりにはならない。土台の上に置くものだ。'
  ]},
  { h:'いま起きていること——モデルの喧嘩', paras:[
    '「今は俺の中のロールモデルが喧嘩して、本当の自分がどれなのか分からないんだ。だから状況によって言動や振る舞いが変わることもある」——本人の言葉（2026-11-27）。',
    '場面ごとに別のモデルが出てくる。接客では客にペコペコする（媚を売るつもりはないが、働いているとそうなる時がある）。普段は少しぶっきらぼう。一番嫌なのはその一貫性のなさで、振り幅が大きすぎて自己像と乖離し、辛くなる（2026-11-26 23:24）。',
    '真面目さも同じ根から出ている。間違いを犯さないように、嫌われないようにビビって真面目になっている。真面目さは性格ではなく、間違いと嫌われへの恐怖が作る鎧だ、という本人の自己分析（2026-11-26 23:50）。レノンのインタビューの不真面目さが好きなのは、その逆を自分がやっている自覚があるからだ。'
  ]},
  { h:'部品はもう揃っている', paras:[
    '堂々さ——ソルジャーボーイ。嫌われることを気にせず、自分のままで居続ける。彼が居酒屋で働くことになってもペコペコしないだろう、という本人の想像（2026-11-26 23:29）。',
    '余裕と危なさ——クリフ・ブース。余裕があって、ちょっと危ない香りがする。嘘の上手さも含めての生き上手（2026-11-26 23:29、23:33）。',
    '不真面目さ——ジョン・レノン。インタビューで見せる、場の前提を外して笑う態度（2026-11-26 23:50）。',
    '一貫性そのもの——麻生太郎モノマネのセリフが面白いのは、人物の性格から必然的に出てくる一言だからだ。「言いそう」と思われる状態が、キャラクターの一貫性そのもの（事例の分解、2026-11-17）。',
    '作る年月の側——しゃべくり007は台本なしが看板だが、出演者全員が何十年もかけて作ったキャラクターと鉄板の在庫を持ち込んでいる。キャラクターは生まれつきではなく、作って、持ち続けた年月の側にある（2026-11-17）。'
  ]}
];
function renderCharmCharacter(){
  const items2 = CHARM_CHARACTER.map(sec=> ({ label: charmSecLabel(sec.h), build: ()=> '<h3 class="subhead">' + esc(sec.h) + '</h3>' + sec.paras.map(p=> '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>').join('') }));
  let html = charmSubNavHTML('character', items2);
  html += '<button class="charmxref" onclick="setCharmTab(\'selfproduce\')">セルフプロデュース——見た目・振る舞い・オーラの手入れ<span class="charmxrefgo">「セルフプロデュース」タブで読む ›</span></button>';
  return { html, wiring: [] };
}
/* v5.82.41: 変えられない資本 tab (his call, 2026-11-27). An
   inventory of unchangeable initial capital and how to carry it —
   NOT a consolation page. His items: 身長 167〜168cm (the "あと
   10cm" regret), 顔立ち, 生まれ育ち (raised with the screws
   tightened). Each is paired with the shelf men's own unchangeable
   capital that did not stop their charm （デュークのハゲ, レノンの
   173cm, ハル・ジョーダンの不器用さ）. Teeth are EXCLUDED: his
   framing is 身長＝閉じた後悔 / 歯＝開いた後悔 (fixable from now).
   Sources: adult-sociality-material.md 23:24/23:29/23:33/23:35/
   23:55 passages + the 棚 commentary. */
const CHARM_CAPITAL = [
  { h:'身長', paras:[
    '167〜168cm。「あと10cm高ければ」が本人の後悔で、人生の後悔2つのうちの1つ（2026-11-26 23:35）。',
    '22歳では自然には伸びない。残る手段は骨延長術だけで、現実的ではない。つまりこれは閉じた後悔——今後の行動では変わらない側の在庫だ。',
    'ロールモデルの棚について、本人は「みんな背が高い」と観察した（175以上、という本人の見立て、2026-11-26 23:29）。ただしレノンは173cmで、その身長が「伝説を刻んだ」ことの条件にはなっていない。棚の中にも、背の高さと魅力が直結していない実例がある。'
  ]},
  { h:'顔立ち', paras:[
    '笑顔が少し可愛らしく、バイト先の年配の客に「可愛い」と言われる。超嫌ではないが「漢って感じはしない」——本人の受け取り方（2026-11-26 23:24）。',
    '対の例はラウル・デューク。ハゲているのに全て魅力的で、ファッションも喋りも最高で、「俺もああなりたい」と本人は言った（棚の解説）。欠けた側の特徴が、そのまま署名になっている。'
  ]},
  { h:'生まれ育ち', paras:[
    '「俺は頭のネジを硬くして育てられてしまった。どこか社交的な場に行ってぶっ壊れて場慣れ、社交慣れする必要がある」——本人の言葉（2026-11-26 23:55）。ネジの硬さは生まれつきではなく、育ちで締まった、という本人の見立てだ。',
    '育ち自体は変えられない。ただし処方箋は本人から出ている。変えられないのは過去で、これから足していく場の数は、変えられる側にある。',
    'ハル・ジョーダンの不器用さも同じ置き方だ。「それぞれ魅力と欠点があるから素晴らしい」と本人は棚の男たちについて言った（2026-11-26 23:33）。欠点は消す対象としてではなく、キャラクターの部品として置かれている。'
  ]},
  { h:'物差しの置き方', paras:[
    '変えられないものを、物差しの中心に置かない。このタブは慰めのページではなく、棚卸しのページだ。何が固定で、何が動くかを分けておくためのもの。',
    '歯はここに入れない。歯は今からでも手を打てる「開いた後悔」で、身長とは別の棚にある（本人の区別、2026-11-26 23:35）。'
  ]}
];
function renderCharmCapital(){
  const items = CHARM_CAPITAL.map(sec=> ({ label: charmSecLabel(sec.h), build: ()=> '<h3 class="subhead">' + esc(sec.h) + '</h3>' + sec.paras.map(p=> '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>').join('') }));
  return { html: charmSubNavHTML('capital', items), wiring: [] };
}
/* v5.82.42: ウィット tab (his call, 2026-11-27: 「ウィット」).
   Role split: ユーモア tab = the collection of actual lines;
   ウィット = the MECHANISM — why such lines come out of people,
   decomposed, plus a stock shelf he can actually use. Sources:
   ~/workspace/social-labo/humour-research.md (benign-violation
   theory as the core, the classical three theories as components,
   the §5 type index, the training research) and the types
   decomposed in Social Labo (adult-sociality-material.md).
   The 45 decomposed quotes themselves live in the ユーモア tab's
   collection (CHARM_QUOTES); here only their mechanism notes
   live, keyed by type — no quote is duplicated. */
const CHARM_WIT_TYPES = [
  { n:'前提の反転', d:'質問や批判の枠組みを受け取らず、肯定と否定を入れ替える', ex:'レノン「僕らは狂った連中が好きなんだ」／ベーコン「破壊的な批判こそ最も役に立つ」' },
  { n:'鏡返し', d:'攻撃の文法をそのまま相手に返す', ex:'ポール「デトロイトを追い出せキャンペーンを始めるよ」／チャーチルの「明日は醒める」' },
  { n:'分類のずらし', d:'カテゴリーを一段ずらして、質問そのものを無効化する', ex:'ハリスン「英語じゃない。リバプール訛りだよ」／アリの「世界王者は美しくあるべきだ」' },
  { n:'過剰な承認', d:'疑いを否定せず、認めすぎることで追及を空転させる', ex:'かつらの下は禿げているのでは、への「全員だよ」「僕は禿げてる」' },
  { n:'桁・尺度の崩壊', d:'金額や評価軸のスケールを意図的に壊す', ex:'レノン「半クラウンくらいかな」／アリ「薬まで病気にする」' },
  { n:'最後の一文の反転', d:'褒め言葉や教訓の形式で始めて、結論で裏切る', ex:'グルーチョの書評／トウェイン「激しく怒ったら、罵れ」' },
  { n:'定義の奪取', d:'言葉を再定義して、相手の世界観を要約・無効化する', ex:'ワイルド「値段を知っていて価値を知らない男」／アリ「沈黙は金だ」の本音接続' },
  { n:'自己演出の誇張', d:'自分を大きく言う。韻や様式が「芸」として成立させる', ex:'アリ「蝶のように舞い、蜂のように刺す」／ダリ「私自身がドラッグだ」' },
  { n:'乾いた平熱', d:'重い・暗い内容を、感情を乗せず短く置く', ex:'ハリスンのウィルベリーズの一言／ベーコンの犬の糞／たけし「ない奴はないもん」' },
  { n:'パラドックス', d:'矛盾する2文を同時に成立させる', ex:'ワイルド「誘惑以外のすべてに抵抗できる」／コクトー「常に真実を語る嘘」' },
  { n:'音のずらし', d:'既知の諺や語の音を一音ずらして、意味を跳ばせる', ex:'パーカー「古いドグマに新しい芸は教えられない」' },
  { n:'良性違反の同居', d:'格上や権威への違反を、丁寧な形式や場の了解で包む', ex:'レノン「宝石をカチャカチャ鳴らしていただければ」／コクトーのルーヴル' },
  { n:'主語の移動', d:'決断や責任の主語を移して、重みを作る', ex:'たけし「引退はお客が決めること」' },
  { n:'本音の接続', d:'立派な格言や建前に、本音の理由を接続して笑いに変える', ex:'レノン「ダメ。まず金が必要だ」' }
];
const CHARM_WIT_CONDITIONS = [
  { n:'在庫と準備', d:'即興の8割は準備。ビートルズの記者会見の返しは、何百回も同じ質問を受けて磨かれた定番の変奏だった。しゃべくり007の「台本なし」も、全員が何十年分のキャラクターと鉄板の在庫を持ち込んでいる' },
  { n:'検閲を通さない', d:'スパイク（『ノッティングヒルの恋人』）の型。思ったことが発話前の検閲に引っかからず、そのままの形で出る。違反成分が削られないから切れ味になる' },
  { n:'場面を一歩外から見る', d:'レノンの型。自分が場の中にいながら、場そのものを眺める位置をもう一つ持っている。記者会見を「演奏する場」として扱い直す動きがそれ' },
  { n:'キャラクターとの一致', d:'麻生太郎モノマネのセリフが面白いのは、人物の性格から必然的に出てくる一言だからだ。「言いそう」と思われる一貫性が、そのまま笑いの源になる' },
  { n:'余裕', d:'ハリスンの型。刺されて重傷を負った直後でも、自分のバンド名で乾いた一言が置ける。失うものへの恐れが小さいほど、違反の許容量は大きくなる' }
];
function witSecMechanism(){
  let h = '<h3 class="subhead">仕組み——違反と安全の同時成立</h3>';
  h += '<div class="witfig">'
    + '<div class="witfigrow"><span class="witbox">規範への違反</span><span class="witop">×</span><span class="witbox">安全だと分かる</span><span class="witop">→</span><span class="witbox hot">笑い</span></div>'
    + '<div class="witfigcap">違反だけでは不快・攻撃になる。安全だけでは退屈。同時に成立した時だけ笑いになる（良性違反理論／マグロー＆ウォーレン）。古典の3理論——不一致（期待のズレが解ける）、優越（他者の弱みへの突然の栄光感）、解放（抑圧された緊張の放出）——は、この現象の別々の側面を説明する部品として残る。</div></div>';
  h += '<p class="bodytext bizp">面白い発言は才能の発火ではない。在庫 × 検閲を緩める余裕 × 置く位置（タイミング）、の積として観察される。笑いは発話の文法的な切れ目に置かれる「句読点」のように機能するので、内容より先に置く位置の技術がある（プロヴァインの自然観察）。</p>';
  h += '<p class="bodytext bizp">検閲が機知を殺す理由もここから分かる。面白い発言は違反を含む。場を壊すこと、嫌われることを恐れる状態では、発話前の検閲が違反成分を全部削ってしまい、残るのは安全で退屈な発言になる。逆に、地位が安定している者、失うものの少ない者は違反の許容量が大きく、機知が自由になる。</p>';
  return h;
}
function witSecConditions(){
  let h = '<h3 class="subhead">生む側の条件</h3>';
  h += CHARM_WIT_CONDITIONS.map(c=> '<div class="witcard"><div class="witname">' + esc(c.n) + '</div><div class="witline">' + esc(c.d) + '</div></div>').join('');
  return h;
}
function witSecTypes(){
  let h = '<h3 class="subhead">型——分解の索引</h3>';
  h += CHARM_WIT_TYPES.map(t=> '<div class="witcard"><div class="witname">' + esc(t.n) + '</div><div class="witline">' + esc(t.d) + '</div><div class="witex">例：' + esc(t.ex) + '</div></div>').join('');
  h += '<button class="charmxref" onclick="setCharmTab(\'humor\')">話術の動画はユーモアタブで見る<span class="charmxrefgo">「ユーモア」タブへ ›</span></button>';
  return h;
}
function witSecBot(){
  let h = '<h3 class="subhead">俺のユーモアbot——使える在庫の棚</h3>';
  h += '<p class="bodytext bizp">発想は逆だ。即興で生むのではなく、日常の場面ごとに「置ける一言」を先に用意しておく。場面は予測できる——感想に困る時、予定を断る時、知らないことを聞かれた時、場が重くなった時。予測できる場面には、短い定型を先に仕込める。</p>';
  h += '<p class="bodytext bizp">在庫の作り方。心が動いた一言を記録して、型に分解すること（このタブの「型」がその分解表）。言えなかった場面では「あの時なんて言えばよかったか」を後から作ること。ベーコンはアイスキュロス、ニーチェ、エリオットを読み込んでいた——語彙の在庫は入力から来る。</p>';
  h += '<p class="bodytext bizp">訓練の研究の答えは「ある程度は学習可能」。ユーモア訓練の統制実験でも、8週間の習慣プログラムでも、改善したのは才能ではなく「日常の中のユーモアに気づく注意」と「言葉を産出する習慣」の側だった。才能の有無ではなく、注意と産出の習慣を作る方向に効果がある。</p>';
  return h;
}
const CHARM_DIAG_Q = ["よく笑う方だ。", "困難があっても諦めずに挑戦する。", "普段と違う道や方法を選ぶことがある。", "寂しさや虚しさを感じることが多い。", "ストレスの多い状況でも対処できる。", "義務や責任を重く感じて逃げたくなる。", "親切にされると何か裏があるのではないかと考える。", "人前でも恥ずかしがらずに振る舞える。", "音楽を聴いて鳥肌が立つことがある。", "高い目標を立てて努力する。", "抽象的な話題になると聞く気をなくす。", "スリルのある体験に惹かれる。", "昔からのやり方を守ることが何より大切だ。", "先延ばしせずに物事に取りかかる。", "決断が必要な場面では率先して決める。", "のんびり何もしない時間が必要だ。", "決断する前に情報を集めて検討する。", "日常の中で楽しみを見つけられる。", "人は自分を利用しようとしていると疑いやすい。", "対立しそうになると譲れる部分を探す。", "頭の中で物語を作るのが好きだ。", "誰かとずっと一緒にいるのは窮屈だ。", "自分の時間を割いてでも周りの人を助ける。", "新しい趣味や活動にすぐ挑戦したくなる。", "友人との集まりには積極的に顔を出す。", "思い通りにならないと不機嫌になる。", "やる気が出るまでなかなか始められない。", "なぜそうなるのか理由を深く知りたくなる。", "行動する前にじっくり考える。", "気に障ることを言われても流せる。", "言いにくいことは曖昧な表現でごまかしがちだ。", "よく考えずに発言して後悔することがある。", "人と深く親しくなるのは苦手だ。", "知らない言葉や概念を調べるのが好きだ。", "楽な誘惑に流されてしまうことが多い。", "刺激よりも穏やかな日常を好む。", "周りの人は約束を守るものだと信じている。", "人の言うことをそのまま信じるのは危ないと思う。", "話し合いでは目立たない位置にいる。", "やる気が出ずに一日が過ぎてしまうことがある。", "初めて食べる料理を試すことに抵抗がない。", "ルールや慣習は状況に応じて変わってよいと思う。", "自分の意見は大抵の人より正しいと思う。", "ほとんどの人は善意で行動していると思う。", "難しい目標は最初から避ける。", "始めたことを途中で投げ出しがちだ。", "先のことを考えると落ち着かなくなる。", "自分の実績はもっと評価されてよいと感じる。", "うまくいくかどうかを何度も心配してしまう。", "物事を効率よく進めることができる。", "責任のある役割は避けたいと思う。", "相手が傷つく言い方は避けるようにしている。", "頭の中で映像を思い浮かべるのが苦手だ。", "厳しい言葉で言った方が相手のためになると思う。", "思いついたことをすぐ実行してしまう。", "追い込まれても自分のペースを保てる。", "小さな出来事でも心が大きく揺れることがある。", "些細なことで不安になりやすい。", "世代や文化の違う人の考え方に興味がある。", "欲しいものがあっても我慢できる。", "自分と違う意見にも耳を傾けられる。", "スケジュール帳やリストを使って予定を管理する。", "人に笑われているのではないかと不安になる。", "芸術作品を見ても特に感動することは少ない。", "弱い立場の人の事情に心が向く。", "予定外の出来事が起きると強く戸惑う。", "決断は他の人に委ねる方が安心だ。", "身の回りをきれいに保つよう心がけている。", "行ったことのない場所へ出かけるのが好きだ。", "感情的になることはめったにない。", "退屈な状態が続くのが苦手だ。", "納得できない指示には従いたくない気持ちが強い。", "周りと歩調を合わせて物事を進めるのが得意だ。", "人との距離はある程度保ちたい。", "常識だと思っていたことを見直すことがある。", "自分の失敗を素直に認めることができる。", "感情を表に出すのは控えめな方だ。", "初対面の人でもまずは信用して接する。", "注目を集める立場はあまり好まない。", "難しい課題でも自分なら対処できると思う。", "行動する前に長く考える方だ。", "自分に得がない頼み事は避けたいと思う。", "めったにイライラしない。", "怒りを感じてもすぐに収まる。", "相手に温かい気持ちを素直に表す。", "相手によって言うことを変えることは少ない。", "何もないところから新しいアイデアを思い浮かべるのが得意だ。", "テキパキと動き回るのが好きだ。", "成功しても周りのおかげだと考える。", "空想にふけって時間を過ごすことがある。", "衝動に任せて行動してしまうことがある。", "都合が悪くなると約束を断ることがある。", "新しい知識を覚えるのは面倒だと感じる。", "成功するために粘り強く取り組む。", "少人数で静かに過ごす方が好きだ。", "困ったことが重なると一人では抱えきれないと感じる。", "変化の多い生活の方が楽しい。", "小さな異変にもすぐに不安を感じる。", "めったに不安を感じない。", "高い目標を立てることはあまりない。", "新しい考え方を受け入れるには強い抵抗がある。", "腹が立ったときは相手にきつく言い返してしまう。", "ハラハラする場面は苦手だ。", "誘惑があってもやるべきことを優先できる。", "知り合いに大切な頼み事を安心して任せられる。", "困っている人がいると放っておけない。", "先のことが分からなくても平気でいられる。", "気分が盛り上がることはあまりない。", "思ったことはごまかさずに正直に伝える。", "現実にないことを考えるのは時間の無駄だと感じる。", "面白いことを見つけるのが得意だ。", "気持ちよりも事実だけを見て判断する。", "腹が立っても冷静に対処できる。", "リスクがあっても面白そうならやってみる。", "ルールや決まりをきちんと守る。", "休日は誰かと過ごすことが多い。", "建物や物のデザインの良し悪しにすぐ気づく。", "自分は要領が悪い方だと思う。", "人の気持ちを思いやる方だ。", "じっとしているより動いている方が落ち着く。", "おいしそうなものを見るとつい食べ過ぎてしまう。", "意見を求められなくても自分の考えを言う。", "ありえない場面を想像して楽しむことがある。", "一度決めた考えを変えるのは負けた気がする。", "努力を続けることが苦手だ。", "準備不足で失敗することが多い。", "人混みの中にいるのは疲れる。", "その場の欲求に負けてしまうことが多い。", "自分のことを前向きに捉えられる。", "考えなしに行動してしまうことがある。", "人より優れた成果を目指す。", "怒りを抑えるのが難しいと感じる。", "自分の言動を後からくよくよ考えない。", "気分が落ち込むことがよくある。", "物事を段取りよく進めるのが苦手だ。", "やり方を変えるくらいなら今のままがいい。", "意見が対立すると自分の主張を通したくなる。", "自分の言動がどう見えたか後で気になる。", "多少のトラブルでは動揺しない。", "新しいことに挑戦するとワクワクする。", "嬉しいときも悲しいときも感情が豊かに動く。", "人前で自分の得意なことを披露するのが好きだ。", "リスクを考えずに決めてしまうことがある。", "大勢の人と一緒にいるのが楽しい。", "自分の欲求をコントロールできる方だ。", "新しい作業でも要領をつかむのが早い。", "プレッシャーを感じると頭が真っ白になる。", "追い詰められるとパニックに近い状態になる。", "読書や勉強に興味が湧きにくい。", "初対面の人にはよそよそしくしてしまう。", "物語の続きを自分で考えることはほとんどない。", "生活のリズムが変わることを楽しめる。", "ほどほどの成果で満足してしまう。", "整理整頓は後回しにしがちだ。", "悲しい話を聞くと自分のことのように感じる。", "周りに合わせるより自分のやり方を優先する。", "緊張する場面では本来の力が出せない。", "衝動的な決断は避けるようにしている。", "人の評価が気になって仕方ない。", "リスクを考えてから物事を決める。", "日常の小さなことでも喜びを感じる。", "新しいことを始める前に長くためらってしまう。", "目標達成のために計画的に努力を続ける。", "注目される場面でも落ち着いていられる。", "危険を伴う活動には参加したくない。", "自分は平均より能力が高い方だと思う。", "幅広い分野の本や記事を読む。", "困っている人を見ても関わらない方が楽だと感じる。", "つい物事を先延ばしにしてしまう。", "想像力を働かせる場面では退屈してしまう。", "安全で予測できることの方が安心だ。", "都合の悪いことでも隠さずに話す。", "衝動買いをしてしまうことが多い。", "笑うことは少ない方だ。", "ストレスがかかるとどうしていいか分からなくなる。", "人前で失敗することを強く恐れる。", "物をどこに置いたか分からなくなることがある。", "決めたことは最後までやり通す。", "成果よりも楽な方法を選ぶことが多い。", "知らない場所へ行くのは不安が大きい。", "一度言い合いになるとなかなか引くことができない。", "誰かを信用する前に長い時間をかけて確かめる。", "忙しくても頼まれ事を引き受けることが多い。", "何をしても楽しく感じられない日がある。", "本心を隠して相手に合わせた発言をすることが多い。", "プレッシャーがかかっても冷静でいられる。", "詩や小説の言葉の美しさに感動することがある。", "決められた役割分担には素直に従う。", "気分が乗らなくても作業を始められる。", "難しいことを任されると自信がなくなる。", "自分より優れた人はたくさんいると思う。", "自分の意見は言わずに様子を見ることが多い。", "人の感情の変化にはあまり気づかない。", "人を引っ張っていく役割を引き受ける。", "新しい知り合いにはなかなか心を開けない。", "欲しいと思うと我慢できずに買ってしまう。", "冒険するより慣れたことを選ぶ。", "仕組みや理由より結論だけわかれば十分だ。", "絵画や写真をじっくり眺めることはほとんどない。", "予定が詰まっていると充実感がある。", "人の手伝いより自分の用事を常に優先する。", "書類やデータを分類して保管する。", "忙しい日々はできるだけ避けたい。", "人の言葉の裏を疑わずに受け取れる。", "楽しい場面でも冷静でいることが多い。", "人の悩みにはあまり共感できない。", "誘惑に流されずに済むことが多い。", "誰かのために自分の予定を変えるのは負担に感じる。", "自分が今どんな気持ちかよくわからないことが多い。", "何をやってもうまくいかない気がする。", "意見が対立したら相手が間違っていると思うことが多い。", "決めた習慣が長続きしない。", "したい気持ちがあっても冷静に判断できる。", "相手の気持ちより物事の正しさを優先する。", "喜びを大きく表すことはない。", "落とし物を見つけたら届け出ようとする。", "人に対して寛容でいられることが多い。", "賑やかな集まりに参加するのが好きだ。", "人の言動にカッとなりやすい。", "相手の機嫌を取るために思ってもいない褒め方をする。", "頼みを断るときは理由をはっきり伝える。", "不安になっても気持ちを切り替えられる。", "その場を収めるためなら本意でないことも言う。", "落ち込んでも立ち直りが早い。", "感動して涙が出ることはほとんどない。", "小さなことで腹が立ってしまう。", "ゆったりしたペースで過ごすのが好きだ。", "他人の表情から気持ちを読み取るのが得意だ。", "夢で見た光景をよく思い返す。", "頼まれた仕事をそつなくこなせる。", "自分の能力に自信を持っている。", "予定は少なめに入れる方が楽だ。", "言葉を選んでから発言する。", "人との約束の時間を守る。", "物の置き場所を決めて管理している。", "自分と違う価値観の人とは距離を置きたい。", "困難な場面でも落ち着いて考えられる。", "意見が合わないときでも穏やかに話し合いたい。", "美しい景色を見ると心が動かされる。", "物事を淡々と受け止める方だ。", "用事はまとめて効率よく片付ける。", "言い争いになる前に自分の態度を改められる。", "楽しいことがあると気分が高まる。", "褒められると少し照れてしまう。", "空想よりも目の前の事実だけに集中したい。", "大変な時でも必要な行動を取れる。", "映画を見て登場人物の感情に深く共感する。", "人の上に立つ役割は避けたい。", "難しい問題について考えるのが楽しい。", "親しい人にはよく声をかける。", "衝動を感じても行動を抑えられる。", "明るい気分で過ごすことが多い。", "約束は必ず守るようにしている。", "いつも同じ店や同じ場所ばかり利用する。", "自分の成果を大げさに自慢することはない。", "自分の知らない分野には関わろうとしない。", "大人数の集まりは避けがちだ。", "考え方が変わることを悪いことだと思わない。", "会議や話し合いでは発言が多い方だ。", "初対面の人にも親しみを込めて接する。", "誰かが落ち込んでいると声をかけたくなる。", "部屋や机の上を整頓しておく。", "他人の評価をあまり気にしない。", "人に親切にしても報われないことが多いと思う。", "注目されると恥ずかしくて緊張する。", "必要なものを探すのに時間がかかることが多い。", "誰に対しても淡々と接する方だ。", "得をするために話を少し盛ることがある。", "ルールは状況によって破ってもよいと思う。", "気分は安定して明るい方だ。", "人との心の距離が近づくと嬉しくなる。", "心配なことがあってもすぐに落ち着ける。", "物の見た目より実用性だけを重視する。", "充実感を感じる日が多い。", "やめたい習慣をなかなかやめられない。", "心配事が頭から離れないことがある。", "グループでは自分が話を進めることが多い。", "自分には価値がないと感じることがある。", "特別扱いされると嬉しく感じる。", "他人の気持ちの変化に気づきにくい。", "色や形の組み合わせにこだわりがある。", "予定をメモせず頭の中だけで覚えている。", "イライラすることが多い。", "自分の気持ちの変化にすぐ気づく。", "習慣を決めたら続けられる。", "正しいと思うことを貫く。", "音楽は背景として流す程度にしか聴かない。", "感情的な話を聞くのは面倒だと感じる。", "任された役割は最後まで果たす。", "議論を通じて自分の考えを深めるのが好きだ。", "一人でいる時間が長くても平気だ。", "人と打ち解けるのが早い方だ。", "見返りがなくても人の手伝いをする。", "グループでは他の人に主導権を任せる。", "約束を破ってもあまり気にならない。", "部屋が散らかっていることが多い。", "失敗しても人の目は気にならない。", "一日を活動的に過ごすことが多い。", "人が多い場所にいると活気が出る。", "美しいものとそうでないものの違いがよくわからない。"];
/* v5.82.48: 診断 — the 300 questions above are text only; the
   scoring key is NOT in this app (it would bias the answers).
   Scoring happens on Muse's side from the string he sends. */
const DIAG_OPTS = [[5,'よく当てはまる'],[4,'当てはまる'],[3,'どちらでもない'],[2,'あまり当てはまらない'],[1,'全く当てはまらない']];
const LS_DIAG = 'zukan.diag300';
function diagLoad(){
  try{ const a = JSON.parse(localStorage.getItem(LS_DIAG) || 'null'); if(Array.isArray(a) && a.length === 300) return a.map(v=> (v >= 1 && v <= 5)? v: 0); }catch(e){}
  return new Array(300).fill(0);
}
function diagSave(a){ try{ localStorage.setItem(LS_DIAG, JSON.stringify(a)); }catch(e){} }
function diagCount(a){ return a.reduce((n, v)=> n + (v? 1: 0), 0); }
function diagProgressUpdate(a){
  const n = diagCount(a);
  const t = document.getElementById('diagprogtxt'); if(t) t.textContent = '回答済み ' + n + ' / 300';
  const b = document.getElementById('diagprogfill'); if(b) b.style.width = (n / 3) + '%';
  const r = document.getElementById('diagremain'); if(r) r.textContent = (n === 300)? '全部答え終わりました': 'あと ' + (300 - n) + ' 問';
}
function diagAnswer(i, v){
  const a = diagLoad(); a[i] = v; diagSave(a);
  const q = document.getElementById('diagq' + (i + 1));
  if(q){ q.querySelectorAll('.diagopt').forEach(b=> b.classList.toggle('on', +b.dataset.v === v)); q.classList.remove('diagflash'); }
  diagProgressUpdate(a);
}
function diagSubmit(){
  const a = diagLoad();
  const msg = document.getElementById('diagmsg');
  const first = a.indexOf(0);
  if(first >= 0){
    if(msg) msg.textContent = 'あと ' + (300 - diagCount(a)) + ' 問残っています。最初の未回答（' + (first + 1) + '問目）へ移動します。';
    const el = document.getElementById('diagq' + (first + 1));
    if(el){ el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.classList.remove('diagflash'); void el.offsetWidth; el.classList.add('diagflash'); }
    return;
  }
  const str = a.join('');
  const done = t => { if(msg) msg.textContent = t; };
  if(navigator.share){
    navigator.share({ text: str }).then(()=> done('回答を送信しました')).catch(e=>{ if(e && e.name === 'AbortError') return; diagCopy(str, done); });
  } else diagCopy(str, done);
}
function diagCopy(str, done){
  const ok = ()=> done('回答をコピーしました。Muse に貼って送ってください');
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(str).then(ok).catch(()=> diagShowStr(str, done));
  else diagShowStr(str, done);
}
function diagShowStr(str, done){
  const box = document.getElementById('diagstrbox');
  if(box){ box.style.display = 'block'; box.value = str; box.focus(); box.select(); }
  done('下の欄の数字を長押しでコピーして、Muse に送ってください');
}
/* v5.82.59: 緊張 tab (his call, 2026-11-27: 「緊張について調べて
   きて、人間的魅力のところについて。俺は今このタイミングで克服
   しなきゃならない課題だ」). His framing going in: 緊張は長年の
   敵; the failure pattern he identified himself is not lost
   ability but doing いつもと違うこと under tension; the
   reappraisal 「緊張してる→興奮してる」 he adopted the same day
   is section 2. Sources, each checked against the paper itself:
   Brooks 2014 (J Exp Psychol Gen 143:1144–1158) — reappraising
   anxiety as excitement beat trying to calm down (speech 167s vs
   132s, higher ratings for persuasiveness/confidence/competence/
   persistence; arousal stayed high in both groups); Crum,
   Salovey & Achor 2013 (J Pers Soc Psychol 104:716–733) —
   stress-is-enhancing mindset: moderate cortisol response and a
   stronger desire for feedback; Kross et al. 2014 (J Pers Soc
   Psychol 106:304–324) — distanced self-talk (own name / non-
   first-person pronouns) raised objective raters' scores and cut
   distress and post-event rumination; Balban et al. 2023 (Cell
   Rep Med 4:100895) — daily 5-minute cyclic sighing beat
   mindfulness meditation on positive-affect gains and respiratory
   -rate reduction over one month; Ramirez & Beilock 2011
   (Science 331:211–213) — 10 minutes writing about one's worries
   before the test lifted scores, most clearly for the highly
   test-anxious; Phelps, Beijing 2008, 200m butterfly final —
   goggles flooded, he swam by rehearsed stroke count to a world
   record, after a coach who deliberately disrupted practice and
   years of visualising the failure cases too. The exam-day flow
   folds in his own November method （恐怖と事実を分ける／受け皿を
   先に決めておく）. */
function nrvMemo(lines){
  return '<div class="nrvmemo"><div class="nrvmt">実践メモ</div>' + lines.map(l=> '<div class="nrvml">' + l + '</div>').join('') + '</div>';
}
function nerveSecBody(){
  let h = '<h3 class="subhead">正体——バクバクは故障じゃない</h3>';
  h += '<p class="bodytext bizp">緊張した時の体の変化——心拍が上がる、手が冷える、呼吸が浅くなる——は、闘争・逃走反応と呼ばれる、体に最初から入っている緊急プログラムだ。血流を筋肉に優先して回し、エネルギー源を血の中に放出する。「今から本気で動く」ための準備であって、故障ではない。バクバクは、エンジンがかかった音だ。</p>';
  h += '<p class="bodytext bizp">厄介なのは、その一段上だ。緊張そのものより、「緊張している自分」に気づいてまずいと思う第二の緊張が乗る。「やばい、緊張してる」→「このままでは失敗する」→さらにバクバクする。緊張が敵に見える正体は、この二重構造の方だ。</p>';
  h += '<div class="nrvfig"><svg viewBox="0 0 340 196" role="img" aria-label="緊張の二重構造の図">'
    + '<rect x="15" y="12" width="140" height="36" rx="8" style="fill:var(--bg);stroke:var(--line)"/>'
    + '<rect x="185" y="12" width="140" height="36" rx="8" style="fill:var(--bg);stroke:var(--line)"/>'
    + '<rect x="185" y="78" width="140" height="36" rx="8" style="fill:var(--bg);stroke:var(--line)"/>'
    + '<rect x="15" y="78" width="140" height="36" rx="8" style="fill:var(--bg);stroke:var(--line)"/>'
    + '<line x1="157" y1="30" x2="173" y2="30" style="stroke:var(--muted)"/><polygon points="183,30 174,25.5 174,34.5" style="fill:var(--muted)"/>'
    + '<line x1="255" y1="50" x2="255" y2="66" style="stroke:var(--muted)"/><polygon points="255,76 250.5,67 259.5,67" style="fill:var(--muted)"/>'
    + '<line x1="183" y1="96" x2="167" y2="96" style="stroke:var(--muted)"/><polygon points="157,96 166,91.5 166,100.5" style="fill:var(--muted)"/>'
    + '<line x1="85" y1="76" x2="85" y2="60" style="stroke:var(--muted)"/><polygon points="85,50 80.5,59 89.5,59" style="fill:var(--muted)"/>'
    + '<text x="85" y="35" text-anchor="middle" font-size="12.5">バクバクする</text>'
    + '<text x="255" y="35" text-anchor="middle" font-size="11.5">「まずい、緊張してる」</text>'
    + '<text x="255" y="101" text-anchor="middle" font-size="12.5">自分を監視し始める</text>'
    + '<text x="85" y="101" text-anchor="middle" font-size="12.5">緊張が増える</text>'
    + '<line x1="170" y1="116" x2="170" y2="131" stroke-dasharray="3 3" style="stroke:var(--muted)"/><polygon points="170,140 165.5,131 174.5,131" style="fill:var(--muted)"/>'
    + '<rect x="15" y="142" width="310" height="44" rx="8" style="fill:none;stroke:var(--gold, #c9a227)"/>'
    + '<text class="svgsub" x="170" y="160" text-anchor="middle" font-size="10.5">出口は3つ</text>'
    + '<text x="170" y="178" text-anchor="middle" font-size="12.5">解釈を変える・体から下げる・手順に戻る</text>'
    + '</svg><div class="witfigcap">緊張の二重構造。輪を断つ場所は3つある。この先の節は、その出口の話だ。</div></div>';
  h += '<p class="bodytext bizp">「緊張は俺の長年の敵」——本人の言葉（2026-11-27）。ただし研究の側から見ると、敵の座にいるのは緊張そのものではなく、緊張への解釈と付き合い方の方だ、という話がこの先ずっと続く。</p>';
  h += nrvMemo(['バクバクに気づいたら、まず「エンジンがかかった」とだけ置く。消そうとしない——消そうとする行為そのものが、二重構造の燃料になる。']);
  return h;
}
function nerveSecReframe(){
  let h = '<h3 class="subhead">言い換え——「緊張」ではなく「興奮」</h3>';
  h += '<p class="bodytext bizp">緊張と興奮は、体の側ではほぼ同じ状態だ。心拍が上がり、血が巡り、感覚が鋭くなる。違うのは付けられた名前だけだ、というのが出発点になる。</p>';
  h += '<p class="bodytext bizp">ハーバード・ビジネススクールのブルックスの実験（2014）。本番前に「私は興奮している」と声に出したグループは、「私は落ち着いている」と言ったグループよりスピーチが長く続き（平均167秒対132秒）、説得力・自信・粘り強さの評価も高かった。カラオケと計算の課題でも、同じ方向の結果が出ている。そして肝心なことに、心拍はどちらのグループも高いままだった。体は変えていない。ラベルだけを変えて、結果が動いた。</p>';
  h += '<div class="witfig">'
    + '<div class="witfigrow"><span class="witbox">心拍は高いまま（両グループ同じ）</span></div>'
    + '<div class="witfigrow"><span class="witbox">ラベル「緊張・脅威」</span><span class="witop">→</span><span class="witbox">自分を監視する・萎縮する</span></div>'
    + '<div class="witfigrow"><span class="witbox hot">ラベル「興奮・機会」</span><span class="witop">→</span><span class="witbox hot">燃料として使う</span></div>'
    + '<div class="witfigcap">ブルックス（2014）。変わったのは体の状態ではなく、ラベルと、その先の結果だった。</div></div>';
  h += '<p class="bodytext bizp">なぜ「落ち着け」が効きにくいか。高ぶった体を低い状態へ移すのは、距離の遠い移動だ。興奮は同じ高さの状態だから、一歩で乗り換えられる（覚醒の一致、と言う）。「落ち着け」と自分に命じるのは、走り出した体に「寝ろ」と言うようなもので、たいてい喧嘩になる。</p>';
  h += '<p class="bodytext bizp">スタンフォードのクラムらの研究（2013）も同じ線だ。ストレス反応を「自分を弱らせるもの」ではなく「力を引き出すもの」と捉えている人は、ストレスホルモンの上がり方が極端にならず、終わった後にフィードバックを求める姿勢も強かった。捉え方は、気分だけでなく体の反応にまで届く。</p>';
  h += '<p class="bodytext bizp">本人は2026-11-27、この言い換えをその場で採用した。「バクバクしてきた」ら、「興奮してる」と言う。それでいい、が結論だ。</p>';
  h += nrvMemo(['言う場所を先に決めておく——家を出る時、会場に入る時、イーゼルの前。声に出せない場面では頭の中で言う。文は短く、「興奮してる」の一言でいい。']);
  return h;
}
function nerveSecDistance(){
  let h = '<h3 class="subhead">自分との距離——名前で呼ぶ</h3>';
  h += '<p class="bodytext bizp">緊張している時の頭の中の声は、一人称で回る。「俺は大丈夫か」「俺はまたやらかすんじゃないか」。この「俺」との距離が近いほど、感情に巻き込まれる。</p>';
  h += '<p class="bodytext bizp">ミシガン大学のクロスらの研究（2014、7つの実験）。内省の時に一人称ではなく、自分の名前や二人称で考えた人は、スピーチや初対面の場面で第三者の評価が高く、苦痛が少なく、終わった後のくよくよも短かった。名前で呼ぶだけで、自分を「もう一人の人間」として扱う距離が生まれる。</p>';
  h += '<p class="bodytext bizp">仕組みは単純だ。友達が緊張していたら、君は「お前はダメだ」とは言わない。「まず地だ。いつも通りやれ」と言うはずだ。その助言の形を、自分に向けて借りる。距離を取った独り言は、他人への助言の文法で書かれた自己指示だ。</p>';
  h += nrvMemo(['使う文は短く、命令形で。', '「まず最初の手順だ」', '「君はいつも通りでいい」', '「興奮してるな。よし、そのまま行け」']);
  return h;
}
function nerveSecSoma(){
  let h = '<h3 class="subhead">体のスイッチ——呼吸で直接下げる</h3>';
  h += '<p class="bodytext bizp">考え方で届かない分は、体から直接触る。呼吸は、自律神経の働きの中で、意識して動かせる数少ない入口だ。</p>';
  h += '<p class="bodytext bizp">「生理的ため息」は、体が自然にやっているリセット動作だ。短く2回続けて吸って（2回目で肺を膨らませ切る）、口から長く吐く。ため息そのものは数分に一度、無意識に出ている。その形を意図的にやると、高ぶりの下がり方が速くなる。</p>';
  h += '<p class="bodytext bizp">スタンフォードのバルバンらの実験（2023）では、この形を繰り返す呼吸法（サイクリック・サイイング）を1日5分・1か月続けたグループが、同じ時間の瞑想をしたグループより気分の改善が大きく、呼吸数も下がった。本番直前の一回としても使えるし、毎日の練習として先に仕込んでおくこともできる。</p>';
  h += '<p class="bodytext bizp">他の入口も体にある。顎・肩・拳の力を抜く（緊張はまずこの3か所に溜まる）。手をこすり合わせる（手の冷たさは緊張の目安で、こする動作は次の手順への切り替えの合図にもなる）。冷たい水で顔を洗う、冷たい缶を持つ（顔への冷たい刺激は、心拍を下げる反射の引き金になる）。</p>';
  h += nrvMemo(['席に着いたら1回。バクバクが波で来たら、そのたびに1回。回数を数える必要はない。吐く方を長くすることだけ守る。']);
  return h;
}
function nerveSecRoutine(){
  let h = '<h3 class="subhead">型と反復——本番を「初めて」にしない</h3>';
  h += '<p class="bodytext bizp">本人の失敗パターンの特定（2026-11-27）：緊張すると「よくわからなくなって、いつもと違うことをしてしまう」。緊張の害は、能力が下がることより先に、いつもの型から外れる形で現れる。</p>';
  h += '<p class="bodytext bizp">なら処方は正面からだ。当日、新しいことをしない。道具も手順も、朝の動きも、いつも通りの再現にする。本番を「考える日」から「再現する日」に変える。</p>';
  h += '<p class="bodytext bizp">模試の意味も変わる。模試は絵の練習である前に、緊張の練習だ。本番と寸分同じ条件——号数、時間、集合時刻、家からの移動まで——で通すたびに、体はその場面を「経験済み」に分類していく。緊張が一番強く出るのは、初めての場面に対してだ。</p>';
  h += '<p class="bodytext bizp">実例が水泳のフェルプスだ。2008年北京五輪、200mバタフライ決勝。飛び込んだ直後からゴーグルに水が入り、最後はほぼ見えない状態で泳いだ。それでも世界記録で金メダルを取った。準備の側に理由がある。コーチは練習でわざとゴーグルを踏んで壊すような妨害を入れていたし、フェルプス自身、毎晩「うまくいく映像」だけでなく「失敗する映像」と、その対処まで頭の中で再生していた。見えない状態は、彼にとって初めての場面ではなかった。だから彼は、数え慣れたストローク数という「いつもの手順」に戻れた。</p>';
  h += '<p class="bodytext bizp">緊張のピークは開始直後に来る。だから最初の手順だけは、考えなくても手が動くまで自動化しておく。ピークを型で越えれば、あとは体がいつもの仕事を始める。</p>';
  h += nrvMemo(['決め打ちは、最初の一手だけでいい。本番2次の油彩なら「最初の30分は、地を触る順番と、最初に置く色だけ決めておく」。残りはピークを越えてから考える。']);
  return h;
}
function nerveSecExamDay(){
  let h = '<h3 class="subhead">本番当日——受験の手順</h3>';
  h += '<p class="bodytext bizp">全部を覚える必要はない。当日は、この順番を辿るだけでいい。</p>';
  const steps = [
    ['前日｜心配を紙に書く', '試験の直前に10分間、不安に思っていることを書き出した生徒は、そうでない生徒より成績が上がった（ラミレス＆ベイロック、2011。特に試験不安の強い生徒で差が出た）。不安は頭の中に置くと、考える場所を食う。紙に出せば、外に出る。'],
    ['前日｜受け皿を確認する', 'ダメだった場合の道筋は、もう決めてある。恐怖と事実を分ける——本人が11月に、落ち込んだ自分を立て直した方法そのものだ。当日に新しい心配を作らない。'],
    ['朝｜いつも通りを再現する', '起床、食事、持ち物、家を出る時刻、電車。全部、練習した通りに。当日だけの工夫はゼロにする。'],
    ['会場｜バクバクしたら', '「興奮してる」と言う。生理的ため息を1回。名前で声をかける。「まず地だ」。'],
    ['開始30分｜決め打ちだけをやる', '最初の一手の手順だけをやる。評価も反省もしない。緊張のピークはここで越える。'],
    ['途中｜いつもと違うことをしたくなったら', 'それが緊張のサインだ。判断をやめて、手順に戻る。新しい判断は、ピークを越えた後の体に任せる。']
  ];
  h += '<div class="nrvsteps">' + steps.map((s, i)=> '<div class="nrvstep"><div class="nrvn">' + (i + 1) + '</div><div><div class="nrvst">' + s[0] + '</div><div class="nrvsd">' + s[1] + '</div></div></div>').join('') + '</div>';
  h += '<p class="bodytext bizp">緊張しない人間になる必要はない。緊張しても、いつも通りやれる人間になる。それが全部だ。</p>';
  h += '<button class="charmxref" onclick="setCharmTab(\'character\')">キャラクター——土台を作り込む話<span class="charmxrefgo">「キャラクター」タブで読む ›</span></button>';
  return h;
}
function renderCharmNerves(){
  const items = [
    { label:'正体', build: nerveSecBody },
    { label:'言い換え', build: nerveSecReframe },
    { label:'自分との距離', build: nerveSecDistance },
    { label:'体のスイッチ', build: nerveSecSoma },
    { label:'型と反復', build: nerveSecRoutine },
    { label:'本番当日', build: nerveSecExamDay }
  ];
  return { html: charmSubNavHTML('nerves', items), wiring: [] };
}
/* v5.82.199: 人間的魅力「ステータス」タブ (his call via Social Labo,
   2026-12-04; corrected same day — NO diagnostic numbers).
   Dan Koe ch. VII 「人生をビデオゲームに変えよ」 frame only —
   vision / anti-vision / main mission / sub missions / daily
   quests — built from his own words and decisions, so the screen
   shows his current configuration without any test-derived stats.
   All wording is editable in-app by him (the shipped texts are
   drafts); sub missions and daily quests are editable on-device
   (localStorage); daily done-marks reset when the date changes. */
const ST_SUB_DEF = [];
const ST_DAILY_DEF = [];
function stList(key, def){
  try{ const v = JSON.parse(storeGet(key) || 'null'); if(Array.isArray(v)) return v; }catch(e){}
  return def.map(t=> ({ t: t, done: false }));
}
function stDailyList(){
  let arr = stList('zukan.stDaily', ST_DAILY_DEF);
  const today = new Date().toDateString();
  if(storeGet('zukan.stDailyDay') !== today){
    arr = arr.map(x=> ({ t: x.t, done: false }));
    storeSet('zukan.stDaily', JSON.stringify(arr));
    storeSet('zukan.stDailyDay', today);
  }
  return arr;
}
function stArr(kind){ return kind === 'daily'? stDailyList(): stList('zukan.stSub', ST_SUB_DEF); }
function stKey(kind){ return kind === 'daily'? 'zukan.stDaily': 'zukan.stSub'; }
function stRerender(){ const y = window.scrollY; renderHumor(); window.scrollTo(0, y); }
/* v7.551 (2026-12-29 10:42 「編集ボタン右上に一つにして」):
   one edit button at the top right of ステータス. Pressing it
   turns the whole page editable (profile photo/name, 経歴・自由欄,
   vision, anti-vision, main mission, sub/daily rows + add);
   保存 writes every field at once, やめる discards. Drafts are
   captured before any in-edit rerender (photo pick/delete, row
   add/delete/toggle) so unsaved typing is never lost. */
let stEditing = false;
let stDraft = null;
let stDraftInit = null;
function stDraftFromSaved(){
  return {
    profileName: stTextVal('zukan.stProfileName', ''),
    profileText: stProfileTextVal(),
    vision: stTextVal('zukan.stVision', ''),
    anti: stTextVal('zukan.stAnti', ''),
    mainT: stTextVal('zukan.stMainT', ''),
    mainS: stTextVal('zukan.stMainSub', ''),
    photo: stProfilePhotoVal(),
    sub: stList('zukan.stSub', ST_SUB_DEF).map(x=> ({ t: x.t, done: !!x.done })),
    daily: stDailyList().map(x=> ({ t: x.t, done: !!x.done }))
  };
}
function stCaptureDraft(){
  if(!stEditing || !stDraft) return;
  const grab = (id, key)=>{ const el = $(id); if(el) stDraft[key] = el.value; };
  grab('stProfileNameIn', 'profileName');
  grab('stProfileTextIn', 'profileText');
  grab('stVisionIn', 'vision');
  grab('stAntiIn', 'anti');
  grab('stMainTIn', 'mainT');
  grab('stMainSIn', 'mainS');
  grab('stInSub', 'addSub');
  grab('stInDaily', 'addDaily');
  ['sub', 'daily'].forEach(kind=>{
    stDraft[kind].forEach((q, i)=>{ const el = $('stRow-' + kind + '-' + i); if(el) q.t = el.value; });
  });
}
function stStartEdit(){ stDraft = stDraftFromSaved(); stDraft.addSub=''; stDraft.addDaily=''; stDraftInit = JSON.stringify(stDraft); stEditing = true; stRerender(); }
function stDraftChanged(){ stCaptureDraft(); return !!stDraft && JSON.stringify(stDraft) !== stDraftInit; }
function stCancelEdit(){
  if(stDraftChanged() && !confirm('保存していない変更を捨てる？')) return;
  stEditing = false; stDraft = null; stDraftInit = null; stRerender();
}
function stSaveAll(){
  stCaptureDraft();
  if(!stDraft) return;
  const init = stDraftInit? JSON.parse(stDraftInit): {};
  const clean = arr=> arr.map(x=> ({ t: String(x.t || '').trim(), done: !!x.done })).filter(x=> x.t);
  const fields = [
    ['profileName', 'zukan.stProfileName', stDraft.profileName.trim()],
    ['profileText', 'zukan.stProfileText', stDraft.profileText.trim()],
    ['vision', 'zukan.stVision', stDraft.vision.trim()],
    ['anti', 'zukan.stAnti', stDraft.anti.trim()],
    ['mainT', 'zukan.stMainT', stDraft.mainT.trim()],
    ['mainS', 'zukan.stMainSub', stDraft.mainS.trim()],
    ['sub', 'zukan.stSub', JSON.stringify(clean(stDraft.sub))],
    ['daily', 'zukan.stDaily', JSON.stringify(clean(stDraft.daily))]
  ];
  /* Only fields he actually touched are written, so untouched
     defaults (career/vision/main) never freeze into saved data. */
  const writes = fields.filter(([f, key, val])=>{
    const before = (f === 'sub' || f === 'daily')? JSON.stringify(clean(init[f] || [])): String(init[f] || '').trim();
    return val !== before;
  }).map(([, key, val])=> [key, val]);
  const photoChanged = stDraft.photo !== (init.photo || '');
  const old = {};
  writes.forEach(([key])=>{ old[key] = storeGet(key); });
  if(photoChanged) old['zukan.stProfilePhoto'] = storeGet('zukan.stProfilePhoto');
  const rollback = ()=>{ Object.keys(old).forEach(key=>{ if(old[key] === null || old[key] === undefined) storeDel(key); else storeSet(key, old[key]); }); };
  for(const [key, val] of writes){
    if(!storeSet(key, val)){
      rollback();
      if(typeof sheetInfo === 'function') sheetInfo('保存', '端末の保存容量がいっぱいで、保存できませんでした。元の内容に戻してある。書いた内容はそのまま残してある。');
      return;
    }
  }
  if(photoChanged){
    const ok = stDraft.photo? storeSet('zukan.stProfilePhoto', stDraft.photo): (storeDel('zukan.stProfilePhoto'), true);
    if(!ok){ rollback(); if(typeof sheetInfo === 'function') sheetInfo('保存', '写真を保存できませんでした。元の内容に戻してある。'); return; }
  }
  if(writes.some(([key])=> key === 'zukan.stProfileText')){ storeDel('zukan.stCareer'); storeDel('zukan.stProfileFree'); }
  stEditing = false; stDraft = null; stDraftInit = null; stRerender();
  stProfileSyncPush();
}
function stToggle(kind, i){
  if(stEditing){
    stCaptureDraft();
    if(!stDraft || !stDraft[kind][i]) return;
    stDraft[kind][i].done = !stDraft[kind][i].done;
    stRerender(); return;
  }
  const arr = stArr(kind); if(!arr[i]) return;
  arr[i].done = !arr[i].done;
  storeSet(stKey(kind), JSON.stringify(arr)); stRerender();
}
function stDel(kind, i){
  if(!stEditing) return;
  stCaptureDraft();
  if(!stDraft || !stDraft[kind][i]) return;
  stDraft[kind].splice(i, 1);
  stRerender();
}
function stAdd(kind){
  if(!stEditing) return;
  const inp = $(kind === 'daily'? 'stInDaily': 'stInSub'); if(!inp) return;
  const t = inp.value.trim(); if(!t) return;
  stCaptureDraft();
  stDraft[kind].push({ t: t, done: false });
  if(kind === 'daily') stDraft.addDaily = ''; else stDraft.addSub = '';
  stRerender();
}
function stQuestRows(kind, arr){
  if(!arr.length) return '<p class="bodytext bizp">（いまは何も置かれていない）</p>';
  return arr.map((q, i)=> {
    if(stEditing){
      return '<div class="stquest"><button class="stcheck' + (q.done? ' on': '') + '" onclick="stToggle(\'' + kind + '\',' + i + ')">' + (q.done? '✓': '') + '</button><input id="stRow-' + kind + '-' + i + '" class="stinput" type="text" value="' + escA(q.t) + '"><button class="stdel" onclick="stDel(\'' + kind + '\',' + i + ')" aria-label="消す">×</button></div>';
    }
    return '<div class="stquest"><button class="stcheck' + (q.done? ' on': '') + '" onclick="stToggle(\'' + kind + '\',' + i + ')">' + (q.done? '✓': '') + '</button><span class="stqtxt' + (q.done? ' done': '') + '">' + esc(q.t) + '</span>' + (q.done? '<span class="sttag">済み</span>': '') + '</div>';
  }).join('');
}
/* Text fields (vision / anti-vision / main mission) — his own words,
   editable in-app (his call via Social Labo, 2026-12-04 17:21).
   Defaults are drafts only; whatever he writes is kept on-device
   in the app's own storage keys (zukan.st*) and survives updates. */
function stTextVal(key, def){ const v = storeGet(key); return (v === null || v === undefined)? def: v; }
function stTextCard(field, label, val, rows){
  if(stEditing){
    const id = field === 'vision'? 'stVisionIn': 'stAntiIn';
    return '<div class="modelcard"><div class="modelname">' + label + '</div><textarea id="' + id + '" class="stinput sttext" rows="' + (rows || 3) + '">' + esc(val) + '</textarea></div>';
  }
  const body = String(val || '').trim()
    ? esc(val).replace(/\n/g, '<br>')
    : '<span class="stempty">（まだ書かれていない）</span>';
  return '<div class="modelcard"><div class="modelname">' + label + '</div><ul class="modelpts"><li>' + body + '</li></ul></div>';
}
/* v7.544 (2026-12-28 12:15 「ここに自分の写真とか経歴とか
   色々プロフィール書く欄 ほしい」): profile at the head of
   ステータス — photo picked from the device (existing photo
   pipeline: processPhotoFile + downscale), name, 経歴 and a
   free field. Everything lives in on-device keys (zukan.st*),
   inside the personal area that personal-hidden already hides
   from friend/public; nothing is uploaded or put in the repo. */
/* v7.546 (2026-12-28 16:07 「プロフィール経歴、自由らん
   全部統合して」): 経歴と自由欄を一つの欄へ。既に書かれた分は
   空行を挟んで統合後の欄へ引き継ぎ、旧キーは消さずに残す
   （統合後のキーがあればそちらが正。空に保存しても旧内容が
   復活しないよう、キーの有無で判定する）。 */
let stProfileMergeTried = false;
/* v7.552 (2026-12-29 12:00 「読みにくすぎる。履歴書みたいに
   書いていいよ」): prose wall rewritten as a resume — year and
   event one per line, sections headed. Same facts, same rule:
   shown only while nothing is saved. */
/* v7.551 (2026-12-29 10:43 「俺の経歴は君が入力しといて」
   「わかる範囲で」): career default shown only while nothing is
   saved. His own saved text (even emptied) always wins; the
   default never overwrites it. Personal area only, as before. */
const ST_PROFILE_TEXT_DEF = '';
/* v7.576 (2027-01-02 「ここ経歴とかなかったっけ」): the career /
   vision / mission defaults used to live in this public file and
   were emptied by the 2026-12-31 security scrub, so the fields
   showed blank on devices that had never saved their own text.
   The text now lives in the owner-only relay file below (same
   private pattern as the memo file; guest devices are refused
   non-material files by relayCall). On the status tab the newer
   side wins by updatedAt; saving pushes every field back, so the
   profile survives device / shortcut changes. Nothing personal
   is embedded in public code. */
const ST_PROFILE_SYNC_FILE = 'zukan-private-profile.json';
const ST_PROFILE_FIELDS = [
  ['profileName', 'zukan.stProfileName'],
  ['profileText', 'zukan.stProfileText'],
  ['vision', 'zukan.stVision'],
  ['anti', 'zukan.stAnti'],
  ['mainT', 'zukan.stMainT'],
  ['mainS', 'zukan.stMainSub'],
  ['photo', 'zukan.stProfilePhoto']
];
let stProfileSyncP = null;
let stProfileSyncDone = false;
function stProfileSyncAllowed(){
  return typeof relayReady === 'function' && relayReady()
    && (typeof damplowPersonalVisible !== 'function' || damplowPersonalVisible());
}
function stProfileSyncEnsure(){
  if(stProfileSyncDone || stProfileSyncP || !stProfileSyncAllowed()) return;
  stProfileSyncP = (async()=>{
    try{
      const got = await relayCall('get', ST_PROFILE_SYNC_FILE);
      const j = JSON.parse((got && got.content) || '{}');
      const remoteAt = String(j.updatedAt || '');
      const localAt = storeGet('zukan.stProfileSyncAt') || '';
      if(remoteAt && remoteAt > localAt){
        let changed = false;
        ST_PROFILE_FIELDS.forEach(([f, key])=>{
          if(!(f in j)) return;
          const v = String(j[f] || '');
          if((storeGet(key) || '') !== v){
            if(v) storeSet(key, v); else storeDel(key);
            changed = true;
          }
        });
        storeSet('zukan.stProfileSyncAt', remoteAt);
        if(changed && !stEditing && currentView === 'charm' && charmTab === 'status') stRerender();
      }
      stProfileSyncDone = true;
    }catch(e){ /* device copy remains the fallback */ }
  })();
  stProfileSyncP.then(()=>{ stProfileSyncP = null; });
}
async function stProfileSyncPush(){
  try{
    if(!stProfileSyncAllowed()) return;
    const obj = {};
    ST_PROFILE_FIELDS.forEach(([f, key])=>{
      obj[f] = f === 'profileText'? stProfileTextVal(): (storeGet(key) || '');
    });
    obj.updatedAt = new Date().toISOString();
    await relayCall('put', ST_PROFILE_SYNC_FILE, JSON.stringify(obj));
    storeSet('zukan.stProfileSyncAt', obj.updatedAt);
    stProfileSyncDone = true;
  }catch(e){ /* device copy remains the fallback */ }
}
function stProfileTextVal(){
  const v = storeGet('zukan.stProfileText');
  if(v !== null && v !== undefined) return v;
  const parts = [storeGet('zukan.stCareer'), storeGet('zukan.stProfileFree')]
    .map(x=> String(x || '').trim()).filter(Boolean);
  const merged = parts.join('\n\n');
  /* Persist once per session; if storage is full the old keys
     stay as the source and explicit save will surface it. */
  if(merged && !stProfileMergeTried){ stProfileMergeTried = true; storeSet('zukan.stProfileText', merged); }
  return merged || ST_PROFILE_TEXT_DEF;
}
/* Merged profile text is prose, not a bullet item: no ・ marker,
   paragraphs keep their line breaks. */
/* v7.582 (2027-01-02 「経歴自由らんは自由らん消していいよ。
   中身もっと行間とか詰めたり文字小さくしてコンパクトに。
   そのあと経歴っていうボタンに収めて」): the free-field label
   is gone; the profile page carries only a 経歴 button and the
   resume opens in a bottom sheet (pull down / backdrop to
   close, no close button), compact type, edit inside the
   sheet. The stored text itself is unchanged (the old merged
   field stays the source; nothing is deleted), and saving
   still pushes through the private profile sync. */
function stCareerBodyHTML(val){
  return String(val || '').trim()
    ? esc(String(val).trim().replace(/\n[ \t]*\n+/g, '\n')).replace(/^【[^】\n]+】$/gm, m=> '<strong class="stcareerhead">' + m + '</strong>').replace(/\n/g, '<br>')
    : '<span class="stempty">（まだ書かれていない）</span>';
}
function stOpenCareer(){
  if(typeof openSheet !== 'function') return;
  openSheet('<h3>経歴</h3>'
    + '<p class="bodytext bizp stprofiletext stcareertext">' + stCareerBodyHTML(stProfileTextVal()) + '</p>'
    + '<button class="sheetbtn" onclick="stCareerEdit()">編集</button>');
}
function stCareerEdit(){
  if(typeof openSheet !== 'function') return;
  openSheet('<h3>経歴</h3>'
    + '<textarea id="stCareerIn" class="stinput sttext stcareeredit" rows="16">' + esc(stProfileTextVal()) + '</textarea>'
    + '<button class="sheetbtn primary" onclick="stCareerSave()">保存</button>');
  const el = $('stCareerIn'); if(el) el.focus();
}
function stCareerSave(){
  const el = $('stCareerIn'); if(!el) return;
  if(!storeSet('zukan.stProfileText', el.value.trim())){
    if(typeof sheetInfo === 'function') sheetInfo('保存', '端末の保存容量がいっぱいで、保存できませんでした。書いた内容はそのまま残してある。');
    return;
  }
  storeDel('zukan.stCareer'); storeDel('zukan.stProfileFree');
  if(typeof closeSheet === 'function') closeSheet();
  stRerender();
  stProfileSyncPush();
}
function stProfileTextCard(){
  const val = stEditing && stDraft? stDraft.profileText: stProfileTextVal();
  if(stEditing){
    return '<div class="modelcard"><div class="modelname">経歴</div><textarea id="stProfileTextIn" class="stinput sttext" rows="14">' + esc(val) + '</textarea></div>';
  }
  return '<button class="modelcard stcareerbtn" onclick="stOpenCareer()"><span class="modelname">経歴</span><span class="stcareergo">›</span></button>';
}
function stProfilePhotoVal(){
  const v = storeGet('zukan.stProfilePhoto');
  return (v && v.indexOf('data:image/') === 0)? v: '';
}
function stProfilePick(){
  const f = $('stProfileFile'); if(f){ f.value = ''; f.click(); }
}
async function stProfilePhotoChosen(input){
  const file = input && input.files && input.files[0];
  if(input) input.value = '';
  if(!file) return;
  try{
    let dataUrl = await processPhotoFile(file);
    if(typeof downscaleDataUrl === 'function') dataUrl = await downscaleDataUrl(dataUrl, 384, 0.78);
    if(stEditing && stDraft){
      /* staged: only written on 保存, やめる keeps the old photo */
      stCaptureDraft(); stDraft.photo = dataUrl; stRerender(); return;
    }
    if(!storeSet('zukan.stProfilePhoto', dataUrl)
       && !(typeof downscaleDataUrl === 'function'
            && storeSet('zukan.stProfilePhoto', await downscaleDataUrl(dataUrl, 192, 0.7)))){
      if(typeof sheetInfo === 'function') sheetInfo('写真', '端末の保存容量がいっぱいで、写真を保存できませんでした。');
      return;
    }
    stRerender();
    stProfileSyncPush();
  }catch(e){
    if(typeof sheetInfo === 'function') sheetInfo('写真', '写真を読み込めませんでした。');
  }
}
function stProfilePhotoDel(){ if(!confirm('プロフィール写真を消す？')) return; stCaptureDraft(); if(stEditing && stDraft){ stDraft.photo = ''; stRerender(); return; } storeDel('zukan.stProfilePhoto'); stRerender(); stProfileSyncPush(); }
function stProfileCard(){
  const photo = stEditing && stDraft? stDraft.photo: stProfilePhotoVal();
  const name = stEditing && stDraft? stDraft.profileName: stTextVal('zukan.stProfileName', '');
  /* Photo picking lives inside edit mode only; outside it the
     photo is a plain picture, not a button. */
  const photoHTML = stEditing
    ? (photo
      ? '<button class="stprofph" onclick="stProfilePick()" aria-label="プロフィール写真を変える"><img src="' + photo + '" alt="自分の写真"></button>'
      : '<button class="stprofph stprofempty" onclick="stProfilePick()" aria-label="プロフィール写真を選ぶ"><span>写真を選ぶ</span></button>')
    : (photo
      ? '<div class="stprofph"><img src="' + photo + '" alt="自分の写真"></div>'
      : '<div class="stprofph stprofempty"><span>写真</span></div>');
  let right;
  if(stEditing){
    right = '<input id="stProfileNameIn" class="stinput" type="text" value="' + escA(name) + '" placeholder="名前">'
      + (photo? '<div class="staddrow stprofbtns"><button class="staddbtn stprofdel" onclick="stProfilePhotoDel()">写真を消す</button></div>': '')
      + '<div class="stprofdev">写真も文章もこの端末だけに保存</div>';
  }else{
    right = '<div class="modelname stprofname">' + (name? esc(name): '<span class="stempty">（名前）</span>') + '</div>'
      + '<div class="stprofdev">写真も文章もこの端末だけに保存</div>';
  }
  return '<div class="modelcard stprofile">' + photoHTML
    + '<div class="stprofmain">' + right + '</div>'
    + '<input type="file" id="stProfileFile" accept="image/*" style="display:none" onchange="stProfilePhotoChosen(this)"></div>';
}
function stMainCard(){
  const t = stEditing && stDraft? stDraft.mainT: stTextVal('zukan.stMainT', '');
  const sub = stEditing && stDraft? stDraft.mainS: stTextVal('zukan.stMainSub', '');
  if(stEditing){
    return '<div class="modelcard stmain"><div class="modelname">メインミッション</div><input id="stMainTIn" class="stinput" type="text" value="' + escA(t) + '"><input id="stMainSIn" class="stinput" type="text" value="' + escA(sub) + '" style="margin-top:8px"></div>';
  }
  return '<div class="modelcard stmain"><div class="modelname">' + esc(t) + '</div><ul class="modelpts"><li>' + esc(sub) + '</li></ul></div>';
}
function stAddRow(kind){
  const val = stDraft? (kind === 'daily'? stDraft.addDaily: stDraft.addSub) || '': '';
  return '<div class="staddrow"><input id="' + (kind === 'daily'? 'stInDaily': 'stInSub') + '" class="stinput" type="text" value="' + escA(val) + '" placeholder="' + (kind === 'daily'? 'デイリークエストを追加': 'サブミッションを追加') + '" onkeydown="if(event.key===\'Enter\')stAdd(\'' + kind + '\')"><button class="staddbtn" onclick="stAdd(\'' + kind + '\')">追加</button></div>';
}
function renderCharmStatus(){
  stProfileSyncEnsure();
  let h = '';
  h += '<div class="sthead"><h3 class="subhead">プロフィール</h3>'
    + (stEditing
      ? '<div class="stheadbtns"><button class="staddbtn" onclick="stCancelEdit()">やめる</button><button class="staddbtn stsavebtn" onclick="stSaveAll()">保存</button></div>'
      : '<button class="staddbtn steditbtn" onclick="stStartEdit()">編集</button>')
    + '</div>';
  h += stProfileCard();
  h += stProfileTextCard();
  h += '<h3 class="subhead">ビジョン／アンチビジョン</h3>';
  h += stTextCard('vision', 'ビジョン', stEditing && stDraft? stDraft.vision: stTextVal('zukan.stVision', ''));
  h += stTextCard('anti', 'アンチビジョン', stEditing && stDraft? stDraft.anti: stTextVal('zukan.stAnti', ''));
  h += '<h3 class="subhead">メインミッション——1年のレンズ</h3>';
  h += stMainCard();
  h += '<h3 class="subhead">サブミッション——進行中の課題</h3>' + stQuestRows('sub', stEditing && stDraft? stDraft.sub: stList('zukan.stSub', ST_SUB_DEF)) + (stEditing? stAddRow('sub'): '');
  h += '<h3 class="subhead">デイリークエスト——毎日のレバー</h3>' + stQuestRows('daily', stEditing && stDraft? stDraft.daily: stDailyList()) + (stEditing? stAddRow('daily'): '');
  if(stEditing) h += '<div class="steditbar"><button class="staddbtn" onclick="stCancelEdit()">やめる</button><button class="staddbtn stsavebtn" onclick="stSaveAll()">保存</button></div>';
  h += '<p class="bodytext bizp">デイリークエストの済み印は、日付が変わると自動で外れる。書き換えた内容はこの端末の中に保存され、アプリの更新で消えることはない。</p>';
  return { html: h, wiring: [] };
}
function renderCharmDiag(){
  const a = diagLoad();
  const n = diagCount(a);
  let h = '<p class="diagintro">性格診断・300問。深く考えず、普段の自分として答えてください。正解・不正解はありません。答えはこの端末の中だけに保存されます。</p>';
  h += '<div class="diaglegend">' + DIAG_OPTS.map(o=> '<span class="diagleg"><b>' + o[0] + '</b>' + o[1] + '</span>').join('') + '</div>';
  h += '<div class="diagprog"><div class="diagprogtop"><span id="diagprogtxt">回答済み ' + n + ' / 300</span><span id="diagremain">' + ((n === 300)? '全部答え終わりました': 'あと ' + (300 - n) + ' 問') + '</span></div><div class="diagbar"><div id="diagprogfill" style="width:' + (n / 3) + '%"></div></div></div>';
  for(let g = 0; g < 6; g++){
    h += '<div class="diaggroup">第' + (g + 1) + '組（' + (g * 50 + 1) + '〜' + (g * 50 + 50) + '問）</div>';
    for(let i = g * 50; i < g * 50 + 50; i++){
      h += '<div class="diagq" id="diagq' + (i + 1) + '"><div class="diagqt"><span class="diagnum">' + (i + 1) + '</span>' + esc(CHARM_DIAG_Q[i]) + '</div><div class="diagopts">'
        + DIAG_OPTS.map(o=> '<button class="diagopt' + ((a[i] === o[0])? ' on': '') + '" data-v="' + o[0] + '" onclick="diagAnswer(' + i + ',' + o[0] + ')"><b>' + o[0] + '</b><span>' + o[1] + '</span></button>').join('')
        + '</div></div>';
    }
  }
  h += '<div class="diagfoot"><button class="diagbtn" onclick="diagSubmit()">結果を送信する</button><div class="diagmsg" id="diagmsg"></div><textarea id="diagstrbox" class="diagstr" readonly style="display:none"></textarea></div>';
  return { html: h, wiring: [] };
}
function renderCharmWit(){
  const items = [
    { label:'仕組み', build: witSecMechanism },
    { label:'生む側の条件', build: witSecConditions },
    { label:'型', build: witSecTypes },
    { label:'俺のユーモアbot', build: witSecBot }
  ];
  return { html: charmSubNavHTML('wit', items), wiring: [] };
}
/* v5.82.43: 教養 tab (his call, 2026-11-27). The common-ground
   knowledge base that conversation and wit stand on — the shared
   references a remark can lean on. Source: adult-sociality-
   material.md 「会話のための共通認識」 (2026-11-18): five layers,
   depth standard 「受けられる水準」 — hear a name, one line of
   context comes to mind, and you can return one question so the
   conversation doesn't stop. Layers are framed as what to be
   able to RECEIVE, not as an encyclopedia dump. Concrete stock
   exists in the source only for 国民的コンテンツ (HUNTER×HUNTER)
   and 自分の世界; the other layers are framework-only in the
   source and are presented as frameworks. */
const CHARM_CULTURE = [
  { h:'受けられる水準', paras:[
    '会話は共通認識の上でしか速く進まない。相手が前提として置いている名前（土地名、作品名、人物名）が分からないと、その場で会話が止まるか、説明役を相手に押し付けることになる。',
    '必要な深さは「受けられる」水準。名前を聞いて一行分の文脈が浮かび、会話を止めずに一つ質問できる程度。専門的な深さが要るのは、自分の世界の分だけだ。',
    '優先順位は、自分の出る場面の頻度で決める。君の場合、先に来るのは東京の土地勘と、同世代の国民的コンテンツ。'
  ]},
  { h:'地理', paras:[
    '東京の地名と、大まかな位置・路線。美術の世界の中心は東京で、地名は空気ごと伝わる略号として使われる——どの辺りにあって、どういう種類の場所かまでが、地名一つに乗って届く。',
    '受けられる水準は、名前を聞いて「どの辺りで、どんな空気の場所か」が浮かぶこと。住所の暗記ではない。'
  ]},
  { h:'国民的コンテンツ', paras:[
    '同世代以上がほぼ全員触れている漫画・ジブリ・有名なドラマなど。比喩と笑いの在庫として会話に頻出する。',
    '具体的な欠けとして本人が挙げたのが HUNTER×HUNTER（2026-11-18）。漫画ネタでよく出てくるのに分からないのが悔しい、という実感から。よく出てくる理由は、念能力や「制約と誓約」のような概念が一般語彙化していること、ヒソカやメルエムのような人物が人物評の比喩として使えること、作者の冨樫義博が他の作り手からも頻繁に参照されること。会話に頻出する要素は、念の基本、旅団（ヨークシン編）、キメラアント編に集中している。',
    '埋め方は、漫画全38巻（2024年時点）を読むのが最速で、アニメより短い。ただし受験期の時間配分とは分けて考える。',
    'なお、漫画の共通認識が全面欠けなのではない。ジョジョは深く知っている。特定の国民作が抜けている、という形の欠けだ。'
  ]},
  { h:'軽い時事・季節', paras:[
    '大きなスポーツ大会、大きなニュース。季節の行事と同じく、初対面の会話の入口になる軽い共通項。',
    '受けられる水準は、話題に出た時に「あの件か」と分かり、一つ返せること。中身の専門家になる必要はない。'
  ]},
  { h:'社会・会社の仕組み', paras:[
    '年度、会社、社会の基本語彙。大人の社会の仕組みの常識。',
    'ビジネスマナーの側と接続する——サラリーマンにならない分、マナーも仕組みも自分で選んで身に付ける側の話。'
  ]},
  { h:'自分の世界', paras:[
    '美術界の美術館・画廊街・作家名。ここは君の強みで、既に深い。',
    '他の層と違い、ここだけは受け手ではなく送り手になれる。専門的な深さが要るのも、この層だけだ。'
  ]}
];
/* v5.82.44: 教養の在庫 — the 56 items from the X post
   「インターネットにおける『教養』まとめ」(@wori2ru), sorted into
   five categories and fact-checked (2026-11-27, against
   reference sources; see the ship report for the verification
   notes). Each item: 要点 at his 受けられる水準 + a truth verdict
   (v: fact 事実 / exagg 大筋事実だが誇張あり / disputed 諸説あり・
   真偽不明 / myth 都市伝説・デマ). For exaggerated or false ones
   the text states concretely what differs from the legend. */
const CHARM_STOCK_CATS = ['人物の奇行と伝説', '数学・科学のパラドックスと思考実験', '哲学の思考実験', '心理学と社会実験', '歴史の雑学'];
const CHARM_STOCK = [
  /* ---- 人物の奇行と伝説 (cat 0) ---- */
  { c:0, t:'美大落ちヒトラー', v:'fact', d:'ウィーン美術アカデミーに1907年と1908年の2回不合格になったのは事実で、画家志望はそこで潰えた。ただし「落ちたから独裁者になった」という単純な因果は後付けの物語。' },
  { c:0, t:'ゴッホの耳', v:'exagg', d:'1888年に自分の耳を切ったのは事実。長く「耳たぶだけ」と言われたが、治療した医師レイの残した図では耳介のほぼ全体が切り落とされている。渡した相手は娼婦ではなく、娼楽街で掃除係をしていた少女ガブリエルだった、というのが近年の調査（マーフィー）。' },
  { c:0, t:'ニーチェの発狂', v:'disputed', d:'1889年にトリノで倒れて発狂し、以後11年間ほとんど言葉を失ったのは事実。ただし有名な「鞭打たれる馬に抱きついて泣いた」場面は、死後11年経ってから現れた伝聞で、同時代の記録には出てこない。伝説として扱うのが無難。' },
  { c:0, t:'カントの散歩', v:'exagg', d:'晩年の生活が時計のように規則正しかったのは事実。ただし「近所の人がカントの散歩に時計を合わせた」は、死後数十年経ってハイネが書いた文学的な誇張。ルソーの『エミール』に夢中で散歩を一度だけ休んだ、という話にも確かな出典はない。' },
  { c:0, t:'奇人ニコラ・テスラ', v:'fact', d:'奇行は本人の記録や同時代の証言が多い。3の倍数へのこだわり、鳩への深い愛着、清潔への強迫的な感覚。晩年はニューヨークのホテル暮らしで、鳩の世話をしながら孤独に死んだ。' },
  { c:0, t:'ルソーの露出癖', v:'fact', d:'『告白』の中で本人が露出癖を告白している。若い頃、女性に見られることを期待して身を晒し、思った反応が得られず失望する話まで自分で書いた。自己告白が一次資料。' },
  { c:0, t:'超人フォン・ノイマン', v:'fact', d:'暗算と記憶の逸話は同時代の同僚の証言が多数ある。ロスアラモスでは初期の計算機と競って計算した話も残る。「超人」という呼び名は誇張というより、同僚たちの実感に近い。' },
  { c:0, t:'ニュートンの錬金術', v:'fact', d:'錬金術の膨大な手稿が残っている（100万語を超えるとも言われる）。万有引力の発見者と同一人物で、本人は錬金術にも神学にも本気だった。ケインズは彼を「最初の科学者ではなく、最後の魔術師」と呼んだ。' },
  { c:0, t:'ガロアの決闘死', v:'fact', d:'20歳で決闘により命を落とした（1832年）。決闘の前夜、数学の手稿を友人に託して走り書きの注を残したのも事実。決闘の相手と理由には諸説あるが、決闘死そのものは確か。' },
  { c:0, t:'ラマヌジャンのタクシー数1729', v:'fact', d:'病床を見舞ったハーディが「乗ってきたタクシーの番号1729は退屈な数だ」と言うと、「いや、二通りの立方数の和で表せる最小の数です」と即答した逸話。ハーディ自身の回想に残っている。' },
  { c:0, t:'少年期ガウスは1から100までの和を即座に5050と答えた', v:'disputed', d:'逸話の初出はガウスの死後、1856年の伝記で、細部は語り直されるたびに変わっている。両端を組にして101×50と解く方法自体は正しいが、出来事として確実とは言えない。' },
  { c:0, t:'グロタンディーク素数57', v:'disputed', d:'「具体的な素数を」と言われて「じゃあ57で」と答えた、という逸話。57は3×19で素数ではない。AMSの伝記自体がこの話を「伝説」として紹介している。具体例で考えない彼の思考様式を象徴する話として流通。' },
  { c:0, t:'フェルマー「真に驚くべき証明を見つけたが、この余白はそれを書くには狭すぎる」', v:'fact', d:'ディオファントス『算術』の余白への書き込みとして伝わる言葉で、息子が編んだ版に収録された。フェルマーの最終定理の証明は約360年後、1995年にワイルズが完了させた。' },
  /* ---- 数学・科学のパラドックスと思考実験 (cat 1) ---- */
  { c:1, t:'0.999...=1', v:'fact', d:'0.999…=1は数学的事実。「ほぼ1」ではなく厳密に等しい。1/3=0.333…の両辺を3倍するなど、証明はいくつもある。直感が嫌がるのは「…」の無限の扱いの方。' },
  { c:1, t:'ヒルベルトの無限ホテル', v:'fact', d:'無限個の部屋があるホテルは満室でも、全員に1つずつ部屋をずらしてもらえば新しい客を1人入れられる。ヒルベルトが講義で使ったとされる、無限の直感外れを示す思考実験。' },
  { c:1, t:'ラッセルのパラドックス', v:'fact', d:'「自分自身を要素に含まない集合すべての集合」は、自分を含むのか含まないのか。1901年にラッセルが示して集合論の基礎を揺るがした。「村人の髭を剃る床屋」の話はその日常版。' },
  { c:1, t:'バナッハ＝タルスキーのパラドックス', v:'fact', d:'球を有限個の部分に分けて組み替えるだけで、同じ大きさの球が2つできる、という1924年の定理。選択公理を認めると証明できる。現実の物質の話ではなく、数学の中の話。' },
  { c:1, t:'モンティ・ホール問題', v:'fact', d:'3つのドアから1つ選び、司会者がハズレを1つ開けた後、ドアを変更すると当たる確率が1/3から2/3に上がる、が正解。司会者がハズレを知っていて開けることが情報を運んでいる。' },
  { c:1, t:'マルチンゲール法', v:'fact', d:'負けたら賭け金を倍にしていく手法。勝てば損を取り戻せるが、連敗すると必要資金が指数関数的に膨らみ、資金か賭けの上限に当たって終わる。期待値そのものは変えられない。' },
  { c:1, t:'猿のタイプライター', v:'fact', d:'無限の猿が無限の時間タイプライターを打てば、シェイクスピア全集がほぼ確実に出現する、という無限猿定理。確率の話としては正しいが、有限の時間では現実的に起こらない、という留保が本体。' },
  { c:1, t:'ゲーデルの不完全性定理', v:'fact', d:'1931年。十分に強い数学の体系は、無矛盾である限り「証明も反証もできないのに真である文」を必ず含む。数学を完全に基礎付けようとする試みへの決定打になった。' },
  { c:1, t:'ゲーデルの憲法バグ', v:'exagg', d:'アメリカ市民権の試験勉強中、ゲーデルが合衆国憲法に「合法的に独裁へ移れる抜け穴」を見つけたと言い、面接で口を滑らせてアインシュタインたちが慌てた、という話。モルゲンシュタインの回想に基づく実話だが、バグの中身は最後まで明かされず、改正手続きの自己適用あたりだろうという推測の域を出ない。' },
  { c:1, t:'シュレーディンガーの猫', v:'fact', d:'1935年の思考実験。箱の中の猫が「生きていて死んでもいる」重ね合わせになる、という量子力学の解釈の不条理を、シュレーディンガー自身が突くために作った例。実際に猫で試した話ではない。' },
  { c:1, t:'ラプラスの悪魔', v:'fact', d:'全ての粒子の位置と運動量を知る知性がいれば、未来も過去も一意に計算できる、という1814年の決定論の象徴。量子力学の不確定性とカオスの鋭敏さが、その前提を後から崩した。' },
  { c:1, t:'マクスウェルの悪魔', v:'fact', d:'分子を見分けて扉を開け閉めする小悪魔がいれば、熱力学第二法則を破って温度差を作れるように見える、という1867年の思考実験。後の研究では、情報を見分けて記録する処理自体にエネルギーコストがかかる、という所に落ち着いた。' },
  { c:1, t:'世界五分前仮説', v:'fact', d:'世界は実は5分前に、記憶も化石も地層も全部そろった状態で生まれたのかもしれない——ラッセルが1921年に提示した懐疑論の思考実験。反証できないが、それゆえに意味を持たない主張の見本。' },
  { c:1, t:'ボルツマン脳', v:'fact', d:'熱のゆらぎで宇宙全体が生まれるより、「自分は宇宙を観測している」と思い込む脳だけが偶然組み上がる方が、確率的にはずっと起こりやすいはずだ、という現代宇宙論のパラドックス。' },
  { c:1, t:'シミュレーション仮説', v:'disputed', d:'ボストロムの三つの命題（2003年）は、論理の提示としては成立している。ただし「私たちがシミュレーションの中にいる」こと自体は、証明も反証もできない。面白さは検証可能性の外側にある。' },
  { c:1, t:'バタフライエフェクト', v:'fact', d:'気象学者のローレンツのモデルから出た、カオスの初期値への鋭敏さの比喩。「蝶の羽ばたきが竜巻を引き起こす」という字義通りの因果ではなく、初期条件のわずかな差が予測を不可能にする、という話。' },
  /* ---- 哲学の思考実験 (cat 2) ---- */
  { c:2, t:'哲学的ゾンビ', v:'fact', d:'外見も行動も人間と完全に同じなのに、内側の体験（クオリア）だけがない存在。想像できるかどうかが意識の問題の核心だ、とチャーマーズが使った思考実験。' },
  { c:2, t:'中国語の部屋', v:'fact', d:'中国語を理解しない人が、規則書通りに中国語の記号を処理して完璧な受け答えをする部屋。それは中国語を「理解」したことになるか。サールが1980年に提示し、AIの理解をめぐる論争の起点になった。' },
  { c:2, t:'トロッコ問題', v:'fact', d:'暴走するトロッコの進路を切り替えれば、5人の代わりに1人が死ぬ。切り替えるべきか。フットが1967年に提示し、トムソンが発展させた倫理学の定番の思考実験。自動運転の判断でも引き合いに出される。' },
  { c:2, t:'オッカムの剃刀', v:'fact', d:'説明には不要な仮定を増やすな、という原則。14世紀のフランシスコ会修道士オッカムに帰される。「剃刀」という呼び名は後世のもので、本人の文章にそのままの形であるわけではない。' },
  { c:2, t:'囚人のジレンマ', v:'fact', d:'二人とも黙秘すれば軽い罪で済むのに、互いを信じられず自白し合って重くなる。協力が得なのに合理的な選択が裏切りになる、ゲーム理論の基本形。1950年頃に定式化された。' },
  { c:2, t:'パノプティコン', v:'fact', d:'中央の監視塔から見られているかもしれない、というだけで囚人が自ら規律を守る監獄の設計。ベンサムが18世紀末に考案し、後にフーコーが「見られるかもしれない」権力の比喩として広めた。' },
  /* ---- 心理学と社会実験 (cat 3) ---- */
  { c:3, t:'バーナム効果', v:'fact', d:'誰にでも当てはまる曖昧な性格描写を「まさに自分のことだ」と感じる傾向。フォアが1948年の実験で示し、学生たちは的中度に平均4.3点（5点満点）を付けた。占いと性格診断の仕組み。' },
  { c:3, t:'ダニング＝クルーガー効果', v:'exagg', d:'「能力の低い人ほど自信過剰」という話。ただし有名な自信の山のグラフは原論文にない後世の創作で、効果自体も統計的な見かけ（平均への回帰）で大半が説明できるという批判が強い。実在するとしても小さい、というのが現状の評価。' },
  { c:3, t:'スタンフォード監獄実験', v:'exagg', d:'1971年に行われたのは事実。ただし後の資料調査で、看守役は事前に厳しく振る舞うよう指導されていたこと、有名な「精神崩壊」は演技だったと本人が語ったことなどが判明した。手法への批判が強く、教科書の物語をそのまま信じることはできない。' },
  { c:3, t:'ミルグラム実験', v:'fact', d:'1963年。教師役の参加者が、権威者の指示に従って「学習者」へ危険な電圧まで電気ショックを与え続けた。最大電圧まで進んだのは65%。倫理面の批判と解釈の論争はあるが、服従の水準自体は後の部分的な再現でも近い値が出ている。' },
  /* ---- 歴史の雑学 (cat 4) ---- */
  { c:4, t:'エスキモーには雪を表す単語が何十個もある', v:'exagg', d:'誇張。ボアスの元の指摘は数個の異なる語根で、英語と大差なかった。接尾辞を付けて無限に語を作れる言語なので「単語の数」を数えること自体が成り立たない、というのが言語学の批判で、プルムはこれを「大いなるエスキモー語彙のデマ」と呼んだ。海氷の用語が細かいのは事実だが、流通する数字は膨らんでいる。' },
  { c:4, t:'ヴォイニッチ手稿', v:'fact', d:'15世紀頃に作られた、未知の文字と奇妙な植物画で埋まった写本。羊皮紙の年代測定はされているが、言語も著者も内容も未解読のまま。解読したという発表は繰り返し出ては否定されている。' },
  { c:4, t:'神聖ローマ帝国は神聖でもローマでも帝国でもない', v:'fact', d:'ヴォルテールが1762年の著作で書いた皮肉。当時の神聖ローマ帝国は諸侯の連合体に近く、この評は実態への指摘として今も引用される。' },
  { c:4, t:'カノッサの屈辱', v:'fact', d:'1077年、皇帝ハインリヒ4世が破門の解除を求めて、教皇グレゴリウス7世の滞在するカノッサ城の門前で許しを請うた事件。「カノッサの屈辱」は屈辱的な謝罪の代名詞になった。雪の中で3日立った、などの細部は年代記の修飾を含む。' },
  { c:4, t:'ハプスブルク家の顎', v:'fact', d:'近親婚を重ねたスペイン・ハプスブルク家に特徴的な、下顎の突き出た顔立ち。2019年の研究で、肖像画から測った顎の程度と近親交配の係数に相関があることが確認された。' },
  { c:4, t:'ボストン茶会事件', v:'fact', d:'1773年、茶税への抗議として、ボストン港でイギリス東インド会社の茶が海に投げ捨てられた事件。アメリカ独立への流れを加速させた。参加者たちは先住民の扮装をしていた。' },
  { c:4, t:'ギロチンは人道的な処刑方法', v:'exagg', d:'導入の理念としては事実。身分によって違った処刑を「誰にでも平等で、苦痛の少ない死」に、という提案だった。ただし装置の考案・設計はギヨタン本人ではなく、提案を受けて別の医師が作った。「人道的」は斬首や車裂きとの比較の中での話。' },
  { c:4, t:'フランスはすぐ降伏する', v:'myth', d:'英語圏のステレオタイプで、史実の総体とは合わない。フランスは欧州有数の軍事大国であり続けたし、主要な戦闘の集計では大きく勝ち越している（数え方によるが109勝49敗という集計がある）。像を決めたのは1940年の早期崩壊と1870年の普仏戦争で、20世紀以降の英語圏のジョークとして定着した。' },
  { c:4, t:'エニグマ', v:'fact', d:'ドイツ軍の暗号機エニグマの解読は、イギリスのブレッチリー・パークが有名だが、その前にポーランドの数学者たち（レェフスキら）が解読法の基礎を作っていた。成果が英仏に渡されて引き継がれた。' },
  { c:4, t:'ナチス制服とヒューゴ・ボス', v:'exagg', d:'ヒューゴ・ボス社がナチスの制服を「製造」したのは事実。ただし「デザインした」は誤りで、黒いSS制服のデザインはSS隊員のディービッチュとグラフィックデザイナーのヘック。ボス社は仕様書通りに縫製した製造側だった。' },
  { c:4, t:'メンゲレの双子実験', v:'fact', d:'アウシュビッツの医師メンゲレが、双子を対象に人体実験を行ったのは記録のある事実。「死の天使」と呼ばれた。生存者と記録の双方から裏付けられている。' },
  { c:4, t:'シモ・ヘイヘ', v:'fact', d:'冬戦争（1939〜40年）のフィンランド軍狙撃手で、確認された狙撃記録は505人。100日足らずの間の公式記録に基づく数字で、史上最多級。本人は「言われたことを、できる限りやっただけ」と控えめに語った。' },
  { c:4, t:'ポル・ポトは眼鏡をかけていたら知識人認定で処刑した', v:'fact', d:'クメール・ルージュは知識人と見なした人々を標的にし、眼鏡をかけていることは「知識人の印」として命取りになり得た、というのは記録のある話。正式な規則というより、現場の選別の目印として機能した。' },
  { c:4, t:'イギリス料理がマズイ理由は産業革命', v:'disputed', d:'産業革命で都市労働者の食文化が痩せたのは有力な一因。ただし評判を決定的にしたのは二度の世界大戦と、1954年まで続いた配給制だというのが食文化史の大きな見方で、単一の原因には帰せない。' },
  { c:4, t:'ロシア宇宙飛行士は鉛筆を使い、アメリカ宇宙飛行士は宇宙用ボールペンを開発した', v:'myth', d:'都市伝説。宇宙ペンはNASAの開発ではなく、民間のフィッシャーが自費（約100万ドル、当時の価値で今の約16億円／約$10M）で開発したもので、NASAは完成品を買っただけ。ソ連も当初はグリースペンシルを使い、後に同じフィッシャーのペンを購入した。鉛筆は芯の粉塵と可燃性が宇宙船内では危険だった、というのが実際の事情。' },
  { c:4, t:'墾田永年私財法', v:'fact', d:'743年、開墾した土地の永久の私有を認めた法。それまでの三世一身法では期限が切れると土地を失うため開墾が進まなかった。私有を認めたことで大土地所有＝荘園が広がる入口になった。' },
  { c:4, t:'伊能忠敬が地図を作り始めたのは50歳から', v:'exagg', d:'50歳で家業を譲って隠居し、天文学を学び始めたのは事実。ただし実際に測量に出発したのは55歳（1800年、蝦夷地）。「50歳から地図作り」は、学び始めと測量の開始を混ぜた言い方。' }
];
let charmStockCat = 0;
const STOCK_VERDICTS = { fact:'事実', exagg:'大筋事実・誇張あり', disputed:'諸説あり・真偽不明', myth:'都市伝説・デマ' };
function cultureStockCardHTML(it){
  return '<div class="stockcard"><div class="stockhead"><span class="stockname">' + esc(it.t) + '</span><span class="vchip v-' + it.v + '">' + STOCK_VERDICTS[it.v] + '</span></div><div class="stocktxt">' + esc(it.d) + '</div></div>';
}
function cultureStockHTML(){
  let h = '<h3 class="subhead">教養の在庫——出回っている話と、その真偽</h3>';
  h += '<div class="gsecrow stockrow">' + CHARM_STOCK_CATS.map((c, i)=> '<button class="gsec' + (i === charmStockCat? ' on': '') + '" data-scat="' + i + '" onclick="setStockCat(' + i + ')">' + esc(c) + '</button>').join('') + '</div>';
  h += '<div id="stockhost">' + CHARM_STOCK.filter(it=> it.c === charmStockCat).map(cultureStockCardHTML).join('') + '</div>';
  return h;
}
function setStockCat(i){
  charmStockCat = i;
  const row = document.querySelector('#viewHumor .stockrow');
  if(row) row.querySelectorAll('.gsec').forEach(b=> b.classList.toggle('on', +b.dataset.scat === i));
  const host = $('stockhost');
  if(host) host.innerHTML = CHARM_STOCK.filter(it=> it.c === i).map(cultureStockCardHTML).join('');
}
function renderCharmCulture(){
  const items = CHARM_CULTURE.map(sec=> ({ label: charmSecLabel(sec.h), build: ()=> '<h3 class="subhead">' + esc(sec.h) + '</h3>' + sec.paras.map(p=> '<p class="bodytext bizp">' + charmRubyHTML(p) + '</p>').join('') }));
  items.push({ label:'在庫', build: cultureStockHTML });
  let html = charmSubNavHTML('culture', items);
  html += '<button class="charmxref" onclick="setCharmTab(\'sociality\')">社会の仕組みの作法は「社会性」タブで読む<span class="charmxrefgo">「社会性」タブへ ›</span></button>';
  return { html, wiring: [] };
}

/* Calculator lock moved to app-core.js in v6.77 (2026-12-16):
   the same calculator/password now gates memo, diary, todo,
   charm and money. actressUnlocked / actressLockHTML /
   actressLockLoadSounds live there; renderHumor below uses them. */
function actressBackHTML(){
  /* v7.497 (2026-12-22 00:06 戻るかぶってる): the back row
     sticks under the fixed header (same form as the settings
     panelnav) instead of scrolling underneath it on the
     calculator screen. */
  return '<div style="display:flex;align-items:center;margin-bottom:8px;position:sticky;top:calc(var(--hdrh) + 2px);z-index:30;background:var(--tex-teal,#008080)"><button onclick="actressBack()" style="padding:7px 16px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font-size:14px;cursor:pointer;-webkit-touch-callout:none;user-select:none">‹ 戻る</button>' + ((typeof actressUnlocked !== 'undefined' && actressUnlocked && typeof actressRegionSeg === 'function')? actressRegionSeg(): '') + '</div>';
}
/* v7.588: 人物メモ — a private notebook page inside the personal
   area for remembering what someone likes, cares about, dislikes
   and anything else worth keeping. Names and notes are entered
   by the owner in-app and live only on-device plus the owner-only
   relay file below (same private pattern as the memo/profile
   files; guest devices are refused non-material files by
   relayCall, and this screen renders nothing personal unless
   the owner state is verified). Nothing about any person is
   embedded in public code. Merge is per person / per item by
   updated_at; deletions stay as tombstones so they sync. */
const PEOPLE_MEMO_FILE = 'zukan-private-people.json';
const LS_PEOPLE_MEMO = 'zukan.peoplememo.v1';
const PEOPLE_CATS = [
  ['likes', '好きなこと'],
  ['interests', '興味あること'],
  ['dislikes', '苦手なこと'],
  ['remember', '覚えておくこと'],
  ['free', '自由メモ']
];
let peopleOpenId = null;
let peopleEditing = false; /* false: profile view, true: edit screen */
let peopleEditKey = null; /* 'personId|cat|itemId' */
let peopleDelArm = null;
let peopleSyncP = null, peopleSyncAgain = false, peopleLoaded = false;
function peopleNow(){ return new Date().toISOString(); }
function peopleNewId(){ return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function peopleNormItem(it){
  if(!it || typeof it !== 'object' || !it.id) return null;
  return { id: String(it.id), t: String(it.t || ''), c: String(it.c || it.u || ''),
           u: String(it.u || ''), del: it.del? 1: 0 };
}
function peopleNormPerson(p){
  if(!p || typeof p !== 'object' || !p.id) return null;
  const cats = {};
  PEOPLE_CATS.forEach(([k])=>{
    const arr = (p.cats && Array.isArray(p.cats[k]))? p.cats[k]: [];
    cats[k] = arr.map(peopleNormItem).filter(Boolean)
      .sort((a, b)=> a.c < b.c? -1: a.c > b.c? 1: (a.id < b.id? -1: 1));
  });
  return { id: String(p.id), name: String(p.name || ''),
           c: String(p.c || ''), u: String(p.u || ''), del: p.del? 1: 0, cats };
}
function peopleNormData(j){
  const arr = (j && Array.isArray(j.people))? j.people: [];
  const people = arr.map(peopleNormPerson).filter(Boolean)
    .sort((a, b)=> a.c < b.c? -1: a.c > b.c? 1: (a.id < b.id? -1: 1));
  return { people, updatedAt: String((j && j.updatedAt) || '') };
}
function peopleGet(){
  try{ return peopleNormData(JSON.parse(localStorage.getItem(LS_PEOPLE_MEMO) || 'null')); }
  catch(e){ return { people: [], updatedAt: '' }; }
}
function peopleSet(d){
  try{ localStorage.setItem(LS_PEOPLE_MEMO, JSON.stringify(d)); return true; }
  catch(e){ return false; }
}
function peopleMerge(base, incoming){
  let changed = false;
  const byId = {};
  base.people.forEach(p=>{ byId[p.id] = p; });
  (incoming.people || []).forEach(raw=>{
    const inc = peopleNormPerson(raw); if(!inc) return;
    const cur = byId[inc.id];
    if(!cur){ byId[inc.id] = inc; changed = true; return; }
    if(inc.u > cur.u){
      if(inc.name !== cur.name || inc.del !== cur.del) changed = true;
      cur.name = inc.name; cur.del = inc.del; cur.u = inc.u;
      if(!cur.c || (inc.c && inc.c < cur.c)) cur.c = inc.c;
    }
    PEOPLE_CATS.forEach(([k])=>{
      const items = {};
      cur.cats[k].forEach(it=>{ items[it.id] = it; });
      inc.cats[k].forEach(it=>{
        const old = items[it.id];
        if(!old || it.u > old.u){ items[it.id] = it; changed = true; }
      });
      cur.cats[k] = Object.keys(items).map(id=> items[id])
        .sort((a, b)=> a.c < b.c? -1: a.c > b.c? 1: (a.id < b.id? -1: 1));
    });
  });
  base.people = Object.keys(byId).map(id=> byId[id])
    .sort((a, b)=> a.c < b.c? -1: a.c > b.c? 1: (a.id < b.id? -1: 1));
  return changed;
}
function peopleSyncAllowed(){
  return typeof relayReady === 'function' && relayReady()
    && (typeof damplowPersonalVisible !== 'function' || damplowPersonalVisible());
}
async function peopleSync(){
  if(peopleSyncP){ peopleSyncAgain = true; return peopleSyncP; }
  if(!peopleSyncAllowed()) return;
  peopleSyncP = (async()=>{
    do{ peopleSyncAgain = false;
      try{
        let remote = { people: [], updatedAt: '' };
        try{
          const got = await relayCall('get', PEOPLE_MEMO_FILE);
          remote = peopleNormData(JSON.parse((got && got.content) || '{}'));
        }catch(e){ /* first save: the file may not exist yet */ }
        const merged = peopleNormData(remote);
        const localChanged = peopleMerge(merged, peopleGet());
        const remoteChanged = JSON.stringify(merged.people) !== JSON.stringify(remote.people);
        if(localChanged) peopleSet(merged);
        if(remoteChanged || !remote.people.length){
          merged.updatedAt = peopleNow();
          await relayCall('put', PEOPLE_MEMO_FILE, JSON.stringify(merged));
          peopleSet(merged);
        }
        peopleLoaded = true;
      }catch(e){ /* device copy remains the fallback */ }
    }while(peopleSyncAgain);
  })();
  try{ await peopleSyncP; }catch(e){}
  peopleSyncP = null;
}
function peopleEnsure(){
  if(peopleLoaded || peopleSyncP || !peopleSyncAllowed()) return;
  peopleSync().then(()=>{
    if(currentView === 'charm' && (charmTab === 'people' || charmTab === 'hiden') && !peopleEditKey && !peopleEditing){
      const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
    }
  });
}
function peopleVisible(){ return peopleGet().people.filter(p=> !p.del); }
function peopleFind(id){ return peopleGet().people.find(p=> p.id === id && !p.del) || null; }
function peopleSave(mut){
  const d = peopleGet();
  mut(d);
  d.updatedAt = peopleNow();
  if(!peopleSet(d)){
    if(typeof sheetInfo === 'function') sheetInfo('保存', '端末の保存容量がいっぱいで、保存できませんでした。');
    return false;
  }
  peopleSync();
  return true;
}
function peopleRerender(focusId){
  const y = window.scrollY; renderHumor(); window.scrollTo(0, y);
  if(focusId){
    const inp = document.getElementById(focusId);
    if(inp){ try{ inp.focus({ preventScroll: true }); }catch(e){ try{ inp.focus(); }catch(e2){} }
      try{ inp.setSelectionRange(inp.value.length, inp.value.length); }catch(e){} }
  }
}
function peopleAdd(){
  const id = peopleNewId(), now = peopleNow();
  const cats = {}; PEOPLE_CATS.forEach(([k])=>{ cats[k] = []; });
  if(peopleSave(d=>{ d.people.push({ id, name: '', c: now, u: now, del: 0, cats }); })){
    peopleOpenId = id; peopleEditing = true; peopleEditKey = null; peopleDelArm = null;
    peopleRerender('peoplenamein');
  }
}
function peopleOpen(id){ peopleOpenId = id; peopleEditing = false; peopleEditKey = null; peopleDelArm = null; renderHumor(); window.scrollTo(0, 0); }
function peopleEditMode(){ peopleEditing = true; peopleEditKey = null; peopleDelArm = null; renderHumor(); window.scrollTo(0, 0); }
function peopleViewMode(){ peopleEditing = false; peopleEditKey = null; peopleDelArm = null; renderHumor(); window.scrollTo(0, 0); }
function peopleBack(){ peopleOpenId = null; peopleEditing = false; peopleEditKey = null; peopleDelArm = null; renderHumor(); window.scrollTo(0, 0); }
function peopleNameSave(id){
  const inp = document.getElementById('peoplenamein'); if(!inp) return;
  const name = inp.value.trim();
  peopleSave(d=>{
    const p = d.people.find(x=> x.id === id); if(!p) return;
    p.name = name; p.u = peopleNow();
  });
  peopleRerender(null);
}
function peopleDelete(id){
  if(peopleDelArm !== 'person:' + id){ peopleDelArm = 'person:' + id; peopleRerender(null); return; }
  peopleDelArm = null; peopleOpenId = null; peopleEditing = false;
  peopleSave(d=>{
    const p = d.people.find(x=> x.id === id); if(!p) return;
    p.del = 1; p.u = peopleNow();
  });
  peopleRerender(null);
}
function peopleItemAdd(id, cat){
  const inp = document.getElementById('peoplenew-' + cat); if(!inp) return;
  const t = inp.value.trim(); if(!t) return;
  const now = peopleNow();
  if(peopleSave(d=>{
    const p = d.people.find(x=> x.id === id); if(!p) return;
    if(!Array.isArray(p.cats[cat])) p.cats[cat] = [];
    p.cats[cat].push({ id: peopleNewId(), t, c: now, u: now, del: 0 });
    p.u = now;
  })) peopleRerender('peoplenew-' + cat);
}
function peopleItemEdit(id, cat, itemId){
  peopleEditKey = id + '|' + cat + '|' + itemId; peopleDelArm = null;
  peopleRerender('peopleeditin');
}
function peopleItemCancel(){ peopleEditKey = null; peopleDelArm = null; peopleRerender(null); }
function peopleItemSave(id, cat, itemId){
  const inp = document.getElementById('peopleeditin'); if(!inp) return;
  const t = inp.value.trim();
  peopleEditKey = null;
  peopleSave(d=>{
    const p = d.people.find(x=> x.id === id); if(!p) return;
    const it = (p.cats[cat] || []).find(x=> x.id === itemId); if(!it) return;
    it.t = t; it.u = peopleNow(); if(!t) it.del = 1;
    p.u = it.u;
  });
  peopleRerender(null);
}
function peopleItemDelete(id, cat, itemId){
  const arm = id + '|' + cat + '|' + itemId;
  if(peopleDelArm !== arm){ peopleDelArm = arm; peopleRerender(null); return; }
  peopleDelArm = null; peopleEditKey = null;
  peopleSave(d=>{
    const p = d.people.find(x=> x.id === id); if(!p) return;
    const it = (p.cats[cat] || []).find(x=> x.id === itemId); if(!it) return;
    it.del = 1; it.u = peopleNow(); p.u = it.u;
  });
  peopleRerender(null);
}
function peopleBandKey(ev, id, cat, itemId){
  if(ev.key !== 'Enter' || ev.shiftKey || ev.isComposing || ev.keyCode === 229) return;
  ev.preventDefault();
  if(itemId) peopleItemSave(id, cat, itemId);
  else peopleItemAdd(id, cat);
}
function peopleCount(p){
  return PEOPLE_CATS.reduce((n, [k])=> n + (p.cats[k] || []).filter(it=> !it.del && it.t).length, 0);
}
function renderCharmPeople(){
  if(typeof damplowPersonalVisible === 'function' && !damplowPersonalVisible()){
    return { html: '<div class="empty" style="margin-top:26px">この画面は本人接続の端末だけで開けます。</div>', wiring: [] };
  }
  peopleEnsure();
  const person = peopleOpenId? peopleFind(peopleOpenId): null;
  if(!person){
    peopleOpenId = null;
    const list = peopleVisible();
    let h = '<div class="hidencrumb">秘伝書 › <b>人物メモ</b></div>';
    h += '<button class="gsec hidenback" onclick="setCharmTab(\'hiden\')">‹ 戻る</button>';
    if(!list.length){
      h += '<div class="pfmemotext pfmemoempty" style="margin:12px 4px">まだ誰もいません。「人を追加」から名前を入れて、好きなことや覚えておくことを書いていけます。</div>';
    } else {
      h += '<div class="peoplegrid">' + list.map(p=>
        '<button class="peoplecard" onclick="peopleOpen(\'' + p.id + '\')">'
        + '<span class="peoplename">' + esc(p.name || '名前未入力') + '</span>'
        + '<span class="peoplecount">メモ ' + peopleCount(p) + '件</span>'
        + '<span class="peoplegogo">›</span></button>').join('') + '</div>';
    }
    h += '<button class="pfmemobtn peopleaddbtn" onclick="peopleAdd()">人を追加</button>';
    return { html: h, wiring: [] };
  }
  let h = '<div class="hidencrumb">秘伝書 › 人物メモ › <b>' + esc(person.name || '名前未入力') + '</b></div>';
  h += '<button class="gsec hidenback" onclick="peopleBack()">‹ 戻る</button>';
  if(!peopleEditing){
    /* v7.591: profile view first; editing lives behind the
       translucent pencil button at the bottom right */
    h += '<div class="peopleprofile"><div class="peopleprofilename">' + esc(person.name || '名前未入力') + '</div>';
    let shown = 0;
    PEOPLE_CATS.forEach(([cat, label])=>{
      const items = (person.cats[cat] || []).filter(it=> !it.del && it.t);
      if(!items.length) return;
      shown++;
      h += '<div class="peopleprofilecat"><div class="peopleprofilelabel">' + label + '</div>'
        + items.map(it=> '<div class="peopleprofileitem">' + esc(it.t) + '</div>').join('')
        + '</div>';
    });
    if(!shown) h += '<div class="pfmemotext pfmemoempty" style="margin:12px 2px">まだメモがありません。右下の鉛筆から書けます。</div>';
    h += '</div>';
    h += '<button class="peopleeditfab" aria-label="編集" onclick="peopleEditMode()">'
      + '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>'
      + '</button>';
    return { html: h, wiring: [] };
  }
  h += '<button class="gsec hidenback peopledonebtn" onclick="peopleViewMode()">完了</button>';
  h += '<div class="pfmemopanel peoplenamepanel"><div class="pfmemobandrow">'
    + '<input id="peoplenamein" class="pfmemoband" type="text" maxlength="60" placeholder="名前" value="' + escA(person.name) + '" onkeydown="if(event.key===\'Enter\'&&!event.isComposing){event.preventDefault();peopleNameSave(\'' + person.id + '\')}">'
    + '<button class="pfmemobtn pfmemobandbtn" onclick="peopleNameSave(\'' + person.id + '\')">保存</button></div></div>';
  PEOPLE_CATS.forEach(([cat, label])=>{
    const items = (person.cats[cat] || []).filter(it=> !it.del && it.t);
    h += '<div class="pfmemopanel peoplecatpanel"><div class="pfmemobandrow">'
      + '<textarea id="peoplenew-' + cat + '" class="pfmemoband" rows="1" maxlength="4000" aria-label="' + label + '" placeholder="' + label + 'を追加' + (items.length? '（' + items.length + '件）': '') + '" onkeydown="peopleBandKey(event,\'' + person.id + '\',\'' + cat + '\',null)"></textarea>'
      + '<button class="pfmemobtn pfmemobandbtn" onclick="peopleItemAdd(\'' + person.id + '\',\'' + cat + '\')">追加</button></div>';
    items.forEach(it=>{
      const key = person.id + '|' + cat + '|' + it.id;
      if(peopleEditKey === key){
        h += '<div class="pfmemoitem peopleitem editing"><textarea id="peopleeditin" class="pfmemoband" rows="2" maxlength="4000" onkeydown="peopleBandKey(event,\'' + person.id + '\',\'' + cat + '\',\'' + it.id + '\')">' + esc(it.t) + '</textarea>'
          + '<div class="pfmemorow"><button class="pfmemobtn on" onclick="peopleItemSave(\'' + person.id + '\',\'' + cat + '\',\'' + it.id + '\')">保存</button>'
          + '<button class="pfmemobtn" onclick="peopleItemCancel()">やめる</button>'
          + '<button class="pfmemobtn pfmemodelbtn" onclick="peopleItemDelete(\'' + person.id + '\',\'' + cat + '\',\'' + it.id + '\')">' + (peopleDelArm === key? '本当に削除': '削除') + '</button></div></div>';
      } else {
        h += '<div class="pfmemoitem peopleitem"><div class="pfmemotext">' + esc(it.t) + '</div>'
          + '<button class="pfmemobtn pfmemoeditbtn" onclick="peopleItemEdit(\'' + person.id + '\',\'' + cat + '\',\'' + it.id + '\')">編集</button></div>';
      }
    });
    h += '</div>';
  });
  h += '<button class="pfmemobtn pfmemodelbtn peopleaddbtn peopledelbtn" onclick="peopleDelete(\'' + person.id + '\')">'
    + (peopleDelArm === 'person:' + person.id? '本当にこの人を削除': 'この人を削除') + '</button>';
  return { html: h, wiring: [] };
}

function renderHumor(){
  if(typeof stCaptureDraft === 'function') stCaptureDraft();
  const v = $('viewHumor'); if(!v) return;
  if(charmTab === 'actress' && !actressUnlocked){ actressLockLoadSounds(); v.innerHTML = actressBackHTML() + actressLockHTML(); return; }
  if(charmTab === 'actress' && actressPrivateState !== 'ready'){
    actressPrivateEnsure();
    v.innerHTML = actressBackHTML() + '<div class="empty" style="margin-top:26px">' + (actressPrivateState === 'error'? '読み込めませんでした。同期できている端末で開き直してください。': '読み込んでいます…') + '</div>';
    return;
  }
  if(!guideData && !guideError && charmTab !== 'humor' && charmTab !== 'survival') guideEnsure(); /* v7.547: no re-render killing the talk video iframe */
  let html = '<div style="display:flex;justify-content:flex-end;margin-bottom:2px"><button onclick="setCharmTab(\'actress\')" aria-label="Secret" style="width:38px;height:38px;border:none;outline:none;box-shadow:none;background:transparent;color:' + (charmTab === 'actress'? 'var(--accent)': 'var(--muted)') + ';display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent"><img aria-hidden="true" alt="" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJMAAACTCAMAAAC9O9snAAADAFBMVEUAAAAAAAAAAAICAAEDAgEGBQUKCAYQDg0YFhQbGBYrJBkxLyxENyJEQj5NT1FkTCNoXk1wVip2WyqAdV6CgYCEaC2XmJ2lgTCriDKup5Svr7Sxjze5ub66ljfBnjvHpTzKqT7KqUDLpkDLpzzLqD/Lqj/MqUDMqkHOq0HQrkLSsUnXt1Dbvljc063kz3jn2Zfy684AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACLNtumAAAAAXRSTlMAQObYZgAAFCJJREFUeNrtnAt3o7iyhdsGwgX8IH7BNUHijXgcJ///191dJYGdnpk+WbbTs+5arUk7aU86/ryrtKskQX78+DP+jD/j/91wFjfDdtzFv48U/IUp+HclCgLPDdafBp4KaPxLCgWO61jB+adxWpNgrvv7gXzfcxbe4XA6vZkxQ+3Xm/Xa97zlb5do4W7W4fnt4zpuwd7CxWLp/04kF4kc7onh43a8aS4GO2zWnuP7vxHJWx/A85noKpaRa7NcuL8r16HS5u1T1D6mnHqbvzqfTocwDED1WwzACQ6ntxsaZM+sjubiZ99AtfGd5W+QyvM2p0mkK8mc22/nW6UOB2+x8L9fpcVBI73955MDEJD+uDKdzgeEz/5mpfxFOAXu7fx2/puhDYujd8L0O+wDd/GtJTDw1qe388dPTCcDc/2klcJXFL7A+lalXFQSA3QjzIEGPhHcaQriFL7TaeO5y+9jCmACjDRn9Wm/IaCQH5nMPD/nFKTar5dO8PJNSO7mwEyTQFBoH+43YRhuMMKQqc4Hjt55mpT0TahE38Rke2eeciaTOGb7zU2fEh7Cq1STUvRdKNjBy8t3GJO75il3zW049SFcr71p+GsodjidbpPKyOk6m5fvSKbwTEwcD/1KG1YpsBe2ZdGH47jeZn84nG6EOuk54NnuNwgVOGyWOkeYCCm0cWz85ywsyzS/7nq9P0xU5zl4h7Wz+IY893zuBd5Meu+R2xv0UUuAOAE3vRguEDcUwPNMpaE2trV4OpProsxNTIc9qcRRcz0/WL9MY4P65gFwczp/VgomtVg/mQlRodJrfAmvEq43AcUNrdTLzdgEvrPww004+Tr9C2LaBItnTz3LYp20SvzG14FDSMHLT2MPVBjZ4VYp+n58+5OhbNs7Te5NjRElEK3mgvDlLyNAgmH6XTOKdQXqwnsqFGJ3LSik0tpzHdv1ryTztwLKLGluoPYhCozlPtOkYJjB6TaZ1mvXwmus/0LEUPApmPrt1Nsf1mha3GemueuGc+jYmcBkO5b/N0RMhelnDP3N2MF+s3kyk+OG55uaSkyObbkv/8AEg7WC8DZ2qEPwiSfrdJg73ROFznccTtm/JdJbG8HBVEaT5GB6qpUTE5sTuQ06kzV+vm0Fv2DyF1hMmNpIS9B9uHFt2ObzoFznYMov5Sug/AVkCv8RCZ275e0Pc6NFoUM+2e4ToViniQlOQHGw1r9AIvNAlhv3gDHs4fsQ6oluAJ0+rjqBCTrZv2TCatnZzI5GNkvlxXpix8Kxm6YdGmzOp18y4Z9Q9647m7NubQJUqGfm00mv2b7O9AONwNvH1fopCZ/L5J7mPoXsaeM7th38EomZtDedDoZp8Vymw/Se6ceHxOSsf83kzUzcrYQmn56q09s07fZhuCadvshkWuXDd+h0XYSEunn6CtOHUeqkY7d8euxMPhGUv3S+Frupbs9e8ONbvCBc7zGFvqBTcH6bll66WX4ukxWeP6bVGrrttbf8SuxmJhKKOtOnMtnENM07xGH2p/+iE78PRoKFPF2neZd5qsFfYIKp6e0fbrrCJzMtwjfeKThxuq6/xkSxm3388PR8skPO8dP047/MNE9W9szFU+fdntNVp8b+q/l0upl3iB0803sek6e94I3WIlzviCn4gk43y69n+5NvsU5m52avc9z1g+BLPq7n3VNj53hQZT/1QuR+B+i0pB2VpeO6hPZ3p4jEpPcZD+adPI2Jjg49xzH1bioTnr3FWK1WPhpKHo7zE5Znr8/TDvFUW57ChAXwYuENoXUwu27848OD5+yOxyg+0vB545CaXZe+CAI+I/M8a6otZ2Mgz2EiEfxj8n5YbM6TUGitsVazXndRGsUYMuJxfHWd6bza8/iPqS1Tq/IcpmDh+qvj+/v7/3oO7xeQTvvwsF66q10UiYSh4igtokRFOwyK6NbTZ+i8mz5tkmumxxedrmtH75cLmN6TV8/T7dPec31vi7hBG/CkSZQkMeBUHCciwTNCvG5XWyQamMzE0NMOtcXZ/9o/vnC6Yh/fPzTTZTxSylDe2LZHGBFoUhmleZyWadKmgEnjNBaJEHGaJkniL9bGM89mcx9MG4+m6SO55L7TscF/GOpy2WNAEnwMedEPg8JDLoZW9moYepGKPE1EnxYiKqRoiUnv7J30opBip/3DuRvKcbbHcT5efZ/GhYS7jCM++IE/D93Ao1dtMbSiE1KIFcVuPnThemch7J7vWZgAd9rA8th34/vl0xm0YRqvA0zDOPRD3w9mjPoZ3zZMZ+Mg0GlLM3SL+XnnNRHO8qjavq+H4fIJSqfXcBkBccEXw8g0ShHOzDWM4aQT+1PIsdvSzEiOzp1K2TaY5Egv38+aGKYpkhw2kJEu/DhOWKTfcbXW+43aC9buckUyYXZuV/Zdl9osl8tjo8bL+4XjBTWESPM2F/FVNjKKCw2NcftI7+Do+4e3k2lVUIR8GEjaFfCQrX1X14IJcuzqccpsvEZf9IWUIpGgA9+niF50rl9jR4pdLr6356ChVDs+PK3ouyJF/KCT/3KfTn0/XubZNlAaZ6UaGpliRJRMLAdlPaI5WcZExohHKtMrGttj0iK+LWXUEUzevUz4yRPT+1iWTZbJrM+Lru5UU5ZlGushJjknN2M2TrNej7bN2TLKGPHb7u5kothddUIgxnLoZd9JVRVD2amyGPqm71SBOMpOf+40FkJJwn3oXONk5NFXMoVKr8fjA0xFN8cOk6zs+1J1clTZWJd1VvYKTLIsEqEaKiZJItpCFuwMFw0H2f7DsxQhHjqJuKG3QZezcu46OSMm2Q8GaiRbHPF3iWiMbTt2+EJmZVZWzJSknSyKOKWpzpW4HcZJJVZslCJNjq+v29ct2gcwre9kEtfY4d3Dq1Vf4nGsq76toJFEglSVUnXTNCqJlZKRRF2JqQijINetlKnkwPUihkTb7e64e91x7O7VSQ2zF0D6UvV4+bKrs7rK6qbCUC0eANRURVZIfCXLJkV+YWrGqUzSCj1CK2iaJtT17V7xscPH6r7TfWIq+yvTmHWDRKnJZKeyipHyPGvahgejFVCrUalQSkSypNxPY5Uk6BZSEYNox7E7Uuzsu5mUGucqciF76vMcpb+TTVnlxFQ3dV1PUDkr1nSg6oqmE2nXSfoKRAkxERD1ojzvrHuZ2macW5RuUBI51XYqz9QgAUSjbltiAlllotgUbSqhFNRqFCxMdI2qRcQ6kVREda9OloXacvXxcYRRln0uZTaoCrJkGgpMLBVBNZpKdUp1IlFdmpRVnBSYlFGMOXekD4Btad5Z9zL1VN8NE3qTvpQSGS4x1yYkQNVZVvOgZymjMFrVNrUSaZV1SaRStKYpdCKNXjWTfTdTmU06vZOLZ+XQ5VnGM07j4KGqe6WhsqrMOLmqJs8p+VtVVTKXECzl2HHcjjzv7mOi/qnOBsM09mM3jGWbyyyvJqYc/Thyvqvr1giVsWb0f1sIBa8QSYd86mAJx63JJeT6I0x9p5ngBDBKmDgZeZ5PSFk3thl8K+vbfGbC0JHlnK8qkSRYNSSUT7tdxA71+lDs5HiZugJ4cdd3bZ9dmdp2QM4jZ7qWpGIBDZTWEr0DJEKxwWKHE/xIKj3GhIJLUFSA+/cxU0hnUoDD17ZVLlHV+h4yIddaUP3EhH6mkZVCmkMo8gJNxEx3eYHjzH0mtxsXrBemZKIpX6n0GFHLtkLKQMEKSV4yU8XRy7ICPlXHQhWl9oLdDHWvTljwzLUFTEgtWJNRgNxICbzK1sYicieGAeY51IxjvgVfNDH7pohVyvnEqfRw7ExPd6HVC1QqwUJCUTrXVYJX2PpYsFvOtpYlR7aaoTjfcqp/lZSRELoCX5nsR30cq5Me9Q41eMgq8uy2khFUWvk8PCfuENfK5FN1hWrIDEqRo6M6vl6R7s0n8oK5LyAzQJspa9Vg1rdNW2AGbTURlgDuNikytAu3CZ7ltRTULMAxpYmdGdt7dTJMl3ezP4AlAhpemaHqIiYtQkEqrbZE5i38tMbcu2VCnRFxicqnuj6NhNGJs3z7iE7VtafrYU8NVlJdBqa27inBgbRLjiSV5RUdF5gbnRDlFjUvpsXDHDvUYaoxD/QFBTXVXIDBNAx4mZ5mGCmFXh9M2yTinFp6bcdl5TZ28FR0UGmTpuiJqd5R//RqmB6owQaKexVU4LLr69wwRaRTpJkWXt6ZQjxRMROWV4hdl8Ycu93rk7zgcjFLcxS8Vvs4slxFx+h1RcFjJtvHjOSg1pkZ6BlqlaYdvKDEKis56i6F1gi7R2pwNzNd0M8plde6RQEU1iFxbLyAdBr7n5koxug3pUjSNOfYbbn3pbr3SOywwudtFbS+pezoZfHuyTSbvk1ScTR2YHuHS5PpnvMnphiVJ06499UF71GdymLUu3I075DinN7o3VDxMSVpnc1KucHhva2HLpuQdN/ZEBN6Jyz5IjBtaX9f59RDnqmZyDIHMDFSyy1b3hRDirdNTNbq4x29Zt/lk0oTU0f5FIu+SjQT95mvu8d8vCYmmnWXnrpasyLg5kn2Kd4zMS1Wlx6LGd2eX5Hg9q2sRKqwtqLYbXm5eTw+4E/MlDETSYW1XdWaJpdfvOomJms1Stnmn5lI0LbpKHKqSjl221svWNw/76bel+pdjZYkn5nyhph8zZSrvp2IJiSsXVSMdWciemGYtBE81o8zE6h4f7dG65bNTK0cxG7H885aX7A8YaTKMLXUEcTwTIlVp5QF+fhqMqfdQzrJzOyxYt6psReSmsmMqdpqiLaayd5cmpY8MruRqVEyzetORZTlcRrNPr7bPaOnMy0d7WBkPLP4Rfv+ODGtR7KuWx9oCapDvatFheJCh2o3vcrrI+tg1fGeGHl5j06ln2o/5jlaX5PivuOJ0sw1zYTVJjK8a5VMQCQknRbd9k/4d/fmk3WULc872mfuYeNlNjOhCaGtLdNm+ompwDUXw4qzLhWdTDLKcTpXi//K9HJvTzeatqAb4NNX86lJJ8Pku4tkkHU2MXGVrpUsVItckl1Be3aYd5+Y7Htu5OCzDdrPBBX1T0OLZQve9pTCQnd1HDw7GfLeJP+02QIetHRNIrsUK8509qcd2LaP6FSRFyDHqfWl5V3WTeUfTLBk3/W0TqPMqQy22qXSnCRqaaMTrgkXT37Ocdu+m6nlYwL6w/uGLTW0HCLqfnd0cE5+43sUu5o27Si98zyRKL2CdulQ8ESazLuZN0zO+j6moqWW4J1ih5Wu7KdMJi8a+iLvUz4UPh5Fz90nx6zl2BGTSJBUyHDenEbsOHLbnV632Pcx7QTXllHnOIoLrTWN/+TdQPpR/ymxDjBMus7VqoBQtMeTikq0knI81UzGNMFk3ckkh3E6DcMqmGyAbVOvEqTMpw19JQnJ5DbxohuQ6J1KSvBe0IE29wWaaEs5ftcGOdeWQfe+sIShVKgfmHeZDhInc5sR2KC0SrzjqhR5ODI7qXhTE91vGvPe4VYTTUz36KTPgAY+nCCdSqwC2C+vTLxgyEtYaTMxqSqWMIokVTVWmzVhRWmR8L6K2cTQNfhepp3kvuCi9+kw7RTtYN7opJcx2pFoTwyzrkklZmUqaBOzayMsN6uU9sRo3bLlHXLSCZZ2D5NlWa+xGKej+3HoZDdk5vUpcbixy+ft35a2MHnLHgmHtWaCOgeaFKvOhIJ39YKVzqc7mFzXdldF3ZuJN9BGfXtFykRVFYAqzD4iQiol+VOBR8ozIUqR0lFLLOiSjYR7FY4dbcjcx/QjsJd+FAnexbiMSBpF1QMrFplTNYuLWpmTg4qDRgdTDbdyGf5v3sVpL2NVCjqnik1foA83sLSwHeuu+0q8hfe6i2SLpKKDsi7rFXqDuoilyiUtANIMJEofAlGGFS2dmlU15l6jmlYKOjxL0wj+FEeaibOJ88m+j8lxXJ8ul5FdO9CODSqeKskTVBrTYUpcNVh9szgCFlDTkRQdISSAUaqn86iKWidYfQKm1VZLtVohds59TLSl6fiwX9Q1iYSNcxnDORPR1lLkgKIBpqyikygsUzpm6hp8h8oErcrjVMZ0iMDXbAFppevLyr+b6Udg0ZU4Lm098BUUdPmVxOuLGBkjWaSO2BqF1IdYXZ7VlYBZUhWma4/aJknoeJF12lLYiGhFdxFZ996nZHkLy3b1jbYYR3rDkAxTvEhkw3VWKmnMCEUuRtVN6flUKoIkkST1BYnJJ7paa+XTPWn335zrBYFnLpJbLvi6PiRHhGmUYDZJOr+URKakbHJFvXfXdE0D5EhWLfVyaAtioesd+RJd/LACku0+cNPiy0vI1xW66C4cvlDMc1d0ySFfSAfVRArrLtIujTsJIoHqQtlHF42ldAFXjJDjjURH0khfPenYD945ZW5nW7uuo28CXi69Fe2tIj0ox6KIDvDx2qKEeOhLSDzUN0HMsY4cZAITXyKCrnRpO4tg//hFkS90cb3DibWAYjaF0nbhgBE0o7Kv0QCHwOa0yETDm+I5ujaRyQ0TNHKoT3nCPUqfbrelONJwaDMaf/Bqel4qiiYdrmCmkTYUNTxBf6N5t1p5hLTw1k++K5eo6NIhB2mBSFo6nIglDIMGX0BKJ8AiZrekv9IDL3IciGw9RaR/0mwTeHzlqsU3nePDce0Vlg4x5xcpRNck6bEjB4BIlu2/fNPvMpjYNkEQ0B2tTEZ55vJhB+XOdsd5ZC68XXmezXELvxPpdlKSXdAU19lPvzjAgteuVny2eaSLsJylTTfwfz/SPCn/B2O/8YPAMelv8fRyVtOATVJwg8NvQrqdlPQrA1DNXJeuqHaIcElRtUg/nm+/Cenv6MjO9MXu9OsWQES/0Wv/LxD9xLYO93sEVF/yrn+lwI9/efzlfv0ff8af8Wfo8X9jn/5JM2IdLQAAAABJRU5ErkJggg==" style="width:28px;height:28px;image-rendering:pixelated;display:block"></button></div>';
  const secs = CHARM_SECTIONS.filter(s=>{ try{ return s.hasData(); }catch(e){ return false; } });
  if(!secs.length){
    html += '<div class="empty" style="margin-top:26px">まだ集まっていません。<br>書籍の中身を吸収するたびに、ここに増えていきます。</div>';
    v.innerHTML = html;
    return;
  }
  if(charmTab !== 'hiden' && !secs.some(s=>s.key===charmTab)) charmTab = secs[0].key;
  /* v5.82.35: the tab bar is the artist page's own .dtabs — compact
     pills that hug their labels (padding 5px 12px, min-height 32px,
     12.5px), NOT the .bizpills chunky ovals (9px 16px, 48px,
     13.5px) the v5.82.31 build borrowed (his verdicts, 2026-11-26:
     「野暮い」「文字の周りの余白が多すぎる」「ピルタブスクロール
     できない」). The .bizpills row could not scroll at all: its
     touch-action is pan-y and the segment-drag system (SEG_SEL)
     captures horizontal drags on it. .dtabs is the app's working
     native scroller — touch-action pan-x (v5.82.57), excluded from both
     the segment drags and the swipe-back arming by name — so the
     row scrolls sideways with the same right-edge fade (.more,
     wired by wireDTabs) as the artist page's tab bar. */
  /* v7.544 (2026-12-28 12:20): top row is ステータス and
     秘伝書 only. Everything that used to sit beside ステータス
     lives inside 秘伝書 — a card list to enter, then the same
     pill row to move between them. Secret stays on its lock. */
  /* v7.546 (2026-12-28 16:15 「大きくジャンル分けしよう」
     → 4ジャンル提案 →「一旦そうしてみよう」): 秘伝書の中身を
     心の型／人との関わり／見せ方／男女に大きく分ける。
     抱える問題は心の型へ。未知の項目は押し込まず「その他」。 */
  const HIDEN_GENRES = [
    ['心の型', ['dankoe','mindset','capital','nerves','problems','shitto','junansei','machiavelli','williamjames','himmel','neuroplasticity','jikan','tairyoku']],
    ['人との関わり', ['sociality','society','artistsocial','stature','survival','tachiba','nigemichi']],
    ['見せ方', ['humor','wit','culture','cultivation','aura','selfproduce','dignity','character','models','lie']],
    ['男女', ['allure','courtship','sex','episodes','sextalk','topicbook','experienced','homeinvite']]
  ];
  const hidenAll = secs.filter(s=> s.key !== 'actress' && s.key !== 'status' && s.key !== 'diag' && s.key !== 'people');
  const hidenGrouped = HIDEN_GENRES.map(([g, keys])=> [g, keys.map(k=> hidenAll.find(s=> s.key === k)).filter(Boolean)]).filter(([, items])=> items.length);
  const hidenRest = hidenAll.filter(s=> !HIDEN_GENRES.some(([, keys])=> keys.includes(s.key)));
  if(hidenRest.length) hidenGrouped.push(['その他', hidenRest]);
  const hidenSecs = hidenGrouped.flatMap(([, items])=> items);
  const inHiden = charmTab === 'hiden' || charmTab === 'people' || hidenSecs.some(s=> s.key === charmTab);
  if(charmTab === 'actress') html = actressBackHTML();
  else{
    html += '<div class="dtabs">'
      + '<button class="' + (charmTab === 'status'? 'on': '') + '" onclick="setCharmTab(\'status\')">ステータス</button>'
      + '<button class="' + (inHiden? 'on': '') + '" onclick="setCharmTab(\'hiden\')">秘伝書</button>'
      + '<button class="' + (charmTab === 'diag'? 'on': '') + '" onclick="setCharmTab(\'diag\')">診断</button></div>';
    /* v7.552 (2026-12-29 12:02 「ここマインドセットとかの
       タブがあるところ消してここに章の中身のタブを持ってきて」
       「で一番左は前に戻るボタンね」): the item pill row is gone
       from a 秘伝書 detail screen. The chapter tab row that used
       to sit just above the body moves up into its place, with a
       back button (to the 秘伝書 card list) at its far left.
       Switching items goes through the card list. */
  }
  const sec = secs.find(s=>s.key===charmTab);
  hidenGrouped.forEach(([g, items])=> items.forEach(s=>{ charmHidenGenreOf[s.key] = g; }));
  /* v7.594 (2027-01-02 23:00 「人物メモはここの一番下にうつして」):
     人物メモ leaves the top tab row and sits as the last heading
     under the 秘伝書 genre headings; tapping it opens the people
     list. The count is people. On a device where the personal
     area is not visible the heading is not rendered at all. */
  const peopleHeading = (typeof damplowPersonalVisible !== 'function' || damplowPersonalVisible())
    ? '<button class="subhead hidengenre hidengenrebtn" onclick="setCharmTab(\'people\')"><span>人物メモ</span><span class="hidencount">' + peopleVisible().length + '人</span><span class="hidengenrechev">›</span></button>'
    : '';
  if(charmTab === 'hiden') peopleEnsure();
  const out = (charmTab === 'hiden')
    ? { html: hidenGrouped.map(([g, items])=> '<button class="subhead hidengenre hidengenrebtn' + (charmHidenOpenGenre === g? ' open': '') + '" aria-expanded="' + (charmHidenOpenGenre === g) + '" onclick="charmToggleHidenGenre(\'' + g + '\')"><span>' + g + '</span><span class="hidencount">' + items.length + '件</span><span class="hidengenrechev">›</span></button>'
        + (charmHidenOpenGenre === g
          ? '<div class="hidengrid">' + items.map(s=> '<button class="hidencard" onclick="setCharmTab(\'' + s.key + '\')"><span class="hidenname">' + s.label + '</span><span class="hidengo">›</span></button>').join('') + '</div>'
          : '')).join('') + peopleHeading, wiring: [] }
    : sec.render();
  if(inHiden && charmTab !== 'hiden' && charmTab !== 'people'){ /* people carries its own crumb/back */
    const genreOf = (hidenGrouped.find(([, items])=> items.some(s=> s.key === charmTab)) || [''])[0];
    const crumb = '<div class="hidencrumb">秘伝書 › ' + esc(genreOf) + ' › <b>' + esc(sec? sec.label: '') + '</b></div>';
    const backBtn = '<button class="gsec hidenback" onclick="setCharmTab(\'hiden\')">‹ 戻る</button>';
    /* The row holds buttons only (charmSubNavHTML); if a nested
       div ever enters it this match must be revisited. Back sits
       outside the scrolling row so chapter scrolling can never
       carry it off screen (harsh critique, v7.552). */
    const rowM = out.html.match(/<div class="gsecrow charmsecrow"[^>]*>[\s\S]*?<\/div>/);
    if(rowM){
      html += crumb + '<div class="hidenchapwrap">' + backBtn + rowM[0] + '</div>' + out.html.replace(rowM[0], '');
    }else{
      html += crumb + '<div class="hidenchapwrap">' + backBtn + '</div>' + out.html;
    }
  }else{
    html += out.html;
  }
  v.innerHTML = html;
  /* the era view's wiring pattern: pair each header portrait
     holder with its work so the observer can hydrate it on
     approach. Scoped to .charmph so the reading layer's guide
     figures (wired by wireBizFigs below) never enter the pairing. */
  v.querySelectorAll('.charmph .imgholder').forEach((span, k)=>{ const w = (out.wiring || [])[k]; if(!w) return; span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); });
  /* v5.82.39: the same pairing for the ロールモデル grid, scoped
     to .modelgrid so the two holder families never cross. */
  v.querySelectorAll('.modelgrid .imgholder').forEach((span, k)=>{ const w = (out.modelWiring || [])[k]; if(!w) return; span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); });
  /* v5.82.53: same pairing for the ユーモア speaker grid. */
  v.querySelectorAll('.spkgrid .imgholder').forEach((span, k)=>{ const w = (out.spkWiring || [])[k]; if(!w) return; span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); });
  v.querySelectorAll('.actgrid .imgholder').forEach((span, k)=>{ const w = (out.actWiring || [])[k]; if(!w) return; span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); const ph = span.closest('.ph'); if(ph){ ph.style.cursor = 'pointer'; ph.addEventListener('click', ()=>{ if(out.actDetailMode){ const g = (out.actImgs || [])[k]; const mem = (out.actMembers || [])[k]; if(mem && g) setActressMain(mem.id, g); return; } const url = (out.actUrls || [])[k]; const nm = (out.actNames || [])[k]; const target = url || (nm? 'https://missav.ws/ja/actresses/' + encodeURIComponent(nm): null); if(!target) return; location.href = 'brave://open-url?url=' + encodeURIComponent(target) + '&private=true'; if(target.indexOf('pornhub.com') < 0) setTimeout(()=>{ if(document.visibilityState === 'visible') window.open(target, '_blank'); }, 1200); }); } const fig = span.closest('figure'); const cap = fig? fig.querySelector('figcaption'): null; if(cap && !out.actDetailMode){ cap.style.cursor = 'pointer'; cap.addEventListener('click', (e)=>{ if(e.target.closest('label')) return; const pli = (out.actPlItemIdx || [])[k]; if(pli != null){ openPlaylistDetail(pli); return; } const pri = (out.actPlRecIdx || [])[k]; if(pri != null){ openPlaylistRecDetail(pri); return; } const mem = (out.actMembers || [])[k]; if(mem) openActressDetail(mem.id); }); } });
  v.querySelectorAll('.actgrid .imgholder').forEach((span, k)=>{ const code = (out.actPlCodes || [])[k]; if(!code) return; const fig = span.closest('figure'); if(!fig) return; let lpTimer = null, lpFired = false; fig.addEventListener('pointerdown', ()=>{ lpFired = false; if(lpTimer) clearTimeout(lpTimer); lpTimer = setTimeout(()=>{ lpFired = true; showPlDeleteMenu(fig, code); }, 550); }); ['pointerup','pointercancel','pointerleave','pointermove'].forEach(ev=> fig.addEventListener(ev, ()=>{ if(lpTimer) clearTimeout(lpTimer); })); fig.addEventListener('click', (e)=>{ if(lpFired){ e.stopPropagation(); e.preventDefault(); lpFired = false; } }, true); }); /* v5.82.94: tap a photo to open her missav page in a Brave private tab (brave:// open-url with the private arg, his call); falls back to a normal browser open if Brave does not take over. v5.82.110: the whole caption (not just the name text) opens the detail page — the name alone was too small a target and sat right above the 好き label (his report); playlist jackets carry their own URL in actUrls; in the detail page a grid photo tap swaps the large photo instead. */
  v.querySelectorAll('.actmainph .imgholder').forEach((span)=>{ const w = out.actMainWork; if(!w) return; span._work = w; if(imgObserver) imgObserver.observe(span); else hydrateImg(span, w); });
  /* the tab bar's fade + the dtabHighlight treatment: if the
     selected pill sits off the right edge, slide the row so it
     shows (a cross-reference jump can land on a late tab). */
  wireDTabs(v);
  const cb = v.querySelector('.dtabs');
  if(cb){ const on = cb.querySelector('button.on'); if(on){ const br = cb.getBoundingClientRect(), r = on.getBoundingClientRect(); if(r.left < br.left + 2 || r.right > br.right - 2) cb.scrollLeft = Math.max(0, cb.scrollLeft + (r.left - br.left) - 12); } }
  /* v5.82.36: same treatment for the section pill row — a
     persisted late selection （九、… etc.) must not sit off the
     row's right edge when the tab re-renders. */
  const sr = v.querySelector('.charmsecrow');
  if(sr){ const son = sr.querySelector('button.on'); if(son){ const sbr = sr.getBoundingClientRect(), srr = son.getBoundingClientRect(); if(srr.left < sbr.left + 2 || srr.right > sbr.right - 2) sr.scrollLeft = Math.max(0, sr.scrollLeft + (srr.left - sbr.left) - 12); } }
  /* v5.82.33: the reading tabs carry guide figures — wire their
     tap-to-enlarge the same way the guide and biz views do. */
  wireBizFigs(v);
  wireLazyThumbs(v);
}
/* v5.82.145: the 時代 page opens with a portrait of the era
   itself (his call — renamed from 時事， opening line his).
   Static text in code so the news harvest can never overwrite
   it; the 問いと作家 themes block files in below it. */

