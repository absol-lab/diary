/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
'use strict';
/* ================= settings ================= */
function applyAppearance(){
  damplowGoldBrownDefaultsMigrate();
  document.body.dataset.theme='sumi'; /* v5.40: theme-colour change removed (Shoma 22:51); fixed */
  document.body.dataset.fontsize=DB.settings.fontSize;
  document.body.dataset.fontfamily='dot'; /* v5.45: font fixed (Shoma 00:42); saved value ignored */
  document.body.style.fontFamily='"DotGothic16","MS PGothic","Hiragino Kaku Gothic ProN",sans-serif'; /* v5.18: dot everywhere (Shoma 16:33); font picker previews keep their own faces */
  document.body.style.setProperty('--lh', lineHeightById(DB.settings.lineHeight).val);
  const tc=document.querySelector('meta[name="theme-color"]');
  if(tc) tc.setAttribute('content', damplowGoldBrown() ? '#241610' : '#008080');
  document.body.classList.toggle('gbmode', damplowGoldBrown());
  document.body.dataset.gbText=damplowGoldBrownText();
  damplowApplyGoldBrownLattice(damplowGoldBrownLatticeAB==='A' ? 100 : damplowGoldBrownLattice());
}
/* v7.465: gold-and-brown mode trial (Shoma 2026-12-21 17:38).
   v7.466: recoloured to a Van Dyke brown dark-brown base
   (Shoma 17:46: v7.465 looked yellowed); gold is only an accent.
   Colour only; form and sizes unchanged. Default off. */
function damplowGoldBrown(){ try{ return localStorage.getItem('damplow.goldBrown.v1')==='1'; }catch(e){ return false; } }
function damplowToggleGoldBrown(){
  try{ localStorage.setItem('damplow.goldBrown.v1', damplowGoldBrown() ? '0' : '1'); }catch(e){}
  applyAppearance(); renderSettingsMain();
}
/* v7.469: lattice amount adjustment, directly under the toggle.
   v7.470 (Shoma 18:15): finer than before and the bar is
   reversed. The saved number keeps its meaning: 0 = none,
   100 = the v7.468 amount, 400 = finest. On the bar, left
   is the maximum (finest) and the right end is 0 (none),
   so the slider element value is 400 minus the amount.
   The chosen number is saved on this device and shown in the
   panel, so it can later become the production default. */
let damplowGoldBrownLatticeAB='B';
/* v7.472 (Shoma 2026-12-21 19:06-19:07): lattice none is
   fine, and Damplow-cream text is fine. The defaults become
   lattice 0 and text 'damplow'. A one-time migration resets
   values left on a device from testing, so the new defaults
   actually show; the bar and text toggle stay, and choices
   made after the migration are never reset again. */
function damplowGoldBrownDefaultsMigrate(){
  try{
    if(localStorage.getItem('damplow.goldBrownDefaults.v7472')==='1') return;
    localStorage.setItem('damplow.goldBrownLattice.v1','0');
    localStorage.setItem('damplow.goldBrownText.v1','damplow');
    localStorage.setItem('damplow.goldBrownDefaults.v7472','1');
  }catch(e){}
}
function damplowGoldBrownLatticeClamp(v){ v=Math.round(Number(v)/5)*5; return isFinite(v) ? Math.max(0,Math.min(400,v)) : 0; }
function damplowGoldBrownLattice(){
  damplowGoldBrownDefaultsMigrate();
  try{ const v=localStorage.getItem('damplow.goldBrownLattice.v1'); return v===null ? 0 : damplowGoldBrownLatticeClamp(v); }catch(e){ return 0; }
}
function damplowGoldBrownLatticePreset(){
  try{ const v=localStorage.getItem('damplow.goldBrownLatticePreset.v1'); return v===null ? null : damplowGoldBrownLatticeClamp(v); }catch(e){ return null; }
}
function damplowApplyGoldBrownLattice(v){
  v=damplowGoldBrownLatticeClamp(v);
  const b=document.body; if(!b) return v;
  b.dataset.gbLattice=String(v);
  if(v>0){
    const density=v/100;
    b.style.setProperty('--gb-lattice-x', Math.max(8,Math.round(58/density))+'px');
    b.style.setProperty('--gb-lattice-y', Math.max(6,Math.round(42/density))+'px');
    const strength=Math.min(1.35,Math.max(.35,density));
    b.style.setProperty('--gb-groove','rgba(12,6,3,'+(.6*strength).toFixed(3)+')');
    b.style.setProperty('--gb-lip','rgba(125,95,63,'+(.28*strength).toFixed(3)+')');
    b.style.setProperty('--gb-groove-soft','rgba(23,13,7,'+(.42*strength).toFixed(3)+')');
    b.style.setProperty('--gb-lip-soft','rgba(125,95,63,'+(.3*strength).toFixed(3)+')');
  }
  return v;
}
function damplowGoldBrownLatticeRefresh(){
  const chosen=damplowGoldBrownLattice();
  const shown=damplowGoldBrownLatticeAB==='A' ? 100 : chosen;
  const range=document.getElementById('gbLatticeRange'); if(range) range.value=String(400-chosen); /* v7.470: bar reversed */
  const val=document.getElementById('gbLatticeValue'); if(val) val.textContent=String(shown);
  const bval=document.getElementById('gbLatticeBValue'); if(bval) bval.textContent=String(chosen);
  const preset=damplowGoldBrownLatticePreset();
  const pval=document.getElementById('gbLatticePresetValue'); if(pval) pval.textContent=preset===null ? '未保存' : String(preset);
  document.querySelectorAll('[data-gb-lattice-preset]').forEach(function(el){
    el.classList.toggle('on', damplowGoldBrownLatticeAB==='B' && Number(el.dataset.gbLatticePreset)===chosen);
  });
  document.querySelectorAll('[data-gb-lattice-ab]').forEach(function(el){
    el.classList.toggle('on', el.dataset.gbLatticeAb===damplowGoldBrownLatticeAB);
  });
}
function damplowGoldBrownLatticeEnable(){
  if(!damplowGoldBrown()){
    try{ localStorage.setItem('damplow.goldBrown.v1','1'); }catch(e){}
    applyAppearance();
    const rows=document.querySelectorAll('#settingsmain .srow');
    rows.forEach(function(r){ if(r.textContent.includes('金と茶色モード')){ const v=r.querySelector('.val'); if(v) v.textContent='オン'; } });
  }
}
function damplowSetGoldBrownLattice(v){
  v=damplowGoldBrownLatticeClamp(v);
  try{ localStorage.setItem('damplow.goldBrownLattice.v1',String(v)); }catch(e){}
  damplowGoldBrownLatticeAB='B';
  damplowGoldBrownLatticeEnable();
  damplowApplyGoldBrownLattice(v);
  damplowGoldBrownLatticeRefresh();
}
function damplowGoldBrownLatticeABSet(side){
  damplowGoldBrownLatticeAB=side==='A' ? 'A' : 'B';
  damplowGoldBrownLatticeEnable();
  document.body.dataset.gbText=damplowGoldBrownText();
  damplowApplyGoldBrownLattice(damplowGoldBrownLatticeAB==='A' ? 100 : damplowGoldBrownLattice());
  damplowGoldBrownLatticeRefresh();
}
function damplowSaveGoldBrownLatticePreset(){
  try{ localStorage.setItem('damplow.goldBrownLatticePreset.v1',String(damplowGoldBrownLattice())); }catch(e){}
  damplowGoldBrownLatticeRefresh();
}
function damplowLoadGoldBrownLatticePreset(){
  const v=damplowGoldBrownLatticePreset(); if(v!==null) damplowSetGoldBrownLattice(v);
}
function damplowCopyGoldBrownLattice(btn){
  const text='格子の量 '+damplowGoldBrownLattice();
  const done=function(){ if(btn) btn.textContent='コピーした '+damplowGoldBrownLattice(); };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);
  else done();
}
function damplowGoldBrownLatticePanel(){
  const v=damplowGoldBrownLattice(), preset=damplowGoldBrownLatticePreset();
  const presetBtn=function(n,label){ return '<button type="button" class="btn'+(damplowGoldBrownLatticeAB==='B'&&v===n?' on':'')+'" data-gb-lattice-preset="'+n+'" onclick="damplowSetGoldBrownLattice('+n+')">'+label+' '+n+'</button>'; };
  return '<div class="gb-lattice-panel" id="gbLatticePanel">'+
    '<div class="gb-lattice-head"><span>格子の量</span><span class="gb-lattice-value"><span id="gbLatticeValue">'+(damplowGoldBrownLatticeAB==='A'?100:v)+'</span></span></div>'+
    '<div class="gb-lattice-note">既定は格子なし。左へ動かすほど格子が細かくなる。右端0で格子なし、100が前の量、左端400が最大。動かすと金と茶色モードがオンになる。</div>'+
    '<input class="gb-lattice-range" id="gbLatticeRange" type="range" min="0" max="400" step="5" value="'+(400-v)+'" aria-label="格子の量" oninput="damplowSetGoldBrownLattice(400-this.value)">'+
    '<div class="gb-lattice-scale"><span>最大 400</span><span>前の量 100</span><span>なし 0（既定）</span></div>'+
    '<div class="gb-lattice-buttons">'+presetBtn(0,'なし')+presetBtn(50,'控えめ')+presetBtn(100,'前の量')+presetBtn(200,'多め')+presetBtn(300,'細かめ')+presetBtn(400,'最大')+'</div>'+
    '<div class="gb-lattice-buttons">'+
      '<button type="button" class="btn'+(damplowGoldBrownLatticeAB==='A'?' on':'')+'" data-gb-lattice-ab="A" onclick="damplowGoldBrownLatticeABSet(\'A\')">A 変更前 100</button>'+
      '<button type="button" class="btn'+(damplowGoldBrownLatticeAB==='B'?' on':'')+'" data-gb-lattice-ab="B" onclick="damplowGoldBrownLatticeABSet(\'B\')">B 変更後 <span id="gbLatticeBValue">'+v+'</span></button>'+
    '</div>'+
    '<div class="gb-lattice-buttons">'+
      '<button type="button" class="btn" onclick="damplowSaveGoldBrownLatticePreset()">プリセット保存</button>'+
      '<button type="button" class="btn" onclick="damplowLoadGoldBrownLatticePreset()">保存値 <span id="gbLatticePresetValue">'+(preset===null?'未保存':preset)+'</span></button>'+
      '<button type="button" class="btn" onclick="damplowCopyGoldBrownLattice(this)">値をコピー</button>'+
    '</div></div>';
}

/* v7.471 (Shoma 2026-12-21 18:59): text colour choice beside
   the other gold-and-brown test settings. Kinari (muted warm
   off-white) or the brighter cream of the DAMPLOW header. */
function damplowGoldBrownText(){
  damplowGoldBrownDefaultsMigrate();
  try{ return localStorage.getItem('damplow.goldBrownText.v1')==='kinari' ? 'kinari' : 'damplow'; }catch(e){ return 'damplow'; }
}
function damplowSetGoldBrownText(v){
  try{ localStorage.setItem('damplow.goldBrownText.v1', v==='damplow' ? 'damplow' : 'kinari'); }catch(e){}
  damplowGoldBrownLatticeEnable();
  applyAppearance(); renderSettingsMain();
  const p=document.getElementById('gbTextPanel'); if(p) p.scrollIntoView({block:'center'});
}
function damplowGoldBrownTextPanel(){
  const v=damplowGoldBrownText();
  return '<div class="gb-lattice-panel" id="gbTextPanel">'+
    '<div class="gb-lattice-head"><span>文字の色</span><span class="gb-lattice-value">'+(v==='damplow'?'DAMPLOWの文字くらい':'生成り')+'</span></div>'+
    '<div class="gb-lattice-note">既定はヘッダーのDAMPLOW文字くらいの明るいクリーム。純白ではなく、生成り色にも切り替えられる。選ぶと金と茶色モードがオンになる。</div>'+
    '<div class="gb-lattice-buttons">'+
      '<button type="button" class="btn'+(v==='kinari'?' on':'')+'" data-gb-text-choice="kinari" onclick="damplowSetGoldBrownText(\'kinari\')">生成り</button>'+
      '<button type="button" class="btn'+(v==='damplow'?' on':'')+'" data-gb-text-choice="damplow" onclick="damplowSetGoldBrownText(\'damplow\')">DAMPLOWの文字くらい</button>'+
    '</div></div>';
}
const SICON = {
  cloud: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  palette: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  sound: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  db: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  info: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  aa: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">',
  leading: '<img class="pxicon" style="width:26px;height:26px" src="data:image/png;base64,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" alt="" aria-hidden="true">'
};
let settingsPanel=null;
function setMannerMode(on){ if(window.HVSetMannerMode) HVSetMannerMode(on); renderSettingsPanel(); }
/* v7.461: default OFF both modes; only a saved '1' is on. */
function bgmBackgroundOn(){ try{ return localStorage.getItem('damplow.bgmBackground.v1')==='1'; }catch(e){ return false; } }
function setBgmBackground(on){
  if(window.HVBGM && HVBGM.setBackground) HVBGM.setBackground(on);
  else { try{ localStorage.setItem('damplow.bgmBackground.v1', on?'1':'0'); }catch(e){} }
  renderSettingsPanel(); renderSettingsMain();
}
function famName(){ return fontFamById(DB.settings.fontFamily).name; }
function driveVal(){ if(!damplowDeveloperMode()) return '通常表示'; if(damplowGuestMode()) return '友人用'; if(!relayCfg()) return '未設定'; if(!damplowPersonalVisible()) return '接続確認待ち'; return syncStatus==='synced' ? '同期済み' : (syncStatus==='syncing' ? '同期中…' : (syncStatus==='error' ? '同期エラー' : '未接続')); }
function srow(icon, label, val, onclick, danger){
  return '<button class="srow'+(danger?' danger':'')+'" onclick="'+onclick+'"><span class="ic">'+icon+'</span><span class="lb">'+esc(label)+'</span>'+(val?'<span class="val">'+esc(val)+'</span>':'')+'<span class="chev">›</span></button>';
}
/* v7.336 (Shoma 2026-12-18 17:39): the BGM panel could not be
   left -- back and the bottom tabs did nothing. The panel
   show/hide was the LAST thing renderSettings did, after
   rendering the settings main list, so any throw while
   building that list (or a stale panel resurrecting through
   renderSettingsPanel with no panel open) stranded the old
   panel on screen with settingsPanel already null. Leaving
   a panel must never depend on rendering succeeding: hide
   and clear the panel FIRST, then render, and keep the
   toggle even if rendering throws. */
