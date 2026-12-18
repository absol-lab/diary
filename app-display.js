/* Damplow Legacy Display Engine (2026-12-18).
   Final-output character only: existing UI layout, models and
   functions stay untouched. No whole-DOM capture and no canvas
   copy of the page. A pointer-transparent overlay supplies the
   panel character (pixel pitch, boundary bleed, luminance
   variation, dither, compression blocks); backdrop-filter
   supplies the unified contrast / gamma approximation /
   saturation; canvas, video and images additionally receive a
   real SVG transfer (gamma + colour-depth quantisation) and
   nearest/bilinear edge treatment. UI / 3D / video internal
   resolutions are separate values: 3D drives the existing
   hvRes control (no second downscale), city reads cityScale()
   in its existing framebuffer resize, video is treated at its
   displayed size because its source stream cannot be resized.
   Original removes every overlay and filter completely. */
'use strict';
(function(){
var KEY='damplow.legacyDisplay.v1';
var FIELDS=[
 ['uiRes','UI内部解像度',240,720,10,'px'],
 ['worldRes','3D内部解像度',120,800,10,'px'],
 ['videoRes','動画内部解像度',160,720,10,'px'],
 ['pixel','ピクセルの粗さ',100,400,5,'%'],
 ['edge','ピクセル境界の滲み',0,100,1,'%'],
 ['interp','Nearest／Bilinear混合',0,100,1,'%'],
 ['depth','色深度',2,8,1,'bit'],
 ['colorBleed','色の滲み',0,100,1,'%'],
 ['contrast','コントラスト',50,150,1,'%'],
 ['gamma','ガンマ',50,180,1,'%'],
 ['saturation','彩度',0,200,1,'%'],
 ['luminance','画素間輝度差',0,100,1,'%'],
 ['dither','ディザリング',0,100,1,'%'],
 ['compression','圧縮劣化感',0,100,1,'%']
];
var NEUTRAL={uiRes:720,worldRes:280,videoRes:720,pixel:100,edge:0,interp:0,depth:8,colorBleed:0,contrast:100,gamma:100,saturation:100,luminance:0,dither:0,compression:0};
/* Presets are adjustable starting points, not claims of exact
   historical hardware reproduction. */
var PRESETS={
 original:{label:'Original',p:NEUTRAL},
 win95:{label:'Windows 95',p:{uiRes:360,worldRes:240,videoRes:320,pixel:220,edge:18,interp:12,depth:5,colorBleed:14,contrast:104,gamma:96,saturation:92,luminance:18,dither:34,compression:10}},
 win98:{label:'Windows 98',p:{uiRes:400,worldRes:260,videoRes:360,pixel:190,edge:24,interp:22,depth:6,colorBleed:18,contrast:103,gamma:98,saturation:96,luminance:14,dither:24,compression:14}},
 tft:{label:'Old TFT LCD',p:{uiRes:420,worldRes:280,videoRes:400,pixel:170,edge:30,interp:34,depth:6,colorBleed:10,contrast:98,gamma:108,saturation:88,luminance:26,dither:18,compression:8}},
 dstn:{label:'Old DSTN LCD',p:{uiRes:320,worldRes:200,videoRes:280,pixel:240,edge:46,interp:58,depth:4,colorBleed:30,contrast:92,gamma:118,saturation:72,luminance:38,dither:44,compression:22}},
 crt:{label:'VGA CRT',p:{uiRes:400,worldRes:260,videoRes:360,pixel:200,edge:38,interp:46,depth:7,colorBleed:34,contrast:108,gamma:92,saturation:104,luminance:22,dither:10,compression:6}},
 /* v7.291 (Shoma 2026-12-18 12:53, v7.289 Dampcity photo):
    the old Miles values (pitch 4.2px, depth 6bit, dither 28,
    worldRes 260 -> city framebuffer ~0.46x) made the whole
    city read as sand and crushed the Stark Tower glass and
    mark. Same old-PC character, roughly half the grain:
    pitch 2.25px, depth 7bit, dither/luminance/compression
    halved, internal resolutions raised. Not Original. */
 miles:{label:'Miles Reference',p:{uiRes:480,worldRes:340,videoRes:480,pixel:150,edge:18,interp:45,depth:7,colorBleed:10,contrast:101,gamma:102,saturation:97,luminance:10,dither:12,compression:6}}
};
var state={preset:'miles',params:Object.assign({},PRESETS.miles.p)};
try{
 var raw=localStorage.getItem(KEY);
 if(raw){ var saved=JSON.parse(raw);
   if(saved&&typeof saved==='object'){
     if(PRESETS[saved.preset]||saved.preset==='custom') state.preset=saved.preset;
     if(saved.params) FIELDS.forEach(function(f){
       var v=+saved.params[f[0]];
       if(isFinite(v)) state.params[f[0]]=Math.min(f[3],Math.max(f[2],v));
     });
     /* v7.291: a named preset follows its definition, so a
        device that saved Miles Reference before the grain
        was softened picks up the softer values instead of
        keeping the old params forever. Hand-tuned values
        live under preset 'custom' (setParam switches to it)
        and are never overwritten here. */
     if(state.preset!=='custom'&&PRESETS[state.preset])
       state.params=Object.assign({},PRESETS[state.preset].p);
   }
 }
}catch(e){}
function isNeutral(){
 return FIELDS.every(function(f){return +state.params[f[0]]===+NEUTRAL[f[0]];});
}
function save(){ try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){} }
var overlay=null, svg=null, styleEl=null;
function ensureNodes(){
 if(!document.body) return false;
 if(!overlay){
   overlay=document.createElement('div');
   overlay.id='legacyDisplayOverlay';
   overlay.setAttribute('aria-hidden','true');
   document.body.appendChild(overlay);
 }
 if(!svg){
   svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('aria-hidden','true');
   svg.style.cssText='position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
   svg.innerHTML='<defs><filter id="legacyDisplayTransfer" color-interpolation-filters="sRGB">'
     +'<feComponentTransfer>'
     +'<feFuncR id="legacyFuncR" type="gamma" amplitude="1" exponent="1" offset="0"/>'
     +'<feFuncG id="legacyFuncG" type="gamma" amplitude="1" exponent="1" offset="0"/>'
     +'<feFuncB id="legacyFuncB" type="gamma" amplitude="1" exponent="1" offset="0"/>'
     +'</feComponentTransfer>'
     +'<feComponentTransfer>'
     +'<feFuncR id="legacyDepthR" type="discrete" tableValues="0 1"/>'
     +'<feFuncG id="legacyDepthG" type="discrete" tableValues="0 1"/>'
     +'<feFuncB id="legacyDepthB" type="discrete" tableValues="0 1"/>'
     +'</feComponentTransfer></filter></defs>';
   document.body.appendChild(svg);
 }
 if(!styleEl){
   styleEl=document.createElement('style');
   styleEl.id='legacyDisplayStyle';
   document.head.appendChild(styleEl);
 }
 return true;
}
function removeNodes(){
 [overlay,svg,styleEl].forEach(function(n){ if(n&&n.parentNode)n.parentNode.removeChild(n); });
 overlay=svg=styleEl=null;
 if(document.documentElement){
   document.documentElement.classList.remove('legacy-display-on');
   document.documentElement.classList.remove('legacy-display-light');
   document.documentElement.removeAttribute('data-legacy-preset');
 }
}
function bayerDataURL(){
 /* 4x4 Bayer threshold tile, generated once as a tiny pattern;
    scaled by pixel pitch in CSS, never a full-screen image. */
 var b=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
 var c=document.createElement('canvas'); c.width=c.height=4;
 var x=c.getContext('2d'); var img=x.createImageData(4,4);
 for(var j=0;j<4;j++)for(var i=0;i<4;i++){
   var v=Math.round(b[j][i]/15*255), o=(j*4+i)*4;
   img.data[o]=img.data[o+1]=img.data[o+2]=v; img.data[o+3]=255;
 }
 x.putImageData(img,0,0);
 return c.toDataURL();
}
var bayerURL=null;
/* v7.269 safety retreat: the full-screen backdrop-filter plus
   an SVG filter on every animated canvas measured 83ms median
   frames at 1440x900 and 33ms on a phone viewport in headless
   A/B (Original 16.7ms both); removing either one alone still
   left 33-50ms, removing both restored 16.7ms while the pixel
   grid / bleed / luminance / dither overlay stayed. Large
   viewports and low-memory devices therefore start in the
   light form, and any device whose real frame times stay slow
   latches into it for the session. The saved preset and every
   slider value are untouched -- this only drops the two
   per-frame compositor filters that can white out / crash a
   weaker GPU, it does not change Shoma's chosen settings. */
var lightLatched=false, lightMonitorOn=false;
function lightWanted(){
 if(lightLatched) return true;
 try{
   var area=(window.innerWidth||0)*(window.innerHeight||0);
   if(area>=1000000) return true;
   if(navigator.deviceMemory&&navigator.deviceMemory<=4) return true;
 }catch(e){}
 return false;
}
function monitorFrameCost(){
 if(lightMonitorOn||lightLatched||typeof requestAnimationFrame!=='function') return;
 lightMonitorOn=true;
 var frames=[],last=0,n=0;
 function tick(now){
   if(document.hidden){ last=now; requestAnimationFrame(tick); return; }
   if(last) frames.push(now-last);
   last=now;
   if(++n<120){ requestAnimationFrame(tick); return; }
   lightMonitorOn=false;
   frames.sort(function(a,b){return a-b;});
   var median=frames[Math.floor(frames.length/2)]||0;
   var p90=frames[Math.floor(frames.length*0.9)]||0;
   if(median>25||p90>40){
     lightLatched=true;
     if(document.documentElement)
       document.documentElement.classList.add('legacy-display-light');
     return;
   }
   /* v7.278: keep watching in later windows too. The old
      monitor ran once at page load, so a fast home screen
      latched nothing and the heavy combination that came
      later (Dampcity + Video Player + Loki fires) kept the
      backdrop/SVG filters all session. Re-check every few
      seconds until it latches; the saved preset is still
      untouched, only the costly filters drop. */
   setTimeout(monitorFrameCost,4000);
 }
 requestAnimationFrame(tick);
}
function apply(){
 var p=state.params;
 if(state.preset==='original'&&isNeutral()){
   removeNodes();
   syncWorldRes();
   return;
 }
 if(!ensureNodes()) return;
 if(!bayerURL) bayerURL=bayerDataURL();
 var root=document.documentElement;
 root.classList.add('legacy-display-on');
 root.classList.toggle('legacy-display-light',lightWanted());
 root.setAttribute('data-legacy-preset',state.preset);
 /* Pixel pitch: the 360px UI reference divided by the chosen
    UI internal width, times the roughness control. Boundary
    bleed softens only the grid line, never the whole page. */
 var pitch=Math.max(1,(360/Math.max(120,p.uiRes))*(p.pixel/100)*2);
 var edgeA=(p.edge/100)*0.16;
 var lumA=(p.luminance/100)*0.13;
 var dithA=(p.dither/100)*0.20;
 var compA=(p.compression/100)*0.16;
 var bleedA=(p.colorBleed/100)*0.10;
 var gamma=p.gamma/100;
 /* Backdrop gamma is approximated with brightness+contrast;
    media below gets the true gamma transfer. No backdrop blur:
    text legibility and touch/scroll stay untouched. */
 var bright=Math.pow(0.5,gamma-1);
 var backdrop='contrast('+(p.contrast/100)+') saturate('+(p.saturation/100)+') brightness('+bright.toFixed(3)+')';
 overlay.style.cssText='position:fixed;inset:0;z-index:2147483000;pointer-events:none;'
   +'-webkit-backdrop-filter:'+backdrop+';backdrop-filter:'+backdrop+';'
   +'background:'
   +'repeating-linear-gradient(90deg,rgba(0,0,0,'+edgeA.toFixed(3)+') 0 1px,transparent 1px '+pitch.toFixed(2)+'px),'
   +'repeating-linear-gradient(0deg,rgba(0,0,0,'+(edgeA*0.8).toFixed(3)+') 0 1px,transparent 1px '+pitch.toFixed(2)+'px),'
   +'repeating-linear-gradient(90deg,rgba(255,60,40,'+bleedA.toFixed(3)+') 0 1px,rgba(60,255,120,'+(bleedA*0.7).toFixed(3)+') 1px 2px,rgba(60,90,255,'+bleedA.toFixed(3)+') 2px 3px,transparent 3px '+(pitch*1.5).toFixed(2)+'px),'
   +'repeating-linear-gradient(90deg,rgba(255,255,255,'+lumA.toFixed(3)+') 0 '+(pitch/2).toFixed(2)+'px,rgba(0,0,0,'+lumA.toFixed(3)+') '+(pitch/2).toFixed(2)+'px '+pitch.toFixed(2)+'px),'
   +'repeating-linear-gradient(0deg,rgba(0,0,0,'+compA.toFixed(3)+') 0 1px,transparent 1px '+(pitch*4).toFixed(2)+'px),'
   +'repeating-linear-gradient(90deg,rgba(0,0,0,'+(compA*0.8).toFixed(3)+') 0 1px,transparent 1px '+(pitch*4).toFixed(2)+'px);'
   +'mix-blend-mode:normal;opacity:1';
 overlay.style.setProperty('--legacy-dither','url('+bayerURL+')');
 overlay.style.setProperty('--legacy-dither-size',(pitch*4).toFixed(2)+'px');
 overlay.style.setProperty('--legacy-dither-opacity',dithA.toFixed(3));
 /* True transfer for raster surfaces. Interp mixes nearest
    (pixelated) with bilinear (auto + a sub-pixel edge blur
    capped at 0.6px); colour bleed adds a little more, also
    capped, so this is boundary softness, not a page blur. */
 var levels=Math.pow(2,Math.round(p.depth));
 var table=[];
 for(var i=0;i<levels;i++) table.push((i/(levels-1)).toFixed(4));
 ['R','G','B'].forEach(function(ch){
   var g=document.getElementById('legacyFunc'+ch);
   if(g){ g.setAttribute('exponent',gamma.toFixed(3)); }
   var d=document.getElementById('legacyDepth'+ch);
   if(d) d.setAttribute('tableValues',table.join(' '));
 });
 var blur=Math.min(0.6,(p.interp/100)*0.45+(p.edge/100)*0.25+(p.colorBleed/100)*0.20+(p.compression/100)*0.15);
 var rendering=p.interp<35?'pixelated':(p.interp<75?'crisp-edges':'auto');
 styleEl.textContent=
   'html.legacy-display-on canvas,html.legacy-display-on video,html.legacy-display-on img{'
   +'image-rendering:'+rendering+';'
   +'filter:url(#legacyDisplayTransfer) blur('+blur.toFixed(2)+'px) contrast('+(1+(p.contrast-100)/400).toFixed(3)+') saturate('+(p.saturation/100).toFixed(3)+');}'
   +'html.legacy-display-on video{filter:url(#legacyDisplayTransfer) blur('+Math.min(0.9,blur+(1-Math.min(1,p.videoRes/720))*0.5).toFixed(2)+'px) contrast('+(1+(p.contrast-100)/400).toFixed(3)+') saturate('+(p.saturation/100).toFixed(3)+');}'
   +'#legacyDisplayOverlay::after{content:"";position:absolute;inset:0;pointer-events:none;'
   +'background-image:var(--legacy-dither);background-size:var(--legacy-dither-size) var(--legacy-dither-size);'
   +'image-rendering:pixelated;mix-blend-mode:overlay;opacity:var(--legacy-dither-opacity);}'
   /* v7.276 (iPhone 12 photo): UI icons are PNG <img> elements,
      while the weather button is inline SVG. The SVG transfer
      filter stayed on every img even in the light retreat, and
      on the weaker GPU the house toolbar / bottom-tab icons
      rasterised as faint fragments while the inline-SVG weather
      icon stayed clear. Icons are controls, not picture content:
      never put the transfer filter on them. The light retreat
      now drops the filter from video and images too, not only
      canvas, so a slow device cannot keep the costly path. */
   +'html.legacy-display-on img.pxicon,html.legacy-display-on img.damplow-btn-icon,'
   +'html.legacy-display-on #pillnav img,html.legacy-display-on .hv-cam-bar img,'
   +'html.legacy-display-on header.top img{filter:none!important;opacity:1!important;visibility:visible!important;}'
   +'html.legacy-display-light #legacyDisplayOverlay{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}'
   +'html.legacy-display-light canvas,html.legacy-display-light video,html.legacy-display-light img{filter:none!important;}';
 syncWorldRes();
 monitorFrameCost();
}
function syncWorldRes(){
 /* 3D internal resolution drives the existing hvRes control
    and its saved value; the world keeps its own adaptive cap,
    so there is no second downscale stacked on top. */
 try{ localStorage.setItem('hvRes',String(Math.round(state.params.worldRes))); }catch(e){}
 var input=document.getElementById('hvRes');
 if(input&&+input.value!==Math.round(state.params.worldRes)){
   input.value=Math.round(state.params.worldRes);
   input.dispatchEvent(new Event('input',{bubbles:true}));
 }
}
function setPreset(id){
 if(id==='custom'){ state.preset='custom'; }
 else if(PRESETS[id]){
   state.preset=id;
   state.params=Object.assign({},PRESETS[id].p);
 }
 save(); apply();
 if(typeof renderSettingsPanel==='function'&&typeof settingsPanel!=='undefined'&&settingsPanel==='display') renderSettingsPanel();
}
function setParam(key,value){
 var f=FIELDS.filter(function(x){return x[0]===key;})[0];
 if(!f) return;
 var v=Math.min(f[3],Math.max(f[2],+value));
 state.params[key]=v;
 state.preset=isNeutral()?'original':'custom';
 save(); apply();
 var out=document.getElementById('legacyVal-'+key);
 if(out) out.textContent=Math.round(v)+f[5];
 var presetRow=document.getElementById('legacyPresetRow');
 if(presetRow){
   Array.prototype.forEach.call(presetRow.querySelectorAll('button'),function(b){
     b.classList.toggle('on',b.getAttribute('data-legacy-preset')===state.preset);
   });
 }
}
function panelHTML(){
 var p=state.params;
 var presets=Object.keys(PRESETS).map(function(id){
   return '<button class="seg'+(state.preset===id?' on':'')+'" data-legacy-preset="'+id+'" onclick="LegacyDisplay.setPreset(\''+id+'\')">'+PRESETS[id].label+'</button>';
 }).join('')
 +'<button class="seg'+(state.preset==='custom'?' on':'')+'" data-legacy-preset="custom" onclick="LegacyDisplay.setPreset(\'custom\')">Custom</button>';
 var sliders=FIELDS.map(function(f){
   return '<div class="setlabel" style="margin-top:16px">'+f[1]+' <span id="legacyVal-'+f[0]+'">'+Math.round(p[f[0]])+f[5]+'</span></div>'
     +'<input type="range" min="'+f[2]+'" max="'+f[3]+'" step="'+f[4]+'" value="'+p[f[0]]+'" '
     +'oninput="LegacyDisplay.setParam(\''+f[0]+'\',this.value)" style="width:100%;accent-color:var(--accent)">';
 }).join('');
 return '<div class="setbox"><div class="setlabel">プリセット</div>'
   +'<div class="segrow" id="legacyPresetRow" style="flex-wrap:wrap">'+presets+'</div>'
   +'<div class="syncstat">プリセットは調整できる初期値で、歴史的な実機の厳密な再現ではないよ。Originalで従来の画質に完全に戻る。</div>'
   +sliders
   +'<div class="setrow" style="margin-top:14px"><button class="btn" onclick="LegacyDisplay.setPreset(\'original\')">Originalに戻す</button></div>'
   +'</div>';
}
window.LegacyDisplay={
 presets:PRESETS,fields:FIELDS,neutral:NEUTRAL,
 getState:function(){return JSON.parse(JSON.stringify(state));},
 setPreset:setPreset,setParam:setParam,apply:apply,panelHTML:panelHTML,
 label:function(){return state.preset==='custom'?'Custom':PRESETS[state.preset].label;},
 isLight:function(){return lightWanted();},
 /* City framebuffer scale: existing resize multiplies this
    into its PS1 scale instead of stacking another pass. */
 cityScale:function(){
   if(state.preset==='original'&&isNeutral()) return 1;
   return Math.min(1.4,Math.max(0.45,state.params.worldRes/384));
 },
 videoScale:function(){
   if(state.preset==='original'&&isNeutral()) return 1;
   return Math.min(1,Math.max(0.3,state.params.videoRes/720));
 }
};
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',apply);
else apply();
/* The world canvas and its hvRes control arrive later; sync
   once they exist without polling forever. */
var tries=0;
var timer=setInterval(function(){
 tries++;
 if(document.getElementById('hvRes')||tries>40){ syncWorldRes(); clearInterval(timer); }
},500);
})();
