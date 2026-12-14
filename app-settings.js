/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= settings ================= */
const THEMES=[
  { id:'sumi', name:'墨', chip:'linear-gradient(135deg,#000,#26262b)' },
  { id:'ocher', name:'オーカー', chip:'linear-gradient(135deg,#16110b,#d9a441)' },
  { id:'spandrel', name:'スパンドレル', chip:'linear-gradient(135deg,#0e100e,#c9cfae)' },
  { id:'kinari', name:'生成り', chip:'linear-gradient(135deg,#f1ebda,#faf6ea)' },
  { id:'wood-wenge', name:'ウェンジ', chip:'var(--tex-wood-wenge) center/cover' },
  { id:'wood-teak', name:'チーク', chip:'var(--tex-wood-teak) center/cover' },
  { id:'wood-walnut-smoke', name:'スモークウォールナット', chip:'var(--tex-wood-walnut-smoke) center/cover' },
  { id:'wood-sugi', name:'杉', chip:'var(--tex-wood-sugi) center/cover' },
  { id:'wood-hinoki', name:'檜', chip:'var(--tex-wood-hinoki) center/cover' }
];
function applyAppearance(){
  document.body.dataset.theme=DB.settings.theme;
  document.body.dataset.fontsize=DB.settings.fontSize;
  document.body.dataset.fontfamily=DB.settings.fontFamily;
  document.body.style.fontFamily='"DotGothic16","MS PGothic","Hiragino Kaku Gothic ProN",sans-serif'; /* v5.18: dot everywhere (Shoma 16:33); font picker previews keep their own faces */
  ensureFontLoaded(fontFamById(DB.settings.fontFamily));
  document.body.style.setProperty('--lh', lineHeightById(DB.settings.lineHeight).val);
  const tc=document.querySelector('meta[name="theme-color"]');
  if(tc) tc.setAttribute('content', ({'kinari':'#f1ebda','wood-wenge':'#100d0a','wood-teak':'#150f0a','wood-walnut-smoke':'#110d09','wood-sugi':'#160f07','wood-hinoki':'#140f0b'})[DB.settings.theme] || '#000000');
}
const SICON = {
  cloud: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABNElEQVR4nO1V223EMAyji9vjukk00XWES0doJ6I2SSZhPxIfnMZxnAdwPyEQBIJtiZIpGbhw4cKbEU7woSN+jxKQNMR3dwBA0zQIIVT7/jgSnOQSKyBfmRlue4PnMv/2HvQehg6SEEIQViqxh8Akc+Jz+HuPZ3N/ERpZVpHYTECSWnZq2SmCpEjObAAys8eSs90aMHQwdOU9ZgAAkj8lErVQ/HKZpnbc978SyAizpgLRWVR3EWYGkrO9yfmq7kjOze907c63aGKzBkZlZ9fMbLVKkiaaKLWhJE36HBj6nuQrWG69xo7Y3QW5TGs0ksLMHsVB5O6bM6u1I6onYTrxBtTbz+a+6Lc4IiXp7MzdHW3bfsUYR17DU/BWDZD8LRKIs/xspH7XRBjGA4cfkiW8XQMXLvwBYFpjkI2ooJ8AAAAASUVORK5CYII=" alt="" aria-hidden="true">',
  palette: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABsElEQVR4nO1W243DIBCcPV0BlEAJKWFLcCW5FmghV4lLoISUQAl0wH3Y4DXmZSvR/WQkpEDWzDI7XgN88ME/gy4+F16155ngROrdDO+eAAClb+vaMtdsTu3/PUrurNkRRig9pd/OGng3p4Q0m9BLYkSB4Kw5nFTp20ouq0HIE10TrPJ8jZBrNlB62p12FGtCVc+0FEjkViwyNg8s9d4rIEsA9JWoKZBq3sISQ2nIZzRvym2xRyWqJszNJuHdM/2f1zwqEwQV0ZSUYea7tfY3/ldSYHd6Zw0YSGNEmXriM6y1D2a+x7WiAkrfdjVsvfe1+ZH8WVzvvQWX4N0MIqQR5ZeIKhQVkDU+e/I4l2+D3C/HUCeU7bXnARlbOvlQAtIDmg0gODWbqicW9/sUS6QOfSHHyzyQkwNACL7bPUsKkNJTaMlX8kgLMV7pCcz800tgh9iO5fyV6H4Lzri/5YH89LEbtjxA2eWiC2cNiFQaW5s+Sp9IBvY9rYScl8h734JDkmeViOiRA2++E/bIgfE7IQBQ7N9KT49aUK3WJXLgwrVcfkpHUSO/lMBoMi3SDyT+AP21IZ9hsSbzAAAAAElFTkSuQmCC" alt="" aria-hidden="true">',
  sound: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABAklEQVR4nO2WTRaDIAyEQ18PNieSK+QKeqK5GV34Ry1YCLzahd8ONS+ZEEZEbm5u+hEsQY8rk/cqIJDcFgCGmuBnS2IRkfrkunRLXUsBm+q4AAuWAoKqNiUV2btVW8CHcgAFYXHb1YloIDEC9KkCshPdQ/mRZAdUdVN2VJpbnzOrFtEA0MchvXzATLIDAIqVl81Anv/sAMnOM1BZQG7a7cniY/julqkCnEjaVgGMNh/IUzUDALwt4WxAAAYS4/7sxAlJTplXE4DtR9Q6A9ZT4CzdiEWtW2w+hiQnAD52zTLW/8FMkw8silzLILZcSGKcVF7L1u3o6YTu+yc/oPZOeHM5Lwkmgbxl3x1IAAAAAElFTkSuQmCC" alt="" aria-hidden="true">',
  db: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABO0lEQVR4nO1X0ZGDIBRcbq6QK+XZyVWQlOBaQq6ClEIp6eTdh4qK8gDPyziT7A/iLG+XBUYE3nh1uB1j9Mi6pcQgSv8Y2nvfyveqT/kq1sgZ6IXJTaGi/mRmU+vDEqd/AGTGYwbkWGNz6awEFCAw6v+5JUTk6r3/mYtYCfwLROQy73+abOK4BBJ4egIxnpfA2EZ4oQQSOG8CqgrnusMS0FbRNM1K57wJOOegqsPz/iS0bUM9ESk3AACu64VV2+kdO2tILzrnO5tfdApGI3FxAEDURbvk506DbSAYmUaHCaUEuOTnzmHGAIfxrFz7Od82YJ8CErkZ5GHXeH8LrAQcQN23B7DaAyJyrTUAAE5ELt7zNkXIJHkCAy0lHAQKqi2uUd77WwE/KRrfCat+TOL7XA1i4V0Gas2kRE+FX92QkzplAJAsAAAAAElFTkSuQmCC" alt="" aria-hidden="true">',
  info: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABrElEQVR4nO1W0Y3DIAx9nG6QjOKJeiPEHeFuIo+STdwPQ2IIIZD2pEp3T0KUYvzshyEA//jrCBfX6at8jgagW3ePf82xT2Me8j0SgLaJq4Gc+v8cI/cofTNyGwUQ9CyIHgWKzNk6kTiaYr8ARI58TIkWeWysAJRlUZZFIaKRyZqIQsTmgGjPcW2zaM/IOSNPRADUozZfrq+RfPTFwmBZhqI3+1x5IrqVdq29Udu/2czKPacJlnh0FMxmXxPJJoCIvgBARH7SuiMFdDvPoZ69CEIIa0sBljZbjgwR+S5NGscwnWsGY8kzA1zFYx2zLOv8Zg/YiZixJbWhswbqUNW1jcDXQkOB+/qLMR1klqOqFADL/l5Z8aQCr8D1GqjgWKlfqoFX4EiBYB8SBqAABfDu7t9jp9TBPeDxtgpEpOrl3TmvwdfAlv2++ntuQsC2wQ0VTFNu4G9Cj0x6C60mfyQ5xdPvgZLcK9DzInIFmZwDoODDccHN2bhFHp13Y/hNeEYO9L8JgVUJc34Mm+shj07HQES32mfVze+K7Yj8UgApiF7bFvnlAHoCOSN+GzwALRgCW7Z4t7cAAAAASUVORK5CYII=" alt="" aria-hidden="true">',
  aaBig: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABQklEQVR4nO2W4W2DMBCFP6r+DxuEUTwCk6QjJF0hkzCCR4ENzATXH+UqIIftIGgqlSehcLkHfnf3bAEHDvx3FMZ/8pvrvtt5AT6H++vwu1V8S6oTuAnIcN02jhHn3MU5dwF4S8rZGQsjuLLfCKZ4iQmdcx8A3vu72QGRQN95AE5nB7BZXFb1ZK2FEaxHUZQ/96FtknxTQN/51ZWOcTq7aB4yd0FZ1RRFOanOgua18hQfFjoQU57qxPwZKz9GsgNrqnqGn/SAYhxbHlF3h7Z5eN56n+Kpk1AkTBbL5ceQ9IC+aD7DXI/At+ClLRk9B7TSXPfncLMExGamKKva7EyKP0eWB0LbIBIQCdHTTfO5fIh4QFupqsczFwkPB9Pc/Sm+4m9+D/SdNysfx6n8En/eBVNA7j7fApaAAkC/2fbGyz1w4AuPxP7Tqr4+gwAAAABJRU5ErkJggg==" alt="" aria-hidden="true">',
  aa: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABQklEQVR4nO2W4W2DMBCFP6r+DxuEUTwCk6QjJF0hkzCCR4ENzATXH+UqIIftIGgqlSehcLkHfnf3bAEHDvx3FMZ/8pvrvtt5AT6H++vwu1V8S6oTuAnIcN02jhHn3MU5dwF4S8rZGQsjuLLfCKZ4iQmdcx8A3vu72QGRQN95AE5nB7BZXFb1ZK2FEaxHUZQ/96FtknxTQN/51ZWOcTq7aB4yd0FZ1RRFOanOgua18hQfFjoQU57qxPwZKz9GsgNrqnqGn/SAYhxbHlF3h7Z5eN56n+Kpk1AkTBbL5ceQ9IC+aD7DXI/At+ClLRk9B7TSXPfncLMExGamKKva7EyKP0eWB0LbIBIQCdHTTfO5fIh4QFupqsczFwkPB9Pc/Sm+4m9+D/SdNysfx6n8En/eBVNA7j7fApaAAkC/2fbGyz1w4AuPxP7Tqr4+gwAAAABJRU5ErkJggg==" alt="" aria-hidden="true">',
  leading: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA6ElEQVR4nO2X0Q2DMAxEj6qD3UR0hawAE3mz9CMCQYsJwQ6hUp/EDwTuYuUSA/y5ObG2wGNPXC4wsWdghmRf08QWURYXgFjLRKeIf0F9vIlnyWCSvQgHm2RYTeJzRgcWXLDpZwzMkOyDyAAAgXwtn4nIaF0TIjICSgpyH/dckJtrYHIHYFDuu3FoH6hJcwNFMUwE49a8TsFPVqADLElI7+3G8EpOVCDhFcnmFWhuoHkMb3kaHmpIvE7D4obEIrqF1g+sqsAkPvcEnqeiloKOirg3xTH07glyXW6sVfqJXAXc2/BT1PwzegMdmVABAQknLQAAAABJRU5ErkJggg==" alt="" aria-hidden="true">'
};
let settingsPanel=null;
function themeName(){ const t=THEMES.find(t=>t.id===DB.settings.theme); return t?t.name:''; }
function sizeName(){ return ({small:'小',standard:'標準',large:'大',xlarge:'特大'})[DB.settings.fontSize]||'標準'; }
function famName(){ return fontFamById(DB.settings.fontFamily).name; }
function lhName(){ return lineHeightById(DB.settings.lineHeight).name; }
function driveVal(){ return syncStatus==='synced' ? '同期済み' : (syncStatus==='syncing' ? '同期中…' : (syncStatus==='error' ? '同期エラー' : '未接続')); }
function srow(icon, label, val, onclick, danger){
  return '<button class="srow'+(danger?' danger':'')+'" onclick="'+onclick+'"><span class="ic">'+icon+'</span><span class="lb">'+esc(label)+'</span>'+(val?'<span class="val">'+esc(val)+'</span>':'')+'<span class="chev">›</span></button>';
}
function renderSettings(){
  renderSettingsMain();
  if(settingsPanel) renderSettingsPanel();
  else { $('settingspanel').style.display='none'; $('settingsmain').style.display='block'; }
  renderSyncStatus();
}
function getLightAdj(){
  let level = 1, temp = 0, shadow = 1, bloom = true;
  let vertexSnap = true, vertexSnapStrength = 0.35;
  try { bloom = localStorage.getItem('hvBloom') !== 'off'; } catch(e){}
  try { const vs = JSON.parse(localStorage.getItem('hvVertexSnap') || 'null');
    if (vs) { if (vs.on != null) vertexSnap = !!vs.on;
              if (vs.strength >= 0 && vs.strength <= 1) vertexSnapStrength = +vs.strength; } } catch(e){}
  try { const l = parseFloat(localStorage.getItem('hvLightLevel')); if (l >= 0 && l <= 2) level = l; } catch(e){}
  try { const a = JSON.parse(localStorage.getItem('hvLightAdjust') || 'null');
    if (a) { if (a.temp >= -1 && a.temp <= 1) temp = a.temp;
             if (a.shadow >= 0 && a.shadow <= 1) shadow = a.shadow; } } catch(e){}
  if (window.HVWorld && window.HVWorld.getLightAdjust) {
    try { const w = window.HVWorld.getLightAdjust(); level = w.level; temp = w.temp; shadow = w.shadow; if (w.bloom != null) bloom = !!w.bloom; } catch(e){}
  }
  if (window.HVWorld && window.HVWorld.getVertexSnap) {
    try { const vs = window.HVWorld.getVertexSnap(); vertexSnap = !!vs.on; vertexSnapStrength = vs.strength; } catch(e){}
  }
  return { level, temp, shadow, bloom, vertexSnap, vertexSnapStrength };
}
function lightTempLabel(t){ return t === 0 ? '標準' : (t < 0 ? '冷たい ' + Math.round(-t * 100) : '暖かい ' + Math.round(t * 100)); }
function lightAdjLabel(){ const la = getLightAdj(); return '明るさ' + Math.round(la.level * 100) + '%・' + lightTempLabel(la.temp) + '・ブルーム' + (la.bloom ? 'オン' : 'オフ') + '・頂点揺らぎ' + (la.vertexSnap ? Math.round(la.vertexSnapStrength * 100) + '%' : 'オフ'); }
function setLightAdj(key, val){
  const la = getLightAdj();
  if (key === 'level') la.level = Math.min(200, Math.max(0, +val || 0)) / 100;
  if (key === 'temp') la.temp = Math.min(100, Math.max(-100, +val || 0)) / 100;
  if (key === 'shadow') la.shadow = Math.min(100, Math.max(0, +val || 0)) / 100;
  try { localStorage.setItem('hvLightLevel', String(la.level));
        localStorage.setItem('hvLightAdjust', JSON.stringify({ temp: la.temp, shadow: la.shadow })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setLightAdjust) window.HVWorld.setLightAdjust(la);
  const lv = document.getElementById('lightlevelval'); if (lv) lv.textContent = Math.round(la.level * 100) + '%';
  const tv = document.getElementById('lighttempval'); if (tv) tv.textContent = lightTempLabel(la.temp);
  const sv = document.getElementById('lightshadowval'); if (sv) sv.textContent = Math.round(la.shadow * 100) + '%';
}
function resetLightAdj(){
  try { localStorage.setItem('hvLightLevel', '1');
        localStorage.setItem('hvLightAdjust', JSON.stringify({ temp: 0, shadow: 1 }));
        localStorage.setItem('hvVertexSnap', JSON.stringify({ on: true, strength: 0.35 })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setLightAdjust) window.HVWorld.setLightAdjust({ level: 1, temp: 0, shadow: 1 });
  if (window.HVWorld && window.HVWorld.setVertexSnap) window.HVWorld.setVertexSnap({ on: true, strength: 0.35 });
  renderSettingsPanel();
}
function setBloomAdj(on){
  try { localStorage.setItem('hvBloom', on ? 'on' : 'off'); } catch(e){}
  if (window.HVWorld && window.HVWorld.setBloom) window.HVWorld.setBloom(!!on);
  renderSettingsPanel();
}
function setVertexSnapAdj(on){
  const la = getLightAdj();
  try { localStorage.setItem('hvVertexSnap', JSON.stringify({ on: !!on, strength: la.vertexSnapStrength })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setVertexSnap) window.HVWorld.setVertexSnap({ on: !!on, strength: la.vertexSnapStrength });
  renderSettingsPanel();
}
function setVertexSnapStrengthAdj(val){
  const la = getLightAdj();
  const strength = Math.min(100, Math.max(0, +val || 0)) / 100;
  try { localStorage.setItem('hvVertexSnap', JSON.stringify({ on: la.vertexSnap, strength })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setVertexSnap) window.HVWorld.setVertexSnap({ on: la.vertexSnap, strength });
  const vv = document.getElementById('vertexsnapval'); if (vv) vv.textContent = Math.round(strength * 100) + '%';
}
function renderSettingsMain(){
  $('settingsmain').innerHTML =
    '<button class="pillrow" onclick="openSettingsPanel(\'drive\')"><span class="ic">'+SICON.cloud+'</span><span class="lb">Google Drive 同期</span><span style="color:var(--muted)">'+esc(driveVal())+'</span><span class="chev">›</span></button>'+
    '<div class="groupcard">'+
      srow(SICON.palette, 'テーマカラー', themeName(), "openSettingsPanel('theme')")+
      srow(SICON.aaBig, '文字設定', sizeName(), "openSettingsPanel('text')")+
      srow(SICON.aa, 'フォントスタイル', famName(), "openSettingsPanel('font')")+
      srow(SICON.leading, '行間', lhName(), "openSettingsPanel('leading')")+
    '</div>'+
    '<div class="groupcard">'+
      srow(SICON.sound, 'サウンド', 'BGM ' + Math.round(bgmVol * 100) + '%・SE ' + (soundOn ? Math.round(soundVol * 100) + '%' : 'オフ'), "openSettingsPanel('sound')")+
      srow(SICON.sound, '光の調整（世界画面へ移動）', 'ホームの電球ボタン', "showView('home');setTimeout(function(){if(window.HVWorld)window.HVWorld.openLightPanel(true);},80)")+
    '</div>'+
    '<div class="groupcard">'+
      srow(SICON.db, 'データ', '', "openSettingsPanel('data')")+
    '</div>'+
    '<div class="groupcard">'+
      srow(SICON.sound, 'クレジット', '', "openSettingsPanel('credits')")+
    '</div>';
}
function openSettingsPanel(name){ settingsPanel=name; renderSettingsPanel(); window.scrollTo(0,0); }
function closeSettingsPanel(){ settingsPanel=null; renderSettings(); window.scrollTo(0,0); }
function panelShell(title, inner){
  return '<div class="panelnav"><button class="back" onclick="closeSettingsPanel()">‹ 戻る</button><div class="pttl">'+esc(title)+'</div><div class="spacer44"></div></div>'+inner;
}
function renderSettingsPanel(){
  $('settingsmain').style.display='none';
  const p=$('settingspanel'); p.style.display='block';
  if(settingsPanel==='theme'){
    p.innerHTML = panelShell('テーマカラー', '<div class="setbox"><div class="swatches" id="themeswatches"></div></div>');
    $('themeswatches').innerHTML = THEMES.map(t=>'<button class="swatch'+(DB.settings.theme===t.id?' on':'')+'" onclick="setTheme(\''+t.id+'\')"><div class="chip" style="background:'+t.chip+'"></div>'+t.name+'</button>').join('');
  }
  else if(settingsPanel==='text'){
    p.innerHTML = panelShell('文字設定', '<div class="setbox"><div class="setlabel">大きさ</div><div class="segrow" id="fontsizeseg"></div></div>');
    const sizes=[['small','小'],['standard','標準'],['large','大'],['xlarge','特大']];
    $('fontsizeseg').innerHTML = sizes.map(s=>'<button class="seg'+(DB.settings.fontSize===s[0]?' on':'')+'" onclick="setFontSize(\''+s[0]+'\')">'+s[1]+'</button>').join('');
  }
  else if(settingsPanel==='font'){
    const cats=[]; FONTFAMS.forEach(f=>{ if(!cats.includes(f.cat)) cats.push(f.cat); });
    let fhtml='';
    cats.forEach(c=>{
      fhtml+='<div class="taglabel" style="margin:16px 4px 8px">'+esc(c)+'</div><div class="groupcard" style="margin-bottom:6px">'+
        FONTFAMS.filter(f=>f.cat===c).map(f=>'<button class="srow" onclick="setFontFamily(\''+f.id+'\')"><span class="lb" style="font-family:'+f.stack.replace(/"/g,'&quot;')+'">'+esc(f.name)+'</span>'+(DB.settings.fontFamily===f.id?'<span style="color:var(--accent); font-size:19px">✓</span>':'')+'</button>').join('')+'</div>';
    });
    p.innerHTML = panelShell('フォントスタイル', fhtml+'<div class="note">オフラインでは端末の明朝／ゴシックで表示されます。</div>');
    ensureAllFontsLoaded();
  }
  else if(settingsPanel==='leading'){
    p.innerHTML = panelShell('行間', '<div class="setbox"><div class="setlabel">本文の行間</div><div class="segrow" id="lhseg"></div></div>');
    $('lhseg').innerHTML = LINEHEIGHTS.map(l=>'<button class="seg'+(DB.settings.lineHeight===l.id?' on':'')+'" onclick="setLineHeight(\''+l.id+'\')">'+l.name+'</button>').join('');
  }
  else if(settingsPanel==='sound'){
    const pct = Math.round(soundVol * 100); const bpct = Math.round(bgmVol * 100);
    p.innerHTML = panelShell('サウンド',
      '<div class="setbox"><div class="setlabel">サウンド</div><div class="segrow">' +
      '<button class="seg' + (soundOn ? ' on' : '') + '" onclick="setSoundOn(true)">オン</button>' +
      '<button class="seg' + (!soundOn ? ' on' : '') + '" onclick="setSoundOn(false)">オフ</button></div>' +
       '<div class="setlabel" style="margin-top:18px">BGM音量 <span id="bgmvolval">' + bpct + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + bpct + '" oninput="setBgmVol(this.value)" style="width:100%; accent-color:var(--accent)">' +
      '<div class="setlabel" style="margin-top:18px">SE音量 <span id="sndvolval">' + pct + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + pct + '" oninput="setSoundVol(this.value, false)" onchange="setSoundVol(this.value, true)" style="width:100%; accent-color:var(--accent)"' + (soundOn ? '' : ' disabled') + '>' +
      '<div class="note">BGMは部屋で流れる曲、SEはタップ音・完了音などの効果音全体の音量です（端末の音量とは別）。SEスライダーを離すと、完了音でその音量を試聴できます。</div></div>');
  }
  else if(settingsPanel==='light'){
    const la = getLightAdj();
    p.innerHTML = panelShell('光の調整',
      '<div class="setbox">' +
      '<div class="setlabel">明るさ <span id="lightlevelval">' + Math.round(la.level * 100) + '%</span></div>' +
      '<input type="range" min="0" max="200" step="5" value="' + Math.round(la.level * 100) + '" oninput="setLightAdj(\'level\', this.value)" style="width:100%; accent-color:var(--accent)">' +
      '<div class="setlabel" style="margin-top:18px">色温度 <span id="lighttempval">' + lightTempLabel(la.temp) + '</span></div>' +
      '<input type="range" min="-100" max="100" step="5" value="' + Math.round(la.temp * 100) + '" oninput="setLightAdj(\'temp\', this.value)" style="width:100%; accent-color:var(--accent)">' +
      '<div style="display:flex;justify-content:space-between;color:var(--muted);font-size:12px"><span>冷たい</span><span>暖かい</span></div>' +
      '<div class="setlabel" style="margin-top:18px">影の濃さ <span id="lightshadowval">' + Math.round(la.shadow * 100) + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + Math.round(la.shadow * 100) + '" oninput="setLightAdj(\'shadow\', this.value)" style="width:100%; accent-color:var(--accent)">' +
      '<div class="setlabel" style="margin-top:18px">ブルーム（電球と窓の明かりのにじみ）</div>' +
      '<div class="segrow">' +
      '<button class="seg' + (la.bloom ? ' on' : '') + '" onclick="setBloomAdj(true)">オン</button>' +
      '<button class="seg' + (la.bloom ? '' : ' on') + '" onclick="setBloomAdj(false)">オフ</button></div>' +
      '<div class="setlabel" style="margin-top:18px">頂点の揺らぎ（PS1風）</div>' +
      '<div class="segrow">' +
      '<button class="seg' + (la.vertexSnap ? ' on' : '') + '" onclick="setVertexSnapAdj(true)">オン</button>' +
      '<button class="seg' + (la.vertexSnap ? '' : ' on') + '" onclick="setVertexSnapAdj(false)">オフ</button></div>' +
      '<div class="setlabel" style="margin-top:18px">揺らぎの強さ <span id="vertexsnapval">' + Math.round(la.vertexSnapStrength * 100) + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + Math.round(la.vertexSnapStrength * 100) + '" oninput="setVertexSnapStrengthAdj(this.value)" style="width:100%; accent-color:var(--accent)"' + (la.vertexSnap ? '' : ' disabled') + '>' +
      '<div class="note">部屋の照明にその場で反映され、端末に保存されます。影は一番薄くしても消えません。ブルームは一番明るいところだけが少しにじむ効果で、重く感じる時はオフにできます。頂点の揺らぎは、人物と建物の頂点を粗い格子に丸めて、動くたびに少しカクッとずれるPS1風の見え方です。初期値は控えめな35%です。</div>' +
      '<div class="setrow" style="margin-top:12px"><button class="btn" onclick="resetLightAdj()">初期値に戻す</button></div>' +
      '</div>');
  }
  else if(settingsPanel==='drive'){
    p.innerHTML = panelShell('同期と写真',
      '<div class="setbox">'+
      '<div class="setrow"><button class="btn primary" onclick="syncNow(\'manual\')">今すぐ同期</button></div>'+
      '<div class="syncstat" id="syncstat"></div>'+
      '<div class="note">中継が未設定でも、端末内では全機能が使えます。</div>'+
      '</div>'+
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">中継（Apps Script）</div>'+
      '<input class="textin" id="relayurl" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="中継の URL（https://script.google.com/macros/s/…）" value="'+escA(relayCfg() ? relayCfg().url : RELAY_URL_DEFAULT)+'">'+
      '<input class="textin" id="relaysecret" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="シークレット" value="'+(relayCfg() ? escA(relayCfg().secret) : '')+'" style="margin-top:8px">'+
      '<div class="setrow"><button class="btn primary" onclick="relaySaveAndTest()">保存して接続テスト</button>'+(relayCfg() ? '<button class="btn" onclick="relayClear()">中継を解除</button>' : '')+'</div>'+
      '<div class="syncstat" id="relaystat">'+(relayCfg() ? '設定済みです。接続テストで中継の応答を確認できます。' : '未設定です。')+'</div>'+
      '<div class="note">URL は最初から入っているので、貼るのはシークレットだけでOKです。シークレットはこの端末内にだけ保存されます。</div>'+
      '</div>'+
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">写真用の Google 接続</div>'+
      '<div class="setrow"><button class="btn" onclick="connectDrive()">写真用に接続</button><button class="btn" onclick="disconnectDrive()">写真用を切断</button></div>'+
      '<div class="note">写真の表示とアップロードに使います。写真を使わない場合は接続不要です。</div>'+
      '</div>');
    renderSyncStatus();
  }
  else if(settingsPanel==='credits'){
    const cr=(t,u,note)=>'<div style="padding:10px 2px;border-bottom:1px solid var(--line);line-height:1.6"><a href="'+u+'" target="_blank" rel="noopener" style="color:var(--text);font-weight:700">'+t+'</a><div style="color:var(--muted);font-size:13px">'+note+'</div></div>';
    p.innerHTML = panelShell('クレジット',
      '<div class="setbox">'+
      cr('BGM：Danube Incident — Le 4 Mains（audio.com）','https://audio.com/le-4-mains/audio/danube-incident-1','出典：audio.com。ライセンス表記はページで確認できなかった（API上は license: none、ダウンロード可）')+
      cr('モーション移植元：Casual Character — Quaternius','https://poly.pizza/m/kZ3DmIoGip','CC0')+
      cr('小物：Simple Things — Andy Zarn','https://sketchfab.com/3d-models/simple-things-xyz-school-daily-challenge-72a51d9519c74369914822593f399c41','CC BY 4.0')+
      cr('監視カメラ：Weathered CCTV Security Camera — garwiglino1','https://sketchfab.com/3d-models/weathered-cctv-security-camera-rigged-256f864b503d4ff9becbb08d1f51dee7','CC BY 4.0')+
      cr('Leafy Floor — umii','https://sketchfab.com/3d-models/leafy-floor-54b683ed6a8546faadb32a4c88387989','CC BY 4.0')+
      cr('家具・小物・床・革・壁紙・ピアノ木目・スピーカー布：Poly Haven','https://polyhaven.com','CC0。内壁 painted_plaster_wall／アトリエ worn_plaster_wall／ピアノ dark_wood／スピーカー denim_fabric_03')+
      cr('外壁レンガ：Bricks094 — ambientCG','https://ambientcg.com','CC0')+
      cr('ペンダントランプ：765027 Loft Lightstar pendant lamp — LIGHTSTAR GROUP','https://sketchfab.com/3d-models/765027-loft-lightstar-pendant-lamp-a6cfbc66f2c445b19ee42e9cfe643cd5','CC BY 4.0')+
      cr('周囲の木：Tree Small 02 — Rico Cilliers（Poly Haven）','https://polyhaven.com/a/tree_small_02','CC0')+
      cr('周囲の木：Jacaranda Tree — Rico Cilliers／Rob Tuytel（Poly Haven）','https://polyhaven.com/a/jacaranda_tree','CC0')+
      cr('周囲の木：Pine Tree 01 — Rico Cilliers／Rob Tuytel（Poly Haven）','https://polyhaven.com/a/pine_tree_01','CC0')+
      cr('イーゼル：Easel Low Poly — Marcin.Kwiatkowski','https://sketchfab.com/3d-models/easel-low-poly-6a7b6a34cd2d4822bea3aebca4746b78','CC BY 4.0')+
      cr('ドア：Low-Poly PSX Style Essential Doors Pack — Icevanilla','https://sketchfab.com/3d-models/low-poly-psx-style-essential-doors-pack-20d55059056044b885a5267c2de1ec18','CC BY 4.0')+
      '</div>');
  }
  else if(settingsPanel==='data'){
    p.innerHTML = panelShell('データ',
      '<div class="setbox">'+
      '<div class="setrow"><button class="btn" onclick="document.getElementById(\'importfile\').click()">データを取り込む（JSON）</button><button class="btn" onclick="exportAllText()">全件テキスト出力</button></div>'+
      '<div class="setrow"><div class="setlabel">一部削除（年月を指定）</div><div style="display:flex; gap:8px;"><select class="textin" id="delyear" style="flex:1"></select><select class="textin" id="delmonth" style="flex:1"></select></div><button class="btn danger" onclick="partialDelete()">指定した年月を削除</button></div>'+
      '<div class="setrow"><button class="btn danger" onclick="fullDelete()">全データの削除</button></div>'+
      '</div>');
    const years=Array.from(new Set(DB.entries.map(e=>+e.date.slice(0,4)))).sort((a,b)=>b-a);
    const cy=new Date().getFullYear(); if(!years.includes(cy)) years.unshift(cy);
    $('delyear').innerHTML = years.map(y=>'<option value="'+y+'">'+y+'年</option>').join('');
    $('delmonth').innerHTML = Array.from({length:12},(_,i)=>'<option value="'+pad2(i+1)+'">'+(i+1)+'月</option>').join('');
  }
}
function setTheme(id){ DB.settings.theme=id; DB.settingsUpdatedAt=Date.now(); saveDB(); applyAppearance(); renderSettings(); scheduleSync(); }
function setFontSize(id){ DB.settings.fontSize=id; DB.settingsUpdatedAt=Date.now(); saveDB(); applyAppearance(); renderSettings(); scheduleSync(); }
function setFontFamily(id){ DB.settings.fontFamily=id; DB.settingsUpdatedAt=Date.now(); saveDB(); applyAppearance(); renderSettings(); scheduleSync(); }
function setLineHeight(id){ DB.settings.lineHeight=id; DB.settingsUpdatedAt=Date.now(); saveDB(); applyAppearance(); renderSettings(); scheduleSync(); }

/* ---------- import / export ---------- */
function onImportFile(input){
  const file=input.files && input.files[0]; input.value='';
  if(!file) return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const data=normalizeData(JSON.parse(String(reader.result)));
      const before=DB.entries.length;
      DB=mergeData(DB, data);
      saveDB();
      sheetInfo('取り込み完了', '取り込みました（全 '+DB.entries.length+' 件／新規 '+(DB.entries.length-before)+' 件）。');
      scheduleSync();
    }catch(e){ sheetInfo('取り込み失敗', 'JSONファイルとして読み込めませんでした。'); }
  };
  reader.onerror=()=>sheetInfo('取り込み失敗', 'ファイルを読み込めませんでした。');
  reader.readAsText(file);
}
function downloadBlob(name, blob){
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 5000);
}
function exportAllText(){
  const es=visibleEntries().slice().sort(cmpAsc);
  const parts=es.map(e=>{
    let head=fmtDateLabel(e.date)+(e.time?' '+e.time:'');
    let body=e.text||'';
    if((e.photoNames||[]).length) body+='\n［写真］ '+e.photoNames.join('、');
    return head+'\n'+body;
  });
  const text=parts.join('\n\n----------\n\n')+'\n';
  downloadBlob('diary-all.txt', new Blob([text], { type:'text/plain;charset=utf-8' }));
}

/* ---------- delete ---------- */
async function partialDelete(){
  const y=$('delyear').value, m=$('delmonth').value;
  const prefix=y+'-'+m;
  const targets=DB.entries.filter(e=>!e.deleted && e.date.indexOf(prefix)===0);
  if(!targets.length){ sheetInfo('一部削除', y+'年'+(+m)+'月の日記はありません。'); return; }
  const ok=await sheetConfirm('一部削除', y+'年'+(+m)+'月の日記 '+targets.length+' 件を削除しますか？', '削除する', true);
  if(!ok) return;
  const now=Date.now();
  targets.forEach(e=>{ e.deleted=true; e.updatedAt=now; });
  saveDB(); scheduleSync(); renderList();
  sheetInfo('一部削除', targets.length+' 件を削除しました。');
}
async function fullDelete(){
  const ok1=await sheetConfirm('全データの削除', 'すべての日記を削除します。この操作は取り消せません。', '次へ', true);
  if(!ok1) return;
  const ok2=await sheetConfirm('最終確認', '本当に全データを削除しますか？', '全て削除する', true);
  if(!ok2) return;
  const now=Date.now();
  DB.entries.forEach(e=>{ if(!e.deleted){ e.deleted=true; e.updatedAt=now; } });
  LocalPhotos={}; saveLocalPhotos(); saveDB(); scheduleSync();
  selectedYear=new Date().getFullYear(); renderList();
  sheetInfo('全データの削除', '全データを削除しました。');
}