function hideSettingsPanel(){
  const p=$('settingspanel'), m=$('settingsmain');
  if(p){ p.style.display='none'; p.innerHTML=''; }
  if(m) m.style.display='block';
}
function renderSettings(){
  if(!settingsPanel) hideSettingsPanel();
  try{ renderSettingsMain(); }
  catch(e){ try{ window.__damplowErrors.push({t:Date.now(),msg:'renderSettingsMain: '+String(e&&e.message||e).slice(0,120)}); }catch(_){} }
  if(settingsPanel) renderSettingsPanel();
  else hideSettingsPanel();
  try{ renderSyncStatus(); }catch(e){}
}
function getLightAdj(){
  let level = 1, temp = 0, shadow = 1, bloom = true;
  let vertexSnap = true, vertexSnapStrength = 0.35;
  try { bloom = localStorage.getItem('hvBloom') !== 'off'; } catch(e){}
  try { const vs = JSON.parse(localStorage.getItem('hvVertexSnap') || 'null');
    if (vs) { if (vs.on != null) vertexSnap = !!vs.on;
              if (vs.strength >= 0 && vs.strength <= 1) vertexSnapStrength = +vs.strength; } } catch(e){}
  try { const l = parseFloat(localStorage.getItem('hvLightLevel')); if (l >= 0 && l <= 2) level = l; } catch(e){}
  let grade = null;
  try { const a = JSON.parse(localStorage.getItem('hvLightAdjust') || 'null');
    if (a) { if (a.temp >= -1 && a.temp <= 1) temp = a.temp;
             if (a.shadow >= 0 && a.shadow <= 1) shadow = a.shadow;
             if (a.grade) grade = a.grade; } } catch(e){}
  if (window.HVWorld && window.HVWorld.getLightAdjust) {
    try { const w = window.HVWorld.getLightAdjust(); level = w.level; temp = w.temp; shadow = w.shadow; if (w.bloom != null) bloom = !!w.bloom; if (w.grade) grade = w.grade; } catch(e){}
  }
  if (window.HVWorld && window.HVWorld.getVertexSnap) {
    try { const vs = window.HVWorld.getVertexSnap(); vertexSnap = !!vs.on; vertexSnapStrength = vs.strength; } catch(e){}
  }
  return { level, temp, shadow, bloom, vertexSnap, vertexSnapStrength, grade };
}
function lightTempLabel(t){ return t === 0 ? '標準' : (t < 0 ? '冷たい ' + Math.round(-t * 100) : '暖かい ' + Math.round(t * 100)); }
function lightAdjLabel(){ const la = getLightAdj(); return '明るさ' + Math.round(la.level * 100) + '%・' + lightTempLabel(la.temp) + '・ブルーム' + (la.bloom ? 'オン' : 'オフ') + '・頂点揺らぎ' + (la.vertexSnap ? Math.round(la.vertexSnapStrength * 100) + '%' : 'オフ'); }
function setLightAdj(key, val){
  const la = getLightAdj();
  if (key === 'level') la.level = Math.min(200, Math.max(0, +val || 0)) / 100;
  if (key === 'temp') la.temp = Math.min(100, Math.max(-100, +val || 0)) / 100;
  if (key === 'shadow') la.shadow = Math.min(100, Math.max(0, +val || 0)) / 100;
  try { localStorage.setItem('hvLightLevel', String(la.level));
        localStorage.setItem('hvLightAdjust', JSON.stringify({ temp: la.temp, shadow: la.shadow, grade: la.grade })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setLightAdjust) window.HVWorld.setLightAdjust(la);
  const lv = document.getElementById('lightlevelval'); if (lv) lv.textContent = Math.round(la.level * 100) + '%';
  const tv = document.getElementById('lighttempval'); if (tv) tv.textContent = lightTempLabel(la.temp);
  const sv = document.getElementById('lightshadowval'); if (sv) sv.textContent = Math.round(la.shadow * 100) + '%';
}
function resetLightAdj(){
  try { localStorage.setItem('hvLightLevel', '1');
        localStorage.setItem('hvLightAdjust', JSON.stringify({ temp: 0, shadow: 1, grade: { contrast: 0, whites: 0, blacks: 0, clarity: 0, saturation: 0, shadowHue: 240, shadowDensity: 0, midHue: 30, midDensity: 0, highHue: 30, highDensity: 0 } }));
        localStorage.setItem('hvVertexSnap', JSON.stringify({ on: true, strength: 0.35 })); } catch(e){}
  if (window.HVWorld && window.HVWorld.setLightAdjust) window.HVWorld.setLightAdjust({ level: 1, temp: 0, shadow: 1, grade: { contrast: 0, whites: 0, blacks: 0, clarity: 0, saturation: 0, shadowHue: 240, shadowDensity: 0, midHue: 30, midDensity: 0, highHue: 30, highDensity: 0 } });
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
/* v7.144: 開発者モード (Arcanum form). The row shows the
   current display (通常表示 / 開発者モード); entering
   developer mode always asks for the password (a default
   is baked in as a hash; see app-core.js).
   v7.156 (Shoma 22:37): the key-change row is gone;
   the password is fixed. Normal display hides sync, data,
   diagnostics and every personal section. */
let damplowDevKeyErr='';
let damplowDevKeyPin='';
/* v7.157 (Shoma 2026-12-17 22:38): developer password is
   entered on the same calculator as the other passcodes.
   Digits only collect; judgement happens on =, with the
   same correct/wrong sounds (actressLockResult). */
/* v7.247 (Shoma 2026-12-18 06:33): the developer-mode
   calculator screen is the usual calculator screen, like
   login -- no pale card behind it, no explanation text,
   no 戻る button. Tapping around the calculator returns
   to settings; taps on the calculator case itself (keys
   included) never return. */
function damplowDeveloperOutsideTap(ev){
  if(settingsPanel !== 'developer') return false;
  const t = ev && ev.target;
  if(t && t.closest && t.closest('.fxcase')) return false;
  closeSettingsPanel();
  return true;
}
function damplowDeveloperCalcKey(k){
  if(k === 'del'){ actressLockBeep(697, 0.09); damplowDevKeyPin = damplowDevKeyPin.slice(0, -1); }
  else if(k === 'C'){ actressLockBeep(697, 0.12); damplowDevKeyPin = ''; }
  else if(k === '='){ actressLockBeep(1209, 0.09); damplowEnterDeveloperMode(); return; }
  else { actressLockBeep(1209, 0.09); if(damplowDevKeyPin.length < 8) damplowDevKeyPin += k; }
  damplowDevKeyErr = '';
  renderSettingsPanel();
}
async function damplowEnterDeveloperMode(){
  const pin=damplowDevKeyPin;
  if(!(await damplowVerifyDeveloperKey(pin))){
    damplowDevKeyErr='鍵が違います'; damplowDevKeyPin='';
    actressLockResult(false); renderSettingsPanel(); return;
  }
  damplowDevKeyErr=''; damplowDevKeyPin='';
  actressLockResult(true);
  damplowSetAppMode('developer');
  settingsPanel=null; renderSettings();
}
function damplowLeaveDeveloperMode(){
  damplowDevKeyErr=''; damplowDevKeyPin='';
  damplowSetAppMode('normal');
  settingsPanel=null; renderSettings();
}
/* v7.153: the 開発者モード row sits at the very bottom of
   settings. Pressing it in normal display goes straight to
   the password input; pressing it in developer mode returns
   to normal display with no password.
   v7.154 (Shoma 22:25): while in developer mode that same
   row reads 公開モード -- it names where pressing it takes
   you (the public display), still with no password. */
function damplowToggleDeveloperModeRow(){
  damplowDevKeyErr=''; damplowDevKeyPin='';
  if(damplowDeveloperMode()){ damplowLeaveDeveloperMode(); return; }
  openSettingsPanel('developer');
}

/* v7.299 (Shoma 2026-12-18 13:36-13:37): 設定の「データ」は
   容量・描画・読み込み・重さ・フリーズ診断をここで全部
   見られる場所。容量表は app-capacity.js（実寸から生成、
   手書き数字ではない）。個人データの中身・秘密・取得経路は
   出さない。端末保存分は分類ごとの合計だけを測る。 */
function capMB(bytes){
  const mb=(+bytes||0)/1000000;
  return (mb>=10?mb.toFixed(2):mb>=1?mb.toFixed(2):mb.toFixed(3))+'MB';
}
function capacityManifest(){ return window.DAMPLOW_CAPACITY||null; }
function capacityTotalLabel(){
  const m=capacityManifest(); if(!m) return '';
  return capMB(m.publicBytes+m.privateBytes);
}
function capRows(groups){
  return (groups||[]).map(g=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)"><span>'+esc(g.name)+' <span style="color:var(--muted)">'+g.count+'件</span></span><b style="white-space:nowrap">'+capMB(g.bytes)+'</b></div>').join('');
}
function dataCapacityHTML(){
  const m=capacityManifest();
  if(!m) return '<div class="setbox"><div class="setlabel">容量</div><div class="syncstat">容量表を読み込めていない。アプリを開き直すと直ることがある。</div></div>';
  const total=m.publicBytes+m.privateBytes;
  const largest=(m.largest||[]).map(f=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid var(--line)"><span style="word-break:break-all">'+esc(f.name)+'<br><span style="color:var(--muted)">'+esc(f.cat)+'／'+(f.where==='public'?'公開されているもの':'非公開置き場から取得するもの')+'</span></span><b style="white-space:nowrap">'+capMB(f.bytes)+'</b></div>').join('');
  return '<div class="setbox"><div class="setlabel">容量の合計 '+capMB(total)+'</div>'+
    '<div class="syncstat">v'+esc(m.version)+' 時点、'+esc(m.generatedAt)+' に実寸から数えた表。全部MB表示。'+
    '公開されているもの '+capMB(m.publicBytes)+'、非公開置き場から取得するもの '+capMB(m.privateBytes)+'。'+
    '非公開分は全部を最初から端末へ入れるわけではなく、曲・映画・人物などを選んだ時に必要な分だけ取得して端末に残す。</div>'+
    '<div class="setlabel" style="margin-top:12px">公開されているもの（大きい順）</div>'+capRows(m.publicGroups)+
    '<div class="setlabel" style="margin-top:12px">非公開置き場から取得するもの（大きい順）</div>'+capRows(m.privateGroups)+
    '<details style="margin-top:12px"><summary class="setlabel">大きいファイル順に見る</summary><div style="max-height:320px;overflow:auto;margin-top:6px">'+largest+'</div></details>'+
    '<div class="syncstat" style="margin-top:10px">送信上限に近いもの：Damphouse本体 hv-world.js は '+capMB((m.largest.find(f=>f.name==='hv-world.js')||{}).bytes||0)+' で、上限の目安 5.24MB に近い。ここへ素材を足すと送れなくなるため、重い素材は分けて後から読み込む必要がある。</div>'+
    '<div class="setlabel" style="margin-top:12px">この端末に保存されている分</div><div id="datadevstorage" class="syncstat">測っている…</div></div>';
}
function dataDiagHTML(){
  return '<div class="setbox"><div class="setlabel">いまの問題</div><div id="dataproblems" class="syncstat">測っている…</div>'+
    '<div class="setrow" style="margin-top:10px"><button class="btn" onclick="dataDiagRefresh()">診断を更新</button></div></div>'+
    '<div class="setbox" style="margin-top:12px"><div class="setlabel">まとめて診断</div>'+
    '<div class="syncstat">容量・描画・表示・家・壁と階層・住人・読み込み・保存・音動画・操作・公開表示をまとめて確認する。結果はそのままコピーして送れる（個人の中身や秘密は入らない）。</div>'+
    '<div class="setrow" style="margin-top:10px"><button class="btn" onclick="dataRunFullDiag()">診断する</button>'+
    '<button class="btn" onclick="dataCopyFullDiag(this)">結果をコピー</button></div>'+
    '<div id="datafulldiag" style="margin-top:10px"></div></div>'+
    dataCapacityHTML()+
    '<div class="setbox" style="margin-top:12px"><div class="setlabel">描画と重さ</div><div id="datarender" class="syncstat">測っている…</div></div>'+
    '<div class="setbox" style="margin-top:12px"><div class="setlabel">読み込み</div><div id="dataloading" class="syncstat">測っている…</div></div>'+
    '<div class="setbox" style="margin-top:12px"><div class="setlabel">重さの原因候補</div><div id="datacauses" class="syncstat">測っている…</div></div>'+
    '<div class="setlabel" style="margin:16px 0 8px">フリーズ診断</div>'+diagPanelHTML();
}
function dataViewLabel(){
  const v=(typeof currentView!=='undefined')?currentView:'';
  return ({home:'Damphouse',settings:'設定',list:'日記',todo:'Todo',memo:'メモ',charm:'人間的魅力',money:'家計簿',assets:'素材図鑑'})[v]||v||'不明';
}
function dataLocalStorageGroups(){
  const groups={'日記・Todo・メモ・家計簿などの保存データ':0,'設定':0,'音楽・映画の一時保存':0,'その他':0};
  try{
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i)||''; const v=localStorage.getItem(k)||'';
      const bytes=(k.length+v.length)*2;
      if(/bgm|video|clip|loading|vpB64/i.test(k)) groups['音楽・映画の一時保存']+=bytes;
      else if(/diary|todo|memo|money|charm|entries/i.test(k)) groups['日記・Todo・メモ・家計簿などの保存データ']+=bytes;
      else if(/setting|mode|vol|sound|display|legacy|hvRes|font/i.test(k)) groups['設定']+=bytes;
      else groups['その他']+=bytes;
    }
  }catch(e){}
  return groups;
}
async function dataDiagRefresh(){
  const probEl=$('dataproblems'), renEl=$('datarender'), loadEl=$('dataloading'), causeEl=$('datacauses'), devEl=$('datadevstorage');
  if(!probEl) return;
  const problems=[], causes=[];
  const m=capacityManifest();
  /* device storage */
  try{
    const groups=dataLocalStorageGroups();
    let html=Object.keys(groups).map(k=>esc(k)+' '+capMB(groups[k])).join('<br>');
    if(navigator.storage&&navigator.storage.estimate){
      const est=await navigator.storage.estimate();
      if(est&&est.usage!=null) html+='<br>端末の一時保存（ブラウザ全体の目安） '+capMB(est.usage)+(est.quota?'／上限の目安 '+capMB(est.quota):'');
      if(est&&est.quota&&est.usage/est.quota>0.8) problems.push('端末の一時保存が上限に近い。次にすること：使っていない曲や映画の読み込みを増やさず、ブラウザの保存容量を確認する。');
    }
    if(window.caches){
      const keys=await caches.keys(); let count=0;
      for(const k of keys){ const c=await caches.open(k); count+=(await c.keys()).length; }
      html+='<br>一時保存の入れ物 '+keys.length+'個、保存済みファイル '+count+'件';
    }
    if(devEl) devEl.innerHTML=html;
  }catch(e){ if(devEl) devEl.textContent='端末保存分を測れなかった。'; }
  /* rendering */
  let frameText='描画の速さは測っている…';
  const ld=window.LegacyDisplay;
  const ldState=ld&&ld.getState?ld.getState():null;
  const light=ld&&ld.isLight?ld.isLight():false;
  const canvases=Array.from(document.querySelectorAll('canvas'));
  const videos=Array.from(document.querySelectorAll('video'));
  const playingVideos=videos.filter(v=>!v.paused&&!v.ended).length;
  const cityOpen=!!window.__damplowCityOpen;
  let world=null; try{ if(window.HVWorld&&HVWorld.getDiag) world=HVWorld.getDiag(); }catch(e){}
  if(renEl) renEl.innerHTML=
    '現在の画面：'+esc(dataViewLabel())+(cityOpen?'／Dampcity表示中':'')+'<br>'+
    '画面の大きさ：'+window.innerWidth+'×'+window.innerHeight+'、細かさの倍率 '+(window.devicePixelRatio||1)+'<br>'+
    (ldState?('画面の質感：'+esc(ld.label())+'、内部解像度 UI '+ldState.params.uiRes+'／3D '+ldState.params.worldRes+'／動画 '+ldState.params.videoRes+'<br>'):'')+
    '重いフィルター：'+(light?'軽量化が働いていて、重いフィルターは切れている':'有効（軽量化はまだ働いていない）')+'<br>'+
    '描画の面：'+canvases.length+'枚、動画：'+videos.length+'本（再生中 '+playingVideos+'本）<br>'+
    '<span id="dataframes">'+frameText+'</span>'+
    (world?('<br>Damphouse：最後の処理 '+esc(world.lastStage||'不明')+'、最後のフレーム '+(world.lastFrameAgeMs==null?'不明':Math.round(world.lastFrameAgeMs)+'ms前')+'、品質段 '+esc(String(world.qualityLevel))):'<br>Damphouse：まだ起動していない');
  if(light) causes.push('この端末では軽量化が働いている。画面の質感の重いフィルターは切れているので、重さの主因はそこではない可能性が高い。');
  else if(ldState&&ldState.preset!=='original') causes.push('画面の質感の重いフィルターが有効。重い時は「画面の質感」をOriginalにすると切り分けられる。');
  if(playingVideos) causes.push('動画が再生中。街や家と同時に動くため重さに重なる。');
  if(cityOpen) causes.push('Dampcity表示中。建物・車・人・イベントが多いほど重くなる。');
  if(world&&world.payload&&(world.payload.queued||world.payload.active)) causes.push('Damphouse素材を後から読み込み中。読み込みが終わるまで一時的に重くなることがある。');
  if(m){ const top=[].concat(m.publicGroups,m.privateGroups).sort((a,b)=>b.bytes-a.bytes)[0]; if(top) causes.push('容量で一番大きいのは「'+top.name+'」'+capMB(top.bytes)+'。ただし非公開分は選んだ分だけ取得する。'); }
  /* loading + freeze diag collect */
  let diag=null;
  try{ if(window.__damplowDiag) diag=await window.__damplowDiag.collect(); }catch(e){}
  if(loadEl){
    let resources=0; try{ resources=performance.getEntriesByType('resource').length; }catch(e){}
    loadEl.innerHTML='読み込み済みの部品：'+resources+'件<br>'+
      (world&&world.payload?('Damphouse素材：完了 '+world.payload.done+'、実行中 '+world.payload.active+'、待ち '+world.payload.queued+'、エラー '+world.payload.errors+'<br>'):'Damphouse素材：まだ起動していない<br>')+
      '後から読み込むもの：人物・家具・浴室・キッチン・ドラゴンなどの素材、選んだBGM、映画の場面。最初に全部は入れない。<br>'+
      (diag?('版の混在：'+(diag.resourceCheck.mismatches.length?esc(diag.resourceCheck.mismatches.join(', ')):'なし')+'<br>同じ部品の重複読み込み：'+(diag.resourceCheck.duplicates.length?esc(diag.resourceCheck.duplicates.join(', ')):'なし')):'版の混在：測れなかった');
  }
  if(diag){
    if(diag.resourceCheck.mismatches.length) problems.push('版の混在がある（'+diag.resourceCheck.mismatches.join(', ')+'）。次にすること：アプリを開き直して新しい版に揃える。');
    if(diag.resourceCheck.duplicates.length) problems.push('同じ部品を重ねて読み込んでいる（'+diag.resourceCheck.duplicates.join(', ')+'）。');
    if(diag.beat&&diag.beat.maxGapMs>1500) problems.push('処理が止まった間隔がある（最大 '+diag.beat.maxGapMs+'ms）。下のフリーズ診断で「描画だけ／動きだけ／定期処理なし」を切り替えて原因を分ける。');
    if(diag.diagLevel) problems.push('フリーズ診断の切替が「'+diagLevelLabel()+'」になっている。通常に戻す時は下で「通常」を押す。');
  }
  if(world&&world.payload&&world.payload.errors) problems.push('Damphouse素材の読み込みエラーが '+world.payload.errors+'件ある。開き直しても残る場合は下の診断文をコピーして送る。');
  if(world&&world.lastFrameAgeMs!=null&&world.lastFrameAgeMs>2500&&dataViewLabel()==='Damphouse') problems.push('Damphouseの描画が止まっている可能性がある（最後のフレーム '+Math.round(world.lastFrameAgeMs)+'ms前）。下のフリーズ診断を見る。');
  /* v7.389: fail closed. A house that never started used to read
     as "no problem" everywhere because every check treated the
     missing world as empty/zero. */
  let bootDone=false; try{ bootDone=!!(window.__damplowBoot&&__damplowBoot.isDone()); }catch(e){}
  if(bootDone&&!window.HVWorld) problems.push('家が起動していない（読み込みの途中で止まった可能性がある）。次にすること：アプリを開き直す。直らなければ「まとめて診断」の結果をコピーして送る。');
  else if(world&&!world.frames&&!world.warmup) problems.push('家は起動したが、まだ1コマも描けていない。次にすること：少し待って診断を更新する。残るなら結果をコピーして送る。');
  const furnBtns=document.querySelectorAll('.hv-furn-btn').length;
  if(furnBtns>1) problems.push('「家具」ボタンが'+furnBtns+'個に増えている（読み込みのやり直しで残り物が積み重なった形）。次にすること：アプリを開き直して1個に戻るか見る。');
  if(bootDone&&!window.HVBGM) problems.push('音楽の仕組みが起動していない（音楽ボタンが消えている可能性がある）。次にすること：「まとめて診断」の結果をコピーして送る。');
  const recErrs=window.__damplowErrors||[];
  if(recErrs.length) problems.push('エラー記録が'+recErrs.length+'件ある（最後：'+String(recErrs[recErrs.length-1].msg||'').slice(0,120)+'）。次にすること：「まとめて診断」の結果をコピーして送る。');
  if(causeEl) causeEl.innerHTML=causes.length?causes.map(esc).join('<br>'):'大きな原因候補は見当たらない。';
  if(probEl) probEl.innerHTML=problems.length?problems.map(esc).join('<br>'):'問題なし。版の混在、読み込みエラー、描画停止は見つかっていない。';
  const diagOut=$('diagout'); if(diagOut&&diag&&window.__damplowDiag) diagOut.textContent=window.__damplowDiag.text(diag);
  /* frame sampler, stops when panel closes */
  try{
    const frames=[]; let last=0,n=0;
    const tick=now=>{
      if(settingsPanel!=='data') return;
      if(last) frames.push(now-last); last=now;
      if(++n<70){ requestAnimationFrame(tick); return; }
      frames.sort((a,b)=>a-b);
      const med=frames[Math.floor(frames.length/2)]||0, p90=frames[Math.floor(frames.length*0.9)]||0;
      const el=$('dataframes');
      if(el) el.textContent='直近の描画：真ん中 '+med.toFixed(1)+'ms、遅い側 '+p90.toFixed(1)+'ms（小さいほど軽い）';
      if((med>25||p90>40)&&probEl&&probEl.textContent.indexOf('問題なし')===0)
        probEl.textContent='描画が重い（真ん中 '+med.toFixed(1)+'ms、遅い側 '+p90.toFixed(1)+'ms）。次にすること：動画を止める、画面の質感をOriginalにする、イベントを終わらせる、の順で切り分ける。';
    };
    requestAnimationFrame(tick);
  }catch(e){}
}
/* v7.302: one-tap full diagnosis. Runs only on demand; the
   result text is safe to share (no personal contents, no
   secrets, no fetch routes). */
let dataFullDiagText='';
function dataCheck(list,area,ok,detail,cause,next){ list.push({area:area,ok:!!ok,detail:detail||'',cause:cause||'',next:next||''}); }
async function dataRunFullDiag(){
  const out=$('datafulldiag'); if(out) out.innerHTML='<div class="setnote">診断中…</div>';
  const list=[]; const cap=capacityManifest();
  const meta=(document.querySelector('meta[name="app-version"]')||{}).content||'';
  dataCheck(list,'容量',!!cap&&cap.version===meta,cap?('合計 '+capMB(cap.totalBytes)+'／公開 '+capMB(cap.publicBytes)+'／非公開置き場 '+capMB(cap.privateBytes)+'／一番大きいのは '+((cap.publicGroups.concat(cap.privateGroups).sort(function(a,b){return b.bytes-a.bytes;})[0]||{}).name||'')):'容量表が無い','容量表が古いか読み込めていない','アプリを更新してからもう一度診断する');
  const hvNear=cap&&cap.largest.filter(function(f){return f.bytes>5.1e6;});
  dataCheck(list,'送信上限に近いファイル',!hvNear||hvNear.length<=1,hvNear?hvNear.map(function(f){return f.name+' '+capMB(f.bytes);}).join('、'):'なし','大きな素材を本体へ足すと送れなくなる','重い素材は分けて後から読み込む');
  let diag={}; try{ diag=window.__damplowDiag?await __damplowDiag.collect():{}; }catch(e){}
  const world=diag.world||{};
  const frames=[]; await new Promise(function(res){ let last=performance.now(),n=0; function step(t){ frames.push(t-last); last=t; if(++n>=45||settingsPanel!=='data')res(); else requestAnimationFrame(step);} requestAnimationFrame(step); });
  frames.sort(function(a,b){return a-b;}); const med=frames.length?frames[Math.floor(frames.length/2)]:0;
  const ld=window.LegacyDisplay&&LegacyDisplay.getState?LegacyDisplay.getState():null;
  dataCheck(list,'描画',med<=25,'画面 '+dataViewLabel()+'／1コマ中央値 '+med.toFixed(1)+'ms'+(ld?'／質感 '+ld.presetName+(ld.lightweight?'／軽量化中':''):'') ,'重いフィルター、動画、街や家の同時表示が原因になりやすい','画面の質感を軽くする、動画やイベントを止めて比べる');
  const brokenImgs=[].filter.call(document.images,function(i){return i.complete&&i.naturalWidth===0;}).length;
  const zeroCanvas=[].filter.call(document.querySelectorAll('canvas'),function(c){const r=c.getBoundingClientRect();return r.width>0&&r.height===0;}).length;
  const ids={}; let dupIds=0; document.querySelectorAll('[id]').forEach(function(e){ if(ids[e.id])dupIds++; ids[e.id]=1; });
  const overflow=[].filter.call(document.querySelectorAll('button,.pill,.srow'),function(e){const r=e.getBoundingClientRect();return r.width>0&&e.scrollWidth>e.clientWidth+24;}).length;
  const overlays=[].filter.call(document.body.querySelectorAll('div'),function(e){const s=getComputedStyle(e);const r=e.getBoundingClientRect();return s.position==='fixed'&&s.pointerEvents!=='none'&&s.visibility!=='hidden'&&+s.opacity===0&&r.width>=innerWidth*.9&&r.height>=innerHeight*.9;}).length;
  dataCheck(list,'表示の不具合',brokenImgs===0&&zeroCanvas===0&&dupIds===0&&overlays===0&&overflow===0,'空白・欠けた画像 '+brokenImgs+'／高さ0の描画 '+zeroCanvas+'／同じid '+dupIds+'／透明な覆い '+overlays+'／文字あふれ候補 '+overflow,'画像の読み込み失敗、古い部品の残り、透明な覆いが操作を吸っている可能性','この診断結果をそのまま報告する。画面を閉じて開き直しても残るか見る');
  /* v7.389: collect() returns beat / resourceCheck / diagLevel and
     the payload lives on world. This function used to read field
     names that never exist, so freeze, loading and version-mix
     always read as fine. */
  const beat=diag.beat||{};
  dataCheck(list,'フリーズ',!(beat.maxGapMs>1500)&&!world.contextLost,'心拍の最大空白 '+(beat.maxGapMs||0)+'ms／家の最終描画 '+(world.lastFrameAgeMs==null?'不明':world.lastFrameAgeMs+'ms前')+'／診断レベル '+(diag.diagLevel?diagLevelLabel():'通常'),'重い処理が一度に走った、描画が止まった可能性','下のフリーズ診断で描画だけ／動きだけを切り替えて比べる');
  const payload=world.payload||{};
  dataCheck(list,'起動・読み込み',!(payload.errors>0),'読み込み済み素材 '+(performance.getEntriesByType?performance.getEntriesByType('resource').length:'不明')+'件／家の素材 完了 '+(payload.done||0)+'・実行中 '+(payload.active||0)+'・待ち '+(payload.queued||0)+'・失敗 '+(payload.errors||0),'通信や大きな素材の読み込みで止まっている可能性','少し待つ。失敗が残るなら再読み込みして比べる');
  const rc=diag.resourceCheck||{};
  const mism=(rc.mismatches||[]).length, dups=(rc.duplicates||[]).length;
  dataCheck(list,'版ずれ',mism===0&&dups===0&&meta===(typeof APP_VERSION!=='undefined'?APP_VERSION:meta),'表示版 v'+meta+'／混ざった版 '+mism+'件／重複読み込み '+dups+'件','古い保存分と新しい版が混ざっている','アプリを閉じて開き直す。直らなければホーム画面の入れ直しを検討する');
  let sync='未設定'; try{ sync=!relayCfg()?'未設定':(damplowGuestMode()?'友人用リンク':(damplowPersonalVisible()?'本人接続・個人領域表示可':'本人接続・確認待ち')); }catch(e){}
  dataCheck(list,'同期・接続',sync!=='本人接続・確認待ち',sync+'／表示 '+(damplowDeveloperMode()?'開発者モード':'通常表示'),'接続確認が終わっていない、または友人用リンクで入っている','本人端末なら本人用リンク、友人端末なら友人用リンクで入り直す');
  let parseBad=0,keyCount=0; try{ keyCount=localStorage.length; for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),v=localStorage.getItem(k); if(v&&(v[0]==='{'||v[0]==='[')){try{JSON.parse(v);}catch(e){parseBad++;}}}}catch(e){}
  let dupEntry=0; try{ const seen={}; (DB.entries||[]).forEach(function(e){if(seen[e.id])dupEntry++;seen[e.id]=1;}); }catch(e){}
  dataCheck(list,'保存データ',parseBad===0&&dupEntry===0,'端末保存 '+keyCount+'件／読めない保存 '+parseBad+'件／重複した記録 '+dupEntry+'件','保存途中で止まった、古い保存が残っている可能性','消さずにこの結果を報告する');
  const vids=[].slice.call(document.querySelectorAll('video')), playing=vids.filter(function(v){return !v.paused&&!v.ended;}).length, verr=vids.filter(function(v){return v.error;}).length;
  dataCheck(list,'音・動画',verr===0,'動画 '+vids.length+'本（再生中 '+playing+'・エラー '+verr+'）／音声要素 '+document.querySelectorAll('audio').length+'件','動画素材の読み込み失敗、同時再生が重さの原因','動画を止めて重さが変わるか比べる');
  dataCheck(list,'操作・カメラ',overlays===0,'透明な覆い '+overlays+'／画面 '+innerWidth+'×'+innerHeight+'／現在の画面 '+dataViewLabel(),'透明な覆いや古い操作状態が残っている可能性','画面を閉じて開き直す。残るならこの結果を報告する');
  dataCheck(list,'イベント状態',!!window.HVWorld||!window.__damplowCityOpen,(window.__damplowCityOpen?'Dampcity表示中':'Dampcity非表示')+'／家の段階 '+(world.lastStage||'不明'),'イベント中は人・火・乗り物が増えて重くなる','イベントが終わってから重さを比べる');
  dataCheck(list,'人物・街の負荷',!(world.meshes>4000),'家の部品 '+(world.meshes==null?'不明':world.meshes)+'／質感 '+(world.textures==null?'不明':world.textures)+'／明かり '+(world.lights==null?'不明':world.lights),'人物・家具・街の表示物が多い','街と家を同時に開かず、片方で比べる');
  /* v7.389: fail-closed house checks. On 2026-12-19 the house
     never started (init error, HVWorld unpublished, furniture
     button stacked 6x) and every check above still read fine,
     because a missing world was treated as empty/zero. */
  let bootDone=false; try{ bootDone=!!(window.__damplowBoot&&__damplowBoot.isDone()); }catch(e){}
  const furnBtns=document.querySelectorAll('.hv-furn-btn').length;
  const houseOk=window.HVWorld?!!(world.frames||world.warmup):!bootDone;
  dataCheck(list,'家（Damphouse）',houseOk&&furnBtns<=1,
    (window.HVWorld?('起動済み／描いたコマ '+(world.frames||0)+'／最後の処理 '+(world.lastStage||'不明')):(bootDone?'起動していない':'まだ起動の途中'))+'／「家具」ボタン '+furnBtns+'個',
    '読み込みの途中で止まった、やり直しのたびにボタンが積み重なった可能性','アプリを開き直す。直らなければこの結果をそのまま報告する');
  let houseState=null,stateErr='';
  try{ if(window.HVWorld&&HVWorld.getState) houseState=HVWorld.getState(); }catch(e){ stateErr=String(e&&e.message||e); }
  if(houseState){
    const ghost=houseState.wallGhost||{};
    const ghostN=(ghost.ext||0)+(ghost.int||0);
    const sides=(houseState.transparentSides||[]).length;
    const wallOn=houseState.wallMode==='none';
    dataCheck(list,'壁・階層の表示',!(wallOn&&(ghostN>0||sides>0)),
      '壁表示 '+(wallOn?'オン':'オフ')+'／階層 '+(houseState.floorMode||'不明')+'／透けている壁 '+ghostN+'／透けている面 '+sides+'／屋根の透明度 '+(ghost.roofAlpha==null?'不明':(+ghost.roofAlpha).toFixed(2)),
      '壁表示オンなのに手前の壁が透けている、階層を戻した時に透けた残り物がある可能性','壁表示と全体／1階／2階を切り替えて、見え方が追随するか見る');
    const people=[['dummy',houseState.dummy],['person3',houseState.person3],['person4',houseState.person4],['person5',houseState.person5]]
      .filter(function(p){ return p[1]&&p[1].visible!==false&&!p[1].houseEvent; });
    const buried=people.filter(function(p){ return p[1].y!=null&&p[1].y<-0.2; });
    dataCheck(list,'住人の埋まり',buried.length===0,
      '確認した住人 '+people.length+'人／床より下にいる住人 '+buried.length+'人'+(buried.length?'（'+buried.map(function(p){return p[0]+' 高さ'+p[1].y;}).join('、')+'）':''),
      '高さの決め方が崩れて床に埋まっている可能性','この結果をそのまま報告する。誰がどこで埋まっているかも伝える');
    /* v7.391 (Shoma 2026-12-19 13:34「診断の性能に全て
       かかってるよ」): audit the invariants behind today's
       bugs numerically, so a broken state names itself
       instead of reading as fine. Depth order (BUG-320):
       the depth buffer must survive rendering groups 1-3,
       or windows/tub water draw over the roof. Floor mode
       (BUG-321): every floor-tagged mesh's enabled state
       must match the mode. Play character (v7.384): the
       body being controlled must be the saved choice.
       Buttons (BUG-319/286): no duplicated toolbar
       buttons, music button present. City: view/heli/train
       state readable. */
    const audit=(diag.world&&diag.world.audit)||null;
    if(audit){
      const dcBad=(audit.depthClear||[]).filter(function(v){return v===true;}).length;
      const dcUnknown=(audit.depthClear||[]).filter(function(v){return v==null;}).length;
      dataCheck(list,'前後関係（奥行き）',dcBad===0,
        '描画の層ごとの部品数 '+(audit.groups||[]).join('/')+'／層の切替で奥行きが消える層 '+(dcBad?dcBad+'つ（窓や湯船が屋根を貫通して見える形）':'なし')+(dcUnknown?'／確認できない層 '+dcUnknown+'つ':'')+'／透明な素材 '+(audit.transparentMats||0)+'（奥行きを書かないもの '+(audit.transparentNoDepth||0)+'）／描画中の部品 '+(audit.activeMeshes||0),
        '層が切り替わる時に奥行きの記録が消えると、後ろの窓や湯船が手前の屋根・壁に隠れなくなる',
        'この結果をそのまま報告する。全体表示で屋根の上に窓や湯船が見えるかも伝える');
      const fl=audit.floor||{};
      dataCheck(list,'階層表示の整合',(audit.floorMismatch||0)===0,
        '階層 '+(audit.floorMode||'不明')+'／屋根 '+(fl.roofOn||0)+'/'+(fl.roof||0)+' 表示中／1階 '+(fl.lowerOn||0)+'/'+(fl.lower||0)+'／2階 '+(fl.upperOn||0)+'/'+(fl.upper||0)+'／合っていない部品 '+(audit.floorMismatch||0)+'個',
        '1階・2階表示で屋根が残っている、全体表示で消えている部品がある、などの残り物',
        '全体／1階／2階を切り替えて見え方が追随するか見る。残るならこの結果を報告する');
      const win=audit.windows||{};
      dataCheck(list,'窓',!win.error&&(win.loaded||(payload.active||0)>0||(payload.queued||0)>0),
        win.loaded?('読み込み済み／窓の部品 '+(win.units||0)+'個'):('まだ読み込めていない'+(win.error?'（'+String(win.error).slice(0,80)+'）':'（読み込み待ち）')),
        '窓の素材が読み込めていないと、窓が浮いたり消えたりする',
        '少し待って診断を更新する。残るならこの結果を報告する');
    }else if(window.HVWorld){
      dataCheck(list,'前後関係（奥行き）',false,'家の監査情報を読めなかった（古い部品が混ざっている可能性）','版の混在で診断の材料が揃っていない','アプリを開き直して版を揃える');
    }
    const play=houseState.play||{};
    let savedPlay=null; try{ savedPlay=localStorage.getItem('hvPlayKey1'); }catch(e){}
    dataCheck(list,'操作キャラ',!savedPlay||!play.key||savedPlay===play.key,
      'いま操作している体 '+(play.key||'不明')+'／保存されている選択 '+(savedPlay||'なし')+'／視点 '+(play.view||'不明'),
      '選んだキャラではなく別の体に戻っている形（タップが今の体に吸われた、古い保存で上書きされた）',
      '「操作」を押して住人をタップし、乗り移れるか見る。戻るならこの結果を報告する');
  }else if(window.HVWorld){
    dataCheck(list,'壁・階層の表示',false,'家の状態を読めなかった'+(stateErr?'（'+stateErr+'）':''),'家の初期化が途中で止まっている可能性','アプリを開き直す。直らなければこの結果をそのまま報告する');
  }
  /* v7.391: leftover buttons and the music button. On
     2026-12-19 the furniture button stacked 6x (BUG-319)
     and earlier the music button vanished entirely
     (BUG-286); both are plain DOM facts. */
  const btnLabels={};
  document.querySelectorAll('button').forEach(function(b){
    const t=(b.textContent||'').trim();
    if(['家具','操作','全体','1階','2階'].indexOf(t)>=0) btnLabels[t]=(btnLabels[t]||0)+1;
  });
  const dupBtns=Object.keys(btnLabels).filter(function(k){return btnLabels[k]>1;});
  const furnN=document.querySelectorAll('.hv-furn-btn').length;
  dataCheck(list,'ボタンの残り物',dupBtns.length===0&&furnN<=1,
    '左道具欄のボタン '+Object.keys(btnLabels).map(function(k){return k+'×'+btnLabels[k];}).join('、')+'／「家具」ボタン '+furnN+'個',
    '読み込みのやり直しでボタンが積み重なっている形',
    'アプリを開き直して1個に戻るか見る。残るならこの結果を報告する');
  let bgmTracks=null,bgmBtnInDom=false;
  try{
    if(window.HVBGM){
      bgmBtnInDom=!!(HVBGM.btn&&document.contains(HVBGM.btn));
      if(HVBGM.getTracks) bgmTracks=HVBGM.getTracks().length;
    }
  }catch(e){}
  dataCheck(list,'音楽ボタン',!!window.HVBGM&&bgmBtnInDom&&(bgmTracks==null||bgmTracks>0),
    window.HVBGM?('音楽の仕組み あり／ボタン '+(bgmBtnInDom?'画面にある':'画面に無い')+'／見えている曲 '+(bgmTracks==null?'不明':bgmTracks+'曲')):'音楽の仕組みが起動していない',
    '音楽パネルの組み立てが途中で止まると、ボタンごと消える',
    '家を開いて左道具欄に音楽ボタンがあるか見る。無いならこの結果を報告する');
  let cityDiag=null; try{ if(window.__damplowCityDiag) cityDiag=__damplowCityDiag(); }catch(e){}
  if(cityDiag){
    dataCheck(list,'街（Dampcity）',true,
      (cityDiag.open?'表示中':'非表示')+'／視点 '+(cityDiag.heliView?'ヘリ':cityDiag.streetMode?'街・幽霊':cityDiag.viewMode)+'／飛んでいるヘリ '+cityDiag.helisFlying+'機'+(cityDiag.heliArm?'／ヘリ選択待ち':'')+'／電車内 '+(cityDiag.trainInterior?'表示中':'なし'),
      '','');
  }
  const errs=window.__damplowErrors||[];
  const worldErrs=(world.errors||0)+(world.lastError?1:0);
  dataCheck(list,'エラー記録',errs.length===0&&!worldErrs,
    (errs.length?errs.slice(-5).map(function(e){return e.msg;}).join(' ／ '):'画面側の記録なし')+'／家側のエラー '+(world.errors||0)+'件'+(world.lastError?'（最後：'+String(world.lastError).slice(0,120)+'）':''),
    '読み込みや描画の途中で失敗した処理がある','この結果をそのまま報告する');
  const personalShown=[].some.call(document.querySelectorAll('#pillnav button[data-nav="list"],#pillnav button[data-nav="todo"],#pillnav button[data-nav="memo"]'),function(b){return getComputedStyle(b).display!=='none';});
  const shouldHide=!damplowPersonalVisible();
  dataCheck(list,'公開・友人表示',!(shouldHide&&personalShown),'個人領域の入口 '+(personalShown?'表示中':'非表示')+'／'+sync,'通常・友人表示で個人領域が開いている可能性','すぐにこの結果を報告し、友人には共有しない');
  const bad=list.filter(function(x){return !x.ok;});
  dataFullDiagText='Damplow診断 v'+meta+' '+new Date().toLocaleString('ja-JP')+'\n'+(bad.length?'問題あり（'+bad.length+'件）':'問題なし')+'\n'+list.map(function(x){return (x.ok?'［x］':'［ ］')+' '+x.area+'：'+x.detail+(x.ok?'':'\n  原因候補：'+x.cause+'\n  次にすること：'+x.next);}).join('\n');
  if(out) out.innerHTML='<div class="setlabel">'+(bad.length?'問題あり（'+bad.length+'件）':'問題なし')+'</div>'+
    (bad.length?bad.map(function(x){return '<div class="setnote"><b>'+esc(x.area)+'</b>：'+esc(x.detail)+'<br>原因候補：'+esc(x.cause)+'<br>次にすること：'+esc(x.next)+'</div>';}).join(''):'<div class="setnote">容量・描画・表示・読み込み・保存・音動画・操作・公開表示に、目立った問題は見つからなかった。</div>')+
    '<details><summary>詳しい数字と全部の項目</summary><div class="setnote" style="white-space:pre-wrap">'+esc(dataFullDiagText)+'</div></details>';
}
async function dataCopyFullDiag(btn){
  if(!dataFullDiagText) await dataRunFullDiag();
  try{ await navigator.clipboard.writeText(dataFullDiagText); if(btn)btn.textContent='コピーした'; }
  catch(e){ const t=document.createElement('textarea'); t.value=dataFullDiagText; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); if(btn)btn.textContent='コピーした'; }
}
/* v7.444 (Shoma 2026-12-20 08:24): a device that lost its owner
   connection (shortcut re-add / storage reset) or entered on
   the friend link had no in-app way back: the drive panel only
   offered a raw secret field, or for guests only disconnect.
   Paste the owner link here, same validation as the start
   screen row; it installs unverified and the relay ping in
   app-sync verifies it before personal sections return. */
function damplowOwnerLinkBoxHTML(){
  return '<div class="setbox" style="margin-top:12px">'+
    '<div class="setlabel">本人用リンクを接続</div>'+
    '<div class="syncstat">日記・Todo・メモ・人間的魅力・家計簿は消えていません。本人接続が切れている間だけ隠れています。本人用リンクを貼って接続すると戻ります。</div>'+
    '<input class="textin" id="ownerlinkpaste" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="本人用リンクを貼る" style="margin-top:8px">'+
    '<div class="setrow"><button class="btn primary" onclick="damplowOwnerLinkConnect()">本人用リンクで接続</button></div>'+
    '<div class="syncstat" id="ownerlinkpastestat"></div>'+
    '</div>';
}
function damplowOwnerLinkConnect(){
  const input=document.getElementById('ownerlinkpaste');
  const stat=document.getElementById('ownerlinkpastestat');
  const raw=input?input.value.trim():'';
  if(input) input.value='';
  const m=raw.match(/[#&]damplow-owner=([^&\s]+)/);
  if(!m){ if(stat) stat.textContent='本人用リンクを貼ってください。友人用リンクでは本人接続できません。'; return; }
  let payload=null;
  try{
    let b64=decodeURIComponent(m[1]).replace(/-/g,'+').replace(/_/g,'/');
    while(b64.length%4) b64+='=';
    const bin=atob(b64), bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    payload=JSON.parse(new TextDecoder().decode(bytes));
  }catch(e){ payload=null; }
  const url=payload&&payload.url?String(payload.url):RELAY_URL_DEFAULT;
  if(!payload||!payload.secret||!/^https:\/\/script\.google\.com\//.test(url)){
    if(stat) stat.textContent='リンクを読み取れませんでした。もう一度コピーして貼ってください。';
    return;
  }
  try{ localStorage.setItem('diaryStandalone.relay',
    JSON.stringify({url:url,secret:String(payload.secret),verified:false})); }catch(e){}
  if(stat) stat.textContent='本人接続を保存しました。確認のため読み直します。';
  setTimeout(function(){ location.reload(); },600);
}
function renderSettingsMain(){
  $('settingsmain').innerHTML =
    /* v7.446 (Shoma 2026-12-20 13:34: put it inside settings,
       not at the bottom of the screen): developer mode without
       a verified owner connection hides the personal sections;
       say the data is not gone here, at the top of settings,
       and route to the owner-link paste. */
    ((damplowDeveloperMode() && !damplowPersonalVisible()) ?
    '<div class="setbox" id="damplowOwnerNotice" role="status" style="margin-bottom:12px">'+
      '<div class="setlabel">日記などは消えていません</div>'+
      '<div class="syncstat">'+(damplowGuestMode()
        ? '今は友人用リンクで入っているため、日記・Todo・メモ・人間的魅力・家計簿を隠しています。本人用リンクを接続すると戻ります。'
        : 'この端末の本人接続が切れているため、日記・Todo・メモ・人間的魅力・家計簿を隠しています。本人用リンクを接続すると戻ります。')+'</div>'+
      '<div class="setrow"><button class="btn primary" onclick="damplowOpenOwnerConnect()">本人用リンクを接続する</button></div>'+
    '</div>' : '')+
    '<div class="groupcard">'+
      srow(SICON.db, '画面の質感', (window.LegacyDisplay?LegacyDisplay.label():''), "openSettingsPanel('display')")+
      srow(SICON.palette, '金と茶色モード', damplowGoldBrown() ? 'オン' : 'オフ', "damplowToggleGoldBrown()")+
      damplowGoldBrownLatticePanel()+
      damplowGoldBrownTextPanel()+
    '</div>'+
    '<div class="groupcard">'+
      srow(SICON.sound, 'サウンド', 'BGM ' + Math.round(bgmVol * 100) + '%・SE ' + (soundOn ? Math.round(soundVol * 100) + '%' : 'オフ'), "openSettingsPanel('sound')")+
      srow(SICON.sound, 'BGM', bgmZoneVal(), "openSettingsPanel('bgm')")+
    '</div>'+
    '<div class="groupcard">'+
      srow(SICON.sound, 'クレジット', '', "openSettingsPanel('credits')")+
    '</div>'+
    (damplowDeveloperMode() ?
    '<button class="pillrow" onclick="openSettingsPanel(\'drive\')"><span class="ic">'+SICON.cloud+'</span><span class="lb">Google Drive 同期</span><span style="color:var(--muted)">'+esc(driveVal())+'</span><span class="chev">›</span></button>' : '')+
    /* v7.299 (Shoma 2026-12-18 13:36): 今のモード panel is
       gone; データ sits in the same place, just above the
       開発者モード / 公開モード row. */
    '<div class="groupcard">'+
      srow(SICON.db, 'データ', capacityTotalLabel(), "openSettingsPanel('data')")+
    '</div>'+
    ((damplowDeveloperMode() || (window.mpVisible && mpVisible())) ?
    '<div class="groupcard">'+
      srow(SICON.db, 'マルチプレイ試作', (window.mpStatus ? mpStatus() : ''), "openSettingsPanel('multiplayer')")+
    '</div>' : '')+
    '<button class="pillrow" onclick="damplowToggleDeveloperModeRow()"><span class="ic">'+SICON.db+'</span><span class="lb">'+(damplowDeveloperMode() ? '公開モード' : '開発者モード')+'</span><span style="color:var(--muted)">'+(damplowDeveloperMode() ? '開発者モード中' : '通常表示')+'</span><span class="chev">›</span></button>';
}

/* v5.42 BGM panel (Shoma 2026-12-15 00:16): settings shows the
   non-home track only; the home track is changed from the home
   music button. Saved homeTrack value is left untouched. */
function bgmZoneVal(){
  try{
    if(!window.HVBGM) return '';
    const st=HVBGM.getState(), tr=HVBGM.getTracks();
    const name=id=>{ const t=tr.find(x=>x.id===id); return t?t.title:''; };
    return name(st.awayTrack);
  }catch(e){ return ''; }
}
function bgmPick(zoneName, id){
  if(window.HVBGM) HVBGM.selectTrack(id, zoneName);
  renderSettings();
}
function bgmStop(zoneName){
  if(window.HVBGM) HVBGM.stopZone(zoneName);
  renderSettings();
}
/* v7.337: same per-song 通常/インスト switch as the house
   music panel; one saved choice per song, shared by both. */
function bgmVariantPick(id, kind){
  if(window.HVBGM && HVBGM.setVariant) HVBGM.setVariant(id, kind);
  const w=document.getElementById('bgmListWrap');
  if(w) w.innerHTML=bgmListHTML();
}
/* v5.59 (Shoma 2026-12-15 07:56): same as the home list --
   grouped by artist, with a search box (title / artist). The
   search re-renders only the list wrap so focus is kept. */
let bgmSearchQuery='';
/* v7.139 (Shoma 2026-12-17 21:02): artist names only;
   pressing the blue bar pops that artist's songs out. */
let bgmExpandedArtists={};
function bgmArtistToggle(el){
  const a=decodeURIComponent(el.getAttribute('data-bgm-artist'));
  if(bgmExpandedArtists[a]) delete bgmExpandedArtists[a];
  else bgmExpandedArtists[a]=true;
  const w=document.getElementById('bgmListWrap');
  if(w) w.innerHTML=bgmListHTML();
}
function bgmSearchInput(el){
  bgmSearchQuery=el.value.trim().toLowerCase();
  const w=document.getElementById('bgmListWrap');
  if(w) w.innerHTML=bgmListHTML();
}
function bgmListHTML(){
  const st=HVBGM.getState(), tr=HVBGM.getTracks();
  const loadingTrack=st.loadingId ? tr.find(t=>t.id===st.loadingId) : null;
  const zoneName='away', curId=st.awayTrack, isStopped=st.stopped.away;
  const groups=[], byAuthor={};
  tr.forEach(t=>{
    if(bgmSearchQuery && t.title.toLowerCase().indexOf(bgmSearchQuery)<0 &&
       t.author.toLowerCase().indexOf(bgmSearchQuery)<0) return;
    if(!byAuthor[t.author]){ byAuthor[t.author]=[]; groups.push(t.author); }
    byAuthor[t.author].push(t);
  });
  let h='<div class="setlabel" style="margin-top:14px">Damphouse以外</div>';
  /* v7.222 (Shoma 2026-12-18 05:15): show the load, don't leave
     silence unexplained -- same spinner as the music button */
  /* v7.239 (Shoma 06:14): グルグルはアルバムのところ --
     this line is just the words, the spinner sits on the
     loading track's jacket below. */
  if(loadingTrack) h+='<div role="status" aria-live="polite" style="display:flex;align-items:center;gap:7px;padding:7px 2px 2px;font-size:13px;line-height:1.35">'+
    '<span>「'+esc(loadingTrack.title)+'」を読み込み中…</span></div>';
  if(!groups.length) h+='<div class="note">見つからなかった。</div>';
  groups.forEach(a=>{
    const artistOpen=!!(bgmSearchQuery || bgmExpandedArtists[a] || byAuthor[a].some(t=>t.id===st.loadingId));
    const hasCurrent=byAuthor[a].some(t=>t.id===curId);
    h+='<button type="button" data-bgm-artist="'+encodeURIComponent(a)+'" aria-expanded="'+(artistOpen?'true':'false')+'" onclick="bgmArtistToggle(this)" style="display:flex;align-items:center;gap:6px;width:100%;text-align:left;margin:10px 0 4px;padding:7px 8px;font-family:inherit;font-size:14px;font-weight:bold;color:#fff;background:linear-gradient(90deg,#000080,#1084d0);cursor:pointer;border:1px solid #000;box-shadow:inset 1px 1px 0 #1084d0;-webkit-touch-callout:none;user-select:none;touch-action:manipulation"><span style="flex:1;min-width:0">'+esc(a)+(hasCurrent&&!isStopped&&!artistOpen?' ▶':'')+'</span><span aria-hidden="true">'+(artistOpen?'▾':'▸')+'</span></button>';
    if(!artistOpen) return;
    h+=byAuthor[a].map(t=>{
      const cur=t.id===curId, isLoading=t.id===st.loadingId;
      const bothKinds=(t.variants||[]).length>1;
      const subLabel=bothKinds
        ? (t.sub && t.sub!=='Instrumental' ? t.sub : '')
        : t.instrumentalOnly ? '元々インスト'
        : (t.variants||[])[0]==='instrumental' ? 'インストのみ' : '通常のみ';
      /* v7.366: switch inside the card, same as house panel.
         Shoma 2026-12-19 10:55: one "Vo." button left of the
         jacket toggles vocal on (normal) / off
         (instrumental), same as the house panel. */
      return '<div class="hv-bgm-track-card'+(cur?' is-current':'')+'">' +
        '<div class="hv-bgm-track-body">' +
        '<button class="srow" onclick="bgmPick(\''+zoneName+'\',\''+t.id+'\')"' +
        (isLoading?' aria-busy="true"':'')+'>' +
        '<span class="lb">'+esc(t.title)+(subLabel?' ('+esc(subLabel)+')':'') +
        '<br><span style="font-size:13px;opacity:.8">'+esc(t.author)+'</span></span>' +
        (isLoading&&!t.jacket?'<span style="display:flex;align-items:center;gap:6px"><span class="hv-bgm-spinner'+(cur?' hv-bgm-spinner-light':'')+'" role="status" aria-label="読み込み中"></span><span style="font-size:13px">読み込み中</span></span>'
          :cur?'<span>'+(isStopped?'止まってる':'\u25b6')+'</span>':'') +
        '</button>' +
        '</div>' +
        (bothKinds
          ? '<button type="button" class="hv-bgm-vo-btn" aria-pressed="'+
            (t.variant==='normal'?'true':'false')+'" ' +
            'aria-label="'+esc(t.title)+' のボーカル'+
            (t.variant==='normal'?'有り。押すと無しになる':'無し。押すと有りになる')+'" ' +
            'title="ボーカル有り／無し" ' +
            'onclick="bgmVariantPick(\''+t.id+'\',\''+
            (t.variant==='normal'?'instrumental':'normal')+'\')">Vo.</button>'
          : '') +
        (t.jacket?'<span class="hv-bgm-jacket"><img alt="" loading="lazy" width="44" height="44" src="'+t.jacket+'" onerror="this.style.display=\'none\'">' +
          (isLoading?'<span class="hv-bgm-jacket-spin" role="status" aria-label="読み込み中"><span class="hv-bgm-spinner hv-bgm-spinner-light" aria-hidden="true"></span></span>':'') +
          '</span>':'') +
        '</div>';
    }).join('');
  });
  h+='<button class="srow" onclick="bgmStop(\''+zoneName+'\')"><span class="lb">止める</span></button>';
  return h;
}
/* v6.03 (Shoma 2026-12-15 15:54, iPhone 12): the track list
   ran the full page height and pushed through under the tab
   bar, which floated mid-screen. The list is now its own
   bounded scroll region that ends above the tab bar, and the
   search field is 16px so iOS does not auto-zoom the page
   (which also displaces fixed bars). */
/* v7.222: BGM load state changes (start / playing / failed)
   refresh only the settings track list, so the spinner appears
   and disappears without rebuilding the panel or losing the
   search text, focus, or scroll position. */
document.addEventListener('damplow-bgm-state', ()=>{
  /* Only while the BGM panel is actually open: a leftover
     list in a hidden panel must not keep re-rendering. */
  if(settingsPanel!=='bgm') return;
  const w=document.getElementById('bgmListWrap');
  if(!w || !window.HVBGM) return;
  const top=w.scrollTop;
  w.innerHTML=bgmListHTML();
  w.scrollTop=top;
});
function bgmPanelHTML(){
  if(!window.HVBGM) return '<div class="setbox"><div class="note">音楽の読み込みが終わってから開いてほしい。</div></div>';
  bgmSearchQuery='';
  return '<div class="setbox">'+
    '<input type="search" placeholder="曲名・アーティストで検索" autocomplete="off" oninput="bgmSearchInput(this)" '+
    'style="width:100%;box-sizing:border-box;margin-top:10px;padding:8px;font-family:inherit;font-size:16px;background:#fff;color:#000;border:1px solid;border-color:#808080 #fff #fff #808080;box-shadow:inset 1px 1px 0 #000;outline:none">'+
    '<div id="bgmListWrap" style="max-height:calc(100dvh - 262px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));min-height:min(160px,40dvh);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;box-sizing:border-box">'+bgmListHTML()+'</div>'+
    '</div>';
}
/* v7.07 (Shoma 2026-12-16 11:48): feedback box so friends
   can send opinions. v7.14 (14:22): moved out of Settings
   to the bell panel, as the tab right of 更新予定; the
   form itself (poster tabs, outbox, received list) is
   unchanged and still lives here. Entries append to
   damplow-feedback.json through the relay (get -> append ->
   put, de-duped by id). Unsent entries stay in a local outbox
   and retry on panel open / after the relay is verified, so
   a pre-sync or offline device never loses what was written.
   v7.08 (Shoma 2026-12-16 12:00): the received list now
   accumulates below the form and anyone can read it
   (no lock needed; guest devices may already get
   damplow-*.json through the relay).
   v7.09 (Shoma 2026-12-16 12:07): the only posters are
   Shoma and his friend, so the name field became two
   tappable tabs (しょまん / たくみ). The choice is
   remembered per device; nothing is pre-selected on a
   fresh device so entries are never misattributed.
   v7.10 (Shoma 2026-12-16 12:08): friend tab renamed
   たくみ -> とびた; a stored たくみ choice migrates.
   v7.131 (Shoma 2026-12-17 20:00): ゆうき added as a
   third poster tab. */
const FEEDBACK_FILE='damplow-feedback.json';
const FEEDBACK_OUTBOX='diaryStandalone.feedbackOutbox';
const FEEDBACK_POSTER='diaryStandalone.feedbackPoster';
const FEEDBACK_OWNER_KEYS='diaryStandalone.feedbackOwnerKeys';
const FEEDBACK_POSTERS=['しょまん','とびた','ゆうき'];
let feedbackSending=false;
let feedbackLastItems=[];
/* v7.284 (Shoma 2026-12-18 11:54): feedback can carry one
   photo. The image is re-encoded on the device as JPEG
   (which also drops EXIF/location data), capped at 1280px
   on the long side and about 0.18MB, then stored inline as
   item.photo so the append-only feedback file and watcher
   stay light. */
const FEEDBACK_PHOTO_MAX_BYTES=180000;
const FEEDBACK_PHOTO_MAX_DIM=1280;
let feedbackPhotoDraft=null;
let feedbackPhotoBusy=false;
/* v7.441 (Shoma 2026-12-19 23:57): "ここで写真の比率自由に
   いじれたりできない？" The shrunk full photo is kept as
   the source and the draft is the cropped result, so the
   frame can be widened again after narrowing it. Crop is
   normalized {x,y,w,h} over the source; re-encoding the
   crop as JPEG keeps the same size caps and still drops
   EXIF/location data. */
let feedbackPhotoSource=null;
let feedbackPhotoCrop=null;
let feedbackPhotoCropImg=null;
let feedbackPhotoCropSeq=0;
function feedbackPoster(){
  try{ let v=localStorage.getItem(FEEDBACK_POSTER)||'';
    if(v==='たくみ'){ v='とびた'; try{ localStorage.setItem(FEEDBACK_POSTER,v); }catch(e){} }
    return FEEDBACK_POSTERS.indexOf(v)>=0?v:''; }catch(e){ return ''; }
}
function feedbackSetPoster(name){
  if(FEEDBACK_POSTERS.indexOf(name)<0) return;
  try{ localStorage.setItem(FEEDBACK_POSTER,name); }catch(e){}
  document.querySelectorAll('.feedbackposter').forEach(b=>{
    b.classList.toggle('on', b.getAttribute('data-poster')===name);
  });
  const st=$('feedbackstat');
  if(st && st.textContent==='投稿主を選んでね。') st.textContent='';
  if($('feedbacklist')) feedbackLoadList();
}
function feedbackOutbox(){
  try{ const a=JSON.parse(localStorage.getItem(FEEDBACK_OUTBOX)||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; }
}
function feedbackSaveOutbox(a){
  try{ localStorage.setItem(FEEDBACK_OUTBOX, JSON.stringify(a)); }catch(e){}
}

function feedbackPhotoValid(photo){
  return !!(photo && typeof photo==='object' &&
    typeof photo.data==='string' &&
    /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(photo.data) &&
    photo.data.length<=280000 &&
    Number(photo.w)>0 && Number(photo.h)>0 &&
    Number(photo.w)<=FEEDBACK_PHOTO_MAX_DIM &&
    Number(photo.h)<=FEEDBACK_PHOTO_MAX_DIM);
}
function feedbackPhotoBytes(data){
  const body=String(data||'').split(',')[1]||'';
  return Math.floor(body.length*3/4);
}
function feedbackPhotoCropText(){
  if(!feedbackPhotoSource || !feedbackPhotoCrop) return '';
  const w=Math.max(1,Math.round(feedbackPhotoCrop.w*feedbackPhotoSource.w));
  const h=Math.max(1,Math.round(feedbackPhotoCrop.h*feedbackPhotoSource.h));
  const ratio=w>=h ? (w/h).toFixed(2)+' : 1' : '1 : '+(h/w).toFixed(2);
  return '比率 '+ratio+'（'+w+'×'+h+'）';
}
function feedbackPhotoCropBoxStyle(){
  const c=feedbackPhotoCrop||{x:0,y:0,w:1,h:1};
  return 'left:'+(c.x*100)+'%;top:'+(c.y*100)+'%;width:'+(c.w*100)+'%;height:'+(c.h*100)+'%';
}
function feedbackPhotoDraftHTML(){
  if(!feedbackPhotoDraft || !feedbackPhotoSource || !feedbackPhotoCrop) return '';
  const mb=(feedbackPhotoBytes(feedbackPhotoDraft.data)/1000000).toFixed(2);
  const sw=feedbackPhotoSource.w, sh=feedbackPhotoSource.h;
  const handles=['nw','n','ne','e','se','s','sw','w'].map(hd=>{
    const pos={nw:'left:-14px;top:-14px;cursor:nwse-resize',n:'left:calc(50% - 14px);top:-14px;cursor:ns-resize',
      ne:'right:-14px;top:-14px;cursor:nesw-resize',e:'right:-14px;top:calc(50% - 14px);cursor:ew-resize',
      se:'right:-14px;bottom:-14px;cursor:nwse-resize',s:'left:calc(50% - 14px);bottom:-14px;cursor:ns-resize',
      sw:'left:-14px;bottom:-14px;cursor:nesw-resize',w:'left:-14px;top:calc(50% - 14px);cursor:ew-resize'}[hd];
    return '<div data-fb-handle="'+hd+'" aria-hidden="true" style="position:absolute;width:28px;height:28px;'+pos+';touch-action:none">'+
      '<div style="position:absolute;left:7px;top:7px;width:12px;height:12px;background:#fff;border:2px solid #111;box-sizing:border-box;pointer-events:none"></div></div>';
  }).join('');
  return '<div style="margin-top:10px">'+
    '<div id="feedbackphotocrop" role="group" aria-label="写真の切り抜き枠" '+
    'style="position:relative;width:min(100%,340px,calc(420px * '+(sw/sh)+'));aspect-ratio:'+sw+' / '+sh+';'+
    'border:1px solid var(--line);background:#fff;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none">'+
    '<img src="'+feedbackPhotoSource.data+'" alt="添付する写真" draggable="false" '+
    'style="display:block;width:100%;height:100%;object-fit:fill;pointer-events:none">'+
    '<div id="feedbackphotocropbox" style="position:absolute;box-sizing:border-box;border:2px solid #fff;'+
    'outline:1px solid rgba(0,0,0,.65);box-shadow:0 0 0 9999px rgba(0,0,0,.45);cursor:move;touch-action:none;'+
    feedbackPhotoCropBoxStyle()+'">'+handles+'</div></div>'+
    '<div class="syncstat" style="margin-top:6px">枠の角や辺をドラッグすると比率を自由に変えられるよ。枠の中をドラッグで位置、2本指ピンチで枠の大きさも変えられる。</div>'+
    '<div class="syncstat" id="feedbackphotoratio" style="margin-top:2px">'+feedbackPhotoCropText()+'</div>'+
    '<div class="syncstat" id="feedbackphotom" style="margin-top:2px">写真を添付するよ（約'+mb+'MB）。位置情報は送らない。</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">'+
    '<button type="button" class="btn" onclick="feedbackPhotoCropReset()">全体に戻す</button>'+
    '<button type="button" class="btn" onclick="feedbackPhotoChoose()">差し替える</button>'+
    '<button type="button" class="btn" onclick="feedbackPhotoClear()">写真を外す</button></div></div>';
}
function feedbackPhotoCropPaint(){
  const box=$('feedbackphotocropbox');
  if(box) box.style.cssText='position:absolute;box-sizing:border-box;border:2px solid #fff;'+
    'outline:1px solid rgba(0,0,0,.65);box-shadow:0 0 0 9999px rgba(0,0,0,.45);cursor:move;touch-action:none;'+
    feedbackPhotoCropBoxStyle();
  const rt=$('feedbackphotoratio');
  if(rt) rt.textContent=feedbackPhotoCropText();
}
async function feedbackPhotoApplyCrop(){
  if(!feedbackPhotoSource || !feedbackPhotoCrop) return;
  const seq=++feedbackPhotoCropSeq;
  feedbackPhotoBusy=true;
  try{
    if(!feedbackPhotoCropImg || feedbackPhotoCropImg.src!==feedbackPhotoSource.data){
      const img=new Image();
      await new Promise((resolve,reject)=>{ img.onload=resolve; img.onerror=reject; img.src=feedbackPhotoSource.data; });
      if(seq!==feedbackPhotoCropSeq) return;
      feedbackPhotoCropImg=img;
    }
    const img=feedbackPhotoCropImg;
    const sx=Math.min(feedbackPhotoSource.w-1,Math.max(0,Math.round(feedbackPhotoCrop.x*feedbackPhotoSource.w)));
    const sy=Math.min(feedbackPhotoSource.h-1,Math.max(0,Math.round(feedbackPhotoCrop.y*feedbackPhotoSource.h)));
    const sw=Math.max(1,Math.min(feedbackPhotoSource.w-sx,Math.round(feedbackPhotoCrop.w*feedbackPhotoSource.w)));
    const sh=Math.max(1,Math.min(feedbackPhotoSource.h-sy,Math.round(feedbackPhotoCrop.h*feedbackPhotoSource.h)));
    let scale=1, data='', w=sw, h=sh;
    for(let attempt=0; attempt<8; attempt++){
      w=Math.max(1,Math.round(sw*scale));
      h=Math.max(1,Math.round(sh*scale));
      const canvas=document.createElement('canvas');
      canvas.width=w; canvas.height=h;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h);
      ctx.drawImage(img,sx,sy,sw,sh,0,0,w,h);
      const quality=Math.max(.42,.85-attempt*.07);
      data=canvas.toDataURL('image/jpeg',quality);
      if(feedbackPhotoBytes(data)<=FEEDBACK_PHOTO_MAX_BYTES) break;
      scale*=.78;
    }
    if(seq!==feedbackPhotoCropSeq) return;
    if(feedbackPhotoBytes(data)>FEEDBACK_PHOTO_MAX_BYTES) throw new Error('image too large after compression');
    feedbackPhotoDraft={data:data,w:w,h:h,bytes:feedbackPhotoBytes(data)};
    const mbEl=$('feedbackphotom');
    if(mbEl) mbEl.textContent='写真を添付するよ（約'+(feedbackPhotoBytes(data)/1000000).toFixed(2)+'MB）。位置情報は送らない。';
  }catch(e){
    const st=$('feedbackstat');
    if(st && seq===feedbackPhotoCropSeq) st.textContent='切り抜きを反映できなかった。もう一度枠を動かしてね。';
  }finally{
    if(seq===feedbackPhotoCropSeq) feedbackPhotoBusy=false;
  }
}
function feedbackPhotoCropReset(){
  if(!feedbackPhotoSource) return;
  feedbackPhotoCrop={x:0,y:0,w:1,h:1};
  feedbackPhotoCropPaint();
  feedbackPhotoApplyCrop();
}
function feedbackPhotoBindCrop(){
  const stage=$('feedbackphotocrop');
  if(!stage || stage.dataset.fbBound) return;
  stage.dataset.fbBound='1';
  const pointers=new Map();
  let mode='', startCrop=null, startPinch=0, startCenter=null;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  function minW(){ return Math.min(1,48/Math.max(1,feedbackPhotoSource.w)); }
  function minH(){ return Math.min(1,48/Math.max(1,feedbackPhotoSource.h)); }
  function setCrop(c){
    c.w=clamp(c.w,minW(),1); c.h=clamp(c.h,minH(),1);
    c.x=clamp(c.x,0,1-c.w); c.y=clamp(c.y,0,1-c.h);
    feedbackPhotoCrop=c; feedbackPhotoCropPaint();
  }
  stage.addEventListener('pointerdown',e=>{
    if(!feedbackPhotoSource || !feedbackPhotoCrop) return;
    e.preventDefault();
    try{ stage.setPointerCapture(e.pointerId); }catch(err){}
    const rect=stage.getBoundingClientRect();
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===2){
      const pts=Array.from(pointers.values());
      startPinch=Math.max(1,Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y));
      startCrop=Object.assign({},feedbackPhotoCrop);
      startCenter={x:startCrop.x+startCrop.w/2,y:startCrop.y+startCrop.h/2};
      mode='pinch';
    }else if(pointers.size===1){
      const hd=e.target && e.target.dataset ? e.target.dataset.fbHandle : '';
      mode=hd||'move';
      startCrop=Object.assign({},feedbackPhotoCrop);
      stage.dataset.fbStartX=String(e.clientX); stage.dataset.fbStartY=String(e.clientY);
      stage.dataset.fbRectW=String(Math.max(1,rect.width)); stage.dataset.fbRectH=String(Math.max(1,rect.height));
    }
  });
  stage.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId) || !startCrop) return;
    e.preventDefault();
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(mode==='pinch' && pointers.size>=2){
      const pts=Array.from(pointers.values()).slice(0,2);
      const dist=Math.max(1,Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y));
      const k=dist/startPinch;
      const w=clamp(startCrop.w*k,minW(),1), h=clamp(startCrop.h*k,minH(),1);
      setCrop({x:startCenter.x-w/2,y:startCenter.y-h/2,w:w,h:h});
      return;
    }
    if(pointers.size!==1) return;
    const dx=(e.clientX-Number(stage.dataset.fbStartX||e.clientX))/Number(stage.dataset.fbRectW||1);
    const dy=(e.clientY-Number(stage.dataset.fbStartY||e.clientY))/Number(stage.dataset.fbRectH||1);
    const c=Object.assign({},startCrop);
    if(mode==='move'){ c.x=startCrop.x+dx; c.y=startCrop.y+dy; }
    else{
      if(mode.indexOf('e')>=0) c.w=startCrop.w+dx;
      if(mode.indexOf('s')>=0) c.h=startCrop.h+dy;
      if(mode.indexOf('w')>=0){ c.x=startCrop.x+dx; c.w=startCrop.w-dx; }
      if(mode.indexOf('n')>=0){ c.y=startCrop.y+dy; c.h=startCrop.h-dy; }
      /* keep the opposite edge fixed while clamping */
      if(c.w<minW()){ if(mode.indexOf('w')>=0) c.x=startCrop.x+startCrop.w-minW(); c.w=minW(); }
      if(c.h<minH()){ if(mode.indexOf('n')>=0) c.y=startCrop.y+startCrop.h-minH(); c.h=minH(); }
      if(c.x<0){ c.w+=c.x; c.x=0; }
      if(c.y<0){ c.h+=c.y; c.y=0; }
      if(c.x+c.w>1) c.w=1-c.x;
      if(c.y+c.h>1) c.h=1-c.y;
    }
    setCrop(c);
  });
  function endPointer(e){
    if(!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if(pointers.size===1){
      /* pinch -> one finger: restart as move from here */
      const pt=Array.from(pointers.values())[0];
      mode='move'; startCrop=Object.assign({},feedbackPhotoCrop);
      const rect=stage.getBoundingClientRect();
      stage.dataset.fbStartX=String(pt.x); stage.dataset.fbStartY=String(pt.y);
      stage.dataset.fbRectW=String(Math.max(1,rect.width)); stage.dataset.fbRectH=String(Math.max(1,rect.height));
      return;
    }
    if(pointers.size===0){ mode=''; startCrop=null; feedbackPhotoApplyCrop(); }
  }
  stage.addEventListener('pointerup',endPointer);
  stage.addEventListener('pointercancel',endPointer);
}
function feedbackPhotoRenderDraft(){
  const el=$('feedbackphotodraft');
  if(el){ el.innerHTML=feedbackPhotoDraftHTML(); feedbackPhotoBindCrop(); }
  const btn=$('feedbackphotobtn');
  if(btn) btn.textContent=feedbackPhotoDraft?'写真を差し替える':'写真を選ぶ';
}
function feedbackPhotoChoose(){
  const input=$('feedbackphotoinput');
  if(input) input.click();
}
function feedbackPhotoClear(){
  feedbackPhotoDraft=null;
  feedbackPhotoSource=null; feedbackPhotoCrop=null; feedbackPhotoCropImg=null;
  const input=$('feedbackphotoinput');
  if(input) input.value='';
  feedbackPhotoRenderDraft();
  const st=$('feedbackstat');
  if(st) st.textContent='写真を外したよ。';
}
async function feedbackPhotoLoadBitmap(file){
  if(window.createImageBitmap){
    try{ return await createImageBitmap(file,{imageOrientation:'from-image'}); }catch(e){}
    try{ return await createImageBitmap(file); }catch(e){}
  }
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((resolve,reject)=>{
      const im=new Image();
      im.onload=()=>resolve(im);
      im.onerror=()=>reject(new Error('image load'));
      im.src=url;
    });
    return img;
  }finally{
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
}
async function feedbackPhotoPick(input){
  const file=input && input.files && input.files[0];
  const st=$('feedbackstat');
  if(!file) return;
  if(feedbackPhotoBusy) return;
  if(file.size>25*1000000){
    if(st) st.textContent='写真が大きすぎるよ。25MB以下の写真を選んでね。';
    input.value=''; return;
  }
  if(file.type && file.type.indexOf('image/')!==0){
    if(st) st.textContent='写真ファイルを選んでね。';
    input.value=''; return;
  }
  feedbackPhotoBusy=true;
  if(st) st.textContent='写真を小さくしているよ…';
  try{
    const bmp=await feedbackPhotoLoadBitmap(file);
    const srcW=bmp.width||bmp.naturalWidth, srcH=bmp.height||bmp.naturalHeight;
    if(!srcW || !srcH) throw new Error('image size');
    let scale=Math.min(1,FEEDBACK_PHOTO_MAX_DIM/Math.max(srcW,srcH));
    let data='', w=0, h=0;
    for(let attempt=0; attempt<8; attempt++){
      w=Math.max(1,Math.round(srcW*scale));
      h=Math.max(1,Math.round(srcH*scale));
      const canvas=document.createElement('canvas');
      canvas.width=w; canvas.height=h;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='#fff'; ctx.fillRect(0,0,w,h);
      ctx.drawImage(bmp,0,0,w,h);
      const quality=Math.max(.42,.82-attempt*.07);
      data=canvas.toDataURL('image/jpeg',quality);
      if(feedbackPhotoBytes(data)<=FEEDBACK_PHOTO_MAX_BYTES) break;
      scale*=.78;
    }
    if(bmp.close) bmp.close();
    if(feedbackPhotoBytes(data)>FEEDBACK_PHOTO_MAX_BYTES) throw new Error('image too large after compression');
    feedbackPhotoDraft={data:data,w:w,h:h,bytes:feedbackPhotoBytes(data)};
    feedbackPhotoSource={data:data,w:w,h:h,bytes:feedbackPhotoBytes(data)};
    feedbackPhotoCrop={x:0,y:0,w:1,h:1};
    feedbackPhotoCropImg=null;
    feedbackPhotoRenderDraft();
    if(st) st.textContent='写真を付けたよ。送る前に差し替えや取り消しもできる。';
  }catch(e){
    if(st) st.textContent='この写真は読み込めなかった。別の写真を選んでね。';
  }finally{
    feedbackPhotoBusy=false;
    input.value='';
  }
}
function feedbackPhotoOpen(id){
  const item=feedbackLastItems.find(x=>x && x.id===id && feedbackPhotoValid(x.photo));
  if(!item) return;
  feedbackPhotoClose();
  const wrap=document.createElement('div');
  wrap.id='feedbackphotooverlay';
  wrap.setAttribute('role','dialog');
  wrap.setAttribute('aria-label','フィードバック写真');
  wrap.style.cssText='position:fixed;inset:0;z-index:10030;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(18px + env(safe-area-inset-top,0px)) 14px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box';
  wrap.innerHTML='<img src="'+item.photo.data+'" alt="フィードバック写真" style="max-width:100%;max-height:calc(100dvh - 120px);object-fit:contain;background:#fff">'+
    '<button type="button" class="btn" style="margin-top:14px" onclick="feedbackPhotoClose()">閉じる</button>';
  wrap.addEventListener('click',e=>{ if(e.target===wrap) feedbackPhotoClose(); });
  document.body.appendChild(wrap);
}
function feedbackPhotoClose(){
  const el=$('feedbackphotooverlay');
  if(el) el.remove();
}

/* v7.205 (Shoma 2026-12-18 04:39): feedback that an update
   has dealt with gets its check automatically in the log.
   The link lives in the changelog, not in the feedback file
   (which stays append-only): a shipment that answers
   feedback carries "fbIds":["<feedback id>",...] on its
   APP_CHANGELOG entry (next to "fb":"<poster name>"), and
   the log below derives ［x］対応済み v<版> from that.
   Nothing to tick by hand when shipping -- adding the
   changelog entry is the tick. If several versions list
   the same id, the earliest one is the version shown. */
function feedbackDoneMap(list){
  const src=Array.isArray(list)?list
    :(typeof APP_CHANGELOG!=='undefined'?APP_CHANGELOG:[]);
  const done={};
  src.slice().reverse().forEach(e=>{
    if(e && Array.isArray(e.fbIds)){
      e.fbIds.forEach(id=>{ if(id && !done[id]) done[id]=e.v||''; });
    }
  });
  return done;
}

function feedbackPanelHTML(){
  const pending=feedbackOutbox().length;
  const poster=feedbackPoster();
  return '<div class="setbox">'+
    /* v7.128 (Shoma 2026-12-17 19:45): say what kind of
       feedback to write, above the form. */
    '<div class="setlabel">どんなことを書いてほしいか</div>'+
    '<div class="note" style="margin:0 0 14px;line-height:1.7;color:var(--text);font-size:calc(var(--fs) * .82)">'+
    '追加してほしい曲や、見つけたバグを書いてね。<br>'+
    '・追加してほしい曲（曲名・アーティスト名）<br>'+
    '・見つけたバグ（どこで、何をしたら起きたか）<br>'+
    '・重い、固まる、音が出ないなど困ったこと<br>'+
    '・人物、街、ゴジラなど「こうなったらいいな」<br>'+
    '・好きなところ、変だと思ったところ、ただの感想<br>'+
    '書いてくれたものは読んで、直せるものは直すよ。</div>'+
    '<div class="setlabel">投稿主</div>'+
    '<div class="segrow" style="margin-bottom:12px">'+FEEDBACK_POSTERS.map(n=>'<button type="button" class="seg feedbackposter'+(poster===n?' on':'')+'" data-poster="'+n+'" onclick="feedbackSetPoster(\''+n+'\')">'+n+'</button>').join('')+'</div>'+
    '<div class="setlabel">意見・気づいたこと</div>'+
    '<textarea class="textin" id="feedbacktext" rows="6" maxlength="2000" placeholder="自由に書いてね" style="width:100%;box-sizing:border-box;resize:vertical;font-size:16px;line-height:1.5"></textarea>'+
    '<div class="setlabel" style="margin-top:14px">写真（任意）</div>'+
    '<input type="file" id="feedbackphotoinput" accept="image/*" style="display:none" onchange="feedbackPhotoPick(this)">'+
    '<div class="setrow" style="margin-top:8px"><button type="button" class="btn" id="feedbackphotobtn" onclick="feedbackPhotoChoose()">写真を選ぶ</button></div>'+
    '<div class="syncstat">写真は端末側で自動で小さくしてから送るよ。位置情報は送らない。</div>'+
    '<div id="feedbackphotodraft">'+feedbackPhotoDraftHTML()+'</div>'+
    '<div class="setrow" style="margin-top:12px"><button class="btn primary" id="feedbacksend" onclick="feedbackSend()">送る</button></div>'+
    '<div class="syncstat" id="feedbackstat">'+(pending?('未送信が'+pending+'件あるよ。送れるようになったら自動で送るね。'):'')+'</div>'+
    '</div>'+
    '<div class="setbox" style="margin-top:12px"><div class="setlabel">届いた意見</div><div id="feedbacklist" class="syncstat">読み込み中…</div></div>';
}
/* v7.280 (Shoma 2026-12-18 11:26): a poster can cancel a
   mistaken feedback entry. The feedback file stays
   append-only: cancellation is another record
   {kind:'cancel', targetId:<feedback id>} appended through
   the same outbox/relay path, never a physical delete.
   New posts carry ownerHash = SHA-256 of a random key kept
   only on the posting device; the cancel record reveals
   that one-time key as ownerProof so the watcher can verify
   it against ownerHash. Legacy posts have no ownerHash, so
   they can be cancelled only while the matching poster tab
   is selected (the identity model the form already uses). */
function feedbackOwnerKeys(){
  try{ const o=JSON.parse(localStorage.getItem(FEEDBACK_OWNER_KEYS)||'{}');
    return (o && typeof o==='object' && !Array.isArray(o))?o:{}; }catch(e){ return {}; }
}
function feedbackSaveOwnerKey(id,key){
  const o=feedbackOwnerKeys(); o[id]=key;
  try{ localStorage.setItem(FEEDBACK_OWNER_KEYS, JSON.stringify(o)); }catch(e){}
}
function feedbackNewOwnerKey(){
  try{
    const a=new Uint8Array(24); crypto.getRandomValues(a);
    return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){
    return Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  }
}
async function feedbackHash(text){
  try{
    const buf=await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text||'')));
    return Array.from(new Uint8Array(buf),b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){ return ''; }
}
function feedbackCancelValid(target,cancel,proofHash){
  if(!target || !cancel || cancel.kind!=='cancel') return false;
  if(!target.id || cancel.targetId!==target.id) return false;
  if(!target.name || cancel.name!==target.name) return false;
  if(target.ownerHash) return !!proofHash && proofHash===target.ownerHash;
  return true;
}
async function feedbackCancelledMap(items){
  const byId={};
  (items||[]).forEach(x=>{ if(x && x.id && x.kind!=='cancel') byId[x.id]=x; });
  const cancelled={};
  for(const x of (items||[])){
    if(!x || x.kind!=='cancel' || cancelled[x.targetId]) continue;
    const target=byId[x.targetId];
    const proofHash=(target && target.ownerHash && x.ownerProof)
      ? await feedbackHash(x.ownerProof) : '';
    if(feedbackCancelValid(target,x,proofHash)) cancelled[x.targetId]=x;
  }
  return cancelled;
}
function feedbackCanCancel(x,cancelled){
  if(!x || x.kind==='cancel' || !x.id) return false;
  if(cancelled && cancelled[x.id]) return false;
  if(feedbackPoster()!==x.name) return false;
  if(x.ownerHash && !feedbackOwnerKeys()[x.id]) return false;
  return true;
}
async function feedbackCancel(id){
  const target=feedbackLastItems.find(x=>x && x.id===id && x.kind!=='cancel');
  const st=$('feedbackstat');
  if(!target) return;
  const cancelled=await feedbackCancelledMap(feedbackLastItems.concat(feedbackOutbox()));
  if(cancelled[id]){ if(st) st.textContent='その意見は取り消し済みだよ。'; feedbackLoadList(); return; }
  if(!feedbackCanCancel(target,cancelled)){
    if(st) st.textContent='自分の投稿だけ取り消せるよ。投稿主が合っているか確認してね。';
    return;
  }
  if(!window.confirm('このフィードバックを取り消す？\n取り消すと、対応は中止されるよ。')) return;
  const box=feedbackOutbox();
  if(box.some(x=>x && x.kind==='cancel' && x.targetId===id)){
    if(st) st.textContent='取り消しは送信待ちだよ。';
    return;
  }
  const key=feedbackOwnerKeys()[id]||'';
  const item={
    id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),
    at:Date.now(),
    name:target.name,
    text:'',
    version:(typeof APP_VERSION!=='undefined'?APP_VERSION:''),
    ua:navigator.userAgent.slice(0,160),
    kind:'cancel',
    targetId:id
  };
  if(key) item.ownerProof=key;
  box.push(item); feedbackSaveOutbox(box);
  if(st) st.textContent='取り消しを送信中…';
  const ok=await feedbackFlush();
  if(st) st.textContent=ok ? '取り消したよ。対応は中止するね。'
    : '今は送れなかった。端末に保存したので、後で自動で送るね。';
  feedbackLoadList();
}
async function feedbackFlush(){
  if(feedbackSending) return false;
  const box=feedbackOutbox();
  if(!box.length) return true;
  if(!relayCfg()){
    /* v7.445 (Shoma 2026-12-20 13:29): common public
       functions work with no sync connection. Feedback
       submission goes to the stream Worker's append-only
       /feedback route, which merges server-side; reading
       the list still needs a connection. */
    feedbackSending=true;
    try{
      const res=await fetch(
        'https://damplow-bgm-stream.absol-lab.workers.dev/feedback',
        {method:'POST',headers:{'Content-Type':'application/json'},
         body:JSON.stringify({items:box})});
      const j=await res.json().catch(()=>null);
      if(!res.ok||!j||!j.ok) return false;
      feedbackSaveOutbox([]);
      return true;
    }catch(e){ return false; }
    finally{ feedbackSending=false; }
  }
  feedbackSending=true;
  try{
    let items=[];
    const st=await relayCall('stat', FEEDBACK_FILE);
    if(st.exists){
      const got=await relayCall('get', FEEDBACK_FILE);
      const parsed=JSON.parse(got.content||'[]');
      items=Array.isArray(parsed)?parsed:(parsed.items||[]);
      if(!Array.isArray(items)) throw new Error('feedback file shape');
    }
    const ids=new Set(items.map(x=>x&&x.id));
    const cancelTargets=new Set(items.filter(x=>x&&x.kind==='cancel').map(x=>x.targetId));
    box.forEach(x=>{
      if(!x || ids.has(x.id)) return;
      if(x.kind==='cancel' && cancelTargets.has(x.targetId)) return;
      items.push(x);
      if(x.kind==='cancel') cancelTargets.add(x.targetId);
    });
    items.sort((a,b)=>(a.at||0)-(b.at||0));
    await relayCall('put', FEEDBACK_FILE, JSON.stringify(items));
    feedbackSaveOutbox([]);
    return true;
  }catch(e){ return false; }
  finally{ feedbackSending=false; }
}
async function feedbackSend(){
  const ta=$('feedbacktext'), st=$('feedbackstat'), btn=$('feedbacksend');
  const poster=feedbackPoster();
  if(!poster){ if(st) st.textContent='投稿主を選んでね。'; return; }
  const text=(ta?ta.value:'').trim();
  if(feedbackPhotoBusy){ if(st) st.textContent='写真の準備が終わってから送ってね。'; return; }
  if(!text && !feedbackPhotoDraft){ if(st) st.textContent='何か書くか、写真を選んでから送ってね。'; return; }
  const item={
    id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),
    at:Date.now(),
    name:poster,
    text:text.slice(0,2000),
    version:(typeof APP_VERSION!=='undefined'?APP_VERSION:''),
    ua:navigator.userAgent.slice(0,160)
  };
  if(feedbackPhotoDraft && feedbackPhotoValid(feedbackPhotoDraft)) item.photo=Object.assign({},feedbackPhotoDraft);
  const ownerKey=feedbackNewOwnerKey();
  const ownerHash=await feedbackHash(ownerKey);
  if(ownerHash){ item.ownerHash=ownerHash; feedbackSaveOwnerKey(item.id,ownerKey); }
  const box=feedbackOutbox(); box.push(item); feedbackSaveOutbox(box);
  if(ta) ta.value='';
  feedbackPhotoDraft=null;
  feedbackPhotoSource=null; feedbackPhotoCrop=null; feedbackPhotoCropImg=null;
  feedbackPhotoRenderDraft();
  if(btn) btn.disabled=true;
  if(st) st.textContent='送信中…';
  const ok=await feedbackFlush();
  if(btn) btn.disabled=false;
  if(st) st.textContent=ok ? '送れたよ。ありがとう。'
    : (relayCfg() ? '今は送れなかった。端末に保存したので、後で自動で送るね。'
                  : '今は送れなかった。端末に保存したので、後で自動で送るね。');
  feedbackLoadList();
}
function feedbackPanelInit(){
  feedbackPhotoBindCrop();
  if(feedbackOutbox().length){
    feedbackFlush().then(ok=>{
      const st=$('feedbackstat');
      if(st && ok && !feedbackOutbox().length) st.textContent='未送信分を送れたよ。';
      feedbackLoadList();
    });
  }
  feedbackLoadList();
}
async function feedbackLoadList(){
  const el=$('feedbacklist'); if(!el) return;
  try{
    let items=[];
    if(relayCfg()){
      const st=await relayCall('stat', FEEDBACK_FILE);
      if(st.exists){
        const got=await relayCall('get', FEEDBACK_FILE);
        const parsed=JSON.parse(got.content||'[]');
        items=Array.isArray(parsed)?parsed:(parsed.items||[]);
      }
    }
    const ids=new Set(items.map(x=>x&&x.id));
    feedbackOutbox().forEach(x=>{ if(!ids.has(x.id)) items.push(Object.assign({},x,{pending:true})); });
    feedbackLastItems=items.slice();
    const cancelled=await feedbackCancelledMap(items);
    const visible=items.filter(x=>x && x.kind!=='cancel')
      .slice().sort((a,b)=>(b.at||0)-(a.at||0));
    if(!visible.length){ el.textContent=relayCfg()?'まだ届いてないよ。':'同期の設定をすると、届いた意見がここに溜まっていくよ。'; return; }
    const done=feedbackDoneMap();
    el.innerHTML=visible.map(x=>{
      const d=new Date(x.at||0);
      const when=isNaN(d)?'':(d.getFullYear()+'/'+pad2(d.getMonth()+1)+'/'+pad2(d.getDate())+' '+pad2(d.getHours())+':'+pad2(d.getMinutes()));
      const dv=(x.id && done[x.id])||'';
      const isCancelled=!!(x.id && cancelled[x.id]);
      const check=isCancelled
        ? '<span style="font-weight:bold;color:#8a1f1f">［x］取り消し済み</span>　'
        : (dv
          ? '<span style="font-weight:bold;color:#0a6b0a">［x］対応済み'+(dv?' v'+esc(dv):'')+'</span>　'
          : '<span style="color:var(--muted)">［ ］</span>　');
      const photoBtn=feedbackPhotoValid(x.photo)
        ? '<div style="margin-top:8px"><button type="button" aria-label="写真を大きく見る" onclick="feedbackPhotoOpen(\''+escA(x.id)+'\')" style="padding:0;border:1px solid var(--line);background:#fff;cursor:pointer'+(isCancelled?';opacity:.45':'')+'"><img src="'+x.photo.data+'" alt="フィードバック写真" loading="lazy" style="display:block;max-width:160px;max-height:120px;width:auto;height:auto;object-fit:contain"></button><div class="syncstat">写真をタップすると大きく見られるよ。</div></div>'
        : '';
      const cancelBtn=feedbackCanCancel(x,cancelled)
        ? '<div style="margin-top:6px"><button type="button" class="btn" onclick="feedbackCancel(\''+escA(x.id)+'\')">取り消す</button></div>'
        : '';
      return '<div style="padding:10px 2px;border-bottom:1px solid var(--line);color:var(--text)">'+
        '<div style="color:var(--muted);font-size:13px">'+check+esc(when)+(x.name?'・'+esc(x.name):'')+(x.version?'・v'+esc(x.version):'')+(x.pending?'・未送信':'')+'</div>'+
        '<div style="white-space:pre-wrap;line-height:1.6'+(isCancelled?';opacity:.55;text-decoration:line-through':'')+'">'+esc(x.text||(feedbackPhotoValid(x.photo)?'（写真）':''))+'</div>'+photoBtn+cancelBtn+'</div>';
    }).join('');
  }catch(e){ el.textContent='読み込めなかった。'; }
}
function openSettingsPanel(name){
  /* v6.95: data export/delete sits behind the same lock as
     the personal sections, so a logged-in device handed to
     a friend cannot bypass it through Settings.
     v7.45 (Shoma 2026-12-17 09:33): the Google Drive sync
     panel is NOT password-gated any more -- he said the
     password there is not needed. Personal sections and
     the data panel keep their lock. */
  if((name==='drive' || name==='diag') && !damplowDeveloperMode()) return;
  if(name==='multiplayer' && !damplowDeveloperMode() &&
     !(window.mpVisible && mpVisible())) return;
  /* v7.300: データ診断は通常表示でも開く。個人データ操作は
     パネル内で本人確認後だけ表示する。 */
  if(name==='bgm') bgmExpandedArtists={};
  settingsPanel=name; renderSettingsPanel(); window.scrollTo(0,0);
}
function closeSettingsPanel(){
  settingsPanel=null; damplowDevKeyPin=''; damplowDevKeyErr='';
  /* Leave first, render second: blur the search field (iOS
     focus can eat the first tap and displace fixed bars),
     hide and clear the panel, then rebuild the main list.
     Even if that rebuild throws, the panel is already gone. */
  try{ if(document.activeElement && document.activeElement.blur) document.activeElement.blur(); }catch(e){}
  hideSettingsPanel();
  renderSettings(); window.scrollTo(0,0);
}
function panelShell(title, inner){
  return '<div class="panelnav"><button type="button" class="back" onclick="closeSettingsPanel()">‹ 戻る</button><div class="pttl">'+esc(title)+'</div><div class="spacer44"></div></div>'+inner;
}
function renderSettingsPanel(){
  /* Callers like setSoundOn/setMannerMode re-render the panel
     unconditionally; with no panel open that used to show the
     previous panel's leftover contents over the main list. */
  if(!settingsPanel){ hideSettingsPanel(); return; }
  $('settingsmain').style.display='none';
  const p=$('settingspanel'); p.style.display='block';
  if(settingsPanel==='developer'){
    p.innerHTML =
      '<div onclick="damplowDeveloperOutsideTap(event)" style="position:fixed;inset:0;z-index:10010;overflow-y:auto;background:var(--tex-teal,#008080);padding:calc(18px + env(safe-area-inset-top,0px)) 0 calc(104px + env(safe-area-inset-bottom,0px));box-sizing:border-box">'+
      '<div style="max-width:320px;margin:18px auto 0;padding:0 16px;text-align:center;color:#fff;font-size:20px;font-weight:700;letter-spacing:.12em">開発者モード</div>'+
      (damplowDeveloperMode()
        ? ''+
          '<div style="text-align:center;margin-top:18px"><button class="btn" onclick="damplowLeaveDeveloperMode()">通常表示に戻す</button></div>'
        : '<div style="max-width:320px;margin:14px auto 0;text-align:center;padding:0 16px">'+
          damplowCalculatorHTML(damplowDevKeyPin, 'damplowDeveloperCalcKey')+
          (damplowDevKeyErr ? '<div style="color:#fff;margin-top:2px">'+esc(damplowDevKeyErr)+'</div>' : '')+
          '</div>')+
      '</div>';
    if(!damplowDeveloperMode()){ actressLockLoadSounds(); actressLockLoadShotgun(); actressLockLoadRegister(); }
  }
  else if(settingsPanel==='text'){ settingsPanel=null; renderSettings(); return; } /* v7.307: 文字の大きさ設定は廃止。保存済みの大きさはそのまま効く */
  else if(settingsPanel==='font'){ settingsPanel=null; renderSettings(); return; }
  else if(settingsPanel==='leading'){ settingsPanel=null; renderSettings(); return; } /* v7.306: 行間設定は廃止。保存済みの行間はそのまま効く */
  else if(settingsPanel==='multiplayer'){
    p.innerHTML = panelShell('マルチプレイ試作',
      window.mpPanelHTML ? mpPanelHTML() : '<div class="setbox">読み込み中</div>');
  }
  else if(settingsPanel==='display'){
    p.innerHTML = panelShell('画面の質感', window.LegacyDisplay ? LegacyDisplay.panelHTML() : '<div class="setbox">読み込み中</div>');
  }
  else if(settingsPanel==='bgm'){
    p.innerHTML = panelShell('BGM', bgmPanelHTML());
  }
  else if(settingsPanel==='sound'){
    const pct = Math.round(soundVol * 100); const bpct = Math.round(bgmVol * 100);
    p.innerHTML = panelShell('サウンド',
      '<div class="setbox"><div class="setlabel">サウンド</div><div class="segrow">' +
      '<button class="seg' + (soundOn ? ' on' : '') + '" onclick="setSoundOn(true)">オン</button>' +
      '<button class="seg' + (!soundOn ? ' on' : '') + '" onclick="setSoundOn(false)">オフ</button></div>' +
      '<div class="setlabel" style="margin-top:18px">マナーモードでも音を出す</div><div class="segrow">' +
      '<button class="seg' + (window.HVMannerMode && HVMannerMode() ? ' on' : '') + '" onclick="setMannerMode(true)">オン</button>' +
      '<button class="seg' + (window.HVMannerMode && HVMannerMode() ? '' : ' on') + '" onclick="setMannerMode(false)">オフ</button></div>' +
       '<div class="setlabel" style="margin-top:18px">BGM音量 <span id="bgmvolval">' + bpct + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + bpct + '" oninput="setBgmVol(this.value)" style="width:100%; accent-color:var(--accent)">' +
      '<div class="setlabel" style="margin-top:18px">イコライザー</div>' +
      (window.HVEQBands ? window.HVEQBands().map(function (b, i) {
        var g = window.HVEQGains()[i];
        return '<div class="setlabel" style="margin-top:10px">' + b.label +
          ' <span id="eqval' + i + '">' + (g > 0 ? '+' : '') + Math.round(g) + 'dB</span></div>' +
          '<input type="range" id="eqslider' + i + '" min="-12" max="12" step="1" value="' + g + '"' +
          ' oninput="window.HVSetEQBand && window.HVSetEQBand(' + i + ', this.value)"' +
          ' style="width:100%; accent-color:var(--accent)">';
      }).join('') : '') +
      '<div class="setrow" style="margin-top:12px"><button class="btn" onclick="window.HVResetEQ && window.HVResetEQ()">フラットに戻す</button></div>' +
      '<div class="setlabel" style="margin-top:18px">エフェクト</div>' +
      '<div class="segrow" style="flex-wrap:wrap">' +
      (window.HVFXPresets ? window.HVFXPresets().map(function (p) {
        return '<button class="seg' + (window.HVFXPreset() === p.id ? ' on' : '') +
          '" data-fxpreset="' + p.id + '"' +
          ' onclick="window.HVSetFXPreset && window.HVSetFXPreset(\'' + p.id + '\')">' +
          p.label + '</button>';
      }).join('') : '') +
      '</div>' +
      '<div class="setlabel" style="margin-top:18px">SE音量 <span id="sndvolval">' + pct + '%</span></div>' +
      '<input type="range" min="0" max="100" step="5" value="' + pct + '" oninput="setSoundVol(this.value, false)" onchange="setSoundVol(this.value, true)" style="width:100%; accent-color:var(--accent)"' + (soundOn ? '' : ' disabled') + '>' +
      '</div>');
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
      '<div class="setrow" style="margin-top:12px"><button class="btn" onclick="resetLightAdj()">初期値に戻す</button></div>' +
      '</div>');
  }
  else if(settingsPanel==='drive'){
    if(damplowGuestMode()){
      p.innerHTML = panelShell('同期と写真',
        '<div class="setbox">'+
        '<div class="setlabel">友人用接続</div>'+
        '<div class="syncstat">音楽・映像などの素材取得だけに使う形です。日記・Todo・メモ・人間的魅力・家計簿はこの端末に表示されません。</div>'+
        '<div class="setrow"><button class="btn" onclick="relayClear()">友人用接続を解除</button></div>'+
        '<div class="syncstat" id="relaystat"></div>'+
        '</div>'+damplowOwnerLinkBoxHTML());
      renderSyncStatus();
      return;
    }
    p.innerHTML = panelShell('同期と写真',
      (damplowPersonalVisible() ?
      '<div class="setbox">'+
      '<div class="setrow"><button class="btn primary" onclick="syncNow(\'manual\')">今すぐ同期</button></div>'+
      '<div class="syncstat" id="syncstat"></div>'+
      '</div>' : '')+
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">中継（Apps Script）</div>'+
      '<div class="syncstat">URL は初期値のまま、シークレットだけ貼ってください。</div>'+
      '<input class="textin" id="relayurl" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="中継の URL" value="'+escA(relayCfg() ? relayCfg().url : RELAY_URL_DEFAULT)+'">'+
      '<input class="textin" id="relaysecret" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="シークレット" value="" style="margin-top:8px">'+
      '<div class="setrow"><button class="btn primary" onclick="relaySaveAndTest()">保存して接続テスト</button>'+(relayCfg() ? '<button class="btn" onclick="relayClear()">中継を解除</button>' : '')+'</div>'+
      '<div class="syncstat" id="relaystat">'+(relayCfg() ? (damplowPersonalVisible() ? '設定済みです。' : '設定済みです（接続確認待ち）。') : '未設定です（この間は端末内に保存されます）。')+'</div>'+
      '</div>'+
      (damplowPersonalVisible() ? '' : damplowOwnerLinkBoxHTML())+
      (damplowPersonalVisible() ?
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">友人用共有</div>'+
      '<div class="setrow"><button class="btn primary" onclick="damplowCopyGuestShareLink()">友人用の共有リンクをコピー</button></div>'+
      '<div class="syncstat" id="sharelinkstat">リンクで入った端末では日記・Todo・メモ・人間的魅力・家計簿は表示されず、音楽・映像などの素材取得だけに使う形になります。リンク自体は鍵なので、友人以外には見せないでください。</div>'+
      '</div>'+
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">本人用リンク（新しいブラウザ用）</div>'+
      '<div class="setrow"><button class="btn primary" onclick="damplowCopyOwnerInstallLink()">本人用のリンクをコピー</button></div>'+
      '<div class="syncstat" id="ownerlinkstat">新しいブラウザやパソコンでこのリンクを一度開くと、シークレットが最初から記入済みの状態で同期が始まります。ブックマークしておけば次からもそのままです。これは日記など全部に届く鍵なので、友人には絶対に送らないでください（友人は上の友人用リンクです）。</div>'+
      '</div>'+
      '<div class="setbox" style="margin-top:12px">'+
      '<div class="setlabel">写真用の Google 接続</div>'+
      '<div class="setrow"><button class="btn" onclick="connectDrive()">写真用に接続</button><button class="btn" onclick="disconnectDrive()">写真用を切断</button></div>'+
      '</div>' : ''));
    renderSyncStatus();
  }
  else if(settingsPanel==='diag'){
    p.innerHTML = panelShell('フリーズ診断', diagPanelHTML());
    diagRefresh();
  }
  else if(settingsPanel==='credits'){
    /* v7.35 (Shoma 2026-12-17 00:03): credits show the name only.
       Source / license notes are not displayed, and a trailing
       full-width source tag like （audio.com） is stripped too. */
    const cr=(t,u)=>{ const s=t.replace(/（(?:audio\.com|archive\.org|YouTube|Sketchfab|Poly Haven)）\s*$/,''); const m=s.match(/^([^：]{1,12})：(.+)$/); const tag=m?m[1]:''; const title=m?m[2]:s; return '<a class="credit-row" href="'+u+'" target="_blank" rel="noopener">'+(tag?'<span class="credit-tag">'+tag+'</span>':'')+'<span class="credit-title">'+title+'</span><span class="credit-chev" aria-hidden="true">›</span></a>'; };
    p.innerHTML = panelShell('クレジット',
      '<div class="setbox">'+
      cr('BGM：Danube Incident — Le 4 Mains（audio.com）','https://audio.com/le-4-mains/audio/danube-incident-1','出典：audio.com。ライセンス表記はページで確認できなかった（API上は license: none、ダウンロード可）')+
      cr('BGM：Twin Peaks Theme (Instrumental) — Angelo Badalamenti（audio.com）','https://audio.com/elena-perna/audio/spotifydowncom-twin-peaks-theme-instrumental','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：I Want You To Love Me — Fiona Apple（audio.com）','https://audio.com/madison-wasai/audio/fiona-apple-i-want-you-to-love-me-official-audio','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Criminal — Fiona Apple（audio.com）','https://audio.com/paula-thome/audio/fiona-apple-criminal','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：So Real — Jeff Buckley（audio.com）','https://audio.com/okky-1/audio/jeff-buckley-so-real','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Hallelujah — Jeff Buckley（audio.com）','https://audio.com/filip-cudzis/audio/jeff-buckley-hallelujah-official-video','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Every 27 Years — Benjamin Wallfisch（audio.com）','https://audio.com/leonorio-badillo/audio/every-27-years','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Laura Palmer\'s Theme (Instrumental) — Angelo Badalamenti（audio.com）','https://audio.com/marta-guinot/audio/laura-palmer-s-theme-instrumental','出典：audio.com。ライセンス表記は確認できなかった（API上は license: none）。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Alberto Balsalm — Aphex Twin（archive.org）','https://archive.org/details/aphextwin_discography','出典：archive.org。ライセンス表記は確認できなかった。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：I\'ve Told Every Little Star — Linda Scott（archive.org）','https://archive.org/details/098fourprepsmoremoneyforyouandme','出典：archive.org。ライセンス表記は確認できなかった。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Save Me (Live 2014) — Aimee Mann（archive.org）','https://archive.org/details/Mann-2014-12-09','出典：archive.org（2014-12-09 Wilbur Theatre ライブ録音）。ライセンス表記は確認できなかった。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：The Bookhouse Boys / Dance of the Dream Man / Into the Night / Audrey\'s Dance — Angelo Badalamenti（archive.org）','https://archive.org/details/the-complete-twin-peaks-soundtrack-s1-2','出典：archive.org。ライセンス表記は確認できなかった。音源は公開リポジトリに置かず、Driveの非公開置き場から取得する')+
      cr('BGM：Funny How Time Slips Away — Elvis Presley（archive.org）','https://archive.org/details/elvis-presley-elvis-country-original-ftd-release-8869740723240','出典：archive.org（Elvis Country）。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：Forever — The Little Dippers（archive.org）','https://archive.org/details/082-bob-dylan-rainy-day-women-12-35','出典：archive.org（Billboard 1960）。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：Killer Queen (Instrumental) — Queen（archive.org）','https://archive.org/details/y-2mate.com-queen-killer-queen-top-of-the-pops-1974','出典：archive.org（Top Of The Pops 1974）。ボーカル分離で歌を抜いた版。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：The Pink Panther Theme — Henry Mancini（archive.org）','https://archive.org/details/worthastare','出典：archive.org。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：The Swan — Saint-Saëns（archive.org）','https://archive.org/details/Saint-saensCarnivalOfTheAnimalsbernstein','出典：archive.org（動物の謝肉祭）。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：August 10 — Julie Doiron（YouTube）','https://www.youtube.com/watch?v=DWSw1fuDCv4','出典：YouTubeの無料アップロード。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('BGM：Over the Rainbow (Instrumental) — Judy Garland（audio.com）','https://audio.com/mia-lucarelli/audio/judy-garland-somewhere-over-the-rainbow-lyrics-1','出典：audio.com。ボーカル分離で歌を抜いた版。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('ゴジラの咆哮（1954）・テーマ（伊福部昭）','https://wikizilla.org/','出典：咆哮はWikizilla、テーマはWikipediaのサンプル音源。ライセンス表記は確認できなかった。音源はDriveの非公開置き場から取得する')+
      cr('ゴジラのモデル：Minus One Godzilla — irons3th（Sketchfab）','https://sketchfab.com/3d-models/minus-one-godzilla-f2df376d5a5a4597adbec1d323bb1d39','CC BY 4.0。モデルまるまる全体を使い、面の数だけ減らして動きを付けた')+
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
      cr('風呂のアヒル：Rubber Duck Toy — Plat251（Poly Haven）','https://polyhaven.com/a/rubber_duck_toy','CC0')+
      cr('風呂・洗濯機：Clawfoot Bathtub／Front Load Washing Machine — Mint','https://mint.gg/free-3d-models/collection/bathtubs-toilets-sinks-bath','CC0')+
      cr('トイレ・洗面台・洗面鏡：Toilet／Vanity Unit with Basin／Mirror Cabinet — vinish.dev','https://vinish.dev/free-3d-models/bathroom','CC BY 4.0')+
      cr('キッチンの形：Fitted Kitchen／Home Appliances — 3DAssets','https://3dassets.dev/packs/fitted-kitchen-and-bathroom-builder','CC0')+
      cr('キッチンの表面（オーク・天板・ステンレス）：Kitchen — vinish.dev','https://vinish.dev/free-3d-models/kitchen','CC BY 4.0')+
      cr('空の竜：Eastern Dragon／Fire Dragon — vinish.dev','https://vinish.dev/free-3d-models/dragons','CC BY 4.0')+
      cr('窓：Sliding Window — vinish.dev','https://vinish.dev/free-3d-models/windows','CC BY 4.0')+
      cr('赤い竜の動き：afk.ai sample dragon のモーション20本を移植','https://afk.ai/auto-rig/dragon','CC0')+
      cr('ピアノ：Chopin Étude Op.10 No.1 — Carlos Gardels（Musopen）','https://commons.wikimedia.org/wiki/File:Frederic_Chopin_-_etude_no._1,_op._10_in_c_major.ogg','Musopenの公開ドメイン録音。Wikimedia CommonsでVRT ticket #2008012110017088により確認。冒頭42秒を切り出して使用')+
      cr('効果音：Kenney sci-fi-sounds','https://kenney.nl/assets/sci-fi-sounds','CC0 1.0。UFO接近音に使用')+
      cr('効果音：100 CC0 SFX — rubberduck','https://opengameart.org/content/100-cc0-sfx','CC0 1.0。水しぶきに使用')+
      cr('効果音：Sound Effects Pack — OwlishMedia','https://opengameart.org/content/sound-effects-pack','CC0 1.0。蛇口の水音に使用')+
      '</div>');
  }
  else if(settingsPanel==='data'){
    const personalOps = damplowPersonalVisible(); /* v7.462: no calculator gate on personal sections */
    p.innerHTML = panelShell('データ', dataDiagHTML()+
      (personalOps ?
      '<div class="setbox" style="margin-top:12px"><div class="setlabel">個人データの操作</div>'+
      '<div class="setrow"><button class="btn" onclick="document.getElementById(\'importfile\').click()">データを取り込む（JSON）</button><button class="btn" onclick="exportAllText()">全件テキスト出力</button></div>'+
      '<div class="setrow"><div class="setlabel">一部削除（年月を指定）</div><div style="display:flex; gap:8px;"><select class="textin" id="delyear" style="flex:1"></select><select class="textin" id="delmonth" style="flex:1"></select></div><button class="btn danger" onclick="partialDelete()">指定した年月を削除</button></div>'+
      '<div class="setrow"><button class="btn danger" onclick="fullDelete()">全データの削除</button></div>'+
      '</div>' : ''));
    if(personalOps){
      const years=Array.from(new Set(DB.entries.map(e=>+e.date.slice(0,4)))).sort((a,b)=>b-a);
      const cy=new Date().getFullYear(); if(!years.includes(cy)) years.unshift(cy);
      $('delyear').innerHTML = years.map(y=>'<option value="'+y+'">'+y+'年</option>').join('');
      $('delmonth').innerHTML = Array.from({length:12},(_,i)=>'<option value="'+pad2(i+1)+'">'+(i+1)+'月</option>').join('');
    }
    dataDiagRefresh();
  }
}
function setFontFamily(id){ DB.settings.fontFamily=id; DB.settingsUpdatedAt=Date.now(); saveDB(); applyAppearance(); renderSettings(); scheduleSync(); }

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


/* INC-001 freeze diagnosis panel (2026-12-17 GPT emergency
   meeting): show where it stops instead of shedding more
   quality. Levels stop one kind of work at a time so the
   device itself separates render / sim / periodic causes.
   Level changes reload the app; saved data is untouched. */
function diagLevelNow(){
  try{ return +localStorage.getItem('damplow.diagLevel')||0; }catch(e){ return 0; }
}
function diagLevelLabel(){
  return ['通常','描画だけ','動きだけ','定期処理なし'][diagLevelNow()]||'通常';
}
function diagSetLevel(n){
  try{
    if(n) localStorage.setItem('damplow.diagLevel', String(n));
    else localStorage.removeItem('damplow.diagLevel');
  }catch(e){}
  location.reload();
}
function diagPanelHTML(){
  const lv=diagLevelNow();
  const btn=(n,label)=>'<button class="seg'+(lv===n?' on':'')+
    '" onclick="diagSetLevel('+n+')">'+label+'</button>';
  return '<div class="setbox">'+
    '<div class="setlabel">止める処理を選ぶ（押すと再読み込み）</div>'+
    '<div class="segrow" style="flex-wrap:wrap">'+
    btn(0,'通常')+btn(1,'描画だけ')+btn(2,'動きだけ')+btn(3,'定期処理なし')+
    '</div>'+
    '<div class="syncstat">描画だけ＝人物や物理の動きを止めて家だけ描く。'+
    '動きだけ＝家を描かずに動きの計算だけ回す。'+
    '定期処理なし＝1秒ごとの生活・環境・一覧の更新を止める。'+
    'どれで固まらなくなるかで原因の場所が分かる。</div>'+
    '<div class="setrow" style="margin-top:12px">'+
    '<button class="btn" onclick="diagRefresh()">診断を更新</button>'+
    '<button class="btn" id="diagcopybtn" onclick="diagCopy()">診断をコピー</button>'+
    '<a class="btn" href="diag.html" target="_blank" rel="noopener" '+
    'style="text-decoration:none">空の3Dシーンを開く</a></div>'+
    '<div class="syncstat" id="diagcopystat"></div>'+
    '<pre id="diagout" style="white-space:pre-wrap;word-break:break-all;'+
    'font-size:13px;line-height:1.6;margin-top:12px;'+
    '-webkit-user-select:text;user-select:text">読み込み中…</pre>'+
    '</div>';
}
async function diagRefresh(){
  const el=$('diagout'); if(!el) return;
  el.textContent='読み込み中…';
  try{
    const d=await window.__damplowDiag.collect();
    el.textContent=window.__damplowDiag.text(d);
  }catch(e){ el.textContent='診断できなかった: '+(e&&e.message||e); }
}
/* Copy the freeze diagnosis (Shoma 2026-12-17 15:46) so it can
   be pasted into chat instead of screenshotted. Collects fresh
   at tap time so the pasted text is current, and shows it in
   the panel too. Clipboard API first (tap is a user gesture),
   textarea fallback for older Safari; on total failure the
   text stays selectable in the panel for manual copy. */
async function diagCopy(){
  const st=$('diagcopystat'), btn=$('diagcopybtn');
  if(btn) btn.disabled=true;
  if(st) st.textContent='診断を集めている…';
  try{
    const d=await window.__damplowDiag.collect();
    const txt=window.__damplowDiag.text(d);
    const el=$('diagout'); if(el) el.textContent=txt;
    let ok=false;
    try{
      if(navigator.clipboard && navigator.clipboard.writeText){
        await navigator.clipboard.writeText(txt); ok=true;
      }
    }catch(e){}
    if(!ok){
      const ta=document.createElement('textarea');
      ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.focus(); ta.select();
      try{ ok=document.execCommand('copy'); }catch(e){}
      ta.remove();
    }
    if(st) st.textContent=ok
      ? 'コピーしました。チャットに貼って送れる。'
      : 'コピーできなかった。下の診断文を長押しで選んでコピーしてほしい。';
  }catch(e){
    if(st) st.textContent='診断できなかった: '+(e&&e.message||e);
  }
  if(btn) btn.disabled=false;
}
