/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). SimCity (取手駅東口). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
(function(){
  var st=document.createElement('style');
  st.textContent="#navCity{position:relative;display:inline-flex;align-items:center;justify-content:center;width:33px;height:30px;padding:0;flex:none;background:var(--win-face);color:var(--win-ink);border-radius:0;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);box-shadow:inset 2px 2px 0 var(--win-hi),inset -2px -2px 0 var(--win-shadow);-webkit-touch-callout:none;user-select:none}\n#navCity:active{border-color:var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);box-shadow:inset 2px 2px 0 var(--win-shadow)}\n#simCity{position:fixed;inset:0;width:100dvw;height:100dvh;z-index:120;display:none;flex-direction:column;overflow:hidden;box-sizing:border-box;background:var(--win-teal,#008080);font-family:var(--win-font,\"DotGothic16\",sans-serif);color:#111}\n#simCity.open{display:flex}\n#simCity .sc-titlebar{display:flex;align-items:center;gap:6px;background:var(--win-navy,#000080);color:#fff;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;font-size:16px;line-height:1.2}\n#simCity .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden}\n#simCity .sc-close{flex:none;width:30px;height:26px;font-size:16px;line-height:1;background:var(--win-face,#c0c0c0);color:#111;border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-status{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;background:var(--win-face,#c0c0c0);padding:3px 8px;font-size:15px;border-bottom:2px solid var(--win-shadow,#808080)}\n#simCity .sc-status b{font-weight:400;color:var(--win-navy,#000080)}\n#simCity .sc-rci{display:inline-flex;align-items:flex-end;gap:2px;height:18px;vertical-align:-3px}\n#simCity .sc-rci i{display:block;width:7px;border:1px solid #333}\n#simCity .sc-titlebar,#simCity #scMenuBar,#simCity .sc-status,#simCity .sc-msg{flex:none}\n#simCity .sc-main{flex:1 1 auto;display:flex;min-height:0}\n#simCity .sc-tools{flex:none;width:58px;display:flex;flex-direction:column;gap:2px;padding:3px 2px;background:var(--win-face,#c0c0c0);border-right:2px solid var(--win-shadow,#808080);overflow-y:auto}\n#simCity .sc-tool{flex:none;min-height:44px;padding:2px 1px;font-family:inherit;font-size:13px;line-height:1.15;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-tool .chip{display:block;height:9px;margin:0 5px 2px;border:1px solid #333}\n#simCity .sc-tool.on{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080);background:#c0c0c0}\n#simCity .sc-stage{flex:1 1 auto;position:relative;min-width:0;min-height:0;background:#5d8a4a}\n#simCity canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;image-rendering:auto}\n#simCity #scLabels{z-index:2;pointer-events:none;image-rendering:auto}\n#simCity .sc-msg{background:var(--win-face,#c0c0c0);border-top:2px solid var(--win-shadow,#808080);padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));font-size:15px;line-height:1.35;min-height:30px}\n#simCity .sc-back{position:absolute;left:8px;top:8px;z-index:3;display:none;padding:6px 14px;font-family:inherit;font-size:16px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity.interior .sc-back{display:block}\n#simCity.interior .sc-tools{display:none}\n#simCity .sc-rotbtn{position:absolute;top:8px;z-index:3;display:none;width:48px;height:40px;font-family:inherit;font-size:19px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-rotbtn:active{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080)}\n#simCity #scRotL{right:62px}#simCity #scRotR{right:8px}\n#simCity.interior .sc-rotbtn{display:block}\n@media (orientation:landscape) and (max-height:540px){\n#simCity .sc-titlebar{padding:2px calc(6px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:14px;line-height:1.15}\n#simCity .sc-close{width:28px;height:22px;font-size:14px}\n#simCity #scMenuBar{display:flex;align-items:stretch}\n#simCity .sc-menubar{flex:none;height:22px}\n#simCity .sc-infostrip{flex:1 1 auto;min-width:0;height:22px;border-bottom:1px solid #808080}\n#simCity .sc-status{flex-wrap:nowrap;white-space:nowrap;overflow:hidden;gap:2px 8px;padding:2px calc(8px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25}\n#simCity .sc-tools{width:calc(54px + env(safe-area-inset-left,0px));padding:2px 2px 2px calc(2px + env(safe-area-inset-left,0px))}\n#simCity .sc-tool{min-height:38px;font-size:12px}\n#simCity .sc-msg{min-height:0;padding:2px calc(8px + env(safe-area-inset-right,0px)) 8px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n}\n";
  document.head.appendChild(st);
  var wrap=document.createElement('div');
  wrap.innerHTML="<div id=\"simCity\" role=\"dialog\" aria-label=\"SimCity 取手駅東口\">\n  <div class=\"sc-titlebar\"><span class=\"sc-title\">東京湾岸 - SimCity v"+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+"</span><button type=\"button\" class=\"sc-close\" id=\"scClose\" aria-label=\"閉じる\">×</button></div>\n  <div class=\"sc-status\" id=\"scStatus\"></div>\n  <div class=\"sc-main\">\n    <div class=\"sc-tools\" id=\"scTools\"></div>\n    <div class=\"sc-stage\" id=\"scStage\">\n      <canvas id=\"scCanvas\" aria-label=\"取手駅東口の街。ドラッグで移動、建物をタップで中へ。中ではドラッグで部屋を回転\"></canvas>\n      <canvas id=\"scLabels\" aria-hidden=\"true\"></canvas>\n      <button type=\"button\" class=\"sc-back\" id=\"scBack\">‹ 街へ戻る</button><button type=\"button\" class=\"sc-rotbtn\" id=\"scRotL\" aria-label=\"部屋を左へ回転\">↺</button><button type=\"button\" class=\"sc-rotbtn\" id=\"scRotR\" aria-label=\"部屋を右へ回転\">↻</button>\n    </div>\n  </div>\n  <div class=\"sc-msg\" id=\"scMsg\"></div>\n</div>\n";
  document.body.appendChild(wrap.firstElementChild);
})();
(function(){
"use strict";
var W=140,H=92,KEY="hvSimCityTokyoBay1",OLDKEYS=["hvSimCityToride7","hvSimCityToride6","hvSimCityToride5","hvSimCityToride4","hvSimCityToride3","hvSimCityToride2","hvSimCityToride1"];
var DX=22,DY=20; /* v5.31: old station-front layout shifted east/south so the
   whole satellite-photo frame fits on the same uncompressed 50m grid:
   Nishi-Toride/Hakusan/Shinmachi west, Kirin plant north-east, Joban curve,
   Ino danchi east, Daishuku south, Tone river + green park along the south. */
var viewMode="top"; /* v5.31 (Shoma 21:01): top-down plan map by default */
try{var _vm=localStorage.getItem("hvSimCityView");if(_vm==="iso"||_vm==="top")viewMode=_vm;}catch(e){}
var labelsOn=true; /* v5.93 (Shoma 14:35): place-name on/off */
try{labelsOn=localStorage.getItem("hvSimCityLabels")!=="0";}catch(e){}
var projOX=0,projOY=0,projRot=0,projPivotX=0,projPivotY=0; /* v5.32: station-front detail frame rotation */
var root=document.getElementById("simCity"),canvas=document.getElementById("scCanvas"),
    stage=document.getElementById("scStage"),statusEl=document.getElementById("scStatus"),
    msgEl=document.getElementById("scMsg"),toolsEl=document.getElementById("scTools");
var ctx=canvas.getContext("2d");
var labelCanvas=document.getElementById("scLabels"),lctx=labelCanvas.getContext("2d");
var pendingLabels=[],viewW=0,viewH=0;
/* v5.99 (Shoma 2026-12-15 15:09): no self-advancing game
   calendar. The date/time is realtime (Asia/Tokyo), and
   funds/population are researched real Toride figures:
   population 105,545 and 53,459 households are the
   resident-register count at 2026-12-01 (Toride City
   official "latest population" page, updated 2026-12-04);
   funds are the fiscal adjustment fund (the city's
   savings) at FY2025 year-end 2026-03-31,
   3,303,919 thousand yen = 33億391万9,000円 (Toride City
   fiscal situation report). Not the general-account
   budget, and gameplay never changes them. */
var TORIDE_POPULATION=14000000,TORIDE_HOUSEHOLDS=7600000;
/* v6.63 (Shoma 2026-12-16 00:05): people die in this.
   Every building/vehicle destroyed adds dead and
   injured; the displayed population drops by the dead
   as it happens, and the casualty count is shown.
   Reset when a new kaiju visit begins (the town
   stands back up between visits). */
var gzCasualty={dead:0,injured:0,pending:false};
function gzAddCasualties(dead,injured){
 if(dead<=0&&injured<=0)return;
 gzCasualty.dead+=Math.round(dead);
 gzCasualty.injured+=Math.round(injured);
 if(!gzCasualty.pending){
  gzCasualty.pending=true;
  setTimeout(function(){gzCasualty.pending=false;
   if(typeof updateStatus==="function")updateStatus();},60);
 }
}
function gzResetCasualties(){
 gzCasualty.dead=0;gzCasualty.injured=0;
 if(typeof updateStatus==="function")updateStatus();
}
function gzBuildingCasualties(a,source,power,crush){
 var b=a.b;if(!b)return;
 var occ=b.special==="danchi"?60:b.special==="kirin"?90:
  b.kind==="R"?POP[b.level||1]:
  b.kind==="C"?JOBC[b.level||1]:JOBI[b.level||1];
 var lethal=source==="blast"?0.55:source==="beam"?0.48:
  crush||source==="crush"?0.42:source==="tail"?0.30:0.26;
 lethal*=0.55+0.65*(power==null?0.8:power);
 var vary=0.75+0.5*gzHash01((b.seed%100000)+occ*13);
 var dead=occ*Math.min(0.85,lethal)*vary;
 var injured=occ*(0.18+0.30*(power==null?0.8:power))*vary;
 gzAddCasualties(dead,injured);
}
var TORIDE_FUNDS_YEN=1200000000000; /* Tokyo-scale figures (approx.) */
var tiles=[],funds=TORIDE_FUNDS_YEN,year=2026,month=12,tool="enter",msg="";
var denseVersion=0; /* v6.14: densifyHouses runs once per version */
var cam={ox:0,oy:0,zoom:0.72,rot:0},sel=null,interior=null,roomRot=0,interiorPerson=null,raf=0,lastT=0;
/* v6.11 (Shoma 2026-12-15 18:31): the map itself can be
   rotated -- two-finger twist, or the turn buttons in the
   tool column. cam.rot is radians clockwise (screen sense)
   applied to the ground plane before projection, so the
   town AND Godzilla are genuinely seen from another angle:
   depth order, building faces, terrain sides and kaiju
   face culling all follow the viewer direction. */
try{var _cr=parseFloat(localStorage.getItem("hvSimCityRot"));
 if(isFinite(_cr))cam.rot=_cr*Math.PI/180;}catch(e){}
var cars=[],trainY=-8,trainWait=2,demand={R:40,C:20,I:10};
var seed=20261214;
function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
function idx(x,y){return y*W+x;}
function inB(x,y){return x>=0&&y>=0&&x<W&&y<H;}
function tile(x,y){return inB(x,y)?tiles[idx(x,y)]:null;}
var POP=[0,8,24,60,120,220],JOBC=[0,6,18,45,90,160],JOBI=[0,10,28,60,110,180];
var COST={R:100,C:100,I:100,road:10,park:50,bull:5};
var NAMES={R:["一戸建て","アパート","湾岸マンション風の住棟","マンション","住宅"],
 C:["居酒屋","食堂","商店","カフェ","コンビニ","銀行"],I:["倉庫","工場","作業場","配送所"]};
function mkBuilding(kind,level,special,name,rot){
 return {kind:kind,level:level||1,seed:Math.floor(rnd()*1e9),grow:1,rot:rot||0,
   special:special||null,name:name||NAMES[kind][Math.floor(rnd()*NAMES[kind].length)]};
}
/* 建物の向き (v5.32, Shoma 2026-12-14 21:07「それぞれ建物の向き合ってない。
   駅とかロータリーとかの向き違うもん。そのせいで周りの建物の向きもつられて
   間違ってる」). rot = degrees clockwise from east for the building's width
   axis, so the depth (long) axis of the station at rot=22 runs SSW-NNE,
   matching the real Joban-line station (南南西-北北東; east exit on the
   south side, west exit on the north, diagonal opposite each other).
   Districts follow their street grids in the satellite photo: west town
   along the R6/Joban diagonal, Kirin sheds NNW-SSE, Ino danchi slabs
   east-west, Daishuku grid tilted, station-east town near east-west. */
function districtRot(x,y){
 if(x>=56||y>=46)return (Math.floor(x/6)+Math.floor(y/6))%3===0?-8:4;
 if(x>=39&&y<11)return -12;          // 港の倉庫 NNW-SSE sheds
 if(x<20)return -28;                 // 白山・新町: diagonal streets
 if(y>=31&&x>=27)return -18;         // 台宿 grid tilt
 if(x>=36&&y>=20&&y<31)return 4;     // 井野団地・東側 grid
 return 10;                          // 駅東の街
}
function riverY(x){return 38+Math.min(4,Math.floor(x/12));} /* levee row; water below */
/* v6.59 (Shoma 23:10-23:12): the town is five times the
   area (140x92 = 12,880 tiles, exactly 5x the old 56x46)
   and it is no longer Toride -- it is the Tokyo Bay
   waterfront. The old street frame stays in the
   north-west as the dense core (renamed to bay-side
   districts); new districts fill the east and south,
   and Tokyo Bay itself takes the southern shore,
   reaching further north on the east side. coastY is
   the first sea row for a column. */
function coastY(x){
 var c=75-Math.max(0,x-68)*0.30+Math.sin(x/9.5)*1.8
      +Math.sin(x/23)*1.2;
 return Math.max(50,Math.min(81,Math.round(c)));
}
function isSea(x,y){return y>=coastY(x);}
var JOBAN=[[126,-4],[104,1],[84,5],[68,8],[56,11],[50,14],[44,17],[38,20],[33,21],[29.5,21.5],[27.5,23],[26.5,26],[25.5,29],[23.5,34],[20.5,40],[17.5,45]];
var JOSO=[[0,15],[3,17],[8,19],[14,21],[19,22.5],[24,24]];
function torideNowParts(){
 try{
  var parts=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",
   year:"numeric",month:"numeric",day:"numeric",
   hour:"2-digit",minute:"2-digit",second:"2-digit",
   hourCycle:"h23"}).formatToParts(new Date());
  var o={};parts.forEach(function(q){o[q.type]=+q.value;});
  return o;
 }catch(e){
  var d=new Date();
  return {year:d.getFullYear(),month:d.getMonth()+1,day:d.getDate(),
   hour:d.getHours(),minute:d.getMinutes(),second:d.getSeconds()};
 }
}
function torideDateLabel(){
 var n=torideNowParts();
 function z(v){return (v<10?"0":"")+v;}
 return n.year+"年"+n.month+"月"+n.day+"日 "+
  z(n.hour)+":"+z(n.minute)+":"+z(n.second);
}
function formatYen(v){
 var cho=Math.floor(v/1000000000000);
 var oku=Math.floor((v-cho*1000000000000)/100000000);
 var rest=v-cho*1000000000000-oku*100000000;
 var man=Math.floor(rest/10000),yen=rest-man*10000;
 var out="";
 if(cho)out+=cho+"兆";
 if(oku)out+=oku.toLocaleString()+"億";
 if(man)out+=man.toLocaleString()+"万";
 if(yen||!out)out+=yen.toLocaleString();
 return out+"円";
}
function baseMap(){
 tiles=[];seed=20261214;denseVersion=0;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)
  tiles.push({t:"grass",zone:null,b:null,tree:rnd()<0.10?(rnd()<0.25?2:1):0,fixed:false});
 function set(x,y,t,fixed){var a=tile(x,y);if(a){a.t=t;a.tree=0;if(fixed)a.fixed=true;}}
 function road(x,y){var a=tile(x,y);if(a&&a.t==="grass"){a.t="road";a.tree=0;}}
 function build(x,y,kind,level,special,name,rot){
   var a=tile(x,y);if(!a)return;a.t="grass";a.tree=0;a.zone=kind;
   a.b=mkBuilding(kind,level,special,name,rot==null?districtRot(x,y):rot);
   if(special)a.fixed=true;}
 function line(pts,fn){ /* rasterise a polyline onto tiles, no compression */
  for(var i=0;i<pts.length-1;i++){
   var ax=pts[i][0],ay=pts[i][1],bx=pts[i+1][0],by=pts[i+1][1];
   var n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)*4));
   for(var j=0;j<=n;j++)fn(Math.round(ax+(bx-ax)*j/n),Math.round(ay+(by-ay)*j/n));
  }}
 var x,y;
 /* 平面図投影 (v5.31): 翔万の衛星写真の画面内を全部、同じ50m格子へ。
    原点=取手駅(35.89575,140.06297)を(24,25)。x=東、y=南、圧縮・省略なし。
    キリンビール取手工場(35.9057,140.0736)=東約960m・北約1,100m -> 中心(43,4)
    井野団地中心(35.89735,140.07404)=東約1,000m・北約180m -> (44,22)
    西取手駅=西約1.3km・北約400m -> (3,17)。白山・新町はその南。
    常磐線は北東から大きくカーブして駅へ入り、南西へ利根川橋梁へ抜ける。
    利根川は南西から東へ流れ、南岸に取手緑地運動公園。台宿は南、
    越後屋は井野団地の南西。立体では北=右上、平面では北=上。 */
 // 利根川: enters from the south-west, flows east; levee + green park south bank
 for(x=0;x<64;x++){var ry=riverY(x);set(x,ry,"levee",true);
  set(x,ry+1,"water",true);set(x,ry+2,"water",true);
  for(y=ry+3;y<46;y++)set(x,y,"park",true);}
 // 常磐線: big curve from the north-east, through Toride, south-west to the bridge
 line(JOBAN,function(x,y){set(x,y,"track",true);});
 // 関東鉄道常総線: Nishi-Toride down to Toride station
 line(JOSO,function(x,y){set(x,y,"track",true);});
 build(3,17,"C",2,"nishitoride","西湾岸駅",-35);
 set(2,17,"plaza",true);set(4,17,"plaza",true);set(3,18,"plaza",true);
 // 国道6号: diagonal from south-west to north-east, west of the Kirin plant
 line([[0,35],[7,28],[13,21],[20,14],[28,8],[36,3],[42,0]],
  function(x,y){road(x,y);});
 // キリンビール取手工場: large plant grounds north-east, long sheds N-S
 for(y=1;y<9;y++)for(x=40;x<48;x++)set(x,y,"plaza",true);
 [[41,2],[42,2],[44,2],[45,2],[41,4],[42,4],[44,4],[45,4],[41,6],[44,6],[46,3],[46,5]]
  .forEach(function(p){build(p[0],p[1],"I",4,"kirin","湾岸倉庫群",-12);});
 road(39,5);for(y=5;y<20;y++)road(39,y);for(x=32;x<40;x++)road(x,9);
 // station: long axis SSW-NNE along the Joban curve (rot=22). West exit
 // (Atre) on the north-west side, east exit at the southern end, south-east
 // side -- diagonal opposite, as in reality. Rotary south-east of the east
 // exit, elongated parallel to the station; shops along its east street.
 build(26,23,"C",3,"station","湾岸駅 西口",22);
 build(27,24,"C",3,"station","湾岸駅東口駅舎",22);
 build(26,26,"C",3,"station","湾岸駅東口駅舎",22);
 build(25,28,"C",3,"station","湾岸駅 東口",22);
 [[27,27],[28,27],[27,28],[28,28],[28,29],[29,28]].forEach(function(p){
  set(p[0],p[1],"plaza",true);});
 set(28,28,"park",true); /* planted island */
 build(27,26,"C",1,"dolphin","シュプリンゲン（イルカの像）",22);
 // 雁耕坂: slope climbing north-east from the rotary
 [[30,24],[31,23],[31,24]].forEach(function(p){set(p[0],p[1],"slope",true);});
 road(29,24);road(30,23);road(31,22);
 // 県道269号 south from the rotary to 県道11号 east-west
 for(y=30;y<34;y++)road(28,y);
 for(x=28;x<48;x++)road(x,33);
 // 芸大通り south-east diagonal, さくら坂 cherries
 [[33,29],[34,30],[35,30],[36,31],[37,31],[38,32],[39,32],[40,33]]
  .forEach(function(p){road(p[0],p[1]);});
 [[34,29],[36,30],[38,31]].forEach(function(p){
   var a=tile(p[0],p[1]);if(a&&a.t==="grass"){a.tree=2;a.b=null;a.zone=null;}});
 // 大師通り north-south east of the shop row, curving east at the south end
 for(y=31;y<35;y++)road(32,y);
 [[33,35],[34,35],[35,36]].forEach(function(p){road(p[0],p[1]);});
 // east-west road to 井野団地 (bus route via 台宿坂上), south front of danchi
 for(x=28;x<48;x++)road(x,25);
 for(y=22;y<26;y++)road(47,y);
 [35,39,43].forEach(function(rx){for(y=26;y<33;y++)road(rx,y);});
 for(x=34;x<46;x++)road(x,29);
 // 長禅寺 on its hill + 大師公園
 [[26,32],[27,32],[26,33],[27,33]].forEach(function(p){
  set(p[0],p[1],"park",true);tile(p[0],p[1]).tree=2;});
 build(27,32,"C",2,"temple","港の寺",15);
 build(32,30,"C",3,"bank","湾岸銀行",22);
 // 駅前ロータリー東側の店並び: row parallel to the station (rot=22),
 // stepping south-west as it goes south, like the real street
 build(31,26,"C",2,"conveni","ローソン 湾岸駅東口",22);
 build(31,27,"C",2,"matsuya","松屋・松のや 湾岸店",22);
 build(31,28,"C",2,"hidakaya","日高屋 湾岸東口店",22);
 build(30,29,"C",2,"bamiyan","バーミヤン 湾岸駅東口店",22);
 build(30,30,"C",2,"izakaya","居酒屋 さつま本店",22);
 build(29,31,"C",1,"mosh","MOSH＆TACOS",22);
 build(33,28,"C",1,"shinroku","新六",10);
 build(33,30,"C",2,null,"食堂",10);
 build(33,32,"C",1,null,"商店",-10);
 // 井野団地: 5-storey UR slabs east of the station (home mark in the photo)
 for(x=21;x<25;x++){build(x+DX,1+DY,"R",5,"danchi","湾岸マンション "+(x-20)+"号棟",6);
   build(x+DX,3+DY,"R",5,"danchi","湾岸マンション "+(x-16)+"号棟",6);}
 // 越後屋 south-west of the danchi, 台宿 district to the south
 build(39,29,"C",2,"echigoya","月島もんじゃ",-10);
 for(x=30;x<48;x++)road(x,30);
 for(y=26;y<38;y++){road(34,y);road(42,y);}
 for(x=28;x<50;x++)road(x,35);
 // west districts: 白山 / 新町 street grids and houses
 for(x=2;x<16;x++){road(x,22);road(x,27);road(x,32);}
 for(y=18;y<36;y++){road(6,y);road(11,y);road(16,y);}
 // prebuilt town (leaving many empty lots to zone)
 var pre=[[10,3,"R",2],[12,3,"R",1],[14,4,"R",3],[10,6,"R",1],[13,6,"C",2],
  [16,3,"R",2],[18,4,"R",1],[17,2,"R",2],[21,7,"R",1],[20,7,"C",2],
  [12,11,"R",2],[14,12,"C",1],[17,10,"R",1],[19,11,"R",3],[21,10,"C",2],
  [10,15,"R",1],[14,15,"C",2],[17,15,"R",2],[20,15,"R",1],[22,14,"C",1],
  [9,16,"R",1],[11,17,"R",2]];
 pre.forEach(function(p){var a=tile(p[0]+DX,p[1]+DY);
  if(a&&a.t==="grass"&&!a.b&&!a.fixed)build(p[0]+DX,p[1]+DY,p[2],p[3]);});
 var west=[[4,20,"R",2],[8,20,"R",1],[13,19,"R",2],[4,24,"R",1],[8,25,"C",1],
  [13,24,"R",2],[4,29,"R",2],[8,30,"R",1],[13,29,"R",1],[18,27,"R",2],
  [18,32,"R",1],[8,34,"R",1],[13,34,"C",1],[32,27,"R",2],[36,27,"R",1],
  [45,27,"R",2],[32,32,"R",1],[37,33,"R",2],[45,32,"R",1],[36,37,"R",1],
  [44,37,"R",2],[30,12,"R",1],[34,13,"C",1],[36,16,"R",2],[48,24,"R",2],
  [50,28,"R",1],[50,33,"C",1]];
 west.forEach(function(p){var a=tile(p[0],p[1]);
  if(a&&a.t==="grass"&&!a.b&&!a.fixed)build(p[0],p[1],p[2],p[3]);});
 [[12,7],[16,8],[20,12],[24,9]].forEach(function(p){
  set(p[0]+DX,p[1]+DY,"park");tile(p[0]+DX,p[1]+DY).tree=1;});
 /* ---- v6.59 expansion: bay-side districts + Tokyo Bay ---- */
 // street grids east and south (roads only take grass,
 // so the old core, tracks and river stay untouched)
 for(x=60;x<W-4;x+=6)for(y=4;y<coastY(x)-2;y++)road(x,y);
 for(y=8;y<74;y+=6)for(x=54;x<W-2;x++){if(y<coastY(x)-2)road(x,y);}
 for(x=6;x<58;x+=6)for(y=46;y<coastY(x)-2;y++)road(x,y);
 for(y=52;y<80;y+=6)for(x=2;x<74;x++){if(y<coastY(x)-2)road(x,y);}
 // waterfront avenues sweeping toward the bay
 line([[54,30],[76,40],[98,50],[122,58]],function(x,y){road(x,y);});
 line([[28,44],[48,56],[72,66],[96,72]],function(x,y){road(x,y);});
 line([[56,12],[84,20],[112,30],[136,42]],function(x,y){road(x,y);});
 // canal from the river mouth down to the bay
 line([[60,42],[68,52],[78,62],[88,72]],function(x,y){
   set(x,y,"water",true);});
 // parks and green pockets in the new districts
 for(var pi=0;pi<46;pi++){
   var px=56+Math.floor(rnd()*(W-60)),py=4+Math.floor(rnd()*66);
   if(py<coastY(px)-3){var pa=tile(px,py);
     if(pa&&pa.t==="grass"&&!pa.b){pa.t="park";pa.tree=rnd()<0.3?2:1;}}
   var qx=2+Math.floor(rnd()*66),qy=48+Math.floor(rnd()*30);
   if(qy<coastY(qx)-3){var qa=tile(qx,qy);
     if(qa&&qa.t==="grass"&&!qa.b){qa.t="park";qa.tree=rnd()<0.3?2:1;}}
 }
 // the bay itself, then the shore row above it
 for(x=0;x<W;x++){
   var cy=coastY(x);
   for(y=cy;y<H;y++)set(x,y,"sea",true);
   var sh=tile(x,cy-1);
   if(sh&&sh.t==="grass"&&!sh.b){sh.t="shore";sh.fixed=true;sh.tree=0;}
 }
 // port: piers reaching into the bay, warehouses behind
 [92,100,108,116].forEach(function(px){
   var cy2=coastY(px);
   for(y=cy2-2;y<Math.min(H,cy2+5);y++)set(px,y,"plaza",true);
   build(px-2,cy2-4,"I",3,null,"港の倉庫",0);
   build(px+2,cy2-4,"I",2,null,"港の倉庫",0);
 });
 funds=TORIDE_FUNDS_YEN;var _now=torideNowParts();year=_now.year;month=_now.month;
}
function save(){
 var _now=torideNowParts();year=_now.year;month=_now.month;
 funds=TORIDE_FUNDS_YEN;
 try{localStorage.setItem(KEY,JSON.stringify({funds:funds,year:year,month:month,denseV:denseVersion,
  tiles:tiles.map(function(a){return [a.t,a.zone,a.b?[a.b.kind,a.b.level,a.b.seed,a.b.special,a.b.name,a.b.rot||0]:null,a.tree,a.fixed?1:0];})}));}catch(e){}
}
function parseSave(k){
 try{var s=JSON.parse(localStorage.getItem(k)||"null");
  if(!s||!s.tiles||(s.tiles.length!==W*H&&s.tiles.length!==56*46&&s.tiles.length!==28*22))return null;
  return s;}catch(e){return null;}
}
function load(){
 var s=parseSave(KEY);
 if(s){
  tiles=s.tiles.map(function(a){return {t:a[0],zone:a[1],
   b:a[2]?{kind:a[2][0],level:a[2][1],seed:a[2][2],special:a[2][3],name:a[2][4],rot:a[2][5]||0,grow:1}:null,
   tree:a[3]||0,fixed:!!a[4]};});
  denseVersion=s.denseV||0;
  funds=TORIDE_FUNDS_YEN;var _n1=torideNowParts();year=_n1.year;month=_n1.month;return true;
 }
 var old=null;
 for(var oi=0;oi<OLDKEYS.length&&!old;oi++)old=parseSave(OLDKEYS[oi]);
 if(old){
  /* layout fix (v5.25/v5.26/v5.29): keep the grown city (funds/date/buildings) on the new
     plan-projected map; fixed landmarks/roads/river take their real places. */
  baseMap();
  var displaced=[];
  var oldW=old.tiles.length===28*22?28:56;
  old.tiles.forEach(function(a,i){
   /* v5.31: the map grew west/north; grown buildings keep their place
      relative to the station, shifted by (DX,DY) onto the wider frame.
      v6.59: the 56x46 town keeps its exact place in the north-west
      of the 140x92 bay map; the new districts grow around it. */
   var ox=i%oldW,oy=Math.floor(i/oldW);
   var t=oldW===28?tile(ox+DX,oy+DY):tile(ox,oy);if(!t)return;
   if(t.fixed||t.t!=="grass"||t.b){
    // v5.30: a grown building may sit where the detailed station front
    // now is; keep it by moving it to the nearest empty lot, not deleting.
    if(a[2]&&!a[2][3])displaced.push(a);
    return;
   }
   if(a[2]&&!a[2][3]){t.zone=a[1]||a[2][0];
    t.b={kind:a[2][0],level:a[2][1],seed:a[2][2],special:null,name:a[2][4],rot:a[2][5]==null?districtRot(i%W,Math.floor(i/W)):a[2][5],grow:1};t.tree=0;}
   else if(a[1]&&!a[2]){t.zone=a[1];t.tree=0;}
  });
  displaced.forEach(function(a){
   var best=null,bd=1e9,bx=0,by=0;
   tiles.forEach(function(t,i){
    if(t.fixed||t.t!=="grass"||t.b||t.zone)return;
    var d=Math.abs((i%W)-(14+DX))+Math.abs(Math.floor(i/W)-(10+DY));
    if(d<bd){bd=d;best=t;bx=i%W;by=Math.floor(i/W);}
   });
   if(best){best.zone=a[1]||a[2][0];
    best.b={kind:a[2][0],level:a[2][1],seed:a[2][2],special:null,name:a[2][4],
     rot:a[2][5]==null?districtRot(bx,by):a[2][5],grow:1};
    best.tree=0;}
  });
  funds=TORIDE_FUNDS_YEN;var _n2=torideNowParts();year=_n2.year;month=_n2.month;save();return true;
 }
 return false;
}
/* v6.12 (Shoma 2026-12-15 18:55): more houses, so the
   destruction has something to spread through.
   v6.14 (Shoma 19:10-19:11): still far too sparse. Fill
   the town to the density of the packed block in the
   centre of his photo -- buildings shoulder to shoulder
   with only narrow grass gaps and the odd small green
   pocket -- and mix in genuinely tall buildings. The
   fill is deterministic (same town every load, existing
   saved buildings and fixed landmarks untouched, station
   front / rotary / Kirin grounds / river park kept
   clear). It runs on the saved town too, then saves, so
   his current map fills in instead of only a fresh map. */
function densifyHouses(){
 if(denseVersion>=659)return 0;
 function hh(x,y,n){var v=Math.sin(x*127.1+y*311.7+n*74.7)*43758.5453;
  return v-Math.floor(v);}
 var added=0;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var a=tile(x,y);
  if(!a||a.t!=="grass"||a.b||a.fixed)continue;
  if(x>=23&&x<=33&&y>=20&&y<=32)continue; /* station front */
  if(x>=39&&x<=48&&y<=9)continue;         /* Kirin grounds */
  if(x<64&&y<46&&y>=riverY(x))continue;    /* levee/river/park */
  if(y>=coastY(x)-1)continue;              /* shore and sea */
  var orthRoad=false,diagRoad=false,orthTrack=false,near2=false;
  var adjacentBuildings=0;
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
   if(!dx&&!dy)continue;
   var b=tile(x+dx,y+dy);if(!b)continue;
   var ad=Math.abs(dx)+Math.abs(dy),ch=Math.max(Math.abs(dx),Math.abs(dy));
   if(b.b&&ch===1)adjacentBuildings++;
   if(b.t==="road"||b.t==="plaza"){
    if(ad===1)orthRoad=true;
    else if(ch===1)diagRoad=true;
    else near2=true;
   }else if(b.t==="track"&&ad===1)orthTrack=true;
  }
  /* v6.14: not just the street frontage any more. Even
     lots two tiles back from a road mostly fill, and
     lots away from roads fill at the photo block's
     density too, so the ground itself is buried under
     the town. A coarse 4x4 cluster hash leaves a few
     small green pockets instead of a perfect grid. */
  var prob=orthRoad?0.94:diagRoad?0.90:orthTrack?0.84:near2?0.82:0.70;
  if(adjacentBuildings>=4)prob=Math.max(prob,0.94);
  else if(adjacentBuildings>=2)prob=Math.max(prob,0.88);
  var cluster=hh(Math.floor(x/4),Math.floor(y/4),71);
  if(cluster<0.12)prob*=0.35;
  else if(cluster>0.82)prob=Math.min(0.97,prob+0.08);
  if(a.zone)prob=Math.min(0.97,prob+0.04);
  if(hh(x,y,61)>=prob)continue;
  var h2=hh(x,y,62),h3=hh(x,y,63);
  var kind="R";
  if((x>=36&&y<14&&h3>0.90)||
     (x>=45&&y>=12&&y<20&&h3>0.96)||
     (y>coastY(x)-9&&h3>0.80))kind="I"; /* waterfront warehouses */
  else if(h3<(x>=29&&x<=42&&y>=19&&y<=35?0.20:0.12))kind="C";
  /* v6.14: tall buildings too. Level 4/5 towers are
     commoner toward the station-east core and the danchi
     side, rarer in the north-west fields, but they occur
     across the town so a collapse has height to lose. */
  var core=(x>=27&&x<=45&&y>=18&&y<=36)||
           (x>=34&&y>=20&&y<=31);
  var heightScore=h2+(core?0.07:0)+(orthRoad?0.03:0)-
   ((x<18&&y<17)?0.05:0);
  var level=heightScore<0.32?1:heightScore<0.66?2:
   heightScore<0.88?3:heightScore<0.97?4:5;
  a.zone=kind;a.tree=0;
  a.b={kind:kind,level:level,
   seed:Math.floor(hh(x,y,64)*1e9),grow:1,
   rot:districtRot(x,y),special:null,
   name:NAMES[kind][Math.floor(hh(x,y,65)*NAMES[kind].length)]};
  added++;
 }
 denseVersion=659;save();
 return added;
}
if(!load())baseMap();
densifyHouses();
function counts(){
 var pop=0,jobs=0,buildings=0,roads=0,zoned=0;
 tiles.forEach(function(a){
  if(a.t==="road"||a.t==="plaza")roads++;
  if(a.zone&&!a.b)zoned++;
  if(a.b&&!a.b.special){buildings++;
   if(a.b.kind==="R")pop+=POP[a.b.level];
   else if(a.b.kind==="C")jobs+=JOBC[a.b.level];else jobs+=JOBI[a.b.level];}
  if(a.b&&a.b.special==="danchi"){buildings++;pop+=60;}
  if(a.b&&a.b.special==="kirin"){buildings++;jobs+=90;}
 });
 return {pop:TORIDE_POPULATION,buildingPop:pop,jobs:jobs,buildings:buildings,roads:roads,zoned:zoned};
}
function nearRoad(x,y){
 var d=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(var i=0;i<d.length;i++){var a=tile(x+d[i][0],y+d[i][1]);
  if(a&&(a.t==="road"||a.t==="plaza"))return true;}
 return false;
}
function tickMonth(){
 /* v5.99: realtime now. Nothing advances by itself and
    no tax/upkeep moves the real city figures. Kept as a
    no-op so old debug calls cannot resurrect the calendar. */
 updateStatus();
}
/* ---------- tools / UI ---------- */
/* v5.41 (Shoma 2026-12-14 23:39): building tools removed. This
   screen reproduces the neighbourhood around his house; it is
   not a building/growth game. Existing saved buildings stay. */
var TOOLS=[["enter","中へ","#f2ead8"]];
TOOLS.forEach(function(t){
 var b=document.createElement("button");b.type="button";b.className="sc-tool";
 b.dataset.tool=t[0];
 b.innerHTML='<span class="chip" style="background:'+t[2]+'"></span>'+t[1]+
   (COST[t[0]]?'<br>'+COST[t[0]]+"万":"");
 b.addEventListener("click",function(){tool=t[0];syncTools();
  msg="";updateStatus();});
 toolsEl.appendChild(b);
});
/* v6.32 (Shoma 2026-12-15 20:24): "最初から" did not go back
   to the start. baseMap() rebuilt the tiles, but the whole
   destruction layer lived outside the tiles and survived:
   collapsed buildings (gzHit), scorch, rubble, footprints,
   fire, car/train wrecks, the kaiju themselves and the
   Suite kept playing over the "reset" town. Reset now
   clears that layer too, sends every kaiju away, stops
   the Suite and hands the music back to the town. */
function resetDestruction(){
 gzHit={};gzScorch={};gzRubble={};
 gzDebris.length=0;gzDust.length=0;gzFire.length=0;gzPrints.length=0;
 cars.length=0;trainReset();
 [gz,kg,kong,ultra].forEach(function(k){
  k.mode="absent";k.foe=null;k.anger=0;k.fall=0;k.deadT=0;
  k.act="none";k.actPhase=0;k.hp=k.hpMax;k.hurtAgo=99;
 });
 gz.charge=0;gz.compress=0;gz.snapped=false;gz.shake=0;
 gz.omenT=-1;gz.omenStep=0;gz.omenRoute=null;
 gz.nextIn=150+rnd()*180;
 gzStopAudio(false);gzBgmStop(false);
 if(typeof skyBlastWaves!=="undefined")skyBlastWaves.length=0;
 if(typeof skyClouds!=="undefined"&&skyClouds)
  skyClouds.forEach(function(c){
   c.tear=0;c.spin=0;c.vz=0;c.z=c.zBase;
   c.vx=skyWind.vx;c.vy=skyWind.vy;});
}
var resetBtn=document.createElement("button");resetBtn.type="button";resetBtn.className="sc-tool";
resetBtn.textContent="最初";
resetBtn.addEventListener("click",function(){
 if(window.confirm("東京湾岸の街を最初の姿に戻す？")){baseMap();densifyHouses();
  resetDestruction();interior=null;
  root.classList.remove("interior");msg="東京湾岸の街";save();updateStatus();}});
toolsEl.appendChild(resetBtn);
var viewBtn=document.createElement("button");viewBtn.type="button";viewBtn.className="sc-tool";
viewBtn.addEventListener("click",function(){
 viewMode=viewMode==="top"?"iso":"top";
 try{localStorage.setItem("hvSimCityView",viewMode);}catch(e){}
 centerCam();syncTools();
 msg=viewMode==="top"?"上からの平面マップ（北が上）":"立体表示（北は右上）";
 updateStatus();});
toolsEl.appendChild(viewBtn);
var labelsBtn=document.createElement("button");labelsBtn.type="button";
labelsBtn.className="sc-tool";labelsBtn.setAttribute("aria-pressed","true");
labelsBtn.addEventListener("click",function(){
 labelsOn=!labelsOn;
 try{localStorage.setItem("hvSimCityLabels",labelsOn?"1":"0");}catch(e){}
 syncTools();msg=labelsOn?"地名を表示":"地名を非表示";updateStatus();});
toolsEl.appendChild(labelsBtn);
var rotLBtn=document.createElement("button");rotLBtn.type="button";
rotLBtn.className="sc-tool";
rotLBtn.innerHTML='<span class="chip" style="background:#f2ead8"></span>↺ 回転';
rotLBtn.addEventListener("click",function(){turnMap(-Math.PI/12);});
toolsEl.appendChild(rotLBtn);
var rotRBtn=document.createElement("button");rotRBtn.type="button";
rotRBtn.className="sc-tool";
rotRBtn.innerHTML='<span class="chip" style="background:#f2ead8"></span>↻ 回転';
rotRBtn.addEventListener("click",function(){turnMap(Math.PI/12);});
toolsEl.appendChild(rotRBtn);
var northBtn=document.createElement("button");northBtn.type="button";
northBtn.className="sc-tool";
northBtn.addEventListener("click",function(){
 var r=stage.getBoundingClientRect();
 setMapRot(0,r.width/2,r.height/2);syncTools();
 msg=viewMode==="top"?"北が上":"北は右上";updateStatus();});
toolsEl.appendChild(northBtn);
function turnMap(d){
 var r=stage.getBoundingClientRect();
 setMapRot(cam.rot+d,r.width/2,r.height/2);syncTools();
 var deg=Math.round(cam.rot*180/Math.PI);
 msg="マップ回転 "+(deg>0?"+":"")+deg+"°";updateStatus();
}
/* v6.25 (Shoma 2026-12-15 19:51): test buttons. Summon
   Godzilla on demand (with his music) and start the beam
   from the charge stage on demand, so the whole sequence
   can be checked without waiting for the random visit. */
var godzillaBtn=document.createElement("button");godzillaBtn.type="button";
godzillaBtn.className="sc-tool";
godzillaBtn.innerHTML='<span class="chip" style="background:#3c3c3e"></span>ゴジラ<br>出現';
godzillaBtn.addEventListener("click",function(){gzTestSummon();});
toolsEl.appendChild(godzillaBtn);
var beamBtn=document.createElement("button");beamBtn.type="button";
beamBtn.className="sc-tool";
beamBtn.innerHTML='<span class="chip" style="background:#7fc4ff"></span>ビーム<br>撃つ';
beamBtn.addEventListener("click",function(){gzTestBeam();});
toolsEl.appendChild(beamBtn);
var ghidorahBtn=document.createElement("button");ghidorahBtn.type="button";
ghidorahBtn.className="sc-tool";
ghidorahBtn.innerHTML='<span class="chip" style="background:#c39a26"></span>キング<br>ギドラ';
ghidorahBtn.addEventListener("click",function(){
 summonKaiju("ghidorah");msg="空が暗くなった";updateStatus();});
toolsEl.appendChild(ghidorahBtn);
/* v6.63 (Shoma 2026-12-16 00:10): test button to flip
   morning / night while checking. Three states:
   real time -> morning -> night -> real time. */
var dayNightBtn=document.createElement("button");
dayNightBtn.type="button";dayNightBtn.className="sc-tool";
var dayNightMode=0;
function syncDayNight(){
 dayNightBtn.innerHTML='<span class="chip" style="background:'+
  (dayNightMode===1?"#ffd98a":dayNightMode===2?"#24304f":"#9db3c8")+
  '"></span>'+(dayNightMode===1?"朝（テスト）":
   dayNightMode===2?"夜（テスト）":"朝⇄夜");
 dayNightBtn.classList.toggle("on",dayNightMode!==0);
}
dayNightBtn.addEventListener("click",function(){
 dayNightMode=(dayNightMode+1)%3;
 window.__damplowCityEnvOverride=
  dayNightMode===1?{daylight:1,night:0,twilight:0.15,
    cloud:0.15,rain:0,snow:0,fog:0,sunEast:0.75,
    sunNorth:-0.25,sunUp:0.55,elevDeg:32}:
  dayNightMode===2?{daylight:0,night:1,twilight:0,
    cloud:0.2,rain:0,snow:0,fog:0,sunEast:0,
    sunNorth:0,sunUp:0.03,elevDeg:-18}:null;
 if(typeof cityEnvCur!=="undefined")cityEnvCur=null;
 syncDayNight();
 msg=dayNightMode===1?"朝（テスト表示）":
  dayNightMode===2?"夜（テスト表示）":"実際の時間に戻した";
 updateStatus();
});
syncDayNight();
toolsEl.appendChild(dayNightBtn);
function syncTools(){
 Array.prototype.forEach.call(toolsEl.querySelectorAll(".sc-tool"),function(b){
  if(b.dataset.tool)b.classList.toggle("on",b.dataset.tool===tool);});
 viewBtn.textContent=viewMode==="top"?"立体へ":"上から";
 labelsBtn.innerHTML='<span class="chip" style="background:#f2ead8"></span>地名<br>'+
  (labelsOn?"表示":"非表示");
 labelsBtn.classList.toggle("on",labelsOn);
 labelsBtn.setAttribute("aria-pressed",labelsOn?"true":"false");
 var _rd=Math.round((cam.rot||0)*180/Math.PI);
 northBtn.innerHTML='<span class="chip" style="background:#e05545"></span>北を上'+
  (_rd?'<br>'+(_rd>0?"+":"")+_rd+"°":"");
 northBtn.classList.toggle("on",_rd!==0);
}
function rciBar(v,color){
 var h=4+Math.max(0,v)/100*13;
 return '<i style="height:'+h+'px;background:'+color+'"></i>';
}
function updateStatus(){
 var n=torideNowParts();year=n.year;month=n.month;
 funds=TORIDE_FUNDS_YEN;
 statusEl.innerHTML="<span><b>"+torideDateLabel()+"</b></span>"+
  '<span title="財政調整基金（市の貯金）2026年3月31日時点">資金 <b>'+
  formatYen(TORIDE_FUNDS_YEN)+"</b></span>"+
  '<span title="住民基本台帳 2026年12月1日時点">人口 <b>'+
  Math.max(0,TORIDE_POPULATION-gzCasualty.dead)
   .toLocaleString()+"人</b>"+
  (gzCasualty.dead?"（−"+gzCasualty.dead.toLocaleString()+"）":"")+
  "</span>"+
  "<span>世帯 <b>"+TORIDE_HOUSEHOLDS.toLocaleString()+"世帯</b></span>"+
  (gzCasualty.dead+gzCasualty.injured>0
   ?'<span style="color:#8f1414">死傷者 <b>'+
    (gzCasualty.dead+gzCasualty.injured).toLocaleString()+
    "人</b>（死者 "+gzCasualty.dead.toLocaleString()+
    "・負傷者 "+gzCasualty.injured.toLocaleString()+"）</span>"
   :"");
 msgEl.textContent=msg||"";
}
function applyTool(x,y){
 var a=tile(x,y);if(!a)return;
 sel={x:x,y:y};
 if(a.b){interior={x:x,y:y,b:a.b};interiorPerson=null;root.classList.add("interior");
  msg=a.b.name+"の中";updateStatus();return;}
 msg={road:"道路",plaza:"駅前広場",park:"公園",levee:"隅田川の堤防",
  water:"運河",sea:"東京湾",shore:"海岸",track:"線路",slope:"坂",grass:"空き地"}[a.t]||"空き地";
 if(a.zone)msg="区画（建っていない）";
 updateStatus();
}
/* ---------- isometric drawing ---------- */
function TW(){return viewMode==="top"?56*cam.zoom:64*cam.zoom;}
function TH(){return viewMode==="top"?56*cam.zoom:32*cam.zoom;}
var MAP_CX=W/2,MAP_CY=H/2;
function proj(x,y,z){
 if(typeof gl3!=="undefined"&&gl3.on&&gl3.mat){
  var gx=x+projOX,gy=y+projOY;
  if(projRot){var gdx=gx-projPivotX,gdy=gy-projPivotY,
    gco=Math.cos(projRot),gsi=Math.sin(projRot);
   gx=projPivotX+gdx*gco-gdy*gsi;
   gy=projPivotY+gdx*gsi+gdy*gco;}
  return gl3Project(gx,gy,z||0);
 }
 x+=projOX;y+=projOY;
 if(projRot){var dx=x-projPivotX,dy=y-projPivotY,
   co=Math.cos(projRot),si=Math.sin(projRot);
  x=projPivotX+dx*co-dy*si;y=projPivotY+dx*si+dy*co;}
 if(cam.rot){var mx=x-MAP_CX,my=y-MAP_CY,
   mc=Math.cos(cam.rot),ms=Math.sin(cam.rot);
  x=MAP_CX+mx*mc-my*ms;y=MAP_CY+mx*ms+my*mc;}
 if(viewMode==="top")return [cam.ox+x*TW(),cam.oy+y*TH()];
 return [cam.ox+(x-y)*TW()/2,cam.oy+(x+y)*TH()/2-(z||0)*cam.zoom];
}
/* Which way the viewer stands, in world axes. Rotating the
   map turns the viewer around the town, so faces that were
   at the back come to the front (and vice versa). projRot
   (the station-front detail frame) composes the same way. */
function viewerDir(){
 if(typeof gl3!=="undefined"&&gl3.on)
  return [Math.sin(gl3.az),Math.cos(gl3.az)];
 var v=viewMode==="top"?[0.35,0.94]:[0.707,0.707];
 var a=(cam.rot||0)+(projRot||0);
 if(!a)return v;
 var c=Math.cos(a),s2=Math.sin(a);
 return [v[0]*c+v[1]*s2,-v[0]*s2+v[1]*c];
}
function projMatrix(rot){
 /* screen offset per world tile, relative to the map centre:
    P (mode projection) after R (map rotation) */
 var c=Math.cos(rot),s2=Math.sin(rot),tw=TW(),th=TH();
 if(viewMode==="top")return [tw*c,-tw*s2,th*s2,th*c];
 return [tw/2*(c-s2),-tw/2*(s2+c),th/2*(s2+c),th/2*(c-s2)];
}
function setMapRot(nr,ax,ay){
 if(typeof gl3!=="undefined"&&gl3.on&&gl3.camInit){
  gl3.az-=(nr-cam.rot);
  cam.rot=nr;
  try{localStorage.setItem("hvSimCityRot",
   (nr*180/Math.PI).toFixed(1));}catch(e){}
  return;
 }
 /* Rotate about the anchor screen point (pinch centre, or
    stage centre for the buttons): the ground under the
    anchor stays under it, the town turns around it. */
 while(nr>Math.PI)nr-=Math.PI*2;
 while(nr<=-Math.PI)nr+=Math.PI*2;
 if(Math.abs(nr)<0.0005)nr=0;
 if(nr===cam.rot)return;
 var pc=viewMode==="top"?[MAP_CX*TW(),MAP_CY*TH()]
  :[(MAP_CX-MAP_CY)*TW()/2,(MAP_CX+MAP_CY)*TH()/2];
 var m=projMatrix(cam.rot),det=m[0]*m[3]-m[1]*m[2];
 if(Math.abs(det)>1e-9&&ax!=null){
  var ex=ax-cam.ox-pc[0],ey=ay-cam.oy-pc[1];
  var wx=(ex*m[3]-ey*m[1])/det,wy=(ey*m[0]-ex*m[2])/det;
  var n=projMatrix(nr);
  cam.ox=ax-pc[0]-(n[0]*wx+n[1]*wy);
  cam.oy=ay-pc[1]-(n[2]*wx+n[3]*wy);
 }
 cam.rot=nr;
 try{localStorage.setItem("hvSimCityRot",
  (nr*180/Math.PI).toFixed(1));}catch(e){}
}
function poly(pts,fill,stroke){
 ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
 for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
 ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}
}
function diamond(x,y,z,inset){
 var i=inset||0;
 return [proj(x+i,y+i,z),proj(x+1-i,y+i,z),proj(x+1-i,y+1-i,z),proj(x+i,y+1-i,z)];
}
var shadeCache={},shadeCacheN=0;
function shade(hex,f){
 /* v6.14: ~1,400 buildings + 2,576 tiles ask for the
    same few shaded colours every frame.
    v6.55 (Shoma 22:38, lighting/shading for real): the
    facing factor is graded by the live environment --
    overcast flattens contrast, twilight warms, night
    cools and deepens, rain darkens wet surfaces. The
    cache key carries the environment bucket. */
 var env=(typeof cityEnv==="function")?cityEnv():null;
 var dl=env?env.daylight:1,tw=env?env.twilight:0,
     cl=env?env.cloud:0,rn=env?env.rain:0;
 var key=hex+"|"+Math.round(f*50)+"|"+Math.round(dl*20)+
  "|"+Math.round(tw*10)+"|"+Math.round(cl*5)+"|"+(rn>0.1?1:0);
 var hit=shadeCache[key];if(hit)return hit;
 var r,g,b;
 if(hex.charAt(0)==="#"){var n=parseInt(hex.slice(1),16);
  r=(n>>16)&255;g=(n>>8)&255;b=n&255;}
 else{var m=hex.match(/\d+/g);r=+m[0];g=+m[1];b=+m[2];}
 var ff=1+(f-1)*(1-cl*0.55)*(0.45+0.55*dl);
 var amb=0.21+0.79*dl; /* v6.61: night is night (23:30) */
 r*=ff*amb*(1+0.16*tw)*(1-0.10*rn);
 g*=ff*amb*(1+0.03*tw)*(1-0.08*rn);
 b*=ff*(0.34+0.66*dl)*(1-0.22*tw)*(1-0.04*rn);
 var out="rgb("+Math.min(255,Math.round(r))+","+
  Math.min(255,Math.round(g))+","+Math.min(255,Math.round(b))+")";
 if(shadeCacheN>6000){shadeCache={};shadeCacheN=0;}
 shadeCache[key]=out;shadeCacheN++;
 return out;
}
function clamp01(v){return Math.max(0,Math.min(1,v));}
function smooth01(v){v=clamp01(v);return v*v*(3-2*v);}
/* 地形の高低差 (v5.30, Shoma 2026-12-14 20:56「取手はもっと高低差がある」).
   Toride is a town of slopes: the station/rotary sit in a cut, 雁耕坂 climbs
   north-east to the 台宿 plateau, 芸大通り/さくら坂 rises gently east then
   falls into a valley before the 井野団地 plateau, 長禅寺 stands on its own
   wooded hill south-east of the station, and the land drops south to the
   利根川 floodplain and levee. Values are visual metres on the same
   uncompressed 50m grid -- no distance compression, no omission. */
var elevCache={};
function elevAt(x,y){
 /* tile-centre elevations are asked for constantly;
    the terrain never changes, so remember them */
 var kx=Math.round((x+projOX)*2),ky=Math.round((y+projOY)*2);
 if(Math.abs((x+projOX)*2-kx)<0.001&&
    Math.abs((y+projOY)*2-ky)<0.001){
  var key=kx+","+ky,hit=elevCache[key];
  if(hit!=null)return hit;
  var v=elevAtCalc(x,y);elevCache[key]=v;return v;
 }
 return elevAtCalc(x,y);
}
function elevAtCalc(x,y){
 x+=projOX;y+=projOY;
 if(y>=coastY(Math.floor(x)))return -6;      /* Tokyo Bay surface */
 if(y>=coastY(Math.floor(x))-1)return 2;     /* shore */
 if(x>=56||y>=46)return 13+5*Math.sin(x/17)+4*Math.cos(y/13);
 if(y>=riverY(Math.floor(x))+0.5)return y>=riverY(Math.floor(x))+2.5?10:-5;
 if(y>=riverY(Math.floor(x))-0.5)return 13;  // 堤防 crown
 if(x>=39&&x<49&&y<10)return 30;       // キリン工場の台地 (north-east)
 if(x<14&&y>18&&y<36)return 20;        // 白山・新町の丘 (west)
 x-=DX;y-=DY;                          // station-front hills keep their shape
 if(x<3.5&&y<15)return 11;             // 常磐線 cutting / station level
 var e=9;
 e+=smooth01((11-y)/11)*13;            // rises to the northern plateau
 e+=smooth01((x-7)/15)*8;              // rises east toward 井野台
 e+=smooth01((x-13)/8)*smooth01((8-y)/8)*13; // 井野団地 plateau (NE, high)
 e-=smooth01((x-10)/5)*(1-smooth01((x-17)/5))*smooth01((y-5)/6)*5; // valley dip
 // 長禅寺の丘: isolated wooded hill, steep sides, flat-ish top
 var dx=(x-5.0)/2.3,dy=(y-12.0)/2.0;
 e+=21*Math.exp(-(dx*dx+dy*dy));
 // 雁耕坂 ridge climbing NE from the rotary to 取手一高/台宿
 var gx=(x-8.0)/2.6,gy=(y-3.0)/2.4;
 e+=10*Math.exp(-(gx*gx+gy*gy));
 // さくら坂: gentle rise along 芸大通り heading east-south-east
 e+=smooth01((x-7)/9)*smooth01((y-5)/7)*6;
 // southern fall toward the river plain
 e-=smooth01((y-13)/6)*9;
 return e;
}
function boxIso(x,y,w,d,h,colors,inset,baseZ){
 var i=inset==null?0.10:inset,bz=baseZ||0;
 if(viewMode==="top"){
  var A2=proj(x+i,y+i),B2=proj(x+w-i,y+i),C2=proj(x+w-i,y+d-i),D2=proj(x+i,y+d-i);
  poly([A2,B2,C2,D2],colors[2],"rgba(0,0,0,.35)");
  return {A:A2,B:B2,C:C2,D:D2};
 }
 var A=proj(x+i,y+i,bz+h),B=proj(x+w-i,y+i,bz+h),C=proj(x+w-i,y+d-i,bz+h),D=proj(x+i,y+d-i,bz+h);
 var C0=proj(x+w-i,y+d-i,bz),D0=proj(x+i,y+d-i,bz),B0=proj(x+w-i,y+i,bz),
     A0=proj(x+i,y+i,bz);
 /* v6.11: draw whichever sides face the viewer now that
    the map can turn; shading follows the facing angle */
 var vd=viewerDir();
 [[[D,C,C0,D0],[0,1],colors[0]],[[B,C,C0,B0],[1,0],colors[1]],
  [[A,B,B0,A0],[0,-1],colors[0]],[[A,D,D0,A0],[-1,0],colors[1]]]
 .forEach(function(sd){
  var dot=sd[1][0]*vd[0]+sd[1][1]*vd[1];
  if(dot>0.02){
   poly(sd[0],shade(sd[2],0.82+0.26*dot));
   /* ground-contact occlusion at the foot of the wall */
   var q=sd[0];
   poly([[q[0][0]+(q[3][0]-q[0][0])*0.78,
          q[0][1]+(q[3][1]-q[0][1])*0.78],
         [q[1][0]+(q[2][0]-q[1][0])*0.78,
          q[1][1]+(q[2][1]-q[1][1])*0.78],q[2],q[3]],
        "rgba(8,10,16,0.20)");
  }
 });
 poly([A,B,C,D],shade(colors[2],1.04)); // roof catches sky
 return {A:A,B:B,C:C,D:D};
}
function windowsOn(faceP,faceQ,h,rows,cols,litSeed){
 // faceP->faceQ: bottom edge endpoints (screen), h: height px
 for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
  var u=(c+0.5)/cols,v=(r+0.5)/rows;
  var px=faceP[0]+(faceQ[0]-faceP[0])*u;
  var py=faceP[1]+(faceQ[1]-faceP[1])*u-h*v;
  var lit=((litSeed>>(r*cols+c))&3)===0;
  var s=Math.max(2,3.2*cam.zoom);
  var _night=cityEnv().night;
  if(lit&&_night>0.04){
   /* light leaking out of the window, halo then core */
   var hs=s*(1.9+0.9*_night);
   var hg=ctx.createRadialGradient(px,py,0,px,py,hs);
   hg.addColorStop(0,"rgba(255,214,140,"+
    (0.42*_night).toFixed(3)+")");
   hg.addColorStop(1,"rgba(255,190,100,0)");
   ctx.fillStyle=hg;ctx.beginPath();
   ctx.arc(px,py,hs,0,7);ctx.fill();
   ctx.fillStyle="#ffe9b0";
  }else ctx.fillStyle=lit?"#ffd98a":"#2c3e50";
  ctx.fillRect(px-s/2,py-s/2,s,s*1.25);
 }
}
function drawTree(x,y,kind,s){
 var p=proj(x+0.5,y+0.5,elevAt(x+0.5,y+0.5));s=(s||1)*cam.zoom;
 if(viewMode==="top"){
  ctx.fillStyle=kind===2?"#d97fa5":"#2e6b34";ctx.beginPath();
  ctx.arc(p[0],p[1],11*s,0,7);ctx.fill();
  ctx.fillStyle=kind===2?"#f2c4d4":"#57a05a";ctx.beginPath();
  ctx.arc(p[0]-3*s,p[1]-3*s,6*s,0,7);ctx.fill();return;
 }
 ctx.fillStyle="#5a4030";ctx.fillRect(p[0]-1.5*s,p[1]-10*s,3*s,10*s);
 var cols=kind===2?["#e8a7bf","#d97fa5","#f2c4d4"]:["#2e6b34","#3d8544","#57a05a"];
 [[0,-20,13],[-8,-14,9],[8,-14,9],[0,-27,9]].forEach(function(o,i){
  ctx.fillStyle=cols[i%3];ctx.beginPath();
  ctx.arc(p[0]+o[0]*s,p[1]+o[1]*s,o[2]*s,0,7);ctx.fill();});
}
/* Rotated footprint box (v5.32): corners in grid coords, width axis u and
   depth axis v rotated by rot degrees, so buildings can face their street
   instead of every building sitting axis-aligned on the grid. */
function rotAxes(rot){var a=(rot||0)*Math.PI/180;
 return {u:[Math.cos(a),Math.sin(a)],v:[-Math.sin(a),Math.cos(a)]};}
function localPt(cx,cy,lx,ly,rot){var ax=rotAxes(rot);
 return [cx+lx*ax.u[0]+ly*ax.v[0],cy+lx*ax.u[1]+ly*ax.v[1]];}
function boxRot(cx,cy,w,d,rot,h,colors,baseZ,simple){
 var bz=baseZ||0,ax=rotAxes(rot);
 var local=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
 var grid=local.map(function(q){return localPt(cx,cy,q[0],q[1],rot);});
 var top=grid.map(function(q){return proj(q[0],q[1],bz+h);});
 var bot=grid.map(function(q){return proj(q[0],q[1],bz);});
 if(viewMode==="top"){
  poly(top,colors[2],"rgba(0,0,0,.35)");
 }else{
  var normals=[[-ax.v[0],-ax.v[1]],ax.u,ax.v,[-ax.u[0],-ax.u[1]]];
  var vd=viewerDir(),bestI=-1,bestDot=0.03;
  for(var i=0;i<4;i++){
   var n=normals[i],dot=n[0]*vd[0]+n[1]*vd[1];
   if(dot>bestDot){bestDot=dot;bestI=i;}
   if(simple||dot<=0.03)continue; /* face away from viewer */
   var j=(i+1)%4;
   poly([top[i],top[j],bot[j],bot[i]],shade(colors[1],0.68+0.42*dot));
   poly([[top[i][0]+(bot[i][0]-top[i][0])*0.80,
          top[i][1]+(bot[i][1]-top[i][1])*0.80],
         [top[j][0]+(bot[j][0]-top[j][0])*0.80,
          top[j][1]+(bot[j][1]-top[j][1])*0.80],
         bot[j],bot[i]],"rgba(8,10,16,0.20)");
  }
  if(simple&&bestI>=0){ /* far view: front face + roof only */
   var bj=(bestI+1)%4;
   poly([top[bestI],top[bj],bot[bj],bot[bestI]],
    shade(colors[1],0.68+0.42*bestDot));
  }
  poly(top,shade(colors[2],1.05));
 }
 return {A:top[0],B:top[1],C:top[2],D:top[3],
         A0:bot[0],B0:bot[1],C0:bot[2],D0:bot[3],grid:grid};
}
/* v5.47: buildings Godzilla touched topple (visual only).
   Saved town data is untouched; rubble stands back up after
   he leaves (see gzPhysics).
   v6.14 (Shoma 2026-12-15 19:11-19:12): tall buildings
   must properly crumble, and buildings blown away by the
   beam must break in varied ways -- snapping in two,
   folding at a floor, shearing sideways, launching whole,
   or pancaking floor by floor -- not all topple as one
   rigid box. The style is chosen deterministically from
   the building's height, the source (beam wake / blast /
   crush / body) and the hit strength. */
function gzBuildingHeight(a){
 var b=a.b;if(!b)return 0;
 var baseH={R:[0,20,32,48,66,86],C:[0,24,38,56,74,92],
  I:[0,26,36,48,60,72]}[b.kind][b.level];
 if(b.special==="station")baseH=36;
 if(b.special==="danchi")baseH=88;
 if(b.special==="temple")baseH=30;
 if(b.special==="kirin")baseH=54;
 return baseH*(0.9+((b.seed>>4)%20)/100)*(b.grow==null?1:b.grow);
}
function gzHitStyle(a,source,crush,power,x,y){
 var level=a.b.level||1;
 var r=gzHash01((a.b.seed%100000)+x*131+y*197+
  (source?source.length*17:0));
 if(crush)return level>=3?(r<0.55?"pancake":"crumble"):"crush";
 if(source==="beam"){
  /* the shaft's wake: near the beam buildings snap,
     fold, shear or launch; at the corridor edge the
     pressure wave mostly topples them */
  if(power<0.22)return r<0.62?"topple":"shear";
  if(level>=4)return r<0.34?"fold":r<0.62?"snap":
   r<0.82?"shear":"launch";
  if(level===3)return r<0.30?"snap":r<0.55?"fold":
   r<0.75?"shear":r<0.90?"launch":"topple";
  return r<0.45?"launch":r<0.65?"snap":
   r<0.82?"shear":"topple";
 }
 if(source==="blast"){
  if(level>=4)return r<0.30?"fold":r<0.55?"snap":
   r<0.78?"pancake":"topple";
  if(level===3)return r<0.34?"snap":r<0.58?"shear":
   r<0.82?"topple":"launch";
  return r<0.42?"launch":r<0.72?"topple":"shear";
 }
 /* body / tail / other kaiju contact */
 if(level>=4)return r<0.36?"snap":r<0.62?"fold":"topple";
 if(level===3)return r<0.34?"snap":r<0.72?"topple":"shear";
 return r<0.72?"topple":"launch";
}
function gzAddHit(x,y,a,dx,dy,opts){
 opts=opts||{};
 var key=x+","+y,old=gzHit[key];
 if(old){
  if(opts.crush&&!old.crush){
   old.crush=true;old.source=opts.source||old.source;
   old.style=gzHitStyle(a,old.source,true,1,x,y);
   old.dur=Math.max(old.dur||1.2,1.35+(a.b.level||1)*0.12);
  }
  return false;
 }
 var pl=Math.hypot(dx,dy)||1;
 var source=opts.source||"body";
 var power=opts.power==null?0.8:Math.max(0,Math.min(1,opts.power));
 var style=gzHitStyle(a,source,!!opts.crush,power,x,y);
 var level=a.b.level||1;
 var dur=style==="crush"?0.85:
  style==="pancake"||style==="crumble"?1.45+level*0.13:
  style==="fold"?1.85+level*0.10:
  style==="snap"?1.65+level*0.10:
  style==="shear"?1.55+level*0.08:
  style==="launch"?1.45:1.5;
 gzBuildingCasualties(a,source,power,!!opts.crush);
 gzHit[key]={t:-(opts.delay||0),dx:dx/pl,dy:dy/pl,
  seed:a.b.seed,crush:!!opts.crush,source:source,
  style:style,power:power,dur:dur,
  breakAt:0.34+gzHash01((a.b.seed%100000)+x*57+y*91)*0.32};
 return true;
}
function drawBuildingSegment(x,y,a,base,hPx,f0,f1,tr){
 /* Draw only the horizontal slice f0..f1 of the building
    (0=ground, 1=roof), under its own transform. The clip
    rectangle is defined after the transform, so it moves
    and rotates with the slice it selects. */
 var halfW=TW()*((a.b.special==="danchi"||a.b.special==="station"||
  a.b.special==="kirin")?1.12:0.88);
 var topY=f1>=1?base[1]-hPx-TH()*0.45:base[1]-hPx*f1;
 var botY=f0<=0?base[1]+TH()*0.45:base[1]-hPx*f0;
 var pivotX=tr.pivotX==null?base[0]:tr.pivotX;
 var pivotY=tr.pivotY==null?base[1]:tr.pivotY;
 ctx.save();
 if(tr.alpha!=null)ctx.globalAlpha=Math.max(0,Math.min(1,tr.alpha));
 ctx.translate(pivotX+(tr.tx||0),pivotY+(tr.ty||0));
 ctx.rotate(tr.rot||0);
 ctx.scale(tr.sx==null?1:tr.sx,tr.sy==null?1:tr.sy);
 ctx.translate(-pivotX,-pivotY);
 ctx.beginPath();
 ctx.rect(base[0]-halfW,topY,halfW*2,Math.max(1,botY-topY));
 ctx.clip();
 drawBuildingRaw(x,y,a);
 ctx.restore();
}
function drawBuilding(x,y,a){
 var hit=(typeof gzHit!=="undefined")?gzHit[x+","+y]:null;
 if(!hit||hit.t<0){drawBuildingRaw(x,y,a);return;}
 var crush=!!hit.crush;
 var style=hit.style||(crush?"crush":"topple");
 var dur=hit.dur||(crush?0.85:1.5);
 var p=Math.min(1,hit.t/dur),e=p*p*(3-2*p);
 var bz=elevAt(x+0.5,y+0.5),base=proj(x+0.5,y+0.5,bz);
 var level=a.b.level||1;
 var hPx=viewMode==="top"?TH()*0.9:
  Math.max(8,gzBuildingHeight(a)*cam.zoom);
 var groundPt=proj(x+0.5+hit.dx,y+0.5+hit.dy,bz);
 var gv=[groundPt[0]-base[0],groundPt[1]-base[1]];
 var sign=Math.abs(gv[0])>2?(gv[0]>=0?1:-1):
  ((hit.seed>>3)%2?1:-1);
 var breakAt=hit.breakAt==null?0.5:hit.breakAt;
 var breakY=base[1]-hPx*breakAt;
 var fade=p>0.86?Math.max(0,1-(p-0.86)/0.14):1;
 if(p<1){
  if(style==="pancake"||style==="crumble"){
   /* floor by floor: lower slices fail first, the
      slices above drop onto them, offset and twisting
      as they land -- a tall building crumpling, not
      shrinking as one box */
   var slices=cam.zoom<0.30?3:(level>=4?6:4);
   for(var si=0;si<slices;si++){
    var f0=si/slices,f1=(si+1)/slices;
    var q=clamp01((p-(slices-1-si)*0.045)/0.78);
    var qe=q*q*(3-2*q);
    var jitter=style==="crumble"?
     (gzHash01(hit.seed%10000+si*37)-0.5):0;
    drawBuildingSegment(x,y,a,base,hPx,f0,f1,{
     tx:gv[0]*(0.10+0.30*f0)*qe+jitter*TW()*0.16*qe,
     ty:gv[1]*(0.10+0.30*f0)*qe+hPx*f0*0.74*qe,
     rot:sign*(0.03+0.11*f0)*qe+jitter*0.16*qe,
     sx:1+0.10*qe,sy:1-0.38*qe,alpha:fade});
   }
  }else if(style==="fold"||style==="snap"||style==="shear"){
   /* lower stump stays and starts to crumple */
   drawBuildingSegment(x,y,a,base,hPx,0,breakAt,{
    tx:gv[0]*0.12*e,ty:gv[1]*0.12*e,
    rot:sign*0.05*e,sx:1+0.08*e,sy:1-0.30*e*e,
    alpha:fade});
   var q2=clamp01((p-0.10)/0.82),qe2=q2*q2*(3-2*q2);
   if(style==="fold"){
    /* the top folds over at the broken floor, hinging
       down across the stump and the street */
    drawBuildingSegment(x,y,a,base,hPx,breakAt,1,{
     pivotX:base[0],pivotY:breakY,
     tx:gv[0]*0.34*qe2,
     ty:gv[1]*0.34*qe2+hPx*0.10*qe2,
     rot:sign*1.18*qe2,alpha:fade});
   }else if(style==="snap"){
    /* the top breaks clean off, is thrown clear, then
       falls tumbling */
    drawBuildingSegment(x,y,a,base,hPx,breakAt,1,{
     pivotX:base[0],pivotY:breakY,
     tx:gv[0]*(0.28*qe2+0.62*qe2*qe2),
     ty:gv[1]*(0.28*qe2+0.62*qe2*qe2)-
      Math.sin(Math.PI*Math.min(1,q2*1.12))*hPx*0.20+
      hPx*0.58*qe2*qe2,
     rot:sign*0.88*qe2,alpha:fade});
   }else{ /* shear: the top slides off sideways */
    drawBuildingSegment(x,y,a,base,hPx,breakAt,1,{
     pivotX:base[0],pivotY:breakY,
     tx:gv[0]*0.88*qe2,
     ty:gv[1]*0.88*qe2+hPx*0.40*qe2*qe2,
     rot:sign*0.30*qe2,alpha:fade});
   }
  }else if(style==="launch"){
   /* blown whole through the air, tumbling, then
      smashing flat where it lands */
   var dist=Math.max(0.55,1.28-level*0.09)*
    (0.65+0.55*(hit.power==null?0.8:hit.power));
   var land=clamp01((p-0.72)/0.28);
   drawBuildingSegment(x,y,a,base,hPx,0,1,{
    tx:gv[0]*dist*e,
    ty:gv[1]*dist*e-Math.sin(Math.PI*p)*hPx*0.34,
    rot:sign*0.78*e,sx:1+0.18*land,
    sy:1-0.58*land*land,alpha:fade});
  }else if(style==="crush"){
   drawBuildingSegment(x,y,a,base,hPx,0,1,{
    tx:gv[0]*0.28*e,ty:gv[1]*0.28*e,
    rot:sign*0.20*e,sx:1+0.22*e,sy:1-0.92*e*e,
    alpha:fade});
  }else{ /* topple */
   drawBuildingSegment(x,y,a,base,hPx,0,1,{
    pivotX:base[0]+gv[0]*0.25,pivotY:base[1]+gv[1]*0.25,
    tx:gv[0]*0.42*e,ty:gv[1]*0.42*e,
    rot:sign*0.62*e,sy:1-0.55*e*e,alpha:fade});
  }
  /* dust bursting from the break / landing, as soft
     smoke masses -- never the buggy grain particles */
  if(p>0.12&&p<0.98&&cam.zoom>=0.28){
   var dustA=0.30*Math.sin(Math.PI*p);
   gzSmokeBlob(base[0]+gv[0]*0.30*e,
    base[1]-hPx*breakAt*(1-e*0.55)+gv[1]*0.30*e,
    TW()*(0.34+level*0.055)*(0.7+e),
    TW()*(0.22+level*0.035)*(0.7+e),
    (hit.seed%997)+13,dustA,"196,184,158",0);
   gzSmokeBlob(base[0]+gv[0]*0.55*e,base[1]+gv[1]*0.55*e,
    TW()*(0.42+level*0.05)*(0.6+e),
    TW()*0.24*(0.6+e),(hit.seed%997)+29,
    dustA*0.8,"170,158,140",0);
  }
 }
 /* rubble mound: pulverised slabs, roof fragments and
    broken beams heaped where the house stood, spread
    further along the throw for snapped/launched tops */
 var s=hit.seed;
 var mound=proj(x+0.5+hit.dx*0.18*e,y+0.5+hit.dy*0.18*e,bz+2);
 gzSmokeBlob(mound[0],mound[1],TW()*(crush?0.52:0.40),
  TW()*(viewMode==="top"?0.46:0.26)*(crush?1.15:1),
  s%997,0.55+0.35*e,"96,84,70",0);
 var cols=["#7d7a72","#655c4e","#94876f","#57504a","#8a5a44","#6a6255"];
 var slabs=cam.zoom<0.30?Math.min(8,4+level):
  Math.min(18,(crush?10:5)+level*2);
 var spread=(style==="launch"||style==="snap")?0.85:
  (style==="fold"||style==="shear")?0.62:0.38;
 for(var i=0;i<slabs;i++){
  var along=gzHash01((s%100000)+i*41)*spread*e;
  var side=(gzHash01((s%100000)+i*43)-0.5)*0.55*e;
  var ox=((s>>(i*3))%9-4)*0.07+hit.dx*along-hit.dy*side,
      oy=((s>>(i*3+1))%9-4)*0.07+hit.dy*along+hit.dx*side;
  boxRot(x+0.5+ox,y+0.5+oy,
   (crush?0.34:0.55)-((s>>i)%3)*0.09,crush?0.30:0.42,
   ((s>>(i*2))%110)-55,
   (crush?3:5)+((s>>(i*4))%10)*(crush?1.25:1)*e,
   [cols[i%6],cols[(i+1)%6],cols[(i+2)%6]],bz);
 }
 if((crush||level>=3)&&e>0.45){
  ctx.strokeStyle="rgba(48,34,22,.9)";ctx.lineCap="round";
  var beams=Math.min(8,3+level);
  for(var j=0;j<beams;j++){
   var bx=x+0.22+((s>>(j*4))%55)/100+hit.dx*0.25*e;
   var by=y+0.22+((s>>(j*4+2))%55)/100+hit.dy*0.25*e;
   var p1=proj(bx,by,bz+4);
   var p2=proj(bx+(((s>>(j*3))%40)-20)/55,
               by+(((s>>(j*3+1))%40)-20)/55,
               bz+12+((s>>(j*5))%16));
   ctx.lineWidth=Math.max(1.1,TW()*0.04);
   ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);
   ctx.stroke();
  }
 }
}
function drawBuildingRaw(x,y,a){
 var b=a.b;if(!b)return;
 var z=cam.zoom,grow=b.grow==null?1:b.grow;
 var s=b.seed;
 /* v6.14: with ~1,400 buildings the far view needs a
    level of detail. Windows/awnings/chimney smoke are
    sub-pixel when zoomed out anyway; the packed roofs
    and walls carry the density. Full detail returns
    as soon as he zooms in to the photo's distance. */
 var detail=z>=0.78?2:z>=0.42?1:0;
 var palettes={
  R:[["#cbb99a","#e6dcc4","#8a4a3a"],["#b8c4c8","#dce6e8","#5a6a72"],
     ["#d8c8a8","#f0e6cc","#7a3a2e"],["#c8b8a0","#e8dcc8","#4a5a6a"]],
  C:[["#a8b8c8","#d4e2ee","#3a4a5a"],["#c8a888","#ecd8b8","#6a3a2a"],
     ["#98a8b0","#c8d8de","#8a2e2e"]],
  I:[["#9a8f7d","#c2b8a4","#6a6255"],["#8a9296","#b4bcc0","#555c60"]]};
 var pal=palettes[b.kind][s%palettes[b.kind].length];
 var baseH={R:[0,20,32,48,66,86],C:[0,24,38,56,74,92],I:[0,26,36,48,60,72]}[b.kind][b.level];
 if(b.special==="station")baseH=36;
 if(b.special==="danchi")baseH=88;
 if(b.special==="temple")baseH=30;
 if(b.special==="kirin")baseH=54;
 if(b.special==="dolphin"){drawDolphin(x,y);return;}
 var h=baseH*(0.9+((s>>4)%20)/100)*grow;
 var bz=elevAt(x+0.5,y+0.5);
 /* footprint + orientation per building (v5.32): station/kirin long sheds,
    danchi long east-west slabs, shops parallel to the station street */
 var fp={station:[0.95,1.9],danchi:[1.75,0.58],kirin:[0.9,1.75],
   nishitoride:[1.4,0.8],temple:[0.9,0.9]}[b.special]||
   /* v6.14: ordinary buildings fill more of their lot,
      like the packed block in Shoma's photo -- narrow
      grass seams between neighbours, not lawns */
   (b.special?[0.92,0.98]:[0.90,0.78]);
 var f=boxRot(x+0.5,y+0.5,fp[0],fp[1],b.rot||0,h,
   [shade(pal[0],0.94+((s>>3)%13)/100),shade(pal[1],0.96+((s>>7)%11)/100),shade(pal[2],0.92+((s>>11)%15)/100)],bz,
   detail===0);
 var D0=f.D0,C0=f.C0,B0=f.B0;
 var rows=Math.max(1,Math.round(h/15)),
     cols=b.special==="danchi"?6:(b.special==="station"?2:3);
 var _ax=rotAxes(b.rot||0),_vd=viewerDir();
 var _sdot=_ax.v[0]*_vd[0]+_ax.v[1]*_vd[1],
     _edot=_ax.u[0]*_vd[0]+_ax.u[1]*_vd[1];
 var _south=_sdot>0,_east=_edot>0;
 if(detail===2&&grow>0.55&&viewMode!=="top"){
  /* v6.11: windows on the faces the viewer can see;
     a face edge-on to the viewer gets none, instead of
     a dotted line of squashed windows along its edge */
  if(_sdot>0.12)windowsOn(D0,C0,h*z,rows,cols,s);
  else if(_sdot<-0.12)windowsOn(f.A0,B0,h*z,rows,cols,s);
  if(_edot>0.12)windowsOn(C0,B0,h*z,rows,2,s>>5);
  else if(_edot<-0.12)windowsOn(f.A0,D0,h*z,rows,2,s>>5);
 }
 if(detail<2&&viewMode!=="top"&&cityEnv().night>0.04&&grow>0.55){
  /* far night view: a few lit windows with spill so the
     town reads inhabited from pulled back */
  var _nn=cityEnv().night;
  var _fp=_south?[D0,C0]:[f.A0,B0];
  for(var _wi=0;_wi<3;_wi++){
   if(((s>>(_wi*5+2))&3)===3)continue;
   var _u=0.22+0.28*_wi+((s>>_wi)%10)/90;
   var _v=0.30+0.24*((s>>(_wi*3+1))%3);
   var _px=_fp[0][0]+(_fp[1][0]-_fp[0][0])*_u;
   var _py=_fp[0][1]+(_fp[1][1]-_fp[0][1])*_u-h*z*_v;
   var _hs=Math.max(3,TW()*0.16);
   var _hg=ctx.createRadialGradient(_px,_py,0,_px,_py,_hs);
   _hg.addColorStop(0,"rgba(255,214,140,"+
    (0.5*_nn).toFixed(3)+")");
   _hg.addColorStop(1,"rgba(255,190,100,0)");
   ctx.fillStyle=_hg;ctx.beginPath();
   ctx.arc(_px,_py,_hs,0,7);ctx.fill();
   ctx.fillStyle="#ffe9b0";
   var _ws=Math.max(1.4,2.4*z);
   ctx.fillRect(_px-_ws/2,_py-_ws/2,_ws,_ws*1.25);
  }
 }
 if(detail>=1&&b.kind==="R"&&b.level<=2&&!b.special&&viewMode!=="top"){
  // gable roof
  var rp1=localPt(x+0.5,y+0.5,-0.37,0,b.rot||0),
      rp2=localPt(x+0.5,y+0.5,0.37,0,b.rot||0);
  var ridge1=proj(rp1[0],rp1[1],bz+h+9*grow),ridge2=proj(rp2[0],rp2[1],bz+h+9*grow);
  if(_south)poly([f.D,f.C,ridge2,ridge1],shade(pal[2],0.82));
  else poly([f.B,f.A,ridge1,ridge2],shade(pal[2],0.82));
  if(_east)poly([f.B,f.C,ridge2],shade(pal[2],1.05));
  else poly([f.A,f.D,ridge1],shade(pal[2],1.05));
 }
 if(detail>=1&&b.special==="danchi"&&viewMode!=="top"){
  // balconies on the south face, floor by floor
  ctx.strokeStyle="rgba(60,60,60,.55)";ctx.lineWidth=Math.max(1,1.6*z);
  var _b0=_south?D0:f.A0,_b1=_south?C0:B0;
  for(var r=1;r<5;r++){
   var v=r/5;
   ctx.beginPath();
   ctx.moveTo(_b0[0],_b0[1]-h*z*v);ctx.lineTo(_b1[0],_b1[1]-h*z*v);ctx.stroke();}
 }
 if(detail===2&&b.kind==="C"&&grow>0.7&&viewMode!=="top"){
  // awning + sign board on south face
  var _sy=_south?1:-1;
  var awp=[[-0.42,0.55*_sy],[0.42,0.55*_sy],[0.42,0.38*_sy],[-0.42,0.38*_sy]].map(function(q){
    return localPt(x+0.5,y+0.5,q[0],q[1],b.rot||0);});
  var aw1=proj(awp[0][0],awp[0][1],bz+13*grow),aw2=proj(awp[1][0],awp[1][1],bz+13*grow),
      aw3=proj(awp[2][0],awp[2][1],bz+17*grow),aw4=proj(awp[3][0],awp[3][1],bz+17*grow);
  poly([aw1,aw2,aw3,aw4],{izakaya:"#8a2e2e",conveni:"#2e6fd8",matsuya:"#e8b81c",
    hidakaya:"#c0392b",bamiyan:"#e88aa0",shinroku:"#4a3a2a",mosh:"#2a6a6a"}[b.special]||"#3a6a4a");
 }
 if(detail===2&&b.kind==="I"&&grow>0.7&&viewMode!=="top"){
  var chp=localPt(x+0.5,y+0.5,0.25,-0.45,b.rot||0);
  var ch=boxRot(chp[0],chp[1],0.18,0.18,b.rot||0,h+18*grow,
    ["#7a6a5a","#9a8a76","#5a4f42"],bz);
  ctx.fillStyle="rgba(230,230,230,.75)";
  var t=performance.now()/900;
  for(var i=0;i<3;i++){ctx.beginPath();
   ctx.arc(ch.A[0]+Math.sin(t+i)*4*z,ch.A[1]-(6+i*8)*z,(3+i*2)*z,0,7);ctx.fill();}
 }
 if(detail>=1&&grow<1&&viewMode!=="top"){
  // construction scaffold
  ctx.strokeStyle="#c8a24a";ctx.lineWidth=Math.max(1,1.5*z);
  [f.D,f.C,f.B].forEach(function(p){
   ctx.beginPath();ctx.moveTo(p[0],p[1]+h*z);ctx.lineTo(p[0],p[1]-8*z);ctx.stroke();});
  var cp=proj(x+0.5,y+0.5,bz+h+16*grow);
  ctx.beginPath();ctx.moveTo(cp[0]-16*z,cp[1]);ctx.lineTo(cp[0]+16*z,cp[1]);ctx.stroke();
 }
 if(b.special&&cam.zoom>0.38){
  var label={station:"湾岸駅東口",danchi:"湾岸マンション",izakaya:"さつま本店",
   conveni:"ローソン",bank:"湾岸銀行",temple:"港の寺",matsuya:"松屋・松のや",
   hidakaya:"日高屋",bamiyan:"バーミヤン",shinroku:"新六",mosh:"MOSH＆TACOS",
   kirin:"湾岸倉庫群",nishitoride:"西湾岸駅",echigoya:"月島もんじゃ"}[b.special];
  if(b.special==="station")label=b.name;
  var show=(b.special!=="station"&&b.special!=="danchi"&&b.special!=="kirin")||
   (b.special==="station"&&/(東口|西口)$/.test(b.name))||
   (b.special==="kirin"&&x===44&&y===4);
  if(label&&show)drawLabel(x+0.5,y+0.5,bz+h+14,label);
 }
}
function drawDolphin(x,y){
 var bz=elevAt(x+0.5,y+0.5),p=proj(x+0.5,y+0.5,bz),z=cam.zoom;
 if(viewMode==="top"){
  ctx.fillStyle="#d8a83c";ctx.beginPath();ctx.arc(p[0],p[1],7*z,0,7);ctx.fill();
  if(cam.zoom>0.38)drawLabel(x+0.5,y+0.5,bz+52,"シュプリンゲン");return;
 }
 ctx.fillStyle="#2a2a30";ctx.beginPath();
 ctx.ellipse(p[0],p[1]-4*z,15*z,7*z,0,0,7);ctx.fill();
 ctx.strokeStyle="#444";ctx.lineWidth=3*z;
 ctx.beginPath();ctx.moveTo(p[0],p[1]-6*z);ctx.lineTo(p[0],p[1]-22*z);ctx.stroke();
 // two gold dolphins leaping
 [[-7,-30,-0.7],[7,-36,0.7]].forEach(function(o){
  ctx.save();ctx.translate(p[0]+o[0]*z,p[1]+o[1]*z);ctx.rotate(o[2]);
  ctx.fillStyle="#d8a83c";ctx.beginPath();
  ctx.ellipse(0,0,13*z,4.5*z,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(-12*z,0);ctx.lineTo(-18*z,-6*z);
  ctx.lineTo(-17*z,4*z);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-3*z);ctx.lineTo(4*z,-9*z);
  ctx.lineTo(6*z,-2*z);ctx.closePath();ctx.fill();
  ctx.restore();});
 if(cam.zoom>0.72)drawLabel(x+0.5,y+0.5,bz+52,"シュプリンゲン");
}
function drawLabel(x,y,z,text){
 if(!labelsOn)return;
 // Labels are collected and drawn last, on their own layer: the city canvas
 // is rendered at 0.62x for chunky pixels, which crushed 13px label text to
 // ~8 backing pixels and made names unreadable (Shoma 2026-12-14 20:37).
 // The label layer is device-resolution (v5.93), so small
 // DotGothic16 stays readable. Drawing last also stops buildings in
 // front from clipping the name plates.
 var p=proj(x,y,z);
 /* off-screen names must not clamp to the edge and
    pretend to label whatever is there */
 if(p[0]<-30||p[1]<-20||p[0]>viewW+30||p[1]>viewH+20)
  return;
 pendingLabels.push({x:p[0],y:p[1],text:text});
}
function drawCompass(){
 // 方位記号（左下）: 平面では北=上。立体では北=右上、東=右下、南=左下、西=左上。
 // Grid axes: +x=east -> screen right-down, -y=north -> screen right-up.
 var cx=46,cy=viewH-46;
 if(viewW<150||viewH<150)return;
 // v5.28 (Shoma): arrows and N/E/W/S only -- no black box.
 // A soft shadow keeps them readable over the terrain.
 lctx.shadowColor="rgba(0,0,0,.85)";lctx.shadowBlur=3;
 /* v6.11: compass arrows come from the projection itself,
    so they turn with the map in both views */
 var _cc=proj(MAP_CX,MAP_CY,0),_cl=viewMode==="top"?26:29;
 var dirs=[["N",0,-1,"#e05545"],["E",1,0,"#f2ead8"],
           ["S",0,1,"#f2ead8"],["W",-1,0,"#f2ead8"]].map(function(d){
  var q=proj(MAP_CX+d[1],MAP_CY+d[2],0);
  var vx=q[0]-_cc[0],vy=q[1]-_cc[1],vl=Math.hypot(vx,vy)||1;
  return [d[0],vx/vl*_cl,vy/vl*_cl,d[3]];
 });
 lctx.font="16px DotGothic16,sans-serif";
 lctx.textAlign="center";lctx.textBaseline="middle";
 dirs.forEach(function(d){
  var px=cx+d[1],py=cy+d[2];
  // arrow shaft from centre toward the symbol
  lctx.strokeStyle=d[3];lctx.lineWidth=d[0]==="N"?2.5:1.5;
  lctx.beginPath();lctx.moveTo(cx,cy);
  lctx.lineTo(cx+d[1]*0.62,cy+d[2]*0.62);lctx.stroke();
  // arrow head
  var ang=Math.atan2(d[2],d[1]);
  lctx.fillStyle=d[3];lctx.beginPath();
  lctx.moveTo(cx+d[1]*0.78,cy+d[2]*0.78);
  lctx.lineTo(cx+d[1]*0.78-Math.cos(ang-0.45)*7,cy+d[2]*0.78-Math.sin(ang-0.45)*7);
  lctx.lineTo(cx+d[1]*0.78-Math.cos(ang+0.45)*7,cy+d[2]*0.78-Math.sin(ang+0.45)*7);
  lctx.closePath();lctx.fill();
  lctx.fillText(d[0],px,py);
 });
 lctx.shadowBlur=0;
}
function drawLabels(){
 lctx.clearRect(0,0,viewW,viewH);
 if(!interior)drawCompass();
 if(!pendingLabels.length){gzDrawFlash();return;}
 /* v5.92 (Shoma 14:30): the reverse of v5.91. Labels are
    NOT stuck to the world at world size: the more you
    zoom in, the SMALLER the text gets on screen (and so
    far smaller relative to the town); zooming out makes
    it larger so names stay findable. Inverse square-root
    of zoom around 14px at the reference zoom 0.52,
    clamped 9..17px so neither end takes over. */
 var fs=Math.max(9,Math.min(17,14*Math.sqrt(0.52/cam.zoom)));
 lctx.font=fs.toFixed(1)+"px DotGothic16,sans-serif";
 lctx.textAlign="center";lctx.textBaseline="middle";
 pendingLabels.forEach(function(L){
  var w=Math.ceil(lctx.measureText(L.text).width)+fs*0.7,
      h=fs+5;
  var x=Math.round(Math.max(2,Math.min(viewW-w-2,L.x-w/2)));
  var y=Math.round(Math.max(2,Math.min(viewH-h-2,L.y-h/2)));
  lctx.fillStyle="rgba(16,20,28,.82)";
  lctx.fillRect(x,y,w,h);
  lctx.fillStyle="#f2ead8";
  lctx.fillText(L.text,x+w/2,y+h/2+0.5);
 });
 gzDrawFlash(); /* v5.94: blast flash over town + labels */
}
function terrainSides(x,y,e){
 // Exposed faces where this tile stands above its neighbour:
 // this is what makes the slopes read as real relief, not
 // flat colour. v6.11: all four sides, drawn only where
 // they face the viewer, so turning the map shows the
 // other side of every slope.
 var vd=viewerDir();
 var sides=[
  [[0,1],elevAt(x+0.5,y+1.5),[x,y+1],[x+1,y+1],"#5d7f45","#8a7a5e"],
  [[1,0],elevAt(x+1.5,y+0.5),[x+1,y],[x+1,y+1],"#54763e","#7d6e54"],
  [[0,-1],elevAt(x+0.5,y-0.5),[x,y],[x+1,y],"#5d7f45","#8a7a5e"],
  [[-1,0],elevAt(x-0.5,y+0.5),[x,y],[x,y+1],"#54763e","#7d6e54"]];
 sides.forEach(function(sd){
  var ne=sd[1];
  if(e-ne<=0.7)return;
  var dot=sd[0][0]*vd[0]+sd[0][1]*vd[1];
  if(dot<=0.02)return;
  var steep=e-ne>7;
  poly([proj(sd[2][0],sd[2][1],e),proj(sd[3][0],sd[3][1],e),
        proj(sd[3][0],sd[3][1],ne),proj(sd[2][0],sd[2][1],ne)],
   shade(steep?sd[5]:sd[4],0.72+0.4*dot));
  if(steep){ // retaining-wall courses on steep faces
   ctx.strokeStyle="rgba(70,60,45,.6)";ctx.lineWidth=1;
   for(var i=1;i<4;i++){var zz=ne+(e-ne)*i/4;
    var q1=proj(sd[2][0],sd[2][1],zz),q2=proj(sd[3][0],sd[3][1],zz);
    ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();}
  }
 });
}
/* v5.99 (Shoma 2026-12-15 15:01): an explosion leaves a
   burnt wasteland, not clean grass under the rubble.
   Scorch is visual only, like gzHit: saved town data is
   never touched. It stays while a kaiju is present, then
   fades as the town stands back up. */
function gzHash01(n){
 var x=Math.sin(n*127.1+311.7)*43758.5453;
 return x-Math.floor(x);
}
var mixCache={},mixCacheN=0;
function mixHex(a,b,t){
 t=Math.max(0,Math.min(1,t));
 var key=a+"|"+b+"|"+Math.round(t*50);
 var hit=mixCache[key];if(hit)return hit;
 function rgb(h){
  if(h.charAt(0)==="#"){var n=parseInt(h.slice(1),16);
   return [(n>>16)&255,(n>>8)&255,n&255];}
  var m=h.match(/\d+/g);return [+m[0],+m[1],+m[2]];
 }
 var A=rgb(a),B=rgb(b);
 var out="rgb("+Math.round(A[0]+(B[0]-A[0])*t)+","+
  Math.round(A[1]+(B[1]-A[1])*t)+","+
  Math.round(A[2]+(B[2]-A[2])*t)+")";
 if(mixCacheN>4000){mixCache={};mixCacheN=0;}
 mixCache[key]=out;mixCacheN++;
 return out;
}
function gzScorchAt(x,y){return gzScorch[x+","+y]||null;}
function gzScorchStrength(x,y){
 var sc=gzScorchAt(x,y);return sc?sc.s:0;
}
function gzScorchAdd(x,y,radius,power,big){
 var R=radius+(big?1.15:0.42);
 var x0=Math.max(0,Math.floor(x-R-1)),x1=Math.min(W-1,Math.ceil(x+R+1));
 var y0=Math.max(0,Math.floor(y-R-1)),y1=Math.min(H-1,Math.ceil(y+R+1));
 for(var yy=y0;yy<=y1;yy++)for(var xx=x0;xx<=x1;xx++){
  var a=tile(xx,yy);if(!a||a.t==="water")continue;
  var d=Math.hypot(xx+0.5-x,yy+0.5-y);
  if(d>R+0.35)continue;
  var fall=Math.pow(Math.max(0,1-d/(R+0.35)),big?0.46:0.58);
  var s=Math.min(1,fall*(big?1.18:1.02)*
   Math.min(1.15,0.72+power*0.22));
  if(s<0.035)continue;
  var key=xx+","+yy,old=gzScorch[key];
  if(old){old.s=Math.max(old.s,s);old.age=0;}
  else gzScorch[key]={s:s,age:0,seed:xx*73856093^yy*19349663};
 }
 var keys=Object.keys(gzScorch);
 if(keys.length>1450){
  keys.sort(function(a,b){return gzScorch[a].s-gzScorch[b].s;});
  for(var i=0;i<keys.length-1300;i++)delete gzScorch[keys[i]];
 }
}
function drawCharredTree(x,y,scale,strength){
 var p=proj(x+0.5,y+0.5,elevAt(x+0.5,y+0.5));
 var s=(scale||1)*cam.zoom;
 var seed=x*31+y*57;
 ctx.save();
 ctx.strokeStyle="rgba(24,18,14,"+(0.72+0.28*strength)+")";
 ctx.lineCap="round";
 if(viewMode==="top"){
  ctx.lineWidth=Math.max(1.2,2.4*s);
  for(var i=0;i<7;i++){
   var ang=gzHash01(seed+i)*6.283;
   var len=(7+gzHash01(seed+i+20)*8)*s;
   ctx.beginPath();ctx.moveTo(p[0],p[1]);
   ctx.lineTo(p[0]+Math.cos(ang)*len,p[1]+Math.sin(ang)*len);
   ctx.stroke();
  }
  ctx.fillStyle="#17120f";ctx.beginPath();
  ctx.arc(p[0],p[1],3.2*s,0,7);ctx.fill();
 }else{
  ctx.lineWidth=Math.max(1.4,3*s);
  ctx.beginPath();ctx.moveTo(p[0],p[1]);
  ctx.lineTo(p[0]+(gzHash01(seed)-0.5)*4*s,p[1]-17*s);ctx.stroke();
  ctx.lineWidth=Math.max(1,1.7*s);
  for(var j=0;j<6;j++){
   var side=j%2?1:-1;
   var by=p[1]-(9+j*2.2)*s;
   ctx.beginPath();ctx.moveTo(p[0],by);
   ctx.lineTo(p[0]+side*(6+gzHash01(seed+j+40)*7)*s,
              by-(4+gzHash01(seed+j+60)*6)*s);
   ctx.stroke();
  }
 }
 ctx.restore();
}
function drawScorchDetail(x,y,e,sc){
 if(!sc||sc.s<0.04)return;
 var s=sc.s,seed=sc.seed;
 var now=performance.now()/1000;
 /* ash and cinder patches: broken grain, never a clean disc */
 for(var i=0;i<5;i++){
  var u=0.08+gzHash01(seed+i*3)*0.84;
  var v=0.08+gzHash01(seed+i*3+1)*0.84;
  var p=proj(x+u,y+v,e+1.25);
  var r=Math.max(1.6,TW()*(0.07+gzHash01(seed+i*3+2)*0.11));
  var dark=gzHash01(seed+i+90)<0.68;
  ctx.fillStyle=dark?
   "rgba(8,6,5,"+(0.20+0.58*s).toFixed(3)+")":
   "rgba(154,138,116,"+(0.10+0.30*s).toFixed(3)+")";
  ctx.beginPath();
  for(var k=0;k<6;k++){
   var ang=k/6*6.283+gzHash01(seed+i*7+k)*0.7;
   var rr=r*(0.55+gzHash01(seed+i*11+k)*0.75);
   var px=p[0]+Math.cos(ang)*rr;
   var py=p[1]+Math.sin(ang)*rr*(viewMode==="top"?1:0.55);
   if(k===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.closePath();ctx.fill();
 }
 /* cracks through the burnt surface */
 ctx.strokeStyle="rgba(5,4,3,"+(0.25+0.55*s).toFixed(3)+")";
 ctx.lineWidth=Math.max(0.7,TW()*0.018);
 for(var c=0;c<3;c++){
  var cx=0.18+gzHash01(seed+c+130)*0.64;
  var cy=0.18+gzHash01(seed+c+140)*0.64;
  ctx.beginPath();
  for(var q=0;q<4;q++){
   var pp=proj(x+cx+(gzHash01(seed+c*9+q)-0.5)*0.34,
               y+cy+(gzHash01(seed+c*9+q+30)-0.5)*0.34,e+1.35);
   if(q===0)ctx.moveTo(pp[0],pp[1]);else ctx.lineTo(pp[0],pp[1]);
  }
  ctx.stroke();
 }
}
function drawStationScorch(){
 /* soot over the rotary/bus/taxi detail itself, so the
    station front does not stay pristine inside the blast */
 Object.keys(gzScorch).forEach(function(key){
  var xy=key.split(","),x=+xy[0],y=+xy[1];
  if(x<23||x>35||y<19||y>33)return;
  var a=tile(x,y);if(!a||a.b)return;
  if(a.t!=="road"&&a.t!=="plaza"&&a.t!=="track"&&a.t!=="park")return;
  var sc=gzScorch[key],e=elevAt(x+0.5,y+0.5);
  poly(diamond(x,y,e+2.2,0.03),
   "rgba(10,8,6,"+(0.34*sc.s).toFixed(3)+")");
  drawScorchDetail(x,y,e+1.2,sc);
 });
}
function depthKey(x,y){
 /* back-to-front in the rotated frame: screen-down order */
 var dx=x-MAP_CX,dy=y-MAP_CY;
 if(cam.rot){var c=Math.cos(cam.rot),s2=Math.sin(cam.rot);
  var rx=dx*c-dy*s2,ry=dx*s2+dy*c;dx=rx;dy=ry;}
 return viewMode==="top"?dy:dx+dy;
}
/* v5.99 (Shoma 2026-12-15 15:15): where he has walked is
   far worse than a toppled house. Homes are pulverised,
   trampled flat, and left as rubble mounds along his
   path. Visual only; saved town data is never touched. */
function gzRubbleStrength(x,y){
 var r=gzRubble[x+","+y];return r?r.s:0;
}
function gzTrampleAdd(x,y,radius,strength){
 var x0=Math.max(0,Math.floor(x-radius-1)),x1=Math.min(W-1,Math.ceil(x+radius+1));
 var y0=Math.max(0,Math.floor(y-radius-1)),y1=Math.min(H-1,Math.ceil(y+radius+1));
 for(var yy=y0;yy<=y1;yy++)for(var xx=x0;xx<=x1;xx++){
  var a=tile(xx,yy);if(!a||a.t==="water")continue;
  var d=Math.hypot(xx+0.5-x,yy+0.5-y);
  if(d>radius+0.35)continue;
  var s=Math.min(1,strength*Math.pow(Math.max(0,1-d/(radius+0.35)),radius>4?0.42:0.5));
  if(s<0.05)continue;
  var key=xx+","+yy,old=gzRubble[key];
  if(old){old.s=Math.max(old.s,s);old.age=0;}
  else gzRubble[key]={s:s,age:0,seed:xx*2654435761^yy*40503};
  /* trampled ground is also darkened like burnt earth */
  var sc=gzScorch[key];
  if(sc){sc.s=Math.max(sc.s,s*0.72);sc.age=0;}
  else gzScorch[key]={s:s*0.72,age:0,seed:xx*73856093^yy*19349663};
 }
 var keys=Object.keys(gzRubble);
 if(keys.length>1450){
  keys.sort(function(a,b){return gzRubble[a].s-gzRubble[b].s;});
  for(var i=0;i<keys.length-1300;i++)delete gzRubble[keys[i]];
 }
}
function gzCrushAt(x,y,radius){
 gzTrampleAdd(x,y,radius+0.25,1);
 var hitNew=false;
 var cx=Math.round(x),cy=Math.round(y);
 for(var yy=cy-2;yy<=cy+2;yy++)for(var xx=cx-2;xx<=cx+2;xx++){
  var a=tile(xx,yy);if(!a||!a.b)continue;
  if(Math.hypot(xx+0.5-x,yy+0.5-y)>radius)continue;
  var key=xx+","+yy;
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2;
  if(gzAddHit(xx,yy,a,px,py,{crush:true,source:"crush",power:1}))
   hitNew=true;
 }
 if(hitNew){
  gz.shake=Math.min(2.1,gz.shake+0.8*gzScreenVol(x,y));
  gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(x,y),0.82+rnd()*0.14);
 }
}
function drawRubbleGround(x,y,e){
 var r=gzRubble[x+","+y];
 if(!r||r.s<0.08)return;
 var seed=r.seed;
 var cols=["#7d7a72","#655c4e","#94876f","#57504a","#8a6a52"];
 var n=Math.round(3+r.s*6);
 for(var i=0;i<n;i++){
  var u=0.12+gzHash01(seed+i*3)*0.76;
  var v=0.12+gzHash01(seed+i*3+1)*0.76;
  boxRot(x+u,y+v,0.16+gzHash01(seed+i*5)*0.30,
   0.13+gzHash01(seed+i*7)*0.22,
   gzHash01(seed+i*11)*180-90,
   2.5+gzHash01(seed+i*13)*7*r.s,
   [cols[i%5],cols[(i+1)%5],cols[(i+2)%5]],e+0.8);
 }
 /* broken beams sticking out of the mound */
 ctx.strokeStyle="rgba(52,38,26,"+(0.55+0.4*r.s).toFixed(3)+")";
 ctx.lineCap="round";
 for(var j=0;j<3;j++){
  var bx=x+0.25+gzHash01(seed+j+50)*0.5;
  var by=y+0.25+gzHash01(seed+j+60)*0.5;
  var p1=proj(bx,by,e+3),p2=proj(bx+(gzHash01(seed+j+70)-0.5)*0.55,
   by+(gzHash01(seed+j+80)-0.5)*0.55,e+10+gzHash01(seed+j+90)*14*r.s);
  ctx.lineWidth=Math.max(1,TW()*0.035);
  ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke();
 }
}

/* v6.61 (Shoma 23:34): the sea is not tiles. It was
   drawn per tile and read as a grid of shapes, so the
   bay is now one continuous surface: a depth gradient
   clipped to the coast line, broad swell bands that
   travel shoreward and breathe in and out (the push
   and pull of the water), broken crest flecks placed
   by a continuous field -- never on tile boundaries --
   glitter, whitecaps and rain rings. The foam line at
   the coast advances and retreats with the swell. */
function drawSeaSurface(w,h){
 var envS=cityEnv(),tS=performance.now()/1000;
 var windS=(typeof skyWind!=="undefined"&&skyWind.speed!=null)
  ?Math.min(1,skyWind.speed/11):0.32;
 var rough=0.35+0.65*Math.max(windS,envS.rain*0.9);
 function foamRGB(a){
  var r=232+23*envS.twilight-58*envS.night,
      g=244+4*envS.twilight-34*envS.night,
      b=248-58*envS.twilight-6*envS.night;
  return "rgba("+Math.round(r)+","+Math.round(g)+","+
   Math.round(b)+","+Math.max(0,Math.min(1,a)).toFixed(3)+")";
 }
 ctx.save();
 ctx.beginPath();
 for(var x=0;x<=W;x+=2){
  var q=proj(x,coastY(Math.min(W-1,x))-0.05,-6);
  if(x===0)ctx.moveTo(q[0],q[1]);else ctx.lineTo(q[0],q[1]);
 }
 var c1=proj(W,H+6,-6),c2=proj(0,H+6,-6);
 ctx.lineTo(c1[0],c1[1]);ctx.lineTo(c2[0],c2[1]);
 ctx.closePath();ctx.clip();
 /* depth body: shallow at the coast, deep offshore,
    coloured by the hour */
 var top=proj(W/2,coastY(W/2),-6),bot=proj(W/2,H,-6);
 var grad=ctx.createLinearGradient(0,Math.min(top[1],bot[1]),
  0,Math.max(top[1],bot[1])+1);
 var shallow=shade(mixHex("#2e7aa8","#3a5a86",envS.twilight*0.45),1);
 var deep=shade(mixHex("#14456f","#22364e",envS.twilight*0.5),1);
 if(envS.cloud>0.05){shallow=mixHex(shallow,"#46657c",envS.cloud*0.35);
  deep=mixHex(deep,"#33485c",envS.cloud*0.35);}
 grad.addColorStop(0,shallow);grad.addColorStop(0.45,
  shade(mixHex("#1f6396","#2c4a6e",envS.twilight*0.45),1));
 grad.addColorStop(1,deep);
 ctx.fillStyle=grad;ctx.fillRect(-w,-h,w*3,h*3);
 /* broad swell: soft bands of light and shade rolling
    shoreward, spacing and phase breathing slowly --
    the sea's own yuragi, push and pull */
 var breathe=0.5+0.5*Math.sin(tS*0.45);
 for(var band=0;band<9;band++){
  var ph=((band/9)+tS*(0.028+0.02*rough))%1;
  var off=1+ph*26;
  var alpha=0.10*Math.sin(Math.PI*ph)*(0.6+0.4*breathe);
  if(alpha<0.008)continue;
  ctx.lineCap="round";
  for(var pass=0;pass<3;pass++){
   ctx.strokeStyle=pass===1
    ?"rgba(190,228,246,"+(alpha*(0.5+0.5*envS.daylight)).toFixed(3)+")"
    :"rgba(6,34,60,"+(alpha*0.8).toFixed(3)+")";
   ctx.lineWidth=TW()*(pass===1?0.55:1.15)*(0.8+0.5*ph);
   ctx.beginPath();
   for(var bx=0;bx<=W;bx+=3){
    var by=coastY(Math.min(W-1,bx))+off
      +Math.sin(bx*0.11+tS*0.5+band*1.7)*0.9
      +Math.sin(bx*0.031-tS*0.23)*1.6;
    var bp=proj(bx,by,-5.6);
    if(bx===0)ctx.moveTo(bp[0],bp[1]);else ctx.lineTo(bp[0],bp[1]);
   }
   ctx.stroke();
  }
 }
 /* crest flecks from a continuous field: positions are
    jittered world points, brightness follows the wave
    phase passing under them, so crests appear, break
    and dissolve instead of repeating per tile */
 var z=cam.zoom;
 if(z>=0.16){
  var step=z>0.5?1.15:2.3;
  ctx.lineCap="round";
  for(var fy=0;fy<30;fy+=step){
   for(var fx=0;fx<W;fx+=step){
    var jx=fx+(gzHash01(fx*12.9+fy*78.2)-0.5)*step*1.7;
    var jy=coastY(Math.max(0,Math.min(W-1,Math.floor(jx))))+fy
      +(gzHash01(fx*3.7+fy*41.3)-0.5)*step*1.7;
    if(jy>=H)continue;
    var depthK=Math.min(1,fy/12);
    var wave=Math.sin(jy*1.55-tS*(1.15+0.7*rough)
      +Math.sin(jx*0.14+tS*0.4)*1.3
      +gzHash01(fx*7.1+fy*13.7)*2.2);
    var crestK=Math.max(0,wave-0.45)/0.55;
    var hh=gzHash01(fx*91.7+fy*17.3+Math.floor(tS*0.8)*3.1);
    if(crestK<0.06||hh<0.30)continue;
    var p0=proj(jx,jy,-5.5);
    if(p0[0]<-40||p0[0]>w+40||p0[1]<-40||p0[1]>h+40)continue;
    var len=TW()*(0.16+0.30*hh)*(1-depthK*0.35);
    var ang=0.32+0.25*Math.sin(jx*0.09+fy);
    var dx2=Math.cos(ang)*len,dy2=Math.sin(ang)*len*0.42;
    var steep=1-depthK*0.62;
    ctx.strokeStyle=foamRGB((0.10+0.34*crestK)*steep
      *(0.55+0.45*rough)*(1-envS.cloud*0.3)*(0.4+0.6*hh));
    ctx.lineWidth=Math.max(0.7,TW()*0.030*(0.7+0.7*crestK));
    ctx.beginPath();
    ctx.moveTo(p0[0]-dx2,p0[1]-dy2);
    ctx.quadraticCurveTo(p0[0],p0[1]-TW()*0.02*crestK,
     p0[0]+dx2,p0[1]+dy2);
    ctx.stroke();
    /* dark trough fleck just behind the crest */
    if(hh>0.62){
     ctx.strokeStyle="rgba(6,34,60,"+(0.13*crestK).toFixed(3)+")";
     ctx.beginPath();
     ctx.moveTo(p0[0]-dx2*0.8,p0[1]+TW()*0.07);
     ctx.lineTo(p0[0]+dx2*0.8,p0[1]+TW()*0.07+dy2*0.5);
     ctx.stroke();
    }
   }
  }
 }
 /* glitter and whitecaps, same continuous field */
 var glit=Math.max(envS.daylight*(1-envS.cloud*0.8),
   envS.night*0.55)*(1-envS.fog*0.85);
 if(z>=0.24&&(glit>0.06||rough>0.55)){
  ctx.lineCap="round";
  for(var gi=0;gi<260;gi++){
   var gx=gzHash01(gi*17.31+Math.floor(tS*1.7)*7.7)*W;
   var gy=coastY(Math.max(0,Math.min(W-1,Math.floor(gx))))
     +Math.pow(gzHash01(gi*29.7+Math.floor(tS*1.7)*3.3),1.4)*26;
   if(gy>=H)continue;
   var gp=proj(gx,gy,-5.5);
   if(gp[0]<-20||gp[0]>w+20||gp[1]<-20||gp[1]>h+20)continue;
   var warm=envS.twilight>0.25;
   if(rough>0.55&&gi%3===0)
    ctx.strokeStyle=foamRGB(0.30*rough);
   else
    ctx.strokeStyle=warm
     ?"rgba(255,196,140,"+(0.42*glit).toFixed(3)+")"
     :"rgba(255,250,225,"+(0.40*glit).toFixed(3)+")";
   ctx.lineWidth=Math.max(0.7,TW()*0.022);
   ctx.beginPath();ctx.moveTo(gp[0]-TW()*0.05,gp[1]);
   ctx.lineTo(gp[0]+TW()*0.055,gp[1]-TW()*0.01);ctx.stroke();
  }
 }
 /* rain rings scattered on the surface */
 if(envS.rain>0.03&&z>=0.24){
  ctx.lineCap="round";
  for(var ri=0;ri<90;ri++){
   var rx=gzHash01(ri*23.9+Math.floor(tS*2.2)*11.1)*W;
   var ry=coastY(Math.max(0,Math.min(W-1,Math.floor(rx))))
     +gzHash01(ri*37.3+Math.floor(tS*2.2)*5.9)*24;
   if(ry>=H)continue;
   var rp=proj(rx,ry,-5.5);
   if(rp[0]<-20||rp[0]>w+20||rp[1]<-20||rp[1]>h+20)continue;
   var ph2=(tS*0.9+gzHash01(ri*7.7))%1;
   var rr=TW()*(0.03+0.15*ph2);
   ctx.strokeStyle=foamRGB(envS.rain*0.42*(1-ph2));
   ctx.lineWidth=Math.max(0.6,TW()*0.016);
   ctx.beginPath();
   ctx.ellipse(rp[0],rp[1],rr,rr*(viewMode==="top"?0.9:0.42),
    0,gzHash01(ri*3.1)*3,gzHash01(ri*3.1)*3+3.6);
   ctx.stroke();
  }
 }
 /* the foam line at the coast: pushed up the shore,
    then pulled back, on the swell's own period */
 var push=0.5+0.5*Math.sin(tS*0.62+Math.sin(tS*0.21)*1.4);
 ctx.lineCap="round";
 for(var fx2=0;fx2<W;fx2+=0.8){
  var local=push+0.22*Math.sin(fx2*0.16-tS*0.9);
  var fy2=coastY(Math.min(W-1,Math.floor(fx2)))-0.12-local*0.55
    +(gzHash01(Math.floor(fx2*2)*13.7)-0.5)*0.22;
  var fp=proj(fx2,fy2,-4.6);
  if(fp[0]<-30||fp[0]>w+30||fp[1]<-30||fp[1]>h+30)continue;
  var fh=gzHash01(Math.floor(fx2*2)*29.3+Math.floor(tS*1.3)*7.1);
  if(fh<0.25)continue;
  ctx.strokeStyle=foamRGB(0.20+0.38*local*fh);
  ctx.lineWidth=Math.max(0.8,TW()*0.035*(0.6+local));
  ctx.beginPath();ctx.moveTo(fp[0]-TW()*0.16,fp[1]+TW()*0.03);
  ctx.quadraticCurveTo(fp[0],fp[1]-TW()*0.03,
   fp[0]+TW()*0.17,fp[1]+TW()*0.02);ctx.stroke();
 }
 ctx.restore();
}
function drawTile(x,y){
 var a=tile(x,y),z=cam.zoom,e=elevAt(x+0.5,y+0.5);
 var checker=(x+y)%2===0;
 var sc=gzScorchAt(x,y),burn=sc?sc.s:0;
 if(a.t==="sea")return; /* continuous surface pass */
 if(a.t==="shore"||a.t==="water"){
  /* v6.61 (Shoma 23:26): water as water -- swell and
     trough travelling shoreward, broken crests, foam
     lace washing up the sand and draining back, rain
     rings, sun/moon glitter. No straight ruled lines,
     no clean ellipses, no uniform grain over it all:
     every mark belongs to the surface it sits on and
     breaks up the way foam and light on water do.
     Time of day and weather come through cityEnv():
     twilight warms the foam, night cools and dims it,
     cloud flattens the glitter, rain roughens the
     surface and rings it, wind raises whitecaps. */
  var envS=cityEnv(),tS=performance.now()/1000;
  var windS=(typeof skyWind!=="undefined"&&skyWind.speed!=null)
   ?Math.min(1,skyWind.speed/11):0.32;
  var rough=0.35+0.65*Math.max(windS,envS.rain*0.9);
  function foamRGB(a){
   var r=232+23*envS.twilight-58*envS.night,
       g=244+4*envS.twilight-34*envS.night,
       b=248-58*envS.twilight-6*envS.night;
   return "rgba("+Math.round(r)+","+Math.round(g)+","+
    Math.round(b)+","+Math.max(0,Math.min(1,a)).toFixed(3)+")";
  }
  function clipTile(){
   var d=diamond(x,y,e);
   ctx.beginPath();ctx.moveTo(d[0][0],d[0][1]);
   for(var ci=1;ci<4;ci++)ctx.lineTo(d[ci][0],d[ci][1]);
   ctx.closePath();ctx.clip();
  }
  /* one broken, sagging crest segment across part of
     the tile; gaps and alpha come from the seed */
  function crest(yy,seed,alpha,width,dark){
   ctx.lineCap="round";
   var segs=5;
   for(var si=0;si<segs;si++){
    var h1=gzHash01(seed+si*7.13);
    if(h1<0.38)continue;
    var u0=si/segs+0.03*h1,u1=(si+1)/segs-0.04*gzHash01(seed+si*3.7);
    var sag=(gzHash01(seed+si*5.3)-0.5)*0.075;
    var q0=proj(x+u0,yy+sag,e+0.25),
        q1=proj(x+(u0+u1)/2,yy-sag*1.4,e+0.25),
        q2=proj(x+u1,yy+sag*0.6,e+0.25);
    ctx.strokeStyle=dark
     ?"rgba(8,34,58,"+(alpha*(0.5+0.5*h1)).toFixed(3)+")"
     :foamRGB(alpha*(0.45+0.55*h1));
    ctx.lineWidth=Math.max(0.7,width*z*(0.7+0.6*h1));
    ctx.beginPath();ctx.moveTo(q0[0],q0[1]);
    ctx.quadraticCurveTo(q1[0],q1[1],q2[0],q2[1]);ctx.stroke();
   }
  }
  function rainRings(n,seed){
   if(envS.rain<=0.03||z<0.30)return;
   ctx.lineCap="round";
   for(var ri=0;ri<n;ri++){
    var ph2=(tS*(0.55+0.35*gzHash01(seed+ri*9.1))+
      gzHash01(seed+ri*4.3))%1;
    var cx2=x+0.14+0.72*gzHash01(seed+ri*6.7),
        cy2=y+0.16+0.68*gzHash01(seed+ri*8.9);
    var cp=proj(cx2,cy2,e+0.3);
    var rr=TW()*(0.035+0.16*ph2);
    var al=envS.rain*0.5*(1-ph2)*(0.45+0.55*envS.daylight);
    for(var ai=0;ai<7;ai++){
     if(gzHash01(seed+ri*31+ai*3.3)<0.35)continue;
     var a0=ai/7*6.283+gzHash01(seed+ai)*0.3;
     ctx.strokeStyle=foamRGB(al);
     ctx.lineWidth=Math.max(0.7,1.15*z);
     ctx.beginPath();
     ctx.ellipse(cp[0],cp[1],rr*(0.9+0.25*gzHash01(seed+ai*7)),
      rr*(viewMode==="top"?0.9:0.42),0,a0,a0+0.55);ctx.stroke();
    }
   }
  }
  if(a.t==="shore"){
   poly(diamond(x,y,e),shade("#c9b183",1.0),"rgba(0,0,0,.10)");
   ctx.save();clipTile();
   /* damp sand patches and a wet band at the waterline */
   for(var spi=0;spi<4;spi++){
    var sp3=proj(x+0.16+0.68*gzHash01(x*91+y*57+spi*13),
      y+0.18+0.62*gzHash01(x*47+y*83+spi*17),e+0.2);
    ctx.fillStyle=spi%2?"rgba(122,96,58,0.10)":"rgba(255,244,214,0.10)";
    ctx.beginPath();
    ctx.ellipse(sp3[0],sp3[1],TW()*(0.16+0.14*gzHash01(spi+x)),
     TW()*0.07,0.4,0,7);ctx.fill();
   }
   var wet=diamond(x,y+0.55,e+0.15);
   ctx.fillStyle="rgba(96,78,52,"+(0.16+0.10*envS.rain).toFixed(3)+")";
   ctx.beginPath();ctx.moveTo(wet[3][0],wet[3][1]);
   ctx.lineTo(wet[2][0],wet[2][1]);ctx.lineTo(wet[1][0],wet[1][1]);
   ctx.lineTo(wet[0][0],wet[0][1]);ctx.closePath();ctx.fill();
   /* the wash: a sheet of water runs up the sand,
      pauses, and drains back, leaving foam lace.
      Phase is shared along the coast with a slow
      along-shore drift, so neighbouring tiles wash
      together instead of flickering independently. */
   var washPh=(tS*0.16+x*0.045)%1;
   var wash=washPh<0.42?smooth01(washPh/0.42)
     :1-smooth01((washPh-0.42)/0.58);
   var front=0.99-wash*(0.34+0.22*rough);
   var filmA=0.16+0.22*wash;
   ctx.fillStyle="rgba(70,150,190,"+filmA.toFixed(3)+")";
   ctx.beginPath();
   for(var fi2=0;fi2<=8;fi2++){
    var fu=fi2/8;
    var fy2=front+Math.sin(fu*9.4+x*1.7+tS*1.3)*0.028
      +(gzHash01(x*131+fi2*7)-0.5)*0.03;
    var fp2=proj(x+fu,y+fy2,e+0.3);
    if(fi2===0)ctx.moveTo(fp2[0],fp2[1]);else ctx.lineTo(fp2[0],fp2[1]);
   }
   var fb1=proj(x+1.05,y+1.08,e+0.3),fb2=proj(x-0.05,y+1.08,e+0.3);
   ctx.lineTo(fb1[0],fb1[1]);ctx.lineTo(fb2[0],fb2[1]);
   ctx.closePath();ctx.fill();
   crest(y+front,x*17.3+Math.floor(tS*0.16+x*0.045)*101,
    0.55+0.35*wash,2.6,false);
   crest(y+front+0.13,x*23.9+7,0.30+0.25*wash,1.8,false);
   crest(y+0.97,x*29.1+13,0.42,2.2,false);
   /* foam lace left behind as the wash drains */
   if(washPh>0.42&&z>=0.30){
    for(var li=0;li<7;li++){
     var lh=gzHash01(x*211+li*19+Math.floor(tS*0.16+x*0.045)*57);
     if(lh<0.35)continue;
     var lp2=proj(x+0.08+0.84*lh,
       y+front+0.05+0.30*gzHash01(x*71+li*23),e+0.3);
     ctx.fillStyle=foamRGB(0.30*(1-wash));
     ctx.beginPath();
     ctx.ellipse(lp2[0],lp2[1],TW()*(0.05+0.08*lh),TW()*0.028,
      lh*2,0,7);ctx.fill();
    }
   }
   rainRings(3,x*37+y*11);
   ctx.restore();
   return;
  }
  var isSeaTile=a.t==="sea";
  var depth=isSeaTile?Math.min(1,(y-coastY(x))/10):0.45;
  /* swell: broad light and shade bands travelling
     shoreward (toward -y) under the crests */
  var swell=Math.sin((y*0.85-tS*(0.55+0.5*rough)+x*0.16)*2.4);
  var baseCol=depth<0.22?"#2e7aa8":depth<0.55?"#1f6396":"#174e7d";
  if(!isSeaTile)baseCol="#2e6a9e";
  if(envS.twilight>0.05)baseCol=mixHex(baseCol,"#3a5a86",envS.twilight*0.45);
  if(envS.cloud>0.05)baseCol=mixHex(baseCol,"#46657c",envS.cloud*0.35);
  poly(diamond(x,y,e),shade(baseCol,0.94+0.10*swell));
  if(z<0.16)return;
  ctx.save();clipTile();
  /* moving patches of deeper / lighter water */
  for(var pi2=0;pi2<3;pi2++){
   var drift=((tS*0.018*(1+pi2*0.4)+gzHash01(x*13+y*29+pi2*7))%1.4)-0.2;
   var pp2=proj(x+drift,y+0.2+0.3*pi2,e+0.15);
   ctx.fillStyle=pi2%2
    ?"rgba(190,228,246,"+(0.05+0.05*envS.daylight).toFixed(3)+")"
    :"rgba(6,38,66,0.07)";
   ctx.beginPath();
   ctx.ellipse(pp2[0],pp2[1],TW()*0.42,TW()*0.16,0.25,0,7);ctx.fill();
  }
  /* crests travelling shoreward; near the coast they
     steepen and break into foam, offshore they are
     longer, lower and farther apart */
  var rows=isSeaTile?3:2;
  for(var wi=0;wi<rows;wi++){
   var cyc=(tS*(0.10+0.10*rough)-y*0.16+x*0.018+wi/rows)%1;
   if(cyc<0)cyc+=1;
   var wy=y+1.06-cyc*1.18;
   var steep=isSeaTile?(1-depth*0.75):0.5;
   var cAlpha=(0.10+0.30*Math.sin(Math.PI*cyc))*steep
     *(0.55+0.45*rough)*(1-envS.cloud*0.35);
   crest(wy+0.055,x*41+wi*131+Math.floor(y*0.16-tS*0.1)*7,
    cAlpha*0.55,2.0,true);
   crest(wy,x*43+wi*137+Math.floor(y*0.16-tS*0.1)*7,
    cAlpha,1.7+1.1*steep,false);
   if(isSeaTile&&depth<0.30&&cyc>0.55)
    crest(wy-0.09,x*53+wi*149,0.34*(cyc-0.55)*steep,2.4,false);
  }
  /* whitecaps when the wind or rain roughens it */
  if(z>=0.34&&rough>0.55){
   var caps=Math.round((rough-0.5)*7);
   for(var ci2=0;ci2<caps;ci2++){
    var ch2=gzHash01(x*307+y*101+ci2*29+Math.floor(tS*1.4)*13);
    if(ch2<0.4)continue;
    var cp3=proj(x+0.1+0.8*gzHash01(x*17+ci2*41),
      y+0.12+0.76*gzHash01(y*19+ci2*43),e+0.3);
    ctx.strokeStyle=foamRGB(0.34*rough*ch2);
    ctx.lineWidth=Math.max(0.8,1.5*z);
    ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(cp3[0]-TW()*0.07,cp3[1]);
    ctx.quadraticCurveTo(cp3[0],cp3[1]-TW()*0.035,
     cp3[0]+TW()*0.08,cp3[1]+TW()*0.012);ctx.stroke();
   }
  }
  /* glitter: short broken strokes, sun by day, moon
     by night, killed by cloud and fog */
  var glit=Math.max(envS.daylight*(1-envS.cloud*0.8),
    envS.night*0.55)*(1-envS.fog*0.85);
  if(z>=0.28&&glit>0.06){
   for(var gi=0;gi<3;gi++){
    var gh=gzHash01(x*733+y*389+gi*97+Math.floor(tS*2.6)*31);
    if(gh<0.55)continue;
    var gp2=proj(x+0.12+0.76*gzHash01(x*59+gi*61),
      y+0.14+0.72*gzHash01(y*67+gi*71),e+0.3);
    var warm=envS.twilight>0.25;
    ctx.strokeStyle=warm
     ?"rgba(255,196,140,"+(0.5*glit*gh).toFixed(3)+")"
     :"rgba(255,250,225,"+(0.45*glit*gh).toFixed(3)+")";
    ctx.lineWidth=Math.max(0.8,1.5*z);ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(gp2[0]-TW()*0.055, gp2[1]);
    ctx.lineTo(gp2[0]+TW()*0.06,gp2[1]-TW()*0.012);ctx.stroke();
   }
  }
  rainRings(isSeaTile?5:4,x*43+y*17);
  ctx.restore();
  return;
 }
 if(viewMode!=="top"&&!(cam.zoom<0.34&&a.b))terrainSides(x,y,e);
 if(a.t==="levee"){
  poly(diamond(x,y,e),
   mixHex(mixHex("#93bd72","#4a2c17",Math.min(1,burn*1.2)),
          "#100d0b",Math.max(0,burn-0.35)/0.65*0.92),
   "rgba(0,0,0,.13)");
  ctx.strokeStyle=mixHex("#cbb98f","#171310",burn);
  ctx.lineWidth=5*z;
  var q1=proj(x,y+0.5,e+0.4),q2=proj(x+1,y+0.5,e+0.4);
  ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();
  drawScorchDetail(x,y,e,sc);
  return;
 }
 var ground=checker?"#6f9a52":"#67904c";
 if(a.t==="park")ground=checker?"#7fae5e":"#76a356";
 if(a.t==="slope")ground=checker?"#84a862":"#7a9c58";
 if(burn>0){
  ground=mixHex(mixHex(ground,"#4a2c17",Math.min(1,burn*1.18)),
                "#0f0c0a",Math.max(0,burn-0.32)/0.68*0.94);
 }
 // hill shading: higher ground reads lighter, valley floors deeper green
 var lf=0.82+Math.min(0.38,Math.max(0,e)/70);
 poly(diamond(x,y,e),shade(ground,lf),
  cam.zoom>=0.42?"rgba(0,0,0,.13)":null);
 /* v6.58: texture belongs to the material/place, not a
    uniform screen grain -- a few seeded patches per tile */
 if(cam.zoom>=0.42&&burn<0.5){
  var _h=((x*73856093)^(y*19349663))>>>0;
  for(var _pi=0;_pi<3;_pi++){
   var _px=x+0.18+((_h>>(_pi*5))%64)/100,
       _py=y+0.18+((_h>>(_pi*5+3))%64)/100;
   var _pp=proj(_px,_py,e+0.25);
   ctx.fillStyle=(a.t==="road"||a.t==="plaza")
    ?((_h>>_pi)&1?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)")
    :((_h>>_pi)&1?"rgba(255,255,220,0.06)":"rgba(20,60,20,0.08)");
   ctx.beginPath();ctx.ellipse(_pp[0],_pp[1],
    TW()*(0.10+((_h>>(_pi*4))%10)/90),TW()*0.055,0,0,7);ctx.fill();
  }
 }
 if(a.t==="slope"){
  // contour/step lines across the slope face direction (雁耕坂)
  ctx.strokeStyle="rgba(240,235,210,"+(0.5*(1-burn)).toFixed(3)+")";
  ctx.lineWidth=Math.max(1,1.6*z);
  for(var si=1;si<4;si++){
   var s1=proj(x+0.08,y+si/4,e+0.3),s2=proj(x+0.92,y+si/4,e+0.3);
   ctx.beginPath();ctx.moveTo(s1[0],s1[1]);ctx.lineTo(s2[0],s2[1]);ctx.stroke();}
 }
 if(a.zone&&!a.b&&burn<0.62){
  var zc={R:"rgba(63,174,74,",C:"rgba(58,111,216,",I:"rgba(232,195,60,"}[a.zone];
  var za={R:0.55,C:0.55,I:0.60}[a.zone]*(1-burn*1.25);
  poly(diamond(x,y,e+0.6,0.06),zc+Math.max(0,za).toFixed(3)+")",
   "rgba(255,255,255,"+(0.65*(1-burn)).toFixed(3)+")");
  var p=proj(x+0.5,y+0.5,e);
  ctx.fillStyle="rgba(255,255,255,"+(1-burn*1.2).toFixed(3)+")";
  ctx.font="bold "+Math.max(10,15*z)+"px sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(a.zone,p[0],p[1]);
 }
 if(a.t==="road"||a.t==="plaza"){
  poly(diamond(x,y,e+0.4,0.02),
   shade(mixHex("#8f9296","#191512",burn),1.0));
  poly(diamond(x,y,e+0.8,0.10),
   shade(mixHex(a.t==="plaza"?"#5a5e66":"#4c4f55",
    "#0c0a09",burn*0.96),1.0));
  if(burn<0.86&&cam.zoom>=0.38){
   var c=proj(x+0.5,y+0.5,e+1);
   ctx.strokeStyle="rgba(232,226,200,"+
    Math.max(0,0.92-burn*1.08).toFixed(3)+")";
   ctx.lineWidth=Math.max(1,2*z);
   ctx.setLineDash([5*z,5*z]);
   [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
    var n=tile(x+d[0],y+d[1]);
    if(n&&(n.t==="road"||n.t==="plaza")){
     var ne=elevAt(x+d[0]+0.5,y+d[1]+0.5);
     var q=proj(x+0.5+d[0]*0.5,y+0.5+d[1]*0.5,(e+ne)/2+1);
     ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}});
   ctx.setLineDash([]);
  }
 }
 if(a.t==="track"){
  poly(diamond(x,y,e+0.4,0.02),mixHex("#7d7668","#14100d",burn));
  var c2=proj(x+0.5,y+0.5,e+1);
  ctx.strokeStyle=mixHex("#3c3c40","#090807",burn);
  ctx.lineWidth=Math.max(1,2.4*z);
  var linked=cam.zoom<0.38;
  for(var ty2=-1;ty2<=1&&cam.zoom>=0.38;ty2++)
  for(var tx2=-1;tx2<=1;tx2++){
   if(!tx2&&!ty2)continue;
   var nn=tile(x+tx2,y+ty2);
   if(nn&&nn.t==="track"){linked=true;
    var qq=proj(x+0.5+tx2*0.5,y+0.5+ty2*0.5,e+1);
    ctx.beginPath();ctx.moveTo(c2[0],c2[1]);ctx.lineTo(qq[0],qq[1]);ctx.stroke();}}
  if(!linked){ctx.beginPath();ctx.arc(c2[0],c2[1],2*z,0,7);
   ctx.fillStyle=mixHex("#3c3c40","#090807",burn);ctx.fill();}
 }
 if(a.t==="park"){
  ctx.strokeStyle=mixHex("#cbb98f","#171310",burn);ctx.lineWidth=4*z;
  var r1=proj(x+0.1,y+0.5,e+0.3),r2=proj(x+0.9,y+0.5,e+0.3);
  ctx.beginPath();ctx.moveTo(r1[0],r1[1]);ctx.lineTo(r2[0],r2[1]);ctx.stroke();
  if(!a.b){
   if(burn>0.36||gzRubbleStrength(x,y)>0.45)drawCharredTree(x,y,0.9,Math.max(burn,0.7));
   else drawTree(x,y,a.tree||1,0.9);
  }
 }
 if(z>=0.30){drawScorchDetail(x,y,e,sc);drawRubbleGround(x,y,e);}
 if(sel&&sel.x===x&&sel.y===y)
  poly(diamond(x,y,e+1.2,0.02),null,"#ffe95a");
}
/* 駅前細部 (v5.30, Shoma 2026-12-14 20:55「駅前もっと細かく作って」).
   Sub-tile detail inside the uncompressed 50m grid: the rotary loop and
   planted island, bus bays 1-4 with shelters/signs/destinations
   (1 光風台団地・関鉄竜ヶ崎駅 / 2 大利根交通・利根ニュータウン東 /
    3 井野団地循環・JAとりで総合医療センター / 4 ことバス),
   taxi rank on the north side, シュプリンゲン by bus bay 1, station canopy,
   clock, elevator tower, 東西連絡地下通路 entrance, 交番, crosswalks and
   tactile paving. Shop row east of the rotary is in baseMap. */
function drawStationFront(){
 if(cam.zoom<0.42)return;
 /* v5.32: detail coords are station-local; the whole frame is rotated
    +22 degrees around the rotary centre (28.3,28.0) so the rotary loop,
    bus bays, taxi rank and canopy run SSW-NNE parallel to the station,
    instead of due north-south. */
 projOX=DX+1.8;projOY=DY+2.1;
 projRot=22*Math.PI/180;projPivotX=28.3;projPivotY=28.0;
 try{drawStationFrontInner();}
 finally{projOX=0;projOY=0;projRot=0;}
}
function drawStationFrontInner(){
 var z=cam.zoom;
 function P(x,y,dz){return proj(x,y,elevAt(x,y)+(dz||0));}
 function line(a,b,color,w){
  ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,(w||2)*z);
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
 function ring(cx,cy,rx,ry,dz){
  var pts=[];
  for(var i=0;i<28;i++){var t=i/28*Math.PI*2;
   pts.push(P(cx+Math.cos(t)*rx,cy+Math.sin(t)*ry,dz));}
  return pts;}
 function text(x,y,dz,str,color,size){
  var p=P(x,y,dz);ctx.fillStyle=color||"#f2ead8";
  ctx.font=Math.max(8,(size||11)*z)+"px DotGothic16,sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(str,p[0],p[1]);}
 // rotary loop: asphalt ring around the planted island (elongated SSW-NNE)
 poly(ring(4.5,5.9,1.55,1.85,1.0),"#4c4f55");
 poly(ring(4.5,5.9,1.55,1.85,1.05),null,"#d8d2b8");
 poly(ring(4.5,5.9,0.92,1.18,1.5),"#7fae5e");
 poly(ring(4.5,5.9,0.92,1.18,1.55),null,"#e8e2c8");
 // island paving cross + benches + planters
 line(P(3.9,5.9,2),P(5.1,5.9,2),"#cbb98f",5);
 line(P(4.5,5.0,2),P(4.5,6.8,2),"#cbb98f",5);
 [[4.15,5.35],[4.85,5.35],[4.15,6.45],[4.85,6.45]].forEach(function(bp){
  boxIso(bp[0],bp[1],0.34,0.16,4,["#7a5a38","#8f6c44","#a87f52"],0.02,elevAt(bp[0],bp[1])+1.5);});
 [[4.5,5.15],[4.5,6.65]].forEach(function(tp){
  var p=P(tp[0],tp[1],2);
  ctx.fillStyle="#2e6b34";ctx.beginPath();ctx.arc(p[0],p[1]-12*z,9*z,0,7);ctx.fill();
  ctx.fillStyle="#57a05a";ctx.beginPath();ctx.arc(p[0]-5*z,p[1]-17*z,6*z,0,7);ctx.fill();});
 // crosswalks: station exit -> island, island -> east shops, north crossing
 function zebra(x1,y1,x2,y2){
  for(var i=0;i<5;i++){var u=i/5,v=(i+0.55)/5;
   var ax=x1+(x2-x1)*u,ay=y1+(y2-y1)*u,bx=x1+(x2-x1)*v,by=y1+(y2-y1)*v;
   var px=-(y2-y1),py=(x2-x1),pl=Math.hypot(px,py)||1;px/=pl;py/=pl;
   poly([P(ax+px*0.16,ay+py*0.16,1.3),P(bx+px*0.16,by+py*0.16,1.3),
         P(bx-px*0.16,by-py*0.16,1.3),P(ax-px*0.16,ay-py*0.16,1.3)],
        "rgba(245,245,240,.88)");}}
 zebra(2.95,6.55,3.75,6.35);
 zebra(5.35,6.9,6.85,7.25);
 zebra(4.5,3.95,4.5,4.75);
 // tactile paving (yellow dots) from the exit toward the bus bays
 ctx.fillStyle="#e8c33c";
 for(var ti=0;ti<14;ti++){
  var tx=3.05+ti*0.19,ty=6.72+Math.sin(ti*0.7)*0.05;
  var tp2=P(tx,ty,1.4);ctx.fillRect(tp2[0]-1.6*z,tp2[1]-1.6*z,3.2*z,3.2*z);}
 // taxi rank: north side of the rotary, queued taxis + sign
 text(4.45,4.18,7,"タクシーのりば","#f2ead8",10);
 [[3.55,"#222"],[4.15,"#e8e8e8"],[4.75,"#333"]].forEach(function(tc){
  boxIso(tc[0],4.28,0.46,0.26,8,
   [shade(tc[1],0.8),tc[1],shade(tc[1],1.1)],0.02,elevAt(tc[0],4.4)+1);
  var sp=P(tc[0]+0.23,4.41,12);
  ctx.fillStyle="#ffd98a";ctx.fillRect(sp[0]-3*z,sp[1]-3*z,6*z,4*z);});
 // bus bays 1-4 along the east curb, shelters + numbered signs
 var bays=[
  {n:"1",y:4.72,dest:"光風台・竜ヶ崎",bus:"#e8e2d2",stripe:"#2e7a4a"},
  {n:"2",y:5.52,dest:"利根ニュータウン",bus:"#f0ece2",stripe:"#c0392b"},
  {n:"3",y:6.32,dest:"井野団地・JAとりで",bus:"#e8e2d2",stripe:"#2e7a4a"},
  {n:"4",y:7.12,dest:"ことバス",bus:null,stripe:"#3a6fd8"}];
 bays.forEach(function(bay){
  // shelter roof + posts on the east pavement
  boxIso(5.78,bay.y-0.34,0.30,0.68,3,["#5a6a72","#6d7f88","#9fb4bc"],0.02,
   elevAt(5.9,bay.y)+15);
  [[5.84,bay.y-0.28],[5.84,bay.y+0.28],[6.02,bay.y-0.28],[6.02,bay.y+0.28]]
   .forEach(function(pp){line(P(pp[0],pp[1],1),P(pp[0],pp[1],15),"#444",1.6);});
  // numbered sign plate
  var sp=P(5.72,bay.y,20);
  ctx.fillStyle="#123a6a";ctx.fillRect(sp[0]-8*z,sp[1]-8*z,16*z,16*z);
  ctx.fillStyle="#fff";ctx.font="bold "+Math.max(9,13*z)+"px sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(bay.n,sp[0],sp[1]+0.5);
  if(bay.bus){
   // waiting bus, nose north, stripe + windows on the west face
   boxIso(5.18,bay.y-0.36,0.42,0.74,17,
    [shade(bay.bus,0.86),bay.bus,"#c8ccd0"],0.02,elevAt(5.4,bay.y)+1);
   line(P(5.20,bay.y-0.30,12),P(5.20,bay.y+0.30,12),bay.stripe,4);
   line(P(5.20,bay.y-0.30,16),P(5.20,bay.y+0.30,16),"#24384a",4);
  }
  if(cam.zoom>0.95)drawLabel(5.95,bay.y,elevAt(5.95,bay.y)+30,
   bay.n+"番 "+bay.dest);
 });
 // station canopy over the east exit + clock + elevator tower
 boxIso(2.78,6.02,0.55,0.96,3,["#4a5a66","#5d707c","#8fa4ae"],0.02,
  elevAt(3.0,6.5)+25);
 var cp=P(2.98,6.5,34);
 ctx.fillStyle="#f4f6f8";ctx.beginPath();ctx.arc(cp[0],cp[1],7*z,0,7);ctx.fill();
 ctx.strokeStyle="#333";ctx.lineWidth=Math.max(1,1.4*z);
 ctx.beginPath();ctx.arc(cp[0],cp[1],7*z,0,7);ctx.stroke();
 line(cp,[cp[0],cp[1]-5*z],"#333",1.4);line(cp,[cp[0]+4*z,cp[1]+1*z],"#333",1.4);
 boxIso(2.72,5.18,0.42,0.42,34,["#7fa8b8","#a8cfe0","#c8dde8"],0.03,
  elevAt(2.9,5.4));
 if(cam.zoom>0.95)drawLabel(2.9,5.35,elevAt(2.9,5.35)+48,"エレベーター");
 // 東西連絡地下通路 (gallery road) entrance, north of the exit
 boxIso(2.95,3.62,0.62,0.34,10,["#6a6255","#8a8072","#a89c88"],0.03,
  elevAt(3.25,3.8));
 if(cam.zoom>0.9)drawLabel(3.25,3.72,elevAt(3.25,3.72)+24,"東西連絡地下通路");
 // 交番 beside the passage
 boxIso(3.72,3.42,0.52,0.46,15,["#c8d4de","#e2ecf2","#3a5a7a"],0.04,
  elevAt(3.98,3.65));
 text(3.98,3.90,10,"交番","#123a6a",10);
 // lamp posts around the rotary
 [[3.35,4.5],[5.65,4.5],[3.35,7.3],[5.65,7.3]].forEach(function(lp){
  line(P(lp[0],lp[1],1),P(lp[0],lp[1],24),"#3c4046",2);
  var hp=P(lp[0],lp[1],25);
  ctx.fillStyle="#ffe9b0";ctx.beginPath();ctx.arc(hp[0],hp[1],3.4*z,0,7);ctx.fill();});
 // シュプリンゲン stands by bus bay 1: redraw above the rotary surface
 drawDolphin(3,6);
}
function pathPoint(pts,s){
 var acc=0;
 for(var i=0;i<pts.length-1;i++){
  var ax=pts[i][0],ay=pts[i][1],bx=pts[i+1][0],by=pts[i+1][1];
  var len=Math.hypot(bx-ax,by-ay);
  if(s<=acc+len){var u=len?(s-acc)/len:0;
   return [ax+(bx-ax)*u,ay+(by-ay)*u,Math.atan2(by-ay,bx-ax)];}
  acc+=len;
 }
 return null;
}
function pathLen(pts){var a=0;for(var i=0;i<pts.length-1;i++)
 a+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);return a;}
/* v5.99 (Shoma 2026-12-15 15:01/15:06): cars and the train
   are not calm traffic around a kaiju. They flee, brake,
   reverse, get crushed flat, or are blown tumbling through
   the air and land as smoking wrecks. Visual only. */
function kaijuThreats(){
 var out=[];
 if(typeof gz!=="undefined"&&(gz.mode==="walk"||gz.mode==="approach"))
  out.push(gz);
 if(typeof KAIJU!=="undefined")KAIJU.forEach(function(k){
  if(k.mode==="walk"||k.mode==="approach")out.push(k);
 });
 return out;
}
function nearestThreat(x,y,maxD){
 var best=null,bd=maxD||1e9;
 kaijuThreats().forEach(function(k){
  var d=Math.hypot(k.x-x,k.y-y);
  if(d<bd){bd=d;best=k;}
 });
 return best?{k:best,d:bd}:null;
}
function vehicleSmoke(x,y,z,scale,burn,seed){
 var now=performance.now()/1000;
 for(var i=0;i<5;i++){
  var ph=(now*0.34+seed+i/5)%1;
  var p=proj(x+Math.sin(seed*9+i)*0.08+ph*0.22,
             y+Math.cos(seed*7+i)*0.06,z+8+ph*30*scale);
  if(viewMode==="top")p[1]-=ph*18*scale*cam.zoom;
  var r=TW()*scale*(0.055+ph*0.13);
  gzSmokeBlob(p[0],p[1],r,r*(viewMode==="top"?0.9:0.72),
   seed*100+i*17,0.34*(1-ph),"38,34,30",0);
 }
 if(burn>0){
  var bp=proj(x,y,z+5);
  if(viewMode==="top")bp[1]-=5*cam.zoom;
  gzFlameTongues(bp[0],bp[1],TW()*0.16*scale,TW()*0.30*scale,
   seed*77,Math.min(1,burn/2),7);
 }
}
function carSpawn(){
 var moving=cars.filter(function(c){return c.state==="drive";}).length;
 if(moving>=14||cars.length>=24)return;
 var roads=[];
 tiles.forEach(function(a,i){if(a.t==="road")roads.push(i);});
 if(!roads.length)return;
 for(var attempt=0;attempt<28;attempt++){
  var ri=roads[Math.floor(rnd()*roads.length)];
  var x=ri%W+0.5,y=Math.floor(ri/W)+0.5;
  if(nearestThreat(x,y,7.5))continue;
  if(gzScorchStrength(Math.floor(x),Math.floor(y))>0.45)continue;
  var blocked=false;
  cars.forEach(function(c){
   if(Math.hypot(c.x-x,c.y-y)<0.85)blocked=true;
  });
  if(blocked)continue;
  var dirs=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){
   var n=tile(Math.floor(x)+d[0],Math.floor(y)+d[1]);
   return n&&(n.t==="road"||n.t==="plaza");
  });
  var dir=dirs.length?dirs[Math.floor(rnd()*dirs.length)]:[0,0];
  cars.push({x:x,y:y,tx:x+dir[0],ty:y+dir[1],dx:dir[0],dy:dir[1],
   color:["#c0392b","#2e6fd8","#e8e8e8","#333","#e8a33c"]
    [Math.floor(rnd()*5)],
   speed:1.45+rnd()*0.95,state:"drive",z:0,vx:0,vy:0,vz:0,
   ang:Math.atan2(dir[1],dir[0]),rot:0,vr:0,tilt:0,flip:false,
   panic:0,fleeX:x,fleeY:y,burn:0,wreckAge:0,wreckKind:"",
   blastCd:0,turnCd:0,seed:rnd()*100});
  return;
 }
}
function carChoose(car){
 var cx=Math.floor(car.x),cy=Math.floor(car.y),opts=[];
 var threat=nearestThreat(car.x,car.y,8);
 [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(dd){
  var reverse=(car.dx||car.dy)&&dd[0]===-car.dx&&dd[1]===-car.dy;
  if(reverse&&car.panic<=0)return;
  var nx=cx+dd[0],ny=cy+dd[1],n=tile(nx,ny);
  if(!n||(n.t!=="road"&&n.t!=="plaza"))return;
  var score=rnd()*0.22;
  if(dd[0]===car.dx&&dd[1]===car.dy)score+=car.panic>0?0.08:0.55;
  if(reverse)score-=0.18;
  score-=gzScorchStrength(nx,ny)*(car.panic>0?3.2:1.5);
  cars.forEach(function(o){
   if(o!==car&&o.state==="wreck"&&
      Math.floor(o.x)===nx&&Math.floor(o.y)===ny)score-=4;
  });
  if(threat){
   var nd=Math.hypot(nx+0.5-threat.k.x,ny+0.5-threat.k.y);
   score+=nd*(car.panic>0?1.35:0.28);
   if(nd<2.2)score-=5;
  }
  opts.push({dd:dd,score:score});
 });
 if(!opts.length)return false;
 opts.sort(function(a,b){return b.score-a.score;});
 var pick=opts[0].dd;
 car.dx=pick[0];car.dy=pick[1];
 car.tx=cx+pick[0]+0.5;car.ty=cy+pick[1]+0.5;
 car.ang=Math.atan2(car.dy,car.dx);
 return true;
}
function vehicleLand(v,isTrain){
 v.state="wreck";v.wreckKind="blown";v.wreckAge=0;
 v.z=0;v.vx=0;v.vy=0;v.vz=0;
 v.flip=rnd()<(isTrain?0.35:0.48);
 v.tilt=(rnd()-0.5)*(isTrain?0.42:0.55);
 v.burn=Math.max(v.burn,4+rnd()*6);
 gzSpawnDust(v.x,v.y,isTrain?13:7,true);
 gzSpawnDebris(v.x,v.y,isTrain?12:6,isTrain?4.2:3.2,isTrain?38:30);
 if(typeof gz!=="undefined")
  gz.shake=Math.min(2.0,gz.shake+(isTrain?0.65:0.38)*
   gzScreenVol(v.x,v.y));
 gzPlayBuf(gzAudio.crashBuf,(isTrain?1.0:0.82)*gzScreenVol(v.x,v.y),
  (isTrain?0.62:0.82)+rnd()*0.14);
}
function updateVehicleAir(v,dt,isTrain){
 v.x+=v.vx*dt;v.y+=v.vy*dt;v.z+=v.vz*dt;
 v.vz-=78*dt;v.rot+=v.vr*dt;
 v.vx*=Math.exp(-0.16*dt);v.vy*=Math.exp(-0.16*dt);
 if(Math.hypot(v.vx,v.vy)>0.2)v.ang=Math.atan2(v.vy,v.vx);
 if(v.z<=0&&v.vz<0)vehicleLand(v,isTrain);
}
function updateCars(dt){
 if(rnd()<dt*1.7)carSpawn();
 var threats=kaijuThreats();
 for(var i=cars.length-1;i>=0;i--){
  var car=cars[i];
  car.blastCd=Math.max(0,car.blastCd-dt);
  car.turnCd=Math.max(0,car.turnCd-dt);
  car.burn=Math.max(0,car.burn-dt);
  if(car.state==="air"){
   updateVehicleAir(car,dt,false);
   if(car.x<-4||car.x>W+4||car.y<-4||car.y>H+4)cars.splice(i,1);
   continue;
  }
  if(car.state==="wreck"){
   car.wreckAge+=dt;
   var clearAfter=threats.length?78:22+(car.seed%19);
   if(car.wreckAge>clearAfter)cars.splice(i,1);
   continue;
  }
  var threat=nearestThreat(car.x,car.y,7.2);
  if(threat){
   car.panic=Math.max(car.panic,threat.d<3.4?3.4:2.2);
   car.fleeX=threat.k.x;car.fleeY=threat.k.y;
   var grounded=threat.k.kind!=="ghidorah"&&
    (threat.k.zOff||0)<=0.12;
   if(grounded&&threat.d<0.78){
    vehicleCrush(threat.k.x,threat.k.y,0.92,threat.k.kind);
    continue;
   }
   var toTx=car.tx-car.x,toTy=car.ty-car.y;
   var tl=Math.hypot(toTx,toTy)||1;
   var toward=((threat.k.x-car.x)*toTx+
               (threat.k.y-car.y)*toTy)/(tl*(threat.d||1));
   if(threat.d<3.5&&toward>0.22&&car.turnCd<=0&&
      (car.dx||car.dy)){
    car.dx*=-1;car.dy*=-1;
    car.tx=Math.floor(car.x+car.dx*0.72)+0.5;
    car.ty=Math.floor(car.y+car.dy*0.72)+0.5;
    car.ang=Math.atan2(car.dy,car.dx);
    car.turnCd=2.4;car.panic=3.6;
   }
  }
  car.panic=Math.max(0,car.panic-dt);
  var dx=car.tx-car.x,dy=car.ty-car.y,d=Math.hypot(dx,dy);
  if(d<0.06){
   car.x=car.tx;car.y=car.ty;
   if(!carChoose(car)){cars.splice(i,1);continue;}
  }else{
   var mult=car.panic>0?2.25:1;
   if(threat&&threat.d<3)mult=2.65;
   var step=Math.min(d,car.speed*mult*dt);
   car.x+=dx/d*step;car.y+=dy/d*step;
   car.ang=Math.atan2(dy,dx);
  }
 }
}
function drawCar(car){
 var baseZ=elevAt(car.x,car.y)+0.8+(car.z||0);
 var centre=proj(car.x,car.y,baseZ+5);
 if(viewMode==="top")centre[1]-=(car.z||0)*cam.zoom;
 ctx.save();
 if(car.state==="air"){
  ctx.translate(centre[0],centre[1]);ctx.rotate(car.rot);
  ctx.scale(1,0.38+0.62*Math.abs(Math.cos(car.rot*1.65)));
  ctx.translate(-centre[0],-centre[1]);
 }else if(car.state==="wreck"){
  ctx.translate(centre[0],centre[1]);ctx.rotate(car.tilt);
  if(car.flip)ctx.scale(1,-0.72);
  ctx.translate(-centre[0],-centre[1]);
 }
 var wreck=car.state==="wreck";
 var body=wreck?mixHex(car.color,"#17120f",0.78):car.color;
 var rot=car.ang*180/Math.PI;
 var h=wreck&&car.wreckKind==="crushed"?3.1:8.5;
 boxRot(car.x,car.y,0.47,0.27,rot,h,
  [shade(body,0.72),shade(body,0.92),shade(body,1.14)],baseZ);
 var hx=Math.cos(car.ang),hy=Math.sin(car.ang);
 var cabin=wreck?"#100d0b":"#24384a";
 boxRot(car.x-hx*0.035,car.y-hy*0.035,0.24,0.225,rot,
  wreck&&car.wreckKind==="crushed"?4.0:13,
  [shade(cabin,0.8),cabin,shade(body,1.05)],baseZ);
 if(car.panic>0&&car.state==="drive"){
  var bp=proj(car.x-hx*0.25,car.y-hy*0.25,baseZ+6);
  ctx.fillStyle="rgba(255,42,30,.95)";
  ctx.fillRect(bp[0]-2,bp[1]-2,4,4);
 }
 ctx.restore();
 if(wreck&&(car.burn>0||car.wreckAge<38))
  vehicleSmoke(car.x,car.y,elevAt(car.x,car.y)+2,0.85,
   car.burn,car.seed);
}
function drawCars(dt){
 updateCars(dt||0.016);
 cars.slice().sort(function(a,b){
  return depthKey(a.x,a.y)-depthKey(b.x,b.y);
 }).forEach(drawCar);
}
/* ---------- train: same physics, heavier ---------- */
var trainCars=[],trainS=-6,trainWait=2,trainSpeed=0;
function trainReset(){
 trainCars.length=0;
 for(var i=0;i<3;i++){
  trainCars.push({x:-99,y:-99,ang:0,state:"drive",z:0,
   vx:0,vy:0,vz:0,rot:0,vr:0,tilt:0,flip:false,burn:0,
   wreckAge:0,wreckKind:"",blastCd:0,seed:rnd()*100,index:i});
 }
 trainS=-6;trainSpeed=5.2;
}
function updateTrain(dt){
 if(!trainCars.length){
  trainWait-=dt;
  if(trainWait<=0)trainReset();
  return;
 }
 var lead=trainCars[0];
 var leadPt=pathPoint(JOBAN,trainS);
 var desired=6.2;
 if(leadPt&&lead.state==="drive"){
  var threat=nearestThreat(leadPt[0],leadPt[1],7.5);
  if(threat){
   var hx=Math.cos(leadPt[2]),hy=Math.sin(leadPt[2]);
   var ahead=(threat.k.x-leadPt[0])*hx+(threat.k.y-leadPt[1])*hy;
   if(ahead>0&&threat.d<5.2)desired=threat.d<2.7?-2.1:0.7;
   else if(threat.d<7.5)desired=9.4;
  }
 }
 trainCars.forEach(function(tc){
  if(tc.state!=="drive"&&tc.x>-90){
   var aheadPt=pathPoint(JOBAN,trainS+1.4);
   if(aheadPt&&Math.hypot(tc.x-aheadPt[0],tc.y-aheadPt[1])<2.4)
    desired=Math.min(desired,0);
  }
 });
 var accel=desired<trainSpeed?6.5:3.2;
 trainSpeed+=Math.max(-accel*dt,Math.min(accel*dt,desired-trainSpeed));
 trainS+=trainSpeed*dt;
 var threats=kaijuThreats();
 for(var i=trainCars.length-1;i>=0;i--){
  var tc=trainCars[i];
  tc.blastCd=Math.max(0,tc.blastCd-dt);
  tc.burn=Math.max(0,tc.burn-dt);
  if(tc.state==="held")continue;
  if(tc.state==="air"){updateVehicleAir(tc,dt,true);continue;}
  if(tc.state==="wreck"){
   tc.wreckAge+=dt;
   if(tc.wreckAge>(threats.length?85:30+(tc.seed%20)))
    trainCars.splice(i,1);
   continue;
  }
  var pt=pathPoint(JOBAN,trainS-tc.index*3.05);
  if(!pt){tc.x=-99;tc.y=-99;continue;}
  tc.x=pt[0];tc.y=pt[1];tc.ang=pt[2];
  var threat2=nearestThreat(tc.x,tc.y,1.05);
  if(threat2&&threat2.k.kind!=="ghidorah"&&
     (threat2.k.zOff||0)<=0.12){
   vehicleCrush(threat2.k.x,threat2.k.y,1.18,threat2.k.kind);
   continue;
  }
  for(var j=0;j<trainCars.length;j++){
   var o=trainCars[j];
   if(o!==tc&&o.state==="wreck"&&o.x>-90&&
      Math.hypot(o.x-tc.x,o.y-tc.y)<1.25&&Math.abs(trainSpeed)>2.4){
    tc.state="wreck";tc.wreckKind="derailed";tc.wreckAge=0;
    tc.tilt=(rnd()-0.5)*0.5;tc.burn=5+rnd()*5;
    gzSpawnDust(tc.x,tc.y,12,true);
    gzSpawnDebris(tc.x,tc.y,10,4,36);
    gzPlayBuf(gzAudio.crashBuf,gzScreenVol(tc.x,tc.y),0.64);
    trainSpeed=0;
    break;
   }
  }
 }
 if(trainS>pathLen(JOBAN)+9||trainS<-11){
  trainCars.length=0;trainWait=7+rnd()*8;trainS=-6;trainSpeed=0;
 }
}

/* v6.61 (Shoma 23:33): ships on the bay -- a container
   ship, a ferry, fishing boats and a tug crossing the
   water with bow wave and wake, rolling and pitching
   on the swell. They sheer away from Godzilla; caught
   by the beam or a blast they burn and sink. */
var ships=[];
function shipSpawn(force){
 var kinds=["cargo","ferry","fishing","fishing","tug","cargo"];
 var kind=kinds[Math.floor(rnd()*kinds.length)];
 var dir=rnd()<0.5?1:-1;
 var x=dir>0?-6:W+6;
 var y=coastY(Math.max(0,Math.min(W-1,Math.floor(x<0?4:W-5))))
   +4+rnd()*13;
 if(force){x=20+rnd()*(W-40);
  y=coastY(Math.floor(x))+4+rnd()*13;}
 ships.push({kind:kind,x:x,y:Math.min(H-3,y),dir:dir,
  speed:kind==="cargo"?0.55:kind==="ferry"?1.15:0.85,
  seed:rnd()*100,state:"sail",sink:0,burn:0,turn:0});
}
function updateShips(dt){
 if(ships.length<5&&rnd()<dt*0.12)shipSpawn(ships.length<3);
 for(var i=ships.length-1;i>=0;i--){
  var sh=ships[i];
  if(sh.state==="sink"){
   sh.sink+=dt*0.05;sh.burn=Math.max(0,sh.burn-dt);
   if(sh.sink>1.4)ships.splice(i,1);
   continue;
  }
  var vx=sh.dir*sh.speed,vy=Math.sin(performance.now()/9000+sh.seed)*0.08;
  if(typeof gz!=="undefined"&&gz.mode!=="absent"&&gz.mode!=="omen"){
   var gd=Math.hypot(gz.x-sh.x,gz.y-sh.y);
   if(gd<11){vx+=(sh.x-gz.x)/Math.max(1,gd)*1.1;
    vy+=(sh.y-gz.y)/Math.max(1,gd)*0.7;}
  }
  sh.x+=vx*dt;sh.y+=vy*dt;
  var cy=coastY(Math.max(0,Math.min(W-1,Math.floor(sh.x))));
  if(sh.y<cy+2.2)sh.y=cy+2.2;
  if(sh.y>H-2)sh.y=H-2;
  sh.ang=Math.atan2(vy,vx);
  if(sh.x<-12||sh.x>W+12)ships.splice(i,1);
 }
}
function shipHit(x,y,radius,power){
 ships.forEach(function(sh){
  if(sh.state!=="sail")return;
  if(Math.hypot(sh.x-x,sh.y-y)<radius+1.6){
   sh.state="sink";sh.burn=6+rnd()*6;
   gzFire.push({kind:"splash",x:sh.x,y:sh.y,z:-4,
    vx:0,vy:0,vz:0,life:0,max:2.6,seed:rnd(),
    strength:0.8,scale:0.8});
   gzFire.push({kind:"ripple",x:sh.x,y:sh.y,z:-4,
    vx:0,vy:0,vz:0,life:0,max:6,seed:rnd(),
    strength:0.9,scale:3.4});
   msg="船が沈んでいく";updateStatus();
  }
 });
}
function drawShip(sh){
 var tS=performance.now()/1000;
 var envS=cityEnv();
 var roll=Math.sin(tS*0.62+sh.seed)*0.05
   +(sh.state==="sink"?sh.sink*0.55:0);
 var bobZ=Math.sin(tS*0.8+sh.seed*2)*1.6-sh.sink*26;
 var pitch=Math.sin(tS*0.5+sh.seed)*0.03;
 var L=sh.kind==="cargo"?7.6:sh.kind==="ferry"?5.0:
       sh.kind==="tug"?2.7:3.3;
 var Wd=L*0.24;
 var rot=(sh.ang||0)*180/Math.PI;
 var baseZ=-2.5+bobZ;
 /* wake: broken foam V and churned water astern */
 if(sh.state==="sail"){
  ctx.lineCap="round";
  var hx=Math.cos(sh.ang||0),hy=Math.sin(sh.ang||0);
  for(var wi=0;wi<26;wi++){
   var back=wi/26*L*2.6;
   var spread=0.25+back*0.30;
   for(var sd=-1;sd<=1;sd+=2){
    if(gzNoise(sh.seed+wi*7.1+sd*3)<0.35)continue;
    var wx=sh.x-hx*(L/2+back)-hy*sd*spread
      +(gzNoise(sh.seed+wi*3.3)-0.5)*0.3;
    var wy=sh.y-hy*(L/2+back)+hx*sd*spread
      +(gzNoise(sh.seed+wi*5.9)-0.5)*0.3;
    var wp=proj(wx,wy,-5.4);
    var fade=(1-wi/26)*0.5;
    ctx.strokeStyle="rgba(232,246,250,"+
     (fade*(0.35+0.65*envS.daylight)).toFixed(3)+")";
    ctx.lineWidth=Math.max(0.7,TW()*0.028);
    ctx.beginPath();ctx.moveTo(wp[0]-TW()*0.07,wp[1]);
    ctx.lineTo(wp[0]+TW()*0.08,wp[1]-TW()*0.01);ctx.stroke();
   }
  }
  /* bow wave */
  var bp=proj(sh.x+hx*L/2,sh.y+hy*L/2,-5.4);
  ctx.strokeStyle="rgba(235,247,250,"+
   (0.55*(0.35+0.65*envS.daylight)).toFixed(3)+")";
  ctx.lineWidth=Math.max(0.8,TW()*0.035);
  ctx.beginPath();
  ctx.moveTo(bp[0]-TW()*0.22,bp[1]+TW()*0.05);
  ctx.quadraticCurveTo(bp[0],bp[1]-TW()*0.05,
   bp[0]+TW()*0.22,bp[1]+TW()*0.05);ctx.stroke();
 }
 var centre=proj(sh.x,sh.y,baseZ+6);
 ctx.save();
 ctx.translate(centre[0],centre[1]);
 ctx.rotate(roll);ctx.scale(1,1-pitch);
 ctx.translate(-centre[0],-centre[1]);
 var hull=sh.kind==="cargo"?"#37424e":sh.kind==="ferry"?"#e8ecee":
          sh.kind==="tug"?"#7a3a2c":"#2c5a6e";
 if(sh.state==="sink")hull="#241d18";
 boxRot(sh.x,sh.y,L,Wd,rot,L*2.6,
  [shade(hull,0.8),shade(hull,0.95),shade(hull,1.08)],baseZ);
 /* bow taper */
 var hx2=Math.cos(sh.ang||0),hy2=Math.sin(sh.ang||0);
 boxRot(sh.x+hx2*L*0.52,sh.y+hy2*L*0.52,L*0.22,Wd*0.55,rot,
  L*2.2,[shade(hull,0.8),shade(hull,0.95),shade(hull,1.05)],baseZ+1);
 if(sh.kind==="cargo"){
  var cols=["#8c4a34","#3a6a8c","#5a7a4a","#9a7a3a","#6e4a6e"];
  for(var ci=0;ci<4;ci++){
   var off=-L*0.30+ci*L*0.17;
   boxRot(sh.x+hx2*off,sh.y+hy2*off,L*0.15,Wd*0.82,rot,
    L*2.6+7+((ci*7+Math.floor(sh.seed))%3)*4,
    [shade(cols[(ci+Math.floor(sh.seed))%5],0.85),
     shade(cols[(ci+Math.floor(sh.seed))%5],1),
     shade(cols[(ci+Math.floor(sh.seed))%5],1.1)],baseZ);
  }
  boxRot(sh.x-hx2*L*0.40,sh.y-hy2*L*0.40,L*0.16,Wd*0.8,rot,
   L*2.6+20,["#cfd6da","#e6ebee","#f2f5f7"],baseZ);
 }else if(sh.kind==="ferry"){
  boxRot(sh.x-hx2*L*0.05,sh.y-hy2*L*0.05,L*0.72,Wd*0.84,rot,
   L*2.6+10,["#d5dbde","#eef1f3","#ffffff"],baseZ);
  boxRot(sh.x+hx2*L*0.28,sh.y+hy2*L*0.28,L*0.18,Wd*0.7,rot,
   L*2.6+17,["#c9d2d8","#e2e8ec","#f4f7f9"],baseZ);
 }else{
  boxRot(sh.x-hx2*L*0.12,sh.y-hy2*L*0.12,L*0.34,Wd*0.72,rot,
   L*2.6+8,["#d8d2c4","#efe9da","#faf5e8"],baseZ);
  /* mast */
  var m1=proj(sh.x+hx2*L*0.22,sh.y+hy2*L*0.22,baseZ+L*2.6);
  var m2=proj(sh.x+hx2*L*0.22,sh.y+hy2*L*0.22,baseZ+L*2.6+22);
  ctx.strokeStyle=shade("#4a3a28",1);ctx.lineWidth=Math.max(1,TW()*0.03);
  ctx.beginPath();ctx.moveTo(m1[0],m1[1]);ctx.lineTo(m2[0],m2[1]);ctx.stroke();
 }
 ctx.restore();
 if(sh.burn>0)
  vehicleSmoke(sh.x,sh.y,baseZ+L*2.6+8,1.8,sh.burn,sh.seed);
 /* navigation lights at night */
 if(envS.night>0.25&&sh.state==="sail"){
  var lp=proj(sh.x,sh.y,baseZ+L*2.6+14);
  gzSoftGlow(ctx,lp[0],lp[1],TW()*0.30,TW()*0.24,
   "255,220,160",0.5*envS.night);
  var rp2=proj(sh.x-hy2*Wd*0.5,sh.y+hx2*Wd*0.5,baseZ+L*2.6);
  var gp2=proj(sh.x+hy2*Wd*0.5,sh.y-hx2*Wd*0.5,baseZ+L*2.6);
  ctx.fillStyle="rgba(255,70,60,"+(0.85*envS.night).toFixed(3)+")";
  ctx.beginPath();ctx.arc(rp2[0],rp2[1],Math.max(1.2,TW()*0.035),0,7);ctx.fill();
  ctx.fillStyle="rgba(70,255,140,"+(0.85*envS.night).toFixed(3)+")";
  ctx.beginPath();ctx.arc(gp2[0],gp2[1],Math.max(1.2,TW()*0.035),0,7);ctx.fill();
 }
}
function drawTrainCar(tc){
 if(tc.x<-90)return;
 var baseZ=elevAt(tc.x,tc.y)+1+(tc.z||0);
 var centre=proj(tc.x,tc.y,baseZ+8);
 if(viewMode==="top")centre[1]-=(tc.z||0)*cam.zoom;
 ctx.save();
 if(tc.state==="air"){
  ctx.translate(centre[0],centre[1]);ctx.rotate(tc.rot);
  ctx.scale(1,0.42+0.58*Math.abs(Math.cos(tc.rot*1.5)));
  ctx.translate(-centre[0],-centre[1]);
 }else if(tc.state==="wreck"){
  ctx.translate(centre[0],centre[1]);ctx.rotate(tc.tilt);
  if(tc.flip)ctx.scale(1,-0.74);
  ctx.translate(-centre[0],-centre[1]);
 }
 var wreck=tc.state==="wreck";
 var body=wreck?"#2b2521":"#d7dee2";
 var rot=tc.ang*180/Math.PI;
 var h=wreck&&tc.wreckKind==="crushed"?6:16;
 boxRot(tc.x,tc.y,1.58,0.42,rot,h,
  [shade(body,0.78),shade(body,0.94),shade(body,1.08)],baseZ);
 var hx=Math.cos(tc.ang),hy=Math.sin(tc.ang);
 var px=-hy,py=hx;
 function line(off,dz,color,w){
  var a=proj(tc.x-hx*0.72+px*off,tc.y-hy*0.72+py*off,baseZ+dz);
  var b=proj(tc.x+hx*0.72+px*off,tc.y+hy*0.72+py*off,baseZ+dz);
  ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,w*cam.zoom);
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
 }
 /* v6.11: window/stripe lines on the side facing the
    viewer, so turning the map does not leave them drawn
    across the far side of the car */
 var _vd2=viewerDir(),_side=(px*_vd2[0]+py*_vd2[1])>=0?1:-1;
 line(0.215*_side,h*0.72,wreck?"#120f0d":"#24384a",3.2);
 line(0.215*_side,h*0.38,wreck?"#1c1713":"#1a7a8c",3.6);
 if(viewMode==="top"){
  line(0,h+0.4,wreck?"#17120f":"#8fa4ae",2.2);
 }
 ctx.restore();
 if(wreck&&(tc.burn>0||tc.wreckAge<45))
  vehicleSmoke(tc.x,tc.y,elevAt(tc.x,tc.y)+3,1.45,tc.burn,tc.seed);
}
function drawTrain(dt){
 updateTrain(dt||0.016);
 trainCars.slice().sort(function(a,b){
  return depthKey(a.x,a.y)-depthKey(b.x,b.y);
 }).forEach(drawTrainCar);
}
function vehiclePanic(x,y,radius){
 cars.forEach(function(car){
  if(car.state!=="drive")return;
  if(Math.hypot(car.x-x,car.y-y)<radius){
   car.panic=Math.max(car.panic,3.2);
   car.fleeX=x;car.fleeY=y;
  }
 });
}
function vehicleLaunch(v,x,y,power,big,isTrain){
 var dx=v.x-x,dy=v.y-y,d=Math.hypot(dx,dy)||0.3;
 var tx=-dy/d,ty=dx/d,tang=(rnd()-0.5)*1.5;
 var sp=(2.1+power*1.18+rnd()*1.1)*(isTrain?0.70:1);
 if(v.state!=="air"&&v.state!=="wreck")
  gzAddCasualties(isTrain?1+rnd()*4:(rnd()<0.3?1:0),
   isTrain?4+rnd()*9:1+(rnd()<0.6?1:0));
 v.state="air";v.wreckAge=0;v.flip=false;
 v.vx=(dx/d+tang*tx)*sp;
 v.vy=(dy/d+tang*ty)*sp;
 v.vz=(34+power*9+rnd()*17)*(isTrain?0.76:1);
 v.z=Math.max(v.z||0,1.5);
 v.rot=rnd()*6.28;v.vr=(rnd()-0.5)*(isTrain?5.5:9);
 v.ang=Math.atan2(v.vy,v.vx);
 v.burn=Math.max(v.burn,big?6+rnd()*6:3.5+rnd()*4);
 v.blastCd=1.45;
 gzSpawnDust(v.x,v.y,isTrain?9:5,true);
 gzSpawnDebris(v.x,v.y,isTrain?8:4,3.6,34);
}
function vehicleBlast(x,y,radius,power,big){
 /* v6.12: the blast throws vehicles well past the old
    edge, weaker the farther out they are; the outer
    ring is blown away and scorched, not incinerated. */
 cars.forEach(function(car){
  var d=Math.hypot(car.x-x,car.y-y);
  var reach=radius+(big?2.4:0.48);
  if(d<reach){
   if(car.blastCd>0&&!big)return;
   if(car.state==="wreck"&&!big)return;
   var pw=power*Math.max(0.38,1.18-d/(radius+2.6)*0.72);
   vehicleLaunch(car,x,y,pw,big&&d<radius,false);
   if(big&&d>=radius)car.burn=Math.min(car.burn,2.5);
  }else if(d<radius+4.6&&car.state==="drive"){
   car.panic=Math.max(car.panic,3.6);car.fleeX=x;car.fleeY=y;
  }
 });
 trainCars.forEach(function(tc){
  if(tc.x<-90)return;
  var d=Math.hypot(tc.x-x,tc.y-y);
  var reach=radius+(big?1.7:0.72);
  if(d<reach){
   if(tc.blastCd>0&&!big)return;
   if(tc.state==="wreck"&&!big)return;
   var pw=power*Math.max(0.42,1.15-d/(radius+2.2)*0.68);
   vehicleLaunch(tc,x,y,pw,big&&d<radius,true);
   if(big&&d>=radius)tc.burn=Math.min(tc.burn,3);
   trainSpeed*=0.35;
  }
 });
}
function vehicleBlastShips(x,y,radius){
 if(typeof shipHit==="function")shipHit(x,y,radius,1);
}
function vehicleCrush(x,y,radius,kind){
 var hit=false;
 cars.forEach(function(car){
  if(car.state==="wreck")return;
  if(Math.hypot(car.x-x,car.y-y)>radius)return;
  car.state="wreck";car.wreckKind="crushed";car.wreckAge=0;
  gzAddCasualties(rnd()<0.45?1:0,1+(rnd()<0.5?1:0));
  car.z=0;car.vx=0;car.vy=0;car.vz=0;car.flip=false;
  car.tilt=(rnd()-0.5)*0.34;car.burn=Math.max(car.burn,3+rnd()*4);
  gzSpawnDust(car.x,car.y,7,true);
  gzSpawnDebris(car.x,car.y,6,3,28);
  hit=true;
 });
 trainCars.forEach(function(tc){
  if(tc.x<-90||tc.state==="wreck")return;
  if(Math.hypot(tc.x-x,tc.y-y)>radius+0.42)return;
  tc.state="wreck";tc.wreckKind="crushed";tc.wreckAge=0;
  gzAddCasualties(2+rnd()*6,6+rnd()*14);
  tc.z=0;tc.vx=0;tc.vy=0;tc.vz=0;tc.flip=false;
  tc.tilt=(rnd()-0.5)*0.46;tc.burn=Math.max(tc.burn,5+rnd()*5);
  gzSpawnDust(tc.x,tc.y,13,true);
  gzSpawnDebris(tc.x,tc.y,11,4,38);
  trainSpeed=0;hit=true;
 });
 if(hit){
  if(typeof gz!=="undefined")
   gz.shake=Math.min(2.1,gz.shake+0.55*gzScreenVol(x,y));
  gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(x,y),
   0.72+rnd()*0.16);
 }
 vehiclePanic(x,y,radius+3.0);
}
function vehicleShock(x,y,radius,power,kind){
 cars.forEach(function(car){
  var d=Math.hypot(car.x-x,car.y-y);
  if(d<radius*0.66&&car.state!=="wreck"&&car.blastCd<=0)
   vehicleLaunch(car,x,y,power,false,false);
  else if(d<radius+2.6&&car.state==="drive"){
   car.panic=Math.max(car.panic,3.4);car.fleeX=x;car.fleeY=y;
  }
 });
 trainCars.forEach(function(tc){
  if(tc.x<-90)return;
  var d=Math.hypot(tc.x-x,tc.y-y);
  if(d<radius*0.58&&tc.state!=="wreck"&&tc.blastCd<=0){
   vehicleLaunch(tc,x,y,power,false,true);trainSpeed*=0.3;
  }else if(d<radius+1.8&&tc.state==="drive"){
   trainSpeed*=0.45;
  }
 });
}
/* v5.47 (Shoma 2026-12-15 01:03): Godzilla rebuilt in 3D.
   The v5.41 flat sprite that slid across town is abolished.
   He is now built from shaded low-poly boxes in map space --
   1954 shape: upright body, thick tail dragging, maple-leaf
   dorsal fins in three rows, short arms, heavy legs that
   actually step (thigh/shin/foot, feet plant with dust,
   footprints and a screen shake). He is the symbol of
   destruction: buildings he touches topple with debris
   physics (chunks fly, bounce, settle), dust clouds and a
   crash. The destruction is visual only -- saved town data
   is never touched, and the town stands back up after he
   leaves. Roar stops the BGM outright; his theme takes over.
   Footsteps/crashes are real samples (Kenney CC0 impacts +
   gravel steps, pitched down heavy), never synthesised. */
/* v6.27 (Shoma 2026-12-15 20:06): Godzilla is
   tremendously tough. His health is six times what it
   was (the others sit at 110-130), he barely staggers
   or gets knocked back, and wounds slowly close again.
   But when the bar does empty -- his, any kaiju's,
   Ultraman's -- he properly dies: topples over where
   he stands instead of walking away with an empty bar
   (Shoma 20:07 correction). */
var GZ_HP_MAX=600;
var gz={kind:"godzilla",name:"ゴジラ",foe:null,anger:0,hp:GZ_HP_MAX,hpMax:GZ_HP_MAX,hurtAgo:99,fall:0,deadT:0,
 x:-6,y:34.5,wi:0,phase:0,hx:1,hy:0,stepSide:-1,lastStep:0,
 mode:"absent",nextIn:10,roared:false,themeOn:false,bgmStopped:false,
 shake:0,roll:0,swayAmp:0,idleT:0,roarIn:-1,roarPending:false,themeStarted:false,
 themeRetry:0,roaredLeave:false,roarT:-1,
 omenT:-1,omenStep:0,omenRoute:null,
 actT:9,act:"none",actPhase:0,actDur:0,beamTx:0,beamTy:0,charge:0,tailSweep:0,
 compress:0,snapped:false,hidden:false};
var GZ_WAY=[[20.5,33.5],[24.5,31.5],[28.5,28.5],[31.5,26.5],
 [36.5,25.5],[41.5,24.5],[44.5,21.5],[47.5,17.5],[52.5,13.5],
 [58.5,10.5],[64,8]];
var gzWay=GZ_WAY;
/* v5.79 (Shoma 12:25): he may come from any direction. Pick a
   random edge to enter from, cross the town near its centre
   with a wandering line, and leave by the opposite side. */
/* v6.59 (Shoma 23:11): Godzilla comes from Tokyo Bay.
   He rises out in the bay, lands on the shore, crosses
   the waterfront town and leaves to the north-west.
   One broad arc, sampled densely like kaijuRoute. */
function godzillaRoute(){
 var sx=102+rnd()*24;
 var sy=Math.min(H-2,coastY(sx)+15+rnd()*5);
 var pts=[[sx,sy],
          [sx-8-rnd()*8,coastY(sx)-4],
          [72+rnd()*14,52+rnd()*8],
          [46+rnd()*10,36+rnd()*6],
          [29,26],
          [16+rnd()*6,15+rnd()*5],
          [-8,6+rnd()*8]];
 var way=[];
 for(var i=0;i<pts.length-1;i++){
  var a=pts[i],b=pts[i+1];
  var n=Math.max(4,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.2));
  for(var j=1;j<=n;j++){
   var t=j/n;
   way.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
  }
 }
 var dx=way[0][0]-sx,dy=way[0][1]-sy,d=Math.hypot(dx,dy)||1;
 return {x:sx,y:sy,way:way,hx:dx/d,hy:dy/d,bay:true};
}
function kaijuRoute(curved){
 var side=Math.floor(rnd()*4),along=0.22+rnd()*0.56,
     out=0.22+rnd()*0.56;
 /* v6.22 (Shoma 2026-12-15 19:38): Godzilla does not
    advance in a straight line. His route is one broad,
    slow curve across the town -- not a wiggle: the
    sideways offset is a single wide arc (plus a much
    smaller second harmonic so the arc is not a perfect
    bow), sampled densely so he follows the curve itself
    instead of straight chords between sparse points.
    The bend is guaranteed large enough to read: the old
    (rnd()-0.5)*15 could land near zero, and with only
    six waypoints even a real bend walked as straight
    segments, which is why he looked straight-line. */
 var bend=curved?(6.5+rnd()*4.5)*(rnd()<0.5?-1:1)
                :(rnd()-0.5)*15;
 var bend2=curved?(rnd()-0.5)*3.2:0;
 var ex,ey,lx,ly;
 if(side===0){ex=-7;ey=along*H;lx=W+7;ly=out*H;}
 else if(side===1){ex=W+7;ey=along*H;lx=-7;ly=out*H;}
 else if(side===2){ex=along*W;ey=-7;lx=out*W;ly=H+7;}
 else{ex=along*W;ey=H+7;lx=out*W;ly=-7;}
 var dx=lx-ex,dy=ly-ey,d=Math.hypot(dx,dy)||1,px=-dy/d,py=dx/d;
 var n=curved?28:6,way=[];
 for(var i=1;i<=n;i++){
  var t=i/n;
  var off=Math.sin(t*Math.PI)*bend
         +Math.sin(t*Math.PI*2)*bend2;
  way.push([ex+dx*t+px*off,ey+dy*t+py*off]);
 }
 /* start facing along the curve's tangent, not the chord */
 var tx=dx+px*(Math.PI*bend+2*Math.PI*bend2),
     ty=dy+py*(Math.PI*bend+2*Math.PI*bend2);
 var td=Math.hypot(tx,ty)||1;
 return {x:ex,y:ey,way:way,hx:tx/td,hy:ty/td};
}
var gzHit={},gzScorch={},gzRubble={},gzDebris=[],gzDust=[],gzPrints=[],gzFire=[];
/* v5.93: inhale sound. Real sample, not synthesised:
   "100 CC0 SFX #2" by rubberduck (CC0 1.0,
   opengameart.org/content/100-cc0-sfx-2), air whoosh
   reversed, pitched down and slowed into a huge breath.
   Embedded (17KB mp3) so breath -> snap -> beam ->
   explosion never waits on the relay. */
var GZ_BREATH_B64="SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//tUwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAB0AABCAAAHCQsNEBIWGBodHyElKCosLjA1Nzk7PUBERkhKTU9RVVhaXF5gZWdpa21wdHZ4en1/g4WIioyOkJWXmZudoKSmqKqtr7O1uLq8vsLFx8nLzdDU1tja3d/j5ejq7O7y9ff5+/0AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJASXAAAAAAAAQgC+VdJDAAAAAAAAAAAAAAAAAAAA//s0xAABhgSK40CEZ8DUEeCwMZkQxQAAAAWAB8dErWAE0NwGwKDI3h2EU9CcrBAc0U4INKaIQAQcWESJQcp/Ukg+k4UKCgAeA7sXK7gAh3A5UpAhBkZ9i98GEIhwiIjvb/IM8dsKHveofwehYIEX2QWKvlznzkus/oSqitN5fjLiloYrzEnlYER/gWDAXE5R//s0xAqDyOSbCAYl7YDykqLAkzHoiH37VgmXhkSMKM37OBgqwkcJEc1jDXEjNrBNL0LXJSXS7Wj1cpHnZH9qRxAv/chiZcnTF1cBiIrAI5A5rgIZaPwEBDDOQkvs5537AMHu9PC86bmk7B1s+/LDDkKUSwPhaRk1RwJkUaxx0GxRCv+iwAxEsANO2jTiA4kX//s0xAYDyFiXHiGlhcDwkuSAZLD5RoZI301UXLzfOV0pmlkhCWPShy763e776tdXm6d83LZ/Eh3HGARwKB1No1cFT+zAGn/qRR6lKMVeGNQ5RRJJC0VEbcUJSKiC7YjbO70ZugUDMKH54vm5x27d31jCAfG7RDOlhUs9QChMO7N2KrWL0eM1KwVJJXWAAKwB//s0xAQAB3ijNaSI0sEAFCc0Ngxw/tySbAonkdLGxTMLClSZpOR5GswUdtNAyBeWW753OfXn5iLFKOtZW5d37b7xpOBnjRJ3qJkbrsbKBlAEES8nRgc11CUPCdJg5ixG4CZGCcEUQIznsZU6eyLBCGAOyIQwy0PiUFsDBPaafwQIW/Sx4XHAiFlzbW/22EGc//s0xAOAB5CHQ6SgTwDyGWj8kYoxAVctGwV4XJZMjy4fMKcgspCiRQwYqHmOB+dJwjG1rVV9ph6dSVRyoIJGzjInHkf1NCxQaCTESWdndlRNg/AC/sACAyTlg8Jy5IOWu6LzE1EDJJSCHEQtTfyrWn8yO3Ps0X3gd0OVC54Ad+r3+V/hHSPan/t+kTRAtAEP//s0xASAB6yDRaeYa0D8meo0wwmbvm1hgjfPJSrtIM4CURCzgSDX2p54V9lBZ+OwtCWEn//Gyq9YmvQQkdMooEjn+ET7yIxQQTJbLZE0kDIAEo8NqxwPhAFpgmVjmTj1ANOAqZOJ8SDB5OaZzIcnaQ3ctD/VOtCoJUEU/0QIVt/6Hfw4TDhku7V4d2eGczdg//s0xAOAB2zNS+SMUQjxkCo8wwmwMwAVJDwYNIQuuNPDYkFRKxJzeLE+5o+6I2fuhOV60hHjLrT9CIVBCMxShm9WL//3tAWYtTDvFPMwqT0G8AJD2rRz4doTJSXLVxfsTQJytJnZFtb33vOQCQNSj0gSZqW75qX38SJkSogyTL/KOCgygHGXW3SJpIlwAL8b//s0xAUAx3yDVaYIbBDummrQwYl6KI9iMw3CUxAWguPxbeDUUNXPcQbQu2MyWmsQjLlOfOvPTccGzUFNcYn2FkmROPIMa1Vut0jbNAlu+ch+hm5ag00cQoJxh1OBmaBFOcAzgIdV6rBBszkTvZmK4M8pkHWcrt99dv62SysijOueUVVamGiIg0aQEwA3AQEK//s0xAaARshbVeSYR8DWBip4ZJhAwsjNFlgLBpGrUeidOpO7MudgDMqNaSskRiIlRMAwSDI8h6f4PTDL2XNaZqZh0UhwA1kbCq5wuACMDcO5lBsK2SCwuRUbPsYiXIhmZeu44IwZcVEtUJJ/hA4aFyAwIbm/bbSRpMlwAF03BgPapYXKpphBZGQrJWxxoJ4S//s0xA4ARpQ9YaYYZtDRCevwww1SsECKlotE4hAkNrbF3kBcNFAR4u93/LBgndvt7G6l54di8JuFY3LxksL4+jOcXEqd3aiXNu6G5gyWsLIlBHKxKdDrVBHcoV+muosDKjTb/XWJpIhwAFwSFZaL4Aw+CponP8/hySnbZEzMUIDfNOj+d8jRehRoiLlX84l///s0xBcABozTYaYEUdjciiu8wwxw/s1dCijYtXWTeRCJKwZwBCYDJDDoBVCgcDoSkAJw1zleuuVQidMOwgNEiIBuZ7ToHBmEAQZ1uv9pVYLConqa3WxIgkBOAJBxH8JkJ4ahABPcSkEQs54YDJx1SFhQVE7FPPIPJF0GygoER6lXNmv8cVaYMaFVnh3VDNpE//s0xB6ABrglW6YkwlDNhyz8lgwyuACg04lefdKqEM1xwZuuJnzhke1lglnhkALPPdoHFMsqKgu5QHmYz/YuwWVV2+2siaTJcAC0HUAbh0OCEZUHEa1wDUlRE0hYHPyZtIbNpBVgOLM75gaeWlesb/WNFWhsqLJl220aSgAwCzYhJiTLEIpBQsM4r4tq50tD//s0xCcAhqgnY6YkxJDSDOw0kI4K8tlYy/roSkvRbEtOtAoYFx5QYij/UVGhhlalpYrOuNlVRtgrAC5WXljisEwip5ZUmZVA6f3bDZE4Tka+04ap+9tJtGb+uhiDqB9E7/48oebaqKyqiGdCZQAvAZCaLSrbUJTx3i5Coowyc9O64gnjaptrkD7UI3f5F/vW//s0xC+ABrCJ"+"X+YMTwDcECu89IjooUGWHCCm//fApAUOVpWba6RppoAygaBkdh3NEGIqqKeSc5SLKkirvV6piV6zFvRa92PYge+dy/11252v9P//Tv4k4Y4vhqXa7SJFIFwAHRYTMidM0q1NQaE8i+6pNRetRnvpStTxEFHqLetIuxpTpd/hlpZ6BtKJvMmJ//s0xDaABwjVY6YYS5jChqz0lIg6ZEbZM4AL5JGatwgEQ+LJ4tpj12mTo4FSNB8y4pru1HBAPpgN/Us2GJdOlzP6Bh5diqYq6qqqHa2x2AAqi0BQfiERSSXitXysrOTQ0jWVxwjopR2f3erICgd8ikfchAgknvYMrt/yEWI1V4iId2Re1oBseDQ5wruB+VR8//s0xD+ABrhTYeYEbkDainD8wYnOJ6eCpVNbw2XbT0Z0yc+yDlzs2QlKMpWb7pWgkLoCItSvb/EeLI2T/bbNvmAtBuDAbksI0Q7CdAlQCY2fnxbJVjWLAwgSb3S0zdBYloalziL/850eQ6xDqGWv/Q9AStKKVniIdWQ0mjEAHSWT1bYll7wnKhcEltcPiUcZ//s0xEaABwyDccYYTvDmkiyswYnuQC0WZedPrU53EX78zM/0s6qRnQGu8athUTBilgb6UqQ0XeTMOhFMF4AEADwfU0eRqoZHYTgzZECgK6Jukm70i+NUrNrnp/Cpf3OxQv7oJMEwFEBj++kLipYRvhdZd3d2VDqSgExGMsmzC9VjU4p5CoLPI8gRJa6jzZ3S//s0xEsAB2SLc+YMTTDvkav8ww0YilaGBulmV8lP1MRGMbGxpH+Nf1+176pcFUVQsbt1LsrJMK4ALs2ybzIarliz40GpdCjwpSYnT7dzSkdPq+pJWIcntzFt+jspBnQpC7UogrPe3//RvMmDQmfdmXZiQsgScB0Qwa7mjCfCILGTIEFhJpiUVRryZjIrv/+0//s0xE0ABzzXcceEU7DzHCw88wlgrUzYRBIWdSyiNIgFMw8C0ggqfU/0NPIBRxJKVm9uJhSNFgSgATgQJ5HKBZAoQR1Uvv0fXr3Dxn8aAmXfLWBUmjecOzszPL85W0d9BDrJJoYrf9KbxG8Bk4vZubhSVKAPAAlBcB9nSd6dYeo8orGCkz5VNP7vdXPrW9XM//s0xE8AB8hRXeewxEDzEWv8wI4Aq6veYiwXXtYhyIzf8+v//pZHwu/Oz1e5uXbPDMIUAAfxdzeTRpJVCKMSJYErQ0AJhiLtqkB5l2xlPKUuiq/NWbXz7UloQwkLGdX/vJ1ElBlJ2runVVbgW4AiBYlYNEw/MxNVEsoWKljXPDHfmZuDpIrPpdlPma/vViMZ//s0xE8ABxzXZeeYSUjokW088wlkQrXtwdCRli7uaWYLMckWm3tjMSJQDgAwpEBCJi5HpOWLB3uSY5ZD/k6iFhkaEe8Dyn/eLuqf+kNRQYFACPA4nWhyTq9+uTm22mZ3bWyNIoGQAQgmHY1FY2YKZkdRpoYSr7LcEFKmAkOsOS86v+yzIzf60bCGlhU2AUCp//s0xFMAByCJZ+SMTYDvECu88wzQJREt72GKTKXN7JGkEHgIkV0Oo/zXRi6P2Dkzh5oGKIgDYiKeDyE03VHks/SZoQOE31LQHAUPE1toGG37E+LBNDhY1Vd3iHdlRtkJQAqEEdDKPiIQYTCpwwXRN8uy0XKa9aepw4SEkQW5DbQkO74mWC4nHv3/9uGmXHUL//s0xFYABxiJZ6YEUFDrjOxw8wjyDxOQxohDBuACSH+bqRLMDBWBDIyUejZpS6OWQru/d10DG8i7qzr2VswMSOLKI3ASTy0edd9N5I8ZWpbvtW2kiVAAKhLI4kEhSIKxKmskMaqGXYRE3RKj5ydxkptXuk792f96HVGCqFmLl/+pI+WCMMlFZ7u6djRJgTAA//s0xFmABuxNdeekY/DpEOx89Iho6CRCODJAJCYIHhkEpTSaaPRZaRRtxI2sXLskZ1wrxMPOGWlMdd/uDQoBdlVNuytFAkAKAEIMpCacLjB4QDI/ZG5PbZgA4I4EIWUp/Ch0dGGH4ZflL3+HTMjYcQwbeR7//CLkx8mrRE1CMaAECUAGgqmJSIMiF4/KB+LI//s0xF4ABvCHa6YMTxDShuy8kwjgmZ51VK5YxNjZ3XG9CFFirdrb1QLKMhx6HlROE1JX+ZUBCNryalupiqdSNFgOgDiY8DZGColJtEjhzgwgPALp5Wr3Qr5AwpnA9eaEI94QpPjxKFZBCXrK7P9hcWU5bK7PEMiLWlAJ0bomwdceMRGiQjC8QLIUctRmWhUF//s0xGUABySJYaSwYVDpEaw8kIqQucL8OfYFmEwCiJuOHGSaqESm/9uwoyfbRnl5dUEgCAoAGAsKCMkSCZVYwShtQnHQzbBxF4iOWetrKcM379G9qEcwsVghQNB7V/yGLCrzUzEuxoQwLQAJb9RKFw7Fxe0n1rlB2SibZe2+QSIQUh4IXgr2ez5w/haHIlEw//s0xGiABwxHZeSYZwDWCO749Iw2FdhCOvd64iMkzKouWyJFEkBOgHSUfaMCxCJB9RNYVT0YjbiUGEJZCc1OCLsbZn9aaWLuypcpMrPQZEfyggMBkTGBRKkyuTD0yAaBAlAAhjcd1tTwnQkkjYDpoo7wXLVw43eQQMYKPDKQkmvKhEqdEIkLuRW8PvR9gEUf//s0xG8ABpyJYeSMTMDhEKx8wI4YUJNVZXeXdlVO0YANQWF5QHGRgsFkB7goRAog11h4drc6opkkrEywCoXwe9YqLmj/v/pQLrACkk0K8xExEIiRAVAAXggMy48PRmvWNMok9jtb7QLUDJj0j2gM"+"ReEchl/5X85kZ3OrIQGayb6p//9N8Eplc9ZIdphmVEaa//s0xHWAByyhZ6SMS1DlCGy8wwzQLmAGQIKY3w4wQkoIEopYFK7KmF1KR+kOPbxjjBxSjcnXZFVwRGSjuY/5eUDumiJh4iJUiaYFuAWhOWYC02O0LTra9fd86bxbepIqL7EESzCcIOhNeTtlOfYDZOQMStV1MSTaQ3UVnm22jbaJkoEpDDyQhsqjGrDaOC5A//s0xHmABqxDecYkwPDuGmy8wYnRKZIdMpeLN90/fvOD824c3WdW+y/q1p0vIy/h4iY/06SiChpUkrM0O6qaNIhqAHYsD91W8PtwIkPIhA9+ujWMzYzS/1woNFQ2G6GyWhZI8BnFtsaeexd1ufKIq0qa7bSNrIuAFBJENeIBJCsNzMxQjxhRDDfPrkL8yoUX//s0xH6ABqg5deS9IBDckaz8wI4oGSlBeaLM+ehRiWiAbAYnYg6pP9WI4RepdC02tkZJICVAURzn4XdxH6qxfFB0ZNE6E5zxUsPE2xQIufadC17a5Cey9NVhyQBo4ZE7W4lob++w29WVaqq7moNW2S6ABpEYM9KwJDqQSaWjg5bjTLx14NgERNQi0/1eori0//s0xIWABzShc6eYSdDcCK88wwzmFSvPpY/9CECCxEXDYy6Q/772Rt1++1kRRCMAFa0Plh4TRGRlicMkrmUdGHGo1iQUWCGsGYCdAotSlF9r4GPvFyZnKnv/Im/R2v/+rdaUArKRHUKtHwegIPi0WFZWKBTZeMOYxFJNi6f3I1xlMDJugQaXuEDS4xDXvD/8//s0xIqABwSBcYYEcvDriqy09KDqXaEUn22idbs7xdwpnDAXgAox0hKwXDZXJHlFICJkPJ63ZoVsX37PIiXlVJFQ+AGK7RYgZGiJ+Jk/4XGDgCcMKSpqh6qmZFciO4AMRcZEHRAE/HBUUaXs5nMDPynIw5xWgFRxcgLgQpeTRi7C5CP6jL1fyaRQwKoOXSql//s0xI6AB0SHaeYMTwDTBy70xJielMmWBqACBAoJkAIyTbDZO2iSmEVRaCSJCqSaYRy+OZxOo5Ze39G2fUKjMuBDwr+ehE2GXmE1d0u8jbTRkACYvC/RQOYkoyKpfWk1NVGQNYalqN0kBJjNcjPWQZnZF22ugJnV3sqG/tGaz+XGCVdTslljRJICVAhAwbla//s0xJSAB0RPeYwwY3DlCO189JgowRmI5ByVD1levNQlwGCMABEcBIBBARJNhUGSeKsnGi4tCRm6ACN/3ReReVZSmilsaRKAToBIDpXA5HIvJ9YeJSYYJjhlNJVqKxLhTjs+wV7qgKoGyxkiJL0RDrDXKL/6UKBNYiEV5wqpbMgkMBgDTAgChQKCEVUEBaYk//s0xJgABsg3b+YkxMDkkez8kYmw5EPOJ3E4JsklGdMxwwReoQjwiHDKknyBU6Ctp6//Ri16TVWWp2xJEkBOgZKsDpi0TC6sFi1BHwwLCR8lO0ZBRWxZ4PqLlxQsBqlttiYIAq1Xh9v6ELQOAyAeILQyscG7ISIoBUAHQSC9yETyoWGC9O8hJXtdx4dgtRyC//s0xJ2ABxSldaYMTRDlBS00wQ2CBT1Ie5UHEks/v2zXMqDsbU+yev//1NZUcJSqZmZpiXZo402AFQkPywYA8mEo62KxSdOiZoJiCSNoAiCDwTskGAUSJAw8GAYmWspFjqHPT3u/v4EZFHr39okCDgKQKwp9H2zjLxkNBlAiGyGSqAaMBqqrZhVztYzhLNP9//s0xKIAByxPaaekRVDbCix4kwjgvmy/RLDGLPnTsPPnf7oSrpaYTbMjRRJBLoAiRi+BQAoJivHmIHkbI7MSBESWFURXi3tOki2z/81bjNQx8e7Hpq///rur3DHW7zcss+8IJIAmAjksK9YRMyMjIp8FliErL0aGjcgyIlnB3hfOsR9vJ2T+aVxmEgs8iAnV//s0xKcAByQ1aaewwRDkGmz8wYnh/6aBMKi70aYlp1sgAh4GBQPA4aAaBx9BZ8nzJx1nS9Xr8MQn5GVT/Lh/0+SWjDhiIshg8VjkGvsoaIogD+7e676x1zQFDAdRHWFwJi3oQDCUpBGGl5pcRcItvG34tWv1MzL6rLQzbJgk1L/l4aEYsOZqmtk/hQSAlABQ//s0xKsAB0A9heWkwfDgEKww9IxgBSRgiSAVVlCzZGsSic1h0/IpF4StWw5mff1v5VdSNlpPP//329H2MoZ52b/VI7LZCkSC3gGYcSulZmJPqRGPgufNFBI6CkUsWjADl5EpO9q69P/TJdoxkIP1Hd1WpDyzW7U1V3irlUIVKBaAFWQTecCwLIwBLAwawVK6//s0xK+ABvzVaaSMTNjjkiy08w0Q3BkyLxEWFDbEAmRD6w+JVdQduSDbqk10uU9zJo6kYhYVmZnMQSDwDAOScvTk0fSKJTUlGLB9g0HZXlSd7w/uUa+RBv3T/k6YYtGUWPtskna98isqhd/PE6SIFgE4CZcUsDUaJykYMcNWwQhmjNYdp/mZOjkvZqrf0Oz3//s0xLSABsCPY4SYYYDQEm+wwwjuFijFQILAfT+qsVDhooAdclbsjRSIKVADUGhLZAmxQrTskGGiJxMJFO2gSY25Ul5DIadcSK3tu3gRrWuW1MPf9Fz3s0KZtxxokkBKgPTUOgroqGvEwAJEijNnA2Yh46UBkWEAgDIw/EKlXgIitcVJPQCjuQCf+tBEVNMP//s0xL0ABrzRaaSMTQjWES309IkaaLZXXWQAAAsAB4jC6TShEIT0iqrXkjawQ9aQ4lKoT0RxyVTlTtlkSVSBMSMtA6Zc"+"n///+qS0YdvQmtbZbY0UgW4AHhGDeJwkFcjFegaFmJMSBYqoZELKNKCkGgio4Xe2e8OC5M7VkOj1hcqVWqilySSSIgkBKgTAUhBk//s0xMSABugrbeSYSIDVESz4ww0QGkY2JhMSm113tsrxapdyx2ibO9jLXZKlkddvdhhAKhwir/TvFdzDHTVod3l3ZDvXgGMmijcmA6goIgSGlRIyZBAuRPRtvWcEZpYLuB1hR9dTOXUgEX26vL2RRRSNi9VMVUzKi4w9gAXCouQWG0QTPiZFKTKFPtOaVtXe//s0xMuABqyDZYYMScDRCq20xIziRajKO20Jy38/8Z2dQFcO/2sfB8IOOFXFlWqTl3WTAlAycAez+gBhkoXPCxFE4lcVOXQn3j1UjZkEUwoUcjOOXsVbq6Gv3aCCLs6EchDor/a/frUYPAzguQhM/pt1ltbKSBbwAGAbqAPEknjAiQmzxKKThghq0Kk7AXbM//s0xNQABwAtaaeZJhDiGyw0kZXYl3GNxLdjGhEOnZm6lPyok2wKrIv3/RCM71bVqWGmi6nUqnlnh3dUO+vADQpmhXgL4qiEgwWdcpPorM4LHDkpgq7RzOy++uRHDhwgVlASSbfi28CCUWaPB8Y0ftffpGSkE3gCiPBQKkMGo/vWHckCDAJJ5iKGNtwEegJL//s0xNkABpgxdaYwwNDSj620kYnSFpDNMQd8KCQ9tiP731MoSGE58av6GJi9gGQAjJPKVbrIrJhUJJCbcCGU0U4DKshzcq2FR1hXUcRadVyoZ6DPDN2iDFFmuSMMxdU+lriZVD5gc7j1jrk2ZH9RavLzrXS741bvrLMNEO6mABAcAEhIHIyOekm6VvTt7FlH//s0xOGABqQpg8elJLDUkS68kI5gTzWXYoJDOg6a1v35D1ciY/it+SGYArbkFEE/22txJqYUEKr7//6tooBGAdYKpgwGSQyjE5ID5MG8IAhWWtvLEdqq14wb1rbIDGYn/5TIzRYJj7urcx6Ttp4iqrc6s0KrIZJMhwAADwiUYMD2H4eCMLEAwVVHGR443ElL//s0xOmACFC9aeYMsQECmi30wYpasxdcH0UDBKjv+HGMG4vrCEfzN7wY6Czbfpxi3MIkwcUDFRoMitV3d4p2UzTYUnAYBJaUh6Jw9nI5A0JocjRumMCStHSt+rvWqx7GKa8GozEX/+2ZxQD7vtnj0jF6vfFPDwyoIAIAvAEMORzKhivTmLCEelJmG3N6WFnU//s0xOUABxSLhcYET3D6ES509gg6Pwt3YSfd9TsQxLcmr2KgspjKESM//GEnLIbmUrtv5YkkwW+AtAIEAKg0fBuFYb1C4KWUhIKh0VhwawiQRZjxRYzHQFslw4iBVFqTv01mZsDIdn7f7aXS6JqZey0qclcg+/3rzRJQDeAfi4FIFC6FIsaXg0UbX1xXK7le//s0xOaACJyxb+eMrsjlEWz8Zgw4ZIBAUgdAgBxhRgaBuhnMLHGWfW008RpWUDpVEDs6KtbfZGiSQE4AeBSk1XTMZhVG6F1DX3x8RsQw8vBvWJ43JOOdUTxd8Z2Gvg5iI/Rv0KUCo5Ryhj61qegSyonCAOHgZpGCdFPT1DspCAQJgACwWHbDREOgEKMA5okE//s0xOSABySHe6SYTTEQEO48xI0a3STQ07ozK+pgbSJ2VRqO/8uhENGPh0T83utLhAJoQLFsXvvddWykgnKAAkAUdExLLyVeFlUIyZ0uoOau26DUpeqZ9pjK9ajvlCIB2fIjf53tDMgOh36eGCIlcPacTR/vbo0SUS3ACeDgIUcKdOQuichr1FPIxQhAoYGH//s0xOMABwyHe+YYSxDiESz8wRnwhm7rBzM4KAieAvKSgnEk/O+fmRiRfIo9L9PTAnLHpZVSKneXeIVTNJhS8B2VpiulauF9FMa+nWBSKdqtIGuw6nezr2LZwR3uDatFEX6//esgZtX/YkNhomg6eOGiyN7pakiCHgGQIaXGRLLo7kMk8A0YKBW0tOIrdmsa//s0xOgACIzpcaYMT1Djha409gA6LSBFWqb6jYwzUc1cx2KE3U8RCHqGloZX0JeCYSWKklW8mLeEMwAQMvAiqiYstgqELgOfIBEtgnRTNYxLWlIuMdON7hRcN9v/thWW+tdP9/y24kkTKsOBBdhgjlZBXygoAxcBQg4WRV5l3DohBMDcACabFseiupFZ2WB6//s0xOaACKSJaaekq5Dika18kwiwBgRZzOaIT2TLORzqkpS43u0E5D3236XBo6UF+pinUdGNfFQMtKqW/WtkgABOgFwdDEujE/J4lHSJIEBAWhSBpFc36zGHNSI7jpmtswjT3+ryBZjCw8aTO/YryxFxNDiirU3be2NopEuUDKhMcjsrGBMKJ/YssHBgKBJJ//s0xOUAB4yNc6YkR9D3kS408Zm6LavJaBB+JRwKDgAo00QWWHgKGAVCaWdqbddCi4fdYSW0zZdro2gAgW4BQ1ISEmNl4xK60mri6hQgboGDobTkb9R6XIzdAiGCyOpDF/2eoYwgDbd6IKMBPdgtWMF+RV5d2dUMkkFLwJWlwMsg4U5VKhsdHhmKCkoLuNes//s0xOUAB4CJfeeYTNDykO2w8xTqsq2Y2TGM+hX3W9r/+9WlUwSb9aP4FC5QwJj7UqWImIp0QSAIEnALoeDMey2fn6i5yQKk9xOSU+ba9SohAOkipIMaLGp1oQMOarXn4e1yXPNoxwxwIrL/vViFX3nerZRxL6EXN1VQ7IIKBvAABBUJCg+8tFtcs9tCItVV//s0xOYACNSNaewkwwDmEW48wwkgYlQieEgE"+"oiObFWojuvXyIVk1/16/9fdkBqmLUJyb2KVDIBBXAAVLjEKUGoNyaHAgl1ISxixvmSSbGffBzMKXNpkESF4gWNTbff/pmjQUoOgIlBIQpovDo92aJFBzyN1kzlXLopiCgd+AoyTsIguC5OaJCdkZsNUgaODr//s0xOMAB3SFbaYYqVDsCK50wwki5yUZxIJbOFnXEiTdjp9cOEeUWQEHdaAWe0dJyCqwfGMQQRXX/WNEAEFzAMSJgKyIa4CQRafkWn/0XSXtFinTSxtii7Lf7u2//2ZhDQsntcl/vacDw1hhyElf/f9Gg9jBiFaXU4DZTd3My2NliUXZChY6UCcFL05fH2ww//s0xOUAB3iJb6YMrRDnEa989giq9vmgsQf+Z522EYZQa6Rx3cJ1LktaiZECsAXS1+9sZAJCcwASj2rHEZBSBROGQAFxcfMjbmiV7iMyyXx0DjmuIGOE7CwT2RPb7MgtxQoG5DpVPqsnv9jVmYYoOKz1CwyqyGYAAQE6AoHoKi2kHsRiwJgkGeGS7NKCIPQq//s0xOeACKzNZ+YgTcDSGa58kIowc1e7GolnJqeDNfO/k0w/BkdrGGwqCAc9hQaN9EmaCc+ndXl2Z1UyElBSACDYfRRAUxgDYiMiEjB4R6w6ZSF4rPXmOZnQiqe+kdjN/+ldkWHb/ekYSsK/zaNvdo0QAQXMA9JMQ65ylsfnSaaUnL84rmqQwXrCrSovtXXy//s0xOgACHSPa+YYboD3ES48kYlwttfebn/JK1eerjehtDBjnLQTGH/1RizF/1RFquW7Dk+Oeo26maVAAAgXACSmpCxtarLKFErSE99kSUFIVa2tqdptg5XfUgoBEJ59fZQ+wswK+pwGX8zSxhv/W6tkEIFzgJQsXKayEoS6UifeqNCnrAUMUcWb2pHtEulV//s0xOSARtCFdaeYSpDxka6s8w2SY0pem/+gGT2f+X/4eM5yjG/6IqPp/cGz5asUKQPdLmZlaFQyApAuAAHAPFsvoJSGTY5FAiCOcLDERY/k3Rhv3zMzZ0bVlggosoM9npb/QKVyWBP3/2DN+4oGhUgA1xETNS7IibakAB02qYOB4rKhNJ6pkkoWmFZppMPk//s0xOiACEzVc6YkRVD9C+38xJjSVj1oOAiAXlxG7qrhACERU/6UGftdQEwXClW76p3HQyAIX4AHkGoNiaLDMJhJKZoVHjPzIFi8Nhpe1GBHmzz11p0tIpxgc3b39ZDtjhELERn+w+LB+JJZqxnPkCMQP7by8p2qFIgEBeABEiLCtGDIIwOt/SBosGRDnWjT//s0xOUABtipe+wkQ5ERGy408xWz1FNe9NEhmRTyUELxbXwlCpPxO4csp1nuE2mF+/31aJCBcwCAHU9N4nyuL8JMc0FiRa5u3QT9YCwPrsEq3QhRMsRFswgndkEFOWRG/yuSQOHY7f1VZhlWbf/UfC7sJRnqb7e/eqVMSWFuAFpRA3ofCAhgqPx+lGlCQ0J4//s0xOUABuCBc+YMrQEDmy508wmy8TvBCTiLhFkZgUZHvVwrgsoh5NoODwc9Qg/yjyZNavv9tIiCiXQAeh6DJdQRgZVYL0YnklEtX3dcPbMJqqDmfOSgZXNawGgszOkNZOgXZqnDFX/MymNt/zSzHdUBkRLuXXfWMAAAJ0AgpAILyXUblglpR7LKQu+abcRv//s0xOaAB9yrd+YYTRDZBTI8lhiWzqNTPoQQaV33VL92/rVXWLRf+eZqp/6kyVckPkJhu32jiIJAToEEwTpUCnXZCW0mrwnDd8Sk6Z1k2Q0nR5q4qpVXMDQcrJFIzFoiE7+6BHkcOb/oyAtq/07UDUHlS97rf56xkESYthTNRpMqlZ2MB6JJg26CrQpWrqZ0//s0xOkACKipc+YYrQjZDC68kw0YJUihSnFbczkdSLt0olrIpf/leqv/ltrVKIDRmrttq2SCQU4AXRGCgeICMKCaZFI6LrhiDezS6x+10hhCixnaXwSlJnmCdVEJEP88yCwJGigIBFReGJNy+gvASCIoUI02//WMgAgF4BwUN16s3RDYGq9eWDp0qsqj5BZO//s0xOiACLipdaeYTtjlC288wYnQRTgn0YGO0crMuBwFGpxwONDJxviv6tCgTCDGSiq67WREAAArAGA/I9gKhs0CBLEBO6t84osJcYiesiWjvm0CkCS6V2aTxg59OKVfIdXd3s/5/ocOzO//+RcPopIrxH1y76xsgqgL2i1xKqQpJJDOFjiT4IWIIJmOSPlQ//s0xOaACCTVe6YMURjimy60wYnSMHQyGgqHlog8u46OQADRscS1VvqS7RriE699NVZ5dmRCEEkt8BEH0TZTEqQ4SMxCmEzI60QcebOrto8yljZbmom8QVCxP81XSp9zSrFJDnJdrY6D/16k2+Ve/1rWORNJnO5O0RLO6qZFImTgDSMdDBOVAyJVWzawpWQ4//s0xOcASDjVd6ekSVjdGy7s8wjikss0ukCLBuPLiwUYFxxjb54FFCnqJslyvWSrCb/ev9urSABAToEhfF2SUv58Ub0kxL7W4zKX1ag7A7QQ+bFSWw4oQ70oi31rV/6OKLoVX99wasa23+qMpYa45l7JPb7bNoMAry22EE2LpdDtwjm40HKWX3fot79Q+STc//s0xOgACGyJd6YMsRDfCK80lgwyLHhdCiJ4o3eXjBUOqAaaJ5I8qHutBIcEAZKI0/td9GyAQU8A5j4VzgpM0J4Gh6uD1X4cSvJbTLCdIJahjuIMYTIIbEk8hSbt+y0MYSVBxGExf/nqzu7331d57FULey314NEKzMhGAq1DsGYf"+"tD8i1PCpcd8sUJVY61Af//s0xOeAiEzVc6ewY1jcBa709hiaesWYIz1AdHNFobWssgOAUp9mKfCajKXfe6pAAEBKgMgrpcD+U5dSXmSqJSwnExvk3xzGGVfNCyEwdlvXY/0Mg48YjbXz1sQOufCJud/oPVyqqrN4oey8URf/7/+/1iJKJbwEYfZVJCQPA4I4hXEcivmdDxOde3HmZ9dC//s0xOgACNyNfeexBxjYBXD8lKQCPqe7Cy3QjDGJRzFgu/8uTU6SCztOwPuealD+fcCzn6Xbe21oAABLAQy9zHUizRJitnR8pcwqeIQvJcghJMyzVIpCxlK7zepjX58LLsLI5tgzs9oVFFB3uw4Fwudkhm/2/jZJILdAhCxWHQ9iRU3VrKoagkRQXWLFohAr//s0xOcAR/DVd6eMT1DliK7Q9gx6W7ly7pfuSyL/X1oh1RhF/PqQGgk6u3MhO7Qq//t2iBJAT4BkBxA0ICqF2HkTcuSvgh4+00QBQMKkGvbENGgCzCRwBngUGLgg4XtAolPFDXjqHO6Q24wFAE0MWFVV3aWVSEVfAshqUioFpZBxItmGeaXkhFLyoml6w1TL//s0xOgASJzVeaewo9jDhrA4ww2Cq08wpqf9kIq39I7oSiAf6B6G/abMvaYTPsWLCiz4ynZlhmRCEAgp8A5BXQjIbGQoqaGB5MzMrIlkoedYimGEs8pyvO/4ZRDKjW+9RAkzZBgcRxiW3vySmhcyaFB5+54dndlQiKILfAKRAArbTUTrnq0qUVY22rdAYtJl//s0xOqACHilc6eYbFkAEa+09gw6Bo9+zsFDA05CWqt9DywTbyyA7VriHj2dFb7dOmQAACqAiBTh7jjRCiVpHlRg9QzwJDQvDAs/DNioa7/RWFZcm2X2mJa6x1+fBpne2XHGMqek9TL3iz0vikNEIoCQfJ6P/rc2kSQE8AChRsJHhoYHuQnpCsMoYhGhkG0v//s0xOYAB8SNdaekR1DcEa/0wYna047Yux162JOoTrdTFdjBjBRnU/F18Ruc96g5of9dq0CAACsAf4ppWi9PQtC+PIhoNERpJFg9DHz97JVtJCmyu5hnXGidhoD5Y5V4iIUUBcSI7AQg/FHLN3NRrUBKxc4fQ4vEu0M6oZFIJzgK4yi9E9mKI/4SvIp90BLo//s0xOiACBhReaekZxD3Ea+49I0akKwd3oMpKzZzH9Q7zZmG9/Us1Ej9wtb/UKh8asbp20tsaABASoBoAsRB7TmBaRwiAT2jzIU6M+bPz169V8nKwImqG/r11TeTuYzbrX9dmphz/DeecphENhFI5qCj70MLLLXI/+/0iIJBboAPA2GtUA4XIw6oC0AcjPUR//s0xOaAB+iLe+ekQdDUibA8wYnKWhTLzKRedN1XQ0ETWv/OjFudyv/p7Ojb1X+DaWWc0Nr9rGAAQEoAkuLQ/kqAdVEIeBLAwnVjo4T1S0bzkXaUKDEKTIV+KJyNpFbto1Q44RiFHa+1D3ooWEziSadf51XdQxiAwpeAWwkZSSLSqPh+aCmC7PYH1kC2NL13//s0xOmACNCNcaewxpDdCi90kRmKNXG62YTVJdHyOhgV3FEf9XIQbWUage7XBma7Am8QMDdemv7tragAQE6AmzpJMwveOgwjFnm0DyxeIec9NwoxUQBNdyFrcON8NBMPoHJ/b8ybSHiKeVf95v7GQCC3gE6RZt4VSBOuy5cUqvLldEFGklHiAvVL2noO/Tvq//s0xOgACMSNc6ekZ9DbibC89I0SlI7uemtGEETVv6C0ICZAoUP93mghAw4YafoYpHhg9tP+Hbi7e6gyAAAOAA3ygVFUgqAxEphCRIGGtXbJJg3EHblEFRpvRCUkRlDSIukgGhOAgTf0LtdsoCZaX+2vsaJKBboCdK0luzRMAqHi1pSJ4C1Uj3IP6o3srW29//s0xOcACKCNdaYE0hDbma/0kwlSGk0qVR09Ihal2CfUChQGgyvWHxISr2CUCOHC4Z9yu210iIJBToFzZONPvFMdK+TJmZ3qlX4TXSzxoj0SxJYUyBCH1CKhH1jAhNGtX4IcHxhsM9OGtcUE7xVoYDDHWuWGVVZCIACC3wKCwPwZLhISLEyNTU+PzSBrDhsg//s0xOaAB7SBd6YMT1D/ka989JUoyDapiMc/ZGRov5ZKtDBLOTFGCPWyFSqGnCSbRtWW22sgAABLAeApSYiEOYB4IBUVTJheWkJedlHmtyZ18gg8aMhTePd3derNhilCOyuwF5BxksLk6GkVEAO8URlv9drGgCQGqAWB81n00E/Jkq185zSgIt2+gGDUYNGE//s0xOUABoQrfaelIlEaES809gmbgerX6Y6GIeHeshr1cf26uLOM5L7QXa0Omg2DjFmzNHoVyanKeVAAAMBXhYg3ZIJJFq48HpYx8BsdMMo3lwwb0+iA8cUDFkkEFt0KGAGKhYNgq3/6lBR14tr7vbGCSA3wGoECSbZ2h1iWnUxMicp7w0gbKhdGmBuKECr1//s0xOUABxhRd+ekZQD3jW+08w1q1pynaWbMuooJYj7P94shQRaBjT+eYEqR58VrGnhzTJFzllZ2aFZCFEguYCBYHdLgsCjaAOMBfEBISEZR1I+yosQoGQAgVsCHL7eAiUgF/48hWUNjEEHGBzNMul8aAAACWASBuiWcS6maWNlkOp2ertBn+8Z7Cxz6vctY//s0xOcACBB7eaeMUNDika+8wInywdkzFGudhbkfmalb1QYwEobwsn6WDlh2B4TEAePjzq6Zapvv9YkSgXKBpsX0wYHkcaQQQo1AUCkF0tyd3bTNo68y"+"7IvdjuA9Ff/e7TDCjfrpUpaQZQGlkhy70TWWtsgAgJQC5iCFRG071HZ0hSoYyFYJPEA0kzT/NZRi//s0xOeAB/CNc6YMTxD7EK808Ymqf1RcZaeebIQbONP7zxwoio7wcW3mxW7NAIiNckXaVayid3dodlMkkTJwNFZo0ZkMEFsnp+62cralRowR5w5ubW0ikSQ6bo9ffp0RLRlR5ljbkuxnaZKF6Z2YuZgyABAO8DYxRXVOKQ5FiCIBkYHUC06VmDq4GZnqgrCx//s0xOWABuxNd8ewYYESES909AniQAWRiSP7ziiqcTvP8nYRQYhCTvduC4wiLBJh8ADyti013kujaJJBTgCdijERFFw9ZLQVIJKqPdDNZMKD1DGKzFdW0lo6WIf+j8EtXCKYQLT/6+bzaLW8qh2xalod3h1QyTYLnAhltFgPBC0IfmuullmRMGdVAWlSN/PK//s0xOUABvRFgeOkYZELkS508ZnyIW9fG6OINuttMWPZgyuyP/1PggyAP/ZD4cIiAmnRLJ2buXZSAAgOAAqS6kFXbQhR8p5GnhLFrIpYTWxjNY++l1U3xHEWYVoywXkTXwzX4lZENrIp2nPRsWgp3oCQTAbHGLr7rESQQEqANI4iNfiywakgjYkdKV/RQkN2//s0xOUABxyNg6YYSVEDka708w1qnI8DmijFaW/ad9q8/4ez0FBAJIBz7TFoqNdzNO6m3+39rKSCc4AXlALiwgEQPHhQtJKcrkISi4sMTJBtk5Hab3ivqOPXK2GSZT27a+jO4COp2FmP1InJIrCLAswg14g323szJJAbgAmrCmIDRGPz9AJoj5lHIo8EEAQv//s0xOWABuCJieYMTxENkK689gxoXYcrSiDkMCnkv6p10cI4lFRQ76iuSVc2sU3XHCXa3W6IkoBvgANEAfDNMKQTNkolqrwPiUnH52qprVkgjxneKpHqmgdXYAd3f7tQ5Qh0UKn/vyMqq8tWIUeedC9LMqTYOb2axIkkBugFJdo3JhbDgK4kIuOtML6NPWxr//s0xOWAB0jVfaekQ5D6kLC88wmqu0Rh24pQyUuT0dsrZrYNGcdmOS/9l7OqKFQaOirjGJAEMvW/fb6JFEBPAM5MD8ScAubxCkcjCMaGz4gaEaM4YXqLNORyXFOl1POQGetueq9nq/Cov6ZzPYukthhIRclHhjZkEAABQLbQWgGSJjyZTTYQ52/2a3fKFXqr//s0xOaACECPdeeMz0DfEC90wI3KZxaFDVk0q7npNjyDlNmcRNDZHPTUwAeq+ZR0fQrfWXRkgkFPANw9Y6DBbEwKh90gFu5yAod6KxA8qxRjN3qLtDEYNRL/iTdqti/lMyQXookGBOOSN/dnFSh0DMJoS4yhod3h1UySQUgAOhCAePylBSvRF48KpfOnV7FX//s0xOcACCiNgaYYUNDij7A0wIpSVFKhw1K3ZH1qQFn/+/28hjFGcZ+96mUxdI0oUCNHeIhlMiJILcAyYxJE/IYaSL8haeM9srBMeJpYNk/Y7hFpKp8w9x2CGqH53ystZL5QLQVVUDLbloLOBZoebah6jQQNhynfa2xogkBOgC07MRQDU7E8/uPytKrfLACi//s0xOeACHDpe6YMUND0Fu+0wYniooNICpijaXVu4RTMoeWUO+TH5xQlCCCgyc/ubWkfksYxT597rWSSQG6ApEUoE45s5ORvHETYVTQlGxMYuK7en27CrqaCa51TRpFSwFFxhlf6hZfoTKm0K0y/b11FvAH4cpeIhzoEVwhiOeEpW1jVUdUEgIu4h9ChmHqF//s0xOSAB4CJf6ekSNDhkS54kabI9SESTPyOEWV/2CiQ2YTLR//hK1lC5+W8P8LLvPRvwXmXmnZDNplNQAkRbwfJwXCUrqjYdXw95WVWVj0j+1z1hqJMSfSvlwiXjEXP87RPJB1He4JQM9UN6lrtFgrcfoWIaLdVQ22FIACAYB8lJy9COCcOHCXDhsvWJ0EU//s0xOeACFiNe6ewY5DgkXD8wYoayifZ79RoRXe7XelE/67EDwU/M29m0MKDCo7LrESQAEsAuA2bNj0Iw7rC0HhLFB8ORGAk6tR27MQYKW2CX5NbMu37tyrnlQ7QXRYMYm688Ij8i0RIfB1TSgs+iXW3RIkkBGgRRCCUHJBEuhhJ2s0uOi0QB4dgCRJDrlg7//s0xOeACKCNfeeYbpDsEG90xgwqCDbtUyZqgjhSCBcK9hWtIoZgRjFEexQqx7pR+TCCfRVniYiWVVqjgJV2PF+OyMdhchmKBYfh8Cpl15hVSuOsOpOWIcKSZ5X+hHcIrw+DpINfeA6s62xRQFUht9aM8NDKZEUQW8AuT1LufA4DzCONPVaec1ROpVbK2oKh//s0xOUAhtRRf6ekZtEEkC909I0bcWVlTyjzV4y/+Utfm65LxMrTJJ6a/83tq+oJJmzSSIlodVISAAlwEMOQjJg8HA4lNDdP8ihM6RITrsTGIGPOFdBu3bytjuRv7eH1SL1goGcCHIX//z66drQaU+l7bXyIpEFugaQ5Hth/KY3yAKMx1UxHkhqfUD7pOVon//s0xOaAB/CNj+ewY3DTkTF8wYnakzxhxxDopsdEtkZye5F+v8jGCkFOMTvCsdN9RppIb0pqV3eHdlM6lnApGIIHpNISAoYH0//bj6/DG47bEyNlbICpZnJvu9O6fzOdQkggMlF6vh78XV6ZZNrIkiQW6AFxcMQbDyJICEHAlAkdvPnkCAmScdf2xM7KnkkR//s0xOmACDCJdaYYbFD/kK709g0aYDm8+Gzam1fG93XHZAQHYEd/eVrfVFqV"+"tEYxWCBXMNyblldWeGVTOoJA5J0OHApWNaOiOdCOdtsCOWsk0Krxs12z69Kp7K19KZnP//pEu4s17m9fsKEC701d3l3EMtlC/ABIEVkhFYqhUQiSPxttWzx1l0Uq2kJVRTkV//s0xOYAB3xrj8ewY3D0Ga/88YnyEigK1MqUThtRb5fTdFO4qrn/vvqpCIr6r2RHD8tV4qp63e1pEkFPAeAOCQSwjqPg5jZEfD+4dIjtIyLNlEHWEBVPzeuR9JGL91kVfQuQgidCuWPb9/T3/ugmPaoSZnnFUyF2u+0kJICEAOScH6ssFYThpAPhmHgMEQtG//s0xOcAB8DNceYMUUD9Ea+08w2K/uZtHYWBlG2JU47Hkw+zYXAolLz3rspdrJ2uu0We7+xuIkJvgTkbRQqlQxTIau06h6n4IgTRIIk4pNSX1I2577IuSd0z3cXQhvn0BixI5mDhUW5P1RLZiasfYFeYSbMt1nSW5IACF2yXG1zbUID/TTaXGGQSU80tRUWg//s0xOWABrCJi8YEcLEZGi80wwnjzJ3F6u8rRZgjQzZFVAiiyultnEEjhV6Pr01KGCZ0d4RDAAAF4A5HspE9oWBZMZFZFyJCOEr5qto619pzlNHXDyneSVWaBqEThnR9PFOkHF8iAsxahOBfRh1x6eDoTvpqIzO1dTVKaRAG4BLA4GeCCD5X0ybIgnOBwUEM//s0xOUABtSJh8ekarEGme+8wYnpBUYPBsOPKn1jzoWUKOFXihRvNrDbP/6T7gyZajIVb22laJIBboDeUB5R2cn6NPwCBOMgL0i42qjSaOMZO6nCcba8WpCtL8r053+ftgYxrLan2NsHSoYDoiOD0uQAZPdrG118OAebILkUJb45bFlRQfKpWRlc9RIzFam4//s0xOYACDzdd6YMr1DXBzB0xJiexwRbdT07Ksbqqv1SUmpFAVlp07KfQp/b+rTYf3Gle22raMIeBUeB6KlMLk5y5sTEhaovIsFAAMijVPrRiCmoYJWz/WXhkiNnpas4IEv/3VrSq2Zt1pKiAEELRNLMvMu5kQAAU4AnJQXK468LRmUkx2vYulEDyKRn7TGp//s0xOeACHzRe6eYS1DYEe1skZmwV4M1WJfNh9ofF3mtDcpuxsNm6CHFOCNumv9qm9vfCQRx0wMfSrP9bI0kQW8ADQAYfpHEeRWPzKC9CnZO6HoGhcCK+fxHlWiCPWgbf+tG8pQQnMeh0/zW0TOFaUVtNxNTCkQBAkwDGTcax/qUc5Yk8j5lCw0RtG2ewTDB//s0xOgACJyNaeYkxMDeBa78xhgY+L0CaT6hFDzMxRM5mdpFpqMFNQsGOyNs/631WnZLpmUGogHve+q7abSJPB4BKkHPS6mjQXFQpcoI+QjoaQRp8CGOXq55RmbcmDLJlxhkoeyziwEBX8V6us8JjrFqWXSIkAAJQAv5jCUL6TzwukY4JovPR3OFpi6arIeg//s0xOcAR+iFc6ekZxDtGq6s8YpSxQ9r2GRpo6sZCGrUvViM3qkhcgMdjKu1wN1N2olkMHigdQhlqpuGVUCIXwADEUDap2RBmQ0QwAJoJkDLiXhLJU5MlrzpVHYEY9WvWtU6O0kST+gWUdI62qZBAFUWaqYZVMkBXgAJhMN0QEw9gMqjwvL9iVFRS0z1oHIr//s0xOcAB7TTcYeMTZEQGa08wwm4VJEJgCY9GaeVg0TPaITsDnM1fQ1u/8voZXi0FWy1SIm3VVUgAFaACEKx/Kg7KlZNCkXjq6ymHVey8fQsDImsQN0Gzzin9BGRZ8PkzrrF/2VKOlG02bFZkumxhdwmaoml4qEYxRIXwAKKAHpNVBKJIgnAklhYdk1z2TE+//s0xOOABuyFdaYMTVEPme088YnwsZGEIfExE2oe114VLjUlq6lLGWGQErrFfyCmUP9/3yuu3iSqLP0qTEFNRTMuMTAwqqoJNJyZgjwAwSSgMGmpImukxkxkBFQEEBMGP1moYUFJnExvUpS9jX/alSDLc1DCjWAsRLd/9VVMQU1FMy4xMDBVVVVVVVVVVVVV//s0xOMABsxRdYwkY5EGkSy09gxyVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xOSABxiHbeYYR0Dzmey8wIpgVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xOcACAiNY+YEcgELkWs8wI4RVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xN0DxqSPOYekYIAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
var gzAudio={ctx:null,roar:null,theme:null,roarGain:null,themeGain:null,
 stepBuf:null,crashBuf:null,beamBuf:null,breathBuf:null,
 finBuf:null,inhaleBuf:null,gachanBuf:null,beamClipBuf:null,
 explosionBuf:null,
 stepB64:null,crashB64:null,beamB64:null,breathB64:GZ_BREATH_B64,
 finB64:null,inhaleB64:null,gachanB64:null,beamClipB64:null,
 explosionB64:null,
 loading:false,loaded:false,sources:[]};
function gzLoadAudio(){
 if(gzAudio.loaded||gzAudio.loading)return;
 gzAudio.loading=true;
 /* v6.01 (Shoma 15:29): Godzilla-1.0 Godzilla Suite II
    (arranged by Naoki Sato; original Godzilla theme by
    Akira Ifukube). Free route, rights-ambiguous: the
    audio lives only in the non-public Drive relay file,
    never in the public repository. The old theme cached
    in localStorage is deleted so it cannot persist, and
    the 2.3MB Suite is cached as binary in Cache Storage.
    The Suite I cache (v599) is deleted so it cannot
    persist or take space. */
 try{localStorage.removeItem("damplow.gzThemeB64");}catch(e){}
 if(window.caches)caches.delete("damplow-godzilla-v599").catch(function(){});
 function relayB64(name){
  if(typeof relayCall!=="function"||!relayReady())
   return Promise.reject(new Error("relay"));
  return relayCall("get",name).then(function(got){
   var c=got.content||"",m=c.indexOf('"b64"');
   var q1=m>=0?c.indexOf('"',c.indexOf(":",m)+1):-1;
   var q2=q1>=0?c.indexOf('"',q1+1):-1;
   var b64=(q1>=0&&q2>q1)?c.slice(q1+1,q2):null;
   if(!b64){try{b64=JSON.parse(c).b64;}catch(e){}}
   if(!b64)throw new Error("empty");
   return b64;
  });
 }
 function get(name,key){
  var cached=null;
  try{cached=localStorage.getItem(key);}catch(e){}
  if(cached)return Promise.resolve(cached);
  return relayB64(name).then(function(b64){
   setTimeout(function(){try{localStorage.setItem(key,b64);}catch(e){}},800);
   return b64;
  });
 }
 function b64ToBlob(b64){
  return new Promise(function(resolve,reject){
   var parts=[],i=0,SLICE=1048576;
   (function step(){
    try{
     var end=Math.min(b64.length,i+SLICE);
     var bin=atob(b64.slice(i,end));
     var bytes=new Uint8Array(bin.length);
     for(var k=0;k<bin.length;k++)bytes[k]=bin.charCodeAt(k);
     parts.push(bytes);i=end;
     if(i<b64.length){setTimeout(step,0);return;}
     resolve(new Blob(parts,{type:"audio/mpeg"}));
    }catch(e){reject(e);}
   })();
  });
 }
 var THEME_CACHE="damplow-godzilla-v601";
 var THEME_URL="https://damplow.local/godzilla-suite-ii-v601.mp3";
 function fetchTheme(){
  function fromRelay(){
   return relayB64("damplow-godzilla-theme.json")
    .then(b64ToBlob).then(function(blob){
     if(window.caches){
      caches.open(THEME_CACHE).then(function(c){
       return c.put(THEME_URL,new Response(blob,
        {headers:{"Content-Type":"audio/mpeg"}}));
      }).catch(function(){});
     }
     return blob;
    });
  }
  if(!window.caches)return fromRelay();
  return caches.open(THEME_CACHE).then(function(c){
   return c.match(THEME_URL);
  }).then(function(hit){
   return hit?hit.blob():fromRelay();
  }).catch(fromRelay);
 }
 function makeEl(blobOrUrl,loop){
  var url=typeof blobOrUrl==="string"?blobOrUrl:
   URL.createObjectURL(blobOrUrl);
  var el=new Audio(url);el.preload="metadata";el.loop=!!loop;
  return el;
 }
 var seq=[
  function(){
   return get("damplow-godzilla-roar.json","damplow.gzRoarB64")
    .then(b64ToBlob).then(function(blob){
     gzAudio.roar=makeEl(blob,false);
    });
  },
  function(){
   return get("damplow-godzilla-beamclip.json","damplow.gzBeamClipB64")
    .then(function(b64){gzAudio.beamClipB64=b64;});
  },
  function(){
   return fetchTheme().then(function(blob){
    gzAudio.theme=makeEl(blob,true);
   });
  },
  function(){
   return get("damplow-godzilla-step.json","damplow.gzStepB64")
    .then(function(b64){gzAudio.stepB64=b64;});
  },
  function(){
   return get("damplow-godzilla-crash.json","damplow.gzCrashB64")
    .then(function(b64){gzAudio.crashB64=b64;});
  },
  function(){
   return get("damplow-godzilla-beam.json","damplow.gzBeamB64")
    .then(function(b64){gzAudio.beamB64=b64;});
  },
  /* v6.40 (Shoma 21:08-21:12): the dorsal rows popping
     had no zakuzaku/garigari scrape and the inhale was
     a thin wind sample. Both sounds are clipped from
     the video Shoma sent and he approved them ("the
     sound is wonderful"). Rights-ambiguous, so they
     live only in the non-public Drive relay files,
     never in the public repository -- the fetch route
     is traceable from this code, so it is not fully
     private. If they cannot be fetched, the old crash
     clank and CC0 breath remain as fallback. */
  function(){
   return get("damplow-godzilla-finstage.json","damplow.gzFinB64")
    .then(function(b64){gzAudio.finB64=b64;});
  },
  function(){
   return get("damplow-godzilla-inhale.json","damplow.gzInhaleB64")
    .then(function(b64){gzAudio.inhaleB64=b64;});
  },
  /* v6.42 (Shoma 21:27-21:29): the gachan and the beam
     itself, clipped from the same video, same private
     Drive relay home as the fin scrape and inhale. */
  function(){
   return get("damplow-godzilla-gachan.json","damplow.gzGachanB64")
    .then(function(b64){gzAudio.gachanB64=b64;});
  },
  /* v6.45 (Shoma 21:45-21:47): the explosion itself,
     clipped from the same video, same private Drive
     relay home. Played at the blast instant; the old
     crash sample remains as fallback. */
  function(){
   return get("damplow-godzilla-explosion.json","damplow.gzExplosionB64")
    .then(function(b64){gzAudio.explosionB64=b64;});
  }];
 seq.reduce(function(chain,fn){
  return chain.then(function(){return fn().catch(function(){});});
 },Promise.resolve()).then(function(){
  gzAudio.loaded=!!(gzAudio.roar&&gzAudio.theme);
  gzAudio.loading=false;
  gzDecodeBufs();
  if(document.hidden)return;
  if(gz.roarPending&&gz.mode!=="absent"&&gz.mode!=="leave")
   gzRoarOnce();
  else if(gz.themeOn&&gz.mode!=="absent"&&gz.mode!=="leave")
   gzThemeStart(!gz.roared&&gz.roarIn<0);
 }).catch(function(){gzAudio.loading=false;});
}
function gzDecodeBufs(){
 if(!gzAudio.ctx||gzAudio.ctx.state!=="running"||gzAudio.decoding)return;
 var pr=[["beamClipB64","beamClipBuf"],
         ["gachanB64","gachanBuf"],["inhaleB64","inhaleBuf"],
         ["finB64","finBuf"],["breathB64","breathBuf"],
         ["explosionB64","explosionBuf"],["stepB64","stepBuf"],
         ["crashB64","crashBuf"],["beamB64","beamBuf"]]
  .filter(function(x){return gzAudio[x[0]]&&!gzAudio[x[1]];})[0];
 if(!pr)return;
 gzAudio.decoding=true;
 try{
  var bin=atob(gzAudio[pr[0]]),buf=new ArrayBuffer(bin.length),
      u8=new Uint8Array(buf);
  for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  bin=null;gzAudio[pr[0]]=null; /* free base64 before decode */
  gzAudio.ctx.decodeAudioData(buf,function(b){
   gzAudio[pr[1]]=b;gzAudio.decoding=false;gzDecodeBufs();
  },function(){
   var keyMap={beamClipBuf:"damplow.gzBeamClipB64",
    gachanBuf:"damplow.gzGachanB64",
    inhaleBuf:"damplow.gzInhaleB64",
    finBuf:"damplow.gzFinB64",
    explosionBuf:"damplow.gzExplosionB64"};
   if(keyMap[pr[1]])try{
    localStorage.removeItem(keyMap[pr[1]]);}catch(e){}
   gzAudio.decoding=false;gzDecodeBufs();});
 }catch(e){gzAudio.decoding=false;}
}
function gzEnsureCtx(){
 /* Called from openSimCity (a tap) so iOS lets it run. */
 try{
  if(!gzAudio.ctx&&window.HVEraContext){
   gzAudio.ctx=window.HVEraContext();
   var era=window.HVEraAudio(gzAudio.ctx);
   era.output.connect(gzAudio.ctx.destination);
   gzAudio.roarGain=gzAudio.ctx.createGain();gzAudio.roarGain.gain.value=0;
   gzAudio.themeGain=gzAudio.ctx.createGain();gzAudio.themeGain.gain.value=0;
   gzAudio.roarGain.connect(era.input);
   gzAudio.themeGain.connect(era.input);
   gzAudio.eraInput=era.input;
  }
  if(gzAudio.ctx&&gzAudio.ctx.state!=="running")gzAudio.ctx.resume();
  gzDecodeBufs();
 }catch(e){}
}
function gzRoute(el,gain){
 if(!el||el._gzRouted||!gzAudio.ctx||gzAudio.ctx.state!=="running")return false;
 try{
  var src=gzAudio.ctx.createMediaElementSource(el);
  src.connect(gain);el.volume=1;el._gzRouted=true;return true;
 }catch(e){return false;}
}
function gzSetVol(el,gain,v){
 v=Math.max(0,Math.min(1,v));
 /* v5.56 root fix: gzRoute returns false once routed, so the
    old code fell back to el.volume and the gain stayed at its
    first value. The theme starts at gain 0 and fades up, so
    it stayed silent forever. Once routed, always set gain. */
 if(el&&gain&&(el._gzRouted||gzRoute(el,gain))){
  gain.gain.value=v;el.volume=1;
 }else if(el)el.volume=v;
}
function gzPlayBuf(buf,vol,rate,delay,opts){
 opts=opts||{};
 if(document.hidden)return;
 /* v6.63: the beam voice was being crowded out by the
    4-source cap and smeared by the era muffle chain,
    so it read as the wrong sound. Priority voices
    (the beam) always play, direct to the destination
    with their own gain -- the clipped sample as-is. */
 if(gzAudio.sources.length>=4&&!opts.priority)return;
 if(!buf||!gzAudio.ctx||gzAudio.ctx.state!=="running")return;
 try{
  var src=gzAudio.ctx.createBufferSource();src.buffer=buf;
  src.playbackRate.value=rate||1;
  var g=gzAudio.ctx.createGain();g.gain.value=Math.min(1,vol);
  src.connect(g);
  g.connect(opts.direct?gzAudio.ctx.destination
   :(gzAudio.eraInput||gzAudio.ctx.destination));
  gzAudio.sources.push(src);
  src.onended=function(){var i=gzAudio.sources.indexOf(src);
   if(i>=0)gzAudio.sources.splice(i,1);};
  src.start(delay?gzAudio.ctx.currentTime+delay:0);
  return {src:src,gain:g};
 }catch(e){}
}
function gzBgmStop(on){
 if(on===gz.bgmStopped)return;
 gz.bgmStopped=on;
 if(window.HVBGM&&HVBGM.duckForGodzilla)HVBGM.duckForGodzilla(on);
}
function gzRoarOnce(leave){
 /* v5.99 (Shoma 15:05): no roar before the music. The
    Suite starts the moment he appears and the roar lands
    about 7 seconds into it, over the music. The leave
    roar remains. */
 if(leave?gz.roaredLeave:gz.roared)return;
 gzBgmStop(true);
 if(document.hidden)return; /* countdown pauses off-screen */
 if(!gzAudio.roar){
  if(!leave)gz.roarPending=true;
  gzLoadAudio();return;
 }
 if(leave)gz.roaredLeave=true;
 else{gz.roared=true;gz.roarIn=-1;gz.roarPending=false;}
 gzEnsureCtx();
 /* v6.11 (Shoma 2026-12-15 18:32): the roar gets a motion,
    timed from the sound itself -- head thrown up, jaw wide,
    chest swelled, arms spread, tail lashing */
 gz.roarT=0;
 gz.shake=Math.max(gz.shake,0.45*gzScreenVol(gz.x,gz.y));
 try{gzAudio.roar.currentTime=0;}catch(e){}
 gzSetVol(gzAudio.roar,gzAudio.roarGain,1.0);
 var pr=gzAudio.roar.play();if(pr&&pr.catch)pr.catch(function(){});
}
function gzAppearanceAudio(){
 if(gz.omenT>=0)return; /* v6.26: the omen comes first */
 gzBgmStop(true);
 gz.themeOn=true;gz.themeStarted=false;
 gz.roared=false;gz.roarIn=-1;gz.roarPending=false;
 if(!gzAudio.theme){gzLoadAudio();return;}
 try{gzAudio.theme.pause();gzAudio.theme.currentTime=0;}catch(e){}
 gzThemeStart(true);
}
function gzBeamSilence(){
 /* v5.93: after the snap-back the light is gone and the
    theme drops away -- silence, then the beam.
    v6.07: the silence now runs through impact and the
    stillness, ending only at the explosion. */
 return gz.act==="beam"&&gz.actPhase>=GZ_BEAM.hold&&
        gz.actPhase<GZ_BEAM.boom;
}
function gzThemeStart(instant){
 if(document.hidden)return;
 if(gz.omenT>=0)return; /* v6.26: no Suite during the omen */
 if(gzBeamSilence())return;
 if(!gz.themeOn||!gzAudio.theme)return;
 gzEnsureCtx();
 gzAudio.theme.loop=true;
 if(gzAudio.theme.paused){
  gzSetVol(gzAudio.theme,gzAudio.themeGain,instant?0.55:0);
  var pr=gzAudio.theme.play();
  if(pr&&pr.then)pr.then(function(){
   gz.themeStarted=true;
   if(!gz.roared&&gz.roarIn<0&&gz.mode!=="leave")gz.roarIn=7;
  }).catch(function(){gz.themeRetry=1;});
  else{
   gz.themeStarted=true;
   if(!gz.roared&&gz.roarIn<0&&gz.mode!=="leave")gz.roarIn=7;
  }
 }else{
  gz.themeStarted=true;
  if(!gz.roared&&gz.roarIn<0&&gz.mode!=="leave")gz.roarIn=7;
 }
 gzAudio.themeFade={to:0.55,t:0,keep:true};
}
function gzTheme(on){
 if(on===gz.themeOn&&on&&gzAudio.theme&&!gzAudio.theme.paused)return;
 gz.themeOn=on;
 if(on){
  gzBgmStop(true);
  if(!gzAudio.theme){gzLoadAudio();return;}
  gzThemeStart();
 }else if(gzAudio.theme){
  gzAudio.themeFade={to:0,t:0};
 }
}
function gzStopAudio(keepState){
 /* Closing the city pauses the Suite and the roar
    countdown where they are; reopening resumes them.
    A full stop (he has left) resets everything. */
 if(gzAudio.roar){gzAudio.roar.pause();
  if(!keepState){try{gzAudio.roar.currentTime=0;}catch(e){}}}
 if(gzAudio.theme){gzAudio.theme.pause();
  if(!keepState){try{gzAudio.theme.currentTime=0;}catch(e){}}}
 gzAudio.themeFade=null;gz.themeRetry=0;
 if(!keepState){
  gz.themeOn=false;gz.themeStarted=false;
  gz.roarIn=-1;gz.roarPending=false;gz.roarT=-1;
  gz.omenT=-1;gz.omenStep=0;gz.omenRoute=null;
 }
 gzBgmStop(false);
}
/* v5.64 (Shoma 08:51): leaving the app must silence Godzilla
   too -- theme, roar and beam/step/crash buffer sounds. The
   BGM duck is left as-is (BGM suspends itself off-screen);
   on return the theme resumes if he is still here, the roar
   is never replayed. */
function gzSuspendAudio(){
 gz.hidden=true;
 if(gzAudio.roar&&!gzAudio.roar.paused)gzAudio.roar.pause();
 if(gzAudio.theme&&!gzAudio.theme.paused)gzAudio.theme.pause();
 gzAudio.themeFade=null;
 gzAudio.sources.slice().forEach(function(src){
  try{src.stop();}catch(e){}});
 gzAudio.sources.length=0;
}
function gzResumeAudio(){
 if(!gz.hidden)return;
 gz.hidden=false;
 if(gz.mode==="absent"||gz.mode==="leave")return;
 if(gz.themeOn&&gzAudio.theme)gzThemeStart();
 /* music and the +7s roar countdown resume where they
    paused; no roar fires off-screen. */
}
document.addEventListener("visibilitychange",function(){
 if(document.hidden)gzSuspendAudio();else gzResumeAudio();
});
window.addEventListener("pagehide",gzSuspendAudio);
window.addEventListener("pageshow",gzResumeAudio);
/* ---------- destruction (visual only, never saved) ---------- */
function gzScreenVol(x,y){
 var p=proj(x,y,elevAt(x,y));
 var dx=Math.max(0,Math.max(-p[0],p[0]-viewW)),
     dy=Math.max(0,Math.max(-p[1],p[1]-viewH));
 var d=Math.hypot(dx,dy);
 return Math.max(0.12,1-d/420);
}
function gzSpawnDebris(x,y,n,spread,up){
 /* v5.99 (Shoma 2026-12-15 15:13): the particle-like
    grains looked buggy in his photo, so debris/dust
    particles are removed for now. Smoke, flame tongues,
    scorch and wrecks carry the destruction instead. */
}
function gzSpawnDust(x,y,n,big){}
function gzSmash(){
 if(gz.x<-1||gz.x>W+1||gz.y<-1||gz.y>H+1)return;
 kaijuBodyBump(gz,3.2);
 vehicleCrush(gz.x,gz.y,2.2,"godzilla");
 gzCrushAt(gz.x,gz.y,2.3);
 var cx=Math.round(gz.x),cy=Math.round(gz.y);
 for(var y=cy-3;y<=cy+3;y++)for(var x=cx-3;x<=cx+3;x++){
  var a=tile(x,y);if(!a||!a.b)continue;
  var key=x+","+y;if(gzHit[key])continue;
  var d=Math.hypot(x+0.5-gz.x,y+0.5-gz.y);
  if(d>2.1)continue;
  var px=(x+0.5-gz.x)+gz.hx*0.9,py=(y+0.5-gz.y)+gz.hy*0.9;
  gzAddHit(x,y,a,px,py,{source:"body",power:0.82});
  gzSpawnDebris(x+0.5,y+0.5,10,3.4,34);
  gzSpawnDust(x+0.5,y+0.5,4,true);
  gz.shake=Math.min(1.6,gz.shake+0.9*gzScreenVol(x,y));
  gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(x,y),0.92+rnd()*0.16);
 }
}
function gzPhysics(dt){
 var i,p;
 for(i=gzDebris.length-1;i>=0;i--){p=gzDebris[i];p.life+=dt;
  p.vz-=95*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;
  var g=elevAt(p.x,p.y)+2;
  if(p.z<g){p.z=g;p.vz*=-0.32;p.vx*=0.55;p.vy*=0.55;p.vr*=0.5;
   if(Math.abs(p.vz)<7)p.vz=0;}
  if(p.life>7)gzDebris.splice(i,1);}
 for(i=gzDust.length-1;i>=0;i--){p=gzDust[i];p.life+=dt;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz*=0.94;p.r+=dt*0.34;
  if(p.life>p.max)gzDust.splice(i,1);}
 for(i=gzFire.length-1;i>=0;i--){p=gzFire[i];p.life+=dt;
  if(p.life<0)continue; /* delayed smoke has not been born yet */
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  /* v5.82: damping is per-second, not per-frame. The old
     per-frame factors killed the mushroom stem's rise in a
     fraction of a second at 60fps, so no great cloud formed.
     Now the stem keeps rising for seconds and the cap spreads
     slowly over the town. */
  /* v5.94: flash/disc/ball/stem2/cap2 geometry is derived
     from age in the draw step (one timeline: flash ->
     fireball+disc -> orange mass -> thin stem -> flat
     curling cap), so the physics step only ages them and
     nothing drifts off the impact point. */
  if(p.kind==="flash"||p.kind==="disc"||p.kind==="ball"||
     p.kind==="stem2"||p.kind==="cap2"){}
  else if(p.kind==="cap"){p.vz*=Math.exp(-0.32*dt);p.r+=dt*0.07;}
  else if(p.kind==="stem"){p.vz*=Math.exp(-0.28*dt);p.r+=dt*0.05;}
  else if(p.kind==="ring"){p.r+=dt*3.2;}
  else{p.vz-=55*dt;if(p.z<elevAt(p.x,p.y)+2)p.z=elevAt(p.x,p.y)+2;}
  if(p.life>p.max)gzFire.splice(i,1);}
 for(i=gzPrints.length-1;i>=0;i--){gzPrints[i].life+=dt;
  if(gzPrints[i].life>26)gzPrints.splice(i,1);}
 Object.keys(gzHit).forEach(function(key){
  var hit=gzHit[key];hit.t+=dt;
  /* After he leaves, the town stands back up (regrow). */
  if(gz.mode==="absent"&&hit.t>2.2&&
     !(typeof KAIJU!=="undefined"&&KAIJU.some(function(k){
       return k.mode==="walk"||k.mode==="approach";}))){
   var xy=key.split(","),a=tile(+xy[0],+xy[1]);
   if(a&&a.b)a.b.grow=Math.min(a.b.grow,0.15);
   delete gzHit[key];
  }
 });
 /* v5.99: burnt ground stays while any kaiju is here;
    after they are gone it fades as the town recovers. */
 var _anyKaiju=(gz.mode==="walk"||gz.mode==="approach")||
  (typeof KAIJU!=="undefined"&&KAIJU.some(function(k){
   return k.mode==="walk"||k.mode==="approach";}));
 Object.keys(gzScorch).forEach(function(key){
  var sc=gzScorch[key];sc.age+=dt;
  if(!_anyKaiju&&sc.age>6){
   sc.s-=dt/28;
   if(sc.s<=0.02)delete gzScorch[key];
  }
 });
 Object.keys(gzRubble).forEach(function(key){
  var rb=gzRubble[key];rb.age+=dt;
  if(!_anyKaiju&&rb.age>6){
   rb.s-=dt/34;
   if(rb.s<=0.02)delete gzRubble[key];
  }
 });
 /* v5.90: seismic linger -- the ground keeps trembling
    after the foot lands, decaying slowly, not cut off */
 gz.shake*=Math.exp(-1.35*dt);if(gz.shake<0.01)gz.shake=0;
}
function gzFootPlant(){
 gz.stepSide*=-1;
 var side=gz.stepSide;
 var fx=gz.x+gz.hx*0.70+(-gz.hy)*0.68*side,
     fy=gz.y+gz.hy*0.70+(gz.hx)*0.68*side;
 var vol=gzScreenVol(gz.x,gz.y);
 /* v5.90 (Shoma 14:12): each step lands like a huge
    earthquake -- the real step sample pitched far down,
    then a delayed low rumble of the ground answering,
    a hard shake, dust bursting out and chunks kicked up */
 gzPlayBuf(gzAudio.stepBuf,1.0*vol,0.70+rnd()*0.06);
 gzPlayBuf(gzAudio.crashBuf,0.38*vol,0.52+rnd()*0.05,0.16);
 gz.shake=Math.min(2.0,gz.shake+1.05*vol);
 var _ft=tile(Math.floor(fx),Math.floor(fy));
 if(_ft&&(_ft.t==="sea"||_ft.t==="shore")){
  gzFire.push({kind:"splash",x:fx,y:fy,z:elevAt(fx,fy),
   vx:0,vy:0,vz:0,life:0,max:1.9,seed:rnd(),strength:0.55,scale:0.42});
  gzFire.push({kind:"ripple",x:fx,y:fy,z:elevAt(fx,fy),
   vx:0,vy:0,vz:0,life:0,max:3.6,seed:rnd(),strength:0.8,scale:1.7});
 }else gzSpawnDust(fx,fy,7,true);
 gzSpawnDebris(fx,fy,3,1.4,12);
 gzPrints.push({x:fx,y:fy,ang:Math.atan2(gz.hy,gz.hx),life:0,
  kind:"godzilla",side:side});
 if(gzPrints.length>60)gzPrints.shift();
 vehicleCrush(fx,fy,1.5,"godzilla");
 gzCrushAt(fx,fy,1.7);
}

/* v5.58 (Shoma 07:51-07:52): atomic breath the Godzilla
   Minus One way -- dorsal fins pop out one by one from the
   tail, glowing blue, the charge runs up to his head, then
   he fires and the impact is a mushroom-cloud blast. Plus a
   tail sweep that flattens buildings. Visual only; the
   saved town is never touched. Beam sound is a real sample
   (Kenney CC0 laserLarge + explosionCrunch, pitched down),
   never synthesised. */
function gzBlastAt(x,y,radius,power,big,attacker,dmg){
 cloudBlast(x,y,radius,power,big); /* v6.19: shockwave reaches the sky too */
 kaijuBlastHits(attacker,x,y,radius,dmg||0);
 gzScorchAdd(x,y,radius,power,big);
 gzTrampleAdd(x,y,radius,big?0.92:0.55);
 vehicleBlast(x,y,radius,power,big);
 vehicleBlastShips(x,y,radius);
 /* v6.12 (Shoma 18:55): the damage was only where it
    hit. The loop used to stop at +-3 tiles whatever
    the radius said; now it covers the whole radius,
    the core is pulverised (crush), and the outer ring
    topples a beat later as the shockwave reaches it. */
 var cx=Math.round(x),cy=Math.round(y),BR=Math.ceil(radius);
 for(var yy=Math.max(0,cy-BR);yy<=Math.min(H-1,cy+BR);yy++)
 for(var xx=Math.max(0,cx-BR);xx<=Math.min(W-1,cx+BR);xx++){
  var a=tile(xx,yy);if(!a||!a.b)continue;
  var d=Math.hypot(xx+0.5-x,yy+0.5-y);
  if(d>radius)continue;
  var key=xx+","+yy;
  var core=big&&d<radius*0.38;
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2;
  var delay=big?Math.max(0,d-1.8)*0.09:0;
  gzAddHit(xx,yy,a,px,py,{crush:core,source:"blast",
   delay:delay,power:core?1:Math.max(0.15,1-d/radius)});
  gzSpawnDebris(xx+0.5,yy+0.5,12,5.2,52);
 }
 gzSpawnDust(x,y,big?24:6,true);
 var nf=big?44:6; /* v5.97 freeze trim */
 for(var i=0;i<nf;i++){
  var ang=rnd()*6.28,sp=(0.4+rnd()*1.9)*power;
  gzFire.push({kind:"flame",x:x,y:y,z:elevAt(x,y)+6+rnd()*(big?72:22),
   vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,vz:(26+rnd()*52)*(big?1.55:1),
   r:(0.30+rnd()*0.46)*(big?1.7:1),life:0,max:1.0+rnd()*1.25});
 }
 if(big){
  /* v5.94 (Shoma 14:39, verbalised from the reference):
     the explosion is an instant, the mushroom is slow.
     (1) the whole screen blows out white; (2) a white
     fireball swells at the centre with a thin disc of
     cloud around it; (3) the ball cools white -> yellow
     -> orange, centre bright, rim dark, while the disc
     is pushed out into a shockwave ring; (4) the cooled
     ball becomes an orange mass of cloud; (5) a thin
     stem of smoke and dust connects it to the ground
     and keeps rising; (6) the cap spreads flat and wide,
     its rim curling under, colour running orange ->
     brown, and it hangs there long after the blast.
     Everything rises from the impact point -- never a
     screen-wide spread (v5.83). */
  var baseZ=elevAt(x,y);
  var blastScale=Math.max(1,radius/3.4); /* v6.12 visual reach */
  gzFire.push({kind:"flash",x:x,y:y,z:baseZ,seed:rnd(),
   life:0,max:1.15,scale:blastScale}); /* v6.29 fiercer */
  gzFire.push({kind:"disc",x:x,y:y,z:baseZ,life:0,max:3.2,
   scale:blastScale});
  gzFire.push({kind:"ball",x:x,y:y,z:baseZ,seed:rnd(),
   life:0,max:5.2,scale:blastScale});
  /* thin stem: puffs are born at the ground one after
     another for ~10s and each climbs to the cap underside,
     so the column stays connected ground-to-cap while it
     forms, then thins out under the hanging cap */
  for(i=0;i<56;i++){
   var sa=rnd()*6.28,sr=Math.pow(rnd(),0.6)*0.22;
   var sdelay=1.45+i*0.17;
   gzFire.push({kind:"stem2",ox:x,oy:y,baseZ:baseZ,
    ang:sa,rad:sr,seed:rnd(),r:0.32+rnd()*0.20,
    delay:sdelay,rise:5.2,life:-sdelay,max:5.2});
  }
  /* cap: one orange mass that rises, flattens and spreads;
     outer puffs end lower than the centre (rim curl) */
  for(i=0;i<42;i++){
   var ca2=rnd()*6.28,cr2=Math.pow(rnd(),0.62)*2.55;
   var cdelay=2.55+rnd()*1.2;
   gzFire.push({kind:"cap2",ox:x,oy:y,baseZ:baseZ,
    ang:ca2,rad:cr2,seed:rnd(),zoff:(rnd()-0.5)*13,
    r:0.52+rnd()*0.48,delay:cdelay,scale:blastScale,
    life:-cdelay,max:15.5-cdelay});
  }
 }
 if(gzFire.length>320)gzFire.splice(0,gzFire.length-320);
 gz.shake=Math.min(2.8,gz.shake+(big?2.3:1.0)*gzScreenVol(x,y));
 /* v6.45: the big blast speaks with the explosion
    clipped from Shoma's video, exactly at the blast
    instant (after tail-arrival + stillness); the crash
    sample is only the fallback if the clip is absent. */
 if(big&&gzAudio.explosionBuf)
  gzPlayBuf(gzAudio.explosionBuf,1.0*gzScreenVol(x,y),1.0);
 else
  gzPlayBuf(gzAudio.crashBuf,1.0*gzScreenVol(x,y),big?0.62:0.78+rnd()*0.1);
}
/* v6.10 (Shoma 2026-12-15 18:23): while the beam is
   being spat out, the buildings around the shaft are
   blown away too -- but they do not explode. Only the
   impact point explodes, after the stillness (v6.07).
   So the wake is toppling only: no blast, no flame, no
   scorch along the corridor. As the visible tip races
   mouth -> target (same reach curve as gzDrawBeam),
   every building whose centre lies within the corridor
   the tip has already passed is thrown sideways, away
   from the shaft with a forward push; cars and train
   cars in the corridor are launched the same way, with
   the burn vehicleLaunch would add taken back off. */
function gzBeamWake(ph,dt){
 if(ph<GZ_BEAM.fire||ph>GZ_BEAM.tail)return;
 var grow=Math.min(1,(ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire));
 var reach=Math.pow(grow,0.85);
 /* v6.22: the shaft may leave at an angle to the body,
    so the corridor starts under the actual mouth, not
    a fixed step in front of the chest. */
 var _mp=gzHeadPoint([0.62,0,2.10-0.05*gzJawDrop()]);
 var _lp=gzLeanPoint(gzHeadPose().lean,_mp[0],_mp[2]);
 var _mf=_lp[0]*GZ_SIZE;
 var sx=gz.x+gz.hx*_mf-gz.hy*_mp[1]*GZ_SIZE,
     sy=gz.y+gz.hy*_mf+gz.hx*_mp[1]*GZ_SIZE;
 var dx=gz.beamTx-sx,dy=gz.beamTy-sy;
 var len=Math.hypot(dx,dy)||1,fx=dx/len,fy=dy/len;
 var px=-fy,py=fx; /* ground perpendicular to the shaft */
 function nearBeam(cx,cy,radius){
  var u=((cx-sx)*dx+(cy-sy)*dy)/(len*len);
  if(u<0||u>reach)return null;
  var qx=sx+dx*u,qy=sy+dy*u;
  var dist=Math.hypot(cx-qx,cy-qy);
  if(dist>radius)return null;
  var side=(px*(cx-sx)+py*(cy-sy))>=0?1:-1;
  if(dist<0.12)side=((Math.round(cx*7+cy*13)%2)?1:-1);
  var bx=px*side*0.88+fx*0.42,by=py*side*0.88+fy*0.42;
  var bl=Math.hypot(bx,by)||1;
  return {qx:qx,qy:qy,dx:bx/bl,dy:by/bl,dist:dist};
 }
 var hitNew=false;
 var x0=Math.max(0,Math.floor(Math.min(sx,gz.beamTx)-4)),
     x1=Math.min(W-1,Math.ceil(Math.max(sx,gz.beamTx)+4)),
     y0=Math.max(0,Math.floor(Math.min(sy,gz.beamTy)-4)),
     y1=Math.min(H-1,Math.ceil(Math.max(sy,gz.beamTy)+4));
 for(var yy=y0;yy<=y1;yy++)for(var xx=x0;xx<=x1;xx++){
  var a=tile(xx,yy);if(!a||!a.b)continue;
  var key=xx+","+yy;if(gzHit[key])continue;
  /* v6.12 (Shoma 18:55): corridor 1.4 -> 2.6 tiles;
     the outer part topples a beat after the shaft
     passes, like the pressure wave arriving. */
  var nb=nearBeam(xx+0.5,yy+0.5,2.6);
  if(!nb)continue;
  if(gzAddHit(xx,yy,a,nb.dx,nb.dy,{source:"beam",
   delay:Math.max(0,nb.dist-1.4)*0.10,
   power:Math.max(0.08,1-nb.dist/2.6)}))hitNew=true;
 }
 function blowVehicle(v,radius,power,isTrain){
  if(v.state!=="drive")return;
  var nb=nearBeam(v.x,v.y,radius);
  if(!nb)return;
  vehicleLaunch(v,nb.qx-nb.dx*0.3,nb.qy-nb.dy*0.3,
   Math.max(0.65,power*(1.18-nb.dist*0.34)),false,isTrain);
  v.burn=0; /* blown away, not exploded: no fire */
  hitNew=true;
 }
 cars.forEach(function(car){blowVehicle(car,1.7,1.9,false);});
 trainCars.forEach(function(tc){
  if(tc.x>-90)blowVehicle(tc,1.9,1.9,true);});
 cloudBeamWake(sx,sy,dx,dy,reach,fx,fy,px,py,dt||0.016);
 if(hitNew){
  gz.shake=Math.min(2.2,gz.shake+0.45*gzScreenVol(gz.x,gz.y));
  if(ph-(gz.beamWakeSnd||0)>0.18){
   gz.beamWakeSnd=ph;
   gzPlayBuf(gzAudio.crashBuf,0.85*gzScreenVol(gz.x,gz.y),
    0.88+rnd()*0.14);
  }
 }
}
function gzPickBeamTarget(){
 /* v6.22 (Shoma 2026-12-15 19:38): the beam does not
    have to go straight ahead -- he may aim off to one
    side. Each shot picks an aim offset first: about a
    third of shots stay near the front, the rest aim
    27-59 degrees to either side. The BODY keeps facing
    his route (see gzUpdate); the head yaws to the
    target (gzHeadPose yaw), so the shaft still leaves
    from inside the mouth and never crosses behind his
    torso -- the v5.97 "ura kara deteru" failure was the
    head staying front while the shaft went sideways. */
 var aim;
 if(rnd()<0.32)aim=(rnd()-0.5)*0.42;          /* near front */
 else aim=(rnd()<0.5?-1:1)*(0.48+rnd()*0.55); /* off to a side */
 gz.beamAim=aim;
 /* v6.34 (Shoma 2026-12-15 20:39): the reach was too
    short. The impact point now sits about twice as far
    away -- preferred 24 tiles, allowed 15-32 -- so the
    shaft crosses a long stretch of town before it
    strikes. If no standing building lies that far in
    the aim direction (he is near the far edge, or that
    side is already rubble), fall back in steps to the
    longest shot the town still offers instead of
    dropping back to a short one. Charge, silence and
    impact timing are untouched.
    v6.35 (Shoma 2026-12-15 20:46): another 1.5x --
    preferred 36 tiles, allowed up to 48. The town is
    56x46, so a full 36 is only on offer when he stands
    toward one side aiming across; the stepped fallback
    keeps the longest shot the town still offers, and
    the no-building fallback is clamped inside town. */
 var tiers=[[22,48,36],[14,48,32],[8,48,24],[5,48,16]];
 for(var ti=0;ti<tiers.length;ti++){
  var best=null,bd=1e9;
  for(var y=0;y<H;y++)for(var x=0;x<W;x++){
   var a=tile(x,y);if(!a||!a.b||gzHit[x+","+y])continue;
   var dx=x+0.5-gz.x,dy=y+0.5-gz.y,d=Math.hypot(dx,dy);
   if(d<tiers[ti][0]||d>tiers[ti][1])continue;
   var dot=(dx*gz.hx+dy*gz.hy)/(d||1);
   var cross=(gz.hx*dy-gz.hy*dx)/(d||1);
   var rel=Math.atan2(cross,dot); /* signed angle off his facing */
   if(Math.abs(rel)>1.22)continue; /* never behind him */
   var score=Math.abs(d-tiers[ti][2])*0.8
            +Math.abs(rel-aim)*9+rnd()*1.1;
   if(score<bd){bd=score;best=[x+0.5,y+0.5];}
  }
  if(best)return best;
 }
 var ca=Math.cos(aim),sa=Math.sin(aim);
 /* no building left in range: still strike far, but
    keep the impact inside the town */
 return [Math.max(2,Math.min(W-2,gz.x+(gz.hx*ca-gz.hy*sa)*36)),
         Math.max(2,Math.min(H-2,gz.y+(gz.hx*sa+gz.hy*ca)*36))];
}
/* v5.93 (Shoma 14:33): the whole verbalised Minus One
   sequence at film pacing. Charge is about 20 seconds:
   blue light undulates from the tail tip and the dorsal
   rows rise one at a time, flickering like flame and
   lighting the smoke and dust blue; when every fin is
   lit he throws his head up, opens his jaw wide and
   inhales; all fins snap back at once, the light
   disappears, and there is silence while he compresses;
   at 20s the beam fires from inside his mouth, blasts on
   arrival at 20.32s, chews to 22.3s and recovers by
   23.2s. One timeline drives act update, fins, jaw, head
   pose, beam and sound order, so they cannot drift apart.
   v5.95 (Shoma 14:45): the silence between the gachan
   (snap-back) and firing was a little too long: 2.4s ->
   1.2s. The 20s charge is kept by stretching the fin
   rise by the same 1.2s (rows spread over 14.4s, all lit
   at 16.2s, inhale still 2.6s to the snap at 18.8s).
   v5.98 (Shoma 14:54): another 0.3s tighter -- silence
   1.2s -> 0.9s, fin rise stretched by 0.3s (rows over
   14.7s, all lit 16.5s, inhale 2.6s to snap at 19.1s,
   fire still at 20.0s).
   v6.05 (Shoma 17:42-17:43): the beam reached its
   target too fast -- it should take a full second from
   firing to impact. Travel time fire->hit 0.32s -> 1.0s.
   v6.07 (Shoma 17:54): in the film the beam strikes,
   there is a brief stillness, and only then does it
   explode -- and by then he has finished spitting the
   beam out. It no longer chews the impact point while
   exploding. Fire 20.0 -> hit 21.0 -> the shaft's tail
   leaves his mouth and the beam is fully expelled by
   21.22 -> stillness (impact point only smoulders, theme
   still down, beam sound cut) -> explosion at 21.58,
   0.58s after impact and 0.36s after the beam is gone.
   Recovery to 22.48 while the mushroom rises. */
/* v6.41 (Shoma 21:24): the beam is a stream of matter,
   so it has a head AND a tail. Emission runs fire->end
   (the last of it leaves the mouth at end), the head
   reaches the target at hit, and the tail then travels
   the same path at the same speed, arriving at tail.
   The shaft never vanishes mid-flight: it shortens from
   the mouth end as the tail advances, and only after
   the tail arrives does the stillness run to the boom. */
/* v6.45 (Shoma 21:44-21:49): the fin timing measured
   from his video, whole charge lengthened to match --
   16 rows from 0 to 19.0s, 1.6s all-lit, inhale 2.6s,
   gachan, 0.55s silence, fire at 23.75s. Beam tail
   arrival + stillness -> boom is unchanged. */
/* v6.62 (Shoma 23:57): the all-lit pause before the
   inhale was a little long -- 1.6s -> 0.9s, everything
   after it shifted with it, inhale/silence/fire kept. */
var GZ_BEAM={fin:19.9,hold:22.5,fire:23.05,hit:24.05,end:24.27,
 tail:25.27,boom:25.63,dur:26.53};
/* v5.93 (Shoma 14:32): the head was far too large for the
   body, and the inhale was missing. All head geometry is
   authored in the old local coordinates, then scaled to
   Minus One proportions around the neck pivot. The same
   pose drives the skull, jaw, eye and beam origin: after
   the fins charge he throws his head up and takes a big
   breath, holds it through the snap-back, then lowers
   his head to compress and fire from inside the mouth. */
/* v6.06 (Shoma 2026-12-15 17:43): the head was still far
   too big. It became one third of its v6.05 size
   (0.72 -> 0.24 in every dimension: skull, jaw, teeth,
   spikes and segment widths all pass through this scale),
   carried at the top of a neck extended upward from where
   the old head sat.
   v6.07 (Shoma 17:55): that overshot -- the top reach of
   the neck is removed and the head is twice the v6.06
   size (0.24 -> 0.48), seated where that top reach was. */
var GZ_HEAD_SCALE=1; /* v6.38: head verts are body-local */
/* v6.41 (Shoma 2026-12-15 21:19): twice the size, and
   no inherited squash. The projection still carried the
   old suit-body deformation (length x1.10, width x0.92,
   height x0.96), which flattened the reference model
   side-to-side -- his "front view looks flat" was real:
   width/height was 0.96 of the model's own ratio and
   length was stretched. Now one uniform GZ_SIZE=2 in
   every axis, so the model keeps its own proportions
   at double size. Stride, footprints, crush radii,
   label height and the beam corridor mouth point are
   scaled to match below. */
var GZ_SIZE=2;
/* v5.96 (Shoma 14:47): the head grew out of the front/side
   of the chest -- its pivot sat forward of the chest top
   (x 0.84) and below it (z 1.72 vs chest top ~1.81), so
   the skull emerged horizontally instead of sitting on
   the body. The pivot now sits back over the chest top
   and above it (x 0.50, z 1.88): skull back x~0.44,
   snout x~0.98, crown z~2.15, centred on y=0. The beam
   origin passes through this same transform, so the
   mouth, glow and shaft move with the head. */
var GZ_HEAD_SRC_PIVOT=[0.35,0,1.95]; /* v6.39 neck pivot, body-local */
var GZ_HEAD_PIVOT=[0.35,0,1.95];     /* v6.39: in the reference neck */
/* v5.96 (Shoma 14:48): the face read flattened/crushed.
   Height stays at the small Minus One scale, but the
   head is stretched front-to-back (depth x1.22) and
   widened side-to-side (x1.28) inside the same rigid
   transform, so brow, cheek, jaw and snout gain real
   volume instead of reading as a flat profile slab.
   Skull length ~0.54 -> ~0.66, half-width ~0.137 ->
   ~0.175; crown height is unchanged. */
/* v6.06: width stretch eased 1.28 -> 1.02 as well -- the
   face parts were so big the head read blobby (Shoma
   17:44); a narrower skull with finer parts is the
   delicate Minus One face, not a lump. */
var GZ_HEAD_DEPTH=1,GZ_HEAD_WIDTH=1; /* v6.38: no shape stretch */
/* v6.39 (Shoma 2026-12-15 21:10): Godzilla is now the
   reference model whole -- Minus One Godzilla by
   irons3th (Sketchfab, CC BY 4.0; credit in Settings),
   the GLB Shoma handed over. The shape is not rebuilt:
   one uniform scale/translation into body-local units
   (x forward, y side, z up; dorsal top z 2.44, nose
   x 0.75, tail tip x -3.51) and face reduction only
   where the silhouette does not move (body 8902 faces
   by group trunk / legs / arms / tail / dorsal rows,
   head 2905 + teeth/eyes/tongue/mouth). Parts were
   split on the model's own components, so legs, arms,
   tail and the 93 dorsal plates animate as pieces in
   gzDrawBody: gait, L-bent arms, tail spine, stepped
   fin pop/glow, chest-out arch, firing hunch, roar,
   idle life and charge tremor. Colour is the existing
   grey-leaning-black palette: the reference carries
   its colour in a texture, which the flat canvas
   cannot carry, and its near-black would crush to a
   silhouette against the town. */
var GZ_HEAD_PALETTE=["#552627","#3c3c3e","#2a292b","#515052","#474648","#37373a","#180e12","#492122","#673530","#c8bba1","#211b19","#ca9e4d","#a83f25","#1c1512","#121013"];
var GZ_HEAD_MESH={skull:{v:[0.551,-0.1065,2.133,0.5553,-0.1052,2.1356,0.5544,-0.1055,2.1231,0.6106,-0.0636,2.1138,0.6116,-0.061,2.1129,0.6079,-0.066,2.1251,0.6079,-0.066,2.1251,0.6187,-0.0749,2.1115,0.6041,-0.0834,2.1321,0.5998,-0.0774,2.1389,0.603,-0.0737,2.1346,0.5964,-0.0762,2.1389,0.5984,-0.0904,2.1372,0.5908,-0.0932,2.136,0.6429,-0.0547,2.1033,0.6356,-0.0472,2.105,0.6123,-0.0517,2.1129,0.6132,-0.0519,2.1129,0.6209,-0.0659,2.0879,0.5789,-0.0932,2.1101,0.5466,-0.1046,2.1084,0.5414,-0.1127,2.1186,0.5784,-0.1018,2.0985,0.5356,-0.1173,2.1029,0.5671,-0.0994,2.0906,0.5581,-0.1026,2.0838,0.59,-0.0764,2.0688,0.5631,-0.1076,2.083,0.6195,-0.0641,2.0732,0.627,-0.0726,2.0698,0.5551,-0.1092,2.0724,0.6055,-0.0736,2.0588,0.6295,-0.0577,2.0597,0.6346,-0.0584,2.0744,0.6344,-0.0292,2.0494,0.5811,-0.0453,2.0587,0.5961,-0.0017,2.0341,0.5622,-0.0432,2.0463,0.5846,0.0002,2.0305,0.6551,-0.0458,2.0487,0.6476,-0.0078,2.0358,0.6479,0.0134,2.038,0.5811,0.0453,2.0587,0.5622,0.0432,2.0463,0.5367,0.0987,2.0622,0.6344,0.0292,2.0494,0.6842,-0.0301,2.0366,0.6782,-0.0136,2.0347,0.6551,0.0458,2.0487,0.6727,0.0003,2.0323,0.678,0.0151,2.0351,0.683,0.0074,2.0272,0.6835,-0.0075,2.0271,0.6842,0.0301,2.0366,0.6947,0.01,2.0275,0.702,0.0246,2.0414,0.695,-0.0087,2.0271,0.6987,-0.0311,2.0487,0.7124,0,2.052,0.707,-0.006,2.0405,0.7014,-0.0286,2.0589,0.6714,-0.0483,2.0533,0.7,-0.0221,2.0661,0.699,-0.0337,2.0619,0.6795,-0.0485,2.0744,0.7033,-0.0071,2.0622,0.6962,-0.0156,2.0652,0.6865,-0.0367,2.0775,0.6881,-0.025,2.0716,0.673,-0.0336,2.0835,0.6967,0.0322,2.0498,0.7014,0.0286,2.0589,0.6962,0.0155,2.0657,0.7012,0.0203,2.0659,0.6965,0.0076,2.0625,0.6407,-0.0426,2.1296,0.6279,-0.0438,2.1291,0.6507,-0.0426,2.1249,0.6921,-0.0303,2.0969,0.7021,-0.026,2.0926,0.7118,-0.0144,2.09,0.714,-0.0077,2.0913,0.7135,0,2.0912,0.714,0.0077,2.0914,0.7119,0.0142,2.0909,0.6998,0.027,2.0959,0.6849,0.0325,2.1058,0.6662,0.0394,2.1166,0.651,0.0431,2.1251,0.6407,0.0426,2.1296,0.6288,0.0436,2.1296,0.6185,0.0532,2.1155,0.6171,0.0529,2.1152,0.6365,0.047,2.1049,0.6269,-0.05,2.1238,0.6269,0.0521,2.1251,0.673,0.0336,2.0835,0.6882,0.025,2.0716,0.5784,0.1018,2.0985,0.5466,0.1046,2.1084,0.5757,0.0922,2.1221,0.6346,0.0584,2.0743,0.6195,0.0641,2.0732,0.6213,0.0659,2.0881,0.6123,0.0788,2.1257,0.59,0.0764,2.0688,0.5631,0.1076,2.083,0.5671,0.0994,2.0906,0.627,0.0726,2.0698,0.6295,0.0577,2.0597,0.6714,0.0483,2.0533,0.6055,0.0736,2.0588,0.5551,0.1092,2.0724,0.5989,0.09,2.1374,0.5908,0.0932,2.136,0.5414,0.1127,2.1186,0.5356,0.1173,2.1029,0.5581,0.1026,2.0838,0.551,0.1065,2.133,0.5553,0.1052,2.1356,0.5544,0.1055,2.1231,0.6306,0.0708,2.1068,0.5964,0.0762,2.139,0.5964,0.0762,2.139,0.6031,0.0729,2.1353,0.6068,0.0717,2.1331,0.6104,0.0667,2.1266,0.6124,0.0656,2.1154,0.6165,0.0591,2.1151,0.6453,0.0536,2.1022,0.699,0.0337,2.0619,0.6782,0.049,2.075,0.6865,0.0367,2.0775,0.5919,0.1145,2.1565,0.5976,0.077,2.1432,0.6156,0.0933,2.1561,0.6271,0.0618,2.1419,0.6397,0.0546,2.1281,0.6846,0.043,2.1026,0.633,0.0876,2.1473,0.6389,0.0716,2.1382,0.6511,0.0705,2.1324,0.6779,0.0575,2.1221,0.6908,0.0529,2.104,0.6775,0.052,2.1711,0.6726,0.0454,2.1827,0.6618,0.0728,2.1874,0.6782,0.0583,2.1605,0.6503,0.0865,2.1588,0.7208,0.0488,2.1433,0.6951,0.0614,2.1562,0.684,0.0634,2.1261,0.6974,0.0647,2.1357,0.6663,0.0611,2.1488,0.7146,0.0551,2.1149,0.7236,0.0526,2.1281,0.7275,0.041,2.1357,0.732,0.0292,2.1476,0.7157,0.0338,2.1556,0.7243,0.0168,2.1616,0.7027,0.0209,2.1697,0.7416,0.0253,2.1348,0.7307,0.0334,2.1091,0.7391,0.0308,2.1138,0.7478,0.0134,2.1111,0.7356,0.0153,2.1396,0.7191,-0.015,2.1646,0.746,0.0038,2.1505,0.7453,0.0077,2.1288,0.7419,-0.0103,2.1463,0.7461,-0.0172,2.1081,0.7326,-0.0175,2.095,0.7246,-0.017,2.0993,0.7269,-0.0297,2.0981,0.7438,-0.0217,2.1297,0.7356,-0.0153,2.1391,0.731,-0.0302,2.1452,0.6994,-0.0323,2.1669,0.7379,-0.0329,2.1223,0.7267,-0.0397,2.1349,0.6975,-0.0214,2.1701,0.7109,-0.0539,2.1112,0.6989,-0.0509,2.1086,0.7193,-0.0398,2.1007,0.724,-0.049,2.1278,0.7207,-0.0479,2.1442,0.7306,-0.032,2.108,0.6755,-0.0347,2.1745,0.6795,-0.0235,2.1818,0.6725,-0.0448,2.1806,0.6606,-0.0559,2.1907,0.6603,-0.0745,2.1855,0.6267,-0.0924,2.1783,0.6423,-0.0535,2.1963,0.6518,-0.0399,2.1979,0.6353,-0.0609,2.2041,0.6148,-0.0737,2.2164,0.6201,-0.084,2.204,0.6267,-0.0599,2.1416,0.5991,-0.076,2.1425,0.5917,-0.1148,2.1563,0.643,-0.0545,2.1259,0.6541,-0.0828,2.1595,0.6168,-0.0847,2.1359,0.6357,-0.0763,2.1396,0.6528,-0.0673,2.1297,0.6749,-0.052,2.1187,0.6597,-0.0645,2.1391,0.6771,-0.0588,2.1587,0.6774,-0.0514,2.1683,0.6915,-0.0409,2.0956,0.6903,-0.053,2.1052,0.6872,-0.0603,2.1247,0.686,-0.0629,2.1502,0.7002,-0.0634,2.1344,0.6989,-0.0553,2.1578,0.7085,-0.0295,2.0901,0.7103,-0.0412,2.0931,0.7214,-0.0128,2.0916,0.7181,-0.0292,2.0957,0.6272,0.0913,2.1821,0.6002,0.1067,2.2016,0.6203,0.084,2.2038,0.5324,0.1299,2.1923,0.5691,0.1167,2.1457,0.5185,0.1173,2.1442,0.6423,0.0534,2.1963,0.6611,0.0558,2.1916,0.6355,0.0604,2.2042,0.6147,0.0738,2.2165,0.7008,0.0098,2.1785,0.6744,0.0357,2.175,0.6795,0.0228,2.1825,0.6894,0.0343,2.1728,0.736,0.0173,2.0942,0.7441,-0.0039,2.0962,0.7262,0.0125,2.0994,0.7237,0.0266,2.0973,0.7212,0.0129,2.0916,0.7245,0.0348,2.0997,0.7179,0.0265,2.0977,0.709,0.0425,2.094,0.7069,0.031,2.0929,0.7093,0.0533,2.1091,0.699,0.0518,2.1086,0.5691,-0.1167,2.1457,0.5185,-0.1173,2.1442,0.5324,-0.1299,2.1923,0.6002,-0.1067,2.2016,0.6503,-0.0231,2.2673,0.6531,-0.0063,2.2454,0.6416,-0.0214,2.2663,0.6222,-0.0146,2.282,0.6558,-0.0018,2.2529,0.6375,-0.0022,2.2894,0.6383,0.012,2.2637,0.5998,-0.0171,2.2978,0.6297,-0.0032,2.2888,0.6165,-0.0009,2.3021,0.6024,0.0153,2.2959,0.6188,0.0191,2.2871,0.6284,0.0244,2.2917,0.6399,0.0227,2.2663,0.5902,0.024,2.3035,0.6066,-0.0031,2.3158,0.5991,-0.0072,2.3072,0.5918,-0.0027,2.3133,0.5873,0.0177,2.3071,0.6138,-0.033,2.2809,0.6035,-0.0352,2.3055,0.5914,-0.0289,2.303,0.568,-0.0017,2.3283,0.5751,-0.0198,2.308,0.5873,-0.0227,2.3075,0.5804,-0.0359,2.3106,0.5661,-0.0056,2.3209,0.5704,-0.0352,2.3175,0.556,-0.0135,2.3133,0.5557,-0.0205,2.3103,0.5613,-0.0262,2.3272,0.5641,-0.0332,2.3097,0.5368,-0.022,2.3108,0.5181,-0.0131,2.3156,0.5171,-0.0279,2.3105,0.5339,-0.0261,2.312,0.5444,-0.0269,2.3204,0.5663,-0.041,2.3081,0.5493,-0.0474,2.2995,0.5595,-0.0627,2.3002,0.5609,-0.0484,2.3042,0.5639,-0.0543,2.3081,0.5473,-0.0313,2.3128,0.5451,-0.0418,2.3177,0.5443,-0.0411,2.3037,0.5657,-0.0624,2.3047,0.5699,-0.0506,2.2988,0.56,-0.0659,2.2882,0.5626,-0.0866,2.2908,0.5476,-0.0689,2.3094,0.5634,-0.0851,2.2827,0.5975,-0.068,2.2776,0.605,-0.0558,2.2768,0.5981,-0.0549,2.2869,0.5905,-0.0485,2.2943,0.6165,-0.0541,2.2836,0.628,-0.0421,2.2599,0.6465,-0.0384,2.2503,0.6437,-0.0429,2.2606,0.5721,-0.0945,2.2498,0.5409,-0.1026,2.2689,0.512,-0.0992,2.2875,0.6185,-0.0608,2.2602,0.6411,-0.0512,2.249,0.6486,-0.0285,2.2441,0.6633,-0.0041,2.2495,0.6671,-0.0006,2.2317,0.6555,-0.0162,2.2439,0.6567,-0.0338,2.2348,0.6456,-0.039,2.235,0.6558,-0.0398,2.229,0.6677,-0.0199,2.2438,0.6664,-0.0095,2.2271,0.6556,-0.0228,2.2373,0.6628,-0.0331,2.2393,0.6631,-0.02,2.2304,0.6705,-0.025,2.2168,0.6774,-0.0191,2.2035,0.6792,-0.0099,2.1922,0.6784,-0.0281,2.198,0.6831,-0.0029,2.2162,0.6752,-0.0192,2.1944,0.6592,-0.0307,2.195,0.6531,-0.0464,2.2086,0.6452,-0.0584,2.2181,0.6364,-0.0638,2.2146,0.6861,0,2.1887,0.6856,0.0001,2.1889,0.6852,0.0056,2.1967,0.6761,0.0175,2.1947,0.6618,0.029,2.1944,0.6527,0.0375,2.1977,0.6613,0.0562,2.2165,0.6701,0.043,2.2257,0.6652,0.0139,2.2289,0.6785,0.0209,2.2009,0.67,0.0237,2.217,0.6555,0.0218,2.2376,0.6627,0.0303,2.2401,0.6564,0.0322,2.2355,0.6558,0.0393,2.229,0.6673,0.0165,2.245,0.6455,0.0389,2.235,0.6543,0.0174,2.2442,0.641,0.0508,2.2493,0.6468,0.0614,2.2448,0.6513,0.0507,2.2134,0.6259,0.0388,2.2059,0.6348,0.0778,2.2366,0.6363,0.0629,2.2152,0.6112,0.0711,2.2334,0.6285,0.0418,2.2594,0.6305,0.031,2.2635,0.6187,0.0611,2.2598,0.5997,0.0643,2.2779,0.6056,0.0732,2.2525,0.5804,0.0802,2.2719,0.6035,0.0522,2.2803,0.6147,0.0512,2.286,0.5865,0.0403,2.2938,0.5625,0.0783,2.2891,0.5604,0.0652,2.2876,0.5654,0.0564,2.3051,0.5742,0.0413,2.2981,0.591,0.035,2.2913,0.5595,0.0582,2.3002,0.5608,0.0492,2.3083,0.5612,0.0498,2.3101,0.5564,0.0466,2.3042,0.5898,0.0397,2.2971,0.5928,0.0388,2.295,0.5489,0.0478,2.2998,0.5424,0.0409,2.3047,0.5632,0.0366,2.3076,0.5765,0.0308,2.3144,0.5635,0.0316,2.3122,0.5438,0.0369,2.3163,0.5494,0.0355,2.3196,0.5414,0.031,2.3179,0.5555,0.0205,2.3102,0.5349,0.0229,2.3114,0.5445,0.0221,2.3205,0.5123,0.0338,2.3112,0.5081,0.0462,2.303,0.527,0.048,2.3043,0.5125,0.0413,2.327,0.5174,0.024,2.3095,0.5212,0.0181,2.3198,0.5182,0.017,2.3117,0.5369,0.019,2.3108,0.543,0.0034,2.3209,0.5565,0.0148,2.3142,0.5755,0.0173,2.308,0.5592,0.0199,2.3274,0.5671,0.005,2.3169,0.614,0.0326,2.2795,0.6046,0.0291,2.3051,0.598,0.0409,2.2864,0.6547,0.0027,2.2434,0.6524,0.0184,2.2573,0.6499,0.0196,2.2692,0.6434,0.0398,2.2624,0.6484,0.0272,2.2443,0.6574,0.0099,2.2412,0.6592,-0.0025,2.2535,0.6591,-0.0025,2.2538,0.6641,0.0012,2.2505,0.6966,-0.0135,2.1793,0.6938,-0.0001,2.186,0.459,0.066,2.3,0.4826,0.0513,2.2989,0.4578,0.0591,2.2864,0.4338,0.0532,2.2773,0.4544,0.047,2.3017,0.409,0.0475,2.306,0.4498,0.032,2.3015,0.3983,0.043,2.2983,0.4326,0.0682,2.2868,0.4344,0.0647,2.2724,0.4215,0.0736,2.2612,0.3991,0.0496,2.2969,0.4178,0.048,2.2798,0.4148,0.0689,2.2716,0.3756,0.0535,2.2809,0.3865,0.0519,2.2628,0.4181,0.0388,2.2844,0.3889,0.0358,2.2648,0.4114,0.0584,2.2626,0.4059,0.0307,2.278,0.3856,0.0248,2.264,0.3615,0.0312,2.2526,0.3765,0.0274,2.2753,0.3776,0.0287,2.2468,0.3622,0.0123,2.2395,0.3591,0.0037,2.2516,0.3735,0.0469,2.2356,0.39,0.0676,2.243,0.3862,0.0671,2.2316,0.3925,0.0741,2.2653,0.3823,0.0761,2.2405,0.3918,0.0755,2.2456,0.3721,0.0754,2.2175,0.3735,0.0721,2.2259,0.3906,0.0746,2.2353,0.4122,0.0691,2.2624,0.4058,0.0932,2.2618,0.4257,0.0835,2.2506,0.4599,0.0739,2.2853,0.4618,0.0852,2.2818,0.4517,0.0903,2.2651,0.4607,0.1017,2.2488,0.4889,0.115,2.2511,0.4728,0.0634,2.293,0.4656,0.0943,2.2639,0.463,0.1097,2.2684,0.4842,0.0985,2.2685,0.49,0.0854,2.2825,0.458,0.0876,2.2939,0.47,0.0858,2.3015,0.488,0.1027,2.2874,0.5349,0.0758,2.2926,0.5373,0.0871,2.294,0.5183,0.0821,2.2895,0.5048,0.0745,2.2982,0.506,0.0581,2.3005,0.513,0.0944,2.2885,0.5543,0.1008,2.266,0.5812,0.0928,2.2261,0.5426,0.0648,2.3039,0.5477,0.0619,2.3094,0.5175,0.0751,2.3145,0.5351,0.053,2.3129,0.5331,0.0525,2.3026,0.508,0.0567,2.3124,0.504,0.078,2.3096,0.491,0.0558,2.3073,0.4846,0.0575,2.3054,0.4885,0.0369,2.3133,0.4938,0.04,2.3199,0.4746,0.0264,2.3063,0.4989,0.0266,2.3052,0.4583,0.0437,2.3187,0.4752,0.0192,2.3077,0.4491,0.0223,2.3185,0.4998,0.0052,2.3147,0.4962,0.0208,2.3089,0.4804,0.0107,2.3107,0.4511,0.0174,2.303,0.4484,0.0267,2.3009,0.4492,0.0076,2.3052,0.4669,0.0074,2.318,0.4669,-0.0011,2.3326,0.4647,0,2.3232,0.4377,-0.0013,2.3264,0.4696,-0.0117,2.3106,0.4747,-0.0265,2.3066,0.4984,-0.0274,2.3068,0.4492,-0.0092,2.3053,0.4406,-0.001,2.309,0.4509,-0.0197,2.3026,0.3902,-0.0021,2.3063,0.3892,0.0013,2.3027,0.4052,0.0062,2.2899,0.4026,-0.0035,2.2896,0.4261,0.0245,2.304,0.4293,0.0255,2.2878,0.3962,0.0278,2.2866,0.4069,0.0222,2.2775,0.4088,-0.0107,2.2897,0.3762,-0.0004,2.279,0.3873,0.0064,2.2697,0.384,-0.0041,2.2691,0.4069,-0.0228,2.2775,0.3857,-0.0256,2.264,0.377,-0.0303,2.2751,0.3552,-0.0046,2.2491,0.3644,-0.0136,2.2416,0.3759,-0.0247,2.2479,0.3615,-0.0354,2.2526,0.3886,-0.0364,2.265,0.4069,-0.033,2.2783,0.3962,-0.032,2.2865,0.3737,-0.0555,2.2788,0.3876,-0.054,2.2831,0.3882,-0.0551,2.2634,0.4194,-0.0505,2.2756,0.3727,-0.0338,2.2423,0.3801,-0.0524,2.253,0.4222,-0.0366,2.2858,0.42,-0.054,2.2863,0.3735,-0.0511,2.2352,0.4552,-0.0518,2.2905,0.3863,-0.0671,2.2315,0.3823,-0.0761,2.2405,0.3901,-0.0676,2.2431,0.4126,-0.0642,2.2616,0.4537,-0.049,2.3027,0.4852,-0.0506,2.2998,0.4608,-0.0467,2.319,0.4882,-0.0406,2.3134,0.3925,-0.0741,2.2653,0.4329,-0.0572,2.2759,0.3918,-0.0755,2.2456,0.3906,-0.0746,2.2353,0.3976,-0.0841,2.2351,0.4219,-0.0748,2.2592,0.4067,-0.0911,2.229,0.4257,-0.0885,2.2506,0.4057,-0.0969,2.2618,0.4638,-0.0894,2.2811,0.4599,-0.0748,2.2853,0.4027,-0.1065,2.2234,0.4184,-0.0968,2.2223,0.4626,-0.1041,2.2464,0.461,-0.0972,2.2577,0.4545,-0.0913,2.2658,0.4011,-0.1004,2.2126,0.4639,-0.1131,2.2651,0.4847,-0.1002,2.2676,0.4846,-0.1092,2.2865,0.4912,-0.093,2.283,0.4887,-0.1151,2.2511,0.4474,-0.11,2.222,0.47,-0.0902,2.3013,0.458,-0.0938,2.2938,0.47,-0.0713,2.294,0.4592,-0.0631,2.2861,0.474,-0.058,2.2949,0.4846,-0.0575,2.3054,0.491,-0.0558,2.3073,0.5058,-0.0581,2.3004,0.459,-0.0661,2.3,0.5053,-0.0788,2.2978,0.5178,-0.0815,2.3144,0.5041,-0.0853,2.3096,0.5426,-0.0695,2.3039,0.5185,-0.0843,2.2895,0.5351,-0.0773,2.2927,0.5373,-0.0931,2.2929,0.5208,0.1076,2.2327,0.537,0.1138,2.2241,0.4969,0.1187,2.2146,0.502,0.1256,2.1975,0.5261,0.1056,2.2578,0.5158,0.1111,2.1258,0.4822,0.1272,2.1503,0.4853,0.1155,2.1082,0.4944,0.1146,2.1136,0.516,0.1119,2.1258,0.479,0.1211,2.0991,0.4667,0.1227,2.1274,0.4683,0.1259,2.0845,0.4683,0.1259,2.0845,0.4453,0.1342,2.1421,0.4531,0.1309,2.1734,0.4479,0.1569,2.1302,0.4295,0.1335,2.1418,0.4037,0.1311,2.1403,0.4303,0.1509,2.136,0.4356,0.1345,2.1241,0.4487,0.1103,2.2221,0.4211,0.1103,2.2158,0.3999,0.1177,2.1677,0.3764,0.0832,2.2179,0.3981,0.0834,2.235,0.4098,0.0894,2.2289,0.4166,0.0944,2.2223,0.3649,0.1053,2.1753,0.3631,0.0718,2.213,0.363,0.0894,2.2175,0.4028,0.1027,2.2246,0.3996,0.0967,2.2142,0.3802,0.1038,2.2008,0.358,0.0919,2.1787,0.3574,0.0967,2.1934,0.3434,0.1077,2.1801,0.3581,0.0762,2.1848,0.34,0.0824,2.1657,0.3717,0.0882,2.2058,0.3616,0.0812,2.2081,0.3452,0.0701,2.186,0.3375,0.0611,2.1828,0.3364,0.0678,2.1688,0.3077,0.0803,2.1723,0.3132,0.076,2.1929,0.3262,0.0444,2.179,0.3082,0.0565,2.1491,0.3358,0.0527,2.1862,0.3106,0.0423,2.168,0.3593,0.0428,2.2182,0.3344,0.0458,2.1994,0.3352,0.0699,2.205,0.3545,0.0629,2.2221,0.3094,-0,2.2126,0.2826,0,2.1995,0.3019,0.0154,2.1826,0.3218,0.011,2.2163,0.3464,0.0203,2.2178,0.3657,0.0295,2.2271,0.3432,0.0217,2.2036,0.3327,0.0281,2.2029,0.2862,-0.0024,2.1721,0.3,0.0256,2.1699,0.2896,0,2.1653,0.3003,0.0305,2.1849,0.3006,0.0394,2.1824,0.3001,0.0291,2.1579,0.2915,0.0366,2.1661,0.2552,-0.0004,2.1458,0.301,-0.0263,2.1694,0.2853,0.0498,2.1356,0.2467,0.0056,2.1218,0.261,-0.0149,2.1364,0.3001,-0.0292,2.1579,0.3107,-0.0423,2.168,0.3077,-0.0571,2.1483,0.3379,-0.067,2.1827,0.3408,-0.0775,2.1701,0.3578,-0.0804,2.1844,0.326,-0.0445,2.1791,0.3362,-0.0524,2.1871,0.3132,-0.0717,2.1563,0.3057,-0.0866,2.1703,0.2177,-0.0332,2.083,0.2341,-0.0307,2.1067,0.2556,-0.0183,2.1191,0.253,-0.0557,2.0909,0.2791,-0.0531,2.111,0.2849,-0.0494,2.1356,0.3103,-0.0815,2.1439,0.3568,-0.0962,2.1757,0.3205,-0.0889,2.1567,0.2929,-0.0704,2.1184,0.2945,-0.0873,2.1007,0.3633,-0.1085,2.1722,0.3587,-0.101,2.1626,0.3407,-0.0989,2.1557,0.2904,-0.1126,2.0776,0.2581,-0.1075,2.0656,0.2414,-0.1381,2.0528,0.236,-0.1298,2.0266,0.2386,-0.1201,2.0298,0.2178,-0.1388,2.0072,0.3325,-0.1266,2.0815,0.2192,-0.156,2.0243,0.2298,-0.1649,2.0133,0.2971,-0.15,2.0389,0.2322,-0.1652,1.9893,0.2258,-0.1586,2.0011,0.2408,-0.184,1.9695,0.2334,0.2735,1.8886,0.2406,0.2949,1.8769,0.2421,0.3161,1.8643,0.2824,0.3097,1.8721,0.2822,0.3081,1.8694,0.2867,0.2821,1.8864,0.2926,0.2414,1.9012,0.2926,0.2414,1.9012,0.2234,0.2612,1.9067,0.2207,0.2414,1.9253,0.2489,0.2266,1.9429,0.3163,0.1867,1.9691,0.3325,0.2264,1.9377,0.3325,0.2264,1.9377,0.2282,-0.0157,2.1085,0.268,0.0337,2.1116,0.2341,0.0307,2.1066,0.2282,0.0157,2.1085,0.2177,0.0332,2.083,0.2792,0.0531,2.1111,0.2929,0.0703,2.1184,0.2552,0.0551,2.0938,0.2262,0.0492,2.0796,0.2386,0.1201,2.0298,0.2187,0.0697,2.0549,0.2404,0.0593,2.07,0.2583,0.1074,2.0659,0.236,0.1298,2.0266,0.2178,0.1388,2.0072,0.2322,0.1652,1.9893,0.2258,0.1586,2.0011,0.2414,0.1381,2.0528,0.2192,0.156,2.0243,0.2298,0.1649,2.0133,0.2408,0.184,1.9695,0.2287,0.1933,1.9497,0.2877,0.1933,1.9741,0.3959,-0.0457,2.2983,0.4111,-0.0436,2.2911,0.4077,-0.0513,2.306,0.4305,-0.025,2.2891,0.4506,-0.0333,2.3019,0.4423,-0.049,2.3166,0.4486,-0.0285,2.301,0.4261,-0.0308,2.3039,0.449,-0.0293,2.3186,0.5133,-0.0356,2.3118,0.4935,-0.0476,2.3197,0.508,-0.0475,2.3036,0.519,-0.0469,2.3065,0.5003,-0.0276,2.319,0.496,-0.0207,2.31,0.5171,-0.0011,2.3326,0.4888,-0.0091,2.3139,0.5081,-0.0021,2.3238,0.4922,-0.0015,2.3295,0.4822,-0.0285,2.3197,0.4822,0.0253,2.3195,0.5388,-0.0048,2.3254,0.5022,0.0255,2.3159,0.5571,-0.0027,2.3288,0.5304,-0.0501,2.3066,0.5339,-0.0551,2.3122,0.5338,-0.055,2.3121,0.5297,-0.052,2.3029,0.5084,-0.0569,2.3121,0.4352,-0.066,2.2718,0.4148,-0.0689,2.2716,0.4326,-0.0682,2.2868,0.5158,-0.1111,2.1258,0.516,-0.1119,2.1258,0.4853,-0.1155,2.1082,0.4944,-0.1146,2.1136,0.479,-0.1211,2.0991,0.537,-0.1138,2.2241,0.502,-0.1256,2.1975,0.4667,-0.1227,2.1274,0.4683,-0.1259,2.0845,0.4683,-0.1259,2.0845,0.4469,-0.1236,2.112,0.4422,-0.1288,2.0706,0.4422,-0.1288,2.0706,0.4359,-0.1262,2.0896,0.43,-0.1467,2.0804,0.432,-0.1366,2.1083,0.4222,-0.1426,2.1045,0.4453,-0.1342,2.1421,0.4822,-0.1272,2.1503,0.4398,-0.1407,2.0926,0.4531,-0.1309,2.1734,0.4479,-0.1569,2.1302,0.4505,-0.1321,2.1245,0.4283,-0.1339,2.141,0.4303,-0.1509,2.136,0.497,-0.1187,2.2147,0.5208,-0.1076,2.2327,0.4355,-0.1345,2.1241,0.4219,-0.1466,2.1199,0.4444,-0.1418,2.1118,0.3977,-0.1425,2.091,0.4264,-0.1447,2.1318,0.4058,-0.159,2.1036,0.4046,-0.1489,2.1013,0.4005,-0.1381,2.1166,0.3858,-0.1452,2.1054,0.3719,-0.1655,2.0792,0.3712,-0.1508,2.0802,0.3769,-0.1251,2.1073,0.3516,-0.1385,2.0811,0.3542,-0.1584,2.0677,0.3739,-0.1549,2.0696,0.3864,-0.1549,2.0747,0.3863,-0.17,2.0631,0.3709,-0.1579,2.059,0.3953,-0.1527,2.0582,0.402,-0.157,2.0244,0.385,-0.1693,2.0018,0.4132,-0.1421,2.0422,0.4132,-0.1421,2.0422,0.4286,-0.1332,2.0637,0.4267,-0.1576,2.0674,0.4125,-0.1396,2.0694,0.4269,-0.1317,2.0546,0.4269,-0.1317,2.0546,0.2093,-0.2172,1.935,0.2287,-0.1933,1.9497,0.2489,-0.2266,1.9429,0.2877,-0.1933,1.9741,0.3328,-0.1572,2.0351,0.3163,-0.1867,1.9691,0.345,-0.173,1.9987,0.3591,-0.1855,1.9692,0.2207,-0.2414,1.9253,0.356,-0.1902,1.9663,0.3325,-0.2264,1.9377,0.3325,-0.2264,1.9377,0.2926,-0.2414,1.9012,0.2926,-0.2414,1.9012,0.2234,-0.2612,1.9067,0.2334,-0.2735,1.8886,0.2406,-0.2949,1.8769,0.2824,-0.3097,1.8721,0.2867,-0.2821,1.8864,0.2822,-0.3081,1.8694,0.2421,-0.3161,1.8643,0.3767,0.2856,1.7888,0.3532,0.2912,1.8261,0.4911,-0.0943,1.7876,0.5094,-0.0486,1.7635,0.5036,-0.1047,1.7459,0.484,-0.0696,1.8789,0.4831,-0.1075,1.9107,0.4793,-0.1361,1.8142,0.4812,-0.1483,1.7721,0.4472,0.2422,1.7518,0.4168,0.2655,1.7521,0.4812,0.1483,1.7721,0.4493,0.1947,1.803,0.421,0.231,1.8013,0.3997,0.2606,1.795,0.5036,0.1047,1.7459,0.5094,0.0538,1.7635,0.5125,0,1.7479,0.4997,-0.0434,1.8189,0.4975,0.0036,1.853,0.4997,0.0434,1.8189,0.483,0.0732,1.8772,0.4901,0.0885,1.9642,0.4831,0.1075,1.9107,0.4705,0.1122,2.0293,0.4532,0.1258,1.9619,0.4793,0.1361,1.8142,0.451,0.1511,1.8622,0.4911,0.0943,1.7876,0.4284,0.1414,1.9791,0.423,0.1605,1.8844,0.4122,0.2096,1.8473,0.3933,0.207,1.8905,0.4124,0.1824,1.9304,0.4038,0.1452,1.9519,0.4419,0.1249,2.0337,0.3785,0.2034,1.925,0.3943,0.1657,1.9748,0.4127,0.1548,2.0012,0.4848,0.1129,2.0585,0.5035,0.1081,2.079,0.402,0.157,2.0244,0.385,0.1693,2.0018,0.4132,0.1421,2.0422,0.4132,0.1421,2.0422,0.4269,0.1317,2.0546,0.4269,0.1317,2.0546,0.4422,0.1288,2.0706,0.4422,0.1288,2.0706,0.5176,0.0954,2.0893,0.5373,0.0958,2.0914,0.5252,0.0849,2.0684,0.5146,0.0971,2.0616,0.5428,0.1042,2.1253,0.5336,0.104,2.1048,0.5441,0.104,2.0907,0.5263,0.1124,2.0808,0.5373,0.036,2.0343,0.5369,0,2.0263,0.5212,0,2.0067,0.5373,-0.036,2.0343,0.5106,-0.025,2.0076,0.5048,-0.046,2.0159,0.508,-0.0781,2.037,0.504,-0.0927,2.0242,0.5106,0.025,2.0076,0.5003,-0.0881,1.9915,0.5046,-0.0559,1.9811,0.516,0,1.9713,0.5048,0.046,2.0159,0.508,0.0781,2.037,0.5195,-0.0317,1.9643,0.5046,0.0559,1.9811,0.5195,0.0317,1.9643,0.5122,0.0061,1.9255,0.5051,-0.0314,1.9363,0.4901,-0.0885,1.9642,0.4705,-0.1122,2.0293,0.504,0.0927,2.0242,0.5003,0.0881,1.9915,0.3532,-0.2912,1.8261,0.3767,-0.2856,1.7888,0.3212,-0.299,1.8547,0.4122,-0.2096,1.8473,0.3495,-0.2305,1.8804,0.4127,-0.1548,2.0012,0.3944,-0.1657,1.9748,0.3785,-0.2034,1.925,0.3997,-0.2606,1.795,0.421,-0.231,1.8013,0.4493,-0.1947,1.803,0.4472,-0.2422,1.7518,0.4168,-0.2655,1.7521,0.4532,-0.1258,1.9619,0.451,-0.1511,1.8622,0.423,-0.1605,1.8844,0.4284,-0.1414,1.9791,0.4848,-0.1129,2.0585,0.4419,-0.1249,2.0337,0.4038,-0.1452,1.9519,0.4124,-0.1824,1.9304,0.3933,-0.207,1.8905,0.5146,-0.0971,2.0616,0.5252,-0.0849,2.0684,0.5367,-0.0987,2.0622,0.5176,-0.0954,2.0893,0.5035,-0.1081,2.079,0.5263,-0.1124,2.0808,0.5428,-0.1042,2.1253,0.5336,-0.104,2.1048,0.5373,-0.0958,2.0914,0.5441,-0.104,2.0907,0.3212,0.299,1.8547,0.3495,0.2305,1.8804,0.3591,0.1855,1.9692,0.356,0.1902,1.9663,0.2093,0.2172,1.935,0.3328,0.1572,2.0351,0.345,0.173,1.9987,0.4125,0.1396,2.0694,0.3977,0.1425,2.091,0.3864,0.1549,2.0747,0.3953,0.1527,2.0582,0.3863,0.17,2.0631,0.3709,0.1579,2.059,0.43,0.1467,2.0804,0.4286,0.1332,2.0637,0.4267,0.1576,2.0674,0.4469,0.1236,2.112,0.4359,0.1262,2.0896,0.432,0.1366,2.1083,0.4222,0.1426,2.1045,0.4219,0.1467,2.1199,0.4398,0.1407,2.0926,0.4058,0.159,2.1036,0.4046,0.1489,2.1013,0.4023,0.1388,2.1158,0.4264,0.1447,2.1318,0.3858,0.1452,2.1054,0.4444,0.1418,2.1118,0.4505,0.1321,2.1245,0.3773,0.1249,2.1074,0.3623,0.1218,2.1087,0.3582,0.0991,2.1646,0.3414,0.1111,2.1267,0.3233,0.086,2.1542,0.3102,0.0777,2.142,0.3139,0.069,2.1567,0.3712,0.1508,2.0802,0.3719,0.1655,2.0792,0.3542,0.1584,2.0677,0.3516,0.1385,2.0811,0.3163,0.1309,2.0654,0.2892,0.1131,2.0767,0.2945,0.0865,2.1007,0.3739,0.1549,2.0696,0.2397,-0.0607,2.0707,0.2957,0.1544,2.0359,0.6039,-0.0745,2.2512,0.6467,-0.0622,2.2444,0.6707,-0.0425,2.225,0.6294,-0.0787,2.2394,0.644,-0.0738,2.2278,0.611,-0.0714,2.2337,0.5813,-0.0931,2.2254,0.4014,-0.1194,2.1656,0.421,-0.1119,2.2153,0.3642,-0.1214,2.1108,0.3426,-0.1115,2.1765,0.3782,-0.103,2.2067,0.3779,-0.0806,2.2189,0.3674,-0.1048,2.2167,0.3715,-0.0884,2.2062,0.3564,-0.1009,2.1899,0.3643,-0.088,2.2142,0.3701,-0.0773,2.2167,0.3715,-0.0783,2.2269,0.3517,-0.0652,2.2234,0.3655,-0.0294,2.2271,0.3497,-0.0121,2.2346,0.359,-0.0425,2.2184,0.3435,-0.0164,2.2227,0.3308,0.0043,2.2224,0.3119,-0.0003,2.2213,0.3374,-0.0189,2.2074,0.3327,-0.0281,2.2029,0.3018,-0.0154,2.1825,0.3469,-0.0283,2.2038,0.3221,-0.0112,2.2175,0.3003,-0.0305,2.1849,0.2915,-0.0366,2.1661,0.3006,-0.0394,2.1824,0.3343,-0.0475,2.1989,0.3435,-0.0697,2.2102,0.3629,-0.0752,2.2116,0.3453,-0.0761,2.1856,0.3137,-0.0816,2.1926,0.2258,0,2.1103,0.3114,-0.1511,2.0489,0.3333,-0.0016,2.2571,0.3454,-0.0056,2.2611,0.3561,0.0008,2.2643,0.3356,-0.0026,2.2408,0.3671,0.1031,2.221,0.3763,0.0989,2.2081,0.6259,-0.0388,2.2059,0.5894,-0.0372,2.2924,0.6302,-0.0315,2.2636,0.6291,-0.0278,2.2903,0.4423,0.0457,2.3165,0.5335,-0.0504,2.3218,0.5348,-0.0379,2.3228,0.5219,-0.0233,2.3198,0.5126,-0.0473,2.3276,0.6462,0.0365,2.2512,0.6767,-0.0359,2.1062,0.253,-0.0557,2.0909,0.2791,-0.0531,2.111,0.2929,-0.0704,2.1184,0.2945,-0.0873,2.1007,0.2701,-0.1028,2.0808,0.2547,-0.1089,2.0616,0.2386,-0.1201,2.0298,0.1797,-0.1295,1.9913,0.187,-0.1143,2,0.1883,-0.1023,2.0153,0.1886,-0.1055,2.0324,0.2069,-0.1153,2.0391,0.2314,-0.1046,2.05,0.2326,-0.1055,2.0476,0.1662,-0.1421,1.9867,0.148,-0.1429,1.9678,0.1328,-0.1136,1.9669,0.1328,-0.1136,1.9669,0.1283,-0.0869,1.9746,0.0528,-0.043,1.9784,0.0709,-0.0315,1.9792,0.0319,-0.073,1.9635,0.0323,-0.0738,1.9634,0.0369,-0.0777,1.9625,0.0452,-0.0704,1.9681,0.0374,-0.0662,1.9652,0.0459,-0.0394,1.9797,0.0397,-0.0319,1.9826,0.0409,0.0153,1.9838,0.0397,0.0319,1.9826,0.0374,0.0662,1.9652,0.0323,0.0738,1.9634,0.0319,0.073,1.9635,0.0369,0.0777,1.9625,0.0452,0.0704,1.9681,0.0726,0.0146,1.9794,0.0726,0.0146,1.9794,0.1021,0.0223,1.9758,0.1101,0.028,1.9724,0.0896,0.0172,1.9755,0.0726,-0.0146,1.9794,0.0726,-0.0146,1.9794,0.0409,-0.0153,1.9838,0.0896,-0.0172,1.9755,0.1021,-0.0223,1.9758,0.1101,-0.028,1.9724,0.0866,0.0305,1.9719,0.0709,0.0315,1.9792,0.0528,0.043,1.9784,0.0866,-0.0305,1.9719,0.1736,-0.0507,2.012,0.1736,-0.0507,2.012,0.2792,0.0531,2.1111,0.2929,0.0703,2.1184,0.2552,0.0551,2.0938,0.1883,0.1023,2.0153,0.1736,0.0507,2.012,0.1736,0.0507,2.012,0.2386,0.1201,2.0298,0.2069,0.1153,2.0391,0.2321,0.105,2.0486,0.2314,0.1046,2.05,0.1886,0.1055,2.0324,0.1877,0.0875,2.0355,0.1877,0.0875,2.0355,0.197,0.0742,2.0424,0.2187,0.0697,2.0549,0.2187,0.0697,2.0549,0.2404,0.0593,2.07,0.2563,0.1097,2.0681,0.187,0.1143,2,0.1797,0.1295,1.9913,0.1662,0.1421,1.9867,0.148,0.1429,1.9678,0.1328,0.1136,1.9669,0.1328,0.1136,1.9669,0.1283,0.0869,1.9746,0.1406,0.0759,1.9858,0.1553,0.0678,1.9898,0.1524,0.0583,2.0033,0.1632,0.0623,2.0077,0.1496,0.0525,2.003,0.1552,0.0477,2.0072,0.0459,0.0394,1.9797,0.1663,-0.2315,1.9466,0.163,-0.2449,1.9403,0.163,-0.2449,1.9403,0.1788,-0.2264,1.9463,0.1837,-0.2365,1.9453,0.0304,0.0808,1.978,0.0299,0.0761,1.9699,0.163,0.2449,1.9403,0.163,0.2449,1.9403,0.1837,0.2365,1.9453,0.1788,0.2264,1.9463,0.1663,0.2315,1.9466,0.2945,0.0865,2.1007,0.1674,-0.2446,1.9732,0.168,-0.2475,1.9554,0.168,-0.2475,1.9554,0.0304,-0.0808,1.978,0.0299,-0.0761,1.9699,0.1423,-0.0595,2.0151,0.1496,-0.0525,2.003,0.1343,-0.0712,2.0355,0.1389,-0.0783,2.0379,0.1461,-0.0538,2.0261,0.144,-0.0718,2.0423,0.1372,-0.0744,2.0413,0.1524,-0.0583,2.0033,0.159,-0.0588,2.0284,0.1552,-0.0477,2.0072,0.1632,-0.0623,2.0077,0.1453,-0.1298,2.0035,0.1573,-0.1276,2.0413,0.1342,-0.1451,2.041,0.1721,-0.1157,2.0213,0.1559,-0.0997,2.0316,0.1487,-0.1281,2.0428,0.1352,-0.1366,2.0428,0.1326,-0.1379,2.0417,0.1254,-0.1378,2.0273,0.1254,-0.138,2.0282,0.1342,-0.1207,2.0022,0.1342,-0.1207,2.0022,0.1282,-0.1393,2.038,0.1373,-0.1118,2.0137,0.1406,-0.0759,1.9858,0.1553,-0.0678,1.9898,0.1674,0.2446,1.9732,0.168,0.2475,1.9554,0.168,0.2475,1.9554,0.0833,0.0312,1.9913,0.0708,0.0227,1.9881,0.0741,0.0181,2.001,0.0709,0.0224,1.9882,0.0949,0.0244,1.9947,0.1828,-0.1084,2.0766,0.1787,-0.1083,2.0678,0.1794,-0.108,2.0675,0.2011,-0.1122,2.0974,0.1938,-0.1074,2.0916,0.197,-0.0742,2.0424,0.1877,-0.0875,2.0355,0.1877,-0.0875,2.0355,0.2187,-0.0697,2.0549,0.2187,-0.0697,2.0549,0.2326,-0.0787,2.0631,0.2318,-0.0785,2.0633,0.2318,-0.0785,2.0633,0.2397,-0.0891,2.0596,0.2401,-0.089,2.0592,0.1573,0.1276,2.0413,0.1721,0.1157,2.0213,0.1342,0.1451,2.041,0.1559,0.0997,2.0316,0.1487,0.1281,2.0428,0.1326,0.1379,2.0417,0.1352,0.1366,2.0428,0.1453,0.1298,2.0035,0.1254,0.1378,2.0273,0.1254,0.138,2.0282,0.1342,0.1207,2.0022,0.1342,0.1207,2.0022,0.1282,0.1393,2.038,0.1373,0.1118,2.0137,0.1389,0.0783,2.0379,0.1372,0.0744,2.0413,0.1343,0.0712,2.0355,0.144,0.0718,2.0423,0.1461,0.0538,2.0261,0.1423,0.0595,2.0151,0.159,0.0588,2.0284,0.259,0.0888,2.1032,0.2404,0.089,2.059,0.256,0.0786,2.0875,0.2301,0.0865,2.0972,0.2379,0.0901,2.1084,0.2397,0.0891,2.0596,0.2319,0.0785,2.0634,0.2319,0.0785,2.0634,0.2332,0.0788,2.0628,0.2439,0.0744,2.0734,0.249,0.0702,2.0928,0.255,0.0667,2.0947,0.2656,0.0854,2.1202,0.2618,0.0714,2.1156,0.2403,-0.0594,2.0697,0.1938,0.1074,2.0916,0.2011,0.1122,2.0974,0.1787,0.1083,2.0678,0.1828,0.1084,2.0766,0.1794,0.108,2.0675,0.237,-0.0932,2.1058,0.2574,-0.0921,2.1022,0.2289,-0.0886,2.0935,0.2506,-0.0684,2.0896,0.2445,-0.0723,2.0866,0.2533,-0.0801,2.0837,0.2429,-0.0746,2.0719,0.2607,-0.0729,2.1143,0.264,-0.0877,2.12,0.0833,-0.0312,1.9913,0.0949,-0.0244,1.9947,0.0741,-0.0181,2.001,0.0709,-0.0224,1.9882,0.0708,-0.0227,1.9881,0.6153,-0.0566,2.1182,0.6932,-0.0252,2.0727,0.6991,0.0124,2.0753,0.6955,0.0102,2.0653,0.6972,0.009,2.0652,0.692,0.0174,2.0675,0.6933,-0.0306,2.0912,0.7057,0.0007,2.0948,0.6992,0.0228,2.0743,0.6978,0.0358,2.0886,0.6791,-0.0285,2.0741,0.6876,-0.0291,2.078,0.687,-0.0291,2.0773,0.6809,-0.0256,2.0726,0.6811,-0.0251,2.0728,0.6817,-0.032,2.0704,0.6874,-0.0288,2.0782,0.6905,-0.0306,2.0839,0.6916,-0.0311,2.0846,0.6924,-0.0301,2.0818,0.6913,-0.0312,2.0835,0.6918,-0.0315,2.0805,0.6858,-0.0266,2.067,0.686,-0.028,2.0682,0.6375,0.0544,2.1064,0.6369,0.0525,2.1348,0.64,0.0533,2.1185,0.6364,0.0538,2.1072,0.6458,0.0585,2.116,0.6388,0.0542,2.1351,0.6401,0.0542,2.1211,0.6432,0.0625,2.1365,0.6409,0.0584,2.1425,0.6533,0.0546,2.1135,0.6537,0.0558,2.1176,0.654,0.0563,2.1173,0.6566,0.0578,2.1187,0.6527,0.0571,2.1129,0.6528,0.0571,2.113,0.65,0.0563,2.1098,0.65,0.0559,2.1099,0.6517,0.0581,2.1113,0.6532,0.0541,2.1263,0.6505,0.0524,2.125,0.6549,0.0514,2.126,0.6544,0.0594,2.1262,0.6329,0.0601,2.1306,0.6339,0.0558,2.145,0.6309,0.0583,2.1283,0.6363,0.0528,2.145,0.6369,0.0534,2.1447,0.6304,0.0574,2.1278,0.6293,0.0584,2.1282,0.6256,0.0601,2.1448,0.6275,0.0619,2.1403,0.6259,0.0608,2.1365,0.6281,0.0618,2.1378,0.6284,0.0656,2.1407,0.6248,0.0618,2.1361,0.6244,0.0566,2.1531,0.6268,0.0585,2.1536,0.6324,0.0626,2.1507,0.6144,-0.0551,2.1175,0.6158,-0.0521,2.1189,0.616,-0.0561,2.1139,0.6128,-0.0523,2.1102,0.6115,-0.0508,2.1109,0.6115,-0.0539,2.1101,0.6104,-0.0552,2.1119,0.6151,-0.0548,2.1194,0.6163,-0.0543,2.1233,0.6163,-0.054,2.1231,0.6077,-0.055,2.1122,0.6098,-0.0585,2.1115,0.619,-0.0533,2.1188,0.6192,-0.0555,2.1171,0.6152,-0.0529,2.1099,0.6198,-0.0526,2.1227,0.6196,-0.0508,2.121,0.6148,-0.051,2.1098,0.6187,-0.0536,2.1171,0.6165,-0.0516,2.1098,0.6182,-0.0517,2.1137,0.6197,-0.0507,2.1169,0.6201,-0.055,2.113,0.6472,-0.0474,2.1193,0.6322,-0.0442,2.0917,0.6412,-0.0479,2.1125,0.6458,-0.0476,2.1201,0.6458,-0.0473,2.1202,0.6465,-0.0532,2.1148,0.6314,-0.0518,2.0916,0.6224,-0.0462,2.0967,0.6263,-0.0434,2.0939,0.635,-0.045,2.1061,0.6257,-0.0415,2.0952,0.6316,-0.052,2.1101,0.6338,-0.0512,2.1149,0.635,-0.0503,2.1143,0.6306,-0.0514,2.1108,0.6303,-0.055,2.1077,0.627,-0.0523,2.1003,0.6338,-0.0517,2.1109,0.6226,-0.0485,2.1028,0.6262,-0.0477,2.1011,0.6222,-0.0484,2.1028,0.649,-0.0453,2.1036,0.6351,-0.0413,2.0915,0.6512,-0.0491,2.1025,0.6503,-0.0435,2.0987,0.6413,-0.0412,2.0886,0.6408,-0.0474,2.0882,0.6358,-0.0422,2.0916,0.6623,-0.043,2.0963,0.6496,-0.0359,2.0864,0.6584,-0.0416,2.0977,0.6494,-0.036,2.0863,0.6593,-0.041,2.0989,0.6589,-0.0404,2.0999,0.6623,-0.0417,2.1051,0.6534,-0.0444,2.0894,0.6435,-0.0405,2.0856,0.6552,-0.0404,2.0802,0.6548,-0.0419,2.095,0.6533,-0.0342,2.0842,0.6579,-0.0376,2.0817,0.6641,-0.0359,2.0929,0.6636,-0.036,2.0858,0.6646,-0.0338,2.0938,0.6529,-0.0329,2.0858,0.667,-0.0353,2.0959,0.6652,-0.0326,2.096,0.6649,-0.0339,2.0924,0.6713,-0.0345,2.0829,0.6655,-0.0302,2.0769,0.6646,-0.0315,2.0769,0.6732,-0.034,2.0901,0.6731,-0.0342,2.092,0.6754,-0.0355,2.0921,0.677,-0.0327,2.0819,0.6724,-0.0377,2.087,0.6618,-0.035,2.0783,0.6672,-0.037,2.0754,0.6647,-0.0317,2.0758,0.6694,-0.0368,2.0733,0.6717,-0.0336,2.0825,0.6758,-0.0345,2.0859,0.6748,-0.0333,2.0911,0.6754,-0.0318,2.0899,0.6735,-0.0307,2.0827,0.6672,-0.0267,2.0753,0.6677,-0.0278,2.0743,0.6721,-0.0307,2.08,0.6755,-0.0313,2.0904,0.6766,-0.0313,2.0856,0.6831,-0.0267,2.0758,0.6761,-0.0206,2.0691,0.6811,-0.0222,2.0798,0.6824,-0.0227,2.0812,0.6756,-0.0213,2.0691,0.6806,-0.023,2.0835,0.6786,-0.0242,2.08,0.6798,-0.0296,2.07,0.6734,-0.0243,2.0701,0.692,-0.0236,2.071,0.6908,-0.0275,2.0711,0.6946,-0.0258,2.071,0.6955,-0.0259,2.0739,0.6913,-0.0243,2.0706,0.6841,-0.0238,2.0699,0.6845,-0.023,2.0708,0.6983,-0.0182,2.0724,0.694,-0.0224,2.0625,0.688,-0.0205,2.0664,0.6889,-0.0176,2.0664,0.6889,-0.0172,2.0668,0.6925,-0.0187,2.0689,0.6998,-0.0185,2.0758,0.6992,-0.0164,2.0754,0.6974,-0.0188,2.0721,0.6924,-0.0151,2.0643,0.6942,-0.0176,2.0678,0.6875,-0.0117,2.0655,0.6994,-0.0183,2.0728,0.6948,-0.0181,2.0671,0.6924,-0.0151,2.0752,0.6914,-0.0143,2.0772,0.6912,-0.0134,2.0764,0.6919,-0.0158,2.0736,0.6922,-0.0186,2.0685,0.6905,-0.0155,2.0711,0.691,-0.0162,2.069,0.6882,-0.0137,2.0661,0.6861,-0.0184,2.0654,0.6882,-0.0147,2.0653,0.6921,-0.0146,2.0618,0.6956,-0.0116,2.0733,0.6975,-0.009,2.0716,0.6898,-0.009,2.0611,0.6926,-0.0099,2.0685,0.6936,-0.0103,2.0688,0.6875,-0.0106,2.0659,0.6962,-0.0091,2.077,0.6962,-0.0086,2.0768,0.6955,-0.0074,2.0701,0.6942,-0.0076,2.0632,0.6981,-0.0095,2.0605,0.6966,-0.0078,2.0616,0.7029,-0.0083,2.0698,0.7028,-0.009,2.0705,0.7028,-0.0081,2.0747,0.7007,-0.0087,2.069,0.7,-0.0084,2.0684,0.6937,-0.0073,2.0637,0.7062,-0.0083,2.0742,0.7032,-0.0076,2.0716,0.6869,0.0025,2.0617,0.6921,0.0065,2.0582,0.6942,0.0008,2.0676,0.6962,0.0026,2.0688,0.6909,0.0022,2.065,0.6954,0.0024,2.072,0.6864,0.0029,2.0622,0.6972,0.0047,2.0731,0.6947,0.0033,2.0728,0.6938,0.0042,2.0667,0.6969,0.0091,2.0623,0.6948,0.0072,2.0625,0.6979,0.0062,2.0648,0.6987,0.0066,2.0677,0.6999,0.0061,2.067,0.6997,0.005,2.0675,0.6971,0.0071,2.0685,0.6955,0.0082,2.0646,0.7008,0.0054,2.0707,0.6983,0.0051,2.0717,0.7006,0.0061,2.072,0.6977,0.0088,2.0663,0.6998,0.0086,2.0675,0.6999,0.0072,2.0698,0.7025,0.0074,2.0683,0.685,0.0254,2.0669,0.6818,0.0277,2.0681,0.6884,0.0246,2.0787,0.6809,0.0277,2.0687,0.6869,0.0281,2.075,0.6849,0.0275,2.0748,0.6894,0.0244,2.0827,0.6899,0.021,2.081,0.6903,0.0248,2.0789,0.6882,0.0309,2.0679,0.6899,0.027,2.0709,0.6899,0.0271,2.0706,0.691,0.0308,2.0767,0.6875,0.0336,2.0812,0.677,0.028,2.0735,0.6859,0.031,2.083,0.6889,0.0335,2.0854,0.6771,0.0289,2.0733,0.6846,0.0332,2.0837,0.6741,0.0317,2.0751,0.6777,0.0361,2.0715,0.6768,0.037,2.0876,0.6735,0.0334,2.0733,0.6764,0.0328,2.0885,0.6789,0.0343,2.0923,0.6689,0.03,2.0768,0.6682,0.031,2.0772,0.6761,0.0345,2.0919,0.6766,0.033,2.0926,0.6672,0.0391,2.0778,0.6742,0.0365,2.0902,0.6648,0.0372,2.0795,0.667,0.039,2.0783,0.6664,0.0384,2.079,0.6739,0.0358,2.0944,0.6651,0.0336,2.0799,0.6654,0.0342,2.0796,0.6691,0.0363,2.084,0.6745,0.0358,2.0947,0.6728,0.0359,2.0912,0.6628,0.0373,2.0808,0.6578,0.0349,2.0838,0.6656,0.0343,2.0979,0.6636,0.0355,2.0955,0.6537,0.0354,2.0884,0.6541,0.0368,2.0868,0.6651,0.0354,2.0984,0.668,0.0358,2.0979,0.6655,0.0358,2.0947,0.664,0.0389,2.0889,0.6585,0.0404,2.0846,0.6551,0.0394,2.0855,0.6628,0.0448,2.0982,0.6591,0.0432,2.1003,0.6502,0.0381,2.089,0.6502,0.0384,2.0889,0.6588,0.042,2.1007,0.6631,0.0429,2.1076,0.6546,0.0466,2.0927,0.6443,0.0426,2.0883,0.653,0.0448,2.0833,0.6516,0.0454,2.1063,0.6515,0.0463,2.1059,0.6394,0.0397,2.0939,0.6391,0.0398,2.0949,0.6516,0.0463,2.1088,0.6521,0.0504,2.1057,0.6425,0.0472,2.0911,0.635,0.0446,2.0953,0.6331,0.0468,2.0953,0.6361,0.0469,2.1097,0.6272,0.046,2.0975,0.6266,0.0441,2.0988,0.6325,0.0544,2.0955,0.6233,0.0474,2.1006,0.6474,0.0541,2.1199,0.6424,0.0493,2.1162,0.647,0.0479,2.1233,0.647,0.0488,2.1232,0.6487,0.049,2.1233,0.703,-0.003,2.0748,0.703,-0.0027,2.0748,0.7046,-0.0041,2.0746,0.7023,-0.0036,2.0715,0.6984,-0.0029,2.0608,0.6993,-0.0044,2.0646,0.6985,-0.0025,2.0606,0.7034,-0.0017,2.0705,0.6983,-0.0007,2.0653,0.697,-0.001,2.0671,0.6944,-0.0022,2.0632,0.6943,-0.0022,2.0635,0.6377,-0.05,2.1061,0.6374,-0.0492,2.1066,0.6371,-0.0517,2.1045,0.6434,-0.0522,2.1083,0.6403,-0.0502,2.1215,0.6382,-0.049,2.1325,0.6376,-0.049,2.1324,0.6418,-0.0573,2.1107,0.6482,-0.0513,2.1306,0.6459,-0.0555,2.1339,0.6495,-0.0511,2.1068,0.6495,-0.0513,2.1068,0.6515,-0.0533,2.1102,0.6543,-0.0508,2.1193,0.6527,-0.0514,2.1158,0.6493,-0.0506,2.107,0.6535,-0.0516,2.1111,0.6538,-0.0486,2.1237,0.6527,-0.0482,2.1228,0.6539,-0.0545,2.1229,0.6621,-0.0494,2.1269,0.6618,-0.0493,2.1117,0.6622,-0.052,2.108,0.6626,-0.0541,2.1262,0.6609,-0.0517,2.1053,0.6601,-0.0509,2.1095,0.6604,-0.0485,2.1263,0.6584,-0.052,2.1047,0.6586,-0.0517,2.1047,0.6602,-0.0533,2.1107,0.6585,-0.04,2.1027,0.6624,-0.0375,2.1183,0.6635,-0.0377,2.1184,0.6577,-0.0381,2.0983,0.6668,-0.0447,2.1151,0.6598,-0.0384,2.1003,0.677,-0.0375,2.1138,0.6728,-0.0424,2.101,0.6728,-0.042,2.1147,0.671,-0.0358,2.1166,0.6703,-0.0377,2.1053,0.6704,-0.038,2.1061,0.6715,-0.0359,2.1166,0.6645,-0.0394,2.0967,0.6695,-0.0406,2.101,0.6913,-0.026,2.1039,0.6919,-0.0307,2.1029,0.69,-0.0334,2.0893,0.6886,-0.0298,2.0896,0.6911,-0.0267,2.1042,0.6889,-0.0291,2.0925,0.6854,-0.0315,2.086,0.6865,-0.0321,2.0872,0.7015,-0.027,2.1025,0.7018,-0.027,2.1024,0.7015,-0.027,2.1025,0.7005,-0.0295,2.1032,0.702,-0.0312,2.1022,0.7013,-0.0273,2.0972,0.7013,-0.0273,2.0972,0.6978,-0.0309,2.0869,0.6963,-0.0283,2.088,0.6953,-0.027,2.088,0.697,-0.0301,2.0916,0.6975,-0.0279,2.1045,0.6973,-0.0273,2.1042,0.6997,-0.0275,2.104,0.6972,-0.0281,2.0979,0.6935,-0.0307,2.0843,0.6935,-0.0307,2.0843,0.6978,-0.0339,2.1041,0.6953,-0.0309,2.0887,0.6972,-0.0205,2.1051,0.698,-0.0238,2.0899,0.6998,-0.0271,2.1039,0.6941,-0.0238,2.0901,0.6945,-0.0242,2.0914,0.6976,-0.0219,2.1055,0.6899,-0.0251,2.0862,0.6959,-0.0241,2.1063,0.6913,-0.0256,2.0891,0.7063,-0.0233,2.0983,0.7043,-0.0251,2.0906,0.7017,-0.0225,2.0916,0.7007,-0.0227,2.0876,0.7022,-0.0194,2.1005,0.7022,-0.0197,2.1009,0.6974,-0.0245,2.0871,0.6974,-0.0239,2.0859,0.6966,-0.0242,2.0861,0.7013,-0.0259,2.0867,0.6987,-0.0257,2.0866,0.7109,-0.0132,2.0994,0.7058,-0.0144,2.0864,0.7049,-0.0161,2.0869,0.7021,-0.0131,2.0891,0.7027,-0.0129,2.0845,0.7065,-0.0111,2.1025,0.7061,-0.0112,2.1028,0.7045,-0.0134,2.0934,0.7012,-0.0148,2.0843,0.7028,-0.016,2.0863,0.7012,-0.0148,2.0843,0.7012,0.0022,2.0899,0.7046,0.001,2.0947,0.7064,-0.0005,2.1014,0.7056,0.0029,2.0954,0.705,-0.0016,2.1018,0.7048,0.0025,2.1026,0.7085,0.0027,2.1001,0.7049,0.0025,2.1028,0.7035,0.0021,2.0906,0.7006,0.0017,2.0898,0.7006,0.0017,2.0898,0.7047,0.0042,2.0925,0.6889,0.0437,2.0888,0.6899,0.0437,2.0912,0.6902,0.0371,2.1075,0.6932,0.0447,2.0931,0.6977,0.0389,2.1055,0.6911,0.0368,2.1078,0.687,0.0444,2.1086,0.6802,0.0438,2.09,0.6853,0.0374,2.1087,0.6849,0.0367,2.1083,0.6821,0.0427,2.0939,0.6846,0.0436,2.096,0.691,0.0399,2.1062,0.6902,0.0319,2.1058,0.6856,0.0362,2.0874,0.6854,0.0358,2.0874,0.6922,0.0341,2.0933,0.6916,0.0368,2.1053,0.6881,0.0373,2.0906,0.6889,0.0354,2.0919,0.6961,0.0323,2.103,0.6895,0.0321,2.106,0.6955,-0.0047,2.0726,0.6955,-0.0058,2.0759,0.6911,-0.0025,2.0606,0.6934,-0.0057,2.0696,0.6934,-0.0057,2.0697,0.6889,-0.0029,2.0647,0.6882,-0.0022,2.0658,0.6919,-0.0082,2.0618,0.699,0.0098,2.0666,0.6986,0.009,2.0705,0.6928,0.0114,2.0615,0.7008,0.0116,2.0729,0.7004,0.0113,2.0732,0.693,0.0127,2.0618,0.6973,0.0112,2.0671,0.6955,0.0117,2.0642,0.6934,0.0121,2.0607,0.7006,0.0105,2.073,0.7018,0.0116,2.0697,0.697,0.0129,2.0585,0.6988,0.0131,2.0666,0.6966,0.0107,2.0726,0.6979,0.0097,2.0755,0.6897,0.0127,2.0674,0.697,0.0093,2.0788,0.6972,0.0116,2.0759,0.6901,0.0145,2.0676,0.6894,0.0145,2.0682,0.7,0.0098,2.078,0.6935,0.0188,2.0656,0.6912,0.0121,2.0638,0.6892,0.0168,2.0722,0.6904,0.0171,2.0784,0.6833,0.0184,2.0673,0.6837,0.0192,2.0671,0.6876,0.0184,2.0722,0.6883,0.0177,2.0752,0.6889,0.0161,2.0776,0.6911,0.019,2.066,0.6835,0.0226,2.0677,0.635,0.0504,2.1142,0.6331,0.0512,2.1113,0.6244,0.0504,2.1062,0.6348,0.0515,2.1169,0.6318,0.0526,2.1131,0.634,0.0511,2.1193,0.6324,0.0529,2.113,0.6276,0.0546,2.1048,0.6328,0.0539,2.1153,0.6287,0.055,2.1111,0.6246,0.0512,2.1041,0.6298,0.0509,2.1221,0.6243,0.0515,2.1175,0.6154,0.0508,2.1084,0.6309,0.0512,2.1276,0.6294,0.0514,2.1234,0.6313,0.0543,2.1161,0.6186,0.0588,2.1081,0.6179,0.0555,2.1124,0.6148,0.05,2.1094,0.6221,0.0514,2.1059,0.6165,0.0503,2.1138,0.6192,0.0548,2.1194,0.616,0.054,2.1139,0.6212,0.0542,2.1219,0.6198,0.0534,2.121,0.6216,0.0535,2.1256,0.6196,0.0568,2.1192,0.6136,0.0567,2.1148,0.6132,0.0535,2.1143,0.6129,0.0531,2.1148,0.6123,0.0558,2.1158,0.612,0.0549,2.1153,0.6152,0.0545,2.1185,0.6152,0.0557,2.1182,0.6144,0.0555,2.1173,0.617,0.0555,2.1233,0.617,0.0547,2.1256,0.6098,0.0564,2.1155,0.6165,0.0556,2.1231,0.6126,0.0594,2.1148,0.6147,0.058,2.1211,0.6177,0.0564,2.1222,0.61,0.052,2.1172,0.6202,-0.0619,2.1401,0.6185,-0.0623,2.1368,0.6225,-0.0623,2.1383,0.6205,-0.0645,2.1387,0.6179,-0.0617,2.1349,0.6179,-0.0617,2.1349,0.6217,-0.0598,2.1543,0.6196,-0.0579,2.1539,0.6272,-0.0638,2.151,0.6261,-0.06,2.1316,0.6238,-0.0588,2.131,0.6287,-0.0584,2.1462,0.6338,-0.0612,2.1447,0.6246,-0.0566,2.129,0.6272,-0.0578,2.131,0.6273,-0.0555,2.1462,0.6282,-0.0569,2.1366,0.6268,-0.0543,2.1459,0.631,-0.0538,2.1461,0.7139,0.0073,2.1022,0.7098,0.0081,2.1043,0.7067,0.0074,2.089,0.7068,0.0071,2.0891,0.7073,0.0062,2.0951,0.707,0.0064,2.096,0.7027,0.0052,2.0852,0.7152,0.0029,2.1016,0.7056,0.005,2.0896,0.7089,0.0048,2.1056,0.7079,0.0046,2.1054,0.7071,0.013,2.0859,0.7038,0.0128,2.0839,0.703,0.0149,2.0836,0.7068,0.0111,2.1021,0.7028,0.0123,2.0835,0.7144,0.0102,2.0986,0.7059,0.0102,2.0869,0.7081,0.0107,2.1025,0.7103,0.0133,2.1004,0.7036,0.0169,2.0915,0.7003,0.0184,2.0904,0.7036,0.0168,2.0924,0.7027,0.0159,2.0901,0.7016,0.0151,2.0902,0.6997,0.0163,2.0895,0.7028,0.0135,2.0983,0.7038,0.0138,2.0965,0.7064,0.0115,2.1046,0.703,0.014,2.1055,0.7051,0.0128,2.1053,0.7066,0.0156,2.1044,0.7042,0.0215,2.0894,0.7039,0.0173,2.1037,0.7024,0.0228,2.0841,0.7039,0.0172,2.1036,0.7051,0.019,2.0944,0.7053,0.0196,2.0937,0.7051,0.0196,2.0869,0.7062,0.0189,2.0897,0.7084,0.0222,2.091,0.7074,0.0154,2.1012,0.7089,0.0198,2.1006,0.7081,0.0271,2.1003,0.7057,0.0248,2.0893,0.7044,0.0267,2.0876,0.7057,0.0244,2.1021,0.707,0.0231,2.1009,0.7043,0.0255,2.0874,0.7096,0.0265,2.0895,0.7093,0.0266,2.0912,0.7106,0.0231,2.0988,0.7031,0.0326,2.0917,0.7002,0.0279,2.1067,0.7008,0.0287,2.0967,0.6951,0.0288,2.0877,0.6995,0.029,2.0891,0.7081,0.0273,2.1027,0.7007,0.0285,2.1072,0.7058,0.0307,2.1036,0.6941,0.0353,2.0867,0.6973,0.0304,2.106,0.6976,0.0304,2.1052,0.6969,0.0337,2.0892,0.6937,0.0357,2.0861,0.6961,0.0328,2.0893,0.7037,0.0328,2.1036,0.6739,0.045,2.1006,0.6797,0.0388,2.114,0.6791,0.0386,2.114,0.6767,0.042,2.1054,0.6702,0.0444,2.0966,0.6794,0.0455,2.1005,0.6833,0.0389,2.1112,0.6818,0.0447,2.1122,0.669,0.0404,2.1191,0.6653,0.0462,2.1004,0.668,0.0465,2.1042,0.6688,0.0463,2.1046,0.67,0.05,2.1048,0.6747,0.047,2.1172,0.6678,0.0451,2.1038,0.6745,0.0414,2.1174,0.6707,0.0412,2.1193,0.6622,0.0532,2.1091,0.6583,0.0484,2.103,0.6612,0.0478,2.1112,0.6625,0.05,2.1066,0.6603,0.0478,2.1046,0.6638,0.0462,2.1217,0.6619,0.045,2.1215,0.6683,0.0505,2.1186,0.6623,0.0534,2.1219,0.6606,0.0565,2.1089,0.6608,0.0555,2.1093,0.6588,0.0561,2.1092,0.659,0.0554,2.1087,0.667,0.053,2.1221,0.6618,0.0533,2.1131,0.6618,0.0533,2.1131,0.6616,0.0527,2.1223,0.6592,0.0503,2.1216,0.6633,0.0497,2.1225,0.6638,0.0562,2.1235,0.7,0.0203,2.0752,0.7,0.0205,2.0786,0.6989,0.0218,2.075,0.6988,0.0199,2.0725,0.6904,0.0232,2.0693,0.6918,0.0222,2.0673,0.6925,0.0258,2.067,0.6955,0.0254,2.0651,0.6969,0.0277,2.0717,0.6991,0.0252,2.0728,0.6904,0.0261,2.0693,0.6903,0.0245,2.0702,0.6993,0.0228,2.0735,0.698,0.0255,2.0699,0.6968,0.0277,2.0718,0.6914,0.0299,2.0686,0.6996,0.025,2.0721,0.6786,-0.0374,2.0952,0.6705,-0.0356,2.0929,0.6803,-0.0309,2.1103,0.6774,-0.0334,2.1014,0.6746,-0.0378,2.0965,0.6746,-0.0378,2.0965,0.679,-0.0364,2.1121,0.6722,-0.0368,2.0955,0.6833,-0.0372,2.1081,0.6809,-0.0321,2.1104,0.6854,-0.0332,2.1065,0.6193,-0.0472,2.1029,0.626,-0.0502,2.118,0.6278,-0.0504,2.1193,0.6286,-0.0515,2.1217,0.6299,-0.0522,2.1128,0.6207,-0.0542,2.1026,0.6308,-0.0513,2.1245,0.614,-0.0487,2.1054,0.6137,-0.0486,2.1052,0.6818,-0.0394,2.0929,0.6821,-0.0396,2.0928,0.6818,-0.0404,2.0873,0.6906,-0.0359,2.1045,0.688,-0.04,2.1062,0.6842,-0.0374,2.1072,0.6848,-0.0334,2.1069,0.7054,-0.0095,2.0852,0.7055,-0.0087,2.0854,0.7093,-0.0104,2.1005,0.705,-0.0085,2.0895,0.7018,-0.0074,2.0824,0.711,-0.006,2.0866,0.714,-0.0063,2.0982,0.7079,-0.0068,2.1022,0.7073,-0.0068,2.102,0.6909,-0.0369,2.0889,0.6903,-0.0351,2.1061,0.692,-0.0294,2.105,0.6924,-0.0307,2.1047,0.69,-0.0352,2.0886,0.6884,-0.0379,2.0906,0.7096,-0.0015,2.1031,0.7043,-0.0018,2.0859,0.7119,-0.0001,2.1025,0.7061,-0.0006,2.0868,0.7152,-0.0013,2.0994,0.7088,-0.001,2.0872,0.7056,-0.0029,2.0855,0.7106,-0.0044,2.1016,0.7072,-0.0029,2.0884,0.6425,0.045,2.2201,0.6344,0.0463,2.2243,0.637,0.0413,2.2234,0.638,0.0386,2.2218,0.6444,0.0387,2.2152,0.6396,0.0324,2.2152,0.6393,0.0343,2.2179,0.6445,0.0362,2.2105,0.639,0.0306,2.2099,0.6434,0.0353,2.2052,0.6381,0.0305,2.2067,0.6413,0.0363,2.2003,0.6342,0.0329,2.1987,0.6358,0.0317,2.2013,0.6467,0.043,2.2081,0.6452,0.0452,2.2022,0.6384,0.052,2.2205,0.6355,0.056,2.2183,0.6427,0.0523,2.2028,0.6386,0.039,2.1965,0.6312,0.0365,2.1955,0.6356,0.043,2.1943,0.6277,0.0418,2.1941,0.6329,0.0477,2.1941,0.6328,0.0587,2.2144,0.6307,0.0597,2.2095,0.6296,0.0588,2.2043,0.6296,0.0562,2.1995,0.6308,0.0523,2.1959,0.6409,0.0502,2.1984,0.637,0.0575,2.2037,0.6407,0.0559,2.2129,0.6415,0.0554,2.2068,0.6454,0.05,2.2119,0.6447,-0.0491,2.2033,0.6468,-0.0451,2.2079,0.6436,-0.0435,2.2001,0.6426,-0.0355,2.2026,0.6372,-0.0408,2.195,0.6445,-0.0362,2.2105,0.6398,-0.0486,2.1972,0.6396,-0.054,2.2005,0.6377,-0.0582,2.2071,0.6425,-0.0549,2.2107,0.6317,-0.0596,2.212,0.6295,-0.0579,2.2016,0.6308,-0.0523,2.1959,0.6329,-0.0477,2.1941,0.6371,-0.0543,2.2197,0.631,-0.0368,2.1953,0.6279,-0.0415,2.1941,0.6327,-0.0347,2.197,0.6264,-0.0443,2.1945,0.6241,-0.0495,2.1965,0.6231,-0.0521,2.1983,0.6225,-0.0555,2.2028,0.6228,-0.0567,2.2058,0.6249,-0.0575,2.2143,0.6251,-0.0574,2.2148,0.6451,-0.0486,2.2142,0.6412,-0.0473,2.2206,0.6433,-0.0426,2.2188,0.6444,-0.0387,2.2152,0.6309,-0.0516,2.2229,0.6294,-0.0535,2.2213,0.6344,-0.0463,2.2243,0.637,-0.0413,2.2234,0.638,-0.0386,2.2218,0.6396,-0.0324,2.2152,0.6396,-0.0326,2.2156,0.637,-0.0307,2.2036,0.6372,-0.0306,2.204,0.6223,-0.0346,2.2183,0.6254,-0.0312,2.2159,0.6239,-0.0303,2.2092,0.6266,-0.0322,2.2,0.6293,-0.0295,2.2038,0.632,-0.0284,2.2113,0.6189,-0.0344,2.2115,0.6181,-0.0357,2.2057,0.6159,-0.0427,2.2061,0.6158,-0.0432,2.213,0.6189,-0.042,2.219,0.6188,-0.0528,2.2133,0.6177,-0.052,2.208,0.6179,-0.0477,2.2012,0.6209,-0.041,2.1978,0.6236,-0.0363,2.1979,0.6221,-0.0507,2.2205,0.6266,-0.045,2.2241,0.6325,-0.0318,2.2188,0.6314,-0.0357,2.2224,0.6293,-0.0404,2.2243,0.6176,0.0366,2.2062,0.6229,0.0307,2.2077,0.6293,0.0295,2.2038,0.6249,0.034,2.1986,0.6195,0.0433,2.1984,0.6166,0.0391,2.2127,0.6227,0.0316,2.214,0.6192,0.0382,2.2176,0.624,0.0362,2.2206,0.6195,0.0432,2.2197,0.6266,0.045,2.2241,0.6293,0.0404,2.2243,0.6314,0.0357,2.2224,0.6325,0.0318,2.2188,0.6325,0.0293,2.214,0.6314,0.0285,2.2087,0.6236,0.0491,2.222,0.6209,0.0518,2.2182,0.616,0.0459,2.2123,0.6327,0.049,2.2237,0.6277,0.0555,2.2194,0.6279,0.0552,2.2197,0.6179,0.0528,2.2108,0.6159,0.0427,2.2061,0.6177,0.0495,2.2033,0.6231,0.0576,2.2085,0.6232,0.0576,2.2089,0.6233,0.0518,2.198,0.6231,0.0521,2.1983,0.6264,0.0443,2.1945],f:[[4,6,7,1],[8,7,10,1],[10,7,6,1],[11,8,10,2],[13,8,11,1],[13,2,8,1],[1,2,13,1],[8,2,20,1],[100,114,104,3],[114,120,119,1],[100,120,114,1],[123,104,114,2],[125,104,123,1],[104,125,128,3],[128,121,104,1],[128,92,93,1],[122,113,134,2],[124,122,134,1],[95,127,126,3],[91,127,95,1],[134,126,124,1],[136,95,126,2],[136,126,134,1],[137,95,136,1],[87,137,138,1],[88,137,87,1],[89,95,137,2],[89,137,88,1],[90,95,89,1],[139,113,135,2],[136,134,140,1],[140,134,113,3],[137,136,140,1],[141,137,140,1],[141,142,137,2],[137,142,138,1],[138,142,143,3],[146,145,144,1],[146,144,147,1],[147,148,146,2],[135,148,139,1],[140,113,139,1],[150,147,233,1],[147,144,233,1],[148,147,139,2],[140,139,141,1],[142,141,151,1],[152,153,150,1],[152,151,153,1],[151,141,153,3],[153,141,139,1],[150,153,147,1],[147,153,139,2],[151,154,142,1],[152,154,151,3],[154,152,155,1],[149,155,152,1],[149,152,150,2],[156,158,157,1],[158,159,157,3],[158,160,159,1],[156,155,149,1],[161,156,157,2],[162,156,163,1],[156,161,163,1],[161,164,163,1],[161,165,164,1],[161,157,165,3],[160,166,159,1],[230,166,160,1],[157,167,165,2],[157,159,167,1],[168,165,167,3],[166,167,159,1],[164,165,168,1],[169,167,166,2],[169,168,167,1],[169,170,168,3],[170,171,235,1],[174,170,169,1],[169,175,174,2],[175,169,176,1],[169,166,176,1],[175,176,174,1],[166,177,176,1],[178,174,176,2],[178,170,174,1],[178,186,170,1],[186,171,170,2],[171,186,173,1],[176,179,178,3],[180,177,166,1],[179,176,185,1],[177,185,176,2],[185,214,179,1],[179,214,184,3],[184,181,186,1],[186,179,184,1],[187,177,180,2],[188,189,187,1],[188,190,189,1],[193,190,194,1],[197,195,196,1],[197,193,195,2],[190,197,191,1],[193,197,190,1],[197,192,191,1],[199,94,198,1],[200,12,192,3],[201,198,94,1],[191,192,202,1],[192,12,202,2],[202,12,203,1],[203,12,199,3],[204,199,198,1],[203,199,204,1],[205,204,198,2],[205,198,201,1],[201,206,205,3],[210,206,201,1],[202,203,204,1],[207,204,205,2],[191,202,208,1],[204,208,202,1],[207,208,204,1],[206,207,205,1],[211,206,210,2],[211,212,206,1],[207,213,208,1],[212,207,206,2],[181,214,212,1],[213,212,214,3],[207,212,213,1],[181,212,211,1],[184,214,181,2],[177,209,208,1],[213,214,215,3],[208,213,215,1],[187,209,177,1],[190,191,189,2],[209,187,189,1],[209,189,191,1],[208,209,191,1],[177,208,215,1],[215,185,177,2],[215,214,185,1],[181,211,182,1],[181,182,217,1],[181,217,183,1],[181,183,173,3],[181,173,186,1],[186,178,179,1],[135,113,133,2],[221,220,133,1],[221,222,220,3],[221,133,223,1],[223,133,224,1],[113,224,133,2],[118,224,113,1],[118,225,224,3],[227,222,226,1],[228,226,222,1],[229,222,221,2],[229,228,222,1],[146,220,222,1],[146,222,227,1],[148,220,146,1],[133,220,135,3],[220,148,135,1],[160,231,230,1],[231,145,232,2],[145,227,232,1],[145,146,227,3],[145,231,144,1],[156,149,158,1],[233,149,150,2],[158,149,233,1],[233,160,158,3],[231,160,233,1],[144,231,233,1],[237,163,234,2],[237,162,163,1],[237,239,162,1],[239,241,243,1],[241,244,243,1],[87,138,86,2],[243,143,142,1],[142,154,243,1],[244,143,243,2],[239,243,154,1],[162,154,155,3],[155,156,162,1],[162,239,154,1],[245,200,247,2],[200,192,248,1],[247,200,248,3],[192,197,248,1],[200,245,12,1],[12,245,0,2],[245,246,0,1],[199,5,94,1],[94,5,3,1],[9,5,199,1],[199,12,9,2],[248,197,196,1],[16,94,3,1],[76,201,94,1],[75,201,76,1],[77,210,201,3],[77,201,75,1],[1059,210,77,1],[170,235,164,2],[168,170,164,1],[234,164,235,3],[164,234,163,1],[250,251,249,1],[250,252,251,2],[253,255,254,1],[252,250,253,3],[256,252,257,1],[255,257,254,1],[256,257,258,2],[252,253,254,1],[254,257,252,1],[257,255,259,1],[260,259,255,1],[255,261,260,2],[255,262,261,1],[257,259,258,1],[265,258,264,2],[266,264,258,1],[266,258,259,3],[267,266,259,1],[256,269,252,1],[269,256,270,2],[265,256,258,1],[266,265,264,3],[266,271,265,1],[273,270,256,1],[272,274,273,2],[273,274,270,1],[273,265,272,1],[256,265,273,1],[275,272,265,1],[265,271,275,2],[275,277,272,1],[279,272,277,1],[278,272,279,1],[277,278,279,1],[272,278,274,3],[280,276,274,1],[274,278,280,1],[278,277,281,2],[278,281,285,1],[281,277,282,3],[282,283,281,1],[284,278,285,1],[285,281,284,2],[274,276,286,1],[286,276,280,3],[290,289,287,1],[284,291,278,1],[280,278,291,2],[292,289,286,1],[286,280,292,1],[289,292,293,1],[287,289,293,1],[288,294,287,3],[290,287,295,1],[287,294,295,1],[295,289,290,2],[288,296,294,1],[298,288,287,3],[297,296,299,1],[297,300,296,1],[299,300,297,2],[296,301,294,1],[296,300,301,3],[294,301,302,1],[294,302,295,1],[295,302,303,2],[304,302,301,1],[301,305,304,1],[305,306,307,1],[305,301,300,1],[308,300,299,2],[299,309,308,1],[305,300,311,1],[312,306,305,2],[311,312,305,1],[312,313,306,3],[314,250,315,1],[316,250,249,1],[251,313,249,2],[313,316,249,1],[250,316,315,3],[317,313,318,1],[317,318,319,1],[316,321,315,2],[316,320,321,1],[324,320,316,1],[322,324,316,1],[313,322,316,1],[317,322,313,2],[317,323,322,1],[323,324,322,1],[320,324,321,1],[323,317,324,1],[317,319,324,3],[325,321,324,1],[325,324,319,1],[327,329,325,2],[325,326,327,1],[325,329,321,3],[321,329,315,1],[326,328,330,1],[327,326,330,2],[331,330,328,1],[331,328,332,3],[332,328,333,1],[337,335,336,1],[338,337,336,2],[329,327,335,1],[335,337,329,1],[339,340,355,1],[355,341,339,1],[315,329,343,2],[344,338,339,1],[341,344,339,1],[342,344,341,2],[345,344,342,1],[338,344,345,3],[345,337,338,1],[337,345,329,1],[345,343,329,2],[343,345,346,1],[346,345,347,3],[345,348,347,1],[345,349,348,1],[346,347,348,2],[411,346,348,1],[345,342,349,1],[349,351,348,1],[351,411,348,1],[352,346,411,2],[352,343,346,1],[353,411,351,1],[342,354,349,1],[356,340,226,1],[356,355,340,3],[357,342,341,1],[357,354,342,1],[349,354,351,2],[356,358,355,1],[358,359,355,3],[359,341,355,1],[357,341,359,1],[354,353,351,2],[360,353,362,1],[354,362,353,3],[362,354,357,1],[358,229,359,1],[358,228,229,2],[362,363,360,1],[364,363,362,1],[364,357,359,1],[364,362,357,1],[365,363,364,3],[363,366,360,1],[366,363,370,1],[367,360,366,2],[369,363,365,1],[370,363,369,3],[366,370,371,1],[368,366,372,1],[372,366,371,2],[368,372,373,1],[371,370,374,3],[372,371,375,1],[376,372,375,1],[376,377,372,2],[373,378,368,1],[380,377,375,1],[375,371,380,1],[380,371,374,1],[381,377,380,2],[382,377,381,1],[372,377,382,1],[383,372,382,2],[372,383,373,1],[382,384,383,3],[381,385,382,1],[385,386,382,1],[384,382,386,2],[387,388,384,1],[388,387,389,3],[390,388,389,1],[387,384,386,1],[393,392,391,2],[391,394,393,1],[380,393,381,1],[381,393,385,1],[385,393,394,1],[387,386,385,2],[394,387,385,1],[391,389,394,1],[391,395,389,1],[389,387,394,1],[395,396,389,3],[398,389,396,1],[395,397,396,1],[396,397,398,2],[388,399,400,1],[398,399,388,3],[397,399,398,1],[389,398,390,1],[390,398,388,2],[397,493,753,1],[397,753,399,3],[400,399,401,1],[402,400,401,1],[401,266,267,2],[403,266,401,1],[403,271,266,1],[401,399,403,1],[384,388,383,1],[267,383,401,2],[383,388,401,1],[402,401,388,1],[402,388,400,2],[263,383,267,1],[262,361,261,3],[261,361,404,1],[260,261,404,1],[263,259,405,2],[260,405,259,1],[259,263,267,3],[404,361,367,1],[406,378,373,1],[406,373,404,2],[404,367,406,1],[406,366,368,1],[406,367,366,1],[367,361,360,1],[368,379,406,2],[253,407,255,1],[407,408,255,1],[409,255,408,1],[262,255,409,1],[262,411,361,3],[411,410,361,1],[408,262,409,1],[408,411,262,2],[408,407,352,1],[352,411,408,3],[315,412,407,1],[315,407,415,1],[352,407,412,2],[413,407,253,1],[253,250,413,3],[414,407,413,1],[415,407,414,1],[314,315,415,2],[315,343,412,1],[343,350,412,1],[414,314,415,1],[413,250,314,1],[416,180,166,3],[416,166,230,1],[417,188,416,1],[416,230,417,2],[416,187,180,1],[416,188,187,3],[331,194,190,1],[331,190,188,1],[230,232,417,2],[231,232,230,1],[188,330,331,3],[417,336,327,1],[188,327,330,1],[417,327,188,2],[340,227,226,1],[338,336,232,1],[232,336,417,1],[232,339,338,1],[227,340,339,2],[232,227,339,1],[356,226,228,1],[356,228,358,2],[419,461,418,1],[420,418,461,3],[420,419,418,1],[420,421,419,1],[422,419,421,2],[422,421,423,1],[422,423,424,3],[423,425,424,1],[427,426,420,1],[420,461,427,2],[427,461,428,1],[423,421,429,1],[429,421,430,1],[420,426,421,1],[427,421,426,2],[427,431,421,1],[432,430,433,1],[429,434,425,1],[430,434,429,1],[434,430,432,3],[435,432,433,1],[436,430,421,1],[436,433,430,2],[434,432,435,1],[435,437,434,3],[435,433,441,1],[438,435,439,1],[437,435,440,2],[438,439,441,1],[438,441,442,3],[443,438,442,1],[444,441,433,1],[439,435,441,2],[436,445,433,1],[444,433,446,1],[446,433,445,1],[436,421,431,1],[436,447,445,2],[446,445,448,1],[445,449,448,1],[446,450,451,2],[446,452,450,1],[446,448,452,3],[449,452,448,1],[449,445,447,1],[428,453,427,2],[449,447,453,1],[431,453,436,3],[436,453,447,1],[453,431,427,1],[453,428,449,2],[428,454,455,1],[449,613,452,1],[449,428,613,1],[428,455,613,1],[454,428,456,2],[457,454,456,1],[454,458,455,1],[457,458,454,1],[459,455,458,1],[461,456,428,3],[459,458,462,1],[459,462,463,1],[463,464,459,2],[463,462,464,1],[462,458,464,3],[464,458,465,1],[465,458,457,1],[456,466,457,2],[457,466,465,1],[461,466,456,3],[467,466,461,1],[465,466,467,1],[464,465,468,2],[470,471,469,1],[465,472,471,1],[465,467,472,1],[461,473,472,1],[461,472,467,3],[474,471,470,1],[468,465,474,1],[465,471,474,2],[464,468,474,1],[365,364,475,3],[475,474,470,1],[475,470,365,1],[476,229,221,2],[359,229,476,1],[476,364,359,3],[475,364,476,1],[365,470,369,1],[470,469,369,2],[477,478,374,1],[370,477,374,1],[469,477,370,1],[369,469,370,1],[469,471,477,2],[471,479,477,1],[380,374,478,1],[380,480,393,2],[481,478,477,1],[380,478,481,3],[380,481,480,1],[480,481,393,1],[482,393,473,2],[473,393,481,1],[473,481,479,3],[479,481,477,1],[471,472,479,1],[392,393,482,2],[392,482,473,1],[479,472,483,1],[479,483,473,1],[473,483,472,1],[473,484,392,2],[485,419,484,1],[461,484,473,1],[419,485,461,1],[485,484,461,1],[419,392,484,3],[486,392,419,1],[486,487,392,1],[392,487,391,2],[490,424,488,1],[486,489,391,3],[488,489,490,1],[490,489,486,1],[391,487,486,2],[419,490,486,1],[490,419,422,3],[488,756,489,1],[491,756,488,1],[488,492,491,2],[493,494,495,1],[491,495,494,1],[491,492,496,1],[491,496,495,1],[497,492,488,2],[497,496,492,1],[424,497,488,1],[495,496,498,2],[495,498,499,1],[495,499,754,3],[493,495,754,1],[499,500,754,1],[499,501,500,2],[498,502,499,1],[500,501,503,3],[500,503,752,1],[501,499,502,1],[503,501,502,2],[504,752,503,1],[505,755,504,1],[502,506,503,1],[498,507,502,1],[503,508,504,2],[506,508,503,1],[510,509,498,1],[510,498,511,1],[496,497,513,1],[514,513,497,3],[424,514,497,1],[424,425,434,1],[434,514,424,2],[514,434,437,1],[515,516,514,3],[513,514,496,1],[496,514,498,1],[514,516,511,2],[514,511,498,1],[515,514,437,3],[516,515,437,1],[516,437,440,1],[438,516,440,2],[440,435,438,1],[516,438,511,1],[511,512,510,1],[517,509,512,1],[517,506,509,3],[512,511,518,1],[518,517,512,1],[510,512,509,2],[519,518,511,1],[517,518,520,3],[517,522,521,1],[523,521,522,1],[520,518,519,2],[520,522,517,1],[524,522,520,3],[525,522,524,1],[525,526,522,1],[524,520,1044,2],[526,527,522,1],[527,528,522,1],[522,528,523,1],[529,523,528,1],[523,529,521,2],[529,530,521,1],[531,532,528,1],[533,531,528,2],[532,531,533,1],[533,534,532,3],[532,534,529,1],[528,532,529,1],[535,528,527,2],[536,528,535,1],[536,533,528,3],[535,527,526,1],[529,537,530,1],[538,529,534,2],[537,529,538,1],[534,533,536,1],[539,536,535,1],[534,540,538,1],[541,536,539,2],[542,543,541,1],[543,536,541,1],[536,544,534,1],[543,544,536,1],[540,546,545,3],[545,546,547,1],[548,547,546,1],[534,544,550,2],[540,534,550,1],[543,549,544,3],[549,543,551,1],[542,551,543,1],[552,542,541,2],[542,552,551,1],[552,553,551,3],[553,554,551,1],[553,556,554,1],[555,556,553,2],[556,557,554,1],[559,557,558,1],[559,554,557,1],[560,561,555,1],[562,555,561,2],[556,555,562,1],[563,556,562,1],[564,556,563,2],[557,564,558,1],[556,564,557,3],[565,560,555,1],[561,560,565,1],[563,562,566,2],[562,567,566,1],[310,567,309,3],[568,569,567,1],[567,569,558,1],[558,564,567,2],[567,564,563,1],[567,563,566,1],[567,562,570,1],[309,567,570,1],[570,562,571,2],[310,568,567,1],[569,572,558,1],[572,573,558,1],[558,573,559,1],[559,573,574,3],[559,574,575,1],[576,578,577,1],[581,572,569,2],[578,546,577,1],[579,578,576,3],[576,575,574,1],[574,579,576,1],[574,573,572,2],[747,578,579,1],[578,747,546,3],[576,546,540,1],[576,577,546,1],[581,583,579,2],[579,583,582,1],[574,581,579,1],[572,581,574,1],[583,581,582,1],[584,763,582,3],[584,298,763,1],[763,298,287,1],[288,584,296,2],[288,298,584,1],[582,581,585,3],[584,582,585,1],[584,585,586,1],[299,587,309,2],[587,310,309,1],[296,586,299,3],[299,586,587,1],[296,584,586,1],[586,585,587,2],[585,581,569,1],[310,585,569,1],[310,569,568,1],[587,585,310,1],[588,589,591,2],[221,589,476,1],[476,592,475,1],[589,592,476,2],[589,588,592,1],[592,474,475,3],[592,464,474,1],[590,592,588,1],[460,459,464,2],[460,592,590,1],[460,464,592,3],[223,591,589,1],[223,589,221,1],[225,223,224,2],[590,588,591,1],[223,594,591,1],[594,223,225,1],[225,593,595,1],[593,225,118,2],[594,602,591,1],[603,590,591,1],[591,602,603,1],[602,594,604,1],[599,594,225,3],[594,599,604,1],[602,605,603,1],[981,605,607,2],[602,607,605,1],[608,607,602,3],[609,460,590,1],[605,609,603,1],[609,590,603,2],[609,459,460,1],[609,610,459,3],[611,609,605,1],[611,610,609,1],[450,452,612,2],[452,613,612,1],[613,455,614,1],[459,614,455,1],[459,610,615,1],[615,614,459,2],[615,610,611,1],[606,611,605,1],[616,615,611,2],[618,450,612,1],[614,615,619,3],[614,619,620,1],[620,619,615,1],[615,621,620,2],[616,621,615,1],[622,623,624,3],[622,624,616,1],[621,616,624,1],[625,622,626,2],[623,621,624,1],[623,622,625,1],[625,1048,623,1],[1048,621,623,1],[627,1048,625,2],[628,627,625,1],[629,628,625,1],[629,625,630,1],[626,631,625,1],[625,631,630,3],[626,632,631,1],[633,629,630,1],[631,635,630,2],[612,627,618,1],[618,627,628,3],[628,450,618,1],[617,450,628,1],[630,634,636,2],[636,633,630,1],[635,637,630,3],[634,630,637,1],[639,648,638,1],[629,633,640,2],[640,617,629,1],[628,629,617,1],[633,636,639,1],[633,639,640,1],[641,617,640,3],[638,641,639,1],[639,641,640,1],[444,641,638,2],[446,641,444,1],[451,450,617,3],[446,451,641,1],[641,451,617,1],[645,644,643,2],[648,646,638,1],[444,638,647,3],[646,647,638,1],[646,648,1026,1],[648,645,1026,2],[649,645,648,1],[645,649,644,1],[651,650,644,1],[651,652,650,1],[653,651,644,2],[653,644,649,1],[654,653,649,1],[651,656,637,2],[651,637,655,1],[655,652,651,3],[649,648,639,1],[636,649,639,1],[649,636,634,2],[634,654,649,1],[654,634,637,3],[654,637,656,1],[656,653,654,1],[651,653,656,2],[657,652,655,1],[655,637,635,1],[662,652,657,1],[658,652,662,1],[652,658,650,2],[657,655,659,1],[657,659,660,1],[657,660,661,1],[661,662,657,1],[664,663,662,3],[665,663,664,1],[665,664,666,1],[665,666,667,2],[669,668,665,1],[663,665,668,3],[670,671,666,1],[666,664,670,1],[673,675,674,2],[674,675,676,1],[677,674,676,3],[671,670,678,1],[664,678,670,1],[666,679,667,2],[666,671,680,1],[671,678,680,1],[677,681,664,1],[677,676,681,1],[664,681,678,2],[681,682,678,1],[678,682,680,1],[684,683,679,2],[679,666,684,1],[684,666,685,3],[666,680,685,1],[685,680,686,1],[686,680,682,2],[686,682,687,1],[688,686,687,3],[688,687,689,1],[689,687,690,1],[689,690,691,2],[692,685,686,1],[693,688,689,1],[694,688,693,1],[695,688,694,1],[695,686,688,2],[696,695,694,1],[694,697,696,1],[701,700,702,1],[700,705,702,1],[699,705,700,3],[699,707,705,1],[705,707,709,1],[708,709,707,2],[709,710,705,1],[705,710,711,3],[655,635,659,1],[660,659,714,1],[714,715,660,2],[716,660,715,1],[718,714,659,3],[719,718,659,1],[718,720,714,1],[714,720,715,2],[717,715,721,1],[720,721,715,1],[723,721,724,1],[724,721,720,1],[722,725,726,3],[727,722,726,1],[726,725,730,1],[726,730,731,2],[728,729,732,1],[734,733,735,3],[537,737,738,1],[738,737,736,1],[736,538,738,2],[737,537,538,1],[737,538,736,3],[738,540,545,1],[538,540,738,1],[739,530,537,2],[739,521,530,1],[517,521,739,1],[740,739,537,1],[537,738,740,1],[740,738,545,2],[545,547,741,1],[506,517,739,1],[506,739,508,2],[507,498,509,1],[509,506,507,3],[502,507,506,1],[742,739,740,1],[742,743,739,2],[508,739,743,1],[743,742,508,3],[504,742,740,1],[504,744,742,1],[744,508,742,2],[741,740,545,1],[504,740,547,1],[547,740,741,1],[508,744,504,1],[548,504,547,2],[548,505,504,1],[745,505,548,1],[548,746,745,1],[747,746,548,1],[745,746,747,3],[546,747,548,1],[745,747,748,1],[505,749,750,2],[750,749,283,1],[750,283,282,3],[751,753,282,1],[753,751,399,1],[505,745,283,2],[283,749,505,1],[752,750,282,3],[282,754,752,1],[753,754,282,1],[754,500,752,2],[750,752,504,1],[750,755,505,1],[750,504,755,1],[493,754,753,1],[493,397,494,2],[756,491,494,1],[489,756,494,1],[399,751,757,2],[397,758,494,1],[494,758,489,3],[395,391,489,1],[397,395,758,1],[489,758,395,2],[277,751,282,1],[757,751,277,3],[275,757,277,1],[399,757,759,1],[275,759,757,2],[271,403,275,1],[403,759,275,1],[403,399,759,1],[284,283,745,1],[293,748,287,2],[287,748,760,1],[760,761,287,1],[287,761,763,1],[763,761,762,1],[763,762,760,3],[760,748,763,1],[747,764,748,1],[764,763,748,2],[582,763,579,1],[579,763,764,3],[579,764,747,1],[576,580,575,1],[580,576,540,2],[580,540,575,1],[550,766,765,3],[766,550,544,1],[765,766,544,1],[544,549,551,2],[551,554,544,1],[765,554,559,1],[765,559,575,1],[765,544,554,1],[550,767,540,3],[540,767,575,1],[575,767,765,1],[767,550,765,2],[0,246,768,1],[770,768,246,3],[245,247,246,1],[248,773,247,1],[773,774,247,2],[774,786,247,1],[246,247,786,3],[246,786,775,1],[774,785,786,1],[788,785,774,2],[789,786,785,1],[789,775,786,1],[791,792,785,1],[792,791,799,1],[788,791,785,2],[774,793,788,1],[774,773,794,1],[774,794,793,2],[785,792,795,1],[823,825,824,3],[825,826,824,1],[828,827,826,1],[829,827,828,2],[828,826,825,1],[833,829,828,3],[833,828,835,1],[835,828,825,1],[825,837,835,2],[837,825,831,1],[835,837,838,1],[839,835,838,1],[840,835,839,1],[840,839,843,2],[119,120,897,1],[897,120,115,1],[119,897,597,1],[836,931,834,1],[841,928,836,3],[926,928,841,1],[926,841,842,1],[769,952,1,2],[21,2,952,1],[952,2,1,3],[704,957,956,1],[706,957,704,1],[703,704,956,2],[712,880,706,1],[734,735,709,3],[734,709,960,1],[709,735,710,1],[735,961,710,2],[710,961,962,1],[710,962,711,1],[986,616,611,1],[987,616,986,1],[988,989,987,2],[989,632,626,1],[989,990,632,1],[991,635,631,2],[990,991,632,1],[631,632,991,3],[989,626,987,1],[987,626,622,1],[622,616,987,2],[991,990,635,1],[635,719,659,3],[990,719,635,1],[997,989,988,1],[997,988,996,2],[998,989,997,1],[990,998,719,1],[989,998,990,1],[673,1000,675,1],[1000,673,672,2],[735,1001,961,1],[733,1001,735,1],[1001,996,995,1],[995,961,1001,1],[725,997,730,3],[725,998,997,1],[728,1001,733,1],[732,1001,728,2],[1001,997,996,1],[731,730,732,3],[730,997,1001,1],[732,730,1001,1],[1002,300,308,2],[1002,311,300,1],[318,313,312,3],[318,1003,319,1],[318,312,1003,1],[319,1003,1004,2],[319,1004,325,1],[312,311,1003,1],[1005,1003,311,1],[1005,311,1002,1],[1006,1003,1005,3],[1006,1004,1003,1],[1004,326,325,1],[1004,328,326,2],[333,328,1006,1],[328,1004,1006,3],[333,1006,1007,1],[1007,1006,1005,1],[1007,1005,1002,2],[1008,773,248,1],[248,196,1008,3],[1008,196,1007,1],[1008,1002,308,1],[1007,1002,1008,2],[1008,308,773,1],[308,309,794,1],[308,794,773,1],[794,309,793,1],[793,309,570,2],[788,571,791,1],[793,570,571,1],[788,793,571,2],[791,571,1009,1],[791,1009,802,3],[571,1010,1009,1],[561,1010,562,1],[562,1010,571,2],[1009,1010,565,1],[561,565,1010,3],[1009,565,683,1],[1009,683,1011,1],[1011,683,684,2],[1012,683,1013,1],[565,1013,683,1],[1014,553,552,1],[1015,553,1014,1],[1016,1015,1014,2],[1013,1015,1016,1],[1012,1013,1017,1],[683,1012,679,1],[1012,1017,679,1],[1018,1016,1014,3],[1013,565,1015,1],[1017,1013,667,1],[667,679,1017,2],[667,1013,1016,1],[1014,1019,1018,3],[1014,552,541,1],[1020,1014,541,1],[1020,541,1019,2],[1020,1019,1014,1],[539,1021,541,3],[1022,539,535,1],[526,525,535,1],[525,1023,535,2],[535,1023,1022,1],[1022,1024,539,1],[1024,1022,1025,1],[1023,1025,1022,1],[1023,1026,1025,2],[1026,1027,1025,1],[646,1026,442,1],[647,646,442,2],[647,442,444,1],[444,442,441,3],[1024,1021,539,1],[1024,1025,1031,1],[1025,1028,1031,2],[1031,1028,1029,1],[1030,1029,1032,3],[1028,1032,1029,1],[1029,1030,1033,1],[1029,1033,1035,2],[643,1030,1032,1],[1025,1027,1032,1],[1028,1025,1032,1],[1027,1026,645,1],[1032,642,643,2],[642,1032,1027,1],[643,642,645,1],[1027,645,642,1],[1030,658,1033,1],[1034,1033,658,3],[658,1030,650,1],[1035,1033,1034,1],[663,1034,658,2],[662,663,658,1],[1034,663,1035,3],[650,1030,643,1],[643,644,650,1],[1029,1035,668,2],[663,668,1035,1],[1021,1024,1037,3],[1021,1019,541,1],[1036,1037,1024,1],[1024,1031,1036,2],[1036,1031,1029,1],[668,669,1029,1],[1036,1029,669,1],[1038,1021,1037,1],[1038,1019,1021,3],[1018,1019,1038,1],[1039,1018,1038,1],[667,1016,1018,2],[667,1018,1039,1],[665,667,1039,3],[665,1039,1040,1],[665,1040,669,1],[669,1040,1036,2],[1037,1036,1040,1],[1039,1038,1037,3],[1037,1040,1039,1],[677,664,662,1],[677,662,661,2],[673,674,713,1],[674,677,661,1],[661,660,674,1],[716,1041,660,1],[660,1041,674,2],[674,1041,713,1],[1042,827,807,1],[827,1042,826,2],[807,692,1042,1],[1042,692,695,3],[695,692,686,1],[1042,695,698,1],[698,695,696,2],[826,698,824,1],[826,1042,698,3],[1044,1045,1043,1],[1043,524,1044,1],[1045,443,1043,2],[524,1043,443,1],[1046,1026,1023,1],[442,1026,1046,1],[524,1023,525,1],[1046,1023,524,2],[524,442,1046,1],[442,524,443,1],[511,438,519,1],[519,438,443,1],[1044,520,1045,3],[1045,519,443,1],[1045,520,519,1],[612,1047,627,2],[612,613,1047,1],[613,614,1047,3],[1047,614,1048,1],[1048,614,620,1],[1048,620,621,2],[627,1047,1048,1],[1007,196,333,3],[333,196,334,1],[196,195,334,1],[334,195,1049,2],[195,193,1049,1],[194,331,332,1],[194,332,1049,1],[193,194,1049,1],[332,334,1049,2],[332,333,334,1],[1015,565,555,1],[553,1015,555,2],[286,1050,274,1],[1050,286,295,3],[286,289,295,1],[1050,295,303,1],[270,274,1050,2],[1050,269,270,1],[269,268,252,3],[268,1050,302,1],[1050,303,302,1],[269,1050,268,2],[268,1051,1052,1],[302,304,268,1],[304,1051,268,1],[305,1051,304,1],[305,307,1051,2],[1051,313,251,1],[1052,1051,251,1],[268,1052,252,1],[252,1052,251,1],[307,306,313,3],[1051,307,313,1],[429,425,423,1],[404,373,405,2],[405,260,404,1],[263,405,373,3],[373,383,263,1],[422,424,1053,1],[1053,424,490,2],[1053,490,422,1],[1054,748,293,3],[293,292,1054,1],[292,280,291,1],[1054,292,1055,2],[292,291,1055,1],[284,1055,291,1],[745,1055,284,1],[1056,284,281,1],[283,1056,281,3],[284,1056,283,1],[1054,1057,748,1],[1054,1055,1057,2],[1057,1055,745,1],[748,1057,745,3],[360,1058,353,1],[411,1058,410,1],[353,1058,411,2],[361,410,360,1],[410,1058,360,3],[412,350,352,1],[352,350,343,1],[1149,1091,1090,2],[1092,1150,1093,1],[1149,1093,1150,1],[1094,1093,1149,1],[1149,1090,1094,1],[1157,1147,1144,2],[1146,1159,1144,1],[1159,1157,1144,1],[1157,1148,1147,2],[1148,1158,1145,1],[1158,1148,1157,3],[1082,1160,1085,1],[1161,1081,1083,1],[1160,1161,1083,2],[1084,1160,1083,1],[1084,1085,1160,3],[1163,1165,1166,1],[1167,1166,1165,1],[1167,1168,1162,2],[1168,1164,1162,1],[1167,1170,1166,1],[1170,1167,1162,1],[1171,1163,1166,1],[1171,1166,1170,2],[1110,1171,1170,1],[1162,1169,1170,1],[1169,1110,1170,1],[1173,1074,1174,1],[1173,1174,1175,3],[1068,1069,1176,1],[1067,1068,1176,1],[1174,1067,1176,2],[1074,1067,1174,1],[1177,1176,1069,3],[1174,1176,1178,1],[1176,1177,1178,1],[1174,1178,1180,2],[1175,1174,1180,1],[1173,1175,1181,3],[1184,1173,1181,1],[1184,1077,1173,1],[1075,1074,1173,2],[1077,1075,1173,1],[1175,1180,1181,1],[1111,1172,1069,1],[1172,1177,1069,1],[1177,1186,1178,2],[1186,1179,1178,1],[1179,1186,1185,1],[1185,1186,1182,2],[1186,1183,1182,1],[1076,1183,1186,3],[1078,1076,1186,1],[1187,1186,1177,1],[1187,1078,1186,2],[1188,1187,1177,1],[1188,1177,1172,3],[1154,1189,1155,1],[1151,1155,1190,1],[1155,1189,1190,2],[1153,1189,1154,1],[1152,1191,1153,1],[1191,1189,1153,1],[1193,1194,1192,1],[1143,1089,1193,2],[1108,1143,1193,1],[1107,1108,1193,1],[1193,1192,1107,1],[1192,1106,1107,1],[1193,1089,1088,3],[1095,1193,1088,1],[1192,1097,1106,1],[1097,1098,1106,2],[1097,1192,1196,1],[1194,1196,1192,3],[1196,1194,1195,1],[1195,1096,1196,1],[1196,1099,1097,2],[1096,1099,1196,1],[1200,1201,1198,3],[1202,1203,1199,1],[1197,1202,1199,1],[1202,1197,1206,2],[1197,1201,1206,1],[1201,1208,1206,1],[1200,1210,1201,1],[1210,1208,1201,1],[1072,1210,1200,3],[1198,1071,1200,1],[1071,1072,1200,1],[1198,1070,1071,2],[1198,1204,1070,1],[1131,1132,1212,3],[1131,1212,1213,1],[1130,1131,1213,1],[1130,1213,1115,2],[1115,1213,1215,1],[1212,1216,1213,3],[1216,1215,1213,1],[1216,1212,1217,1],[1212,1214,1217,2],[1132,1219,1212,1],[1214,1212,1219,1],[1214,1219,1220,1],[1219,1222,1220,1],[1222,1219,1134,2],[1219,1133,1134,1],[1133,1219,1132,1],[1217,1214,1220,2],[1215,1140,1115,1],[1140,1117,1115,3],[1225,1215,1216,1],[1218,1225,1216,1],[1218,1224,1225,2],[1224,1221,1225,1],[1221,1223,1225,3],[1223,1135,1225,1],[1135,1136,1225,1],[1225,1136,1137,2],[1215,1225,1137,1],[1138,1215,1137,1],[1215,1138,1140,1],[1226,1230,1229,1],[1230,1226,1141,2],[1141,1142,1230,1],[1232,1229,1230,1],[1230,1142,1232,1],[1142,1116,1232,1],[1232,1116,1139,3],[1231,1232,1139,1],[1229,1232,1231,1],[1227,1229,1231,2],[1227,1231,1228,1],[1156,1129,1233,3],[1233,1129,1120,1],[1233,1120,1234,1],[1235,1233,1234,2],[1235,1236,1233,1],[1236,1237,1233,3],[1118,1120,1129,1],[1239,1242,1234,1],[1235,1234,1242,2],[1243,1235,1242,1],[1236,1235,1243,1],[1237,1245,1233,1],[1156,1233,1245,1],[1245,1237,1246,2],[1237,1236,1246,1],[1236,1244,1246,1],[1113,1156,1245,2],[1112,1113,1245,1],[1246,1112,1245,3],[1244,1114,1246,1],[1114,1112,1246,1],[1114,1244,1128,2],[1244,1241,1128,1],[1127,1128,1241,3],[1248,1249,1250,1],[1124,1125,1252,1],[1125,1251,1252,2],[1125,1126,1251,1],[1126,1248,1251,1],[1126,1240,1248,1],[1248,1240,1238,1],[1249,1248,1238,2],[1238,1121,1249,1],[1119,1250,1249,1],[1121,1119,1249,1],[1122,1250,1119,1],[1123,1250,1122,3],[1253,1255,1254,1],[1255,1257,1258,1],[1255,1258,1254,2],[1257,1259,1258,1],[1259,1211,1258,3],[1211,1259,1209,1],[1211,1073,1258,1],[1073,1254,1258,2],[1260,1255,1253,1],[1260,1256,1255,3],[1254,1261,1253,1],[1261,1260,1253,1],[1254,1073,1064,2],[1073,1065,1064,1],[1066,1065,1073,1],[1063,1254,1064,1],[1261,1254,1063,1],[1247,1205,1207,3],[1247,1207,1256,1],[1060,1256,1260,1],[1060,1247,1256,2],[1260,1261,1061,1],[1061,1060,1260,3],[1261,1062,1061,1],[1062,1261,1063,1],[1109,1105,1104,2],[1262,1109,1104,1],[1104,1263,1262,3],[1263,1264,1262,1],[1265,1264,1263,1],[1100,1265,1263,2],[1103,1100,1263,1],[1103,1263,1104,1],[1266,1262,1264,1],[1080,1109,1262,1],[1266,1080,1262,2],[1080,1266,1079,1],[1266,1086,1079,1],[1087,1086,1266,2],[1087,1266,1102,1],[1266,1101,1102,3],[1292,1298,1291,9],[1296,1293,1295,9],[1296,1295,1298,9],[1292,1291,1297,9],[1295,1291,1298,9],[1293,1291,1295,9],[1293,1294,1291,9],[1301,1304,1303,9],[1311,1301,1303,9],[1303,1312,1311,9],[1311,1309,1301,9],[1302,1312,1308,9],[1302,1310,1312,9],[1305,1312,1303,9],[1312,1305,1308,9],[1306,1302,1308,9],[1313,1314,1299,9],[1316,1315,1299,9],[1318,1313,1299,9],[1319,1317,1313,9],[1317,1314,1313,9],[1325,1324,1323,9],[1325,1326,1324,9],[1324,1328,1323,9],[1327,1320,1322,9],[1323,1328,1322,9],[1322,1328,1327,9],[1324,1326,1328,9],[1325,1321,1326,9],[1331,1332,1329,9],[1267,1331,1329,9],[1333,1339,1336,9],[1267,1335,1331,9],[1340,1335,1267,9],[1336,1267,1337,9],[1336,1340,1267,9],[1339,1340,1336,9],[1341,1334,1342,9],[1341,1342,1344,9],[1341,1346,1334,9],[1349,1346,1341,9],[1342,1343,1351,9],[1351,1348,1347,9],[1342,1351,1347,9],[1355,1352,1361,9],[1357,1356,1359,9],[1356,1357,1352,9],[1367,1365,1366,9],[1577,1583,1587,9],[1579,1584,1583,9],[1583,1584,1585,9],[1583,1585,1587,9],[1578,1587,1586,9],[1603,1601,1604,9],[1603,1604,1605,9],[1603,1605,1608,9],[1609,1603,1608,9],[1607,1603,1609,9],[1600,1607,1606,9],[1606,1607,1609,9],[1612,1613,1610,9],[1612,1619,1613,9],[1616,1614,1617,9],[1616,1611,1614,9],[1616,1612,1615,9],[1616,1619,1612,9],[1617,1619,1616,9],[1619,1618,1613,9],[1621,1620,1622,9],[1623,1622,1620,9],[1621,1622,1627,9],[1625,1620,1621,9],[1629,1622,1623,9],[1623,1626,1629,9],[1629,1626,1624,9],[1628,1622,1629,9],[1634,1631,1630,9],[1634,1635,1632,9],[1638,1637,1636,9],[1641,1639,1636,9],[1641,1636,1644,9],[1638,1642,1644,9],[1640,1644,1642,9],[1783,1784,1785,9],[1785,1786,1782,9],[1777,1780,1779,9],[1791,1789,1788,9],[1788,1797,1793,9],[1793,1792,1788,9],[1792,1793,1794,9],[1792,1794,1790,9],[1788,1796,1797,9],[1789,1796,1788,9],[1799,1800,1795,9],[1804,1805,1802,9],[1803,1804,1802,9],[1799,1795,1804,9],[1802,1805,1806,9],[1795,1805,1804,9],[1801,1807,1798,9],[1808,1816,1811,9],[1817,1816,1808,9],[1816,1817,1818,9],[1815,1814,1818,9],[1815,1818,1817,9],[1813,1820,1810,9],[1823,1824,1825,9],[1821,1823,1826,9],[1823,1829,1824,9],[1821,1829,1823,9],[1827,1829,1821,9],[1829,1828,1824,9],[1824,1828,1822,9],[1833,1832,1830,9],[1832,1836,1831,9],[1837,1835,1834,9],[1835,1833,1830,9],[1837,1838,1839,9],[1837,1839,1835,9],[1833,1835,1839,9],[1845,1850,1841,9],[1870,1866,1868,9],[1894,1897,1898,9],[1910,1913,1909,9],[1907,1913,1910,9],[1907,1908,1914,9],[1912,1914,1913,9],[1916,1915,1919,9],[1920,1921,1919,9],[1922,1921,1920,9],[1923,1917,1922,9],[1919,1915,1920,9],[1916,1918,1915,9],[1929,1926,1928,9],[1928,1931,1929,9],[1924,1931,1928,9],[1924,1930,1931,9],[1925,1930,1924,9],[1927,1930,1925,9],[1934,1935,1933,9],[1935,1932,1933,9],[1936,1937,1938,9],[1936,1933,1937,9],[1942,1940,1938,9],[1937,1942,1938,9],[1933,1943,1937,9],[1933,1932,1943,9],[1934,1941,1932,9],[1939,1941,1934,9],[1969,1964,1970,9],[1961,1969,1967,9],[1967,1963,1968,9],[1976,1972,1975,9],[1977,1975,1978,9],[1977,1976,1975,9],[1978,1973,1980,9],[2012,2013,2015,11],[2012,2015,2016,11],[2016,2015,2017,11],[2016,2017,2019,11],[2019,2017,2021,11],[2021,2017,2022,11],[2021,2022,2023,11],[2023,2022,2024,11],[2026,2019,2021,11],[2027,2021,2023,11],[2026,2021,2027,11],[2026,2016,2019,11],[2026,2012,2016,11],[2030,2027,2041,11],[2027,2023,2031,11],[2023,2024,2031,11],[2031,2024,2033,11],[2033,2024,2034,11],[2033,2034,2035,11],[2027,2031,2041,11],[2041,2031,2033,11],[2041,2033,2035,11],[2041,2035,2040,11],[2041,2040,2042,11],[2042,2040,2039,11],[2042,2039,2038,11],[2042,2038,2037,11],[2042,2037,2043,11],[2043,2037,2036,11],[2043,2036,2029,11],[2044,2042,2043,11],[2030,2041,2042,11],[2030,2042,2044,11],[2044,2043,2045,11],[2030,2044,2045,11],[2043,2029,2028,11],[2045,2028,2012,11],[2043,2028,2045,11],[2045,2012,2026,11],[2030,2045,2027,11],[2045,2026,2027,11],[2048,2047,2046,11],[2050,2049,2048,11],[2048,2049,2047,11],[2049,2051,2047,11],[2052,2050,2048,11],[2052,2048,2046,11],[2053,2052,2046,11],[2055,2053,2046,11],[2055,2054,2053,11],[2056,2057,2054,11],[2054,2057,2053,11],[2057,2058,2053,11],[2053,2059,2052,11],[2058,2059,2053,11],[2059,2050,2052,11],[2055,2056,2054,11],[2060,2056,2055,11],[2059,2061,2050,11],[2058,2064,2059,11],[2064,2061,2059,11],[2066,2064,2058,11],[2057,2066,2058,11],[2056,2068,2057,11],[2068,2066,2057,11],[2070,2068,2056,11],[2060,2070,2056,11],[2071,2060,2055,11],[2072,2060,2071,11],[2073,2072,2071,11],[2047,2073,2071,11],[2051,2074,2047,11],[2074,2073,2047,11],[2047,2071,2055,11],[2047,2055,2046,11],[2076,2070,2060,11],[2072,2077,2060,11],[2077,2076,2060,11],[2073,2077,2072,11],[2079,2077,2073,11],[2074,2079,2073,11],[2080,2079,2074,11],[2051,2080,2074,11],[2049,2080,2051,11],[2082,2080,2049,11],[2061,2082,2050,11],[2050,2082,2049,11],[2086,2084,2085,11],[2087,2086,2088,11],[2086,2085,2089,11],[2088,2086,2089,11],[2090,2084,2086,11],[2091,2086,2087,11],[2091,2090,2086,11],[2093,2091,2092,11],[2091,2093,2090,11],[2093,2094,2090,11],[2095,2093,2096,11],[2093,2092,2096,11],[2096,2092,2097,11],[2092,2091,2097,11],[2097,2091,2098,11],[2098,2091,2099,11],[2099,2091,2087,11],[2100,2093,2095,11],[2094,2093,2100,11],[2097,2098,2065,11],[2098,2099,2062,11],[2065,2098,2062,11],[2067,2097,2065,11],[2096,2097,2067,11],[2069,2096,2067,11],[2095,2096,2069,11],[2100,2095,2069,11],[2075,2100,2069,11],[2101,2100,2075,11],[2101,2094,2100,11],[2089,2085,2102,11],[2085,2084,2102,11],[2102,2084,2103,11],[2103,2084,2104,11],[2084,2094,2104,11],[2104,2094,2101,11],[2094,2084,2090,11],[2078,2101,2075,11],[2104,2101,2078,11],[2103,2104,2078,11],[2102,2103,2081,11],[2081,2103,2078,11],[2089,2102,2081,11],[2083,2089,2081,11],[2088,2089,2083,11],[2063,2088,2083,11],[2087,2088,2063,11],[2099,2087,2062,11],[2062,2087,2063,11],[2107,2106,2108,11],[2108,2106,2105,11],[2108,2105,2109,11],[2110,2105,2111,11],[2106,2111,2105,11],[2110,2111,2112,11],[2113,2112,2111,11],[2114,2112,2113,11],[2116,2114,2113,11],[2115,2114,2116,11],[2116,2113,2117,11],[2118,2113,2111,11],[2117,2113,2118,11],[2118,2111,2119,11],[2120,2111,2106,11],[2119,2111,2120,11],[2120,2106,2107,11],[2114,2110,2112,11],[2121,2114,2115,11],[2122,2114,2121,11],[2122,2123,2114,11],[2123,2110,2114,11],[2020,2119,2120,11],[2025,2120,2107,11],[2020,2120,2025,11],[2020,2118,2119,11],[2018,2118,2020,11],[2018,2117,2118,11],[2014,2117,2018,11],[2014,2116,2117,11],[2014,2115,2116,11],[2124,2115,2014,11],[2124,2121,2115,11],[2125,2121,2124,11],[2125,2122,2121,11],[2127,2123,2122,11],[2109,2105,2128,11],[2109,2128,2129,11],[2127,2128,2123,11],[2129,2128,2127,11],[2128,2105,2110,11],[2128,2110,2123,11],[2125,2127,2122,11],[2130,2127,2125,11],[2130,2129,2127,11],[2132,2109,2129,11],[2132,2129,2130,11],[2134,2108,2109,11],[2134,2109,2132,11],[2032,2108,2134,11],[2032,2107,2108,11],[2025,2107,2032,11],[2035,2034,2040,11],[2040,2133,2039,11],[2040,2034,2133,11],[2039,2133,2038,11],[2038,2133,2131,11],[2038,2131,2037,11],[2037,2131,2036,11],[2036,2131,2126,11],[2036,2126,2029,11],[2029,2126,2028,11],[2028,2126,2013,11],[2028,2013,2012,11]],w:[0.0264,0.0219,0.0451,0.0589,0.0607,0.0373,0.0373,0.0635,0.0253,0.0153,0.0214,0.0153,0.0179,0.0199,0,0,0.0607,0,0,0,0.0762,0.057,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0294,0.0302,0.0377,0,0,0,0,0,0,0,0,0.0749,0.0534,0.0373,0.0294,0.0294,0.0556,0.0562,0.0766,0.0397,0.0373,0,0,0,0,0.0439,0,0,0,0.0362,0,0,0,0,0,0,0,0,0.0176,0.0199,0.057,0,0,0.0264,0.0219,0.0451,0.0729,0.0151,0.0151,0.0203,0.0237,0.0346,0.0558,0.0564,0,0,0,0,0.0006,0.01,0.0006,0.0115,0.032,0.0812,0.0059,0.0162,0.0248,0.0428,0.0784,0,0,0,0,0.0001,0.0099,0.0006,0.0355,0.0197,0.0046,0.0568,0.032,0.0197,0.0056,0.0007,0,0,0.0211,0.0683,0.0589,0.0643,0.0143,0,0.0034,0.0308,0.0068,0.0703,0.0955,0,0.0898,0.0292,0.015,0.0079,0,0.0425,0.0209,0,0.0641,0.0693,0.0848,0.0325,0.0089,0.0705,0,0,0,0,0,0,0,0,0,0,0,0.0119,0.0108,0.0006,0.0358,0,0.0195,0.0143,0.0292,0.0493,0.015,0.0001,0,0.0944,0.076,0.038,0.0036,0.0217,0.0002,0,0.0989,0,0,0,0,0,0,0.0089,0.0095,0,0,0,0,0,0,0,0,0.097,0.0933,0,0.0913,0,0.0868,0,0.0973,0,0.0683,0.0693,0.0089,0.0095,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0359,0.0026,0.0502,0,0.0361,0,0.0175,0,0,0.0035,0,0.0118,0.0016,0,0.0033,0.0078,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0359,0.0361,0.0502,0,0,0,0,0.0175,0,0,0,0,0,0,0,0,0,0.0035,0.0026,0,0,0.0118,0,0.0016,0.0033,0,0,0.0078,0,0,0,0.0033,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.04,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.04,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0033,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0741,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0503,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0737,0.0211,0.0497,0.0721,0.0546,0.0206,0.0447,0.0186,0.0108,0,0.0515,0.052,0.0493,0.0607,0.0605,0.0669,0,0.0639,0.0351,0.0375,0.0357,0.0353,0.0277,0.0081,0.0316,0.0081,0.0084,0.0325,0.0318,0.0083,0.0135,0.0186,0.0168,0.013,0.0192,0.0018,0.0016,0.0032,0.0516,0,0.0587,0.0661,0.0647,0.0663,0.0627,0.048,0.0406,0,0.0621,0.0635,0.0491,0.0524,0.0667,0.0417,0,0.0669,0.0524,0.0669,0.0591,0,0.0605,0.0482,0,0,0.0466,0.0464,0.057,0,0.0924,0,0.0743,0,0,0,0.0579,0.0649,0.0711,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.095,0.0671,0.0909,0,0,0,0.047,0.0542,0.0406,0.0408,0.0406,0,0,0,0,0,0,0,0,0,0,0,0,0.0743,0.0733,0,0.0699,0.044,0.0246,0.0248,0.0651,0.0277,0.0225,0.0729,0.0729,0.0661,0.0482,0.055,0.0725,0.0643,0.0399,0.0415,0.0413,0.0341,0.0631,0.0705,0.0353,0.0758,0.0675,0.0351,0.077,0.077,0.0651,0.081,0.0501,0.0499,0,0.0564,0.0856,0.0589,0.0843,0.0572,0.0534,0.0758,0.0743,0.0534,0,0.0843,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0581,0,0.0741,0.0528,0,0.0482,0.0605,0.0768,0.056,0.0643,0,0.0428,0.0516,0.0697,0.0328,0.0404,0.0544,0.0703,0.0617,0.0677,0.0747,0.0589,0.048,0.0587,0.0432,0.0449,0.0364,0.0484,0.057,0.0579,0.057,0.055,0,0.0497,0.0503,0,0.0406,0.0364,0.0556,0.041,0.057,0.0447,0,0.0522,0.0137,0.0182,0.0161,0.0155,0.0209,0.0209,0.0012,0.0014,0.003,0.0261,0.0271,0.0069,0.0084,0.0304,0.0271,0.0069,0.0184,0.0072,0.007,0,0.0778,0,0,0,0.0937,0,0,0,0,0.0757,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0894,0,0.0772,0,0.0758,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0924,0,0,0.081,0.0721,0,0,0,0,0,0,0,0,0.085,0.0585,0.0585,0.0757,0,0.0852,0.0641,0.0621,0.0485,0.0854,0.078,0.0772,0.0768,0.0522,0.0788,0.0518,0.0482,0.0683,0.0804,0.0641,0.0733,0.0772,0.0436,0.044,0.0495,0.0432,0.0687,0.0679,0.0681,0.0691,0.0428,0.0603,0.0603,0.0425,0.0438,0.0421,0.0402,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0952,0,0.0659,0.0835,0,0,0.0623,0.0946,0.0703,0.0657,0,0.0806,0.0507,0,0.0436,0.0609,0.0812,0.0384,0,0.076,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t:"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"},jaw:{v:[0.551,-0.1065,2.133,0.5553,-0.1052,2.1356,0.5544,-0.1055,2.1231,0.6106,-0.0636,2.1138,0.6116,-0.061,2.1129,0.6079,-0.066,2.1251,0.6079,-0.066,2.1251,0.6187,-0.0749,2.1115,0.6041,-0.0834,2.1321,0.5998,-0.0774,2.1389,0.603,-0.0737,2.1346,0.5964,-0.0762,2.1389,0.5984,-0.0904,2.1372,0.5908,-0.0932,2.136,0.6429,-0.0547,2.1033,0.6356,-0.0472,2.105,0.6123,-0.0517,2.1129,0.6132,-0.0519,2.1129,0.6209,-0.0659,2.0879,0.5789,-0.0932,2.1101,0.5466,-0.1046,2.1084,0.5414,-0.1127,2.1186,0.5784,-0.1018,2.0985,0.5356,-0.1173,2.1029,0.5671,-0.0994,2.0906,0.5581,-0.1026,2.0838,0.59,-0.0764,2.0688,0.5631,-0.1076,2.083,0.6195,-0.0641,2.0732,0.627,-0.0726,2.0698,0.5551,-0.1092,2.0724,0.6055,-0.0736,2.0588,0.6295,-0.0577,2.0597,0.6346,-0.0584,2.0744,0.6344,-0.0292,2.0494,0.5811,-0.0453,2.0587,0.5961,-0.0017,2.0341,0.5622,-0.0432,2.0463,0.5846,0.0002,2.0305,0.6551,-0.0458,2.0487,0.6476,-0.0078,2.0358,0.6479,0.0134,2.038,0.5811,0.0453,2.0587,0.5622,0.0432,2.0463,0.5367,0.0987,2.0622,0.6344,0.0292,2.0494,0.6842,-0.0301,2.0366,0.6782,-0.0136,2.0347,0.6551,0.0458,2.0487,0.6727,0.0003,2.0323,0.678,0.0151,2.0351,0.683,0.0074,2.0272,0.6835,-0.0075,2.0271,0.6842,0.0301,2.0366,0.6947,0.01,2.0275,0.702,0.0246,2.0414,0.695,-0.0087,2.0271,0.6987,-0.0311,2.0487,0.7124,0,2.052,0.707,-0.006,2.0405,0.7014,-0.0286,2.0589,0.6714,-0.0483,2.0533,0.7,-0.0221,2.0661,0.699,-0.0337,2.0619,0.6795,-0.0485,2.0744,0.7033,-0.0071,2.0622,0.6962,-0.0156,2.0652,0.6865,-0.0367,2.0775,0.6881,-0.025,2.0716,0.673,-0.0336,2.0835,0.6967,0.0322,2.0498,0.7014,0.0286,2.0589,0.6962,0.0155,2.0657,0.7012,0.0203,2.0659,0.6965,0.0076,2.0625,0.6407,-0.0426,2.1296,0.6279,-0.0438,2.1291,0.6507,-0.0426,2.1249,0.6921,-0.0303,2.0969,0.7021,-0.026,2.0926,0.7118,-0.0144,2.09,0.714,-0.0077,2.0913,0.7135,0,2.0912,0.714,0.0077,2.0914,0.7119,0.0142,2.0909,0.6998,0.027,2.0959,0.6849,0.0325,2.1058,0.6662,0.0394,2.1166,0.651,0.0431,2.1251,0.6407,0.0426,2.1296,0.6288,0.0436,2.1296,0.6185,0.0532,2.1155,0.6171,0.0529,2.1152,0.6365,0.047,2.1049,0.6269,-0.05,2.1238,0.6269,0.0521,2.1251,0.673,0.0336,2.0835,0.6882,0.025,2.0716,0.5784,0.1018,2.0985,0.5466,0.1046,2.1084,0.5757,0.0922,2.1221,0.6346,0.0584,2.0743,0.6195,0.0641,2.0732,0.6213,0.0659,2.0881,0.6123,0.0788,2.1257,0.59,0.0764,2.0688,0.5631,0.1076,2.083,0.5671,0.0994,2.0906,0.627,0.0726,2.0698,0.6295,0.0577,2.0597,0.6714,0.0483,2.0533,0.6055,0.0736,2.0588,0.5551,0.1092,2.0724,0.5989,0.09,2.1374,0.5908,0.0932,2.136,0.5414,0.1127,2.1186,0.5356,0.1173,2.1029,0.5581,0.1026,2.0838,0.551,0.1065,2.133,0.5553,0.1052,2.1356,0.5544,0.1055,2.1231,0.6306,0.0708,2.1068,0.5964,0.0762,2.139,0.5964,0.0762,2.139,0.6031,0.0729,2.1353,0.6068,0.0717,2.1331,0.6104,0.0667,2.1266,0.6124,0.0656,2.1154,0.6165,0.0591,2.1151,0.6453,0.0536,2.1022,0.699,0.0337,2.0619,0.6782,0.049,2.075,0.6865,0.0367,2.0775,0.5919,0.1145,2.1565,0.5976,0.077,2.1432,0.6156,0.0933,2.1561,0.6271,0.0618,2.1419,0.6397,0.0546,2.1281,0.6846,0.043,2.1026,0.633,0.0876,2.1473,0.6389,0.0716,2.1382,0.6511,0.0705,2.1324,0.6779,0.0575,2.1221,0.6908,0.0529,2.104,0.6775,0.052,2.1711,0.6726,0.0454,2.1827,0.6618,0.0728,2.1874,0.6782,0.0583,2.1605,0.6503,0.0865,2.1588,0.7208,0.0488,2.1433,0.6951,0.0614,2.1562,0.684,0.0634,2.1261,0.6974,0.0647,2.1357,0.6663,0.0611,2.1488,0.7146,0.0551,2.1149,0.7236,0.0526,2.1281,0.7275,0.041,2.1357,0.732,0.0292,2.1476,0.7157,0.0338,2.1556,0.7243,0.0168,2.1616,0.7027,0.0209,2.1697,0.7416,0.0253,2.1348,0.7307,0.0334,2.1091,0.7391,0.0308,2.1138,0.7478,0.0134,2.1111,0.7356,0.0153,2.1396,0.7191,-0.015,2.1646,0.746,0.0038,2.1505,0.7453,0.0077,2.1288,0.7419,-0.0103,2.1463,0.7461,-0.0172,2.1081,0.7326,-0.0175,2.095,0.7246,-0.017,2.0993,0.7269,-0.0297,2.0981,0.7438,-0.0217,2.1297,0.7356,-0.0153,2.1391,0.731,-0.0302,2.1452,0.6994,-0.0323,2.1669,0.7379,-0.0329,2.1223,0.7267,-0.0397,2.1349,0.6975,-0.0214,2.1701,0.7109,-0.0539,2.1112,0.6989,-0.0509,2.1086,0.7193,-0.0398,2.1007,0.724,-0.049,2.1278,0.7207,-0.0479,2.1442,0.7306,-0.032,2.108,0.6755,-0.0347,2.1745,0.6795,-0.0235,2.1818,0.6725,-0.0448,2.1806,0.6606,-0.0559,2.1907,0.6603,-0.0745,2.1855,0.6267,-0.0924,2.1783,0.6423,-0.0535,2.1963,0.6518,-0.0399,2.1979,0.6353,-0.0609,2.2041,0.6148,-0.0737,2.2164,0.6201,-0.084,2.204,0.6267,-0.0599,2.1416,0.5991,-0.076,2.1425,0.5917,-0.1148,2.1563,0.643,-0.0545,2.1259,0.6541,-0.0828,2.1595,0.6168,-0.0847,2.1359,0.6357,-0.0763,2.1396,0.6528,-0.0673,2.1297,0.6749,-0.052,2.1187,0.6597,-0.0645,2.1391,0.6771,-0.0588,2.1587,0.6774,-0.0514,2.1683,0.6915,-0.0409,2.0956,0.6903,-0.053,2.1052,0.6872,-0.0603,2.1247,0.686,-0.0629,2.1502,0.7002,-0.0634,2.1344,0.6989,-0.0553,2.1578,0.7085,-0.0295,2.0901,0.7103,-0.0412,2.0931,0.7214,-0.0128,2.0916,0.7181,-0.0292,2.0957,0.6272,0.0913,2.1821,0.6002,0.1067,2.2016,0.6203,0.084,2.2038,0.5324,0.1299,2.1923,0.5691,0.1167,2.1457,0.5185,0.1173,2.1442,0.6423,0.0534,2.1963,0.6611,0.0558,2.1916,0.6355,0.0604,2.2042,0.6147,0.0738,2.2165,0.7008,0.0098,2.1785,0.6744,0.0357,2.175,0.6795,0.0228,2.1825,0.6894,0.0343,2.1728,0.736,0.0173,2.0942,0.7441,-0.0039,2.0962,0.7262,0.0125,2.0994,0.7237,0.0266,2.0973,0.7212,0.0129,2.0916,0.7245,0.0348,2.0997,0.7179,0.0265,2.0977,0.709,0.0425,2.094,0.7069,0.031,2.0929,0.7093,0.0533,2.1091,0.699,0.0518,2.1086,0.5691,-0.1167,2.1457,0.5185,-0.1173,2.1442,0.5324,-0.1299,2.1923,0.6002,-0.1067,2.2016,0.6503,-0.0231,2.2673,0.6531,-0.0063,2.2454,0.6416,-0.0214,2.2663,0.6222,-0.0146,2.282,0.6558,-0.0018,2.2529,0.6375,-0.0022,2.2894,0.6383,0.012,2.2637,0.5998,-0.0171,2.2978,0.6297,-0.0032,2.2888,0.6165,-0.0009,2.3021,0.6024,0.0153,2.2959,0.6188,0.0191,2.2871,0.6284,0.0244,2.2917,0.6399,0.0227,2.2663,0.5902,0.024,2.3035,0.6066,-0.0031,2.3158,0.5991,-0.0072,2.3072,0.5918,-0.0027,2.3133,0.5873,0.0177,2.3071,0.6138,-0.033,2.2809,0.6035,-0.0352,2.3055,0.5914,-0.0289,2.303,0.568,-0.0017,2.3283,0.5751,-0.0198,2.308,0.5873,-0.0227,2.3075,0.5804,-0.0359,2.3106,0.5661,-0.0056,2.3209,0.5704,-0.0352,2.3175,0.556,-0.0135,2.3133,0.5557,-0.0205,2.3103,0.5613,-0.0262,2.3272,0.5641,-0.0332,2.3097,0.5368,-0.022,2.3108,0.5181,-0.0131,2.3156,0.5171,-0.0279,2.3105,0.5339,-0.0261,2.312,0.5444,-0.0269,2.3204,0.5663,-0.041,2.3081,0.5493,-0.0474,2.2995,0.5595,-0.0627,2.3002,0.5609,-0.0484,2.3042,0.5639,-0.0543,2.3081,0.5473,-0.0313,2.3128,0.5451,-0.0418,2.3177,0.5443,-0.0411,2.3037,0.5657,-0.0624,2.3047,0.5699,-0.0506,2.2988,0.56,-0.0659,2.2882,0.5626,-0.0866,2.2908,0.5476,-0.0689,2.3094,0.5634,-0.0851,2.2827,0.5975,-0.068,2.2776,0.605,-0.0558,2.2768,0.5981,-0.0549,2.2869,0.5905,-0.0485,2.2943,0.6165,-0.0541,2.2836,0.628,-0.0421,2.2599,0.6465,-0.0384,2.2503,0.6437,-0.0429,2.2606,0.5721,-0.0945,2.2498,0.5409,-0.1026,2.2689,0.512,-0.0992,2.2875,0.6185,-0.0608,2.2602,0.6411,-0.0512,2.249,0.6486,-0.0285,2.2441,0.6633,-0.0041,2.2495,0.6671,-0.0006,2.2317,0.6555,-0.0162,2.2439,0.6567,-0.0338,2.2348,0.6456,-0.039,2.235,0.6558,-0.0398,2.229,0.6677,-0.0199,2.2438,0.6664,-0.0095,2.2271,0.6556,-0.0228,2.2373,0.6628,-0.0331,2.2393,0.6631,-0.02,2.2304,0.6705,-0.025,2.2168,0.6774,-0.0191,2.2035,0.6792,-0.0099,2.1922,0.6784,-0.0281,2.198,0.6831,-0.0029,2.2162,0.6752,-0.0192,2.1944,0.6592,-0.0307,2.195,0.6531,-0.0464,2.2086,0.6452,-0.0584,2.2181,0.6364,-0.0638,2.2146,0.6861,0,2.1887,0.6856,0.0001,2.1889,0.6852,0.0056,2.1967,0.6761,0.0175,2.1947,0.6618,0.029,2.1944,0.6527,0.0375,2.1977,0.6613,0.0562,2.2165,0.6701,0.043,2.2257,0.6652,0.0139,2.2289,0.6785,0.0209,2.2009,0.67,0.0237,2.217,0.6555,0.0218,2.2376,0.6627,0.0303,2.2401,0.6564,0.0322,2.2355,0.6558,0.0393,2.229,0.6673,0.0165,2.245,0.6455,0.0389,2.235,0.6543,0.0174,2.2442,0.641,0.0508,2.2493,0.6468,0.0614,2.2448,0.6513,0.0507,2.2134,0.6259,0.0388,2.2059,0.6348,0.0778,2.2366,0.6363,0.0629,2.2152,0.6112,0.0711,2.2334,0.6285,0.0418,2.2594,0.6305,0.031,2.2635,0.6187,0.0611,2.2598,0.5997,0.0643,2.2779,0.6056,0.0732,2.2525,0.5804,0.0802,2.2719,0.6035,0.0522,2.2803,0.6147,0.0512,2.286,0.5865,0.0403,2.2938,0.5625,0.0783,2.2891,0.5604,0.0652,2.2876,0.5654,0.0564,2.3051,0.5742,0.0413,2.2981,0.591,0.035,2.2913,0.5595,0.0582,2.3002,0.5608,0.0492,2.3083,0.5612,0.0498,2.3101,0.5564,0.0466,2.3042,0.5898,0.0397,2.2971,0.5928,0.0388,2.295,0.5489,0.0478,2.2998,0.5424,0.0409,2.3047,0.5632,0.0366,2.3076,0.5765,0.0308,2.3144,0.5635,0.0316,2.3122,0.5438,0.0369,2.3163,0.5494,0.0355,2.3196,0.5414,0.031,2.3179,0.5555,0.0205,2.3102,0.5349,0.0229,2.3114,0.5445,0.0221,2.3205,0.5123,0.0338,2.3112,0.5081,0.0462,2.303,0.527,0.048,2.3043,0.5125,0.0413,2.327,0.5174,0.024,2.3095,0.5212,0.0181,2.3198,0.5182,0.017,2.3117,0.5369,0.019,2.3108,0.543,0.0034,2.3209,0.5565,0.0148,2.3142,0.5755,0.0173,2.308,0.5592,0.0199,2.3274,0.5671,0.005,2.3169,0.614,0.0326,2.2795,0.6046,0.0291,2.3051,0.598,0.0409,2.2864,0.6547,0.0027,2.2434,0.6524,0.0184,2.2573,0.6499,0.0196,2.2692,0.6434,0.0398,2.2624,0.6484,0.0272,2.2443,0.6574,0.0099,2.2412,0.6592,-0.0025,2.2535,0.6591,-0.0025,2.2538,0.6641,0.0012,2.2505,0.6966,-0.0135,2.1793,0.6938,-0.0001,2.186,0.459,0.066,2.3,0.4826,0.0513,2.2989,0.4578,0.0591,2.2864,0.4338,0.0532,2.2773,0.4544,0.047,2.3017,0.409,0.0475,2.306,0.4498,0.032,2.3015,0.3983,0.043,2.2983,0.4326,0.0682,2.2868,0.4344,0.0647,2.2724,0.4215,0.0736,2.2612,0.3991,0.0496,2.2969,0.4178,0.048,2.2798,0.4148,0.0689,2.2716,0.3756,0.0535,2.2809,0.3865,0.0519,2.2628,0.4181,0.0388,2.2844,0.3889,0.0358,2.2648,0.4114,0.0584,2.2626,0.4059,0.0307,2.278,0.3856,0.0248,2.264,0.3615,0.0312,2.2526,0.3765,0.0274,2.2753,0.3776,0.0287,2.2468,0.3622,0.0123,2.2395,0.3591,0.0037,2.2516,0.3735,0.0469,2.2356,0.39,0.0676,2.243,0.3862,0.0671,2.2316,0.3925,0.0741,2.2653,0.3823,0.0761,2.2405,0.3918,0.0755,2.2456,0.3721,0.0754,2.2175,0.3735,0.0721,2.2259,0.3906,0.0746,2.2353,0.4122,0.0691,2.2624,0.4058,0.0932,2.2618,0.4257,0.0835,2.2506,0.4599,0.0739,2.2853,0.4618,0.0852,2.2818,0.4517,0.0903,2.2651,0.4607,0.1017,2.2488,0.4889,0.115,2.2511,0.4728,0.0634,2.293,0.4656,0.0943,2.2639,0.463,0.1097,2.2684,0.4842,0.0985,2.2685,0.49,0.0854,2.2825,0.458,0.0876,2.2939,0.47,0.0858,2.3015,0.488,0.1027,2.2874,0.5349,0.0758,2.2926,0.5373,0.0871,2.294,0.5183,0.0821,2.2895,0.5048,0.0745,2.2982,0.506,0.0581,2.3005,0.513,0.0944,2.2885,0.5543,0.1008,2.266,0.5812,0.0928,2.2261,0.5426,0.0648,2.3039,0.5477,0.0619,2.3094,0.5175,0.0751,2.3145,0.5351,0.053,2.3129,0.5331,0.0525,2.3026,0.508,0.0567,2.3124,0.504,0.078,2.3096,0.491,0.0558,2.3073,0.4846,0.0575,2.3054,0.4885,0.0369,2.3133,0.4938,0.04,2.3199,0.4746,0.0264,2.3063,0.4989,0.0266,2.3052,0.4583,0.0437,2.3187,0.4752,0.0192,2.3077,0.4491,0.0223,2.3185,0.4998,0.0052,2.3147,0.4962,0.0208,2.3089,0.4804,0.0107,2.3107,0.4511,0.0174,2.303,0.4484,0.0267,2.3009,0.4492,0.0076,2.3052,0.4669,0.0074,2.318,0.4669,-0.0011,2.3326,0.4647,0,2.3232,0.4377,-0.0013,2.3264,0.4696,-0.0117,2.3106,0.4747,-0.0265,2.3066,0.4984,-0.0274,2.3068,0.4492,-0.0092,2.3053,0.4406,-0.001,2.309,0.4509,-0.0197,2.3026,0.3902,-0.0021,2.3063,0.3892,0.0013,2.3027,0.4052,0.0062,2.2899,0.4026,-0.0035,2.2896,0.4261,0.0245,2.304,0.4293,0.0255,2.2878,0.3962,0.0278,2.2866,0.4069,0.0222,2.2775,0.4088,-0.0107,2.2897,0.3762,-0.0004,2.279,0.3873,0.0064,2.2697,0.384,-0.0041,2.2691,0.4069,-0.0228,2.2775,0.3857,-0.0256,2.264,0.377,-0.0303,2.2751,0.3552,-0.0046,2.2491,0.3644,-0.0136,2.2416,0.3759,-0.0247,2.2479,0.3615,-0.0354,2.2526,0.3886,-0.0364,2.265,0.4069,-0.033,2.2783,0.3962,-0.032,2.2865,0.3737,-0.0555,2.2788,0.3876,-0.054,2.2831,0.3882,-0.0551,2.2634,0.4194,-0.0505,2.2756,0.3727,-0.0338,2.2423,0.3801,-0.0524,2.253,0.4222,-0.0366,2.2858,0.42,-0.054,2.2863,0.3735,-0.0511,2.2352,0.4552,-0.0518,2.2905,0.3863,-0.0671,2.2315,0.3823,-0.0761,2.2405,0.3901,-0.0676,2.2431,0.4126,-0.0642,2.2616,0.4537,-0.049,2.3027,0.4852,-0.0506,2.2998,0.4608,-0.0467,2.319,0.4882,-0.0406,2.3134,0.3925,-0.0741,2.2653,0.4329,-0.0572,2.2759,0.3918,-0.0755,2.2456,0.3906,-0.0746,2.2353,0.3976,-0.0841,2.2351,0.4219,-0.0748,2.2592,0.4067,-0.0911,2.229,0.4257,-0.0885,2.2506,0.4057,-0.0969,2.2618,0.4638,-0.0894,2.2811,0.4599,-0.0748,2.2853,0.4027,-0.1065,2.2234,0.4184,-0.0968,2.2223,0.4626,-0.1041,2.2464,0.461,-0.0972,2.2577,0.4545,-0.0913,2.2658,0.4011,-0.1004,2.2126,0.4639,-0.1131,2.2651,0.4847,-0.1002,2.2676,0.4846,-0.1092,2.2865,0.4912,-0.093,2.283,0.4887,-0.1151,2.2511,0.4474,-0.11,2.222,0.47,-0.0902,2.3013,0.458,-0.0938,2.2938,0.47,-0.0713,2.294,0.4592,-0.0631,2.2861,0.474,-0.058,2.2949,0.4846,-0.0575,2.3054,0.491,-0.0558,2.3073,0.5058,-0.0581,2.3004,0.459,-0.0661,2.3,0.5053,-0.0788,2.2978,0.5178,-0.0815,2.3144,0.5041,-0.0853,2.3096,0.5426,-0.0695,2.3039,0.5185,-0.0843,2.2895,0.5351,-0.0773,2.2927,0.5373,-0.0931,2.2929,0.5208,0.1076,2.2327,0.537,0.1138,2.2241,0.4969,0.1187,2.2146,0.502,0.1256,2.1975,0.5261,0.1056,2.2578,0.5158,0.1111,2.1258,0.4822,0.1272,2.1503,0.4853,0.1155,2.1082,0.4944,0.1146,2.1136,0.516,0.1119,2.1258,0.479,0.1211,2.0991,0.4667,0.1227,2.1274,0.4683,0.1259,2.0845,0.4683,0.1259,2.0845,0.4453,0.1342,2.1421,0.4531,0.1309,2.1734,0.4479,0.1569,2.1302,0.4295,0.1335,2.1418,0.4037,0.1311,2.1403,0.4303,0.1509,2.136,0.4356,0.1345,2.1241,0.4487,0.1103,2.2221,0.4211,0.1103,2.2158,0.3999,0.1177,2.1677,0.3764,0.0832,2.2179,0.3981,0.0834,2.235,0.4098,0.0894,2.2289,0.4166,0.0944,2.2223,0.3649,0.1053,2.1753,0.3631,0.0718,2.213,0.363,0.0894,2.2175,0.4028,0.1027,2.2246,0.3996,0.0967,2.2142,0.3802,0.1038,2.2008,0.358,0.0919,2.1787,0.3574,0.0967,2.1934,0.3434,0.1077,2.1801,0.3581,0.0762,2.1848,0.34,0.0824,2.1657,0.3717,0.0882,2.2058,0.3616,0.0812,2.2081,0.3452,0.0701,2.186,0.3375,0.0611,2.1828,0.3364,0.0678,2.1688,0.3077,0.0803,2.1723,0.3132,0.076,2.1929,0.3262,0.0444,2.179,0.3082,0.0565,2.1491,0.3358,0.0527,2.1862,0.3106,0.0423,2.168,0.3593,0.0428,2.2182,0.3344,0.0458,2.1994,0.3352,0.0699,2.205,0.3545,0.0629,2.2221,0.3094,-0,2.2126,0.2826,0,2.1995,0.3019,0.0154,2.1826,0.3218,0.011,2.2163,0.3464,0.0203,2.2178,0.3657,0.0295,2.2271,0.3432,0.0217,2.2036,0.3327,0.0281,2.2029,0.2862,-0.0024,2.1721,0.3,0.0256,2.1699,0.2896,0,2.1653,0.3003,0.0305,2.1849,0.3006,0.0394,2.1824,0.3001,0.0291,2.1579,0.2915,0.0366,2.1661,0.2552,-0.0004,2.1458,0.301,-0.0263,2.1694,0.2853,0.0498,2.1356,0.2467,0.0056,2.1218,0.261,-0.0149,2.1364,0.3001,-0.0292,2.1579,0.3107,-0.0423,2.168,0.3077,-0.0571,2.1483,0.3379,-0.067,2.1827,0.3408,-0.0775,2.1701,0.3578,-0.0804,2.1844,0.326,-0.0445,2.1791,0.3362,-0.0524,2.1871,0.3132,-0.0717,2.1563,0.3057,-0.0866,2.1703,0.2177,-0.0332,2.083,0.2341,-0.0307,2.1067,0.2556,-0.0183,2.1191,0.253,-0.0557,2.0909,0.2791,-0.0531,2.111,0.2849,-0.0494,2.1356,0.3103,-0.0815,2.1439,0.3568,-0.0962,2.1757,0.3205,-0.0889,2.1567,0.2929,-0.0704,2.1184,0.2945,-0.0873,2.1007,0.3633,-0.1085,2.1722,0.3587,-0.101,2.1626,0.3407,-0.0989,2.1557,0.2904,-0.1126,2.0776,0.2581,-0.1075,2.0656,0.2414,-0.1381,2.0528,0.236,-0.1298,2.0266,0.2386,-0.1201,2.0298,0.2178,-0.1388,2.0072,0.3325,-0.1266,2.0815,0.2192,-0.156,2.0243,0.2298,-0.1649,2.0133,0.2971,-0.15,2.0389,0.2322,-0.1652,1.9893,0.2258,-0.1586,2.0011,0.2408,-0.184,1.9695,0.2334,0.2735,1.8886,0.2406,0.2949,1.8769,0.2421,0.3161,1.8643,0.2824,0.3097,1.8721,0.2822,0.3081,1.8694,0.2867,0.2821,1.8864,0.2926,0.2414,1.9012,0.2926,0.2414,1.9012,0.2234,0.2612,1.9067,0.2207,0.2414,1.9253,0.2489,0.2266,1.9429,0.3163,0.1867,1.9691,0.3325,0.2264,1.9377,0.3325,0.2264,1.9377,0.2282,-0.0157,2.1085,0.268,0.0337,2.1116,0.2341,0.0307,2.1066,0.2282,0.0157,2.1085,0.2177,0.0332,2.083,0.2792,0.0531,2.1111,0.2929,0.0703,2.1184,0.2552,0.0551,2.0938,0.2262,0.0492,2.0796,0.2386,0.1201,2.0298,0.2187,0.0697,2.0549,0.2404,0.0593,2.07,0.2583,0.1074,2.0659,0.236,0.1298,2.0266,0.2178,0.1388,2.0072,0.2322,0.1652,1.9893,0.2258,0.1586,2.0011,0.2414,0.1381,2.0528,0.2192,0.156,2.0243,0.2298,0.1649,2.0133,0.2408,0.184,1.9695,0.2287,0.1933,1.9497,0.2877,0.1933,1.9741,0.3959,-0.0457,2.2983,0.4111,-0.0436,2.2911,0.4077,-0.0513,2.306,0.4305,-0.025,2.2891,0.4506,-0.0333,2.3019,0.4423,-0.049,2.3166,0.4486,-0.0285,2.301,0.4261,-0.0308,2.3039,0.449,-0.0293,2.3186,0.5133,-0.0356,2.3118,0.4935,-0.0476,2.3197,0.508,-0.0475,2.3036,0.519,-0.0469,2.3065,0.5003,-0.0276,2.319,0.496,-0.0207,2.31,0.5171,-0.0011,2.3326,0.4888,-0.0091,2.3139,0.5081,-0.0021,2.3238,0.4922,-0.0015,2.3295,0.4822,-0.0285,2.3197,0.4822,0.0253,2.3195,0.5388,-0.0048,2.3254,0.5022,0.0255,2.3159,0.5571,-0.0027,2.3288,0.5304,-0.0501,2.3066,0.5339,-0.0551,2.3122,0.5338,-0.055,2.3121,0.5297,-0.052,2.3029,0.5084,-0.0569,2.3121,0.4352,-0.066,2.2718,0.4148,-0.0689,2.2716,0.4326,-0.0682,2.2868,0.5158,-0.1111,2.1258,0.516,-0.1119,2.1258,0.4853,-0.1155,2.1082,0.4944,-0.1146,2.1136,0.479,-0.1211,2.0991,0.537,-0.1138,2.2241,0.502,-0.1256,2.1975,0.4667,-0.1227,2.1274,0.4683,-0.1259,2.0845,0.4683,-0.1259,2.0845,0.4469,-0.1236,2.112,0.4422,-0.1288,2.0706,0.4422,-0.1288,2.0706,0.4359,-0.1262,2.0896,0.43,-0.1467,2.0804,0.432,-0.1366,2.1083,0.4222,-0.1426,2.1045,0.4453,-0.1342,2.1421,0.4822,-0.1272,2.1503,0.4398,-0.1407,2.0926,0.4531,-0.1309,2.1734,0.4479,-0.1569,2.1302,0.4505,-0.1321,2.1245,0.4283,-0.1339,2.141,0.4303,-0.1509,2.136,0.497,-0.1187,2.2147,0.5208,-0.1076,2.2327,0.4355,-0.1345,2.1241,0.4219,-0.1466,2.1199,0.4444,-0.1418,2.1118,0.3977,-0.1425,2.091,0.4264,-0.1447,2.1318,0.4058,-0.159,2.1036,0.4046,-0.1489,2.1013,0.4005,-0.1381,2.1166,0.3858,-0.1452,2.1054,0.3719,-0.1655,2.0792,0.3712,-0.1508,2.0802,0.3769,-0.1251,2.1073,0.3516,-0.1385,2.0811,0.3542,-0.1584,2.0677,0.3739,-0.1549,2.0696,0.3864,-0.1549,2.0747,0.3863,-0.17,2.0631,0.3709,-0.1579,2.059,0.3953,-0.1527,2.0582,0.402,-0.157,2.0244,0.385,-0.1693,2.0018,0.4132,-0.1421,2.0422,0.4132,-0.1421,2.0422,0.4286,-0.1332,2.0637,0.4267,-0.1576,2.0674,0.4125,-0.1396,2.0694,0.4269,-0.1317,2.0546,0.4269,-0.1317,2.0546,0.2093,-0.2172,1.935,0.2287,-0.1933,1.9497,0.2489,-0.2266,1.9429,0.2877,-0.1933,1.9741,0.3328,-0.1572,2.0351,0.3163,-0.1867,1.9691,0.345,-0.173,1.9987,0.3591,-0.1855,1.9692,0.2207,-0.2414,1.9253,0.356,-0.1902,1.9663,0.3325,-0.2264,1.9377,0.3325,-0.2264,1.9377,0.2926,-0.2414,1.9012,0.2926,-0.2414,1.9012,0.2234,-0.2612,1.9067,0.2334,-0.2735,1.8886,0.2406,-0.2949,1.8769,0.2824,-0.3097,1.8721,0.2867,-0.2821,1.8864,0.2822,-0.3081,1.8694,0.2421,-0.3161,1.8643,0.3767,0.2856,1.7888,0.3532,0.2912,1.8261,0.4911,-0.0943,1.7876,0.5094,-0.0486,1.7635,0.5036,-0.1047,1.7459,0.484,-0.0696,1.8789,0.4831,-0.1075,1.9107,0.4793,-0.1361,1.8142,0.4812,-0.1483,1.7721,0.4472,0.2422,1.7518,0.4168,0.2655,1.7521,0.4812,0.1483,1.7721,0.4493,0.1947,1.803,0.421,0.231,1.8013,0.3997,0.2606,1.795,0.5036,0.1047,1.7459,0.5094,0.0538,1.7635,0.5125,0,1.7479,0.4997,-0.0434,1.8189,0.4975,0.0036,1.853,0.4997,0.0434,1.8189,0.483,0.0732,1.8772,0.4901,0.0885,1.9642,0.4831,0.1075,1.9107,0.4705,0.1122,2.0293,0.4532,0.1258,1.9619,0.4793,0.1361,1.8142,0.451,0.1511,1.8622,0.4911,0.0943,1.7876,0.4284,0.1414,1.9791,0.423,0.1605,1.8844,0.4122,0.2096,1.8473,0.3933,0.207,1.8905,0.4124,0.1824,1.9304,0.4038,0.1452,1.9519,0.4419,0.1249,2.0337,0.3785,0.2034,1.925,0.3943,0.1657,1.9748,0.4127,0.1548,2.0012,0.4848,0.1129,2.0585,0.5035,0.1081,2.079,0.402,0.157,2.0244,0.385,0.1693,2.0018,0.4132,0.1421,2.0422,0.4132,0.1421,2.0422,0.4269,0.1317,2.0546,0.4269,0.1317,2.0546,0.4422,0.1288,2.0706,0.4422,0.1288,2.0706,0.5176,0.0954,2.0893,0.5373,0.0958,2.0914,0.5252,0.0849,2.0684,0.5146,0.0971,2.0616,0.5428,0.1042,2.1253,0.5336,0.104,2.1048,0.5441,0.104,2.0907,0.5263,0.1124,2.0808,0.5373,0.036,2.0343,0.5369,0,2.0263,0.5212,0,2.0067,0.5373,-0.036,2.0343,0.5106,-0.025,2.0076,0.5048,-0.046,2.0159,0.508,-0.0781,2.037,0.504,-0.0927,2.0242,0.5106,0.025,2.0076,0.5003,-0.0881,1.9915,0.5046,-0.0559,1.9811,0.516,0,1.9713,0.5048,0.046,2.0159,0.508,0.0781,2.037,0.5195,-0.0317,1.9643,0.5046,0.0559,1.9811,0.5195,0.0317,1.9643,0.5122,0.0061,1.9255,0.5051,-0.0314,1.9363,0.4901,-0.0885,1.9642,0.4705,-0.1122,2.0293,0.504,0.0927,2.0242,0.5003,0.0881,1.9915,0.3532,-0.2912,1.8261,0.3767,-0.2856,1.7888,0.3212,-0.299,1.8547,0.4122,-0.2096,1.8473,0.3495,-0.2305,1.8804,0.4127,-0.1548,2.0012,0.3944,-0.1657,1.9748,0.3785,-0.2034,1.925,0.3997,-0.2606,1.795,0.421,-0.231,1.8013,0.4493,-0.1947,1.803,0.4472,-0.2422,1.7518,0.4168,-0.2655,1.7521,0.4532,-0.1258,1.9619,0.451,-0.1511,1.8622,0.423,-0.1605,1.8844,0.4284,-0.1414,1.9791,0.4848,-0.1129,2.0585,0.4419,-0.1249,2.0337,0.4038,-0.1452,1.9519,0.4124,-0.1824,1.9304,0.3933,-0.207,1.8905,0.5146,-0.0971,2.0616,0.5252,-0.0849,2.0684,0.5367,-0.0987,2.0622,0.5176,-0.0954,2.0893,0.5035,-0.1081,2.079,0.5263,-0.1124,2.0808,0.5428,-0.1042,2.1253,0.5336,-0.104,2.1048,0.5373,-0.0958,2.0914,0.5441,-0.104,2.0907,0.3212,0.299,1.8547,0.3495,0.2305,1.8804,0.3591,0.1855,1.9692,0.356,0.1902,1.9663,0.2093,0.2172,1.935,0.3328,0.1572,2.0351,0.345,0.173,1.9987,0.4125,0.1396,2.0694,0.3977,0.1425,2.091,0.3864,0.1549,2.0747,0.3953,0.1527,2.0582,0.3863,0.17,2.0631,0.3709,0.1579,2.059,0.43,0.1467,2.0804,0.4286,0.1332,2.0637,0.4267,0.1576,2.0674,0.4469,0.1236,2.112,0.4359,0.1262,2.0896,0.432,0.1366,2.1083,0.4222,0.1426,2.1045,0.4219,0.1467,2.1199,0.4398,0.1407,2.0926,0.4058,0.159,2.1036,0.4046,0.1489,2.1013,0.4023,0.1388,2.1158,0.4264,0.1447,2.1318,0.3858,0.1452,2.1054,0.4444,0.1418,2.1118,0.4505,0.1321,2.1245,0.3773,0.1249,2.1074,0.3623,0.1218,2.1087,0.3582,0.0991,2.1646,0.3414,0.1111,2.1267,0.3233,0.086,2.1542,0.3102,0.0777,2.142,0.3139,0.069,2.1567,0.3712,0.1508,2.0802,0.3719,0.1655,2.0792,0.3542,0.1584,2.0677,0.3516,0.1385,2.0811,0.3163,0.1309,2.0654,0.2892,0.1131,2.0767,0.2945,0.0865,2.1007,0.3739,0.1549,2.0696,0.2397,-0.0607,2.0707,0.2957,0.1544,2.0359,0.6039,-0.0745,2.2512,0.6467,-0.0622,2.2444,0.6707,-0.0425,2.225,0.6294,-0.0787,2.2394,0.644,-0.0738,2.2278,0.611,-0.0714,2.2337,0.5813,-0.0931,2.2254,0.4014,-0.1194,2.1656,0.421,-0.1119,2.2153,0.3642,-0.1214,2.1108,0.3426,-0.1115,2.1765,0.3782,-0.103,2.2067,0.3779,-0.0806,2.2189,0.3674,-0.1048,2.2167,0.3715,-0.0884,2.2062,0.3564,-0.1009,2.1899,0.3643,-0.088,2.2142,0.3701,-0.0773,2.2167,0.3715,-0.0783,2.2269,0.3517,-0.0652,2.2234,0.3655,-0.0294,2.2271,0.3497,-0.0121,2.2346,0.359,-0.0425,2.2184,0.3435,-0.0164,2.2227,0.3308,0.0043,2.2224,0.3119,-0.0003,2.2213,0.3374,-0.0189,2.2074,0.3327,-0.0281,2.2029,0.3018,-0.0154,2.1825,0.3469,-0.0283,2.2038,0.3221,-0.0112,2.2175,0.3003,-0.0305,2.1849,0.2915,-0.0366,2.1661,0.3006,-0.0394,2.1824,0.3343,-0.0475,2.1989,0.3435,-0.0697,2.2102,0.3629,-0.0752,2.2116,0.3453,-0.0761,2.1856,0.3137,-0.0816,2.1926,0.2258,0,2.1103,0.3114,-0.1511,2.0489,0.3333,-0.0016,2.2571,0.3454,-0.0056,2.2611,0.3561,0.0008,2.2643,0.3356,-0.0026,2.2408,0.3671,0.1031,2.221,0.3763,0.0989,2.2081,0.6259,-0.0388,2.2059,0.5894,-0.0372,2.2924,0.6302,-0.0315,2.2636,0.6291,-0.0278,2.2903,0.4423,0.0457,2.3165,0.5335,-0.0504,2.3218,0.5348,-0.0379,2.3228,0.5219,-0.0233,2.3198,0.5126,-0.0473,2.3276,0.6462,0.0365,2.2512,0.6767,-0.0359,2.1062,0.253,-0.0557,2.0909,0.2791,-0.0531,2.111,0.2929,-0.0704,2.1184,0.2945,-0.0873,2.1007,0.2701,-0.1028,2.0808,0.2547,-0.1089,2.0616,0.2386,-0.1201,2.0298,0.1797,-0.1295,1.9913,0.187,-0.1143,2,0.1883,-0.1023,2.0153,0.1886,-0.1055,2.0324,0.2069,-0.1153,2.0391,0.2314,-0.1046,2.05,0.2326,-0.1055,2.0476,0.1662,-0.1421,1.9867,0.148,-0.1429,1.9678,0.1328,-0.1136,1.9669,0.1328,-0.1136,1.9669,0.1283,-0.0869,1.9746,0.0528,-0.043,1.9784,0.0709,-0.0315,1.9792,0.0319,-0.073,1.9635,0.0323,-0.0738,1.9634,0.0369,-0.0777,1.9625,0.0452,-0.0704,1.9681,0.0374,-0.0662,1.9652,0.0459,-0.0394,1.9797,0.0397,-0.0319,1.9826,0.0409,0.0153,1.9838,0.0397,0.0319,1.9826,0.0374,0.0662,1.9652,0.0323,0.0738,1.9634,0.0319,0.073,1.9635,0.0369,0.0777,1.9625,0.0452,0.0704,1.9681,0.0726,0.0146,1.9794,0.0726,0.0146,1.9794,0.1021,0.0223,1.9758,0.1101,0.028,1.9724,0.0896,0.0172,1.9755,0.0726,-0.0146,1.9794,0.0726,-0.0146,1.9794,0.0409,-0.0153,1.9838,0.0896,-0.0172,1.9755,0.1021,-0.0223,1.9758,0.1101,-0.028,1.9724,0.0866,0.0305,1.9719,0.0709,0.0315,1.9792,0.0528,0.043,1.9784,0.0866,-0.0305,1.9719,0.1736,-0.0507,2.012,0.1736,-0.0507,2.012,0.2792,0.0531,2.1111,0.2929,0.0703,2.1184,0.2552,0.0551,2.0938,0.1883,0.1023,2.0153,0.1736,0.0507,2.012,0.1736,0.0507,2.012,0.2386,0.1201,2.0298,0.2069,0.1153,2.0391,0.2321,0.105,2.0486,0.2314,0.1046,2.05,0.1886,0.1055,2.0324,0.1877,0.0875,2.0355,0.1877,0.0875,2.0355,0.197,0.0742,2.0424,0.2187,0.0697,2.0549,0.2187,0.0697,2.0549,0.2404,0.0593,2.07,0.2563,0.1097,2.0681,0.187,0.1143,2,0.1797,0.1295,1.9913,0.1662,0.1421,1.9867,0.148,0.1429,1.9678,0.1328,0.1136,1.9669,0.1328,0.1136,1.9669,0.1283,0.0869,1.9746,0.1406,0.0759,1.9858,0.1553,0.0678,1.9898,0.1524,0.0583,2.0033,0.1632,0.0623,2.0077,0.1496,0.0525,2.003,0.1552,0.0477,2.0072,0.0459,0.0394,1.9797,0.1663,-0.2315,1.9466,0.163,-0.2449,1.9403,0.163,-0.2449,1.9403,0.1788,-0.2264,1.9463,0.1837,-0.2365,1.9453,0.0304,0.0808,1.978,0.0299,0.0761,1.9699,0.163,0.2449,1.9403,0.163,0.2449,1.9403,0.1837,0.2365,1.9453,0.1788,0.2264,1.9463,0.1663,0.2315,1.9466,0.2945,0.0865,2.1007,0.1674,-0.2446,1.9732,0.168,-0.2475,1.9554,0.168,-0.2475,1.9554,0.0304,-0.0808,1.978,0.0299,-0.0761,1.9699,0.1423,-0.0595,2.0151,0.1496,-0.0525,2.003,0.1343,-0.0712,2.0355,0.1389,-0.0783,2.0379,0.1461,-0.0538,2.0261,0.144,-0.0718,2.0423,0.1372,-0.0744,2.0413,0.1524,-0.0583,2.0033,0.159,-0.0588,2.0284,0.1552,-0.0477,2.0072,0.1632,-0.0623,2.0077,0.1453,-0.1298,2.0035,0.1573,-0.1276,2.0413,0.1342,-0.1451,2.041,0.1721,-0.1157,2.0213,0.1559,-0.0997,2.0316,0.1487,-0.1281,2.0428,0.1352,-0.1366,2.0428,0.1326,-0.1379,2.0417,0.1254,-0.1378,2.0273,0.1254,-0.138,2.0282,0.1342,-0.1207,2.0022,0.1342,-0.1207,2.0022,0.1282,-0.1393,2.038,0.1373,-0.1118,2.0137,0.1406,-0.0759,1.9858,0.1553,-0.0678,1.9898,0.1674,0.2446,1.9732,0.168,0.2475,1.9554,0.168,0.2475,1.9554,0.0833,0.0312,1.9913,0.0708,0.0227,1.9881,0.0741,0.0181,2.001,0.0709,0.0224,1.9882,0.0949,0.0244,1.9947,0.1828,-0.1084,2.0766,0.1787,-0.1083,2.0678,0.1794,-0.108,2.0675,0.2011,-0.1122,2.0974,0.1938,-0.1074,2.0916,0.197,-0.0742,2.0424,0.1877,-0.0875,2.0355,0.1877,-0.0875,2.0355,0.2187,-0.0697,2.0549,0.2187,-0.0697,2.0549,0.2326,-0.0787,2.0631,0.2318,-0.0785,2.0633,0.2318,-0.0785,2.0633,0.2397,-0.0891,2.0596,0.2401,-0.089,2.0592,0.1573,0.1276,2.0413,0.1721,0.1157,2.0213,0.1342,0.1451,2.041,0.1559,0.0997,2.0316,0.1487,0.1281,2.0428,0.1326,0.1379,2.0417,0.1352,0.1366,2.0428,0.1453,0.1298,2.0035,0.1254,0.1378,2.0273,0.1254,0.138,2.0282,0.1342,0.1207,2.0022,0.1342,0.1207,2.0022,0.1282,0.1393,2.038,0.1373,0.1118,2.0137,0.1389,0.0783,2.0379,0.1372,0.0744,2.0413,0.1343,0.0712,2.0355,0.144,0.0718,2.0423,0.1461,0.0538,2.0261,0.1423,0.0595,2.0151,0.159,0.0588,2.0284,0.259,0.0888,2.1032,0.2404,0.089,2.059,0.256,0.0786,2.0875,0.2301,0.0865,2.0972,0.2379,0.0901,2.1084,0.2397,0.0891,2.0596,0.2319,0.0785,2.0634,0.2319,0.0785,2.0634,0.2332,0.0788,2.0628,0.2439,0.0744,2.0734,0.249,0.0702,2.0928,0.255,0.0667,2.0947,0.2656,0.0854,2.1202,0.2618,0.0714,2.1156,0.2403,-0.0594,2.0697,0.1938,0.1074,2.0916,0.2011,0.1122,2.0974,0.1787,0.1083,2.0678,0.1828,0.1084,2.0766,0.1794,0.108,2.0675,0.237,-0.0932,2.1058,0.2574,-0.0921,2.1022,0.2289,-0.0886,2.0935,0.2506,-0.0684,2.0896,0.2445,-0.0723,2.0866,0.2533,-0.0801,2.0837,0.2429,-0.0746,2.0719,0.2607,-0.0729,2.1143,0.264,-0.0877,2.12,0.0833,-0.0312,1.9913,0.0949,-0.0244,1.9947,0.0741,-0.0181,2.001,0.0709,-0.0224,1.9882,0.0708,-0.0227,1.9881,0.6153,-0.0566,2.1182,0.6932,-0.0252,2.0727,0.6991,0.0124,2.0753,0.6955,0.0102,2.0653,0.6972,0.009,2.0652,0.692,0.0174,2.0675,0.6933,-0.0306,2.0912,0.7057,0.0007,2.0948,0.6992,0.0228,2.0743,0.6978,0.0358,2.0886,0.6791,-0.0285,2.0741,0.6876,-0.0291,2.078,0.687,-0.0291,2.0773,0.6809,-0.0256,2.0726,0.6811,-0.0251,2.0728,0.6817,-0.032,2.0704,0.6874,-0.0288,2.0782,0.6905,-0.0306,2.0839,0.6916,-0.0311,2.0846,0.6924,-0.0301,2.0818,0.6913,-0.0312,2.0835,0.6918,-0.0315,2.0805,0.6858,-0.0266,2.067,0.686,-0.028,2.0682,0.6375,0.0544,2.1064,0.6369,0.0525,2.1348,0.64,0.0533,2.1185,0.6364,0.0538,2.1072,0.6458,0.0585,2.116,0.6388,0.0542,2.1351,0.6401,0.0542,2.1211,0.6432,0.0625,2.1365,0.6409,0.0584,2.1425,0.6533,0.0546,2.1135,0.6537,0.0558,2.1176,0.654,0.0563,2.1173,0.6566,0.0578,2.1187,0.6527,0.0571,2.1129,0.6528,0.0571,2.113,0.65,0.0563,2.1098,0.65,0.0559,2.1099,0.6517,0.0581,2.1113,0.6532,0.0541,2.1263,0.6505,0.0524,2.125,0.6549,0.0514,2.126,0.6544,0.0594,2.1262,0.6329,0.0601,2.1306,0.6339,0.0558,2.145,0.6309,0.0583,2.1283,0.6363,0.0528,2.145,0.6369,0.0534,2.1447,0.6304,0.0574,2.1278,0.6293,0.0584,2.1282,0.6256,0.0601,2.1448,0.6275,0.0619,2.1403,0.6259,0.0608,2.1365,0.6281,0.0618,2.1378,0.6284,0.0656,2.1407,0.6248,0.0618,2.1361,0.6244,0.0566,2.1531,0.6268,0.0585,2.1536,0.6324,0.0626,2.1507,0.6144,-0.0551,2.1175,0.6158,-0.0521,2.1189,0.616,-0.0561,2.1139,0.6128,-0.0523,2.1102,0.6115,-0.0508,2.1109,0.6115,-0.0539,2.1101,0.6104,-0.0552,2.1119,0.6151,-0.0548,2.1194,0.6163,-0.0543,2.1233,0.6163,-0.054,2.1231,0.6077,-0.055,2.1122,0.6098,-0.0585,2.1115,0.619,-0.0533,2.1188,0.6192,-0.0555,2.1171,0.6152,-0.0529,2.1099,0.6198,-0.0526,2.1227,0.6196,-0.0508,2.121,0.6148,-0.051,2.1098,0.6187,-0.0536,2.1171,0.6165,-0.0516,2.1098,0.6182,-0.0517,2.1137,0.6197,-0.0507,2.1169,0.6201,-0.055,2.113,0.6472,-0.0474,2.1193,0.6322,-0.0442,2.0917,0.6412,-0.0479,2.1125,0.6458,-0.0476,2.1201,0.6458,-0.0473,2.1202,0.6465,-0.0532,2.1148,0.6314,-0.0518,2.0916,0.6224,-0.0462,2.0967,0.6263,-0.0434,2.0939,0.635,-0.045,2.1061,0.6257,-0.0415,2.0952,0.6316,-0.052,2.1101,0.6338,-0.0512,2.1149,0.635,-0.0503,2.1143,0.6306,-0.0514,2.1108,0.6303,-0.055,2.1077,0.627,-0.0523,2.1003,0.6338,-0.0517,2.1109,0.6226,-0.0485,2.1028,0.6262,-0.0477,2.1011,0.6222,-0.0484,2.1028,0.649,-0.0453,2.1036,0.6351,-0.0413,2.0915,0.6512,-0.0491,2.1025,0.6503,-0.0435,2.0987,0.6413,-0.0412,2.0886,0.6408,-0.0474,2.0882,0.6358,-0.0422,2.0916,0.6623,-0.043,2.0963,0.6496,-0.0359,2.0864,0.6584,-0.0416,2.0977,0.6494,-0.036,2.0863,0.6593,-0.041,2.0989,0.6589,-0.0404,2.0999,0.6623,-0.0417,2.1051,0.6534,-0.0444,2.0894,0.6435,-0.0405,2.0856,0.6552,-0.0404,2.0802,0.6548,-0.0419,2.095,0.6533,-0.0342,2.0842,0.6579,-0.0376,2.0817,0.6641,-0.0359,2.0929,0.6636,-0.036,2.0858,0.6646,-0.0338,2.0938,0.6529,-0.0329,2.0858,0.667,-0.0353,2.0959,0.6652,-0.0326,2.096,0.6649,-0.0339,2.0924,0.6713,-0.0345,2.0829,0.6655,-0.0302,2.0769,0.6646,-0.0315,2.0769,0.6732,-0.034,2.0901,0.6731,-0.0342,2.092,0.6754,-0.0355,2.0921,0.677,-0.0327,2.0819,0.6724,-0.0377,2.087,0.6618,-0.035,2.0783,0.6672,-0.037,2.0754,0.6647,-0.0317,2.0758,0.6694,-0.0368,2.0733,0.6717,-0.0336,2.0825,0.6758,-0.0345,2.0859,0.6748,-0.0333,2.0911,0.6754,-0.0318,2.0899,0.6735,-0.0307,2.0827,0.6672,-0.0267,2.0753,0.6677,-0.0278,2.0743,0.6721,-0.0307,2.08,0.6755,-0.0313,2.0904,0.6766,-0.0313,2.0856,0.6831,-0.0267,2.0758,0.6761,-0.0206,2.0691,0.6811,-0.0222,2.0798,0.6824,-0.0227,2.0812,0.6756,-0.0213,2.0691,0.6806,-0.023,2.0835,0.6786,-0.0242,2.08,0.6798,-0.0296,2.07,0.6734,-0.0243,2.0701,0.692,-0.0236,2.071,0.6908,-0.0275,2.0711,0.6946,-0.0258,2.071,0.6955,-0.0259,2.0739,0.6913,-0.0243,2.0706,0.6841,-0.0238,2.0699,0.6845,-0.023,2.0708,0.6983,-0.0182,2.0724,0.694,-0.0224,2.0625,0.688,-0.0205,2.0664,0.6889,-0.0176,2.0664,0.6889,-0.0172,2.0668,0.6925,-0.0187,2.0689,0.6998,-0.0185,2.0758,0.6992,-0.0164,2.0754,0.6974,-0.0188,2.0721,0.6924,-0.0151,2.0643,0.6942,-0.0176,2.0678,0.6875,-0.0117,2.0655,0.6994,-0.0183,2.0728,0.6948,-0.0181,2.0671,0.6924,-0.0151,2.0752,0.6914,-0.0143,2.0772,0.6912,-0.0134,2.0764,0.6919,-0.0158,2.0736,0.6922,-0.0186,2.0685,0.6905,-0.0155,2.0711,0.691,-0.0162,2.069,0.6882,-0.0137,2.0661,0.6861,-0.0184,2.0654,0.6882,-0.0147,2.0653,0.6921,-0.0146,2.0618,0.6956,-0.0116,2.0733,0.6975,-0.009,2.0716,0.6898,-0.009,2.0611,0.6926,-0.0099,2.0685,0.6936,-0.0103,2.0688,0.6875,-0.0106,2.0659,0.6962,-0.0091,2.077,0.6962,-0.0086,2.0768,0.6955,-0.0074,2.0701,0.6942,-0.0076,2.0632,0.6981,-0.0095,2.0605,0.6966,-0.0078,2.0616,0.7029,-0.0083,2.0698,0.7028,-0.009,2.0705,0.7028,-0.0081,2.0747,0.7007,-0.0087,2.069,0.7,-0.0084,2.0684,0.6937,-0.0073,2.0637,0.7062,-0.0083,2.0742,0.7032,-0.0076,2.0716,0.6869,0.0025,2.0617,0.6921,0.0065,2.0582,0.6942,0.0008,2.0676,0.6962,0.0026,2.0688,0.6909,0.0022,2.065,0.6954,0.0024,2.072,0.6864,0.0029,2.0622,0.6972,0.0047,2.0731,0.6947,0.0033,2.0728,0.6938,0.0042,2.0667,0.6969,0.0091,2.0623,0.6948,0.0072,2.0625,0.6979,0.0062,2.0648,0.6987,0.0066,2.0677,0.6999,0.0061,2.067,0.6997,0.005,2.0675,0.6971,0.0071,2.0685,0.6955,0.0082,2.0646,0.7008,0.0054,2.0707,0.6983,0.0051,2.0717,0.7006,0.0061,2.072,0.6977,0.0088,2.0663,0.6998,0.0086,2.0675,0.6999,0.0072,2.0698,0.7025,0.0074,2.0683,0.685,0.0254,2.0669,0.6818,0.0277,2.0681,0.6884,0.0246,2.0787,0.6809,0.0277,2.0687,0.6869,0.0281,2.075,0.6849,0.0275,2.0748,0.6894,0.0244,2.0827,0.6899,0.021,2.081,0.6903,0.0248,2.0789,0.6882,0.0309,2.0679,0.6899,0.027,2.0709,0.6899,0.0271,2.0706,0.691,0.0308,2.0767,0.6875,0.0336,2.0812,0.677,0.028,2.0735,0.6859,0.031,2.083,0.6889,0.0335,2.0854,0.6771,0.0289,2.0733,0.6846,0.0332,2.0837,0.6741,0.0317,2.0751,0.6777,0.0361,2.0715,0.6768,0.037,2.0876,0.6735,0.0334,2.0733,0.6764,0.0328,2.0885,0.6789,0.0343,2.0923,0.6689,0.03,2.0768,0.6682,0.031,2.0772,0.6761,0.0345,2.0919,0.6766,0.033,2.0926,0.6672,0.0391,2.0778,0.6742,0.0365,2.0902,0.6648,0.0372,2.0795,0.667,0.039,2.0783,0.6664,0.0384,2.079,0.6739,0.0358,2.0944,0.6651,0.0336,2.0799,0.6654,0.0342,2.0796,0.6691,0.0363,2.084,0.6745,0.0358,2.0947,0.6728,0.0359,2.0912,0.6628,0.0373,2.0808,0.6578,0.0349,2.0838,0.6656,0.0343,2.0979,0.6636,0.0355,2.0955,0.6537,0.0354,2.0884,0.6541,0.0368,2.0868,0.6651,0.0354,2.0984,0.668,0.0358,2.0979,0.6655,0.0358,2.0947,0.664,0.0389,2.0889,0.6585,0.0404,2.0846,0.6551,0.0394,2.0855,0.6628,0.0448,2.0982,0.6591,0.0432,2.1003,0.6502,0.0381,2.089,0.6502,0.0384,2.0889,0.6588,0.042,2.1007,0.6631,0.0429,2.1076,0.6546,0.0466,2.0927,0.6443,0.0426,2.0883,0.653,0.0448,2.0833,0.6516,0.0454,2.1063,0.6515,0.0463,2.1059,0.6394,0.0397,2.0939,0.6391,0.0398,2.0949,0.6516,0.0463,2.1088,0.6521,0.0504,2.1057,0.6425,0.0472,2.0911,0.635,0.0446,2.0953,0.6331,0.0468,2.0953,0.6361,0.0469,2.1097,0.6272,0.046,2.0975,0.6266,0.0441,2.0988,0.6325,0.0544,2.0955,0.6233,0.0474,2.1006,0.6474,0.0541,2.1199,0.6424,0.0493,2.1162,0.647,0.0479,2.1233,0.647,0.0488,2.1232,0.6487,0.049,2.1233,0.703,-0.003,2.0748,0.703,-0.0027,2.0748,0.7046,-0.0041,2.0746,0.7023,-0.0036,2.0715,0.6984,-0.0029,2.0608,0.6993,-0.0044,2.0646,0.6985,-0.0025,2.0606,0.7034,-0.0017,2.0705,0.6983,-0.0007,2.0653,0.697,-0.001,2.0671,0.6944,-0.0022,2.0632,0.6943,-0.0022,2.0635,0.6377,-0.05,2.1061,0.6374,-0.0492,2.1066,0.6371,-0.0517,2.1045,0.6434,-0.0522,2.1083,0.6403,-0.0502,2.1215,0.6382,-0.049,2.1325,0.6376,-0.049,2.1324,0.6418,-0.0573,2.1107,0.6482,-0.0513,2.1306,0.6459,-0.0555,2.1339,0.6495,-0.0511,2.1068,0.6495,-0.0513,2.1068,0.6515,-0.0533,2.1102,0.6543,-0.0508,2.1193,0.6527,-0.0514,2.1158,0.6493,-0.0506,2.107,0.6535,-0.0516,2.1111,0.6538,-0.0486,2.1237,0.6527,-0.0482,2.1228,0.6539,-0.0545,2.1229,0.6621,-0.0494,2.1269,0.6618,-0.0493,2.1117,0.6622,-0.052,2.108,0.6626,-0.0541,2.1262,0.6609,-0.0517,2.1053,0.6601,-0.0509,2.1095,0.6604,-0.0485,2.1263,0.6584,-0.052,2.1047,0.6586,-0.0517,2.1047,0.6602,-0.0533,2.1107,0.6585,-0.04,2.1027,0.6624,-0.0375,2.1183,0.6635,-0.0377,2.1184,0.6577,-0.0381,2.0983,0.6668,-0.0447,2.1151,0.6598,-0.0384,2.1003,0.677,-0.0375,2.1138,0.6728,-0.0424,2.101,0.6728,-0.042,2.1147,0.671,-0.0358,2.1166,0.6703,-0.0377,2.1053,0.6704,-0.038,2.1061,0.6715,-0.0359,2.1166,0.6645,-0.0394,2.0967,0.6695,-0.0406,2.101,0.6913,-0.026,2.1039,0.6919,-0.0307,2.1029,0.69,-0.0334,2.0893,0.6886,-0.0298,2.0896,0.6911,-0.0267,2.1042,0.6889,-0.0291,2.0925,0.6854,-0.0315,2.086,0.6865,-0.0321,2.0872,0.7015,-0.027,2.1025,0.7018,-0.027,2.1024,0.7015,-0.027,2.1025,0.7005,-0.0295,2.1032,0.702,-0.0312,2.1022,0.7013,-0.0273,2.0972,0.7013,-0.0273,2.0972,0.6978,-0.0309,2.0869,0.6963,-0.0283,2.088,0.6953,-0.027,2.088,0.697,-0.0301,2.0916,0.6975,-0.0279,2.1045,0.6973,-0.0273,2.1042,0.6997,-0.0275,2.104,0.6972,-0.0281,2.0979,0.6935,-0.0307,2.0843,0.6935,-0.0307,2.0843,0.6978,-0.0339,2.1041,0.6953,-0.0309,2.0887,0.6972,-0.0205,2.1051,0.698,-0.0238,2.0899,0.6998,-0.0271,2.1039,0.6941,-0.0238,2.0901,0.6945,-0.0242,2.0914,0.6976,-0.0219,2.1055,0.6899,-0.0251,2.0862,0.6959,-0.0241,2.1063,0.6913,-0.0256,2.0891,0.7063,-0.0233,2.0983,0.7043,-0.0251,2.0906,0.7017,-0.0225,2.0916,0.7007,-0.0227,2.0876,0.7022,-0.0194,2.1005,0.7022,-0.0197,2.1009,0.6974,-0.0245,2.0871,0.6974,-0.0239,2.0859,0.6966,-0.0242,2.0861,0.7013,-0.0259,2.0867,0.6987,-0.0257,2.0866,0.7109,-0.0132,2.0994,0.7058,-0.0144,2.0864,0.7049,-0.0161,2.0869,0.7021,-0.0131,2.0891,0.7027,-0.0129,2.0845,0.7065,-0.0111,2.1025,0.7061,-0.0112,2.1028,0.7045,-0.0134,2.0934,0.7012,-0.0148,2.0843,0.7028,-0.016,2.0863,0.7012,-0.0148,2.0843,0.7012,0.0022,2.0899,0.7046,0.001,2.0947,0.7064,-0.0005,2.1014,0.7056,0.0029,2.0954,0.705,-0.0016,2.1018,0.7048,0.0025,2.1026,0.7085,0.0027,2.1001,0.7049,0.0025,2.1028,0.7035,0.0021,2.0906,0.7006,0.0017,2.0898,0.7006,0.0017,2.0898,0.7047,0.0042,2.0925,0.6889,0.0437,2.0888,0.6899,0.0437,2.0912,0.6902,0.0371,2.1075,0.6932,0.0447,2.0931,0.6977,0.0389,2.1055,0.6911,0.0368,2.1078,0.687,0.0444,2.1086,0.6802,0.0438,2.09,0.6853,0.0374,2.1087,0.6849,0.0367,2.1083,0.6821,0.0427,2.0939,0.6846,0.0436,2.096,0.691,0.0399,2.1062,0.6902,0.0319,2.1058,0.6856,0.0362,2.0874,0.6854,0.0358,2.0874,0.6922,0.0341,2.0933,0.6916,0.0368,2.1053,0.6881,0.0373,2.0906,0.6889,0.0354,2.0919,0.6961,0.0323,2.103,0.6895,0.0321,2.106,0.6955,-0.0047,2.0726,0.6955,-0.0058,2.0759,0.6911,-0.0025,2.0606,0.6934,-0.0057,2.0696,0.6934,-0.0057,2.0697,0.6889,-0.0029,2.0647,0.6882,-0.0022,2.0658,0.6919,-0.0082,2.0618,0.699,0.0098,2.0666,0.6986,0.009,2.0705,0.6928,0.0114,2.0615,0.7008,0.0116,2.0729,0.7004,0.0113,2.0732,0.693,0.0127,2.0618,0.6973,0.0112,2.0671,0.6955,0.0117,2.0642,0.6934,0.0121,2.0607,0.7006,0.0105,2.073,0.7018,0.0116,2.0697,0.697,0.0129,2.0585,0.6988,0.0131,2.0666,0.6966,0.0107,2.0726,0.6979,0.0097,2.0755,0.6897,0.0127,2.0674,0.697,0.0093,2.0788,0.6972,0.0116,2.0759,0.6901,0.0145,2.0676,0.6894,0.0145,2.0682,0.7,0.0098,2.078,0.6935,0.0188,2.0656,0.6912,0.0121,2.0638,0.6892,0.0168,2.0722,0.6904,0.0171,2.0784,0.6833,0.0184,2.0673,0.6837,0.0192,2.0671,0.6876,0.0184,2.0722,0.6883,0.0177,2.0752,0.6889,0.0161,2.0776,0.6911,0.019,2.066,0.6835,0.0226,2.0677,0.635,0.0504,2.1142,0.6331,0.0512,2.1113,0.6244,0.0504,2.1062,0.6348,0.0515,2.1169,0.6318,0.0526,2.1131,0.634,0.0511,2.1193,0.6324,0.0529,2.113,0.6276,0.0546,2.1048,0.6328,0.0539,2.1153,0.6287,0.055,2.1111,0.6246,0.0512,2.1041,0.6298,0.0509,2.1221,0.6243,0.0515,2.1175,0.6154,0.0508,2.1084,0.6309,0.0512,2.1276,0.6294,0.0514,2.1234,0.6313,0.0543,2.1161,0.6186,0.0588,2.1081,0.6179,0.0555,2.1124,0.6148,0.05,2.1094,0.6221,0.0514,2.1059,0.6165,0.0503,2.1138,0.6192,0.0548,2.1194,0.616,0.054,2.1139,0.6212,0.0542,2.1219,0.6198,0.0534,2.121,0.6216,0.0535,2.1256,0.6196,0.0568,2.1192,0.6136,0.0567,2.1148,0.6132,0.0535,2.1143,0.6129,0.0531,2.1148,0.6123,0.0558,2.1158,0.612,0.0549,2.1153,0.6152,0.0545,2.1185,0.6152,0.0557,2.1182,0.6144,0.0555,2.1173,0.617,0.0555,2.1233,0.617,0.0547,2.1256,0.6098,0.0564,2.1155,0.6165,0.0556,2.1231,0.6126,0.0594,2.1148,0.6147,0.058,2.1211,0.6177,0.0564,2.1222,0.61,0.052,2.1172,0.6202,-0.0619,2.1401,0.6185,-0.0623,2.1368,0.6225,-0.0623,2.1383,0.6205,-0.0645,2.1387,0.6179,-0.0617,2.1349,0.6179,-0.0617,2.1349,0.6217,-0.0598,2.1543,0.6196,-0.0579,2.1539,0.6272,-0.0638,2.151,0.6261,-0.06,2.1316,0.6238,-0.0588,2.131,0.6287,-0.0584,2.1462,0.6338,-0.0612,2.1447,0.6246,-0.0566,2.129,0.6272,-0.0578,2.131,0.6273,-0.0555,2.1462,0.6282,-0.0569,2.1366,0.6268,-0.0543,2.1459,0.631,-0.0538,2.1461,0.7139,0.0073,2.1022,0.7098,0.0081,2.1043,0.7067,0.0074,2.089,0.7068,0.0071,2.0891,0.7073,0.0062,2.0951,0.707,0.0064,2.096,0.7027,0.0052,2.0852,0.7152,0.0029,2.1016,0.7056,0.005,2.0896,0.7089,0.0048,2.1056,0.7079,0.0046,2.1054,0.7071,0.013,2.0859,0.7038,0.0128,2.0839,0.703,0.0149,2.0836,0.7068,0.0111,2.1021,0.7028,0.0123,2.0835,0.7144,0.0102,2.0986,0.7059,0.0102,2.0869,0.7081,0.0107,2.1025,0.7103,0.0133,2.1004,0.7036,0.0169,2.0915,0.7003,0.0184,2.0904,0.7036,0.0168,2.0924,0.7027,0.0159,2.0901,0.7016,0.0151,2.0902,0.6997,0.0163,2.0895,0.7028,0.0135,2.0983,0.7038,0.0138,2.0965,0.7064,0.0115,2.1046,0.703,0.014,2.1055,0.7051,0.0128,2.1053,0.7066,0.0156,2.1044,0.7042,0.0215,2.0894,0.7039,0.0173,2.1037,0.7024,0.0228,2.0841,0.7039,0.0172,2.1036,0.7051,0.019,2.0944,0.7053,0.0196,2.0937,0.7051,0.0196,2.0869,0.7062,0.0189,2.0897,0.7084,0.0222,2.091,0.7074,0.0154,2.1012,0.7089,0.0198,2.1006,0.7081,0.0271,2.1003,0.7057,0.0248,2.0893,0.7044,0.0267,2.0876,0.7057,0.0244,2.1021,0.707,0.0231,2.1009,0.7043,0.0255,2.0874,0.7096,0.0265,2.0895,0.7093,0.0266,2.0912,0.7106,0.0231,2.0988,0.7031,0.0326,2.0917,0.7002,0.0279,2.1067,0.7008,0.0287,2.0967,0.6951,0.0288,2.0877,0.6995,0.029,2.0891,0.7081,0.0273,2.1027,0.7007,0.0285,2.1072,0.7058,0.0307,2.1036,0.6941,0.0353,2.0867,0.6973,0.0304,2.106,0.6976,0.0304,2.1052,0.6969,0.0337,2.0892,0.6937,0.0357,2.0861,0.6961,0.0328,2.0893,0.7037,0.0328,2.1036,0.6739,0.045,2.1006,0.6797,0.0388,2.114,0.6791,0.0386,2.114,0.6767,0.042,2.1054,0.6702,0.0444,2.0966,0.6794,0.0455,2.1005,0.6833,0.0389,2.1112,0.6818,0.0447,2.1122,0.669,0.0404,2.1191,0.6653,0.0462,2.1004,0.668,0.0465,2.1042,0.6688,0.0463,2.1046,0.67,0.05,2.1048,0.6747,0.047,2.1172,0.6678,0.0451,2.1038,0.6745,0.0414,2.1174,0.6707,0.0412,2.1193,0.6622,0.0532,2.1091,0.6583,0.0484,2.103,0.6612,0.0478,2.1112,0.6625,0.05,2.1066,0.6603,0.0478,2.1046,0.6638,0.0462,2.1217,0.6619,0.045,2.1215,0.6683,0.0505,2.1186,0.6623,0.0534,2.1219,0.6606,0.0565,2.1089,0.6608,0.0555,2.1093,0.6588,0.0561,2.1092,0.659,0.0554,2.1087,0.667,0.053,2.1221,0.6618,0.0533,2.1131,0.6618,0.0533,2.1131,0.6616,0.0527,2.1223,0.6592,0.0503,2.1216,0.6633,0.0497,2.1225,0.6638,0.0562,2.1235,0.7,0.0203,2.0752,0.7,0.0205,2.0786,0.6989,0.0218,2.075,0.6988,0.0199,2.0725,0.6904,0.0232,2.0693,0.6918,0.0222,2.0673,0.6925,0.0258,2.067,0.6955,0.0254,2.0651,0.6969,0.0277,2.0717,0.6991,0.0252,2.0728,0.6904,0.0261,2.0693,0.6903,0.0245,2.0702,0.6993,0.0228,2.0735,0.698,0.0255,2.0699,0.6968,0.0277,2.0718,0.6914,0.0299,2.0686,0.6996,0.025,2.0721,0.6786,-0.0374,2.0952,0.6705,-0.0356,2.0929,0.6803,-0.0309,2.1103,0.6774,-0.0334,2.1014,0.6746,-0.0378,2.0965,0.6746,-0.0378,2.0965,0.679,-0.0364,2.1121,0.6722,-0.0368,2.0955,0.6833,-0.0372,2.1081,0.6809,-0.0321,2.1104,0.6854,-0.0332,2.1065,0.6193,-0.0472,2.1029,0.626,-0.0502,2.118,0.6278,-0.0504,2.1193,0.6286,-0.0515,2.1217,0.6299,-0.0522,2.1128,0.6207,-0.0542,2.1026,0.6308,-0.0513,2.1245,0.614,-0.0487,2.1054,0.6137,-0.0486,2.1052,0.6818,-0.0394,2.0929,0.6821,-0.0396,2.0928,0.6818,-0.0404,2.0873,0.6906,-0.0359,2.1045,0.688,-0.04,2.1062,0.6842,-0.0374,2.1072,0.6848,-0.0334,2.1069,0.7054,-0.0095,2.0852,0.7055,-0.0087,2.0854,0.7093,-0.0104,2.1005,0.705,-0.0085,2.0895,0.7018,-0.0074,2.0824,0.711,-0.006,2.0866,0.714,-0.0063,2.0982,0.7079,-0.0068,2.1022,0.7073,-0.0068,2.102,0.6909,-0.0369,2.0889,0.6903,-0.0351,2.1061,0.692,-0.0294,2.105,0.6924,-0.0307,2.1047,0.69,-0.0352,2.0886,0.6884,-0.0379,2.0906,0.7096,-0.0015,2.1031,0.7043,-0.0018,2.0859,0.7119,-0.0001,2.1025,0.7061,-0.0006,2.0868,0.7152,-0.0013,2.0994,0.7088,-0.001,2.0872,0.7056,-0.0029,2.0855,0.7106,-0.0044,2.1016,0.7072,-0.0029,2.0884],f:[[4,7,14,1],[15,4,14,1],[4,15,17,1],[7,8,18,2],[18,8,19,1],[8,20,19,1],[2,21,20,1],[7,64,14,1],[18,19,22,3],[19,20,22,1],[22,20,23,1],[23,24,22,2],[25,24,23,1],[24,25,27,3],[22,26,18,1],[27,26,22,1],[24,27,22,2],[26,28,18,1],[25,30,27,3],[27,30,26,1],[31,28,26,1],[32,29,28,2],[31,32,28,1],[33,29,32,1],[28,29,33,1],[28,33,18,1],[33,7,18,2],[7,33,64,1],[26,30,948,1],[34,32,31,2],[34,31,35,1],[948,35,26,3],[26,35,31,1],[37,35,948,1],[35,37,36,2],[38,36,37,1],[34,35,40,3],[40,35,36,1],[40,32,34,1],[39,32,40,2],[36,41,40,1],[38,41,36,1],[38,42,41,1],[38,43,42,1],[44,42,43,2],[41,42,45,1],[47,46,39,1],[47,39,40,1],[45,109,41,1],[41,109,48,3],[40,41,49,1],[49,47,40,1],[41,48,50,2],[41,50,49,1],[51,49,50,3],[48,53,50,1],[49,51,52,1],[49,52,47,2],[53,54,50,1],[51,50,54,3],[51,54,56,1],[52,51,56,1],[55,54,53,2],[47,56,46,1],[56,47,52,1],[46,56,57,1],[59,57,56,1],[60,57,59,3],[60,59,58,1],[64,33,39,1],[33,32,39,2],[39,46,61,1],[57,61,46,3],[60,58,62,1],[63,57,60,1],[63,61,57,2],[64,39,61,1],[64,61,63,3],[62,58,65,1],[60,62,63,1],[14,64,67,2],[67,64,63,1],[66,65,74,1],[65,66,62,1],[62,67,63,1],[67,62,68,2],[68,62,66,1],[69,67,68,1],[67,15,14,2],[69,15,67,1],[55,53,70,3],[55,70,71,1],[73,72,74,1],[73,74,65,2],[65,58,73,1],[73,58,71,3],[59,55,58,1],[55,56,54,1],[59,56,55,2],[58,55,71,1],[98,99,100,1],[103,101,102,1],[100,104,103,1],[98,100,103,2],[103,105,98,1],[98,105,106,1],[98,106,107,1],[103,102,105,1],[101,108,102,3],[109,108,101,1],[48,109,101,1],[110,53,48,2],[105,42,44,1],[111,42,105,3],[105,102,111,1],[102,109,111,1],[42,111,45,2],[111,109,45,1],[102,108,109,3],[44,112,105,1],[105,112,106,1],[116,99,98,2],[98,107,116,1],[116,107,117,1],[106,117,107,1],[106,112,117,1],[99,120,100,2],[99,115,120,1],[103,121,101,1],[104,121,103,2],[129,121,128,1],[131,101,121,3],[129,131,121,1],[48,101,131,1],[53,110,70,2],[71,70,130,1],[70,110,130,3],[130,110,131,1],[110,48,131,1],[132,131,129,2],[130,131,132,1],[130,73,71,1],[130,132,73,1],[97,73,132,1],[72,73,97,2],[97,132,96,1],[132,93,96,1],[129,93,132,1],[129,128,93,1],[171,173,172,3],[210,216,217,1],[211,210,217,1],[217,182,211,2],[78,210,1059,1],[79,210,78,3],[79,216,210,1],[80,216,79,1],[218,216,80,2],[172,216,218,1],[216,172,219,3],[217,216,219,1],[173,219,172,1],[219,183,217,2],[173,183,219,1],[236,237,234,1],[218,238,236,1],[240,237,236,1],[240,236,238,3],[84,238,83,1],[83,238,82,1],[82,238,218,2],[238,242,240,1],[84,242,238,3],[240,239,237,1],[241,239,240,1],[240,242,241,2],[85,242,84,1],[143,244,241,3],[241,242,138,1],[85,138,242,1],[241,138,143,2],[86,138,85,1],[81,218,80,1],[82,218,81,1],[172,218,236,1],[236,171,172,2],[234,171,236,1],[234,235,171,1],[599,225,595,2],[600,599,595,1],[770,246,775,3],[770,775,776,1],[776,775,778,1],[776,778,779,2],[779,778,781,1],[782,779,781,3],[783,782,781,1],[783,787,778,1],[781,787,783,2],[778,787,781,1],[775,789,790,1],[775,790,778,1],[790,789,785,1],[790,785,778,2],[778,785,795,1],[797,778,795,1],[783,778,797,1],[797,795,783,1],[795,796,784,3],[784,783,795,1],[798,783,784,1],[782,783,798,2],[796,795,799,1],[799,795,792,3],[800,784,796,1],[800,801,784,1],[784,801,798,2],[800,796,799,1],[802,799,791,3],[800,799,802,1],[801,800,802,1],[803,801,802,2],[798,801,803,1],[804,798,805,1],[805,798,803,1],[806,803,802,1],[803,807,805,2],[806,807,803,1],[807,808,805,1],[808,809,805,2],[809,804,805,1],[804,810,798,3],[804,809,810,1],[809,812,810,1],[812,811,810,2],[812,809,808,1],[813,811,812,3],[811,813,810,1],[813,812,814,1],[816,813,814,2],[818,813,816,1],[818,779,782,1],[819,818,782,1],[782,820,819,1],[820,782,798,2],[810,813,820,1],[820,798,810,1],[821,818,816,1],[818,821,779,1],[820,813,818,3],[818,819,820,1],[812,808,827,1],[829,812,827,2],[830,814,829,1],[814,812,829,3],[830,829,833,1],[846,847,849,1],[849,850,851,2],[851,846,849,1],[846,851,848,3],[856,853,857,1],[858,857,854,1],[849,847,862,2],[862,861,863,1],[863,861,864,1],[864,865,863,1],[865,866,863,1],[865,867,866,3],[867,868,866,1],[869,868,867,1],[864,860,865,2],[855,871,870,1],[856,871,855,3],[870,869,867,1],[871,869,870,1],[870,867,865,2],[859,870,872,1],[865,872,870,3],[865,860,872,1],[871,873,869,1],[874,873,871,2],[871,856,874,1],[857,858,875,1],[875,858,845,1],[857,875,856,1],[874,856,875,2],[875,876,874,1],[876,877,874,1],[874,878,873,2],[877,878,874,1],[873,879,869,3],[869,879,868,1],[876,880,877,1],[877,881,878,2],[880,881,877,1],[881,882,878,3],[878,882,873,1],[882,879,873,1],[879,883,868,2],[884,883,598,1],[881,886,882,1],[882,888,879,1],[886,888,882,1],[888,890,879,2],[890,892,879,1],[892,601,879,1],[879,601,883,1],[601,598,883,1],[597,884,598,3],[596,597,598,1],[893,884,597,1],[895,893,894,2],[884,893,896,1],[884,896,883,3],[898,597,897,1],[893,597,898,1],[898,894,893,2],[898,116,894,1],[897,115,898,3],[894,116,899,1],[899,116,117,1],[117,112,899,2],[899,900,894,1],[112,900,899,1],[44,900,112,1],[895,894,900,1],[43,901,44,2],[902,903,901,1],[904,903,902,1],[905,903,904,2],[906,905,904,1],[901,903,909,3],[44,901,895,1],[900,44,895,1],[911,907,908,2],[906,907,911,1],[905,906,911,3],[903,905,912,1],[912,909,903,1],[901,909,913,2],[895,901,913,1],[896,895,913,1],[893,895,896,1],[914,896,913,1],[912,905,915,2],[905,911,915,1],[916,914,913,1],[916,913,909,1],[917,916,909,1],[917,909,912,3],[912,915,918,1],[918,917,912,1],[918,915,919,2],[915,911,919,1],[919,911,920,3],[911,908,910,1],[911,910,920,1],[883,896,914,2],[922,883,914,1],[922,914,916,3],[918,916,917,1],[918,919,863,1],[920,921,850,2],[920,850,849,1],[923,883,922,1],[868,883,923,1],[866,868,923,1],[923,922,916,3],[866,916,918,1],[866,923,916,1],[863,866,918,2],[919,920,849,1],[863,919,849,3],[863,849,862,1],[926,927,928,1],[924,927,926,2],[929,815,930,1],[930,815,931,3],[931,815,832,1],[931,832,834,1],[928,931,836,2],[924,932,927,1],[927,932,933,1],[934,927,933,1],[933,935,934,1],[936,933,932,2],[932,924,925,1],[850,921,937,1],[850,937,851,2],[851,937,938,1],[852,938,934,3],[851,938,852,1],[939,934,938,1],[927,934,939,2],[938,940,939,1],[937,940,938,3],[910,921,920,1],[910,941,921,1],[908,941,910,2],[907,941,908,1],[921,942,937,1],[937,942,940,1],[940,929,943,1],[943,929,930,2],[940,943,939,1],[943,930,944,1],[944,930,931,1],[939,943,944,1],[939,944,945,3],[939,945,927,1],[931,928,945,1],[944,931,945,2],[928,927,945,1],[940,942,929,3],[921,941,942,1],[906,946,907,1],[907,946,941,2],[941,777,942,1],[941,772,777,3],[942,777,780,1],[942,780,822,1],[942,822,817,2],[929,817,815,1],[942,817,929,1],[906,904,947,1],[906,947,946,1],[902,37,904,2],[38,37,902,1],[901,43,902,1],[902,43,38,2],[948,904,37,1],[947,904,948,3],[946,947,949,1],[946,949,950,1],[941,946,950,2],[772,941,950,1],[947,948,951,3],[772,769,771,1],[772,950,769,1],[953,21,952,2],[952,769,953,1],[769,950,949,1],[953,769,949,1],[954,23,953,1],[949,954,953,2],[954,949,947,1],[951,954,947,1],[23,20,953,1],[20,21,953,1],[955,30,25,3],[25,23,955,1],[955,23,954,1],[30,951,948,2],[955,951,30,1],[954,951,955,3],[956,875,845,1],[844,845,858,1],[957,875,956,2],[876,957,880,1],[706,880,957,3],[876,875,957,1],[712,959,880,1],[959,886,880,2],[880,886,881,1],[965,964,963,1],[963,966,965,1],[965,966,967,1],[968,967,966,3],[965,967,968,1],[961,968,962,1],[885,968,966,2],[962,968,885,1],[964,969,963,3],[711,962,958,1],[962,885,958,1],[885,966,887,2],[887,966,970,1],[969,970,971,3],[971,963,969,1],[969,891,970,1],[887,970,889,2],[891,889,970,1],[963,971,970,1],[970,966,963,1],[972,599,600,1],[891,972,600,2],[973,972,891,1],[973,891,969,1],[973,969,974,2],[964,974,969,1],[975,974,964,3],[974,977,973,1],[976,975,978,1],[980,978,979,2],[981,976,978,1],[980,981,978,3],[975,979,978,1],[964,979,975,1],[981,608,976,2],[607,608,981,1],[980,979,982,1],[982,979,964,1],[974,608,983,1],[975,976,608,2],[608,974,975,1],[608,602,972,1],[984,604,599,1],[602,604,984,1],[972,602,984,3],[605,981,980,1],[605,980,606,1],[980,982,606,2],[985,611,606,1],[606,982,985,3],[986,611,985,1],[988,987,986,1],[982,964,992,2],[964,965,993,1],[992,964,993,3],[961,994,968,1],[995,986,985,1],[982,995,985,2],[992,995,982,1],[992,994,995,1],[996,986,995,1],[996,988,986,1],[992,993,999,2],[965,968,999,1],[994,999,968,1],[992,999,994,2],[965,999,993,1],[994,961,995,3],[1011,684,685,1],[1011,685,692,1],[807,827,808,2],[802,1009,806,1],[806,1009,1011,3],[806,1011,807,1],[807,1011,692,1],[898,99,116,2],[898,115,99,1],[608,972,983,1],[972,977,974,1],[972,984,599,1],[983,972,974,2],[973,977,972,1],[1277,1278,1280,9],[1287,1284,1282,9],[1282,1284,1277,9],[1277,1284,1283,9],[1287,1282,1288,9],[1282,1290,1288,9],[1281,1279,1286,9],[1286,1279,1285,9],[1288,1290,1286,9],[1290,1281,1286,9],[1343,1342,1334,9],[1352,1357,1353,9],[1353,1357,1358,9],[1358,1357,1359,9],[1361,1352,1353,9],[1361,1353,1362,9],[1359,1354,1360,9],[1356,1354,1359,9],[1367,1368,1363,9],[1368,1371,1363,9],[1371,1364,1369,9],[1371,1370,1364,9],[1367,1366,1368,9],[1368,1366,1372,9],[1376,1373,1375,9],[1376,1375,1377,9],[1377,1375,1378,9],[1373,1374,1375,9],[1378,1375,1374,9],[1377,1379,1376,9],[1376,1379,1373,9],[1380,1381,1382,9],[1389,1381,1380,9],[1387,1380,1382,9],[1383,1388,1384,9],[1387,1389,1380,9],[1390,1387,1386,9],[1386,1385,1390,9],[1390,1384,1388,9],[1390,1388,1387,9],[1389,1387,1388,9],[1391,1392,1393,9],[1394,1393,1392,9],[1393,1395,1391,9],[1396,1394,1392,9],[1399,1396,1398,9],[1394,1396,1399,9],[1397,1394,1399,9],[1406,1400,1404,9],[1400,1401,1404,9],[1407,1400,1405,9],[1402,1408,1403,9],[1407,1403,1408,9],[1407,1409,1400,9],[1409,1401,1400,9],[1407,1408,1409,9],[1410,1411,1412,9],[1413,1412,1411,9],[1412,1415,1416,9],[1412,1416,1410,9],[1417,1410,1416,9],[1414,1412,1413,9],[1413,1411,1421,9],[1418,1421,1411,9],[1421,1418,1419,9],[1421,1419,1415,9],[1413,1421,1420,9],[1422,1423,1424,9],[1422,1424,1428,9],[1429,1422,1427,9],[1426,1430,1425,9],[1429,1423,1422,9],[1427,1425,1430,9],[1429,1427,1430,9],[1432,1289,1433,9],[1433,1431,1434,9],[1268,1436,1432,9],[1268,1435,1436,9],[1432,1436,1289,9],[1433,1289,1431,9],[1289,1437,1431,9],[1438,1440,1439,9],[1438,1439,1444,9],[1443,1440,1438,9],[1441,1440,1443,9],[1439,1442,1448,9],[1456,1448,1442,9],[1445,1451,1456,9],[1450,1451,1445,9],[1439,1448,1446,9],[1447,1458,1452,9],[1455,1447,1452,9],[1457,1460,1455,9],[1457,1455,1454,9],[1452,1453,1455,9],[1457,1459,1460,9],[1447,1455,1460,9],[1447,1461,1458,9],[1449,1462,1463,9],[1462,1465,1464,9],[1466,1449,1463,9],[1466,1463,1469,9],[1464,1463,1462,9],[1465,1468,1467,9],[1464,1467,1470,9],[1465,1467,1464,9],[1464,1470,1463,9],[1475,1479,1473,9],[1475,1477,1479,9],[1473,1479,1472,9],[1478,1482,1480,9],[1474,1480,1482,9],[1476,1474,1482,9],[1481,1476,1482,9],[1483,1484,1485,9],[1485,1484,1486,9],[1487,1483,1485,9],[1487,1485,1488,9],[1485,1486,1491,9],[1488,1492,1489,9],[1484,1489,1492,9],[1484,1492,1490,9],[1494,1270,1497,9],[1504,1493,1496,9],[1502,1495,1498,9],[1505,1506,1501,9],[1497,1270,1507,9],[1497,1507,1503,9],[1515,1509,1508,9],[1512,1509,1515,9],[1516,1508,1517,9],[1516,1517,1520,9],[1514,1516,1520,9],[1514,1513,1510,9],[1513,1514,1520,9],[1511,1513,1520,9],[1520,1517,1511,9],[1523,1522,1521,9],[1521,1526,1523,9],[1526,1527,1525,9],[1524,1526,1525,9],[1528,1521,1522,9],[1528,1526,1521,9],[1526,1528,1527,9],[1531,1533,1530,9],[1529,1536,1530,9],[1529,1537,1535,9],[1537,1529,1530,9],[1534,1532,1535,9],[1539,1534,1535,9],[1535,1537,1539,9],[1545,1543,1538,9],[1546,1545,1538,9],[1547,1548,1544,9],[1542,1538,1540,9],[1538,1543,1541,9],[1548,1542,1540,9],[1548,1547,1542,9],[1550,1549,1556,9],[1550,1552,1549,9],[1557,1555,1549,9],[1558,1557,1549,9],[1558,1554,1557,9],[1553,1551,1554,9],[1554,1558,1553,9],[1561,1559,1560,9],[1561,1562,1559,9],[1561,1560,1566,9],[1560,1568,1566,9],[1568,1560,1559,9],[1565,1566,1564,9],[1567,1563,1564,9],[1566,1567,1564,9],[1567,1566,1568,9],[1569,1571,1575,9],[1574,1573,1569,9],[1575,1574,1569,9],[1570,1576,1572,9],[1576,1570,1573,9],[1576,1574,1575,9],[1574,1576,1573,9],[1577,1587,1578,9],[1580,1577,1578,9],[1582,1583,1581,9],[1582,1579,1583,9],[1581,1583,1577,9],[1593,1594,1591,9],[1595,1591,1594,9],[1590,1591,1595,9],[1596,1592,1588,9],[1596,1598,1592,9],[1594,1599,1595,9],[1595,1599,1597,9],[1595,1597,1589,9],[1601,1603,1602,9],[1602,1603,1607,9],[1600,1602,1607,9],[1630,1631,1633,9],[1635,1633,1632,9],[1630,1635,1634,9],[1637,1644,1636,9],[1637,1638,1644,9],[1640,1643,1644,9],[1645,1646,1273,9],[1647,1273,1646,9],[1650,1645,1273,9],[1650,1273,1651,9],[1273,1647,1651,9],[1646,1649,1647,9],[1647,1649,1652,9],[1648,1651,1649,9],[1655,1657,1663,9],[1663,1657,1660,9],[1659,1662,1656,9],[1665,1674,1667,9],[1667,1656,1662,9],[1657,1664,1671,9],[1661,1671,1664,9],[1661,1669,1671,9],[1660,1657,1671,9],[1660,1671,1668,9],[1672,1654,1673,9],[1658,1673,1654,9],[1653,1666,1658,9],[1676,1672,1673,9],[1676,1673,1678,9],[1675,1678,1677,9],[1679,1677,1680,9],[1666,1679,1680,9],[1680,1678,1673,9],[1658,1666,1680,9],[1680,1673,1658,9],[1683,1681,1682,9],[1683,1685,1681,9],[1688,1683,1684,9],[1685,1683,1688,9],[1683,1682,1689,9],[1682,1681,1690,9],[1681,1686,1690,9],[1690,1686,1691,9],[1687,1691,1686,9],[1694,1693,1692,9],[1693,1696,1692,9],[1692,1696,1697,9],[1699,1697,1696,9],[1692,1698,1694,9],[1695,1701,1698,9],[1695,1700,1701,9],[1694,1698,1701,9],[1694,1702,1693,9],[1710,1706,1707,9],[1709,1705,1274,9],[1703,1274,1705,9],[1274,1713,1711,9],[1711,1709,1274,9],[1714,1708,1709,9],[1704,1708,1714,9],[1712,1704,1714,9],[1711,1714,1709,9],[1719,1716,1718,9],[1719,1720,1716,9],[1718,1717,1719,9],[1715,1717,1718,9],[1722,1724,1721,9],[1726,1724,1722,9],[1722,1721,1727,9],[1725,1727,1723,9],[1722,1727,1725,9],[1732,1731,1734,9],[1731,1735,1730,9],[1733,1736,1732,9],[1730,1735,1728,9],[1729,1736,1733,9],[1735,1731,1732,9],[1740,1471,1738,9],[1739,1737,1744,9],[1471,1744,1737,9],[1740,1742,1744,9],[1740,1744,1471,9],[1739,1743,1737,9],[1737,1743,1741,9],[1747,1746,1751,9],[1748,1745,1755,9],[1749,1757,1753,9],[1745,1747,1756,9],[1745,1756,1755,9],[1754,1755,1757,9],[1755,1756,1757,9],[1757,1756,1753,9],[1758,1760,1767,9],[1760,1759,1763,9],[1759,1761,1763,9],[1765,1758,1269,9],[1766,1762,1269,9],[1758,1767,1269,9],[1269,1767,1766,9],[1764,1762,1766,9],[1768,1769,1770,9],[1768,1775,1774,9],[1772,1776,1771,9],[1768,1770,1775,9],[1775,1773,1774,9],[1776,1772,1773,9],[1776,1773,1775,9],[1784,1783,1778,9],[1784,1786,1785,9],[1787,1781,1786,9],[1786,1784,1787,9],[1778,1779,1784,9],[1793,1797,1794,9],[1843,1841,1840,9],[1842,1845,1841,9],[1846,1845,1842,9],[1847,1848,1840,9],[1840,1848,1843,9],[1849,1844,1848,9],[1849,1848,1847,9],[1853,1854,1851,9],[1856,1857,1851,9],[1857,1855,1851,9],[1857,1858,1852,9],[1858,1857,1856,9],[1851,1854,1856,9],[1861,1871,1860,9],[1859,1863,1860,9],[1863,1859,1868,9],[1862,1864,1868,9],[1862,1865,1864,9],[1868,1864,1863,9],[1871,1859,1860,9],[1861,1869,1871,9],[1867,1869,1861,9],[1873,1872,1877,9],[1872,1880,1879,9],[1876,1881,1875,9],[1872,1873,1882,9],[1872,1882,1880,9],[1882,1878,1880,9],[1876,1874,1878,9],[1881,1876,1878,9],[1878,1882,1881,9],[1884,1883,1890,9],[1884,1887,1883,9],[1889,1883,1891,9],[1889,1891,1888,9],[1888,1891,1885,9],[1885,1891,1886,9],[1896,1893,1892,9],[1894,1895,1896,9],[1892,1897,1896,9],[1896,1897,1894,9],[1899,1897,1892,9],[1892,1893,1899,9],[1900,1901,1276,9],[1901,1900,1903,9],[1905,1904,1276,9],[1276,1901,1906,9],[1906,1905,1276,9],[1902,1905,1906,9],[1907,1911,1908,9],[1913,1907,1912,9],[1914,1912,1907,9],[1921,1916,1919,9],[1925,1924,1928,9],[1945,1948,1944,9],[1951,1275,1947,9],[1275,1946,1947,9],[1951,1949,1275,9],[1947,1272,1951,9],[1948,1947,1944,9],[1272,1947,1948,9],[1955,1956,1952,9],[1960,1954,1957,9],[1953,1957,1959,9],[1519,1958,1959,9],[1957,1950,1959,9],[1957,1954,1950,9],[1952,1518,1955,9],[1961,1962,1964,9],[1961,1967,1965,9],[1961,1965,1962,9],[1968,1963,1962,9],[1966,1967,1968,9],[1961,1964,1969,9],[1977,1972,1976,9],[1977,1978,1980,9],[1972,1979,1974,9],[1984,1985,1983,9],[1985,1986,1983,9],[1983,1986,1981,9],[1981,1984,1983,9],[1987,1984,1981,9],[1986,1971,1982,9],[1990,1991,1989,9],[1989,1991,1992,9],[1994,1992,1995,9],[1993,1992,1994,9],[1988,1992,1993,9],[1988,1993,1994,9],[1994,1990,1988,9],[1990,1996,1991,9],[1670,1998,2002,9],[1998,1999,1997,9],[2000,1670,2001,9],[2002,2001,1670,9],[2006,2004,2003,9],[2008,2006,2007,9],[2009,2008,2007,9],[2010,2005,2011,9],[2011,2005,2004,9],[2007,2006,2003,9],[2007,2010,2009,9]],w:[0,0,0.97,0,1,0,0,1,0.9994,0,0,0,0,0,1,1,0,1,1,0.9916,0.972,0.9521,0.9778,0.9389,0.9822,0.9762,1,0.9652,1,1,0.9613,1,1,1,1,1,1,1,1,1,1,1,1,1,0.9834,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,0,0,1,1,0.9778,0.972,0.9928,1,1,1,1,1,0.9652,0.9822,1,1,1,1,0.9613,0,0,0.9521,0.9389,0.9762,0,0,0.97,1,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,1,1,0,0,0,0,0,0.9389,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,0.9389,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.9152,0.9424,0.9543,0.8708,0.7902,0.792,0.792,0.5822,0,0.5395,0.4368,0.2065,0.4082,0.4923,0,0,0.1851,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.9543,0.9152,0.9424,0.8708,0,0,0.7902,0.792,0.792,0.6226,0.5669,0.5669,0.5123,0.4147,0.4542,0.3529,0.5822,0,0.5164,0,0.5395,0.6338,0.4247,0.4082,0,0,0.4913,0.3432,0.5543,0.1512,0.3867,0.1946,0.1966,0.1753,0.0747,0.0152,0.0148,0.0367,0,0,0.0219,0.074,0.0671,0.0135,0.1275,0.1694,0.0576,0.2745,0.2745,0.4289,0.3631,0.2718,0.4154,0.4154,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0208,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.5426,0.0208,0.8443,0.3529,0,0,0,0.3005,0,0,0,0.0337,0.0776,0.5727,0.0031,0.0764,0.2362,0.9204,0.964,0.1694,0.0576,0.2745,0.2745,0.4154,0.4154,0.5669,0.5669,0.9886,0.988,0.9988,0.9861,0.9728,0.9733,0.9733,0.953,1,1,0.9659,1,0.9702,0.9966,1,0.9922,0.9702,0.8548,0.7529,0.6396,0.9966,1,0.5537,0.7529,0.5537,0.1163,0.2192,0.5426,0.8443,0.9922,0.8548,0,0,0,0,0,0.2362,0.0768,0.0031,0,0,0,0,0,0.3529,0,0,0.3005,0.9204,0.5727,0.0776,0.0337,0,0.9861,0.9988,0.9834,0.9886,0.964,0.953,0.9728,0.9733,0.988,0.9733,0,0,0,0,0,0,0,0.2718,0.1512,0.074,0.1275,0.0671,0.0135,0.4147,0.4289,0.3631,0.6226,0.5123,0.4542,0.3529,0.343,0.5164,0.1946,0.1966,0.1886,0.3867,0.0747,0.5543,0.6338,0.0384,0.0007,0,0,0,0,0,0.0148,0.0152,0,0,0,0,0,0.0219,0,0,0,0,0,0,0,0,0,0.1964,0,0.0025,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,0,1,1,1,1,1,0,0,0,0,0,1,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,0,1,0,0,1,0,1,0,0,1,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],t:"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm"},membrane:{v:[0.5852,-0.0294,2.1011,0.5852,-0.0294,2.1011,0.5705,-0.0233,2.1007,0.5721,-0.0233,2.0988,0.5721,-0.0233,2.0988,0.5871,0.002,2.1159,0.5689,0.0187,2.1025,0.588,0,2.1159,0.5876,-0.002,2.1162,0.6165,0.0001,2.1168,0.6141,-0.0147,2.1162,0.6312,-0.0141,2.1135,0.6318,-0.0237,2.1098,0.6557,-0.02,2.102,0.6492,-0.0239,2.1,0.633,-0.0266,2.1053,0.6325,-0.0266,2.1025,0.6325,-0.0266,2.1025,0.6086,-0.0289,2.108,0.6164,-0.028,2.1042,0.6164,-0.028,2.1042,0.6005,-0.0293,2.1028,0.6005,-0.0293,2.1028,0.5858,-0.0294,2.1056,0.569,-0.0189,2.1024,0.5669,-0.0004,2.1049,0.5867,-0.0143,2.1142,0.567,-0.0004,2.1048,0.567,-0.0004,2.1048,0.567,-0.0004,2.1048,0.6128,-0.0244,2.1125,0.5863,-0.0242,2.11,0.6729,0.0091,2.0816,0.6536,0.0198,2.092,0.6505,0.0123,2.09,0.6501,0.0023,2.0898,0.6498,-0,2.0906,0.6275,-0.0003,2.0951,0.6127,-0.0004,2.0945,0.65,-0.0021,2.0898,0.5966,-0.0001,2.0922,0.6283,0.0142,2.0957,0.5856,-0.0135,2.0935,0.6132,-0.0146,2.0961,0.5838,-0.0015,2.0917,0.5839,0,2.0915,0.6132,0.0146,2.0961,0.6215,0.0243,2.0999,0.6487,0.0239,2.0978,0.6487,0.0239,2.0978,0.6644,0.0196,2.0917,0.6643,0.0194,2.0918,0.6763,0.0142,2.0849,0.6763,0.0142,2.0849,0.6325,0.0266,2.1025,0.6325,0.0266,2.1025,0.6164,0.028,2.1042,0.6164,0.028,2.1042,0.6824,0.0087,2.0815,0.6824,0.0087,2.0815,0.6838,-0,2.0809,0.6838,0,2.081,0.5848,0.015,2.0939,0.5855,0.0248,2.0971,0.6005,0.0293,2.1028,0.6005,0.0293,2.1028,0.5852,0.0294,2.1011,0.5852,0.0294,2.1011,0.5736,0.0189,2.097,0.5721,0.0233,2.0988,0.5721,0.0233,2.0988,0.5746,0.0095,2.0959,0.5838,0.0015,2.0917,0.5756,-0,2.0941,0.5758,-0,2.0945,0.5758,-0,2.0945,0.5758,-0,2.0945,0.6824,-0.0087,2.0815,0.6824,-0.0087,2.0815,0.675,-0,2.0813,0.6538,-0.0199,2.092,0.6487,-0.0239,2.0978,0.6487,-0.0239,2.0978,0.6643,-0.0194,2.0918,0.6643,-0.0194,2.0918,0.6687,-0.0131,2.0844,0.6763,-0.0142,2.0849,0.6763,-0.0142,2.0849,0.6731,-0.0082,2.0814,0.6521,-0.0119,2.0895,0.6283,-0.0142,2.0957,0.6298,-0.0237,2.0988,0.6143,-0.0243,2.0997,0.5862,-0.0247,2.097,0.5736,-0.0189,2.097,0.6781,-0.0001,2.0899,0.6845,0.0002,2.0828,0.6737,-0.0116,2.0935,0.6831,0.0087,2.0834,0.6831,-0.0087,2.0834,0.6543,-0.0119,2.1049,0.6308,0,2.1142,0.6648,-0.0194,2.0938,0.677,-0.0143,2.0868,0.6421,0.0254,2.1029,0.661,0.0182,2.0997,0.677,0.0143,2.0868,0.6738,0.0109,2.0936,0.6532,0.0026,2.1059,0.6532,-0.0001,2.105,0.6532,-0.0021,2.1057,0.653,0.0128,2.1054,0.6697,-0,2.0961,0.5876,0.0136,2.1147,0.5863,0.0242,2.11,0.6129,0.0246,2.1125,0.5858,0.0294,2.1056,0.6088,0.0289,2.108,0.6372,0.0236,2.1083,0.5705,0.0233,2.1007,0.6164,0.0145,2.116,0.6312,0.0141,2.1135,0.6359,-0.047,2.1053,0.6132,-0.0519,2.1129,0.6952,-0.0018,2.0625,0.6956,-0.0165,2.065,0.686,-0.0265,2.0713,0.673,-0.0336,2.0835,0.6951,0.0169,2.0654,0.6972,0.0092,2.0648,0.6288,0,2.1278,0.6407,-0.0426,2.1296,0.6279,-0.0438,2.1291,0.6445,-0.0004,2.137,0.651,-0.0426,2.1247,0.6655,-0.039,2.1155,0.6673,-0.0001,2.1293,0.6919,-0.0304,2.0969,0.7053,-0.0001,2.0995,0.7019,-0.026,2.0921,0.7098,-0.0178,2.0916,0.7133,-0.0122,2.0922,0.7142,-0.0071,2.091,0.7134,-0.0001,2.0914,0.7142,0.0071,2.0911,0.7131,0.0123,2.0925,0.7099,0.0176,2.093,0.7022,0.025,2.0948,0.6984,0.0279,2.0973,0.6849,0.0325,2.1058,0.6666,0.0394,2.1166,0.651,0.0431,2.1251,0.6407,0.0426,2.1296,0.6288,0.0436,2.1296,0.5544,0,2.1317,0.5533,-0.0335,2.1216,0.4939,0.0001,2.0786,0.5495,-0.0336,2.1015,0.6168,0,2.0918,0.6171,0.0529,2.1152,0.6373,0.0466,2.105,0.6482,0.0002,2.0848,0.6141,-0.051,2.1162,0.6209,-0.0503,2.1216,0.6268,-0.0496,2.1247,0.5495,0.0336,2.1015,0.5536,0.0343,2.1213,0.6274,0.0511,2.1266,0.6165,0.0544,2.1196,0.6874,0.0006,2.0679,0.673,0.0336,2.0835,0.6862,0.0264,2.0721,0.6977,-0.0089,2.0654,0.6767,-0.0359,2.1062],f:[[1,2,4,12],[29,5,6,12],[28,7,5,12],[8,9,7,12],[8,10,9,12],[10,11,9,12],[10,12,11,12],[12,13,11,12],[12,14,13,12],[15,14,12,12],[15,17,14,12],[15,18,17,12],[17,18,20,12],[20,18,22,12],[18,23,22,12],[22,23,1,12],[23,2,1,12],[2,23,24,12],[25,26,8,12],[26,10,8,12],[30,15,12,12],[18,15,30,12],[30,12,10,12],[26,30,10,12],[25,31,26,12],[31,30,26,12],[24,23,31,12],[23,18,31,12],[31,18,30,12],[24,31,25,12],[27,8,7,12],[34,33,32,12],[34,32,35,12],[37,35,36,12],[37,34,35,12],[35,32,79,12],[35,79,36,12],[37,36,39,12],[41,34,37,12],[41,33,34,12],[38,41,37,12],[40,38,42,12],[42,38,43,12],[38,37,43,12],[44,40,42,12],[45,40,44,12],[46,41,38,12],[40,46,38,12],[47,33,41,12],[46,47,41,12],[47,49,33,12],[51,33,49,12],[33,53,32,12],[51,53,33,12],[55,49,47,12],[57,55,47,12],[59,32,53,12],[59,61,32,12],[62,47,46,12],[62,46,40,12],[63,57,47,12],[63,47,62,12],[65,57,63,12],[67,65,63,12],[68,67,63,12],[70,67,68,12],[68,63,71,12],[71,63,62,12],[72,40,45,12],[72,62,40,12],[71,62,76,12],[76,62,72,12],[75,72,45,12],[61,77,79,12],[32,61,79,12],[39,36,79,12],[16,80,81,12],[83,81,80,12],[85,83,80,12],[86,83,85,12],[86,85,77,12],[79,77,88,12],[77,85,88,12],[80,88,85,12],[39,79,89,12],[89,79,88,12],[89,88,80,12],[90,39,89,12],[37,39,90,12],[43,37,90,12],[91,89,80,12],[90,89,91,12],[91,80,16,12],[92,90,91,12],[43,90,92,12],[42,43,93,12],[93,43,92,12],[74,45,44,12],[73,44,42,12],[94,42,93,12],[73,42,94,12],[94,93,3,12],[3,93,0,12],[93,92,21,12],[0,93,21,12],[19,91,16,12],[21,92,19,12],[92,91,19,12],[98,96,58,12],[52,98,58,12],[58,96,60,12],[95,99,96,12],[97,99,95,12],[13,97,100,12],[11,13,100,12],[9,11,101,12],[11,100,101,12],[13,14,102,12],[13,102,97,12],[99,97,103,12],[97,102,103,12],[82,102,14,12],[14,17,82,12],[84,102,82,12],[103,102,87,12],[87,102,84,12],[99,103,78,12],[78,103,87,12],[60,99,78,12],[96,99,60,12],[54,104,48,12],[104,50,48,12],[104,105,50,12],[106,98,52,12],[105,106,50,12],[107,106,105,12],[107,96,98,12],[106,107,98,12],[112,107,108,12],[109,112,108,12],[101,100,110,12],[101,110,109,12],[107,105,111,12],[108,107,111,12],[97,112,100,12],[97,95,112,12],[112,109,110,12],[100,112,110,12],[95,96,107,12],[95,107,112,12],[50,106,52,12],[7,9,113,12],[5,7,113,12],[6,5,113,12],[114,113,115,12],[114,115,116,12],[116,115,117,12],[117,118,104,12],[115,118,117,12],[118,105,104,12],[118,111,105,12],[6,113,114,12],[119,114,116,12],[6,114,119,12],[116,69,119,12],[66,69,116,12],[117,66,116,12],[64,66,117,12],[56,64,117,12],[54,56,104,12],[104,56,117,12],[101,109,108,12],[113,120,115,12],[9,101,120,12],[113,9,120,12],[121,111,118,12],[115,121,118,12],[120,121,115,12],[121,108,111,12],[101,108,121,12],[120,101,121,12],[130,131,132,0],[133,131,130,0],[133,134,131,0],[133,135,134,0],[136,135,133,0],[136,173,135,0],[136,137,173,0],[138,137,136,0],[138,139,137,0],[138,140,139,0],[138,141,140,0],[138,142,141,0],[138,143,142,0],[138,144,143,0],[138,145,144,0],[138,146,145,0],[138,147,146,0],[138,148,147,0],[138,149,148,0],[138,150,149,0],[136,150,138,0],[136,151,150,0],[133,151,136,0],[133,152,151,0],[130,153,133,0],[133,153,152,0],[154,153,130,0],[130,132,154,0],[154,132,155,0],[156,154,155,0],[156,155,157,0],[157,155,123,0],[157,123,156,0],[158,156,123,0],[159,156,158,0],[158,160,159,0],[158,123,161,0],[161,160,158,0],[155,162,123,0],[155,163,162,0],[163,155,164,0],[164,155,132,0],[165,156,159,0],[156,165,166,0],[165,159,166,0],[156,166,154,0],[153,154,166,0],[167,153,166,0],[168,167,166,0],[159,168,166,0],[169,126,125,0],[169,127,126,0],[169,122,127,0],[161,122,169,0],[161,123,122,0],[161,170,160,0],[169,170,161,0],[169,171,170,0],[128,171,169,0],[129,128,169,0],[124,129,169,0],[169,172,124,0],[169,125,172,0]],w:[0.8315,0.8315,0.7769,0.7829,0.7829,0.8384,0.7709,0.8416,0.8402,0.9339,0.9271,0.9691,0.9703,0.9992,0.9953,0.9727,0.9717,0.9717,0.9109,0.9336,0.9336,0.885,0.885,0.8336,0.7713,0.7634,0.8369,0.7638,0.7638,0.7638,0.9234,0.8355,1,0.9983,0.9964,0.9961,0.9958,0.9613,0.9231,0.996,0.8718,0.963,0.8329,0.9246,0.8263,0.8267,0.9246,0.947,0.9949,0.9949,1,1,1,1,0.9717,0.9717,0.9336,0.9336,1,1,1,1,0.83,0.8326,0.885,0.885,0.8315,0.8315,0.7885,0.7829,0.7829,0.7922,0.8263,0.796,0.7967,0.7967,0.7967,1,1,1,0.9984,0.9949,0.9949,1,1,1,1,1,1,0.9975,0.963,0.9662,0.9277,0.8351,0.7885,1,1,1,1,1,0.9987,0.9683,1,1,0.9875,1,1,1,0.9981,0.9981,0.9981,0.998,1,0.8402,0.8355,0.9237,0.8336,0.9115,0.9802,0.7769,0.9336,0.9691,0.978,0.9246,1,1,1,1,1,1,0.9641,0.9856,0.9622,0.9906,0.9967,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0.9967,0.9856,0.9641,0.7171,0.7131,0.5576,0.6995,0.9347,0.9355,0.9803,0.9945,0.9271,0.9455,0.9597,0.6995,0.7142,0.9611,0.9339,1,1,1,1,1],t:"mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm"}};
var GZ_BODY_PALETTE=["#45454a", "#3a3a3d", "#4e4e52", "#555254", "#343438", "#5c5854", "#625d55", "#7a7264", "#6f675c"]; /* v6.42: grey-leaning black with readable planes, not a silhouette */
var GZ_BODY_MESH={v:[0.2177,-0.0332,2.083,0.2331,-0.0305,2.1059,0.236,-0.1298,2.0266,0.2386,-0.1201,2.0298,0.2204,-0.1375,2.0099,0.2115,-0.1305,2.0276,0.1866,-0.1431,2.0239,0.2192,-0.156,2.0243,0.1963,-0.1415,1.9785,0.1797,-0.1295,1.9913,0.187,-0.1143,2,0.1871,-0.1024,2.0137,0.1886,-0.1055,2.0324,0.2069,-0.1153,2.0391,0.2314,-0.1046,2.05,0.2298,-0.1649,2.0133,0.2258,-0.1586,2.0011,0.1662,-0.1421,1.9867,0.148,-0.1429,1.9678,0.1328,-0.1136,1.9669,0.1229,-0.1488,1.961,0.1232,-0.1131,1.9502,0.1513,-0.1632,1.9504,0.183,-0.1811,1.9908,0.2342,-0.1685,1.9849,0.2411,-0.1832,1.969,0.1719,-0.21,1.9831,0.1337,-0.1936,1.9642,0.0898,-0.1848,1.9272,0.0855,-0.1698,1.9606,0.1689,-0.2304,1.9463,0.1266,-0.087,1.9752,0.0902,-0.0859,1.999,0.0909,-0.0772,1.9661,0.0822,-0.089,1.9697,0.0864,-0.0905,1.984,0.0888,-0.1154,1.9455,0.0539,-0.1123,1.9293,0.059,-0.1654,1.9166,0.1062,-0.0715,1.9757,0.0702,-0.0715,1.966,0.084,-0.0602,1.9694,0.0535,-0.0742,1.9792,0.0594,-0.0847,1.9692,0.0501,-0.0966,1.9569,0.0559,-0.0647,1.9736,0.0531,-0.0434,1.9787,0.0709,-0.0315,1.9792,0.0464,-0.0709,1.9678,0.0241,-0.0488,1.9628,0.0386,-0.0771,1.9617,0.0578,-0.0884,1.8428,-0.0425,-0.0561,1.8626,-0.0679,-0.069,1.8618,-0.0337,-0.0612,1.9023,-0.0562,0,1.7488,-0.0138,-0.0637,1.9356,0.0316,-0.0731,1.9636,0.038,-0.067,1.9651,-0.0472,-0.0916,1.8497,-0.0275,-0.2624,1.7235,0.0167,-0.2538,1.8621,0.0008,-0.2474,1.8299,-0.0547,-0.2233,1.7304,0.0077,-0.2016,1.8558,-0.0266,-0.1971,1.7933,-0.0211,-0.1709,1.8264,0.0099,-0.1679,1.88,-0.038,-0.1521,1.8458,-0.0284,-0.1335,1.8414,-0.0802,-0.0602,1.833,-0.0675,-0.0507,1.8457,0.0536,-0.2939,1.8032,-0.0699,-0.2237,1.662,-0.0961,-0.2145,1.7059,-0.112,-0.0517,1.7856,-0.0898,-0.084,1.7926,-0.0479,-0.1402,1.7994,-0.0485,-0.1376,1.7964,-0.0511,-0.129,1.804,-0.0734,-0.114,1.7882,-0.0734,-0.114,1.7882,-0.0964,-0.107,1.763,-0.0964,-0.107,1.763,-0.101,-0.1004,1.7169,-0.1007,-0.1004,1.717,-0.1007,-0.1004,1.717,-0.1228,-0.0551,1.7374,-0.1236,-0.0563,1.7375,-0.1337,-0.0309,1.7452,-0.1337,-0.0309,1.7452,-0.1319,-0.0265,1.7591,-0.1324,0.0252,1.759,-0.1369,0,1.7464,-0.1484,-0.0306,1.7264,-0.1484,-0.0306,1.7264,-0.1337,0.0309,1.7452,-0.1337,0.0309,1.7452,-0.112,0.0517,1.7856,-0.1236,0.0563,1.7375,-0.1228,0.0551,1.7374,-0.101,0.1004,1.7169,-0.1007,0.1004,1.717,-0.1007,0.1004,1.717,-0.1393,0.0782,1.7381,-0.1393,0.0782,1.7381,-0.1393,-0.0782,1.7381,-0.1393,-0.0782,1.7381,-0.0923,-0.1198,1.6086,-0.1362,-0.0825,1.6216,-0.1638,-0.0673,1.6459,-0.1774,-0.0765,1.6221,-0.179,-0.0819,1.616,-0.198,-0.0492,1.5891,-0.198,-0.0492,1.5891,-0.1106,0,1.527,-0.1727,-0.0585,1.6868,-0.1727,-0.0585,1.6868,-0.1727,-0.0585,1.6868,-0.1674,-0.0458,1.7034,-0.1677,-0.0437,1.7051,-0.1484,0.0306,1.7264,-0.1484,0.0306,1.7264,-0.2096,-0.0542,1.547,-0.21,-0.0526,1.5485,-0.1582,-0.0737,1.6771,-0.161,-0.0762,1.6739,-0.1403,-0.0869,1.7129,-0.1403,-0.0869,1.7129,-0.1674,0.0458,1.7034,-0.1677,0.0437,1.7051,-0.1727,0.0585,1.6868,-0.1727,0.0585,1.6868,-0.1727,0.0585,1.6868,-0.1638,0.0673,1.6459,-0.198,0.0492,1.5891,-0.198,0.0492,1.5891,-0.1774,0.0765,1.6221,-0.179,0.0819,1.616,-0.1582,0.0737,1.6771,-0.161,0.0762,1.6739,-0.2096,0.0542,1.547,-0.21,0.0526,1.5485,-0.0808,0.175,1.7283,-0.0808,0.175,1.7283,-0.1006,0.1614,1.6876,-0.0963,0.1564,1.7199,-0.0963,0.1564,1.7199,-0.1206,0.1506,1.6961,-0.0919,0.1334,1.7136,-0.0919,0.1334,1.7136,-0.0923,0.1198,1.6086,-0.1403,0.0869,1.7129,-0.1403,0.0869,1.7129,-0.1362,0.0825,1.6216,-0.1828,0.0847,1.6013,-0.1429,0.1691,1.6416,-0.1302,0.175,1.6464,-0.1203,0.1788,1.693,-0.1364,0.1444,1.5976,-0.1282,0.1863,1.6649,-0.186,0.1086,1.5207,-0.186,0.1086,1.5207,-0.186,0.1086,1.5207,-0.186,0.1086,1.5207,-0.1855,0.0997,1.4975,-0.2113,0.0714,1.5384,-0.2113,0.0714,1.5384,-0.2113,0.0714,1.5384,-0.1983,0.0989,1.5632,-0.1983,0.0989,1.5632,-0.1927,0.0832,1.5691,-0.1927,0.0832,1.5691,-0.1734,0.0977,1.5996,-0.1734,0.0977,1.5996,-0.1645,0.13,1.5966,-0.1645,0.13,1.5966,-0.133,0.1674,1.5934,-0.1178,0.1902,1.6204,-0.0699,0.2237,1.662,-0.0961,0.2145,1.7059,-0.0609,0.1781,1.7469,-0.0609,0.1781,1.7469,-0.1678,0.1514,1.5855,-0.1678,0.1514,1.5855,-0.1672,0.1486,1.5499,-0.1672,0.1486,1.5499,-0.1672,0.1486,1.5499,-0.1925,0.1668,1.3943,-0.1925,0.1668,1.3943,-0.1883,0.1724,1.4446,-0.1883,0.1724,1.4446,-0.1486,0.2114,1.45,-0.167,0.1732,1.5109,-0.1744,0.1707,1.4795,-0.1744,0.1707,1.4795,-0.1087,0.2014,1.5129,-0.1684,0.177,1.5118,-0.168,0.1707,1.5388,-0.168,0.1707,1.5388,-0.1322,0.1789,1.5431,-0.1383,0.1875,1.5818,-0.0547,0.2233,1.7304,-0.0497,0.1967,1.7576,-0.081,0.1988,1.7655,-0.141,0.2281,1.5493,-0.1144,0.2262,1.5554,-0.0438,0.251,1.5856,0.0008,0.2474,1.8299,0.0077,0.2016,1.8558,0.0211,0.2667,1.6519,-0.0161,0.2857,1.5705,-0.0187,0.2324,1.6506,-0.0275,0.2624,1.7235,0.0167,0.2538,1.8621,0.106,0.277,1.8953,0.185,0.2893,1.8831,0.1478,0.3213,1.8481,0.0536,0.2939,1.8032,0.1101,0.319,1.7938,0.0675,0.3145,1.7542,0.0161,0.2705,1.7074,0.04,0.3144,1.6115,0.2334,0.2735,1.8886,0.2406,0.2949,1.8769,0.2053,0.3311,1.8549,0.0852,0.3375,1.7473,0.0892,0.3392,1.6685,0.0825,0.3037,1.5359,0.0668,0.3235,1.5013,0.0118,0.31,1.4858,0.0853,0.3338,1.6241,0.127,0.3246,1.5783,0.094,0.3143,1.562,0.1455,0.3267,1.463,0.1455,0.3267,1.463,0.1399,0.3162,1.4412,0.1399,0.3162,1.4412,0.1581,0.2997,1.5031,0.1581,0.2997,1.5031,0.1693,0.2878,1.5279,0.1693,0.2878,1.5279,0.1651,0.2894,1.5571,0.1651,0.2894,1.5571,0.1035,0.3474,1.742,0.1341,0.3483,1.8092,0.1634,0.3011,1.5674,0.1634,0.3011,1.5674,0.2421,0.3161,1.8643,0.2234,0.2612,1.9067,0.164,0.2757,1.9158,-0.0307,0.2526,1.8369,-0.0118,0.2323,1.8497,-0.0072,0.2378,1.8744,0.0587,0.2111,1.9071,0.0782,0.2495,1.9302,0.1642,0.243,1.941,0.2207,0.2414,1.9253,0.1689,0.2304,1.9463,0.0773,0.2138,1.9313,0.0898,0.1848,1.9272,0.1337,0.1936,1.9642,0.1719,0.21,1.9831,0.059,0.1654,1.9166,0.0099,0.1679,1.88,-0.0211,0.1709,1.8264,-0.0262,0.1971,1.7938,-0.0655,0.1758,1.7905,0.0855,0.1698,1.9606,-0.038,0.1521,1.8458,-0.0479,0.1402,1.7994,-0.0485,0.1376,1.7964,-0.0593,0.1567,1.784,-0.0594,0.1569,1.7838,-0.0661,0.1681,1.761,-0.0662,0.1691,1.761,-0.0802,0.0602,1.833,-0.0898,0.084,1.7926,-0.0964,0.107,1.763,-0.0964,0.107,1.763,-0.0734,0.114,1.7882,-0.0734,0.114,1.7882,-0.0511,0.129,1.804,-0.0284,0.1335,1.8414,0.0578,0.0884,1.8428,0.0539,0.1123,1.9293,-0.0472,0.0916,1.8497,-0.0337,0.0612,1.9023,-0.0679,0.069,1.8618,-0.0675,0.0507,1.8457,-0.0425,0.0561,1.8626,0.0535,0.0742,1.9792,0.0702,0.0715,1.966,0.0594,0.0847,1.9692,0.0464,0.0709,1.9678,0.0386,0.0771,1.9617,0.0501,0.0966,1.9569,-0.0138,0.0637,1.9356,0.0208,0.0075,1.9769,0.0316,0.0731,1.9636,0.0188,0.0445,1.9549,0.0459,-0.0394,1.9797,0.0397,-0.0319,1.9826,0.0409,0.0153,1.9838,0.0397,0.0319,1.9826,0.0394,0.0539,1.9671,0.038,0.067,1.9651,0.0401,-0.0156,1.9855,0.0844,0.0154,1.979,0.1023,0.0223,1.9756,0.1228,0.0182,1.9885,0.1101,0.028,1.9724,0.0898,-0.0173,1.9742,0.0726,-0.0146,1.9794,0.1021,-0.0223,1.9758,0.1101,-0.028,1.9724,0.117,-0.0125,1.9855,0.1648,0,1.9562,0.151,0.0277,2.0053,0.122,0.0411,1.9744,0.0879,0.0304,1.9713,0.0709,0.0315,1.9792,0.0531,0.0434,1.9787,0.0879,-0.0304,1.9713,0.122,-0.0411,1.9744,0.151,-0.0277,2.0053,0.1752,-0.027,2.0154,0.1714,-0.0506,2.0132,0.2056,-0.048,2.0581,0.2079,-0.0062,2.0791,0.2345,0.03,2.1053,0.2267,0.0118,2.1095,0.2172,0.0334,2.0834,0.2056,0.048,2.0581,0.1752,0.027,2.0154,0.1714,0.0506,2.0132,0.2262,0.0492,2.0796,0.183,0.0792,2.0098,0.2386,0.1201,2.0298,0.2069,0.1153,2.0391,0.2314,0.1046,2.05,0.2115,0.1305,2.0276,0.1886,0.1055,2.0324,0.1871,0.1024,2.0137,0.1877,0.0875,2.0355,0.197,0.0742,2.0424,0.2187,0.0697,2.0549,0.236,0.1298,2.0266,0.2204,0.1375,2.0099,0.1866,0.1431,2.0239,0.187,0.1143,2,0.1797,0.1295,1.9913,0.1963,0.1415,1.9785,0.1662,0.1421,1.9867,0.148,0.1429,1.9678,0.1513,0.1632,1.9504,0.1229,0.1488,1.961,0.183,0.1811,1.9908,0.2411,0.1832,1.969,0.2342,0.1685,1.9849,0.2258,0.1586,2.0011,0.2192,0.156,2.0243,0.2298,0.1649,2.0133,0.2287,0.1933,1.9497,0.1232,0.1131,1.9502,0.1328,0.1136,1.9669,0.1266,0.087,1.9752,0.0864,0.0905,1.984,0.0888,0.1154,1.9455,0.0822,0.089,1.9697,0.0902,0.0859,1.999,0.0909,0.0772,1.9661,0.1062,0.0715,1.9757,0.1272,0.059,1.96,0.1554,0.0477,2.007,0.084,0.0602,1.9694,0.1531,0.0553,2.0036,0.1503,0.0715,1.9879,0.1632,0.0623,2.0077,0.0559,0.0647,1.9736,0.0459,0.0394,1.9797,0.1642,-0.243,1.941,0.1796,-0.2265,1.9482,0.2093,-0.2172,1.935,0.2287,-0.1933,1.9497,0.2485,-0.2264,1.9425,0.2207,-0.2414,1.9253,0.2234,-0.2612,1.9067,0.164,-0.2757,1.9158,0.185,-0.2893,1.8831,0.2334,-0.2735,1.8886,0.2406,-0.2949,1.8769,0.2421,-0.3161,1.8643,0.2053,-0.3311,1.8549,0.0773,-0.2138,1.9313,0.0782,-0.2495,1.9302,0.106,-0.277,1.8953,0.1478,-0.3213,1.8481,0.1341,-0.3483,1.8092,0.1101,-0.319,1.7938,0.0587,-0.2111,1.9071,0.0865,-0.3361,1.7482,-0.0072,-0.2378,1.8744,-0.0118,-0.2323,1.8497,-0.0307,-0.2526,1.8369,-0.4811,-0.0736,1.1305,-0.4414,-0.1832,1.0267,-0.4405,-0.2214,0.9934,-0.4408,-0.2551,0.8763,-0.3916,-0.2887,0.7359,-0.3916,-0.2887,0.7359,-0.2888,-0.2382,0.5547,-0.212,-0.1558,0.4406,-0.1888,0,0.4043,-0.212,0.1515,0.4403,-0.2889,0.2357,0.5548,-0.3916,0.2887,0.7359,-0.3916,0.2887,0.7359,-0.4811,0.0736,1.1305,-0.4421,0.1835,1.0273,-0.4405,0.2214,0.9934,-0.4408,0.2551,0.8763,-0.0635,0.3446,1.2038,-0.1499,0.3112,1.1566,-0.2516,0.3099,1.1104,-0.2666,0.2739,0.9699,-0.0247,0.1667,0.6448,-0.1816,0.2533,0.6567,-0.2676,0.293,0.8233,-0.2676,0.293,0.8233,0.0515,0.1324,0.6859,0.2329,0.3628,1.2009,0.3343,0.2524,1.1202,0.3701,0.226,1.0527,0.3521,0.2021,0.9922,0.3153,0.14,0.8362,0.3524,0.1534,0.876,0.3474,0.1734,0.9175,0.2627,0.1267,0.8066,0.2687,0.1157,0.7606,0.1625,0.1039,0.6899,0.2513,0.2799,1.6149,0.2186,0.2845,1.5791,0.3176,0.2877,1.6213,0.3955,0.29,1.7494,0.3891,0.2849,1.7033,0.3707,0.2925,1.6577,0.3767,0.2856,1.7888,-0.0247,-0.1688,0.6449,0.0515,-0.1324,0.6859,-0.1816,-0.2587,0.6567,-0.2676,-0.2942,0.8233,-0.2676,-0.2942,0.8233,-0.2516,-0.3099,1.1104,-0.2666,-0.2739,0.9699,-0.1499,-0.3112,1.1566,-0.0636,-0.344,1.2038,0.233,-0.3636,1.201,0.3701,-0.226,1.0527,0.3343,-0.2524,1.1202,0.3521,-0.2021,0.9922,0.3474,-0.1734,0.9175,0.3524,-0.1537,0.876,0.3153,-0.1409,0.8362,0.1625,-0.1041,0.6899,0.2687,-0.1171,0.7606,0.2627,-0.1274,0.8066,-0.4786,0,1.1653,-0.4571,-0.0497,1.1906,-0.4556,-0.0484,1.189,-0.4556,-0.0484,1.189,-0.4569,0.0496,1.1905,-0.4556,0.0484,1.189,-0.4556,0.0484,1.189,-0.1659,-0.1491,0.4724,-0.1191,-0.1907,0.6095,-0.2243,-0.2373,0.5905,-0.1245,-0.0004,0.4586,-0.2257,0.232,0.5906,-0.1626,0.1426,0.4745,-0.3611,-0.2846,0.7685,-0.3611,-0.2846,0.7685,-0.3279,-0.2847,0.797,-0.3279,-0.2847,0.797,-0.3611,0.2846,0.7685,-0.3611,0.2846,0.7685,-0.3279,0.2844,0.797,-0.3279,0.2844,0.797,-0.0524,-0.1063,0.5614,0.0825,-0.06,0.6489,0.0717,-0,0.6094,-0.1191,0.1859,0.6092,0.0214,0.0828,0.6107,-0.0787,0.1152,0.5474,-0.0364,-0,0.5088,0.4373,0,0.8999,0.4307,-0.0575,0.8988,0.407,-0.0033,0.8332,0.3945,0,0.7776,0.3762,-0.0862,0.8155,0.3169,0.0112,0.7416,0.3241,-0.0314,0.7547,0.2661,0,0.6883,0.2751,-0.029,0.6872,0.2217,-0.039,0.6563,0.2155,0,0.6418,0.0935,0.0593,0.6523,0.2217,0.0386,0.6563,0.4307,0.0575,0.8988,0.383,0.1038,0.8801,0.3761,0.0856,0.8156,0.2751,0.0286,0.6872,0.3962,0.147,0.9752,0.4019,0.1265,0.9161,0.3794,0.1388,0.9154,0.3741,0.1489,0.8805,0.402,0.1965,0.9432,0.391,0.1982,1.0132,0.3971,0.1609,1.049,0.4402,0.0723,1.0567,0.4405,0,0.9957,0.3794,0.1634,0.9745,0.4016,0.1659,1.0995,0.4622,0,1.0512,0.3782,0.1587,1.1387,0.4487,0,1.0996,0.3858,0.1621,1.1854,0.4545,0,1.1374,0.3834,0.135,1.2061,0.4419,0,1.1699,0.4177,0.0928,1.2144,0.463,0,1.2269,0.4253,0.089,1.3557,0.4366,0,1.4094,0.3782,-0.1587,1.1387,0.3858,-0.1621,1.1854,0.3834,-0.135,1.2061,0.4177,-0.0928,1.2144,0.4253,-0.089,1.3557,0.4163,-0.1362,1.39,0.4443,-0.0732,1.4377,0.445,0,1.4572,0.5129,-0.0664,1.4775,0.4955,0,1.5111,0.5537,-0.0664,1.6048,0.4163,0.1362,1.39,0.4443,0.0732,1.4377,0.5129,0.0664,1.4775,0.5538,0.0664,1.6053,0.535,0,1.6255,0.4911,-0.0943,1.7876,0.5268,-0.0565,1.7266,0.5094,-0.0486,1.7635,0.5036,-0.1047,1.7459,0.5489,-0.0707,1.6883,0.5274,-0.142,1.7208,0.5502,-0.1306,1.6302,0.5043,-0.1514,1.4805,0.4505,-0.1506,1.4217,0.3897,-0.1422,1.359,0.3645,-0.1784,1.3233,0.5323,0,1.6652,0.5669,-0.0508,1.7161,0.4772,-0.1352,1.8121,0.4812,-0.1483,1.7721,0.4882,-0.2253,1.6789,0.4812,-0.2394,1.5975,0.4709,-0.2197,1.5019,0.4111,-0.2162,1.4397,0.3719,-0.1969,1.41,0.4815,-0.2133,1.7515,0.4262,-0.2621,1.5342,0.3309,-0.2439,1.4664,0.3232,-0.2549,1.3999,0.2997,-0.253,1.3686,0.3164,-0.2456,1.3182,0.2585,-0.2322,1.3168,0.4081,-0.279,1.6477,0.3594,-0.2892,1.5936,0.3149,-0.2624,1.5378,0.2533,-0.2766,1.4785,0.2662,-0.2969,1.3507,0.2276,-0.2769,1.3417,0.2699,-0.2787,1.2763,0.2246,-0.3276,1.2938,0.2526,-0.2905,1.2273,0.2169,-0.3373,1.2482,0.3075,-0.2285,1.2374,0.3393,-0.2549,1.1868,0.1511,-0.3796,1.2582,0.1388,-0.375,1.225,0.0531,-0.3791,1.2588,0.0531,-0.3791,1.2588,0.0403,-0.3674,1.2124,0.0403,-0.3674,1.2124,0.2524,-0.2799,1.6149,0.319,-0.2877,1.6213,0.2231,-0.2679,1.5602,0.2311,-0.3123,1.4458,0.2151,-0.2997,1.4131,0.2067,-0.3248,1.3808,0.1931,-0.3305,1.351,0.2197,-0.2845,1.5791,0.1656,-0.2873,1.5571,0.1656,-0.2873,1.5571,0.1697,-0.2856,1.5279,0.1697,-0.2856,1.5279,0.1585,-0.2976,1.5031,0.1585,-0.2976,1.5031,0.1458,-0.3249,1.463,0.1458,-0.3249,1.463,0.14,-0.3141,1.4412,0.14,-0.3141,1.4412,0.1286,-0.3197,1.4032,0.1286,-0.3197,1.4032,0.1138,-0.3538,1.3646,0.1138,-0.3538,1.3646,0.0892,-0.3674,1.3134,0.0892,-0.3674,1.3134,0.1641,-0.2996,1.5674,0.1641,-0.2996,1.5674,-0.3828,0.2519,0.9375,-0.4014,0.2436,1.0288,-0.4336,0.1384,1.1326,-0.3942,0.0752,1.2166,-0.3942,0.0752,1.2166,-0.3699,0.1554,1.1899,-0.3332,0.1791,1.2519,-0.2844,0.2343,1.2134,-0.2761,0.173,1.3158,-0.2198,0.214,1.2884,-0.3413,0.1251,1.2491,-0.3413,0.1251,1.2491,-0.2933,0.1233,1.3052,-0.2933,0.1233,1.3052,-0.3574,0.2656,1.0588,-0.3298,0.2224,1.1575,-0.2125,0.2579,1.1849,-0.1864,0.2479,1.2792,-0.1595,0.1981,1.366,-0.1373,0.23,1.3493,-0.1233,0.2003,1.4352,-0.0895,0.2387,1.4048,-0.104,0.238,1.4927,-0.0745,0.263,1.4799,0.1138,0.3585,1.3646,0.1138,0.3585,1.3646,0.0573,0.3222,1.421,0.1286,0.3232,1.4032,0.1286,0.3232,1.4032,0.0389,0.3479,1.3754,-0.0318,0.2994,1.4961,-0.0168,0.3111,1.384,-0.0776,0.2858,1.3983,-0.1265,0.2859,1.3439,-0.1092,0.2707,1.2594,-0.1523,0.29,1.1964,-0.2905,0.1316,1.3282,-0.2905,0.1316,1.3282,-0.2905,0.1316,1.3282,-0.2599,0.1409,1.3369,-0.2599,0.1409,1.3369,-0.2366,0.142,1.3609,-0.2366,0.142,1.3609,-0.229,0.1389,1.4136,-0.2246,0.1391,1.4114,-0.2246,0.1391,1.4114,-0.2361,0.1344,1.3791,-0.2361,0.1344,1.3791,-0.2476,0.1167,1.3854,-0.2476,0.1167,1.3854,-0.2182,0.1077,1.4173,-0.2801,0.0945,1.3694,-0.2687,0.1039,1.3765,-0.2327,0.0882,1.4033,-0.2551,0.0846,1.4567,-0.2183,0.0867,1.4809,-0.1803,0.1291,1.4803,-0.1803,0.1291,1.4803,-0.1803,0.1291,1.4803,-0.1803,0.1291,1.4803,-0.2203,0.135,1.4342,-0.2254,0,1.3331,-0.3058,0.032,1.369,-0.3058,0.032,1.369,-0.3121,0,1.3595,-0.263,0.0555,1.4252,-0.2555,0.0376,1.4242,-0.2555,0.0376,1.4242,-0.2555,0.0376,1.4242,-0.2635,0.0569,1.4246,-0.2761,0.0495,1.3977,-0.248,0.0704,1.412,-0.2753,0.0499,1.4,-0.2724,0.0647,1.3949,-0.2734,0.0801,1.3811,-0.2734,0.0801,1.3811,-0.2514,0.0803,1.3855,-0.2801,0.0946,1.3701,-0.2801,0.0946,1.3701,-0.2801,0.0946,1.3701,-0.2467,0.0688,1.4093,-0.2551,0.0849,1.4577,-0.2475,0.0797,1.4864,-0.2475,0.0797,1.4864,-0.238,0.0546,1.4911,-0.238,0.0546,1.4911,-0.2403,0.041,1.5198,-0.2359,0.0279,1.5344,-0.2236,0,1.5211,-0.2479,-0.0215,1.512,-0.2437,0.0153,1.4922,-0.2537,0,1.4788,-0.2609,0.025,1.466,-0.2573,0.0261,1.4673,-0.2597,0.0344,1.478,-0.2427,-0.0231,1.4943,-0.2609,-0.025,1.466,-0.2573,-0.0261,1.4673,-0.2597,-0.0344,1.478,-0.2359,-0.0279,1.5344,-0.2314,-0.0536,1.525,-0.2113,-0.0714,1.5384,-0.2113,-0.0714,1.5384,-0.2113,-0.0714,1.5384,-0.1855,-0.0997,1.4975,-0.238,-0.0546,1.4911,-0.238,-0.0546,1.4911,-0.2183,-0.0867,1.4809,-0.0808,-0.175,1.7283,-0.0808,-0.175,1.7283,-0.1203,-0.1788,1.693,-0.1006,-0.1614,1.6876,-0.1302,-0.175,1.6464,-0.1429,-0.1691,1.6416,-0.1364,-0.1444,1.5976,-0.1645,-0.13,1.5966,-0.1645,-0.13,1.5966,-0.1734,-0.0977,1.5996,-0.1734,-0.0977,1.5996,-0.1828,-0.0847,1.6013,-0.1983,-0.0989,1.5632,-0.1983,-0.0989,1.5632,-0.1927,-0.0832,1.5691,-0.1927,-0.0832,1.5691,-0.186,-0.1086,1.5207,-0.186,-0.1086,1.5207,-0.186,-0.1086,1.5207,-0.186,-0.1086,1.5207,-0.133,-0.1674,1.5934,-0.1678,-0.1514,1.5855,-0.1678,-0.1514,1.5855,-0.1672,-0.1486,1.5499,-0.1672,-0.1486,1.5499,-0.1672,-0.1486,1.5499,-0.1486,-0.2114,1.45,-0.1883,-0.1724,1.4446,-0.1883,-0.1724,1.4446,-0.1925,-0.1668,1.3943,-0.1925,-0.1668,1.3943,-0.167,-0.1732,1.5109,-0.1744,-0.1707,1.4795,-0.1744,-0.1707,1.4795,-0.1087,-0.2014,1.5129,-0.1684,-0.177,1.5118,-0.168,-0.1707,1.5388,-0.168,-0.1707,1.5388,-0.1322,-0.1789,1.5431,-0.1383,-0.1875,1.5818,-0.1178,-0.1902,1.6204,-0.1282,-0.1863,1.6649,-0.141,-0.2281,1.5493,-0.1144,-0.2262,1.5554,-0.1595,-0.1981,1.366,-0.1233,-0.2003,1.4352,-0.104,-0.238,1.4927,-0.1373,-0.23,1.3493,-0.1864,-0.2479,1.2792,-0.2198,-0.214,1.2884,-0.2761,-0.173,1.3158,-0.0895,-0.2387,1.4048,-0.0738,-0.2641,1.4791,-0.0776,-0.2856,1.3983,-0.1265,-0.2859,1.3439,-0.0299,-0.2946,1.3166,-0.0168,-0.3082,1.384,0.0125,-0.3498,1.3216,-0.0305,-0.3749,1.2756,-0.0769,-0.3196,1.2747,-0.1092,-0.2707,1.2594,-0.2844,-0.2343,1.2134,-0.3332,-0.1791,1.2519,-0.2125,-0.2579,1.1849,-0.1523,-0.29,1.1964,0.0389,-0.342,1.3754,0.0257,-0.3152,1.4364,-0.3699,-0.1554,1.1899,-0.3298,-0.2224,1.1575,-0.377,-0.2227,1.0888,-0.3571,-0.2543,0.9425,-0.3949,-0.2464,1.0355,-0.4356,-0.1393,1.1299,-0.3942,-0.0752,1.2166,-0.3942,-0.0752,1.2166,-0.3413,-0.1251,1.2491,-0.3413,-0.1251,1.2491,-0.2933,-0.1233,1.3052,-0.2933,-0.1233,1.3052,-0.2551,-0.0846,1.4567,-0.2182,-0.1077,1.4173,-0.2327,-0.0882,1.4033,-0.2801,-0.0945,1.3694,-0.2687,-0.1039,1.3765,-0.2476,-0.1167,1.3854,-0.2476,-0.1167,1.3854,-0.229,-0.1389,1.4136,-0.2246,-0.1391,1.4114,-0.2246,-0.1391,1.4114,-0.2361,-0.1344,1.3791,-0.2361,-0.1344,1.3791,-0.2366,-0.142,1.3609,-0.2366,-0.142,1.3609,-0.2599,-0.1409,1.3369,-0.2599,-0.1409,1.3369,-0.2905,-0.1316,1.3282,-0.2905,-0.1316,1.3282,-0.2905,-0.1316,1.3282,-0.3154,-0.1134,1.3303,-0.3154,-0.1134,1.3303,-0.3279,-0.1075,1.3237,-0.3279,-0.1075,1.3237,-0.2203,-0.135,1.4342,-0.1803,-0.1291,1.4803,-0.1803,-0.1291,1.4803,-0.1803,-0.1291,1.4803,-0.1803,-0.1291,1.4803,-0.2801,-0.0946,1.3701,-0.2801,-0.0946,1.3701,-0.2801,-0.0946,1.3701,-0.3276,-0.0786,1.3327,-0.326,-0.0558,1.3344,-0.3112,-0.0565,1.3633,-0.3112,-0.0565,1.3633,-0.3112,-0.0565,1.3633,-0.3286,-0.0511,1.3388,-0.3058,-0.032,1.369,-0.3058,-0.032,1.369,-0.3264,-0.0239,1.3483,-0.3268,-0.0258,1.3481,-0.3263,0.0239,1.3482,-0.3268,0.0258,1.3481,-0.3286,0.0511,1.3388,-0.326,0.0558,1.3344,-0.3112,0.0565,1.3633,-0.3112,0.0565,1.3633,-0.3112,0.0565,1.3633,-0.3276,0.0786,1.3327,-0.3279,0.1075,1.3237,-0.3279,0.1075,1.3237,-0.3154,0.1134,1.3303,-0.3154,0.1134,1.3303,-0.263,-0.0555,1.4252,-0.2761,-0.0495,1.3977,-0.2753,-0.0499,1.4,-0.2475,-0.0797,1.4864,-0.2475,-0.0797,1.4864,-0.2551,-0.0849,1.4577,-0.248,-0.0704,1.412,-0.2467,-0.0688,1.4093,-0.2514,-0.0803,1.3855,-0.2734,-0.0801,1.3811,-0.2734,-0.0801,1.3811,-0.2724,-0.0647,1.3949,-0.2635,-0.0569,1.4246,-0.2555,-0.0376,1.4242,-0.2555,-0.0376,1.4242,-0.2555,-0.0376,1.4242,0.0403,0.3648,1.2124,0.0403,0.3648,1.2124,0.1388,0.3777,1.225,0.3503,0.1267,0.8463,0.3183,0.0847,0.7921,0.2899,0.0799,0.7306,0.3741,-0.1492,0.8805,0.3503,-0.1275,0.8463,0.3766,-0.135,0.9069,0.402,-0.1968,0.9438,0.3908,-0.198,1.0133,0.4019,-0.1265,0.9161,0.2899,-0.0814,0.7306,0.3183,-0.0859,0.7921,0.3962,-0.147,0.9752,0.4402,-0.0723,1.0567,0.4016,-0.1659,1.0995,0.3971,-0.1609,1.049,0.3776,-0.1639,0.9748,-0.3448,-0.1481,1.3715,-0.3448,-0.1481,1.3715,-0.3391,-0.1535,1.396,-0.3253,-0.1341,1.4011,-0.3403,-0.1369,1.351,-0.3377,-0.1373,1.3474,-0.3538,-0.0899,1.4328,-0.3546,-0.0763,1.4019,-0.3548,-0.0758,1.4017,-0.4338,-0.0268,1.2049,-0.3468,0,1.2209,-0.4338,0.0268,1.2049,-0.4095,0.0374,1.2632,-0.3721,0.0369,1.2904,-0.4095,-0.0374,1.2632,-0.4351,-0.0882,1.3093,-0.3808,-0.0727,1.3108,-0.3721,-0.0369,1.2904,-0.3475,-0.0363,1.3258,-0.4427,-0.0636,1.2359,-0.4427,-0.0636,1.2359,-0.4427,0.0636,1.2359,-0.4427,0.0636,1.2359,-0.4565,0.069,1.2745,-0.4766,0.0748,1.2465,-0.4766,0.0748,1.2465,-0.4811,0.0998,1.2843,-0.4565,-0.069,1.2745,-0.4766,-0.0748,1.2465,-0.4766,-0.0748,1.2465,-0.4811,-0.0998,1.2843,-0.3398,0.0062,1.3361,-0.3747,-0.0903,1.2757,-0.4226,-0.0883,1.2512,-0.3483,0.0368,1.3246,-0.3808,0.0727,1.3108,-0.4226,0.0883,1.2512,-0.4351,0.0882,1.3093,-0.3747,0.0903,1.2757,-0.2234,-0.1601,1.5176,-0.2238,-0.16,1.5174,-0.2285,-0.1635,1.5345,-0.2304,-0.1696,1.5388,-0.2646,-0.0376,1.4319,-0.2646,-0.0376,1.4319,-0.3054,-0.0614,1.4627,-0.3038,-0.061,1.4635,-0.3306,-0.0695,1.4647,-0.2756,-0.0428,1.4244,-0.275,-0.0425,1.4247,-0.299,-0.0813,1.4744,-0.3183,-0.0866,1.5042,-0.3307,-0.0779,1.4936,-0.2969,-0.079,1.5189,-0.3305,-0.0695,1.4649,-0.2238,0.16,1.5174,-0.2234,0.1601,1.5176,-0.2285,0.1635,1.5345,-0.2304,0.1696,1.5388,-0.275,0.0425,1.4247,-0.2756,0.0428,1.4244,-0.3038,0.061,1.4635,-0.3054,0.0614,1.4627,-0.2646,0.0376,1.4319,-0.2646,0.0376,1.4319,-0.3306,0.0695,1.4647,-0.3305,0.0695,1.4649,-0.3183,0.0866,1.5042,-0.3307,0.0779,1.4936,-0.2969,0.079,1.5189,-0.299,0.0813,1.4744,-0.2528,-0.1461,1.571,-0.2524,-0.1461,1.5723,-0.2472,-0.1485,1.5559,-0.2469,-0.1488,1.5551,-0.2677,-0.1509,1.5844,-0.2677,-0.151,1.5847,-0.2276,-0.1301,1.6181,-0.2721,-0.1526,1.5991,-0.2601,-0.0759,1.6279,-0.251,-0.0768,1.5903,-0.251,-0.0768,1.5903,-0.2543,-0.0757,1.6089,-0.2529,-0.0774,1.6088,-0.2436,-0.1698,1.4307,-0.2451,-0.1824,1.439,-0.2268,-0.1581,1.4211,-0.2268,-0.1581,1.4211,-0.2278,-0.164,1.4469,-0.2163,-0.1773,1.4209,-0.212,-0.1727,1.4484,-0.2159,-0.1646,1.4689,-0.251,0.0768,1.5903,-0.251,0.0768,1.5903,-0.2529,0.0774,1.6088,-0.2543,0.0757,1.6089,-0.2601,0.0759,1.6279,-0.2159,0.1646,1.4689,-0.2268,0.1581,1.4211,-0.2268,0.1581,1.4211,-0.2278,0.164,1.4469,-0.2436,0.1698,1.4307,-0.2451,0.1824,1.439,-0.2163,0.1773,1.4209,-0.212,0.1727,1.4484,0.0161,-0.2705,1.7074,0.023,-0.2681,1.6512,-0.0187,-0.2324,1.6506,-0.0438,-0.251,1.5856,-0.0307,-0.3005,1.4949,0.0684,-0.3173,1.7529,0.038,-0.3013,1.6058,-0.0161,-0.2857,1.5705,0.0234,-0.315,1.5435,0.0656,-0.3224,1.5027,0.0825,-0.3032,1.5359,0.0621,-0.309,1.6233,0.1082,-0.3075,1.5742,0.0939,-0.3487,1.7221,0.085,-0.333,1.6236,0.1237,-0.322,1.579,-0.2103,-0.0805,1.7494,-0.2099,-0.0699,1.7364,-0.1958,-0.0627,1.7061,-0.1953,-0.062,1.7074,-0.1826,-0.0709,1.753,-0.1466,-0.0466,1.736,-0.2198,-0.0773,1.7518,-0.2103,0.0805,1.7494,-0.1958,0.0627,1.7061,-0.2099,0.0699,1.7364,-0.1953,0.062,1.7074,-0.1826,0.0709,1.753,-0.1466,0.0466,1.736,-0.2198,0.0773,1.7518,-0.1313,-0.1462,1.7785,-0.132,-0.1427,1.7767,-0.1384,-0.145,1.7902,-0.1143,-0.1341,1.7858,-0.1166,-0.1365,1.7593,-0.1284,-0.1522,1.8079,-0.1485,-0.1553,1.7975,-0.0919,-0.1334,1.7136,-0.0919,-0.1334,1.7136,-0.1053,-0.1549,1.7774,-0.0662,-0.1691,1.761,-0.0594,-0.1569,1.7838,-0.0593,-0.1567,1.784,-0.0661,-0.1681,1.761,-0.0609,-0.1781,1.7469,-0.0609,-0.1781,1.7469,-0.0963,-0.1564,1.7199,-0.0963,-0.1564,1.7199,-0.1053,0.1549,1.7774,-0.132,0.1427,1.7768,-0.1485,0.1553,1.7975,-0.1284,0.1522,1.8079,-0.1143,0.1341,1.7858,-0.1166,0.1365,1.7593,-0.1313,0.1462,1.7785,-0.1384,0.145,1.7902,0.2343,0.265,1.5655,0.3581,0.2892,1.5937,0.3161,0.2607,1.5255,0.4077,0.279,1.6478,0.4347,0.2619,1.6926,0.2302,0.2774,1.5041,0.2922,0.2667,1.4254,0.2302,0.312,1.4458,0.3002,0.2522,1.3682,0.2149,0.2996,1.4131,0.2662,0.2958,1.3507,0.2065,0.3253,1.3808,0.1931,0.3319,1.351,0.2276,0.2763,1.3417,0.2582,0.232,1.3171,0.3164,0.2455,1.3182,0.3267,0.254,1.3946,0.3307,0.244,1.4664,0.4259,0.2621,1.5342,0.4812,0.2394,1.5975,0.4882,0.2253,1.6789,0.4709,0.2197,1.5019,0.4111,0.2162,1.4397,0.3718,0.1969,1.41,0.3642,0.1789,1.3235,0.3075,0.2284,1.2374,0.2699,0.2775,1.2763,0.3897,0.1422,1.359,0.4505,0.1506,1.4217,0.5043,0.1514,1.4805,0.5502,0.1305,1.6301,0.5294,0.1385,1.719,0.4815,0.2133,1.7515,0.4472,0.2422,1.7518,0.4168,0.2655,1.7521,0.5489,0.0707,1.6813,0.4812,0.1483,1.7721,0.4493,0.1947,1.803,0.421,0.231,1.8013,0.3997,0.2606,1.795,0.5647,0.0494,1.7087,0.562,0.0164,1.6966,0.5036,0.1047,1.7459,0.5303,0.0648,1.7261,0.532,0,1.6988,0.5615,0.001,1.6958,0.5094,0.0538,1.7635,0.5125,0,1.7479,0.4997,-0.0434,1.8189,0.4997,0.0434,1.8189,0.4772,0.1352,1.8121,0.4911,0.0943,1.7876,-0.0654,-0.176,1.7906,-0.0497,-0.1967,1.7576,-0.0809,-0.199,1.7658,-0.1206,-0.1506,1.6961,0.3767,-0.2856,1.7888,0.3955,-0.29,1.7494,0.3916,-0.2867,1.7064,0.3716,-0.2925,1.6577,0.3997,-0.2606,1.795,0.421,-0.231,1.8013,0.4493,-0.1947,1.803,0.4472,-0.2422,1.7518,0.4168,-0.2655,1.7521,-0.2524,0.1461,1.5723,-0.2528,0.1461,1.571,-0.2677,0.151,1.5847,-0.2677,0.1509,1.5844,-0.2469,0.1488,1.5551,-0.2472,0.1485,1.5559,-0.2721,0.1526,1.5991,-0.2276,0.1301,1.6181,0.2093,0.2172,1.935,0.1796,0.2265,1.9482,0.2485,0.2264,1.9425,0.1531,-0.0553,2.0036,0.1554,-0.0477,2.007,0.1632,-0.0623,2.0077,0.183,-0.0792,2.0098,0.1503,-0.0715,1.9879,0.197,-0.0742,2.0424,0.1877,-0.0875,2.0355,0.2187,-0.0697,2.0549,0.1272,-0.059,1.96,0.2399,-0.0614,2.0715,-0.3377,0.1373,1.3474,-0.3403,0.1369,1.351,-0.3253,0.1341,1.4011,-0.3391,0.1535,1.396,-0.3448,0.1481,1.3715,-0.3448,0.1481,1.3715,-0.3538,0.0899,1.4328,-0.3548,0.0758,1.4017,-0.3546,0.0763,1.4019,-0.0305,0.3786,1.2756,0.0531,0.3851,1.2588,0.0531,0.3851,1.2588,0.0125,0.356,1.3216,0.0892,0.3742,1.3134,0.0892,0.3742,1.3134,-0.0299,0.2976,1.3166,-0.0769,0.3206,1.2747,0.3393,0.2549,1.1868,0.2526,0.2894,1.2273,0.2169,0.3368,1.2482,0.151,0.383,1.2585,0.2246,0.3272,1.2938,0.1912,-0.344,0.1927,0.1753,-0.3856,0.2014,0.3331,-0.3523,0.154,0.2625,-0.3151,0.1292,0.3659,-0.3224,0.114,0.357,-0.4062,0.1551,0.443,-0.3458,0.1368,0.2606,-0.4253,0.1475,0.1841,-0.4133,0.1617,0.1375,-0.4187,0.2316,0.1486,-0.4498,0.2438,0.1457,-0.4475,0.2888,0.1115,-0.4864,0.2958,0.2008,-0.4532,0.353,0.1461,-0.5092,0.3816,0.2506,-0.4311,0.064,0.2494,-0.4354,0.0665,0.3554,-0.4456,0.0657,0.3542,-0.4437,0.0658,0.339,-0.4381,0.1285,0.4126,-0.4423,0.0675,0.4126,-0.4423,0.0675,0.4384,-0.4415,0.1257,0.4358,-0.4212,0.0842,0.4358,-0.4212,0.0842,0.4395,-0.4231,0.0636,0.4395,-0.4231,0.0636,0.4395,-0.4231,0.0636,0.4483,-0.4095,0.1072,0.4483,-0.4095,0.1072,0.4483,-0.3598,0.1026,0.4516,-0.3722,0.1133,0.449,-0.356,0.1008,0.4507,-0.3479,0.0728,0.4511,-0.3469,0.0741,0.4507,-0.3479,0.0728,0.4308,-0.3286,0.0751,0.4308,-0.3286,0.0751,0.3614,-0.3097,0.0646,0.3614,-0.3097,0.0646,0.3212,-0.32,0.0615,0.2695,-0.3199,0.0621,0.2661,-0.3193,0.0624,0.2076,-0.2984,0.0724,0.2076,-0.2984,0.0724,0.137,-0.2919,0.0775,0.137,-0.2919,0.0775,0.2276,-0.5619,0.5142,0.1688,-0.5621,0.4726,0.2166,-0.5231,0.4108,0.1379,-0.3949,0.282,0.1439,-0.3458,0.2305,0.1255,-0.2848,0.1321,0.1631,-0.2585,0.0636,0.1606,-0.2523,0.0633,0.1585,-0.2424,0.0869,0.1444,-0.2173,0.1344,0.1574,-0.2464,0.082,0.1017,-0.5819,0.4531,0.0691,-0.5784,0.5698,0.0361,-0.5818,0.458,-0.0149,-0.5681,0.5184,-0.059,-0.5095,0.5689,0.0079,-0.5705,0.6598,-0.1025,-0.4987,0.652,-0.1493,-0.4474,0.6454,-0.1623,-0.3625,0.6393,-0.2041,-0.321,0.7208,-0.1309,-0.2914,0.6133,-0.1486,-0.2707,0.6465,-0.088,-0.5331,0.7733,-0.1699,-0.4514,0.8398,-0.0182,-0.1666,0.649,0.0688,-0.1504,0.6477,0.0588,-0.1389,0.6676,0.0515,-0.1324,0.6859,0.0763,-0.1602,0.6407,-0.1816,-0.2587,0.6567,-0.2676,-0.2942,0.8233,-0.2057,-0.3028,0.7845,-0.2196,-0.3679,0.8237,-0.0272,-0.5326,0.8167,0.0947,-0.5754,0.6738,-0.2215,-0.3197,0.8963,-0.0989,-0.4872,0.8901,-0.2012,-0.3517,1.0207,-0.2516,-0.3099,1.1104,-0.2666,-0.2739,0.9699,0.073,-0.5968,0.775,0.2279,-0.6109,0.6655,0.2781,-0.5874,0.531,0.3296,-0.5581,0.4732,0.3913,-0.529,0.4761,0.4062,-0.5073,0.5394,0.4313,-0.4427,0.479,0.4451,-0.31,0.5798,0.47,-0.401,0.596,0.4237,-0.3335,0.5189,0.4545,-0.4863,0.6399,0.2912,-0.5911,0.6151,0.1638,-0.5996,0.8373,0.0576,-0.5643,0.9285,-0.0328,-0.5293,0.9421,-0.1499,-0.3112,1.1566,0.3172,-0.562,0.7659,-0.0615,-0.3438,1.2042,-0.0602,-0.4313,1.1248,0.0462,-0.5019,1.0622,0.2049,-0.5324,0.9203,0.4082,-0.5281,0.7651,0.4574,-0.431,0.7721,0.4595,-0.3484,0.6416,0.4784,-0.323,0.771,0.0869,-0.4585,1.0914,0.0819,-0.4319,1.1413,0.1527,-0.5034,1.0481,0.1758,-0.4667,1.0946,0.2205,-0.4649,1.0604,0.3217,-0.5046,0.9718,0.329,-0.5467,0.8843,0.3973,-0.4811,0.9068,0.4282,-0.3543,0.9047,0.3001,-0.43,1.037,0.2004,-0.4181,1.1394,0.1875,-0.4687,1.1151,0.224,-0.3663,1.2027,0.2141,-0.4567,1.1028,0.3163,-0.3474,1.0851,0.3697,-0.2257,1.0517,0.3343,-0.2524,1.1202,0.4274,-0.2387,0.9033,0.3521,-0.2021,0.9922,0.3474,-0.1734,0.9175,0.4808,-0.2869,0.7346,0.4352,-0.217,0.8436,0.3979,-0.1851,0.8746,0.3524,-0.1537,0.876,0.4514,-0.2614,0.6754,0.4247,-0.2011,0.7605,0.3675,-0.1645,0.7636,0.3153,-0.1409,0.8362,0.3606,-0.1433,0.7945,0.3681,-0.1487,0.7098,0.3878,-0.1941,0.6571,0.3783,-0.241,0.5865,0.3561,-0.2837,0.5019,0.3134,-0.193,0.5926,0.276,-0.1305,0.7037,0.2224,-0.1653,0.5812,0.2656,-0.1723,0.557,0.2553,-0.1855,0.5245,0.3167,-0.2228,0.516,0.171,-0.2377,0.4765,0.1819,-0.1708,0.5336,0.1745,-0.1288,0.6464,0.1663,-0.1422,0.7058,0.0898,-0.2009,0.5513,0.0892,-0.2111,0.5354,0.0931,-0.2588,0.5234,0.0935,-0.265,0.5213,0.082,-0.1666,0.6021,0.0868,-0.1776,0.5848,0.1625,-0.1041,0.6899,0.2687,-0.1171,0.7606,0.2627,-0.1274,0.8066,0.3745,-0.3394,0.4769,0.1838,-0.265,0.43,0.0491,-0.2797,0.4429,0.0428,-0.2776,0.434,0.2529,-0.3114,0.4,0.1634,-0.3054,0.3747,0.0772,-0.2824,0.3627,-0.005,-0.292,0.3346,0.015,-0.2753,0.3838,-0.0054,-0.2998,0.3343,0.0676,-0.3307,0.3036,0.0336,-0.2921,0.288,-0.0268,-0.2886,0.2816,-0.0268,-0.2886,0.2816,0.0205,-0.2591,0.2168,-0.0387,-0.26,0.2312,-0.0387,-0.26,0.2312,-0.0385,-0.2377,0.1844,-0.0385,-0.2377,0.1844,0.3579,-0.4912,0.4195,0.2484,-0.3572,0.3802,0.13,-0.3453,0.3112,0.0865,-0.3128,0.2491,-0.0144,-0.224,0.1424,-0.0144,-0.224,0.1424,0.0551,-0.2194,0.1606,0.0334,-0.2069,0.0822,0.0334,-0.2069,0.0822,0.0334,-0.2069,0.0822,0.3235,-0.4706,0.4348,0.1453,-0.2196,0.1055,0.1438,-0.219,0.1039,0.1278,-0.2061,0.0924,0.1277,-0.2072,0.0916,0.1188,-0.1824,0.1114,0.1111,-0.1991,0.0605,0.1111,-0.1991,0.0605,0.1129,-0.1975,0.0596,0.0967,-0.1787,0.0672,0.0965,-0.2414,0.1554,0.1013,-0.3067,0.1954,0.1022,-0.3581,0.26,0.186,-0.3805,0.325,0.2878,-0.4512,0.3857,0.2861,-0.5472,0.4792,0.1921,-0.6001,0.1584,0.0909,-0.6047,0.1639,0.1967,-0.5714,0.1295,0.1325,-0.5638,0.1983,0.254,-0.5833,0.1041,0.2778,-0.6308,0.1458,0.3152,-0.6361,0.1147,0.2304,-0.6839,0.1302,0.2832,-0.684,0.0889,0.1659,-0.696,0.0906,0.2443,-0.7095,0.0442,0.2462,-0.7082,0.0441,0.1836,-0.7068,0.0435,0.1804,-0.7082,0.0436,0.1062,-0.6665,0.0578,0.0936,-0.6597,0.0586,0.0765,-0.6311,0.1181,0.2807,-0.6835,0.0933,0.2688,-0.6898,0.0582,0.2703,-0.6879,0.0621,0.2668,-0.6895,0.0436,0.2668,-0.6895,0.0436,0.1584,-0.5321,0.1723,0.2097,-0.5544,0.0669,0.2083,-0.558,0.0685,0.222,-0.5669,0.0756,0.222,-0.5669,0.0756,0.2495,-0.5712,0.0698,0.2556,-0.5779,0.0658,0.2964,-0.617,0.0527,0.2961,-0.6173,0.0514,0.2982,-0.6159,0.0512,0.3037,-0.6313,0.0761,0.3024,-0.6323,0.0746,0.3089,-0.656,0.098,0.3069,-0.6562,0.0949,0.2156,-0.5541,0.0616,0.2156,-0.5541,0.0616,0.2387,-0.5434,0.1322,0.2367,-0.5576,0.0627,0.2367,-0.5576,0.0627,0.2627,-0.5634,0.0563,0.2627,-0.5634,0.0563,0.0745,-0.5428,0.2463,0.2429,-0.5267,0.1515,0.347,-0.5543,0.1245,0.3291,-0.5846,0.0579,0.3089,-0.5805,0.0541,0.1491,-0.491,0.2364,0.0902,-0.5047,0.2681,0.2114,-0.463,0.177,0.277,-0.4849,0.1447,0.3592,-0.5001,0.1277,0.3265,-0.5771,0.1002,0.0696,-0.5129,0.3079,0.2614,-0.4593,0.1252,0.3488,-0.475,0.1112,0.3556,-0.5607,0.0814,0.356,-0.5605,0.0823,0.3541,-0.567,0.0634,0.3541,-0.567,0.0634,0.3686,-0.5484,0.0991,0.3669,-0.5479,0.0953,0.3692,-0.5009,0.0822,0.3729,-0.5189,0.0957,0.3685,-0.5004,0.0819,0.3687,-0.4925,0.0486,0.3687,-0.4925,0.0486,0.3687,-0.4925,0.0486,0.3544,-0.4775,0.044,0.3544,-0.4775,0.044,0.3229,-0.4655,0.066,0.3241,-0.4628,0.0646,0.2726,-0.4521,0.0643,0.0518,-0.5515,0.3829,-0.0138,-0.2248,0.5962,-0.0797,-0.3315,0.5873,-0.1034,-0.4436,0.6041,-0.1013,-0.4257,0.564,-0.1233,-0.4787,0.5213,-0.0729,-0.5365,0.4125,0.0008,-0.552,0.3019,-0.0096,-0.2505,0.5519,-0.0723,-0.3488,0.5456,-0.1556,-0.4622,0.417,0.0142,-0.2845,0.5613,-0.0995,-0.5421,0.2893,0.0466,-0.5719,0.221,0.0066,-0.2974,0.524,-0.1513,-0.3955,0.4073,-0.0334,-0.583,0.2379,-0.2143,-0.4755,0.3631,-0.1521,-0.5319,0.2781,-0.0384,-0.5854,0.1693,-0.0999,-0.3147,0.3934,-0.2148,-0.3904,0.3564,-0.2543,-0.4715,0.2828,-0.2079,-0.469,0.251,-0.1314,-0.5371,0.1853,0.0305,-0.6203,0.0675,0.0305,-0.6203,0.0675,-0.0181,-0.5962,0.058,-0.2049,-0.3895,0.2333,-0.2671,-0.3872,0.2792,-0.1474,-0.327,0.3362,-0.1358,-0.4873,0.1199,-0.0281,-0.5759,0.0607,-0.1387,-0.3769,0.0956,-0.0603,-0.5147,0.0659,-0.0603,-0.5147,0.0659,-0.0716,-0.4551,0.0676,-0.0709,-0.4529,0.0695,-0.0768,-0.3829,0.061,-0.0768,-0.3829,0.061,-0.1195,-0.305,0.0915,-0.0698,-0.3096,0.045,-0.0698,-0.3096,0.045,-0.1696,-0.3046,0.1748,-0.1728,-0.3097,0.2786,-0.1109,-0.2726,0.2555,-0.0933,-0.2515,0.1332,-0.0257,-0.2584,0.0659,-0.0257,-0.2584,0.0659,0.4442,-0.5595,0.0437,0.4542,-0.5486,0.0093,0.4402,-0.5299,0.0618,0.4397,-0.5322,0.0148,0.4372,-0.5321,0.0164,0.4157,-0.565,0.0255,0.3941,-0.5711,0.0561,0.397,-0.5056,0.0251,0.3989,-0.5093,0.0263,0.3688,-0.5013,0.0264,0.3679,-0.5015,0.0282,0.3679,-0.5015,0.0282,0.3553,-0.5605,0.03,0.3553,-0.5605,0.03,0.401,-0.4169,0.0086,0.2582,-0.393,0.0095,0.1815,-0.4285,0.0247,0.2535,-0.4716,0.0057,0.4442,-0.3543,0.0352,0.3608,-0.3558,0.0141,-0.0252,-0.3775,0.0128,0.4434,-0.3552,0.0364,0.4434,-0.3552,0.0364,0.4323,-0.4093,0.0332,0.4323,-0.4093,0.0332,0.0837,-0.308,0.0272,0.0331,-0.2821,0.0122,0.0827,-0.2512,0.0241,0.1174,-0.2176,0.0226,0.1504,-0.2554,0.0388,0.1492,-0.2536,0.0381,0.1497,-0.2549,0.039,0.1159,-0.2179,0.0246,0.114,-0.6462,0.0178,0.0164,-0.5785,0.0246,0.1754,-0.5332,0.0176,0.2389,-0.5283,0.0102,0.3231,-0.5669,0.0156,0.1978,-0.5666,0.0049,0.1819,-0.6888,0.0075,0.2564,-0.605,0.0011,0.2692,-0.6815,0.0179,0.2825,-0.6332,0.0173,0.2825,-0.6332,0.0173,0.2825,-0.6332,0.0173,0.2677,-0.6798,0.0208,0.5034,-0.4078,0.0776,0.5007,-0.4163,0.0447,0.5366,-0.3898,0.0144,0.5181,-0.3725,0.0593,0.5077,-0.3699,0.0246,0.4997,-0.3683,0.0268,0.4856,-0.3718,0.0961,0.3737,-0.7005,0.0503,0.3325,-0.713,0.0302,0.3886,-0.6957,0.0118,0.3829,-0.6792,0.0119,0.3743,-0.6762,0.0165,0.3235,-0.6521,0.0235,0.1945,-0.2055,0.0616,0.21,-0.2123,0.0109,0.1735,-0.1885,0.0388,0.1579,-0.2018,0.0152,0.19,-0.2343,0.0228,0.1767,-0.2465,0.0275,0.1945,-0.2332,0.0494,0.1388,-0.375,1.225,0.0403,-0.3674,1.2124,0.0384,-0.4082,1.158,0.027,-0.4122,1.2004,0.0598,-0.3702,1.1836,0.0992,-0.4078,1.1678,0.1283,-0.425,1.1477,0.0806,-0.4382,1.1767,0.1382,-0.4604,1.116,0.1052,-0.4627,1.1261,0.1676,-0.4045,1.1905,0.2822,-0.3081,1.8694,0.2407,-0.3168,1.8641,0.1802,-0.3412,1.8471,0.1275,-0.3479,1.795,0.2524,-0.2799,1.6149,0.319,-0.2877,1.6213,0.2197,-0.2845,1.5791,0.1641,-0.2996,1.5674,0.1641,-0.2996,1.5674,0.1035,-0.3474,1.742,0.0892,-0.3429,1.6827,0.0847,-0.3331,1.6221,0.1237,-0.322,1.579,0.3303,-0.3714,1.7174,0.3452,-0.374,1.7006,0.3481,-0.3618,1.7249,0.3376,-0.3712,1.6942,0.3531,-0.3395,1.7121,0.3558,-0.3431,1.7337,0.3393,-0.348,1.7461,0.3567,-0.3433,1.7663,0.322,-0.3569,1.7761,0.31,-0.3775,1.7708,0.3113,-0.3857,1.7859,0.2644,-0.3521,1.8309,0.3089,-0.3193,1.8431,0.2823,-0.3815,1.7938,0.2932,-0.3847,1.7586,0.3585,-0.3181,1.7868,0.3532,-0.2914,1.8264,0.3767,-0.2856,1.7888,0.3213,-0.2988,1.8544,0.2228,-0.3901,1.8015,0.2339,-0.4046,1.784,0.255,-0.4042,1.7945,0.2914,-0.3913,1.7157,0.2808,-0.3985,1.7598,0.2594,-0.4181,1.7157,0.2,-0.3731,1.8273,0.1851,-0.3977,1.7909,0.2354,-0.4219,1.7752,0.1748,-0.3794,1.8129,0.2539,-0.402,1.7588,0.2516,-0.4146,1.7704,0.2707,-0.4091,1.785,0.2719,-0.4037,1.6994,0.3105,-0.3916,1.7165,0.3028,-0.3997,1.6938,0.3275,-0.3996,1.688,0.322,-0.3849,1.7092,0.3272,-0.3719,1.7295,0.3181,-0.3925,1.7463,0.33,-0.3809,1.6966,0.3205,-0.3917,1.6842,0.3092,-0.3878,1.6636,0.242,-0.4093,1.7102,0.2904,-0.3945,1.6774,0.1743,-0.412,1.7659,0.1446,-0.3753,1.7801,0.1419,-0.419,1.6794,0.2068,-0.4306,1.6718,0.1993,-0.4168,1.7366,0.2188,-0.4348,1.7239,0.2343,-0.4267,1.6639,0.2617,-0.4239,1.6524,0.3032,-0.4018,1.6288,0.328,-0.3797,1.6592,0.3178,-0.3706,1.613,0.2341,-0.4055,1.7682,0.2306,-0.4182,1.7324,0.2368,-0.3475,1.8367,0.2175,-0.3985,1.8119,0.1189,-0.3662,1.7329,0.1212,-0.4023,1.6643,0.107,-0.3754,1.6384,0.092,-0.3952,1.5941,0.0992,-0.3601,1.576,0.1289,-0.335,1.5279,0.1686,-0.3112,1.5708,0.1678,-0.3144,1.5535,0.1632,-0.3153,1.5231,0.1632,-0.3153,1.5231,0.1297,-0.334,1.5756,0.1121,-0.3527,1.6057,0.1674,-0.3176,1.5063,0.1673,-0.3185,1.5067,0.1681,-0.3104,1.5707,0.2673,-0.4604,1.6121,0.2522,-0.4894,1.6027,0.1993,-0.4928,1.6108,0.1502,-0.4715,1.6324,0.1025,-0.4545,1.5766,0.1032,-0.4013,1.5021,0.1705,-0.333,1.4775,0.3643,-0.3409,1.713,0.36,-0.3223,1.7594,0.3825,-0.3076,1.734,0.3955,-0.29,1.7494,0.343,-0.3503,1.7045,0.3547,-0.3503,1.6786,0.3893,-0.2849,1.7033,0.3707,-0.3254,1.6985,0.3607,-0.3271,1.6984,0.3563,-0.3515,1.6946,0.3602,-0.3375,1.6654,0.3515,-0.3189,1.6505,0.3716,-0.2925,1.6577,0.2911,-0.3023,1.6039,0.2546,-0.3152,1.5686,0.2416,-0.3314,1.4992,0.2118,-0.3038,1.5841,0.3015,-0.3613,1.5305,0.2997,-0.3278,1.5934,0.3538,-0.3607,1.6744,0.3212,-0.4016,1.5576,0.322,-0.4272,1.5756,0.3064,-0.4457,1.5972,0.6691,-0.5403,1.3576,0.6636,-0.5493,1.336,0.6388,-0.5271,1.3288,0.6382,-0.529,1.3294,0.6339,-0.5463,1.3368,0.6337,-0.549,1.3384,0.6421,-0.5928,1.3647,0.6574,-0.5722,1.376,0.6184,-0.5911,1.3937,0.5968,-0.5957,1.3756,0.5628,-0.5795,1.3732,0.5708,-0.5763,1.4153,0.5163,-0.5657,1.4007,0.6464,-0.5166,1.3548,0.6462,-0.5177,1.3559,0.5769,-0.552,1.3505,0.5952,-0.576,1.3655,0.5952,-0.576,1.3655,0.6151,-0.5751,1.3614,0.6151,-0.5751,1.3614,0.6308,-0.5649,1.3531,0.6304,-0.5654,1.3534,0.4878,-0.5645,1.3988,0.4878,-0.5645,1.3988,0.4867,-0.5578,1.4172,0.4867,-0.5582,1.4165,0.6006,-0.5527,1.4059,0.6054,-0.5488,1.4099,0.621,-0.5605,1.3935,0.6104,-0.559,1.3977,0.6227,-0.5606,1.3918,0.636,-0.5513,1.3805,0.6353,-0.5515,1.3815,0.6439,-0.5282,1.3697,0.6413,-0.5355,1.3734,0.4797,-0.5621,1.3737,0.4814,-0.5645,1.3772,0.4816,-0.4872,1.4253,0.4816,-0.4872,1.4253,0.4817,-0.4865,1.4251,0.4812,-0.5155,1.4361,0.4813,-0.5116,1.4373,0.5018,-0.4819,1.4328,0.5205,-0.512,1.4618,0.4839,-0.5345,1.4307,0.5359,-0.5389,1.4504,0.5768,-0.5527,1.4432,0.6228,-0.5656,1.4489,0.6256,-0.5757,1.426,0.6551,-0.5348,1.4286,0.6545,-0.5436,1.4069,0.6569,-0.5043,1.4098,0.6557,-0.5131,1.393,0.6394,-0.4882,1.4123,0.638,-0.4899,1.419,0.6372,-0.4959,1.4223,0.6351,-0.5115,1.4278,0.6351,-0.5115,1.4278,0.6288,-0.5245,1.4331,0.6288,-0.5245,1.4331,0.6196,-0.5345,1.4402,0.6196,-0.5345,1.4402,0.607,-0.5379,1.4456,0.607,-0.5379,1.4456,0.5857,-0.5279,1.4425,0.5857,-0.5279,1.4425,0.5315,-0.4785,1.4442,0.5315,-0.4785,1.4442,0.6062,-0.4696,1.4503,0.6099,-0.4815,1.4369,0.6329,-0.4486,1.411,0.5663,-0.5117,1.4505,0.5716,-0.5154,1.4294,0.5741,-0.5173,1.432,0.5764,-0.506,1.4252,0.6025,-0.4725,1.4118,0.5888,-0.485,1.4166,0.6047,-0.4745,1.4107,0.6125,-0.4653,1.4048,0.6129,-0.4647,1.4003,0.5784,-0.4618,1.444,0.578,-0.4614,1.4442,0.594,-0.4458,1.4343,0.5929,-0.4445,1.4352,0.5966,-0.4297,1.4272,0.6035,-0.4169,1.4185,0.6249,-0.4295,1.425,0.6057,-0.4127,1.4003,0.605,-0.4141,1.4012,0.6119,-0.4288,1.3856,0.6114,-0.4293,1.3864,0.6126,-0.4494,1.3929,0.6302,-0.5408,1.4036,0.6325,-0.5389,1.4051,0.616,-0.5313,1.4065,0.634,-0.5297,1.3973,0.615,-0.5123,1.3985,0.636,-0.5013,1.3874,0.6359,-0.5154,1.3865,0.6069,-0.5485,1.4087,0.6199,-0.5478,1.4085,0.6199,-0.5478,1.4085,0.6188,-0.5187,1.4271,0.6187,-0.4857,1.4085,0.6376,-0.4996,1.3851,0.6005,-0.5058,1.4269,0.6235,-0.4926,1.3865,0.5936,-0.5241,1.397,0.5534,-0.5083,1.4072,0.5607,-0.4732,1.4028,0.5589,-0.5165,1.3722,0.4828,-0.4641,1.3864,0.5374,-0.4674,1.4152,0.5841,-0.4502,1.4245,0.4672,-0.5557,1.3434,0.4672,-0.5557,1.3434,0.4672,-0.5556,1.3424,0.4672,-0.5557,1.3434,0.4695,-0.5289,1.3454,0.4983,-0.5603,1.3312,0.4978,-0.5598,1.3313,0.5085,-0.5465,1.3277,0.5232,-0.5674,1.3226,0.5647,-0.5413,1.3147,0.4829,-0.4607,1.3865,0.5909,-0.465,1.4084,0.554,-0.5743,1.3184,0.5539,-0.5747,1.3183,0.5799,-0.5552,1.3134,0.5756,-0.558,1.3157,0.5974,-0.4313,1.3887,0.591,-0.42,1.402,0.5443,-0.5843,1.3398,0.5412,-0.5816,1.3774,0.5753,-0.5699,1.341,0.6199,-0.5597,1.3119,0.6347,-0.5492,1.3217,0.6345,-0.5349,1.302,0.6089,-0.5403,1.3034,0.6081,-0.5407,1.3048,0.5988,-0.5455,1.3098,0.6222,-0.5225,1.2931,0.6233,-0.5204,1.2984,0.6371,-0.5147,1.3183,0.6323,-0.5172,1.3215,0.6233,-0.5248,1.3319,0.6097,-0.5375,1.3371,0.6089,-0.5374,1.3372,0.5818,-0.5485,1.3449,0.1825,-0.5806,1.39,0.1115,-0.5679,1.4072,0.1542,-0.539,1.3818,0.0678,-0.5409,1.4034,0.0509,-0.5112,1.4094,0.1302,-0.5701,1.4392,0.1967,-0.5779,1.4502,0.2535,-0.5714,1.4094,0.2539,-0.5716,1.4102,0.1846,-0.5532,1.3858,0.1846,-0.5532,1.3858,0.1528,-0.5378,1.3842,0.1244,-0.5244,1.4059,0.1244,-0.5244,1.4059,0.1244,-0.5244,1.4059,0.0798,-0.5171,1.41,0.0798,-0.5171,1.41,0.0479,-0.5146,1.4123,0.222,-0.5491,1.3886,0.222,-0.5491,1.3886,0.154,-0.5558,1.4532,0.1177,-0.5457,1.4399,0.071,-0.5406,1.4214,0.1298,-0.5369,1.4451,0.1288,-0.5391,1.4468,0.1535,-0.5553,1.4528,0.2418,-0.5681,1.4455,0.2599,-0.5563,1.4724,0.2601,-0.5569,1.4725,0.2636,-0.5618,1.44,0.2636,-0.5618,1.44,0.2268,-0.5466,1.4795,0.2268,-0.5466,1.4795,0.215,-0.5544,1.4677,0.215,-0.5544,1.4677,0.1909,-0.5641,1.4637,0.1824,-0.5671,1.4621,0.1736,-0.5622,1.4578,0.1147,-0.4771,1.4318,0.1147,-0.4771,1.4318,0.1147,-0.4771,1.4318,0.0833,-0.4646,1.4223,0.0974,-0.4905,1.4425,0.0974,-0.4906,1.4424,0.1015,-0.511,1.444,0.0991,-0.5084,1.4467,0.1099,-0.5193,1.4347,0.1099,-0.5193,1.4347,0.0747,-0.4971,1.419,0.1112,-0.5184,1.4162,0.1112,-0.5184,1.4162,0.1121,-0.507,1.402,0.111,-0.5072,1.3983,0.1184,-0.4815,1.4112,0.1184,-0.4815,1.4112,0.0697,-0.4638,1.4167,0.6126,-0.504,1.319,0.6053,-0.5098,1.3022,0.598,-0.5368,1.3151,0.5788,-0.5364,1.3391,0.5773,-0.5328,1.3572,0.6021,-0.5601,1.3625,0.6118,-0.5486,1.3875,0.6179,-0.541,1.3482,0.624,-0.5264,1.3698,0.1179,-0.4905,1.4528,0.1035,-0.4933,1.4857,0.0963,-0.4712,1.4616,0.1523,-0.5422,1.4749,0.1334,-0.5374,1.4744,0.1187,-0.5023,1.4943,0.1354,-0.5251,1.4717,0.1237,-0.4613,1.4438,0.1044,-0.4249,1.4651,0.1223,-0.4397,1.4713,0.134,-0.4539,1.4194,0.137,-0.4401,1.4416,0.1605,-0.5506,1.4642,0.1267,-0.4859,1.3975,0.104,-0.4317,1.3976,0.1031,-0.4293,1.3908,0.1484,-0.4435,1.4037,0.1804,-0.4585,1.3733,0.1952,-0.5088,1.3636,0.1559,-0.4962,1.3626,0.1905,-0.4258,1.4117,0.1905,-0.4258,1.4117,0.2081,-0.4402,1.3858,0.2086,-0.4413,1.3867,0.1987,-0.4831,1.3487,0.1987,-0.4831,1.3487,0.1953,-0.5087,1.3638,0.2479,-0.5434,1.3811,0.2956,-0.5764,1.4117,0.2376,-0.5036,1.3537,0.2416,-0.5033,1.3527,0.3127,-0.5599,1.373,0.3318,-0.5655,1.4145,0.3627,-0.5536,1.4564,0.37,-0.575,1.4165,0.4203,-0.5556,1.4376,0.4312,-0.5718,1.4127,0.4186,-0.5725,1.3846,0.4035,-0.5499,1.3606,0.4417,-0.5494,1.3512,0.4328,-0.5306,1.4458,0.3945,-0.5256,1.4739,0.4295,-0.4979,1.4408,0.4323,-0.475,1.4251,0.4282,-0.4628,1.3843,0.2993,-0.5693,1.4516,0.3222,-0.5228,1.4891,0.3822,-0.4822,1.4735,0.3948,-0.4598,1.4396,0.4419,-0.5502,1.351,0.4058,-0.4895,1.3601,0.3932,-0.5091,1.3477,0.4181,-0.5279,1.3496,0.3668,-0.5009,1.3483,0.3873,-0.4609,1.4004,0.3388,-0.4745,1.4911,0.3315,-0.4393,1.474,0.324,-0.4233,1.4325,0.309,-0.4389,1.3927,0.2943,-0.4972,1.352,0.2689,-0.4428,1.3857,0.2323,-0.4734,1.3583,0.3644,-0.5014,1.3499,0.3043,-0.4968,1.3507,0.3343,-0.4988,1.3531,0.2661,-0.5363,1.4993,0.3181,-0.5014,1.5083,0.2877,-0.4058,1.4304,0.2681,-0.4062,1.4095,0.281,-0.5106,1.5391,0.3175,-0.4469,1.5286,0.323,-0.4252,1.5055,0.2331,-0.3925,1.418,0.3014,-0.3896,1.4965,0.2572,-0.3702,1.4516,0.196,-0.3963,1.4266,0.196,-0.3963,1.4266,0.2239,-0.3523,1.4464,0.1754,-0.3503,1.4342,0.1754,-0.3503,1.4342,0.3046,-0.4675,1.5441,0.2014,-0.5153,1.5555,0.273,-0.4957,1.5569,0.1632,-0.5534,1.4787,0.2005,-0.5436,1.4989,0.1659,-0.5381,1.4944,0.161,-0.5098,1.5439,0.1411,-0.512,1.5194,0.1148,-0.4726,1.5059,0.0832,-0.4519,1.4781,0.1244,-0.5143,1.4994,0.1126,-0.4497,1.4949,0.0954,-0.4228,1.4639,0.0912,-0.4496,1.4903,0.1052,-0.4532,1.511,0.1106,-0.4766,1.5354,0.1311,-0.3766,1.4628,0.3618,-0.5425,1.3547,0.3329,-0.5358,1.3467,0.6394,-0.4951,1.2942,0.6324,-0.5022,1.2951,0.6373,-0.5075,1.2928,0.6275,-0.5062,1.2965,0.6519,-0.4818,1.2917,0.6426,-0.5099,1.314,0.6435,-0.5154,1.2999,0.6179,-0.5085,1.3137,0.6151,-0.5149,1.3012,0.6151,-0.5149,1.3012,0.6207,-0.5289,1.3092,0.6241,-0.5273,1.3212,0.6726,-0.5196,1.3424,0.6618,-0.4885,1.325,0.6714,-0.4926,1.3171,0.661,-0.487,1.3141,0.6524,-0.5103,1.3234,0.6455,-0.5204,1.3267,0.6378,-0.5184,1.3511,0.6468,-0.5241,1.3605,0.6536,-0.5432,1.3615,0.6498,-0.5513,1.3472,0.6716,-0.5219,1.3275,0.6608,-0.5154,1.3185,0.6345,-0.5341,1.3374,0.6345,-0.5341,1.3374,0.644,-0.5134,1.4073,0.6499,-0.467,1.3973,0.6296,-0.4914,1.4115,0.6403,-0.4662,1.3963,0.6378,-0.4646,1.381,0.6382,-0.4655,1.3818,0.6278,-0.4898,1.3885,0.6278,-0.4898,1.3885,0.6213,-0.5009,1.3969,0.6213,-0.5009,1.3969,0.6599,-0.4866,1.3945,0.6375,-0.445,1.3753,0.6484,-0.4546,1.3733,0.6539,-0.4929,1.3825,0.6392,-0.4889,1.38,0.6282,-0.5116,1.397,0.6335,-0.4451,1.4137,0.6257,-0.4421,1.3981,0.6467,-0.4024,1.3933,0.6032,-0.4419,1.4016,0.6372,-0.4044,1.3913,0.6136,-0.4338,1.4252,0.6081,-0.4253,1.4188,0.6362,-0.4039,1.3913,0.6246,-0.4168,1.3973,0.6017,-0.4309,1.4047,0.61,-0.4248,1.4017,0.6119,-0.4466,1.4147,0.6028,-0.432,1.4047,0.4546,0.5173,0.0099,0.4401,0.501,0.0155,0.4376,0.5009,0.0171,0.4161,0.5338,0.0258,0.4445,0.5284,0.0442,0.3943,0.5402,0.0562,0.3686,0.5178,0.0993,0.4403,0.499,0.0625,0.3973,0.4745,0.0258,0.3992,0.4781,0.0269,0.3689,0.4615,0.0492,0.3689,0.4615,0.0492,0.3689,0.4615,0.0492,0.3691,0.4701,0.0269,0.3682,0.4704,0.0288,0.3682,0.4704,0.0288,0.3693,0.4702,0.0827,0.3685,0.4697,0.0824,0.3729,0.4882,0.0961,0.3669,0.5172,0.0955,0.3557,0.53,0.0814,0.3561,0.5298,0.0823,0.3542,0.5361,0.0633,0.3542,0.5361,0.0633,0.3556,0.5294,0.0301,0.3556,0.5294,0.0301,0.5367,0.3587,0.0144,0.4997,0.3373,0.0269,0.5078,0.3389,0.0246,0.5007,0.3854,0.0445,0.5034,0.377,0.0775,0.5181,0.3416,0.0594,0.4856,0.341,0.0961,0.4511,0.3161,0.0742,0.4507,0.3171,0.0729,0.4507,0.3171,0.0729,0.4442,0.3234,0.0352,0.4434,0.3243,0.0365,0.4434,0.3243,0.0365,0.4483,0.3292,0.1026,0.449,0.3253,0.1009,0.4516,0.3416,0.1133,0.4483,0.3789,0.1071,0.4483,0.3789,0.1071,0.4358,0.3905,0.084,0.4358,0.3905,0.084,0.4395,0.3923,0.0634,0.4395,0.3923,0.0634,0.4395,0.3923,0.0634,0.4324,0.3783,0.033,0.4324,0.3783,0.033,0.3487,0.4444,0.1119,0.3591,0.4694,0.1279,0.2607,0.4287,0.1249,0.2768,0.4548,0.1448,0.2148,0.4336,0.1761,0.1836,0.3825,0.1622,0.2433,0.4959,0.1515,0.3482,0.5246,0.1214,0.3255,0.5468,0.1052,0.2361,0.5129,0.1338,0.1578,0.5013,0.1728,0.21,0.5242,0.0667,0.2086,0.5275,0.0684,0.2162,0.5236,0.0627,0.2162,0.5236,0.0627,0.2377,0.5271,0.0659,0.2377,0.5271,0.0659,0.2645,0.5331,0.0629,0.2748,0.5405,0.0631,0.305,0.5527,0.0629,0.3295,0.5525,0.0609,0.3546,0.4465,0.0447,0.3546,0.4465,0.0447,0.3226,0.4351,0.067,0.3231,0.4338,0.065,0.2725,0.4213,0.0641,0.2498,0.4004,0.0637,0.2471,0.3997,0.0663,0.2622,0.3954,0.1456,0.3173,0.4027,0.0656,0.3538,0.4116,0.0649,0.3398,0.4081,0.1279,0.3588,0.4165,0.0652,0.4126,0.4115,0.0672,0.4126,0.4115,0.0672,0.4384,0.4109,0.1254,0.3565,0.3759,0.1549,0.443,0.3152,0.1369,0.3316,0.3218,0.1542,0.3659,0.2918,0.1142,0.1747,0.3551,0.2018,0.1375,0.388,0.2316,0.1477,0.4188,0.2442,0.1481,0.4603,0.2372,0.1913,0.3133,0.1926,0.2622,0.2845,0.1292,0.1324,0.5331,0.1984,0.091,0.574,0.1639,0.0765,0.6004,0.1181,-0.0383,0.5548,0.1693,0.0305,0.5896,0.0675,0.0305,0.5896,0.0675,-0.0181,0.5655,0.058,-0.0281,0.5453,0.0607,-0.1398,0.4539,0.1212,-0.1314,0.5066,0.1859,0.1071,0.6363,0.0576,0.0938,0.6292,0.0585,-0.0603,0.484,0.0659,-0.0603,0.484,0.0659,-0.0728,0.4244,0.0676,-0.0721,0.4223,0.0695,-0.1452,0.3442,0.0964,-0.2082,0.3609,0.2294,-0.0787,0.3517,0.061,-0.0787,0.3517,0.061,-0.1733,0.2724,0.1742,-0.1742,0.2797,0.2786,-0.121,0.2728,0.0915,-0.0693,0.278,0.045,-0.0693,0.278,0.045,-0.0888,0.2186,0.1331,-0.0217,0.2268,0.0659,-0.0217,0.2268,0.0659,-0.1088,0.2409,0.2548,-0.0043,0.2645,0.336,-0.129,0.302,0.3768,0.023,0.2365,0.4036,0.0106,0.2704,0.5255,-0.0728,0.325,0.5485,0.0361,0.1759,0.0822,0.0361,0.1759,0.0822,0.0361,0.1759,0.0822,-0.0076,0.1922,0.1424,-0.0076,0.1922,0.1424,-0.0314,0.2056,0.1844,-0.0314,0.2056,0.1844,-0.0329,0.2281,0.2312,-0.0329,0.2281,0.2312,-0.0236,0.2574,0.2816,-0.0236,0.2574,0.2816,-0.005,0.2684,0.3343,0.014,0.248,0.3813,0.0484,0.2441,0.4423,0.0933,0.2337,0.5218,0.0931,0.231,0.5232,-0.2085,0.4392,0.2522,-0.2677,0.3566,0.2792,-0.2146,0.3601,0.3564,-0.1498,0.3645,0.4073,-0.101,0.4027,0.564,-0.0786,0.3122,0.5872,-0.2543,0.4408,0.2828,-0.2135,0.4448,0.3631,-0.1585,0.4289,0.4089,-0.1216,0.4512,0.5228,-0.1029,0.4229,0.6045,-0.144,0.4412,0.6473,-0.1615,0.3468,0.6393,-0.2039,0.3147,0.72,-0.0717,0.4887,0.6287,-0.0597,0.4819,0.5688,-0.0814,0.5002,0.4101,-0.0997,0.5114,0.2895,-0.152,0.5012,0.2781,-0.0161,0.5369,0.5195,-0.0334,0.5523,0.2379,0.0467,0.5413,0.221,0.0003,0.521,0.3028,0.063,0.5489,0.5728,0.0315,0.5481,0.4587,0.0503,0.5186,0.3826,0.099,0.5486,0.4536,0.0694,0.4819,0.3079,0.1537,0.4707,0.3747,0.1144,0.4962,0.3551,0.1159,0.448,0.2927,0.0748,0.5123,0.2459,0.0903,0.4739,0.268,0.1457,0.4165,0.2888,0.1661,0.5287,0.4715,0.2218,0.4907,0.4078,0.1991,0.4087,0.3378,0.1378,0.3627,0.2819,0.1438,0.3148,0.2307,0.1255,0.2541,0.1321,0.1366,0.2613,0.0778,0.1366,0.2613,0.0778,0.1631,0.2283,0.0637,0.1604,0.2221,0.0634,0.2075,0.2677,0.0725,0.2075,0.2677,0.0725,0.306,0.4148,0.3815,0.3008,0.507,0.4752,0.2324,0.5259,0.5127,0.3453,0.428,0.4288,0.2758,0.3247,0.3915,0.3843,0.3071,0.4745,0.1996,0.3337,0.3394,0.3472,0.5152,0.4684,0.3817,0.4479,0.4128,0.4298,0.304,0.5174,0.4457,0.4017,0.4717,0.4768,0.3716,0.5954,0.4662,0.4542,0.6468,0.334,0.5292,0.7357,0.4197,0.501,0.7651,0.3371,0.519,0.8843,0.4129,0.481,0.4681,0.423,0.461,0.5348,0.1715,0.5797,0.8191,0.1988,0.504,0.9267,0.0551,0.5415,0.9337,0.0462,0.4827,1.0622,-0.1059,0.4581,0.9,-0.2047,0.3484,1.0237,-0.0564,0.4159,1.1249,-0.034,0.5077,0.9418,0.2805,0.5644,0.6323,-0.0615,0.3444,1.2042,-0.1499,0.3112,1.1566,-0.2516,0.3099,1.1104,-0.2666,0.2739,0.9699,-0.2215,0.3176,0.8963,-0.1735,0.4302,0.8456,-0.0169,0.5212,0.8076,0.08,0.5868,0.7511,0.2824,0.5495,0.5327,-0.2057,0.2983,0.7845,-0.2196,0.3607,0.8237,-0.0838,0.5181,0.7604,0.0934,0.5528,0.6714,0.0161,0.5542,0.6597,-0.1305,0.2781,0.6132,-0.1487,0.2626,0.6465,0.0142,0.2668,0.5613,-0.0096,0.2315,0.5514,-0.0135,0.2133,0.5959,-0.0208,0.1655,0.6472,0.0889,0.1842,0.5354,0.0904,0.1808,0.5498,0.0866,0.1655,0.5847,0.0832,0.1602,0.5979,0.0763,0.1577,0.6406,0.0683,0.1482,0.6486,0.059,0.1389,0.6672,-0.1816,0.2533,0.6567,-0.2676,0.293,0.8233,0.0515,0.1324,0.6859,0.2529,0.4404,0.0045,0.2414,0.4982,0.0085,0.3244,0.5354,0.0157,0.182,0.3978,0.0245,0.176,0.5026,0.0175,0.1974,0.5358,0.0047,-0.0253,0.3468,0.0128,0.017,0.5483,0.0245,0.1133,0.6151,0.0177,0.1817,0.6581,0.0074,0.2564,0.5744,0.0009,0.222,0.5363,0.0752,0.222,0.5363,0.0752,0.2493,0.5402,0.0696,0.2556,0.5471,0.0656,0.2905,0.5704,0.0546,0.2961,0.5867,0.0513,0.2692,0.6509,0.0178,0.1836,0.6761,0.0433,0.1804,0.6775,0.0435,0.2462,0.6775,0.0439,0.2442,0.6789,0.0441,0.2668,0.6588,0.0435,0.2688,0.6591,0.0581,0.2668,0.6588,0.0435,0.2677,0.6491,0.0206,0.2824,0.6026,0.0172,0.2824,0.6026,0.0172,0.2824,0.6026,0.0172,0.2972,0.5867,0.0506,0.2982,0.5852,0.051,0.0331,0.252,0.0122,0.4308,0.2978,0.0753,0.4308,0.2978,0.0753,0.4006,0.3859,0.0081,0.2652,0.3693,0.0129,0.2291,0.339,0.0163,0.0832,0.2775,0.0276,0.0824,0.221,0.024,0.1178,0.1878,0.0227,0.1505,0.2255,0.0389,0.0973,0.1483,0.0675,0.1129,0.1676,0.0601,0.3699,0.3254,0.0106,0.1116,0.1688,0.0608,0.1116,0.1688,0.0608,0.1164,0.1881,0.0247,0.1497,0.2249,0.0391,0.1497,0.2249,0.0391,0.1581,0.2155,0.085,0.2661,0.2885,0.0625,0.2695,0.2892,0.0622,0.3213,0.2891,0.0616,0.3614,0.2789,0.0648,0.3614,0.2789,0.0648,0.3885,0.665,0.0116,0.3828,0.6485,0.0117,0.3743,0.6456,0.0163,0.3325,0.6823,0.03,0.3737,0.6698,0.0501,0.2807,0.6529,0.0932,0.3089,0.6253,0.0978,0.3036,0.6007,0.076,0.3234,0.6214,0.0233,0.3024,0.6016,0.0745,0.307,0.6256,0.0948,0.2832,0.6533,0.0887,0.2703,0.6572,0.0619,0.1967,0.5408,0.1292,0.254,0.5527,0.1039,0.1924,0.5696,0.158,0.2778,0.6001,0.1456,0.3152,0.6054,0.1146,0.2304,0.6532,0.13,0.166,0.6653,0.0904,0.2123,0.1821,0.0148,0.1619,0.1714,0.0178,0.1771,0.2177,0.0303,0.1985,0.2053,0.0242,0.1752,0.1581,0.0419,0.1956,0.175,0.0651,0.1451,0.1889,0.1056,0.1282,0.1756,0.0942,0.1281,0.1766,0.0935,0.1438,0.1883,0.1042,0.1586,0.2119,0.0871,0.1187,0.1517,0.1119,0.1443,0.1864,0.1349,0.1591,0.2659,0.3733,0.0738,0.2482,0.3582,0.0347,0.2604,0.288,0.0254,0.2279,0.2167,0.0579,0.1881,0.1601,0.0974,0.2106,0.1552,0.0676,0.2982,0.3036,0.0869,0.2816,0.2493,0.1017,0.2762,0.1956,0.2556,0.2745,0.3993,0.1293,0.3109,0.3112,0.1022,0.3265,0.26,0.3282,0.4839,0.9774,0.152,0.4866,1.0479,0.2275,0.449,1.0535,0.4146,0.4541,0.9139,0.4741,0.4155,0.7703,0.4752,0.3857,0.6983,0.4475,0.28,0.5953,0.3516,0.2531,0.4971,0.3105,0.4119,1.0389,0.2022,0.4082,1.1434,0.2313,0.3606,1.1994,0.3218,0.3459,1.0787,0.4507,0.3455,0.8907,0.4925,0.2925,0.7454,0.3804,0.2218,0.5885,0.3161,0.1971,0.5157,0.1825,0.224,0.433,0.4142,0.2959,0.9686,0.4142,0.1921,0.6694,0.1715,0.2019,0.4766,0.3343,0.2524,1.1202,0.3701,0.226,1.0527,0.4324,0.2348,0.8993,0.4374,0.2143,0.8449,0.3196,0.1772,0.5982,0.2561,0.1593,0.5134,0.3521,0.2021,0.9922,0.4073,0.1795,0.7286,0.2656,0.1479,0.557,0.1797,0.1875,0.5198,0.398,0.1833,0.8739,0.3678,0.1608,0.7637,0.3711,0.1437,0.7123,0.2114,0.1429,0.5767,0.1819,0.1423,0.533,0.3603,0.1405,0.7942,0.2767,0.1277,0.7041,0.1734,0.1222,0.6443,0.3153,0.14,0.8362,0.3524,0.1534,0.876,0.3474,0.1734,0.9175,0.2627,0.1267,0.8066,0.1663,0.1419,0.7058,0.2687,0.1157,0.7606,0.1625,0.1039,0.6899,0.1959,0.461,1.0685,0.1999,0.4624,1.098,0.0855,0.4483,1.0926,0.0819,0.4283,1.1344,0.1276,0.4218,1.1397,0.1082,0.4524,1.1456,0.0385,0.407,1.1522,0.0879,0.4164,1.1525,0.0397,0.4177,1.1889,0.0403,0.3648,1.2124,0.0649,0.3742,1.1804,0.1063,0.4531,1.1245,0.1389,0.4493,1.1062,0.1686,0.4103,1.1789,0.1221,0.3897,1.1964,0.1388,0.3777,1.225,0.1233,0.3272,1.579,0.0847,0.3345,1.6223,0.0892,0.3429,1.6827,0.1035,0.3474,1.742,0.1275,0.3479,1.795,0.1803,0.3412,1.8472,0.1634,0.3011,1.5674,0.1634,0.3011,1.5674,0.2393,0.318,1.8645,0.2822,0.3081,1.8694,0.4784,0.5104,1.3361,0.4805,0.4484,1.3623,0.4804,0.4471,1.3635,0.4784,0.5112,1.3358,0.5165,0.5432,1.3471,0.4766,0.5346,1.3482,0.4764,0.535,1.3468,0.4764,0.535,1.3468,0.4764,0.535,1.3468,0.5623,0.4819,1.3615,0.479,0.4342,1.3908,0.4791,0.4374,1.3923,0.479,0.4342,1.3908,0.4751,0.4841,1.4274,0.4827,0.5243,1.4175,0.4758,0.4824,1.4249,0.4829,0.5288,1.4157,0.4808,0.5463,1.3865,0.4824,0.5463,1.3952,0.5246,0.5456,1.3979,0.5281,0.5566,1.3718,0.1318,0.579,1.4337,0.1202,0.5566,1.4341,0.1553,0.5625,1.4493,0.1142,0.5792,1.4008,0.197,0.5801,1.4494,0.1825,0.5842,1.3887,0.0554,0.5252,1.4033,0.0829,0.5309,1.4034,0.1269,0.5351,1.4002,0.1269,0.5351,1.4002,0.1269,0.5351,1.4002,0.1318,0.5465,1.4399,0.1309,0.5487,1.4416,0.1548,0.5621,1.4488,0.2396,0.5661,1.4476,0.2557,0.5532,1.4729,0.2559,0.5536,1.4729,0.2606,0.5585,1.4429,0.2606,0.5585,1.4429,0.2527,0.5679,1.4149,0.2527,0.5679,1.4149,0.1741,0.5667,1.4552,0.1828,0.5704,1.4602,0.1906,0.5666,1.4621,0.2131,0.5546,1.4672,0.2131,0.5546,1.4672,0.2237,0.5457,1.4789,0.2237,0.5457,1.4789,0.2238,0.5512,1.3876,0.2238,0.5512,1.3876,0.188,0.5625,1.3713,0.1886,0.5628,1.3712,0.1547,0.5467,1.3793,0.1534,0.5455,1.3807,0.0509,0.5292,1.4056,0.0717,0.556,1.3964,0.0741,0.5549,1.4145,0.0687,0.4762,1.4095,0.1129,0.5201,1.3927,0.0759,0.5108,1.4121,0.0996,0.5011,1.4371,0.0996,0.501,1.4373,0.0887,0.4799,1.4179,0.1157,0.487,1.427,0.1157,0.487,1.427,0.1157,0.487,1.427,0.1018,0.5201,1.4406,0.1039,0.5223,1.4383,0.1124,0.5306,1.4289,0.1124,0.5306,1.4289,0.1139,0.53,1.4102,0.1139,0.53,1.4102,0.114,0.5189,1.3961,0.1179,0.495,1.4054,0.1179,0.495,1.4054,0.0649,0.479,1.4129,0.0836,0.435,1.4627,0.1073,0.4492,1.4583,0.1059,0.4531,1.4765,0.0992,0.475,1.4885,0.0829,0.4676,1.4714,0.0953,0.4788,1.4574,0.1354,0.459,1.4142,0.1237,0.4692,1.44,0.129,0.4794,1.4128,0.1213,0.4936,1.4456,0.0924,0.4408,1.3937,0.1267,0.5,1.3905,0.1362,0.4457,1.4391,0.1526,0.4481,1.4013,0.1277,0.4451,1.3903,0.0944,0.4379,1.3885,0.1183,0.4765,1.3757,0.1688,0.4686,1.3657,0.1622,0.4995,1.3583,0.2081,0.4421,1.3866,0.2076,0.4411,1.3859,0.1991,0.4852,1.3485,0.1991,0.4852,1.3485,0.196,0.5117,1.3636,0.196,0.5117,1.3636,0.1898,0.4269,1.411,0.1898,0.4269,1.411,0.1228,0.4488,1.4623,0.1298,0.3794,1.4633,0.1026,0.4021,1.5035,0.1264,0.3411,1.524,0.1672,0.3114,1.5707,0.1677,0.3145,1.5677,0.1292,0.3382,1.5754,0.1667,0.3178,1.553,0.1624,0.3233,1.5231,0.1624,0.3233,1.5231,0.1666,0.3251,1.5059,0.1661,0.3247,1.5037,0.1748,0.3518,1.4342,0.1748,0.3518,1.4342,0.195,0.3969,1.4265,0.195,0.3969,1.4265,0.0988,0.3611,1.5747,0.1116,0.3528,1.6057,0.119,0.3658,1.7341,0.1067,0.3753,1.6387,0.0915,0.3954,1.594,0.1046,0.458,1.5084,0.1114,0.4598,1.4969,0.1017,0.4544,1.5771,0.1103,0.4793,1.5344,0.1141,0.4854,1.4995,0.1029,0.4979,1.4814,0.1239,0.5143,1.4545,0.1365,0.5328,1.4676,0.1487,0.4713,1.6327,0.1964,0.4929,1.6105,0.1985,0.5153,1.555,0.1593,0.51,1.5449,0.1406,0.5153,1.5177,0.1275,0.4895,1.5134,0.1344,0.545,1.4702,0.153,0.5484,1.4713,0.133,0.5242,1.4847,0.1249,0.5206,1.4962,0.1666,0.5429,1.491,0.1581,0.5562,1.4757,0.1986,0.5445,1.4974,0.1613,0.5563,1.4609,0.2536,0.5296,1.5091,0.3119,0.5178,1.4891,0.2887,0.5168,1.4992,0.3595,0.4703,1.4625,0.3198,0.459,1.4957,0.3527,0.4414,1.4529,0.3222,0.4205,1.4262,0.3106,0.4456,1.5248,0.2896,0.5018,1.527,0.2655,0.4954,1.5541,0.2468,0.4894,1.6022,0.2134,0.4322,1.6691,0.1985,0.4168,1.7366,0.3161,0.4254,1.5042,0.2965,0.467,1.5407,0.2621,0.4604,1.6116,0.2181,0.4348,1.7236,0.2295,0.4178,1.7318,0.2193,0.4083,1.7583,0.2462,0.4099,1.7672,0.2433,0.4091,1.7086,0.2585,0.4247,1.6512,0.3002,0.4456,1.5965,0.2535,0.4038,1.7495,0.2617,0.418,1.7141,0.2379,0.3934,1.7977,0.2634,0.4041,1.7571,0.2505,0.4236,1.7696,0.2043,0.3608,1.8343,0.1702,0.3664,1.8253,0.2404,0.3505,1.8344,0.2463,0.4005,1.8122,0.2819,0.3816,1.7939,0.2615,0.4054,1.7911,0.2677,0.4145,1.78,0.2799,0.3984,1.7607,0.2163,0.3871,1.8218,0.2922,0.385,1.7577,0.2726,0.4035,1.6972,0.2896,0.3929,1.7129,0.3076,0.3943,1.7108,0.3241,0.3751,1.7223,0.3387,0.3466,1.7461,0.3459,0.3609,1.7177,0.3269,0.3723,1.7071,0.3241,0.3763,1.6908,0.3187,0.3858,1.697,0.3239,0.3964,1.6799,0.2994,0.3995,1.6904,0.315,0.3877,1.6769,0.3002,0.3841,1.6675,0.2993,0.4001,1.6281,0.3156,0.4275,1.5748,0.3156,0.4021,1.5564,0.2871,0.4073,1.429,0.2696,0.4147,1.402,0.3022,0.4242,1.3939,0.2315,0.3917,1.4183,0.2226,0.3522,1.4464,0.2114,0.3204,1.5146,0.255,0.3697,1.4518,0.2523,0.3335,1.5094,0.2579,0.3162,1.5727,0.289,0.3024,1.6037,0.2105,0.3038,1.5841,0.2513,0.2799,1.6149,0.2186,0.2845,1.5791,0.2964,0.39,1.4943,0.2972,0.3607,1.5302,0.2967,0.3279,1.5927,0.3176,0.2877,1.6213,0.3498,0.3178,1.6506,0.3825,0.3063,1.7352,0.369,0.323,1.6981,0.3593,0.3264,1.6746,0.3526,0.3505,1.6668,0.3406,0.3532,1.6604,0.3208,0.3696,1.6332,0.3588,0.3237,1.6974,0.3518,0.343,1.6726,0.3118,0.3771,1.5937,0.34,0.3456,1.6956,0.328,0.3737,1.681,0.3535,0.345,1.6874,0.3509,0.3356,1.709,0.3624,0.3373,1.7113,0.3599,0.321,1.7593,0.3955,0.29,1.7494,0.3891,0.2849,1.7033,0.3707,0.2925,1.6577,0.355,0.3405,1.7334,0.3767,0.2856,1.7888,0.3585,0.3181,1.7869,0.3334,0.3645,1.6806,0.3564,0.3423,1.7663,0.3532,0.2914,1.8264,0.3093,0.3204,1.8387,0.3212,0.357,1.7768,0.3118,0.3757,1.7739,0.3414,0.3697,1.6877,0.2751,0.3569,1.8204,0.3166,0.3937,1.7441,0.1435,0.3752,1.7775,0.1207,0.4022,1.6645,0.1411,0.4191,1.6793,0.1783,0.4137,1.7664,0.1968,0.4008,1.787,0.261,0.558,1.3817,0.3097,0.5547,1.4434,0.2974,0.5679,1.4148,0.2995,0.5479,1.3891,0.3537,0.5589,1.4195,0.3827,0.5051,1.4698,0.3783,0.5402,1.4511,0.3837,0.5507,1.3843,0.3145,0.534,1.3529,0.2608,0.5327,1.3673,0.1916,0.5365,1.3688,0.3931,0.4486,1.4221,0.4182,0.5472,1.421,0.3757,0.5366,1.361,0.3336,0.4975,1.3573,0.3039,0.4959,1.3566,0.2938,0.4959,1.3563,0.2456,0.5012,1.3591,0.364,0.5003,1.353,0.364,0.5003,1.353,0.4152,0.5147,1.3442,0.3927,0.5077,1.3459,0.3788,0.4444,1.3987,0.4288,0.4534,1.3661,0.4429,0.4471,1.3964,0.4396,0.4611,1.4183,0.4232,0.4903,1.4415,0.4427,0.5548,1.3966,0.4441,0.5481,1.3708,0.4204,0.5176,1.3465,0.4531,0.5153,1.4367,0.4541,0.5406,1.4206,0.4472,0.5309,1.3491,0.4472,0.5309,1.3491,0.4701,0.4564,1.41,0.4701,0.4564,1.41,0.2692,0.4705,1.3677,0.3616,0.4664,1.3654,0.4265,0.486,1.3522,0.2414,0.5029,1.3563,0.3213,0.2988,1.8544,0.66,0.4502,1.4264,0.6661,0.4715,1.4163,0.6616,0.4464,1.3993,0.6018,0.485,1.4513,0.5802,0.4574,1.4313,0.5802,0.4574,1.4313,0.6035,0.4591,1.4436,0.6027,0.4614,1.4425,0.6169,0.4601,1.4378,0.6368,0.4752,1.4527,0.6274,0.4526,1.4309,0.6274,0.4526,1.4309,0.636,0.4383,1.4189,0.6349,0.4426,1.4218,0.6408,0.4305,1.4,0.6437,0.4277,1.3974,0.6487,0.4621,1.3808,0.6464,0.4532,1.3832,0.6392,0.4777,1.4151,0.6426,0.4729,1.4044,0.6271,0.4982,1.4424,0.5858,0.5147,1.4317,0.5458,0.4547,1.4369,0.5145,0.4373,1.4319,0.5456,0.4153,1.4091,0.5691,0.4116,1.4151,0.5691,0.4115,1.415,0.5886,0.4086,1.4384,0.4964,0.4333,1.397,0.5912,0.4312,1.4411,0.6009,0.4442,1.4058,0.6013,0.4445,1.4057,0.5855,0.4488,1.4137,0.5882,0.4461,1.4141,0.5696,0.4515,1.4156,0.5696,0.4533,1.4154,0.5783,0.406,1.407,0.5801,0.4074,1.4073,0.5834,0.4025,1.3945,0.5932,0.4029,1.3805,0.5932,0.4029,1.3805,0.6146,0.4026,1.3957,0.598,0.41,1.3644,0.598,0.41,1.3644,0.6255,0.4238,1.3978,0.6072,0.4358,1.3655,0.6071,0.4355,1.3672,0.6056,0.4413,1.3868,0.6226,0.4318,1.3931,0.63,0.4472,1.3749,0.6242,0.4679,1.4078,0.6372,0.4803,1.4141,0.6064,0.4734,1.4065,0.6255,0.4854,1.419,0.6251,0.4842,1.4194,0.6122,0.4868,1.4177,0.5962,0.4833,1.395,0.606,0.451,1.4228,0.5759,0.545,1.3358,0.5872,0.5642,1.3448,0.5911,0.5643,1.3458,0.5525,0.4587,1.3875,0.5798,0.4412,1.3967,0.5485,0.423,1.385,0.5699,0.4186,1.4023,0.5834,0.4426,1.3801,0.5821,0.4158,1.367,0.67,0.5107,1.3956,0.6715,0.5189,1.3682,0.6691,0.4982,1.3599,0.6483,0.4827,1.3765,0.6508,0.482,1.3677,0.6546,0.4767,1.3618,0.6525,0.4995,1.3434,0.6525,0.4995,1.3434,0.6386,0.5276,1.3769,0.6476,0.5133,1.3544,0.64,0.5248,1.3775,0.6519,0.5411,1.4,0.6329,0.5284,1.42,0.601,0.5459,1.4052,0.6269,0.529,1.387,0.6269,0.529,1.387,0.6078,0.5326,1.3888,0.6078,0.5326,1.3888,0.591,0.5356,1.3706,0.5916,0.5351,1.373,0.6198,0.5371,1.354,0.6191,0.536,1.3545,0.6174,0.5701,1.3668,0.6105,0.5404,1.3622,0.6105,0.5404,1.3622,0.6401,0.5548,1.3526,0.584,0.5657,1.3567,0.5871,0.5516,1.3694,0.6269,0.5029,1.4068,0.6269,0.5029,1.4068,0.6376,0.5004,1.3967,0.6413,0.4996,1.3931,0.5968,0.5382,1.3628,0.6009,0.4969,1.4116,0.6057,0.4993,1.4101,0.6014,0.5658,1.3425,0.6014,0.5658,1.3425,0.6302,0.5228,1.3337,0.6299,0.5236,1.3359,0.6453,0.5366,1.3232,0.6436,0.5598,1.3319,0.6241,0.54,1.3099,0.6238,0.543,1.3049,0.6185,0.5569,1.3262,0.6179,0.5593,1.3333,0.6134,0.5614,1.3345,0.6018,0.54,1.3199,0.6094,0.5369,1.3458,0.6098,0.5175,1.3221,0.6112,0.5318,1.3038,0.6085,0.5497,1.3365,0.5896,0.523,1.3551,0.6378,0.4833,1.3465,0.627,0.5074,1.3594,0.5957,0.5198,1.3754,0.6151,0.4981,1.3951,0.6277,0.4832,1.3715,0.6048,0.4236,1.364,0.5973,0.4255,1.3717,0.5977,0.4094,1.3745,0.598,0.4256,1.3724,0.6238,0.4157,1.3919,0.6165,0.4297,1.3839,0.634,0.4042,1.3481,0.6318,0.4118,1.3424,0.621,0.4161,1.3562,0.6016,0.407,1.3855,0.6047,0.4228,1.3902,0.6002,0.4331,1.3792,0.639,0.4148,1.3497,0.6668,0.4617,1.317,0.6743,0.4818,1.3457,0.6575,0.4581,1.3255,0.6551,0.4601,1.3157,0.6683,0.4887,1.3352,0.6597,0.4699,1.3498,0.6498,0.4789,1.3303,0.6447,0.4848,1.3348,0.6391,0.477,1.3615,0.6542,0.4995,1.3666,0.633,0.4963,1.3477,0.6352,0.4939,1.3499,0.6559,0.4862,1.3284,0.6387,0.4122,1.3513,0.6466,0.4146,1.3776,0.6391,0.4184,1.3565,0.6337,0.4356,1.3709,0.6289,0.4338,1.3994,0.6615,0.4337,1.3821,0.6533,0.4133,1.352,0.6322,0.4387,1.3738,0.6497,0.4377,1.3631,0.6265,0.4508,1.3896,0.6265,0.4508,1.3896,0.6321,0.4599,1.392,0.6437,0.4562,1.4024,0.6207,0.4988,1.2877,0.6191,0.5262,1.3327,0.6166,0.5234,1.3031,0.6154,0.5267,1.3062,0.6185,0.5133,1.2971,0.6363,0.5243,1.3145,0.6266,0.5059,1.289,0.6239,0.5379,1.3292,0.6097,0.5243,1.3233,0.6093,0.5375,1.3129,0.6106,0.5356,1.3152,-1.0039,-0.0709,0.4962,-1.0038,-0.0718,0.4901,-1.0188,-0.0835,0.4981,-1.0188,-0.0835,0.4981,-0.9772,-0.0841,0.5129,-0.9772,-0.0841,0.5129,-1.0376,-0.1101,0.5292,-0.9708,-0.1153,0.5064,-0.9712,-0.1208,0.5084,-0.9146,-0.0581,0.5388,-0.9344,-0.0726,0.5613,-0.9133,-0.0449,0.5601,-0.9182,-0.0398,0.5755,-0.9201,-0.0654,0.5341,-0.9203,-0.0645,0.5355,-0.9183,-0.0651,0.5337,-0.9098,-0.0381,0.5805,-0.9693,-0.1032,0.6176,-0.8945,-0.0365,0.5936,-0.8961,-0.0379,0.5947,-0.909,-0.0847,0.5462,-0.9088,-0.1021,0.5681,-0.9088,-0.1021,0.5681,-0.892,-0.1027,0.5976,-0.892,-0.1027,0.5976,-0.9232,-0.1029,0.6581,-0.8905,-0.0442,0.5997,-0.8858,-0.0597,0.6099,-0.8589,-0.0923,0.6108,-0.8589,-0.0923,0.6108,-0.9331,-0.1387,0.613,-0.9331,-0.1387,0.613,-0.9461,-0.1423,0.5865,-0.9461,-0.1423,0.5865,-0.8742,-0.1371,0.6227,-0.8742,-0.1371,0.6227,-0.9069,-0.1275,0.4932,-0.9068,-0.1296,0.4925,-0.9547,-0.1479,0.5335,-0.9547,-0.1479,0.5335,-0.9069,-0.1275,0.4932,-0.8157,-0.1553,0.5738,-0.8157,-0.1553,0.5738,-0.7974,-0.1306,0.6402,-0.7974,-0.1306,0.6402,-0.8731,-0.1436,0.6512,-0.7736,-0.0973,0.6881,-0.7884,-0.1019,0.6696,-0.7884,-0.1019,0.6696,-0.8517,-0.0695,0.6432,-0.8416,-0.0697,0.6464,-0.8029,-0.0702,0.671,-0.8029,-0.0702,0.671,-0.8029,-0.0702,0.671,-0.8029,-0.0702,0.671,-0.9422,0.0005,0.6013,-0.9422,-0.0005,0.6013,-0.9289,-0.0001,0.5724,-0.9263,0.0027,0.5716,-0.9289,0.0001,0.5724,-0.9189,0.0113,0.5793,-0.9104,0,0.6142,-0.91,0.0017,0.5903,-0.8941,0,0.5981,-0.9092,-0.0114,0.5936,-0.9189,-0.0113,0.5793,-0.9277,-0.0073,0.5744,-0.9331,0.1387,0.613,-0.9331,0.1387,0.613,-0.8742,0.1371,0.6227,-0.8742,0.1371,0.6227,-0.9461,0.1423,0.5865,-0.9461,0.1423,0.5865,-0.8731,0.1436,0.6512,-0.7974,0.1306,0.6402,-0.7844,0.1007,0.6669,-0.8157,0.1553,0.5738,-0.8157,0.155,0.5734,-0.9068,0.1296,0.4925,-0.9547,0.1479,0.5335,-0.9547,0.1479,0.5335,-0.9069,0.1275,0.4932,-0.9069,0.1275,0.4932,-0.7736,0.0973,0.6881,-0.7884,0.1019,0.6696,-0.9201,0.0654,0.5341,-0.9146,0.0581,0.5388,-0.9183,0.0651,0.5337,-0.9203,0.0645,0.5355,-0.909,0.0847,0.5462,-0.9088,0.1021,0.5681,-0.9088,0.1021,0.5681,-0.892,0.1027,0.5976,-0.892,0.1027,0.5976,-0.8589,0.0923,0.6108,-0.8589,0.0923,0.6108,-0.8416,0.0697,0.6464,-0.8347,0.0697,0.6484,-0.8029,0.0702,0.671,-0.8029,0.0702,0.671,-0.8029,0.0702,0.671,-0.8029,0.0702,0.671,-0.8642,0.0604,0.6238,-0.8858,0.0597,0.6099,-0.8905,0.0442,0.5997,-0.8945,0.0365,0.5936,-0.8961,0.0379,0.5947,-0.9344,0.0726,0.5613,-0.9133,0.0449,0.5601,-0.9182,0.0398,0.5755,-0.9098,0.0381,0.5805,-0.9693,0.1032,0.6176,-0.9231,0.1029,0.6581,-1.0118,-0.1014,0.4659,-0.9867,-0.1064,0.4459,-0.9281,-0.1729,0.4403,-0.8786,-0.206,0.3543,-1.0061,0,0.4804,-0.798,-0.2146,0.534,-1.0039,0.0709,0.4962,-1.0039,0.0709,0.4962,-1.0188,0.0835,0.4981,-1.0188,0.0835,0.4981,-1.0156,0.0811,0.4962,-0.8401,0,0.6679,-0.778,0.0599,0.7068,-0.7979,0.0581,0.6887,-0.7791,-0.0568,0.7135,-0.7788,0.0568,0.7125,-0.7815,0,0.7733,-0.778,-0.0599,0.7068,-0.7979,-0.0581,0.6887,-0.7672,-0.0933,0.7679,-0.7786,-0.0311,0.8102,-0.7373,-0.0829,0.8168,-0.7755,0.0299,0.8106,-0.7373,0.0829,0.8168,-0.6551,0.0127,0.861,-0.68,0.1048,0.8338,-0.6243,0.015,0.8988,-0.6311,0.0763,0.9028,-0.6311,0.0763,0.9028,-0.6479,0.1164,0.8569,-0.6432,0.0953,0.8816,-0.6438,0.121,0.8596,-0.6438,0.121,0.8596,-0.6439,0.1214,0.8598,-0.6438,0.121,0.8596,-0.7006,0.0955,0.8167,-0.695,0.1107,0.8166,-0.695,0.1107,0.8166,-0.7672,0.0933,0.7679,-0.5538,0,0.913,-0.6064,0.0212,0.9354,-0.6064,0.0212,0.9354,-0.6125,0.1009,0.9233,-0.6157,0.0977,0.9223,-0.6157,0.0977,0.9223,-0.6157,0.0977,0.9223,-0.605,-0.0279,0.9321,-0.5987,0.0349,0.9635,-0.5987,0.0349,0.9635,-0.5807,0.0243,0.9955,-0.5807,0.0243,0.9955,-0.5585,0,1.0144,-0.5585,0,1.0144,-0.5585,0,1.0144,-0.5807,-0.0243,0.9955,-0.5807,-0.0243,0.9955,-0.5987,-0.0349,0.9635,-0.5987,-0.0349,0.9635,-0.6064,-0.0212,0.9354,-0.6311,-0.0763,0.9028,-0.6311,-0.0763,0.9028,-0.6628,-0.0592,0.8493,-0.6125,-0.1009,0.9233,-0.6157,-0.0977,0.9223,-0.6157,-0.0977,0.9223,-0.6157,-0.0977,0.9223,-0.6479,-0.1164,0.8569,-0.6432,-0.0953,0.8816,-0.6439,-0.1214,0.8598,-0.6438,-0.121,0.8596,-0.6438,-0.121,0.8596,-0.6438,-0.121,0.8596,-0.7006,-0.0955,0.8167,-0.68,-0.1047,0.8332,-0.695,-0.1107,0.8166,-0.695,-0.1107,0.8166,-0.7558,-0.1014,0.8065,-0.7558,-0.1014,0.8065,-0.7706,-0.091,0.7672,-0.7706,-0.091,0.7672,-0.739,-0.1393,0.7297,-0.782,-0.0944,0.7157,-0.782,-0.0944,0.7157,-0.7692,-0.1014,0.6901,-0.6967,-0.1617,0.6768,-0.6999,-0.1639,0.6774,-0.6999,-0.1639,0.6774,-0.7374,-0.1376,0.7301,-0.7581,-0.1244,0.7593,-0.7581,-0.1244,0.7593,-0.7174,-0.1552,0.7808,-0.7174,-0.1552,0.7808,-0.7451,-0.1401,0.7954,-0.7451,-0.1401,0.7954,-0.6573,-0.1384,0.8276,-0.6573,-0.1384,0.8276,-0.6417,-0.1435,0.8202,-0.6889,-0.1309,0.8135,-0.6889,-0.1309,0.8135,-0.7018,-0.2182,0.6218,-0.6331,-0.2435,0.7098,-0.6612,-0.2091,0.7468,-0.6612,-0.2091,0.7468,-0.635,-0.1434,0.8312,-0.5506,-0.2604,0.784,-0.4889,-0.1805,0.9741,-0.5398,-0.1586,0.9552,-0.5398,-0.1586,0.9552,-0.5378,-0.1543,0.9561,-0.5168,-0.1673,0.982,-0.5168,-0.1673,0.982,-0.5168,-0.1673,0.982,-0.6374,-0.1485,0.8299,-0.616,-0.1376,0.888,-0.616,-0.1376,0.888,-0.5734,-0.1389,0.9342,-0.5734,-0.1389,0.9342,-0.5137,-0.0676,1.0703,-0.5137,-0.0676,1.0703,-0.5137,-0.0676,1.0703,-0.5137,-0.0676,1.0703,-0.4923,-0.0944,1.0805,-0.4923,-0.0944,1.0805,-0.4725,-0.1173,1.0964,-0.4725,-0.1173,1.0964,-0.4414,-0.1832,1.0267,-0.4405,-0.2214,0.9934,-0.4416,-0.2578,0.8792,-0.4825,-0.299,0.6569,-0.6037,-0.2568,0.5161,-0.5018,-0.2246,0.4173,-0.3848,-0.246,0.5034,-0.733,-0.2486,0.4218,-0.3831,-0.0002,0.2809,-0.3774,0.0007,0.2857,-0.5357,-0.1539,0.2686,-0.576,-0.0006,0.1556,-0.5785,0.0017,0.1566,-0.3916,-0.2887,0.7359,-0.2888,-0.2382,0.5547,-0.2094,-0.1529,0.4368,-0.1874,0.0003,0.4024,-0.1869,-0.0005,0.4017,-0.7023,-0.1419,0.1907,-0.7155,0.0006,0.0958,-0.7156,-0.0011,0.0948,-0.9192,-0.1365,0.1023,-0.8245,-0.2078,0.265,-0.9526,-0.2008,0.2123,-0.8324,0,0.0513,-0.8324,0,0.0513,-0.7024,-0.2371,0.3155,-0.9772,0.0841,0.5129,-0.9772,0.0841,0.5129,-0.9708,0.1153,0.5064,-0.9714,0.1105,0.5059,-1.0376,0.1101,0.5292,-0.8337,0.1058,0.7048,-0.782,0.0944,0.7157,-0.7763,0.11,0.6991,-0.7558,0.1014,0.8065,-0.7558,0.1014,0.8065,-0.7706,0.091,0.7672,-0.7706,0.091,0.7672,-0.7174,0.1552,0.7808,-0.7174,0.1552,0.7808,-0.7581,0.1244,0.7593,-0.7581,0.1244,0.7593,-0.7451,0.1401,0.7954,-0.7451,0.1401,0.7954,-0.6573,0.1384,0.8276,-0.6573,0.1384,0.8276,-0.6417,0.1435,0.8202,-0.6889,0.1309,0.8135,-0.6889,0.1309,0.8135,-0.739,0.1393,0.7297,-0.7374,0.1376,0.7301,-0.6999,0.1639,0.6774,-0.6999,0.1639,0.6774,-0.6999,0.1639,0.6774,-0.7244,0.1347,0.6685,-0.706,0.2178,0.6193,-0.747,0.2449,0.4173,-0.6114,0.2558,0.5111,-0.7973,0.2142,0.5349,-0.9182,0.1764,0.4438,-0.8693,0.2069,0.3564,-0.8763,0.2041,0.2373,-0.695,0.239,0.324,-0.4887,0.23,0.4381,-0.6335,0.2431,0.7086,-0.6612,0.2091,0.7468,-0.6612,0.2091,0.7468,-0.4887,0.1545,0.2916,-0.7429,0.1419,0.1745,-0.5549,0.2616,0.7744,-0.4818,0.2993,0.6581,-0.635,0.1435,0.8312,-0.6374,0.1485,0.8299,-0.9312,-0.0007,0.0292,-0.9304,0.0012,0.0303,-0.9132,0.1364,0.1062,-0.3791,0.2466,0.5097,-0.2103,0.1506,0.438,-0.616,0.1376,0.888,-0.616,0.1376,0.888,-0.5398,0.1586,0.9552,-0.5378,0.1543,0.9561,-0.5398,0.1586,0.9552,-0.4859,0.1877,0.9675,-0.5168,0.1673,0.982,-0.5168,0.1673,0.982,-0.5168,0.1673,0.982,-0.5734,0.1389,0.9342,-0.5734,0.1389,0.9342,-0.2889,0.2357,0.5548,-0.3916,0.2887,0.7359,-0.4413,0.2565,0.878,-0.4923,0.0944,1.0805,-0.4923,0.0944,1.0805,-0.5137,0.0676,1.0703,-0.5137,0.0676,1.0703,-0.5137,0.0676,1.0703,-0.5137,0.0676,1.0703,-0.4725,0.1173,1.0964,-0.4725,0.1173,1.0964,-0.4373,0.192,1.0154,-0.8337,-0.1058,0.7048,-0.7278,-0.1235,0.8285,-0.8189,-0.1274,0.7751,-0.8189,-0.1272,0.775,-0.7948,-0.1239,0.7957,-0.624,-0.1212,0.9487,-0.624,-0.1212,0.9487,-0.6751,-0.1537,0.9818,-0.592,-0.0868,1.019,-0.5425,0,1.0534,-0.5425,0,1.0534,-0.5425,0,1.0534,-0.5465,-0.1465,1.0028,-0.5465,-0.1465,1.0028,-0.5894,-0.1229,1.0584,-0.6527,-0.152,1.0553,-0.5993,-0.1516,1.0096,-0.5728,-0.1475,0.9649,-0.5728,-0.1474,0.965,-0.7815,-0.2192,0.7401,-0.7815,-0.2192,0.7401,-0.7863,-0.2334,0.7725,-0.6783,-0.128,0.8756,-0.8189,0.1274,0.7751,-0.8189,0.1272,0.775,-0.7948,0.1239,0.7957,-0.7815,0.2192,0.7401,-0.7815,0.2192,0.7401,-0.7863,0.2334,0.7725,-0.6783,0.128,0.8756,-0.624,0.1212,0.9487,-0.624,0.1212,0.9487,-0.592,0.0868,1.019,-0.6751,0.1537,0.9818,-0.5728,0.1474,0.965,-0.5728,0.1475,0.9649,-0.5993,0.1516,1.0096,-0.6527,0.152,1.0553,-0.5894,0.1229,1.0584,-0.5465,0.1465,1.0028,-0.5465,0.1465,1.0028,-0.7278,0.1235,0.8285,-0.5914,0,1.1162,-0.5559,0.0365,1.0789,-0.555,-0.0366,1.0794,-0.555,-0.0366,1.0794,-0.616,-0.051,1.1006,-0.6095,-0.0508,1.0905,-0.6212,0.0485,1.1276,-0.6212,-0.0485,1.1276,-0.5439,-0.0527,1.1768,-0.4777,-0.0744,1.128,-0.555,0.0366,1.0794,-0.6095,0.0508,1.0905,-0.616,0.051,1.1006,-0.5439,0.0527,1.1768,-0.4785,0,1.165,-0.4556,-0.0484,1.189,-0.4693,-0.0616,1.1612,-0.4777,0.0744,1.128,-0.4693,0.0616,1.1612,-0.4556,0.0484,1.189,-0.9948,0.1073,0.4402,-1.0118,0.1014,0.4659,-1.0501,-0.0928,0.4926,-1.0511,-0.0933,0.4915,-1.0216,-0.1015,0.4934,-1.0216,-0.1015,0.4934,-1.0216,-0.1015,0.4934,-1.0616,-0.0423,0.4612,-1.0638,-0.0436,0.4648,-1.1263,-0.0594,0.4512,-1.1258,-0.052,0.4555,-1.1092,-0.1104,0.5452,-1.0123,-0.1034,0.465,-1.1019,-0.1118,0.4187,-1.1045,-0.1139,0.4176,-1.1212,-0.1066,0.5214,-1.0916,-0.1428,0.36,-1.1118,-0.1123,0.3945,-1.1116,-0.1123,0.3944,-1.1685,-0.0861,0.4095,-1.2016,-0.0733,0.4179,-1.1238,0.0516,0.4548,-1.1264,0.0595,0.4512,-1.0615,0.0422,0.4613,-1.0612,0.043,0.4607,-1.0216,0.1015,0.4934,-1.0216,0.1015,0.4934,-1.0216,0.1015,0.4934,-1.3065,0,0.3981,-1.337,-0.0696,0.3957,-1.3366,-0.0681,0.399,-1.2974,-0.0529,0.3922,-1.2991,-0.0538,0.3916,-1.2635,-0.065,0.4054,-1.2528,-0.0678,0.4107,-1.2263,-0.0712,0.4126,-1.147,0,0.4412,-1.1685,0.0861,0.4095,-1.1116,0.1123,0.3944,-1.1116,0.1123,0.3944,-1.1021,0.1117,0.4188,-1.1047,0.1139,0.4177,-1.1996,-0.0284,0.4533,-1.2202,0,0.3628,-1.269,-0.0177,0.4159,-1.2768,0.0073,0.4108,-1.2257,0.0322,0.4439,-1.3006,0.0537,0.3925,-1.2984,0.054,0.3912,-1.3364,0.0696,0.3956,-1.3359,0.0681,0.3992,-1.2747,0.0602,0.4002,-1.2534,0.0677,0.4106,-1.2257,0.0713,0.4125,-1.2015,0.0733,0.4179,-1.325,-0.0124,0.4059,-1.3128,-0.0185,0.409,-1.3268,-0.009,0.4072,-1.3252,0.0122,0.4059,-1.3128,0.0185,0.409,-1.336,0.0405,0.3957,-1.336,0.0405,0.3957,-1.3589,0.0755,0.3632,-1.3589,0.0755,0.3632,-1.3589,0.0755,0.3632,-1.3589,0.0755,0.3632,-1.3583,0.0513,0.3876,-1.3583,0.0513,0.3876,-1.3513,0.0216,0.4093,-1.3513,0.0216,0.4093,-1.3532,0.0198,0.4111,-1.3268,0.009,0.4072,-1.3386,0.1023,0.339,-1.3389,0.1021,0.3387,-1.3388,0.1016,0.3383,-1.4062,0.0949,0.3629,-1.4068,0.096,0.3636,-1.4463,0.1388,0.3214,-1.4635,0.0822,0.3704,-1.4787,0.1039,0.3605,-1.4787,0.1039,0.3605,-1.4608,0.0837,0.3774,-1.4712,0.0677,0.3821,-1.4104,0.061,0.3924,-1.3908,0.0535,0.3882,-1.3791,0.0499,0.3857,-1.351,-0.0216,0.4092,-1.351,-0.0216,0.4092,-1.3528,-0.0198,0.411,-1.4153,0.0846,0.3894,-1.4153,0.0846,0.3894,-1.5523,0.0518,0.3596,-1.5509,0.0749,0.349,-1.5552,0.0536,0.3618,-1.5442,0.0565,0.3735,-1.5442,0.0565,0.3735,-1.56,0,0.3692,-1.56,0,0.3692,-1.439,-0.0326,0.3928,-1.3752,-0.0061,0.4007,-1.3583,-0.0513,0.3876,-1.3583,-0.0513,0.3876,-1.3357,-0.0405,0.3956,-1.3357,-0.0405,0.3956,-1.3589,-0.0755,0.3632,-1.3589,-0.0755,0.3632,-1.3589,-0.0755,0.3632,-1.3589,-0.0755,0.3632,-1.5439,-0.0565,0.3738,-1.5522,-0.0519,0.36,-1.5439,-0.0565,0.3738,-1.4608,-0.0837,0.3775,-1.4712,-0.0677,0.3821,-1.5504,-0.0751,0.3493,-1.5549,-0.0536,0.362,-1.3901,-0.0533,0.388,-1.3792,-0.0499,0.3857,-1.4111,-0.0615,0.3942,-1.6562,-0.1536,0.175,-1.5638,-0.1185,0.3072,-1.7256,-0.154,0.227,-1.5633,-0.1171,0.3059,-1.4513,-0.132,0.336,-1.551,-0.0783,0.346,-1.551,-0.0783,0.346,-1.4784,-0.1039,0.3606,-1.4784,-0.1039,0.3606,-1.4634,-0.0823,0.3704,-1.1216,-0.1168,0.0802,-1.1107,-0.1686,0.1665,-1.2205,-0.1892,0.2488,-1.2304,-0.1198,0.3675,-1.3506,-0.1445,0.2987,-1.3389,-0.1016,0.3381,-1.3389,-0.1016,0.3381,-1.339,-0.1021,0.3385,-1.4064,-0.0954,0.3631,-1.4068,-0.096,0.3636,-1.4149,-0.0846,0.3894,-1.4149,-0.0846,0.3894,-1.0545,0,0.0339,-1.0701,0.0004,0.0323,-1.1546,0.0007,0.0247,-1.3192,0.0008,0.0332,-1.3235,-0.0999,0.0826,-1.3431,-0.1556,0.1583,-1.3315,-0.1749,0.2332,-1.3555,-0.0002,0.0336,-1.5938,-0.0001,0.0285,-1.5893,0.0006,0.0297,-1.4657,-0.1879,0.2269,-1.6149,-0.0921,0.0747,-1.8016,-0.1127,0.1159,-1.5885,-0.1538,0.1341,-1.7547,0.0002,0.0287,-1.7476,0.0005,0.0288,-1.6884,-0.1352,0.2823,-1.7736,-0.0798,0.3146,-1.7736,-0.0798,0.3146,-1.8359,-0.0585,0.0665,-1.8327,0,0.0383,-2.0249,-0.1143,0.1229,-1.9483,-0.1277,0.1431,-2.052,-0.0731,0.0726,-2.1778,-0.0755,0.1092,-2.0732,-0.0001,0.0504,-2.0738,0.0001,0.05,-2.3004,-0.095,0.1188,-2.2716,-0.0377,0.0767,-2.3155,0.0001,0.0682,-2.3107,0.0001,0.0683,-1.9778,-0.1305,0.2044,-2.2711,-0.1204,0.2028,-2.3922,-0.1078,0.1975,-2.3274,-0.1045,0.2795,-2.1163,-0.1338,0.2087,-2.3242,-0.1036,0.2877,-2.3506,-0.0937,0.2802,-2.3484,-0.095,0.2776,-2.3472,-0.0948,0.2791,-2.3266,-0.1011,0.2885,-2.4087,0.0627,0.3077,-2.456,0.077,0.3187,-2.3891,-0,0.2996,-2.4597,0.0013,0.303,-2.4013,-0.065,0.3085,-2.4546,-0.0789,0.3191,-2.4639,-0.1094,0.1808,-2.4936,-0.1053,0.2357,-2.5494,-0.0884,0.2462,-2.4624,0.1137,0.1906,-2.5004,0.1054,0.2301,-2.5594,0.0725,0.2737,-2.5076,0.0847,0.3253,-2.5047,-0.081,0.3231,-2.5696,-0.0702,0.2803,-2.6219,-0.0689,0.2906,-2.557,-0,0.2944,-2.6135,-0.0866,0.3087,-2.6588,-0.068,0.3011,-2.655,-0.0626,0.3036,-2.6562,-0.0448,0.3044,-2.6563,-0.0448,0.3042,-2.7043,-0.0431,0.3023,-2.6984,-0.0423,0.3029,-2.7313,-0,0.2932,-2.7426,-0.0589,0.2912,-2.7469,-0.0607,0.2897,-2.7431,-0.0582,0.2914,-2.7427,0.0587,0.2913,-2.7035,0.0429,0.3021,-2.6984,0.0423,0.3029,-2.6562,0.0448,0.3044,-2.6569,0.0448,0.302,-2.622,0.0683,0.2917,-2.6135,0.0866,0.3087,-2.6588,0.068,0.3011,-2.6542,0.0616,0.3038,-2.5817,0.1101,0.1959,-2.5964,0.0407,0.0894,-2.4874,0.0552,0.099,-2.6628,0.1007,0.2479,-2.6939,0.0713,0.2937,-2.7469,0.0607,0.2897,-2.7352,0.0698,0.2887,-2.6419,0.0931,0.143,-2.7291,0.0872,0.2484,-2.7039,0.1059,0.1862,-2.7755,0.0378,0.0934,-2.8427,0.0937,0.1837,-2.7998,0.0941,0.2412,-2.6574,0.0001,0.0812,-2.6263,-0,0.0797,-2.8853,0.0771,0.1404,-2.7431,0.0582,0.2914,-2.7528,0.0518,0.294,-2.7529,0.0507,0.2906,-2.7543,0.0628,0.2878,-2.8009,0.0662,0.2762,-2.8009,0.0662,0.2762,-2.838,0.0904,0.2643,-2.8715,0.0569,0.2714,-2.8589,0.06,0.2718,-2.8659,0.074,0.2308,-2.9125,0.0474,0.2747,-2.9524,0.0602,0.2909,-2.9071,0.04,0.2846,-2.9071,0.0397,0.2845,-2.9472,0.0267,0.2922,-2.8767,0.0507,0.2877,-2.9129,-0.0005,0.2829,-2.9295,-0.0188,0.2911,-2.9071,-0.04,0.2846,-2.9071,-0.0397,0.2845,-3.1169,0.0615,0.2921,-3.1341,0.0405,0.2817,-3.051,0.0578,0.2713,-3.0464,0.0408,0.2765,-3.045,0.0698,0.2943,-3.0131,0.0519,0.2816,-2.9518,0.0922,0.1879,-3.0325,0.0799,0.1908,-3.1045,0.0875,0.2073,-3.0868,0.0679,0.1552,-3.1612,0.0636,0.2548,-2.9465,0.0355,0.1062,-3.1404,0.0305,0.1336,-3.1068,-0.0001,0.1192,-3.108,0.0001,0.1192,-2.8257,-0.0001,0.0816,-2.8241,-0,0.0813,-3.3697,-0.0002,0.1262,-3.3644,0.0001,0.126,-3.2669,0.0408,0.1449,-3.1755,-0,0.1337,-3.1644,0,0.132,-3.1768,0.0711,0.1805,-3.1961,0.0757,0.2125,-3.2245,0.0652,0.2692,-3.2194,-0.0661,0.2671,-3.1749,-0.0275,0.274,-3.2324,-0,0.2737,-3.2857,0.0537,0.2566,-3.2362,-0.0605,0.2736,-3.1742,0.0434,0.2757,-3.1697,-0.054,0.2753,-3.1224,-0.0491,0.2809,-3.0438,-0.0235,0.2766,-3.013,-0.0519,0.2817,-3.0541,-0.0566,0.275,-2.9533,-0.0601,0.2912,-2.9698,-0.0888,0.1939,-2.9114,-0.0471,0.2812,-2.8376,-0.0788,0.1352,-2.9425,-0.0347,0.1049,-2.815,-0.0424,0.0918,-2.8692,-0.0732,0.2297,-3.0932,-0.0699,0.158,-2.8391,-0.0927,0.181,-2.803,-0.0944,0.2392,-2.8387,-0.0893,0.2649,-2.6893,-0.1061,0.1822,-2.7293,-0.0874,0.2457,-2.6534,-0.0385,0.0906,-2.6624,-0.1012,0.2486,-2.6335,-0.0921,0.1403,-2.4571,-0.0524,0.0979,-2.4535,-0.0001,0.0795,-2.4424,-0,0.0794,-2.553,-0.0554,0.1059,-2.5814,-0.1098,0.1874,-2.7352,-0.0698,0.2887,-2.6939,-0.0714,0.2937,-2.8715,-0.0569,0.2714,-2.8996,-0.0577,0.2756,-2.8589,-0.06,0.2718,-2.8009,-0.0662,0.2762,-2.8009,-0.0662,0.2762,-2.7528,-0.0518,0.294,-2.7543,-0.0629,0.2878,-2.7529,-0.0507,0.2906,-2.876,0.0508,0.2876,-2.876,0.0508,0.2876,-2.815,-0.0579,0.2926,-2.8145,0.0581,0.2986,-2.8149,0.058,0.2986,-2.793,0.055,0.2903,-2.7995,0.056,0.2901,-2.793,-0.0551,0.2903,-2.7995,-0.056,0.2901,-2.8145,-0.0581,0.2986,-2.876,-0.0508,0.2876,-2.876,-0.0508,0.2876,-2.876,-0.0508,0.2876,-1.0726,-0.1765,0.274,-1.2208,-0.1195,0.3695,-3.4332,-0.035,0.2603,-3.4155,-0.0176,0.2529,-3.1824,-0.0702,0.18,-3.4145,0.0125,0.2528,-3.2684,-0.0494,0.1535,-3.3521,-0.0516,0.2738,-3.299,-0.0537,0.2537,-3.2133,-0.0743,0.2186,-3.3007,-0.0249,0.1355,-3.2917,0.0007,0.2665,-3.1368,-0.03,0.133,-3.1025,-0.0878,0.2085,-3.1172,-0.0744,0.2634,-3.0458,-0.0613,0.2507,-3.0451,-0.0698,0.2943,-3.3527,0.051,0.2732,-3.3343,0.0304,0.2564,-3.4611,0.0567,0.2123,-3.4686,0.0554,0.1734,-3.4338,0.0343,0.26,-3.4324,0.0368,0.1395,-3.4509,0,0.1375,-3.5061,0.0037,0.2222,-3.5025,-0,0.1724,-3.4703,-0.0537,0.173,-3.4393,-0.0383,0.1428,-3.4742,-0.0543,0.2133,-2.871,-0.0711,0.3031,-2.871,0.0711,0.3031,-2.7395,-0.0759,0.311,-2.7393,-0.0759,0.3112,-2.6989,-0.0722,0.32,-2.6807,-0.071,0.3231,-2.6626,-0.0644,0.3214,-2.323,0.0769,0.3252,-2.3251,0.0787,0.3261,-2.3879,0.0593,0.3374,-2.3904,0.0727,0.337,-2.3878,0.0719,0.3725,-2.4335,0.0691,0.3624,-2.3873,0.0719,0.3727,-2.4326,0.0691,0.3621,-2.3859,0.0622,0.3415,-2.3957,0.0765,0.3926,-2.3947,0.0848,0.3881,-2.3416,0.0414,0.3437,-2.3319,0.0371,0.3446,-2.371,0.074,0.3902,-2.3709,0.0739,0.3897,-2.3622,0.0792,0.4093,-2.2874,0.0328,0.3245,-2.2616,0.0332,0.3244,-2.2478,0.0572,0.3278,-2.2557,0.0566,0.3303,-2.248,0.0582,0.3269,-2.248,0.0582,0.3269,-2.2562,0.0726,0.3156,-2.2562,0.0726,0.3156,-2.3546,0.1209,0.2766,-2.3484,0.095,0.2776,-2.3506,0.0937,0.2802,-2.3242,0.1036,0.2877,-2.3476,0.0955,0.2794,-2.3276,0.1056,0.2798,-2.3266,0.1011,0.2885,-2.3485,0.0944,0.291,-2.3465,0.0951,0.2908,-2.2976,0.0159,0.3301,-2.3143,0.0138,0.3247,-2.3009,-0,0.3212,-2.3009,-0,0.3212,-2.3071,-0,0.33,-2.3169,-0,0.3639,-2.2619,0.0188,0.3439,-2.2619,0.0188,0.3439,-2.2398,-0,0.3662,-2.2398,-0,0.3662,-2.2619,-0.0188,0.3439,-2.2619,-0.0188,0.3439,-2.2976,-0.0159,0.3301,-2.3143,-0.0138,0.3247,-2.2136,0.0405,0.3103,-2.2123,0.0413,0.3221,-2.1985,0.0542,0.3188,-2.2425,0.0913,0.3495,-2.1972,0.0712,0.3102,-2.1972,0.0712,0.3102,-2.2381,0.0885,0.2924,-2.2381,0.0885,0.2924,-2.0917,0.0435,0.361,-2.0662,0.0442,0.3513,-2.1267,0.0902,0.2959,-2.1776,0.0541,0.3687,-2.1789,0.0504,0.3237,-2.1789,0.0504,0.3237,-2.1789,0.0504,0.3237,-2.1711,0.0641,0.2914,-2.1711,0.0641,0.2914,-2.1418,0.0887,0.2954,-2.043,0.0775,0.2817,-2.076,0.0862,0.2893,-2.076,0.0862,0.2893,-2.0336,0.0562,0.2989,-2.0374,0.0496,0.3547,-2.011,0.0322,0.3323,-2.0162,0.0343,0.3226,-2.0162,0.0343,0.3226,-2.0162,0.0343,0.3226,-2.0172,0.0324,0.3213,-2.042,0.0722,0.2796,-2.0129,0.0731,0.28,-2.0619,0.0145,0.3248,-2.0619,0.0145,0.3248,-2.085,0.0196,0.3323,-2.085,0.0196,0.3323,-2.1704,-0,0.3185,-2.1704,-0,0.3185,-2.1704,-0,0.3185,-2.1147,-0,0.3163,-2.1147,-0,0.3163,-2.112,-0,0.3193,-2.1604,-0.0883,0.2759,-2.1627,-0.1039,0.2947,-2.1418,-0.0887,0.2954,-2.0758,-0.1274,0.2721,-2.0765,-0.1078,0.2699,-2.0765,-0.1078,0.2699,-2.1304,-0.0987,0.2638,-2.0717,-0.1192,0.2565,-2.0717,-0.1191,0.2564,-2.1267,-0.0902,0.2959,-2.1711,-0.0641,0.2914,-2.1711,-0.0641,0.2914,-2.1882,-0.109,0.2493,-2.076,-0.0862,0.2893,-2.043,-0.0775,0.2817,-2.076,-0.0862,0.2893,-1.9614,-0.1111,0.2571,-2.0152,-0.0934,0.2708,-2.0149,-0.0921,0.2714,-2.0129,-0.0731,0.28,-2.0162,-0.0755,0.2763,-1.9082,-0.1212,0.2683,-1.9087,-0.0831,0.3163,-1.8471,-0.0641,0.3134,-1.9663,-0.0533,0.3162,-1.9663,-0.0533,0.3162,-1.9818,-0.03,0.3124,-1.9663,-0.0533,0.3162,-1.9663,-0.0533,0.3162,-1.9095,-0.0836,0.3167,-1.8461,-0.0631,0.3121,-1.8262,-0.0634,0.3315,-1.8199,-0.0645,0.3277,-1.8666,-0.0428,0.3337,-1.8568,-0.0596,0.332,-1.8208,-0.0631,0.333,-1.7812,-0.059,0.3311,-1.7812,-0.0589,0.3312,-1.7671,-0.0636,0.3522,-1.7671,-0.0636,0.3522,-1.7652,-0.0791,0.3574,-1.7604,-0.0818,0.3562,-1.6828,-0.1053,0.3146,-1.6828,-0.1051,0.3144,-1.6497,-0.0636,0.3548,-1.6488,-0.0635,0.3544,-1.6478,-0.0555,0.3748,-1.6594,0,0.3543,-1.6594,-0.0006,0.3544,-1.6497,0.0633,0.355,-1.6478,0.0555,0.3748,-1.649,0.0628,0.3539,-1.6828,0.1053,0.3146,-1.683,0.1045,0.3139,-1.6742,0.1428,0.2666,-1.5936,0.0932,0.3365,-1.5936,0.0932,0.3365,-1.5638,0.1171,0.3051,-1.6066,0.0596,0.3629,-1.6057,0.0593,0.3604,-1.6057,0.0602,0.3632,-1.6381,0,0.3581,-1.6381,0,0.3581,-1.604,-0.0616,0.3661,-1.6047,-0.0596,0.3641,-1.604,-0.0592,0.3586,-1.5964,-0.0907,0.3417,-1.5931,-0.0932,0.3372,-1.5644,0.1187,0.3069,-1.9698,0.133,0.2059,-1.9088,0.1203,0.2686,-1.9581,0.1112,0.2579,-1.5516,0.0783,0.3455,-1.5516,0.0783,0.3455,-1.6742,0.1502,0.1747,-1.9925,0.1184,0.1243,-2.0879,0.1356,0.1912,-2.2169,0.1206,0.2073,-2.186,0.074,0.1054,-1.8081,0.1086,0.1127,-1.5377,0.1623,0.1485,-2.0257,0.0756,0.0738,-1.8362,0.0595,0.0676,-1.6375,0.0816,0.0657,-1.3488,0.0965,0.0801,-2.2218,0.0435,0.0736,-2.3796,0.0514,0.0899,-2.3023,0.0935,0.1191,-2.4604,0.094,0.1498,-2.3955,0.1106,0.194,-2.0717,0.1192,0.2565,-2.0717,0.1194,0.2568,-2.1876,0.1084,0.2502,-2.0765,0.1078,0.2699,-2.0758,0.1274,0.2721,-2.0765,0.1078,0.2699,-2.1304,0.0987,0.2638,-2.1604,0.0883,0.2759,-2.1627,0.1039,0.2947,-2.2477,-0.0573,0.3278,-2.2616,-0.0332,0.3244,-2.2874,-0.0328,0.3245,-2.3416,-0.0414,0.3437,-2.3274,-0.0364,0.3436,-2.3864,0.0639,0.3166,-2.3724,-0.0308,0.3275,-2.3879,-0.0591,0.3374,-2.3859,-0.0622,0.3415,-2.3904,-0.0728,0.3369,-2.3252,-0.0787,0.3261,-2.3485,-0.0944,0.291,-2.3465,-0.0951,0.2908,-2.7393,0.0759,0.3112,-2.7395,0.0759,0.311,-2.6806,0.0709,0.3231,-2.6989,0.0722,0.32,-2.6626,0.0644,0.3214,-2.1789,-0.0504,0.3237,-2.1789,-0.0504,0.3237,-2.1789,-0.0504,0.3237,-2.1776,-0.0541,0.3687,-2.0662,-0.0442,0.3513,-2.0374,-0.0496,0.3548,-2.0918,-0.0435,0.361,-2.085,-0.0196,0.3323,-2.085,-0.0196,0.3323,-2.0619,-0.0145,0.3248,-2.0619,-0.0145,0.3248,-2.0109,-0.0324,0.3324,-2.0171,-0.0325,0.3214,-2.0336,-0.0562,0.2989,-2.042,-0.0722,0.2796,-2.0162,-0.0343,0.3226,-2.0162,-0.0343,0.3226,-2.0162,-0.0343,0.3226,-2.0392,-0.0978,0.2825,-2.0425,-0.0947,0.2742,-2.0695,-0.1216,0.2851,-2.0736,-0.1209,0.2802,-2.0385,-0.0986,0.2866,-2.0153,0.0935,0.2706,-2.0155,0.0901,0.2689,-2.0391,0.0977,0.2825,-2.0736,0.1209,0.2802,-2.0695,0.1216,0.2851,-2.0425,0.0947,0.2742,-2.0385,0.0986,0.2866,-2.0163,0.0752,0.276,-2.3233,-0.0769,0.3252,-2.2562,-0.0726,0.3156,-2.2556,-0.0566,0.3303,-2.2562,-0.0726,0.3156,-2.2381,-0.0885,0.2924,-2.2381,-0.0885,0.2924,-2.2136,-0.0406,0.3102,-2.2124,-0.0413,0.322,-2.248,-0.0582,0.3269,-2.248,-0.0582,0.3269,-2.1985,-0.0542,0.3188,-2.1973,-0.0712,0.3102,-2.1973,-0.0712,0.3102,-1.9817,0.03,0.3125,-1.9663,0.0533,0.3162,-1.9663,0.0533,0.3162,-1.9663,0.0533,0.3162,-1.9663,0.0533,0.3162,-1.9953,0.0747,0.29,-1.9953,0.0747,0.29,-2.0091,0.0623,0.3064,-2.0091,0.0623,0.3064,-1.8473,0.0647,0.3143,-1.9087,0.0831,0.3163,-1.9095,0.0836,0.3167,-1.8461,0.0631,0.3121,-1.7736,0.0798,0.3146,-1.7736,0.0798,0.3146,-1.8262,0.0634,0.3315,-1.8159,0.0667,0.3221,-1.8208,0.0631,0.333,-1.8666,0.0428,0.3337,-1.8568,0.0596,0.332,-1.7812,0.0589,0.3312,-1.7812,0.0589,0.3312,-1.7889,0.0083,0.3229,-1.8683,-0.0439,0.33,-1.9256,0,0.3361,-1.9116,-0.0386,0.3355,-1.9116,-0.0386,0.3355,-1.9116,0.0386,0.3355,-1.9116,0.0386,0.3355,-1.8683,0.0439,0.33,-1.7621,-0.0207,0.3311,-1.7687,-0.0341,0.3402,-1.7619,0,0.3312,-1.7769,0.0546,0.3533,-1.7687,0.0341,0.3402,-1.7671,0.0636,0.3522,-1.7652,0.0791,0.3574,-1.7604,0.0818,0.3562,-1.9921,0.0014,0.3167,-1.9815,0.0314,0.3085,-1.9814,-0.0314,0.3085,-2.0237,-0.0119,0.3267,-1.9634,-0.0978,0.3544,-1.9599,-0.0907,0.3531,-1.9836,-0.1354,0.405,-1.9122,-0.1006,0.3742,-1.9331,-0.0708,0.3687,-1.9579,-0.0742,0.3248,-1.9579,-0.0742,0.3248,-1.9952,-0.0747,0.2901,-1.9952,-0.0747,0.2901,-2.0091,-0.0623,0.3064,-2.0091,-0.0623,0.3064,-1.8251,-0.0785,0.3584,-1.8219,-0.0812,0.3659,-2.0076,-0.0769,0.3366,-1.9597,0.0906,0.3526,-1.9623,0.095,0.3524,-1.9834,0.1354,0.4052,-1.9122,0.1006,0.3742,-1.9331,0.0708,0.3687,-1.9579,0.0742,0.3248,-1.9579,0.0742,0.3248,-2.0076,0.0769,0.3366,-1.7171,-0.0755,0.4057,-1.7641,-0.0777,0.4143,-1.7656,-0.0795,0.4025,-1.7641,0.0777,0.4143,-1.7656,0.0795,0.4025,-1.7172,0.0755,0.4058,-1.7165,0,0.3593,-1.5758,-0.0761,0.3826,-1.5954,-0.0724,0.3952,-1.5884,0,0.3633,-1.5764,0.0761,0.382,-1.5961,0.0724,0.3945,-1.5303,-0.0815,0.3679,-1.5464,-0.0839,0.4043,-1.8216,0.0813,0.3658,-1.8252,0.0768,0.3605,-1.4121,-0.0939,0.4159,-1.4133,0.0939,0.4159,-1.3428,-0.0269,0.4287,-1.5303,0.0815,0.3679,-1.5464,0.0838,0.4043,-1.2449,-0.1211,0.4154,-1.2688,-0.1323,0.4239,-1.2688,-0.1323,0.4239,-1.2847,-0.1146,0.4165,-1.2847,-0.1146,0.4165,-1.3067,-0.1282,0.4629,-1.3066,-0.1283,0.4627,-1.3308,-0.1143,0.4416,-1.3421,-0.1029,0.387,-1.3421,-0.1029,0.387,-1.4643,0.1884,0.2256,-1.1145,0.1657,0.165,-1.2209,0.1898,0.249,-1.304,0.1612,0.1666,-1.3315,0.1749,0.2337,-1.0928,0.116,0.0813,-1.0123,0.1034,0.465,-1.0739,0.1765,0.2726,-1.0929,0.1424,0.3594,-1.2332,0.1186,0.3661,-1.2208,0.1195,0.3695,-1.3274,0.1381,0.3094,-1.2851,0.1146,0.4167,-1.2851,0.1146,0.4167,-1.3415,0.1029,0.3871,-1.3415,0.1029,0.3871,-1.3308,0.1143,0.4416,-1.3064,0.1283,0.4619,-1.3058,0.1283,0.4627,-1.2451,0.1211,0.4153,-1.2688,0.1323,0.4239,-1.2688,0.1323,0.4239,-2.3878,-0.0719,0.3726,-2.4336,-0.0691,0.3624,-2.4326,-0.0691,0.3621,-2.3873,-0.0719,0.3727,-2.3957,-0.0765,0.3926,-2.3948,-0.085,0.3881,-2.3709,-0.0739,0.3897,-2.371,-0.074,0.3902,-2.3622,-0.0792,0.4093,-1.1216,0.1069,0.5222,-1.0501,0.0928,0.4926,-1.0501,0.0928,0.4926,-1.1094,0.11,0.5453,-2.2426,-0.0913,0.3493,-1.3426,0.0268,0.4288,-2.3546,-0.1209,0.2766,-0.2634,-0.0328,1.0423,-0.2646,-0.0355,1.0408,-0.2367,-0.0353,1.0606,-0.266,-0.0937,1.1753,-0.2905,-0.071,1.1209,-0.2918,-0.0736,1.1226,-0.2298,-0.0198,1.0954,-0.2284,-0.0247,1.0908,-0.2616,-0.0362,1.1354,-0.2532,-0.0494,1.1245,-0.2219,-0.0325,1.1447,-0.2262,-0.0312,1.1724,-0.224,-0.0491,1.1707,-0.2221,-0.0288,1.1504,-0.3198,-0.0916,1.1517,-0.3104,-0.0854,1.142,-0.3077,-0.0793,1.1354,-0.3162,-0.0843,1.1537,-0.1942,-0.0143,1.1294,-0.1918,-0.0174,1.1319,-0.2253,-0.0138,1.1031,-0.2219,-0.0176,1.1038,-0.1764,-0.0087,1.161,-0.1769,-0.0089,1.1595,-0.1507,-0.0037,1.1935,-0.2451,-0.0643,1.2148,-0.3523,-0.117,1.1457,-0.371,-0.1182,1.1455,-0.1527,-0.0014,1.1902,-0.2077,-0.0337,1.2079,-0.2466,-0.0632,1.2156,-0.2579,-0.071,1.2482,-0.3154,-0.1322,1.2561,-0.3794,-0.1528,1.2149,-0.3637,-0.1428,1.2765,-0.3736,-0.1455,1.2652,-0.2555,-0.0752,1.2487,-0.2761,-0.098,1.3189,-0.2494,-0.0766,1.2851,-0.251,-0.0811,1.2911,-0.321,-0.1354,1.3031,-0.2394,-0.0853,1.3205,-0.2394,-0.0853,1.3205,-0.2805,-0.0963,1.3221,-0.3115,-0.1225,1.3381,-0.3115,-0.1225,1.3381,-0.3233,-0.1209,1.3084,-0.3681,-0.1543,1.3286,-0.3681,-0.1543,1.3286,-0.3718,-0.1379,1.2804,-0.405,-0.1515,1.2474,-0.3968,-0.1652,1.2451,-0.4103,-0.165,1.2568,-0.4137,-0.1622,1.2571,-0.4126,-0.1699,1.2719,-0.4126,-0.1699,1.2719,-0.3878,-0.151,1.2667,-0.4318,-0.1691,1.218,-0.4306,-0.1735,1.2149,-0.407,-0.1322,1.1728,-0.3988,-0.1482,1.1701,-0.3796,-0.1304,1.1766,-0.4361,-0.154,1.1733,-0.4262,-0.1591,1.1741,-0.4464,-0.1746,1.1817,-0.4675,-0.1712,1.1882,-0.4568,-0.1933,1.1824,-0.4104,-0.1381,1.1318,-0.4036,-0.1481,1.1314,-0.3896,-0.1295,1.1545,-0.3771,-0.1273,1.1621,-0.3727,-0.1416,1.1716,-0.3021,-0.061,1.2714,-0.4241,-0.1105,1.2499,-0.3855,-0.0878,1.2532,-0.4987,-0.1479,1.2677,-0.489,-0.1147,1.2668,-0.4554,-0.1207,1.2582,-0.5213,-0.1799,1.2217,-0.4,-0.1271,1.2054,-0.3129,-0.0523,1.2318,-0.3762,-0.0714,1.2173,-0.313,-0.0492,1.2254,-0.3038,-0.0529,1.2688,-0.4696,-0.1252,1.158,-0.5207,-0.1511,1.1135,-0.4974,-0.1419,1.2668,-0.4849,-0.1403,1.3046,-0.3874,-0.0856,1.2134,-0.368,-0.0725,1.1995,-0.3327,-0.0444,1.1863,-0.3248,-0.0491,1.1985,-0.3357,-0.0486,1.1696,-0.3839,-0.0786,1.1693,-0.3809,-0.069,1.1715,-0.4161,-0.093,1.1464,-0.4717,-0.1228,1.1553,-0.3357,-0.0533,1.0993,-0.3346,-0.0503,1.1016,-0.3899,-0.1103,1.1548,-0.3278,-0.0479,1.1511,-0.3278,-0.0479,1.1511,-0.548,-0.1731,1.3082,-0.5369,-0.1657,1.2951,-0.538,-0.1663,1.2948,-0.5329,-0.1648,1.1463,-0.5623,-0.1821,1.2726,-0.5627,-0.1715,1.2709,-0.5603,-0.18,1.2811,-0.5632,-0.1779,1.2865,-0.5692,-0.1908,1.1619,-0.5404,-0.1476,1.1456,-0.5654,-0.1707,1.1378,-0.5649,-0.1722,1.1375,-0.5985,-0.1872,1.2181,-0.5985,-0.1918,1.2177,-0.6001,-0.1967,1.1745,-0.6039,-0.1889,1.178,-0.5679,-0.1738,1.1164,-0.5679,-0.1738,1.1164,-0.5831,-0.1817,1.1227,-0.5815,-0.1828,1.1226,-0.6324,-0.2013,1.1276,-0.6216,-0.1917,1.1554,-0.6382,-0.2074,1.1188,-0.6805,-0.2252,1.0736,-0.6728,-0.2266,1.0637,-0.6814,-0.2294,1.072,-0.6878,-0.2203,1.0567,-0.6835,-0.2359,1.0553,-0.6719,-0.2176,1.059,-0.657,-0.222,1.0662,-0.4615,-0.0445,0.8396,-0.4688,-0.0644,0.8378,-0.4522,-0.042,0.8153,-0.5206,-0.0492,0.8312,-0.4127,-0.0327,0.8004,-0.4145,-0.0289,0.7973,-0.4446,-0.0236,0.7613,-0.4514,-0.0462,0.8086,-0.495,-0.0449,0.7903,-0.4851,-0.0611,0.7789,-0.4414,-0.0284,0.7625,-0.5295,-0.0808,0.7668,-0.5317,-0.0837,0.7685,-0.5582,-0.095,0.7866,-0.553,-0.0881,0.7797,-0.4758,-0.0207,0.7134,-0.449,-0.0298,0.7514,-0.447,-0.0355,0.7462,-0.4784,-0.0394,0.6837,-0.4798,-0.0423,0.6817,-0.3776,-0.0205,0.8752,-0.4478,-0.0504,0.8836,-0.3763,-0.0235,0.8793,-0.3998,-0.0252,0.8371,-0.4001,-0.0254,0.8352,-0.44,-0.0443,0.8471,-0.5049,-0.0583,0.8618,-0.5823,-0.0733,0.8588,-0.5669,-0.0931,0.7988,-0.5715,-0.1009,0.7956,-0.6319,-0.1244,0.7776,-0.4973,-0.0791,0.8838,-0.4956,-0.0807,0.8831,-0.6658,-0.1328,0.8496,-0.6792,-0.1617,0.9116,-0.695,-0.1596,0.8862,-0.6494,-0.1378,0.811,-0.6421,-0.1515,0.8063,-0.6434,-0.1344,0.795,-0.6695,-0.1469,0.7999,-0.6723,-0.1556,0.7992,-0.6202,-0.1203,0.9388,-0.6088,-0.1382,0.9707,-0.5155,-0.0922,0.9193,-0.5181,-0.0863,0.9184,-0.5159,-0.0951,0.962,-0.6045,-0.1393,0.9715,-0.6029,-0.1403,1.0089,-0.6029,-0.1403,1.0089,-0.5564,-0.1159,0.9955,-0.5544,-0.1185,0.9948,-0.5196,-0.1002,0.9685,-0.5126,-0.107,1.0041,-0.5126,-0.107,1.0041,-0.6558,-0.1531,0.9255,-0.662,-0.1572,0.9128,-0.708,-0.1708,0.8951,-0.7108,-0.1801,0.912,-0.7108,-0.1801,0.912,-0.7045,-0.1746,0.8953,-0.687,-0.1764,0.8847,-0.6527,-0.1556,0.9277,-0.6694,-0.1689,0.9859,-0.6694,-0.1689,0.9859,-0.6804,-0.15,0.8079,-0.7018,-0.1634,0.7987,-0.7055,-0.1644,0.798,-0.7321,-0.1796,0.8023,-0.7321,-0.1796,0.8023,-0.7568,-0.1729,0.8058,-0.7465,-0.1997,0.8004,-0.7219,-0.1758,0.8468,-0.7205,-0.181,0.8433,-0.7009,-0.2499,1.3315,-0.6975,-0.2584,1.3321,-0.642,-0.2239,1.314,-0.6436,-0.2239,1.3156,-0.6821,-0.2425,1.3006,-0.6821,-0.2425,1.3006,-0.6007,-0.2033,1.2861,-0.656,-0.2275,1.2851,-0.6586,-0.2295,1.2873,-0.6027,-0.1938,1.2875,-0.6168,-0.154,0.9647,-0.5155,-0.111,0.8328,-0.6106,-0.1256,0.7815,-0.452,-0.0462,0.7097,-0.6597,-0.1641,0.8539,-0.6766,-0.1417,0.7536,-0.6702,-0.1542,0.7541,-0.6563,-0.1351,0.7839,-0.0242,-0.0693,1.8058,-0.0403,-0.0752,1.8065,-0.0576,-0.0827,1.8158,-0.0408,-0.0889,1.7868,0.0039,-0.0496,1.8013,0.0079,-0.0517,1.8102,-0.0297,-0.0651,1.7681,-0.0075,-0.0533,1.7709,0.0014,-0.0525,1.7872,-0.0231,-0.0676,1.7877,-0.0065,-0.057,1.77,-0.0192,-0.0425,1.7455,-0.0482,-0.0668,1.7621,-0.0155,-0.0545,1.7413,-0.0319,-0.0633,1.7685,-0.0667,-0.0962,1.8209,-0.0663,-0.0922,1.8405,-0.0745,-0.0927,1.8251,-0.0766,-0.0904,1.8257,-0.0907,-0.1024,1.7975,-0.0742,-0.0771,1.772,-0.1031,-0.104,1.8319,-0.1,-0.0841,1.76,-0.0716,-0.0749,1.7729,-0.0436,-0.0643,1.7589,-0.1034,-0.0916,1.7726,-0.1324,-0.1042,1.7918,-0.132,-0.102,1.7915,-0.1234,-0.1073,1.8097,-0.1055,-0.086,1.7755,-0.1185,-0.094,1.7725,-0.122,-0.0994,1.7728,-0.1864,-0.1085,1.7519,-0.1289,-0.0951,1.7703,-0.123,-0.0924,1.7651,-0.1535,-0.1074,1.7723,-0.1825,-0.1149,1.7503,-0.0961,-0.0996,1.842,-0.0934,-0.1049,1.8471,-0.0908,-0.101,1.8414,-0.105,-0.1026,1.8344,-0.1044,-0.1045,1.8607,-0.1022,-0.1128,1.857,-0.121,-0.1051,1.8405,-0.1231,-0.1159,1.8435,-0.133,-0.123,1.855,-0.1584,-0.1313,1.8694,-0.1251,-0.1011,1.8118,-0.1554,-0.1365,1.8628,-0.0881,-0.1016,1.8582,-0.1095,-0.084,1.7993,-0.1086,-0.0886,1.7588,-0.1144,-0.0843,1.7576,-0.0619,-0.0619,1.7967,-0.0103,0.0006,2.044,-0.0129,0.0013,2.0415,0.0195,-0.0013,2.0588,0.0116,-0.0074,2.069,0.0005,0.0012,2.0676,-0.0271,0.0012,2.0358,-0.0239,0.0007,2.0407,-0.0278,0.0008,2.0343,-0.0248,0.001,2.0371,0.0073,-0.0038,2.094,-0.0423,0.0058,2.0731,-0.0391,-0.0056,2.0741,0.0066,0.0045,2.0931,0.0249,0.0018,2.0982,0.0244,0.0005,2.0984,0.0577,-0.012,2.1174,0.0516,0.0081,2.1657,0.0522,-0.0041,2.1654,-0.0474,0.0069,2.1821,-0.048,-0.0037,2.1819,-0.1086,0.0054,2.1895,-0.1077,-0.0061,2.1891,-0.0624,0.0002,2.1539,-0.061,0.001,2.1526,-0.0095,-0.0005,2.134,-0.0098,0.002,2.134,0.1581,-0.0284,2.0117,0.1298,-0.0271,2.0604,0.1766,0.0007,2.0702,0.1052,-0.0141,2.1713,0.0766,0.0117,2.1944,0.0763,-0.0113,2.1943,0.1273,0.0006,1.9845,0.0984,0.0003,2.008,0.0684,0,2.031,0.067,-0.0002,2.0312,0.0527,0.0079,2.0486,0.0539,-0.0035,2.0508,0.097,0.0029,2.0076,0.0387,0.0009,2.0044,0.0398,0.0003,2.005,0.1578,0.0014,2.1472,0.1582,0.0004,2.147,0.1807,0.0053,2.1441,0.1798,-0.003,2.1428,0.1761,0.0095,2.1789,0.1764,-0.0063,2.1758,0.1527,-0.0005,2.1374,0.1981,-0.0221,2.0285,0.1765,0.0007,2.0702,0.1523,0.0028,2.1369,0.2423,0.0006,2.0214,0.2423,0.0006,2.0214,0.3195,0.0036,1.9868,0.3192,-0.0022,1.9858,0.2743,0.0035,1.9483,0.2159,-0.0025,1.9989,0.2134,0.0025,1.9985,0.1252,0.0016,1.9852,0.2746,0.002,1.9486,0.1803,0.0028,1.9728,0.1807,-0.0017,1.9726,0.2201,0.0095,1.8996,0.2221,-0.01,1.9007,0.1844,-0.0039,1.8721,0.1862,0.0043,1.873,0.2113,-0.003,1.9594,0.2111,0.0047,1.9597,0.2396,0.0022,1.9154,0.2381,0.0005,1.9149,0.267,-0.0003,1.9363,0.2681,0.0035,1.9385,0.1359,0.0013,2.1397,0.1357,0.0006,2.1397,0.1377,0.0073,2.1726,0.1376,-0.0053,2.173,0.1411,-0.0024,2.1915,0.1413,0.0042,2.1916,0.0945,0.002,2.2237,0.0968,0.0015,2.2281,0.1151,0.0057,2.3287,0.1152,-0.0038,2.3278,0.1277,-0.0019,2.3043,0.1285,0.0014,2.3044,0.1323,0.0031,2.2076,0.1322,-0.0007,2.2076,0.1221,0.0053,2.3371,0.1224,-0.0029,2.3373,0.0511,0.0132,2.1225,0.1363,0.0292,2.0492,0.1614,0.0081,2.1265,0.1051,0.0167,2.1713,0.1967,0.024,2.0288,0.1634,0.0305,2.0075,-0.1641,-0.0182,2.1777,-0.1982,0.0082,2.2129,-0.198,-0.0001,2.213,-0.2086,0.0185,2.2099,-0.2091,-0.0114,2.2092,-0.1125,0.0146,2.1786,-0.1052,0.0087,2.2064,-0.1071,-0.0009,2.2067,-0.1761,0.0062,2.2624,-0.1772,0.0052,2.2563,-0.1262,0.0025,2.4155,-0.1391,0.0055,2.4304,-0.1393,0.0023,2.4291,-0.1166,0.0046,2.3937,-0.1169,0.0048,2.3931,-0.1258,0.0066,2.4154,-0.1225,0.0031,2.3746,-0.1226,0.0066,2.3746,-0.1212,0.0068,2.2308,-0.1215,0.003,2.2307,-0.1257,0.011,2.4402,-0.1252,-0.0014,2.4405,-0.0898,0.0074,2.1224,-0.0892,0.0021,2.1233,-0.0807,0.0034,2.1379,-0.0812,0.0052,2.138,-0.1102,-0.0077,2.1762,-0.1152,0.005,2.1277,-0.1154,0.0037,2.1278,-0.1271,-0.0369,1.9999,-0.053,0.0046,2.1221,-0.0546,0.0021,2.1216,-0.0546,0.0068,2.0312,-0.0569,0.003,2.0243,-0.2375,-0.016,2.0993,-0.049,0.0028,2.0052,-0.0494,0.0057,2.0052,-0.2493,0.0142,2.1732,-0.2484,-0.0024,2.1727,-0.0909,-0.0282,1.8967,-0.1314,0.0037,1.8905,-0.0443,-0.0443,1.9079,-0.1465,0.0068,1.9016,0.1566,0.0084,1.8735,0.1577,0.0055,1.8756,0.0432,0.0039,1.9317,0.0432,0.0039,1.9317,-0.0203,-0.0273,1.945,-0.1404,0.0059,1.8934,-0.0075,-0.0016,1.8413,-0.0079,0.0101,1.8418,0.0292,0.0038,1.7725,0.0315,0.0062,1.7731,-0.0541,0.0071,1.8648,-0.0537,0.0005,1.8644,-0.0019,0.0068,1.9002,0.0009,0.0043,1.8884,0.0003,0.003,1.9091,0.0858,0.0085,1.8193,0.0865,0.006,1.8199,0.0742,0.0025,1.8022,0.076,0.0082,1.8054,-0.0311,-0.0193,1.7275,0.0006,0.0167,1.7509,0.0036,-0.0113,1.7523,-0.0544,0.0122,1.7125,-0.0554,-0.0039,1.7118,-0.092,0.0383,1.8934,-0.0276,0.0442,1.8847,-0.0314,0.0296,1.7273,-0.1223,0.0457,1.9906,-0.0247,0.0355,1.9482,0.1194,0.0273,1.8426,-0.0757,0.0152,2.1062,-0.0481,0.0074,2.1405,-0.0502,0.001,2.1378,-0.1642,0.0281,2.1775,-0.2455,0.0235,2.1051,-0.3146,0.0094,2.0626,-0.1817,0.0073,1.9266,-0.1794,0.0034,1.9269,-0.2703,0.0035,1.9289,-0.2718,0.0043,1.928,-0.2254,0.0029,1.9656,-0.2278,0.0023,1.966,-0.2466,0.0096,1.9976,-0.2474,-0.002,1.9974,-0.3699,0.0044,1.9813,-0.3517,0.0049,1.9871,-0.3478,0.0038,1.9907,-0.3108,0.0032,2.0187,-0.3062,0.0039,2.0176,-0.2767,0.0068,2.0034,-0.2748,0.003,2.0028,-0.3747,0.0055,1.9773,-0.3745,0.0042,1.9774,-0.3702,0.0062,1.9829,-0.3686,0.0041,1.9865,-0.3309,0.0048,2.0256,-0.3303,0.0049,2.0258,-0.3113,-0.0002,2.0626,-0.2923,0.0056,2.0716,-0.2931,0.0037,2.072,-0.396,0.005,2.0337,-0.391,-0.0057,2.0382,-0.388,0.0041,2.0468,-0.3407,0.0042,2.0595,-0.3416,0.0049,2.0595,-0.3713,0.0027,2.1928,-0.374,0.0059,2.1938,-0.4244,0.0046,2.2136,-0.4244,0.0046,2.2136,-0.4887,-0.0062,2.2189,-0.4899,0.0112,2.2197,-0.422,0.0035,2.1628,-0.42,0.0043,2.1607,-0.3428,0.0019,2.1286,-0.3434,0.0063,2.1286,-0.3652,-0.0032,1.8277,-0.366,-0.0024,1.8276,-0.3653,-0.0035,1.8144,-0.3669,-0,1.8123,-0.4031,0.0049,1.847,-0.405,-0.0103,1.8465,-0.3882,-0.0021,1.8069,-0.3869,-0.0008,1.8073,-0.3501,-0.0421,1.7043,-0.3388,-0.003,1.8259,-0.3376,0.0003,1.837,-0.3051,0.0003,1.7564,-0.3053,-0.0028,1.7548,-0.4675,-0.0192,1.7386,-0.291,-0.0019,1.7393,-0.291,-0.0013,1.741,-0.5074,0.011,1.7913,-0.5063,-0.0041,1.7907,-0.4902,0.0106,1.8377,-0.4885,-0.0092,1.832,-0.2823,-0.0316,1.6403,-0.3116,0.0041,1.6159,-0.2538,-0.0508,1.6662,-0.1022,-0.023,1.6789,-0.0856,-0.0077,1.7157,-0.0864,-0.0213,1.7274,-0.1934,-0.0026,1.7187,-0.2472,-0.0338,1.703,-0.197,-0.0021,1.6304,-0.1975,0.0054,1.6313,-0.1433,0.0016,1.5929,-0.1404,0.0063,1.5966,-0.2417,0.0044,1.6313,-0.2413,0.0001,1.631,-0.2156,0.0017,1.6778,-0.2123,-0.0038,1.679,-0.1177,0.0003,1.6513,-0.1179,0.0009,1.6507,-0.1214,-0.0033,1.6303,-0.1203,0.0039,1.6358,-0.1724,-0.0201,1.535,-0.1574,0.0108,1.5647,-0.1553,-0.0067,1.5674,-0.1831,0.0114,1.5163,-0.1831,0.0016,1.5162,-0.492,-0.0116,2.003,-0.4904,-0.0082,2.0042,-0.5182,-0.0029,2.0262,-0.4432,-0.0249,1.8252,-0.4315,-0.002,1.8829,-0.4318,-0.0049,1.8826,-0.4119,-0.0073,1.8696,-0.4124,0.0007,1.8696,-0.4853,-0.0013,1.8855,-0.4836,-0.0019,1.8806,-0.518,-0.0135,2.0246,-0.5146,-0.0041,2.0393,-0.5148,-0.0129,2.0393,-0.6054,0.0037,1.7586,-0.6315,0.0007,1.7577,-0.7061,0.0147,1.7344,-0.6545,0.0069,1.7545,-0.7059,0.0049,1.7338,-0.6341,0.0071,1.7171,-0.6304,0.0079,1.7159,-0.565,0.0138,1.7171,-0.5611,0.0062,1.7219,-0.4993,0.0082,1.6972,-0.5002,0.0067,1.6972,-0.5122,0.0027,1.6831,-0.5205,0.0121,1.6815,-0.5334,0.0083,1.6689,-0.4632,0.0091,1.6513,-0.4606,0.0057,1.6515,-0.4952,0.006,1.6502,-0.4905,0.007,1.651,-0.5118,0.0093,1.6144,-0.5125,0.0087,1.6475,-0.5118,0.0086,1.6479,-0.5655,0.0154,1.6317,-0.5624,0.0028,1.634,-0.5255,0.012,1.6007,-0.5261,0.0101,1.5971,-0.527,0.0117,1.5945,-0.5132,0.0108,1.6107,-0.3599,0.0046,1.6303,-0.3184,0.0062,1.6203,-0.3621,0.0082,1.629,-0.4304,0.0085,1.5961,-0.4295,0.0078,1.5977,-0.4093,0.005,1.6424,-0.4119,0.0044,1.6415,-0.4376,0.0106,1.6582,-0.4386,0.0005,1.657,-0.3405,-0.0099,1.8403,-0.3637,-0.0039,1.8835,-0.3691,-0.0026,1.8502,-0.3665,0.0014,1.8533,-0.3624,-0.0104,1.8761,-0.2482,0.0332,1.7066,-0.349,0.0095,1.8041,-0.2505,0.0545,1.6701,-0.4431,0.0243,1.8268,-0.3477,0.0455,1.7054,-0.4668,0.0268,1.7407,-0.2805,0.0384,1.6421,-0.1714,0.0325,1.5369,-0.4999,0.0181,1.6727,-0.3682,-0.0016,1.4121,-0.3702,0.0013,1.4107,-0.3342,-0.0016,1.3999,-0.3277,-0.0043,1.3957,-0.3461,-0.034,1.4781,-0.4296,-0.0024,1.3891,-0.4287,-0.0027,1.3905,-0.4085,0.0004,1.4271,-0.4107,-0.0002,1.4266,-0.432,0.0104,1.4388,-0.4318,-0.0014,1.4429,-0.4903,0.0038,1.4722,-0.4499,0.0023,1.4398,-0.4507,-0.0088,1.5162,-0.4807,0.0093,1.482,-0.4806,0.009,1.482,-0.5355,0.017,1.5032,-0.2677,-0.0296,1.4714,-0.4165,-0.0037,1.5856,-0.5314,0.0116,1.5076,-0.3029,0.0074,1.5071,-0.352,0.0167,1.5684,-0.3506,0.014,1.5707,-0.3691,0.0156,1.5656,-0.3704,0.0146,1.5652,-0.3803,0.0244,1.5977,-0.4662,0.0042,1.5629,-0.4569,0.012,1.5935,-0.4779,0.0119,1.5602,-0.3504,0.0166,1.5812,-0.3029,0.0078,1.5071,-0.218,0.0026,1.474,-0.127,-0.0165,1.4731,-0.1577,-0.0103,1.4038,-0.1276,-0.0028,1.4592,-0.2386,0.0023,1.443,-0.2366,-0.003,1.4423,-0.2552,-0.0389,1.4284,-0.3001,-0.0333,1.4169,-0.1572,-0.0032,1.4072,-0.2649,-0.0022,1.4035,-0.2648,-0.0055,1.4038,-0.2148,-0.0156,1.3042,-0.1918,-0.0058,1.3384,-0.1898,-0.0189,1.3425,-0.2185,-0.0101,1.2985,-0.2229,-0.0076,1.3982,-0.223,-0.0022,1.3981,-0.1661,0.0139,1.3779,-0.1659,-0.0292,1.3813,-0.4669,0.0354,1.7588,-0.4648,0.0403,1.7591,-0.461,0.0414,1.7706,-0.4611,0.0341,1.7717,-0.4546,0.0372,1.7543,-0.4438,0.0299,1.7395,-0.4428,0.0361,1.739,-0.4036,0.0203,1.629,-0.4035,0.0235,1.6299,-0.3855,0.0175,1.618,-0.3863,0.0244,1.6169,-0.4565,0.027,1.5955,-0.4492,0.0222,1.6208,-0.449,0.0216,1.619,-0.3812,0.0123,1.5992,-0.3265,0.0195,1.5877,-0.3493,0.0161,1.5815,-0.3273,0.0154,1.5806,-0.3445,0.0114,1.615,-0.3508,0.0206,1.6025,-0.3438,0.0236,1.6232,-0.4816,-0.0031,1.4481,-0.4922,0.0045,1.4418,-0.494,0.0022,1.4148,-0.5072,0.0015,1.4025,-0.4959,0.0018,1.41,-0.508,-0.0005,1.3998,-0.509,0.0005,1.3974,-0.4744,0.0034,1.4423,-0.4981,0.0111,1.4697,-0.5099,0.007,1.461,-0.5396,0.0084,1.4319,-0.5367,-0.002,1.4351,-0.4962,0.0165,1.5517,-0.6549,0.0205,1.527,-0.5973,0.0118,1.5092,-0.5937,0.0125,1.5075,-0.6547,0.0122,1.5277,-0.5867,0.0213,1.5423,-0.5907,0.0117,1.5427,-0.4502,0.0317,1.5123,-0.299,0.0298,1.4095,-0.2533,0.0366,1.4206,-0.2056,0.0106,1.3139,-0.268,0.0363,1.4647,-0.3453,0.0441,1.4691,-0.337,0.0244,1.5589,-0.416,0.0401,1.581,-0.5967,-0.0142,1.4368,-0.5695,0.016,1.4455,-0.5677,0.0038,1.4486,-0.5724,0.0102,1.4683,-0.5735,0.0176,1.4667,-0.5545,0.0046,1.4125,-0.5546,0.0036,1.4127,-0.5214,-0.0404,1.3314,-0.5373,0.0102,1.4148,-0.537,0.0061,1.4164,-0.5138,0.0133,1.4279,-0.5252,0.0191,1.4579,-0.5155,0.0152,1.4295,-0.487,0.0064,1.3647,-0.4861,0.0021,1.3596,-0.6246,-0.0328,1.3677,-0.6398,0.0096,1.4438,-0.636,-0.0148,1.4492,-0.6319,0.01,1.4856,-0.6305,0.0084,1.4827,-0.6361,0.0254,1.592,-0.6613,0.0312,1.6018,-0.6557,-0.0063,1.4075,-0.6531,-0.0178,1.4101,-0.6355,0.0336,1.5826,-0.6335,0.0286,1.5716,-0.5863,0.0179,1.4798,-0.5855,0.0122,1.4809,-0.6576,0.0256,1.6033,-0.6554,0.0389,1.6131,-0.6538,0.0304,1.6155,-0.7659,-0.0437,1.3594,-0.7641,-0.0431,1.3584,-0.7078,-0.0288,1.3524,-0.7059,-0.0417,1.3551,-0.8274,-0.0436,1.3789,-0.8243,-0.0556,1.3815,-0.7602,-0.029,1.3919,-0.76,-0.0384,1.3936,-0.6527,-0.0305,1.3309,-0.6539,-0.0325,1.3316,-0.6611,-0.038,1.3213,-0.4755,0.001,1.3479,-0.4761,0.003,1.3473,-0.4692,-0.0392,1.2698,-0.5018,-0.0271,1.2483,-0.4409,-0.0419,1.2925,-0.3308,-0.0021,1.2571,-0.3033,0.0216,1.3118,-0.3007,0.0076,1.3235,-0.3944,0.0092,1.322,-0.4368,-0.0218,1.3199,-0.5062,-0.0241,1.2509,-0.395,-0.0105,1.25,-0.397,-0.0039,1.2496,-0.347,-0.0111,1.2185,-0.3442,0.0237,1.2261,-0.4386,-0.0117,1.2539,-0.4377,-0.0157,1.2548,-0.415,0.0005,1.2901,-0.4121,-0.0038,1.2922,-0.3322,0.0084,1.2581,-0.3333,0.0052,1.247,-0.3843,-0.0268,1.1585,-0.3642,-0.0084,1.1914,-0.3603,-0.0234,1.1966,-0.4401,-0.0243,1.2043,-0.4382,-0.0264,1.2036,-0.3837,-0.0269,1.1591,-0.5369,0.0108,1.4281,-0.5375,0.0112,1.4281,-0.5326,0.0089,1.4629,-0.54,0.0172,1.4502,-0.5349,0.022,1.4745,-0.5238,0.0173,1.454,-0.6634,-0.0417,1.2909,-0.6633,-0.0416,1.291,-0.664,-0.0475,1.2648,-0.6481,-0.0401,1.2916,-0.6768,-0.052,1.2524,-0.6657,-0.0491,1.2602,-0.6764,-0.0527,1.2557,-0.6782,-0.0536,1.2479,-0.6779,-0.0545,1.2482,-0.676,-0.0531,1.2519,-0.6453,-0.0392,1.2919,-0.623,-0.0339,1.2894,-0.6213,-0.0362,1.2901,-0.6691,-0.0321,1.3185,-0.6808,-0.0399,1.3105,-0.7104,-0.046,1.2809,-0.7054,-0.058,1.2861,-0.5408,-0.0296,1.2639,-0.5802,-0.0324,1.2777,-0.5817,-0.033,1.2774,-0.6034,-0.0276,1.2924,-0.6025,-0.036,1.2941,-0.5421,-0.0264,1.2621,-0.5995,-0.0431,1.2408,-0.5985,-0.0433,1.2422,-0.6345,-0.0063,1.3619,-0.5253,0.0171,1.3131,-0.4478,0.0217,1.3108,-0.4766,0.0064,1.2569,-0.6021,0.018,1.4292,-0.6243,-0.0062,1.0455,-0.6249,-0.0004,1.0427,-0.6263,-0.0046,1.0352,-0.627,-0.0027,1.0359,-0.5964,-0.0026,1.0432,-0.5917,-0.0012,1.0658,-0.6189,-0.0046,1.0842,-0.6192,0.0041,1.0812,-0.6035,0.0039,1.0463,-0.6051,-0.0026,1.0545,-0.5703,-0.0096,0.9265,-0.5687,-0.0096,0.9276,-0.6202,-0.0105,0.9137,-0.5671,-0.0041,1.0155,-0.5676,-0.0032,1.0159,-0.5814,-0.0073,1.0198,-0.5817,-0.0005,1.0196,-0.5846,-0.0043,1.032,-0.5845,-0.0029,1.0315,-0.6213,-0.0119,0.9142,-0.6281,-0.0102,0.944,-0.6282,-0.0095,0.9441,-0.6227,-0.0139,0.9333,-0.6257,-0.0077,0.9316,-0.6265,-0.0082,0.927,-0.6266,-0.0108,0.9308,-0.6285,-0.0112,0.9293,-0.6466,-0.0056,0.9083,-0.643,-0.0152,0.9165,-0.652,-0.0143,0.9041,-0.6513,-0.0158,0.9365,-0.6518,-0.0063,0.936,-0.6683,-0.0021,0.9392,-0.6675,-0.0205,0.9401,-0.6566,0.0008,0.9594,-0.6652,-0.0114,1.0032,-0.6659,-0.0017,1.003,-0.6768,-0.0157,0.9762,-0.6769,-0.0018,0.9755,-0.7626,-0.0127,0.9202,-0.7627,-0.0164,0.9204,-0.7709,-0.0124,0.915,-0.7707,-0.0186,0.9157,-0.7485,-0.0158,0.9152,-0.7484,-0.0127,0.9147,-0.7682,-0.0145,0.924,-0.7682,-0.0149,0.9239,-0.5903,-0.0008,1.0784,-0.5907,0.0019,1.0736,-0.7074,-0.0036,1.0778,-0.7074,-0.0036,1.0778,-0.7136,0.0038,1.1074,-0.7139,-0.0064,1.1087,-0.6501,-0.0096,1.0536,-0.6503,0.0027,1.0528,-0.6876,-0.0022,1.0514,-0.6881,-0.007,1.0524,-0.5396,0.0135,0.9559,-0.5005,-0.0077,0.9478,-0.5007,-0.0049,0.9471,-0.4401,0.0004,0.932,-0.4266,0.0019,0.9653,-0.4389,-0.0058,0.9367,-0.4265,-0.01,0.9678,-0.516,-0.0055,0.9807,-0.516,-0.0044,0.98,-0.5436,-0.0055,0.9967,-0.5434,-0.0033,0.996,-0.4627,-0.0051,0.8902,-0.4824,-0.019,0.8507,-0.4849,-0.0023,0.8477,-0.5357,0.0071,0.9227,-0.4635,-0.0132,0.8905,-0.5547,-0.0015,1.0406,-0.5542,-0.0019,1.0411,-0.5115,-0.0099,0.9191,-0.5113,-0.0058,0.917,-0.4525,-0.0257,0.9057,-0.4529,0.011,0.9025,-0.4837,-0.0046,0.927,-0.4837,-0.0097,0.9272,-0.6405,-0.0216,0.972,-0.5685,-0.0266,0.9687,-0.5326,-0.0305,0.9404,-0.8236,-0.0099,0.8328,-0.8241,-0.0076,0.8297,-0.8224,-0.0073,0.8333,-0.8255,-0.0102,0.832,-0.8229,-0.0093,0.8166,-0.8235,-0.016,0.8401,-0.8444,-0.0035,0.8183,-0.8469,-0.0177,0.8179,-0.8252,-0.011,0.8158,-0.7731,-0.0098,0.819,-0.7733,-0.0097,0.8189,-0.6876,-0.0053,0.7555,-0.7177,-0.0176,0.7225,-0.7197,0.0015,0.7222,-0.7388,0.0093,0.8163,-0.689,-0.0128,0.7549,-0.7258,-0.0075,0.7947,-0.7267,-0.0121,0.7951,-0.7482,0.0079,0.844,-0.8219,-0.0095,0.8445,-0.8262,0.0017,0.8708,-0.7953,-0.009,0.9236,-0.8415,-0.014,0.9055,-0.8413,-0.007,0.9051,-0.8547,-0.0132,0.9671,-0.8546,-0.0073,0.9673,-0.7954,-0.008,0.9225,-0.82,-0.0053,0.948,-0.8211,-0.0129,0.9471,-0.7937,-0.0132,0.9315,-0.7158,-0.0091,0.8558,-0.7185,-0.0104,0.8589,-0.6748,-0.0288,0.7665,-0.6747,0.0104,0.7653,-0.6976,-0.0077,0.7958,-0.6986,-0.0125,0.796,-0.7091,-0.0112,0.8195,-0.709,-0.0081,0.8194,-0.6398,-0.0092,0.8127,-0.6564,-0.015,0.7904,-0.6569,-0.0034,0.7894,-0.6392,-0.0132,0.814,-0.8579,-0.0024,0.8477,-0.8577,-0.0167,0.8468,-0.8592,-0.0173,0.8836,-0.8592,-0.0014,0.8839,-0.8782,-0.0107,0.8694,-0.8777,-0.0103,0.8689,-0.9364,-0.0116,0.8448,-0.9365,-0.0066,0.8444,-0.8433,-0.0141,0.8427,-0.8435,-0.0057,0.8428,-0.9531,-0.0058,0.854,-0.9537,-0.0139,0.854,-0.9596,-0.0131,0.8485,-0.9598,-0.007,0.8482,-0.7753,-0.0041,0.9322,-0.7546,-0.0111,0.9574,-0.7748,-0.0156,0.9313,-0.7569,-0.0071,0.9536,-0.7921,-0.0073,0.9333,-0.7795,-0.0135,0.9689,-0.7802,-0.0052,0.9667,-0.7343,-0.0095,0.8766,-0.75,-0.0101,0.8962,-0.7503,-0.0092,0.8968,-0.762,-0.0147,0.9054,-0.7617,-0.0041,0.906,-0.7342,-0.0111,0.8775,-0.733,-0.0099,0.9167,-0.7335,-0.0094,0.9164,-0.7971,-0.0255,0.8731,-0.7451,-0.0274,0.8419,-0.8473,-0.0194,0.8622,-0.864,-0.0078,1.0121,-0.8642,-0.0129,1.0122,-0.8367,-0.0095,0.9807,-0.8359,-0.0098,0.98,-0.9943,-0.0359,0.6753,-1.0281,-0.0394,0.6727,-0.9982,-0.0368,0.6939,-0.9899,-0.0327,0.6786,-1.0142,-0.0404,0.6864,-1.0249,-0.0345,0.6766,-0.9997,-0.0388,0.6955,-0.9887,-0.0382,0.6994,-0.9898,-0.0358,0.6986,-0.9267,-0.0013,0.7374,-0.9928,-0.04,0.7139,-0.993,-0.0391,0.7143,-1.0243,-0.0328,0.7427,-0.9254,-0.0239,0.6893,-0.9258,-0.0236,0.689,-1.0204,-0.0482,0.7085,-1.0219,-0.0387,0.7103,-0.8869,0.0128,0.7174,-0.8588,-0.0218,0.7449,-0.8122,0.0128,0.6219,-0.8479,-0.0007,0.5744,-0.8529,0.0189,0.5766,-0.892,0.0065,0.6798,-0.8585,-0.0227,0.7462,-0.8288,-0.0018,0.6698,-0.8282,-0.0064,0.6689,-0.7999,0.0256,0.637,-0.7945,-0.0115,0.6316,-0.8436,-0.0126,0.6976,-0.844,-0.0099,0.6979,-0.8627,-0.0107,0.6667,-0.8629,-0.0068,0.665,-0.8132,0.005,0.6164,-0.7574,0.005,0.6966,-0.7747,0.0012,0.6671,-0.7775,0.0111,0.6663,-0.7563,0.0012,0.6964,-0.9595,-0.0494,0.8305,-0.9621,-0.0523,0.8164,-0.9621,-0.0518,0.8165,-0.9923,-0.0656,0.8454,-0.9809,-0.0346,0.7893,-0.9945,-0.061,0.8423,-1.0108,-0.0684,0.8843,-1.0341,-0.0747,0.8603,-1.0353,-0.0676,0.8617,-1.0513,-0.0777,0.9214,-1.0497,-0.09,0.9197,-1.0129,-0.07,0.8844,-1.0197,-0.063,0.792,-1.021,-0.0534,0.7927,-1.0417,-0.0407,0.7164,-1.0382,-0.0558,0.7144,-1.0422,-0.064,0.7621,-1.044,-0.0481,0.7636,-1.1608,-0.0715,0.7116,-1.1389,-0.0602,0.7048,-1.1399,-0.0587,0.7023,-1.0716,-0.0583,0.7395,-1.0882,-0.0586,0.7335,-1.1613,-0.064,0.7129,-1.1675,-0.071,0.7044,-1.1689,-0.0649,0.7052,-0.9367,-0.0427,0.8303,-0.9345,-0.0563,0.8275,-0.9106,-0.0514,0.8673,-0.9139,-0.0505,0.8551,-0.9114,-0.0491,0.8645,-0.9577,-0.0561,0.8317,-0.9432,-0.061,0.876,-0.9451,-0.053,0.8743,-0.8793,-0.0283,0.7662,-0.9009,-0.0355,0.7884,-0.9013,-0.0355,0.7899,-0.916,-0.0459,0.7984,-0.9171,-0.0324,0.8026,-0.8787,-0.0308,0.7676,-0.8801,-0.0371,0.8164,-0.8809,-0.0367,0.8153,-0.9814,-0.0639,0.7949,-1.0184,-0.0654,0.737,-0.8866,-0.053,0.7179,-0.875,-0.0479,0.6833,-1.038,-0.0097,0.6588,-1.0301,-0.0186,0.703,-1.0296,-0.0129,0.7041,-1.0243,-0.0133,0.7108,-1.0243,-0.0179,0.7108,-1.0205,-0.0162,0.6867,-1.0188,-0.0156,0.6861,-1.0169,-0.0101,0.6161,-1.0182,0.0016,0.6158,-1.059,-0.0008,0.6235,-1.0586,-0.0086,0.6203,-1.035,-0.0207,0.6071,-1.0415,-0.0072,0.6462,-1.0096,-0.0034,0.6038,-1.01,-0.0065,0.6057,-1.0098,-0.0045,0.5822,-1.1546,-0.0007,0.6202,-1.1572,-0.0089,0.6206,-1.201,-0.0093,0.6263,-1.2018,-0.0017,0.6269,-1.1682,-0.0052,0.5983,-1.1663,-0.0044,0.5963,-1.1329,-0.0004,0.5816,-1.1268,-0.005,0.5812,-1.0802,-0.012,0.5995,-1.079,0.0039,0.6003,-1.1008,-0.0021,0.5534,-1.1049,0.0005,0.5544,-1.1174,-0.0074,0.5513,-1.0656,-0.0029,0.4987,-1.0676,-0.0035,0.4989,-1.0792,0.0028,0.5124,-1.0808,-0.0096,0.5111,-1.1085,-0.0037,0.5249,-1.1094,0.0043,0.5295,-1.1531,-0.0004,0.5359,-1.1504,-0.0072,0.5363,-1.121,-0.0009,0.5289,-1.1346,0.001,0.5085,-1.1374,-0.0033,0.5053,-0.9769,-0.0032,0.5236,-1.0124,-0.0337,0.5125,-0.962,-0.0284,0.4902,-0.9995,-0.0014,0.5811,-0.9953,-0.0053,0.5808,-0.9917,-0.0045,0.588,-0.992,-0.004,0.5886,-0.9009,-0.0053,0.4249,-0.8659,0.007,0.4653,-0.865,-0.0113,0.4659,-0.9476,-0.0004,0.4688,-0.9462,-0.0037,0.4671,-0.989,-0.0343,0.4746,-1.019,-0.0027,0.4589,-0.8993,0.0051,0.4262,-1.0415,-0.0023,0.479,-1.0433,-0.0003,0.479,-1.0203,-0.0009,0.4619,-1.0886,-0.0018,0.479,-1.0876,-0.0021,0.4799,-0.9609,0.0018,0.3696,-0.9601,0.0004,0.3701,-0.9387,0.0029,0.3876,-0.9361,-0.0042,0.3891,-0.9735,-0.0006,0.448,-0.9733,-0.0024,0.4477,-0.946,-0.0027,0.4349,-0.9461,0.0006,0.4355,-0.9113,0.0141,0.4117,-0.9112,-0.0147,0.4098,-0.9813,-0.0115,0.6073,-0.988,-0.0033,0.6032,-0.9787,-0.0035,0.6158,-0.9773,-0.004,0.5843,-0.9778,-0.0045,0.5813,-0.9768,-0.003,0.5237,-1.0456,0.0204,0.564,-0.9908,0.0296,0.5015,-0.9878,0.0318,0.4755,-1.0329,0.0131,0.6155,-1.1824,0.0032,0.5528,-1.2108,-0.0052,0.5414,-1.1698,-0.0003,0.5238,-1.164,0.0016,0.436,-1.1658,-0.0005,0.4367,-1.2225,-0.0298,0.4289,-1.1683,0.0053,0.5225,-1.1823,0.0026,0.5531,-1.207,0.0075,0.5418,-1.2431,0.0011,0.5695,-1.2431,0.0011,0.5695,-1.2501,-0.0001,0.5475,-1.128,0.0102,0.4795,-1.1259,0.0029,0.4808,-1.2043,-0.0277,0.3906,-1.1553,0.0003,0.3943,-1.1486,0.0004,0.3652,-1.113,-0.0094,0.3041,-1.1097,0.0128,0.307,-1.2541,-0.0015,0.3896,-1.2454,-0.0014,0.3691,-1.2574,-0.0089,0.392,-1.2976,-0.0085,0.4441,-1.1673,-0.0102,0.3359,-1.2061,-0.0023,0.3262,-1.2097,-0.0068,0.3257,-1.178,-0.0046,0.2769,-1.1675,-0.0118,0.2818,-1.1588,0.0018,0.3301,-1.153,-0.0006,0.2872,-1.2276,-0.0057,0.264,-1.1945,-0.01,0.2705,-1.1937,-0.0017,0.2708,-1.2528,-0.0012,0.361,-1.2274,-0.0083,0.2667,-1.2893,-0.017,0.4974,-1.2923,-0.0045,0.4591,-1.2923,-0.0045,0.4591,-1.2987,-0.0025,0.5258,-1.2939,-0.0063,0.5382,-1.297,0.0018,0.5371,-1.3109,-0.0023,0.5605,-1.2787,0.0001,0.5511,-1.2793,0.0002,0.5529,-1.2995,0.0015,0.5277,-1.3287,-0.0026,0.4698,-1.3271,-0.0067,0.4701,-1.3729,-0.0026,0.5393,-1.3744,-0.0075,0.538,-1.3982,-0.0016,0.5251,-1.3976,-0.012,0.5253,-1.3544,-0.0062,0.5054,-1.3534,-0.0035,0.5052,-1.2494,0.0208,0.4264,-1.2966,-0.0044,0.4183,-1.2963,-0.005,0.4195,-1.1871,0.0217,0.3767,-1.1877,0.0153,0.4536,-1.252,0.0031,0.5493,-1.3437,-0.0107,0.4359,-1.3474,-0.0032,0.4362,-1.3229,-0.0158,0.4436,-1.2976,-0.0016,0.443,-1.5948,-0.0033,0.4407,-1.5934,-0.0078,0.4405,-1.5842,-0.007,0.4319,-1.6094,-0.0028,0.4254,-1.5849,-0.006,0.4329,-1.6122,-0.0066,0.4233,-1.5752,-0.0018,0.4567,-1.5765,-0.0098,0.4576,-1.6195,-0.0035,0.4528,-1.617,-0.0101,0.4525,-1.4865,-0.0274,0.3685,-1.4832,-0.0295,0.3914,-1.4651,-0.0022,0.4163,-1.5507,-0.0155,0.4612,-1.5155,-0.0038,0.3579,-1.5063,-0.0145,0.4888,-1.5871,-0.0082,0.4824,-1.5895,-0.0035,0.4833,-1.5628,-0.0042,0.501,-1.5445,0.0053,0.4886,-1.5868,-0.0035,0.5144,-1.5408,-0.0077,0.4907,-1.4738,-0.0001,0.474,-1.48,0.0019,0.4665,-1.4796,-0.0039,0.4676,-1.4584,-0.0015,0.4619,-1.4572,0.001,0.4658,-1.4663,-0.0002,0.4155,-1.4346,-0,0.371,-1.4294,-0.0009,0.3668,-1.3829,-0.0013,0.3365,-1.3838,-0.002,0.3346,-1.4508,0.0008,0.3549,-1.45,-0.0027,0.3537,-1.4162,0.0004,0.3133,-1.4162,0.0004,0.3133,-1.4295,0.0131,0.3001,-1.4293,-0.0146,0.2992,-1.4559,-0.0024,0.3263,-1.4559,0.0009,0.3266,-1.4776,-0.0001,0.3413,-1.4775,-0.0019,0.3411,-1.4777,0.0002,0.2722,-1.4567,0.0022,0.284,-1.4545,-0.0051,0.2849,-1.4791,0.0006,0.2716,-1.4829,0.0018,0.5671,-1.4784,-0.0034,0.55,-1.4781,0.0019,0.5495,-1.4883,-0.0032,0.4935,-1.491,0.0033,0.4928,-1.5222,0.0022,0.5041,-1.5231,-0.0039,0.5021,-1.4983,-0.002,0.5277,-1.4991,-0.0003,0.5283,-1.4838,0.0011,0.4823,-1.4832,-0.0026,0.4825,-1.5339,-0.0046,0.3811,-1.5171,-0.002,0.3617,-1.5358,-0.0032,0.381,-1.5764,-0.0058,0.3902,-1.5761,-0.0062,0.3904,-1.551,-0.0059,0.4026,-1.5527,-0.0064,0.4032,-1.5607,0.0017,0.4139,-1.5613,-0.0131,0.4132,-1.553,0.0068,0.4668,-1.5045,0.0135,0.4912,-1.5043,0.0243,0.4126,-1.4855,0.0261,0.3673,-1.4555,-0.0016,0.4869,-1.4741,-0.0017,0.4745,-1.4551,0.0002,0.4867,-1.7651,-0.0115,0.4458,-1.7668,-0.0099,0.4456,-1.8379,-0.0109,0.4638,-1.8474,-0.0095,0.4885,-1.8476,-0.0103,0.4886,-1.8076,-0.0121,0.4355,-1.8084,-0.0087,0.4363,-1.8554,-0.0137,0.4842,-1.8564,-0.0056,0.4842,-1.8491,-0.0167,0.468,-1.8313,-0.0126,0.461,-1.6292,-0.003,0.4195,-1.624,-0.0107,0.4252,-1.6053,-0.0104,0.421,-1.5941,-0.0112,0.428,-1.5942,-0.0091,0.4268,-1.6282,-0.0098,0.4124,-1.6422,-0.0059,0.4373,-1.6428,-0.0132,0.436,-1.6068,-0.0138,0.4583,-1.609,-0.0045,0.4567,-1.6536,-0.0105,0.4291,-1.6535,-0.0101,0.4292,-1.6573,-0.0094,0.469,-1.6827,0.0126,0.3094,-1.6327,-0.0097,0.3055,-1.7385,0.0013,0.4145,-1.6555,-0.0145,0.4715,-1.7156,-0.0007,0.4402,-1.7166,-0.0199,0.4405,-1.6994,-0.0106,0.4553,-1.6994,-0.0106,0.4553,-1.6908,-0.01,0.4827,-1.6908,-0.01,0.4827,-1.6742,-0.0116,0.5054,-1.6742,-0.0092,0.5053,-1.7082,-0.01,0.3137,-1.7442,-0.011,0.365,-1.7451,-0.0115,0.3627,-1.736,-0.0105,0.3762,-1.736,-0.0095,0.3764,-1.7567,-0.0155,0.3928,-1.7565,-0.0036,0.3912,-1.738,-0.0113,0.4385,-1.738,-0.0081,0.4386,-1.7405,-0.0099,0.4364,-1.7405,-0.0099,0.4364,-1.7404,-0.0097,0.44,-1.7404,-0.0097,0.44,-1.7636,0.0009,0.4103,-1.7738,-0.0098,0.4129,-1.7702,-0.0124,0.399,-1.7272,-0.0216,0.1887,-1.729,0.0035,0.1897,-1.6764,-0.0054,0.1942,-1.6785,-0.012,0.1948,-1.6819,-0.0075,0.2561,-1.6821,-0.0121,0.2572,-1.6631,0.012,0.2943,-1.6499,-0.0113,0.2651,-1.6499,-0.0082,0.2649,-1.5913,-0.0088,0.2094,-1.6225,-0.0167,0.2015,-1.6237,-0.0019,0.201,-1.5917,-0.0109,0.2092,-1.656,-0.0076,0.2356,-1.6566,-0.0126,0.2364,-1.6424,-0.0086,0.1978,-1.6578,0.0115,0.193,-1.67,-0.0119,0.193,-1.4831,-0.0035,0.5659,-1.4772,-0.0026,0.5718,-1.4776,0.0021,0.5713,-1.6341,-0.0089,0.3356,-1.6333,-0.0115,0.3359,-1.632,-0.0108,0.3059,-1.6049,-0.01,0.3709,-1.6059,-0.0096,0.3706,-1.6343,-0.0093,0.3656,-1.6337,-0.0092,0.3665,-1.6372,-0.0152,0.3844,-1.6362,-0.0031,0.3848,-1.645,-0.0083,0.5073,-1.6492,-0.0045,0.5554,-1.6493,-0.0164,0.5558,-1.6452,-0.0119,0.508,-1.644,0.0011,0.5331,-1.6419,-0.0164,0.533,-1.7513,-0.0106,0.3663,-1.7742,-0.0027,0.3707,-1.7663,-0.0113,0.3724,-1.7827,-0.0107,0.3719,-1.7628,-0.0115,0.3537,-1.7556,-0.0093,0.3498,-1.7083,-0.0098,0.3137,-1.7462,-0.0096,0.3674,-1.6662,-0.0305,0.3094,-1.6913,-0.0267,0.3912,-1.7385,-0.0219,0.4144,-1.8452,0.0022,0.4206,-1.8452,0.0006,0.4208,-1.8697,-0.0026,0.4194,-1.8692,0.0069,0.4187,-1.8318,-0.0109,0.4041,-1.8128,-0.0066,0.4015,-1.8133,0.0072,0.4,-1.8268,0.0035,0.429,-1.8254,0.0013,0.4294,-1.8096,0.0031,0.3869,-1.8097,-0.0054,0.3879,-1.8203,-0.0024,0.3706,-1.769,0.0011,0.478,-1.7766,0.0094,0.4767,-1.7807,-0.004,0.4538,-1.7799,0.009,0.4529,-1.791,0.0022,0.4251,-1.7907,0.0008,0.4258,-1.7775,0.005,0.4796,-1.7686,0.0093,0.478,-1.913,0.0011,0.3931,-1.9136,-0.0004,0.3941,-1.8655,-0.0181,0.3725,-1.9239,0.0074,0.4304,-1.9242,-0.0015,0.4311,-1.8173,-0.027,0.2658,-1.8536,-0.0285,0.2834,-1.9241,-0.0022,0.3959,-1.8856,-0.0097,0.2637,-1.8856,-0.007,0.2682,-1.8955,-0.0067,0.2952,-1.9075,-0.0046,0.3262,-1.9086,-0.0049,0.3269,-1.9122,0.0024,0.3456,-1.9136,-0.0093,0.3463,-1.8965,-0.0046,0.2957,-1.9365,-0.0039,0.3205,-1.9357,-0.0043,0.3205,-1.9257,0.0043,0.3962,-1.9322,0.0093,0.3749,-1.9656,0.0055,0.4027,-1.9632,-0.0034,0.4025,-1.9325,-0.0069,0.3768,-1.964,0.0041,0.3699,-1.9677,-0.0013,0.3692,-1.7904,-0.004,0.3534,-1.7766,-0.0013,0.3781,-1.8064,-0.0063,0.3656,-1.7911,-0.0002,0.3745,-1.7863,-0.0003,0.3556,-1.7815,-0.0079,0.3765,-1.8046,-0.0029,0.3659,-1.8029,-0.0051,0.3632,-1.8064,-0.0025,0.3648,-1.8146,-0.0064,0.3048,-1.8146,-0.0068,0.3048,-1.7952,-0.0116,0.2463,-1.7492,-0.0327,0.1929,-1.8089,0.0006,0.3617,-1.8195,-0.0015,0.37,-1.7997,-0.0188,0.1751,-1.7548,-0.0168,0.1864,-1.8175,-0.0089,0.2359,-1.8173,-0.0138,0.2353,-1.835,-0.0108,0.2048,-1.7979,-0.0144,0.1759,-1.852,-0.0095,0.231,-1.852,-0.0128,0.2311,-1.8845,-0.0167,0.1555,-1.8526,-0.009,0.1598,-1.8514,-0.0234,0.1608,-1.8838,-0.0147,0.1551,-1.8347,-0.0157,0.2061,-1.8173,0.0038,0.1659,-1.8171,-0.0364,0.1676,-1.8639,0.0162,0.3671,-1.9577,0.0061,0.5005,-1.9433,0.0049,0.4584,-1.943,0.0054,0.4572,-1.9577,0.0117,0.5003,-1.9195,0.0085,0.4686,-1.9196,0.004,0.4689,-1.896,0.0042,0.4505,-1.896,0.0042,0.4505,-1.8493,0.016,0.2698,-2.0271,-0.0041,0.3771,-2.0273,-0.0012,0.3772,-2.0246,0.0075,0.3898,-2.0217,-0.0125,0.3943,-2.0697,-0.002,0.4049,-2.0699,-0.0036,0.4047,-2.0573,-0.0137,0.3872,-2.0371,-0.002,0.4237,-2.0367,-0.0041,0.4245,-2.0109,-0.0094,0.4313,-2.0104,0.0035,0.4312,-1.9991,0.001,0.4556,-2.0071,-0.0081,0.4534,-1.9981,-0.0069,0.4559,-2.007,-0.0032,0.4577,-2.1588,0.0019,0.3843,-2.1583,-0.0081,0.3851,-2.1442,-0.0015,0.3807,-2.1695,-0.0035,0.4376,-2.1699,-0.0041,0.436,-2.1531,-0.0004,0.4112,-2.1542,-0.0071,0.4109,-2.1382,-0.0055,0.4483,-2.1441,-0.003,0.3807,-2.1659,0.0006,0.3535,-2.1655,-0.0063,0.3535,-2.0904,-0.0201,0.3467,-2.139,-0.0024,0.3102,-2.139,-0.0024,0.3102,-2.143,0.0055,0.3284,-2.1439,-0.0123,0.3286,-2.1695,-0.0026,0.3049,-2.0769,-0.0248,0.2552,-2.1684,-0.0031,0.305,-2.1244,-0.0015,0.2789,-2.1234,-0.0029,0.2791,-2.1159,-0.0045,0.2438,-2.1169,-0.0034,0.14,-2.0776,0.0092,0.1467,-2.0762,-0.0164,0.1467,-2.1159,-0.0014,0.2443,-2.1164,-0.0023,0.1399,-1.8313,0.012,0.4023,-2.1764,-0.0025,0.3662,-2.1769,-0.003,0.3662,-2.2017,0.0017,0.3877,-2.1993,-0.0084,0.3872,-2.1963,0.0014,0.3544,-2.1995,-0.0038,0.3532,-2.0307,-0.0027,0.3551,-2.0309,-0.002,0.3513,-2.0307,-0.004,0.3501,-2.0257,-0.0026,0.3553,-2.0095,-0.0043,0.342,-2.0178,-0.0004,0.3641,-2.0021,0.007,0.3654,-2.0225,-0.0018,0.3309,-2.0226,-0.0041,0.3305,-2.0348,0.0007,0.298,-2.0398,-0.0024,0.2915,-2.0441,-0.0066,0.284,-2.019,-0.0018,0.2359,-2.0416,0,0.3609,-2.0419,-0.0042,0.3598,-2.0318,-0.0044,0.372,-2.0302,-0.007,0.1585,-1.9821,-0.0021,0.1716,-1.9821,-0.0021,0.1716,-2.0405,-0.0013,0.2278,-2.0452,-0.0045,0.2227,-2.0265,-0.0024,0.1589,-2.0474,-0.0038,0.2142,-2.0662,-0.0057,0.1484,-2.0359,-0.0007,0.1548,-2.0359,-0.0007,0.1548,-2.0648,-0.0048,0.1931,-2.0647,-0.0008,0.1931,-2.0626,-0.0053,0.1478,-2.0802,-0.0013,0.2184,-2.0802,-0.0045,0.2183,-2.0795,0.0207,0.2532,-2.0714,0.0135,0.3807,-2.0304,-0.0003,0.3716,-2.0078,0.0017,0.3426,-1.9981,-0.0044,0.3679,-2.1043,-0.0021,0.4169,-2.1043,-0.0021,0.4169,-2.1384,-0.006,0.4465,-2.1612,-0.0025,0.4775,-2.1612,-0.0025,0.4775,-2.193,-0.0092,0.4926,-2.193,0.0051,0.4929,-2.3421,-0.0228,0.3007,-2.295,0.001,0.3621,-2.326,-0.0047,0.3804,-2.3229,0.0062,0.3805,-2.3023,0.0023,0.3869,-2.2935,0.0043,0.361,-2.2638,0.002,0.3255,-2.2657,0.008,0.3247,-2.2957,0.004,0.2942,-2.2996,-0.0007,0.2944,-2.3022,0.0018,0.3872,-2.2948,-0.0019,0.2585,-2.3338,-0.0226,0.2618,-2.2904,0.0001,0.239,-2.3493,0.0006,0.4058,-2.3493,0.0006,0.4058,-2.3569,-0.0008,0.389,-2.4047,-0.0068,0.2928,-2.376,-0.0071,0.2667,-2.2609,0.0095,0.193,-2.3739,-0.0013,0.2639,-2.3676,-0.0013,0.2483,-2.2646,-0.0072,0.1901,-2.3066,-0.0083,0.2179,-2.3381,-0.0022,0.2124,-2.3408,-0.0058,0.2119,-2.3026,0.0055,0.1786,-2.3084,-0.0097,0.1758,-2.3001,0.001,0.2133,-2.3576,-0.005,0.1645,-2.3304,-0.0081,0.1683,-2.33,-0.0016,0.1683,-2.3741,-0.0014,0.2422,-2.3572,-0.007,0.1667,-2.3946,0.002,0.3761,-2.3946,-0.007,0.3765,-2.4411,-0.0029,0.3876,-2.4431,-0.0062,0.3869,-2.4621,-0.0017,0.3785,-2.4615,-0.0099,0.3786,-2.4348,-0.0052,0.3621,-2.4349,-0.0038,0.3624,-2.4171,-0.0023,0.3344,-2.4156,-0.0065,0.3344,-2.3919,-0.0038,0.3223,-2.3917,-0.0039,0.3222,-2.3887,-0.005,0.3837,-2.3911,0.0007,0.3829,-2.3775,-0.0005,0.3936,-2.3813,-0.0076,0.3921,-2.4069,-0.0031,0.295,-2.4313,-0.008,0.3105,-2.4309,-0.0002,0.3109,-2.3988,-0.0012,0.3119,-2.4,-0.0091,0.3121,-2.3581,0.0022,0.3903,-2.3575,0.0175,0.282,-2.3215,0.0174,0.2505,-2.4936,-0.0072,0.3681,-2.5221,-0.0045,0.375,-2.4643,-0.0015,0.3524,-2.491,0.0029,0.3686,-2.5134,-0.0037,0.3911,-2.5135,-0.0034,0.3916,-2.5227,-0.004,0.3756,-2.5448,-0.0055,0.3803,-2.5435,-0.0057,0.3787,-2.5633,-0.0125,0.3623,-2.556,-0.009,0.368,-2.5579,-0.0052,0.3676,-2.5619,-0.0071,0.3601,-2.5324,-0.0278,0.291,-2.5669,-0.0008,0.305,-2.5591,-0.0108,0.3058,-2.5865,-0.0087,0.3237,-2.4998,-0.0237,0.2505,-2.5734,-0.0139,0.2983,-2.5971,-0.0138,0.2969,-2.6004,-0.0119,0.2978,-2.5372,-0.007,0.2628,-2.5394,-0.0091,0.2564,-2.5329,-0.003,0.2371,-2.5282,-0.0043,0.2432,-2.5044,-0.0015,0.203,-2.5067,-0.005,0.2028,-2.4697,0.0038,0.1734,-2.478,-0.0055,0.1703,-2.4878,0.0007,0.1674,-2.525,-0.0014,0.1594,-2.5,-0.0062,0.163,-2.4989,-0.0002,0.1633,-2.5315,-0.0033,0.1604,-2.4667,0.0036,0.2031,-2.4728,-0.0068,0.2053,-2.4677,0.0006,0.283,-2.4646,-0.0045,0.2846,-2.4721,0.0007,0.3763,-2.4632,0.0036,0.3512,-2.4337,0.0033,0.3143,-2.4356,0.0098,0.3152,-2.472,0,0.3767,-2.4629,-0.0013,0.2481,-2.4577,0.0024,0.2292,-2.4356,-0.0021,0.1843,-2.4321,0.0139,0.188,-2.5258,0.015,0.3256,-2.4784,0.0148,0.2443,-2.5069,0.0196,0.2416,-2.5487,0.0088,0.2834,-2.6007,-0.0171,0.3397,-2.6235,-0.0247,0.3649,-2.6248,-0.0015,0.3654,-2.605,-0.0122,0.3495,-2.5649,-0.0083,0.3854,-2.6473,-0.0091,0.2789,-2.6441,-0.0047,0.3466,-2.6732,-0.008,0.3637,-2.6696,0.002,0.3638,-2.6507,-0.0014,0.3707,-2.6427,0.0004,0.3451,-2.6149,-0.0028,0.3071,-2.6164,0.0038,0.308,-2.6503,-0.0038,0.2773,-2.6506,-0.0021,0.3711,-2.6473,-0.0069,0.242,-2.6425,-0.0039,0.2229,-2.7164,-0.0281,0.2887,-2.701,-0.003,0.3716,-2.7483,0.0022,0.3035,-2.7414,-0.0082,0.3044,-2.7432,-0.0084,0.3608,-2.7677,-0.0036,0.3228,-2.6916,-0.0025,0.3873,-2.6916,-0.0022,0.3878,-2.7016,-0.0024,0.3723,-2.7235,-0.0023,0.3779,-2.7354,-0.0051,0.3661,-2.737,-0.0013,0.3656,-2.7415,-0.0031,0.3583,-2.7817,-0.0107,0.3397,-2.8038,-0.0157,0.3661,-2.8035,0.0068,0.3661,-2.7852,-0.0052,0.3496,-2.7434,-0.0036,0.3838,-2.7223,-0.0027,0.3761,-2.6571,-0.0023,0.1678,-2.6521,-0.0027,0.197,-2.6592,-0.0123,0.1998,-2.6854,-0.0271,0.2466,-2.6658,-0.0111,0.1653,-2.6752,-0.0046,0.1628,-2.6904,-0.0049,0.1991,-2.693,-0.0081,0.199,-2.7126,-0.0042,0.1563,-2.6882,-0.0107,0.159,-2.6866,-0.0049,0.1591,-2.7194,-0.0056,0.1575,-2.7173,-0.0038,0.2341,-2.7127,-0.0052,0.2403,-2.721,-0.0067,0.2602,-2.7236,-0.0088,0.2539,-2.6178,0.0047,0.1808,-2.6229,-0.0105,0.1774,-2.7561,-0.0103,0.2973,-2.7828,-0.0063,0.2978,-2.7796,-0.0085,0.2968,-2.7052,0.0163,0.3219,-2.7302,0.0109,0.2809,-2.6897,0.0179,0.2371,-2.6616,0.0109,0.2389,-2.8145,-0.0057,0.2837,-2.8212,0.0033,0.3459,-2.8356,-0.0051,0.3467,-2.8333,0.0024,0.3468,-2.8213,-0.0078,0.3438,-2.7908,-0.0002,0.3056,-2.7921,0.0047,0.3061,-2.8156,0.0009,0.2796,-2.809,-0.0036,0.2441,-2.8491,-0.0207,0.267,-2.8874,-0.0058,0.3422,-2.8918,0.0014,0.3006,-2.8838,-0.0048,0.3031,-2.9048,-0.0035,0.3125,-2.9036,-0.0071,0.3125,-2.8502,-0.0014,0.364,-2.8509,0.0067,0.352,-2.8593,-0.0035,0.3527,-2.8825,-0.0044,0.3471,-2.8838,-0.0016,0.3467,-2.887,-0.003,0.3412,-2.9354,0.0016,0.3463,-2.9337,-0.0141,0.3457,-2.9196,-0.0057,0.3337,-2.9199,-0.0045,0.3345,-2.889,-0.0033,0.3603,-2.873,-0.0022,0.3549,-2.8909,-0.0083,0.294,-2.7904,0.0051,0.2106,-2.7936,-0.0068,0.2081,-2.8214,-0.0087,0.2242,-2.8693,-0.0057,0.268,-2.8683,-0.0074,0.2606,-2.8661,-0.0033,0.2485,-2.8235,0.0022,0.1996,-2.8165,-0.0012,0.2223,-2.8256,-0.0082,0.198,-2.8451,-0.0038,0.2227,-2.8469,-0.0063,0.2226,-2.8608,-0.004,0.1901,-2.8423,-0.0083,0.1927,-2.8412,-0.0038,0.1928,-2.8658,-0.0052,0.191,-2.9165,-0.0066,0.2948,-2.9141,-0.0082,0.2941,-2.8597,0.0117,0.3147,-2.8408,0.0148,0.2564,-2.8779,0.0069,0.2834,-2.9486,-0.0084,0.2835,-2.9508,0.0057,0.3532,-2.968,-0.0021,0.3558,-2.9643,0.0062,0.3553,-2.9524,-0.0067,0.3514,-2.9202,-0.0038,0.3062,-2.921,0.0018,0.3067,-2.9501,-0.0015,0.2787,-2.9454,-0.0085,0.2382,-3.0342,-0.0015,0.3004,-3.0263,0.0033,0.3542,-2.9909,0.0043,0.3629,-3.0332,0.0095,0.3074,-3.0249,0.0021,0.3098,-3.0476,0.0065,0.3217,-3.0466,0.0023,0.3218,-2.9825,0.0048,0.3758,-2.9825,0.0051,0.3763,-2.9936,0.0032,0.3638,-3.0202,0.0046,0.3592,-3.0213,0.0078,0.3586,-3.0254,0.0063,0.3527,-3.0785,0.0172,0.3613,-3.0786,0.0002,0.3614,-3.0627,0.0069,0.3465,-3.0629,0.0084,0.3475,-3.0264,0.0071,0.3743,-3.0087,0.0062,0.3672,-2.964,-0.0027,0.1892,-2.9545,-0.0062,0.2139,-2.9612,-0.0136,0.217,-2.9906,-0.0228,0.268,-2.9677,-0.0135,0.1881,-2.9871,-0.0055,0.2171,-2.9896,-0.0079,0.2172,-3.0069,-0.0053,0.1814,-2.9868,-0.0121,0.1834,-2.985,-0.0074,0.1831,-3.0128,-0.0059,0.1826,-3.0086,-0.0013,0.2471,-3.011,-0.0047,0.2611,-3.0112,-0.0023,0.2695,-2.9257,-0.003,0.1994,-2.9312,-0.0152,0.1972,-3.0623,0.0036,0.3028,-3.0596,0.0016,0.3019,-2.9948,0.0191,0.3203,-3.0179,0.0143,0.2866,-2.9775,0.0176,0.2533,-3.1731,-0.0065,0.2695,-3.1826,0.0037,0.3393,-3.1989,-0.0059,0.3399,-3.1962,0.0027,0.34,-3.1826,-0.0087,0.3369,-3.1472,-0.0002,0.2948,-3.1487,0.0053,0.2954,-3.1745,0.0007,0.2649,-3.1659,-0.0042,0.2249,-3.2117,-0.0239,0.2497,-3.2571,-0.0066,0.3333,-3.2229,-0.0023,0.3452,-3.2608,0.0012,0.2863,-3.2519,-0.0056,0.2893,-3.2758,-0.0041,0.2993,-3.2744,-0.0082,0.2993,-3.2158,-0.0016,0.3589,-3.2158,-0.0013,0.3593,-3.2256,-0.0039,0.3459,-3.2517,-0.0051,0.339,-3.2531,-0.0019,0.3384,-3.2565,-0.0035,0.3321,-3.3111,0.0015,0.3364,-3.3092,-0.0159,0.3358,-3.293,-0.0065,0.3227,-3.2934,-0.0052,0.3237,-3.2594,-0.0039,0.3535,-3.2411,-0.0026,0.348,-3.2597,-0.0096,0.2789,-3.1439,0.0055,0.1879,-3.1476,-0.0075,0.1849,-3.1793,-0.0099,0.2022,-3.2344,-0.0065,0.2502,-3.2332,-0.0084,0.2418,-3.2302,-0.004,0.2283,-3.1809,0.0022,0.1745,-3.1734,-0.0016,0.2,-3.1833,-0.0093,0.1727,-3.2058,-0.0045,0.2,-3.2079,-0.0072,0.1998,-3.2226,-0.0047,0.1627,-3.2019,-0.0095,0.1663,-3.2007,-0.0045,0.1663,-3.2283,-0.006,0.1635,-3.2885,-0.0076,0.279,-3.2856,-0.0094,0.2783,-3.2249,0.0135,0.3031,-3.202,0.017,0.2379,-3.2445,0.008,0.2673,0.0304,0.0675,2.0107,0.037,0.0646,2.0152,0.0292,0.0637,1.9953,0.0306,0.0641,1.9969,0.0674,0.0566,1.989,0.0674,0.0568,1.9891,0.0359,0.0665,2.0114,0.0389,0.0691,2.0138,0.0333,0.0672,2.0119,0.0275,0.0625,2.0372,0.0275,0.0739,2.0184,0.0272,0.0703,2.0189,0.0679,0.0582,2.0614,0.0434,0.08,2.063,0.0401,0.067,2.0642,0.0209,0.0738,2.0586,0.1159,0.0482,2.0096,0.1181,0.0489,2.0081,0.1103,0.0512,2.0254,0.1029,0.0541,2.0456,0.1045,0.065,2.0459,0.1011,0.0564,2.069,0.102,0.0677,2.0677,0.1102,0.0525,2.0243,0.12,0.0547,2.0538,0.1206,0.0544,2.0544,0.0881,0.0375,1.9089,0.0884,0.047,1.9071,0.0978,0.0453,1.9641,0.0855,0.0312,1.998,0.116,0.0435,1.9788,0.1165,0.0451,1.9783,0.1589,0.0354,1.956,0.1566,0.0263,1.9575,0.1322,0.0464,1.9321,0.1194,0.0424,1.9607,0.1184,0.0397,1.9614,0.099,0.0476,1.9626,0.1269,0.0227,1.9367,0.1137,0.0626,2.0887,0.1138,0.0605,2.0896,0.0979,0.0633,2.0837,0.0988,0.0662,2.0844,0.1151,0.0617,2.0891,0.1138,0.0613,2.0902,0.1145,0.0616,2.091,0.1169,0.0611,2.093,0.1169,0.0611,2.093,0.1169,0.0611,2.093,0.0994,0.0721,2.1018,0.0993,0.0633,2.1048,0.0813,0.0655,2.0826,0.0814,0.0703,2.0793,0.0787,0.0672,2.0748,0.0794,0.0711,2.0754,0.0443,0.0796,2.1214,0.0447,0.0808,2.1139,0.0501,0.0881,2.1531,0.0486,0.0816,2.1542,0.0669,0.0737,2.0959,0.066,0.0772,2.1163,0.0647,0.0721,2.0941,-0.0535,0.0997,2.0543,-0.0436,0.0875,2.0449,-0.0399,0.0931,2.0442,0.0208,0.0782,2.0206,0.0186,0.0733,2.0215,0.0086,0.08,2.0516,0.009,0.0806,2.0514,-0.0324,0.0907,2.0571,-0.0518,0.0933,2.0556,0.0231,0.0821,2.0578,-0.0568,0.0944,2.053,0.0893,0.0742,1.9913,0.1046,0.0703,1.9914,0.0305,0.0844,2.0339,0.1154,0.0362,1.9273,0.1154,0.0362,1.9273,-0.1655,0.1724,1.8794,-0.1738,0.1657,1.8684,-0.1672,0.1656,1.8542,-0.1818,0.168,1.8436,-0.1678,0.1654,1.8517,-0.1501,0.1625,1.8744,-0.1503,0.1597,1.875,-0.2086,0.1643,1.8717,-0.1983,0.1868,1.875,-0.1617,0.1635,1.9079,-0.166,0.1703,1.903,-0.1588,0.1624,1.917,-0.1505,0.1704,1.9154,-0.3144,0.2206,1.9663,-0.3095,0.2289,1.9665,-0.2532,0.2027,1.9417,-0.2499,0.2008,1.9422,-0.1956,0.1809,1.94,-0.2011,0.1774,1.9378,-0.1788,0.1727,1.9264,-0.0905,0.1419,1.8673,-0.0962,0.1379,1.8706,-0.0141,0.151,1.9072,-0.0986,0.1733,1.9447,-0.149,0.1674,1.993,-0.1465,0.1682,1.9928,-0.2613,0.1986,1.9766,-0.2424,0.2002,1.9775,-0.2763,0.2126,1.9811,-0.1278,0.1648,2.0281,-0.1278,0.1545,2.0314,-0.0081,0.1208,2.0135,-0.0257,0.1209,2.0535,-0.0216,0.1332,2.0451,-0.0096,0.1245,2.0245,-0.0109,0.116,2.0233,-0.035,0.1278,2.0332,-0.0403,0.1383,2.0056,-0.048,0.1238,2.0069,-0.0874,0.1669,2.0285,-0.067,0.1404,2.0362,-0.0662,0.1411,2.036,-0.1245,0.1694,2.0542,-0.1212,0.1669,2.0926,-0.1213,0.1678,2.1061,-0.0564,0.1378,2.0566,-0.0564,0.1378,2.0566,-0.0739,0.1456,2.0623,-0.0756,0.1515,2.0598,-0.1149,0.1707,2.1915,-0.1324,0.177,2.1842,-0.1358,0.1739,2.1894,-0.1312,0.1672,2.2065,-0.124,0.1801,2.2038,-0.121,0.1611,2.1893,0.1297,0.0664,1.8344,0.0833,0.0796,1.8712,0.1172,0.0718,1.8008,0.0301,0.1358,1.8599,0.09,0.085,1.8663,-0.0242,0.1108,1.8413,0.059,0.0917,1.8247,0.0514,0.0874,1.8363,0.1237,0.071,1.8168,0.172,0.055,1.896,0.1679,0.0427,1.898,0.0629,0.0888,1.9159,0.0829,0.0821,1.9102,0.078,0.1127,1.8935,0.1457,0.0566,1.8451,0.1457,0.0566,1.8451,0.0096,0.1095,1.9497,0.0136,0.1001,1.9445,0.1007,0.0647,1.7678,-0.0562,0.1277,1.846,-0.042,0.1202,1.8454,0.0063,0.1054,1.8253,0.0233,0.0974,1.8039,0.1074,0.0631,1.7732,0.0835,0.0671,1.7326,0.0761,0.0606,1.7311,-0.1063,0.1409,1.8292,-0.1063,0.1409,1.8292,0.0183,0.0724,2.0047,0.0177,0.0657,2.0065,-0.1036,0.1159,1.9347,-0.1593,0.1547,1.8909,-0.0298,0.1082,1.9934,-0.0996,0.1323,2.0282,-0.0349,0.0814,1.8993,0.0159,0.053,1.8615,0.0627,0.0473,1.8961,0.0465,0.1511,1.7826,0.0487,0.1569,1.7838,0.0301,0.165,1.7809,0.0386,0.1499,1.7524,0.0362,0.1518,1.7431,-0.002,0.1715,1.7752,0.0135,0.167,1.7658,0.0107,0.1862,1.7918,0.0336,0.1639,1.7982,-0.0208,0.1777,1.7787,0.0445,0.1531,1.7649,0.0532,0.1417,1.8112,0.0202,0.165,1.8155,0.0585,0.1537,1.8126,0.0291,0.162,1.8005,-0.0372,0.2007,1.8149,-0.0303,0.1923,1.7801,-0.0418,0.1882,1.764,-0.0415,0.1863,1.7817,-0.0393,0.1886,1.781,-0.0074,0.1749,1.8232,-0.0666,0.2005,1.7928,-0.021,0.1824,1.8484,-0.0055,0.1717,1.8215,0.0251,0.163,1.8152,-0.0705,0.2052,1.8225,-0.0675,0.1996,1.8412,-0.0464,0.1984,1.8512,-0.0434,0.1929,1.8496,-0.0427,0.1913,1.8581,-0.0506,0.1943,1.8575,-0.0663,0.2031,1.8423,-0.0723,0.2042,1.863,-0.0315,0.1905,1.8408,-0.0312,0.1829,1.8589,-0.0273,0.1872,1.8544,-0.0347,0.1844,1.8393,-0.0667,0.1959,1.7804,-0.0651,0.2013,1.7783,-0.0699,0.1988,1.7919,-0.081,0.2083,1.7723,-0.0847,0.1998,1.7706,-0.0921,0.2076,1.7932,-0.0854,0.2019,1.7964,-0.1039,0.2174,1.7928,-0.1337,0.2255,1.7961,-0.1289,0.2302,1.7997,-0.072,0.1971,1.8224,-0.0861,0.2086,1.9068,-0.0717,0.2072,1.8708,-0.082,0.215,1.9057,-0.07,0.1979,1.7653,-0.0688,0.2015,1.7621,-0.0585,0.1843,1.8087,-0.0054,0.155,1.7938,-0.1,0.0841,1.76,-0.1086,0.0886,1.7588,-0.0742,0.0771,1.772,-0.0716,0.0749,1.7729,-0.1144,0.0843,1.7576,-0.1034,0.0916,1.7726,-0.1055,0.086,1.7755,-0.1185,0.094,1.7725,-0.1204,0.0909,1.7723,-0.0907,0.1024,1.7975,-0.1324,0.1042,1.7918,-0.132,0.102,1.7915,-0.1234,0.1073,1.8097,-0.1289,0.0951,1.7703,-0.1234,0.1007,1.7721,-0.1864,0.1085,1.7519,-0.123,0.0924,1.7651,-0.1535,0.1074,1.7723,-0.1825,0.1149,1.7503,-0.0961,0.0996,1.842,-0.0933,0.1055,1.8425,-0.0895,0.1023,1.856,-0.0866,0.1058,1.8579,-0.0745,0.0927,1.8251,-0.0766,0.0904,1.8257,-0.1031,0.104,1.8319,-0.105,0.1026,1.8344,-0.1044,0.1045,1.8607,-0.1022,0.1128,1.857,-0.0663,0.0922,1.8405,-0.121,0.1051,1.8405,-0.1205,0.11,1.8429,-0.133,0.123,1.855,-0.1325,0.1195,1.8555,-0.0667,0.0962,1.8209,-0.0576,0.0827,1.8158,-0.1584,0.1313,1.8694,-0.1251,0.1011,1.8118,-0.1554,0.1365,1.8628,-0.0482,0.0668,1.7621,-0.0436,0.0643,1.7589,-0.0408,0.0889,1.7868,-0.0192,0.0425,1.7455,-0.0155,0.0545,1.7413,-0.0297,0.0651,1.7681,-0.0319,0.0633,1.7685,-0.0403,0.0752,1.8065,-0.0242,0.0693,1.8058,-0.0075,0.0533,1.7709,-0.0231,0.0676,1.7877,0.0014,0.0525,1.7872,0.0039,0.0496,1.8013,0.0079,0.0517,1.8102,-0.0065,0.057,1.77,-0.0619,0.0619,1.7967,-0.3112,0.1997,1.6418,-0.3188,0.1934,1.6301,-0.3109,0.1929,1.6165,-0.3244,0.196,1.6046,-0.3113,0.1927,1.614,-0.296,0.189,1.6382,-0.2964,0.1863,1.6388,-0.237,0.1654,1.6366,-0.2505,0.1976,1.7129,-0.164,0.171,1.6831,-0.1465,0.1287,1.7273,-0.1427,0.1198,1.7227,-0.1695,0.1408,1.7898,-0.2432,0.1616,1.6393,-0.1718,0.1447,1.8004,-0.1739,0.1368,1.7967,-0.1831,0.1531,1.8186,-0.1906,0.142,1.8279,-0.1976,0.1493,1.8068,-0.1996,0.1485,1.806,-0.1998,0.16,1.7788,-0.2084,0.1458,1.7794,-0.2997,0.1972,1.679,-0.3084,0.1896,1.6798,-0.2474,0.1909,1.7973,-0.3287,0.2009,1.6874,-0.3516,0.2068,1.6967,-0.3462,0.21,1.6994,-0.4025,0.2348,1.6958,-0.3994,0.2326,1.6966,-0.2291,0.1635,1.8069,-0.2282,0.1642,1.8067,-0.4647,0.2558,1.7147,-0.4594,0.2638,1.7154,-0.414,0.2312,1.7298,-0.4286,0.246,1.733,-0.3952,0.2318,1.7324,-0.3028,0.1951,1.7564,-0.3054,0.1944,1.7564,-0.2876,0.1909,1.7932,-0.2884,0.1806,1.7966,-0.2206,0.1604,1.8282,-0.2206,0.1604,1.8282,-0.2381,0.1692,1.8322,-0.2392,0.1751,1.8296,-0.2893,0.1969,1.9572,-0.2881,0.1939,1.8716,-0.2867,0.193,1.8581,-0.3057,0.2041,1.9484,-0.3098,0.2012,1.9532,-0.2864,0.1955,1.8196,-0.3071,0.1943,1.9706,-0.299,0.2068,1.9686,-0.2957,0.1877,1.9545,-0.0198,0.0828,1.6243,-0.0672,0.0981,1.6563,-0.029,0.0853,1.5908,-0.1165,0.1542,1.6399,-0.0605,0.1034,1.6521,-0.1705,0.1324,1.6166,-0.2017,0.1498,1.6185,-0.1883,0.1418,1.619,-0.0709,0.0994,1.6192,-0.0238,0.0872,1.6063,-0.0733,0.1297,1.6777,-0.2494,0.165,1.5972,-0.2494,0.165,1.5972,-0.0882,0.1062,1.698,-0.0751,0.1018,1.6958,-0.0056,0.0714,1.6365,-0.0056,0.0714,1.6365,0.0165,0.0667,1.6891,0.0106,0.053,1.6921,-0.1391,0.1255,1.6032,-0.1201,0.1165,1.5835,-0.0851,0.1106,1.6073,-0.1008,0.11,1.6214,-0.0354,0.0793,1.5621,-0.04,0.0773,1.5594,-0.0558,0.0824,1.5183,-0.0636,0.0761,1.5161,-0.3538,0.1938,1.6302,-0.3427,0.2157,1.6344,-0.2566,0.1396,1.7021,-0.307,0.1818,1.6538,-0.314,0.1977,1.6652,-0.3105,0.1908,1.6705,-0.2612,0.1571,1.7959,-0.1874,0.1043,1.6735,-0.1354,0.0752,1.6406,-0.0922,0.0675,1.6793,-0.388,0.176,1.5621,-0.3897,0.1669,1.5658,-0.3518,0.1729,1.5686,-0.332,0.1474,1.5702,-0.3314,0.1489,1.5696,-0.3851,0.1837,1.5915,-0.3799,0.1788,1.6247,-0.3822,0.1777,1.6378,-0.3709,0.1705,1.6891,-0.391,0.1784,1.7086,-0.3773,0.1738,1.7093,-0.322,0.1436,1.5906,-0.322,0.1436,1.5906,-0.339,0.1499,1.5959,-0.3397,0.1569,1.5946,-0.3867,0.1813,1.7264,-0.3787,0.1936,1.7222,-0.3884,0.1889,1.7053,-0.352,0.175,1.4827,-0.2776,0.128,1.5575,-0.2807,0.1216,1.5573,-0.2615,0.1108,1.489,-0.2592,0.1028,1.4851,-0.2076,0.086,1.4557,-0.196,0.082,1.4527,-0.2822,0.1459,1.4455,-0.4125,0.1797,1.5243,-0.4075,0.1812,1.5243,-0.2428,0.1274,1.3986,-0.189,0.1034,1.4317,-0.3544,0.1432,1.412,-0.2973,0.1063,1.3841,-0.1073,0.0429,1.4366,-0.1117,0.0316,1.4436,-0.1336,0.0464,1.3883,-0.1336,0.0464,1.3883,-0.186,0.0794,1.4079,-0.1934,0.0747,1.4131,-0.2701,0.0978,1.367,-0.3152,0.1193,1.3893,-0.3257,0.1263,1.3894,-0.2527,0.0869,1.3454,-0.3703,0.142,1.3727,-0.3703,0.142,1.3727,-0.3598,0.1413,1.4151,-0.1708,0.0489,1.3181,-0.1972,0.048,1.2763,-0.2055,0.0412,1.2756,-0.2291,0.0833,1.3813,-0.1489,0.0565,1.377,-0.1617,0.0548,1.3457,-0.1796,0.0494,1.3115,-0.2148,0.0827,1.3656,-0.1547,0.0597,1.3599,-0.2,0.0725,1.3765,-0.3073,0.145,1.5418,-0.3166,0.1292,1.544,-0.2862,0.1378,1.5782,-0.2931,0.1273,1.5896,-0.3024,0.1339,1.5685,-0.3042,0.133,1.5682,-0.4233,0.1765,1.4194,-0.4092,0.1647,1.4186,-0.4083,0.1643,1.4173,-0.4107,0.1754,1.4541,-0.419,0.1688,1.4558,-0.4218,0.1694,1.4468,-0.4256,0.1748,1.4427,-0.469,0.1682,1.4118,-0.4584,0.1909,1.4133,-0.4565,0.1961,1.4681,-0.4629,0.187,1.4724,-0.5159,0.2137,1.4772,-0.5135,0.2111,1.4777,-0.5767,0.2365,1.5039,-0.5715,0.2447,1.5032,-0.5388,0.2284,1.5172,-0.5388,0.2284,1.5172,-0.5113,0.2154,1.5117,-0.5043,0.214,1.5112,-0.3685,0.1475,1.5844,-0.3613,0.1267,1.5151,-0.4176,0.1602,1.4331,-0.4249,0.1687,1.3949,-0.4258,0.1684,1.3931,-0.4295,0.1704,1.4118,-0.4389,0.1701,1.3862,-0.2145,0.0491,1.4409,-0.2621,0.0541,1.4073,-0.3128,0.088,1.4456,-0.3019,0.1851,1.3761,-0.2963,0.1917,1.3752,-0.3109,0.1936,1.3394,-0.2802,0.1697,1.3937,-0.2784,0.1717,1.3935,-0.2641,0.1579,1.4236,-0.2618,0.1601,1.4236,-0.2897,0.1775,1.4113,-0.294,0.1675,1.4208,-0.3011,0.1781,1.4249,-0.2936,0.165,1.4119,-0.2323,0.162,1.344,-0.2614,0.1635,1.3427,-0.2585,0.1664,1.3422,-0.288,0.1912,1.3436,-0.3315,0.1897,1.3403,-0.3227,0.2101,1.3413,-0.233,0.1226,1.4237,-0.2504,0.1519,1.4351,-0.2503,0.1539,1.4354,-0.2733,0.158,1.4814,-0.2733,0.158,1.4814,-0.2372,0.1484,1.4671,-0.2269,0.1324,1.4677,-0.2191,0.1258,1.4954,-0.2191,0.1196,1.4918,-0.1569,0.0848,1.3578,-0.1356,0.0924,1.4008,-0.1556,0.098,1.4295,-0.1628,0.1053,1.4803,-0.163,0.0962,1.4875,-0.1549,0.1011,1.4301,-0.1384,0.091,1.4029,-0.0555,0.0428,1.3966,-0.053,0.0465,1.3976,-0.0584,0.0635,1.3607,-0.0584,0.0635,1.3607,-0.1022,0.082,1.3654,-0.0938,0.0678,1.3721,-0.12,0.088,1.3683,-0.149,0.1103,1.3099,-0.1814,0.1267,1.3357,-0.1868,0.1227,1.3325,-0.0882,0.075,1.3023,-0.0734,0.0621,1.3291,-0.071,0.065,1.3373,-0.0932,0.076,1.3455,-0.0973,0.0739,1.3476,-0.1236,0.0996,1.325,-0.1246,0.0848,1.3229,-0.1409,0.1069,1.3,-0.1163,0.0926,1.2443,-0.1085,0.1008,1.2468,-0.0924,0.0801,1.294,-0.0921,0.08,1.2938,-0.0858,0.0848,1.3028,-0.1756,0.105,1.4802,-0.2227,0.1388,1.47,-0.1483,0.1314,1.3698,-0.2227,0.151,1.3254,-0.2315,0.1541,1.3219,-0.2603,0.1678,1.3039,-0.2571,0.1772,1.3037,-0.2419,0.1526,1.3424,-0.2788,0.0446,1.1853,-0.2237,0.0489,1.1728,-0.2212,0.0303,1.1509,-0.2266,0.031,1.1728,-0.222,0.0194,1.1025,-0.1926,0.0164,1.1306,-0.1903,0.0192,1.1334,-0.2206,0.0344,1.1456,-0.2499,0.0542,1.1251,-0.2594,0.0405,1.1344,-0.2186,0.0229,1.1036,-0.2565,0.0477,1.04,-0.2555,0.0449,1.0414,-0.2532,0.0256,1.0646,-0.2239,0.0313,1.091,-0.2258,0.0262,1.0951,-0.2874,0.0801,1.123,-0.286,0.0776,1.1211,-0.3038,0.0853,1.1352,-0.3067,0.091,1.1422,-0.1537,-0.0012,1.196,-0.1555,-0.0032,1.1923,-0.2103,0.0298,1.2094,-0.1771,0.0075,1.1626,-0.1775,0.0078,1.161,-0.3236,0.0681,1.2043,-0.3165,0.0967,1.1517,-0.3133,0.0892,1.1534,-0.3662,0.1258,1.1448,-0.2469,0.0613,1.2167,-0.2485,0.0601,1.2173,-0.3687,0.147,1.1727,-0.3763,0.1358,1.1763,-0.373,0.1339,1.1617,-0.3874,0.1296,1.2104,-0.3419,0.1032,1.2783,-0.3257,0.1169,1.3057,-0.3895,0.1493,1.2671,-0.3944,0.1549,1.1702,-0.4033,0.1391,1.1709,-0.4054,0.1521,1.247,-0.3257,0.128,1.306,-0.3736,0.1466,1.3301,-0.3736,0.1466,1.3301,-0.3663,0.1393,1.2776,-0.3695,0.1377,1.2759,-0.3754,0.1433,1.266,-0.2616,0.0658,1.2497,-0.259,0.0697,1.2506,-0.2481,0.0741,1.3231,-0.3189,0.1119,1.3403,-0.3189,0.1119,1.3403,-0.2832,0.0875,1.3212,-0.2822,0.0877,1.321,-0.2571,0.072,1.2937,-0.255,0.0665,1.2864,-0.2471,0.0732,1.3239,-0.3965,0.1655,1.2463,-0.4142,0.1622,1.2569,-0.4107,0.165,1.2571,-0.4138,0.1687,1.2724,-0.4138,0.1687,1.2724,-0.4215,0.1665,1.1734,-0.4316,0.162,1.1716,-0.4417,0.1822,1.1811,-0.4514,0.2011,1.1827,-0.4632,0.1791,1.186,-0.428,0.1777,1.2149,-0.4296,0.1731,1.2176,-0.3172,0.1284,1.2593,-0.2643,0.0947,1.1786,-0.3777,0.1549,1.2162,-0.3476,0.1238,1.146,-0.2299,0.0448,1.0613,-0.404,0.1484,1.1305,-0.3968,0.1581,1.1314,-0.3849,0.1372,1.1536,-0.3321,0.0654,1.1683,-0.3435,0.0606,1.1593,-0.3728,0.0887,1.183,-0.3868,0.1019,1.2023,-0.3124,0.0655,1.1901,-0.2899,0.0692,1.2284,-0.2876,0.0772,1.2304,-0.3724,0.104,1.2395,-0.4101,0.1267,1.2486,-0.4275,0.0939,1.2181,-0.3939,0.0852,1.1605,-0.3516,0.0648,1.1444,-0.4371,0.1369,1.2664,-0.3104,0.0685,1.1962,-0.3749,0.0876,1.2025,-0.3721,0.0665,1.0796,-0.3738,0.0696,1.0777,-0.4254,0.0825,1.1584,-0.35,0.0641,1.1244,-0.35,0.0641,1.1244,-0.3975,0.0948,1.1594,-0.4663,0.1309,1.2851,-0.4808,0.1228,1.2241,-0.4505,0.1565,1.3197,-0.4743,0.1581,1.2877,-0.4752,0.1642,1.289,-0.5393,0.1617,1.2589,-0.5857,0.208,1.2731,-0.5855,0.2034,1.2735,-0.4353,0.1092,1.1478,-0.5468,0.1604,1.1522,-0.4851,0.1391,1.1738,-0.5972,0.1876,1.2093,-0.4823,0.1414,1.1757,-0.5449,0.1673,1.1497,-0.6034,0.2051,1.2372,-0.6009,0.2129,1.2327,-0.5792,0.1885,1.1865,-0.5796,0.187,1.1869,-0.5534,0.1639,1.1864,-0.5461,0.1811,1.1847,-0.5714,0.1814,1.143,-0.5721,0.1675,1.1499,-0.5636,0.1763,1.1636,-0.6273,0.2079,1.2214,-0.6463,0.2175,1.1985,-0.6546,0.2236,1.1919,-0.6892,0.2383,1.148,-0.7055,0.2339,1.1458,-0.7049,0.2428,1.1506,-0.5887,0.19,1.1674,-0.5887,0.19,1.1674,-0.5996,0.1991,1.1776,-0.6011,0.1979,1.1782,-0.7177,0.2521,1.146,-0.7213,0.2365,1.1487,-0.7104,0.2456,1.1612,-0.7091,0.2414,1.1624,-0.5142,0.1854,1.339,-0.5092,0.1894,1.3431,-0.5039,0.1825,1.3272,-0.5028,0.1819,1.3272,-0.5349,0.1877,1.3124,-0.534,0.1983,1.3138,-0.5294,0.1962,1.3213,-0.5304,0.1941,1.3273,-0.5151,0.2178,1.3708,-0.528,0.1961,1.3718,-0.5677,0.21,1.3407,-0.5661,0.2196,1.3388,-0.5975,0.2401,1.3803,-0.5965,0.2401,1.3783,-0.6434,0.2746,1.413,-0.6468,0.2661,1.4135,-0.6388,0.2588,1.3783,-0.6388,0.2588,1.3783,-0.6207,0.2458,1.3582,-0.6189,0.2438,1.3553,-0.5755,0.207,1.211,-0.5112,0.1961,1.2526,-0.4939,0.1831,1.3521,-0.4931,0.1833,1.3531,-0.4895,0.1885,1.3714,-0.4909,0.1887,1.3697,-0.4077,0.1266,1.1475,-0.4013,0.1434,1.1987,-0.4438,0.0232,0.7634,-0.4137,0.0284,0.7994,-0.4118,0.0323,0.8026,-0.4505,0.0457,0.8108,-0.4513,0.0415,0.8174,-0.4405,0.028,0.7646,-0.4843,0.0606,0.7811,-0.4942,0.0445,0.7924,-0.5198,0.0487,0.8334,-0.468,0.064,0.84,-0.4606,0.0441,0.8417,-0.5041,0.0579,0.864,-0.5815,0.0729,0.8609,-0.5146,0.0917,0.9215,-0.5173,0.0859,0.9205,-0.513,0.1073,1.0051,-0.6182,0.1185,0.9386,-0.5537,0.1166,0.9968,-0.5187,0.0998,0.9706,-0.5145,0.0931,0.9634,-0.5118,0.1066,1.0062,-0.5536,0.1181,0.997,-0.6059,0.1403,0.9699,-0.665,0.1324,0.8517,-0.6784,0.1613,0.9137,-0.616,0.1536,0.9669,-0.6036,0.1389,0.9736,-0.6021,0.1399,1.011,-0.6021,0.1399,1.011,-0.6686,0.1685,0.9881,-0.6686,0.1685,0.9881,-0.6519,0.1552,0.9298,-0.655,0.1527,0.9277,-0.6612,0.1568,0.9149,-0.6413,0.1511,0.8084,-0.6486,0.1374,0.8132,-0.6425,0.134,0.7971,-0.6941,0.1592,0.8883,-0.6862,0.176,0.8868,-0.7072,0.1704,0.8973,-0.7037,0.1742,0.8975,-0.7099,0.1797,0.9142,-0.7099,0.1797,0.9142,-0.6555,0.1347,0.786,-0.6311,0.124,0.7797,-0.7196,0.1806,0.8454,-0.7211,0.1754,0.8489,-0.6097,0.1252,0.7836,-0.6693,0.1538,0.7563,-0.6758,0.1413,0.7557,-0.5521,0.0877,0.7819,-0.5574,0.0946,0.7887,-0.5707,0.1005,0.7977,-0.5661,0.0926,0.801,-0.479,0.0419,0.6838,-0.4776,0.039,0.6859,-0.475,0.0203,0.7155,-0.5309,0.0833,0.7706,-0.5287,0.0804,0.769,-0.4462,0.0351,0.7483,-0.4481,0.0294,0.7535,-0.447,0.05,0.8857,-0.3768,0.02,0.8773,-0.4965,0.0787,0.8859,-0.3989,0.0248,0.8392,-0.4947,0.0802,0.8852,-0.4392,0.0439,0.8493,-0.3992,0.025,0.8373,-0.3755,0.0231,0.8814,-0.5147,0.1106,0.835,-0.6589,0.1637,0.856,-0.4511,0.0458,0.7118,-0.6715,0.1552,0.8014,-0.6686,0.1465,0.8021,-0.6796,0.1495,0.81,-0.7047,0.164,0.8002,-0.701,0.163,0.8008,-0.7313,0.1792,0.8044,-0.7313,0.1792,0.8044,-0.7457,0.1993,0.8025,-0.756,0.1725,0.8079,0.0356,-0.0618,2.0092,0.0409,-0.0603,2.0099,0.0429,-0.0588,2.0113,0.0383,-0.0601,2.0088,0.076,-0.0497,1.9895,0.076,-0.0495,1.9895,0.0456,-0.0632,2.0128,0.0257,-0.0651,2.0013,0.0237,-0.0593,2.0032,0.0388,-0.0568,1.9946,0.0375,-0.0563,1.9928,0.1131,-0.057,2.0923,0.1151,-0.059,2.093,0.1043,-0.0634,2.0705,0.1034,-0.0523,2.072,0.0999,-0.0624,2.087,0.0991,-0.0596,2.0864,0.115,-0.0583,2.0948,0.1157,-0.0583,2.093,0.1144,-0.058,2.0939,0.1172,-0.0579,2.097,0.1172,-0.0579,2.097,0.1172,-0.0579,2.097,0.0829,-0.0662,2.0805,0.0989,-0.0602,2.1076,0.0991,-0.0689,2.1044,0.0824,-0.0611,2.0844,0.0813,-0.0668,2.0764,0.0806,-0.0629,2.076,0.0431,-0.062,2.0627,0.0463,-0.0749,2.0614,0.0438,-0.0773,2.1124,0.0428,-0.0764,2.12,0.0446,-0.0795,2.1531,0.0462,-0.0859,2.1518,0.0648,-0.0741,2.1164,0.0672,-0.07,2.0961,0.0653,-0.0683,2.0942,0.1256,-0.0383,1.9826,0.1252,-0.0367,1.9829,0.1039,-0.067,2.0004,0.125,-0.043,2.0123,0.1226,-0.0423,2.0138,0.1671,-0.0193,1.9647,0.1697,-0.0284,1.9634,0.0936,-0.0417,1.9599,0.103,-0.0284,1.9111,0.1045,-0.0307,1.9113,0.1081,-0.0379,1.9669,0.1159,-0.0471,2.0279,0.1085,-0.06,2.0488,0.107,-0.0492,2.0487,0.0358,-0.0783,2.0314,0.0341,-0.0673,2.0157,0.0338,-0.0639,2.0163,0.025,-0.0665,2.0183,0.0252,-0.0708,2.0174,0.0266,-0.0766,2.0546,0.0247,-0.0692,2.0536,0.013,-0.0747,2.0473,-0.0477,-0.0868,2.0469,-0.0303,-0.0841,2.0504,-0.0285,-0.0845,2.0499,-0.035,-0.0864,2.0364,-0.0503,-0.0928,2.0446,-0.0525,-0.0877,2.044,-0.0388,-0.0808,2.037,0.1285,-0.0277,1.9315,0.1285,-0.0277,1.9315,0.1095,-0.04,1.9655,0.1392,-0.0147,1.942,0.129,-0.0324,1.9657,0.1298,-0.0351,1.9652,0.1448,-0.0383,1.9372,0.1159,-0.0458,2.029,0.0934,-0.0247,2,0.1233,-0.0503,2.0581,0.1239,-0.05,2.0587,0.0686,-0.0518,2.0575,0.0325,-0.0564,2.0343,0.0257,-0.1243,1.8588,0.1214,-0.0519,1.8278,0.077,-0.0659,1.8666,0.1079,-0.0588,1.7948,0.0837,-0.0711,1.8616,0.0442,-0.0758,1.8331,0.0515,-0.0802,1.8214,-0.0006,-0.0959,1.8243,0.0153,-0.0878,1.8021,0.0968,-0.0512,1.7674,0.0638,-0.051,1.7264,0.0715,-0.0572,1.7278,0.09,-0.0531,1.7622,0.115,-0.0572,1.8105,0.161,-0.0251,1.8892,0.1655,-0.0372,1.8874,0.0781,-0.0673,1.9056,0.0587,-0.0746,1.9123,0.0739,-0.0985,1.89,0.1374,-0.0412,1.8376,0.1374,-0.0412,1.8376,-0.0161,-0.1399,1.9081,-0.0074,-0.1066,2.0133,0.0075,-0.0964,1.9486,0.0109,-0.087,1.943,-0.01,-0.1016,2.0231,-0.0083,-0.1101,2.0245,-0.0192,-0.1186,2.0457,-0.0235,-0.1062,2.054,-0.0332,-0.1141,2.0342,-0.0474,-0.1113,2.0083,-0.0391,-0.1256,2.0071,-0.0842,-0.1552,2.0325,-0.1249,-0.1443,2.0367,-0.1246,-0.1547,2.0336,-0.1445,-0.1598,1.9992,-0.147,-0.1591,1.9995,-0.0637,-0.1285,2.0385,-0.0646,-0.1278,2.0388,-0.1201,-0.1585,2.0597,-0.1155,-0.1548,2.0979,-0.1151,-0.1553,2.1114,-0.0534,-0.1242,2.0587,-0.0534,-0.1242,2.0587,-0.0718,-0.1385,2.0629,-0.0703,-0.1326,2.0652,-0.1055,-0.1556,2.1965,-0.123,-0.1628,2.1901,-0.1263,-0.1597,2.1953,-0.1138,-0.165,2.2094,-0.1213,-0.1523,2.212,-0.112,-0.1464,2.1943,-0.1115,-0.1355,1.8335,-0.1115,-0.1355,1.8335,-0.0475,-0.112,1.8467,-0.0614,-0.12,1.8481,-0.0999,-0.131,1.8744,-0.0942,-0.1349,1.871,-0.0303,-0.1019,1.8417,-0.153,-0.1548,1.8815,-0.1527,-0.1575,1.8809,-0.0982,-0.1645,1.9494,-0.2585,-0.195,1.9882,-0.2516,-0.1998,1.9531,-0.2396,-0.1959,1.9884,-0.2727,-0.2095,1.9936,-0.3111,-0.2193,1.9805,-0.3058,-0.2274,1.9807,-0.2483,-0.1978,1.9534,-0.2006,-0.1727,1.9466,-0.195,-0.1758,1.9487,-0.179,-0.1674,1.9342,-0.1598,-0.1566,1.9238,-0.1513,-0.1644,1.9221,-0.1675,-0.1679,1.8867,-0.1672,-0.1651,1.9103,-0.163,-0.158,1.9148,-0.1764,-0.1619,1.8759,-0.2111,-0.1617,1.8805,-0.1998,-0.1836,1.884,-0.1711,-0.1617,1.859,-0.1704,-0.1618,1.8614,-0.1853,-0.1651,1.8514,-0.0977,-0.1212,2.0318,-0.1059,-0.1075,1.9382,-0.0303,-0.0954,1.9937,0.056,-0.0337,1.8915,0.0083,-0.0421,1.8588,-0.0399,-0.0714,1.8993,-0.1616,-0.1497,1.8975,-0.023,-0.1722,1.8518,-0.029,-0.1762,1.8571,-0.0091,-0.1656,1.8258,-0.0075,-0.1635,1.8235,-0.0326,-0.1709,1.8602,-0.0331,-0.1794,1.843,-0.0364,-0.1738,1.8418,-0.0536,-0.1775,1.8535,-0.0483,-0.1867,1.854,-0.0719,-0.1951,1.87,-0.0681,-0.1914,1.8451,-0.067,-0.1897,1.8458,-0.0727,-0.1948,1.825,-0.0878,-0.1941,1.9093,-0.0838,-0.2006,1.9084,-0.0686,-0.1881,1.783,-0.064,-0.1895,1.7803,-0.0719,-0.1904,1.7653,-0.0696,-0.1935,1.7774,-0.0344,-0.1898,1.8111,-0.0411,-0.1816,1.7836,-0.0431,-0.1792,1.7843,-0.0683,-0.1923,1.7954,-0.0713,-0.1908,1.7945,-0.0865,-0.1929,1.773,-0.0827,-0.2012,1.7749,-0.0436,-0.1815,1.7664,-0.0874,-0.194,1.7986,-0.094,-0.1997,1.7956,-0.1057,-0.21,1.7954,-0.0324,-0.1853,1.7824,-0.0219,-0.172,1.7808,-0.1355,-0.2184,1.7987,-0.0738,-0.1875,1.8246,-0.1308,-0.223,1.8024,0.0179,-0.1559,1.8181,0.0235,-0.1536,1.8178,0.0088,-0.1784,1.7943,0.0515,-0.1322,1.8138,0.0568,-0.1443,1.8151,0.0292,-0.1548,1.8022,0.0273,-0.1528,1.8031,-0.0023,-0.1648,1.7779,0.0111,-0.1593,1.7688,0.0456,-0.1436,1.7866,0.0229,-0.1575,1.7826,0.0431,-0.1431,1.7681,0.0367,-0.1404,1.7552,0.0346,-0.1426,1.7458,0.0469,-0.1472,1.7868,-0.0543,-0.1702,1.8214,-0.0088,-0.1482,1.7971,-0.279,-0.1544,1.7951,-0.2802,-0.1637,1.7939,-0.2922,-0.1762,1.7607,-0.2949,-0.1743,1.7621,-0.1606,-0.12,1.7405,-0.1987,-0.1425,1.776,-0.1947,-0.1303,1.8005,-0.0688,-0.0851,1.6888,-0.001,-0.0656,1.6755,-0.0851,-0.1168,1.677,-0.1454,-0.1099,1.7193,-0.1437,-0.1129,1.7172,-0.1721,-0.1196,1.7889,-0.168,-0.1277,1.7929,0.0013,-0.0756,1.6765,-0.02,-0.0792,1.6343,-0.02,-0.0792,1.6343,-0.0789,-0.0872,1.6571,-0.076,-0.0932,1.6536,-0.1268,-0.1433,1.642,-0.1636,-0.1667,1.6794,-0.0814,-0.0962,1.6232,-0.0434,-0.0888,1.5973,-0.1142,-0.1057,1.6281,-0.1718,-0.13,1.627,-0.2295,-0.1682,1.6491,-0.2349,-0.163,1.6517,-0.2832,-0.1868,1.6543,-0.2837,-0.1894,1.6548,-0.2579,-0.1881,1.7243,-0.1449,-0.1239,1.6135,-0.1282,-0.1174,1.5913,-0.0841,-0.0921,1.5216,-0.072,-0.1031,1.5293,-0.0479,-0.0964,1.5708,-0.0576,-0.0941,1.5633,-0.1018,-0.1068,1.612,-0.1859,-0.1417,1.6291,-0.1989,-0.1523,1.6307,-0.2412,-0.1704,1.6142,-0.2412,-0.1704,1.6142,-0.1816,-0.1337,1.809,-0.2057,-0.1271,1.7757,-0.1864,-0.1202,1.8186,-0.2233,-0.1404,1.8021,-0.2245,-0.1412,1.8019,-0.2727,-0.1443,1.9289,-0.2322,-0.1393,1.8255,-0.2747,-0.1547,1.9438,-0.2471,-0.1618,1.806,-0.2331,-0.1418,1.8249,-0.2154,-0.1352,1.8209,-0.2154,-0.1352,1.8209,-0.2786,-0.1617,1.8197,-0.2773,-0.1546,1.8612,-0.2781,-0.154,1.8644,-0.2903,-0.1503,1.9562,-0.285,-0.1611,1.9536,-0.2919,-0.1583,1.9359,-0.2948,-0.1553,1.9398,-0.2974,-0.1981,1.6356,-0.2984,-0.1984,1.6327,-0.3121,-0.2024,1.6233,-0.302,-0.1963,1.6508,-0.2961,-0.1978,1.6595,-0.3302,-0.2109,1.6619,-0.3362,-0.211,1.6453,-0.325,-0.2151,1.6555,-0.2987,-0.1947,1.6807,-0.2985,-0.1912,1.6824,-0.2942,-0.1848,1.6927,-0.2898,-0.1954,1.6943,-0.4303,-0.2486,1.7381,-0.4367,-0.2435,1.7375,-0.3898,-0.2374,1.7468,-0.3812,-0.2193,1.7486,-0.3742,-0.2248,1.7175,-0.3754,-0.2211,1.7166,-0.3327,-0.199,1.7127,-0.3269,-0.2049,1.7123,-0.0977,-0.0586,1.6763,-0.1211,-0.0614,1.6437,-0.1951,-0.1105,1.6799,-0.0421,-0.0946,1.6015,-0.035,-0.0864,1.6239,-0.1354,-0.0805,1.6182,-0.2605,-0.1354,1.8057,-0.2837,-0.149,1.9411,-0.2404,-0.1305,1.7523,-0.2912,-0.1803,1.6693,-0.4019,-0.1622,1.4204,-0.4026,-0.163,1.4214,-0.4185,-0.1683,1.3974,-0.4177,-0.1684,1.3984,-0.4324,-0.1706,1.3883,-0.4211,-0.1688,1.4182,-0.4177,-0.1733,1.4224,-0.3497,-0.1672,1.4674,-0.3527,-0.1415,1.4177,-0.4131,-0.1628,1.4584,-0.4051,-0.1697,1.4571,-0.4161,-0.1646,1.4499,-0.4195,-0.1701,1.4461,-0.4495,-0.1869,1.4182,-0.4593,-0.1642,1.4162,-0.3471,-0.1459,1.4147,-0.4518,-0.1759,1.4753,-0.4331,-0.1724,1.4657,-0.448,-0.1794,1.4779,-0.4938,-0.1971,1.4829,-0.4925,-0.1943,1.4831,-0.3617,-0.1457,1.3763,-0.3617,-0.1457,1.3763,-0.3085,-0.1243,1.3934,-0.3183,-0.1306,1.3936,-0.5479,-0.2228,1.5085,-0.5527,-0.2146,1.5084,-0.5162,-0.2069,1.5218,-0.5107,-0.1948,1.518,-0.4853,-0.1953,1.5158,-0.4071,-0.1661,1.523,-0.4018,-0.1695,1.5237,-0.348,-0.1588,1.567,-0.3047,-0.1356,1.5383,-0.2763,-0.1203,1.5538,-0.2837,-0.1468,1.4479,-0.2616,-0.1105,1.4851,-0.2604,-0.1059,1.4803,-0.2082,-0.0905,1.4513,-0.1915,-0.1108,1.4307,-0.279,-0.1141,1.5529,-0.2374,-0.1315,1.4022,-0.2908,-0.1136,1.3876,-0.1106,-0.0475,1.4393,-0.1077,-0.052,1.4347,-0.1312,-0.0607,1.3887,-0.1312,-0.0607,1.3887,-0.1937,-0.0844,1.4121,-0.1868,-0.0884,1.4066,-0.2658,-0.1072,1.3716,-0.2462,-0.0993,1.3491,-0.1671,-0.068,1.3181,-0.1454,-0.0712,1.3787,-0.1569,-0.0684,1.3492,-0.2258,-0.0939,1.383,-0.2176,-0.0962,1.3709,-0.1736,-0.0687,1.314,-0.1983,-0.0625,1.2778,-0.19,-0.0697,1.2792,-0.1959,-0.0844,1.3767,-0.1512,-0.075,1.3619,-0.3844,-0.153,1.5627,-0.3829,-0.1615,1.5601,-0.3281,-0.1376,1.5665,-0.3289,-0.1357,1.5671,-0.381,-0.1668,1.5889,-0.3837,-0.1558,1.6197,-0.3792,-0.1576,1.6334,-0.3367,-0.1427,1.5913,-0.3362,-0.1358,1.5915,-0.3692,-0.1476,1.6836,-0.3894,-0.1524,1.7017,-0.376,-0.1494,1.7022,-0.3194,-0.1311,1.5868,-0.3194,-0.1311,1.5868,-0.378,-0.1663,1.7163,-0.3856,-0.1537,1.7192,-0.3873,-0.1626,1.7002,-0.3131,-0.1204,1.5415,-0.2842,-0.1276,1.5755,-0.2911,-0.1162,1.5853,-0.2999,-0.1243,1.5652,-0.363,-0.1337,1.5688,-0.3611,-0.1242,1.5121,-0.3149,-0.0953,1.4457,-0.2582,-0.0663,1.4056,-0.2139,-0.0591,1.4356,-0.4334,-0.1708,1.3858,-0.0713,-0.0614,1.338,-0.0738,-0.0584,1.3297,-0.0886,-0.0714,1.3029,-0.0976,-0.0703,1.3483,-0.0936,-0.0723,1.3461,-0.1572,-0.0811,1.3584,-0.1026,-0.0783,1.366,-0.1203,-0.0844,1.3689,-0.125,-0.0812,1.3236,-0.1239,-0.096,1.3256,-0.1493,-0.1067,1.3106,-0.0861,-0.0811,1.3034,-0.1817,-0.123,1.3364,-0.1871,-0.119,1.3331,-0.0924,-0.0763,1.2944,-0.0928,-0.0764,1.2947,-0.1167,-0.0889,1.2449,-0.1412,-0.1033,1.3006,-0.1089,-0.0972,1.2475,-0.0558,-0.0392,1.3972,-0.0533,-0.0429,1.3982,-0.0588,-0.0598,1.3613,-0.0588,-0.0598,1.3613,-0.0941,-0.0642,1.3727,-0.2319,-0.1504,1.3226,-0.136,-0.0888,1.4015,-0.1388,-0.0873,1.4035,-0.2333,-0.1189,1.4243,-0.2423,-0.1489,1.343,-0.2644,-0.1542,1.4242,-0.2195,-0.1222,1.496,-0.156,-0.0943,1.4301,-0.1631,-0.1016,1.4809,-0.2273,-0.1288,1.4683,-0.2195,-0.116,1.4924,-0.176,-0.1014,1.4808,-0.1633,-0.0925,1.4881,-0.1552,-0.0974,1.4308,-0.2508,-0.1482,1.4357,-0.2622,-0.1565,1.4242,-0.2901,-0.1738,1.4119,-0.3015,-0.1745,1.4255,-0.2943,-0.1639,1.4214,-0.2939,-0.1614,1.4125,-0.2507,-0.1503,1.436,-0.2805,-0.1661,1.3943,-0.2375,-0.1447,1.4677,-0.2736,-0.1544,1.482,-0.2736,-0.1544,1.482,-0.2787,-0.1681,1.3941,-0.2967,-0.188,1.3758,-0.3022,-0.1814,1.3768,-0.3113,-0.1899,1.34,-0.2326,-0.1583,1.3446,-0.2589,-0.1627,1.3429,-0.2617,-0.1599,1.3433,-0.2884,-0.1876,1.3442,-0.323,-0.2064,1.3419,-0.3319,-0.186,1.3409,-0.2575,-0.1735,1.3044,-0.2607,-0.1641,1.3046,-0.223,-0.1474,1.326,-0.223,-0.1351,1.4706,-0.1486,-0.1277,1.3704,-0.3226,-0.0672,1.2067,-0.3884,-0.1267,1.2118,-0.278,-0.0439,1.187,-0.2589,-0.0157,1.0669,-0.5892,-0.1713,1.1535,-0.55,-0.1454,1.2189,-0.4834,-0.1066,1.2043,-0.5233,-0.1442,1.1152,-0.431,-0.0776,1.2155,-0.4101,-0.0663,1.1595,-0.5466,-0.1513,1.1051,-0.5438,-0.1651,1.0987,-0.5429,-0.1601,1.1207,-0.5515,-0.1691,1.3028,-0.575,-0.1799,1.3295,-0.5624,-0.2016,1.3326,-0.5359,-0.1671,1.3228,-0.5364,-0.1669,1.3215,-0.5391,-0.1725,1.3393,-0.5383,-0.1722,1.3413,-0.073,0.0062,2.1628,-0.0688,0.0113,2.1649,-0.0457,0.0029,2.1793,-0.0507,-0.0014,2.1896,-0.0515,0.0091,2.1932],
 vr:[[0, 1165], [1165, 1575], [1575, 2060], [2060, 2471], [2471, 2950], [2950, 4103], [4103, 7214]],
 fr:[[0, 1676], [1676, 2298], [2298, 3018], [3018, 3640], [3640, 4360], [4360, 5730], [5730, 8902]],
 f:[[4,3,5,0],[6,4,5,0],[7,2,4,0],[8,4,6,1],[6,9,8,0],[10,9,6,0],[10,6,11,0],[11,6,5,0],[5,12,11,2],[13,12,5,0],[3,13,5,0],[14,13,3,1],[4,15,7,0],[16,15,4,2],[8,16,4,0],[9,17,8,0],[18,8,17,1],[19,20,18,0],[21,20,19,2],[20,22,18,0],[22,8,18,0],[23,16,8,1],[8,22,23,0],[23,24,16,0],[25,24,23,0],[25,23,26,0],[27,23,22,1],[23,27,26,0],[22,28,27,0],[20,28,22,1],[29,28,20,0],[26,27,30,2],[19,31,21,0],[33,35,32,0],[33,34,35,1],[32,35,31,0],[21,31,35,2],[21,29,20,0],[35,36,21,0],[36,29,21,1],[34,36,35,0],[34,37,36,0],[38,36,37,0],[29,36,38,0],[29,38,28,1],[32,31,39,0],[39,33,32,0],[40,34,33,0],[40,33,41,0],[33,39,41,2],[43,34,40,0],[43,44,34,0],[34,44,37,1],[43,40,42,0],[45,42,40,2],[45,40,41,0],[46,45,41,0],[44,43,48,1],[43,42,48,0],[42,45,48,2],[45,49,48,0],[46,49,45,0],[44,48,50,1],[44,50,51,0],[37,44,51,0],[52,53,54,0],[52,54,55,0],[54,56,55,2],[56,49,55,0],[56,50,57,0],[49,56,57,1],[58,48,49,0],[57,58,49,2],[50,56,51,0],[56,54,51,0],[54,53,59,1],[54,59,51,0],[60,61,62,2],[63,60,62,0],[64,63,62,0],[65,63,64,1],[64,66,65,0],[67,66,64,0],[68,66,67,0],[69,38,37,0],[67,38,69,1],[69,68,67,0],[69,37,51,0],[59,69,51,1],[59,53,70,0],[52,71,53,2],[71,52,55,0],[53,71,70,0],[63,73,60,1],[73,63,74,0],[75,70,55,2],[75,76,70,0],[59,70,76,0],[59,76,69,1],[69,77,68,0],[77,66,68,0],[79,77,69,0],[69,76,79,0],[76,80,79,1],[76,82,80,0],[82,76,84,0],[84,76,87,0],[75,87,76,0],[70,71,55,2],[75,90,87,0],[91,90,75,0],[91,75,55,1],[91,92,90,0],[92,91,55,2],[90,92,93,0],[90,93,95,0],[93,92,97,1],[98,97,92,0],[55,98,92,2],[100,97,98,0],[100,101,105,0],[107,84,87,1],[84,109,108,0],[110,111,109,0],[110,113,111,0],[113,110,115,0],[110,118,115,1],[120,95,115,0],[118,120,115,0],[95,93,115,1],[122,93,97,0],[115,93,122,2],[123,113,115,0],[126,118,110,0],[126,110,109,1],[84,126,109,0],[128,126,84,2],[128,84,107,0],[115,122,130,0],[115,130,133,1],[115,133,134,0],[115,134,135,0],[137,135,134,0],[134,133,140,0],[115,135,141,1],[143,145,146,0],[145,148,146,0],[146,148,149,0],[151,149,148,0],[151,101,149,2],[101,140,153,0],[105,101,153,0],[151,154,101,1],[154,134,140,0],[154,140,101,2],[154,137,134,0],[137,154,155,0],[151,148,156,1],[145,156,148,0],[157,156,145,2],[158,157,145,0],[158,145,143,0],[151,159,154,1],[151,156,159,0],[157,159,156,0],[160,157,158,0],[161,165,166,0],[161,166,169,2],[169,166,171,0],[155,169,171,0],[173,169,155,1],[155,154,173,0],[154,175,173,2],[159,175,154,0],[177,159,157,0],[177,175,159,1],[178,177,157,0],[178,157,160,2],[160,179,178,0],[158,143,180,0],[160,158,180,1],[160,180,179,0],[180,143,181,0],[183,175,177,0],[177,185,183,0],[188,190,192,1],[192,190,193,0],[192,193,196,0],[198,196,193,1],[198,185,200,0],[200,196,198,2],[200,185,201,0],[201,185,177,0],[201,177,178,1],[180,202,179,0],[180,181,202,2],[202,181,203,0],[203,181,204,0],[201,205,200,1],[196,200,205,0],[206,201,178,0],[206,205,201,0],[205,206,196,0],[179,207,178,1],[208,202,209,0],[207,210,211,0],[212,210,207,0],[212,207,179,0],[212,179,213,2],[213,179,202,0],[208,213,202,0],[208,214,213,1],[215,216,217,0],[214,215,218,2],[215,217,218,0],[218,217,219,0],[218,219,220,1],[210,212,221,0],[221,212,213,2],[221,220,210,0],[218,220,221,0],[213,214,218,1],[213,218,221,0],[210,222,211,0],[210,220,222,0],[223,224,216,0],[216,225,217,1],[216,224,225,0],[220,219,226,0],[226,227,220,1],[220,227,222,0],[229,222,228,2],[211,222,230,0],[230,222,229,0],[222,227,231,1],[232,222,231,0],[233,222,232,2],[228,222,233,0],[229,228,234,0],[236,229,234,1],[228,233,238,0],[234,228,238,0],[238,233,240,0],[232,242,233,0],[233,242,240,1],[226,244,227,0],[244,226,245,0],[245,226,219,0],[245,219,217,0],[242,232,246,2],[217,225,245,0],[224,248,225,0],[223,216,249,1],[250,216,215,0],[216,250,249,2],[214,208,251,0],[209,252,208,0],[252,251,208,1],[252,253,251,0],[209,254,252,2],[254,214,253,0],[252,254,253,0],[214,254,255,1],[255,215,214,0],[256,250,215,0],[255,256,215,0],[249,250,257,0],[250,256,257,2],[258,256,255,0],[255,254,259,0],[259,258,255,1],[254,260,259,0],[254,209,260,2],[261,258,259,0],[258,261,262,0],[259,260,261,1],[209,264,260,0],[260,264,263,2],[209,265,264,0],[209,202,266,0],[202,203,266,1],[266,265,209,0],[204,266,203,0],[265,266,267,0],[260,263,268,0],[264,265,269,1],[270,265,267,0],[269,265,270,0],[270,267,272,1],[267,274,272,0],[204,267,266,2],[267,181,274,0],[204,181,267,0],[55,276,98,1],[277,100,98,0],[100,277,101,2],[101,277,278,0],[276,277,98,0],[280,278,277,1],[282,280,277,0],[283,270,282,0],[269,270,283,0],[282,277,283,0],[283,263,264,1],[264,269,283,0],[284,285,283,0],[285,263,283,0],[283,277,286,0],[284,283,286,2],[277,276,286,0],[284,286,287,0],[286,288,287,1],[276,288,286,0],[276,289,288,2],[288,289,290,0],[55,290,289,0],[291,292,293,1],[294,291,293,0],[284,295,296,2],[294,293,296,0],[295,294,296,0],[284,287,297,1],[284,297,295,0],[55,287,290,0],[287,288,290,0],[55,289,276,0],[298,299,300,1],[55,298,300,0],[299,295,297,0],[299,297,300,1],[55,300,297,0],[55,297,287,2],[301,49,46,0],[302,49,301,0],[49,298,55,1],[49,302,298,0],[303,304,298,2],[305,299,298,0],[304,305,298,0],[305,306,299,1],[305,294,306,0],[303,298,307,0],[307,308,303,0],[309,310,311,0],[312,309,308,1],[308,313,312,0],[307,313,308,0],[298,302,307,0],[314,309,312,0],[315,316,314,2],[314,316,309,0],[316,310,309,0],[317,310,316,1],[317,318,310,0],[319,311,310,2],[310,318,319,0],[311,319,320,0],[321,320,322,1],[323,46,41,0],[46,323,47,2],[323,324,315,0],[324,323,41,0],[316,315,324,1],[316,325,317,0],[324,325,316,0],[325,326,317,0],[325,327,326,0],[327,328,326,2],[0,329,328,0],[0,1,329,0],[328,329,326,1],[326,329,317,0],[329,331,332,2],[331,330,332,0],[333,329,332,0],[334,329,333,1],[317,329,334,0],[334,333,335,2],[333,332,336,0],[337,335,333,0],[317,334,318,1],[334,335,318,0],[338,339,340,0],[341,339,338,0],[341,342,339,0],[343,342,341,1],[344,343,337,0],[342,343,344,0],[337,345,344,1],[333,345,337,0],[345,333,346,2],[333,336,346,0],[341,338,348,0],[341,348,349,1],[341,349,343,0],[343,349,350,2],[349,351,350,0],[349,348,352,0],[352,351,349,1],[352,353,351,0],[353,352,354,0],[354,352,355,0],[354,355,356,0],[356,260,268,1],[355,260,356,0],[261,260,355,0],[355,357,261,0],[262,261,357,0],[357,355,352,2],[262,357,358,0],[357,359,358,0],[352,360,357,1],[360,359,357,0],[348,360,352,2],[348,347,361,0],[348,362,360,0],[361,362,348,1],[358,363,262,0],[356,268,364,2],[354,356,365,0],[365,356,364,0],[364,366,365,1],[367,366,364,0],[364,268,368,0],[364,368,367,0],[263,368,268,0],[285,368,263,1],[367,368,369,0],[368,285,369,0],[366,367,370,1],[372,366,370,0],[370,371,372,2],[366,372,373,0],[370,367,371,0],[319,318,374,1],[374,373,319,0],[375,322,320,2],[375,320,319,0],[375,319,373,0],[375,373,372,1],[375,372,371,0],[367,369,371,0],[376,373,374,0],[366,373,377,0],[376,377,373,1],[376,378,377,0],[318,335,374,0],[371,369,292,0],[375,371,292,0],[292,369,293,2],[369,296,293,0],[285,296,369,0],[284,296,285,1],[375,379,322,0],[379,305,322,2],[375,292,379,0],[294,305,379,0],[292,291,379,1],[294,379,291,0],[322,305,380,2],[380,305,304,0],[30,382,26,0],[382,383,26,1],[383,384,26,0],[26,384,25,0],[386,385,383,0],[383,381,386,0],[382,381,383,2],[386,381,388,0],[386,388,387,0],[387,388,389,1],[387,389,390,0],[393,392,391,2],[389,391,390,0],[393,391,389,0],[394,30,27,1],[27,28,394,0],[395,30,394,2],[395,381,30,0],[396,381,395,0],[396,388,381,1],[396,389,388,0],[397,389,396,0],[397,393,389,0],[398,393,397,0],[397,399,398,1],[38,67,28,0],[28,67,64,0],[394,28,400,1],[394,400,395,0],[28,64,400,2],[395,400,61,0],[61,396,395,0],[72,61,60,1],[72,396,61,0],[72,397,396,2],[399,397,72,0],[399,401,398,0],[402,61,400,1],[402,400,403,0],[62,403,64,0],[403,400,64,0],[404,402,403,0],[62,404,403,1],[404,62,61,0],[402,404,61,0],[474,475,476,0],[475,450,476,0],[448,450,475,2],[414,478,479,0],[413,479,477,0],[414,479,413,1],[412,477,474,0],[413,477,412,2],[412,474,411,0],[411,474,476,0],[476,410,411,1],[481,410,476,0],[450,483,476,2],[483,481,476,0],[452,483,450,0],[415,478,414,1],[415,417,478,0],[478,417,485,0],[487,478,485,0],[474,477,488,0],[488,475,474,1],[448,475,488,0],[489,448,488,0],[449,448,489,1],[464,449,489,0],[478,491,479,2],[478,487,427,0],[478,427,491,0],[427,487,429,1],[491,427,426,0],[492,426,430,2],[492,491,426,0],[479,491,493,0],[493,477,479,1],[493,491,492,0],[494,477,493,0],[488,477,494,0],[492,494,493,0],[488,494,489,1],[489,494,490,0],[490,494,492,0],[495,496,497,6],[498,497,499,6],[498,499,500,5],[500,499,501,6],[500,501,502,0],[502,501,503,1],[504,502,503,0],[464,489,504,2],[489,505,504,0],[490,505,489,0],[505,502,504,1],[492,430,506,0],[506,505,490,2],[506,490,492,0],[507,505,506,0],[507,502,505,1],[497,508,495,6],[498,509,497,5],[509,508,497,6],[500,510,498,6],[510,509,498,5],[511,502,507,0],[511,500,502,0],[507,506,440,1],[506,430,440,0],[509,513,508,6],[513,512,508,5],[509,514,513,6],[512,513,514,6],[516,514,515,5],[437,516,515,6],[437,434,516,6],[517,516,434,5],[434,433,517,6],[518,512,517,6],[433,518,517,5],[508,512,519,6],[519,512,518,6],[520,496,495,5],[495,508,520,6],[520,508,519,6],[517,521,516,5],[514,516,521,6],[512,521,517,6],[521,512,514,5],[432,518,433,6],[518,522,519,6],[522,518,432,5],[523,520,519,6],[519,524,523,6],[523,524,525,5],[524,526,525,6],[525,526,527,6],[526,528,527,5],[527,528,529,6],[528,530,529,6],[529,530,531,5],[530,532,531,6],[531,532,533,6],[525,534,523,5],[527,535,525,6],[525,535,534,6],[527,536,535,5],[529,536,527,6],[531,537,529,6],[529,537,536,5],[531,538,537,6],[533,538,531,6],[533,539,538,5],[533,540,539,6],[541,540,533,6],[540,541,542,5],[542,541,543,6],[542,543,544,6],[532,545,533,5],[533,546,541,6],[545,546,533,6],[543,541,547,5],[547,541,546,6],[548,543,547,6],[543,548,549,0],[550,551,552,0],[553,551,550,1],[553,554,551,0],[555,554,553,2],[555,556,554,0],[549,544,543,0],[554,556,544,1],[556,542,544,0],[557,542,556,5],[557,540,542,6],[558,540,557,6],[540,558,539,5],[538,539,559,6],[538,560,537,6],[538,559,560,5],[554,544,561,0],[561,544,549,1],[549,548,561,0],[561,562,554,0],[553,563,564,0],[564,555,553,0],[556,555,565,2],[556,565,566,0],[566,557,556,0],[567,557,566,6],[567,558,557,6],[568,558,567,5],[558,568,539,6],[539,569,559,6],[539,568,569,5],[555,564,570,0],[570,565,555,2],[571,567,566,5],[571,568,567,6],[572,568,571,6],[568,572,569,5],[559,569,560,6],[569,572,573,6],[569,573,560,5],[560,573,574,6],[560,574,575,6],[565,1115,566,0],[565,570,1115,1],[566,1115,577,0],[577,571,566,2],[578,572,571,6],[578,571,577,0],[579,572,578,5],[572,580,573,6],[572,579,580,6],[575,574,581,5],[575,581,576,0],[576,581,582,1],[576,582,583,0],[583,582,584,0],[583,584,585,0],[585,584,586,0],[587,576,583,1],[587,583,588,6],[588,583,585,5],[588,585,459,6],[459,585,457,0],[585,586,457,2],[584,589,586,0],[586,589,457,0],[457,589,590,1],[589,592,590,0],[590,592,594,2],[579,578,595,0],[595,578,596,0],[577,596,578,1],[579,595,597,0],[597,580,579,0],[573,598,574,6],[573,580,598,0],[574,598,599,1],[574,599,581,0],[581,600,582,0],[581,599,600,0],[584,601,589,0],[582,601,584,2],[582,600,601,0],[597,595,602,0],[597,602,604,1],[597,606,580,0],[597,604,606,2],[580,606,608,0],[580,608,598,0],[598,610,599,1],[598,608,610,0],[599,612,600,2],[599,610,612,0],[600,612,614,0],[600,614,601,1],[601,614,616,0],[601,616,589,0],[589,618,592,0],[589,616,618,0],[604,602,620,1],[416,421,484,0],[621,424,425,0],[484,621,486,1],[621,425,486,0],[421,621,484,2],[621,421,622,0],[622,421,420,0],[420,419,622,1],[624,623,471,0],[626,623,624,2],[626,624,627,0],[627,628,626,0],[627,629,628,1],[629,188,630,0],[628,629,630,0],[486,425,428,0],[627,624,631,0],[629,627,633,1],[633,627,631,0],[623,419,418,0],[623,418,471,0],[635,621,622,0],[419,635,622,2],[635,424,621,0],[626,635,623,0],[635,419,623,1],[424,635,636,0],[636,635,626,2],[626,628,636,0],[424,636,637,0],[628,630,637,1],[637,636,628,0],[637,630,638,2],[630,188,639,0],[188,192,639,0],[630,639,638,1],[638,639,640,0],[639,641,640,0],[192,196,641,0],[639,192,641,0],[640,641,642,2],[641,196,643,0],[196,206,643,0],[641,643,642,1],[642,643,644,0],[645,647,648,2],[650,647,645,0],[650,651,647,0],[652,651,650,1],[652,644,651,0],[653,644,652,2],[642,644,653,0],[640,642,654,0],[654,642,653,1],[655,640,654,0],[638,640,655,0],[656,638,655,0],[656,424,637,0],[637,638,656,1],[644,643,206,0],[207,206,178,0],[644,206,651,1],[206,207,651,0],[651,207,211,2],[651,230,647,0],[651,211,230,0],[647,230,229,1],[648,229,236,0],[647,229,648,2],[633,657,629,0],[629,660,188,0],[629,657,660,1],[188,660,662,0],[188,662,664,0],[664,662,667,0],[669,664,667,0],[671,664,669,1],[672,671,669,0],[674,671,672,0],[671,674,675,0],[671,675,165,0],[165,675,676,2],[677,671,165,0],[677,165,161,0],[664,671,677,1],[682,683,685,0],[682,686,683,2],[682,687,686,0],[686,692,691,0],[683,686,691,1],[694,691,692,0],[692,695,694,2],[674,672,697,0],[697,695,692,0],[697,672,695,1],[674,692,675,0],[674,697,692,0],[676,675,703,0],[676,705,165,0],[703,705,676,1],[166,707,141,0],[165,707,166,0],[705,707,165,1],[141,707,708,0],[115,141,708,2],[115,708,709,0],[707,709,708,0],[710,709,707,1],[705,711,707,0],[711,710,707,2],[682,713,687,0],[682,712,713,0],[713,712,711,1],[705,713,711,0],[716,711,712,0],[717,712,682,0],[716,712,717,0],[716,710,711,1],[709,720,115,0],[720,709,710,0],[720,123,115,0],[710,721,720,0],[710,716,721,2],[720,721,123,0],[123,721,722,0],[722,721,725,1],[725,721,726,0],[721,716,726,2],[716,717,726,0],[725,726,728,0],[74,729,731,1],[729,732,731,0],[732,733,731,2],[732,734,733,0],[735,734,108,0],[109,735,108,1],[109,736,735,0],[738,736,109,0],[738,109,740,0],[740,109,111,0],[740,741,738,2],[743,741,740,0],[743,722,741,0],[722,725,745,1],[741,722,745,0],[749,736,750,2],[750,752,749,0],[735,736,749,0],[734,735,733,1],[733,735,749,0],[755,756,758,2],[760,756,755,0],[763,760,755,0],[760,763,765,1],[765,763,767,0],[767,752,765,0],[768,752,767,0],[749,752,768,0],[733,749,769,1],[769,749,768,0],[770,733,769,0],[731,733,770,1],[770,74,731,0],[769,73,770,2],[770,73,74,0],[768,771,772,0],[769,768,772,1],[763,772,771,0],[771,767,763,2],[773,755,758,0],[774,755,773,0],[774,763,755,1],[775,772,763,0],[775,763,774,0],[767,771,768,0],[776,774,773,0],[776,773,777,1],[777,773,778,0],[773,758,778,0],[778,758,779,0],[780,775,774,0],[780,774,776,2],[781,775,780,0],[782,781,780,0],[782,780,783,1],[783,780,776,0],[784,782,783,2],[772,775,781,0],[785,781,782,0],[785,782,784,1],[786,785,784,0],[786,784,787,2],[784,783,788,0],[787,784,788,0],[783,776,789,1],[789,776,777,0],[788,783,789,0],[778,779,790,0],[790,779,791,0],[777,778,792,1],[792,778,790,0],[789,777,793,0],[793,777,792,1],[788,789,456,0],[456,789,793,2],[787,788,456,0],[593,787,456,0],[591,786,787,1],[591,787,593,0],[617,786,591,2],[617,794,786,0],[794,785,786,0],[615,794,617,1],[615,795,794,0],[613,795,615,0],[792,453,793,0],[793,453,455,0],[455,456,793,1],[796,790,791,0],[792,797,453,0],[797,790,796,0],[790,797,792,0],[797,798,453,2],[796,798,797,0],[453,798,800,0],[799,453,800,1],[454,453,799,0],[451,454,482,2],[482,454,799,0],[482,799,480,0],[480,799,408,1],[800,408,799,0],[407,408,800,2],[407,800,406,0],[800,798,406,0],[801,406,798,1],[801,798,796,0],[791,802,796,0],[802,801,796,0],[804,802,791,0],[804,791,806,2],[806,791,779,0],[409,480,408,0],[468,801,802,1],[405,406,801,0],[468,405,801,2],[728,808,725,0],[725,808,809,0],[808,810,809,1],[811,809,810,0],[813,809,811,2],[813,815,809,0],[818,815,813,0],[815,820,758,1],[818,820,815,0],[758,822,779,0],[820,822,758,0],[779,824,806,0],[822,824,779,1],[827,806,824,0],[829,806,827,0],[725,809,832,1],[745,725,832,0],[832,809,815,2],[827,836,829,0],[829,836,839,0],[836,841,839,1],[839,841,844,0],[685,845,682,2],[841,845,844,0],[844,845,847,0],[845,685,847,1],[847,685,850,0],[850,685,683,0],[850,683,851,0],[851,683,853,0],[851,853,856,1],[856,853,698,0],[856,698,857,0],[857,698,859,0],[859,633,857,0],[657,633,859,2],[845,861,682,0],[862,861,845,0],[728,726,864,1],[864,808,728,0],[808,867,810,2],[869,811,810,0],[867,869,810,0],[870,811,869,1],[867,870,869,0],[872,870,867,2],[867,862,872,0],[862,867,861,0],[861,874,682,1],[874,717,682,0],[880,435,436,5],[515,880,436,6],[436,437,515,6],[514,880,515,5],[514,509,880,6],[509,510,880,6],[435,880,510,5],[881,435,510,6],[511,881,500,2],[881,510,500,5],[511,507,882,0],[507,440,882,1],[882,881,511,0],[882,440,439,2],[882,438,881,6],[438,435,881,5],[439,438,882,1],[885,883,884,6],[460,886,887,5],[886,460,461,6],[883,886,461,6],[886,883,885,5],[496,888,497,6],[497,885,499,6],[497,888,885,5],[884,499,885,6],[463,499,884,6],[462,883,461,5],[462,463,884,6],[883,462,884,6],[889,464,504,0],[889,504,503,2],[465,464,889,0],[889,466,465,0],[501,890,503,1],[501,499,890,6],[890,463,466,5],[890,466,889,6],[499,463,890,6],[503,890,889,1],[496,891,888,6],[885,888,891,6],[892,891,496,5],[892,496,520,6],[523,534,892,6],[892,520,523,5],[537,560,575,6],[537,575,536,6],[536,575,576,5],[535,576,587,6],[536,576,535,6],[534,587,588,5],[535,587,534,6],[893,588,459,6],[892,534,893,5],[534,588,893,6],[459,894,893,6],[894,891,892,5],[894,887,891,6],[892,893,894,6],[885,895,886,5],[887,895,891,6],[886,895,887,6],[895,885,891,5],[894,458,887,6],[458,894,459,6],[458,460,887,5],[896,898,899,2],[900,896,899,0],[828,825,900,0],[900,838,828,1],[812,838,900,0],[899,812,900,2],[898,819,899,0],[821,819,898,0],[823,821,898,1],[897,823,898,0],[826,823,897,0],[901,826,897,0],[819,814,899,0],[814,812,899,1],[904,843,902,0],[843,837,902,0],[837,871,902,0],[871,863,902,0],[902,863,903,2],[863,846,903,0],[846,842,903,0],[467,905,906,1],[906,907,467,0],[906,908,907,2],[906,909,908,0],[905,910,906,0],[911,912,910,1],[912,913,910,0],[910,913,906,2],[913,912,914,0],[913,914,906,0],[910,905,915,1],[905,467,469,0],[905,469,915,0],[467,907,473,0],[907,908,918,0],[473,907,918,1],[908,919,918,0],[919,921,918,0],[921,919,922,1],[923,910,915,0],[911,910,923,2],[924,923,915,0],[923,924,926,0],[914,927,906,1],[914,912,840,0],[840,912,830,2],[912,928,830,0],[912,911,928,0],[928,805,830,1],[803,805,928,0],[929,803,928,0],[929,916,803,0],[926,925,929,0],[925,916,929,1],[911,923,926,0],[929,928,911,0],[926,929,911,0],[805,807,830,0],[916,470,803,2],[848,914,840,0],[914,848,927,0],[848,849,927,1],[927,849,852,0],[930,927,852,2],[931,930,852,0],[931,909,930,0],[908,909,931,1],[906,930,909,0],[906,927,930,2],[932,922,933,0],[934,932,933,0],[919,933,922,1],[933,908,931,0],[933,931,934,0],[919,908,933,0],[934,931,858,0],[931,852,858,2],[858,634,632,0],[934,858,632,0],[625,932,934,1],[632,625,934,0],[932,625,917,2],[932,917,920,0],[922,932,920,0],[625,472,917,1],[834,935,747,0],[935,937,747,2],[747,937,753,0],[766,753,937,0],[938,766,937,1],[938,937,936,0],[762,936,835,0],[764,938,936,0],[762,764,936,0],[764,766,938,1],[875,873,939,0],[939,873,944,0],[941,944,873,1],[868,866,873,0],[946,941,873,2],[946,873,866,0],[941,946,943,0],[947,946,866,1],[946,947,943,0],[949,948,947,2],[719,948,949,0],[947,948,943,0],[947,866,865,1],[865,727,949,0],[949,727,719,0],[949,947,865,0],[719,718,940,0],[718,876,940,1],[945,942,940,0],[942,719,940,0],[719,942,950,0],[948,719,950,0],[952,680,164,2],[953,952,164,0],[953,164,187,0],[187,199,953,1],[199,954,953,0],[953,954,951,2],[195,678,951,0],[197,954,199,0],[195,951,197,1],[951,954,197,0],[689,960,690,2],[956,690,960,0],[956,958,690,0],[964,963,961,1],[963,964,965,0],[964,715,965,0],[706,965,715,0],[706,704,965,0],[963,966,961,1],[966,958,961,0],[958,966,690,0],[963,965,704,1],[966,963,702,0],[690,966,702,2],[702,963,704,0],[690,702,701,0],[959,688,714,1],[715,959,714,0],[964,962,715,2],[962,957,715,0],[959,715,957,0],[955,959,957,1],[973,967,971,0],[974,973,971,0],[973,974,968,0],[974,972,968,0],[967,973,742,1],[967,742,969,0],[742,746,969,0],[973,739,742,0],[973,737,739,0],[968,751,973,2],[751,737,973,0],[968,970,751,0],[970,754,751,1],[970,748,754,0],[112,114,975,2],[724,744,977,0],[744,979,977,0],[744,112,979,1],[112,975,979,0],[975,114,978,2],[114,124,978,0],[978,124,723,0],[976,978,723,1],[831,816,982,0],[984,831,982,0],[982,980,984,0],[984,980,981,0],[985,981,980,2],[983,985,980,0],[983,817,985,0],[817,759,985,1],[985,759,757,0],[986,981,985,2],[986,984,981,0],[986,985,757,0],[986,757,987,1],[831,984,987,0],[984,986,987,2],[757,761,987,0],[833,987,761,0],[833,831,987,1],[167,988,172,0],[988,990,172,0],[138,172,990,0],[992,138,990,0],[136,992,991,1],[142,136,991,0],[142,991,168,0],[991,989,168,1],[136,138,992,0],[993,194,191,2],[995,666,681,0],[996,995,681,0],[995,996,997,1],[998,997,996,0],[997,998,999,2],[994,997,999,0],[665,994,999,0],[189,665,999,1],[189,999,191,0],[998,1000,999,0],[1000,998,996,0],[1000,993,191,0],[999,1000,191,1],[996,993,1000,0],[996,681,993,0],[993,679,194,0],[681,679,993,0],[1001,72,60,2],[60,73,1003,0],[60,1003,1001,0],[1001,1003,1002,1],[73,1004,1003,0],[769,1004,73,2],[1004,1002,1003,0],[769,772,1004,0],[794,1005,785,1],[1005,781,785,0],[795,1005,794,2],[1005,772,781,0],[1005,1004,772,0],[1006,399,72,1],[1001,1006,72,0],[1002,1006,1001,0],[401,399,1006,0],[1007,1006,1002,0],[1008,1007,1002,1],[1008,1002,1004,0],[1008,1004,1005,0],[795,1008,1005,1],[1009,1008,795,0],[1009,1007,1008,2],[1010,1007,1009,0],[1010,1009,795,0],[613,1010,795,1],[611,1010,613,0],[609,1010,611,2],[609,1011,1010,0],[1011,1007,1010,0],[1012,1006,1007,1],[1011,1012,1007,0],[1012,401,1006,0],[1013,1012,1011,0],[605,603,1013,0],[605,1013,607,1],[607,1013,1011,0],[607,1011,609,0],[398,401,1014,0],[1012,1014,401,0],[1015,1014,1012,2],[1012,1013,1015,0],[603,1016,1013,0],[1015,1013,1016,1],[619,1016,603,0],[1017,1023,1019,2],[125,1017,1019,0],[125,1019,117,0],[1017,125,127,1],[127,106,1017,0],[106,1021,1017,2],[119,1020,1018,0],[116,1020,119,0],[119,1022,94,1],[89,94,1022,0],[88,89,1022,0],[88,1022,106,0],[1021,1022,119,0],[1022,1021,106,2],[1018,1021,119,0],[1021,1023,1017,0],[1018,1023,1021,1],[1030,1024,1025,0],[1024,139,1025,2],[1025,139,131,0],[1024,152,139,0],[152,1024,104,1],[1024,1028,104,0],[1027,129,1026,2],[1027,132,129,0],[121,1029,129,0],[1029,121,96,1],[1029,99,104,0],[99,1029,96,0],[1028,1026,129,0],[1028,1029,104,0],[1029,1028,129,1],[1028,1030,1026,0],[1030,1028,1024,0],[1031,1033,1034,1],[1034,83,1031,0],[83,85,1031,2],[1034,1033,1036,0],[1033,1037,1036,0],[1032,1037,1033,1],[1032,1035,1039,0],[1035,86,1039,2],[1037,1032,1040,0],[1037,1040,1036,0],[1036,1040,1042,1],[1042,1040,1041,0],[1034,81,83,0],[1034,1036,81,0],[1036,78,81,0],[78,1036,1042,1],[730,1046,1041,0],[1041,1040,730,0],[1048,1040,1032,0],[1039,1048,1032,0],[1040,1048,730,2],[1049,273,275,0],[1051,1049,1050,0],[1052,1049,1051,1],[1049,1052,273,0],[1050,1049,147,2],[150,1050,147,0],[1049,275,144,0],[147,1049,144,1],[182,144,275,0],[1052,271,273,2],[281,271,1052,0],[1053,281,1052,0],[279,281,1053,1],[279,1053,1055,0],[103,279,1055,0],[1056,1055,1053,0],[1056,1053,1052,0],[1051,1056,1052,1],[1050,1056,1051,0],[1050,150,1054,0],[150,102,1054,1],[1057,1058,1059,0],[1060,446,1061,2],[1061,446,445,0],[1058,443,1060,0],[1060,443,446,1],[443,1058,441,0],[441,1058,1057,2],[1062,1057,1059,0],[1059,1063,1062,0],[1064,1062,1063,1],[1065,1064,1063,0],[1066,1064,1065,0],[1067,1066,1065,0],[1068,1066,1067,0],[1068,237,1066,1],[649,237,1068,0],[442,441,1057,0],[1062,243,1057,0],[243,442,1057,0],[241,243,1062,2],[239,241,1062,0],[1064,239,1062,0],[235,239,1064,1],[237,235,1066,0],[1066,235,1064,2],[247,442,243,0],[646,649,1069,0],[1069,649,1068,1],[1069,1068,1070,0],[1070,1068,1067,2],[1070,1067,1071,0],[1071,1067,1072,0],[1067,1065,1072,6],[1065,1063,1073,6],[1073,1063,1074,5],[1063,1059,1074,6],[1058,1074,1059,6],[1075,1074,1058,5],[1060,1075,1058,0],[1076,1075,1060,0],[1060,1061,1076,1],[1076,1061,1077,0],[1076,1078,1075,6],[1078,1079,1075,5],[1075,1079,1074,6],[1080,1074,1079,6],[1073,1074,1080,5],[1065,1073,1081,6],[1081,1073,1080,6],[1072,1065,1081,5],[1083,1070,1071,1],[1083,1071,1082,0],[1084,1080,545,5],[1080,1079,545,6],[1084,545,532,6],[545,1079,1085,5],[545,1085,546,6],[1078,1085,1079,6],[1086,1085,1078,5],[1076,1086,1078,6],[1086,546,1085,6],[547,546,1086,5],[548,547,1087,0],[1076,1077,1087,1],[1087,1086,1076,0],[1087,547,1086,6],[1077,1088,1087,0],[1061,1089,1077,0],[1088,1077,1089,1],[1090,1089,1061,0],[1061,445,1091,0],[1090,1061,1091,0],[1091,445,444,0],[548,1087,1092,1],[561,548,1092,0],[1092,1087,1088,0],[1089,1093,1088,0],[1089,1090,1094,0],[1094,1093,1089,2],[1091,1095,1090,0],[444,1096,1091,0],[447,1096,444,1],[1092,1097,561,0],[561,1097,1098,2],[1099,1092,1088,0],[1099,1088,1093,0],[1097,1092,1100,1],[1100,1092,1099,0],[1100,1098,1097,2],[561,1098,1101,0],[551,1101,552,0],[1101,1098,1100,1],[1101,1102,561,0],[1102,562,561,0],[551,554,562,0],[551,1102,1101,0],[562,1102,551,1],[1103,1101,1100,0],[1104,1101,1103,0],[552,1101,1104,1],[552,1104,1105,0],[1106,1104,1103,2],[1093,1107,1099,0],[1103,1100,1108,0],[1108,1100,1099,1],[1109,66,77,0],[1109,65,66,2],[65,1109,1111,0],[65,1110,63,0],[1110,65,1111,1],[1109,1045,1111,0],[63,1045,74,0],[1045,729,74,0],[1111,1045,1110,0],[1110,1045,63,1],[1044,1045,1109,0],[1043,1044,1109,0],[1043,1109,77,0],[1038,84,108,0],[734,1112,108,2],[1112,734,732,0],[1112,1038,108,0],[1047,1112,732,1],[1047,732,729,0],[1038,1112,1047,2],[570,564,1119,0],[1115,570,1120,0],[1119,1120,570,1],[1120,1118,1121,0],[1121,1117,1114,2],[1114,1117,1113,0],[1121,1115,1120,0],[1114,1115,1121,1],[1115,1116,577,0],[1116,596,577,0],[1128,1129,1122,0],[1124,1128,1122,0],[1125,1129,1128,2],[1125,1123,1129,0],[1129,1123,170,0],[163,170,1127,1],[170,1123,1127,0],[174,1129,170,2],[174,176,1129,0],[176,184,1129,0],[184,1122,1129,1],[1122,184,1126,0],[184,186,1126,2],[186,162,1126,0],[214,251,253,0],[262,363,1130,1],[257,256,1130,0],[1130,256,1131,0],[262,1131,258,0],[262,1130,1131,0],[1130,1132,257,1],[1134,325,324,0],[324,1141,1134,0],[1134,1141,1133,1],[1141,324,41,0],[1141,39,31,2],[39,1141,41,0],[1134,327,325,0],[1141,1137,1133,1],[1137,1135,1133,0],[1137,1141,31,2],[1142,0,328,0],[1140,1142,328,0],[328,327,1136,1],[1136,1138,328,0],[1140,328,1138,0],[1139,11,12,0],[1139,1138,1136,0],[1136,11,1139,1],[329,1,331,0],[1144,659,860,0],[700,1144,860,0],[1144,700,673,0],[1145,1144,673,2],[1146,1145,668,0],[668,663,1146,0],[1146,663,661,1],[1147,1146,661,0],[1147,661,658,2],[1143,1147,658,0],[1145,670,668,0],[673,670,1145,1],[1145,1146,1148,0],[1144,1145,1148,2],[1150,1149,854,0],[1149,699,854,0],[1149,696,699,1],[1149,693,696,0],[1149,1151,693,0],[855,684,1151,0],[1151,684,693,0],[422,1152,877,1],[877,1152,1153,0],[1155,652,650,0],[1152,1155,1153,1],[1155,650,1156,0],[1153,1155,1156,2],[1156,650,645,0],[654,653,1158,0],[1158,653,652,1],[1158,652,1155,0],[1152,1158,1155,2],[1159,1158,1152,0],[1159,654,1158,0],[422,1159,1152,1],[655,654,1159,0],[422,655,1159,0],[656,655,422,0],[656,422,423,0],[423,424,656,1],[1082,1071,526,6],[522,524,519,6],[524,1082,526,5],[1160,1083,1082,6],[1160,1082,524,6],[522,1160,524,5],[432,1160,522,6],[1161,1083,1160,6],[432,1161,1160,5],[431,1161,432,2],[431,1162,1161,0],[431,1163,1162,0],[879,1163,431,1],[879,1154,1163,0],[878,1154,879,2],[1154,1157,1163,0],[1163,646,1069,0],[1157,646,1163,1],[1164,1070,1083,0],[1162,1164,1161,0],[1161,1164,1083,0],[1162,1163,1164,0],[1163,1069,1164,2],[1164,1069,1070,0],[1071,1072,528,6],[526,1071,528,6],[528,1072,530,5],[1072,1081,530,6],[1081,1084,532,6],[530,1081,532,5],[1081,1080,1084,6],[1165,1166,1167,0],[1167,1168,1165,0],[1167,1169,1168,0],[1167,1166,1170,1],[1167,1171,1169,0],[1170,1166,1172,0],[1172,1166,1173,0],[1166,1174,1173,0],[1174,1175,1173,3],[1174,1176,1175,0],[1176,1177,1175,0],[1176,1178,1177,1],[1178,1179,1177,0],[1172,1173,1181,3],[1183,1172,1181,0],[1170,1172,1184,0],[1184,1172,1183,1],[1186,1184,1183,0],[1187,1184,1186,3],[1170,1184,1187,0],[1171,1170,1187,0],[1167,1170,1171,1],[1187,1186,1189,0],[1189,1186,1192,0],[1194,1187,1189,0],[1196,1187,1194,0],[1171,1187,1196,1],[1197,1171,1196,0],[1200,1171,1197,0],[1202,1171,1200,1],[1204,1171,1202,0],[1169,1171,1204,3],[1206,1169,1204,0],[1168,1169,1206,0],[1209,1168,1206,1],[1211,1168,1209,0],[1212,1213,1214,3],[1178,1214,1179,0],[1215,1176,1174,0],[1215,1178,1176,1],[1372,1178,1215,0],[1216,1174,1166,0],[1216,1215,1174,0],[1165,1216,1166,0],[1216,1165,1168,1],[1217,1168,1211,0],[1217,1216,1168,0],[1219,1217,1211,0],[1220,1217,1219,0],[1221,1217,1220,3],[1214,1213,1179,0],[1213,1223,1179,0],[1213,1224,1223,1],[1179,1223,1177,0],[1223,1224,1225,3],[1224,1226,1225,0],[1224,1227,1226,0],[1224,1228,1227,1],[1228,1229,1227,0],[1230,1232,1231,3],[1232,1233,1231,0],[1232,1234,1233,0],[1235,1229,1228,1],[1236,1230,1229,0],[1235,1236,1229,0],[1238,1237,1240,0],[1234,1237,1233,0],[1242,1237,1234,3],[1234,1243,1242,0],[1244,1234,1232,0],[1244,1243,1234,1],[1245,1232,1230,0],[1245,1244,1232,3],[1236,1245,1230,0],[1246,1235,1228,0],[1247,1246,1228,1],[1247,1228,1224,0],[1212,1247,1213,3],[1247,1224,1213,0],[1248,1244,1245,0],[1236,1248,1245,1],[1249,1236,1235,0],[1249,1250,1236,0],[1250,1248,1236,0],[1250,1251,1248,0],[1248,1252,1244,1],[1248,1251,1252,0],[1244,1252,1243,0],[1246,1249,1235,1],[1253,1246,1247,0],[1254,1253,1247,3],[1255,1254,1247,0],[1255,1247,1212,0],[1256,1255,1212,1],[1257,1255,1256,0],[1259,1258,1257,3],[1260,1261,1262,0],[1262,1261,1259,0],[1259,1263,1258,1],[1261,1263,1259,0],[1257,1264,1255,0],[1258,1264,1257,0],[1264,1254,1255,0],[1265,1253,1254,1],[1266,1246,1253,0],[1265,1266,1253,0],[1266,1267,1246,0],[1267,1249,1246,0],[1250,1268,1251,3],[1267,1250,1249,0],[1269,1265,1254,0],[1264,1269,1254,1],[1263,1264,1258,0],[1250,1270,1268,3],[1271,1270,1250,0],[1271,1250,1267,0],[1272,1271,1267,1],[1272,1267,1266,0],[1273,1272,1266,3],[1273,1266,1265,0],[1273,1265,1269,0],[1263,1269,1264,1],[1274,1269,1263,0],[1275,1274,1263,0],[1260,1276,1261,0],[1276,1263,1261,0],[1276,1275,1263,1],[1277,1275,1276,0],[1278,1279,1272,0],[1272,1280,1278,1],[1281,1278,1280,0],[1280,1282,1281,3],[1280,1272,1273,0],[1282,1280,1283,0],[1283,1280,1273,1],[1274,1284,1269,0],[1284,1273,1269,3],[1284,1283,1273,0],[1275,1285,1274,0],[1285,1284,1274,1],[1285,1283,1284,0],[1286,1285,1275,0],[1285,1287,1283,0],[1287,1282,1283,0],[1286,1287,1285,1],[1288,1281,1289,0],[1287,1288,1282,0],[1288,1291,1282,0],[1288,1289,1291,0],[1289,1282,1291,3],[1281,1282,1289,0],[1286,1292,1287,0],[1288,1292,1290,1],[1292,1288,1287,0],[1293,1292,1286,3],[1292,1293,1294,0],[1290,1292,1294,0],[1277,1286,1275,1],[1295,1293,1286,0],[1293,1295,1296,3],[1295,1297,1296,0],[1298,1277,1276,0],[1298,1286,1277,1],[1299,1286,1298,0],[1299,1295,1286,0],[1300,1297,1295,0],[1300,1295,1299,0],[1297,1300,1301,3],[1302,1276,1260,0],[1302,1298,1276,0],[1303,1298,1302,1],[1303,1299,1298,0],[1304,1299,1303,3],[1304,1300,1299,0],[1301,1300,1305,0],[1305,1300,1306,1],[1306,1300,1304,0],[1307,1304,1303,3],[1307,1303,1308,0],[1308,1303,1302,0],[1308,1302,1309,1],[1309,1302,1260,0],[1309,1260,1310,0],[1310,1260,1262,0],[1307,1308,1311,0],[1311,1308,1309,1],[1312,1306,1304,0],[1312,1304,1307,0],[1312,1307,1313,1],[1313,1307,1311,0],[1313,1311,1314,3],[1314,1311,1315,0],[1311,1309,1316,0],[1315,1311,1316,1],[1316,1309,1310,0],[1315,1316,1317,3],[1318,1314,1315,0],[1318,1313,1314,0],[1319,1312,1313,1],[1320,1312,1319,0],[1322,1313,1318,0],[1324,1318,1315,0],[1322,1318,1324,0],[1326,1313,1322,1],[1326,1319,1313,0],[1241,1320,1319,0],[1241,1319,1326,0],[1239,1320,1241,0],[1320,1327,1312,3],[1320,1239,1327,0],[1312,1327,1328,0],[1328,1329,1312,1],[1312,1329,1306,0],[1329,1305,1306,3],[1262,1259,1330,0],[1310,1262,1330,0],[1316,1310,1331,1],[1317,1316,1331,0],[1333,1317,1331,3],[1324,1315,1317,0],[1324,1317,1333,0],[1310,1330,1334,1],[1335,1310,1334,0],[1331,1310,1335,0],[1336,1331,1335,0],[1338,1331,1336,0],[1333,1331,1338,1],[1338,1336,1339,0],[1341,1335,1340,0],[1336,1335,1341,1],[1343,1336,1341,0],[1339,1336,1343,3],[1341,1340,1344,0],[1346,1341,1344,0],[1343,1341,1346,1],[1346,1344,1348,0],[1259,1257,1349,3],[1330,1259,1349,0],[1334,1330,1350,0],[1335,1334,1350,1],[1340,1335,1351,0],[1335,1350,1351,0],[1340,1351,1352,0],[1344,1340,1352,0],[1348,1344,1354,1],[1354,1344,1355,0],[1354,1355,1358,0],[1344,1352,1355,0],[1330,1359,1350,0],[1330,1349,1359,3],[1257,1256,1349,0],[1221,1220,1361,0],[1363,1221,1361,1],[1364,1221,1363,0],[1367,1364,1363,3],[1367,1358,1364,0],[1364,1358,1355,0],[1355,1352,1369,1],[1352,1370,1369,0],[1352,1351,1371,3],[1352,1371,1370,0],[1351,1350,1372,0],[1351,1372,1371,1],[1371,1372,1215,0],[1371,1215,1216,0],[1370,1371,1216,0],[1370,1216,1217,0],[1369,1217,1221,3],[1364,1369,1221,0],[1355,1369,1364,0],[1369,1370,1217,1],[1350,1373,1372,0],[1350,1359,1373,3],[1349,1256,1359,0],[1359,1256,1374,0],[1212,1374,1256,1],[1374,1212,1214,0],[1359,1374,1373,3],[1373,1374,1214,0],[1373,1214,1178,0],[1372,1373,1178,1],[1375,1377,1378,0],[1378,1376,1375,0],[1375,1379,1377,0],[1380,1379,1375,0],[1380,1381,1379,1],[1380,1382,1381,0],[1381,1382,1383,0],[1382,1384,1383,1],[1383,1384,1385,0],[1385,1384,1388,3],[1388,1384,1390,0],[1375,1376,1382,0],[1375,1382,1380,1],[1376,1391,1382,0],[1384,1391,1390,3],[1382,1391,1384,0],[1383,1385,1394,0],[1394,1385,1396,1],[1378,1377,1397,0],[1397,1377,1399,0],[1399,1377,1401,0],[1377,1379,1401,0],[1401,1379,1403,1],[1379,1381,1403,0],[1403,1381,1405,0],[1405,1381,1408,0],[1408,1381,1410,0],[1381,1383,1410,3],[1412,1397,1399,0],[1413,1397,1412,0],[1415,1413,1412,1],[1417,1413,1415,0],[1397,1418,1378,3],[1413,1419,1397,0],[1419,1413,1420,0],[1422,1413,1417,1],[1423,1418,1397,0],[1423,1424,1418,3],[1423,1397,1419,0],[1425,1423,1419,0],[1425,1419,1426,1],[1426,1419,1427,0],[1427,1419,1420,0],[1420,1413,1428,0],[1428,1413,1422,0],[1177,1429,1424,1],[1177,1424,1423,0],[1175,1177,1423,0],[1175,1423,1425,1],[1173,1175,1425,0],[1173,1430,1181,3],[1425,1430,1173,0],[1426,1430,1425,0],[1427,1430,1426,1],[1427,1431,1430,0],[1428,1422,1433,3],[1433,1422,1435,0],[1437,1428,1433,0],[1420,1428,1437,1],[1427,1420,1439,0],[1439,1420,1437,0],[1431,1427,1440,0],[1440,1427,1439,0],[1443,1431,1440,1],[1445,1431,1443,0],[1447,1431,1445,0],[1430,1431,1447,0],[1181,1430,1447,0],[1223,1225,1449,3],[1177,1223,1449,0],[1177,1449,1429,0],[1233,1237,1450,1],[1237,1238,1450,0],[1233,1450,1451,3],[1452,1233,1451,0],[1230,1231,1452,0],[1231,1233,1452,1],[1229,1452,1227,0],[1229,1230,1452,3],[1227,1452,1453,0],[1452,1451,1453,0],[1226,1227,1454,1],[1227,1453,1454,0],[1226,1454,1455,0],[1225,1226,1455,0],[1225,1455,1449,0],[1449,1456,1429,3],[1451,1450,1457,0],[1451,1457,1458,0],[1451,1458,1453,1],[1455,1454,1459,0],[1449,1455,1456,3],[1424,1429,1418,0],[1429,1456,1418,0],[1458,1457,1460,1],[1454,1453,1459,0],[1456,1455,1461,3],[1455,1459,1461,0],[1456,1461,1462,0],[1418,1456,1462,1],[1418,1462,1378,0],[1458,1460,1463,0],[1459,1453,1464,0],[1453,1458,1464,0],[1462,1461,1465,1],[1378,1462,1376,0],[1461,1459,1466,0],[1459,1464,1466,1],[1461,1466,1467,0],[1461,1467,1468,3],[1465,1461,1468,0],[1462,1465,1468,0],[1462,1391,1376,1],[1462,1468,1391,0],[1464,1458,1469,3],[1466,1464,1470,0],[1464,1469,1470,0],[1467,1466,1471,1],[1466,1470,1471,0],[1471,1472,1467,0],[1467,1472,1473,0],[1468,1467,1473,0],[1391,1468,1475,1],[1390,1391,1475,0],[1468,1476,1475,0],[1468,1473,1476,0],[1471,1477,1472,0],[1478,1477,1471,3],[1471,1470,1478,0],[1470,1479,1478,0],[1470,1469,1479,1],[1458,1463,1469,0],[1472,1477,1480,3],[1473,1472,1480,0],[1476,1473,1480,0],[1480,1477,1482,1],[1476,1480,1484,0],[1484,1480,1486,3],[1480,1482,1486,0],[1486,1482,1488,0],[1482,1489,1488,1],[1488,1489,1491,0],[1482,1492,1489,0],[1477,1492,1482,0],[1478,1493,1477,0],[1478,1479,1493,1],[1477,1493,1492,0],[1493,1479,1494,0],[1493,1494,1492,1],[1492,1494,1495,0],[1492,1495,1489,3],[1489,1495,1491,0],[1491,1495,1497,0],[1495,1353,1497,1],[1497,1353,1357,0],[1495,1347,1353,3],[1494,1345,1495,0],[1495,1345,1347,0],[1494,1342,1345,1],[1479,1337,1494,0],[1494,1337,1342,0],[1469,1337,1479,0],[1469,1332,1337,0],[1463,1332,1469,1],[1463,1323,1332,0],[1463,1321,1323,0],[1460,1321,1463,0],[1457,1321,1460,0],[1450,1325,1457,3],[1457,1325,1321,0],[1450,1238,1325,0],[1500,1498,1499,1],[1501,1500,1499,0],[1503,1502,1499,3],[1498,1503,1499,0],[1436,1504,1498,0],[1500,1436,1498,1],[1505,1500,1501,0],[1504,1503,1498,3],[1509,1442,1505,0],[1505,1438,1500,0],[1442,1438,1505,1],[1438,1436,1500,0],[1436,1432,1504,0],[1504,1511,1503,0],[1432,1511,1504,0],[1511,1508,1503,3],[1503,1508,1506,0],[1503,1506,1502,0],[1507,1444,1441,1],[1182,1180,1512,0],[1512,1180,1513,3],[1180,1514,1513,0],[1514,1180,1515,0],[1180,1448,1515,1],[1448,1446,1515,0],[1446,1444,1515,3],[1515,1444,1507,0],[1517,1516,1512,0],[1512,1513,1517,1],[1485,1518,1514,0],[1485,1487,1518,0],[1514,1518,1513,0],[1205,1203,1517,0],[1203,1201,1517,1],[1517,1201,1516,0],[1512,1516,1521,0],[1190,1512,1521,1],[1185,1512,1190,0],[1185,1182,1512,3],[1516,1201,1198,0],[1207,1205,1517,0],[1513,1207,1517,1],[1208,1207,1513,0],[1523,1208,1513,3],[1513,1518,1523,0],[1523,1518,1524,0],[1210,1208,1523,1],[1525,1523,1524,0],[1518,1490,1524,0],[1487,1490,1518,0],[1490,1496,1524,0],[1496,1356,1524,1],[1524,1356,1525,0],[1526,1523,1525,0],[1525,1356,1526,0],[1527,1210,1523,0],[1527,1523,1526,3],[1218,1210,1527,0],[1526,1356,1368,0],[1526,1368,1365,1],[1389,1474,1531,0],[1531,1474,1532,3],[1474,1481,1532,0],[1481,1483,1532,0],[1483,1485,1532,1],[1514,1532,1485,0],[1533,1532,1514,3],[1532,1533,1531,0],[1514,1534,1533,0],[1515,1534,1514,1],[1535,1534,1515,0],[1515,1507,1535,0],[1535,1507,1510,0],[1434,1535,1510,0],[1421,1535,1434,1],[1535,1416,1534,0],[1421,1416,1535,0],[1416,1414,1534,1],[1414,1411,1534,0],[1411,1398,1534,3],[1534,1398,1533,0],[1533,1398,1536,0],[1531,1533,1536,1],[1398,1400,1536,0],[1531,1536,1537,3],[1537,1536,1538,0],[1537,1538,1539,0],[1400,1402,1536,1],[1536,1402,1538,0],[1402,1404,1538,0],[1538,1404,1541,0],[1539,1538,1541,0],[1386,1539,1395,1],[1539,1387,1537,0],[1386,1387,1539,0],[1537,1389,1531,0],[1387,1389,1537,0],[1544,1545,1546,3],[1547,1544,1546,0],[1549,1547,1546,0],[1550,1544,1547,1],[1549,1199,1547,0],[1199,1550,1547,3],[1520,1199,1549,0],[1199,1195,1550,0],[1550,1193,1544,1],[1195,1193,1550,0],[1544,1188,1545,3],[1193,1188,1544,0],[1188,1191,1545,0],[1545,1522,1546,1],[1191,1522,1545,0],[1522,1519,1546,0],[1546,1519,1548,0],[1551,1552,1553,0],[1554,1551,1553,3],[1392,1552,1551,0],[1554,1409,1551,0],[1409,1392,1551,1],[1407,1409,1554,0],[1406,1407,1554,3],[1556,1406,1554,0],[1542,1406,1556,0],[1392,1393,1552,1],[1393,1543,1552,0],[1543,1540,1552,3],[1552,1555,1553,0],[1552,1540,1555,0],[1559,1557,1558,1],[1560,1559,1558,0],[1562,1560,1558,0],[1557,1563,1558,0],[1360,1563,1557,0],[1362,1360,1557,1],[1559,1362,1557,0],[1562,1530,1560,0],[1529,1530,1562,1],[1530,1366,1560,0],[1560,1366,1559,3],[1366,1362,1559,0],[1360,1222,1563,0],[1222,1528,1563,1],[1563,1561,1558,0],[1563,1528,1561,3],[1272,1279,1566,0],[1566,1271,1272,0],[1271,1565,1270,1],[1566,1565,1271,0],[1566,1568,1565,0],[1566,1567,1568,0],[1279,1569,1566,0],[1567,1566,1569,1],[1570,1569,1279,0],[1279,1571,1570,0],[1572,1570,1571,0],[1573,1572,1571,0],[1571,1279,1573,3],[1569,1568,1567,0],[1288,1570,1572,0],[1572,1281,1288,1],[1279,1278,1573,0],[1278,1281,1573,3],[1573,1281,1572,0],[1574,1288,1290,0],[1570,1288,1574,1],[1570,1574,1569,0],[1569,1574,1568,3],[1574,1290,1564,0],[1565,1574,1564,0],[1565,1568,1574,1],[1588,1589,1590,0],[1589,1592,1590,0],[1592,1593,1590,0],[1593,1594,1590,1],[1594,1593,1595,0],[1596,1594,1595,0],[1598,1597,1596,0],[1597,1598,1599,0],[1599,1598,1600,3],[1598,1596,1600,0],[1576,1599,1600,0],[1599,1601,1597,1],[1601,1602,1597,0],[1595,1593,1670,3],[1670,1603,1595,0],[1603,1600,1595,0],[1600,1596,1595,1],[1605,1604,1603,0],[1600,1575,1576,3],[1606,1575,1600,0],[1603,1606,1600,0],[1604,1606,1603,1],[1607,1608,1609,0],[1607,1609,1601,0],[1611,1610,1602,0],[1610,1611,1612,0],[1613,1614,1607,1],[1643,1615,1608,0],[1608,1607,1614,0],[1614,1613,1616,1],[1611,1617,1612,0],[1618,1615,1643,3],[1617,1618,1643,0],[1615,1609,1608,0],[1609,1619,1601,1],[1601,1619,1602,0],[1619,1611,1602,3],[1617,1611,1618,0],[1619,1618,1611,0],[1609,1615,1618,1],[1619,1609,1618,0],[1620,1610,1612,0],[1610,1621,1602,0],[1610,1622,1621,0],[1622,1623,1621,1],[1621,1623,1624,0],[1625,1624,1588,0],[1594,1625,1590,0],[1621,1624,1625,0],[1625,1588,1590,3],[1597,1602,1626,0],[1626,1602,1621,0],[1621,1625,1626,1],[1594,1596,1626,0],[1597,1626,1596,3],[1625,1594,1626,0],[1624,1627,1588,0],[1628,1591,1627,1],[1628,1627,1623,0],[1623,1627,1624,3],[1627,1591,1588,0],[1588,1591,1589,0],[1622,1628,1623,1],[1612,1630,1620,0],[1630,1612,1617,0],[1628,1622,1631,0],[1631,1629,1628,0],[1620,1622,1610,3],[1622,1620,1631,0],[1632,1633,1634,0],[1635,1632,1634,1],[1636,1632,1635,0],[1637,1636,1635,3],[1630,1637,1638,0],[1638,1637,1635,0],[1620,1630,1639,1],[1639,1630,1638,0],[1631,1620,1639,3],[1629,1631,1640,0],[1640,1631,1639,0],[1629,1641,1628,1],[1641,1629,1640,0],[1642,1641,1640,0],[1632,1636,1643,0],[1616,1633,1632,0],[1632,1614,1616,1],[1643,1608,1614,0],[1614,1632,1643,0],[1644,1636,1637,1],[1636,1644,1643,0],[1644,1637,1630,3],[1643,1644,1617,0],[1630,1617,1644,0],[1645,1613,1607,1],[1576,1645,1599,0],[1646,1645,1607,3],[1646,1607,1601,0],[1646,1601,1599,0],[1599,1645,1646,1],[1576,1613,1645,0],[1633,1647,1634,0],[1634,1647,1648,0],[1576,1577,1613,0],[1613,1577,1616,1],[1577,1578,1616,0],[1616,1578,1633,0],[1633,1584,1647,0],[1578,1584,1633,0],[1647,1649,1648,3],[1648,1649,1650,0],[1649,1651,1650,0],[1652,1653,1655,1],[1651,1657,1652,0],[1657,1653,1652,3],[1658,1657,1651,0],[1649,1658,1651,0],[1647,1586,1649,1],[1649,1586,1658,0],[1585,1647,1584,3],[1585,1586,1647,0],[1652,1655,1659,0],[1586,1657,1658,1],[1587,1653,1657,0],[1586,1587,1657,0],[1582,1653,1587,0],[1639,1638,1662,0],[1662,1638,1663,1],[1638,1635,1663,0],[1635,1634,1664,0],[1664,1634,1665,1],[1634,1648,1665,0],[1665,1648,1666,3],[1648,1650,1666,0],[1650,1651,1667,0],[1651,1652,1667,1],[1652,1659,1668,0],[1592,1669,1593,3],[1593,1669,1670,0],[1671,1605,1603,0],[1672,1605,1671,1],[1671,1603,1670,0],[1589,1673,1592,0],[1673,1589,1591,0],[1673,1591,1688,0],[1674,1673,1688,1],[1675,1672,1671,0],[1676,1671,1670,0],[1669,1676,1670,0],[1677,1676,1669,0],[1592,1677,1669,3],[1592,1673,1678,0],[1592,1678,1677,0],[1678,1673,1674,1],[1678,1674,1677,0],[1677,1674,1679,3],[1677,1679,1676,0],[1680,1671,1676,0],[1679,1680,1676,1],[1680,1675,1671,0],[1681,1675,1680,3],[1681,1680,1580,0],[1580,1680,1682,0],[1656,1683,1660,1],[1660,1683,1684,0],[1579,1580,1682,0],[1685,1682,1683,0],[1685,1579,1682,0],[1581,1579,1685,3],[1654,1683,1656,0],[1654,1685,1683,0],[1661,1685,1654,1],[1661,1581,1685,0],[1583,1581,1661,3],[1687,1642,1686,0],[1683,1687,1684,0],[1680,1683,1682,1],[1683,1680,1687,0],[1680,1688,1687,3],[1688,1642,1687,0],[1591,1628,1641,0],[1642,1688,1641,1],[1679,1688,1680,0],[1688,1591,1641,0],[1679,1674,1688,0],[1684,1687,1686,0],[1642,1640,1689,1],[1686,1642,1689,0],[1689,1640,1690,0],[1690,1640,1691,1],[1640,1639,1691,0],[1691,1639,1662,3],[1697,1695,1693,0],[1692,1698,1693,0],[1698,1697,1693,1],[1699,1698,1692,0],[1700,1698,1699,3],[1698,1700,1701,0],[1701,1700,1702,0],[1702,1700,1703,1],[1703,1704,1702,0],[1695,1706,1693,0],[1693,1706,1692,0],[1707,1701,1702,0],[1709,1701,1707,1],[1709,1711,1701,0],[1701,1711,1698,0],[1713,1697,1698,0],[1713,1698,1711,0],[1717,1715,1704,3],[1700,1718,1703,0],[1721,1718,1700,0],[1721,1700,1722,1],[1724,1700,1699,0],[1722,1700,1724,3],[1724,1699,1726,0],[1726,1699,1692,0],[1726,1692,1706,1],[1715,1728,1704,0],[1730,1733,1734,3],[1734,1733,1735,0],[1733,1736,1735,0],[1735,1736,1737,1],[1736,1717,1737,0],[1737,1717,1704,0],[1738,1704,1703,0],[1737,1704,1738,0],[1703,1739,1738,1],[1740,1739,1703,0],[1718,1740,1703,0],[1739,1740,1741,1],[1741,1740,1742,0],[1741,1742,1743,3],[1743,1742,1744,0],[1747,1741,1743,0],[1747,1743,1745,1],[1748,1741,1747,0],[1750,1739,1741,3],[1750,1741,1748,0],[1752,1739,1750,0],[1754,1739,1752,1],[1739,1756,1738,0],[1754,1756,1739,0],[1756,1737,1738,0],[1734,1735,1758,0],[1760,1761,1762,1],[1763,1760,1735,0],[1763,1735,1737,0],[1761,1760,1763,0],[1737,1756,1764,0],[1764,1763,1737,3],[1763,1767,1761,0],[1764,1767,1763,0],[1761,1770,1762,1],[1767,1770,1761,0],[1772,1758,1735,3],[1772,1735,1760,0],[1772,1760,1774,0],[1774,1760,1776,1],[1760,1762,1778,0],[1776,1760,1778,3],[1776,1778,1779,0],[1779,1762,1781,0],[1778,1762,1779,1],[1783,1762,1770,0],[1783,1781,1762,0],[1785,1786,1788,0],[1785,1788,1790,0],[1719,1786,1793,3],[1793,1786,1785,0],[1786,1794,1788,0],[1788,1794,1795,1],[1790,1788,1796,0],[1786,1797,1794,3],[1797,1755,1794,0],[1794,1755,1753,0],[1751,1794,1753,1],[1751,1749,1794,0],[1794,1749,1795,3],[1796,1788,1798,0],[1788,1795,1798,0],[1795,1796,1798,1],[1746,1796,1795,0],[1746,1795,1749,0],[1797,1799,1800,0],[1786,1719,1799,0],[1799,1797,1786,1],[1755,1797,1757,0],[1757,1797,1765,0],[1797,1800,1765,1],[1800,1766,1765,0],[1801,1766,1800,3],[1800,1799,1802,0],[1803,1800,1802,0],[1800,1804,1801,1],[1803,1804,1800,0],[1801,1804,1805,3],[1766,1801,1768,0],[1768,1801,1769,0],[1803,1802,1813,1],[1811,1808,1813,0],[1813,1802,1815,0],[1815,1811,1813,0],[1808,1803,1813,0],[1803,1731,1804,1],[1804,1731,1759,0],[1773,1804,1759,0],[1805,1804,1773,0],[1769,1801,1817,0],[1801,1805,1817,3],[1818,1811,1815,0],[1815,1820,1818,0],[1769,1817,1771,1],[1771,1817,1822,0],[1771,1822,1782,3],[1823,1782,1822,0],[1780,1782,1823,0],[1777,1780,1823,1],[1777,1823,1775,0],[1817,1805,1822,3],[1822,1805,1823,0],[1775,1823,1805,0],[1775,1805,1773,1],[1825,1728,1824,0],[1704,1728,1825,0],[1702,1704,1825,0],[1702,1825,1824,0],[1707,1702,1824,1],[1826,1707,1824,0],[1728,1812,1824,0],[1728,1809,1812,1],[1824,1812,1814,0],[1819,1824,1814,3],[1819,1826,1824,0],[1827,1826,1819,0],[1826,1827,1828,1],[1828,1827,1829,0],[1831,1829,1827,3],[1819,1821,1827,0],[1831,1827,1821,0],[1834,1829,1831,1],[1834,1836,1829,0],[1829,1836,1828,0],[1838,1828,1836,0],[1838,1826,1828,0],[1707,1826,1838,1],[1744,1745,1743,0],[1789,1745,1744,0],[1789,1744,1787,0],[1787,1744,1742,0],[1784,1787,1742,3],[1784,1742,1792,0],[1792,1742,1740,0],[1791,1792,1740,1],[1791,1740,1718,0],[1841,1842,1843,3],[1844,1843,1842,0],[1845,1843,1844,0],[1842,1841,1847,1],[1842,1847,1846,0],[1848,1847,1841,3],[1850,1848,1841,0],[1841,1843,1850,0],[1845,1854,1843,1],[1857,1854,1845,0],[1844,1858,1845,0],[1859,1848,1850,0],[1861,1862,1846,0],[1862,1856,1858,3],[1858,1846,1862,0],[1863,1846,1858,0],[1863,1842,1846,1],[1844,1842,1863,0],[1863,1858,1844,3],[1845,1858,1856,0],[1853,1856,1862,0],[1861,1864,1862,1],[1862,1864,1853,0],[1846,1847,1861,3],[1867,1847,1848,0],[1868,1867,1870,0],[1870,1867,1848,1],[1872,1867,1868,0],[1874,1847,1867,0],[1874,1867,1872,0],[1876,1847,1874,0],[1878,1847,1876,1],[1861,1847,1878,0],[1881,1882,1884,0],[1889,1888,1886,1],[1888,1889,1891,0],[1891,1889,1893,3],[1896,1895,1893,0],[1896,1880,1895,0],[1882,1880,1896,1],[1889,1896,1893,0],[1896,1889,1886,3],[1884,1896,1886,0],[1884,1882,1896,0],[1835,1833,1897,1],[1839,1837,1897,0],[1837,1835,1897,0],[1897,1833,1898,0],[1898,1839,1897,0],[1830,1898,1833,1],[1899,1839,1898,0],[1830,1899,1898,0],[1832,1899,1830,0],[1820,1899,1832,0],[1815,1899,1820,3],[1899,1900,1839,0],[1815,1900,1899,0],[1815,1802,1900,1],[1901,1802,1799,0],[1900,1901,1840,3],[1900,1802,1901,0],[1901,1708,1840,0],[1902,1708,1901,1],[1901,1799,1902,0],[1708,1902,1710,3],[1710,1902,1712,0],[1840,1839,1900,0],[1902,1799,1903,1],[1902,1903,1712,0],[1712,1903,1723,0],[1712,1723,1904,0],[1904,1723,1905,0],[1904,1905,1694,1],[1694,1905,1705,0],[1696,1712,1904,0],[1696,1904,1694,1],[1725,1705,1905,0],[1723,1725,1905,3],[1720,1723,1903,0],[1903,1799,1720,0],[1720,1799,1719,1],[1906,1907,1908,0],[1909,1911,1910,3],[1910,1911,1907,0],[1907,1912,1910,0],[1906,1912,1907,1],[1883,1906,1879,0],[1906,1913,1879,0],[1906,1914,1913,0],[1913,1914,1915,0],[1916,1913,1915,1],[1915,1917,1916,0],[1885,1906,1883,0],[1865,1906,1885,0],[1912,1906,1865,0],[1912,1909,1910,3],[1865,1918,1912,0],[1912,1918,1909,0],[1865,1885,1887,1],[1865,1887,1855,0],[1855,1887,1890,3],[1855,1890,1892,0],[1894,1879,1919,0],[1892,1894,1919,1],[1919,1879,1916,0],[1879,1913,1916,3],[1892,1852,1855,0],[1918,1865,1866,0],[1916,1920,1919,1],[1921,1919,1920,0],[1916,1917,1922,0],[1916,1922,1920,0],[1920,1922,1921,0],[1922,1923,1921,3],[1852,1924,1851,0],[1851,1924,1860,0],[1852,1925,1924,1],[1925,1892,1919,0],[1852,1892,1925,3],[1919,1921,1925,0],[1925,1921,1923,0],[1926,1923,1922,1],[1917,1926,1922,0],[1928,1923,1926,3],[1928,1925,1923,0],[1930,1925,1928,0],[1924,1925,1930,1],[1860,1924,1933,0],[1860,1933,1849,0],[1849,1933,1934,0],[1933,1924,1935,0],[1933,1935,1937,1],[1934,1933,1937,0],[1934,1937,1938,0],[1939,1934,1938,1],[1939,1938,1940,0],[1940,1941,1939,3],[1942,1941,1940,0],[1942,1716,1941,0],[1714,1716,1942,1],[1942,1943,1714,0],[1940,1943,1942,3],[1945,1943,1944,0],[1716,1946,1941,0],[1716,1732,1946,1],[1941,1947,1939,0],[1941,1946,1947,0],[1946,1732,1948,0],[1732,1729,1948,0],[1948,1729,1949,1],[1729,1816,1949,0],[1946,1948,1947,0],[1949,1816,1950,0],[1816,1810,1950,0],[1951,1849,1934,3],[1951,1934,1939,0],[1952,1939,1947,0],[1952,1951,1939,1],[1947,1948,1953,0],[1953,1952,1947,3],[1948,1954,1953,0],[1948,1949,1954,0],[1949,1950,1954,1],[1810,1807,1955,0],[1950,1810,1956,3],[1810,1955,1956,0],[1956,1955,1958,0],[1956,1958,1959,1],[1950,1956,1960,0],[1954,1950,1960,0],[1961,1952,1953,0],[1954,1961,1953,0],[1960,1962,1954,1],[1962,1961,1954,0],[1963,1962,1960,0],[1956,1963,1960,1],[1964,1963,1956,0],[1965,1966,1964,3],[1931,1929,1967,0],[1959,1964,1956,0],[1970,1964,1959,1],[1970,1965,1964,0],[1965,1967,1966,3],[1936,1931,1967,0],[1936,1967,1965,0],[1932,1931,1936,1],[1952,1871,1951,0],[1871,1849,1951,0],[1869,1871,1952,0],[1952,1971,1869,0],[1961,1972,1952,1],[1972,1971,1952,0],[1966,1973,1964,0],[1973,1963,1964,0],[1967,1974,1966,0],[1974,1973,1966,3],[1972,1975,1971,0],[1976,1972,1961,0],[1962,1976,1961,1],[1977,1976,1962,0],[1963,1977,1962,3],[1973,1977,1963,0],[1929,1978,1967,0],[1978,1974,1967,1],[1927,1978,1929,0],[1974,1979,1973,3],[1980,1979,1974,0],[1978,1980,1974,0],[1982,1978,1927,1],[1684,1686,1980,0],[1983,1684,1980,0],[1982,1983,1978,0],[1983,1980,1978,0],[1985,1684,1983,3],[1660,1684,1985,0],[1985,1983,1982,0],[1690,1691,1986,1],[1686,1689,1979,0],[1980,1686,1979,3],[1663,1635,1664,0],[1663,1664,1987,0],[1988,1663,1987,1],[1988,1987,1975,0],[1972,1988,1975,3],[1986,1691,1662,0],[1662,1663,1988,0],[1986,1662,1988,1],[1986,1988,1972,0],[1976,1986,1972,0],[1690,1986,1976,0],[1977,1690,1976,0],[1689,1690,1977,1],[1979,1689,1977,0],[1979,1977,1973,0],[1975,1987,1971,1],[1909,1918,1989,0],[1918,1866,1877,3],[1877,1989,1918,0],[1989,1877,1875,0],[1873,1990,1875,1],[1869,1990,1873,0],[1869,1987,1990,3],[1971,1987,1869,0],[1991,1875,1990,0],[1990,1992,1991,1],[1987,1992,1990,0],[1989,1991,1909,0],[1991,1989,1875,0],[1664,1665,1987,0],[1987,1665,1992,1],[1992,1993,1991,0],[1907,1999,1995,0],[1999,1907,1994,0],[1994,1907,1911,0],[1911,1993,1994,3],[1996,1909,1991,0],[1996,1991,1993,0],[1911,1996,1993,1],[1911,1909,1996,0],[1908,1907,1995,3],[1906,1908,1998,0],[1906,1998,1914,0],[1908,1995,1998,1],[1997,1999,1994,0],[1914,1997,1915,3],[1999,1998,1995,0],[1914,1999,1997,0],[1998,1999,1914,1],[1997,2000,1915,0],[1997,1994,2000,0],[2000,1994,2001,0],[1993,2001,1994,0],[1992,2001,1993,1],[1992,1665,2001,0],[1665,1666,2001,0],[1650,1667,2000,1],[1666,1650,2000,0],[1666,2000,2001,3],[2000,1667,1915,0],[1667,2002,1915,0],[1652,1668,2002,1],[1667,1652,2002,0],[1917,2002,1926,3],[1917,1915,2002,0],[2002,1668,1984,0],[1926,2002,1981,1],[1981,2002,1984,0],[1957,1945,1944,0],[1957,1944,1968,0],[1944,1943,2003,0],[1968,1944,2003,1],[1943,1940,2003,0],[1940,1937,2003,0],[1938,1937,1940,0],[1937,1935,2004,0],[1935,1969,2004,3],[2003,1969,1968,0],[1937,2004,2003,0],[2004,1969,2003,1],[1714,1943,1727,0],[1945,1727,1943,3],[1806,1727,1945,0],[2010,2011,2009,0],[2006,2009,2007,1],[2011,2007,2009,0],[2012,2010,2009,3],[2007,2014,2006,0],[2011,2015,2007,0],[2015,2014,2007,1],[2011,2010,2015,0],[2015,2010,2016,0],[2016,2010,2012,0],[2008,2012,2005,0],[2005,2012,2009,3],[2013,2012,2008,0],[2024,2017,2018,0],[2018,2017,2019,1],[2019,2020,2018,0],[2022,2018,2020,3],[2023,2018,2022,0],[2023,2024,2018,0],[2017,2024,2025,1],[2025,2026,2017,0],[2017,2026,2027,3],[2027,2026,2028,0],[2026,2030,2028,0],[2029,2023,2022,1],[2028,2030,2021,0],[2021,2020,2028,0],[2028,2020,2019,0],[2017,2027,2019,0],[2019,2027,2028,1],[2031,2032,2033,0],[2034,2033,2032,0],[2037,2034,2035,1],[2037,2033,2034,0],[2039,2033,2037,3],[2041,2032,2031,0],[2034,2042,2035,0],[2034,2032,2042,1],[2032,2043,2042,0],[2032,2041,2043,3],[2041,2044,2043,0],[2041,2031,2044,0],[2031,2046,2044,1],[2044,2046,2045,0],[2040,2045,2046,0],[2038,2045,2040,0],[2045,2038,2036,0],[2045,2036,2043,1],[2045,2043,2044,0],[2036,2042,2043,0],[2047,2048,2049,0],[2054,2048,2050,0],[2052,2047,2049,3],[2051,2052,2049,0],[2053,2052,2051,0],[2049,2054,2051,1],[2053,2051,2056,0],[2047,2052,2058,3],[2047,2058,2048,0],[2050,2048,2058,0],[2050,2059,2057,1],[2050,2055,2054,0],[2057,2055,2050,3],[2049,2048,2054,0],[2060,2062,2063,0],[2060,2063,2064,0],[2064,2065,2066,0],[2060,2064,2067,1],[2064,2066,2067,0],[2060,2067,2061,0],[2061,2067,2068,0],[2064,2063,2065,0],[2068,2071,2074,3],[2068,2076,2071,0],[2067,2076,2068,0],[2067,2066,2076,1],[2065,2080,2066,0],[2063,2085,2065,3],[2065,2085,2080,0],[2063,2075,2085,0],[2062,2069,2063,1],[2069,2075,2063,0],[2086,2089,2090,3],[2086,2090,2091,0],[2091,2090,2092,0],[2091,2092,2093,1],[2091,2093,2087,0],[2086,2091,2087,0],[2087,2093,2097,0],[2092,2099,2093,0],[2092,2102,2099,1],[2090,2102,2092,0],[2090,2104,2102,0],[2089,2104,2090,1],[2089,2107,2104,0],[2089,2110,2107,3],[2086,2110,2089,0],[2086,2098,2110,0],[2088,2098,2086,1],[2113,2111,2112,0],[2114,2113,2112,3],[2115,2113,2114,0],[2116,2113,2115,0],[2114,2117,2115,1],[2112,2117,2114,0],[2118,2117,2112,0],[2119,2120,2118,0],[2118,2120,2117,0],[2121,2117,2120,1],[2123,2121,2125,0],[2125,2121,2120,0],[2125,2120,2127,0],[2127,2120,2129,0],[2129,2120,2119,3],[2129,2119,2131,0],[2081,2131,2119,0],[2081,2119,2079,1],[2079,2119,2118,0],[2079,2118,2078,3],[2078,2118,2112,0],[2078,2112,2077,0],[2077,2112,2111,1],[2077,2111,2072,0],[2083,2131,2081,3],[2072,2111,2133,0],[2133,2111,2135,0],[2135,2111,2113,1],[2135,2113,2138,0],[2138,2113,2116,0],[2138,2116,2139,0],[2138,2139,2141,0],[2141,2139,2142,3],[2141,2142,2145,0],[2145,2142,2146,0],[2146,2142,2147,1],[2146,2147,2148,0],[2148,2147,2149,3],[2142,2139,2147,0],[2150,2148,2149,0],[2139,2151,2147,1],[2116,2151,2139,0],[2116,2152,2151,3],[2116,2153,2152,0],[2115,2153,2116,0],[2117,2154,2115,1],[2115,2154,2153,0],[2117,2121,2154,0],[2147,2151,2149,0],[2149,2151,2155,0],[2156,2150,2149,1],[2155,2156,2149,0],[2158,2228,2157,0],[2158,2159,2228,1],[2162,2160,2159,0],[2162,2163,2160,3],[2165,2166,2163,0],[2162,2159,2168,0],[2170,2165,2163,1],[2172,2165,2170,0],[2173,2174,2165,3],[2172,2173,2165,0],[2176,2173,2172,0],[2173,2177,2174,1],[2177,2178,2174,0],[2176,2179,2173,0],[2179,2177,2173,0],[2181,2179,2176,0],[2181,2182,2179,1],[2184,2182,2181,0],[2179,2182,2177,0],[2182,2185,2177,0],[2177,2185,2178,0],[2185,2186,2178,3],[2178,2186,2187,0],[2186,2188,2187,0],[2188,2189,2187,1],[2187,2189,2190,0],[2193,2195,2184,3],[2184,2195,2182,0],[2195,2197,2182,0],[2197,2199,2182,1],[2182,2199,2185,0],[2199,2201,2185,3],[2201,2186,2185,0],[2188,2204,2189,0],[2204,2206,2189,1],[2165,2174,2207,0],[2165,2207,2166,0],[2208,2174,2178,0],[2178,2187,2208,0],[2208,2187,2209,1],[2209,2187,2210,0],[2187,2190,2210,0],[2210,2190,2211,1],[2211,2190,2212,0],[2208,2209,2213,3],[2213,2209,2214,0],[2209,2210,2214,0],[2214,2210,2215,1],[2210,2211,2215,0],[2215,2211,2216,3],[2211,2212,2217,0],[2217,2219,2218,0],[2219,2220,2218,1],[2217,2218,2221,0],[2211,2217,2222,0],[2222,2217,2221,0],[2216,2211,2222,0],[2215,2216,2223,1],[2224,2215,2223,0],[2214,2215,2224,0],[2225,2214,2224,0],[2213,2214,2225,0],[2213,2207,2208,3],[2208,2207,2174,0],[2213,2225,2207,0],[2166,2207,2225,1],[2166,2225,2160,0],[2216,2222,2226,3],[2223,2216,2226,0],[2160,2225,2224,0],[2160,2224,2227,1],[2227,2224,2228,0],[2228,2224,2229,3],[2222,2221,2230,0],[2226,2222,2230,0],[2223,2226,2231,1],[2232,2223,2231,0],[2224,2223,2229,0],[2229,2223,2232,0],[2231,2226,2230,0],[2231,2230,2233,3],[2232,2231,2233,0],[2234,2229,2232,0],[2232,2233,2236,1],[2236,2233,2235,0],[2234,2232,2236,3],[2234,2236,2237,0],[2237,2236,2235,0],[2228,2229,2238,1],[2238,2229,2234,0],[2238,2234,2239,3],[2239,2234,2237,0],[2154,2239,2237,0],[2154,2237,2153,1],[2153,2237,2240,0],[2237,2235,2240,0],[2153,2240,2152,0],[2163,2166,2160,0],[2159,2160,2228,1],[2160,2227,2228,0],[2121,2238,2154,0],[2157,2238,2121,1],[2157,2228,2238,0],[2238,2239,2154,3],[2233,2230,2241,0],[2235,2233,2241,0],[2235,2241,2242,1],[2240,2235,2243,0],[2240,2243,2244,3],[2152,2240,2244,0],[2151,2152,2245,0],[2152,2244,2245,1],[2151,2245,2155,0],[2156,2155,2245,0],[2156,2245,2246,0],[2248,2156,2246,0],[2248,2246,2250,1],[2252,2156,2248,0],[2235,2242,2243,0],[2243,2242,2253,0],[2242,2254,2253,0],[2242,2241,2255,3],[2242,2255,2254,0],[2253,2254,2256,0],[2253,2256,2257,1],[2257,2256,2258,0],[2243,2253,2259,3],[2259,2253,2257,0],[2244,2243,2259,0],[2254,2260,2256,1],[2260,2254,2255,0],[2256,2260,2261,3],[2256,2261,2258,0],[2258,2263,2262,0],[2263,2264,2262,1],[2263,2265,2264,0],[2266,2267,2265,0],[2266,2268,2267,0],[2261,2260,2269,0],[2261,2269,2263,1],[2261,2263,2258,0],[2270,2265,2263,0],[2269,2270,2263,1],[2270,2266,2265,0],[2271,2272,2266,3],[2266,2272,2268,0],[2271,2273,2272,0],[2273,2274,2272,1],[2275,2276,2277,0],[2273,2277,2274,3],[2278,2277,2273,0],[2278,2275,2277,0],[2279,2271,2266,1],[2279,2266,2270,0],[2269,2279,2270,0],[2276,2280,2277,0],[2281,2280,2276,0],[2282,2281,2276,1],[2283,2282,2284,0],[2284,2282,2276,0],[2285,2276,2275,0],[2285,2284,2276,0],[2286,2275,2278,3],[2286,2278,2273,0],[2287,2273,2271,0],[2287,2286,2273,1],[2287,2271,2279,0],[2288,2287,2279,3],[2288,2279,2269,0],[2255,2288,2260,0],[2260,2288,2269,1],[2289,2283,2284,0],[2290,2284,2285,3],[2290,2289,2284,0],[2291,2275,2286,0],[2291,2285,2275,1],[2292,2286,2287,0],[2292,2287,2288,0],[2241,2230,2292,0],[2241,2292,2255,0],[2255,2292,2288,3],[2218,2285,2291,0],[2221,2218,2291,0],[2230,2293,2292,1],[2230,2221,2293,0],[2221,2291,2293,3],[2293,2286,2292,0],[2293,2291,2286,0],[2212,2294,2217,1],[2217,2294,2219,0],[2219,2294,2220,3],[2294,2295,2220,0],[2220,2289,2290,0],[2218,2290,2285,1],[2218,2220,2290,0],[2189,2296,2190,0],[2296,2297,2190,0],[2190,2297,2212,0],[2212,2298,2294,1],[2297,2298,2212,0],[2294,2298,2295,0],[2298,2299,2295,1],[2220,2295,2289,0],[2189,2301,2296,3],[2206,2301,2189,0],[2296,2301,2297,0],[2297,2303,2298,1],[2301,2303,2297,0],[2303,2305,2298,3],[2298,2305,2299,0],[2295,2299,2307,0],[2295,2308,2289,1],[2308,2283,2289,0],[2307,2308,2295,0],[2309,2299,2305,0],[2310,2311,2312,0],[2312,2073,2310,1],[2073,2132,2310,0],[2310,2132,2134,0],[2313,2311,2310,0],[2314,2311,2313,0],[2310,2137,2313,3],[2310,2136,2137,0],[2310,2134,2136,0],[2070,2132,2073,1],[2084,2073,2312,0],[2084,2312,2082,3],[2082,2312,2130,0],[2312,2128,2130,0],[2311,2128,2312,1],[2311,2126,2128,0],[2311,2124,2126,3],[2311,2122,2124,0],[2314,2122,2311,0],[2315,2122,2314,1],[2313,2316,2171,0],[2171,2317,2313,0],[2313,2317,2314,0],[2318,2314,2317,0],[2315,2314,2318,1],[2319,2315,2318,0],[2320,2315,2319,0],[2315,2321,2122,1],[2320,2323,2315,0],[2315,2323,2321,3],[2320,2325,2323,0],[2327,2320,2319,0],[2319,2328,2327,1],[2327,2328,2330,0],[2332,2327,2330,3],[2336,2320,2327,0],[2336,2325,2320,0],[2339,2325,2336,1],[2341,2183,2180,0],[2341,2180,2316,0],[2316,2175,2171,0],[2316,2180,2175,0],[2317,2171,2169,1],[2317,2169,2164,0],[2317,2161,2318,0],[2317,2164,2161,0],[2318,2161,2167,0],[2319,2167,2328,3],[2318,2167,2319,0],[2109,2096,2344,0],[2109,2344,2106,1],[2106,2344,2144,0],[2344,2143,2144,3],[2344,2140,2143,0],[2344,2137,2140,0],[2345,2313,2137,1],[2345,2137,2344,0],[2346,2316,2313,3],[2313,2345,2346,0],[2347,2316,2346,0],[2341,2316,2347,1],[2341,2347,2348,0],[2348,2191,2341,0],[2341,2191,2183,0],[2348,2347,2349,0],[2349,2191,2348,3],[2349,2347,2350,0],[2351,2191,2349,0],[2346,2345,2344,1],[2096,2342,2353,0],[2344,2096,2353,3],[2346,2344,2353,0],[2354,2351,2349,0],[2350,2247,2249,1],[2347,2247,2350,0],[2346,2251,2347,3],[2347,2251,2247,0],[2346,2360,2251,0],[2346,2362,2360,1],[2353,2363,2346,0],[2353,2342,2363,0],[2346,2363,2362,0],[2094,2342,2096,0],[2365,2368,2369,1],[2369,2368,2370,0],[2369,2370,2371,0],[2369,2371,2366,1],[2365,2369,2366,0],[2366,2371,2372,3],[2366,2372,2340,0],[2366,2340,2373,0],[2373,2340,2337,1],[2368,2333,2370,0],[2368,2335,2333,3],[2368,2338,2335,0],[2367,2338,2368,0],[2365,2367,2368,1],[2378,2379,2380,0],[2380,2379,2381,0],[2379,2382,2381,0],[2374,2382,2326,0],[2326,2382,2324,1],[2324,2382,2379,0],[2322,2379,2378,0],[2324,2379,2322,0],[2322,2378,2123,0],[2375,2382,2374,3],[2375,2376,2382,0],[2382,2383,2381,0],[2376,2383,2382,1],[2381,2383,2380,0],[2383,2158,2380,3],[2380,2158,2157,0],[2121,2378,2157,0],[2123,2378,2121,1],[2157,2378,2380,0],[2334,2331,2377,3],[2377,2331,2376,0],[2376,2384,2383,0],[2331,2384,2376,1],[2383,2159,2158,0],[2384,2159,2383,0],[2168,2159,2384,0],[2168,2384,2329,0],[2329,2384,2331,1],[2385,2386,2387,0],[2385,2389,2386,0],[2385,2390,2389,1],[2385,2388,2390,0],[2388,2359,2390,3],[2390,2359,2391,0],[2390,2392,2389,0],[2390,2391,2392,1],[2386,2356,2387,0],[2387,2356,2357,3],[2386,2355,2356,0],[2389,2355,2386,0],[2389,2392,2355,1],[2388,2358,2359,0],[2396,2192,2352,0],[2393,2396,2352,0],[2393,2397,2396,0],[2394,2397,2393,1],[2395,2246,2397,0],[2250,2246,2395,0],[2394,2395,2397,0],[2400,2398,2399,0],[2400,2399,2200,3],[2198,2400,2200,0],[2401,2400,2198,0],[2196,2401,2198,1],[2194,2401,2196,0],[2402,2401,2194,3],[2192,2402,2194,0],[2402,2192,2396,0],[2396,2403,2402,1],[2397,2246,2403,0],[2397,2403,2396,3],[2404,2398,2400,0],[2401,2404,2400,0],[2405,2404,2401,1],[2402,2405,2401,0],[2403,2405,2402,0],[2246,2406,2403,0],[2246,2245,2406,0],[2257,2258,2407,3],[2259,2407,2398,0],[2259,2257,2407,0],[2245,2244,2409,1],[2409,2259,2408,0],[2244,2259,2409,3],[2245,2409,2406,0],[2403,2406,2405,0],[2406,2409,2405,1],[2409,2408,2405,0],[2408,2398,2404,3],[2408,2259,2398,0],[2405,2408,2404,0],[2272,2410,2268,1],[2272,2274,2411,0],[2272,2411,2410,0],[2410,2411,2412,0],[2267,2268,2413,0],[2268,2410,2413,1],[2265,2267,2414,0],[2267,2413,2414,0],[2264,2265,2415,1],[2265,2414,2415,0],[2264,2415,2416,3],[2262,2264,2416,0],[2258,2262,2417,0],[2407,2258,2417,1],[2407,2417,2398,0],[2410,2412,2418,3],[2412,2419,2418,0],[2410,2418,2413,0],[2262,2416,2417,1],[2420,2421,2419,0],[2418,2419,2421,0],[2414,2413,2422,0],[2413,2418,2422,0],[2414,2422,2423,1],[2415,2414,2423,0],[2416,2415,2423,0],[2417,2416,2424,0],[2417,2424,2425,0],[2417,2425,2426,3],[2398,2417,2426,0],[2418,2421,2427,0],[2422,2418,2427,1],[2416,2423,2428,0],[2416,2428,2424,3],[2426,2425,2429,0],[2398,2426,2399,0],[2399,2426,2203,1],[2200,2399,2202,0],[2202,2399,2203,3],[2430,2421,2420,0],[2430,2431,2421,0],[2421,2431,2427,1],[2422,2427,2432,0],[2423,2422,2433,0],[2422,2432,2433,0],[2423,2433,2428,0],[2424,2428,2434,1],[2425,2424,2434,0],[2425,2434,2435,0],[2429,2425,2435,1],[2426,2429,2203,0],[2436,2432,2431,3],[2431,2432,2427,0],[2428,2433,2437,0],[2428,2437,2434,1],[2435,2434,2438,0],[2435,2438,2439,3],[2429,2435,2439,0],[2203,2429,2205,0],[2429,2439,2205,1],[2433,2432,2440,0],[2437,2433,2441,0],[2433,2440,2441,0],[2437,2441,2442,0],[2437,2442,2434,1],[2438,2434,2443,0],[2439,2438,2444,0],[2438,2443,2444,0],[2439,2444,2205,0],[2434,2442,2443,3],[2441,2440,2445,0],[2443,2442,2446,0],[2442,2441,2446,1],[2444,2443,2300,0],[2205,2444,2300,3],[2300,2443,2302,0],[2443,2447,2302,0],[2443,2446,2447,1],[2441,2445,2446,0],[2445,2440,2448,3],[2448,2440,2449,0],[2432,2450,2440,0],[2436,2450,2432,1],[2449,2440,2450,0],[2445,2448,2451,0],[2445,2451,2446,0],[2447,2446,2452,0],[2446,2451,2453,3],[2446,2454,2452,0],[2453,2454,2446,0],[2454,2306,2452,1],[2304,2452,2306,0],[2447,2452,2304,3],[2302,2447,2304,0],[2412,2411,2455,0],[2456,2412,2455,1],[2456,2455,2419,0],[2412,2456,2419,3],[2457,2411,2274,0],[2274,2458,2457,0],[2411,2457,2455,1],[2458,2459,2460,0],[2461,2458,2274,0],[2274,2277,2461,0],[2458,2461,2462,0],[2463,2462,2461,1],[2280,2464,2277,0],[2277,2464,2461,0],[2464,2465,2461,1],[2465,2463,2461,0],[2458,2462,2459,3],[2466,2458,2460,0],[2463,2465,2462,0],[2460,2459,2467,1],[2467,2466,2460,0],[2459,2468,2467,3],[2459,2462,2468,0],[2419,2455,2467,0],[2455,2457,2467,1],[2466,2457,2458,0],[2466,2467,2457,0],[2419,2467,2468,0],[2420,2419,2468,0],[2469,2420,2468,1],[2469,2468,2462,0],[2465,2469,2462,0],[2470,2420,2469,0],[2470,2469,2464,0],[2469,2465,2464,3],[2361,2156,2252,0],[2361,2150,2156,0],[2364,2150,2361,1],[2364,2148,2150,0],[2343,2148,2364,3],[2095,2148,2343,0],[2100,2148,2095,0],[2101,2146,2148,1],[2101,2148,2100,0],[2103,2146,2101,3],[2105,2145,2146,0],[2105,2146,2103,0],[2108,2145,2105,1],[2483,2481,2490,0],[2500,2499,2497,0],[2501,2499,2500,0],[2501,2489,2499,1],[2485,2489,2501,0],[2502,2503,2504,0],[2502,2506,2505,0],[2506,2507,2505,0],[2503,2509,2511,3],[2511,2513,2503,0],[2503,2513,2504,0],[2504,2506,2502,1],[2519,2516,2517,0],[2521,2506,2516,3],[2521,2516,2519,0],[2523,2506,2504,0],[2525,2506,2523,1],[2526,2506,2525,0],[2516,2506,2526,3],[2517,2516,2528,0],[2528,2516,2526,0],[2507,2506,2521,1],[2530,2507,2521,0],[2532,2507,2530,0],[2534,2510,2508,0],[2508,2536,2537,0],[2537,2534,2508,1],[2505,2534,2537,0],[2534,2505,2532,0],[2532,2505,2507,1],[2536,2509,2503,0],[2503,2502,2536,3],[2536,2502,2538,0],[2502,2505,2538,0],[2538,2505,2537,1],[2537,2536,2538,0],[2509,2536,2508,3],[2540,2539,2541,0],[2542,2539,2545,0],[2548,2550,2541,1],[2552,2541,2550,0],[2540,2541,2552,0],[2540,2555,2539,0],[2555,2546,2539,0],[2539,2546,2544,1],[2539,2557,2541,0],[2548,2541,2557,0],[2548,2557,2542,0],[2557,2539,2542,0],[2559,2560,2558,3],[2560,2561,2558,0],[2562,2558,2561,0],[2558,2562,2563,1],[2585,2560,2559,0],[2559,2564,2585,3],[2565,2564,2559,0],[2566,2564,2565,0],[2566,2565,2547,1],[2565,2559,2567,0],[2559,2558,2567,3],[2558,2563,2567,0],[2547,2565,2567,0],[2568,2564,2566,1],[2566,2569,2568,0],[2566,2547,2569,0],[2569,2547,2556,0],[2564,2570,2585,0],[2571,2570,2564,3],[2564,2568,2572,0],[2571,2564,2572,0],[2573,2572,2568,1],[2574,2568,2569,0],[2573,2568,2574,3],[2574,2575,2573,0],[2575,2572,2573,0],[2571,2572,2575,1],[2569,2576,2574,0],[2576,2575,2574,3],[2569,2554,2576,0],[2569,2556,2554,0],[2575,2576,2578,1],[2578,2576,2580,0],[2580,2576,2582,0],[2575,2578,2571,0],[2571,2584,2570,0],[2584,2571,2578,1],[2586,2585,2570,0],[2584,2586,2570,0],[2585,2586,2587,1],[2586,2588,2587,0],[2471,2590,2478,3],[2591,2590,2471,0],[2588,2590,2591,0],[2594,2590,2588,1],[2596,2594,2588,0],[2586,2596,2588,3],[2598,2596,2586,0],[2600,2586,2584,0],[2598,2586,2600,1],[2587,2588,2601,0],[2588,2591,2601,0],[2601,2591,2602,0],[2591,2471,2472,0],[2602,2591,2472,1],[2603,2472,2473,0],[2474,2603,2473,0],[2602,2472,2604,0],[2604,2472,2603,0],[2601,2602,2604,3],[2605,2601,2604,0],[2587,2601,2605,0],[2606,2587,2605,1],[2585,2587,2606,0],[2585,2606,2607,3],[2585,2607,2560,0],[2607,2561,2560,0],[2606,2605,2608,1],[2609,2606,2608,0],[2609,2610,2606,3],[2606,2610,2607,0],[2607,2610,2611,0],[2561,2607,2611,1],[2562,2561,2611,0],[2562,2611,2612,0],[2562,2612,2563,0],[2611,2613,2612,0],[2563,2612,2567,1],[2547,2567,2543,0],[2567,2612,2543,0],[2543,2612,2549,1],[2616,2614,2615,0],[2617,2614,2616,3],[2618,2609,2617,0],[2619,2609,2618,0],[2619,2610,2609,1],[2620,2613,2611,0],[2620,2621,2613,3],[2611,2610,2622,0],[2610,2623,2622,0],[2611,2622,2620,1],[2620,2622,2621,0],[2623,2621,2622,0],[2618,2623,2610,0],[2619,2618,2610,0],[2624,2621,2623,1],[2618,2624,2623,0],[2624,2618,2617,0],[2621,2624,2625,0],[2624,2626,2527,0],[2527,2626,2529,3],[2524,2625,2624,0],[2621,2627,2613,0],[2625,2627,2621,1],[2515,2514,2627,0],[2514,2612,2613,3],[2549,2612,2514,0],[2613,2627,2514,0],[2627,2625,2524,1],[2524,2515,2627,0],[2527,2524,2624,3],[2624,2617,2626,0],[2529,2626,2518,0],[2518,2628,2629,1],[2629,2628,2630,0],[2629,2630,2631,0],[2631,2630,2632,0],[2631,2632,2633,0],[2633,2632,2634,3],[2630,2636,2632,0],[2632,2636,2635,0],[2630,2628,2636,1],[2626,2616,2518,0],[2518,2616,2628,3],[2626,2617,2616,0],[2628,2637,2636,0],[2616,2638,2637,1],[2628,2616,2637,0],[2615,2639,2638,3],[2616,2615,2638,0],[2632,2635,2641,0],[2632,2641,2634,1],[2636,2642,2635,0],[2636,2637,2642,0],[2637,2638,2643,0],[2637,2643,2642,0],[2638,2639,2643,1],[2639,2640,2644,0],[2640,2645,2644,0],[2640,2646,2645,1],[2647,2645,2646,0],[2639,2644,2648,3],[2644,2645,2648,0],[2639,2648,2649,0],[2643,2639,2649,1],[2643,2649,2650,0],[2643,2650,2642,3],[2648,2645,2647,0],[2651,2648,2647,0],[2652,2648,2651,1],[2651,2647,2654,0],[2647,2655,2654,0],[2653,2658,2659,0],[2660,2653,2659,0],[2647,2653,2661,1],[2653,2660,2661,0],[2647,2661,2655,0],[2662,2655,2661,0],[2662,2654,2655,0],[2654,2662,2663,3],[2663,2651,2654,0],[2663,2652,2651,0],[2658,2664,2656,1],[2664,2658,2653,0],[2649,2648,2666,3],[2648,2652,2666,0],[2663,2667,2652,0],[2667,2666,2652,1],[2665,2667,2663,0],[2662,2665,2663,3],[2662,2661,2660,0],[2665,2662,2660,0],[2668,2667,2665,1],[2669,2670,2671,0],[2672,2669,2671,0],[2672,2673,2674,0],[2674,2675,2668,0],[2676,2667,2668,1],[2675,2676,2668,0],[2676,2666,2667,0],[2668,2669,2674,1],[2669,2672,2674,0],[2674,2673,2675,3],[2677,2676,2675,0],[2666,2676,2678,0],[2677,2678,2676,1],[2649,2666,2678,0],[2649,2678,2679,3],[2650,2649,2679,0],[2650,2679,2680,0],[2635,2642,2680,1],[2642,2650,2680,0],[2641,2680,2681,0],[2635,2680,2641,0],[2634,2641,2682,0],[2684,2634,2682,1],[2684,2682,2683,0],[2683,2685,2577,0],[2577,2685,2583,0],[2583,2685,2599,0],[2685,2686,2599,3],[2599,2686,2597,0],[2686,2687,2597,0],[2597,2687,2595,1],[2683,2688,2685,0],[2685,2688,2686,3],[2686,2689,2687,0],[2688,2689,2686,0],[2689,2690,2687,1],[2687,2690,2592,0],[2690,2691,2592,3],[2592,2691,2692,0],[2691,2693,2692,0],[2692,2693,2694,1],[2595,2687,2593,0],[2687,2592,2593,0],[2592,2692,2589,0],[2692,2694,2589,0],[2589,2694,2477,3],[2641,2695,2682,0],[2641,2681,2695,0],[2682,2695,2683,1],[2683,2695,2688,0],[2695,2696,2688,3],[2688,2696,2689,0],[2696,2697,2689,0],[2689,2697,2690,1],[2691,2698,2693,0],[2691,2690,2699,3],[2691,2699,2698,0],[2697,2699,2690,0],[2695,2681,2696,1],[2680,2679,2681,0],[2701,2700,2699,0],[2699,2702,2701,0],[2702,2699,2703,0],[2699,2697,2704,1],[2699,2704,2703,0],[2696,2705,2697,0],[2697,2705,2704,1],[2702,2706,2701,0],[2707,2706,2702,3],[2703,2707,2702,0],[2679,2678,2705,0],[2681,2708,2696,1],[2679,2705,2708,0],[2681,2679,2708,3],[2708,2705,2696,0],[2721,2703,2704,0],[2703,2721,2707,1],[2710,2721,2704,0],[2710,2704,2705,0],[2678,2710,2705,0],[2707,2711,2706,0],[2709,2711,2707,1],[2711,2712,2706,0],[2709,2712,2711,0],[2706,2712,2713,0],[2701,2706,2713,0],[2714,2701,2713,3],[2714,2700,2701,0],[2700,2716,2699,0],[2700,2715,2716,1],[2699,2716,2717,0],[2698,2699,2717,3],[2714,2713,2718,0],[2700,2719,2715,0],[2720,2719,2700,1],[2714,2720,2700,0],[2671,2670,2718,3],[2712,2671,2718,0],[2712,2718,2713,0],[2721,2709,2707,1],[2709,2721,2712,0],[2714,2722,2720,0],[2722,2714,2718,0],[2720,2723,2719,0],[2722,2724,2720,1],[2725,2724,2722,0],[2726,2724,2725,0],[2721,2727,2712,1],[2727,2671,2712,0],[2727,2672,2671,3],[2722,2718,2670,0],[2725,2722,2670,0],[2726,2665,2660,1],[2728,2726,2660,0],[2728,2660,2659,3],[2659,2658,2728,0],[2726,2728,2724,0],[2728,2479,2724,1],[2658,2479,2728,0],[2658,2656,2479,0],[2665,2729,2668,0],[2665,2726,2729,0],[2668,2729,2669,1],[2729,2726,2725,0],[2670,2669,2729,0],[2725,2670,2729,0],[2656,2476,2479,0],[2657,2476,2656,3],[2657,2475,2476,0],[2730,2475,2657,0],[2730,2474,2475,1],[2603,2474,2730,0],[2731,2604,2603,3],[2608,2605,2731,0],[2605,2604,2731,0],[2609,2614,2617,1],[2609,2608,2614,0],[2608,2731,2614,3],[2614,2731,2732,0],[2731,2603,2732,0],[2732,2603,2730,1],[2732,2730,2733,0],[2639,2733,2640,0],[2733,2730,2657,0],[2646,2640,2733,0],[2653,2647,2734,3],[2734,2646,2733,0],[2647,2646,2734,0],[2732,2733,2639,1],[2614,2732,2615,0],[2615,2732,2639,3],[2733,2657,2734,0],[2657,2656,2734,0],[2734,2656,2664,1],[2734,2664,2653,0],[2735,2531,2522,3],[2629,2520,2518,0],[2736,2522,2520,0],[2736,2520,2629,1],[2737,2735,2522,0],[2737,2522,2736,0],[2738,2735,2737,0],[2739,2738,2737,0],[2739,2737,2736,1],[2740,2629,2631,0],[2740,2736,2629,0],[2741,2736,2740,1],[2741,2739,2736,0],[2742,2738,2739,3],[2742,2743,2738,0],[2738,2744,2735,0],[2743,2744,2738,1],[2735,2744,2531,0],[2744,2582,2745,3],[2582,2576,2745,0],[2744,2745,2531,0],[2745,2533,2531,1],[2533,2745,2535,0],[2745,2576,2535,0],[2576,2554,2535,0],[2633,2746,2631,0],[2739,2741,2747,1],[2742,2739,2747,0],[2748,2743,2742,0],[2748,2750,2743,0],[2743,2752,2744,0],[2750,2752,2743,3],[2754,2750,2748,0],[2754,2748,2756,0],[2757,2633,2634,1],[2633,2757,2746,0],[2757,2758,2746,3],[2746,2759,2631,0],[2746,2758,2759,0],[2631,2759,2760,1],[2631,2760,2740,0],[2740,2760,2761,3],[2740,2761,2741,0],[2742,2762,2748,0],[2762,2742,2747,1],[2748,2762,2763,0],[2748,2763,2756,0],[2756,2763,2764,0],[2741,2765,2747,0],[2741,2761,2765,1],[2766,2762,2747,0],[2747,2765,2766,0],[2764,2763,2768,1],[2759,2482,2491,0],[2759,2491,2760,3],[2760,2491,2769,0],[2760,2769,2761,0],[2761,2769,2496,1],[2761,2496,2765,0],[2765,2495,2766,3],[2765,2496,2495,0],[2495,2762,2766,0],[2762,2498,2763,1],[2498,2762,2495,0],[2763,2498,2768,0],[2768,2498,2488,0],[2684,2683,2771,0],[2634,2684,2772,1],[2772,2684,2771,0],[2757,2634,2772,0],[2772,2773,2757,0],[2757,2773,2758,0],[2758,2482,2759,3],[2772,2771,2749,0],[2749,2771,2751,0],[2753,2772,2749,1],[2753,2755,2772,0],[2772,2755,2773,3],[2755,2767,2773,0],[2767,2487,2773,0],[2773,2487,2484,1],[2773,2484,2758,0],[2758,2484,2482,3],[2774,2579,2581,0],[2771,2579,2774,0],[2771,2577,2579,1],[2683,2577,2771,0],[2751,2771,2774,0],[2675,2710,2677,0],[2710,2675,2673,0],[2677,2710,2678,3],[2673,2721,2710,0],[2727,2721,2672,0],[2672,2721,2673,1],[2724,2479,2480,0],[2724,2480,2775,3],[2724,2775,2720,0],[2720,2775,2723,0],[2752,2582,2744,1],[2554,2553,2512,0],[2512,2535,2554,3],[2512,2551,2514,0],[2551,2549,2514,0],[2553,2551,2512,1],[2778,2777,2776,0],[2779,2781,2783,0],[2784,2779,2783,0],[2785,2779,2784,0],[2787,2785,2784,1],[2789,2785,2787,0],[2776,2785,2789,0],[2790,2776,2789,1],[2778,2776,2790,0],[2778,2790,2793,3],[2778,2793,2777,0],[2795,2777,2793,0],[2776,2777,2785,1],[2777,2796,2785,0],[2779,2785,2796,3],[2797,2779,2796,0],[2797,2497,2494,0],[2797,2494,2779,1],[2779,2494,2798,0],[2779,2798,2781,0],[2494,2799,2798,0],[2802,2799,2800,0],[2803,2799,2802,1],[2800,2799,2804,0],[2799,2803,2798,0],[2798,2803,2805,0],[2799,2494,2770,0],[2799,2770,2804,3],[2804,2770,2493,0],[2805,2807,2809,0],[2805,2809,2798,1],[2798,2809,2811,0],[2811,2781,2798,3],[2813,2803,2802,0],[2814,2803,2813,0],[2816,2803,2814,1],[2817,2803,2816,0],[2819,2817,2816,3],[2817,2819,2820,0],[2820,2819,2822,0],[2820,2822,2807,1],[2820,2805,2803,0],[2820,2807,2805,0],[2817,2820,2803,0],[2824,2791,2788,0],[2824,2792,2791,1],[2825,2792,2824,0],[2824,2788,2786,0],[2824,2786,2826,1],[2792,2826,2794,0],[2826,2828,2794,3],[2794,2828,2829,0],[2829,2828,2831,0],[2832,2831,2828,1],[2833,2490,2832,0],[2828,2833,2832,3],[2825,2824,2826,0],[2826,2792,2825,0],[2834,2490,2481,1],[2834,2481,2836,0],[2836,2481,2486,0],[2786,2833,2826,0],[2826,2833,2828,0],[2780,2833,2782,1],[2780,2810,2833,0],[2837,2490,2833,0],[2490,2837,2483,0],[2810,2837,2833,0],[2837,2810,2838,3],[2837,2839,2483,0],[2838,2839,2837,0],[2833,2786,2782,1],[2808,2838,2810,0],[2839,2492,2483,3],[2492,2839,2801,0],[2840,2839,2838,0],[2840,2801,2839,1],[2806,2838,2808,0],[2841,2838,2806,3],[2823,2841,2806,0],[2821,2841,2823,0],[2842,2821,2818,1],[2821,2842,2841,0],[2842,2840,2841,0],[2842,2818,2815,0],[2812,2842,2815,0],[2840,2842,2812,3],[2841,2840,2838,0],[2801,2840,2812,0],[2845,2844,2843,1],[2845,2843,2848,0],[2848,2843,2846,3],[2845,2849,2844,0],[2845,2848,2849,0],[2844,2849,2851,1],[2844,2854,2843,0],[2844,2851,2854,3],[2843,2854,2855,0],[2856,2855,2854,0],[2854,2857,2856,1],[2856,2857,2859,0],[2861,2856,2859,0],[2857,2854,2851,0],[2863,2865,2866,0],[2868,2865,2863,1],[2870,2865,2869,0],[2865,2870,2866,0],[2869,2485,2501,1],[2869,2501,2870,0],[2861,2870,2856,3],[2870,2501,2856,0],[2856,2501,2500,0],[2497,2856,2500,1],[2873,2855,2872,0],[2843,2855,2873,3],[2846,2843,2873,0],[2866,2870,2861,0],[2797,2856,2497,1],[2797,2855,2856,0],[2797,2877,2855,0],[2797,2796,2877,0],[2872,2855,2877,0],[2777,2795,2827,1],[2796,2777,2830,0],[2830,2777,2827,0],[2877,2796,2830,0],[2835,2485,2869,0],[2865,2878,2869,3],[2869,2878,2835,0],[2883,2865,2868,0],[2865,2883,2878,1],[2880,2868,2863,0],[2882,2868,2880,3],[2882,2884,2883,0],[2882,2880,2884,0],[2886,2883,2884,1],[2882,2883,2868,0],[2883,2886,2888,3],[2878,2883,2888,0],[2885,2889,2887,0],[2891,2890,2889,1],[2892,2891,2889,0],[2892,2889,2885,0],[2892,2885,2891,0],[2891,2885,2881,0],[2864,2891,2881,1],[2890,2891,2864,0],[2889,2890,2893,0],[2889,2893,2887,1],[2887,2893,2879,0],[2879,2893,2836,3],[2836,2893,2834,0],[2894,2490,2834,0],[2867,2890,2864,1],[2867,2875,2890,0],[2893,2894,2834,3],[2890,2875,2894,0],[2890,2894,2893,0],[2895,2896,2850,1],[2850,2896,2852,0],[2852,2896,2853,0],[2853,2897,2858,0],[2858,2897,2860,0],[2894,2897,2490,1],[2897,2832,2490,0],[2862,2860,2897,0],[2862,2897,2894,0],[2862,2894,2875,0],[2898,2832,2897,3],[2853,2898,2897,0],[2896,2874,2853,0],[2874,2898,2853,1],[2899,2874,2896,0],[2895,2899,2896,3],[2895,2850,2847,0],[2895,2847,2899,0],[2874,2899,2847,1],[2898,2874,2871,0],[2871,2876,2898,3],[2876,2832,2898,0],[2876,2831,2832,0],[2907,2906,2908,1],[2908,2906,2901,0],[2901,2906,2902,0],[2906,2909,2902,0],[2906,2904,2909,0],[2910,2909,2904,3],[2905,2910,2904,0],[2910,2905,2911,0],[2900,2903,2911,1],[2907,2900,2911,0],[2911,2912,2907,3],[2905,2912,2911,0],[2912,2905,2904,0],[2912,2904,2906,1],[2906,2907,2912,0],[2913,2914,2915,3],[2915,2916,2913,0],[2915,2914,2918,0],[2916,2915,2920,1],[2915,2921,2920,0],[2921,2915,2918,0],[2914,2922,2918,0],[2918,2922,2921,0],[2917,2922,2914,1],[2917,2923,2922,0],[2920,2921,2924,0],[2925,2923,2917,1],[2919,2923,2925,0],[2925,2916,2919,3],[2913,2916,2925,0],[2913,2917,2914,0],[2925,2917,2913,1],[2930,2926,2927,0],[2932,2931,2927,3],[2926,2932,2927,0],[2926,2930,2933,0],[2932,2934,2931,1],[2932,2926,2934,0],[2934,2926,2928,0],[2928,2929,2934,0],[2935,2934,2929,0],[2937,2934,2935,1],[2934,2937,2938,0],[2934,2938,2931,0],[2938,2927,2931,0],[2930,2927,2938,0],[2933,2930,2936,3],[2943,2939,2942,0],[2940,2939,2944,0],[2944,2939,2945,1],[2945,2939,2941,0],[2946,2940,2944,3],[2939,2940,2947,0],[2939,2947,2942,0],[2941,2948,2945,1],[2945,2948,2944,0],[2944,2948,2946,3],[2942,2947,2949,0],[2950,2953,2954,0],[2953,2956,2954,0],[2957,2954,2956,0],[2960,2961,2963,1],[2966,2961,2960,0],[2967,2966,2960,0],[2968,2966,2967,0],[2967,2959,2970,0],[2967,2970,2971,2],[2967,2971,2973,0],[2975,2967,2973,0],[2968,2967,2975,1],[2977,2968,2975,0],[2978,2975,2973,2],[2977,2975,2978,0],[2981,2983,2985,0],[2987,2983,2989,1],[2992,2983,2987,0],[2983,2992,2985,2],[2985,2992,2994,0],[2995,2985,2994,0],[2998,2995,2994,1],[2990,2988,2965,0],[2972,2965,2988,0],[2982,2972,2988,0],[2972,2982,2980,0],[2974,2980,2984,1],[2974,2972,2980,0],[2995,2979,2984,0],[2979,2974,2984,1],[2995,3000,2979,0],[3000,2995,2998,2],[3004,3000,2998,0],[3000,2976,2979,0],[3007,3005,3012,1],[3005,3011,3012,0],[3012,3011,3014,2],[3011,3006,3014,0],[3006,3009,3014,0],[3017,3019,3021,1],[3023,3024,3019,0],[3024,3026,3019,0],[3019,3026,3021,0],[3026,3028,3021,0],[3029,3021,3028,1],[3023,3034,3024,0],[3037,3030,3032,0],[3037,3041,3030,0],[3041,3022,3030,0],[3018,3022,3041,2],[3043,3018,3041,0],[3018,3043,3020,0],[3020,3045,3023,1],[3043,3045,3020,0],[3023,3045,3046,2],[3034,3023,3046,0],[3050,3034,3046,0],[3054,3046,3045,1],[3057,3035,3058,0],[3057,3058,3060,2],[3061,3057,3060,0],[3061,3060,3055,0],[3036,3061,3039,1],[3040,3039,3061,0],[3042,3040,3061,0],[3061,3055,3062,0],[3062,3042,3061,0],[3055,3053,3062,2],[3062,3053,3044,0],[3062,3044,3042,0],[2955,2964,2951,1],[2958,2964,2955,0],[2986,2964,2958,2],[3064,2986,2958,0],[3065,2986,3064,0],[2951,2964,3067,1],[3065,3068,2986,0],[3068,2991,2986,2],[3070,3073,3067,0],[3067,2964,3008,0],[3008,3038,3067,1],[3067,3038,3070,0],[3008,2964,3016,0],[2964,3015,3016,0],[2962,3015,2964,0],[3015,2962,3013,1],[3013,2962,2969,0],[3013,2969,3052,0],[3052,2969,2999,1],[3052,2999,3074,0],[3074,2999,3003,2],[3008,3010,3038,0],[3038,3010,3059,0],[3013,3059,3010,1],[3052,3056,3013,0],[3056,3059,3013,2],[3047,3052,3074,0],[3051,3047,3074,0],[3051,3074,3076,1],[3077,3076,3074,0],[3078,3076,3077,0],[3079,3078,3077,0],[3074,3081,3077,0],[3081,3074,3003,1],[3079,3077,3082,0],[3082,3083,3079,0],[3084,3083,3082,0],[3083,3084,3085,0],[3084,3087,3085,2],[3085,3087,3086,0],[3086,3087,3088,0],[3083,3085,3079,1],[3089,3091,3087,0],[3087,3093,3088,2],[3087,3091,3093,0],[3088,3093,3097,0],[3100,3086,3088,1],[3101,3078,3079,0],[3103,3091,3089,2],[3102,3103,3089,0],[3106,3091,3103,0],[3089,3109,3102,1],[3102,3110,3103,0],[3102,3112,3110,0],[3102,3114,3112,0],[3117,3114,3102,0],[3119,3117,3102,1],[3109,3119,3102,0],[3124,3089,3087,0],[3109,3089,3124,1],[3124,3123,3109,0],[3124,3087,3084,2],[3109,3123,3126,0],[3130,3123,3124,0],[3133,3130,3124,1],[3084,3136,3124,0],[3124,3136,3133,2],[3136,3084,3138,0],[3082,3140,3084,0],[3138,3084,3140,1],[3077,3143,3082,0],[3145,3143,3077,0],[3143,3145,3146,0],[3146,2997,2993,0],[3146,3147,3143,1],[3146,2993,3147,0],[2993,2991,3147,0],[3082,3143,3152,0],[3153,3152,3143,0],[3156,3152,3153,2],[3158,3156,3153,0],[3161,3140,3156,0],[3138,3140,3161,1],[3161,3156,3158,0],[3147,2991,3162,2],[3162,2991,3068,0],[3163,3147,3162,0],[3164,3147,3163,1],[3166,3164,3163,0],[3163,3167,3166,2],[3167,3168,3166,0],[3166,3168,3169,0],[3169,3168,3172,1],[3169,3177,3166,0],[3179,3177,3169,0],[3134,3166,3177,0],[3172,3168,3180,0],[3180,3168,3184,2],[3168,3186,3184,0],[3188,3186,3168,0],[3188,3168,3189,1],[3190,3189,3168,0],[3167,3190,3168,2],[3163,3191,3167,0],[3192,3191,3163,0],[3162,3192,3163,1],[3191,3192,3194,0],[3194,3192,3193,2],[3192,3195,3193,0],[3068,3195,3162,0],[3195,3192,3162,1],[3167,3191,3190,0],[3193,3203,3194,0],[3198,3203,3193,0],[3198,3197,3203,0],[3197,3198,3200,1],[3201,3190,3191,0],[3201,3191,3202,0],[3202,3191,3194,1],[3203,3202,3194,0],[3197,3205,3203,2],[3206,3200,3198,0],[3200,3206,3208,0],[3209,3208,3206,1],[3209,3206,3210,0],[3210,3066,3211,2],[3209,3210,3211,0],[3066,3195,3065,0],[3065,3195,3068,1],[3066,3210,3195,0],[3208,3209,3213,0],[3206,3198,3214,0],[3195,3210,3214,0],[3210,3206,3214,1],[3214,3198,3193,0],[3195,3214,3193,0],[3215,3217,3219,0],[3219,3071,3215,0],[3071,3069,3215,2],[3075,3220,3049,0],[3221,3220,3075,0],[3221,3033,3220,1],[3033,3048,3220,0],[3101,3085,3086,2],[3079,3085,3101,0],[3224,3086,3100,0],[3086,3224,3101,1],[3227,3230,3232,0],[3227,3232,3234,2],[3232,3224,3237,0],[3237,3224,3100,0],[3234,3232,3237,1],[3101,3238,3078,0],[3238,3230,3227,0],[3230,3238,3101,0],[3238,3240,3243,0],[3243,3027,3025,1],[3240,3244,3243,0],[3244,3027,3243,0],[3243,3222,3238,1],[3078,3238,3222,0],[3243,3025,3222,2],[3245,3244,3246,0],[3247,3244,3245,0],[3247,3027,3244,1],[3248,3027,3247,0],[3031,3027,3248,2],[3248,3247,3249,0],[3249,3247,3245,0],[3245,3250,3249,1],[3251,3250,3245,0],[3246,3251,3245,0],[3251,3246,3252,0],[3244,3253,3246,0],[3244,3240,3253,1],[3253,3240,3254,0],[3251,3252,3256,0],[3257,3251,3256,0],[3253,3258,3246,0],[3246,3258,3259,2],[3253,3260,3258,0],[3253,3254,3260,0],[3262,3264,3212,1],[3264,3250,3257,0],[3250,3251,3257,2],[3264,3257,3212,0],[3212,3257,3207,0],[3257,3256,3199,1],[3207,3257,3199,0],[3199,3256,3196,2],[3252,3265,3256,0],[3252,3246,3265,0],[3265,3246,3259,1],[3256,3265,3266,0],[3256,3266,3196,0],[3267,3260,3094,0],[3260,3267,3269,0],[3260,3272,3258,2],[3269,3272,3260,0],[3196,3266,3204,0],[3273,3272,3269,1],[3269,3267,3276,0],[3265,3278,3266,2],[3278,3265,3279,0],[3279,3265,3259,0],[3258,3280,3259,1],[3258,3272,3280,0],[3273,3281,3272,2],[3283,3281,3273,0],[3281,3287,3272,0],[3272,3287,3289,1],[3272,3289,3280,0],[3259,3280,3279,0],[3080,3001,3290,0],[3144,3080,3290,0],[3144,3290,2996,1],[3002,2996,3290,0],[3291,3131,3135,0],[3131,3157,3175,1],[3291,3160,3131,0],[3160,3157,3131,2],[3291,3137,3160,0],[3155,3292,3151,0],[3292,3142,3151,1],[3294,3292,3155,0],[3139,3294,3155,2],[3294,3139,3141,0],[3293,3294,3141,0],[3120,3121,3127,1],[3295,3120,3127,0],[3295,3297,3298,0],[3120,3295,3298,0],[3118,3120,3298,0],[3116,3118,3298,1],[3300,3116,3298,0],[3300,3298,3181,0],[3303,3174,3181,0],[3298,3304,3181,0],[3304,3303,3181,2],[3298,3297,3305,0],[3298,3305,3304,0],[3306,3305,3297,1],[3304,3306,3303,0],[3297,3296,3306,2],[3306,3308,3303,0],[3296,3308,3306,0],[3308,3296,3171,1],[3305,3306,3304,0],[3296,3128,3171,2],[3150,3148,3310,0],[3154,3150,3310,0],[3310,3311,3154,1],[3159,3154,3311,0],[3159,3311,3165,0],[3165,3311,3309,0],[3149,3165,3309,0],[3125,3312,3176,1],[3178,3125,3176,0],[3129,3125,3122,0],[3125,3129,3312,1],[3176,3312,3132,0],[3313,3231,3229,2],[3229,3225,3313,0],[3313,3315,3231,0],[3315,3223,3231,1],[3226,3223,3315,0],[3314,3226,3315,2],[3242,3239,3316,0],[3239,3228,3316,0],[3318,3316,3228,1],[3318,3228,3235,0],[3318,3235,3255,0],[3317,3318,3255,0],[3241,3317,3255,0],[3105,3268,3319,1],[3105,3277,3268,0],[3319,3092,3105,0],[3105,3092,3090,0],[3095,3319,3268,0],[3111,3321,3108,2],[3104,3111,3108,0],[3322,3299,3284,0],[3299,3322,3115,1],[3322,3113,3115,0],[3113,3322,3111,2],[3111,3322,3321,0],[3322,3323,3321,0],[3320,3324,3270,1],[3324,3320,3326,0],[3320,3323,3326,2],[3323,3322,3327,0],[3323,3327,3326,0],[3322,3328,3327,1],[3328,3322,3284,0],[3329,3324,3326,0],[3329,3328,3284,0],[3329,3326,3328,0],[3274,3329,3284,2],[3326,3327,3328,0],[3107,3320,3270,0],[3096,3331,3098,1],[3261,3233,3096,0],[3236,3331,3096,2],[3233,3236,3096,0],[3236,3099,3331,0],[3170,3173,3307,1],[3302,3307,3173,0],[3332,3333,3334,2],[3336,3332,3334,0],[3332,3336,3339,0],[3332,3339,3340,1],[3340,3339,3341,0],[3334,3333,3301,0],[3182,3334,3301,0],[3344,3333,3332,0],[3338,3344,3332,1],[3338,3332,3345,0],[3346,3332,3340,0],[3332,3346,3345,1],[3347,3346,3340,0],[3348,3347,3340,2],[3348,3340,3341,0],[3333,3286,3301,0],[3335,3183,3341,1],[3337,3335,3341,0],[3337,3341,3339,2],[3349,3338,3345,0],[3350,3349,3345,0],[3345,3351,3350,1],[3346,3351,3345,0],[3341,3183,3185,0],[3187,3341,3185,0],[3338,3349,3343,0],[3349,3342,3343,1],[3349,3285,3342,0],[3285,3349,3282,0],[3349,3288,3282,0],[3330,3275,3325,0],[3271,3325,3275,2],[3352,3031,3248,0],[3218,3031,3352,0],[3218,3038,3031,1],[3216,3038,3218,0],[3070,3038,3216,2],[3355,3357,3359,0],[3359,3363,3355,0],[2957,2956,3356,1],[2952,3356,2956,0],[3063,2957,3356,2],[3356,3365,3063,0],[3367,3363,3359,0],[3361,3367,3359,1],[3354,3363,3367,0],[3356,3354,3365,0],[3365,3367,3361,0],[3365,3354,3367,0],[3364,3064,2958,1],[3364,3366,3064,0],[3065,3064,3368,0],[3064,3366,3369,1],[3369,3368,3064,0],[3362,3369,3366,2],[3362,3371,3369,0],[3362,3360,3373,0],[3362,3373,3371,1],[3373,3360,3376,0],[3376,3360,3073,2],[3073,3360,3067,0],[3376,3073,3379,0],[3360,2951,3067,1],[2951,3360,3358,0],[3380,3381,3383,0],[3383,3396,3380,0],[3385,3396,3383,0],[3385,3387,3396,1],[3371,3373,3388,0],[3371,3388,3387,0],[3388,3373,3389,0],[3390,3389,3373,0],[3393,3390,3373,2],[3390,3393,3352,0],[3387,3388,3394,0],[3394,3388,3395,1],[3394,3396,3387,0],[3396,3394,3395,2],[3397,3396,3395,0],[3380,3396,3397,0],[3395,3398,3397,1],[3380,3397,3399,0],[3399,3401,3380,2],[3399,3397,3403,0],[3397,3405,3403,0],[3398,3405,3397,1],[3395,3388,3398,0],[3398,3388,3405,0],[3405,3388,3389,0],[3408,3381,3380,0],[3408,3380,3409,2],[3380,3401,3411,0],[3413,3411,3401,0],[3416,3413,3401,1],[3419,3413,3416,0],[3413,3419,3422,2],[3423,3380,3411,0],[3423,3422,3380,0],[3424,3427,3415,1],[3430,3427,3429,0],[3429,3432,3430,2],[3430,3434,3435,0],[3422,3419,3437,0],[3380,3422,3451,1],[3451,3440,3380,0],[3380,3440,3409,0],[3435,3427,3430,0],[3435,3434,3445,0],[3445,3434,3447,1],[3445,3449,3435,0],[3435,3450,3437,0],[3435,3449,3450,1],[3437,3450,3451,0],[3437,3451,3422,2],[3440,3453,3455,0],[3457,3455,3453,0],[3381,3408,3455,1],[3381,3455,3457,0],[3462,3464,3466,2],[3450,3449,3466,0],[3466,3464,3450,0],[3451,3453,3440,1],[3451,3450,3468,0],[3468,3453,3451,0],[3468,3450,3469,0],[3470,3471,3472,0],[3474,3476,3471,1],[3478,3476,3474,0],[3479,3478,3474,0],[3450,3464,3479,0],[3450,3479,3469,0],[3484,3482,3483,2],[3484,3483,3485,0],[3474,3484,3488,0],[3484,3485,3488,1],[3474,3488,3479,0],[3479,3488,3469,2],[3458,3488,3485,0],[3493,3263,3480,0],[3495,3493,3480,1],[3480,3481,3496,0],[3495,3480,3496,2],[3497,3496,3481,0],[3482,3497,3481,0],[3498,3482,3484,1],[3498,3497,3482,0],[3495,3496,3501,0],[3498,3484,3502,0],[3498,3502,3497,0],[3501,3496,3503,1],[3496,3497,3503,0],[3504,3503,3505,0],[3505,3470,3504,1],[3507,3501,3503,0],[3474,3502,3484,2],[3471,3502,3474,0],[3503,3497,3505,0],[3497,3502,3505,1],[3470,3505,3502,0],[3470,3502,3471,2],[3508,3510,3830,0],[3508,3830,3472,0],[3503,3511,3507,1],[3503,3504,3511,0],[3511,3512,3507,0],[3504,3515,3511,0],[3513,3515,3504,0],[3514,3513,3504,1],[3514,3504,3470,0],[3472,3514,3470,0],[3513,3516,3515,0],[3516,3520,3515,0],[3520,3522,3515,2],[3515,3522,3518,0],[3515,3518,3511,0],[3511,3518,3512,1],[3539,3658,3519,0],[3658,3520,3519,2],[3514,3523,3513,0],[3524,3519,3516,0],[3519,3520,3516,1],[3524,3526,3525,0],[3519,3524,3525,2],[3516,3527,3524,0],[3513,3527,3516,0],[3539,3519,3525,1],[3526,3531,3525,0],[3533,3534,3535,0],[3535,3534,3536,0],[3535,3536,3537,0],[3537,3536,3538,2],[3525,3531,3537,0],[3537,3538,3525,0],[3538,3540,3525,1],[3540,3538,3541,0],[3540,3539,3525,2],[3540,3541,3539,0],[3544,3534,3543,0],[3545,3534,3544,1],[3534,3545,3536,0],[3536,3546,3538,2],[3536,3545,3546,0],[3541,3538,3546,0],[3547,3541,3546,1],[3548,3541,3547,0],[3546,3545,3549,0],[3547,3546,3549,0],[3549,3545,3544,0],[3550,3547,3549,1],[3552,3541,3548,0],[3552,3548,3554,0],[3555,3557,3560,1],[3555,3562,3557,0],[3565,3555,3554,2],[3562,3555,3565,0],[3549,3565,3550,0],[3565,3554,3548,1],[3550,3565,3548,0],[3550,3548,3547,2],[3565,3566,3569,0],[3566,3565,3567,0],[3567,3565,3549,1],[3549,3544,3567,0],[3567,3544,3566,0],[3570,3544,3543,0],[3544,3570,3566,0],[3542,3570,3543,1],[3542,3571,3570,0],[3569,3573,3574,0],[3573,3576,3574,0],[3569,3566,3573,0],[3573,3566,3570,2],[3577,3570,3571,0],[3578,3576,3573,0],[3578,3573,3579,1],[3573,3570,3579,0],[3579,3570,3577,2],[3580,3577,3571,0],[3581,3578,3579,0],[3581,3579,3577,1],[3582,3578,3581,0],[3582,3576,3578,2],[3580,3571,3583,0],[3621,3580,3583,0],[3577,3580,3585,1],[3585,3581,3577,0],[3586,3557,3562,0],[3586,3576,3588,0],[3586,3588,3557,0],[3589,3576,3582,1],[3588,3576,3589,0],[3582,3591,3589,0],[3591,3582,3592,1],[3591,3592,3594,0],[3595,3582,3581,2],[3582,3595,3592,0],[3592,3595,3594,0],[3594,3595,3596,1],[3596,3595,3597,0],[3599,3596,3600,2],[3599,3600,3601,0],[3601,3600,3602,0],[3607,3608,3606,1],[3610,3608,3609,0],[3609,3611,3610,0],[3596,3597,3600,0],[3611,3600,3597,0],[3597,3595,3612,1],[3612,3611,3597,0],[3608,3611,3612,0],[3610,3611,3608,0],[3612,3595,3581,0],[3608,3612,3613,2],[3614,3608,3613,0],[3606,3608,3614,0],[3612,3581,3585,1],[3613,3612,3585,0],[3615,3613,3585,2],[3614,3613,3615,0],[3607,3606,3616,0],[3616,3606,3614,1],[3580,3617,3585,0],[3585,3617,3615,2],[3617,3618,3615,0],[3618,3628,3615,0],[3628,3614,3615,1],[3618,3617,3619,0],[3619,3617,3621,0],[3617,3580,3621,0],[3625,3623,3708,0],[3627,3623,3625,2],[3618,3627,3625,0],[3627,3618,3619,0],[3618,3625,3628,1],[3631,3632,3633,0],[3633,3632,3630,2],[3633,3630,3634,0],[3630,3616,3629,0],[3629,3616,3614,1],[3629,3614,3628,0],[3633,3635,3631,2],[3630,3632,3636,0],[3630,3636,3616,0],[3636,3607,3616,1],[3637,3632,3631,0],[3637,3638,3632,0],[3607,3632,3638,0],[3636,3632,3607,0],[3609,3608,3607,1],[3639,3607,3638,0],[3609,3607,3639,0],[3609,3600,3611,1],[3609,3602,3600,0],[3602,3609,3639,2],[3602,3639,3603,0],[3640,3603,3639,0],[3641,3640,3639,1],[3642,3603,3640,0],[3643,3642,3640,2],[3605,3603,3644,0],[3603,3642,3644,0],[3643,3645,3650,1],[3645,3646,3647,0],[3643,3648,3642,0],[3650,3648,3643,0],[3649,3646,3645,0],[3650,3651,3648,1],[3651,3652,3648,0],[3698,3622,3646,0],[3650,3653,3651,0],[3651,3653,3654,0],[3650,3645,3653,2],[3645,3647,3655,0],[3656,3541,3552,0],[3654,3653,3656,1],[3645,3657,3653,0],[3657,3645,3655,2],[3647,3584,3655,0],[3622,3584,3647,0],[3646,3622,3647,1],[3584,3658,3655,0],[3660,3658,3584,2],[3522,3658,3660,0],[3658,3661,3655,0],[3661,3657,3655,1],[3520,3658,3522,0],[3653,3657,3662,0],[3656,3662,3541,0],[3653,3662,3656,0],[3661,3662,3657,1],[3539,3541,3662,0],[3539,3662,3661,0],[3539,3661,3658,1],[3656,3663,3654,0],[3654,3663,3651,2],[3664,3663,3656,0],[3664,3656,3552,0],[3666,3644,3642,1],[3642,3648,3666,0],[3666,3648,3667,2],[3667,3648,3652,0],[3667,3652,3669,0],[3652,3651,3669,1],[3651,3663,3671,0],[3651,3671,3669,0],[3671,3663,3672,0],[3672,3663,3560,0],[3560,3557,3672,1],[3601,3602,3675,0],[3675,3677,3601,0],[3677,3675,3679,0],[3675,3557,3679,0],[3679,3557,3588,2],[3681,3557,3675,0],[3672,3557,3681,0],[3675,3602,3685,1],[3685,3602,3603,0],[3603,3605,3685,2],[3686,3066,3065,0],[3686,3065,3368,0],[3686,3211,3066,1],[3483,3482,3368,0],[3483,3368,3369,2],[3263,3213,3209,0],[3480,3209,3481,0],[3480,3263,3209,1],[3686,3368,3482,0],[3686,3482,3481,0],[3209,3211,3481,0],[3211,3686,3481,0],[3693,3689,3688,2],[3714,3693,3688,0],[3714,3694,3693,0],[3690,3695,3714,1],[3695,3694,3714,0],[3697,3694,3635,2],[3633,3697,3635,0],[3697,3633,3634,0],[3694,3631,3635,1],[3695,3631,3694,0],[3695,3637,3631,2],[3696,3624,3626,0],[3696,3626,3698,0],[3696,3698,3692,1],[3690,3692,3698,0],[3626,3620,3698,0],[3620,3622,3698,0],[3699,3637,3695,0],[3690,3699,3695,1],[3649,3698,3646,0],[3637,3700,3638,0],[3637,3699,3700,1],[3690,3649,3699,0],[3649,3690,3698,2],[3700,3699,3641,0],[3699,3701,3641,0],[3649,3645,3643,1],[3643,3701,3699,0],[3649,3643,3699,2],[3643,3640,3701,0],[3640,3702,3701,0],[3641,3701,3702,1],[3702,3640,3641,0],[3638,3641,3639,0],[3641,3638,3700,0],[3704,3703,3691,0],[3704,3691,3697,1],[3697,3691,3689,0],[3707,3703,3705,0],[3707,3691,3703,0],[3628,3708,3706,0],[3706,3705,3628,2],[3623,3709,3708,0],[3710,3705,3706,0],[3710,3707,3705,1],[3708,3709,3706,0],[3711,3710,3706,2],[3706,3709,3711,0],[3711,3709,3712,0],[3712,3709,3713,1],[3707,3710,3691,0],[3712,3714,3711,2],[3711,3714,3710,0],[3624,3713,3709,0],[3696,3713,3624,1],[3692,3690,3713,0],[3696,3692,3713,0],[3710,3714,3688,0],[3712,3690,3714,0],[3712,3713,3690,1],[3691,3710,3689,0],[3689,3710,3688,0],[3694,3689,3693,1],[3694,3697,3689,0],[3703,3634,3705,2],[3634,3630,3629,0],[3705,3634,3629,0],[3704,3697,3634,1],[3703,3704,3634,0],[3705,3629,3628,2],[3625,3708,3628,0],[3665,3668,3682,0],[3715,3665,3682,1],[3715,3684,3665,0],[3684,3604,3665,0],[3670,3680,3668,0],[3668,3680,3682,0],[3715,3682,3683,1],[3676,3590,3593,0],[3716,3676,3593,0],[3673,3716,3593,0],[3593,3598,3673,0],[3676,3716,3674,2],[3678,3590,3676,0],[3590,3678,3587,0],[3719,3558,3717,1],[3558,3719,3556,0],[3719,3721,3556,2],[3556,3721,3553,0],[3721,3551,3553,0],[3720,3551,3721,1],[3551,3720,3559,0],[3720,3718,3559,2],[3722,3724,3726,0],[3724,3727,3726,0],[3732,3728,3733,1],[3732,3733,3736,0],[3737,3736,3733,0],[3738,3737,3733,0],[3737,3738,3740,0],[3740,3744,3737,2],[3744,3722,3737,0],[3722,3735,3737,0],[3731,3735,3722,1],[3722,3726,3731,0],[3746,3749,3747,2],[3746,3748,3753,0],[3753,3749,3746,0],[3733,3728,3730,1],[3728,3729,3730,0],[3755,3757,3760,2],[3755,3760,3761,0],[3760,3763,3761,0],[3763,3760,3765,1],[3760,3767,3765,0],[3760,3758,3767,0],[3772,3742,3769,0],[3772,3769,3773,0],[3773,3775,3772,1],[3775,3741,3772,0],[3777,3778,3779,0],[3780,3777,3779,1],[3780,3779,3781,0],[3784,3781,3779,2],[3787,3779,3778,0],[3790,3787,3778,0],[3790,3778,3791,1],[3790,3791,3792,0],[3791,3778,3792,2],[3778,3799,3792,0],[3799,3778,3801,0],[3780,3803,3777,1],[3777,3806,3801,0],[3803,3806,3777,0],[3778,3777,3801,0],[3803,3780,3782,0],[3809,3810,3811,1],[3814,3815,3817,0],[3815,3814,3811,0],[3809,3811,3820,0],[3527,3821,3524,0],[3821,3809,3820,2],[3811,3814,3824,0],[3815,3809,3821,0],[3817,3815,3821,1],[3821,3527,3817,0],[3527,3513,3523,2],[3825,3527,3523,0],[3817,3527,3825,0],[3827,3817,3825,1],[3827,3825,3829,0],[3810,3809,3815,2],[3810,3815,3811,0],[3526,3524,3821,0],[3821,3532,3526,1],[3523,3514,3472,0],[3825,3523,3472,0],[3831,3825,3830,0],[3830,3825,3472,0],[3510,3832,3830,1],[3832,3831,3830,0],[3831,3837,3825,0],[3832,3510,3841,1],[3832,3841,3843,0],[3843,3841,3845,2],[3510,3849,3845,0],[3508,3849,3510,0],[3852,3849,3508,1],[3472,3471,3508,0],[3471,3852,3508,2],[3855,3854,3857,0],[3859,3857,3860,0],[3865,3863,3862,1],[3860,3865,3862,0],[3877,3863,3865,0],[3868,3865,3860,0],[3857,3868,3860,0],[3871,3868,3857,1],[3854,3874,3857,0],[3857,3874,3871,0],[3852,3876,3854,0],[3854,3876,3874,0],[3876,3852,3471,2],[3427,3424,3429,0],[3429,3877,3432,0],[3863,3878,3879,1],[3879,3878,3880,0],[3432,3877,3882,2],[3863,3883,3878,0],[3883,3884,3878,0],[3884,3885,3878,1],[3885,3887,3886,0],[3883,3888,3884,2],[3888,3883,3889,0],[3888,3890,3884,0],[3891,3890,3888,1],[3892,3891,3888,0],[3888,3889,3892,0],[3892,3889,3893,0],[3892,3506,3891,0],[3506,3517,3891,2],[3891,3517,3890,0],[3890,3517,3894,0],[3890,3894,3884,1],[3517,3521,3894,0],[3896,3887,3895,2],[3887,3896,3886,0],[3895,3887,3894,0],[3884,3894,3885,1],[3885,3894,3887,0],[3897,3571,3542,2],[3572,3571,3897,0],[3898,3897,3542,0],[3895,3572,3897,1],[3896,3895,3897,0],[3898,3886,3896,0],[3897,3898,3896,0],[3878,3885,3880,0],[3885,3886,3900,1],[3880,3885,3900,0],[3900,3886,3901,0],[3751,3901,3886,1],[3898,3751,3886,0],[3750,3751,3898,2],[3901,3905,3900,0],[3904,3900,3905,0],[3786,3904,3905,1],[3789,3904,3786,0],[3785,3906,3901,2],[3785,3786,3906,0],[3786,3907,3906,0],[3786,3905,3907,1],[3901,3906,3905,0],[3905,3906,3907,0],[3751,3752,3776,0],[3901,3751,3776,0],[3785,3901,3774,1],[3774,3901,3776,0],[3774,3771,3785,0],[3785,3771,3783,0],[3771,3770,3783,0],[3783,3770,3805,2],[3770,3739,3805,0],[3739,3762,3805,0],[3762,3739,3756,1],[3734,3756,3739,0],[3743,3739,3770,2],[3752,3723,3776,0],[3776,3723,3745,0],[3805,3762,3764,1],[3764,3766,3805,0],[3805,3766,3909,2],[3768,3909,3766,0],[3909,3768,3912,0],[3725,3913,3734,1],[3533,3535,3734,0],[3913,3533,3734,0],[3734,3759,3756,0],[3734,3535,3759,0],[3912,3768,3914,1],[3759,3535,3914,0],[3914,3535,3537,0],[3768,3759,3914,1],[3912,3914,3917,0],[3537,3917,3914,2],[3537,3918,3917,0],[3918,3537,3920,0],[3532,3918,3920,1],[3537,3531,3920,0],[3533,3750,3898,2],[3533,3913,3754,0],[3754,3750,3533,0],[3898,3542,3533,1],[3725,3723,3913,0],[3754,3913,3723,0],[3754,3723,3752,0],[3542,3543,3534,0],[3533,3542,3534,1],[3924,3922,3561,0],[3924,3561,3563,0],[3925,3924,3563,0],[3563,3564,3925,0],[3564,3568,3925,2],[3568,3923,3925,0],[3923,3568,3575,0],[3921,3923,3575,1],[3926,3929,3804,0],[3933,3932,3930,2],[3807,3932,3933,0],[3807,3804,3932,0],[3804,3929,3932,1],[3823,3930,3818,0],[3935,3933,3930,2],[3937,3935,3930,0],[3927,3819,3818,0],[3929,3927,3818,1],[3929,3818,3932,0],[3818,3930,3932,0],[3939,3931,3930,0],[3823,3939,3930,0],[3931,3939,3937,2],[3931,3937,3930,0],[3816,3826,3944,0],[3816,3944,3947,1],[3813,3816,3947,0],[3946,3945,3812,2],[3822,3812,3945,0],[3828,3822,3945,0],[3828,3945,3948,1],[3828,3948,3826,0],[3948,3944,3826,2],[3949,3899,3951,0],[3951,3899,3952,0],[3899,3902,3952,1],[3903,3954,3953,0],[3903,3788,3954,0],[3788,3798,3954,0],[3954,3798,3955,0],[3955,3798,3949,1],[3951,3955,3949,0],[3960,3918,3962,0],[3962,3918,3532,1],[3962,3532,3821,0],[3805,3909,3964,2],[3964,3909,3966,0],[3805,3964,3928,0],[3928,3964,3967,1],[3928,3967,3820,0],[3820,3967,3969,2],[3962,3821,3969,0],[3969,3821,3820,0],[3880,3900,3950,1],[3880,3950,3973,0],[3973,3950,3976,0],[3976,3950,3956,0],[3976,3956,3978,0],[3797,3978,3956,1],[3795,3978,3797,0],[3879,3980,3979,0],[3880,3973,3980,0],[3879,3880,3980,0],[3863,3879,3984,2],[3879,3979,3984,0],[3979,3986,3984,0],[3989,3986,3979,1],[3989,3991,3986,0],[3992,3991,3989,2],[3845,3992,3843,0],[3843,3992,3993,0],[3994,3993,3992,1],[3996,3993,3994,0],[3994,3836,3996,2],[3998,3974,3994,0],[3994,3999,3998,0],[3992,3999,3994,1],[3999,3992,3989,0],[4001,3845,3849,0],[3845,4001,3992,0],[3992,4001,4002,0],[4002,4004,3992,1],[4006,3992,4004,0],[3991,3992,4006,0],[3863,4006,3862,1],[3991,4006,3984,0],[3984,4006,3863,2],[3974,4008,3994,0],[3994,4008,3836,0],[4009,4008,3974,1],[4008,4009,3796,0],[3800,4008,3796,2],[3808,4008,3800,0],[3934,3936,3808,0],[3808,3800,3802,1],[3836,4008,4010,0],[4011,4010,4008,0],[3938,4010,4011,0],[3938,4011,3936,0],[3936,4011,3808,1],[3808,4011,4008,0],[4012,3838,4014,0],[3839,3842,3838,0],[3842,4015,3838,0],[3842,3995,4015,2],[4015,3995,4016,0],[4016,3995,3834,0],[4018,4016,3834,1],[4016,4018,4013,0],[4016,4013,4014,2],[4015,4014,3838,0],[4015,4016,4014,0],[4012,4017,3838,1],[4017,3833,3838,0],[3829,3825,4020,2],[4020,3825,3837,0],[4022,3829,4020,0],[3829,4022,3940,1],[3940,4022,3943,0],[3844,4023,3846,0],[4023,4024,3846,0],[4024,3509,3846,0],[4024,3840,3509,2],[4025,3835,3941,0],[3835,4025,4019,0],[4021,4019,4025,1],[3942,4021,4025,0],[4028,3981,4027,2],[3982,3981,3988,0],[3981,4029,3988,0],[4029,3997,3988,1],[4030,3997,4029,0],[3997,4030,3971,2],[4030,4031,3971,0],[4026,4031,4030,0],[4028,4026,4030,1],[4028,4029,3981,0],[4029,4028,4030,0],[3981,4032,4027,0],[3972,4032,3981,0],[4033,3977,3793,1],[3977,4033,3975,0],[3970,3975,4033,0],[3794,3970,4033,1],[3851,3853,4034,0],[3850,3851,4034,2],[4034,4035,3850,0],[3848,3850,4035,0],[4037,4039,4007,1],[4038,4039,4037,0],[4039,4038,4040,2],[4000,4036,4040,0],[4000,3847,4036,0],[4034,4040,4036,1],[4035,4034,4036,0],[4040,4034,3853,0],[4005,4037,4007,0],[3861,4007,4039,0],[3858,3861,4039,1],[3858,4039,4040,0],[3856,3858,4040,0],[3856,4040,3853,0],[4040,4038,4003,0],[4000,4040,4003,2],[3870,3872,3869,0],[3473,3465,3875,0],[3465,4041,3875,1],[4042,3875,4041,0],[3875,4042,3873,2],[4042,4041,3872,0],[3872,4041,4043,0],[3869,3872,4043,1],[4044,3869,4043,0],[4045,3869,4044,2],[4041,3465,4043,0],[3465,3448,4043,0],[4043,3448,3444,1],[4044,4043,3444,0],[3867,4045,4044,0],[3864,3867,4044,0],[3864,4044,3444,0],[3866,3864,3444,1],[4047,3461,4046,0],[4046,3461,3475,0],[3475,3477,4046,1],[3477,3463,4046,0],[3463,4047,4046,2],[4047,3463,3460,0],[3983,3985,4048,0],[3983,4048,4049,1],[3990,3983,4049,0],[3990,4049,3987,2],[3467,3490,4050,0],[3456,3452,3467,0],[4050,3456,3467,1],[3489,3456,4050,0],[3491,3489,4050,0],[3436,4051,3442,0],[3418,3414,3436,0],[3414,4051,3436,1],[3414,3428,4051,0],[4051,3428,3441,0],[3438,4052,3407,0],[3407,4052,3454,0],[4052,3439,3454,2],[3443,4053,3881,0],[3443,4054,4053,0],[3431,3881,4053,1],[3433,3431,4053,0],[3433,4053,4054,2],[3433,4054,3446,0],[4055,4057,4059,0],[3687,4055,4059,1],[3370,4055,3687,0],[3370,3372,4055,2],[3386,4055,3372,0],[4056,4055,3386,0],[4058,4056,3386,1],[3384,4058,3386,0],[4060,4058,3384,0],[3384,3382,4060,0],[4060,3382,4063,0],[3382,3459,4063,2],[3459,3486,4063,0],[3877,3429,4065,0],[4065,3889,3883,1],[3883,3877,4065,0],[3863,3877,3883,2],[4066,4068,4067,0],[4067,4068,4069,0],[4068,3889,4069,1],[4069,3889,4065,0],[3889,4068,3893,2],[4068,4066,3893,0],[3893,4066,4070,0],[4066,3250,4070,1],[4070,3250,3264,0],[3893,4070,3494,0],[3499,3893,3494,0],[3500,3893,3499,0],[3892,3893,3500,1],[3506,3892,3500,0],[3352,3393,4071,0],[4071,3218,3352,1],[4072,3248,3249,0],[3250,4066,4072,2],[3249,3250,4072,0],[4070,3264,3262,0],[3492,4070,3262,1],[3494,4070,3492,0],[4073,3248,4072,2],[4073,3352,3248,0],[3390,3352,4073,0],[4074,3390,4073,1],[4076,4074,4073,0],[4076,4073,4067,0],[4069,4076,4067,0],[3424,4074,4076,0],[4065,4076,4069,1],[3429,4076,4065,0],[3429,3424,4076,0],[4072,4066,4067,0],[4067,4073,4072,0],[3487,3687,4059,2],[4064,3487,4059,0],[4062,4064,4059,0],[4061,4062,4059,1],[4077,4075,3425,0],[4079,4077,3425,2],[4077,4079,4081,0],[4083,4077,4081,0],[4075,4077,4084,1],[4077,4085,4084,0],[3391,4075,4084,2],[3391,4084,3406,0],[4084,3404,3406,0],[4086,3404,4084,1],[4086,4078,3404,0],[4078,3400,3404,0],[4078,4082,3400,0],[4082,3402,3400,0],[3402,4082,4080,1],[3402,4080,3417,0],[4080,3426,3417,0],[3915,3957,4087,1],[4088,3915,4087,0],[4090,4092,3911,2],[4092,4093,3911,0],[3911,4093,4095,0],[3910,3911,4095,1],[3908,3910,4095,0],[3958,3908,4095,2],[3957,3958,4095,0],[4094,3957,4095,0],[4087,3957,4091,1],[4091,3957,4094,0],[3911,3916,4090,0],[3916,4089,4090,0],[3374,4096,3392,0],[3392,4096,4098,1],[3378,3392,4098,0],[3219,3217,3378,0],[4096,4099,4098,0],[3374,3375,4096,0],[3375,4099,4096,2],[3392,3378,3353,0],[3217,3353,3378,0],[3072,3219,3378,1],[3375,3377,4097,0],[4097,4099,3375,2],[3895,3894,3521,0],[3521,3659,3895,0],[3895,3659,3572,1],[3571,3572,3583,0],[3583,3572,3659,2],[4100,3959,3961,0],[3968,4100,3961,0],[3963,4100,3968,1],[4100,3963,3965,0],[3410,4101,3421,0],[4101,3410,3412,0],[3412,3420,4101,0],[3528,4102,3530,2],[3529,4102,3919,0],[3528,3919,4102,0],[4106,4108,4105,4],[4105,4108,4104,4],[4105,4110,4112,4],[4112,4106,4105,1],[4106,4112,4113,4],[4106,4113,4115,4],[4119,4108,4106,4],[4117,4119,4106,4],[4121,4113,4124,0],[4113,4112,4124,4],[4115,4126,4127,4],[4127,4128,4115,1],[4106,4115,4128,4],[4132,4128,4127,0],[4128,4134,4106,4],[4117,4106,4129,4],[4129,4106,4135,1],[4129,4135,4136,4],[4136,4137,4138,0],[4137,4136,4135,4],[4140,4106,4134,4],[4140,4135,4106,1],[4140,4134,4142,4],[4142,4145,4140,4],[4140,4148,4135,4],[4135,4148,4143,4],[4151,4135,4143,1],[4151,4137,4135,4],[4138,4155,4154,4],[4138,4158,4155,1],[4138,4154,4136,4],[4154,4161,4136,0],[4136,4174,4129,4],[4136,4163,4174,4],[4166,4163,4136,1],[4167,4166,4136,4],[4168,4167,4136,0],[4168,4136,4161,4],[4174,4172,4170,4],[4129,4174,4170,1],[4182,4178,4181,4],[4182,4175,4176,4],[4183,4175,4182,4],[4182,4176,4178,4],[4176,4179,4178,1],[4182,4181,4187,4],[4187,4181,4188,4],[4193,4191,4182,4],[4182,4196,4193,4],[4202,4182,4187,0],[4182,4202,4196,4],[4191,4183,4182,4],[4200,4203,4202,1],[4203,4196,4202,4],[4202,4187,4200,0],[4208,4188,4181,4],[4206,4181,4178,4],[4206,4205,4181,1],[4212,4209,4205,4],[4208,4181,4213,0],[4215,4208,4213,4],[4181,4205,4209,4],[4181,4314,4213,1],[4181,4209,4314,4],[4314,4217,4213,4],[4219,4213,4217,4],[4213,4221,4215,4],[4223,4221,4213,0],[4213,4219,4225,4],[4225,4228,4213,4],[4213,4228,4229,1],[4229,4228,4231,4],[4213,4229,4234,0],[4213,4234,4223,4],[4235,4237,4238,4],[4239,4241,4237,1],[4241,4238,4237,4],[4243,4238,4241,0],[4238,4246,4248,4],[4238,4250,4246,4],[4238,4243,4250,1],[4251,4250,4243,4],[4253,4246,4250,4],[4258,4235,4261,4],[4261,4235,4238,4],[4248,4262,4238,1],[4248,4263,4262,4],[4263,4265,4262,4],[4261,4238,4262,1],[4266,4255,4258,4],[4261,4266,4258,0],[4278,4261,4262,4],[4269,4268,4270,4],[4271,4268,4262,1],[4273,4271,4262,4],[4271,4274,4268,0],[4262,4268,4276,4],[4261,4278,4266,4],[4280,4262,4276,1],[4282,4276,4277,4],[4282,4284,4276,4],[4276,4284,4280,4],[4278,4262,4280,4],[4287,4280,4284,1],[4269,4276,4268,4],[4269,4289,4276,4],[4291,4292,4269,4],[4291,4269,4270,4],[4297,4277,4276,0],[4289,4297,4276,4],[4299,4268,4274,4],[4299,4300,4268,1],[4302,4268,4300,4],[4268,4302,4305,0],[4306,4268,4305,4],[4270,4268,4306,4],[4308,4314,4310,1],[4217,4314,4315,4],[4308,4312,4315,0],[4314,4308,4315,4],[4279,4286,4285,4],[4318,4319,4285,1],[4322,4296,4290,4],[4296,4322,4318,4],[4285,4319,4279,4],[4320,4319,4318,4],[4320,4318,4322,1],[4256,4267,4257,4],[4267,4279,4319,4],[4264,4319,4320,1],[4257,4267,4260,4],[4260,4259,4257,0],[4267,4236,4260,4],[4319,4236,4267,4],[4249,4247,4319,1],[4264,4249,4319,4],[4319,4247,4321,0],[4321,4247,4254,4],[4321,4252,4244,4],[4244,4319,4321,1],[4319,4242,4236,4],[4319,4244,4242,4],[4240,4242,4245,4],[4242,4244,4245,4],[4295,4307,4322,1],[4290,4295,4322,4],[4290,4294,4295,4],[4290,4293,4294,4],[4298,4296,4318,4],[4318,4283,4281,0],[4285,4283,4318,4],[4286,4288,4285,4],[4265,4273,4262,1],[4265,4324,4273,4],[4326,4328,4329,0],[4330,4326,4329,4],[4332,4333,4329,4],[4330,4329,4335,1],[4335,4329,4333,4],[4338,4337,4332,0],[4338,4332,4329,4],[4343,4345,4328,4],[4343,4328,4342,1],[4329,4328,4345,4],[4329,4345,4346,4],[4338,4329,4346,4],[4345,4348,4346,4],[4348,4345,4351,0],[4352,4345,4373,4],[4356,4351,4345,4],[4345,4358,4359,1],[4356,4345,4360,4],[4359,4360,4345,0],[4361,4345,4352,4],[4345,4361,4358,4],[4322,4272,4320,1],[4322,4275,4272,4],[4301,4275,4322,0],[4303,4301,4322,4],[4304,4303,4322,4],[4304,4322,4307,1],[4320,4272,4323,4],[4272,4325,4323,4],[4343,4363,4345,4],[4363,4347,4345,4],[4363,4367,4347,1],[4347,4369,4345,4],[4371,4345,4369,4],[4373,4371,4372,1],[4373,4345,4371,4],[4376,4362,4353,0],[4357,4362,4376,4],[4354,4376,4353,4],[4379,4376,4365,1],[4374,4376,4354,4],[4370,4376,4374,0],[4376,4366,4365,4],[4376,4370,4366,4],[4344,4379,4365,1],[4366,4368,4365,4],[4368,4364,4365,4],[4376,4379,4355,4],[4376,4355,4357,4],[4379,4349,4377,1],[4355,4379,4377,4],[4350,4340,4339,4],[4340,4350,4379,4],[4349,4379,4350,4],[4336,4340,4379,0],[4336,4379,4334,4],[4379,4331,4334,4],[4327,4331,4379,1],[4379,4341,4327,4],[4344,4341,4379,0],[4385,4380,4384,4],[4380,4382,4389,4],[4384,4380,4389,1],[4390,4384,4389,4],[4394,4389,4395,0],[4397,4399,4395,4],[4399,4400,4395,4],[4405,4395,4400,1],[4403,4405,4400,4],[4395,4405,4394,4],[4406,4407,4412,4],[4408,4407,4406,4],[4407,4427,4409,1],[4395,4407,4409,4],[4397,4395,4411,4],[4395,4409,4411,1],[4389,4407,4395,4],[4407,4413,4412,0],[4415,4413,4407,4],[4407,4417,4415,4],[4417,4407,4389,1],[4382,4417,4389,4],[4413,4415,4419,0],[4425,4422,4424,4],[4428,4408,4406,4],[4424,4427,4407,1],[4408,4424,4407,4],[4424,4422,4427,4],[4432,4408,4428,4],[4428,4433,4432,4],[4428,4436,4433,1],[4436,4439,4433,4],[4443,4441,4406,4],[4406,4444,4443,4],[4412,4444,4406,4],[4406,4436,4428,0],[4441,4447,4406,4],[4406,4447,4448,4],[4436,4406,4448,1],[4451,4436,4448,4],[4378,4348,4351,0],[4409,4427,4453,4],[4455,4409,4453,4],[4455,4457,4409,1],[4459,4411,4409,4],[4459,4409,4460,0],[4463,4460,4465,4],[4409,4465,4460,4],[4457,4465,4409,1],[4386,4383,4388,4],[4383,4381,4388,4],[4416,4383,4392,4],[4392,4383,4391,4],[4392,4393,4468,0],[4398,4396,4468,4],[4401,4398,4468,4],[4402,4401,4468,1],[4404,4402,4468,4],[4404,4468,4393,0],[4470,4469,4471,4],[4469,4468,4471,4],[4468,4396,4410,1],[4471,4468,4410,4],[4392,4468,4469,0],[4470,4471,4452,4],[4470,4452,4430,4],[4471,4454,4452,1],[4456,4454,4471,4],[4470,4429,4469,4],[4469,4429,4472,4],[4423,4429,4470,4],[4472,4429,4431,1],[4472,4431,4434,4],[4472,4434,4435,4],[4472,4435,4437,1],[4469,4472,4473,4],[4438,4469,4473,0],[4445,4438,4473,4],[4473,4440,4445,4],[4440,4442,4445,1],[4469,4438,4418,4],[4414,4469,4418,0],[4414,4416,4469,4],[4392,4469,4416,4],[4418,4420,4414,1],[4423,4470,4426,4],[4421,4470,4430,4],[4421,4426,4470,4],[4473,4437,4450,4],[4437,4473,4472,1],[4450,4449,4446,4],[4473,4450,4446,4],[4446,4440,4473,4],[4471,4410,4458,4],[4471,4458,4461,0],[4464,4461,4462,4],[4471,4461,4464,4],[4464,4456,4471,1],[4474,4476,4478,4],[4483,4476,4474,0],[4483,4474,4484,4],[4485,4483,4484,4],[4491,4488,4484,1],[4491,4484,4493,4],[4474,4493,4484,0],[4480,4493,4474,4],[4484,4494,4485,4],[4480,4474,4500,1],[4500,4474,4502,4],[4502,4503,4497,4],[4474,4503,4502,4],[4503,4504,4497,4],[4504,4498,4497,1],[4507,4504,4503,4],[4508,4503,4474,4],[4508,4474,4478,1],[4512,4508,4478,4],[4574,4503,4508,0],[4513,4503,4514,4],[4507,4503,4515,4],[4513,4515,4503,1],[4521,4517,4520,4],[4520,4510,4521,0],[4521,4510,4507,4],[4507,4515,4521,4],[4515,4524,4526,1],[4528,4524,4515,4],[4515,4530,4521,4],[4530,4531,4521,4],[4521,4531,4517,4],[4531,4533,4517,1],[4530,4515,4526,4],[4535,4530,4526,4],[4513,4528,4515,4],[4528,4513,4536,4],[4538,4528,4536,0],[4514,4540,4536,4],[4513,4514,4536,4],[4527,4541,4542,1],[4539,4522,4541,4],[4541,4527,4543,0],[4541,4543,4539,4],[4527,4537,4543,4],[4522,4544,4541,1],[4542,4541,4544,4],[4544,4545,4542,0],[4545,4509,4519,4],[4545,4519,4546,4],[4545,4546,4532,1],[4519,4518,4546,4],[4544,4509,4545,4],[4547,4506,4544,4],[4506,4509,4544,4],[4505,4547,4548,0],[4505,4506,4547,4],[4499,4547,4496,4],[7212,4547,4499,1],[4548,4547,7212,4],[4547,4501,4496,0],[4547,4550,4501,4],[4547,4544,4550,4],[4544,4551,4550,1],[4544,4552,4551,4],[4550,4479,4501,0],[4551,4511,4477,4],[4550,4551,4477,4],[4481,4479,4550,1],[4550,4475,4482,4],[4477,4475,4550,4],[4487,4490,4489,4],[4492,4489,4490,4],[4550,4489,4492,1],[4492,4481,4550,4],[4550,4482,4489,4],[4489,4482,4486,1],[4495,4489,4486,4],[4542,4529,4534,0],[4529,4542,4545,4],[4542,4534,4523,4],[4534,4525,4523,1],[4523,4527,4542,4],[4545,4532,4529,0],[4544,4522,4553,4],[4553,4555,4557,4],[4557,4544,4553,1],[4557,4559,4544,4],[4564,4562,4561,4],[4566,4564,4552,4],[4559,4566,4552,4],[4544,4559,4552,1],[4572,4564,4561,4],[4571,4572,4561,4],[4564,4572,4552,4],[4552,4572,4578,4],[4552,4578,4580,0],[4552,4575,4551,4],[4582,4511,4551,4],[4584,4582,4551,1],[4586,4584,4551,4],[4588,4586,4551,0],[4590,4588,4551,4],[4590,4551,4575,4],[4597,4640,4598,1],[4640,4600,4598,4],[4598,4600,4594,0],[4600,4601,4594,4],[4601,4592,4594,4],[4604,4601,4600,1],[4605,4600,4640,4],[4609,4605,4611,4],[4605,4640,4611,4],[4661,4600,4605,4],[4600,4607,4604,1],[4612,4600,4613,4],[4612,4614,4600,4],[4607,4600,4614,1],[4617,4607,4619,4],[4619,4615,4617,0],[4607,4614,4619,4],[4614,4621,4623,4],[4625,4621,4614,1],[4614,4627,4619,4],[4619,4627,4615,0],[4627,4629,4615,4],[4627,4614,4623,4],[4631,4627,4623,1],[4612,4625,4614,4],[4625,4612,4632,4],[4634,4625,4632,4],[4613,4636,4612,4],[4612,4636,4632,1],[4639,4640,4638,4],[4638,4640,4642,4],[4644,4642,4640,4],[4597,4644,4640,4],[4646,4611,4640,0],[4639,4646,4640,4],[4570,4563,4573,4],[4565,4567,4574,1],[4563,4565,4574,4],[4573,4563,4574,0],[4577,4573,4574,4],[4574,4581,4577,4],[4581,4579,4577,1],[4576,4574,4508,4],[4512,4583,4508,0],[4583,4587,4508,4],[4583,4585,4587,4],[4591,4508,4587,1],[4589,4591,4587,4],[4508,4591,4576,4],[4651,4652,4605,4],[4658,4605,4652,4],[4656,4658,4652,0],[4658,4659,4605,4],[4659,4661,4605,4],[4609,4651,4605,1],[4667,4665,4661,4],[4668,4667,4661,0],[4670,4668,4661,4],[4671,4670,4661,4],[4661,4663,4671,1],[4673,4668,4670,4],[4554,4516,4514,0],[4503,4554,4514,4],[4558,4554,4503,4],[4554,4558,4556,1],[4503,4560,4558,4],[4560,4503,4574,4],[4567,4560,4574,4],[4600,4677,4613,4],[4677,4683,4680,1],[4683,4677,4600,4],[4600,4685,4683,4],[4685,4600,4661,1],[4665,4685,4661,4],[4601,4686,4592,0],[4687,4592,4686,4],[4687,4689,4592,4],[4593,4692,4595,1],[4602,4603,4692,4],[4691,4606,4618,0],[4691,4618,4616,4],[4691,4616,4628,4],[4691,4628,4626,1],[4606,4691,4693,4],[4695,4606,4693,4],[4603,4606,4695,4],[4692,4603,4695,4],[4692,4599,4595,1],[4692,4694,4599,4],[4692,4695,4694,4],[4695,4696,4694,4],[4693,4697,4695,4],[4695,4697,4678,0],[4682,4684,4695,4],[4682,4695,4679,4],[4695,4678,4679,1],[4695,4699,4696,4],[4626,4693,4691,0],[4693,4626,4630,4],[4624,4697,4693,4],[4693,4630,4620,1],[4630,4622,4620,4],[4620,4624,4693,0],[4635,4678,4697,4],[4697,4624,4698,4],[4697,4698,4635,1],[4624,4633,4698,4],[4690,4692,4593,4],[4602,4692,4690,4],[4688,4690,4593,4],[4650,4608,4696,1],[4654,4650,4696,4],[4653,4650,4654,4],[4696,4657,4654,1],[4657,4655,4654,4],[4696,4608,4610,0],[4694,4696,4610,4],[4694,4596,4599,4],[4643,4596,4694,1],[4637,4641,4647,4],[4694,4647,4641,0],[4641,4643,4694,4],[4694,4610,4645,4],[4694,4645,4647,1],[4669,4666,4674,4],[4666,4676,4674,4],[4699,4669,4672,4],[4666,4669,4699,4],[4664,4666,4699,1],[4695,4684,4699,4],[4684,4664,4699,4],[4699,4660,4696,4],[4699,4662,4660,4],[4699,4672,4662,0],[4660,4657,4696,4],[4679,4681,4682,4],[4700,4708,4705,1],[4704,4700,4703,4],[4708,4700,4704,0],[4704,4710,4708,4],[4710,4704,4711,4],[4712,4710,4711,1],[4711,4704,4713,4],[4714,4711,4713,0],[4713,4704,4718,4],[4719,4714,4713,4],[4717,4720,4704,1],[4767,4704,4720,4],[4704,4767,4722,4],[4724,4704,4722,4],[4718,4704,4724,4],[4713,4718,4727,0],[4728,4713,4727,4],[4767,4766,4722,4],[4732,4720,4717,1],[4717,4733,4732,4],[4717,4736,4733,0],[4717,4704,4737,4],[4738,4737,4704,4],[4704,4703,4738,1],[4738,4741,4737,4],[4741,4738,4742,0],[4744,4741,4742,4],[4738,4703,4742,4],[4737,4736,4717,1],[4741,4747,4737,4],[4737,4747,4748,4],[4736,4737,4748,4],[4751,4718,4756,4],[4756,4718,4758,1],[4760,4758,4718,4],[4764,4760,4718,4],[4763,4727,4718,1],[4751,4763,4718,4],[4764,4718,4724,0],[4770,4766,4767,4],[4769,4766,4770,4],[4781,4772,4711,1],[4711,4772,4773,4],[4774,4773,4772,0],[4778,4712,4711,4],[4773,4778,4711,4],[4711,4780,4781,1],[4719,4713,4784,4],[4786,4719,4784,4],[4789,4784,4713,4],[4728,4789,4713,4],[4771,4775,4776,1],[4709,4771,4779,4],[4779,4771,4782,4],[4779,4715,4790,4],[4788,4783,4790,4],[4787,4788,4790,0],[4790,4716,4787,4],[4716,4785,4787,4],[4715,4716,4790,1],[4740,4791,4792,4],[4745,4702,4791,0],[4791,4793,4745,4],[4791,4740,4793,4],[4740,4743,4793,1],[4794,4731,4734,4],[4794,4734,4735,0],[4795,4794,4792,4],[4792,4791,4795,4],[4702,4795,4791,1],[4794,4730,4731,4],[4795,4730,4794,4],[4796,4730,4795,4],[4765,4730,4796,4],[4729,4796,4721,1],[4768,4796,4729,4],[4765,4796,4768,4],[4734,4739,4735,1],[4792,4735,4749,4],[4735,4792,4794,0],[4792,4749,4746,4],[4746,4740,4792,4],[4755,4757,4754,1],[4754,4757,4797,4],[4757,4759,4797,0],[4726,4761,4797,4],[4797,4761,4762,4],[4797,4762,4754,1],[4762,4750,4754,4],[4759,4725,4797,4],[4783,4726,4790,4],[4797,4790,4726,4],[4723,4797,4725,1],[4796,4723,4721,4],[4796,4797,4723,4],[4796,4795,4797,4],[4795,4790,4797,4],[4795,4779,4790,0],[4795,4702,4701,4],[4707,4795,4701,4],[4707,4709,4795,1],[4795,4709,4779,4],[4701,4706,4707,0],[4753,4754,4750,4],[4800,4802,4798,4],[4800,4798,4804,1],[4798,4805,4804,4],[4804,4805,4807,0],[4805,4808,4807,4],[4808,4809,4807,4],[4813,4798,4815,1],[4817,4815,4798,4],[4817,4798,4818,4],[4819,4817,4818,4],[4821,4813,4815,4],[4818,4825,4823,0],[4798,4825,4818,4],[4802,4825,4798,4],[4818,4827,4819,1],[4830,4832,4833,4],[4832,4813,4833,0],[4836,4833,4813,4],[4838,4813,4832,4],[4838,4839,4813,1],[4812,4808,4805,4],[4813,4805,4798,0],[4821,4836,4813,4],[4839,4805,4813,4],[4842,4805,4843,1],[4842,4844,4805,4],[4812,4805,4844,4],[4847,4841,4849,4],[4849,4845,4847,4],[4849,4841,4812,1],[4812,4844,4849,4],[4844,4852,4854,4],[4856,4852,4844,1],[4844,4858,4849,4],[4849,4858,4845,0],[4858,4844,4854,4],[4842,4856,4844,4],[4856,4842,4861,1],[4863,4856,4861,4],[4843,4865,4842,0],[4842,4865,4861,4],[4867,4807,4809,4],[4809,4870,4867,1],[4871,4870,4809,4],[4839,4874,4875,4],[4877,4875,4874,4],[4883,4885,4839,4],[4875,4883,4839,1],[4839,4887,4888,4],[4888,4874,4839,4],[4805,4890,4843,4],[4892,4890,4805,4],[4805,4894,4892,0],[4894,4805,4839,4],[4885,4894,4839,4],[4890,4892,4896,1],[4886,4837,4898,4],[4835,4820,4898,0],[4884,4876,4886,4],[4876,4873,4886,4],[4886,4873,4889,1],[4876,4878,4882,4],[4873,4876,4882,0],[4879,4873,4882,4],[4899,4850,4895,4],[4891,4899,4895,1],[4891,4893,4899,4],[4899,4886,4898,4],[4899,4893,4886,4],[4893,4884,4886,4],[4895,4897,4891,1],[4806,4811,4899,4],[4811,4840,4899,4],[4899,4840,4900,1],[4900,4846,4859,4],[4900,4848,4846,0],[4900,4840,4848,4],[4899,4900,4851,4],[4851,4901,4899,1],[4850,4899,4901,4],[4855,4901,4851,0],[4864,4850,4901,4],[4901,4855,4866,4],[4901,4866,4864,1],[4855,4862,4866,4],[4857,4851,4900,4],[4900,4859,4857,4],[4851,4857,4853,4],[4857,4860,4853,1],[4902,4799,4803,4],[4899,4898,4902,4],[4806,4902,4803,4],[4806,4899,4902,4],[4810,4811,4806,0],[4898,4820,4814,4],[4902,4898,4814,4],[4801,4799,4902,1],[4902,4814,4816,4],[4902,4816,4826,0],[4824,4826,4822,4],[4902,4826,4824,4],[4824,4801,4902,1],[4872,4806,4868,4],[4810,4806,4872,0],[4869,4872,4868,4],[4908,4907,4904,4],[4909,4912,4904,1],[4904,4912,4908,4],[4960,4919,4917,4],[4960,4904,4919,4],[4921,4919,4904,4],[4907,4921,4904,0],[4939,4904,4960,4],[4939,4960,4937,4],[4937,4960,4924,1],[4924,4960,4926,4],[4960,4915,4926,0],[4915,4931,4926,4],[4931,4915,4932,4],[4934,4936,4937,1],[4934,4937,4924,4],[4904,4939,4906,0],[4939,4937,4941,4],[4941,4937,4943,4],[4947,4943,4936,1],[4937,4936,4943,4],[4943,4945,4949,4],[4950,4908,4912,4],[4955,4957,4939,4],[4939,4957,4906,1],[4959,4955,4939,4],[4959,4953,4955,4],[4963,4962,4960,1],[4960,4964,4963,4],[4968,4964,4960,0],[4968,4960,4970,4],[4974,4971,4973,4],[4974,4979,4971,1],[4917,4970,4960,4],[4915,4960,4914,0],[4914,4960,4974,4],[4973,4914,4974,4],[4970,4917,4977,1],[4960,4979,4974,4],[4979,4960,4980,4],[4962,4983,4960,4],[4960,4983,4980,4],[4922,4913,4925,1],[4922,4925,4930,4],[4930,4925,4927,4],[4925,4984,4923,4],[4984,4933,4923,4],[4935,4933,4984,0],[4954,4952,4984,4],[4952,4958,4984,4],[4958,4938,4984,1],[4984,4938,4940,4],[4925,4985,4984,0],[4984,4985,4903,4],[4956,4984,4905,4],[4984,4956,4954,1],[4903,4905,4984,4],[4916,4918,4985,0],[4903,4985,4918,4],[4918,4920,4903,4],[4920,4911,4903,1],[4903,4911,4910,4],[4986,4972,4975,4],[4986,4975,4978,4],[4967,4986,4961,4],[4985,4986,4967,1],[4916,4985,4969,4],[4925,4913,4985,4],[4985,4913,4986,1],[4969,4976,4916,4],[4986,4913,4972,0],[4961,4966,4967,4],[4965,4966,4961,4],[4985,4967,4969,1],[4982,4961,4986,4],[4986,4981,4982,0],[4986,4978,4981,4],[4991,4994,4989,4],[5001,4998,5000,1],[5001,5003,4998,4],[4997,4991,5005,4],[5005,4991,4989,4],[5006,5005,4989,4],[5007,5005,5006,1],[5000,4997,5001,4],[5010,5012,5007,4],[5007,5008,5005,4],[5008,5007,5014,4],[5014,5007,5062,0],[5012,5062,5007,4],[4997,5005,5001,4],[5005,5050,5017,1],[5003,5001,5019,4],[5001,5022,5019,0],[5024,5022,5001,4],[5005,5024,5001,4],[5024,5005,5025,1],[5027,5024,5025,4],[5005,5017,5025,0],[4946,4935,4942,4],[4935,4984,4942,4],[4940,4942,4984,1],[4944,4942,4948,4],[5010,5007,5032,4],[5034,5032,5007,4],[5007,5030,5036,4],[5038,5007,5006,0],[5038,5030,5007,4],[5040,5034,5007,4],[5040,5007,5036,1],[5048,5045,5047,4],[5052,5050,5005,0],[5005,5008,5054,4],[5005,5054,5052,4],[5054,5008,5047,1],[5045,5054,5047,4],[5050,5052,5056,0],[4993,4995,4988,4],[4988,4995,4992,4],[4996,4999,5004,1],[4996,5059,4995,4],[5059,4996,5004,4],[5004,4999,5002,4],[5059,5004,5021,4],[5021,5004,5020,1],[5023,5059,5021,4],[5028,5018,5059,4],[5059,5023,5028,1],[5023,5026,5028,4],[5058,5059,5055,0],[5059,5018,5055,4],[5059,4992,4995,4],[5058,4992,5059,1],[5029,5037,5060,4],[5060,5037,4992,0],[5058,5060,4992,4],[5060,5031,5033,4],[5060,5035,5029,1],[5060,5039,5035,4],[5033,5039,5060,4],[5016,5043,5049,4],[5053,5043,5016,4],[5058,5053,5016,1],[5051,5058,5055,4],[5051,5053,5058,4],[5058,5013,5015,4],[5015,5063,5061,4],[5009,5058,5015,0],[5060,5058,5031,4],[5058,5009,5031,4],[5011,5009,5015,1],[5061,5011,5015,4],[5055,5057,5051,0],[5066,5067,5068,4],[5069,5067,5066,4],[5068,5067,5073,1],[5074,5068,5073,4],[5076,5074,5073,0],[5077,5074,5076,4],[5079,5068,5074,4],[5106,5074,5077,1],[5081,5077,5076,4],[5082,5074,5083,4],[5079,5074,5082,4],[5087,5084,5086,4],[5086,5079,5087,1],[5079,5082,5087,4],[5082,5090,5092,4],[5094,5090,5082,1],[5082,5096,5087,4],[5087,5096,5084,0],[5096,5082,5092,4],[5094,5082,5098,4],[5100,5094,5098,1],[5082,5083,5098,4],[5064,5014,5062,0],[5102,5074,5106,4],[5103,5102,5106,4],[5107,5103,5106,1],[5107,5106,5108,4],[5110,5108,5106,4],[5110,5112,5108,4],[5115,5110,5106,4],[5081,5117,5077,1],[5106,5077,5119,4],[5115,5106,5119,4],[5120,5117,5122,4],[5077,5117,5120,4],[5124,5119,5077,0],[5120,5124,5077,4],[5131,5129,5130,4],[5129,5140,5102,1],[5134,5129,5102,4],[5074,5136,5083,0],[5138,5136,5074,4],[5074,5140,5138,4],[5140,5074,5102,1],[5136,5138,5142,4],[5133,5128,5135,0],[5139,5128,5133,4],[5133,5104,5144,4],[5104,5105,5144,1],[5145,5144,5118,4],[5144,5114,5118,4],[5105,5113,5144,4],[5113,5111,5144,4],[5111,5109,5144,0],[5109,5114,5144,4],[5145,5080,5075,4],[5116,5080,5145,1],[5145,5118,5123,4],[5146,5137,5139,0],[5139,5133,5146,4],[5072,5146,5145,4],[5133,5144,5146,1],[5146,5144,5145,4],[5137,5146,5141,0],[5146,5088,5141,4],[5101,5088,5146,4],[5146,5093,5101,1],[5093,5099,5101,4],[5093,5146,5147,4],[5089,5093,5147,4],[5147,5091,5089,4],[5147,5095,5091,1],[5147,5085,5097,4],[5147,5097,5095,4],[5146,5078,5147,1],[5072,5078,5146,4],[5072,5145,5075,0],[5078,5085,5147,4],[5065,5078,5072,4],[5065,5072,5070,1],[5070,5072,5071,4],[5141,5143,5137,0],[5148,5159,5150,4],[5150,5159,5154,4],[5156,5154,5159,1],[5158,5173,5159,4],[5162,5156,5159,4],[5148,5158,5159,4],[5162,5159,5163,4],[5169,5171,5167,1],[5171,5159,5173,4],[5165,5167,5171,4],[5173,5165,5171,4],[5176,5189,5171,4],[5171,5189,5159,0],[5174,5176,5171,4],[5189,5180,5178,4],[5180,5189,5176,1],[5182,5180,5176,4],[5183,5182,5176,0],[5145,5125,5116,4],[5145,5123,5125,4],[5116,5125,5121,1],[5222,5189,5188,4],[5190,5188,5189,0],[5189,5222,5192,4],[5222,5193,5192,4],[5163,5189,5192,1],[5159,5189,5163,4],[5190,5195,5197,4],[5190,5199,5195,4],[5190,5189,5200,4],[5189,5201,5200,1],[5189,5203,5201,4],[5178,5203,5189,4],[5203,5178,5206,1],[5200,5201,5209,4],[5211,5213,5209,0],[5213,5200,5209,4],[5213,5215,5200,4],[5200,5215,5216,1],[5200,5199,5190,4],[5199,5200,5216,0],[5219,5193,5220,4],[5220,5193,5222,4],[5197,5188,5190,1],[5218,5221,5194,4],[5225,5204,5224,4],[5194,5221,5225,4],[5194,5225,5191,4],[5225,5224,5191,1],[5191,5224,5161,4],[5204,5225,5205,4],[5221,5223,5225,4],[5225,5223,5196,4],[5225,5196,5202,0],[5225,5202,5198,4],[5205,5225,5226,4],[5208,5205,5226,1],[5226,5212,5208,4],[5212,5210,5208,0],[5177,5224,5204,4],[5185,5224,5179,4],[5177,5179,5224,1],[5204,5207,5177,4],[5224,5185,5175,0],[5175,5170,5224,4],[5166,5164,5224,4],[5168,5166,5224,1],[5170,5168,5224,4],[5172,5157,5224,4],[5157,5227,5224,4],[5164,5172,5224,4],[5224,5227,5161,0],[5227,5155,5161,4],[5153,5227,5149,4],[5227,5153,5155,1],[5227,5157,5160,4],[5149,5227,5160,0],[5179,5181,5185,4],[5185,5181,5187,4],[5185,5184,5175,1],[5226,5198,5217,4],[5198,5226,5225,0],[5226,5217,5214,4],[5214,5212,5226,4],[5228,5229,5230,1],[5238,5239,5229,4],[5240,5233,5232,4],[5233,5240,5230,4],[5232,5233,5242,4],[5232,5242,5244,1],[5244,5242,5246,4],[5249,5248,5242,4],[5233,5249,5242,1],[5251,5246,5242,4],[5242,5253,5251,0],[5251,5253,5254,4],[5254,5257,5251,4],[5258,5260,5253,1],[5253,5242,5258,4],[5242,5248,5258,0],[5239,5263,5229,4],[5229,5263,5233,4],[5233,5263,5250,1],[5230,5229,5233,4],[5263,5239,5270,4],[5263,5265,5250,4],[5266,5263,5270,4],[5266,5270,5268,1],[5263,5274,5265,4],[5266,5276,5263,4],[5263,5276,5277,4],[5277,5280,5263,4],[5280,5274,5263,0],[5281,5247,5282,4],[5262,5261,5247,4],[5259,5262,5247,1],[5247,5252,5259,4],[5247,5284,5252,0],[5247,5281,5284,4],[5272,5236,5281,4],[5285,5281,5236,1],[5236,5272,5286,4],[5235,5234,5236,0],[5285,5236,5234,4],[5241,5285,5234,4],[5285,5241,5231,1],[5237,5236,5286,4],[5271,5286,5272,4],[5264,5273,5272,4],[5272,5273,5279,4],[5275,5272,5279,1],[5275,5279,5278,4],[5267,5269,5271,4],[5271,5272,5267,1],[5283,5249,5233,4],[5250,5283,5233,0],[5288,5283,5250,4],[5289,5288,5250,4],[5264,5272,5281,1],[5290,5264,5281,4],[5282,5287,5281,0],[5287,5290,5281,4],[5284,5243,5245,4],[5285,5284,5281,1],[5284,5285,5243,4],[5285,5231,5243,4],[5245,5256,5284,4],[5284,5255,5252,4],[5255,5284,5256,1],[5294,5293,5292,4],[5293,5356,5292,4],[5292,5298,5299,4],[5304,5292,5302,4],[5301,5302,5305,0],[5302,5303,5306,4],[5304,5302,5306,4],[5298,5292,5304,1],[5304,5308,5298,4],[5310,5311,5304,0],[5362,5315,5316,4],[5320,5303,5302,4],[5303,5316,5315,1],[5302,5321,5320,4],[5302,5324,5321,0],[5324,5326,5321,4],[5301,5324,5302,4],[5324,5301,5327,1],[5301,5330,5327,4],[5332,5330,5301,4],[5332,5301,5333,4],[5335,5332,5333,4],[5301,5305,5333,0],[5339,5337,5306,4],[5341,5339,5306,4],[5304,5306,5310,1],[5343,5310,5306,4],[5345,5343,5306,0],[5337,5345,5306,4],[5306,5303,5315,4],[5347,5306,5315,1],[5347,5341,5306,4],[5302,5348,5305,0],[5348,5302,5351,4],[5354,5351,5302,4],[5302,5292,5356,1],[5302,5356,5354,4],[5307,5357,5297,4],[5357,5291,5297,4],[5358,5359,5357,4],[5359,5358,5314,1],[5358,5346,5314,4],[5357,5359,5291,4],[5319,5359,5318,1],[5359,5360,5349,4],[5360,5359,5319,0],[5319,5322,5323,4],[5322,5325,5323,4],[5360,5331,5336,1],[5360,5336,5349,4],[5331,5334,5336,0],[5360,5328,5329,4],[5329,5331,5360,4],[5323,5360,5319,1],[5360,5323,5328,4],[5291,5295,5296,4],[5355,5295,5291,4],[5291,5300,5297,4],[5359,5349,5350,1],[5353,5359,5350,4],[5353,5355,5359,4],[5291,5359,5355,4],[5350,5352,5353,4],[5318,5359,5314,0],[5313,5317,5318,4],[5313,5318,5314,4],[5317,5313,5361,1],[5365,5366,5368,4],[5366,5371,5368,0],[5378,5377,5376,4],[5383,5376,5381,4],[5381,5376,5377,1],[5380,5445,5381,4],[5377,5380,5381,0],[5386,5381,5387,4],[5381,5388,5387,4],[5387,5388,5390,1],[5393,5395,5387,4],[5395,5397,5387,4],[5397,5399,5387,4],[5457,5388,5400,4],[5388,5457,5402,1],[5390,5388,5404,4],[5404,5388,5402,4],[5393,5387,5390,1],[5406,5390,5404,4],[5457,5455,5402,0],[5408,5393,5390,4],[5408,5390,5410,4],[5390,5412,5410,1],[5365,5412,5390,4],[5365,5390,5366,0],[5390,5414,5366,4],[5414,5370,5366,4],[5415,5414,5390,1],[5415,5390,5406,4],[5417,5400,5388,4],[5388,5418,5417,4],[5388,5420,5418,4],[5388,5389,5422,1],[5424,5422,5425,4],[5427,5424,5425,4],[5422,5389,5425,4],[5422,5420,5388,4],[5424,5430,5422,0],[5422,5430,5431,4],[5420,5422,5431,4],[5433,5420,5431,1],[5362,5316,5363,4],[5388,5437,5389,0],[5443,5437,5388,4],[5437,5443,5440,4],[5388,5445,5443,1],[5445,5388,5381,4],[5399,5446,5387,0],[5399,5448,5446,4],[5311,5450,5304,4],[5308,5304,5450,1],[5451,5309,5357,4],[5307,5451,5357,4],[5309,5312,5357,4],[5358,5357,5312,4],[5312,5342,5358,0],[5340,5346,5358,4],[5358,5342,5344,4],[5434,5358,5344,1],[5340,5358,5434,4],[5338,5340,5434,0],[5455,5454,5402,4],[5460,5439,5438,4],[5460,5428,5439,1],[5460,5423,5428,4],[5423,5426,5428,0],[5423,5460,5429,4],[5460,5421,5429,4],[5438,5441,5442,1],[5442,5461,5438,4],[5461,5460,5438,4],[5460,5461,5401,4],[5401,5458,5460,4],[5460,5458,5421,1],[5442,5444,5461,4],[5421,5416,5419,4],[5421,5458,5416,1],[5456,5458,5401,4],[5401,5461,5462,0],[5401,5462,5403,4],[5461,5444,5382,4],[5444,5375,5382,1],[5462,5405,5403,4],[5413,5405,5462,0],[5462,5461,5392,4],[5392,5407,5462,4],[5407,5409,5462,1],[5409,5411,5462,4],[5462,5411,5364,4],[5462,5364,5374,4],[5462,5374,5413,4],[5394,5392,5461,1],[5374,5364,5367,4],[5374,5369,5413,4],[5372,5374,5367,4],[5374,5372,5373,4],[5453,5456,5401,0],[5464,5466,5467,4],[5473,5469,5467,4],[5471,5464,5467,1],[5473,5467,5474,4],[5478,5476,5480,0],[5476,5467,5480,4],[5469,5480,5467,4],[5471,5467,5476,1],[5429,5421,5432,4],[5484,5485,5487,0],[5485,5489,5508,4],[5474,5467,5485,4],[5485,5467,5466,1],[5484,5490,5485,4],[5489,5493,5491,4],[5493,5489,5485,4],[5495,5493,5485,4],[5485,5497,5495,1],[5497,5485,5490,4],[5493,5495,5499,4],[5502,5497,5490,1],[5503,5502,5490,4],[5510,5509,5511,0],[5508,5489,5518,4],[5518,5489,5488,4],[5520,5518,5488,1],[5508,5509,5510,4],[5485,5508,5510,0],[5474,5485,5510,4],[5488,5523,5520,4],[5488,5526,5523,1],[5488,5489,5527,4],[5489,5530,5527,4],[5530,5489,5531,4],[5533,5530,5531,4],[5489,5491,5531,1],[5527,5526,5488,4],[5526,5527,5536,4],[5501,5505,5504,4],[5496,5505,5501,4],[5538,5496,5501,0],[5501,5483,5538,4],[5483,5486,5538,4],[5465,5590,5538,1],[5538,5486,5539,4],[5486,5540,5539,0],[5539,5543,5538,4],[5543,5545,5538,4],[5545,5465,5538,1],[5521,5538,5522,4],[5538,5590,5472,0],[5522,5538,5472,4],[5521,5517,5547,4],[5547,5517,5519,1],[5512,5517,5521,4],[5512,5521,5513,4],[5515,5513,5521,4],[5519,5524,5525,4],[5547,5538,5521,0],[5547,5498,5538,4],[5498,5547,5492,4],[5525,5547,5519,1],[5547,5534,5492,4],[5547,5529,5534,0],[5529,5532,5534,4],[5547,5525,5537,4],[5535,5529,5547,1],[5547,5537,5535,4],[5487,5485,5542,0],[5541,5487,5542,4],[5544,5542,5485,4],[5546,5544,5485,1],[5466,5546,5485,4],[5494,5496,5538,4],[5498,5500,5494,4],[5494,5538,5498,4],[5549,5551,5554,1],[5556,5553,5554,4],[5556,5554,5551,4],[5558,5556,5551,1],[5556,5559,5562,4],[5559,5556,5558,0],[5524,5528,5525,4],[5567,5569,5570,4],[5570,5569,5571,1],[5573,5578,5564,4],[5571,5564,5574,0],[5571,5574,5570,4],[5554,5553,5574,4],[5574,5578,5576,1],[5578,5574,5564,4],[5576,5579,5574,4],[5579,5580,5574,4],[5583,5580,5579,4],[5587,5627,5585,1],[5627,5580,5585,4],[5584,5580,5583,4],[5580,5584,5585,4],[5477,5479,5481,4],[5479,5590,5481,0],[5590,5479,5468,4],[5465,5463,5590,4],[5590,5463,5470,1],[5590,5470,5481,4],[5468,5472,5590,0],[5475,5477,5481,4],[5564,5592,5573,4],[5593,5592,5564,1],[5595,5573,5592,4],[5598,5601,5603,0],[5605,5601,5598,4],[5609,5607,5580,4],[5605,5580,5607,1],[5574,5605,5598,4],[5611,5574,5598,4],[5554,5574,5611,4],[5612,5554,5611,4],[5613,5615,5609,1],[5617,5613,5609,4],[5617,5609,5580,4],[5574,5580,5605,1],[5617,5580,5620,4],[5622,5617,5620,0],[5580,5624,5620,4],[5627,5624,5580,4],[5602,5604,5599,1],[5628,5608,5616,4],[5606,5608,5628,0],[5604,5606,5628,4],[5599,5629,5610,4],[5629,5630,5610,1],[5616,5608,5618,4],[5608,5614,5618,4],[5628,5629,5604,4],[5599,5604,5629,4],[5628,5582,5629,1],[5582,5628,5588,4],[5563,5565,5568,4],[5629,5563,5568,4],[5629,5577,5563,4],[5575,5577,5629,0],[5575,5629,5582,4],[5582,5581,5575,4],[5619,5628,5616,1],[5628,5626,5589,4],[5628,5589,5588,0],[5626,5586,5589,4],[5619,5621,5625,4],[5628,5619,5625,1],[5623,5626,5628,4],[5628,5625,5623,0],[5591,5572,5596,4],[5563,5591,5594,4],[5572,5591,5563,1],[5577,5572,5563,4],[5550,5548,5629,4],[5633,5552,5568,4],[5629,5568,5552,4],[5629,5552,5555,0],[5560,5629,5555,4],[5550,5629,5560,4],[5557,5550,5560,1],[5549,5554,5612,4],[5553,5634,5574,0],[5574,5634,5570,4],[5570,5637,5567,4],[5637,5639,5567,1],[5631,5604,5602,4],[5631,5602,5632,0],[5635,5633,5568,4],[5636,5635,5568,4],[5638,5636,5568,1],[5566,5638,5568,4],[5644,5642,5641,4],[5640,5647,5641,4],[5647,5640,5649,4],[5649,5652,5653,1],[5649,5640,5652,4],[5640,5641,5642,4],[5655,5656,5642,1],[5640,5675,5657,4],[5642,5675,5640,0],[5640,5657,5658,4],[5640,5658,5652,4],[5653,5652,5659,1],[5658,5661,5652,4],[5663,5659,5652,0],[5652,5665,5663,4],[5663,5665,5666,4],[5669,5671,5665,1],[5665,5652,5669,4],[5652,5661,5669,4],[5675,5677,5678,4],[5678,5681,5675,4],[5681,5683,5675,1],[5675,5685,5657,4],[5675,5683,5685,4],[5642,5656,5688,4],[5642,5688,5675,4],[5675,5688,5687,0],[5694,5692,5657,4],[5685,5694,5657,4],[5629,5548,5630,1],[5648,5696,5643,4],[5643,5674,5695,0],[5650,5645,5643,4],[5648,5643,5645,4],[5654,5643,5695,1],[5646,5648,5645,4],[5648,5697,5696,0],[5697,5651,5662,4],[5662,5668,5697,4],[5697,5648,5651,1],[5660,5697,5664,4],[5660,5664,5670,4],[5660,5696,5697,4],[5643,5696,5690,4],[5674,5643,5690,1],[5673,5672,5660,4],[5670,5673,5660,4],[5696,5660,5690,1],[5684,5674,5690,4],[5693,5684,5690,0],[5691,5693,5690,4],[5684,5682,5674,4],[5689,5695,5674,1],[5689,5674,5686,4],[5674,5682,5680,0],[5679,5676,5674,4],[5674,5680,5679,4],[5667,5664,5697,1],[5667,5697,5668,4],[5703,5699,5698,4],[5707,5706,5709,4],[5711,5735,5698,4],[5711,5699,5706,1],[5699,5711,5698,4],[5707,5711,5706,4],[5711,5707,5713,4],[5711,5715,5735,4],[5711,5713,5716,0],[5716,5718,5711,4],[5718,5720,5711,4],[5711,5720,5715,1],[5720,5722,5715,4],[5715,5724,5725,0],[5724,5727,5725,4],[5715,5722,5728,4],[5724,5715,5728,1],[5728,5730,5724,4],[5715,5725,5733,0],[5700,5698,5735,4],[5736,5698,5700,4],[5735,5739,5700,1],[5735,5715,5742,4],[5733,5744,5715,4],[5742,5715,5744,4],[5740,5737,5701,4],[5738,5701,5737,0],[5705,5710,5708,4],[5705,5745,5710,4],[5745,5704,5702,1],[5701,5745,5702,4],[5745,5701,5738,0],[5705,5704,5745,4],[5746,5747,5745,4],[5747,5723,5729,1],[5747,5748,5745,4],[5719,5748,5747,0],[5721,5719,5747,4],[5729,5731,5747,4],[5731,5721,5747,1],[5719,5717,5748,4],[5717,5712,5748,4],[5712,5745,5748,4],[5712,5714,5745,4],[5745,5714,5752,1],[5750,5710,5745,4],[5745,5752,5750,4],[5708,5753,5705,1],[5746,5745,5734,4],[5745,5738,5734,0],[5746,5734,5741,4],[5746,5741,5743,4],[5743,5732,5746,1],[5746,5732,5747,4],[5726,5723,5747,0],[5726,5747,5732,4],[5758,5756,5755,4],[5754,5761,5755,1],[5754,5788,5765,4],[5755,5756,5754,4],[5766,5754,5756,4],[5767,5766,5756,4],[5766,5767,5784,1],[5770,5766,5784,4],[5766,5770,5769,4],[5773,5767,5756,4],[5770,5784,5777,4],[5779,5769,5770,0],[5781,5779,5770,4],[5788,5785,5787,4],[5792,5790,5785,1],[5788,5792,5785,4],[5792,5788,5793,0],[5793,5795,5792,4],[5788,5798,5793,4],[5800,5798,5788,1],[5766,5800,5788,4],[5765,5788,5801,0],[5787,5801,5788,4],[5766,5788,5754,4],[5766,5769,5803,1],[5804,5800,5766,4],[5803,5804,5766,4],[5806,5757,5760,4],[5775,5774,5806,4],[5775,5806,5778,1],[5760,5757,5759,4],[5775,5778,5776,4],[5806,5774,5772,1],[5757,5806,5772,4],[5763,5759,5757,0],[5776,5783,5775,4],[5799,5807,5808,4],[5797,5799,5808,1],[5796,5797,5808,4],[5794,5796,5808,0],[5808,5791,5794,4],[5808,5807,5806,4],[5809,5808,5806,1],[5809,5806,5762,4],[5806,5760,5762,4],[5809,5762,5764,4],[5809,5764,5802,4],[5802,5786,5809,1],[5809,5786,5808,4],[5789,5791,5808,4],[5789,5808,5786,4],[5799,5805,5807,4],[5805,5768,5807,0],[5768,5806,5807,4],[5768,5771,5806,4],[5806,5771,5782,1],[5780,5778,5806,4],[5806,5782,5780,0],[5810,5816,5811,4],[5811,5812,5810,4],[5819,5810,5812,1],[5812,5820,5819,4],[5819,5820,5837,0],[5826,5820,5812,4],[5820,5826,5836,4],[5820,5822,5837,1],[5820,5824,5822,4],[5820,5836,5829,4],[5834,5824,5820,4],[5831,5834,5820,4],[5840,5838,5818,0],[5810,5819,5818,4],[5819,5844,5840,4],[5819,5840,5818,1],[5819,5848,5844,4],[5848,5819,5849,0],[5849,5851,5848,4],[5819,5842,5849,4],[5837,5853,5819,1],[5853,5842,5819,4],[5815,5813,5814,0],[5827,5830,5828,4],[5827,5855,5830,4],[5855,5827,5825,1],[5813,5855,5825,4],[5855,5813,5815,4],[5856,5847,5850,4],[5856,5857,5855,4],[5841,5857,5856,1],[5843,5841,5856,4],[5852,5843,5856,4],[5850,5852,5856,1],[5841,5854,5857,4],[5854,5821,5857,0],[5821,5855,5857,4],[5821,5823,5855,4],[5855,5823,5833,1],[5832,5830,5855,4],[5855,5833,5832,0],[5828,5835,5827,4],[5856,5855,5817,4],[5855,5815,5817,1],[5856,5817,5839,4],[5839,5845,5856,4],[5846,5847,5856,4],[5846,5856,5845,4],[5858,5864,5859,1],[5859,5860,5858,4],[5889,5858,5860,4],[5889,5868,5867,4],[5860,5868,5889,4],[5869,5868,5860,0],[5868,5869,5885,4],[5868,5871,5867,4],[5868,5873,5871,1],[5875,5869,5860,4],[5868,5885,5878,0],[5883,5873,5868,4],[5880,5883,5868,4],[5889,5886,5888,1],[5889,5888,5866,4],[5889,5892,5886,0],[5892,5889,5893,4],[5893,5895,5892,4],[5889,5898,5893,1],[5858,5889,5866,4],[5888,5900,5866,4],[5902,5898,5889,4],[5867,5902,5889,4],[5904,5861,5863,1],[5876,5904,5879,4],[5863,5861,5862,4],[5876,5879,5877,1],[5904,5876,5874,4],[5861,5904,5874,0],[5877,5884,5876,4],[5899,5905,5906,4],[5897,5899,5906,1],[5896,5897,5906,4],[5894,5896,5906,0],[5906,5891,5894,4],[5906,5905,5904,4],[5906,5904,5865,1],[5904,5863,5865,4],[5906,5865,5901,4],[5901,5887,5906,4],[5890,5891,5906,4],[5890,5906,5887,1],[5899,5903,5905,4],[5903,5870,5905,4],[5870,5904,5905,4],[5870,5872,5904,4],[5904,5872,5882,0],[5881,5879,5904,4],[5904,5882,5881,4],[5907,5913,5908,1],[5908,5909,5907,4],[5916,5907,5909,0],[5909,5917,5916,4],[5916,5917,5935,4],[5918,5917,5909,1],[5917,5918,5934,4],[5917,5920,5935,0],[5917,5922,5920,4],[5924,5918,5909,4],[5917,5934,5927,1],[5932,5922,5917,4],[5929,5932,5917,4],[5938,5936,5915,4],[5907,5916,5915,4],[5916,5938,5915,0],[5916,5942,5938,4],[5916,5946,5942,4],[5946,5916,5947,1],[5947,5949,5946,4],[5916,5940,5947,0],[5951,5940,5916,4],[5935,5951,5916,4],[5912,5910,5911,1],[5925,5928,5926,4],[5925,5953,5928,0],[5953,5925,5923,4],[5910,5953,5923,4],[5953,5910,5912,1],[5954,5945,5948,4],[5954,5955,5953,4],[5939,5955,5954,4],[5941,5939,5954,4],[5950,5941,5954,1],[5948,5950,5954,4],[5939,5952,5955,4],[5952,5919,5955,1],[5919,5953,5955,4],[5919,5921,5953,0],[5953,5921,5931,4],[5930,5928,5953,4],[5953,5931,5930,1],[5926,5933,5925,4],[5954,5953,5914,0],[5953,5912,5914,4],[5954,5914,5937,4],[5937,5943,5954,1],[5944,5945,5954,4],[5944,5954,5943,4],[5956,5958,5957,4],[5960,5985,5958,4],[5985,5957,5958,1],[5965,5967,5957,4],[5965,6021,5967,4],[5957,5985,5968,4],[5957,5968,5965,4],[5965,5968,5969,0],[5969,5971,5965,4],[5985,5972,5974,4],[5968,5985,5974,1],[5975,5968,5974,4],[5977,5968,5975,0],[5974,5980,5975,4],[5960,5982,5985,4],[5985,5982,5984,1],[5985,5986,5988,4],[5985,5988,5972,0],[5985,5990,5991,4],[5991,5986,5985,4],[5985,5984,5990,1],[5968,5977,5995,4],[5997,5968,5995,4],[6005,5968,5997,4],[5968,6005,6007,4],[5969,5968,6011,1],[5968,6009,6011,4],[6011,6015,6013,4],[6015,6011,6009,1],[6021,6018,6019,4],[6018,6021,5965,0],[5965,6023,6018,4],[5965,5971,6023,4],[5979,5976,5981,1],[6029,5979,5973,4],[6030,6029,5973,0],[5989,5987,6030,4],[5973,5989,6030,4],[5976,5979,6029,1],[6010,6029,6031,4],[5963,5966,6031,4],[6029,5963,6031,4],[5963,6029,5961,4],[5983,5961,6029,1],[6029,5993,5983,4],[5993,6033,5983,4],[6030,5993,6029,4],[5987,5992,6030,4],[6030,5992,5994,0],[5993,6030,5994,4],[6037,6034,6036,4],[6034,6039,6036,1],[6034,6041,6043,4],[6043,6046,6034,0],[6057,6051,6049,4],[6053,6051,6057,4],[6046,6053,6057,1],[6046,6057,6034,4],[6039,6034,6054,0],[6056,6057,6071,4],[6060,6058,6057,4],[6057,6049,6060,1],[6049,6047,6060,4],[6063,6057,6058,4],[6065,6066,6068,4],[6065,6070,6066,4],[6071,6070,6065,0],[6071,6057,6073,4],[6063,6073,6057,4],[6074,6071,6073,1],[6076,6078,6073,4],[6073,6063,6076,0],[6073,6079,6074,4],[6081,6079,6073,4],[6073,6083,6081,1],[6078,6083,6073,4],[6083,6078,6085,0],[6083,6085,6086,4],[6092,6089,6091,4],[6093,6089,6092,1],[6092,6094,6056,4],[6091,6095,6092,4],[6098,6102,6100,4],[6098,6103,6102,4],[6103,6093,6102,1],[6102,6093,6092,4],[6056,6102,6092,4],[6065,6105,6056,1],[6065,6056,6071,4],[6100,6102,6056,0],[6105,6100,6056,4],[6010,6008,6029,4],[5996,5978,6008,1],[5978,5976,6008,4],[6029,6008,5976,0],[5998,5996,6008,4],[6006,5998,6008,4],[5970,6012,6010,1],[6012,6014,6010,4],[6014,6016,6010,4],[6016,6017,6010,4],[6094,6108,6056,4],[6111,6094,6092,1],[6095,6112,6092,4],[6092,6112,6111,4],[6112,6113,6111,4],[6034,6057,6054,4],[6057,6056,6054,0],[6108,6115,6056,4],[6056,6115,6054,4],[5958,5956,6117,1],[6040,6120,6038,4],[6042,6035,6120,0],[6120,6035,6038,4],[6040,6119,6120,4],[6044,6042,6120,1],[6120,6119,6045,4],[6120,6045,6044,0],[6069,6067,6121,4],[6067,6072,6121,4],[6072,6119,6121,1],[6119,6052,6045,4],[6121,6119,6106,4],[6122,6052,6119,4],[6072,6122,6119,4],[6122,6072,6075,1],[6052,6122,6059,4],[6122,6064,6059,4],[6080,6122,6075,1],[6122,6080,6082,4],[6064,6122,6077,0],[6059,6061,6052,4],[6048,6052,6061,4],[6062,6048,6061,1],[6048,6050,6052,4],[5982,6032,5984,0],[6084,6077,6122,4],[6084,6122,6088,4],[6087,6084,6088,1],[6122,6082,6088,4],[6119,6040,6055,4],[6055,6116,6123,4],[6123,6116,6109,4],[6055,6123,6119,1],[6123,6109,6110,4],[6124,6123,6110,4],[6124,6110,6114,4],[6124,6114,6107,4],[6096,6124,6107,0],[6106,6119,6123,4],[6096,6097,6124,4],[6097,6090,6124,1],[6101,6125,6099,4],[6104,6099,6125,0],[6090,6104,6125,4],[6090,6125,6124,4],[6124,6125,6106,1],[6123,6124,6106,4],[6106,6125,6101,0],[6069,6121,6106,4],[6133,6126,6128,4],[6133,6129,6132,1],[6133,6134,6126,4],[6132,6135,6133,4],[6128,6129,6133,4],[6137,6134,6138,4],[6138,6134,6133,0],[6141,6135,6145,4],[6135,6143,6145,4],[6135,6141,6133,1],[6146,6138,6133,4],[6133,6141,6146,0],[6141,6148,6146,4],[6173,6157,6141,4],[6141,6155,6154,1],[6156,6155,6141,4],[6148,6159,6160,0],[6159,6148,6141,4],[6154,6159,6141,4],[6163,6147,6141,1],[6163,6141,6145,4],[6163,6167,6147,4],[6147,6169,6141,4],[6141,6169,6170,4],[6170,6171,6173,1],[6141,6170,6173,4],[6156,6141,6174,4],[6157,6175,6141,1],[6141,6175,6174,4],[6158,6153,6176,0],[6172,6168,6151,4],[6168,6179,6151,4],[6179,6152,6151,1],[6179,6168,6165,4],[6164,6179,6165,0],[6165,6166,6164,4],[6162,6158,6179,4],[6158,6162,6153,1],[6152,6179,6158,4],[6149,6162,6179,4],[6162,6149,6161,4],[6140,6139,6150,4],[6180,6150,6149,1],[6140,6150,6180,4],[6180,6149,6179,4],[6179,6164,6144,4],[6144,6180,6179,4],[6180,6136,6127,0],[6127,6140,6180,4],[6180,6130,6136,4],[6180,6131,6130,1],[6142,6131,6180,4],[6144,6142,6180,0],[6186,6181,6185,4],[6190,6186,6188,4],[6186,6190,6181,1],[6218,6190,6191,4],[6194,6196,6190,0],[6190,6197,6194,4],[6197,6190,6188,4],[6191,6190,6198,1],[6196,6198,6190,4],[6190,6200,6204,4],[6190,6206,6200,4],[6206,6208,6200,4],[6190,6211,6206,1],[6211,6190,6213,4],[6210,6216,6204,4],[6217,6213,6218,1],[6213,6190,6218,4],[6183,6181,6190,0],[6183,6190,6222,4],[6183,6222,6220,4],[6190,6216,6222,1],[6216,6190,6204,4],[6225,6223,6220,0],[6222,6225,6220,4],[6222,6216,6228,4],[6222,6229,6225,1],[6222,6228,6232,4],[6230,6222,6232,4],[6229,6222,6230,4],[6192,6199,6189,4],[6189,6199,6195,1],[6187,6235,6189,4],[6235,6212,6189,4],[6192,6189,6212,4],[6192,6212,6193,4],[6201,6212,6235,0],[6193,6212,6219,4],[6219,6212,6214,4],[6201,6207,6212,1],[6235,6215,6205,4],[6201,6235,6205,0],[6201,6209,6207,4],[6227,6215,6235,4],[6235,6233,6227,1],[6231,6233,6235,4],[6231,6235,6234,0],[6235,6226,6234,4],[6224,6226,6221,4],[6235,6221,6226,1],[6221,6235,6184,4],[6182,6235,6187,4],[6182,6184,6235,4],[6239,6236,6238,4],[6236,6241,6238,0],[6241,6236,6243,4],[6236,6244,6243,4],[6244,6245,6243,1],[6245,6244,6256,4],[6248,6245,6256,0],[6248,6246,6245,4],[6248,6253,6250,4],[6248,6254,6253,1],[6256,6254,6248,4],[6258,6244,6236,0],[6256,6244,6260,4],[6258,6261,6244,4],[6261,6263,6244,1],[6244,6263,6264,4],[6266,6256,6260,4],[6264,6268,6270,4],[6244,6264,6270,4],[6270,6274,6244,1],[6275,6260,6244,4],[6275,6244,6274,4],[6260,6277,6266,1],[6279,6277,6260,4],[6260,6281,6279,0],[6282,6281,6260,4],[6281,6282,6285,4],[6286,6282,6260,1],[6260,6275,6286,4],[6281,6285,6287,0],[6293,6290,6292,4],[6294,6290,6293,4],[6295,6296,6245,1],[6293,6295,6245,4],[6298,6311,6293,4],[6293,6292,6298,4],[6300,6294,6293,4],[6245,6300,6293,1],[6296,6301,6245,4],[6245,6301,6243,4],[6303,6300,6245,4],[6246,6303,6245,4],[6305,6294,6300,0],[6307,6305,6300,4],[6307,6300,6303,4],[6310,6295,6293,1],[6311,6313,6293,4],[6293,6313,6310,0],[6313,6315,6310,4],[6242,6320,6240,4],[6318,6237,6320,1],[6320,6237,6240,4],[6242,6319,6320,0],[6321,6318,6320,4],[6320,6319,6259,4],[6320,6259,6321,1],[6252,6255,6251,4],[6255,6257,6251,4],[6257,6319,6251,4],[6319,6262,6259,4],[6251,6319,6247,1],[6323,6262,6319,4],[6257,6323,6319,4],[6323,6257,6267,1],[6262,6323,6273,4],[6323,6276,6273,0],[6278,6323,6267,4],[6323,6278,6280,4],[6276,6323,6283,1],[6273,6272,6262,4],[6269,6262,6272,0],[6271,6269,6272,4],[6269,6265,6262,4],[6324,6297,6309,1],[6325,6324,6309,4],[6325,6309,6316,4],[6325,6316,6312,4],[6312,6316,6314,4],[6249,6302,6324,1],[6324,6302,6297,4],[6249,6324,6319,4],[6319,6242,6249,4],[6247,6319,6324,4],[6312,6299,6325,0],[6299,6291,6325,4],[6304,6326,6308,4],[6306,6308,6326,1],[6291,6306,6326,4],[6291,6326,6325,0],[6324,6325,6247,4],[6325,6326,6247,4],[6247,6326,6304,1],[6284,6283,6323,4],[6284,6323,6289,0],[6288,6284,6289,4],[6323,6280,6289,4],[6329,6327,6332,1],[6332,6334,6329,4],[6329,6335,6340,4],[6329,6336,6335,4],[6329,6338,6330,4],[6340,6338,6329,0],[6329,6334,6336,4],[6327,6329,6345,4],[6348,6350,6352,1],[6346,6352,6345,4],[6346,6348,6352,0],[6327,6345,6353,4],[6350,6356,6352,4],[6352,6356,6355,1],[6345,6352,6357,4],[6355,6358,6352,0],[6359,6356,6350,4],[6359,6361,6356,4],[6361,6363,6356,1],[6356,6363,6355,4],[6358,6367,6352,4],[6368,6358,6355,4],[6367,6369,6352,4],[6352,6369,6357,1],[6372,6373,6368,4],[6355,6372,6368,4],[6363,6376,6355,1],[6355,6376,6377,4],[6379,6372,6355,0],[6355,6377,6381,4],[6381,6379,6355,4],[6330,6382,6329,1],[6345,6329,6382,4],[6382,6346,6345,0],[6346,6386,6385,4],[6382,6386,6346,4],[6389,6388,6357,1],[6388,6345,6357,4],[6391,6345,6388,4],[6393,6391,6388,4],[6388,6395,6393,4],[6391,6397,6345,1],[6345,6397,6399,4],[6399,6401,6403,4],[6399,6403,6405,4],[6399,6405,6353,4],[6345,6399,6353,0],[6328,6407,6333,4],[6339,6407,6331,4],[6407,6339,6341,1],[6344,6333,6407,4],[6344,6407,6337,0],[6343,6344,6337,4],[6407,6341,6337,4],[6408,6371,6416,1],[6371,6408,6392,4],[6390,6392,6409,0],[6394,6396,6409,4],[6392,6394,6409,4],[6396,6412,6409,1],[6390,6409,6411,4],[6409,6412,6411,4],[6413,6388,6410,4],[6388,6389,6410,4],[6402,6398,6406,1],[6404,6402,6406,4],[6398,6392,6408,4],[6398,6408,6354,1],[6354,6406,6398,4],[6402,6400,6398,0],[6408,6328,6354,4],[6384,6387,6347,4],[6387,6383,6347,1],[6383,6408,6347,4],[6407,6328,6408,0],[6407,6408,6331,4],[6408,6383,6331,4],[6408,6349,6347,1],[6349,6408,6416,4],[6351,6414,6360,4],[6362,6360,6414,4],[6364,6362,6414,4],[6364,6414,6415,1],[6415,6414,6349,4],[6416,6415,6349,4],[6392,6390,6371,4],[6375,6380,6415,4],[6380,6364,6415,0],[6375,6415,6378,4],[6415,6374,6378,4],[6415,6365,6374,1],[6415,6416,6365,4],[6416,6366,6365,0],[6371,6370,6416,4],[6416,6370,6366,4],[6349,6414,6351,1],[6418,6419,6420,4],[6422,6426,6424,0],[6420,6422,6424,4],[6422,6420,6430,4],[6422,6430,6480,1],[6419,6430,6420,4],[6433,6419,6418,4],[6435,6422,6434,4],[6438,6435,6434,4],[6438,6434,6440,0],[6434,6477,6443,4],[6434,6480,6477,4],[6480,6434,6422,1],[6434,6441,6440,4],[6443,6444,6445,0],[6434,6443,6445,4],[6441,6434,6445,4],[6446,6441,6445,1],[6444,6443,6450,4],[6455,6453,6450,0],[6450,6443,6455,4],[6443,6456,6455,4],[6457,6443,6459,1],[6477,6459,6443,4],[6460,6462,6464,4],[6443,6460,6464,4],[6443,6464,6456,4],[6466,6443,6457,1],[6457,6468,6471,4],[6457,6471,6466,4],[6460,6443,6466,1],[6473,6447,6448,4],[6473,6474,6442,0],[6474,6475,6439,4],[6473,6475,6474,4],[6448,6475,6473,1],[6475,6421,6439,4],[6428,6475,6476,0],[6428,6421,6475,4],[6428,6476,6478,4],[6429,6421,6428,1],[6425,6423,6427,4],[6423,6436,6421,4],[6439,6421,6436,4],[6436,6437,6439,4],[6423,6421,6427,1],[6431,6421,6429,4],[6417,6431,6432,4],[6421,6431,6417,4],[6452,6454,6451,4],[6451,6475,6449,0],[6475,6451,6454,4],[6448,6449,6475,4],[6454,6463,6461,1],[6475,6454,6461,4],[6458,6476,6475,0],[6465,6475,6461,4],[6472,6465,6461,4],[6475,6465,6458,1],[6470,6469,6465,4],[6465,6467,6458,0],[6467,6465,6469,4],[6480,6479,6477,4],[6481,6483,6484,1],[6485,6487,6483,4],[6481,6485,6483,4],[6485,6481,6490,4],[6494,6496,6490,4],[6490,6481,6494,1],[6481,6498,6494,4],[6498,6481,6500,4],[6493,6494,6498,1],[6504,6481,6484,4],[6506,6500,6481,0],[6508,6500,6506,4],[6509,6508,6506,4],[6502,6511,6504,1],[6511,6481,6504,4],[6513,6514,6506,0],[6515,6513,6506,4],[6516,6515,6506,4],[6515,6516,6518,1],[6515,6520,6513,4],[6521,6515,6518,4],[6529,6506,6481,4],[6524,6516,6517,4],[6524,6526,6516,1],[6526,6518,6516,4],[6511,6529,6481,4],[6516,6506,6530,4],[6534,6532,6517,4],[6516,6534,6517,0],[6516,6530,6534,4],[6529,6536,6530,4],[6506,6529,6530,1],[6518,6539,6521,4],[6518,6542,6539,0],[6544,6520,6515,4],[6546,6544,6515,4],[6546,6515,6549,1],[6521,6549,6515,4],[6531,6550,6522,0],[6531,6533,6550,4],[6523,6522,6550,4],[6525,6523,6550,1],[6533,6537,6535,4],[6528,6533,6535,4],[6533,6551,6550,4],[6551,6533,6528,4],[6550,6552,6525,0],[6527,6525,6552,4],[6553,6550,6551,4],[6552,6550,6553,1],[6510,6503,6501,4],[6551,6528,6510,0],[6551,6507,6553,4],[6505,6482,6501,4],[6501,6482,6510,1],[6510,6482,6551,4],[6551,6482,6488,0],[6489,6551,6488,4],[6488,6486,6491,4],[6489,6488,6491,1],[6499,6507,6551,4],[6499,6551,6497,4],[6551,6489,6554,4],[6551,6554,6497,4],[6495,6554,6489,1],[6497,6554,6492,4],[6512,6552,6553,4],[6512,6519,6552,1],[6527,6552,6538,4],[6519,6543,6552,0],[6545,6552,6543,4],[6552,6545,6547,4],[6548,6552,6547,1],[6538,6552,6548,4],[6540,6527,6538,0],[6540,6541,6527,4],[6555,6557,6512,4],[6553,6555,6512,1],[6567,6558,6560,4],[6560,6572,6567,4],[6562,6563,6565,4],[6567,6562,6565,4],[6567,6569,6558,1],[6568,6569,6567,4],[6565,6570,6567,4],[6572,6562,6567,4],[6573,6575,6587,4],[6573,6576,6575,0],[6576,6568,6575,4],[6575,6568,6567,4],[6570,6581,6580,1],[6580,6581,6582,4],[6567,6570,6580,0],[6580,6575,6567,4],[6587,6575,6580,4],[6588,6580,6584,1],[6588,6589,6580,4],[6589,6587,6580,0],[6593,6584,6585,4],[6593,6590,6584,4],[6595,6597,6590,1],[6584,6590,6597,4],[6597,6588,6584,4],[6588,6601,6599,4],[6597,6601,6588,4],[6590,6593,6602,1],[6602,6604,6590,4],[6590,6606,6610,4],[6590,6608,6595,1],[6610,6608,6590,4],[6606,6614,6612,0],[6606,6590,6614,4],[6590,6604,6614,4],[6618,6616,6582,1],[6622,6620,6616,4],[6616,6624,6622,0],[6584,6580,6582,4],[6616,6584,6582,4],[6620,6584,6616,1],[6620,6626,6584,4],[6584,6626,6628,4],[6628,6630,6632,4],[6628,6632,6634,4],[6584,6628,6634,1],[6634,6585,6584,4],[6594,6636,6603,4],[6609,6636,6596,4],[6636,6609,6611,4],[6615,6603,6636,0],[6615,6636,6607,4],[6613,6615,6607,4],[6636,6605,6607,1],[6605,6636,6611,4],[6619,6637,6617,0],[6623,6625,6617,4],[6617,6637,6621,4],[6621,6623,6617,1],[6619,6617,6639,4],[6617,6640,6639,0],[6506,6514,6509,4],[6556,6509,6514,4],[6638,6641,6616,1],[6616,6618,6638,4],[6631,6627,6635,4],[6633,6631,6635,4],[6627,6637,6636,4],[6627,6636,6586,0],[6586,6635,6627,4],[6631,6629,6627,4],[6636,6594,6586,1],[6637,6627,6621,4],[6600,6598,6592,0],[6598,6637,6592,4],[6598,6636,6637,4],[6636,6598,6596,1],[6591,6592,6637,4],[6577,6574,6642,0],[6578,6577,6642,4],[6578,6642,6643,4],[6643,6642,6591,1],[6591,6637,6643,4],[6637,6619,6583,4],[6583,6643,6637,4],[6561,6559,6643,4],[6559,6578,6643,1],[6561,6643,6571,4],[6643,6564,6571,4],[6643,6566,6564,1],[6566,6643,6583,4],[6579,6566,6583,0],[6644,6646,6648,4],[6644,6652,6651,4],[6652,6644,6648,1],[6652,6648,6654,4],[6652,6654,6655,0],[6656,6652,6655,4],[6657,6656,6655,4],[6656,6657,6659,1],[6660,6656,6659,4],[6660,6659,6661,4],[6657,6663,6659,4],[6660,6661,6666,4],[6660,6667,6656,1],[6667,6660,6668,4],[6661,6672,6666,4],[6674,6660,6666,4],[6674,6676,6660,4],[6676,6668,6660,0],[6679,6680,6656,4],[6667,6679,6656,4],[6681,6667,6668,1],[6668,6683,6681,4],[6668,6686,6683,0],[6656,6680,6688,4],[6681,6690,6667,4],[6692,6688,6680,1],[6656,6695,6652,4],[6697,6695,6656,0],[6688,6697,6656,4],[6699,6700,6702,4],[6652,6702,6700,1],[6651,6652,6700,4],[6702,6652,6695,4],[6700,6704,6651,4],[6706,6707,6708,4],[6707,6655,6708,1],[6707,6657,6655,4],[6708,6655,6654,4],[6671,6669,6670,1],[6671,6665,6669,4],[6675,6673,6669,0],[6665,6664,6662,4],[6662,6658,6665,4],[6713,6669,6665,1],[6713,6665,6658,4],[6669,6714,6675,0],[6677,6675,6714,4],[6691,6669,6713,4],[6714,6669,6691,1],[6709,6705,6712,4],[6713,6658,6709,4],[6713,6696,6691,4],[6711,6710,6712,4],[6712,6710,6709,1],[6710,6653,6709,4],[6709,6653,6713,4],[6713,6653,6647,4],[6650,6713,6647,4],[6650,6647,6649,0],[6647,6645,6649,4],[6694,6696,6713,4],[6694,6713,6701,1],[6713,6715,6701,4],[6713,6650,6715,0],[6703,6715,6650,4],[6701,6715,6698,4],[6678,6714,6691,1],[6678,6716,6714,4],[6677,6714,6682,0],[6716,6719,6714,4],[6721,6714,6719,4],[6714,6721,6724,1],[6689,6714,6724,4],[6682,6714,6689,4],[6684,6677,6682,4],[6684,6685,6677,4],[6693,6687,6678,0],[6691,6693,6678,4],[6765,6725,6729,4],[6725,6765,6731,1],[6725,6733,6734,4],[6725,6734,6729,0],[6667,6717,6679,4],[6718,6717,6667,4],[6720,6718,6667,1],[6722,6720,6667,4],[6723,6722,6667,0],[6723,6667,6690,4],[6738,6736,6748,4],[6736,6740,6748,1],[6749,6748,6740,4],[6756,6754,6752,4],[6752,6758,6756,4],[6752,6760,6758,4],[6762,6760,6752,1],[6763,6768,6765,4],[6765,6768,6766,4],[6770,6772,6794,1],[6770,6765,6729,4],[6765,6766,6774,0],[6774,6775,6765,4],[6748,6765,6775,4],[6775,6738,6748,1],[6765,6748,6752,4],[6765,6752,6777,0],[6765,6777,6731,4],[6731,6777,6778,4],[6777,6752,6754,1],[6780,6778,6777,4],[6754,6782,6777,4],[6777,6782,6784,4],[6777,6784,6785,4],[6784,6787,6785,1],[6785,6780,6777,4],[6780,6785,6788,4],[6772,6792,6794,4],[6765,6794,6795,4],[6794,6765,6770,0],[6765,6795,6796,4],[6796,6763,6765,4],[6799,6776,6801,1],[6800,6799,6767,4],[6776,6799,6803,0],[6799,6800,6803,4],[6803,6739,6776,4],[6800,6727,6803,1],[6803,6727,6804,4],[6803,6804,6755,0],[6783,6755,6804,4],[6735,6727,6800,4],[6730,6735,6800,1],[6727,6779,6804,4],[6735,6732,6727,4],[6764,6800,6769,4],[6800,6767,6769,4],[6800,6773,6771,1],[6773,6793,6771,4],[6764,6797,6800,4],[6800,6797,6798,1],[6773,6800,6798,4],[6779,6781,6804,0],[6783,6804,6786,4],[6786,6781,6791,4],[6781,6786,6804,1],[6789,6786,6791,4],[6737,6739,6803,0],[6741,6737,6803,4],[6750,6741,6803,4],[6751,6750,6803,1],[6753,6803,6757,4],[6803,6755,6757,4],[6759,6761,6757,4],[6753,6757,6761,4],[6771,6730,6800,1],[6806,6805,6808,4],[6805,6806,6809,4],[6805,6813,6814,4],[6813,6816,6814,4],[6811,6805,6814,0],[6808,6805,6811,4],[6822,6823,6820,4],[6825,6820,6823,1],[6809,6825,6823,4],[6805,6809,6823,0],[6805,6823,6826,4],[6836,6826,6827,4],[6828,6827,6826,1],[6823,6822,6826,4],[6822,6828,6826,0],[6831,6833,6827,4],[6833,6834,6827,4],[6834,6836,6827,1],[6836,6837,6866,4],[6839,6866,6837,4],[6866,6839,6841,4],[6837,6836,6843,4],[6839,6837,6844,0],[6844,6837,6846,4],[6848,6837,6843,4],[6837,6848,6850,1],[6851,6837,6850,4],[6837,6851,6846,0],[6853,6846,6851,4],[6855,6853,6851,4],[6826,6858,6860,1],[6862,6858,6826,4],[6805,6863,6813,0],[6863,6805,6826,4],[6860,6863,6826,4],[6865,6862,6879,1],[6862,6866,6879,4],[6836,6866,6826,4],[6866,6862,6826,4],[6867,6866,6841,4],[6868,6866,6867,1],[6871,6868,6867,4],[6875,6866,6868,4],[6875,6876,6866,1],[6866,6876,6878,4],[6879,6866,6878,0],[6878,6881,6879,4],[6881,6883,6879,4],[6865,6879,6886,1],[6879,6887,6886,4],[6888,6856,6849,0],[6856,6852,6854,4],[6888,6852,6856,4],[6845,6852,6888,1],[6849,6847,6888,4],[6888,6847,6842,4],[6888,6838,6845,4],[6838,6888,6840,4],[6842,6835,6888,1],[6872,6870,6869,4],[6874,6872,6869,4],[6840,6874,6869,4],[6874,6840,6888,4],[6888,6889,6874,0],[6835,6889,6888,4],[6872,6874,6873,4],[6890,6832,6830,1],[6835,6832,6890,4],[6835,6890,6889,0],[6889,6877,6874,4],[6889,6890,6829,4],[6821,6891,6829,1],[6890,6830,6829,4],[6819,6891,6821,0],[6819,6824,6891,4],[6824,6807,6891,4],[6891,6892,6829,1],[6892,6891,6807,4],[6892,6893,6829,4],[6893,6889,6829,4],[6864,6889,6861,4],[6893,6861,6889,1],[6818,6810,6892,4],[6892,6807,6818,4],[6810,6817,6892,1],[6893,6892,6812,4],[6859,6893,6812,0],[6817,6815,6892,4],[6892,6815,6812,4],[6859,6857,6893,1],[6893,6857,6861,4],[6894,6864,6885,0],[6894,6882,6884,4],[6882,6894,6885,4],[6889,6894,6877,1],[6864,6894,6889,4],[6894,6884,6880,4],[6880,6877,6894,4],[6899,6900,6895,4],[6897,6895,6914,1],[6900,6914,6895,4],[6904,6900,6902,4],[6914,6900,6904,4],[6914,6904,6905,4],[6928,6914,6905,0],[6902,6908,6904,4],[6774,6802,6775,4],[6914,6910,6915,1],[6914,6917,6910,4],[6917,6919,6910,0],[6914,6922,6917,4],[6922,6914,6924,4],[6921,6926,6915,1],[6927,6924,6928,4],[6924,6914,6928,0],[6897,6914,6932,4],[6897,6932,6930,4],[6914,6926,6932,1],[6926,6914,6915,4],[6935,6933,6930,4],[6932,6935,6930,4],[6932,6926,6938,4],[6932,6939,6935,0],[6932,6938,6942,4],[6940,6932,6942,4],[6939,6932,6940,1],[6946,6945,6901,4],[6945,6923,6907,0],[6923,6929,6907,4],[6918,6923,6945,4],[6945,6911,6918,1],[6946,6925,6916,4],[6946,6916,6945,0],[6911,6945,6916,4],[6911,6920,6918,4],[6911,6913,6920,1],[6906,6909,6945,4],[6945,6909,6903,4],[6907,6906,6945,4],[6903,6901,6945,4],[6896,6898,6946,1],[6896,6946,6901,4],[6934,6936,6931,4],[6931,6946,6898,1],[6946,6931,6936,4],[6941,6946,6944,0],[6946,6936,6944,4],[6937,6925,6946,4],[6946,6943,6937,1],[6941,6943,6946,4],[6976,6948,6950,0],[6952,6967,6951,4],[6953,6952,6951,4],[6952,6996,6976,1],[6948,6976,6996,4],[6956,6958,6951,4],[6958,6956,6955,4],[6960,6953,6951,4],[6963,6955,6956,1],[6965,6963,6956,4],[6966,6965,6956,4],[6967,6966,6956,4],[6967,6956,6951,4],[6969,6966,6983,0],[6971,6966,6967,4],[6972,6971,6967,4],[6975,6972,7011,1],[6972,6976,7011,4],[6952,6976,6967,0],[6976,6972,6967,4],[6978,6980,6981,4],[6966,6978,6981,1],[6983,6966,6981,4],[6966,6971,6978,0],[6985,6971,6972,4],[6972,6987,6985,4],[6960,6990,6953,1],[6996,6952,6992,4],[6994,6995,6996,4],[6996,6999,6994,4],[6999,6996,6992,4],[6948,6996,7000,1],[7000,6996,7002,4],[6996,6995,7003,4],[7003,7006,6996,1],[7006,7002,6996,4],[7007,6975,7011,0],[7007,7011,7009,4],[7011,7012,7013,4],[7011,7016,7012,1],[7011,7018,7016,4],[7011,6976,7018,0],[7020,7024,6976,4],[7024,7026,6976,4],[6976,7026,7018,1],[7022,6976,6950,4],[7022,7020,6976,4],[6961,6962,6964,4],[7027,6961,6964,4],[6961,7027,6954,1],[7028,7027,6964,4],[7027,7028,6957,4],[7029,6957,7028,4],[6957,7029,7035,4],[6959,6957,7035,0],[7028,7030,6968,4],[6970,7028,6968,4],[7028,6970,7032,1],[7028,6984,7029,4],[6984,6986,7029,0],[7029,6986,6973,4],[6964,7030,7028,4],[7028,7032,6977,1],[6984,7028,6977,4],[6982,6979,7032,0],[7032,6979,6977,4],[6970,6982,7032,4],[7033,6947,7001,1],[7033,6998,6991,4],[6997,6998,7033,4],[7001,7034,7033,4],[7033,7034,6997,4],[7001,7005,7034,0],[7034,7005,7004,4],[7034,6993,6997,4],[7033,6991,7035,1],[6947,7033,7035,4],[6991,6989,7035,0],[6989,6959,7035,4],[6989,6988,6959,4],[6947,7035,6949,1],[7025,7021,6949,4],[7025,6949,7035,0],[7035,7017,7025,4],[7035,7029,7017,4],[7029,6973,7017,1],[7019,7025,7023,4],[7025,7019,7021,4],[6974,7017,6973,4],[6974,7036,7017,4],[7015,7017,7036,1],[7036,7014,7015,4],[7036,7010,7014,4],[7036,6974,7008,1],[7010,7036,7008,4],[7027,6957,6954,0],[7038,7043,7040,4],[7043,7041,7040,4],[7043,7038,7044,1],[7038,7052,7044,4],[7047,7048,7044,0],[7044,7048,7043,4],[7048,7051,7043,4],[7044,7054,7047,1],[7055,7054,7044,4],[7055,7044,7056,4],[7052,7059,7061,4],[7063,7056,7065,4],[7065,7056,7067,1],[7056,7044,7067,4],[7069,7044,7072,4],[7070,7069,7072,4],[7070,7072,7071,4],[7073,7071,7072,0],[7075,7073,7072,4],[7072,7076,7075,4],[7052,7072,7044,1],[7072,7078,7076,4],[7079,7078,7072,0],[7061,7079,7052,4],[7052,7079,7072,4],[7075,7076,7081,1],[7083,7081,7076,4],[7085,7083,7076,0],[7078,7085,7076,4],[7078,7079,7087,4],[7078,7087,7088,1],[7089,7078,7090,4],[7078,7089,7085,4],[7078,7088,7092,4],[7087,7095,7088,4],[7078,7096,7090,1],[7096,7078,7092,4],[7067,7044,7099,4],[7099,7044,7069,1],[7099,7069,7102,4],[7102,7069,7104,0],[7107,7069,7106,4],[7069,7107,7108,4],[7111,7069,7101,1],[7069,7111,7106,4],[7108,7104,7069,0],[7069,7070,7101,4],[7117,7118,7071,4],[7118,7070,7071,1],[7098,7119,7120,4],[7098,7120,7068,4],[7074,7121,7120,4],[7120,7119,7115,4],[7100,7115,7119,1],[7119,7098,7103,4],[7077,7074,7120,4],[7115,7077,7120,4],[7077,7115,7116,4],[7121,7074,7122,0],[7120,7121,7046,4],[7121,7045,7046,4],[7046,7053,7120,1],[7074,7080,7123,4],[7123,7122,7074,0],[7060,7122,7086,4],[7122,7060,7121,4],[7060,7058,7121,1],[7121,7058,7045,4],[7091,7093,7122,0],[7093,7094,7122,4],[7122,7094,7086,4],[7053,7068,7120,1],[7068,7053,7066,4],[7053,7062,7066,4],[7062,7053,7057,4],[7062,7064,7066,4],[7119,7110,7100,0],[7105,7110,7119,4],[7119,7109,7105,4],[7119,7103,7114,1],[7109,7119,7114,4],[7109,7114,7112,0],[7037,7042,7046,4],[7037,7046,7045,4],[7049,7046,7042,1],[7042,7050,7049,4],[7042,7037,7039,0],[7124,7042,7039,4],[7097,7091,7122,4],[7122,7084,7097,1],[7122,7123,7084,4],[7080,7082,7123,4],[7082,7084,7123,4],[7125,7127,7128,4],[7127,7130,7128,1],[7132,7128,7130,4],[7135,7130,7133,4],[7133,7130,7127,1],[7139,7135,7133,4],[7139,7141,7135,0],[7146,7148,7144,4],[7148,7132,7130,4],[7144,7148,7130,1],[7130,7135,7138,4],[7138,7149,7130,0],[7130,7150,7144,4],[7130,7149,7152,4],[7153,7152,7149,1],[7153,7154,7152,4],[7130,7156,7150,4],[7156,7130,7152,4],[7156,7152,7155,4],[7155,7157,7156,1],[7152,7158,7155,4],[7152,7154,7163,4],[7165,7166,7154,4],[7154,7170,7165,4],[7163,7172,7152,0],[7172,7158,7152,4],[7170,7177,7175,4],[7154,7179,7170,1],[7153,7179,7154,4],[7170,7179,7177,0],[7175,7177,7182,4],[7153,7149,7184,4],[7187,7160,7159,1],[7173,7169,7171,4],[7174,7169,7164,0],[7169,7174,7171,4],[7171,7174,7188,4],[7187,7171,7188,1],[7187,7188,7160,4],[7162,7161,7160,4],[7188,7162,7160,4],[7188,7151,7162,4],[7188,7145,7151,1],[7178,7188,7174,4],[7188,7178,7186,4],[7131,7147,7145,1],[7131,7145,7188,4],[7137,7134,7188,0],[7186,7137,7188,4],[7143,7134,7142,4],[7137,7142,7134,1],[7188,7134,7126,4],[7188,7126,7131,0],[7131,7126,7129,4],[7134,7136,7126,4],[7143,7140,7134,1],[7174,7176,7181,4],[7174,7164,7168,4],[7174,7180,7178,4],[7164,7167,7168,4],[7178,7185,7186,1],[7189,7190,4152,4],[4146,7189,4152,4],[4152,4149,4146,4],[4139,7191,7189,4],[4159,7190,4153,0],[4164,7190,7189,4],[4173,4164,7189,4],[4164,4162,7190,1],[7191,4133,4125,4],[4133,4131,4125,0],[4125,4114,7191,4],[4118,7189,7191,4],[4118,4120,7189,1],[4120,4130,7189,4],[4114,4116,7191,0],[4122,4123,4116,4],[4123,7191,4116,4],[4111,7191,4123,1],[7191,4107,4118,4],[7191,7192,4107,4],[7191,4111,7192,4],[4109,7192,4111,4],[4103,4107,7192,0],[4162,4165,7190,4],[7190,4165,4169,4],[4160,7190,4169,1],[4153,7190,4160,4],[4159,4152,7190,0],[4156,4159,4153,4],[4156,4157,4159,4],[4150,4149,4152,1],[7180,7174,7181,4],[7183,7181,7176,0],[4222,7193,4216,4],[7193,4222,4224,4],[4220,7193,4226,1],[4226,7193,4227,4],[4233,7193,4224,4],[4232,4230,4233,4],[4233,4230,7193,4],[4230,4227,7193,1],[4220,7194,7193,4],[7194,4220,4218,4],[4198,4199,7195,1],[4199,7196,7195,4],[7194,7195,7196,0],[4214,7194,7196,4],[4214,7193,7194,4],[7193,4214,4216,1],[7195,7198,4198,4],[7195,7197,7198,0],[4180,7197,7195,4],[7194,4189,7195,4],[4198,7198,4201,1],[4204,4201,7198,4],[4197,4204,7198,4],[7197,4197,7198,4],[7197,4180,4177,4],[7195,4190,4180,1],[4189,4190,7195,4],[4195,7197,4194,4],[7197,4195,4197,4],[7197,4177,4185,4],[4177,4186,4185,0],[4184,7197,4185,4],[7197,4192,4194,4],[4192,7197,4184,1],[4144,4141,4146,4],[4139,7189,4141,0],[4141,7189,4146,4],[7191,4139,4133,4],[4147,4146,4149,1],[4130,4173,7189,4],[4130,4171,4173,0],[7200,7201,7196,4],[7201,4214,7196,4],[4189,7194,7202,1],[4207,4189,7202,4],[7202,7194,4210,4],[4210,4211,7202,4],[4211,7204,7202,4],[7194,4317,4210,1],[4317,7194,4311,4],[4309,4311,4313,4],[4313,4311,4316,1],[4311,7194,4316,4],[4316,7194,4218,0],[4207,7202,7206,4],[7207,7206,7202,4],[5961,5959,5963,1],[6118,5963,5959,4],[5749,5713,5707,0],[5751,5749,5707,4],[6010,6031,5970,4],[6027,5970,6031,1],[5966,6022,6031,4],[6024,6027,6031,4],[6022,6026,6031,4],[6026,6022,6020,4],[6024,6031,6026,1],[6025,6024,6026,4],[4504,4549,4498,4],[7210,4498,7211,4],[7213,7210,7211,4],[4498,4549,7211,0],[7209,7212,4499,4],[7031,6966,6969,4],[6966,7031,6965,1],[5382,5385,5461,4],[5394,5461,5391,0],[5396,5394,5391,4],[5398,5396,5391,4],[5449,5398,5391,1],[5447,5398,5449,4],[5385,5391,5461,0],[4834,4835,4898,4],[4829,4834,4898,4],[4831,4829,4898,1],[4837,4831,4898,4],[5382,5375,5384,4],[6574,6591,6642,4],[4205,7203,4212,4],[4205,4206,7205,0],[7208,4205,7205,4],[4208,7199,4188,4],[6322,6258,6236,1],[6236,6317,6322,4]]};
var GZ_MESH_META=null,GZ_FACE_POOL=[],GZ_FACE_LIST=[];
var GZ_BODY_XYZ=new Float32Array(7214*3),
 GZ_BODY_SCR=new Float32Array(7214*2),
 GZ_BODY_DEP=new Float32Array(7214),
 GZ_HEAD_XYZ=new Float32Array(4600*3),
 GZ_HEAD_SCR=new Float32Array(4600*2),
 GZ_HEAD_DEP=new Float32Array(4600);
/* v6.55 (Shoma 2026-12-15 22:29): the early fins still
   came out about two at a time. Measured from the mesh:
   the 80 dorsal plates are 40 matched pairs at the same
   spine position (two components per visible fin), so
   the v6.51 even deal of 5 plates per row popped two
   whole fins plus half of a third in the first row.
   Rows now deal in whole pairs, one visible fin at a
   time through the slow opening rows and more per row
   as the measured row times tighten: pairs per row
   1,1,1,1,1,1,2,2,2,3,3,4,4,4,5,5 (40 pairs).
   Row start times and sounds are unchanged; the row
   boundaries below are rewritten to the midpoints
   between row groups so the glow aura and tail lift
   read the same rows. */
var GZ_FIN_ROW_X=[-2.36,-2.05,-1.80,-1.25,-0.95,-0.63,-0.53,
 -0.45,-0.39,-0.31,-0.15,-0.11,-0.07,0.04,0.11];
/* v6.45 (Shoma 21:44-21:49): row start times measured
   frame-and-sound from his video. Intervals run
   3.4, 3.2, 1.8, 2.2, 1.3, 1.4, 1.0, 0.6, 0.5, 0.5,
   0.5, 0.9, 0.5, 0.8, 0.4s -- slow at first, tightening
   unevenly, not a smooth curve. The row sounds read
   the same table. */
var GZ_FIN_TIMES=[0,3.4,6.6,8.4,10.6,11.9,13.3,14.3,
 14.9,15.4,15.9,16.4,17.3,17.8,18.6,19.0];
function gzFinRowStart(x){
 var row=0;
 while(row<15&&x>=GZ_FIN_ROW_X[row])row++;
 return GZ_FIN_TIMES[row];
}
function gzMeshMeta(){
 if(GZ_MESH_META)return GZ_MESH_META;
 function build(v,f,palette){
  var normals=new Float32Array(f.length*3),
      fills=new Array(f.length),rgb=new Float32Array(f.length*3),
      baseRgb=new Float32Array(f.length*3),
      cx=new Float32Array(f.length),cy=new Float32Array(f.length),
      cz=new Float32Array(f.length);
  for(var i=0;i<f.length;i++){
   var fc=f[i],n=fc.length-1,a=fc[0]*3,b=fc[1]*3,c=fc[2]*3;
   var ux=v[b]-v[a],uy=v[b+1]-v[a+1],uz=v[b+2]-v[a+2],
       wx=v[c]-v[a],wy=v[c+1]-v[a+1],wz=v[c+2]-v[a+2];
   var nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;
   var nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
   normals[i*3]=nx;normals[i*3+1]=ny;normals[i*3+2]=nz;
   /* v6.41: wider light range -- the narrow range made
      the whole body one flat dark mass (sparse read) */
   var li=Math.min(1.55,0.74+0.85*Math.max(0,
     nx*0.45+ny*-0.35+nz*0.82)); /* v6.42 presence */
   var col=palette[fc[n]],num2=parseInt(col.slice(1),16);
   var r=Math.min(255,Math.round(((num2>>16)&255)*li)),
       g=Math.min(255,Math.round(((num2>>8)&255)*li)),
       bl=Math.min(255,Math.round((num2&255)*li));
   rgb[i*3]=r;rgb[i*3+1]=g;rgb[i*3+2]=bl;
   baseRgb[i*3]=(num2>>16)&255;
   baseRgb[i*3+1]=(num2>>8)&255;
   baseRgb[i*3+2]=num2&255;
   fills[i]="rgb("+r+","+g+","+bl+")";
   var sx=0,sy=0,sz=0;
   for(var j=0;j<n;j++){sx+=v[fc[j]*3];sy+=v[fc[j]*3+1];
    sz+=v[fc[j]*3+2];}
   cx[i]=sx/n;cy[i]=sy/n;cz[i]=sz/n;
  }
  return {normals:normals,fills:fills,rgb:rgb,baseRgb:baseRgb,
    cx:cx,cy:cy,cz:cz};
 }
 GZ_MESH_META={
  body:build(GZ_BODY_MESH.v,GZ_BODY_MESH.f,GZ_BODY_PALETTE),
  skull:build(GZ_HEAD_MESH.skull.v,GZ_HEAD_MESH.skull.f,GZ_HEAD_PALETTE),
  jaw:build(GZ_HEAD_MESH.jaw.v,GZ_HEAD_MESH.jaw.f,GZ_HEAD_PALETTE),
  membrane:build(GZ_HEAD_MESH.membrane.v,
    GZ_HEAD_MESH.membrane.f,GZ_HEAD_PALETTE)};
 /* v6.23 (Shoma 2026-12-15 19:41): dorsal charge steps.
    The mesh plates are separate components; group each
    plate (80 of them in the v6.36 body) and give the whole plate one of
    13 row start times, tail row first, so a plate pops
    as one piece instead of the charge gliding smoothly
    along x and shearing plates apart. */
 (function(){
  var v=GZ_BODY_MESH.v,f=GZ_BODY_MESH.f,
      vr=GZ_BODY_MESH.vr[6],fr=GZ_BODY_MESH.fr[6],
      parent=new Int32Array(v.length/3);
  for(var i=0;i<parent.length;i++)parent[i]=i;
  function find(a){
   while(parent[a]!==a){parent[a]=parent[parent[a]];a=parent[a];}
   return a;
  }
  for(var fi=fr[0];fi<fr[1];fi++){
   var fc=f[fi];
   for(var j=1;j<fc.length-1;j++){
    var ra=find(fc[0]),rb=find(fc[j]);
    if(ra!==rb)parent[ra]=rb;
   }
  }
  var sum={},cnt={},rootZ={};
  for(var vi=vr[0];vi<vr[1];vi++){
   var r=find(vi);
   sum[r]=(sum[r]||0)+v[vi*3];cnt[r]=(cnt[r]||0)+1;
   /* v6.36: each plate's own root height. The new
      body's side rows root well above the centreline
      table, so scaling about the table lifted their
      roots off the back when a row popped. */
   if(rootZ[r]===undefined||v[vi*3+2]<rootZ[r])
    rootZ[r]=v[vi*3+2];
  }
  var startV=new Float32Array(v.length/3),
      startF=new Float32Array(f.length),
      baseV=new Float32Array(v.length/3);
  function rowStart(cx){return gzFinRowStart(cx);}
  /* v6.47 (Shoma 2026-12-15 21:51): the pop slid the
     plates vertically instead of pushing them out along
     the way they grow. The old draw code scaled only the
     height above a centreline back-surface table, so the
     tip travelled straight up (and side plates whose tips
     sat below that table barely moved at all -- the plate
     sheared). Measure each plate's own growth direction
     here -- root centroid (lowest fifth) to tip centroid
     (top sixth); back plates run about (-0.45, +-0.25,
     0.87), tail plates (-0.25, 0, 0.97) -- plus a weight
     that is 0 at the buried root and 1 at the tip, so the
     draw code can extend the plate outward along its own
     axis with the root planted in the back. */
  var tipZ={},plates={};
  for(var vi3=vr[0];vi3<vr[1];vi3++){
   var r3=find(vi3);
   if(tipZ[r3]===undefined||v[vi3*3+2]>tipZ[r3])
    tipZ[r3]=v[vi3*3+2];
   (plates[r3]=plates[r3]||[]).push(vi3);
  }
  var dirV=new Float32Array(v.length),
      wgtV=new Float32Array(v.length/3),
      amtV=new Float32Array(v.length/3),
      rootV=new Float32Array(v.length/3*2);
  for(var pk in plates){
   var pl=plates[pk],ph2=Math.max(0.05,tipZ[pk]-rootZ[pk]),
       rc=[0,0,0],rn=0,tc=[0,0,0],tn=0;
   for(var pj=0;pj<pl.length;pj++){
    var pv=pl[pj],pz=v[pv*3+2];
    if(pz<rootZ[pk]+0.20*ph2){
     rc[0]+=v[pv*3];rc[1]+=v[pv*3+1];rc[2]+=pz;rn++;}
    if(pz>tipZ[pk]-0.16*ph2){
     tc[0]+=v[pv*3];tc[1]+=v[pv*3+1];tc[2]+=pz;tn++;}
   }
   var dx=tc[0]/tn-rc[0]/rn,dy=tc[1]/tn-rc[1]/rn,
       dz=tc[2]/tn-rc[2]/rn,dl=Math.hypot(dx,dy,dz);
   if(!(dl>0.03)){dx=-0.30;dy=0;dz=0.95;dl=1;}
   dx/=dl;dy/=dl;dz/=dl;
   for(var pj2=0;pj2<pl.length;pj2++){
    var pv2=pl[pj2],
        tt=Math.max(0,Math.min(1,
         (v[pv2*3+2]-rootZ[pk])/ph2));
    dirV[pv2*3]=dx;dirV[pv2*3+1]=dy;dirV[pv2*3+2]=dz;
    wgtV[pv2]=1; /* rigid plate: every vertex translates alike */
    amtV[pv2]=ph2;
    rootV[pv2*2]=rc[0]/rn;rootV[pv2*2+1]=rc[2]/rn;
   }
  }
  /* v6.55: deal whole matched pairs (see above), one
     visible fin per row at first, more later. Counts
     are plates, so every count is even and a pair can
     never split across rows. */
  var faceRoot={};
  for(var fi5=fr[0];fi5<fr[1];fi5++)faceRoot[find(f[fi5][0])]=1;
  var plateKeys=Object.keys(plates).filter(function(k){
   return faceRoot[k];});
  plateKeys.sort(function(a,b){
   return (sum[a]/cnt[a])-(sum[b]/cnt[b]);});
  var rowCounts=[2,2,2,2,2,2,4,4,4,6,6,8,8,8,10,10];
  var startByRoot={},rowBounds=[],rk=0;
  for(var stage=0;stage<16;stage++){
   for(var rn=0;rn<rowCounts[stage]&&rk<plateKeys.length;rn++){
    startByRoot[plateKeys[rk]]=GZ_FIN_TIMES[stage];rk++;
   }
   if(stage<15&&rk>0&&rk<plateKeys.length)
    rowBounds.push(((sum[plateKeys[rk-1]]/cnt[plateKeys[rk-1]])
     +(sum[plateKeys[rk]]/cnt[plateKeys[rk]]))/2);
  }
  while(rk<plateKeys.length){
   startByRoot[plateKeys[rk]]=GZ_FIN_TIMES[15];rk++;
  }
  if(rowBounds.length===15)GZ_FIN_ROW_X=rowBounds;
  for(var vi2=vr[0];vi2<vr[1];vi2++){
   var r2=find(vi2);
   startV[vi2]=startByRoot[r2]!==undefined
    ?startByRoot[r2]:rowStart(sum[r2]/cnt[r2]);
   baseV[vi2]=rootZ[r2];
  }
  for(var fi2=fr[0];fi2<fr[1];fi2++)startF[fi2]=startV[f[fi2][0]];
  /* v6.49 (Shoma 2026-12-15 21:56): the tail plates
     stopped reading as lit. The glow gradient was the
     face height above a centreline back-surface table
     over a fixed 0.55, so a tail plate only ~0.2 tall
     topped out at ~0.13 of the gradient -- a ~12% tint,
     invisible -- while tall back plates reached the
     full blue. Each face now carries its height within
     its own plate (0 at the buried root, 1 at the tip),
     so small tail plates glow like big back plates. */
  var hgtF=new Float32Array(f.length);
  for(var fi4=fr[0];fi4<fr[1];fi4++){
   var r4=find(f[fi4][0]),
       ph4=Math.max(0.05,tipZ[r4]-rootZ[r4]);
   hgtF[fi4]=Math.max(0,Math.min(1,
    (GZ_MESH_META.body.cz[fi4]-rootZ[r4])/ph4));
  }
  GZ_MESH_META.body.finHgtF=hgtF;
  GZ_MESH_META.body.finStartV=startV;
  GZ_MESH_META.body.finStartF=startF;
  GZ_MESH_META.body.finBaseV=baseV;
  GZ_MESH_META.body.finDirV=dirV;
  GZ_MESH_META.body.finWgtV=wgtV;
  GZ_MESH_META.body.finAmtV=amtV;
  GZ_MESH_META.body.finRootV=rootV;
 })();
 return GZ_MESH_META;
}
function gzInterp(table,x){
 if(x>=table[0][0])return table[0][1];
 for(var i=1;i<table.length;i++){
  if(x>=table[i][0]){
   var a=table[i-1],b=table[i];
   return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);
  }
 }
 return table[table.length-1][1];
}
/* v6.11 (Shoma 18:32): roar motion envelope. Rises as the
   sound starts, holds trembling, then settles -- about
   3.1s, matched to the roar sample's arc. */
function gzRoarEnv(){
 var t=gz.roarT;
 if(t==null||t<0||t>3.1)return 0;
 var e=t<0.65?smooth01(t/0.65)
  :t<2.2?1:1-smooth01((t-2.2)/0.9);
 if(gz.act==="beam")e*=0.3; /* the shot owns the head */
 return e;
}
/* v6.55 (Shoma 2026-12-15 22:29-22:30): the firing
   hunch stretched the torso forward instead of bending
   him. The old lean was a height-proportional horizontal
   shear plus a separate drop, so the chest and head
   travelled forward at nearly arch height and the trunk
   read as elongated; the face angle also stayed put
   while the body moved under it. Lean is now a true
   rotation of the whole upper body about the waist
   (pivot x 0, z 1.16, measured at the pelvis top):
   charge, inhale arch and firing crouch all pitch on
   that one axis, torso length is preserved, and the
   head drops because the rigid upper body has pitched,
   not because it was sheared down. The rotation fades
   in across the waist band (z 1.02 -> 1.30) so legs
   and pelvis stay planted and nothing tears; above the
   band every point -- trunk, arms, back plates, neck,
   head, mouth and beam root -- takes the same rigid
   rotation. lean +1 arches back, -1 pitches forward;
   the angle is 0.30 rad per lean unit, so the firing
   crouch (lean -1.60) pitches about 27 degrees and the
   inhale arch (lean +1.45) about 25 degrees back. The
   head pose counter-pitches at the neck (see
   gzHeadPose) so the face orientation changes with the
   posture: thrown up in the inhale, and at firing only
   a slight upward tilt -- not looking up. */
var GZ_WAIST=[0,1.16];
function gzLeanAngle(lean){
 return Math.max(-0.52,Math.min(0.52,-0.30*(lean||0)));
}
function gzLeanPoint(lean,x,z){
 /* v6.62 (Shoma 23:44): the firing neck was a little
    short. As the crouch deepens past the charge hunch,
    stretch the neck band forward along the chest-to-jaw
    line (graded by height, so nothing tears and the
    line stays roughly straight). */
 var neck=smooth01((-lean-0.85)/0.75);
 if(neck>0){
  var nw=smooth01((z-1.55)/0.52);
  x+=0.095*neck*nw;z-=0.022*neck*nw;
 }
 if(!lean)return [x,z];
 var w=smooth01((z-1.02)/0.28);
 if(w<=0)return [x,z];
 var a=gzLeanAngle(lean)*w,ca=Math.cos(a),sa=Math.sin(a),
     dx=x-GZ_WAIST[0],dz=z-GZ_WAIST[1];
 return [GZ_WAIST[0]+dx*ca+dz*sa,
         GZ_WAIST[1]-dx*sa+dz*ca];
}
/* v6.38 (Shoma 2026-12-15 21:03-21:04): a complete
   freeze has no realism. Standing still he breathes,
   shifts his weight, turns his head a little, and the
   arms and tail follow late, all on mismatched periods
   so it never reads as a loop. During the charge a
   fine tremor builds with the fins and peaks in the
   inhale; in the post-gachan silence the tremor stops
   but the breathing life stays. */
function gzTremorEnv(){
 /* v6.39 (Shoma 2026-12-15 21:13): the v6.38 tremor
    ran the whole charge and read as jelly wobbling.
    Now there is no tremor at all until the charge is
    two-thirds through; it creeps in fine and weak as
    the last rows light, peaks in the inhale strain,
    and stops dead in the gachan silence. Standing
    life is breath, weight and small head turns. */
 if(gz.act!=="beam"||gz.mode==="dead")return 0;
 var ph=gz.actPhase;
 if(ph<GZ_BEAM.fin*0.66)return 0;
 if(ph<GZ_BEAM.fin)
  return 0.45*smooth01((ph-GZ_BEAM.fin*0.66)/(GZ_BEAM.fin*0.34));
 if(ph<GZ_BEAM.hold)
  return 0.45+0.55*smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
 if(ph<GZ_BEAM.fire)return Math.max(0,1-(ph-GZ_BEAM.hold)/0.12)*0.5;
 if(ph<=GZ_BEAM.tail)return 0.18;
 return 0.18*(1-smooth01((ph-GZ_BEAM.tail)/(GZ_BEAM.dur-GZ_BEAM.tail)));
}

/* v6.43 (Shoma 2026-12-15 21:33): every attack from
   Godzilla -1.0 / -0.0, not just the beam and the tail.
   Bite (head down, jaws snap, cars and train cars are
   thrown), claw (one arm rakes across), body ram (a
   lunging step with the whole mass), stomp (one foot
   raised and slammed), roar (the shock of it), tail
   sweep and the trampling walk he already had. The
   beam stays the trump card: it burns him too, so it
   keeps a long cooldown and the close attacks carry
   the fight. One envelope function drives head pose,
   jaw, arms, legs and bob so motion and destruction
   land on the same instant. */
function gzAtkEnv(){
 var e={bite:0,biteOpen:0,claw:0,clawRaise:0,clawSide:gz.atkSide||1,
  ram:0,stomp:0,stompLift:0,stompSide:gz.atkSide||1,bob:0};
 var ph=gz.actPhase||0;
 if(gz.act==="bite"){
  /* wind up head high and jaws wide, strike down,
     snap shut on the target, shake, recover */
  if(ph<0.55){var k=smooth01(ph/0.55);e.bite=-0.45*k;e.biteOpen=k;}
  else if(ph<0.82){var k2=smooth01((ph-0.55)/0.27);
   e.bite=-0.45+1.45*k2;e.biteOpen=1-k2;}
  else if(ph<1.30){e.bite=1+0.06*Math.sin((ph-0.82)*26);
   e.biteOpen=0.12;}
  else{var k3=smooth01((ph-1.30)/0.40);e.bite=1-k3;e.biteOpen=0.3*k3;}
 }else if(gz.act==="claw"){
  if(ph<0.50){var k=smooth01(ph/0.50);e.clawRaise=k;e.claw=-0.35*k;}
  else if(ph<0.85){var k2=smooth01((ph-0.50)/0.35);
   e.clawRaise=1-k2;e.claw=-0.35+1.35*k2;}
  else{var k3=smooth01((ph-0.85)/0.55);e.claw=1-k3;}
 }else if(gz.act==="ram"){
  if(ph<0.45){var k=smooth01(ph/0.45);e.ram=-0.4*k;}
  else if(ph<0.90){var k2=smooth01((ph-0.45)/0.45);e.ram=-0.4+1.4*k2;}
  else{var k3=smooth01((ph-0.90)/0.60);e.ram=1-k3;}
  e.bob=-0.05*Math.max(0,e.ram);
 }else if(gz.act==="stomp"){
  if(ph<0.60){var k=smooth01(ph/0.60);e.stompLift=k;e.stomp=-0.3*k;}
  else if(ph<0.85){var k2=smooth01((ph-0.60)/0.25);
   e.stompLift=1-k2;e.stomp=-0.3+1.3*k2;}
  else{var k3=smooth01((ph-0.85)/0.75);e.stomp=1-k3;}
  e.bob=-0.06*Math.max(0,e.stomp);
 }
 return e;
}
/* destruction at an attack point: buildings through the
   same hit system as body/tail contact, vehicles thrown
   or crushed, one crash from the real samples */
function gzAtkHit(x,y,radius,dx,dy,opts){
 opts=opts||{};
 var cx=Math.round(x),cy=Math.round(y),R=Math.ceil(radius),hit=false;
 for(var yy=cy-R;yy<=cy+R;yy++)for(var xx=cx-R;xx<=cx+R;xx++){
  var a=tile(xx,yy);if(!a||!a.b)continue;
  if(Math.hypot(xx+0.5-x,yy+0.5-y)>radius)continue;
  if(opts.weakOnly&&(a.b.level||1)>2)continue;
  if(gzAddHit(xx,yy,a,dx,dy,{source:opts.source||"body",
     power:opts.power==null?0.85:opts.power,
     crush:!!opts.crush}))hit=true;
 }
 if(opts.crush)gzCrushAt(x,y,radius*0.8);
 if(opts.throwVeh){
  /* origin behind the target so vehicles fly forward,
     the way a bitten train car is flung */
  var ox=x-dx*1.6,oy=y-dy*1.6;
  cars.forEach(function(car){
   if(car.state!=="wreck"&&car.blastCd<=0&&
      Math.hypot(car.x-x,car.y-y)<radius+0.6)
    vehicleLaunch(car,ox,oy,2.6,false,false);});
  trainCars.forEach(function(tc){
   if(tc.x>-90&&tc.state!=="wreck"&&tc.blastCd<=0&&
      Math.hypot(tc.x-x,tc.y-y)<radius+0.8){
    vehicleLaunch(tc,ox,oy,2.4,false,true);trainSpeed*=0.3;}});
 }else if(opts.shockVeh){
  vehicleShock(x,y,radius+1.2,opts.shockVeh,"godzilla");
 }
 if(hit||opts.alwaysSnd){
  gz.shake=Math.min(2.1,gz.shake+(opts.shake||0.8)*gzScreenVol(x,y));
  gzPlayBuf(gzAudio.crashBuf,(opts.vol||0.95)*gzScreenVol(x,y),
   (opts.rate||0.9)+rnd()*0.14);
 }
 return hit;
}
function gzAtkFront(dist,side){
 return [gz.x+gz.hx*dist+(-gz.hy)*(side||0),
         gz.y+gz.hy*dist+(gz.hx)*(side||0)];
}
function gzHeadPose(){
 var angle=0,lift=0,breath=0,lean=0,yaw=0,slam=0;
 /* v6.07 (Shoma 17:56): the neck must shake as he walks --
    a neck that does not move with the footsteps is
    impossible. The sway lags the gait (phase advances pi
    per foot plant): side-to-side once per cycle behind
    the body roll, a forward nod and lift twice per cycle
    (once per plant). swayAmp eases in while walking and
    out when he stops, so the head never freezes offset
    during the charge. The same sway drives the neck
    reaches below, growing toward the head. */
 var amp=gz.swayAmp||0;
 var swayX=amp*0.040*Math.sin(gz.phase*2-1.4);
 var swayY=amp*0.035*Math.sin(gz.phase-1.1);
 var swayZ=amp*0.020*Math.sin(gz.phase*2-0.8);
 angle+=amp*0.035*Math.sin(gz.phase*2-1.2);
 lift+=swayZ;
 if(gz.act==="beam"){
  var ph=gz.actPhase;
  /* v6.22: the head turns toward the aim during the
     first seconds of the charge and holds it through
     the shot, easing back as he recovers. */
  yaw=(gz.beamAim||0)*(ph<=GZ_BEAM.tail
   ?smooth01(ph/3.5)
   :1-smooth01((ph-GZ_BEAM.tail)/(GZ_BEAM.dur-GZ_BEAM.tail)));
  if(ph<GZ_BEAM.fin){
   /* v6.40 (Shoma 21:13): during the charge he hunches
      slightly forward, coiling; the inhale then throws
      him back chest-out, and firing snaps him forward
      again. Hunch -> arch -> hunch, so the sequence
      reads as gathering, drawing in, and spouting.
      v6.53 (Shoma 22:17): that hunch ramped over the
      whole ~19s charge, so for most of it he still
      stood upright and the lean only arrived at the
      very end. He wants a slight forward lean DURING
      the charge -- so most of it now settles in over
      the first couple of seconds and holds, deepening
      a little more as the fins finish. Still slight
      next to the firing crouch (-0.48 against -1.45). */
   var kEarly=smooth01(ph/2.2),kLate=smooth01(ph/GZ_BEAM.fin);
   /* v6.55: neck counter-pitch against the waist
      rotation, so the face stays near level while the
      torso pitches slightly forward in the charge. */
   angle=0.06*kEarly+0.03*kLate;
   lift=-0.02*kEarly-0.015*kLate;
   lean=-0.30*kEarly-0.18*kLate;
  }else if(ph<GZ_BEAM.hold){
   /* inhale: head up AND the upper body arches back */
   var k2=smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
   /* v6.17 (Shoma 19:18): face further up, arch deeper.
      v6.31 (20:24): with the arch doubled the face
      lifts further up with it (0.62 -> 0.78). */
   angle=0.09+0.25*k2; /* v6.55: chest out, arch back, face UP (Shoma 22:40) */
   lift=-0.035+0.295*k2;
   breath=k2;
   lean=-0.48+2.20*k2; /* charge hunch -> deep arch */
  }else if(ph<GZ_BEAM.fire){
   /* gachan + silence: the arch is HELD (deepening a
      little as he compresses), chest still full -- the
      release is saved for the firing instant */
   var k3=smooth01((ph-GZ_BEAM.hold)/(GZ_BEAM.fire-GZ_BEAM.hold));
   angle=0.34-0.04*k3; /* v6.55: arch held, face still up */
   lift=0.26-0.01*k3;
   breath=1-0.25*k3;
   lean=1.72+0.10*k3;
  }else if(ph<=GZ_BEAM.tail){
   /* firing: in 0.22s he snaps from the arch into a
      forward hunch, head dropping toward the target as
      the beam leaves his mouth, then keeps pushing
      into the hunch while the shaft travels */
   var u=Math.min(1,(ph-GZ_BEAM.fire)/0.22);
   var snap=1-Math.pow(1-u,3); /* ease-out: sudden */
   /* v6.17 (Shoma 19:18): hunch deeper still, but the
      face itself stays pointing forward at the target
      (angle settles level instead of dropping -0.24) */
   lean=1.82-3.32*snap /* v6.55: waist pitches from arch to crouch */
    -0.10*smooth01(Math.min(1,
      (ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire)));
   /* v6.55 (Shoma 22:30): the neck bends against the
      waist pitch so the face ends only very slightly
      tilted up -- a slight upward tilt, not looking
      up -- while the torso is fully hunched. */
   angle=0.30+0.22*snap;
   lift=0.25-0.41*snap; /* v6.54 head below shoulders */
   breath=0.75*(1-0.75*snap);
   /* v6.24 (Shoma 19:46): at the firing instant he
      throws both arms DOWN with everything he has --
      the hands that rose during the inhale slam down
      past the thrust in about a quarter second, a
      little past the bottom (overshoot), then settle
      low while the beam spouts. */
   var st3=ph-GZ_BEAM.fire;
   slam=st3<0.26
    ?1.12*(1-Math.pow(1-st3/0.26,3))
    :1+0.12*Math.exp(-(st3-0.26)*6)
      *Math.cos((st3-0.26)*18);
  }else{
   var k4=smooth01((ph-GZ_BEAM.tail)/(GZ_BEAM.dur-GZ_BEAM.tail));
   angle=0.52*(1-k4);lift=-0.16*(1-k4); /* v6.55 */
   lean=-1.60*(1-k4);
   breath=0.1875*(1-k4);
   slam=1-k4; /* arms come back up to the thrust */
  }
 }
 /* v6.43: close-attack postures. The head/neck/chest
    one-piece transform rides angle/lift/lean/yaw, so
    lunging the head down for a bite cannot tear the
    neck or chest open. */
 var atk=gzAtkEnv();
 if(atk.bite){angle-=0.62*Math.max(0,atk.bite)
   +0.18*Math.min(0,atk.bite);
  lift-=0.17*Math.max(0,atk.bite)-0.05*Math.min(0,atk.bite);
  lean-=0.55*Math.max(0,atk.bite)+0.15*Math.min(0,atk.bite);}
 if(atk.ram){lean-=0.70*Math.max(0,atk.ram)
   +0.20*Math.min(0,atk.ram);
  angle-=0.22*Math.max(0,atk.ram);lift-=0.05*Math.max(0,atk.ram);}
 if(atk.claw||atk.clawRaise){lean-=0.28*Math.max(0,atk.claw);
  yaw+=(atk.clawSide||1)*0.20*Math.max(0,atk.claw)
   -(atk.clawSide||1)*0.10*atk.clawRaise;
  angle-=0.14*Math.max(0,atk.claw);}
 if(atk.stomp){lean-=0.20*Math.max(0,atk.stomp);
  angle-=0.16*Math.max(0,atk.stomp);}
 var it=gz.idleT||0,alive=1-(gz.fall||0);
 var idleBreath=(0.5+0.5*Math.sin(it*0.85+Math.sin(it*0.13)*1.7))*alive;
 if(alive>0){
  var lookAmp=gz.act==="beam"?0.25:1;
  yaw+=(0.034*Math.sin(it*0.21)+0.024*Math.sin(it*0.083+2.1))*lookAmp*alive;
  angle+=0.012*Math.sin(it*0.37+1.0)*alive;
  swayX+=0.005*Math.sin(it*0.43+2.0)*alive;
  swayY+=0.007*Math.sin(it*0.29+0.5)*alive;
  lift+=(0.006*idleBreath-0.003)*alive;
  var trem=gzTremorEnv()*alive;
  if(trem>0){
   swayX+=trem*(0.0028*Math.sin(it*41)+0.0018*Math.sin(it*59+1.7));
   swayY+=trem*(0.0024*Math.sin(it*47+0.6)+0.0014*Math.sin(it*67));
   angle+=trem*0.003*Math.sin(it*53+1.2);
  }
 }
 var roar=gzRoarEnv();
 if(roar>0){
  /* head thrown up and back, further than the inhale,
      with a tremor running through the neck */
   angle+=0.55*roar;
   lift+=0.10*roar;
   lean=Math.max(lean,0.55*roar);
   breath=Math.max(breath,roar);
   swayX+=roar*0.012*Math.sin(gz.roarT*52);
   swayY+=roar*0.010*Math.sin(gz.roarT*47+1.3);
  }
 return {angle:angle,lift:lift,breath:Math.max(0,breath),
   lean:lean,yaw:yaw,slam:slam,swayX:swayX,swayY:swayY,
   swayZ:swayZ,roar:roar,idleBreath:idleBreath,
   tremor:gzTremorEnv()*(1-(gz.fall||0))};
}
function gzHeadPoint(p,pose){
 pose=pose||gzHeadPose();
 var dx=p[0]-GZ_HEAD_SRC_PIVOT[0];
 var dz=p[2]-GZ_HEAD_SRC_PIVOT[2];
 var ca=Math.cos(pose.angle),sa=Math.sin(pose.angle);
 var fx=dx*ca-dz*sa,fy=p[1];
 /* v6.22: yaw the whole head about the neck pivot */
 var yw=pose.yaw||0,cyw=Math.cos(yw),syw=Math.sin(yw);
 return [GZ_HEAD_PIVOT[0]+(pose.swayX||0)+fx*cyw-fy*syw,
         fx*syw+fy*cyw+(pose.swayY||0),
         GZ_HEAD_PIVOT[2]+pose.lift+dx*sa+dz*ca];
}
/* v6.06 (Shoma 17:45, Godzilla 2023 head model): the
   mouth hangs wide open even at rest, red interior and
   thin fangs showing; wider still for the inhale/shot. */
function gzJawDrop(){
 /* v6.40: with rigid-jaw weights the same numbers open
    far more, so the amounts are retuned to the preview:
    rest a crack open, inhale ~24 degrees, firing ~28,
    roar widest ~33. Mouth interior, fangs and tongue
    show in all three. */
 var roarJaw=0.26+0.36*gzRoarEnv(); /* roar: widest of all */
 if(gz.act==="bite"){
  var be=gzAtkEnv();
  return Math.max(roarJaw,0.20+0.62*be.biteOpen);
 }
 if(gz.act!=="beam")return roarJaw;
 var ph=gz.actPhase;
 var beamJaw;
 if(ph<GZ_BEAM.fin)beamJaw=0.26;
 else if(ph<GZ_BEAM.hold)
  beamJaw=0.26+0.26*smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
 else if(ph<GZ_BEAM.fire)
  beamJaw=0.52+0.26*smooth01((ph-GZ_BEAM.hold)/(GZ_BEAM.fire-GZ_BEAM.hold)); /* v6.54 photo: jaw wide */
 else if(ph<=GZ_BEAM.tail)beamJaw=0.78;
 else beamJaw=0.26+0.52*(1-smooth01((ph-GZ_BEAM.tail)/(GZ_BEAM.dur-GZ_BEAM.tail)));
 return Math.max(beamJaw,roarJaw);
}
/* v6.25: one beam-start path for the automatic act and
   the test button, so pressing the button runs exactly
   the same charge -> inhale -> gachan -> silence -> fire
   sequence from phase 0, never a shortcut to the shaft. */
function gzStartBeam(){
 var foe=kaijuFoe(gz);
 if(foe){gz.beamTx=foe.x;gz.beamTy=foe.y;gz.beamAim=0;}
 else{var t=gzPickBeamTarget();gz.beamTx=t[0];gz.beamTy=t[1];}
 if(gz.beamVoice){
  try{gz.beamVoice.src.stop();}catch(e){}
  gz.beamVoice=null;
 }
 gz.act="beam";gz.actPhase=0;gz.actDur=GZ_BEAM.dur;
 gz.tailHitDone=false;gz.tailSweep=0;
 gz.beamBoomed=false;gz.beamCut=false;gz.beamWakeSnd=0;
 gz.beamSounded=false;gz.snapped=false;gz.compress=0;
 gz.charge=0;gz.breathSounded=false;gz.finRowSounded=0;
 gz.beamQueued=false;
 /* Restarting out of the post-gachan silence brings the
    Suite back for the new charge. */
 if(gz.themeOn&&gzAudio.theme){
  if(gzAudio.theme.paused)gzThemeStart(true);
  else gzAudio.themeFade={to:0.55,t:0,keep:true};
 }
}
function gzActUpdate(dt){
 if(gz.mode!=="walk"){gz.charge=0;return;}
 var foe=kaijuFoe(gz);
 if(foe){
  /* v5.81: angry -- face the foe and keep the beam on him.
     v6.22: a foe shot is aimed with the whole body, so
     any sideways aim eases back to the front. */
  kaijuTurn(gz,foe.x-gz.x,foe.y-gz.y,dt,0.9);
  gz.beamTx=foe.x;gz.beamTy=foe.y;
  gz.beamAim=(gz.beamAim||0)*Math.max(0,1-dt*1.6);
 }
 if(gz.beamQueued)gzStartBeam();
 if(gz.act==="none"){
  gz.actT-=dt;
  var fdist=foe?Math.hypot(foe.x-gz.x,foe.y-gz.y):1e9;
  gz.beamCd=Math.max(0,(gz.beamCd||0)-dt);
  if(gz.actT<=0&&gz.x>4&&gz.x<W-4&&gz.y>4&&gz.y<H-4&&
     (!foe||fdist<16)){
   /* v6.43 (Shoma 21:33): all of his attacks. Close
      work -- bite, claw, tail, ram, stomp, roar --
      carries the fight; the beam is the trump card
      on a long cooldown because it burns him too.
      Against a foe in reach he bites, claws, rams and
      stomps; at range the beam answers if it is ready,
      otherwise he closes in roaring. */
   var pool=["bite","claw","tail","ram","stomp","claw",
             "bite","roar","tail","ram"];
   /* v6.61 (Shoma 23:32): a train in reach gets bitten,
      torn off the line and thrown */
   var trainNear=trainCars.some(function(tc){
    return tc.state==="drive"&&tc.x>-90&&
     Math.hypot(tc.x-gz.x,tc.y-gz.y)<6.5;});
   var nextAct;
   if(foe&&fdist>=9)
    nextAct=gz.beamCd<=0?"beam":"roar";
   else if(!foe&&gz.beamCd<=0&&(gz.actCount||0)%9===4)
    nextAct="beam";
   else if(trainNear&&!foe)nextAct="bite";
   else{
    nextAct=pool[(gz.actCount=(gz.actCount||0)+1)%pool.length];
    if(foe&&nextAct==="roar"&&fdist<7)nextAct="bite";
   }
   if(nextAct==="beam")gzStartBeam();
   else{
    gz.act=nextAct;gz.actPhase=0;gz.atkHitDone=false;
    gz.tailHitDone=false;
    gz.atkSide=(gz.atkSide||1)*-1;
    gz.actDur={tail:1.5,bite:trainNear?2.6:1.7,claw:1.4,ram:1.5,
               stomp:1.6,roar:3.1}[nextAct]||1.5;
    gz.biteCar=null;gz.biteThrown=false;
    msg={bite:"ゴジラの噛みつき",claw:"ゴジラの爪",
         tail:"ゴジラの尻尾なぎ払い",ram:"ゴジラの体当たり",
         stomp:"ゴジラの踏み潰し",roar:"ゴジラの咆哮"}[nextAct];
    updateStatus();
    if(nextAct==="roar"){
     gz.roarT=0;
     if(gzAudio.roar){
      try{gzAudio.roar.currentTime=0;}catch(e){}
      gzSetVol(gzAudio.roar,gzAudio.roarGain,1.0);
      var rp=gzAudio.roar.play();if(rp&&rp.catch)rp.catch(function(){});
     }
    }
   }
  }
  return;
 }
 gz.actPhase+=dt;
 if(gz.act==="beam"){
  var ph=gz.actPhase;
  gz.charge=Math.min(1,ph/GZ_BEAM.fin);
  /* inhale + compression: from all-fins-out to firing */
  gz.compress=ph<GZ_BEAM.fin?0:
   Math.min(1,(ph-GZ_BEAM.fin)/(GZ_BEAM.fire-GZ_BEAM.fin));
  /* sound order (Shoma 14:33): breath, fin snap-back,
     beam firing, explosion. */
  /* v6.23: each dorsal row lands with a small clank as
     it pops, pitch climbing toward the head, so the
     steps are audible as well as visible. */
  var rowsOut=0;
  while(rowsOut<16&&ph>=GZ_FIN_TIMES[rowsOut])rowsOut++;
  if(ph<GZ_BEAM.hold&&(gz.finRowSounded||0)<rowsOut){
   gz.finRowSounded=rowsOut;
   /* v6.40: each row lands with the scrape clipped
      from Shoma's video, louder and a touch higher as
      the rows climb toward the head; the old quiet
      clank stays only as fallback. */
   if(gzAudio.finBuf)
    gzPlayBuf(gzAudio.finBuf,
     (0.55+0.45*rowsOut/16)*gzScreenVol(gz.x,gz.y),
     0.94+rowsOut*0.012);
   else
    gzPlayBuf(gzAudio.crashBuf,
     0.28*gzScreenVol(gz.x,gz.y),1.7+rowsOut*0.07);
  }
  if(ph>=GZ_BEAM.fin&&!gz.breathSounded){
   gz.breathSounded=true;
   /* v6.40: the deep throat/chest inhale from the
      video, 2.6s, exactly the inhale span; the CC0
      breath stays as fallback. */
   if(gzAudio.inhaleBuf)
    gzPlayBuf(gzAudio.inhaleBuf,1.0*gzScreenVol(gz.x,gz.y),1.0);
   else
    gzPlayBuf(gzAudio.breathBuf,0.95*gzScreenVol(gz.x,gz.y),0.92);
  }
  if(ph<GZ_BEAM.hold&&rnd()<dt*2.2){
   var back2=0.6+rnd()*3.4;
   gzSpawnDust(gz.x-gz.hx*back2+(rnd()-0.5)*1.4,
               gz.y-gz.hy*back2+(rnd()-0.5)*1.4,1,false);
  }
  if(ph>=GZ_BEAM.hold&&!gz.snapped){
   gz.snapped=true;
   gz.shake=Math.min(2.2,gz.shake+1.05);
   /* v6.42: the gachan clipped from Shoma's video -- the
      low impact as every fin slams back at once. The
      layered crash/step stay underneath as weight, and
      as the whole sound if the clip cannot be fetched. */
   if(gzAudio.gachanBuf)
    gzPlayBuf(gzAudio.gachanBuf,1.0*gzScreenVol(gz.x,gz.y),1.0);
   gzPlayBuf(gzAudio.crashBuf,0.75*gzScreenVol(gz.x,gz.y),1.5);
   gzPlayBuf(gzAudio.crashBuf,0.45*gzScreenVol(gz.x,gz.y),2.3,0.02);
   gzPlayBuf(gzAudio.stepBuf,0.70*gzScreenVol(gz.x,gz.y),0.55,0.07);
   if(gzAudio.theme)gzAudio.themeFade={to:0,t:0,keep:true}; /* silence */
  }
  if(ph>=GZ_BEAM.fire&&!gz.beamSounded){
   gz.beamSounded=true;
   /* v6.13: the arch-to-hunch snap lands in the ground */
   gz.shake=Math.max(gz.shake,0.45*gzScreenVol(gz.x,gz.y));
   /* v6.42: the beam sound clipped from Shoma's video,
      trimmed to the fire->tail span so it runs until
      the last of the stream reaches the target; the old
      beam sample is the fallback. */
   gz.beamVoice=gzPlayBuf(gzAudio.beamClipBuf||gzAudio.beamBuf,
    0.92*gzScreenVol(gz.x,gz.y),1.0,0,
    {priority:true,direct:!!gzAudio.beamClipBuf});
   /* v6.07: the theme stays down through impact and the
      stillness; it returns only with the explosion. */
  }
  gzBeamWake(ph,dt); /* v6.10: corridor buildings blow away */
  if(ph>=GZ_BEAM.tail&&!gz.beamCut){
   /* fully expelled: cut the beam sound with the shaft */
   gz.beamCut=true;
   if(gz.beamVoice&&gzAudio.ctx){
    try{
     var vg=gz.beamVoice.gain.gain,vt=gzAudio.ctx.currentTime;
     vg.cancelScheduledValues(vt);
     vg.setValueAtTime(vg.value,vt);
     vg.linearRampToValueAtTime(0,vt+0.08);
     gz.beamVoice.src.stop(vt+0.10);
    }catch(e){}
    gz.beamVoice=null;
   }
  }
  if(ph>=GZ_BEAM.boom&&!gz.beamBoomed){
   /* v6.07: the delayed explosion, after the stillness */
   gz.beamBoomed=true;
   gzBlastAt(gz.beamTx,gz.beamTy,5.4,3.2,true,gz,20); /* v6.12 wider */
   gz.shake=Math.min(2.4,gz.shake+0.85);
   if(gz.themeOn){
    if(gzAudio.theme&&gzAudio.theme.paused)gzThemeStart();
    else if(gzAudio.theme)gzAudio.themeFade={to:0.55,t:0};
   }
  }
 }else if(gz.act==="tail"){
  var k=gz.actPhase/gz.actDur;
  gz.tailSweep=Math.sin(Math.min(1,k)*Math.PI)*1.9;
  if(k>0.32&&k<0.72&&!gz.tailHitDone){
   gz.tailHitDone=true;kaijuMeleeHit(gz,6.8,14);
  }
  if(k>0.32&&k<0.72){
   /* tail arc behind him flattens what it passes through;
      v6.42 scaled to the doubled body (was still sweeping
      a 2.3-tile arc inside his own silhouette) */
   var bx=gz.x-gz.hx*4.6+(-gz.hy)*gz.tailSweep*1.6,
       by=gz.y-gz.hy*4.6+(gz.hx)*gz.tailSweep*1.6;
   vehicleShock(bx,by,4.4,2.0,"godzilla");
   gzCrushAt(bx,by,3.0);
   var cx=Math.round(bx),cy=Math.round(by);
   for(var yy=cy-3;yy<=cy+3;yy++)for(var xx=cx-3;xx<=cx+3;xx++){
    var a=tile(xx,yy);if(!a||!a.b)continue;
    var key=xx+","+yy;if(gzHit[key])continue;
    if(Math.hypot(xx+0.5-bx,yy+0.5-by)>2.7)continue;
    var px=(-gz.hy),py=(gz.hx);
    gzAddHit(xx,yy,a,px,py,{source:"tail",power:0.86});
    gzSpawnDebris(xx+0.5,yy+0.5,10,4.4,40);
    gzSpawnDust(xx+0.5,yy+0.5,4,true);
    gz.shake=Math.min(1.8,gz.shake+0.85*gzScreenVol(xx,yy));
    gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(xx,yy),0.9+rnd()*0.14);
   }
  }
 }else if(gz.act==="bite"){
  /* v6.61: grab a train car in his teeth, shake it
     loose from the line and fling it away */
  if(gz.actPhase>=0.82&&!gz.atkHitDone&&!gz.biteCar){
   var bp0=gzAtkFront(3.6,0);
   var best=null,bd=4.2;
   trainCars.forEach(function(tc){
    if(tc.state!=="drive"||tc.x<-90)return;
    var d=Math.hypot(tc.x-bp0[0],tc.y-bp0[1]);
    if(d<bd){bd=d;best=tc;}
   });
   if(best){
    gz.biteCar=best;best.state="held";best.heldT=0;
    trainSpeed=0;
    gzSpawnDebris(best.x,best.y,14,4.4,42);
    gzSpawnDust(best.x,best.y,10,true);
    gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(best.x,best.y),0.7);
    gz.shake=Math.min(2.0,gz.shake+0.7);
    msg="電車に噛み付いた";updateStatus();
   }
  }
  if(gz.biteCar){
   var bc=gz.biteCar;
   var bp1=gzAtkFront(3.4,0);
   var lift=smooth01((gz.actPhase-0.82)/0.7);
   bc.x=bp1[0]+Math.sin(gz.actPhase*22)*0.22*lift;
   bc.y=bp1[1]+Math.cos(gz.actPhase*19)*0.22*lift;
   bc.z=4+52*lift;
   bc.ang=Math.atan2(gz.hy,gz.hx)+Math.sin(gz.actPhase*16)*0.35*lift;
   if(gz.actPhase>=2.05&&!gz.biteThrown){
    gz.biteThrown=true;
    bc.state="air";bc.wreckAge=0;
    var side=(gz.atkSide||1);
    bc.vx=gz.hx*5.5+(-gz.hy)*side*4.2;
    bc.vy=gz.hy*5.5+(gz.hx)*side*4.2;
    bc.vz=52;bc.vr=(rnd()-0.5)*7;bc.rot=0;
    bc.burn=Math.max(bc.burn,5+rnd()*5);bc.blastCd=1.6;
    gzSpawnDebris(bc.x,bc.y,12,4,40);
    gzPlayBuf(gzAudio.crashBuf,0.9*gzScreenVol(bc.x,bc.y),0.62);
    gz.shake=Math.min(2.1,gz.shake+0.8);
    msg="電車をちぎってぶっ飛ばした";updateStatus();
    gz.biteCar=null;
   }
  }
  if(gz.actPhase>=0.82&&!gz.atkHitDone){
   gz.atkHitDone=true;
   var bp=gzAtkFront(3.6,0);
   gzAtkHit(bp[0],bp[1],2.3,gz.hx,gz.hy,
    {source:"bite",power:0.92,crush:true,throwVeh:true,
     shake:1.0,rate:0.78});
   gzPlayBuf(gzAudio.stepBuf,0.7*gzScreenVol(bp[0],bp[1]),0.62);
   kaijuMeleeHit(gz,7.2,18);
  }
 }else if(gz.act==="claw"){
  if(gz.actPhase>=0.72&&!gz.atkHitDone){
   gz.atkHitDone=true;
   var cp=gzAtkFront(3.0,(gz.atkSide||1)*1.7);
   var cdx=gz.hx*0.5+(-gz.hy)*(-(gz.atkSide||1)),
       cdy=gz.hy*0.5+(gz.hx)*(-(gz.atkSide||1));
   gzAtkHit(cp[0],cp[1],2.5,cdx,cdy,
    {source:"claw",power:0.88,throwVeh:true,shake:0.85,rate:1.15});
   if(gzAudio.finBuf)
    gzPlayBuf(gzAudio.finBuf,0.8*gzScreenVol(cp[0],cp[1]),1.35);
   kaijuMeleeHit(gz,6.8,13);
  }
 }else if(gz.act==="ram"){
  /* the lunge itself: the whole mass steps into it */
  if(gz.actPhase>0.45&&gz.actPhase<0.90){
   var foe2=kaijuFoe(gz);
   var fd2=foe2?Math.hypot(foe2.x-gz.x,foe2.y-gz.y):99;
   if(fd2>4.6){gz.x+=gz.hx*dt*3.4;gz.y+=gz.hy*dt*3.4;
    gz.phase+=dt*2.2;}
  }
  if(gz.actPhase>=0.82&&!gz.atkHitDone){
   gz.atkHitDone=true;
   var rp2=gzAtkFront(3.1,0);
   gzAtkHit(rp2[0],rp2[1],3.0,gz.hx,gz.hy,
    {source:"ram",power:1,crush:true,throwVeh:true,
     shake:1.25,rate:0.66,vol:1.0});
   gzPlayBuf(gzAudio.stepBuf,1.0*gzScreenVol(rp2[0],rp2[1]),0.58);
   kaijuMeleeHit(gz,7.0,16);
  }
 }else if(gz.act==="stomp"){
  if(gz.actPhase>=0.85&&!gz.atkHitDone){
   gz.atkHitDone=true;
   var sp=gzAtkFront(1.5,(gz.atkSide||1)*1.35);
   vehicleCrush(sp[0],sp[1],2.0,"godzilla");
   gzAtkHit(sp[0],sp[1],2.4,gz.hx,gz.hy,
    {source:"stomp",power:1,crush:true,shake:1.35,
     rate:0.60,vol:1.0,alwaysSnd:true});
   gzPlayBuf(gzAudio.stepBuf,1.0*gzScreenVol(sp[0],sp[1]),0.55);
   gzPrints.push({x:sp[0],y:sp[1],
    ang:Math.atan2(gz.hy,gz.hx),life:0,kind:"godzilla",
    side:gz.atkSide||1});
   kaijuMeleeHit(gz,5.6,10);
  }
 }else if(gz.act==="roar"){
  if(gz.actPhase>=0.65&&!gz.atkHitDone){
   gz.atkHitDone=true;
   /* the shock of it: glass and weak buildings near
      him give way, cars are thrown and panic */
   gzAtkHit(gz.x,gz.y,6.2,gz.hx,gz.hy,
    {source:"roar",power:0.55,weakOnly:true,
     shockVeh:1.7,shake:0.9,rate:0.7,alwaysSnd:true});
   kaijuMeleeHit(gz,7.5,4);
  }
 }
 if(gz.actPhase>=gz.actDur){
  var wasBeam=gz.act==="beam";
  gz.act="none";gz.actPhase=0;gz.charge=0;gz.tailSweep=0;
  gz.compress=0;gz.snapped=false;gz.breathSounded=false;
  /* the shot burns him too: no rapid fire */
  if(wasBeam)gz.beamCd=26+rnd()*14; /* trump card, not a hose */
  gz.actT=wasBeam?(kaijuFoe(gz)?3+rnd()*2:5+rnd()*3)
                 :(kaijuFoe(gz)?1.6+rnd()*1.6:3.5+rnd()*3);
 }
}
/* v5.94: colour along the cooling timeline. Stops are
   [seconds, [r,g,b]]; the blast runs white -> yellow ->
   orange -> brown and never jumps. */
function gzBlastCol(age,stops,alpha){
 var a=stops[0],b=stops[stops.length-1];
 for(var i=0;i<stops.length-1;i++){
  if(age>=stops[i][0]&&age<=stops[i+1][0]){a=stops[i];b=stops[i+1];break;}
 }
 var k=b[0]>a[0]?Math.max(0,Math.min(1,(age-a[0])/(b[0]-a[0]))):0;
 return "rgba("+Math.round(a[1][0]+(b[1][0]-a[1][0])*k)+","+
  Math.round(a[1][1]+(b[1][1]-a[1][1])*k)+","+
  Math.round(a[1][2]+(b[1][2]-a[1][2])*k)+","+
  Math.max(0,Math.min(1,alpha)).toFixed(3)+")";
}
/* v5.94: cap centre height over the blast timeline --
   born inside the fireball, then rises slowly and hangs */
function gzCapZ(age,baseZ){
 return baseZ+38+150*smooth01((age-1.0)/7.5);
}
function gzFirePoint(x,y,z){
 var s=proj(x,y,z);
 /* top view ignores z in proj(); lift the column on
    screen so the rise still reads from above */
 if(viewMode==="top"&&!(typeof gl3!=="undefined"&&gl3.on))
  s[1]-=z*cam.zoom;
 return s;
}
/* v5.94 (Shoma 14:39): the impact core blows out white,
   drawn on the label layer over the town and the name
   plates; the layer is cleared every frame so no white
   can be left behind.
   v6.56 (Shoma 22:54): the town-wide white film is gone
   ("昼のようではない。白身がかかってるだけこれは").
   The flash now removes the night in cityEnv() itself,
   so streets, roofs and walls render in their daylight
   colours with daylight shading for an instant, then
   the fireball light takes over as darkness returns. */
/* v6.57 (Shoma 23:02): blue-white light must not be
   drawn as shapes -- no stacked circles, thick hard
   strokes or irregular polygons with a visible edge.
   Real light falls off smoothly and has no boundary.
   One pre-rendered sprite per colour carries a smooth
   exponential (gaussian-like) falloff sampled finely
   enough that no step or rim can be seen; every glow
   in the town -- dorsal emission, beam halo, mouth,
   impact, flash core, fireball light and the light
   thrown on the night town -- is that sprite scaled,
   added with "lighter" so overlaps bloom instead of
   stacking as separate shapes. */
var _gzGlowSprites={};
function gzGlowSprite(rgb){
 if(_gzGlowSprites[rgb])return _gzGlowSprites[rgb];
 if(typeof document==="undefined")return null;
 var S=256,cv=document.createElement("canvas");
 cv.width=S;cv.height=S;
 var c=cv.getContext("2d");
 var g=c.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
 for(var i=0;i<=40;i++){
  var t=i/40;
  var a=Math.exp(-4.6*t*t)*(1-t*t*0.55);
  if(t>=1)a=0;
  g.addColorStop(t,"rgba("+rgb+","+a.toFixed(4)+")");
 }
 c.fillStyle=g;c.fillRect(0,0,S,S);
 _gzGlowSprites[rgb]=cv;
 return cv;
}
function gzSoftGlow(c,x,y,rx,ry,rgb,alpha){
 if(rx<0.6||ry<0.4||alpha<=0.003)return;
 var sp=gzGlowSprite(rgb);
 c.save();
 c.globalCompositeOperation="lighter";
 c.globalAlpha=Math.min(1,alpha);
 if(sp)c.drawImage(sp,x-rx,y-ry,rx*2,ry*2);
 c.restore();
}
/* A stroke of light: a thin bright core whose shadow
   is the halo. The shadow blur is a true gaussian, so
   the corridor of light has no edge line at all. */
function gzSoftStroke(c,build,rgb,alpha,width,blur){
 if(alpha<=0.003||width<=0)return;
 c.save();
 c.globalCompositeOperation="lighter";
 c.lineCap="round";c.lineJoin="round";
 c.strokeStyle="rgba("+rgb+","+Math.min(1,alpha).toFixed(3)+")";
 c.shadowColor="rgba("+rgb+","+Math.min(1,alpha*1.6).toFixed(3)+")";
 c.shadowBlur=Math.max(0,blur);
 c.lineWidth=width;
 build();c.stroke();
 c.restore();
}
function gzFlashBlob(cx,cy,rx,ry,seed,alpha){
 /* impact core: light, not a white polygon */
 gzSoftGlow(lctx,cx,cy,rx*1.55,ry*1.55,"255,255,255",alpha*0.85);
 gzSoftGlow(lctx,cx,cy,rx*0.72,ry*0.72,"235,248,255",alpha*0.55);
}
function gzDrawFlash(){
 for(var i=0;i<gzFire.length;i++){
  var p=gzFire[i];
  if(p.kind!=="flash"||p.life<0)continue;
  var t=p.life;
  /* v6.56 (Shoma 22:54): no white film over the town.
     The flash lifts the night itself in cityEnv(), so
     the town is drawn in daylight colours and shading;
     only the impact core below stays white. */
  /* the impact point itself stays white longest */
  var ca=t<0.20?1:Math.exp(-(t-0.20)*5.5);
  if(ca<0.01)continue;
  var s=gzFirePoint(p.x,p.y,p.z+14);
  var cr=TW()*(1.4+3.4*(1-Math.exp(-t*7)))*
         (0.72+0.28*(p.scale||1));
  var seed=(p.seed==null?7:p.seed*997.3);
  gzFlashBlob(s[0],s[1],cr,cr*0.82,seed,0.55*ca);
  gzFlashBlob(s[0],s[1],cr*0.72,cr*0.59,seed+41.3,0.75*ca);
  gzFlashBlob(s[0],s[1],cr*0.45,cr*0.37,seed+101,ca);
 }
}
/* v5.99 (Shoma 2026-12-15 15:07): explosion and mushroom
   cloud rebuilt from grain, smoke and dust. No filled or
   stroked ellipse, no disc, no radial-gradient ball: every
   puff is an irregular seeded blob with ash/cinder grain,
   flame is tongues, the shockwave is a broken ring of
   dust clumps. */
function gzNoise(seed){
 var n=Math.sin(seed*127.1+311.7)*43758.5453;
 return n-Math.floor(n);
}
function gzSmokePath(cx,cy,rx,ry,seed){
 var n=13,pts=[];
 for(var i=0;i<n;i++){
  var a=i/n*Math.PI*2;
  var w=0.68+0.58*gzNoise(seed+i*3.17);
  var squash=1+0.16*Math.sin(a*2+seed);
  pts.push([cx+Math.cos(a)*rx*w,
            cy+Math.sin(a)*ry*w*squash]);
 }
 ctx.beginPath();
 var mx=(pts[n-1][0]+pts[0][0])/2,my=(pts[n-1][1]+pts[0][1])/2;
 ctx.moveTo(mx,my);
 for(var j=0;j<n;j++){
  var q=pts[j],r=pts[(j+1)%n];
  ctx.quadraticCurveTo(q[0],q[1],(q[0]+r[0])/2,(q[1]+r[1])/2);
 }
 ctx.closePath();
}
/* v6.62 (Shoma 23:37): the mushroom cloud read as an
   assembly of flat shapes -- cheap and false. Root
   cause: every puff was one uniformly filled irregular
   polygon with a hard edge. Smoke is now a density
   field: a pre-rendered fbm-noise sprite whose alpha
   is the density and whose shading comes from the
   density gradient (a fake normal lit from one side),
   so a puff has a lit face, a dark belly and no rim.
   Puffs layer two or three rotated sprites at
   different scales; overlaps merge into one mass of
   smoke and fire instead of stacking as shapes.
   Sprites are cached per quantized colour / seed /
   light side. light: 0 = lit from above (day smoke),
   1 = lit from below (fire under the cap). */
var _smokeSprites={},_smokeSpriteKeys=[];
function _smokeHash(ix,iy,seed){
 var n=Math.sin(ix*127.1+iy*311.7+seed*74.7)*43758.5453;
 return n-Math.floor(n);
}
function _smokeNoise(x,y,seed){
 var ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
 var ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
 var a=_smokeHash(ix,iy,seed),b=_smokeHash(ix+1,iy,seed),
     c=_smokeHash(ix,iy+1,seed),d=_smokeHash(ix+1,iy+1,seed);
 return a+(b-a)*ux+(c-a)*uy+(a-b-c+d)*ux*uy;
}
function _smokeFbm(x,y,seed){
 var v=0,amp=0.55,f=1;
 for(var o=0;o<5;o++){
  v+=amp*_smokeNoise(x*f,y*f,seed+o*17.3);
  f*=2.13;amp*=0.55;
 }
 return v;
}
function gzSmokeSprite(rgb,seed,light){
 var parts=rgb.split(",");
 var r=+parts[0],g=+parts[1],b=+parts[2];
 var qr=Math.round(r/14)*14,qg=Math.round(g/14)*14,
     qb=Math.round(b/14)*14;
 var sd=Math.abs(Math.floor(seed))%4;
 var key=qr+","+qg+","+qb+"|"+sd+"|"+(light?1:0);
 var hit=_smokeSprites[key];
 if(hit)return hit;
 if(typeof document==="undefined")return null;
 var S=192,cv=document.createElement("canvas");
 cv.width=S;cv.height=S;
 var c=cv.getContext("2d");
 var img=c.createImageData(S,S),px=img.data;
 var dens=new Float32Array(S*S);
 var baseSeed=sd*31.7+7.1;
 for(var y=0;y<S;y++)for(var x=0;x<S;x++){
  var u=x/S*2-1,v=y/S*2-1;
  var rad=Math.sqrt(u*u+v*v);
  /* domain-warped fbm: billows fold into each other */
  var wx=_smokeFbm(u*1.6+5.2,v*1.6+1.3,baseSeed+40);
  var wy=_smokeFbm(u*1.6+9.1,v*1.6+7.7,baseSeed+80);
  var n=_smokeFbm(u*2.3+wx*1.9,v*2.3+wy*1.9,baseSeed);
  var fall=Math.max(0,1-rad*rad);
  var d=Math.pow(Math.max(0,n*1.25-0.18),1.35)*
        Math.pow(fall,0.72);
  dens[y*S+x]=Math.min(1,d*1.9);
 }
 var lx=-0.45,ly=light?0.85:-0.85,lz=0.62;
 var ll=Math.hypot(lx,ly,lz);lx/=ll;ly/=ll;lz/=ll;
 for(var y2=0;y2<S;y2++)for(var x2=0;x2<S;x2++){
  var i=y2*S+x2,d2=dens[i];
  if(d2<=0.003)continue;
  var gx=(dens[y2*S+Math.min(S-1,x2+2)]-
          dens[y2*S+Math.max(0,x2-2)])*2.6;
  var gy=(dens[Math.min(S-1,y2+2)*S+x2]-
          dens[Math.max(0,y2-2)*S+x2])*2.6;
  /* fake normal from the density gradient */
  var nx=-gx,ny=-gy,nz=1;
  var nl=Math.hypot(nx,ny,nz);nx/=nl;ny/=nl;nz/=nl;
  var diff=Math.max(0,nx*lx+ny*ly+nz*lz);
  var shade=0.34+0.95*Math.pow(diff,1.25);
  /* dense core reads darker than the lit skin */
  shade*=1-0.30*Math.min(1,d2);
  var o=i*4;
  px[o]=Math.min(255,qr*shade+18*diff);
  px[o+1]=Math.min(255,qg*shade+15*diff);
  px[o+2]=Math.min(255,qb*shade+12*diff);
  px[o+3]=Math.min(255,d2*255);
 }
 c.putImageData(img,0,0);
 _smokeSprites[key]=cv;_smokeSpriteKeys.push(key);
 if(_smokeSpriteKeys.length>180){
  var old=_smokeSpriteKeys.splice(0,40);
  old.forEach(function(k){delete _smokeSprites[k];});
 }
 return cv;
}
function gzSmokeBlob(cx,cy,rx,ry,seed,alpha,rgb,grain,light){
 if(rx<0.6||alpha<=0.003)return;
 var layers=rx<15?1:(rx<42?2:3);
 ctx.save();
 for(var li=0;li<layers;li++){
  var sp=gzSmokeSprite(rgb,seed+li*13.7,light);
  if(!sp)break;
  var sc=li===0?1:(li===1?0.72:0.5);
  var ox=(gzNoise(seed+li*7.9)-0.5)*rx*0.55;
  var oy=(gzNoise(seed+li*11.3)-0.5)*ry*0.55-
         (li===2?ry*0.16:0);
  ctx.save();
  ctx.globalAlpha=Math.min(1,alpha*(li===0?0.92:
                    li===1?0.62:0.5));
  ctx.translate(cx+ox,cy+oy);
  ctx.rotate(gzNoise(seed+li*3.1)*6.283);
  ctx.drawImage(sp,-rx*sc*1.18,-ry*sc*1.18,
                rx*sc*2.36,ry*sc*2.36);
  ctx.restore();
 }
 ctx.restore();
}
/* Flame: additive teardrop density sprites, white core
   to red edge, tongues leaning and flickering with
   time -- a mass of fire, not flat leaf shapes. */
var _flameSprite=null;
function gzFlameSpriteMake(){
 if(_flameSprite)return _flameSprite;
 if(typeof document==="undefined")return null;
 var S=160,cv=document.createElement("canvas");
 cv.width=S;cv.height=S;
 var c=cv.getContext("2d");
 var img=c.createImageData(S,S),px=img.data;
 for(var y=0;y<S;y++)for(var x=0;x<S;x++){
  var u=x/S*2-1,v=y/S; /* v: 0 top .. 1 bottom */
  var width=0.16+0.62*Math.pow(v,0.8);
  var sway=0.30*Math.sin(v*5.2+1.2)*(1-v);
  var du=Math.abs(u-sway)/width;
  var n=_smokeFbm(u*2.6+3,v*3.4,91.7);
  var d=Math.max(0,1-du*du)*(0.45+0.75*n)*
        Math.pow(Math.sin(Math.PI*Math.min(1,v*1.06)),0.6);
  d=Math.min(1,d*1.5);
  if(d<=0.004)continue;
  /* colour by density and height: white -> yellow ->
     orange -> deep red at the licking edge */
  var heat=Math.min(1,d*0.85+v*0.35);
  var r=255,g,b;
  if(heat>0.82){g=246;b=214;}
  else if(heat>0.62){g=205;b=92;}
  else if(heat>0.42){g=138;b=34;}
  else{g=74;b=18;}
  var o=(y*S+x)*4;
  px[o]=r;px[o+1]=g;px[o+2]=b;
  px[o+3]=Math.min(255,d*255);
 }
 c.putImageData(img,0,0);
 _flameSprite=cv;
 return cv;
}
function gzFlameTongues(cx,cy,rx,ry,seed,alpha,count){
 if(alpha<=0.01)return;
 var sp=gzFlameSpriteMake();
 if(!sp)return;
 count=count||9;
 var tNow=(typeof performance!=="undefined"?
   performance.now()/1000:0);
 ctx.save();
 ctx.globalCompositeOperation="lighter";
 for(var i=0;i<count;i++){
  var a=(i/count)*6.283+gzNoise(seed+i*2.9)*0.45;
  var bx=cx+Math.cos(a)*rx*0.5,
      by=cy+Math.sin(a)*ry*0.42;
  var flick=0.82+0.30*Math.sin(tNow*11+seed+i*2.39)+
            0.14*Math.sin(tNow*23+i*5.1);
  var len=ry*(0.85+0.85*gzNoise(seed+i*6.13))*flick;
  var w=rx*(0.30+0.24*gzNoise(seed+i*4.71));
  ctx.save();
  ctx.globalAlpha=Math.min(1,alpha*0.85);
  ctx.translate(bx,by);
  ctx.rotate(Math.cos(a)*0.38+
    0.10*Math.sin(tNow*7+i*1.7));
  ctx.drawImage(sp,-w,-len,w*2,len*1.12);
  ctx.restore();
 }
 /* white-hot heart where the tongues root */
 gzSoftGlow(ctx,cx,cy+ry*0.10,rx*0.62,ry*0.42,
  "255,226,150",alpha*0.55);
 ctx.restore();
}

function gzDrawFire(){
 var order={ripple:-1,omen:0,disc:0,stem2:1,stem:1,flame:2,ball:3,cap2:4,cap:4,ring:0,heliBoom:5};
 var smokeBlue=(gz.act==="beam"&&gz.actPhase>=GZ_BEAM.fire&&
   gz.actPhase<=GZ_BEAM.tail)?0.45:0;
 function rgbOf(age,stops){
  var a=stops[0],b=stops[stops.length-1];
  for(var i=0;i<stops.length-1;i++){
   if(age>=stops[i][0]&&age<=stops[i+1][0]){a=stops[i];b=stops[i+1];break;}
  }
  var k=b[0]>a[0]?Math.max(0,Math.min(1,(age-a[0])/(b[0]-a[0]))):0;
  var r=a[1][0]+(b[1][0]-a[1][0])*k;
  var g=a[1][1]+(b[1][1]-a[1][1])*k;
  var bl=a[1][2]+(b[1][2]-a[1][2])*k;
  r+=(90-r)*smokeBlue;g+=(170-g)*smokeBlue;bl+=(255-bl)*smokeBlue;
  return Math.round(r)+","+Math.round(g)+","+Math.round(bl);
 }
 gzFire.slice().sort(function(a,b){
  return (order[a.kind]||2)-(order[b.kind]||2)||(a.z||0)-(b.z||0);
 }).forEach(function(p){
  if(p.life<0||p.kind==="flash")return;
  /* v6.62: in the 3D town the fireball / stem / cap /
     flames are density billboards in the depth buffer */
  if(typeof gl3!=="undefined"&&gl3.on&&
     (p.kind==="ball"||p.kind==="stem2"||
      p.kind==="cap2"||p.kind==="flame"))return;
  var seed=(p.seed==null?((p.x||p.ox||0)*12.3+(p.y||p.oy||0)*7.7)
                        :p.seed*997.3);
  if(p.kind==="swell"||p.kind==="splash"||p.kind==="ripple"){
   /* v6.61 (Shoma 23:26): ripples and spray. A ripple
      is several broken foam fronts expanding at
      different rates and thinning as they go -- never
      one clean ellipse. Spray is droplets on ballistic
      arcs (streaked along their velocity) over soft
      mist masses, falling back into foam. Colour
      follows the hour: white-blue by day, warm at
      twilight, dim blue at night. */
   var sAge=p.life/p.max;
   var envW=cityEnv();
   var foamW=function(a){
    var r=235+20*envW.twilight-72*envW.night,
        g=246+2*envW.twilight-42*envW.night,
        b=250-62*envW.twilight-14*envW.night;
    return "rgba("+Math.round(r)+","+Math.round(g)+","+
     Math.round(b)+","+Math.max(0,Math.min(1,a)).toFixed(3)+")";
   };
   var sp2=gzFirePoint(p.x,p.y,p.z+2);
   var squash=viewMode==="top"?0.92:0.42;
   function rippleFront(rad,alpha,width,sd){
    /* v6.61 (Shoma 23:34): a ripple is the surface
       moving, not a shape placed on it -- foam flecks
       scattered through a ragged band, density and
       brightness falling off across the band, the front
       itself uneven in every direction. */
    ctx.lineCap="round";
    var flecks=Math.max(26,Math.round(rad/TW()*46));
    for(var fi=0;fi<flecks;fi++){
     var fh=gzNoise(sd+fi*4.9);
     if(fh<0.22)continue;
     var fa=gzNoise(sd+fi*1.37)*6.283;
     var band=(gzNoise(sd+fi*2.71)-0.5)*0.46;
     var fr=rad*(1+band)*(0.90+0.20*gzNoise(sd+Math.floor(fa*4.5)*7.3));
     var fall=1-Math.abs(band)*1.7;
     if(fall<=0.05)continue;
     var cx3=sp2[0]+Math.cos(fa)*fr;
     var cy3=sp2[1]+Math.sin(fa)*fr*squash;
     var tang=fa+Math.PI/2+(gzNoise(sd+fi*6.1)-0.5)*0.7;
     var fl=TW()*(0.05+0.13*gzNoise(sd+fi*3.3))*Math.min(1.6,rad/TW()*0.5+0.5);
     ctx.strokeStyle=foamW(alpha*fall*(0.25+0.75*fh));
     ctx.lineWidth=Math.max(0.7,width*(0.5+0.8*gzNoise(sd+fi*8.7))*fall);
     ctx.beginPath();
     ctx.moveTo(cx3-Math.cos(tang)*fl,cy3-Math.sin(tang)*fl*squash);
     ctx.quadraticCurveTo(cx3,cy3-TW()*0.012,
      cx3+Math.cos(tang)*fl,cy3+Math.sin(tang)*fl*squash);
     ctx.stroke();
    }
    /* churned water inside the front */
    for(var ci2=0;ci2<flecks*0.5;ci2++){
     var ch2=gzNoise(sd+900+ci2*5.3);
     if(ch2<0.45)continue;
     var ca2=gzNoise(sd+900+ci2*1.91)*6.283;
     var cr2=rad*Math.sqrt(gzNoise(sd+900+ci2*2.47))*0.92;
     var px3=sp2[0]+Math.cos(ca2)*cr2;
     var py3=sp2[1]+Math.sin(ca2)*cr2*squash;
     ctx.strokeStyle=foamW(alpha*0.34*ch2);
     ctx.lineWidth=Math.max(0.6,width*0.6);
     ctx.beginPath();ctx.moveTo(px3-TW()*0.05,py3);
     ctx.lineTo(px3+TW()*0.06,py3-TW()*0.008);ctx.stroke();
    }
   }
   if(p.kind==="ripple"){
    var rFade=Math.min(1,p.life/0.3)*(1-smooth01((sAge-0.45)/0.55));
    if(rFade<=0.01)return;
    var rBase=TW()*(p.scale||1.6)*(p.strength||0.7);
    for(var rf=0;rf<3;rf++){
     var lag=rf*0.16;
     var rp=Math.max(0,(sAge-lag)/(1-lag));
     if(rp<=0)continue;
     var rr2=rBase*(0.25+1.55*(1-Math.exp(-rp*2.6)));
     rippleFront(rr2,(0.55-rf*0.15)*rFade*(1-rp*0.55),
      Math.max(1,TW()*0.05)*(1-rf*0.22),seed+rf*331);
    }
    return;
   }
   var sFade=Math.min(1,p.life/0.25)*(1-smooth01((sAge-0.6)/0.4));
   if(sFade<=0.01)return;
   var big=p.kind==="splash";
   var pScale=p.scale==null?1:p.scale;
   var sr=TW()*pScale*(big?(2.0+5.2*sAge)*(0.45+0.55*(p.strength||1)):(0.8+2.2*sAge)*(0.5+(p.strength||0.5)));
   /* foam fronts spreading on the surface */
   rippleFront(sr,0.62*sFade,Math.max(1.1,TW()*0.055),seed);
   rippleFront(sr*0.68,0.42*sFade,Math.max(1,TW()*0.045),seed+517);
   if(big)rippleFront(sr*1.28,0.30*sFade,
    Math.max(1,TW()*0.04),seed+1031);
   /* mist masses of rising water */
   var drops=Math.round((big?54:16)*Math.max(0.35,pScale));
   for(var di=0;di<drops;di++){
    var da=gzNoise(seed+di*7.3)*6.283;
    var dd=Math.sqrt(gzNoise(seed+di*3.1))*sr*(big?0.85:0.6);
    var rise=(big?300:52)*pScale*(0.35+gzNoise(seed+di*5.7))*
      Math.sin(Math.min(1,sAge*1.15)*Math.PI)*cam.zoom;
    gzSmokeBlob(sp2[0]+Math.cos(da)*dd,
     sp2[1]+Math.sin(da)*dd*squash-rise,
     TW()*(big?0.52:0.22)*Math.max(0.5,pScale),
     TW()*(big?0.58:0.20)*Math.max(0.5,pScale),
     seed+di*13.7,(big?0.34:0.28)*sFade,
     di%3?"225,242,250":"170,215,240",0.55);
   }
   /* droplets on ballistic arcs, streaked along
      their fall; they land back into the foam */
   if(big&&cam.zoom>=0.24){
    var nd=Math.round(90*Math.max(0.35,pScale));
    ctx.lineCap="round";
    for(var ni=0;ni<nd;ni++){
     var na=gzNoise(seed+ni*11.3)*6.283;
     var nsp=(0.25+0.75*gzNoise(seed+ni*5.9));
     var nAge=Math.min(1,sAge*(1.15+0.5*gzNoise(seed+ni*7.7)));
     var nx=sp2[0]+Math.cos(na)*sr*0.92*nsp*nAge;
     var ny=sp2[1]+Math.sin(na)*sr*0.92*nsp*nAge*squash
       -(big?340:60)*pScale*nsp*4*nAge*(1-nAge)*cam.zoom;
     var vy2=(big?340:60)*pScale*nsp*4*(1-2*nAge)*cam.zoom;
     var vx2=Math.cos(na)*sr*0.92*nsp;
     var vl=Math.hypot(vx2,vy2)||1;
     var streak=TW()*(0.05+0.10*nsp);
     ctx.strokeStyle=foamW(0.55*sFade*(1-nAge*0.5));
     ctx.lineWidth=Math.max(0.8,TW()*0.028);
     ctx.beginPath();ctx.moveTo(nx,ny);
     ctx.lineTo(nx-vx2/vl*streak,ny+vy2/vl*streak);ctx.stroke();
    }
   }
   if(big&&pScale>0.8){
    /* central column of the water explosion */
    for(var ci=0;ci<10;ci++){
     var ch=(ci/10)*330*Math.sin(Math.min(1,sAge*1.2)*Math.PI)*cam.zoom;
     gzSmokeBlob(sp2[0]+(gzNoise(seed+ci*9)-0.5)*TW()*0.7,
      sp2[1]-ch,TW()*(0.95-ci*0.07),TW()*0.66,
      seed+900+ci*21,0.52*sFade,"235,247,252",0.5);
    }
   }
  }else if(p.kind==="heliBoom"){
   var hAge=p.life/p.max;
   var hFade=Math.min(1,p.life/0.08)*(1-smooth01((hAge-0.35)/0.65));
   if(hFade<=0.01)return;
   var hp3=gzFirePoint(p.x,p.y,p.z);
   var hr=TW()*(0.55+2.5*(1-Math.exp(-p.life*3.2)))*(p.strength||0.8);
   gzSoftGlow(ctx,hp3[0],hp3[1],hr*1.7,hr*1.45,
    "255,176,84",0.55*hFade);
   for(var hi=0;hi<16;hi++){
    var ha=gzNoise(seed+hi*7.9)*6.283;
    var hd=Math.sqrt(gzNoise(seed+hi*3.7))*hr;
    var hUp=p.life*(46+70*gzNoise(seed+hi*5.3))*cam.zoom
      -p.life*p.life*30*cam.zoom;
    gzSmokeBlob(hp3[0]+Math.cos(ha)*hd,
     hp3[1]+Math.sin(ha)*hd*0.55-hUp,
     TW()*(0.30+0.34*gzNoise(seed+hi*9.1)),
     TW()*(0.24+0.26*gzNoise(seed+hi*11.3)),
     seed+hi*23.7,0.62*hFade,
     hi%3?"255,190,96":(hi%3===1?"238,110,40":"92,82,76"),0.5);
   }
   /* burning wreckage streaks falling out of it */
   ctx.lineCap="round";
   for(var wi2=0;wi2<14;wi2++){
    var wa=gzNoise(seed+wi2*13.1)*6.283;
    var wd=(0.3+0.9*gzNoise(seed+wi2*6.3))*hr*p.life*1.6;
    var wx=hp3[0]+Math.cos(wa)*wd;
    var wy2=hp3[1]+Math.sin(wa)*wd*0.55
      +p.life*p.life*64*cam.zoom*(0.5+gzNoise(seed+wi2*4.9));
    ctx.strokeStyle="rgba(255,"+
      Math.round(150+80*gzNoise(seed+wi2))+",60,"+
      (0.75*hFade).toFixed(3)+")";
    ctx.lineWidth=Math.max(1,TW()*0.035);
    ctx.beginPath();ctx.moveTo(wx,wy2);
    ctx.lineTo(wx-Math.cos(wa)*TW()*0.22,
     wy2-TW()*0.30);ctx.stroke();
   }
  }else if(p.kind==="omen"){
   /* v6.26: dust shaken loose at the town edge by a
      footstep that is still outside the town */
   var oAge=p.life/p.max;
   var oFade=Math.min(1,p.life/0.18)*(1-smooth01((oAge-0.55)/0.45));
   if(oFade<=0.01)return;
   var os=gzFirePoint(p.x,p.y,p.z+4+oAge*16*(p.strength||0.5));
   var orx=TW()*(0.34+0.62*(p.strength||0.5))*(0.72+oAge*0.75);
   gzSmokeBlob(os[0],os[1],orx,orx*(viewMode==="top"?0.82:0.52),
    seed,0.30*oFade,"176,158,128",0.8);
   gzSmokeBlob(os[0]-orx*0.18,os[1]-orx*0.16,orx*0.62,
    orx*0.40,seed+43,0.24*oFade,"205,190,158",0.8);
  }else if(p.kind==="disc"){
   var dage=p.life;
   var dr=(0.45+3.15*(1-Math.exp(-dage*1.9)))*TW()*(p.scale||1);
   var ds=gzFirePoint(p.x,p.y,p.z+18+10*smooth01(dage/2));
   var alpha=0.72*Math.min(1,dage/0.12)*
     Math.max(0,1-Math.max(0,dage-1.8)/1.4);
   if(alpha<=0.01)return;
   var segs=44;
   for(var i=0;i<segs;i++){
    if(gzNoise(seed+i*9.17)<0.16+Math.min(0.4,dage*0.14))continue;
    var a=i/segs*6.283+gzNoise(seed+i)*0.09;
    var rad=dr*(0.86+0.27*gzNoise(seed+i*3.71));
    var cx=ds[0]+Math.cos(a)*rad;
    var cy=ds[1]+Math.sin(a)*rad*(viewMode==="top"?0.92:0.42);
    var pr=TW()*(0.11+0.16*gzNoise(seed+i*5.33))*
      (1+Math.min(1,dage)*0.55);
    gzSmokeBlob(cx,cy,pr,pr*0.56,seed+i*17.3,
     alpha*(0.42+0.58*gzNoise(seed+i*7.9)),
     i%4?"205,188,156":"242,232,208",0.9);
    if(i%3===0){
     ctx.fillStyle="rgba(74,56,38,"+(alpha*0.72)+")";
     ctx.fillRect(cx-pr*0.42,cy+pr*0.24,pr*0.52,
      Math.max(1,pr*0.15));
    }
   }
   /* inner torn dust, not a filled disc */
   for(var j=0;j<18;j++){
    var aa=gzNoise(seed+j*6.7)*6.283;
    var dd=Math.sqrt(gzNoise(seed+j*4.3))*dr*0.78;
    gzSmokeBlob(ds[0]+Math.cos(aa)*dd,
     ds[1]+Math.sin(aa)*dd*(viewMode==="top"?0.92:0.42),
     TW()*0.13,TW()*0.075,seed+500+j*23,alpha*0.30,
     "232,218,192",0.8);
   }
  }else if(p.kind==="ball"){
   /* v6.46 (Shoma 21:50): the blast still read small --
      fireball radius was ~2.6 tiles against a 5.4-tile
      destruction radius. Ball, ground light, shockwave
      disc, flash core and cap are now scaled so the
      visible explosion covers the ground it destroys.
      v6.45 (Shoma 21:47): after the white flash there
      must be a great explosion that itself glows --
      before, the ball was small, translucent and
      swallowed by the flash and the cap, so it read as
      flash -> mushroom with no explosion between. Now
      the fireball swells big from the impact point,
      stays near-opaque, white -> yellow -> orange,
      throws light on the ground around it, and only
      then cools into the rising cap. Irregular seeded
      lobes and flame tongues throughout -- no ellipse,
      no radial-gradient ball. */
   var bage=p.life;
   var bScale=0.72+0.28*(p.scale||1);
   var br=Math.max(2,(0.70+2.85*(1-Math.exp(-bage*1.15)))*TW()*bScale);
   var bs=gzFirePoint(p.x,p.y,p.z+14+78*smooth01(bage/3.8));
   var bFade=1-smooth01((bage-3.8)/1.4);
   if(bFade<=0)return;
   var flick=0.92+0.08*Math.sin(bage*37+seed);
   var outer=rgbOf(bage,[[0,[255,224,140]],[1.4,[252,168,52]],
    [2.8,[230,104,34]],[4.6,[150,66,32]]]);
   var mid=rgbOf(bage,[[0,[255,250,220]],[1.2,[255,226,120]],
    [2.6,[252,160,52]],[4.6,[210,92,36]]]);
   var core=rgbOf(bage,[[0,[255,255,255]],[1.0,[255,250,214]],
    [2.2,[255,224,112]],[3.6,[250,160,58]],[4.6,[228,108,42]]]);
   /* light thrown on the ground and dust around the
      impact point, strongest while the ball is white */
   var glowA=bFade*flick*Math.exp(-bage*0.85);
   if(glowA>0.02){
    var gs=gzFirePoint(p.x,p.y,p.z+4);
    /* light itself: smooth falloff, no blob edge */
    gzSoftGlow(ctx,gs[0],gs[1],br*2.35,br*1.02,
     "255,196,96",0.34*glowA);
    gzSoftGlow(ctx,gs[0],gs[1],br*1.55,br*0.68,
     "255,226,150",0.34*glowA);
    gzSoftGlow(ctx,bs[0],bs[1],br*2.05,br*1.72,
     "255,214,120",0.30*glowA);
    gzSoftGlow(ctx,bs[0],bs[1],br*1.45,br*1.22,
     "255,242,196",0.32*glowA);
   }
   gzSmokeBlob(bs[0],bs[1],br*0.88,br*0.76,seed,0.97*bFade,outer,1.0,1);
   for(var li=0;li<22;li++){
    var la=seed+li*2.39996+bage*0.22;
    var lr=br*(0.34+0.56*gzNoise(seed+li*7.7));
    gzSmokeBlob(bs[0]+Math.cos(la)*lr,
     bs[1]+Math.sin(la)*lr*0.82,
     br*(0.34+0.26*gzNoise(seed+li*3.9)),
     br*(0.27+0.20*gzNoise(seed+li*5.1)),
     seed+900+li*31,0.85*bFade,li%3?mid:outer,0.9,1);
   }
   gzSmokeBlob(bs[0]-br*0.13,bs[1]-br*0.16,br*0.66,br*0.53,
    seed+101,0.98*bFade,mid,0.9);
   gzSmokeBlob(bs[0]-br*0.08,bs[1]-br*0.22,br*0.40,br*0.32,
    seed+211,1.0*bFade*flick,core,0.65);
   if(bage<3.9)
    gzFlameTongues(bs[0],bs[1]+br*0.34,br*0.95,br*0.52,
     seed+307,bFade*(1-bage/4.2)*0.55,17);
  }else if(p.kind==="stem2"){
   var sage=p.life+p.delay;
   var prog=Math.max(0,Math.min(1,p.life/p.rise));
   var topZ=gzCapZ(sage,p.baseZ)-10,botZ=p.baseZ+4;
   var sz=botZ+(topZ-botZ)*Math.pow(prog,0.82);
   var sway=Math.sin(sage*1.3+p.seed*9)*0.035;
   var sx2=p.ox+Math.cos(p.ang)*p.rad*(1-prog*0.35)+sway;
   var sy2=p.oy+Math.sin(p.ang)*p.rad*(1-prog*0.35);
   var ss=gzFirePoint(sx2,sy2,sz);
   var srx=Math.max(2,p.r*(0.75+prog*0.55)*TW());
   var sry=srx*(viewMode==="top"?0.92:1.12);
   var sFade=Math.min(1,p.life/0.5)*
     (1-smooth01((prog-0.82)/0.18))*
     (1-smooth01((sage-12.5)/2.5));
   if(sFade<=0.01)return;
   var sBase=rgbOf(sage,[[0.7,[168,116,72]],[3,[140,104,70]],
    [7,[116,94,74]],[12,[98,84,72]]]);
   var sLight=rgbOf(sage,[[0.7,[205,160,104]],[3,[176,140,100]],
    [7,[150,126,102]],[12,[128,112,96]]]);
   gzSmokeBlob(ss[0],ss[1]+sry*0.20,srx*0.92,sry*0.78,
    seed+19,0.58*sFade,"62,50,40",0.9);
   gzSmokeBlob(ss[0],ss[1],srx,sry,seed,0.80*sFade,sBase,1.0,sage<6?1:0);
   gzSmokeBlob(ss[0]-srx*0.22,ss[1]-sry*0.24,srx*0.58,sry*0.56,
    seed+73,0.50*sFade,sLight,0.75);
  }else if(p.kind==="cap2"){
   var cage=p.life+p.delay;
   var grow=smooth01((cage-0.6)/5.5);
   var crad=p.rad*(0.48+0.68*grow)*(0.72+0.28*(p.scale||1));
   var curl=smooth01((cage-3)/4)*Math.pow(p.rad/2.55,2);
   var cz=gzCapZ(cage,p.baseZ)-curl*22+p.zoff*(1-grow*0.4);
   var cs=gzFirePoint(p.ox+Math.cos(p.ang)*crad,
                      p.oy+Math.sin(p.ang)*crad,cz);
   var crx=Math.max(2,p.r*(0.55+0.75*grow)*TW()*(0.85+0.15*(p.scale||1)));
   var cry=crx*(viewMode==="top"?0.80:0.50);
   var cFade=Math.min(1,p.life/1.5)*
     Math.min(1,Math.max(0,(p.max-p.life)/4));
   if(cFade<=0.01)return;
   var capStops=[[0.6,[238,116,38]],[3,[205,96,42]],
    [6,[150,92,58]],[10,[112,88,70]],[15.5,[92,78,68]]];
   var cBase=rgbOf(cage,capStops);
   var cDark=rgbOf(cage,capStops.map(function(s){
    return [s[0],[s[1][0]*0.52,s[1][1]*0.52,s[1][2]*0.52]];}));
   var cLight=rgbOf(cage,capStops.map(function(s){
    return [s[0],[s[1][0]+(255-s[1][0])*0.20,
                  s[1][1]+(255-s[1][1])*0.20,
                  s[1][2]+(255-s[1][2])*0.20]];}));
   gzSmokeBlob(cs[0],cs[1]+cry*(0.30+curl*0.55),crx,cry,
    seed+19,0.66*cFade,cDark,0.95);
   gzSmokeBlob(cs[0],cs[1],crx,cry,seed,0.82*cFade,cBase,1.0,cage<7?1:0);
   gzSmokeBlob(cs[0]-crx*0.18,cs[1]-cry*0.34,crx*0.58,cry*0.54,
    seed+73,0.48*cFade,cLight,0.75);
   if(cage<6)
    gzFlameTongues(cs[0],cs[1]+cry*0.34,crx*0.52,cry*0.72,
     seed+131,cFade*Math.max(0,1-cage/6)*0.42,5);
  }else if(p.kind==="flame"){
   var s=proj(p.x,p.y,p.z);
   var fade=1-p.life/p.max;
   gzFlameTongues(s[0],s[1],TW()*p.r*1.2,TW()*p.r*2.0,
    seed,fade,7);
   gzSmokeBlob(s[0],s[1]-TW()*p.r*0.72,TW()*p.r*0.68,
    TW()*p.r*0.52,seed+43,0.30*fade,"72,58,46",0.8);
  }
 });
}
function gzMouthScreen(exit){
 /* v5.83: the origin is the MOUTH, projected exactly like
    the body P() including roll. v5.90 (Shoma 14:14): it
    sat ON the snout and looked pasted on. The origin is
    now INSIDE the mouth cavity, behind the fangs, so the
    shaft is born in the throat and emerges between the
    jaws; exit=true gives the mouth opening itself, for
    the small fierce core glow. v5.93: the point passes
    through the smaller-head transform and the inhale /
    compression head pose, so the beam can never detach
    from the mouth while the head moves. */
 var base=proj(gz.x,gz.y,elevAt(gz.x,gz.y));
 var pf=proj(gz.x+gz.hx,gz.y+gz.hy,elevAt(gz.x,gz.y));
 var ps=proj(gz.x-gz.hy,gz.y+gz.hx,elevAt(gz.x,gz.y));
 var pose=gzHeadPose(),jawDrop=gzJawDrop();
 var jawExtra=Math.max(0,jawDrop-0.22);
 /* v6.55: root centred in the OPEN aperture (jaw drop
    lowers it), so the shaft fills the whole mouth
    instead of riding on the upper jaw */
 var local=exit?[0.72,0,2.02-jawExtra*0.20]
               :[0.60,0,2.04-jawExtra*0.16];
 var p=gzHeadPoint(local,pose);
 var bob=-0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)
        -(gz.compress||0)*0.035+pose.lift*0.45-(gz.sink||0);
 /* v6.13: no backward recoil any more -- at firing he
    thrusts FORWARD into the hunch, and the mouth (and
    the beam root) travel with that same lean shift */
 var lp=gzLeanPoint(pose.lean,p[0],p[2]);
 var px=lp[0]*GZ_SIZE,pz=lp[1]*GZ_SIZE;
 var yy=p[1]*GZ_SIZE+pz*(gz.roll||0);
 return [base[0]+(pf[0]-base[0])*px+(ps[0]-base[0])*yy,
         base[1]+(pf[1]-base[1])*px+(ps[1]-base[1])*yy
           -TW()*0.98*(pz+bob*GZ_SIZE)];
}
function gzDrawBeam(){
 if(gz.act!=="beam")return;
 var ph=gz.actPhase,mouth=gzMouthScreen(),exit=gzMouthScreen(true);
 if(ph<GZ_BEAM.fire||ph>=GZ_BEAM.boom)return;
 ctx.save();
 /* v6.07: full strength to impact; after impact the tail
    of the shaft races from his mouth to the target (he
    has finished spitting it out), then only the impact
    point smoulders through the stillness to the boom. */
 var tail=ph<=GZ_BEAM.end?0:
   Math.pow(Math.min(1,(ph-GZ_BEAM.end)/
    (GZ_BEAM.tail-GZ_BEAM.end)),0.85);
 var fade=Math.min(1,(ph-GZ_BEAM.fire)/0.06)*
   (1-0.25*Math.max(0,tail-0.75)/0.25);
 var grow=Math.min(1,(ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire));
 var reach=Math.pow(grow,0.85);
 var sx=gz.beamTx,sy=gz.beamTy;
 var hit=proj(sx,sy,elevAt(sx,sy)+16);
 var tip=[mouth[0]+(hit[0]-mouth[0])*reach,
          mouth[1]+(hit[1]-mouth[1])*reach];
 ctx.lineCap="round";
 var layers=[[0.42,"rgba(40,110,255,",0.16,1], /* v6.54 photo: thick from whole mouth */
             [0.23,"rgba(90,180,255,",0.34,0.75],
             [0.13,"rgba(190,235,255,",0.82,0.45],
             [0.068,"rgba(255,255,255,",1,0.25]];
 var bdx=hit[0]-mouth[0],bdy=hit[1]-mouth[1],
     blen=Math.hypot(bdx,bdy)||1,
     bpx=-bdy/blen,bpy=bdx/blen;
 var exitDist=Math.hypot(exit[0]-mouth[0],exit[1]-mouth[1]);
 var seg=26,pts=[];
 for(var i=0;i<=seg;i++){
  var u=i/seg,t=reach*u,arc=t*blen;
  /* still inside the throat/jaws: no wave, narrow root.
     It widens only after clearing the mouth opening. */
  var clear=smooth01((arc-exitDist)/(TW()*0.85));
  var env=clear*Math.sin(Math.PI*Math.min(1,u*1.12));
  var wave=Math.sin(u*16-ph*18)*0.58
          +Math.sin(u*27-ph*26+1.7)*0.32
          +Math.sin(u*7-ph*9+0.6)*0.28;
  var amp=TW()*0.105*env*(0.75+0.25*Math.sin(ph*6.3));
  pts.push([mouth[0]+bdx*t+bpx*wave*amp,
            mouth[1]+bdy*t+bpy*wave*amp
              -Math.abs(wave)*TW()*0.012*env,t,u,wave,arc]);
 }
 /* v6.57: the light around the shaft is a blurred
    halo along the same wavy path, widest and faintest
    first -- it blooms into the air and over the town
    with no edge, instead of a fat hard-edged stroke. */
 [[0.30,0.10,0.85],[0.17,0.15,0.52],[0.09,0.18,0.30]]
 .forEach(function(H){
  gzSoftStroke(ctx,function(){
   ctx.beginPath();
   var started=false;
   for(var hi=0;hi<=seg;hi++){
    if(pts[hi][3]<=tail)continue;
    if(!started){ctx.moveTo(pts[hi][0],pts[hi][1]);started=true;}
    else ctx.lineTo(pts[hi][0],pts[hi][1]);
   }
  },"110,200,255",H[1]*fade,TW()*H[0],TW()*H[2]);
 });
 layers.forEach(function(L){
  for(var i=1;i<=seg;i++){
   var t=pts[i][2],u=pts[i][3],arc=pts[i][5];
   if(u<=tail)continue; /* already expelled past here */
   var px0=pts[i-1][0],py0=pts[i-1][1];
   if(pts[i-1][3]<tail){ /* interpolate the tail point */
    var tk=(tail-pts[i-1][3])/(u-pts[i-1][3]);
    px0+=(pts[i][0]-px0)*tk;py0+=(pts[i][1]-py0)*tk;
   }
   var front=grow>=1?1:Math.min(1,(reach-t)/0.16+0.18);
   /* born hair-thin inside the mouth, swelling to full
      width only clear of the head */
   var root=0.80+0.20*smooth01((arc-TW()*0.03)/(TW()*0.55)); /* v6.54 thick at mouth */
   /* the travelling tail end tapers like the head did */
   if(tail>0)root*=0.25+0.75*smooth01((u-tail)/0.10);
   var bulge=1+L[3]*(0.34*Math.sin(u*23-ph*23)
                    +0.15*Math.sin(u*39-ph*34+1.3))*
     smooth01((arc-exitDist)/(TW()*0.5));
   var flick=0.84+0.16*Math.sin(u*29-ph*28+L[3]*2.1);
   ctx.strokeStyle=L[1]+(L[2]*fade*flick)+")";
   ctx.lineWidth=Math.max(0.7,
     TW()*L[0]*(1.08-0.50*t)*front*root*Math.max(0.55,bulge));
   ctx.beginPath();ctx.moveTo(px0,py0);
   ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();
  }
 });
 /* flame tongues only once clear of the jaws */
 for(i=0;i<10;i++){
  var tu=0.05+i*0.092+0.018*Math.sin(ph*3.1+i*1.9);
  if(tu>reach*0.98||tu<=tail+0.02||
     tu*blen<exitDist+TW()*0.22)continue;
  var tp=pts[Math.min(seg,Math.round(tu/reach*seg))];
  var side=(i%2)?1:-1;
  var tl=TW()*(0.10+0.075*(0.5+0.5*Math.sin(ph*12.5+i*2.4)));
  var ex=tp[0]+bpx*side*tl-bdx/blen*tl*0.45,
      ey=tp[1]+bpy*side*tl-bdy/blen*tl*0.45-TW()*0.02;
  ctx.strokeStyle="rgba(90,180,255,"+(0.26*fade)+")";
  ctx.shadowColor="rgba(110,200,255,"+(0.55*fade)+")";
  ctx.shadowBlur=TW()*0.16;
  ctx.lineWidth=Math.max(0.8,TW()*0.034);
  ctx.beginPath();ctx.moveTo(tp[0],tp[1]);
  ctx.quadraticCurveTo(tp[0]+bpx*side*tl*0.75,
    tp[1]+bpy*side*tl*0.75-TW()*0.03,ex,ey);ctx.stroke();
  ctx.strokeStyle="rgba(190,235,255,"+(0.42*fade)+")";
  ctx.shadowBlur=TW()*0.08;
  ctx.lineWidth=Math.max(0.6,TW()*0.016);
  ctx.beginPath();ctx.moveTo(tp[0],tp[1]);
  ctx.quadraticCurveTo(tp[0]+bpx*side*tl*0.55,
    tp[1]+bpy*side*tl*0.55-TW()*0.02,
    tp[0]+(ex-tp[0])*0.72,tp[1]+(ey-tp[1])*0.72);ctx.stroke();
 }
 ctx.shadowBlur=0;
 /* v5.99 (Shoma 15:13): droplet particles removed */
 if(grow<1){
  gzSoftGlow(ctx,tip[0],tip[1],TW()*0.62,TW()*0.46,
   "150,214,255",0.55*fade);
  gzSoftGlow(ctx,tip[0],tip[1],TW()*0.30,TW()*0.22,
   "255,255,255",0.85*fade);
 }
 if(grow>=1){
  /* impact core: fierce at the strike, dying to a smoulder
     through the stillness, gone when the boom takes over */
  var ig=ph<=GZ_BEAM.tail?1:
    Math.max(0.10,1-(ph-GZ_BEAM.tail)/
      (GZ_BEAM.boom-GZ_BEAM.tail)*0.90);
  var isc=0.45+0.55*ig;
  gzSoftGlow(ctx,hit[0],hit[1],TW()*1.25*isc,TW()*0.90*isc,
   "150,210,255",0.50*fade*ig);
  gzSoftGlow(ctx,hit[0],hit[1],TW()*0.58*isc,TW()*0.42*isc,
   "255,255,255",0.85*fade*ig);
 }
 ctx.restore();
}
/* Mouth glow drawn between far-side and near-side head
   faces (see gzDrawBody beamFn), as an irregular core
   inside the aperture -- never a circle pasted on top. */
function gzDrawMouthGlow(){
 if(gz.act!=="beam")return;
 var ph=gz.actPhase;
 var throat=gzMouthScreen(),exit=gzMouthScreen(true);
 var cx=(throat[0]+exit[0])/2,cy=(throat[1]+exit[1])/2;
 function core(rx,ry,alpha,seed){
  gzSoftGlow(ctx,cx,cy,rx*2.6,ry*2.6,"110,195,255",alpha*0.55);
  gzSoftGlow(ctx,cx,cy,rx*1.25,ry*1.25,"235,250,255",alpha*0.85);
 }
 if(ph>=GZ_BEAM.fin&&ph<GZ_BEAM.hold){
  /* v6.61 (Shoma 23:29): during the inhale the inside
     of the mouth itself glows, and because it glows
     the air being drawn in becomes visible -- motes
     and wisps of atmosphere spiral in from around
     the head, accelerating and brightening as the
     mouth light catches them, and vanish into the
     throat. Soft light only, no drawn shapes: the
     core is the same boundary-less glow as the fins,
     the air is short streaks along its own velocity
     with a gaussian halo. */
  var k=(ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin);
  var inhale=Math.sin(Math.min(1,k)*Math.PI*0.5);
  var flick=0.92+0.08*Math.sin(ph*23)+0.05*Math.sin(ph*41+1.7);
  /* throat core, growing as the breath deepens */
  core(TW()*(0.030+0.052*inhale)*flick,
   TW()*(0.021+0.038*inhale)*flick,0.45+0.55*inhale,ph*67);
  /* light spilling out of the open mouth onto the
     air and the jaw -- a wide, faint halo */
  gzSoftGlow(ctx,cx,cy,TW()*(0.55+0.85*inhale),
   TW()*(0.42+0.62*inhale),"120,205,255",0.20*inhale*flick);
  gzSoftGlow(ctx,exit[0],exit[1],TW()*(0.30+0.42*inhale),
   TW()*(0.23+0.32*inhale),"210,242,255",0.30*inhale*flick);
  /* the atmosphere being sucked in */
  var motes=64;
  ctx.save();ctx.globalCompositeOperation="lighter";
  ctx.lineCap="round";
  for(var mi=0;mi<motes;mi++){
   var sd=mi*17.31;
   var cyc=(ph*(0.55+0.45*gzNoise(sd+3.1))+gzNoise(sd+7.7))%1;
   /* ease-in: slow far away, fast at the mouth */
   var pull=Math.pow(cyc,1.65);
   var ang0=gzNoise(sd+1.3)*6.283;
   /* bias the inflow to the front and above the head,
      where the open mouth actually draws from */
   var frontBias=0.55+0.45*Math.cos(ang0-(-0.7));
   var rad=TW()*(3.6*frontBias)*(1-pull)+TW()*0.06;
   var ang=ang0+pull*(1.1+1.3*gzNoise(sd+5.9))
     *(gzNoise(sd+9.4)<0.5?1:-1)*0.55;
   var mx=exit[0]+Math.cos(ang)*rad;
   var my=exit[1]+Math.sin(ang)*rad*0.78
     -TW()*0.55*(1-pull)*gzNoise(sd+11.2);
   /* velocity direction: inward + tangential swirl */
   var vx=-Math.cos(ang)-Math.sin(ang)*0.45;
   var vy=-Math.sin(ang)*0.78+Math.cos(ang)*0.35;
   var vl=Math.hypot(vx,vy)||1;
   var streak=TW()*(0.05+0.34*pull*pull);
   var lit=0.10+0.85*pull*pull;
   var a=(0.34*inhale)*lit*Math.sin(Math.PI*Math.min(1,cyc*1.15));
   if(a<=0.004)continue;
   ctx.strokeStyle="rgba(150,220,255,"+(a*0.55).toFixed(3)+")";
   ctx.shadowColor="rgba(130,210,255,"+(a*0.9).toFixed(3)+")";
   ctx.shadowBlur=TW()*0.10;
   ctx.lineWidth=Math.max(0.8,TW()*(0.016+0.030*pull));
   ctx.beginPath();
   ctx.moveTo(mx-vx/vl*streak,my-vy/vl*streak);
   ctx.quadraticCurveTo(mx-vx/vl*streak*0.4+(-vy/vl)*streak*0.16,
    my-vy/vl*streak*0.4+(vx/vl)*streak*0.16,mx,my);
   ctx.stroke();
   if(pull>0.72){
    ctx.strokeStyle="rgba(240,252,255,"+(a*0.8).toFixed(3)+")";
    ctx.shadowBlur=TW()*0.05;
    ctx.lineWidth=Math.max(0.6,TW()*0.014);
    ctx.beginPath();
    ctx.moveTo(mx-vx/vl*streak*0.55,my-vy/vl*streak*0.55);
    ctx.lineTo(mx,my);ctx.stroke();
   }
  }
  ctx.restore();
  /* larger wisps of air/dust curling in, lit from
     inside the mouth as they near it */
  for(var wi=0;wi<10;wi++){
   var wsd=wi*29.7+400;
   var wcyc=(ph*0.42+gzNoise(wsd+2.2))%1;
   var wpull=Math.pow(wcyc,1.5);
   var wang=gzNoise(wsd+4.4)*6.283+wpull*1.4;
   var wrad=TW()*2.7*(1-wpull)+TW()*0.10;
   var wx=exit[0]+Math.cos(wang)*wrad;
   var wy=exit[1]+Math.sin(wang)*wrad*0.75-TW()*0.3*(1-wpull);
   gzSmokeBlob(wx,wy,TW()*(0.34-0.20*wpull),
    TW()*(0.22-0.12*wpull),wsd+ph*3,
    0.16*inhale*(0.35+0.65*wpull)*Math.sin(Math.PI*wcyc),
    wpull>0.6?"190,232,255":"140,190,225",0.4);
  }
 }else if(ph>=GZ_BEAM.fire-0.45&&ph<GZ_BEAM.fire){
  var k2=(ph-(GZ_BEAM.fire-0.45))/0.45;
  core(TW()*0.027,TW()*0.018,0.65*k2,ph*67);
 }else if(ph>=GZ_BEAM.fire&&ph<=GZ_BEAM.end){
  var fade=Math.min(1,(ph-GZ_BEAM.fire)/0.06)*
   Math.max(0,Math.min(1,(GZ_BEAM.end-ph)/0.22));
  core(TW()*0.085,TW()*0.058,0.95*fade,ph*67); /* v6.54 mouth-filling core */
 }
}
function gzUpdate(dt){
 if(gz.mode==="dead"){
  if(gz.roarT>=0){gz.roarT+=dt;if(gz.roarT>3.1)gz.roarT=-1;}
  gzPhysics(dt);kaijuDeadUpdate(gz,dt);return;
 }
 if(gz.roarT>=0){
  gz.roarT+=dt;
  if(gz.roarT>3.1)gz.roarT=-1;
  else gz.shake=Math.max(gz.shake,
   0.22*gzRoarEnv()*gzScreenVol(gz.x,gz.y));
 }
 gz.idleT=(gz.idleT||0)+dt; /* v6.38: life clock, never freezes */
 gzPhysics(dt);
 gzActUpdate(dt);
 if(gzAudio.themeFade&&gzAudio.theme){
  var f=gzAudio.themeFade;f.t+=dt;
  var cur=gzAudio.theme._gzRouted&&gzAudio.themeGain?
   gzAudio.themeGain.gain.value:gzAudio.theme.volume;
  if(gzBeamSilence()&&f.to>0){f.to=0;f.keep=true;}
  var nv=cur+(f.to-cur)*Math.min(1,dt*(f.to<0.05?3.2:1.4));
  gzSetVol(gzAudio.theme,gzAudio.themeGain,nv);
  if(Math.abs(nv-f.to)<0.02){
   if(f.to===0&&!f.keep){gzAudio.theme.pause();
    try{gzAudio.theme.currentTime=0;}catch(e){}}
   gzAudio.themeFade=null;
  }
 }
 if(gz.mode==="absent"){
  gz.nextIn-=dt;
  if(gz.nextIn<=0)gzStartOmen(godzillaRoute());
  return;
 }
 if(gz.mode==="omen"){
  gzOmenUpdate(dt);
  return;
 }
 gzOmenUpdate(dt); /* test-button omen over a present Godzilla */
 gz.anger=Math.max(0,(gz.anger||0)-dt);
 if(gz.anger<=0)gz.foe=null;
 gz.hurtAgo=(gz.hurtAgo==null?99:gz.hurtAgo)+dt;
 if(gz.hurtAgo>10&&gz.hp<gz.hpMax&&
    (gz.mode==="walk"||gz.mode==="approach"))
  gz.hp=Math.min(gz.hpMax,gz.hp+4*dt);
 var foe=(gz.mode==="walk"||gz.mode==="approach")?kaijuFoe(gz):null;
 var target=foe?[foe.x,foe.y]:gzWay[Math.min(gz.wi,gzWay.length-1)];
 var dx=target[0]-gz.x,dy=target[1]-gz.y,d=Math.hypot(dx,dy);
 if(!foe&&d<0.2){
  gz.wi++;
  if(gz.wi>=gzWay.length){
   gz.mode="absent";gz.nextIn=150+rnd()*180;gz.foe=null;
   gzStopAudio();
   return;
  }
  return;
 }
 /* v5.90 (Shoma 14:12): no more comical trot. He walks
    slowly, stamping his weight down.
    v5.91 (Shoma 14:26): still too fast -- in the film a
    step takes about 1.5-2s, and the approach/foe speeds
    were landing a foot every 1.5-1.8s. With the 0.78-tile
    stride: approach/leave and foe advance 0.39 tiles/s
    (2.0s per step), town walk 0.30 (2.6s per step). No
    mode steps faster than the film's interval.
    v5.92 (Shoma 14:31): still too fast -- 1.5x slower
    again. Approach/leave/foe 0.26 tiles/s (3.0s per
    step), town walk 0.20 (3.9s per step); the turn rate
    scales with it so he does not pivot faster than he
    steps. Phase is tied to speed, so foot plants, roll
    and the seismic step all slow together. */
 var speed=gz.act!=="none"?0:((gz.mode==="approach"||gz.mode==="leave")?0.52:(foe?0.52:0.40)); /* v6.41: double size, same step interval */
 speed*=1-0.65*gzRoarEnv(); /* he plants himself to roar */
 if(foe&&d<=5.2)speed=0; /* in range: stand and fight */
 /* v5.97 (Shoma 14:51): during the 20s charge he kept
    turning toward his next waypoint, so by firing time
    his body no longer faced the beam target and the
    shaft emerged from behind/under him. While the beam
    act runs he turns ONLY toward the target, slowly,
    so mouth, body axis and shaft stay one line. */
 if(gz.act==="beam"){
  /* v6.22: turn only until the target sits at the chosen
     aim offset from his facing -- the head covers the
     rest, so a side shot stays a side shot instead of
     the body slowly squaring up to it over 20s. */
  var _ba=gz.beamAim||0,_bc=Math.cos(-_ba),_bs=Math.sin(-_ba);
  var _tx=gz.beamTx-gz.x,_ty=gz.beamTy-gz.y;
  kaijuTurn(gz,_tx*_bc-_ty*_bs,_tx*_bs+_ty*_bc,dt,0.30);
 }
 else
  kaijuTurn(gz,dx,dy,dt,0.57); /* turning that mass is slow */
 if(d>0.05){
  var step=Math.min(speed*dt,d);
  gz.x+=dx/d*step;gz.y+=dy/d*step;
  /* v6.61: wading wake -- the body pushing through
     the bay leaves expanding broken ripples behind
     it, and spray where the legs churn */
  /* v6.62 (Shoma 23:51): the tail tip never lies buried
     in rubble -- rubble is nothing to that tail. As it
     drags through, it sweeps the rubble aside flat,
     throwing debris, and the ground behind him is
     cleared where the tail has passed. */
  if(speed>0){
   for(var td=2.0;td<=5.8;td+=0.7){
    var swayT=Math.sin(gz.phase-td*0.85)*0.55*
      Math.min(1,gz.swayAmp||0);
    var txx=gz.x-gz.hx*td-gz.hy*swayT;
    var tyy=gz.y-gz.hy*td+gz.hx*swayT;
    var tk=Math.floor(txx)+","+Math.floor(tyy);
    var rub=gzRubble[tk];
    /* the roaring tail also re-hits houses already
       knocked down or trampled: what is left of them
       is swept away and blown off (Shoma 23:53) */
    var ta=tile(Math.floor(txx),Math.floor(tyy));
    if(ta&&ta.b){
     var thit=gzHit[tk];
     var swing=Math.cos(gz.phase-td*0.85)>=0?1:-1;
     var sdx=-gz.hy*swing-gz.hx*0.35;
     var sdy=gz.hx*swing-gz.hy*0.35;
     if(thit&&thit.t>0.55&&thit.style!=="launch"){
      thit.t=0;thit.style="launch";thit.dur=1.45;
      thit.dx=sdx;thit.dy=sdy;thit.power=1;
      thit.source="tail";
      gzSpawnDebris(txx,tyy,16,2.6,1.1);
      if(typeof gl3!=="undefined")gl3.dirty=true;
     }else if(!thit&&(rub||gzScorch[tk])){
      if(gzAddHit(Math.floor(txx),Math.floor(tyy),ta,
          sdx,sdy,{source:"tail",power:1,crush:false})){
       var nh=gzHit[tk];
       if(nh){nh.style="launch";nh.dur=1.45;}
       gzSpawnDebris(txx,tyy,14,2.4,1.0);
       if(typeof gl3!=="undefined")gl3.dirty=true;
      }
     }
    }
    if(rub&&rub.s>0.12){
     rub.s*=0.10;
     if(rub.s<0.05)delete gzRubble[tk];
     gzSpawnDebris(txx,tyy,7,1.6,0.55);
     if(typeof gl3!=="undefined")gl3.dirty=true;
    }
   }
  }
  gz.wakeT=(gz.wakeT||0)-dt;
  if(speed>0&&gz.wakeT<=0){
   var _wt2=tile(Math.floor(gz.x),Math.floor(gz.y));
   if(_wt2&&(_wt2.t==="sea"||_wt2.t==="shore")){
    gz.wakeT=0.85;
    gzFire.push({kind:"ripple",
     x:gz.x-gz.hx*1.1,y:gz.y-gz.hy*1.1,
     z:elevAt(gz.x,gz.y),vx:0,vy:0,vz:0,life:0,max:4.2,
     seed:rnd(),strength:0.65,scale:2.3});
    if(gzFire.length>340)gzFire.splice(0,gzFire.length-340);
   }else gz.wakeT=0.3;
  }
 }
 var prevPhase=gz.phase;
 gz.phase+=dt*speed/1.56*Math.PI; /* v6.41: stride doubled with size */
 /* v6.07: neck sway follows walking, easing out at rest */
 gz.swayAmp=(gz.swayAmp||0)+
  ((speed>0?1:0)-(gz.swayAmp||0))*Math.min(1,dt*1.8);
 gz.stagger=Math.max(0,(gz.stagger||0)-dt);
 /* the whole mass rolls onto the planted leg */
 gz.roll=Math.sin(gz.phase)*0.075*gz.swayAmp
  +(1-gz.swayAmp)*(0.013*Math.sin((gz.idleT||0)*0.23+0.7)
   +0.007*Math.sin((gz.idleT||0)*0.11+2.4))*(1-(gz.fall||0))
  +Math.sin((gz.stagger||0)*22)*0.05*(gz.stagger||0);
 if(Math.floor((gz.phase-Math.PI/2)/Math.PI)!==
    Math.floor((prevPhase-Math.PI/2)/Math.PI))
  gzFootPlant();
 gzSmash();
 if(gz.mode==="approach"){
  if(gz.x>1&&gz.x<W-1&&gz.y>1&&gz.y<H-1)gz.mode="walk";
 }else if(gz.mode==="walk"&&(gz.x<-3||gz.x>W+3||gz.y<-3||gz.y>H+3)){
  gzTheme(false);gz.roarIn=-1;gz.roarPending=false;gz.mode="leave";
  gz.omenT=-1;gz.omenStep=0;gz.omenRoute=null;
  gz.act="none";gz.charge=0;gz.compress=0;gz.beamQueued=false;
  gzRoarOnce(true); /* one last roar before he goes */
 }
 if(gz.mode!=="leave"){
  if(!gz.themeOn)gzAppearanceAudio();
  else if(gzAudio.theme&&gzAudio.theme.paused&&!gzBeamSilence()){
   gz.themeRetry-=dt;
   if(gz.themeRetry<=0){gz.themeRetry=1;gzThemeStart();}
  }
  /* roar about 7s after the music actually started */
  if(!gz.roared&&gz.roarIn>0&&gzAudio.theme&&
     !gzAudio.theme.paused&&!document.hidden){
   gz.roarIn-=dt;
   if(gz.roarIn<=0)gzRoarOnce();
  }
 }
}

/* v6.60 (Shoma 2026-12-15 23:14): at night Godzilla is
   pitch black and unreadable, so a helicopter is
   dispatched a little after he appears, flies in and
   holds a searchlight on him. The helicopter and its
   light are sized in proportion to Godzilla -- the
   machine itself is tiny next to him (body about a
   tenth of his height, rotor disc about a sixth).
   The light is real per-face lighting on the 3D mesh
   (see gzLitFills): each face is lit by its angle to
   the lamp, its distance and whether it sits inside
   the beam cone, so the form reads solid, not as a
   flat wash of light laid over the picture. The
   visible beam is the same boundary-less soft light
   as the dorsal glow. */
var gzHeli={wait:0,t:-1,x:0,y:0,alt:0,ang:0,beam:0,depart:0,
 state:"off",hp:100,spin:0,spinV:0,vx:0,vy:0,vz:0,roll:0,
 smokeT:0,hitKey:"",replaceIn:0,cause:""};
/* v6.61 (Shoma 23:27): the helicopter can be lost.
   A direct beam hit or a blast core blows it apart
   in the air; roar shock, tail sweep, claw/bite/ram
   reach and blast edges damage it until it loses
   control, spins down trailing smoke and fire, and
   explodes where it lands -- splash and ripples if
   that is Tokyo Bay, a fireball and scorch on land.
   Rarely, after a long station in bad weather, it
   simply fails. A replacement is dispatched after
   a longer lag. Sounds are the real crash/explosion
   samples already in the app, never synthesised. */
function gzHeliBoom(x,y,alt,big){
 gzFire.push({kind:"heliBoom",x:x,y:y,
  z:elevAt(x,y)+alt,vx:0,vy:0,vz:0,life:0,
  max:big?3.4:2.6,seed:rnd(),strength:big?1:0.75});
 for(var i=0;i<(big?26:16);i++){
  var ang=rnd()*6.283,sp=0.4+rnd()*1.7;
  gzFire.push({kind:"flame",x:x,y:y,z:elevAt(x,y)+alt,
   vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,
   vz:(10+rnd()*38)*(big?1.3:1),
   r:0.22+rnd()*0.34,life:0,max:0.9+rnd()*1.1});
 }
 gz.shake=Math.min(2.2,gz.shake+0.7*gzScreenVol(x,y));
 if(gzAudio.explosionBuf&&big)
  gzPlayBuf(gzAudio.explosionBuf,0.9*gzScreenVol(x,y),1.15);
 else gzPlayBuf(gzAudio.crashBuf,1.0*gzScreenVol(x,y),0.72+rnd()*0.12);
}
function gzHeliLose(cause,explodeNow){
 if(gzHeli.t<0||gzHeli.state==="spin"||gzHeli.state==="gone")return;
 gzHeli.cause=cause||"";
 if(explodeNow){
  gzHeliBoom(gzHeli.x,gzHeli.y,gzHeli.alt,true);
  msg="ヘリコプターが爆発した";updateStatus();
  gzHeli.t=-1;gzHeli.state="gone";gzHeli.beam=0;
  gzHeli.wait=-14; /* replacement takes longer */
  return;
 }
 gzHeli.state="spin";gzHeli.spin=0;
 gzHeli.spinV=(rnd()<0.5?-1:1)*(5.5+rnd()*2.5);
 var away=Math.atan2(gzHeli.y-gz.y,gzHeli.x-gz.x);
 gzHeli.vx=Math.cos(away)*(1.2+rnd()*1.4);
 gzHeli.vy=Math.sin(away)*(1.2+rnd()*1.4);
 gzHeli.vz=-6-rnd()*8;
 gzHeli.beam=0;
 msg="ヘリコプターが制御不能になった";updateStatus();
 gzPlayBuf(gzAudio.crashBuf,0.65*gzScreenVol(gzHeli.x,gzHeli.y),1.35);
}
function gzHeliDamage(amount,cause,explodeNow){
 if(gzHeli.t<0||gzHeli.state!=="fly")return;
 gzHeli.hp-=amount;
 if(gzHeli.hp<=0)gzHeliLose(cause,!!explodeNow);
 else if(amount>=18){
  gzHeli.spinV=(rnd()<0.5?-1:1)*1.6;
  gzFire.push({kind:"flame",x:gzHeli.x,y:gzHeli.y,
   z:elevAt(gzHeli.x,gzHeli.y)+gzHeli.alt,vx:0,vy:0,vz:14,
   r:0.3,life:0,max:1.2});
 }
}
function gzHeliCrashLand(){
 var x=gzHeli.x,y=gzHeli.y;
 var t=tile(Math.floor(x),Math.floor(y));
 var inSea=t&&(t.t==="sea"||t.t==="shore"||t.t==="water");
 gzHeliBoom(x,y,4,true);
 if(inSea){
  gzFire.push({kind:"splash",x:x,y:y,z:elevAt(x,y),
   vx:0,vy:0,vz:0,life:0,max:2.6,seed:rnd(),strength:0.8,scale:0.62});
  gzFire.push({kind:"ripple",x:x,y:y,z:elevAt(x,y),
   vx:0,vy:0,vz:0,life:0,max:5.5,seed:rnd(),strength:0.9,scale:2.6});
  msg="ヘリコプターが東京湾に墜落して爆発した";
 }else{
  gzScorchAdd(x,y,1.5,0.8,false);
  gzAtkHit(x,y,1.15,gzHeli.vx,gzHeli.vy,
   {source:"blast",power:0.8,crush:true,shake:0.9,rate:0.7});
  msg="ヘリコプターが墜落して爆発した";
 }
 updateStatus();
 gzHeli.t=-1;gzHeli.state="gone";gzHeli.beam=0;
 gzHeli.wait=-14;
}
function gzHeliPresent(){
 return gz.mode!=="absent"&&gz.mode!=="omen"&&
  gz.mode!=="dead"&&!(gz.fall>0.5);
}
function gzHeliUpdate(dt){
 var env=cityEnv();
 var want=gzHeliPresent()&&env.night>0.30;
 if(gzHeli.t<0){
  /* the time lag: he is seen, then the helicopter is
     dispatched -- about six seconds later */
  gzHeli.wait=want?gzHeli.wait+dt:(gzHeli.wait<0?gzHeli.wait+dt:0);
  if(gzHeli.wait>6){
   gzHeli.t=0;gzHeli.depart=0;gzHeli.beam=0;
   gzHeli.state="fly";gzHeli.hp=100;gzHeli.spin=0;gzHeli.spinV=0;
   gzHeli.vx=gzHeli.vy=gzHeli.vz=0;gzHeli.roll=0;gzHeli.hitKey="";
   var vd=viewerDir();
   gzHeli.x=gz.x+vd[0]*30-vd[1]*14;
   gzHeli.y=gz.y+vd[1]*30+vd[0]*14;
   gzHeli.alt=190;
  }
  return;
 }
 gzHeli.t+=dt;
 if(gzHeli.state==="spin"){
  /* out of control: yaw spins up, the machine wallows
     and sinks faster and faster, trailing smoke and
     flame, lamp swinging wild and dying */
  gzHeli.spin+=gzHeli.spinV*dt;
  gzHeli.spinV+=Math.sign(gzHeli.spinV)*dt*1.7;
  gzHeli.roll=Math.sin(gzHeli.spin*0.9)*0.85;
  gzHeli.vz-=88*dt;
  gzHeli.x+=gzHeli.vx*dt;gzHeli.y+=gzHeli.vy*dt;
  gzHeli.alt+=gzHeli.vz*dt;
  gzHeli.ang+=gzHeli.spinV*dt;
  gzHeli.beam=Math.max(0,gzHeli.beam-dt*1.4);
  gzHeli.smokeT-=dt;
  if(gzHeli.smokeT<=0){
   gzHeli.smokeT=0.07;
   gzFire.push({kind:"flame",x:gzHeli.x,y:gzHeli.y,
    z:elevAt(gzHeli.x,gzHeli.y)+gzHeli.alt,
    vx:-gzHeli.vx*0.25,vy:-gzHeli.vy*0.25,vz:16+rnd()*18,
    r:0.26+rnd()*0.22,life:0,max:1.1+rnd()*0.7});
   if(gzFire.length>340)gzFire.splice(0,gzFire.length-340);
  }
  if(gzHeli.alt<=6){gzHeli.alt=6;gzHeliCrashLand();}
  return;
 }
 if(!want)gzHeli.depart+=dt;else gzHeli.depart=0;
 /* hazards: beam corridor, blast cores/edges, roar,
    tail and close attacks, rare failure in weather */
 (function(){
  var hx=gzHeli.x-gz.x,hy=gzHeli.y-gz.y;
  var dist=Math.hypot(hx,hy);
  if(gz.act==="beam"&&gz.actPhase>=GZ_BEAM.fire&&
     gz.actPhase<=GZ_BEAM.tail){
   var ba=Math.atan2(gz.beamTy-gz.y,gz.beamTx-gz.x);
   var u=hx*Math.cos(ba)+hy*Math.sin(ba);
   var perp=Math.abs(-hx*Math.sin(ba)+hy*Math.cos(ba));
   if(u>0&&perp<2.1)gzHeliDamage(260*dt,"beam",true);
   else if(u>0&&perp<4.2)gzHeliDamage(55*dt,"beam-edge",false);
  }
  for(var fi=0;fi<gzFire.length;fi++){
   var fp=gzFire[fi];
   if((fp.kind==="ball"||fp.kind==="flash")&&
      fp.life>=0&&fp.life<dt*1.5){
    var bd=Math.hypot(gzHeli.x-fp.x,gzHeli.y-fp.y);
    if(bd<4.5)gzHeliDamage(160,"blast",true);
    else if(bd<9)gzHeliDamage(62,"blast-edge",false);
   }
  }
  /* v6.62 (Shoma 23:40): a helicopter that comes too
     close can be swatted down by the tail -- not
     often, but by chance. The risk grows the closer
     and the longer it lingers inside tail reach on
     his rear quarter. */
  if(gz.mode==="walk"||gz.mode==="approach"){
   var rear=-(hx*gz.hx+hy*gz.hy)/Math.max(1,dist);
   if(dist<7.6&&rear>-0.25){
    var swatP=0.006+0.028*Math.max(0,(7.6-dist)/7.6);
    if(rnd()<swatP*dt){
     gz.tailSweep=1.9;
     gzHeliDamage(999,"tail-swat",false);
     msg="近づきすぎたヘリコプターが尻尾で叩き落とされた";
     updateStatus();
    }
   }
  }
  var key=gz.act+":"+Math.floor(gz.actPhase*2);
  if(key!==gzHeli.hitKey){
   gzHeli.hitKey=key;
   if(gz.act==="roar"&&gz.actPhase>=0.65&&gz.actPhase<1.2&&dist<13)
    gzHeliDamage(58*(1-dist/16),"roar",false);
   else if(gz.act==="tail"&&gz.actPhase>0.45&&gz.actPhase<1.1){
    var bx=gz.x-gz.hx*4.6,by=gz.y-gz.hy*4.6;
    if(Math.hypot(gzHeli.x-bx,gzHeli.y-by)<6.5)
     gzHeliDamage(72,"tail",false);
   }
   else if((gz.act==="claw"||gz.act==="bite"||gz.act==="ram")&&
      gz.actPhase>0.7&&gz.actPhase<1.2&&dist<6.2)
    gzHeliDamage(66,gz.act,false);
  }
  if(gzHeli.t>50&&gzHeli.depart===0){
   var failP=0.0016+env.rain*0.004+env.cloud*0.0012;
   if(rnd()<failP*dt)gzHeliDamage(999,"failure",false);
  }
 })();
 if(gzHeli.state!=="fly")return;
 var vd2=viewerDir();
 /* hold station on the viewer's side, swinging slowly
    from one flank to the other so the light rakes
    across him and the form keeps turning in it */
 var swing=Math.sin(gzHeli.t*0.11)*0.85;
 var ca=Math.cos(swing),sa=Math.sin(swing);
 var ox=vd2[0]*ca-vd2[1]*sa,oy=vd2[1]*ca+vd2[0]*sa;
 /* station radius breathes; now and then the pilot
    edges in too close for a better look (23:40) */
 var rad=8.6+Math.sin(gzHeli.t*0.07+1.3)*1.0-
   Math.max(0,Math.sin(gzHeli.t*0.045+2.0)-0.72)*9.0;
 var tx=gz.x+ox*rad,ty=gz.y+oy*rad;
 if(gzHeli.depart>0){tx=gz.x+vd2[0]*34-vd2[1]*16;
  ty=gz.y+vd2[1]*34+vd2[0]*16;}
 var dx=tx-gzHeli.x,dy=ty-gzHeli.y,d=Math.hypot(dx,dy);
 var spd=gzHeli.depart>0?7.5:Math.min(6.5,0.55+d*0.85);
 if(d>0.01){var st=Math.min(d,spd*dt);
  gzHeli.x+=dx/d*st;gzHeli.y+=dy/d*st;
  gzHeli.ang=Math.atan2(dy,dx);}
 var tAlt=gzHeli.depart>0?230:345+
  Math.sin(gzHeli.t*0.9)*7;
 gzHeli.alt+=(tAlt-gzHeli.alt)*Math.min(1,dt*0.8);
 /* the lamp comes on as it closes in, not from afar */
 var near=1-Math.min(1,Math.max(0,(d-3.2)/7));
 gzHeli.beam+=(((gzHeli.depart>0)?0:near*near)-
  gzHeli.beam)*Math.min(1,dt*1.6);
 /* v6.62 (Shoma 23:51): the searchlight does not stay
    glued to Godzilla. The operator tracks him most of
    the time, but when the machine repositions the beam
    swings with the movement and rakes the ground ahead,
    and now and then it searches the ground around him
    before coming back. Aim lags like a hand on the
    lamp, with a little wander. */
 (function(){
  var chestX=gz.x+gz.hx*0.6,chestY=gz.y+gz.hy*0.6;
  var groundX=chestX,groundY=chestY,amt=0;
  if(d>0.01){
   var moveAmt=Math.min(0.5,spd*0.075)*(d>1.2?1:0.35);
   groundX=gzHeli.x+dx/d*4.2;groundY=gzHeli.y+dy/d*4.2;
   amt=moveAmt;
  }
  var cyc=gzHeli.t%29;
  var search=smooth01((cyc-19)/1.6)*
    (1-smooth01((cyc-23.5)/1.6));
  if(search>0.01){
   var baseA=Math.atan2(gzHeli.y-gz.y,gzHeli.x-gz.x);
   var sweepA=baseA+Math.sin((cyc-19)*0.85)*1.05;
   groundX=gz.x+Math.cos(sweepA)*6.5;
   groundY=gz.y+Math.sin(sweepA)*6.5;
   amt=Math.max(amt,search*0.94);
  }
  var desX=chestX+(groundX-chestX)*amt;
  var desY=chestY+(groundY-chestY)*amt;
  var desZ=205+(4-205)*amt;
  if(gzHeli.aimX==null){
   gzHeli.aimX=desX;gzHeli.aimY=desY;gzHeli.aimZ=desZ;
  }
  var lag=Math.min(1,dt*1.7);
  gzHeli.aimX+=(desX-gzHeli.aimX)*lag+
    Math.sin(gzHeli.t*1.31)*0.004;
  gzHeli.aimY+=(desY-gzHeli.aimY)*lag+
    Math.cos(gzHeli.t*1.13)*0.004;
  gzHeli.aimZ+=(desZ-gzHeli.aimZ)*lag;
 })();
 if(gzHeli.depart>7){gzHeli.t=-1;gzHeli.wait=0;gzHeli.beam=0;}
}
/* lamp position in Godzilla model space (x fwd, y side,
   z up), or null when the beam is off */
function gzHeliLampModel(){
 if(gzHeli.t<0||gzHeli.state!=="fly"||gzHeli.beam<0.02)return null;
 var dx=gzHeli.x-gz.x,dy=gzHeli.y-gz.y;
 var adx=(gzHeli.aimX==null?gz.x:gzHeli.aimX)-gz.x,
     ady=(gzHeli.aimY==null?gz.y:gzHeli.aimY)-gz.y;
 return {x:(gz.hx*dx+gz.hy*dy)/GZ_SIZE,
  y:(-gz.hy*dx+gz.hx*dy)/GZ_SIZE,
  z:gzHeli.alt/64/GZ_SIZE*1.02,i:gzHeli.beam,
  ax:(gz.hx*adx+gz.hy*ady)/GZ_SIZE,
  ay:(-gz.hy*adx+gz.hx*ady)/GZ_SIZE,
  az:(gzHeli.aimZ==null?205:gzHeli.aimZ)/64/GZ_SIZE};
}
function gzHeliDraw(){
 if(gzHeli.t<0)return;
 var hp=proj(gzHeli.x,gzHeli.y,
  elevAt(gzHeli.x,gzHeli.y)+gzHeli.alt);
 var tw=TW(),now=performance.now()/1000;
 /* aim at his chest; the pool of light on him and the
    ground is soft, with no edge anywhere */
 var aim=proj(gzHeli.aimX==null?gz.x+gz.hx*0.6:gzHeli.aimX,
  gzHeli.aimY==null?gz.y+gz.hy*0.6:gzHeli.aimY,
  elevAt(gz.x,gz.y)+(gzHeli.aimZ==null?205:gzHeli.aimZ));
 if(gzHeli.state==="spin"){
  aim=[hp[0]+Math.cos(gzHeli.spin)*tw*4.5,
       hp[1]+Math.abs(Math.sin(gzHeli.spin))*tw*3.2];
 }
 if(gzHeli.beam>0.02){
  var b=gzHeli.beam;
  gzSoftStroke(ctx,function(){
   ctx.beginPath();ctx.moveTo(hp[0],hp[1]+tw*0.10);
   ctx.lineTo(aim[0],aim[1]);},
   "255,244,214",0.10*b,tw*0.95,tw*1.35);
  gzSoftStroke(ctx,function(){
   ctx.beginPath();ctx.moveTo(hp[0],hp[1]+tw*0.10);
   ctx.lineTo(aim[0],aim[1]);},
   "255,250,230",0.12*b,tw*0.40,tw*0.75);
  gzSoftGlow(ctx,aim[0],aim[1],tw*2.5,tw*2.1,
   "255,246,220",0.15*b);
  var gp=proj(gzHeli.aimX==null?gz.x:gzHeli.aimX,
   gzHeli.aimY==null?gz.y:gzHeli.aimY,
   elevAt(gz.x,gz.y)+2);
  var poolK=1-Math.min(1,Math.max(0,
   ((gzHeli.aimZ==null?205:gzHeli.aimZ)-4)/201))*0.55;
  gzSoftGlow(ctx,gp[0],gp[1],tw*3.1,tw*1.35,
   "255,240,205",0.26*b*poolK);
 }
 /* the machine: tiny against Godzilla. Body length
    about 0.62 tile, rotor disc about 1.0 tile, where
    Godzilla stands about 5.7 tiles tall on screen. */
 var s=tw*0.74;
 var bob=Math.sin(now*2.1)*tw*0.03;
 var cxp=hp[0],cyp=hp[1]+bob;
 var vd=viewerDir();
 var fx=vd[0],fy=vd[1];
 /* nose toward Godzilla, in screen terms */
 var gx2=aim[0]-cxp,gy2=aim[1]-cyp;
 var gl=Math.hypot(gx2,gy2)||1;gx2/=gl;gy2/=gl;
 if(gzHeli.state==="spin"){
  gx2=Math.cos(gzHeli.spin);gy2=Math.sin(gzHeli.spin)*0.55;
  var gl2=Math.hypot(gx2,gy2)||1;gx2/=gl2;gy2/=gl2;
  cyp+=Math.sin(gzHeli.spin*1.7)*tw*0.10;
 }
 var px=-gy2,py=gx2;
 ctx.save();
 /* rotor disc: a blurred ellipse, strobing faintly */
 ctx.globalAlpha=(gzHeli.state==="spin"?0.16:0.30)+0.10*Math.sin(now*(gzHeli.state==="spin"?23:47));
 ctx.strokeStyle="rgba(190,205,220,0.85)";
 ctx.lineWidth=Math.max(1,tw*0.035);
 ctx.beginPath();
 ctx.ellipse(cxp,cyp-s*0.34,s*0.82,s*0.20,
  Math.atan2(gy2,gx2),0,7);
 ctx.stroke();
 ctx.globalAlpha=1;
 /* tail boom + fin */
 ctx.strokeStyle="#20262e";ctx.lineCap="round";
 ctx.lineWidth=Math.max(1.2,s*0.13);
 ctx.beginPath();
 ctx.moveTo(cxp-gx2*s*0.30,cyp-gy2*s*0.30-s*0.05);
 ctx.lineTo(cxp-gx2*s*1.05,cyp-gy2*s*1.05-s*0.22);
 ctx.stroke();
 ctx.lineWidth=Math.max(1,s*0.09);
 ctx.beginPath();
 ctx.moveTo(cxp-gx2*s*1.05,cyp-gy2*s*1.05-s*0.34);
 ctx.lineTo(cxp-gx2*s*1.05,cyp-gy2*s*1.05+s*0.02);
 ctx.stroke();
 /* tail rotor blur */
 ctx.globalAlpha=0.35;
 ctx.strokeStyle="rgba(190,205,220,0.8)";
 ctx.lineWidth=Math.max(1,tw*0.03);
 ctx.beginPath();
 ctx.ellipse(cxp-gx2*s*1.05+px*s*0.05,
  cyp-gy2*s*1.05-s*0.16,s*0.05,s*0.20,0,0,7);
 ctx.stroke();
 ctx.globalAlpha=1;
 /* body: dark hull with a lit belly edge from its
    own lamp, glass nose toward Godzilla */
 ctx.fillStyle="#323d48";
 ctx.beginPath();
 ctx.ellipse(cxp,cyp,s*0.52,s*0.30,
  Math.atan2(gy2,gx2),0,7);
 ctx.fill();
 ctx.fillStyle="rgba(150,190,220,0.85)";
 ctx.beginPath();
 ctx.ellipse(cxp+gx2*s*0.34,cyp+gy2*s*0.34-s*0.05,
  s*0.20,s*0.17,Math.atan2(gy2,gx2),0,7);
 ctx.fill();
 ctx.strokeStyle="rgba(255,240,205,0.55)";
 ctx.lineWidth=Math.max(1,s*0.06);
 ctx.beginPath();
 ctx.ellipse(cxp,cyp+s*0.06,s*0.48,s*0.26,
  Math.atan2(gy2,gx2),0.15*Math.PI,0.85*Math.PI);
 ctx.stroke();
 /* skids */
 ctx.strokeStyle="#161c22";
 ctx.lineWidth=Math.max(1,s*0.07);
 [-1,1].forEach(function(sd2){
  ctx.beginPath();
  ctx.moveTo(cxp-gx2*s*0.42+px*sd2*s*0.20,
   cyp-gy2*s*0.42+py*sd2*s*0.20+s*0.42);
  ctx.lineTo(cxp+gx2*s*0.46+px*sd2*s*0.20,
   cyp+gy2*s*0.46+py*sd2*s*0.20+s*0.42);
  ctx.stroke();
 });
 /* searchlight housing + the lamp itself */
 ctx.fillStyle="#11161c";
 ctx.beginPath();
 ctx.arc(cxp+gx2*s*0.30,cyp+gy2*s*0.30+s*0.24,
  s*0.13,0,7);ctx.fill();
 if(gzHeli.beam>0.02)
  gzSoftGlow(ctx,cxp+gx2*s*0.34,
   cyp+gy2*s*0.34+s*0.26,tw*0.55,tw*0.55,
   "255,250,232",0.85*gzHeli.beam);
 /* navigation lights: red/green sides, white tail,
    blinking anti-collision beacon */
 var blink=(now%1.1)<0.09?1:0.12;
 ctx.fillStyle="rgba(255,60,50,"+(0.95*blink)+")";
 ctx.beginPath();ctx.arc(cxp,cyp-s*0.30,
  Math.max(1.1,tw*0.035),0,7);ctx.fill();
 ctx.fillStyle="rgba(255,70,60,0.9)";
 ctx.beginPath();ctx.arc(cxp+px*s*0.30,cyp+py*s*0.30,
  Math.max(1,tw*0.03),0,7);ctx.fill();
 ctx.fillStyle="rgba(80,255,140,0.9)";
 ctx.beginPath();ctx.arc(cxp-px*s*0.30,cyp-py*s*0.30,
  Math.max(1,tw*0.03),0,7);ctx.fill();
 ctx.restore();
}
/* ---------- 3D body: shaded boxes in map space ---------- */
var kaijuFacePool=[]; /* v5.86: one reused face list */
function gzDrawBody(beamFn){
 var base=proj(gz.x,gz.y,elevAt(gz.x,gz.y));
 var hd=[gz.hx,gz.hy],sd=[-gz.hy,gz.hx];
 var pf=proj(gz.x+hd[0],gz.y+hd[1],elevAt(gz.x,gz.y)),
     ps=proj(gz.x+sd[0],gz.y+sd[1],elevAt(gz.x,gz.y));
 var fwdS=[pf[0]-base[0],pf[1]-base[1]],
     sideS=[ps[0]-base[0],ps[1]-base[1]],
     upS=[0,-TW()*0.98];
 var pose0=gzHeadPose();
 var atkE=gzAtkEnv(); /* once per draw, not per vertex */
 var bob=(atkE.bob||0)
        -0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)*gz.swayAmp
        -(gz.compress||0)*0.035+pose0.lift*0.45
        +(0.004*(pose0.idleBreath||0)-0.002)*(1-(gz.fall||0));
 /* v6.61 (Shoma 23:31): he was walking ON the sea.
    In the bay his feet and shins are under water:
    the whole body sinks by depth (a little at the
    shore, up toward the knees offshore), easing in
    and out as he crosses the waterline. The foam
    collar and water wash over his legs are drawn
    after him in the actor pass. */
 (function(){
  var _st=tile(Math.floor(gz.x),Math.floor(gz.y));
  var target=0;
  if(_st&&_st.t==="shore")target=0.12;
  else if(_st&&_st.t==="sea"){
   /* v6.61 (Shoma 23:31-23:32): he comes from far out:
      first only the dorsal fins and the top of the head
      break the surface, then the body rises as the bay
      shallows, and near shore he simply wades. */
   var rows=gz.y-coastY(Math.floor(gz.x));
   target=0.24+1.52*smooth01((rows-1)/13);
   /* v6.62 (Shoma 23:41): far out he swims with only
      the dorsal fins showing, undulating -- the back
      rolls and rises/falls in a slow wave, the spine
      sways, and the fins break the surface in turn. */
   if(target>0.75){
    var swimT=performance.now()/1000;
    target+=Math.sin(swimT*1.35)*0.10;
    gz.roll=Math.sin(swimT*1.35+0.7)*0.055;
    gz.swayAmp=Math.max(gz.swayAmp||0,1.25);
   }else if(gz.roll&&Math.abs(gz.roll)<0.08){
    gz.roll*=0.92;
   }
   if(gz.emergeStart){
    var age=(performance.now()-gz.emergeStart)/1000;
    target=Math.max(target,Math.max(0,2.22-age*0.19));
    if(age>5.5&&!gz.emergeSplash){
     gz.emergeSplash=true;
     gzFire.push({kind:"splash",x:gz.x,y:gz.y,
      z:elevAt(gz.x,gz.y),vx:0,vy:0,vz:0,
      life:0,max:3.2,seed:rnd(),strength:0.9,scale:0.85});
     gzFire.push({kind:"ripple",x:gz.x,y:gz.y,
      z:elevAt(gz.x,gz.y),vx:0,vy:0,vz:0,
      life:0,max:6,seed:rnd(),strength:0.9,scale:4.2});
     gz.shake=Math.max(gz.shake,0.6);
     gzPlayBuf(gzAudio.crashBuf,0.85,0.5,0.05);
     msg="ゴジラが東京湾から上がってくる";updateStatus();
    }
   }
  }
  gz.sink=(gz.sink||0)+(target-(gz.sink||0))*0.045;
 })();
 bob-=gz.sink||0;
 /* v6.23: the gachan lands in the body -- a short dip
    as every fin slams back into the back at once. */
 if(gz.act==="beam"&&gz.actPhase>=GZ_BEAM.hold&&
    gz.actPhase<GZ_BEAM.hold+0.5)
  bob-=0.04*Math.sin(Math.PI*(gz.actPhase-GZ_BEAM.hold)/0.5);
 gzBobLast=bob;
 var viewer=viewerDir(); /* v6.11: turns with the map */
 /* v6.42 (Shoma 21:29): the front view was squashed,
    especially the upper body -- not his imagination.
    Measured: the model itself is trunk width 0.77 /
    arm span 1.18 against height 2.44 (ratios 0.31 /
    0.48), but the isometric projection gives a side
    unit only 71.6px against 125.4px for a height unit
    (0.57), so the drawn front ratio was 0.57 of the
    model's own. Width is corrected back, strongest
    through chest/shoulders/arms (x1.55) and easing to
    x1.12 at the feet so he still stands in the town.
    v6.43 (Shoma 21:34): a little too wide now. Eased
    back to x1.42 at the chest/shoulders and x1.10 at
    the feet -- still un-squashed, no longer spread. */
 /* v6.43 (Shoma 21:38): on the phone v6.42's width was
    right, so the amount stays (feet 1.12, upper 1.55).
    The ramp now finishes below the chest, so chest and
    belly plates widen uniformly instead of shearing
    diagonally (21:36 "chest is bad too"). */
 function gzWidthK(z){return 1.12+0.43*smooth01((z-0.45)/0.80);}
 function P(p){
  var lp=gzLeanPoint(pose0.lean,p[0],p[2]);
  var px=lp[0]*GZ_SIZE,pz=lp[1]*GZ_SIZE;
  var yy0=p[1]*gzWidthK(p[2])*GZ_SIZE+pz*gz.roll;
  /* v6.27: death topple -- rotate side/up so the whole
     mass lies on its side, underside flattened at 0 */
  var fa=(gz.fall||0)*1.35,fc=Math.cos(fa),fs=Math.sin(fa);
  var yy=yy0*fc+pz*fs;
  var zz=Math.max(0.02,-yy0*fs+pz*fc);
  return [base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(zz+bob*GZ_SIZE*(1-(gz.fall||0))),
          base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(zz+bob*GZ_SIZE*(1-(gz.fall||0)))];
 }
 function depth(p){
  var lp=gzLeanPoint(pose0.lean,p[0],p[2]);
  var wx=hd[0]*lp[0]+sd[0]*p[1],wy=hd[1]*lp[0]+sd[1]*p[1];
  return wx*viewer[0]+wy*viewer[1]+lp[1]*0.12;
 }
 /* head-space wrapper: every mesh vertex is scaled and
    pitched as one rigid head, so the inhale motion cannot
    tear the face apart. */
 var headPose=pose0;
 function HP(p){return gzHeadPoint(p,headPose);}
 /* v6.18: the whole lowpoly mesh, animated by group.
    The body rest pose already carries the curved tail;
    dynamic offsets replace that rest centreline with the
    live spine, so walking sway, tail sweep, charge lift
    and roar lash move tail and dorsal rows together.
    Dorsal plates pop out and glow from the tail tip in
    the existing charge timing; legs plant and lift with
    the gait; arms swing, spread for the roar and trail /
    thrust with the inhale arch and firing hunch. */
 var ph=gz.phase,roarE=headPose.roar||0,
     leanE=headPose.lean||0,breath=headPose.breath||0,
     slamE=headPose.slam||0;
 var chargeEnv=0,braceE=0;
 if(gz.act==="beam"){
  chargeEnv=gz.actPhase<GZ_BEAM.hold
   ?Math.min(1,gz.actPhase/2.2)
   :Math.max(0,1-(gz.actPhase-GZ_BEAM.hold)/0.28);
  /* v6.55 (Shoma 22:35): charging is a braced stance --
     slight waist pitch, feet staggered and planted wide,
     tail pressed back/down as a prop, arms cocked.
     The brace settles in over the first seconds, eases
     as he arches to inhale, and returns for the shot. */
  var _bp=gz.actPhase;
  braceE=_bp<GZ_BEAM.fin
   ?smooth01(_bp/2.2)*(0.72+0.28*smooth01(_bp/GZ_BEAM.fin))
   :_bp<GZ_BEAM.hold?1-0.62*smooth01((_bp-GZ_BEAM.fin)/
      (GZ_BEAM.hold-GZ_BEAM.fin))
   :_bp<GZ_BEAM.fire?0.38
   :_bp<=GZ_BEAM.tail?1
   :Math.max(0,1-(_bp-GZ_BEAM.tail)/(GZ_BEAM.dur-GZ_BEAM.tail));
 }
 function spineYAt(x){
  if(x>=-0.35)return 0;
  var fi2=Math.min(11,(-0.35-x)/0.29),tt2=fi2/11;
   return Math.sin(ph*0.9-fi2*0.62)*0.040*fi2*gz.swayAmp
   +Math.sin((gz.idleT||0)*0.45-fi2*0.55)*0.008*fi2*(1-(gz.fall||0))
   +gz.tailSweep*tt2*tt2*1.35
   +Math.sin(gz.actPhase*1.15-fi2*0.68)*0.034*fi2*chargeEnv
   +roarE*Math.sin(gz.roarT*3.4-fi2*0.55)*0.05*fi2;
 }
 /* v6.36: rest centreline of the new body's tail
    (measured from the GLB), so the live spine replaces
    it without a permanent sideways shift. */
 /* v6.39: the reference tail rests straight (y=0), so
    the live spine is pure added sway. */
 var REST_TAIL_Y=[[-0.35,0],[-3.51,0]];
 /* v6.30 (Shoma 2026-12-15 20:21): the tail-end values
    used to sit far below the actual plate roots (0.55
    against a root at 0.85 at the tip), so scaling the
    plate height about that low anchor lifted the root
    itself clear of the thin tail when a row popped --
    the tip fins floated. The tail values now track the
    tail's top surface / plate roots, so roots stay
    planted and only the part above the surface grows. */
 /* v6.36: centreline plate roots of the new body
    (per-plate roots for the pop itself are in
    gzMeshMeta's finBaseV; this table only sets the
    glow gradient and aura height). */
 /* v6.41: measured body-top centreline of the reference
    model. The old table sat far below the actual back
    (0.95 against a top of 1.31 at x -0.6), so the glow
    gradient and aura centred under the plates and the
    blue light floated beside the body. */
 var DORSAL_BASE=[[0.3,2.11],[0.1,2.04],[-0.1,1.94],
  [-0.3,1.75],[-0.5,1.31],[-0.7,1.13],[-0.9,0.70],
  [-1.1,0.55],[-1.3,0.44],[-1.5,0.42],[-1.9,0.37],
  [-2.3,0.41],[-2.7,0.32],[-3.1,0.29],[-3.5,0.26]];
 /* v6.30 (Shoma 20:22): toward the tip the tail axis
    climbs at roughly 28 degrees, so the swept-back
    plates stand at a visibly wrong angle to it. Lean
    them headward, toward perpendicular to the tail --
    near-perpendicular, not dead perpendicular, and
    not overdone: 25 degrees at the very tip, fading
    out where the tail levels off. */
 var TAIL_FIN_TILT=[[-1.9,0],[-2.4,0.05],[-2.8,0.14],
  [-3.1,0.26],[-3.35,0.38],[-3.51,0.44]]; /* max 25deg at tip */
 function finStartAt(x){
  /* v6.23: 13 discrete rows, tail first -- the same
     rows the plates themselves use (see gzMeshMeta). */
  return gzFinRowStart(x);
 }
 function prePopLift(start){
  if(gz.act!=="beam")return 0;
  var dtp=start-gz.actPhase;
  if(dtp<-0.35||dtp>0.70)return 0;
  var q=dtp>0?1-dtp/0.70:1+dtp/0.35;
  q=Math.max(0,Math.min(1,q));
  return q*q*(3-2*q);
 }
 /* v6.63 (Shoma 2026-12-16 00:01, video checked):
    in the early rows the tail segment that is about
    to pop trembles first -- as if the fin wants out --
    and that stretch of tail lifts, segment by segment
    in sequence, before the plate shoots out. The row
    start time is interpolated smoothly along the tail
    so the lift/tremble travels as one wave with no
    step between neighbouring vertices; the plate
    itself rides the same motion rigidly from its root. */
 function finSmoothStart(x){
  var bounds=GZ_FIN_ROW_X,times=GZ_FIN_TIMES;
  if(x<=bounds[0])return times[0];
  for(var i=0;i<bounds.length;i++){
   if(x<bounds[i]){
    var x0=i===0?bounds[0]-0.55:bounds[i-1];
    var k=(x-x0)/Math.max(0.05,bounds[i]-x0);
    return times[i]+(times[i+1]-times[i])*
     Math.max(0,Math.min(1,k));
   }
  }
  return times[times.length-1];
 }
 function finTailMotion(x){
  if(gz.act!=="beam"||x>-0.30)return [0,0,0];
  var start=finSmoothStart(x),dtp=start-gz.actPhase;
  var early=start<11?1:Math.max(0.35,1-(start-11)/14);
  var lead=0.55+0.85*early;
  var lift=0,trem=0;
  if(dtp>0&&dtp<lead){
   var q=1-dtp/lead;
   lift=smooth01(q);
   trem=Math.pow(q,1.6);
  }else if(dtp<=0&&dtp>-0.55){
   var q2=1+dtp/0.55;
   lift=0.35+0.65*q2*q2;
   trem=q2*0.45;
  }
  if(lift<=0&&trem<=0)return [0,0,0];
  var ph2=gz.actPhase*2*Math.PI;
  var ty=trem*early*(0.016*Math.sin(ph2*19+start*7.3)+
    0.009*Math.sin(ph2*27+start*11.1));
  var tz=trem*early*(0.011*Math.sin(ph2*23+start*5.7)+
    0.006*Math.sin(ph2*31+start*9.4));
  return [lift*(0.055+0.075*early),ty,tz];
 }
 var finStateCache={};
 function finStateForStart(start){
  var key=Math.round(start*100),st=finStateCache[key];
  if(st)return st;
  var ext=0,lit=0;
  if(gz.act==="beam"){
   var dtp=start-gz.actPhase;
   if(dtp>0&&dtp<0.55)lit=Math.max(lit,0.30*(1-dtp/0.55));
   var t=gz.actPhase-start;
   if(t>0){
    /* v6.23/v6.45: a row shoots out, overshoots and
       settles, one row at a time from the tail. Measured
       pop time 0.25s early, 0.35s mid-charge, 0.30s
       late (glow area 10->90% in his video). */
    var popT=start<7?0.25:(start<14?0.35:0.30);
    var k=Math.min(1,t/(popT+0.10)),c=2.4,u=k-1;
    ext=Math.max(0,Math.min(1.22,1+(c+1)*u*u*u+c*u*u));
    lit=Math.max(lit,Math.min(1,t/0.12));
   }
   if(lit>0)lit*=0.86+0.14*Math.sin(gz.actPhase*13+start*3.4)
    +0.05*Math.sin(gz.actPhase*29+start*6.1);
   if(gz.actPhase>=GZ_BEAM.hold){
    /* v6.23: the gachan -- every row slams back in.
       v6.63 (Shoma 2026-12-16 00:03-00:04, video
       checked): the plates go back in but the blue
       light does NOT cut out at the gachan. It stays
       lit through the silence, then drains away from
       the tail toward the head in proportion to the
       beam leaving his mouth, and is gone when the
       beam has fully come out. */
    var s=gz.actPhase-GZ_BEAM.hold;
    if(s<0.13){var b=s/0.13;ext=1-1.14*b*b;}
    else if(s<0.50){var b2=(s-0.13)/0.37;ext=-0.14*(1-b2)*(1-b2);}
    else ext=0;
    if(gz.actPhase>=GZ_BEAM.fire){
     var emitted=Math.min(1,(gz.actPhase-GZ_BEAM.fire)/
      Math.max(0.01,GZ_BEAM.end-GZ_BEAM.fire));
     var rowPos=Math.min(1,start/GZ_BEAM.fin);
     var drain=(rowPos-emitted)/0.14+0.5;
     lit*=Math.max(0,Math.min(1,drain));
    }
   }
  }
  st=[ext,Math.max(0,Math.min(1.05,lit)),prePopLift(start)];
  finStateCache[key]=st;return st;
 }
 function finStateAt(x){return finStateForStart(finStartAt(x));}
 var meta=gzMeshMeta();
 /* v6.55 (Shoma 22:38): real lighting on the mesh.
    Face colours are re-lit from the unlit palette by
    the live sun (same env as the town), overcast
    flattening, twilight warmth, blue night ambient and
    a dorsal rim while charging. Cached per environment
    bucket + heading, so it costs nothing per frame. */
 var _envL=cityEnv();
 var _finGlowL=0;
 if(gz.act==="beam"&&gz.actPhase<GZ_BEAM.end)
  _finGlowL=gz.actPhase<GZ_BEAM.hold
   ?smooth01(gz.actPhase/GZ_BEAM.fin)
   :gz.actPhase<GZ_BEAM.fire?1
   :Math.max(0,1-(gz.actPhase-GZ_BEAM.fire)/
     Math.max(0.01,GZ_BEAM.end-GZ_BEAM.fire));
 var _lamp=gzHeliLampModel();
 var _shadeKey=Math.round(_envL.daylight*20)+"|"+
  Math.round(_envL.twilight*10)+"|"+Math.round(_envL.cloud*5)+
  "|"+Math.round(_envL.rain*4)+"|"+
  Math.round(Math.atan2(gz.hy,gz.hx)*4)+"|"+
  Math.round(_finGlowL*24)+"|"+
  (_lamp?Math.round(Math.atan2(_lamp.y,_lamp.x)*10)+","+
   Math.round(_lamp.z*4)+","+Math.round(_lamp.i*8)+","+
   Math.round(_lamp.ax*3)+","+Math.round(_lamp.ay*3)+","+
   Math.round(_lamp.az*3):"-");
 function gzLitFills(part){
  if(part._litKey===_shadeKey)return part._lit;
  var n=part.fills.length,fills=new Array(n),
      rgb=new Float32Array(n*3);
  var dl=_envL.daylight,tw=_envL.twilight,cl=_envL.cloud;
  var sunI=dl*(1-cl*0.62)*(0.55+0.45*Math.min(1,_envL.sunUp*2.2));
  var amb=0.20+0.62*dl+0.10*cl*dl;
  /* sun direction in model space (x fwd, y side, z up) */
  var lx=hd[0]*_envL.sunEast+hd[1]*(-_envL.sunNorth);
  var ly=sd[0]*_envL.sunEast+sd[1]*(-_envL.sunNorth);
  var lz=_envL.sunUp;
  var ll=Math.hypot(lx,ly,lz)||1;lx/=ll;ly/=ll;lz/=ll;
  for(var i=0;i<n;i++){
   var nx=part.normals[i*3],ny=part.normals[i*3+1],
       nz=part.normals[i*3+2];
   var diff=Math.max(0,nx*lx+ny*ly+nz*lz);
   var sky=0.5+0.5*nz; /* hemisphere ambient */
   var li=amb*(0.55+0.45*sky)+sunI*diff*1.05;
   /* dorsal rim from the charging fins */
   var rim=_finGlowL*Math.max(0,-nx)*Math.max(0,nz)*0.55;
   /* v6.63: his own dorsal light falls back on him --
      strongest on the tail/back beside lit plates,
      fading along the body, so the skin beside the
      glowing rows reads blue-lit (not glowing itself) */
   var _selfBlue=0;
   if(_finGlowL>0.01){
    var _fx=part.cx[i];
    var _near=Math.exp(-Math.pow((_fx+1.15)/1.55,2));
    _selfBlue=_finGlowL*_near*
     (0.30+0.70*Math.max(0,nz))*
     (0.55+0.45*Math.max(0,-nx));
   }
   var r=part.baseRgb[i*3]*li*(1+0.18*tw)+rim*40
     +_selfBlue*16;
   var g=part.baseRgb[i*3+1]*li*(1+0.04*tw)+rim*95
     +_selfBlue*52;
   var b=part.baseRgb[i*3+2]*(li*(0.82+0.18*dl)+
     (1-dl)*0.10*sky)*(1-0.20*tw)+rim*150
     +_selfBlue*105;
   /* v6.60: the helicopter searchlight, per face.
      Direction from the face to the lamp, the face's
      angle to it, distance falloff and the beam cone
      (aimed at his chest) together decide how much
      light the face takes -- faces turned toward the
      lamp light up, faces turned away stay dark, so
      he reads as a solid body in the beam. */
   if(_lamp){
    var fdx=_lamp.x-part.cx[i],fdy=_lamp.y-part.cy[i],
        fdz=_lamp.z-part.cz[i];
    var fd=Math.hypot(fdx,fdy,fdz)||1;
    var nd=(nx*fdx+ny*fdy+nz*fdz)/fd;
    /* v6.62 (Shoma 23:38): a strong searchlight means
       contrast -- the lit side blows bright, the shadow
       side falls properly dark instead of staying at
       ambient grey. Crush the ambient on faces turned
       away from the lamp, sharpen the terminator, and
       push lit faces toward white-blue. */
    var crush=1-0.62*Math.min(1,_lamp.i)*
      (1-Math.max(0,nd));
    r*=crush;g*=crush;b*=crush*1.04;
    if(nd>0){
     /* cone: angle between lamp->face and lamp->chest */
     var ax2=_lamp.ax-_lamp.x,ay2=_lamp.ay-_lamp.y,
         az2=_lamp.az-_lamp.z;
     var al=Math.hypot(ax2,ay2,az2)||1;
     var cosC=(-fdx*ax2-fdy*ay2-fdz*az2)/(fd*al);
     var cone=smooth01((cosC-0.22)/0.58);
     if(cone>0){
      var att=16/(6+fd*fd*0.42);
      var sp=_lamp.i*cone*Math.pow(nd,1.7)*att*0.82;
      r+=part.baseRgb[i*3]*sp*1.10+sp*26;
      g+=part.baseRgb[i*3+1]*sp*1.06+sp*24;
      b+=part.baseRgb[i*3+2]*sp*0.95+sp*20;
      /* hot rim where the beam grazes the silhouette */
      var rimL=Math.pow(1-nd,3)*cone*_lamp.i*att;
      r+=rimL*15;g+=rimL*17;b+=rimL*19;
     }
    }
   }
   r=Math.min(255,Math.round(r));
   g=Math.min(255,Math.round(g));
   b=Math.min(255,Math.round(b));
   rgb[i*3]=r;rgb[i*3+1]=g;rgb[i*3+2]=b;
   fills[i]="rgb("+r+","+g+","+b+")";
  }
  part._lit={fills:fills,rgb:rgb};part._litKey=_shadeKey;
  return part._lit;
 }
 var _bodyLit=gzLitFills(meta.body);
 var lvx=viewer[0]*hd[0]+viewer[1]*hd[1],
     lvy=viewer[0]*sd[0]+viewer[1]*sd[1],
     lvz=viewMode==="top"?1.4:0.8;
 var faceCount=0;
 function pushFace(scr,dep,inds,fill,tag,stroke,off){
  var f=GZ_FACE_POOL[faceCount];
  if(!f){f={p:new Float32Array(8),n:0,d:0,fill:"",tag:"",stroke:null};
   GZ_FACE_POOL[faceCount]=f;}
  var n=inds.length-1,dsum=0;
  for(var i=0;i<n;i++){
   var vi=inds[i]+(off||0);
   f.p[i*2]=scr[vi*2];f.p[i*2+1]=scr[vi*2+1];dsum+=dep[vi];
  }
  f.n=n;f.d=dsum/n;f.fill=fill;f.tag=tag;f.stroke=stroke;
  GZ_FACE_LIST[faceCount++]=f;
  if(typeof glCapFaces!=="undefined"&&glCapFaces)
   glCapFaces.push({arr:scr===GZ_BODY_SCR?0:1,
    inds:inds,off:off||0,fill:fill});
 }
 var _it=gz.idleT||0,_trem=pose0.tremor||0;
 var _tremX=_trem*(0.0032*Math.sin(_it*43+0.4)+0.0019*Math.sin(_it*61)),
     _tremY=_trem*(0.0027*Math.sin(_it*51+1.9)+0.0015*Math.sin(_it*71+0.8));
 function projectInto(x,y,z,xyz,scr,dep,vi){
  /* tremor grows with height: feet stay planted */
  var _hw=smooth01((z-0.70)/1.20); /* legs/feet stay planted */
  x+=_tremX*_hw;y+=_tremY*_hw;
  var lp=gzLeanPoint(pose0.lean,x,z);
  xyz[vi*3]=lp[0];xyz[vi*3+1]=y;xyz[vi*3+2]=lp[1];
  var px=lp[0]*GZ_SIZE,pz=lp[1]*GZ_SIZE;
  var yy=y*gzWidthK(z)*GZ_SIZE+pz*gz.roll;
  scr[vi*2]=base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(pz+bob*GZ_SIZE);
  scr[vi*2+1]=base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(pz+bob*GZ_SIZE);
  dep[vi]=(hd[0]*lp[0]+sd[0]*y*gzWidthK(z))*viewer[0]
   +(hd[1]*lp[0]+sd[1]*y*gzWidthK(z))*viewer[1]+lp[1]*0.12;
 }
 /* --- body vertices, deformed by group --- */
 var bv=GZ_BODY_MESH.v;
 for(var gi=0;gi<7;gi++){
  var side=(gi===1||gi===2)?-1:1;
  var lp=ph+(side>0?0:Math.PI);
  var legSwing=0.40*Math.sin(lp)*gz.swayAmp,
      legLift=0.13*Math.max(0,Math.cos(lp))*gz.swayAmp;
  var armSwing=Math.sin(ph+(side>0?Math.PI:0))*0.07*(1-roarE);
  for(var vi=GZ_BODY_MESH.vr[gi][0];vi<GZ_BODY_MESH.vr[gi][1];vi++){
   var x=bv[vi*3],y=bv[vi*3+1],z=bv[vi*3+2];
   if(gi===0){ /* trunk: breath + neck following the head */
    /* v6.33 (Shoma 2026-12-15 20:35): the arch is
       chest-out. The old breath swell was a uniform
       4.5% widening that ran right up into the neck
       (one cause of the neck looking thicker), and
       the chest itself barely moved. Now the ribcage
       opens where the ribs are: the front of the
       chest thrusts forward and lifts against the
       backward lean shift, the sides expand, the
       back settles a little the other way, and the
       whole effect dies out below the neck (gone by
       z 2.12) so the neck keeps its own thickness.
       chestEnv follows the arch itself, so the chest
       stays out through the gachan silence and only
       collapses as he snaps into the firing hunch;
       the roar rides it too via breath. */
    var chestEnv=Math.max(breath,
     Math.min(1,Math.max(0,leanE)/1.45));
    var cw=smooth01((z-1.15)/0.40)
     *(1-smooth01((z-1.95)/0.30)); /* v6.39 B ribcage, dies below neck */
    var fw=smooth01(x/0.35);
    var bw2=smooth01((-x-0.05)/0.30);
    /* v6.42: the old thrust (x +0.25 at the chest front)
       tore the chest away from neck and arms -- white
       triangular holes. A chest-out arch needs a third
       of that on this body. */
    var _chestK=0.7+0.7*breath; /* inhale: chest really out */
    x+=chestEnv*cw*(0.035*fw+0.005-0.009*bw2)*_chestK;
    z+=chestEnv*cw*(0.015*fw+0.004)*_chestK;
    y*=1+chestEnv*cw*(0.008+0.010*fw)*_chestK;
    var ib=(headPose.idleBreath||0)*(1-chestEnv);
    x+=ib*cw*0.018*fw;z+=ib*cw*0.007*fw;
    y*=1+ib*cw*0.008;
    /* v6.42 (Shoma 21:25-21:26): root fix for the tearing.
       Head, neck and chest move as ONE piece: the trunk
       takes the head's exact pitch/yaw/lift/sway, weighted
       smoothly from the waist (0 at z 1.30) to full at the
       neck (z 1.85, where head and trunk overlap), so at
       the junction both sides transform identically and
       no wedge can open in arch, hunch, roar or side aim.
       The old part-way neck pitch (0.62) is what left the
       head floating off the shoulders in his photo. */
    /* v6.43 (Shoma 21:34): the neck read thin. Thicken
       the trunk's neck band front-to-back and across,
       fading out at the chest and at the head junction
       so neither seam moves. */
    var neckw=smooth01((z-1.62)/0.28)
     *(1-smooth01((z-2.18)/0.22));
    if(neckw>0){
     x+=neckw*(0.055*fw-0.045*bw2);
     y*=1+0.14*neckw;
    }
    var uw=smooth01((z-1.48)/0.42);
    if(uw>0){
     var upa=headPose.angle*uw,
         uca=Math.cos(upa),usa=Math.sin(upa);
     var udx=x-GZ_HEAD_PIVOT[0],udz=z-GZ_HEAD_PIVOT[2];
     x=GZ_HEAD_PIVOT[0]+udx*uca-udz*usa;
     z=GZ_HEAD_PIVOT[2]+udx*usa+udz*uca;
     if(headPose.yaw){
      var uyw=headPose.yaw*uw,ucy=Math.cos(uyw),usy=Math.sin(uyw);
      var udx2=x-GZ_HEAD_PIVOT[0];
      x=GZ_HEAD_PIVOT[0]+udx2*ucy-y*usy;y=udx2*usy+y*ucy;
     }
     x+=(headPose.swayX||0)*uw;y+=(headPose.swayY||0)*uw;
     z+=(headPose.lift||0)*uw;
    }
   }else if(gi===1||gi===3){ /* hind legs */
    var lw=Math.pow(clamp01((1.25-z)/1.15),1.25); /* v6.39 B hip */
     x+=legSwing*lw*(1-braceE)
      +0.10*Math.max(0,Math.cos(lp))*Math.sin(Math.PI*lw)
        *(1-braceE)
      /* braced: front foot forward, rear foot back,
         knees bent a little, stance widened */
      +braceE*lw*(side>0?0.17:-0.21)
      -braceE*0.07*Math.sin(Math.PI*lw);
     y+=side*braceE*0.075*lw;
     z+=legLift*Math.pow(lw,1.5)*(1-braceE);
    /* v6.43: stomp raises one foot high then slams it;
       the ram drives both legs in a lunging stride.
       Smooth hip weights, so the hip cannot tear. */
    var _ae=atkE;
    if(_ae.stompLift&&side===_ae.stompSide){
     z+=0.62*_ae.stompLift*Math.pow(lw,1.3);
     x+=0.34*_ae.stompLift*lw;
    }
    if(_ae.ram)x+=0.30*Math.max(0,_ae.ram)*lw*(side>0?1:-0.55);
   }else if(gi===2||gi===4){ /* forearms */
    /* v6.23 (Shoma 19:43): the hands were dangling.
       Godzilla thrusts his arms forward with the elbows
       bent in an L -- upper arm hangs, forearm reaches
       forward. Rotate everything below the elbow up
       about the elbow point, blended across the elbow
       so the upper arm stays put. */
    /* v6.23 (Shoma 19:44): as he inhales at the end of
       the charge the hands rise a little with the arch
       and hold through the gachan. v6.24 (19:46): at
       the firing instant the arms are thrown DOWN hard
       -- the elbow unbends past the thrust so the
       forearms whip down and a little back, the whole
       arm drops, and the hands end low beside the
       belly while the beam spouts, then recover to
       the thrust. slamE carries the overshoot. */
    var inh=Math.max(0,Math.min(1,leanE/1.45));
    /* v6.39: the reference arms hang at his sides, so
       the forearm is bent up about the elbow into the
       L thrust as the rest pose. v6.48 (Shoma 21:55):
       the upper arm was right but the forearm pointed
       up -- the +0.38 bend lifted the hand level with
       the elbow pivot and the extra inhale lift stacked
       on top, so the forearm read as raised, not thrust
       forward. The model's own forearm already runs
       forward and a little down (elbow z1.52, hand
       z1.34), so a +0.20 bend leaves the hand just
       below elbow height: upper arm hanging, forearm
       reaching forward, the L he asked for. The inhale
       still raises the hands a little (+0.12), and the
       firing slam ends at the same thrown-down angle
       as before. */
    var ew=smooth01((x-0.05)/0.35)
     *(1-smooth01((z-1.75)/0.20));
    if(ew>0){
     var ea=(0.20+0.12*inh+0.20*braceE-0.88*slamE)*ew,
         eca=Math.cos(ea),esa=Math.sin(ea);
     var edx=x-0.20,edz=z-1.52;
     x=0.20+edx*eca-edz*esa;
     z=1.52+edx*esa+edz*eca;
    }
    var aw=Math.pow(clamp01((1.95-z)/0.75),1.15);
     x+=(0.11*braceE
      +armSwing*gz.swayAmp*(1-Math.min(1,slamE))*(1-braceE)
     +0.014*Math.sin((gz.idleT||0)*0.85-0.9+side*0.6)*(1-(gz.fall||0))
     -0.16*roarE-0.14*leanE-0.10*slamE)*aw;
y+=side*(0.10*roarE+0.08*slamE+0.07*braceE)*aw;
z+=(0.13*roarE+0.02*leanE+0.04*inh-0.12*slamE-0.05*braceE
     +0.014*Math.sin((gz.idleT||0)*0.85-1.3+side*0.6)*(1-(gz.fall||0)))*aw;
    /* v6.33: chest-out opens the shoulder girdle --
       the shoulders roll back, out and a little down
       while the chest thrusts forward between them,
       instead of the arms just trailing with the lean */
    var chestEnv2=Math.max(breath,inh);
    var shw=smooth01((z-1.65)/0.25); /* v6.39 B shoulders */
    x-=0.070*chestEnv2*shw;
    y+=side*0.015*chestEnv2*shw;
    z-=0.025*chestEnv2*shw;
    /* v6.43: the claw rake -- one arm rises, then sweeps
       down and across the body. Weighted by the same
       forearm falloff, shoulder rides the one-piece
       upper transform below, so nothing tears. */
    var _ce=atkE;
    if(side===_ce.clawSide&&(_ce.claw||_ce.clawRaise)){
     var cw2=aw;
     z+=(0.52*_ce.clawRaise-0.34*Math.max(0,_ce.claw))*cw2;
     x+=(0.30*_ce.clawRaise+0.38*Math.max(0,_ce.claw))*cw2;
     y+=side*(0.20*_ce.clawRaise-0.62*Math.max(0,_ce.claw))*cw2;
    }
    if(_ce.bite){ /* arms brace as the head lunges down */
     x+=0.10*Math.max(0,_ce.bite)*aw;
     z-=0.08*Math.max(0,_ce.bite)*aw;
    }
   }else{ /* tail + dorsal rows ride the live spine */
    /* v6.41: blend spine and neck-follow across the
       shoulder instead of switching at x -0.35, which
       sheared neighbouring plates apart mid-charge. */
    var bw3=smooth01((x+0.85)/0.85);
    if(x<-0.35){
     var tt=clamp01((-0.35-x)/3.10),st=finStateAt(x);
     var _tm=finTailMotion(gi===6&&meta.body.finRootV
       ?meta.body.finRootV[vi*2]:x);
     y+=(spineYAt(x)-gzInterp(REST_TAIL_Y,x))*(1-bw3*0.5)
       +_tm[1];
      z+=_tm[0]*(1-tt*0.18)+_tm[2]
       +roarE*tt*0.12
       -leanE*tt*0.05+Math.abs(gz.tailSweep)*tt*0.18
       /* braced tail: pressed down and back as a prop */
       -braceE*tt*tt*0.11;
      x-=braceE*tt*tt*0.10;
    }
    var fw=smooth01((z-1.70)/0.50)*bw3;
    x+=(headPose.swayX||0)*fw*0.8;
    y+=(headPose.swayY||0)*fw*0.8;
    z+=(headPose.lift||0)*fw*0.8;
    if(gi===6){ /* dorsal plates pop out of the back */
     /* v6.47 (Shoma 21:51): the plates slid vertically
        instead of being pushed out along the way they
        grow. The v6.41 code scaled only the height above
        a centreline surface table, so every tip travelled
        straight up and the plate sheared; side plates
        below that table did not move at all. Now each
        plate extends along its own measured root->tip
        direction (gzMeshMeta finDirV): back plates push
        up-and-back-and-out, tail plates up-and-back, the
        buried root (weight 0) stays planted in the back
        and the tip travels furthest. Rest sits a little
        sunk along the same axis, popped stands out along
        it; the gachan slams it back past rest. The tail
        lean toward perpendicular is a rotation about the
        plate's own root, applied to the plate and to its
        growth direction alike. */
     var st2=finStateForStart(meta.body.finStartV[vi]),
         tilt=gzInterp(TAIL_FIN_TILT,x),
         fdx=meta.body.finDirV[vi*3],
         fdy=meta.body.finDirV[vi*3+1],
         fdz=meta.body.finDirV[vi*3+2];
     if(tilt){
      var tc2=Math.cos(tilt),ts2=Math.sin(tilt),
          rx0=meta.body.finRootV[vi*2],
          rz0=meta.body.finRootV[vi*2+1],
          rdx=x-rx0,rdz=z-rz0;
      x=rx0+rdx*tc2+rdz*ts2;
      z=rz0-rdx*ts2+rdz*tc2;
      var ndx=fdx*tc2+fdz*ts2;
      fdz=-fdx*ts2+fdz*tc2;fdx=ndx;
     }
     /* v6.50 (Shoma 22:00): still not right. Measured
        against his film frames: the plate does not
        stretch -- the whole plate is pushed out of the
        back rigidly, root emerging from the skin, shape
        unchanged, travelling roughly half of its
        own height (rest sits sunk into the back,
        popped stands clear). The v6.47 stretch (tip
        +0.24 of plate height, mid-plate barely moving)
        read as blue shards shearing off the back. Weight
        is now 1 for every vertex of the plate -- a pure
        parallel translation of the separated part, no
        per-vertex deformation at all -- and the sideways fan is
        halved so side plates rise with the back instead
        of separating from it. */
     var push=(st2[0]*0.55-0.30)*meta.body.finAmtV[vi]
      *meta.body.finWgtV[vi];
     x+=fdx*push;y+=fdy*0.5*push;z+=fdz*push;
    }
   }
   /* v6.42: shoulders and the plates behind the head ride
      the same one-piece upper transform as trunk/head, so
      the shoulder and back junctions cannot tear either. */
    if(gi===2||gi===4||gi===6){
     /* v6.55 (Shoma 22:31): the topmost fin stuck out
        sideways like a blade. Cause: this head-follow
        transform switched on per-vertex at x>-0.40, so
        a plate crossing that line had some vertices
        pitched with the head and the rest not -- the
        plate sheared. Dorsal plates now take ONE weight
        per plate, from the plate root, blended smoothly
        along the spine: the whole plate moves as one. */
     /* dorsal plates ride the WAIST rotation only
        (projectInto): adding the head pitch on top
        tipped the topmost plate ~38deg back in the
        inhale, reading as a horizontal blade */
     var uw2=gi===6?0:smooth01((z-1.30)/0.55);
    if(uw2>0){
     var upa2=headPose.angle*uw2,
         uca2=Math.cos(upa2),usa2=Math.sin(upa2);
     var udx3=x-GZ_HEAD_PIVOT[0],udz3=z-GZ_HEAD_PIVOT[2];
     x=GZ_HEAD_PIVOT[0]+udx3*uca2-udz3*usa2;
     z=GZ_HEAD_PIVOT[2]+udx3*usa2+udz3*uca2;
     if(headPose.yaw){
      var uyw2=headPose.yaw*uw2,ucy2=Math.cos(uyw2),usy2=Math.sin(uyw2);
      var udx4=x-GZ_HEAD_PIVOT[0];
      x=GZ_HEAD_PIVOT[0]+udx4*ucy2-y*usy2;y=udx4*usy2+y*ucy2;
     }
     x+=(headPose.swayX||0)*uw2;y+=(headPose.swayY||0)*uw2;
     z+=(headPose.lift||0)*uw2;
    }
   }
   projectInto(x,y,z,GZ_BODY_XYZ,GZ_BODY_SCR,GZ_BODY_DEP,vi);
  }
 }
 /* --- body faces (back faces culled, fills precomputed) --- */
 var bm=meta.body;
 for(var fi=0;fi<GZ_BODY_MESH.f.length;fi++){
  /* v6.42 (Shoma 21:25-21:27): no back-face culling at
     all. Culling by REST normals punched see-through
     holes wherever deformation turned a face (chest,
     hip -- green ground showing through in his photo),
     which is the translucency/no-presence he named.
     Every face draws; the depth sort puts far faces
     first and near faces over them, so the body is a
     solid mass from every angle and pose. */
  /* v6.36: the new body carries 9260 triangular faces
     (the old body was 3688 quads). Faces that project
     under a pixel at the current zoom are skipped --
     invisible detail at pulled-back views, where the
     dense town already costs the most. */
  var _fc=GZ_BODY_MESH.f[fi],_mnx=1e9,_mxx=-1e9,_mny=1e9,_mxy=-1e9;
  for(var _fj=0;_fj<_fc.length-1;_fj++){
   var _sx=GZ_BODY_SCR[_fc[_fj]*2],_sy=GZ_BODY_SCR[_fc[_fj]*2+1];
   if(_sx<_mnx)_mnx=_sx;if(_sx>_mxx)_mxx=_sx;
   if(_sy<_mny)_mny=_sy;if(_sy>_mxy)_mxy=_sy;
  }
  if(_mxx-_mnx<0.45&&_mxy-_mny<0.45)continue; /* v6.41: less detail dropped */
  var fill=_bodyLit.fills[fi];
  /* v6.41 (Shoma 21:22): only the dorsal plates glow.
     The tail skin itself was lit at 0.38 through the
     whole charge -- "it is not the fins, the tail
     itself is glowing" was the wrongness. Tail and back
     skin never take the blue now. */
   if(fi>=GZ_BODY_MESH.fr[6][0]){
    var fst=finStateForStart(bm.finStartF[fi]),lit=fst[1];
    if(lit>0.03){
     /* v6.55 (Shoma 22:31): not just blue paint -- the
        plate EMITS. Root stays dark blue, the body of
        the plate is saturated blue, and the upper part
        runs to a near-white hot core. Gradient is the
        height within the plate (finHgtF), so tail
        plates reach the same core as back plates. */
     var hh=bm.finHgtF[fi];
     var k2=Math.min(1,lit*(0.62+0.72*Math.pow(hh,1.05)));
     var hot=Math.pow(hh,1.35);
     var tr=35+(245-35)*hot,tg=150+(252-150)*hot,
         tb=255;
     fill="rgb("+Math.round(_bodyLit.rgb[fi*3]+(tr-_bodyLit.rgb[fi*3])*k2)+","
      +Math.round(_bodyLit.rgb[fi*3+1]+(tg-_bodyLit.rgb[fi*3+1])*k2)+","
      +Math.round(_bodyLit.rgb[fi*3+2]+(tb-_bodyLit.rgb[fi*3+2])*k2)+")";
    }
   }else if(bm.cx[fi]>-0.75&&bm.cx[fi]<0.35){
    /* light spilling onto the BACK skin beside lit rows
       (never the tail skin: cx cut keeps it on the back) */
    var _bl=finStateAt(bm.cx[fi])[1];
    if(_bl>0.03){
     var _bh=smooth01((bm.cz[fi]
       -(gzInterp(DORSAL_BASE,bm.cx[fi])-0.42))/0.42);
     var _bk=_bl*0.34*_bh;
     if(_bk>0.01)fill="rgb("
      +Math.round(_bodyLit.rgb[fi*3]+(70-_bodyLit.rgb[fi*3])*_bk)+","
      +Math.round(_bodyLit.rgb[fi*3+1]+(155-_bodyLit.rgb[fi*3+1])*_bk)+","
      +Math.round(_bodyLit.rgb[fi*3+2]+(240-_bodyLit.rgb[fi*3+2])*_bk)+")";
    }
   }
  pushFace(GZ_BODY_SCR,GZ_BODY_DEP,GZ_BODY_MESH.f[fi],fill,"",null);
 }
 /* --- head vertices: jaw blend, then the rigid head pose --- */
 var jawDrop=gzJawDrop();
 var jawAngle=Math.asin(Math.max(0,Math.min(0.99,
  (jawDrop-0.22)/0.73)));
 var jca=Math.cos(jawAngle),jsa=Math.sin(jawAngle);
 var hca=Math.cos(headPose.angle),hsa=Math.sin(headPose.angle);
 var headParts=[["skull",0],["jaw",GZ_HEAD_MESH.skull.v.length/3],["membrane",GZ_HEAD_MESH.skull.v.length/3+GZ_HEAD_MESH.jaw.v.length/3]];
 headParts.forEach(function(hp){
  var part=GZ_HEAD_MESH[hp[0]],off=hp[1],hv=part.v;
  for(var vi2=0;vi2<hv.length/3;vi2++){
   var x=hv[vi2*3],y=hv[vi2*3+1],z=hv[vi2*3+2],w=part.w[vi2];
   if(w&&jawAngle){
    /* v6.40 (Shoma 21:14): the jaw was not opening
       properly. The old weights faded by height below
       the mouth line, so the chin only travelled about
       half the rotation and the mouth barely parted.
       Weights are now rigid-jaw: chin and teeth rotate
       fully about the hinge under the ear (0.40,2.12),
       cheek sides stretch at partial weight, the throat
       fades out, and the lower cheek skin of the skull
       follows part-way so the cheek stretches instead
       of tearing open. */
    var jx=x-0.40,jz=z-2.12;
    var rx=0.40+jx*jca+jz*jsa,rz=2.12-jx*jsa+jz*jca;
    x+=(rx-x)*w;z+=(rz-z)*w;
   }
   var dx=x-GZ_HEAD_SRC_PIVOT[0];
   var dz=z-GZ_HEAD_SRC_PIVOT[2];
   var fx2=dx*hca-dz*hsa,fy2=y;
   /* v6.22: same yaw as gzHeadPoint, about the neck pivot */
   var yw2=headPose.yaw||0,cyw2=Math.cos(yw2),syw2=Math.sin(yw2);
   projectInto(
    GZ_HEAD_PIVOT[0]+(headPose.swayX||0)+fx2*cyw2-fy2*syw2,
    fx2*syw2+fy2*cyw2+(headPose.swayY||0),
    GZ_HEAD_PIVOT[2]+headPose.lift+dx*hsa+dz*hca,
    GZ_HEAD_XYZ,GZ_HEAD_SCR,GZ_HEAD_DEP,off+vi2);
  }
  var hm=meta[hp[0]];
  for(var fi2=0;fi2<part.f.length;fi2++){
   /* v6.42: head faces all draw too (see body note) --
      culled cheek/jaw faces were part of the torn,
      see-through mouth and neck. */
   /* v6 head notes: no full outlines on individual facets */
   pushFace(GZ_HEAD_SCR,GZ_HEAD_DEP,part.f[fi2],
    gzLitFills(hm).fills[fi2],
    part.t.charAt(fi2)==="m"?"mouth":"head",null,off);
  }
 });
 /* v6.41 (Shoma 21:20): the mouth tore open at the
    sides -- jaw rotation left a see-through slit between
    upper and lower cheek. A reptile mouth membrane now
    joins the two: a strip along each mouth line whose
    lower edge rides the jaw hinge, stretching as the
    jaw opens. Dark mouth-red, tagged "head" so the beam
    interleaves with it like the rest of the face. */
 (function(){
  /* v6.42: the strip sat OUTSIDE the cheek line (y 0.205
     at the back) and flew like a red flag in his photo.
     It now runs inside the mouth line, inset from the
     cheek surface at each x, dark mouth-red. */
  var mx=[0.46,0.50,0.54,0.58,0.62],
      my=[0.118,0.108,0.098,0.088,0.078],
      mz=[2.045,2.052,2.058,2.064,2.070];
  [-1,1].forEach(function(side){
   for(var mi=0;mi<mx.length-1;mi++){
    var quad=[];
    [[mi,0],[mi+1,0],[mi+1,1],[mi,1]].forEach(function(c){
     var lx=mx[c[0]],ly=my[c[0]]*side,lz=mz[c[0]];
     if(c[1]){ /* lower edge: jaw hinge rotation, inset */
      ly*=0.78;lz-=0.05;
      var jx=lx-0.40,jz=lz-2.12;
      lx=0.40+jx*jca+jz*jsa;lz=2.12-jx*jsa+jz*jca;
     }
     var q=HP([lx,ly,lz]);
     quad.push([P(q),depth(q)]);
    });
    var mf=GZ_FACE_POOL[faceCount];
    if(!mf){mf={p:new Float32Array(8),n:0,d:0,fill:"",
      tag:"",stroke:null};GZ_FACE_POOL[faceCount]=mf;}
    var md=0;
    quad.forEach(function(c,ci){
     mf.p[ci*2]=c[0][0];mf.p[ci*2+1]=c[0][1];md+=c[1];});
    mf.n=4;mf.d=md/4-0.10;mf.tag="head";mf.stroke=null;
    mf.fill=side>0?"#1e0d12":"#190a0f";
    GZ_FACE_LIST[faceCount++]=mf;
   }
  });
 })();
 /* mouth-cavity glow while charging / firing, inside the
    mesh mouth and before the shaft (tag "mouth"). */
 if(gz.act==="beam"&&((gz.actPhase>=GZ_BEAM.fin&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  /* v6.43 (Shoma 21:34): the glow quad stuck out of
     the mouth as a blue triangle on his nose. Smaller,
     further back and lower, inside the mouth cavity. */
   var glowLocal=[[0.50,-0.03,1.99],[0.60,0,2.00],
    [0.50,0.03,1.99],[0.52,0,1.93]];
  var gf=GZ_FACE_POOL[faceCount];
  if(!gf){gf={p:new Float32Array(8),n:0,d:0,fill:"",tag:"",stroke:null};
   GZ_FACE_POOL[faceCount]=gf;}
  var gd=0;
  glowLocal.forEach(function(p,pi){
   var q=HP(p),sp=P(q);gd+=depth(q);
   gf.p[pi*2]=sp[0];gf.p[pi*2+1]=sp[1];
  });
  gf.n=4;gf.d=gd/4;gf.tag="mouth";gf.stroke=null;
  gf.fill=gz.actPhase>=GZ_BEAM.fire-0.45?"rgba(190,230,255,.55)"
   :"rgba(140,220,255,"+(0.45+0.45*Math.min(1,
     (gz.actPhase-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin))).toFixed(3)+")";
  GZ_FACE_LIST[faceCount++]=gf;
 }
 var faces=GZ_FACE_LIST;faces.length=faceCount;
 var finGlowPts=[];
 /* v6.49: a tight aura over the tail plates too --
    v6.41 removed it entirely so the tail body would
    not read as glowing, but with the plate tint also
    near-invisible the tail rows looked unlit. The
    tail points sit at plate height with a small
    radius, so the light hugs the plates and does not
    wash the tail skin blue. */
 [0.15,-0.25,-0.70,-1.20,-1.65,-2.05,-2.45,-2.85,-3.25]
 .forEach(function(fx){
  var st=finStateAt(fx);
  if(st[1]>0.03)finGlowPts.push([fx,spineYAt(fx),
   gzInterp(DORSAL_BASE,fx)+(fx<-1.4?0.09+0.05*st[0]
    :0.16+0.10*st[0]),st[1],fx<-1.4?0.02:0.22]);
 });
 faces.sort(function(a,b){return a.d-b.d;});
 /* v6.62: the 3D town draws this same deformed mesh in
    WebGL (captured above); skip the canvas painting. */
 if(typeof gl3Capturing!=="undefined"&&gl3Capturing)return;
 /* shadow first. v6.17 (Shoma 19:15): it was just a
    round ellipse. Now the mesh itself (tail, legs,
    torso, arms, neck, head, dorsal plates) is
    projected onto the ground plane along the light
    direction and filled as one silhouette, so the
    shadow has his actual shape -- spiky back, long
    tail, planted feet -- and follows the walk, the
    inhale arch, the firing hunch, the roar and the
    map rotation. Feet (z~0) stay under the feet;
    higher parts fall further to the side. Faces
    turned away from the light are skipped (their
    projection is covered by the lit side), and each
    polygon is wound the same way so overlaps fill
    instead of cancelling. One path, one fill. */
 ctx.save();
 var _shA=0.05+0.27*_envL.daylight*(1-_envL.cloud*0.65);
 function _shadowPart(xyz,faceList,normals,off,ox2,oy2){
  for(var fi3=0;fi3<faceList.length;fi3++){
   if(normals[fi3*3]*0.19-normals[fi3*3+1]*0.28
      +normals[fi3*3+2]*0.94<=-0.25)continue;
   var inds=faceList[fi3],n3=inds.length-1,sp=[],area=0;
   for(var si=0;si<n3;si++){
    var vi3=inds[si]+off;
    var qx0=xyz[vi3*3],qy0=xyz[vi3*3+1],qz0=xyz[vi3*3+2];
    var qh0=qz0*GZ_SIZE+bob*GZ_SIZE;
    var qfa=(gz.fall||0)*1.35,qfc=Math.cos(qfa),qfs=Math.sin(qfa);
    var qyRaw=qy0*gzWidthK(qz0)*GZ_SIZE+qh0*gz.roll;
    var qh=Math.max(0,-qyRaw*qfs+qh0*qfc);
    var qx=qx0*GZ_SIZE-0.20*qh; /* xyz already waist-rotated */
    var qy=qyRaw*qfc+qh0*qfs+0.30*qh;
    sp.push([base[0]+fwdS[0]*qx+sideS[0]*qy+(ox2||0),
             base[1]+fwdS[1]*qx+sideS[1]*qy+(oy2||0)]);
   }
   for(var sj=0;sj<sp.length;sj++){
    var sa=sp[sj],sb=sp[(sj+1)%sp.length];
    area+=(sb[0]-sa[0])*(sb[1]+sa[1]);
   }
   if(Math.abs(area)<1)continue; /* v6.36: sub-pixel shadow facets */
   if(area>0)sp.reverse();
   ctx.moveTo(sp[0][0],sp[0][1]);
   for(var sk=1;sk<sp.length;sk++)ctx.lineTo(sp[sk][0],sp[sk][1]);
   ctx.closePath();
  }
 }
 function _shadowAll(ox2,oy2){
  _shadowPart(GZ_BODY_XYZ,GZ_BODY_MESH.f,meta.body.normals,0,ox2,oy2);
  _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.skull.f,meta.skull.normals,0,ox2,oy2);
  _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.jaw.f,meta.jaw.normals,
   GZ_HEAD_MESH.skull.v.length/3,ox2,oy2);
  _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.membrane.f,
   meta.membrane.normals,
   GZ_HEAD_MESH.skull.v.length/3+GZ_HEAD_MESH.jaw.v.length/3,ox2,oy2);
 }
 /* soft edge: a faint offset pass under the core pass,
    weaker under cloud and at night */
 ctx.fillStyle="rgba(0,0,0,"+(_shA*0.45).toFixed(3)+")";
 ctx.beginPath();_shadowAll(2.5,1.5);ctx.fill();
 ctx.fillStyle="rgba(0,0,0,"+_shA.toFixed(3)+")";
 ctx.beginPath();_shadowAll(0,0);ctx.fill();
 /* blue aura along the lit dorsal rows */
  /* v6.55: emission halo in the air around the plates --
     white-blue core falling off to blue, drawn under the
     body so it spills past the silhouette, then again
     over the back (below) as reflected light. Tail
     points stay tight so the tail skin itself stays dark. */
  /* interpolated along the spine so the emission is
     one continuous bloom, never a row of circles */
  (function(){
   var scr=finGlowPts.map(function(g){
    return {p:P([g[0],g[1],g[2]]),g:g};});
   for(var si=0;si<scr.length;si++){
    var a=scr[si],b=scr[Math.min(scr.length-1,si+1)];
    var dist=Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1]);
    var steps=si<scr.length-1?
     Math.max(1,Math.round(dist/Math.max(6,TW()*0.14))):1;
    for(var sj=0;sj<steps;sj++){
     var k=steps===1?0:sj/steps;
     var gx=a.g[0]+(b.g[0]-a.g[0])*k;
     var gs=a.g[3]+(b.g[3]-a.g[3])*k;
     var gw=a.g[4]+(b.g[4]-a.g[4])*k;
     var gr=TW()*(gx<-1.4?0.40:0.72+gw*0.95);
     gzSoftGlow(ctx,
      a.p[0]+(b.p[0]-a.p[0])*k,
      a.p[1]+(b.p[1]-a.p[1])*k,
      gr,gr*0.82,"110,200,255",0.10*gs);
     gzSoftGlow(ctx,
      a.p[0]+(b.p[0]-a.p[0])*k,
      a.p[1]+(b.p[1]-a.p[1])*k,
      gr*0.48,gr*0.40,"230,248,255",0.13*gs);
    }
   }
  })();
 ctx.lineJoin="round";
 /* v5.99 (Shoma 15:10): the beam is interleaved with the
    head itself. Far-side head faces and the whole body
    draw first, then the shaft, then near-side skull/jaw/
    teeth over its root -- so it spouts from inside the
    mouth aperture, neither from behind the body nor
    pasted on top of the face. */
 var _mouthLocal=gzHeadPoint([0.64,0,
  2.04-0.14*gzJawDrop()],headPose);
 var _mouthDepth=depth(_mouthLocal);
 function _drawFace(f){
  ctx.beginPath();ctx.moveTo(f.p[0],f.p[1]);
  for(var i=1;i<f.n;i++)ctx.lineTo(f.p[i*2],f.p[i*2+1]);
  ctx.closePath();ctx.fillStyle=f.fill;ctx.fill();
  if(f.stroke){ctx.strokeStyle=f.stroke;ctx.lineWidth=1;ctx.stroke();}
 }
 if(beamFn){
  faces.forEach(function(f){
   if(f.tag!=="head"||f.d<_mouthDepth-0.015)_drawFace(f);});
  beamFn();
  faces.forEach(function(f){
   if(f.tag==="head"&&f.d>=_mouthDepth-0.015)_drawFace(f);});
  }else faces.forEach(_drawFace);
  /* reflected emission over the back plates/skin */
  if(finGlowPts.length){
   ctx.save();ctx.globalCompositeOperation="lighter";
   finGlowPts.forEach(function(g){
    var gp=P([g[0],g[1],g[2]]);
    if(g[0]<-1.4){ /* tight on tail plates only */
     gzSoftGlow(ctx,gp[0],gp[1],TW()*0.62,TW()*0.48,
      "120,205,255",0.30*g[3]);
     gzSoftGlow(ctx,gp[0],gp[1],TW()*0.34,TW()*0.27,
      "190,235,255",0.30*g[3]);
     return;
    }
    var gr=TW()*(0.85+g[4]*1.05);
    gzSoftGlow(ctx,gp[0],gp[1],gr,gr*0.82,
     "120,205,255",0.22*g[3]);
    gzSoftGlow(ctx,gp[0],gp[1],gr*0.42,gr*0.35,
     "240,252,255",0.17*g[3]);
   });
   ctx.restore();
  }
 /* v6.18: the v6 mesh carries modelled eyes; only the
    charging glow is overlaid, on the viewer-side iris
    (authored [1.33,+-0.15,1.875]). */
 if(gz.act==="beam"&&((gz.charge>0.9&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
  var ep=P(HP([0.63,0.06*eyeSide,2.21])); /* v6.39 B eye */
  gzSoftGlow(ctx,ep[0],ep[1],TW()*0.055,TW()*0.04,
   "140,215,255",0.75);
  ctx.fillStyle="#dff4ff";ctx.beginPath();
  ctx.ellipse(ep[0],ep[1],Math.max(0.7,TW()*0.011),
              Math.max(0.5,TW()*0.007),-0.35*eyeSide,0,7);
  ctx.fill();
 }
 ctx.restore();
}
function gzDrawPrints(){
 /* v6.10 (Shoma 2026-12-15 18:20): the footprint
    perspective felt off. It was drawn as a screen-space
    ellipse merely rotated to the heading, so in the
    isometric view it stood up off the ground (worst
    walking toward the viewer), its width axis was
    screen-perpendicular instead of ground-perpendicular,
    and TW() made it a different ground size in each view.
    Now the print is laid in the ground plane itself: the
    canvas transform is built from the projected forward
    and lateral ground basis vectors (the same basis the
    bodies use), so sole and toes foreshorten and shear
    exactly with the town, in top view and isometric
    alike. Sizes are the feet's own ground dimensions
    (sole length/width and toe reach, in tiles, relative
    to the ankle point the print is recorded at), so the
    mark matches the foot that made it. Local units are
    hundredths of a tile so gzSmokeBlob's pixel-size
    guard still applies. */
 gzPrints.forEach(function(p){
  var e=elevAt(p.x,p.y);
  var s=proj(p.x,p.y,e);
  var a=0.34*(1-p.life/26);
  var ca=Math.cos(p.ang),sa=Math.sin(p.ang);
  var pf=proj(p.x+ca,p.y+sa,e),pl=proj(p.x-sa,p.y+ca,e);
  var fwd=[pf[0]-s[0],pf[1]-s[1]],
      lat=[pl[0]-s[0],pl[1]-s[1]];
  var dims=p.kind==="kong"
   ?{cx:0.13,cy:0.056,rx:0.31,ry:0.15,
     toeX:0.47,toeRx:0.085,toeRy:0.040,toeGap:0.09}
   :p.kind==="ultraman"
   ?{cx:0.02,cy:-0.14,rx:0.19,ry:0.082,
     toeX:0,toeRx:0,toeRy:0,toeGap:0}
   :{cx:0.38,cy:-0.092,rx:0.62,ry:0.35,
     toeX:1.02,toeRx:0.176,toeRy:0.078,toeGap:0.184}; /* v6.41: foot doubled */
  var cy=dims.cy*(p.side||0);
  ctx.save();
  ctx.transform(fwd[0]/100,fwd[1]/100,lat[0]/100,lat[1]/100,
                s[0],s[1]);
  gzSmokeBlob(dims.cx*100,cy*100,dims.rx*100,dims.ry*100,
   p.x*31+p.y*57,a,"30,26,18",0);
  if(dims.toeRx>0)[-1,0,1].forEach(function(to,ti){
   gzSmokeBlob(dims.toeX*100,(cy+to*dims.toeGap)*100,
    dims.toeRx*100,dims.toeRy*100,
    p.x*17+p.y*29+ti*13,a,"30,26,18",0);
  });
  ctx.restore();
 });
}
function gzDrawDebris(){
 gzDebris.forEach(function(p){
  var s=proj(p.x,p.y,p.z),sz=Math.max(1.5,p.s*TW());
  ctx.save();ctx.translate(s[0],s[1]);ctx.rotate(p.rot);
  ctx.fillStyle=p.c;
  ctx.fillRect(-sz/2,-sz/2,sz,sz*0.78);
  ctx.fillStyle="rgba(255,255,255,.20)";
  ctx.fillRect(-sz/2,-sz/2,sz,sz*0.30);
  ctx.strokeStyle="rgba(0,0,0,.4)";ctx.lineWidth=1;
  ctx.strokeRect(-sz/2,-sz/2,sz,sz*0.78);
  ctx.restore();
 });
 gzDust.forEach(function(p){
  var s=proj(p.x,p.y,p.z);
  var a=0.16*(1-p.life/p.max);
  gzSmokeBlob(s[0],s[1],p.r*TW(),p.r*TW()*0.72,
   p.x*41+p.y*23,a,"196,184,158",0);
 });
}
/* v5.79 (Shoma 12:25-12:26): King Ghidorah, King Kong and
   Ultraman join Godzilla. Chosen from the Disasters menu;
   each comes from a random direction and crosses the town.
   Ghidorah (three necks, great wings, two tails, gold) and
   Kong destroy as they go; Ultraman does not -- he fights
   the kaiju, hand to hand and with the Specium ray, until
   they retreat, then flies away. Destruction stays visual
   only; saved town data is never touched. */
function kaijuActor(kind,name){
 return {kind:kind,name:name,x:-8,y:20,hx:1,hy:0,phase:0,roll:0,stepSide:-1,
  mode:"absent",wi:0,way:[],hp:100,hpMax:100,foe:null,anger:0,fall:0,deadT:0,
  stagger:0,act:"none",
  actPhase:0,actT:6,hitDone:false,zOff:0,beamT:[],timer:0,
  victory:0,seed:rnd()*10};
}
var kg=kaijuActor("ghidorah","キングギドラ");
var kong=kaijuActor("kong","キングコング");
var ultra=kaijuActor("ultraman","ウルトラマン");
var KAIJU=[kg,kong,ultra];
function kaijuInTown(k){
 return k.mode!=="absent"&&k.x>0&&k.x<W&&k.y>0&&k.y<H;
}
/* v6.25: appearance as one function. The random visit
   and the test button share it, so the button appearance
   is the real one: Suite II starts at once (inside the
   tap, which iOS requires) and the roar lands about
   7 seconds into the music.
   v6.26 (Shoma 2026-12-15 20:02): before that music there
   is an omen. The ordinary BGM cuts out, then four
   footsteps land outside the town, each one nearer --
   the real step sample pitched lower the farther away
   it is, a delayed ground-rumble under it, the screen
   trembling harder each time, dust shaken loose at the
   edge he is coming from, and cars near that edge
   starting to flee. A held breath after the last step,
   and only then does he appear and the Suite start. */
var GZ_OMEN_STEPS=[0.15,1.75,3.35,4.95];
var GZ_OMEN_DUR=6.1;
function gzOmenPoint(){
 var rt=gz.omenRoute;
 if(!rt)return [gz.x,gz.y];
 return [Math.max(0.5,Math.min(W-0.5,rt.x+rt.hx*6)),
         Math.max(0.5,Math.min(H-0.5,rt.y+rt.hy*6))];
}
function gzOmenStep(i){
 var strength=[0.16,0.32,0.55,0.90][i]||0.9;
 var pt=gzOmenPoint();
 if(gz.omenRoute&&gz.omenRoute.bay){
  /* v6.59 (Shoma 23:11): no footstep omen from the sea.
     Instead a premonition: the bay surface swells and
     foams where he is about to rise, birds of spray
     bursting up, the swell growing each beat. */
  var sp=[gz.omenRoute.x,gz.omenRoute.y];
  gzFire.push({kind:"swell",x:sp[0],y:sp[1],
   z:elevAt(sp[0],sp[1]),vx:0,vy:0,vz:0,
   life:0,max:3.4,seed:rnd(),strength:strength});
  gz.shake=Math.max(gz.shake,[0.03,0.07,0.13,0.22][i]||0.22);
  if(i>=2)gzPlayBuf(gzAudio.crashBuf,0.16*strength,0.40,0.22);
  msg=i<2?"東京湾の海面が、静かに盛り上がってくる…"
         :"海が泡立っている。何かが上がってくる";
  updateStatus();
  return;
 }
 /* distant steps are lower and softer; the last one is
    nearly a real foot plant */
 gzPlayBuf(gzAudio.stepBuf,strength,0.52+i*0.06);
 gzPlayBuf(gzAudio.crashBuf,strength*0.45,0.44+i*0.04,0.18);
 gz.shake=Math.max(gz.shake,[0.10,0.20,0.36,0.62][i]||0.62);
 gzFire.push({kind:"omen",x:pt[0],y:pt[1],
  z:elevAt(pt[0],pt[1]),vx:0,vy:0,vz:0,
  life:0,max:2.6,seed:rnd(),strength:strength});
 if(gzFire.length>90)gzFire.splice(0,gzFire.length-90);
 var radius=4+i*2.5;
 cars.forEach(function(car){
  if(car.state!=="drive")return;
  if(Math.hypot(car.x-pt[0],car.y-pt[1])>radius)return;
  car.panic=Math.max(car.panic,1.2+i*0.8);
  car.fleeX=pt[0];car.fleeY=pt[1];
 });
}
function gzStartOmen(route){
 gzEnsureCtx();gzLoadAudio();
 gz.omenT=0;gz.omenStep=0;gz.omenRoute=route||null;
 gzBgmStop(true); /* the town music cuts; then the steps */
 if(route){
  gz.mode="omen";
  gz.x=route.x-route.hx*4;gz.y=route.y-route.hy*4;
  gz.hx=route.hx;gz.hy=route.hy;
  gz.foe=null;gz.anger=0;gz.act="none";gz.charge=0;
  gz.compress=0;gz.roarT=-1;
 }else{
  /* Already here (test button): the Suite is withheld
     until the omen has run, then restarted from the top
     with its +7s roar, exactly like an appearance. */
  gz.themeOn=false;gz.themeStarted=false;
  gz.roared=false;gz.roarIn=-1;gz.roarPending=false;
  gzAudio.themeFade=null;
  if(gzAudio.theme){
   gzAudio.theme.pause();
   try{gzAudio.theme.currentTime=0;}catch(e){}
  }
 }
 msg=route&&route.bay?"東京湾が、妙に静かだ…":"地鳴りが近づいてくる…";updateStatus();
}
function gzOmenUpdate(dt){
 if(gz.omenT<0)return;
 gz.omenT+=dt;
 while(gz.omenStep<GZ_OMEN_STEPS.length&&
       gz.omenT>=GZ_OMEN_STEPS[gz.omenStep]){
  gzOmenStep(gz.omenStep);gz.omenStep++;
 }
 if(gz.omenT<GZ_OMEN_DUR)return;
 var route=gz.omenRoute;
 gz.omenT=-1;gz.omenStep=0;gz.omenRoute=null;
 if(route)gzSpawnGodzilla(route);
 else gzAppearanceAudio();
}
function gzSpawnGodzilla(route){
 var rt=route||godzillaRoute();
 gz.mode="approach";gz.x=rt.x;gz.y=rt.y;gz.wi=0;gzWay=rt.way;
 gz.hx=rt.hx;gz.hy=rt.hy;gz.hp=GZ_HP_MAX;gz.hpMax=GZ_HP_MAX;gz.hurtAgo=99;gz.fall=0;gz.deadT=0;gz.stagger=0;
 gz.foe=null;gz.anger=0;
 gz.roaredLeave=false;gz.roarT=-1;
 gz.act="none";gz.actT=8+rnd()*6;gz.charge=0;gz.tailSweep=0;gz.compress=0;
 gzLoadAudio();gzAppearanceAudio();
 /* v6.59: dobaan -- he bursts out of Tokyo Bay in a
    water explosion, then lands and walks ashore. */
 gz.emergeStart=performance.now();gz.emergeSplash=false;
 gz.sink=2.22;
 gzFire.push({kind:"splash",x:gz.x,y:gz.y,
  z:elevAt(gz.x,gz.y),vx:0,vy:0,vz:0,
  life:0,max:3.2,seed:rnd(),strength:0.8,scale:0.6});
 gzFire.push({kind:"ripple",x:gz.x,y:gz.y,
  z:elevAt(gz.x,gz.y),vx:0,vy:0,vz:0,
  life:0,max:6.5,seed:rnd(),strength:1,scale:4.6});
 gz.shake=Math.max(gz.shake,0.85);
 gzPlayBuf(gzAudio.crashBuf,0.95,0.46,0.05);
 msg="海面に、背鰭が見える…";updateStatus();
 if(typeof gzEmergencyBroadcast==="function")
  gzEmergencyBroadcast();
}
function gzTestSummon(){
 gzEnsureCtx();gzLoadAudio();gzResetCasualties();
 if(gz.mode==="omen"){
  /* press again to hear the omen from the top */
  gzStartOmen(gz.omenRoute);
 }else if(gz.mode==="absent"||gz.mode==="leave"||gz.mode==="dead"){
  gz.beamQueued=false;
  gzStartOmen(godzillaRoute());
 }else if(gz.act==="beam"){
  /* mid-beam the music belongs to the beam timeline */
  gzAppearanceAudio();
  msg="ゴジラ出現（曲を最初から）";
 }else{
  gzStartOmen(null);
 }
 updateStatus();
}
function gzTestBeam(){
 gzEnsureCtx();gzLoadAudio();
 if(gz.mode==="absent"||gz.mode==="leave"||gz.mode==="dead"){
  gzStartOmen(godzillaRoute());gz.beamQueued=true;
  msg="地鳴りが近づいてくる…町に入ったらチャージ開始";
 }else if(gz.mode==="omen"||gz.mode==="approach"){
  gz.beamQueued=true;
  msg="町に入ったらチャージ開始";
 }else{
  gzStartBeam();
  msg="チャージ開始";
 }
 updateStatus();
}
function summonKaiju(kind){
 gzEnsureCtx();gzLoadAudio();gzResetCasualties();
 if(kind==="godzilla"){
  if(gz.mode==="absent")gz.nextIn=Math.min(gz.nextIn,0.1);
  return;
 }
 var k=kind==="ghidorah"?kg:kind==="kong"?kong:ultra;
 if(k.mode!=="absent")return;
 var rt=kaijuRoute();
 k.x=rt.x;k.y=rt.y;k.way=rt.way;k.wi=0;k.hx=rt.hx;k.hy=rt.hy;
 k.mode="approach";k.hp=kind==="ghidorah"?130:110;k.hpMax=k.hp;
 k.foe=null;k.anger=0;
 k.act="none";k.actPhase=0;k.actT=5+rnd()*4;k.stagger=0;
 k.victory=0;k.timer=0;k.fall=0;k.deadT=0;
 k.zOff=kind==="ghidorah"?0.55:kind==="ultraman"?2.4:0;
 gz.shake=Math.min(2.0,gz.shake+0.7);
 gzPlayBuf(gzAudio.crashBuf,0.8,0.7);
}
function kaijuSmash(k,radius){
 if(k.x<-1||k.x>W+1||k.y<-1||k.y>H+1)return;
 kaijuBodyBump(k,radius+0.8);
 if(k.kind==="ghidorah")vehicleShock(k.x,k.y,2.7,1.7,k.kind);
 else{vehicleCrush(k.x,k.y,radius+0.25,k.kind);
  gzCrushAt(k.x,k.y,radius+0.2);}
 var cx=Math.round(k.x),cy=Math.round(k.y);
 for(var y=cy-2;y<=cy+2;y++)for(var x=cx-2;x<=cx+2;x++){
  var a=tile(x,y);if(!a||!a.b)continue;
  var key=x+","+y;if(gzHit[key])continue;
  if(Math.hypot(x+0.5-k.x,y+0.5-k.y)>radius)continue;
  var px=(x+0.5-k.x)+k.hx*0.9,py=(y+0.5-k.y)+k.hy*0.9;
  gzAddHit(x,y,a,px,py,{source:"body",power:0.82});
  gzSpawnDebris(x+0.5,y+0.5,10,3.4,34);
  gzSpawnDust(x+0.5,y+0.5,4,true);
  gz.shake=Math.min(1.8,gz.shake+0.8*gzScreenVol(x,y));
  gzPlayBuf(gzAudio.crashBuf,0.9*gzScreenVol(x,y),0.9+rnd()*0.16);
 }
}
/* v5.81 (Shoma 12:43): every kaiju destroys the town, but when
   an attack LANDS on another one, the victim gets angry, turns
   around and fights back. Beams, tail, chest-beat, specium ray
   and body contact all register; anger lasts 30s and refreshes
   on every hit, and clears when the foe retreats or vanishes. */
function kaijuAll(){return [gz,kg,kong,ultra];}
function kaijuAlive(k){
 return !!k&&(k.mode==="walk"||k.mode==="approach")&&(k.hp==null||k.hp>0);
}
function kaijuFoe(k){
 if(k.foe&&!kaijuAlive(k.foe))k.foe=null;
 return k.foe||null;
}
function kaijuAnger(victim,attacker){
 if(!victim||!attacker||victim===attacker)return;
 if(!kaijuAlive(victim)||!kaijuAlive(attacker))return;
 var fresh=victim.foe!==attacker;
 victim.foe=attacker;victim.anger=30;
 if(victim.actT!=null)victim.actT=Math.min(victim.actT,0.6);
 if(fresh){msg=(victim.name||"怪獣")+"が怒った";updateStatus();}
}
function kaijuBlastHits(attacker,x,y,radius,dmg){
 if(!attacker)return;
 kaijuAll().forEach(function(k){
  if(k===attacker||!kaijuAlive(k))return;
  if(Math.hypot(k.x-x,k.y-y)>radius+1.15)return;
  if(dmg>0)kaijuDamage(k,dmg,attacker);else kaijuAnger(k,attacker);
 });
}
function kaijuMeleeHit(attacker,radius,dmg){
 kaijuAll().forEach(function(k){
  if(k===attacker||!kaijuAlive(k))return;
  if(Math.hypot(k.x-attacker.x,k.y-attacker.y)>radius)return;
  kaijuDamage(k,dmg,attacker);
  var shove=k===gz?0.02:0.12;
  k.x+=(k.x-attacker.x)*shove;k.y+=(k.y-attacker.y)*shove;
 });
}
function kaijuBodyBump(attacker,radius){
 kaijuAll().forEach(function(k){
  if(k===attacker||!kaijuAlive(k))return;
  if(Math.hypot(k.x-attacker.x,k.y-attacker.y)>radius)return;
  var now=performance.now();
  if(k.lastBump&&now-k.lastBump<4000)return;
  k.lastBump=now;kaijuAnger(k,attacker);
 });
}
function kaijuTurn(k,dx,dy,dt,rate){
 if(!dx&&!dy)return;
 var want=Math.atan2(dy,dx),cur=Math.atan2(k.hy,k.hx);
 var diff=want-cur;
 while(diff>Math.PI)diff-=Math.PI*2;
 while(diff<-Math.PI)diff+=Math.PI*2;
 var max=(rate||1.5)*dt;
 cur+=Math.max(-max,Math.min(max,diff));
 k.hx=Math.cos(cur);k.hy=Math.sin(cur);
}
/* v6.27 (Shoma 2026-12-15 20:07): an empty health bar
   means death, for every kaiju and for Ultraman. Before,
   hp<=0 only made them turn and walk away, bar empty,
   still on their feet. Now they topple sideways where
   they stand (fall 0->1 rotates the body onto its side
   in the draw code), land with dust and a shake, lie
   there a while, then fade out. */
function kaijuDie(k){
 k.hp=0;k.mode="dead";k.deadT=0;k.fall=0;k.act="none";
 k.foe=null;k.anger=0;k.stagger=0;k.victory=0;
 kaijuAll().forEach(function(o){
  if(o.foe===k){o.foe=null;o.anger=0;}
 });
 if(k!==ultra&&kaijuAlive(ultra))ultra.victory=2.2;
 msg=(k===gz?"ゴジラ":k.name)+"が倒れた";updateStatus();
 if(k===gz){
  gz.charge=0;gz.compress=0;gz.beamQueued=false;
  gz.omenT=-1;gz.omenStep=0;gz.omenRoute=null;
  if(gz.beamVoice){try{gz.beamVoice.src.stop();}catch(e){}
   gz.beamVoice=null;}
  gzStopAudio(); /* Suite cut; town music back after */
  gz.roaredLeave=false;gzRoarOnce(true); /* last roar */
 }
}
function kaijuDeadUpdate(k,dt){
 var before=k.deadT||0;
 k.deadT=before+dt;
 var t=Math.min(1,k.deadT/1.6);
 k.fall=t*t*(3-2*t); /* topple, easing into the ground */
 if(k.zOff)k.zOff=Math.max(0,k.zOff-dt*1.4);
 if(before<1.35&&k.deadT>=1.35){ /* the landing */
  gz.shake=Math.min(2.2,gz.shake+1.15*gzScreenVol(k.x,k.y));
  gzSpawnDust(k.x,k.y,16,true);
  gzSpawnDebris(k.x,k.y,6,2.0,16);
  vehicleShock(k.x,k.y,3.0,2.0,k.kind);
  gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(k.x,k.y),0.55);
  gzPlayBuf(gzAudio.stepBuf,0.8*gzScreenVol(k.x,k.y),0.6,0.12);
 }
 if(k.deadT>=10){
  k.mode="absent";k.fall=0;k.deadT=0;
  if(k===gz){gz.nextIn=150+rnd()*180;gzStopAudio();}
 }
}
function kaijuDamage(k,amt,attacker){
 if(!k||k.mode==="absent"||k.mode==="leave"||k.mode==="dead")return;
 k.hp=Math.max(0,(k.hp==null?(k===gz?GZ_HP_MAX:100):k.hp)-amt);
 if(k===gz)k.hurtAgo=0;
 if(attacker&&k.hp>0)kaijuAnger(k,attacker);
 k.stagger=k===gz?Math.min(0.35,(k.stagger||0)+0.08)
  :Math.min(1,(k.stagger||0)+0.55);
 gzSpawnDust(k.x+k.hx,k.y+k.hy,7,true);
 gz.shake=Math.min(2.0,gz.shake+0.55);
 gzPlayBuf(gzAudio.crashBuf,0.75*gzScreenVol(k.x,k.y),1.25+rnd()*0.2);
 if(k.hp<=0)kaijuDie(k);
}
function kaijuTarget(){
 if(ultra.foe&&kaijuAlive(ultra.foe))return ultra.foe;
 var cands=[];
 if(gz.mode==="walk"||gz.mode==="approach")cands.push(gz);
 [kg,kong].forEach(function(k){
  if(k.mode==="walk"||k.mode==="approach")cands.push(k);});
 cands=cands.filter(function(k){return kaijuInTown(k)&&(k.hp==null||k.hp>0);});
 if(!cands.length)return null;
 cands.sort(function(a,b){
  return Math.hypot(a.x-ultra.x,a.y-ultra.y)-
         Math.hypot(b.x-ultra.x,b.y-ultra.y);});
 return cands[0];
}
/* v5.90 (Shoma 14:12): the other giants get the same
   weight -- long strides, slow steps, and every landing
   shakes the ground with dust, a footprint and the real
   step sample pitched down. Ghidorah flies low, so his
   wingbeat lands as a downdraft thump instead. */
function kaijuStride(k){
 return k.kind==="ghidorah"?0.92:k.kind==="kong"?0.74:0.68;
}
function kaijuFootPlant(k){
 var vol=gzScreenVol(k.x,k.y);
 if(k.kind==="ghidorah"){
  gz.shake=Math.min(1.8,gz.shake+0.35*vol);
  gzSpawnDust(k.x,k.y,5,true);
  gzPlayBuf(gzAudio.stepBuf,0.5*vol,0.60+rnd()*0.06);
  vehicleShock(k.x,k.y,2.6,1.6,k.kind);
  return;
 }
 if((k.zOff||0)>0.12)return; /* still flying: no landing */
 k.stepSide=(k.stepSide||-1)*-1;
 var fx=k.x+k.hx*0.35+(-k.hy)*0.34*k.stepSide,
     fy=k.y+k.hy*0.35+(k.hx)*0.34*k.stepSide;
 var kong=k.kind==="kong";
 gzPlayBuf(gzAudio.stepBuf,(kong?1.0:0.85)*vol,
  (kong?0.66:0.82)+rnd()*0.06);
 if(kong)gzPlayBuf(gzAudio.crashBuf,0.32*vol,0.52+rnd()*0.05,0.15);
 gz.shake=Math.min(2.0,gz.shake+(kong?0.9:0.55)*vol);
 gzSpawnDust(fx,fy,kong?6:4,true);
 if(kong)gzSpawnDebris(fx,fy,3,1.3,11);
 gzPrints.push({x:fx,y:fy,ang:Math.atan2(k.hy,k.hx),life:0,
  kind:k.kind,side:k.stepSide});
 if(gzPrints.length>60)gzPrints.shift();
 vehicleCrush(fx,fy,0.82,k.kind);
 gzCrushAt(fx,fy,kong?1.02:0.9);
}
function kaijuMove(k,tx,ty,speed,dt){
 var dx=tx-k.x,dy=ty-k.y,d=Math.hypot(dx,dy);
 if(d<0.05)return d;
 /* v5.81: heading turns at a limited rate (visible direction
    change when angered) while the body moves to the target.
    v5.90: turning that mass is slow. */
 kaijuTurn(k,dx,dy,dt,k.kind==="ultraman"?2.2:0.95);
 var step=Math.min(speed*dt,d);
 k.x+=dx/d*step;k.y+=dy/d*step;
 var prevPhase=k.phase;
 k.phase+=dt*speed/kaijuStride(k)*Math.PI;
 if(Math.floor((k.phase-Math.PI/2)/Math.PI)!==
    Math.floor((prevPhase-Math.PI/2)/Math.PI))
  kaijuFootPlant(k);
 return d;
}
function kaijuUpdate(k,dt){
 if(k.mode==="absent")return;
 if(k.mode==="dead"){kaijuDeadUpdate(k,dt);return;}
 k.anger=Math.max(0,(k.anger||0)-dt);
 if(k.anger<=0)k.foe=null;
 k.stagger=Math.max(0,k.stagger-dt);
 k.roll=Math.sin(k.phase)*(k.kind==="kong"?0.075:k.kind==="ghidorah"?0.05:0.03)
  +Math.sin(k.stagger*22)*0.06*k.stagger;
 k.timer+=dt;
 if(k.kind==="ultraman"){ultraUpdate(k,dt);return;}
 /* Ghidorah / Kong: cross the town, destroying as they go */
 if(k.act!=="none"){
  k.actPhase+=dt;
  if(k.kind==="ghidorah"&&k.act==="beam"){
   if(!k.hitDone&&k.actPhase>0.25){
    k.hitDone=true;
    k.beamT.forEach(function(t){gzBlastAt(t[0],t[1],1.35,1.1,false,k,13);});
    gzPlayBuf(gzAudio.beamBuf,0.9*gzScreenVol(k.x,k.y),1.35);
   }else if(k.actPhase>0.4&&k.actPhase<2.2&&rnd()<dt*7){
    var t=k.beamT[Math.floor(rnd()*k.beamT.length)];
    if(t)gzBlastAt(t[0]+(rnd()-0.5),t[1]+(rnd()-0.5),0.95,0.7,false,k,0);
   }
  }
  if(k.kind==="kong"&&k.act==="beat"&&!k.hitDone&&k.actPhase>0.7){
   k.hitDone=true;kaijuSmash(k,1.65);kaijuMeleeHit(k,2.7,15);
   gz.shake=Math.min(2.0,gz.shake+0.8);
   gzPlayBuf(gzAudio.crashBuf,0.95,0.72);
  }
  if(k.actPhase>=(k.kind==="ghidorah"?2.4:1.5)){
   k.act="none";k.actPhase=0;
   k.actT=kaijuFoe(k)?2.2+rnd()*2:6+rnd()*5;
  }
  return;
 }
 var foe=(k.mode==="walk"||k.mode==="approach")?kaijuFoe(k):null;
 if(foe){
  /* v5.81: angry -- turn on the attacker and fight. Ghidorah
     beams him from range; Kong closes in and beats him. */
  var fdx=foe.x-k.x,fdy=foe.y-k.y,fdist=Math.hypot(fdx,fdy);
  if(k.mode==="approach"&&kaijuInTown(k))k.mode="walk";
  if(k.mode==="walk")kaijuSmash(k,k.kind==="ghidorah"?1.25:1.15);
  k.actT-=dt;
  var range=k.kind==="ghidorah"?7:1.9;
  if(fdist>range){
   kaijuMove(k,foe.x,foe.y,
    k.mode==="approach"?(k.kind==="ghidorah"?0.85:0.55)
                       :(k.kind==="ghidorah"?0.68:0.50),dt);
  }else{
   kaijuTurn(k,fdx,fdy,dt,0.95);
   if(k.actT<=0){
    k.act=k.kind==="ghidorah"?"beam":"beat";
    k.actPhase=0;k.hitDone=false;
    if(k.kind==="ghidorah"){
     k.beamT=[[foe.x,foe.y],
              [foe.x+(rnd()-0.5)*1.6,foe.y+(rnd()-0.5)*1.6],
              [foe.x+(rnd()-0.5)*1.6,foe.y+(rnd()-0.5)*1.6]];
    }
   }
  }
  return;
 }
 var target=k.way[Math.min(k.wi,k.way.length-1)];
 if(!target){k.mode="absent";return;}
 var d=kaijuMove(k,target[0],target[1],
   k.mode==="walk"?(k.kind==="ghidorah"?0.42:0.32)
                  :(k.kind==="ghidorah"?0.85:0.52),dt);
 if(d<0.25){
  k.wi++;
  if(k.wi>=k.way.length){k.mode="absent";return;}
 }
 if(k.mode==="approach"&&kaijuInTown(k))k.mode="walk";
 if(k.mode==="walk"&&(k.x<-3||k.x>W+3||k.y<-3||k.y>H+3))
  k.mode="leave";
 if(k.mode==="walk"){
  kaijuSmash(k,k.kind==="ghidorah"?1.25:1.15);
  k.actT-=dt;
  if(k.actT<=0&&k.x>4&&k.x<W-4&&k.y>4&&k.y<H-4){
   k.act=k.kind==="ghidorah"?"beam":"beat";
   k.actPhase=0;k.hitDone=false;
   if(k.kind==="ghidorah"){
    k.beamT=[-0.55,0,0.55].map(function(off){
     var ca=Math.cos(off),sa=Math.sin(off);
     var dx=k.hx*ca-k.hy*sa,dy=k.hx*sa+k.hy*ca;
     var dist=6.5+rnd()*3.5;
     return [k.x+dx*dist,k.y+dy*dist];
    });
   }
  }
 }
}
function ultraUpdate(k,dt){
 var foe=kaijuTarget();
 if(k.mode==="approach"){
  k.zOff=Math.max(0,k.zOff-dt*0.9);
  var tx=foe?foe.x:k.way[Math.min(k.wi,k.way.length-1)][0];
  var ty=foe?foe.y:k.way[Math.min(k.wi,k.way.length-1)][1];
  kaijuMove(k,tx,ty,1.9,dt);
  if(kaijuInTown(k)&&k.zOff<=0.05){k.mode="walk";k.zOff=0;
   gzSpawnDust(k.x,k.y,14,true);gz.shake=Math.min(2.0,gz.shake+1.1);
   vehicleShock(k.x,k.y,2.8,2.2,k.kind);
   gzPlayBuf(gzAudio.stepBuf,0.95*gzScreenVol(k.x,k.y),0.74);
   gzPlayBuf(gzAudio.crashBuf,0.35*gzScreenVol(k.x,k.y),0.55,0.16);}
  return;
 }
 if(k.mode==="leave"){
  k.zOff+=dt*1.5;
  kaijuMove(k,k.way[0][0],k.way[0][1],2.2,dt);
  if(k.zOff>3.2||k.x<-4||k.x>W+4||k.y<-4||k.y>H+4)k.mode="absent";
  return;
 }
 if(!foe){
  if(k.victory>0){
   k.victory-=dt;k.act="victory";
   if(k.victory<=0){k.act="none";
    k.mode="leave";k.way=[[k.x+k.hx*34,k.y+k.hy*34]];k.wi=0;}
   return;
  }
  /* no kaiju: patrol the town, harming nothing */
  var target=k.way[Math.min(k.wi,k.way.length-1)];
  if(!target){k.mode="leave";k.way=[[k.x+k.hx*34,k.y+k.hy*34]];return;}
  var d=kaijuMove(k,target[0],target[1],0.55,dt);
  if(d<0.3){k.wi++;if(k.wi>=k.way.length){
   k.mode="leave";k.way=[[k.x+k.hx*34,k.y+k.hy*34]];k.wi=0;}}
  return;
 }
 var dx=foe.x-k.x,dy=foe.y-k.y,dist=Math.hypot(dx,dy)||1;
 k.hx=dx/dist;k.hy=dy/dist;
 if(k.act!=="none"){
  k.actPhase+=dt;
  if(k.act==="specium"){
   if(k.actPhase>0.55&&k.actPhase<2.2){
    if(rnd()<dt*16)gzSpawnDust(foe.x,foe.y,2,false);
    if(!k.hitDone&&k.actPhase>1.0){
     k.hitDone=true;kaijuDamage(foe,26,k);
     gzBlastAt(foe.x,foe.y,1.15,0.9,false,k,0);
    }
   }
   if(k.actPhase>=2.5){k.act="none";k.actT=7+rnd()*5;}
  }else{ /* punch / chop / kick */
   if(!k.hitDone&&k.actPhase>0.42){
    k.hitDone=true;
    kaijuDamage(foe,k.act==="kick"?15:11,k);
    if(dist<2.4){ /* knock the kaiju back a step --
       Godzilla, barely at all */
     var kb=foe===gz?0.07:0.35;
     foe.x+=k.hx*kb;foe.y+=k.hy*kb;
    }
   }
   if(k.actPhase>=0.95){
    k.act="none";k.actT=Math.max(k.actT,0.4);
    if(foe.mode==="leave"||foe.mode==="dead")k.victory=2.2;
   }
  }
  return;
 }
 k.actT-=dt;
 if(dist>4.2&&k.actT<=0){
  k.act="specium";k.actPhase=0;k.hitDone=false;
  gzPlayBuf(gzAudio.beamBuf,0.85*gzScreenVol(k.x,k.y),1.7);
  return;
 }
 if(dist>1.85){
  kaijuMove(k,foe.x,foe.y,dist>5?1.25:0.80,dt);
 }else{
  var moves=["punch","chop","kick","punch"];
  k.act=moves[Math.floor(rnd()*moves.length)];
  k.actPhase=0;k.hitDone=false;
 }
}
function kaijuLocal(k,p){
 var base=proj(k.x,k.y,elevAt(k.x,k.y));
 var pf=proj(k.x+k.hx,k.y+k.hy,elevAt(k.x,k.y));
 var sd=[-k.hy,k.hx];
 var ps=proj(k.x+sd[0],k.y+sd[1],elevAt(k.x,k.y));
 var yy=p[1]+p[2]*(k.roll||0);
 return [base[0]+(pf[0]-base[0])*p[0]+(ps[0]-base[0])*yy,
         base[1]+(pf[1]-base[1])*p[0]+(ps[1]-base[1])*yy
          -TW()*0.98*(p[2]+(k.zOff||0))];
}
function kaijuDraw(k){
 var base=proj(k.x,k.y,elevAt(k.x,k.y));
 var hd=[k.hx,k.hy],sd=[-k.hy,k.hx];
 var pf=proj(k.x+hd[0],k.y+hd[1],elevAt(k.x,k.y)),
     ps=proj(k.x+sd[0],k.y+sd[1],elevAt(k.x,k.y));
 var fwdS=[pf[0]-base[0],pf[1]-base[1]],
     sideS=[ps[0]-base[0],ps[1]-base[1]],
     upS=[0,-TW()*0.98];
 /* v6.38: no complete freeze for the others either --
    breath/hover/stance life on the actor clock, which
    keeps running while an act holds the gait phase */
 var kt=k.timer||0,kalive=1-(k.fall||0);
 var kBreath=(0.5+0.5*Math.sin(kt*(k.kind==="kong"?0.95:1.15)
   +Math.sin(kt*0.17)*1.4))*kalive;
 var bob=(k.kind==="ghidorah"?Math.sin(k.phase*1.7)*0.07
        :k.kind==="kong"?-0.04*Math.pow(Math.abs(Math.sin(k.phase)),3)
        :Math.abs(Math.sin(k.phase))*0.025)
   +(k.kind==="ghidorah"?Math.sin(kt*1.9)*0.045
     :0.010*kBreath-0.005)*kalive;
 var viewer=viewerDir(); /* v6.11: turns with the map */
 function P(p){
  /* v5.83 (Shoma 13:10): less deformed, closer to the real
     proportions -- Ghidorah longer/slimmer, Kong less wide,
     Ultraman a slim tall humanoid */
  var sc=k.kind==="ghidorah"?[1.08,0.94,1.0]
        :k.kind==="kong"?[1.06,0.90,0.98]:[0.92,0.82,1.04];
  var px=p[0]*sc[0], pz=p[2]*sc[2];
  var yy0=p[1]*sc[1]+pz*(k.roll||0);
  /* v6.27: death topple, same rotation as Godzilla */
  var fa=(k.fall||0)*1.35,fc=Math.cos(fa),fs=Math.sin(fa);
  var yy=yy0*fc+pz*fs;
  var zz=Math.max(0.02,-yy0*fs+pz*fc);
  return [base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(zz+bob*(1-(k.fall||0))+(k.zOff||0)),
          base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(zz+bob*(1-(k.fall||0))+(k.zOff||0))];
 }
 function depth(p){
  var wx=hd[0]*p[0]+sd[0]*p[1],wy=hd[1]*p[0]+sd[1]*p[1];
  return wx*viewer[0]+wy*viewer[1]+p[2]*0.12;
 }
 var faces=kaijuFacePool;faces.length=0; /* v5.86: reused */
 function addFace(pts,color){
  var a=pts[0],b=pts[1],c=pts[2];
  var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
      vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  var nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  var li=0.72+0.62*Math.max(0,nx*0.45+ny*-0.35+nz*0.82);
  var dsum=0;pts.forEach(function(p){dsum+=depth(p);});
  faces.push({pts:pts.map(P),d:dsum/pts.length,
   fill:shade(color,Math.min(1.3,li))});
 }
 function box(cx,cy,cz,lx,ly,lz,color,opt){
  opt=opt||{};
  var tt=opt.taperTop==null?1:opt.taperTop,
      tf=opt.taperFront==null?1:opt.taperFront,
      sx=opt.shiftTopX||0;
  var x0=cx-lx/2,x1=cx+lx/2,y0=cy-ly/2,y1=cy+ly/2,
      z0=cz-lz/2,z1=cz+lz/2;
  var c000=[x0,y0,z0],c100=[x1,cy+(y0-cy)*tf,z0+lz*(1-tf)/2],
      c110=[x1,cy+(y1-cy)*tf,z0+lz*(1-tf)/2],c010=[x0,y1,z0],
      c001=[x0+sx,cy+(y0-cy)*tt,z1],c101=[x1+sx,cy+(y0-cy)*tt*tf,
        z1-lz*(1-tf)/2],c111=[x1+sx,cy+(y1-cy)*tt*tf,z1-lz*(1-tf)/2],
      c011=[x0+sx,cy+(y1-cy)*tt,z1];
  addFace([c000,c100,c110,c010],color);
  addFace([c001,c011,c111,c101],color);
  addFace([c000,c001,c101,c100],color);
  addFace([c010,c110,c111,c011],color);
  addFace([c000,c010,c011,c001],color);
  addFace([c100,c101,c111,c110],color);
 }
 function seg(p1,p2,w1,w2,color){
  var ax=p2[0]-p1[0],ay=p2[1]-p1[1],az=p2[2]-p1[2];
  var al=Math.hypot(ax,ay,az)||1;ax/=al;ay/=al;az/=al;
  var ref=Math.abs(ay)<0.8?[0,1,0]:[1,0,0];
  var ux=ay*ref[2]-az*ref[1],uy=az*ref[0]-ax*ref[2],
      uz=ax*ref[1]-ay*ref[0];
  var ul=Math.hypot(ux,uy,uz)||1;ux/=ul;uy/=ul;uz/=ul;
  var vx=ay*uz-az*uy,vy=az*ux-ax*uz,vz=ax*uy-ay*ux;
  function ring(p,w){
   return [[p[0]+(ux+vx)*w,p[1]+(uy+vy)*w,p[2]+(uz+vz)*w],
           [p[0]+(ux-vx)*w,p[1]+(uy-vy)*w,p[2]+(uz-vz)*w],
           [p[0]-(ux+vx)*w,p[1]-(uy+vy)*w,p[2]-(uz+vz)*w],
           [p[0]-(ux-vx)*w,p[1]-(uy-vy)*w,p[2]-(uz-vz)*w]];
  }
  var r1=ring(p1,w1),r2=ring(p2,w2);
  for(var i=0;i<4;i++){var j=(i+1)%4;
   addFace([r1[i],r1[j],r2[j],r2[i]],color);}
  addFace(r2,color);
 }
 function prism(profile,halfW,cy,color){
  var L=profile.map(function(q){
   return [q[0],cy-halfW*(q[2]==null?1:q[2]),q[1]];});
  var R=profile.map(function(q){
   return [q[0],cy+halfW*(q[2]==null?1:q[2]),q[1]];});
  addFace(L.slice().reverse(),color);
  addFace(R,color);
  for(var i=0;i<profile.length;i++){
   var j=(i+1)%profile.length;
   addFace([L[i],L[j],R[j],R[i]],color);
  }
 }
 var ph=k.phase;
 if(k.kind==="ghidorah"){
  var GOLD="#c39a26",GDARK="#8a6a14",GBELLY="#e3c25c",
      WING="#a97e1c",HORN="#e8ddc0";
  /* two long tails */
  [1,-1].forEach(function(side){
   var pts=[[-0.45,0.26*side,1.0]];
   for(var i=1;i<=8;i++){
    var t=i/8;
    pts.push([-0.45-i*0.42,
     (0.26+0.55*t)*side+(Math.sin(ph*0.9-i*0.7+side)*0.05
      +Math.sin(kt*0.8-i*0.6+side)*0.02*kalive)*i,
     Math.max(0.12,1.0-i*0.12)]);
   }
   for(i=0;i<8;i++)
    seg(pts[i],pts[i+1],0.34*Math.pow(1-i/8,0.7)+0.01,
        i===7?0.008:0.34*Math.pow(1-i/8,0.7)*0.92,GOLD);
  });
  /* legs */
  [1,-1].forEach(function(side){
   var lp=ph+(side>0?0:Math.PI);
   var fx=0.36*Math.sin(lp),lift=0.14*Math.max(0,Math.cos(lp));
   var hip=[-0.12,0.32*side,1.02],
       knee=[(hip[0]+fx)/2+0.26,0.42*side,0.58+lift*0.4],
       ankle=[fx-0.04,0.40*side,0.18+lift];
   seg(hip,knee,0.40,0.27,GOLD);
   seg(knee,ankle,0.26,0.17,GDARK);
   box(fx+0.10,0.40*side,0.08+lift,0.54,0.38,0.18,GDARK,
    {taperFront:0.8});
   [-0.11,0,0.11].forEach(function(to){
    seg([fx+0.34,0.40*side+to,0.06+lift],
        [fx+0.56,0.40*side+to*1.5,0.03+lift],0.045,0.008,HORN);
   });
  });
  /* torso */
  box(-0.14,0,1.14,1.05,1.05,1.0,GOLD,{taperTop:0.82,shiftTopX:0.08});
  box(0.30,0,1.42,0.92,1.06,1.12,GOLD,{taperTop:0.74,shiftTopX:0.12});
  [0.92,1.16,1.40,1.64].forEach(function(bz,bi){
   box(0.62-bi*0.015,0,bz,0.36,0.64-bi*0.03,0.20,GBELLY,
    {taperTop:0.92});
  });
  /* great bat wings, flapping */
  var flap=Math.sin(ph*1.7)*0.42+Math.sin(kt*2.1)*0.10*kalive;
  [1,-1].forEach(function(side){
   var sh=[0.05,0.48*side,1.95],
       el=[-0.35,2.05*side,2.78+flap],
       tip=[-1.85,3.45*side,2.02+flap*1.25],
       sc1=[-1.95,2.45*side,1.22+flap*0.5],
       sc2=[-1.70,1.35*side,0.95+flap*0.3],
       hip=[-0.55,0.42*side,1.12];
   addFace([sh,el,tip,sc1,sc2,hip],WING);
   addFace([sh,hip,sc2,sc1,tip,el],WING);
   seg(sh,el,0.13,0.09,GDARK);
   seg(el,tip,0.085,0.035,GDARK);
   seg(el,[el[0]+0.30,el[1]+0.10*side,el[2]+0.22],0.05,0.008,HORN);
   seg(sh,sc2,0.05,0.03,GDARK);
   seg(el,sc1,0.04,0.025,GDARK);
  });
  /* three serpentine necks and dragon heads */
  [-1,0,1].forEach(function(n){
   var sway=Math.sin(ph*0.8+n*2.1)*0.10
    +Math.sin(kt*0.7+n*2.1)*0.045*kalive;
   var baseN=[0.52,0.34*n,1.78],
       mid1=[0.78,0.62*n+sway,2.30],
       mid2=[1.02,0.82*n+sway*1.4,2.72-(n===0?0:0.14)],
       head=[1.42,0.92*n+sway*1.6,2.92-(n===0?0:0.16)];
   seg(baseN,mid1,0.30,0.24,GOLD);
   seg(mid1,mid2,0.24,0.19,GOLD);
   seg(mid2,head,0.19,0.16,GOLD);
   /* belly side of the neck */
   seg([baseN[0]+0.16,baseN[1],baseN[2]-0.05],
       [mid1[0]+0.14,mid1[1],mid1[2]-0.05],0.17,0.13,GBELLY);
   var hx=head[0],hy=head[1],hz=head[2];
   prism([[hx-0.26,hz-0.14,0.85],[hx-0.24,hz+0.12,0.9],
          [hx-0.07,hz+0.20,0.95],[hx+0.14,hz+0.15,0.95],
          [hx+0.36,hz+0.07,0.85],[hx+0.41,hz-0.03,0.8],
          [hx+0.26,hz-0.12,0.85],[hx-0.04,hz-0.17,0.9]],
         0.13,hy,GOLD);
   /* two horns sweeping back, small ears, fangs */
   [1,-1].forEach(function(side){
    seg([hx-0.10,hy+0.11*side,hz+0.20],
        [hx-0.52,hy+0.20*side,hz+0.42],0.045,0.008,HORN);
    seg([hx-0.24,hy+0.14*side,hz+0.02],
        [hx-0.44,hy+0.26*side,hz+0.10],0.04,0.01,GDARK);
    seg([hx+0.40,hy+0.09*side,hz-0.10],
        [hx+0.42,hy+0.10*side,hz-0.30],0.035,0.006,HORN);
    seg([hx+0.22,hy+0.11*side,hz-0.12],
        [hx+0.23,hy+0.12*side,hz-0.26],0.028,0.006,HORN);
   });
   /* mane spikes down the back of the neck */
   [mid1,mid2].forEach(function(m){
    seg([m[0]-0.18,m[1],m[2]+0.10],[m[0]-0.38,m[1],m[2]+0.30],
        0.05,0.01,GDARK);
   });
  });
 }else if(k.kind==="kong"){
  var FUR="#4b4136",FDARK="#332b23",FACE="#826c56",CHEST="#8f7a62";
  /* legs: bent, heavy */
  [1,-1].forEach(function(side){
   var lp=ph+(side>0?0:Math.PI);
   var fx=0.37*Math.sin(lp),lift=0.10*Math.max(0,Math.cos(lp));
   var hip=[-0.30,0.34*side,1.02],
       knee=[(hip[0]+fx)/2+0.30,0.46*side,0.56+lift*0.4],
       ankle=[fx-0.10,0.44*side,0.16+lift];
   seg(hip,knee,0.44,0.30,FUR);
   seg(knee,ankle,0.29,0.20,FDARK);
   box(fx+0.08,0.44*side,0.08+lift,0.58,0.34,0.17,FDARK,
    {taperFront:0.85});
   [-0.10,0,0.10].forEach(function(to){
    box(fx+0.40,0.44*side+to,0.05+lift,0.16,0.09,0.09,FACE,
     {taperFront:0.6});
   });
  });
  /* torso leaning forward, huge shoulders and chest */
  box(-0.28,0,1.22,1.0,1.08,1.05,FUR,{taperTop:0.9,shiftTopX:0.22});
  box(0.22,0,1.58,0.95,1.22,1.05,FUR,{taperTop:0.82,shiftTopX:0.18});
  [1,-1].forEach(function(side){
   box(0.58+0.03*kBreath,0.30*side,1.72+0.015*kBreath,
    0.34,0.52+0.03*kBreath,0.55,CHEST,{taperTop:0.85});
  });
  box(0.52,0,1.24,0.38,0.66,0.55,CHEST,{taperTop:0.9});
  /* long arms, knuckle-walking; beating his chest in act */
  [1,-1].forEach(function(side){
   var lp=ph+(side>0?Math.PI:0);
   var fx=0.37*Math.sin(lp),lift=0.12*Math.max(0,Math.cos(lp));
   var sh=[0.48,0.58*side,1.92],
       el=[0.62+fx*0.5,0.88*side,1.02+lift*0.5],
       fist=[0.86+fx,0.92*side,0.20+lift];
   if(k.act==="beat"){
    var beat=Math.abs(Math.sin(k.actPhase*7))*0.5;
    el=[0.72,0.78*side,1.45];
    fist=[0.78-beat*0.25,0.34*side,1.72-beat*0.1];
   }else{
    el[0]+=Math.sin(kt*0.95-0.8+side*0.7)*0.025*kalive;
    fist[0]+=Math.sin(kt*0.95-1.2+side*0.7)*0.04*kalive;
    fist[2]+=Math.sin(kt*0.95-1.6+side*0.7)*0.02*kalive;
   }
   seg(sh,el,0.30,0.22,FUR);
   seg(el,fist,0.21,0.17,FDARK);
   box(fist[0]+0.05,fist[1],fist[2],0.40,0.34,0.30,FDARK,
    {taperFront:0.85});
   [-0.09,0,0.09].forEach(function(to){
    box(fist[0]+0.24,fist[1]+to,fist[2]-0.05,0.16,0.08,0.10,FACE,
     {taperFront:0.6});
   });
  });
  /* head: heavy brow, deep-set eyes, broad muzzle, fangs */
  seg([0.55,0,1.95],[0.88,0,2.14],0.40,0.30,FUR);
  prism([[0.76,1.94,0.9],[0.78,2.24,0.95],[0.96,2.42,1.0],
         [1.20,2.40,1.05],[1.36,2.28,1.05],[1.50,2.15,1.0],
         [1.52,1.98,0.97],[1.36,1.88,1.0],[1.00,1.84,0.95],
         [0.82,1.86,0.9]],0.26,0,FUR);
  box(1.38,0,2.02,0.36,0.46,0.31,FACE,{taperFront:0.88});
  [1,-1].forEach(function(side){
   seg([1.42,0.06*side,2.30],[1.16,0.28*side,2.36],0.10,0.085,FDARK);
   /* round ear at the side of the skull */
   seg([0.88,0.26*side,2.20],[0.80,0.42*side,2.28],0.11,0.06,FACE);
   seg([1.50,0.13*side,2.02],[1.52,0.14*side,1.84],0.042,0.007,"#e8e0cc");
   seg([1.34,0.16*side,1.98],[1.35,0.17*side,1.86],0.032,0.007,"#e8e0cc");
  });
  box(1.30,0,1.88,0.42,0.38,0.16,FACE,{taperFront:0.85});
 }else{ /* ultraman */
  var SIL="#c9ced4",SDARK="#9aa1a9",RED="#bc222c";
  var act=k.act,ap=k.actPhase;
  var swing=Math.sin(ph)*0.30;
  /* legs */
  [1,-1].forEach(function(side){
   var lp=ph+(side>0?0:Math.PI);
   var fx=0.34*Math.sin(lp),lift=0.13*Math.max(0,Math.cos(lp));
   var hip=[-0.02,0.20*side,1.52],
       knee=[(hip[0]+fx)/2+0.10,0.24*side,0.80+lift*0.4],
       ankle=[fx-0.04,0.24*side,0.14+lift];
   if(act==="kick"&&side>0){
    var kk=Math.sin(Math.min(1,ap/0.95)*Math.PI);
    knee=[0.45*kk,0.24*side,1.35+0.35*kk];
    ankle=[1.05*kk,0.24*side,1.55+0.55*kk];
   }
   seg(hip,knee,0.26,0.19,SIL);
   seg(knee,ankle,0.185,0.135,SIL);
   /* red stripe down the leg */
   seg([hip[0]+0.10,hip[1]+0.10*side,hip[2]],
       [knee[0]+0.08,knee[1]+0.08*side,knee[2]],0.07,0.055,RED);
   box(ankle[0]+0.10,ankle[1],ankle[2]-0.04,0.42,0.20,0.13,SIL,
    {taperFront:0.75});
  });
  /* torso: silver with the red pattern */
  box(0,0,1.78,0.68,0.92,0.62,SIL,{taperTop:1.08});
  box(0.06,0,2.28,0.76,1.12,0.72,SIL,{taperTop:0.92});
  [1,-1].forEach(function(side){
   box(0.30,0.28*side,2.42,0.30,0.42,0.42,RED,{taperTop:0.85});
   box(0.26,0.34*side,2.02,0.28,0.30,0.42,RED,{taperTop:0.9});
  });
  box(0.24,0,1.72,0.34,0.34,0.40,RED);
  /* arms, posed by the act */
  [1,-1].forEach(function(side){
   var sh=[0.10,0.60*side,2.52],
       el=[0.02+(side>0?-swing:swing)*0.5,0.68*side,2.02],
       ha=[0.16+(side>0?-swing:swing),0.66*side,1.58];
   if(act==="punch"&&side>0){
    var kk=Math.sin(Math.min(1,ap/0.95)*Math.PI);
    el=[0.55*kk,0.50*side,2.48];ha=[1.15*kk,0.42*side,2.46];
   }else if(act==="chop"&&side>0){
    var k2=ap<0.42?ap/0.42:1-(ap-0.42)/0.53;
    el=[0.30,0.62*side,2.85+0.25*k2];
    ha=[0.72,0.55*side,3.15-1.05*k2*k2];
   }else if(act==="specium"){
    if(side>0){ /* vertical forearm, the blade edge */
     el=[0.58,0.20,2.18];ha=[0.62,0.18,2.86];
    }else{ /* horizontal arm across it */
     el=[0.56,-0.42,2.26];ha=[0.60,0.38,2.28];
    }
   }else if(act==="victory"){
    el=[0.06,0.78*side,2.85];ha=[0.10,0.92*side,3.35];
   }
   if(act!=="specium"&&act!=="punch"&&act!=="chop"){
    el[2]+=0.02*kBreath;ha[2]+=0.035*kBreath;
    ha[0]+=Math.sin(kt*0.6+side*1.3)*0.015*kalive;
   }
   seg(sh,el,0.20,0.155,SIL);
   seg(el,ha,0.15,0.115,SIL);
   seg([sh[0]+0.06,sh[1]+0.08*side,sh[2]],
       [el[0]+0.05,el[1]+0.06*side,el[2]],0.06,0.05,RED);
   box(ha[0]+0.04,ha[1],ha[2],0.24,0.17,0.22,SIL,{taperFront:0.8});
  });
  /* head: silver, fin crest swept back, pointed ears */
  seg([0.06,0,2.58],[0.14,0,2.82],0.20,0.17,SIL);
  prism([[-0.18,2.72,0.85],[-0.20,3.02,0.9],[0.02,3.20,0.95],
         [0.25,3.18,1.0],[0.40,3.02,1.0],[0.42,2.86,0.95],
         [0.27,2.72,0.92],[-0.04,2.68,0.9]],0.20,0,SIL);
  /* the fin */
  prism([[-0.30,3.02,0.16],[-0.09,3.30,0.16],[0.14,3.35,0.16],
         [0.30,3.21,0.16],[0.27,3.09,0.16],[-0.05,3.06,0.16]],
        0.04,0,SDARK);
  [1,-1].forEach(function(side){
   seg([-0.08,0.18*side,2.94],[-0.22,0.34*side,3.06],0.06,0.015,SIL);
  });
 }
 faces.sort(function(a,b){return a.d-b.d;});
 ctx.save();
 ctx.fillStyle="rgba(0,0,0,.28)";
 ctx.beginPath();
 var shA=Math.atan2(fwdS[1],fwdS[0]);
 var shR=k.kind==="ghidorah"?2.5:1.25;
 ctx.ellipse(base[0]-fwdS[0]*0.3,base[1]-fwdS[1]*0.3+TW()*0.06,
  TW()*shR,TW()*shR*0.27,shA,0,7);
 ctx.fill();
 ctx.lineJoin="round";
 faces.forEach(function(f){poly(f.pts,f.fill,"rgba(15,15,12,.5)");});
 var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
 if(k.kind==="ghidorah"){
  [-1,0,1].forEach(function(n){
   var sway=Math.sin(ph*0.8+n*2.1)*0.10
    +Math.sin(kt*0.7+n*2.1)*0.045*kalive;
   var ep=P([1.62,0.92*n+sway*1.6+0.15*eyeSide,
             3.02-(n===0?0:0.16)]);
   ctx.fillStyle="#d8342a";ctx.beginPath();
   ctx.arc(ep[0],ep[1],Math.max(1.2,TW()*0.028),0,7);ctx.fill();
  });
 }else if(k.kind==="kong"){
  var ep2=P([1.34,0.27*eyeSide,2.24]);
  ctx.fillStyle="#14100c";ctx.beginPath();
  ctx.ellipse(ep2[0],ep2[1],Math.max(1.6,TW()*0.04),
   Math.max(1.2,TW()*0.03),0,0,7);ctx.fill();
  ctx.fillStyle="rgba(255,255,255,.85)";ctx.beginPath();
  ctx.arc(ep2[0]+1,ep2[1]-1,Math.max(0.5,TW()*0.011),0,7);ctx.fill();
 }else{
  /* oval glowing eyes, colour timer on the chest */
  [1,-1].forEach(function(side){
   var ep3=P([0.36,0.12*side,3.00]);
   ctx.fillStyle="#f4ecd2";ctx.beginPath();
   ctx.ellipse(ep3[0],ep3[1],Math.max(1.8,TW()*0.05),
    Math.max(2.6,TW()*0.075),0.5*side,0,7);ctx.fill();
  });
  var tp=P([0.42,0,2.34]);
  var blink=(k.timer>50||k.hp<45)&&Math.sin(k.timer*9)>0;
  ctx.fillStyle=blink?"#e03028":"#3fb6e8";ctx.beginPath();
  ctx.arc(tp[0],tp[1],Math.max(2,TW()*0.055),0,7);ctx.fill();
  ctx.strokeStyle="rgba(20,20,20,.6)";ctx.lineWidth=1;
  ctx.beginPath();ctx.arc(tp[0],tp[1],Math.max(2,TW()*0.055),0,7);
  ctx.stroke();
  var mp=P([0.40,0,2.80]);
  ctx.strokeStyle="rgba(30,30,34,.8)";
  ctx.lineWidth=Math.max(1,TW()*0.014);
  ctx.beginPath();ctx.moveTo(mp[0]-TW()*0.05,mp[1]);
  ctx.lineTo(mp[0]+TW()*0.05,mp[1]);ctx.stroke();
 }
 ctx.restore();
}
function kaijuDrawBeam(k){
 ctx.save();ctx.lineCap="round";
 if(k.kind==="ghidorah"&&k.act==="beam"&&k.actPhase>0.25){
  var fade=Math.min(1,(k.actPhase-0.25)/0.15,(2.4-k.actPhase)/0.3);
  [-1,0,1].forEach(function(n,ni){
   var sway=Math.sin(k.phase*0.8+n*2.1)*0.10
    +Math.sin((k.timer||0)*0.7+n*2.1)*0.045*(1-(k.fall||0));
   var mouth=kaijuLocal(k,[1.92,0.92*n+sway*1.6,
                           2.88-(n===0?0:0.16)]);
   var t=k.beamT[ni];if(!t)return;
   var hit=proj(t[0],t[1],elevAt(t[0],t[1])+14);
   /* gravity beam: jagged yellow lightning */
   var pts=[mouth],segN=14;
   for(var i=1;i<segN;i++){
    var tt=i/segN;
    pts.push([mouth[0]+(hit[0]-mouth[0])*tt+(rnd()-0.5)*TW()*0.30,
              mouth[1]+(hit[1]-mouth[1])*tt+(rnd()-0.5)*TW()*0.20]);
   }
   pts.push(hit);
   [[0.11,"rgba(255,190,40,",0.45],[0.05,"rgba(255,240,170,",0.95]]
   .forEach(function(L){
    ctx.strokeStyle=L[1]+(L[2]*fade)+")";
    ctx.lineWidth=Math.max(1,TW()*L[0]);
    ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
    pts.forEach(function(p){ctx.lineTo(p[0],p[1]);});
    ctx.stroke();
   });
  });
 }
 if(k.kind==="ultraman"&&k.act==="specium"&&
    k.actPhase>0.55&&k.actPhase<2.2){
  var foe=kaijuTarget();
  if(foe){
   var hand=kaijuLocal(k,[0.64,0.19,2.52]);
   var hit2=proj(foe.x,foe.y,elevAt(foe.x,foe.y)+120);
   var fade2=Math.min(1,(k.actPhase-0.55)/0.12,(2.2-k.actPhase)/0.25);
   [[0.20,"rgba(70,150,255,",0.35],[0.11,"rgba(150,215,255,",0.7],
    [0.05,"rgba(255,255,255,",0.98]].forEach(function(L){
    ctx.strokeStyle=L[1]+(L[2]*fade2)+")";
    ctx.lineWidth=Math.max(1,TW()*L[0]);
    ctx.beginPath();ctx.moveTo(hand[0],hand[1]);
    var segN2=12;
    for(var i=1;i<=segN2;i++){
     var tt=i/segN2;
     ctx.lineTo(hand[0]+(hit2[0]-hand[0])*tt+(rnd()-0.5)*TW()*0.05,
                hand[1]+(hit2[1]-hand[1])*tt+(rnd()-0.5)*TW()*0.04);
    }
    ctx.stroke();
   });
   var fr=TW()*0.5;
   var grd=ctx.createRadialGradient(hit2[0],hit2[1],0,
                                    hit2[0],hit2[1],fr);
   grd.addColorStop(0,"rgba(255,255,255,"+(0.9*fade2)+")");
   grd.addColorStop(0.4,"rgba(150,210,255,"+(0.65*fade2)+")");
   grd.addColorStop(1,"rgba(60,120,255,0)");
   ctx.fillStyle=grd;ctx.beginPath();
   ctx.arc(hit2[0],hit2[1],fr,0,7);ctx.fill();
  }
 }
 ctx.restore();
}
function updateKaiju(dt){
 gzUpdate(dt);gzHeliUpdate(dt);
 KAIJU.forEach(function(k){kaijuUpdate(k,dt);});
 var actors=[];
 if(gz.mode!=="absent"&&gz.mode!=="omen")actors.push(gz);
 KAIJU.forEach(function(k){if(k.mode!=="absent")actors.push(k);});
 return actors;
}
function drawKaijuActor(k){
 if(k.mode==="dead"&&(k.deadT||0)>8)
  ctx.globalAlpha=Math.max(0,1-((k.deadT||0)-8)/2);
 if(k===gz){
  gzDrawBody(function(){gzDrawBeam();gzDrawMouthGlow();});
 }else{
  kaijuDrawBeam(k);kaijuDraw(k);
 }
 ctx.globalAlpha=1;
}
function kaijuLabels(actors){
 if(cam.zoom<=0.32)return;
 actors.forEach(function(k){
  if(k.mode==="approach"||k.mode==="dead")return;
  drawLabel(k.x,k.y,elevAt(k.x,k.y)+(k===gz?368:165),
   (k===gz?"ゴジラ":k.name)+(kaijuFoe(k)?"！":""));
  if(k.hp!=null&&k.hpMax&&k.hp<k.hpMax){
   var bp=proj(k.x,k.y,elevAt(k.x,k.y)+(k===gz?393:190));
   var bw=TW()*(k===gz?1.9:0.95),bh=Math.max(3,TW()*0.07);
   ctx.fillStyle="rgba(0,0,0,.65)";
   ctx.fillRect(bp[0]-bw/2-1,bp[1]-1,bw+2,bh+2);
   ctx.fillStyle=k.hp>k.hpMax*0.45?"#7ac74a":"#e0483a";
   ctx.fillRect(bp[0]-bw/2,bp[1],bw*Math.max(0,k.hp)/k.hpMax,bh);
  }
 });
}
function drawGodzilla(dt){
 var actors=updateKaiju(dt);
 gzDrawPrints();
 actors.slice().sort(function(a,b){
  return depthKey(a.x,a.y)-depthKey(b.x,b.y);
 }).forEach(drawKaijuActor);
 gzDrawFire();gzDrawDebris();kaijuLabels(actors);
}

/* v6.19 (Shoma 2026-12-15 19:21): clouds drifting in the
   sky over the town, naturally. They live in world
   coordinates (so panning, zooming and turning the map
   move them with the town, and their shadows travel
   over the ground), drift slowly on the wind, breathe
   a little, and are soft irregular masses -- pre-rendered
   sprites of overlapping puffs, bright on top and
   blue-grey underneath, never a row of identical ovals.
   The beam's corridor shoves them sideways and forward
   as the shaft passes, stretching and tearing them;
   an explosion sends a shockwave ring outward and each
   cloud is blown radially (with a little swirl) when
   the ring reaches it, lifted, torn thin, then slowly
   gathering itself back together as its momentum dies
   and the wind takes it again. */
var skyClouds=null,skyCloudSprites=null,skyBlastWaves=[];
/* v6.21 (Shoma 2026-12-15 19:35): the clouds ride the real
   wind where Shoma is. Open-Meteo current wind (direction
   it blows FROM, speed, gusts) and cloud cover, fetched for
   his current position (geolocation, cached; Toride until
   granted/known), refreshed every 10 minutes while the city
   is open. Map axes: x east, y south, so a wind from
   direction th blows toward (-sin th, +cos th). */
var skyWind={vx:0.045,vy:-0.004,speed:null,dir:null,gust:null,
 cover:null,at:0,fetching:false};
try{var _sw=JSON.parse(localStorage.getItem("hvCityWind1")||"null");
 if(_sw&&_sw.vx!=null)skyWind=_sw;}catch(e){}
function skyWindApply(speedMs,dirDeg,gustMs,cover,code,isDay,precip){
 var th=dirDeg*Math.PI/180;
 /* tiles are ~50m; clouds aloft run faster than the 10m
    wind, but keep it stately: 3m/s -> 0.06, 8 -> 0.14,
    15 -> 0.25 tiles/s */
 var sp=Math.min(0.30,0.012+speedMs*0.016);
 skyWind.vx=-Math.sin(th)*sp;skyWind.vy=Math.cos(th)*sp;
 skyWind.speed=speedMs;skyWind.dir=dirDeg;
 skyWind.gust=gustMs;skyWind.cover=cover;
 if(code!=null)skyWind.code=code;
 if(isDay!=null)skyWind.isDay=isDay;
 if(precip!=null)skyWind.precip=precip;
 skyWind.at=Date.now();
 try{localStorage.setItem("hvCityWind1",JSON.stringify(skyWind));}catch(e){}
}
function skyWindFetch(lat,lon){
 if(skyWind.fetching||typeof fetch!=="function")return;
 skyWind.fetching=true;
 var url="https://api.open-meteo.com/v1/forecast?latitude="+lat+
  "&longitude="+lon+"&current=wind_speed_10m,wind_direction_10m,"+
  "wind_gusts_10m,cloud_cover,weather_code,is_day,precipitation"+
   "&wind_speed_unit=ms&timezone=Asia%2FTokyo";
 fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);
  return r.json();}).then(function(d){
  var cu=d&&d.current;
  if(!cu||cu.wind_speed_10m==null||cu.wind_direction_10m==null)
   throw new Error("wind payload");
  skyWindApply(+cu.wind_speed_10m,+cu.wind_direction_10m,
   cu.wind_gusts_10m==null?null:+cu.wind_gusts_10m,
   cu.cloud_cover==null?null:+cu.cloud_cover,
   cu.weather_code==null?null:+cu.weather_code,
   cu.is_day==null?null:!!cu.is_day,
   cu.precipitation==null?null:+cu.precipitation);
 }).catch(function(){}).then(function(){skyWind.fetching=false;});
}
function refreshSkyWind(){
 if(Date.now()-skyWind.at<10*60*1000)return;
 var place=null;
 try{place=JSON.parse(localStorage.getItem("hvWindPlace1")||"null");}catch(e){}
 if(place&&place.lat!=null){skyWindFetch(place.lat,place.lon);return;}
 /* no known place yet: ask once for his current position
    (he asked for the wind where he is); Toride meanwhile */
 skyWindFetch(35.895,140.064);
 if(navigator.geolocation&&!refreshSkyWind.asked){
  refreshSkyWind.asked=true;
  navigator.geolocation.getCurrentPosition(function(pos){
   var la=+pos.coords.latitude.toFixed(3),
       lo=+pos.coords.longitude.toFixed(3);
   try{localStorage.setItem("hvWindPlace1",
    JSON.stringify({lat:la,lon:lo,at:Date.now()}));}catch(e){}
   skyWind.at=0;skyWindFetch(la,lo);
  },function(){},{timeout:8000,maximumAge:30*60*1000});
 }
}
function skyCloudInit(){
 if(skyClouds)return;
 var seed=61921;
 function sr(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
 /* six sprite variants, each with a matching shadow */
 skyCloudSprites=[];
 for(var v=0;v<6;v++){
  var puffs=[],np=16+Math.floor(sr()*7);
  for(var i=0;i<np;i++){
   var u=sr()*2-1;
   puffs.push({x:0.5+u*0.36,y:0.63-Math.cos(u*Math.PI/2)*0.31
     +(sr()-0.5)*0.11,r:0.11+sr()*0.14*(1-Math.abs(u)*0.40),
     top:sr()});
  }
  puffs.sort(function(a,b){return b.y-a.y;});
  function render(shadow){
   var c=document.createElement("canvas");c.width=320;c.height=160;
   var g=c.getContext("2d");
   puffs.forEach(function(pf){
    var cx=pf.x*320,cy=pf.y*160,rx=pf.r*320,ry=rx*0.70;
    g.save();g.translate(cx,cy);g.scale(1,ry/rx);
    var gr=g.createRadialGradient(0,-rx*0.18,rx*0.05,0,0,rx);
    if(shadow){
     gr.addColorStop(0,"rgba(38,52,66,0.50)");
     gr.addColorStop(0.62,"rgba(38,52,66,0.30)");
     gr.addColorStop(1,"rgba(38,52,66,0)");
    }else if(pf.top>0.45){
     gr.addColorStop(0,"rgba(255,255,255,0.88)");
     gr.addColorStop(0.58,"rgba(244,248,252,0.55)");
     gr.addColorStop(1,"rgba(235,242,250,0)");
    }else{
     gr.addColorStop(0,"rgba(228,236,246,0.80)");
     gr.addColorStop(0.60,"rgba(203,216,232,0.50)");
     gr.addColorStop(1,"rgba(195,210,228,0)");
    }
    g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,7);g.fill();
    g.restore();
   });
   return c;
  }
  skyCloudSprites.push({cloud:render(false),shadow:render(true)});
 }
 skyClouds=[];
 for(var k=0;k<16;k++){
  skyClouds.push({
   x:-18+sr()*92,y:-14+sr()*74,
   w:6+sr()*8,ratio:0.34+sr()*0.15,
   zBase:240+sr()*190,z:0,vz:0,
   alpha:0.40+sr()*0.22,
   /* higher clouds ride faster; each keeps a slight
      personal angle off the real wind */
   wFactor:0.72+sr()*0.62,wSpread:(sr()-0.5)*0.21,
   vx:skyWind.vx,vy:skyWind.vy,
   tear:0,spin:0,phase:sr()*6.28,
   sprite:Math.floor(sr()*6)});
  skyClouds[k].z=skyClouds[k].zBase;
 }
}
function cloudBlast(x,y,radius,power,big){
 skyCloudInit();
 skyBlastWaves.push({x:x,y:y,r:0,
  maxR:radius*(big?3.1:2.4)+4,
  speed:big?15:10,power:power||1,big:!!big,hit:{}});
 if(skyBlastWaves.length>6)skyBlastWaves.shift();
}
function cloudBeamWake(sx,sy,dx,dy,reach,fx,fy,px,py,dt){
 skyCloudInit();
 var len=Math.hypot(dx,dy)||1;
 skyClouds.forEach(function(c){
  var u=((c.x-sx)*dx+(c.y-sy)*dy)/(len*len);
  if(u<-0.04||u>reach+0.03)return;
  var qx=sx+dx*Math.max(0,Math.min(1,u)),
      qy=sy+dy*Math.max(0,Math.min(1,u));
  var dist=Math.hypot(c.x-qx,c.y-qy);
  var reachR=c.w*0.42+2.9;
  if(dist>reachR)return;
  var fall=Math.pow(1-dist/reachR,1.35);
  var side=(px*(c.x-sx)+py*(c.y-sy))>=0?1:-1;
  if(dist<0.15)side=(c.phase>3.14?1:-1);
  /* the shaft's pressure: mostly sideways away from the
     beam, some forward along it, and a lift */
  var ax=(px*side*0.92+fx*0.55),ay=(py*side*0.92+fy*0.55);
  var al=Math.hypot(ax,ay)||1,acc=8.5*fall;
  c.vx+=ax/al*acc*dt;c.vy+=ay/al*acc*dt;
  c.vz+=46*fall*dt;
  c.tear=Math.min(1,c.tear+dt*fall*1.7);
  c.spin+=(side*0.55*fall-c.spin)*Math.min(1,dt*2.2);
 });
}
function updateSkyClouds(dt){
 skyCloudInit();refreshSkyWind();
 dt=Math.min(dt||0.016,0.05);
 /* explosion shockwaves: a ring expanding through the
    sky; a cloud is blown when the ring reaches it */
 for(var wi=skyBlastWaves.length-1;wi>=0;wi--){
  var wv=skyBlastWaves[wi];
  wv.r+=wv.speed*dt;
  skyClouds.forEach(function(c,ci){
   if(wv.hit[ci])return;
   var dx=c.x-wv.x,dy=c.y-wv.y,d=Math.hypot(dx,dy);
   if(d>wv.r+c.w*0.30)return;
   wv.hit[ci]=1;
   var fall=Math.max(0,1-d/wv.maxR);
   if(fall<=0)return;
   fall=Math.pow(fall,1.25);
   var ux=d>0.01?dx/d:1,uy=d>0.01?dy/d:0;
   /* radial blast plus a tangential swirl, so the cloud
      rolls away instead of sliding like a card */
   var sp=(wv.big?8.6:3.6)*Math.min(1.25,wv.power/2.4)*fall;
   c.vx+=ux*sp-uy*sp*0.20;
   c.vy+=uy*sp+ux*sp*0.20;
   c.vz+=(wv.big?95:42)*fall;
   c.tear=Math.min(1,c.tear+fall*1.15);
   c.spin+=(ux*uy>=0?1:-1)*0.8*fall;
  });
  if(wv.r>wv.maxR+10)skyBlastWaves.splice(wi,1);
 }
 /* gusts: the real gust factor breathes through the
    whole sky, each cloud on its own phase */
 var gustAmp=skyWind.gust!=null&&skyWind.speed>0.5
  ?Math.max(0,Math.min(0.85,skyWind.gust/skyWind.speed-1)):0.18;
 var nowS=performance.now()/1000;
 skyClouds.forEach(function(c){
  /* momentum dies slowly; the real wind takes it again */
  var relax=1-Math.exp(-dt/4.6);
  var breathe=1+gustAmp*0.55*Math.sin(nowS*0.11+c.phase*2.7)
   *Math.sin(nowS*0.043+c.phase);
  var cs=Math.cos(c.wSpread),sn=Math.sin(c.wSpread);
  var tx=(skyWind.vx*cs-skyWind.vy*sn)*c.wFactor*breathe;
  var ty=(skyWind.vx*sn+skyWind.vy*cs)*c.wFactor*breathe;
  c.vx+=(tx-c.vx)*relax;
  c.vy+=(ty-c.vy)*relax;
  c.x+=c.vx*dt;c.y+=c.vy*dt;
  /* lifted clouds settle back to their own altitude */
  c.vz+=((c.zBase-c.z)*0.55-c.vz*1.15)*dt;
  c.z+=c.vz*dt;
  /* torn clouds gather themselves back together */
  c.tear*=Math.exp(-dt/4.2);
  c.spin*=Math.exp(-dt/2.6);
  /* wrap far outside the town so the sky never empties */
  if(c.x>84)c.x-=112;else if(c.x<-28)c.x+=112;
  if(c.y>70)c.y-=92;else if(c.y<-22)c.y+=92;
 });
}
function drawSkyClouds(w,h,dt){
 updateSkyClouds(dt);
 /* v6.44 (Shoma 2026-12-15 21:42): zooming in close to
    Godzilla, the clouds hide him. Fade clouds AND their
    shadows out smoothly as the zoom closes in -- full at
    the pulled-back view (zoom <= 0.75), gone by 1.35 --
    so he stays readable up close while the sky keeps its
    clouds and travelling shadows from afar. The clouds
    themselves keep drifting and being blown by beam and
    blast underneath; only their visibility fades. */
 var cloudFade=1;
 if(cam.zoom>0.75){
  var ct=Math.min(1,(cam.zoom-0.75)/0.60);
  cloudFade=1-ct*ct*(3-2*ct);
 }
 if(cloudFade<=0.01)return;
 var t=performance.now()/1000;
 var order=skyClouds.slice().sort(function(a,b){
  return (depthKey(a.x,a.y)-a.z*0.012)
        -(depthKey(b.x,b.y)-b.z*0.012);});
 function place(c,shadow){
  var off=shadow?(c.z/300):0;
  var p=proj(c.x+1.05*off,c.y+0.68*off,shadow?0:c.z);
  var stretch=1+c.tear*0.62;
  var cw=c.w*TW()*stretch;
  var ch=cw*c.ratio/Math.sqrt(stretch)
        *(1+0.025*Math.sin(t*0.24+c.phase));
  if(p[0]<-cw||p[0]>w+cw||p[1]<-ch*1.6||p[1]>h+ch*1.6)return;
  var spr=skyCloudSprites[c.sprite];
  ctx.save();
  ctx.translate(p[0],p[1]);
  /* a slight tilt while blown; calm clouds stay level */
  ctx.rotate(Math.max(-0.20,Math.min(0.20,c.spin*0.16)));
  var _env=cityEnv();
  ctx.globalAlpha=c.alpha*(1-c.tear*0.48)
   *(shadow?0.45*_env.daylight:0.30+0.70*_env.daylight)
   *(skyWind.cover==null?1:0.55+skyWind.cover/100*0.70)
   *cloudFade;
  ctx.drawImage(shadow?spr.shadow:spr.cloud,
   -cw/2,-ch/2,cw,ch);
  ctx.restore();
 }
 /* shadows first, travelling over town and Godzilla,
    then the clouds themselves above everything but
    the place-name labels (their own layer) */
 order.forEach(function(c){place(c,true);});
 order.forEach(function(c){place(c,false);});
}
/* v5.34: no flat fill -- deterministic dither grain over the
   whole scene, as a palette screen would leave it. */
var grainPat=null;
function drawGrain(w,h){
 if(!grainPat){
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d"),seed=534;
  function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
  for(var i=0;i<650;i++){
   var v=rnd();
   g.fillStyle=v<0.5?"rgba(0,0,0,0.022)":"rgba(255,255,255,0.022)";
   g.fillRect(Math.floor(rnd()*128),Math.floor(rnd()*128),1,1);
  }
  grainPat=ctx.createPattern(c,"repeat");
 }
 if(grainPat.setTransform&&window.DOMMatrix){
  /* v6.08 (Shoma 18:04): approaching must not blow the
     grain up (it reached ~6 CSS px a speck).
     v6.10 (Shoma 18:22): but fixing it at one screen size
     made the zoomed-out town -- Godzilla above all --
     look too rough, because the grain stayed coarse
     while he shrank. The roughness at maximum zoom
     (1.9, speck ~1.68 CSS px, the v6.08 size) is now the
     roughest it ever gets; pulling back scales the grain
     down in proportion to the zoom, so it gets finer the
     further out he looks and keeps the same roughness
     relative to the town. Pan offset wraps by the
     pattern period (128*gs) so panning never jumps. */
  var gs=(0.52/0.62)*Math.min(1,cam.zoom/1.9),period=128*gs;
  grainPat.setTransform(new DOMMatrix()
   .translate(cam.ox%period,cam.oy%period).scale(gs,gs));
 }
 ctx.save();ctx.globalAlpha=0.55-0.30*cityEnv().night;ctx.fillStyle=grainPat;ctx.fillRect(0,0,w,h);ctx.restore();
}

/* v6.55 (Shoma 22:32): the town follows the same clock
   and weather as the 3D world -- same Asia/Tokyo solar
   calculation (Toride lat 35.9, daylight smoothstep
   -7..14deg, twilight band), same Open-Meteo weather
   (city fetch above + the 3D world's hvWeather1 cache,
   whichever is fresher). Night is readable dark blue,
   never crushed black; window spill, streetlights, car
   and train lights and the station glow are drawn over
   the darkness. Dorsal emission, the beam and the
   explosion light the surrounding town at night, the
   flash turning night briefly to day. */
var cityEnvCur=null,cityEnvAt=0;
/* v6.56 (Shoma 22:54): flash strength 0..1. Full for the
   first ~0.22s after the boom, then easing out by ~0.8s
   while the fireball glow (drawCityEnv) takes over. */
function gzFlashDaylight(){
 function ageStrength(t){
  if(t<0)return 0;
  if(t<0.22)return 1;
  return 1-smooth01((t-0.22)/0.58);
 }
 var s=0;
 if(typeof gz!=="undefined"&&gz.act==="beam"&&
    gz.actPhase>=GZ_BEAM.boom)
  s=Math.max(s,ageStrength(gz.actPhase-GZ_BEAM.boom));
 if(typeof gzFire!=="undefined")
  for(var i=0;i<gzFire.length;i++){
   var p=gzFire[i];
   if(p.kind==="flash"&&p.life>=0)
    s=Math.max(s,ageStrength(p.life));
  }
 return s;
}
/* The flash as daylight, not as a white overlay: night,
   twilight and cloud/fog grading are lifted toward a
   clear day, so every surface is shaded by shade() and
   the kaiju lighting in daylight colours, lit windows
   and streetlights fade out, and shadows read as day
   shadows. The base environment is left untouched. */
function cityEnvFlash(base,f){
 var env={},k;
 for(k in base)env[k]=base[k];
 env.flash=f;
 env.daylight=base.daylight+(1-base.daylight)*f;
 env.night=1-env.daylight;
 env.twilight=base.twilight*(1-f);
 env.cloud=base.cloud*(1-0.85*f);
 env.fog=base.fog*(1-f);
 env.elevDeg=base.elevDeg+(48-base.elevDeg)*f;
 env.sunEast=base.sunEast*(1-0.55*f);
 env.sunNorth=base.sunNorth*(1-0.55*f);
 env.sunUp=base.sunUp+(0.92-base.sunUp)*f;
 return env;
}
function cityEnv(){
 var flash=gzFlashDaylight();
 var nowMs=Date.now();
 if(cityEnvCur&&nowMs-cityEnvAt<1000&&
    !window.__damplowCityEnvOverride)
  return flash>0?cityEnvFlash(cityEnvCur,flash):cityEnvCur;
 var n=torideNowParts();
 var minutes=(n.hour%24)*60+n.minute+n.second/60;
 var doy=Math.floor((Date.UTC(n.year,n.month-1,n.day)-
  Date.UTC(n.year,0,0))/86400000);
 var decl=-23.44*Math.cos((360/365)*(doy+10)*Math.PI/180);
 var lat=35.9*Math.PI/180,dec=decl*Math.PI/180;
 var ha=(minutes/60-12)*15*Math.PI/180;
 var sinE=Math.sin(lat)*Math.sin(dec)+
  Math.cos(lat)*Math.cos(dec)*Math.cos(ha);
 var elevDeg=Math.asin(Math.max(-1,Math.min(1,sinE)))*180/Math.PI;
 function sstep(a,b,v){var t=Math.max(0,Math.min(1,(v-a)/(b-a)));
  return t*t*(3-2*t);}
 var daylight=sstep(-7,14,elevDeg);
 var twilight=Math.max(0,Math.min(1,1-Math.abs(elevDeg+1)/9));
 var code=skyWind.code,cover=skyWind.cover;
 try{
  var hw=JSON.parse(localStorage.getItem("hvWeather1")||"null");
  if(hw&&hw.weatherCode!=null){
   var hwAt=hw.fetchedAt?Date.parse(hw.fetchedAt):0;
   if(code==null||hwAt>(skyWind.at||0)){
    code=hw.weatherCode;
    if(hw.cloudCover!=null)cover=hw.cloudCover;
   }
  }
 }catch(e){}
 var cloud=cover==null?0.35:Math.max(0,Math.min(1,cover/100));
 var rain=0,snow=0,fog=0;
 if(code!=null){
  if(code>=51&&code<=55)rain=0.35;
  else if(code===56||code===57)rain=0.45;
  else if(code===61||code===66||code===80)rain=0.6;
  else if(code===63||code===81)rain=0.8;
  else if(code===65||code===67||code===82||code>=95)rain=1;
  if((code>=71&&code<=77)||code===85||code===86)snow=0.8;
  if(code===45||code===48)fog=1;
 }
 if(rain>0)cloud=Math.max(cloud,0.75);
 var azim=Math.atan2(Math.sin(ha),
  Math.cos(ha)*Math.sin(lat)-Math.tan(dec)*Math.cos(lat))+Math.PI;
 var elevRad=elevDeg*Math.PI/180;
 var env={daylight:daylight,twilight:twilight,
  night:1-daylight,cloud:cloud,rain:rain,snow:snow,fog:fog,
  code:code,elevDeg:elevDeg,
  sunEast:Math.sin(azim)*Math.cos(elevRad),
  sunNorth:Math.cos(azim)*Math.cos(elevRad),
  sunUp:Math.max(0.03,Math.sin(elevRad))};
 var ov=window.__damplowCityEnvOverride;
 if(ov){for(var k in ov)env[k]=ov[k];
  if(ov.daylight!=null&&ov.night==null)env.night=1-ov.daylight;}
 cityEnvCur=env;cityEnvAt=nowMs;
 return flash>0?cityEnvFlash(env,flash):env;
}
function cityGlow(x,y,rx,ry,stops){
 /* v6.57: same soft light as the kaiju glow -- the
    first stop gives colour and centre strength, the
    falloff is the smooth sprite, so a pool of light
    on the town never shows a circular rim. */
 var m=/rgba\((\d+),(\d+),(\d+),([0-9.]+)\)/.exec(stops[0][1]);
 if(!m)return;
 gzSoftGlow(ctx,x,y,rx*1.45,ry*1.45,
  m[1]+","+m[2]+","+m[3],parseFloat(m[4])*1.25);
}
function drawCityEnv(w,h,env,order,onScr){
 /* darkness / twilight / cloud / fog grade. In the 3D
    town the shader carries night/twilight/fog, so the
    flat grade films would only double-darken it. */
 var _glGrade=typeof gl3!=="undefined"&&gl3.on;
 if(!_glGrade&&env.night>0.02){
  ctx.fillStyle="rgba(6,9,28,"+(0.45*env.night).toFixed(3)+")";
  ctx.fillRect(0,0,w,h);
 }
 if(!_glGrade&&env.twilight>0.02&&env.daylight<0.85){
  ctx.fillStyle="rgba(255,138,62,"+
   (0.15*env.twilight*(1-env.cloud*0.6)).toFixed(3)+")";
  ctx.fillRect(0,0,w,h);
 }
 if(!_glGrade&&env.cloud>0.05&&env.daylight>0.05){
  ctx.fillStyle="rgba(96,106,118,"+
   (0.20*env.cloud*env.daylight).toFixed(3)+")";
  ctx.fillRect(0,0,w,h);
 }
 if(!_glGrade&&env.rain>0){
  ctx.fillStyle="rgba(40,52,72,"+(0.16*env.rain).toFixed(3)+")";
  ctx.fillRect(0,0,w,h);
 }
 if(!_glGrade&&env.fog>0){
  ctx.fillStyle="rgba(196,204,210,"+
   (0.30*env.fog*(0.4+0.6*env.daylight)).toFixed(3)+")";
  ctx.fillRect(0,0,w,h);
 }
 /* soft vignette: edges fall off, centre holds */
 var vg=ctx.createRadialGradient(w/2,h/2,Math.min(w,h)*0.42,
  w/2,h/2,Math.max(w,h)*0.78);
 vg.addColorStop(0,"rgba(4,6,14,0)");
 vg.addColorStop(1,"rgba(4,6,14,"+
  (0.08+0.14*env.night).toFixed(3)+")");
 ctx.fillStyle=vg;ctx.fillRect(0,0,w,h);
 var night=env.night;
 if(night>0.04){
  ctx.save();ctx.globalCompositeOperation="lighter";
  /* streetlights: deterministic lamps along roads,
     warm pool on the ground + bright head */
  var lampBudget=260;
  for(var oi=0;oi<order.length&&lampBudget>0;oi++){
   var ox=order[oi][1],oy=order[oi][2];
   if((ox*7+oy*13)%9!==0)continue;
   var ta=tile(ox,oy);
   if(!ta||ta.t!=="road"||!onScr(ox,oy))continue;
   lampBudget--;
   var lp=proj(ox+0.5,oy+0.5,elevAt(ox+0.5,oy+0.5));
   var lr=Math.max(7,TW()*0.55);
   cityGlow(lp[0],lp[1],lr*(1+env.rain*0.5),
    lr*(0.42-env.rain*0.14),[
    [0,"rgba(255,196,110,"+
     (0.30*night*(1+env.rain*0.5)).toFixed(3)+")"],
    [0.45,"rgba(255,170,80,"+(0.13*night).toFixed(3)+")"],
    [1,"rgba(255,150,60,0)"]]);
   ctx.fillStyle="rgba(255,226,170,"+(0.95*night).toFixed(3)+")";
   ctx.beginPath();
   ctx.arc(lp[0],lp[1]-Math.max(3,TW()*0.16),
    Math.max(1.1,TW()*0.035),0,7);ctx.fill();
  }
  /* station + rotary: brighter cool/warm cluster */
  [[28.3,26.2,1.5,"255,214,150"],[27.2,27.4,1.1,"210,230,255"],
   [29.4,27.6,1.1,"255,214,150"],[28.3,28.6,1.3,"255,226,180"],
   [26.6,25.6,0.9,"255,200,130"],[30.0,25.8,0.9,"210,230,255"]]
  .forEach(function(sp){
   var pp=proj(sp[0],sp[1],elevAt(sp[0],sp[1])+6);
   var rr=TW()*sp[2];
   cityGlow(pp[0],pp[1],rr,rr*0.45,[
    [0,"rgba("+sp[3]+","+(0.34*night).toFixed(3)+")"],
    [1,"rgba("+sp[3]+",0)"]]);
  });
  /* car headlights / taillights */
  cars.forEach(function(car){
   if(car.state!=="drive")return;
   var hx=Math.cos(car.ang),hy=Math.sin(car.ang);
   var fp=proj(car.x+hx*0.35,car.y+hy*0.35,
    elevAt(car.x,car.y)+4);
   var ap=proj(car.x+hx*1.7,car.y+hy*1.7,
    elevAt(car.x,car.y)+1);
   var dx=ap[0]-fp[0],dy=ap[1]-fp[1],
       dl=Math.hypot(dx,dy)||1,px=-dy/dl,py=dx/dl;
   var spread=Math.max(3,TW()*0.16);
   ctx.fillStyle="rgba(255,232,180,"+(0.20*night).toFixed(3)+")";
   ctx.beginPath();ctx.moveTo(fp[0],fp[1]);
   ctx.lineTo(ap[0]+px*spread,ap[1]+py*spread);
   ctx.lineTo(ap[0]-px*spread,ap[1]-py*spread);
   ctx.closePath();ctx.fill();
   ctx.fillStyle="rgba(255,244,210,"+(0.95*night).toFixed(3)+")";
   ctx.beginPath();ctx.arc(fp[0],fp[1],
    Math.max(1.2,TW()*0.04),0,7);ctx.fill();
   var bp=proj(car.x-hx*0.28,car.y-hy*0.28,
    elevAt(car.x,car.y)+5);
   ctx.fillStyle="rgba(255,52,40,"+(0.9*night).toFixed(3)+")";
   ctx.beginPath();ctx.arc(bp[0],bp[1],
    Math.max(1.1,TW()*0.035),0,7);ctx.fill();
  });
  /* train: lit windows + headlight */
  trainCars.forEach(function(tc){
   if(tc.x<-90||tc.state!=="drive")return;
   var hx=Math.cos(tc.ang),hy=Math.sin(tc.ang);
   var a=proj(tc.x-hx*0.7,tc.y-hy*0.7,elevAt(tc.x,tc.y)+12);
   var b=proj(tc.x+hx*0.7,tc.y+hy*0.7,elevAt(tc.x,tc.y)+12);
   ctx.strokeStyle="rgba(255,222,160,"+(0.85*night).toFixed(3)+")";
   ctx.lineWidth=Math.max(1.4,TW()*0.07);ctx.lineCap="round";
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
   ctx.stroke();
   if(tc.index===0){
    var hp=proj(tc.x+hx*0.85,tc.y+hy*0.85,
     elevAt(tc.x,tc.y)+8);
    var hr=TW()*0.85;
    cityGlow(hp[0],hp[1],hr,hr*0.5,[
     [0,"rgba(255,240,205,"+(0.5*night).toFixed(3)+")"],
     [1,"rgba(255,220,160,0)"]]);
   }
  });
  ctx.restore();
 }
 /* kaiju light on the town: dorsal emission grows with
    the charge, the beam lights its corridor, and the
    explosion flash turns night briefly to day */
 var glowNight=0.25+0.75*night;
 if(gz.mode!=="absent"&&gz.mode!=="leave"&&gz.act==="beam"){
  var ph=gz.actPhase;
  ctx.save();ctx.globalCompositeOperation="lighter";
  if(ph<GZ_BEAM.end){
   var str=ph<GZ_BEAM.hold?smooth01(ph/GZ_BEAM.fin)
    :ph<GZ_BEAM.fire?1
    :Math.max(0,1-(ph-GZ_BEAM.fire)/
      Math.max(0.01,GZ_BEAM.end-GZ_BEAM.fire));
   if(str>0.01){
    var flick=0.9+0.1*Math.sin(ph*13);
    /* v6.63: light thrown along the whole lit spine --
       tail segment first, then the back -- onto the
       ground, streets and houses around him */
    var rowsLit2=0;
    while(rowsLit2<16&&ph>=GZ_FIN_TIMES[rowsLit2])rowsLit2++;
    for(var gi2=0;gi2<5;gi2++){
     var gx3=-3.15+gi2*0.82;
     var gStr=Math.min(1,Math.max(0,
       (rowsLit2-gi2*2.6)/3.2));
     if(ph>=GZ_BEAM.fire){
      var em2=Math.min(1,(ph-GZ_BEAM.fire)/
       Math.max(0.01,GZ_BEAM.end-GZ_BEAM.fire));
      gStr*=Math.max(0,Math.min(1,(gi2/4-em2)/0.22+0.5));
     }
     if(gStr<=0.02)continue;
     var cp=proj(gz.x+gz.hx*gx3*GZ_SIZE,
      gz.y+gz.hy*gx3*GZ_SIZE,elevAt(gz.x,gz.y)+18);
     var rr2=TW()*(2.1+3.4*gStr);
     cityGlow(cp[0],cp[1],rr2,rr2*0.52,[
      [0,"rgba(190,232,255,"+
        (0.26*gStr*glowNight*flick).toFixed(3)+")"],
      [0.4,"rgba(90,180,255,"+
        (0.30*gStr*glowNight*flick).toFixed(3)+")"],
      [1,"rgba(50,130,255,0)"]]);
    }
   }
  }
  if(ph>=GZ_BEAM.fire&&ph<GZ_BEAM.boom){
   var mouth=gzMouthScreen();
   var hit=proj(gz.beamTx,gz.beamTy,
    elevAt(gz.beamTx,gz.beamTy)+16);
   var grow=Math.min(1,(ph-GZ_BEAM.fire)/
    (GZ_BEAM.hit-GZ_BEAM.fire));
   var tip=[mouth[0]+(hit[0]-mouth[0])*Math.pow(grow,0.85),
            mouth[1]+(hit[1]-mouth[1])*Math.pow(grow,0.85)];
    /* corridor of light: blurred, edgeless */
    [[0.55,0.13,1.15],[0.28,0.16,0.70],[0.13,0.18,0.38]]
    .forEach(function(L){
     gzSoftStroke(ctx,function(){
      ctx.beginPath();ctx.moveTo(mouth[0],mouth[1]);
      ctx.lineTo(tip[0],tip[1]);
     },"120,200,255",L[1]*glowNight,TW()*L[0],TW()*L[2]);
    });
   var ir=TW()*2.6;
   cityGlow(tip[0],tip[1],ir,ir*0.55,[
    [0,"rgba(220,245,255,"+(0.5*glowNight).toFixed(3)+")"],
    [1,"rgba(90,180,255,0)"]]);
   gzDrawBeam(); /* shaft itself back over the darkness */
  }
  if(ph>=GZ_BEAM.boom){
   var bt=ph-GZ_BEAM.boom;
   var ep=proj(gz.beamTx,gz.beamTy,
    elevAt(gz.beamTx,gz.beamTy)+18);
   /* v6.56: no white film here either -- cityEnv()
      has already lifted the night to daylight for the
      flash, so the town itself is day-lit. As that
      eases out, night returns and this fireball glow
      (scaled by glowNight) takes over. */
   var fire=Math.max(0,1-bt/2.6);
   if(fire>0){
    var fr=TW()*(3.5+5.5*Math.min(1,bt/0.8));
    cityGlow(ep[0],ep[1],fr,fr*0.55,[
     [0,"rgba(255,236,200,"+
       (0.55*fire*glowNight).toFixed(3)+")"],
     [0.4,"rgba(255,170,80,"+
       (0.32*fire*glowNight).toFixed(3)+")"],
     [1,"rgba(255,120,40,0)"]]);
   }
  }
  ctx.restore();
 }
 /* precipitation over everything */
 if(env.rain>0.02||env.snow>0.02){
  var tNow=performance.now()/1000;
  ctx.save();
  if(env.rain>0.02){
   var nDrops=Math.round(150*env.rain);
   ctx.strokeStyle="rgba(190,215,240,"+
    (0.38*(0.35+0.65*env.daylight)+0.18*night).toFixed(3)+")";
   ctx.lineWidth=1;ctx.beginPath();
   var slant=skyWind.vx*90;
   for(var di=0;di<nDrops;di++){
    var seedD=(di*2654435761)%10000/10000;
    var rx=((seedD*w+tNow*(30+slant))%w+w)%w;
    var ry=((seedD*7919+tNow*(620+seedD*260))%h+h)%h;
    ctx.moveTo(rx,ry);
    ctx.lineTo(rx+slant*0.03,ry+11+seedD*7);
   }
   ctx.stroke();
  }
  if(env.snow>0.02){
   ctx.fillStyle="rgba(245,248,255,0.85)";
   for(var si2=0;si2<130;si2++){
    var seedS=(si2*40503)%10000/10000;
    var sx2=((seedS*w+Math.sin(tNow*0.7+si2)*14+
     tNow*12)%w+w)%w;
    var sy2=((seedS*6131+tNow*(46+seedS*40))%h+h)%h;
    ctx.beginPath();
    ctx.arc(sx2,sy2,1.1+seedS*1.7,0,7);ctx.fill();
   }
  }
  ctx.restore();
 }
}
/* ============================================================
   v6.62 (Shoma 23:35-23:38): the town is true 3D now.
   He asked for it first, before more polish on the flat
   town: houses with real texture (not flat colour, not
   grain smeared over everything), Godzilla / cars /
   trains / ships / labels / building tap / clouds /
   weather / front-back occlusion all in 3D, staged
   detail when pulled back so the phone stays light.
   The mushroom cloud is a mass of smoke and fire
   (density sprites, see gzSmokeBlob), and the
   helicopter searchlight gets real contrast: lit faces
   bright, shadow side falling dark (gzLitFills).

   How it fits: a WebGL canvas under the existing 2D
   canvas. The GL pass draws terrain, sea, buildings
   (CC0 Low Poly City Kit models near the camera, textured
   boxes further out), trees, streetlights, cars, train,
   ships, Godzilla's own deformed mesh (captured from
   gzDrawBody so every pose/fin/glow state is the same),
   collapsing buildings and the mushroom billboards --
   one depth buffer, so occlusion is real. The 2D canvas
   keeps what it is good at: beam, mouth glow, fire
   light, debris, heli, other kaiju, labels, clouds,
   weather, grain. proj() itself becomes the perspective
   projection while GL is on, so every overlay, label
   and tap-pick lands where the 3D town is. If WebGL or
   the house data is unavailable, the old painter town
   draws exactly as before.
   ============================================================ */
var ZS3=1/44; /* old z units (elev/heights) -> tiles */
var gl3={on:false,ready:false,failed:false,canvas:null,gl:null,
 prog:null,smokeProg:null,staticBuf:null,staticN:0,
 dynBuf:null,dirty:true,dirtyAt:0,buildKey:"",houses:null,
 housesLoading:false,az:0,el:0.6,eye:[0,0,10],target:[70,46,0],
 dist:40,mat:null,shakeX:0,shakeY:0,smokeTex:null,
 frame:0,lastBuild:0};
var glCapFaces=null,gzBobLast=0;
function gl3Hex(hex){
 var m=/^#([0-9a-f]{6})$/i.exec(hex||"");
 if(m){var n=parseInt(m[1],16);
  return [((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255];}
 m=/^#([0-9a-f]{3})$/i.exec(hex||"");
 if(m){var s=m[1];
  return [parseInt(s[0]+s[0],16)/255,
          parseInt(s[1]+s[1],16)/255,
          parseInt(s[2]+s[2],16)/255];}
 m=/rgba?\((\d+),(\d+),(\d+)/.exec(hex||"");
 if(m)return [m[1]/255,m[2]/255,m[3]/255];
 return [0.7,0.7,0.7];
}
function gl3Shader(gl,type,src){
 var s=gl.createShader(type);
 gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){
  if(window.console)console.warn("city3d shader",
   gl.getShaderInfoLog(s));
  return null;
 }
 return s;
}
var GL3_VS=[
"attribute vec3 aPos;attribute vec3 aCol;",
"attribute vec2 aData;attribute vec2 aLocal;",
"uniform mat4 uMat;uniform float uTime;",
"varying vec3 vW;varying vec3 vC;varying vec2 vD;",
"varying vec2 vL;",
"void main(){vec3 p=aPos;",
"if(aData.x>10.5&&aData.x<11.5){", /* sea swell */
" float d=aData.y;",
" p.z+=0.012*sin(p.x*0.55+uTime*0.9)+",
"      0.010*sin(p.y*0.85-uTime*0.7+p.x*0.13);",
" p.z+=0.02*sin(d*1.4-uTime*1.15)*exp(-d*0.16);}",
"vW=p;vC=aCol;vD=aData;vL=aLocal;",
"gl_Position=uMat*vec4(p,1.0);}"].join("\n");
var GL3_FS=[
"#extension GL_OES_standard_derivatives : enable",
"#ifdef GL_FRAGMENT_PRECISION_HIGH",
"precision highp float;",
"#else",
"precision mediump float;",
"#endif",
"varying vec3 vW;varying vec3 vC;varying vec2 vD;",
"varying vec2 vL;",
"uniform vec3 uSunDir;uniform vec3 uSunCol;",
"uniform vec3 uAmbSky;uniform vec3 uAmbGnd;",
"uniform vec3 uCam;uniform float uTime;",
"uniform float uNight;uniform float uTwilight;",
"uniform vec3 uFogCol;uniform float uFogDen;",
"uniform vec3 uPtPos[3];uniform vec3 uPtCol[3];",
"uniform vec3 uSpotPos;uniform vec3 uSpotDir;",
"uniform vec3 uSpotCol;",
"float hash(vec2 p){return fract(sin(dot(p,",
" vec2(127.1,311.7)))*43758.5453);}",
"float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);",
" vec2 u=f*f*(3.0-2.0*f);",
" return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),",
"  mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}",
"float fbm(vec2 p){float v=0.0,a=0.55;",
" for(int i=0;i<4;i++){v+=a*vnoise(p);p*=2.13;a*=0.55;}",
" return v;}",
"void main(){",
"vec3 dx=dFdx(vW),dy=dFdy(vW);",
"vec3 n=normalize(cross(dx,dy));",
"if(!gl_FrontFacing)n=-n;",
"float cls=vD.x;float aux=vD.y;",
"vec3 base=vC;",
"float rough=0.92;float specK=0.0;float emit=0.0;",
"vec2 wp=vW.xy;",
"if(cls<0.5){", /* wall: grime, rain streaks, windows */
" float gr=fbm(vec2(vL.x*7.0,vL.y*3.0));",
" base*=0.86+0.26*gr;",
" float streak=vnoise(vec2(vL.x*46.0,0.7));",
" base*=1.0-0.16*smoothstep(0.62,0.95,streak)*",
"       (1.0-smoothstep(0.0,0.55,vL.y));",
" base*=0.82+0.18*smoothstep(0.0,0.14,vL.y);",
" if(aux>0.5){",
"  vec2 cell=vec2(vL.x/0.145,vL.y/0.17);",
"  vec2 cf=fract(cell);vec2 ci=floor(cell);",
"  float win=step(0.24,cf.x)*step(cf.x,0.78)*",
"            step(0.26,cf.y)*step(cf.y,0.80)*",
"            step(0.12,vL.y);",
"  float lit=step(hash(ci+floor(aux)*17.0),",
"                 0.16+0.5*uNight);",
"  vec3 glass=mix(vec3(0.13,0.19,0.25),",
"                 vec3(1.0,0.78,0.45),lit*uNight);",
"  base=mix(base,glass,win*0.92);",
"  emit+=win*lit*uNight*0.85;specK+=win*0.35;}",
"}else if(cls<1.5){", /* roof: tile rows + moss */
" float row=fract(vL.y*9.0);",
" base*=0.82+0.30*smoothstep(0.0,0.35,row)*",
"       (1.0-smoothstep(0.8,1.0,row));",
" base*=0.85+0.30*fbm(wp*9.0);",
" float moss=smoothstep(0.62,0.85,fbm(wp*3.1+7.0));",
" base=mix(base,vec3(0.24,0.34,0.18),moss*0.35);",
"}else if(cls<2.5){", /* grass / park */
" base*=0.78+0.48*fbm(wp*5.5);",
" base*=0.92+0.16*vnoise(wp*38.0);",
"}else if(cls<3.5){", /* road / plaza */
" base*=0.84+0.32*fbm(wp*14.0);",
" base*=0.94+0.12*vnoise(wp*90.0);",
" if(aux>0.5&&aux<1.5){", /* EW centre line */
"  float ln=smoothstep(0.06,0.02,abs(fract(wp.y)-0.5))*",
"           step(fract(wp.x*1.6),0.58);",
"  base=mix(base,vec3(0.82,0.80,0.70),ln*0.75);}",
" if(aux>1.5&&aux<2.5){",
"  float ln=smoothstep(0.06,0.02,abs(fract(wp.x)-0.5))*",
"           step(fract(wp.y*1.6),0.58);",
"  base=mix(base,vec3(0.82,0.80,0.70),ln*0.75);}",
" if(aux>2.5){vec2 g=abs(fract(wp*2.0)-0.5);",
"  base*=0.88+0.24*smoothstep(0.46,0.5,max(g.x,g.y));}",
"}else if(cls<4.5){", /* concrete */
" base*=0.84+0.30*fbm(wp*7.0);",
" float st=smoothstep(0.6,0.9,fbm(wp*2.2+3.0));",
" base*=1.0-0.22*st;",
"}else if(cls<5.5){", /* wood */
" base*=0.82+0.34*vnoise(vec2(vL.x*3.0,vL.y*42.0));",
"}else if(cls<6.5){", /* glass */
" specK=0.9;rough=0.25;",
" float lit=step(hash(floor(vL*vec2(6.0,5.0))+aux),",
"                0.25+0.45*uNight);",
" base=mix(base,vec3(1.0,0.76,0.42),lit*uNight*0.8);",
" emit+=lit*uNight*0.7;",
"}else if(cls<7.5){", /* foliage */
" base*=0.62+0.75*fbm(wp*16.0+vW.z*9.0);",
"}else if(cls<8.5){", /* stone */
" base*=0.80+0.40*fbm(wp*18.0);",
"}else if(cls<9.5){", /* metal / rust */
" base*=0.85+0.30*fbm(wp*11.0);",
" float rust=smoothstep(0.66,0.9,fbm(wp*6.0+11.0));",
" base=mix(base,vec3(0.42,0.24,0.14),rust*0.45);",
" specK=0.35;rough=0.5;",
"}else if(cls<10.5){",
" base*=0.88+0.24*fbm(wp*10.0+vW.z*6.0);",
"}else if(cls<11.5){", /* sea: continuous water */
" float d=aux;",
" vec3 shallow=vec3(0.10,0.36,0.50);",
" vec3 deep=vec3(0.03,0.16,0.32);",
" base=mix(shallow,deep,clamp(d/11.0,0.0,1.0));",
" base*=0.9+0.2*fbm(wp*1.4+uTime*0.05);",
" float swell=sin(d*1.35-uTime*1.15+",
"   sin(wp.x*0.11+uTime*0.4)*1.4);",
" float crest=smoothstep(0.55,0.95,swell)*",
"   exp(-d*0.14);",
" float fleck=smoothstep(0.68,0.92,",
"   fbm(wp*3.4+vec2(uTime*0.22,-uTime*0.35)));",
" float foam=clamp(crest*0.75+fleck*exp(-d*0.3)*0.8+",
"   exp(-d*2.6)*(0.45+0.4*sin(uTime*0.9+wp.x*0.2)),",
"   0.0,1.0);",
" base=mix(base,vec3(0.88,0.94,0.96),foam*0.75);",
" n=normalize(n+vec3(",
"   (vnoise(wp*2.6+uTime*0.35)-0.5)*0.42,",
"   (vnoise(wp*2.6+9.0-uTime*0.3)-0.5)*0.42,0.0));",
" specK=1.0;rough=0.16;",
"}else if(cls<12.5){", /* Godzilla rock skin 23:54 */
" vec2 rp=vL;float ry=aux;",
" float r1=1.0-abs(2.0*fbm(rp*5.2+ry*1.7)-1.0);",
" float r2=1.0-abs(2.0*fbm(vec2(ry,rp.y)*7.3+rp.x)-1.0);",
" float hgt=r1*r1*0.65+r2*r2*0.35;",
" hgt+=0.35*vnoise(rp*26.0+ry*9.0);",
" float dhx=dFdx(hgt),dhy=dFdy(hgt);",
" vec3 R1=cross(dy,n),R2=cross(n,dx);",
" float det=dot(dx,R1);",
" vec3 grad=sign(det)*(dhx*R1+dhy*R2);",
" vec3 nb=normalize(abs(det)*n-0.055*grad);",
" vec3 spotL=normalize(uSpotPos-vW);",
" vec3 L=normalize(mix(uSunDir,spotL,",
"   clamp(uNight+length(uSpotCol)*0.4,0.0,1.0)));",
" float flatL=0.62+0.62*max(0.0,dot(n,L));",
" float bumpL=0.62+0.62*max(0.0,dot(nb,L));",
" base*=clamp(bumpL/flatL,0.42,1.75);",
" base*=0.60+0.46*hgt;",
" float crack=smoothstep(0.30,0.06,hgt);",
" base*=1.0-0.38*crack;",
" float keloid=smoothstep(0.78,0.98,hgt);",
" base=mix(base,base*1.28+vec3(0.03),keloid*0.6);",
" for(int i=0;i<3;i++){",
"  vec3 lp2=uPtPos[i]-vW;float ld2=length(lp2);",
"  float att2=1.0/(1.0+ld2*ld2*0.10);",
"  float nd2=max(0.0,dot(nb,lp2/max(ld2,0.001)));",
"  base+=uPtCol[i]*att2*(0.18+0.82*nd2)*0.55;}",
" gl_FragColor=vec4(base,1.0);return;",
"}else if(cls<13.5){", /* emissive lamp */
" emit=1.6;",
"}else if(cls<14.5){", /* track ballast + rails */
" base*=0.8+0.4*fbm(wp*22.0);",
" float sl=step(fract(vL.x*3.2),0.42);",
" base=mix(base,vec3(0.23,0.18,0.13),sl*0.7);",
" float rail=smoothstep(0.035,0.015,",
"   abs(abs(vL.y-0.5)-0.19));",
" base=mix(base,vec3(0.62,0.66,0.70),rail);",
" specK=rail*0.8;",
"}else if(cls<15.5){", /* sand / shore */
" base*=0.86+0.28*fbm(wp*16.0);",
" float wet=smoothstep(0.5,0.9,fbm(wp*2.6+5.0));",
" base*=1.0-0.25*wet;",
"}else if(cls<16.5){", /* shadow blob */
" gl_FragColor=vec4(0.02,0.03,0.05,aux);return;",
"}",
"vec3 amb=mix(uAmbGnd,uAmbSky,0.5+0.5*n.z);",
"float diff=max(0.0,dot(n,uSunDir));",
"vec3 col=base*(amb+uSunCol*diff);",
"vec3 view=normalize(uCam-vW);",
"if(specK>0.01){",
" vec3 hv=normalize(view+uSunDir);",
" float sp=pow(max(0.0,dot(n,hv)),",
"   mix(90.0,14.0,rough))*specK;",
" col+=uSunCol*sp*(0.35+0.65*(1.0-uNight));}",
"for(int i=0;i<3;i++){",
" vec3 lp=uPtPos[i]-vW;float ld=length(lp);",
" float att=1.0/(1.0+ld*ld*0.014);",
" float nd=max(0.0,dot(n,lp/max(ld,0.001)));",
" col+=base*uPtCol[i]*att*(0.25+0.75*nd);}",
"{vec3 lp=uSpotPos-vW;float ld=length(lp);",
" vec3 ldir=lp/max(ld,0.001);",
" float cone=smoothstep(0.86,0.985,",
"   dot(-ldir,normalize(uSpotDir)));",
" float nd=max(0.0,dot(n,ldir));",
" float att=cone/(1.0+ld*ld*0.012);",
" col+=base*uSpotCol*att*pow(nd,1.35);}",
"col+=base*emit;",
"float fd=length(uCam-vW);",
"float fog=1.0-exp(-uFogDen*uFogDen*fd*fd);",
"col=mix(col,uFogCol,clamp(fog,0.0,1.0));",
"gl_FragColor=vec4(col,1.0);}"].join("\n");
var GL3_SVS=[
"attribute vec3 aPos;attribute vec4 aCol;",
"attribute vec3 aMisc;", /* size, rot, variant */
"uniform mat4 uMat;uniform vec3 uRight;uniform vec3 uUp;",
"varying vec4 vC;varying vec2 vUv;varying float vVar;",
"void main(){float c=cos(aMisc.y),s=sin(aMisc.y);",
"vec2 corner=vec2(aMisc.x,-aMisc.x);", /* placeholder */
"vC=aCol;vVar=aMisc.z;",
"gl_Position=uMat*vec4(aPos,1.0);}"].join("\n");
/* smoke billboards use instanced-by-vertex corners:
   aMisc = (size, rot, variant), aCorner in aCol.a path
   is avoided by encoding corner in aPos offset sign via
   aMisc2 attribute below. */
GL3_SVS=[
"attribute vec3 aPos;attribute vec4 aCol;",
"attribute vec3 aMisc;attribute vec2 aCorner;",
"uniform mat4 uMat;uniform vec3 uRight;uniform vec3 uUp;",
"varying vec4 vC;varying vec2 vUv;varying float vVar;",
"void main(){float c=cos(aMisc.y),s=sin(aMisc.y);",
"vec2 rc=vec2(aCorner.x*c-aCorner.y*s,",
"             aCorner.x*s+aCorner.y*c);",
"vec3 p=aPos+(uRight*rc.x+uUp*rc.y)*aMisc.x;",
"vC=aCol;vVar=aMisc.z;vUv=aCorner*0.5+0.5;",
"gl_Position=uMat*vec4(p,1.0);}"].join("\n");
var GL3_SFS=[
"#ifdef GL_FRAGMENT_PRECISION_HIGH",
"precision highp float;",
"#else",
"precision mediump float;",
"#endif",
"varying vec4 vC;varying vec2 vUv;varying float vVar;",
"uniform sampler2D uTex;",
"void main(){vec2 uv=vUv;",
"uv.x=(uv.x+mod(vVar,2.0))*0.5;",
"uv.y=(uv.y+floor(vVar/2.0))*0.5;",
"vec4 t=texture2D(uTex,uv);",
"gl_FragColor=vec4(vC.rgb*t.rgb*1.55,vC.a*t.a);}"].join("\n");
function gl3Init(){
 if(gl3.ready)return true;
 if(gl3.failed)return false;
 try{
  var cv=document.createElement("canvas");
  cv.id="scGL";cv.setAttribute("aria-hidden","true");
  cv.style.zIndex="0";
  stage.insertBefore(cv,canvas);
  canvas.style.zIndex="1";
  var gl=cv.getContext("webgl",{alpha:false,antialias:true,
   depth:true,stencil:false,powerPreference:"low-power"})||
   cv.getContext("experimental-webgl");
  if(!gl)throw new Error("no webgl");
  gl.getExtension("OES_standard_derivatives");
  function prog(vs,fs){
   var p=gl.createProgram();
   gl.attachShader(p,gl3Shader(gl,gl.VERTEX_SHADER,vs));
   gl.attachShader(p,gl3Shader(gl,gl.FRAGMENT_SHADER,fs));
   gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))
    throw new Error("link "+gl.getProgramInfoLog(p));
   var o={p:p,u:{},a:{}};
   var nu=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
   for(var i=0;i<nu;i++){var inf=gl.getActiveUniform(p,i);
    o.u[inf.name]=gl.getUniformLocation(p,inf.name);}
   var na=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);
   for(var j=0;j<na;j++){var ia=gl.getActiveAttrib(p,j);
    o.a[ia.name]=gl.getAttribLocation(p,ia.name);}
   return o;
  }
  gl3.canvas=cv;gl3.gl=gl;
  gl3.prog=prog(GL3_VS,GL3_FS);
  gl3.smokeProg=prog(GL3_SVS,GL3_SFS);
  gl3.staticBuf=gl.createBuffer();
  gl3.dynBuf=gl.createBuffer();
  gl3.smokeBuf=gl.createBuffer();
  gl3.ready=true;
  gl3LoadHouses();
  return true;
 }catch(e){
  gl3.failed=true;
  if(window.console)console.warn("city3d off",e);
  return false;
 }
}
function gl3LoadHouses(){
 if(gl3.houses||gl3.housesLoading)return;
 if(window.__HV_HOUSES){gl3DecodeHouses();return;}
 gl3.housesLoading=true;
 var s=document.createElement("script");
 s.src="city-houses.js?v=663";
 s.onload=function(){gl3.housesLoading=false;
  gl3DecodeHouses();};
 s.onerror=function(){gl3.housesLoading=false;};
 document.head.appendChild(s);
}
function gl3DecodeHouses(){
 var H=window.__HV_HOUSES;
 if(!H)return;
 var bin=atob(H.data),bytes=new Uint8Array(bin.length);
 for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
 var byRole={};
 H.meta.forEach(function(m){
  var o=m.off,nv=m.nv,ni=m.ni;
  var pos=new Int16Array(bytes.buffer,o,nv*3);o+=nv*6;
  var col=new Uint8Array(bytes.buffer,o,nv*3);o+=nv*3;
  var cls=new Uint8Array(bytes.buffer,o,nv);o+=nv;
  var idx=new Uint16Array(bytes.buffer,o,ni);
  var model={meta:m,pos:pos,col:col,cls:cls,idx:idx};
  (byRole[m.role]=byRole[m.role]||[]).push(model);
 });
 gl3.houses=byRole;
 gl3.dirty=true;
}
/* ---- geometry builder ---- */
function gl3Builder(){
 return {a:[],n:0,
  v:function(x,y,z,c,cls,aux,lu,lv){
   this.a.push(x,y,z,c[0],c[1],c[2],cls,aux,lu,lv);
   this.n++;},
  tri:function(p,q,r,c,cls,aux,locals){
   var L=locals||[[p[0],p[1]],[q[0],q[1]],[r[0],r[1]]];
   var A=Array.isArray(aux)?aux:[aux,aux,aux];
   this.v(p[0],p[1],p[2],c,cls,A[0],L[0][0],L[0][1]);
   this.v(q[0],q[1],q[2],c,cls,A[1],L[1][0],L[1][1]);
   this.v(r[0],r[1],r[2],c,cls,A[2],L[2][0],L[2][1]);},
  quad:function(p,q,r,s,c,cls,aux,locals){
   var L=locals||[[p[0],p[1]],[q[0],q[1]],[r[0],r[1]],[s[0],s[1]]];
   this.tri(p,q,r,c,cls,aux,[L[0],L[1],L[2]]);
   this.tri(p,r,s,c,cls,aux,[L[0],L[2],L[3]]);},
  /* axis-aligned-in-local-frame box: centre cx,cy, base bz,
     width w (along a), depth d (along b), height h.
     a,b are unit ground vectors. wall/roof colours,
     wallCls aux for windows, seed for window hash. */
  box:function(cx,cy,bz,w,d,h,a,b,wall,roof,aux,seed,
               wallCls,roofCls){
   var hw=w/2,hd=d/2;
   function P(sx,sy,z){
    return [cx+a[0]*sx+b[0]*sy,cy+a[1]*sx+b[1]*sy,bz+z];}
   var c=[P(-hw,-hd,0),P(hw,-hd,0),P(hw,hd,0),P(-hw,hd,0)];
   var t=[P(-hw,-hd,h),P(hw,-hd,h),P(hw,hd,h),P(-hw,hd,h)];
   var wc=wallCls==null?0:wallCls,rc=roofCls==null?1:roofCls;
   var faces=[[0,1],[1,2],[2,3],[3,0]];
   for(var i=0;i<4;i++){
    var f=faces[i],len=(i%2===0?w:d);
    this.quad(c[f[0]],c[f[1]],t[f[1]],t[f[0]],wall,wc,
     aux,[[0,0],[len,0],[len,h],[0,h]]);
   }
   this.quad(t[0],t[3],t[2],t[1],roof,rc,seed||0,
    [[0,0],[0,d],[w,d],[w,0]]);
  },
  model:function(model,cx,cy,bz,scale,scaleY,a,b,tint,
                 clipLo,clipHi,xform){
   var m=model.meta,pos=model.pos,col=model.col,
       cls=model.cls,idx=model.idx;
   var self=this;
   function vert(vi){
    var mx=pos[vi*3]/28000,my=pos[vi*3+1]/28000,
        mz=pos[vi*3+2]/28000;
    var x=cx+(a[0]*mx-b[0]*mz)*scale;
    var y=cy+(a[1]*mx-b[1]*mz)*scale;
    var z=bz+my*scaleY;
    if(xform){var q=xform(x,y,z);x=q[0];y=q[1];z=q[2];}
    var c=[col[vi*3]/255,col[vi*3+1]/255,col[vi*3+2]/255];
    if(tint){
     var lum=0.35*c[0]+0.45*c[1]+0.2*c[2];
     if(lum>0.42&&cls[vi]!==6){
      c=[c[0]*tint[0]*1.6,c[1]*tint[1]*1.6,
         c[2]*tint[2]*1.6];
     }
    }
    return [x,y,z,c,cls[vi],mx*scale,my*scaleY];
   }
   for(var i=0;i<idx.length;i+=3){
    var v0=vert(idx[i]),v1=vert(idx[i+1]),v2=vert(idx[i+2]);
    if(clipLo!=null){
     var cy2=(v0[2]+v1[2]+v2[2])/3;
     if(cy2<clipLo||cy2>clipHi)continue;
    }
    self.v(v0[0],v0[1],v0[2],v0[3],v0[4],0,v0[5],v0[6]);
    self.v(v1[0],v1[1],v1[2],v1[3],v1[4],0,v1[5],v1[6]);
    self.v(v2[0],v2[1],v2[2],v2[3],v2[4],0,v2[5],v2[6]);
   }
  }
 };
}
/* ---- camera: derived from the existing cam state so
   pan / pinch / twist / buttons keep working ---- */
function gl3InverseOld(sx,sy){
 var rx,ry;
 if(viewMode==="top"){
  rx=(sx-cam.ox)/TW();ry=(sy-cam.oy)/TH();
 }else{
  var a=(sx-cam.ox)/(TW()/2),b=(sy-cam.oy)/(TH()/2);
  rx=(a+b)/2;ry=(b-a)/2;
 }
 if(cam.rot){
  var dx=rx-MAP_CX,dy=ry-MAP_CY;
  var c=Math.cos(-cam.rot),s=Math.sin(-cam.rot);
  rx=MAP_CX+dx*c-dy*s;ry=MAP_CY+dx*s+dy*c;
 }
 return [rx,ry];
}
function gl3MatMul(a,b){
 var o=new Float32Array(16);
 for(var c=0;c<4;c++)for(var r=0;r<4;r++){
  var s=0;
  for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];
  o[c*4+r]=s;
 }
 return o;
}
/* v6.63 (Shoma 2026-12-16 00:07): camera was bugged --
   gestures moved the old 2D iso offset and the 3D
   camera re-derived its target from it every frame,
   so pinch anchors jumped, twist double-rotated and
   panning died at the clamp. The 3D camera now owns
   its state (target / distance / azimuth); gestures
   drive it directly and the old cam fields are synced
   from it for LOD, labels and picking. */
function gl3BaseAz(){return viewMode==="top"?0:Math.PI/4;}
function gl3EnsureCam(w,h){
 if(gl3.camInit&&gl3.camView===viewMode)return;
 var ctr=gl3InverseOld(w/2,h/2);
 gl3.tx=Math.max(-14,Math.min(W+14,ctr[0]));
 gl3.ty=Math.max(-12,Math.min(H+16,ctr[1]));
 gl3.az=gl3BaseAz()-cam.rot;
 var focal=(h/2)/Math.tan(0.34);
 var pxPerTile=viewMode==="top"?TW():46*cam.zoom;
 gl3.dist=Math.max(6,Math.min(190,focal/
  Math.max(2,pxPerTile)));
 gl3.camInit=true;gl3.camView=viewMode;
}
function gl3SyncOldCam(w,h){
 cam.rot=gl3BaseAz()-gl3.az;
 while(cam.rot>Math.PI)cam.rot-=Math.PI*2;
 while(cam.rot<=-Math.PI)cam.rot+=Math.PI*2;
 var focal=(h/2)/Math.tan(0.34);
 var pxPerTile=focal/Math.max(6,gl3.dist);
 cam.zoom=viewMode==="top"?pxPerTile/56:pxPerTile/46;
 cam.zoom=Math.max(0.10,Math.min(2.4,cam.zoom));
 /* ox/oy such that inverseOld(centre) == target */
 var rx=gl3.tx,ry=gl3.ty;
 if(cam.rot){
  var dx=rx-MAP_CX,dy=ry-MAP_CY;
  var c=Math.cos(cam.rot),s=Math.sin(cam.rot);
  rx=MAP_CX+dx*c-dy*s;ry=MAP_CY+dx*s+dy*c;
 }
 if(viewMode==="top"){
  cam.ox=w/2-rx*TW();cam.oy=h/2-ry*TH();
 }else{
  cam.ox=w/2-(rx-ry)*(TW()/2);
  cam.oy=h/2-(rx+ry)*(TH()/2);
 }
}
function gl3PanBy(dxPx,dyPx){
 var h=canvas.clientHeight||600;
 var focal=(h/2)/Math.tan(0.34);
 var scale=focal/Math.max(6,gl3.dist); /* px per tile */
 var right=[Math.cos(gl3.az),-Math.sin(gl3.az)];
 var away=[-Math.sin(gl3.az),-Math.cos(gl3.az)];
 gl3.tx+=(-right[0]*dxPx-away[0]*dyPx)/scale;
 gl3.ty+=(-right[1]*dxPx-away[1]*dyPx)/scale;
 gl3.tx=Math.max(-20,Math.min(W+20,gl3.tx));
 gl3.ty=Math.max(-18,Math.min(H+22,gl3.ty));
}
function gl3Camera(w,h){
 gl3EnsureCam(w,h);
 gl3SyncOldCam(w,h);
 var tx=gl3.tx,ty=gl3.ty;
 var tz=elevAt(Math.max(0,Math.min(W-1,tx)),
               Math.max(0,Math.min(H-1,ty)))*ZS3;
 gl3.target=[tx,ty,tz];
 gl3.el=viewMode==="top"?1.06:0.63;
 var fov=0.68;
 var dist=gl3.dist;
 var ce=Math.cos(gl3.el),se=Math.sin(gl3.el);
 var eye=[tx+Math.sin(gl3.az)*ce*dist,
          ty+Math.cos(gl3.az)*ce*dist,
          tz+se*dist];
 gl3.eye=eye;
 /* lookAt */
 var fwd=[tx-eye[0],ty-eye[1],tz-eye[2]];
 var fl=Math.hypot(fwd[0],fwd[1],fwd[2]);
 fwd=[fwd[0]/fl,fwd[1]/fl,fwd[2]/fl];
 var right=[fwd[1],-fwd[0],0];
 var rl=Math.hypot(right[0],right[1])||1;
 right=[right[0]/rl,right[1]/rl,0];
 var up=[right[1]*fwd[2]-right[2]*fwd[1],
         right[2]*fwd[0]-right[0]*fwd[2],
         right[0]*fwd[1]-right[1]*fwd[0]];
 gl3.right=right;gl3.up=up;gl3.fwd=fwd;
 var view=new Float32Array([
  right[0],up[0],-fwd[0],0,
  right[1],up[1],-fwd[1],0,
  right[2],up[2],-fwd[2],0,
  -(right[0]*eye[0]+right[1]*eye[1]+right[2]*eye[2]),
  -(up[0]*eye[0]+up[1]*eye[1]+up[2]*eye[2]),
  (fwd[0]*eye[0]+fwd[1]*eye[1]+fwd[2]*eye[2]),1]);
 var aspect=w/Math.max(1,h);
 var near=Math.max(0.4,dist/60),far=dist+420;
 var t=1/Math.tan(fov/2);
 var persp=new Float32Array([
  t/aspect,0,0,0, 0,t,0,0,
  0,0,(far+near)/(near-far),-1,
  0,0,2*far*near/(near-far),0]);
 gl3.mat=gl3MatMul(persp,view);
 gl3.viewW=w;gl3.viewH=h;
}
function gl3Project(x,y,zUnits){
 var wz=zUnits*ZS3,m=gl3.mat;
 if(!m)return [-9999,-9999];
 var cx=m[0]*x+m[4]*y+m[8]*wz+m[12];
 var cy=m[1]*x+m[5]*y+m[9]*wz+m[13];
 var cw=m[3]*x+m[7]*y+m[11]*wz+m[15];
 if(cw<=0.05)return [-9999,-9999];
 return [(cx/cw*0.5+0.5)*gl3.viewW,
         (0.5-cy/cw*0.5)*gl3.viewH];
}
/* ---- static town geometry ---- */
var GL3_WALLS=["#e8e0d0","#ddd3c0","#e3d8c8","#d8cfc2",
 "#e9e4da","#d5c9b4","#e0d6c4","#cfc4ae"];
var GL3_ROOFS=["#6b6259","#7a5a48","#5d6066","#8a6a52",
 "#4f545c","#75665a"];
function gl3Hash(n){var x=Math.sin(n*127.1+311.7)*43758.5453;
 return x-Math.floor(x);}
function gl3Pick(arr,seed){
 return arr[Math.floor(gl3Hash(seed)*arr.length)%arr.length];
}
function gl3GroundColor(a,x,y){
 var sc=gzScorchStrength(x,y);
 var c;
 switch(a.t){
  case "road":c=gl3Hex("#4c4f55");break;
  case "plaza":c=gl3Hex("#7d7a72");break;
  case "track":c=gl3Hex("#5d564c");break;
  case "park":c=gl3Hex("#6f9a52");break;
  case "shore":c=gl3Hex("#c9b98f");break;
  case "water":c=gl3Hex("#2e6b96");break;
  case "levee":c=gl3Hex("#7d9a5c");break;
  case "slope":c=gl3Hex("#7a9c58");break;
  case "pier":c=gl3Hex("#8a8578");break;
  default:c=gl3Hex((x+y)%2?"#69914c":"#5f8747");
 }
 if(a.b)c=[c[0]*0.82+0.10,c[1]*0.82+0.09,c[2]*0.82+0.08];
 if(sc>0.03){
  var k=Math.min(1,sc*1.15);
  c=[c[0]*(1-k)+0.07*k,c[1]*(1-k)+0.055*k,
     c[2]*(1-k)+0.045*k];
 }
 return c;
}
function gl3RoadAux(x,y){
 var e=tile(x+1,y),w2=tile(x-1,y),n=tile(x,y-1),s=tile(x,y+1);
 function isR(t){return t&&(t.t==="road"||t.t==="plaza");}
 var ew=(isR(e)?1:0)+(isR(w2)?1:0);
 var ns=(isR(n)?1:0)+(isR(s)?1:0);
 if(ew>ns)return 1;
 if(ns>ew)return 2;
 return ew?1:2;
}
function gl3BuildStatic(){
 var B=gl3Builder();
 var zoom=cam.zoom;
 var detailed=zoom>=0.30&&gl3.houses;
 var detailR=zoom>=0.85?15:zoom>=0.55?12:9;
 var buildR=zoom>=0.30?42:1e9; /* staged detail */
 var tx=gl3.target[0],ty=gl3.target[1];
 var detailBudget=200;
 /* far apron: land north, bay south, so the map edge
    never shows void */
 B.quad([-90,-70,-0.06],[W+90,-70,-0.06],
        [W+90,64,-0.06],[-90,64,-0.06],
        gl3Hex("#5c7a48"),2,0);
 B.quad([-90,58,-6*ZS3],[W+90,58,-6*ZS3],
        [W+90,H+110,-6*ZS3],[-90,H+110,-6*ZS3],
        gl3Hex("#14456f"),11,26);
 /* terrain + ground tiles */
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  if(Math.abs(x-tx)>buildR+6||Math.abs(y-ty)>buildR+6)
   continue;
  var a=tile(x,y);
  if(a.t==="sea"){
   var d=y-coastY(x)+0.5;
   B.quad([x,y,-6*ZS3],[x+1,y,-6*ZS3],
          [x+1,y+1,-6*ZS3],[x,y+1,-6*ZS3],
          gl3Hex("#14456f"),11,Math.max(0.2,d));
   continue;
  }
  var e00=elevAt(x,y)*ZS3,e10=elevAt(x+1,y)*ZS3,
      e11=elevAt(x+1,y+1)*ZS3,e01=elevAt(x,y+1)*ZS3;
  var cls=2,aux=0;
  if(a.t==="road"){cls=3;aux=gl3RoadAux(x,y);}
  else if(a.t==="plaza"){cls=3;aux=3;}
  else if(a.t==="track"){cls=14;aux=0;}
  else if(a.t==="water"){cls=11;aux=9;}
  else if(a.t==="shore"){cls=15;}
  else if(a.t==="pier"||a.t==="levee"){cls=4;}
  var col=gl3GroundColor(a,x,y);
  var locals=a.t==="track"?
    [[x,y+0.5],[x+1,y+0.5],[x+1,y+1.5],[x,y+1.5]]:
    [[x,y],[x+1,y],[x+1,y+1],[x,y+1]];
  B.quad([x,y,e00],[x+1,y,e10],[x+1,y+1,e11],[x,y+1,e01],
         col,cls,aux,locals);
  /* rubble mound where a building was flattened */
  var rub=gzRubbleStrength(x,y);
  if(rub>0.4&&!a.b){
   var bz=elevAt(x+0.5,y+0.5)*ZS3;
   for(var ri=0;ri<5;ri++){
    var rh=gl3Hash(x*31+y*57+ri*13);
    var ra=rh*3.14;
    B.box(x+0.5+(gl3Hash(ri+x)-0.5)*0.5,
          y+0.5+(gl3Hash(ri+y)-0.5)*0.5,bz,
          0.34+rh*0.3,0.26,0.05+rh*0.09*rub,
          [Math.cos(ra),Math.sin(ra)],
          [-Math.sin(ra),Math.cos(ra)],
          gl3Hex(gl3Pick(["#7d7a72","#655c4e","#94876f",
           "#57504a"],x+y+ri)),
          gl3Hex("#6a6255"),0,ri,8,8);
   }
  }
 }
 /* buildings + trees + lamps */
 for(var y2=0;y2<H;y2++)for(var x2=0;x2<W;x2++){
  var a2=tile(x2,y2);
  var cx=x2+0.5,cy=y2+0.5;
  var distT=Math.hypot(cx-tx,cy-ty);
  if(distT>buildR)continue;
  var bz2=elevAt(cx,cy)*ZS3;
  if(a2.b&&!gzHit[x2+","+y2]){
   gl3Building(B,x2,y2,a2,cx,cy,bz2,
     detailed&&distT<detailR&&detailBudget>0);
   if(detailed&&distT<detailR)detailBudget--;
  }else if(a2.tree&&(a2.t==="grass"||a2.t==="park")){
   gl3Tree(B,x2,y2,a2,cx,cy,bz2,
     detailed&&distT<detailR);
  }
  if(a2.t==="road"&&(x2*7+y2*13)%9===0&&zoom>=0.3&&
     distT<34){
   var pole=gl3Hex("#3a3f45");
   B.box(cx+0.38,cy+0.38,bz2,0.045,0.045,0.34,
     [1,0],[0,1],pole,pole,0,0,9,9);
   B.box(cx+0.38,cy+0.38,bz2+0.34,0.13,0.13,0.05,
     [1,0],[0,1],gl3Hex("#ffd9a0"),gl3Hex("#ffd9a0"),
     0,0,13,13);
  }
 }
 gl3CoastDetail(B);
 /* station rotary island */
 (function(){
  var bz=elevAt(28.3,28)*ZS3;
  var seg=18;
  for(var i=0;i<seg;i++){
   var a0=i/seg*6.283,a1=(i+1)/seg*6.283;
   B.quad([28.3+Math.cos(a0)*0.95,28+Math.sin(a0)*1.15,bz+0.03],
          [28.3+Math.cos(a1)*0.95,28+Math.sin(a1)*1.15,bz+0.03],
          [28.3,28,bz+0.05],[28.3,28,bz+0.05],
          gl3Hex("#6f9a52"),2,0);
  }
 })();
 var gl=gl3.gl;
 gl.bindBuffer(gl.ARRAY_BUFFER,gl3.staticBuf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(B.a),
  gl.STATIC_DRAW);
 gl3.staticN=B.n;
 gl3.dirty=false;
 gl3.lastBuild=performance.now();
}
/* v6.63 (Shoma 2026-12-16 00:11): the Tokyo Bay coast
   in detail -- sandy beaches where the shore is a
   beach, concrete seawall with promenade, railing and
   tetrapods where it is reclaimed land, working piers
   with cranes, containers, bollards and moored boats
   at the port, and a breakwater with beacons offshore.
   Render-side, so saved towns get it too. */
function gl3CoastDetail(B){
 var sand=gl3Hex("#d9c49a"),wetSand=gl3Hex("#b39b72"),
     foam=gl3Hex("#eef4f2"),conc=gl3Hex("#9aa0a2"),
     concD=gl3Hex("#767c7e"),rock=gl3Hex("#6d6a63"),
     deck=gl3Hex("#8a8d90"),dark=gl3Hex("#2e3236");
 function beachAt(x){
  return (x>=16&&x<=34)||(x>=56&&x<=74)||(x>=118&&x<=130);
 }
 for(var x=0;x<W;x++){
  var cy=coastY(x),cy1=coastY(Math.min(W-1,x+1));
  var topZ=elevAt(x+0.5,cy-1.5)*ZS3;
  if(beachAt(x)){
   /* dry sand sloping down to wet sand and foam */
   B.quad([x,cy-1.7,topZ+0.02],[x+1,cy1-1.7,topZ+0.02],
    [x+1,cy1-0.15,0.05],[x,cy-0.15,0.05],sand,15,0);
   B.quad([x,cy-0.15,0.05],[x+1,cy1-0.15,0.05],
    [x+1,cy1+0.55,-4.5*ZS3],[x,cy+0.55,-4.5*ZS3],
    wetSand,15,0);
   B.quad([x,cy+0.42,-3.4*ZS3],[x+1,cy1+0.42,-3.4*ZS3],
    [x+1,cy1+0.72,-4.8*ZS3],[x,cy+0.72,-4.8*ZS3],
    foam,15,0);
   if(x%7===3){ /* parasol + towel dots on the sand */
    var px=x+0.5,py=cy-1.05;
    B.box(px,py,0.10,0.035,0.035,0.22,[1,0],[0,1],
     dark,dark,0,0,9,9);
    B.box(px,py,0.30,0.42,0.42,0.035,[1,0],[0,1],
     gl3Hex(gl3Pick(["#c85a4a","#4a7ac8","#e0b84a",
      "#5aa86a"],x)),gl3Hex("#f2ead8"),0,0,2,2);
   }
  }else{
   /* seawall: promenade cap, vertical face to water */
   B.quad([x,cy-1.15,topZ+0.03],[x+1,cy1-1.15,topZ+0.03],
    [x+1,cy1-0.05,topZ+0.03],[x,cy-0.05,topZ+0.03],
    conc,4,0);
   B.quad([x,cy-0.05,topZ+0.03],[x+1,cy1-0.05,topZ+0.03],
    [x+1,cy1+0.12,-6*ZS3],[x,cy+0.12,-6*ZS3],concD,4,0);
   /* railing posts + top rail */
   if(x%2===0)B.box(x+0.5,cy-0.18,topZ+0.03,0.035,0.035,
    0.16,[1,0],[0,1],dark,dark,0,0,9,9);
   B.box(x+0.5,(cy+cy1)/2-0.18,topZ+0.17,1.02,0.03,0.025,
    [1,(cy1-cy)],[-(cy1-cy),1],dark,dark,0,0,9,9);
   /* tetrapods at the waterline in stretches */
   if(x%3!==0&&(x<52||x>80)){
    var tx=x+0.5,ty=cy+0.38;
    B.box(tx,ty,-5*ZS3,0.34,0.13,0.13,[1,0],[0,1],
     rock,rock,0,0,8,8);
    B.box(tx,ty,-5*ZS3,0.13,0.34,0.13,[1,0],[0,1],
     rock,rock,0,0,8,8);
    B.box(tx,ty,-5*ZS3,0.13,0.13,0.30,[1,0],[0,1],
     rock,rock,0,0,8,8);
   }
   if(x%11===5){ /* bollard + lamp on the promenade */
    B.box(x+0.5,cy-0.55,topZ+0.03,0.09,0.09,0.14,
     [1,0],[0,1],dark,dark,0,0,9,9);
    B.box(x+0.2,cy-0.95,topZ+0.03,0.04,0.04,0.42,
     [1,0],[0,1],dark,dark,0,0,9,9);
    B.box(x+0.2,cy-0.95,topZ+0.45,0.12,0.12,0.05,
     [1,0],[0,1],gl3Hex("#ffd9a0"),gl3Hex("#ffd9a0"),
     0,0,13,13);
   }
  }
 }
 /* working piers: deck on piles, crane, containers,
    tire fenders, moored work boats */
 [44,92,100,108,116,126].forEach(function(px,pi){
  var cy=coastY(px),deckZ=0.10;
  B.box(px+0.5,cy+1.6,deckZ-0.07,1.7,5.4,0.09,
   [1,0],[0,1],deck,deck,0,0,4,4);
  for(var py=cy-0.6;py<cy+4.2;py+=1.1){
   B.box(px-0.25,py,-6*ZS3,0.13,0.13,deckZ+6*ZS3,
    [1,0],[0,1],concD,concD,0,0,4,4);
   B.box(px+1.25,py,-6*ZS3,0.13,0.13,deckZ+6*ZS3,
    [1,0],[0,1],concD,concD,0,0,4,4);
   B.box(px+1.38,py+0.4,deckZ-0.16,0.07,0.20,0.20,
    [1,0],[0,1],dark,dark,0,0,9,9); /* tire fender */
  }
  /* containers stacked on the quay behind */
  var cols=["#b8543e","#3e6ab8","#3e8a5a","#c8a23c",
            "#7a5aa8","#b8b0a4"];
  for(var ci=0;ci<5;ci++){
   var cx2=px-1.6+(ci%3)*1.15,cyy=cy-2.3+
    Math.floor(ci/3)*0.62;
   B.box(cx2,cyy,0.06,1.05,0.52,0.30,[1,0],[0,1],
    gl3Hex(cols[(pi+ci)%6]),gl3Hex(cols[(pi+ci+2)%6]),
    0,0,9,1);
   if(ci%2===0)B.box(cx2,cyy,0.36,1.05,0.52,0.30,
    [1,0],[0,1],gl3Hex(cols[(pi+ci+3)%6]),
    gl3Hex(cols[(pi+ci+1)%6]),0,0,9,1);
  }
  /* gantry crane */
  var kx=px+0.5,ky=cy+0.4;
  [[-0.7,-0.5],[0.7,-0.5],[-0.7,0.5],[0.7,0.5]]
  .forEach(function(o){
   B.box(kx+o[0],ky+o[1],deckZ,0.09,0.09,1.15,
    [1,0],[0,1],gl3Hex("#c86432"),gl3Hex("#c86432"),
    0,0,9,9);});
  B.box(kx,ky,deckZ+1.15,1.7,0.14,0.14,[1,0],[0,1],
   gl3Hex("#c86432"),gl3Hex("#c86432"),0,0,9,9);
  B.box(kx,ky+1.15,deckZ+1.22,0.12,2.6,0.12,[1,0],[0,1],
   gl3Hex("#c86432"),gl3Hex("#c86432"),0,0,9,9);
  B.box(kx,ky+2.2,deckZ+0.55,0.03,0.03,0.68,[1,0],[0,1],
   dark,dark,0,0,9,9);
  /* moored work boat alongside */
  var bx=px+2.3,by=cy+2.6;
  B.box(bx,by,-4.6*ZS3,0.55,1.9,0.22,[1,0],[0,1],
   gl3Hex("#38506a"),gl3Hex("#d8d2c4"),0,0,9,2);
  B.box(bx,by-0.35,-4.6*ZS3+0.22,0.42,0.55,0.30,
   [1,0],[0,1],gl3Hex("#e8e2d2"),gl3Hex("#8a4a3a"),
   0,0,6,1);
  B.box(bx,by+0.55,-4.6*ZS3+0.22,0.05,0.05,0.55,
   [1,0],[0,1],dark,dark,0,0,9,9);
 });
 /* offshore breakwater with beacons */
 for(var bx2=8;bx2<W-6;bx2+=2){
  var by2=coastY(bx2)+9+Math.sin(bx2/17)*1.6;
  if(by2>H-3)continue;
  B.box(bx2+0.5,by2,-5.5*ZS3,2.05,0.55,0.20,
   [1,0],[0,1],rock,rock,0,0,8,8);
  if(bx2%26===8){
   B.box(bx2+0.5,by2,0.02,0.09,0.09,0.55,[1,0],[0,1],
    gl3Hex("#e8e2d2"),gl3Hex("#e8e2d2"),0,0,9,9);
   var bc=bx2%52===8?"#ff5a4a":"#4aff8a";
   B.box(bx2+0.5,by2,0.57,0.16,0.16,0.12,[1,0],[0,1],
    gl3Hex(bc),gl3Hex(bc),0,0,13,13);
  }
 }
}
function gl3Building(B,x,y,a,cx,cy,bz,useModel){
 var b=a.b;
 var h=gzBuildingHeight(a)*ZS3;
 if(h<0.05)h=0.05;
 var rot=(b.rot!=null?b.rot:districtRot(x,y))*Math.PI/180;
 var ax=[Math.cos(rot),Math.sin(rot)];
 var bx=[-Math.sin(rot),Math.cos(rot)];
 var sc=gzScorchStrength(x,y);
 var seed=(b.seed%100000)+x*131+y*197;
 /* contact shadow, offset away from the sun */
 var env=cityEnv();
 var shA=0.30*env.daylight*(1-env.cloud*0.6);
 if(shA>0.02){
  var sox=-env.sunEast*0.22,soy=env.sunNorth*0.22;
  B.quad([cx-0.52+sox,cy-0.52+soy,bz+0.012],
         [cx+0.52+sox,cy-0.52+soy,bz+0.012],
         [cx+0.52+sox,cy+0.52+soy,bz+0.012],
         [cx-0.52+sox,cy+0.52+soy,bz+0.012],
         [0,0,0],16,shA);
 }
 var role=null;
 if(b.special==="danchi")role=null;
 else if(b.special==="station"||b.special==="temple"||
         b.special==="kirin")role=null;
 else if(b.kind==="R")
  role=b.level<=1?"house":b.level===2?"house2":
       b.level===3?"apt":"tower";
 else if(b.kind==="C")
  role=b.level<=2?"shop":b.level===3?"apt":"tower";
 else role="shed";
 if(useModel&&role&&gl3.houses&&gl3.houses[role]){
  var models=gl3.houses[role];
  var model=models[Math.floor(gl3Hash(seed)*models.length)%
                  models.length];
  var scale=0.97;
  var scaleY=h/Math.max(0.1,model.meta.h);
  scaleY=Math.max(scale*0.5,Math.min(scale*2.1,scaleY));
  B.model(model,cx,cy,bz,scale,scaleY,ax,bx,null);
  return;
 }
 /* textured box building */
 var w=0.88,d=0.88;
 if(b.special==="danchi"){w=1.45;d=0.58;}
 else if(b.special==="station"){w=1.35;d=0.85;}
 else if(b.special==="kirin"){w=1.3;d=0.95;}
 else if(b.kind==="I"){w=0.96;d=0.92;}
 var wallHex=b.kind==="I"?
   gl3Pick(["#b9b4a8","#a8b0b4","#c2b8a4"],seed):
   b.kind==="C"?
   gl3Pick(["#e6ddcb","#dccdb4","#e9e2d4","#d8c9ae"],seed):
   gl3Pick(GL3_WALLS,seed);
 var roofHex=b.special==="temple"?"#4a4238":
   gl3Pick(GL3_ROOFS,seed+7);
 var wall=gl3Hex(wallHex),roof=gl3Hex(roofHex);
 if(sc>0.03){
  var k=Math.min(1,sc*1.1);
  wall=[wall[0]*(1-k)+0.08*k,wall[1]*(1-k)+0.07*k,
        wall[2]*(1-k)+0.06*k];
  roof=[roof[0]*(1-k)+0.06*k,roof[1]*(1-k)+0.05*k,
        roof[2]*(1-k)+0.05*k];
 }
 var winAux=b.kind==="I"?0:(seed%89)+1;
 if(b.special==="temple"){
  B.box(cx,cy,bz,w,d,h*0.62,ax,bx,wall,roof,0,seed);
  /* gable roof prism */
  var hw=w/2+0.08,hd=d/2+0.08,rz=bz+h*0.62,rh=h*0.42;
  function RP(sx,sy,z){
   return [cx+ax[0]*sx+bx[0]*sy,cy+ax[1]*sx+bx[1]*sy,z];}
  B.quad(RP(-hw,-hd,rz),RP(hw,-hd,rz),RP(hw,0,rz+rh),
         RP(-hw,0,rz+rh),roof,1,0,
         [[0,0],[w,0],[w,0.4],[0,0.4]]);
  B.quad(RP(hw,hd,rz),RP(-hw,hd,rz),RP(-hw,0,rz+rh),
         RP(hw,0,rz+rh),roof,1,0,
         [[0,0],[w,0],[w,0.4],[0,0.4]]);
  B.tri(RP(-hw,-hd,rz),RP(-hw,0,rz+rh),RP(-hw,hd,rz),
        wall,0,0,[[0,0],[0.4,0.4],[0.8,0]]);
  B.tri(RP(hw,hd,rz),RP(hw,0,rz+rh),RP(hw,-hd,rz),
        wall,0,0,[[0,0],[0.4,0.4],[0.8,0]]);
  return;
 }
 B.box(cx,cy,bz,w,d,h,ax,bx,wall,roof,winAux,seed);
 if(b.level>=2||b.special){
  /* parapet rim + roof plant */
  B.box(cx,cy,bz+h,w+0.05,d+0.05,0.045,ax,bx,
        roof,roof,0,seed);
  if(b.level>=3&&gl3Hash(seed+3)>0.35)
   B.box(cx+(gl3Hash(seed+5)-0.5)*0.3,
         cy+(gl3Hash(seed+9)-0.5)*0.3,bz+h+0.04,
         0.3,0.26,0.12,ax,bx,
         gl3Hex("#9aa0a4"),gl3Hex("#7e858a"),0,seed,4,4);
 }
 if(b.kind==="C"&&b.level<=2){
  /* shopfront glass + sign band on the street face */
  var fx=cx+bx[0]*(d/2+0.012),fy=cy+bx[1]*(d/2+0.012);
  B.box(fx,fy,bz,w*0.92,0.03,Math.min(h*0.42,0.24),
        ax,bx,gl3Hex("#24384a"),gl3Hex("#24384a"),
        seed%53+1,seed,6,6);
  B.box(fx,fy,bz+Math.min(h*0.42,0.24),w*0.96,0.04,0.09,
        ax,bx,gl3Hex(gl3Pick(["#b8433a","#2e6b8a",
         "#3a7a4a","#c8873a"],seed+11)),
        gl3Hex("#e8e0d0"),0,seed,10,10);
 }
}
function gl3Tree(B,x,y,a,cx,cy,bz,useModel){
 var sc=gzScorchStrength(x,y);
 var seed=x*57+y*91;
 var ox=(gl3Hash(seed)-0.5)*0.4,oy=(gl3Hash(seed+4)-0.5)*0.4;
 if(useModel&&gl3.houses&&gl3.houses.tree&&sc<0.4){
  var models=gl3.houses.tree;
  var model=models[Math.floor(gl3Hash(seed+8)*
                  models.length)%models.length];
  var s=a.tree===2?0.62:0.48;
  var rot=gl3Hash(seed+12)*6.283;
  B.model(model,cx+ox,cy+oy,bz,s,s,
   [Math.cos(rot),Math.sin(rot)],
   [-Math.sin(rot),Math.cos(rot)],null);
  return;
 }
 var trunk=gl3Hex(sc>0.4?"#1c1512":"#5d4630");
 var leaf=gl3Hex(sc>0.4?"#241a14":
   gl3Pick(["#3e7038","#4a7d3c","#356632","#578a44"],seed));
 var th=a.tree===2?0.34:0.26;
 B.box(cx+ox,cy+oy,bz,0.07,0.07,th,[1,0],[0,1],
       trunk,trunk,0,seed,5,5);
 var seg=7,rad=a.tree===2?0.34:0.27;
 for(var layer=0;layer<2;layer++){
  var lz=bz+th+layer*0.20,lh=0.34-layer*0.07;
  var lr=rad*(1-layer*0.32);
  for(var i=0;i<seg;i++){
   var a0=i/seg*6.283+layer*0.4,a1=(i+1)/seg*6.283+layer*0.4;
   B.tri([cx+ox+Math.cos(a0)*lr,cy+oy+Math.sin(a0)*lr,lz],
         [cx+ox+Math.cos(a1)*lr,cy+oy+Math.sin(a1)*lr,lz],
         [cx+ox,cy+oy,lz+lh],leaf,7,seed);
  }
 }
}
/* ---- dynamic geometry, rebuilt each frame ---- */
function gl3DynCars(B){
 cars.forEach(function(car){
  var bz=elevAt(car.x,car.y)*ZS3+0.02+(car.z||0)*ZS3;
  var f=[Math.cos(car.ang),Math.sin(car.ang)];
  var r=[-f[1],f[0]];
  var wreck=car.state==="wreck";
  var tint=gl3Hex(car.color);
  if(wreck)tint=[tint[0]*0.25,tint[1]*0.22,tint[2]*0.2];
  var roll=wreck&&car.flip?2.6:(car.state==="air"?
    (car.rot||0)*0.6:(car.tilt||0));
  function xf(x,y,z){
   if(!roll)return [x,y,z];
   var dx=x-car.x,dy=y-car.y;
   var along=dx*f[0]+dy*f[1],side=dx*r[0]+dy*r[1];
   var h=z-bz;
   var s2=side*Math.cos(roll)-h*Math.sin(roll);
   var h2=side*Math.sin(roll)+h*Math.cos(roll);
   return [car.x+f[0]*along+r[0]*s2,
           car.y+f[1]*along+r[1]*s2,
           bz+Math.max(0.01,h2)];
  }
  if(gl3.houses&&gl3.houses.car&&cam.zoom>=0.3){
   var models=gl3.houses.car;
   var model=models[Math.floor(gl3Hash(car.seed)*
                   models.length)%models.length];
   B.model(model,car.x,car.y,bz,0.5,0.5,r,f,tint,
           null,null,xf);
  }else{
   B.box(car.x,car.y,bz,0.26,0.5,0.13,r,f,
         tint,gl3Hex("#22262b"),0,car.seed,10,10);
   B.box(car.x-f[0]*0.03,car.y-f[1]*0.03,bz+0.13,
         0.23,0.26,0.1,r,f,gl3Hex("#24384a"),
         tint,car.seed%53+1,car.seed,6,10);
  }
 });
 trainCars.forEach(function(tc){
  if(tc.x<-90)return;
  var bz=elevAt(tc.x,tc.y)*ZS3+0.05+(tc.z||0)*ZS3;
  var f=[Math.cos(tc.ang),Math.sin(tc.ang)];
  var r=[-f[1],f[0]];
  var wreck=tc.state==="wreck";
  var body=wreck?gl3Hex("#2b2521"):gl3Hex("#d7dee2");
  B.box(tc.x,tc.y,bz,0.44,1.58,0.34,r,f,body,
        gl3Hex("#8fa4ae"),(tc.seed%89)+1,tc.seed,0,9);
  B.box(tc.x,tc.y,bz+0.13,0.46,1.5,0.07,r,f,
        gl3Hex("#1a7a8c"),gl3Hex("#1a7a8c"),0,tc.seed,10,10);
 });
 ships.forEach(function(sh){
  var ang=sh.ang!=null?sh.ang:(sh.dir>0?0:Math.PI);
  var f=[Math.cos(ang),Math.sin(ang)],r=[-f[1],f[0]];
  var tNow=performance.now()/1000;
  var roll=Math.sin(tNow*0.7+sh.seed)*0.03-
           (sh.sink||0)*0.5;
  var bz=-6*ZS3+0.02-(sh.sink||0)*0.35;
  var L=sh.kind==="cargo"?3.4:sh.kind==="ferry"?2.4:1.3;
  var Wd=sh.kind==="cargo"?0.85:0.6;
  function xf(x,y,z){
   var dx=x-sh.x,dy=y-sh.y;
   var along=dx*f[0]+dy*f[1],side=dx*r[0]+dy*r[1];
   var h=z-bz;
   var s2=side*Math.cos(roll)-h*Math.sin(roll);
   var h2=side*Math.sin(roll)+h*Math.cos(roll);
   return [sh.x+f[0]*along+r[0]*s2,
           sh.y+f[1]*along+r[1]*s2,bz+h2];
  }
  var hull=gl3Hex(sh.kind==="cargo"?"#5a3a34":
    sh.kind==="ferry"?"#e8e4da":"#3a5a6b");
  /* hull with a tapered bow */
  var hw=Wd/2,hl=L/2;
  function HP(sx,sy,z){
   var q=xf(sh.x+f[0]*sy+r[0]*sx,sh.y+f[1]*sy+r[1]*sx,
            bz+z);
   return q;}
  B.quad(HP(-hw,-hl,0),HP(hw,-hl,0),HP(hw,hl*0.55,0),
         HP(-hw,hl*0.55,0),hull,9,0);
  B.tri(HP(-hw,hl*0.55,0),HP(hw,hl*0.55,0),HP(0,hl,0),
        hull,9,0);
  B.quad(HP(-hw,-hl,0.22),HP(-hw,hl*0.55,0.22),
         HP(0,hl,0.22),HP(0,hl,0.22),hull,9,0);
  B.quad(HP(hw,hl*0.55,0.22),HP(hw,-hl,0.22),
         HP(0,hl,0.22),HP(0,hl,0.22),hull,9,0);
  B.quad(HP(hw,-hl,0.22),HP(-hw,-hl,0.22),
         HP(-hw,-hl,0),HP(hw,-hl,0),hull,9,0);
  B.quad(HP(-hw,-hl,0.22),HP(hw,-hl,0.22),
         HP(hw,hl*0.55,0.22),HP(-hw,hl*0.55,0.22),
         gl3Hex("#7d7a72"),4,0);
  if(sh.kind==="cargo"){
   var cols=["#b8433a","#2e6b8a","#3a7a4a","#c8873a",
             "#6b5a8a"];
   for(var i=0;i<4;i++){
    var sy2=-hl+0.45+i*0.72;
    var cc=gl3Hex(cols[(i+Math.floor(sh.seed))%5]);
    var p0=HP(-hw*0.85,sy2,0.22),p1=HP(hw*0.85,sy2,0.22);
    /* container as box in ship frame via model-less box:
       approximate with xf-transformed box corners */
    B.box(sh.x+f[0]*sy2,sh.y+f[1]*sy2,bz+0.22,
          Wd*0.85,0.62,0.3,r,f,cc,cc,0,sh.seed+i,9,9);
   }
   B.box(sh.x-f[0]*(hl-0.3),sh.y-f[1]*(hl-0.3),bz+0.22,
         Wd*0.8,0.5,0.62,r,f,gl3Hex("#e8e4da"),
         gl3Hex("#c9c2b2"),7,sh.seed,0,4);
  }else if(sh.kind==="ferry"){
   B.box(sh.x,sh.y,bz+0.22,Wd*0.86,L*0.62,0.34,r,f,
         gl3Hex("#f0ece2"),gl3Hex("#b8433a"),
         11,sh.seed,0,10);
  }else{
   B.box(sh.x-f[0]*0.1,sh.y-f[1]*0.1,bz+0.22,
         Wd*0.7,0.5,0.3,r,f,gl3Hex("#e8e4da"),
         gl3Hex("#8a5a44"),5,sh.seed,0,1);
  }
  /* wake */
  if(sh.state==="sail"){
   var wa=0.20;
   B.quad([sh.x-f[0]*hl-r[0]*hw,sh.y-f[1]*hl-r[1]*hw,
           -6*ZS3+0.03],
          [sh.x-f[0]*hl+r[0]*hw,sh.y-f[1]*hl+r[1]*hw,
           -6*ZS3+0.03],
          [sh.x-f[0]*(hl+2.6)+r[0]*hw*2.6,
           sh.y-f[1]*(hl+2.6)+r[1]*hw*2.6,-6*ZS3+0.03],
          [sh.x-f[0]*(hl+2.6)-r[0]*hw*2.6,
           sh.y-f[1]*(hl+2.6)-r[1]*hw*2.6,-6*ZS3+0.03],
          [1,1,1],16,wa);
  }
 });
}
function gl3DynHitBuildings(B){
 for(var key in gzHit){
  var hit=gzHit[key];
  if(hit.t<0)continue;
  var xy=key.split(","),x=+xy[0],y=+xy[1];
  var a=tile(x,y);
  if(!a||!a.b)continue;
  var cx=x+0.5,cy=y+0.5;
  var bz=elevAt(cx,cy)*ZS3;
  var h=gzBuildingHeight(a)*ZS3;
  var dur=hit.dur||1.5;
  var p=Math.min(1,hit.t/dur),e=p*p*(3-2*p);
  var style=hit.style||"topple";
  var breakAt=hit.breakAt==null?0.5:hit.breakAt;
  function part(lo,hi,fn){
   var sub=gl3Builder();
   gl3Building(sub,x,y,a,cx,cy,bz,
     cam.zoom>=0.3&&!!gl3.houses);
   for(var i=0;i<sub.a.length;i+=10){
    var vx=sub.a[i],vy=sub.a[i+1],vz=sub.a[i+2];
    if(vz<bz+h*lo||vz>bz+h*hi)continue;
    var q=fn(vx,vy,vz);
    B.v(q[0],q[1],q[2],
        [sub.a[i+3],sub.a[i+4],sub.a[i+5]],
        sub.a[i+6],sub.a[i+7],sub.a[i+8],sub.a[i+9]);
   }
  }
  var dx=hit.dx,dy=hit.dy;
  var axis=[-dy,dx]; /* tilt axis on the ground */
  function tiltFn(angle,tx,ty,sink,scaleY){
   return function(vx,vy,vz){
    var px=vx-cx,py=vy-cy,pz=vz-bz;
    var along=px*dx+py*dy,side=px*axis[0]+py*axis[1];
    var ca=Math.cos(angle),sa=Math.sin(angle);
    var a2=along*ca-pz*sa;
    var z2=along*sa+pz*ca;
    return [cx+dx*a2+axis[0]*side+tx,
            cy+dy*a2+axis[1]*side+ty,
            bz+Math.max(0.01,z2*scaleY)-sink];
   };
  }
  if(style==="crush"){
   part(0,1.01,tiltFn(0.20*e,dx*0.28*e,dy*0.28*e,
     h*0.55*e*e,1-0.75*e));
  }else if(style==="pancake"||style==="crumble"){
   part(0,1.01,tiltFn(0.06*e,dx*0.2*e,dy*0.2*e,
     h*0.42*e,1-0.55*e));
  }else if(style==="fold"){
   part(0,breakAt,tiltFn(0.05*e,0,0,h*0.1*e,1-0.25*e));
   part(breakAt,1.01,tiltFn(1.05*e,dx*0.3*e,dy*0.3*e,
     h*breakAt*0.35*e,1));
  }else if(style==="snap"||style==="shear"){
   part(0,breakAt,tiltFn(0.05*e,0,0,h*0.1*e,1-0.25*e));
   var fly=style==="snap"?
     Math.sin(Math.PI*Math.min(1,p*1.1))*h*0.35:0;
   part(breakAt,1.01,tiltFn(0.8*e,dx*0.9*e*e,dy*0.9*e*e,
     h*0.3*e*e-fly,1));
  }else if(style==="launch"){
   var land=Math.max(0,(p-0.72)/0.28);
   part(0,1.01,tiltFn(0.78*e,dx*1.1*e,dy*1.1*e,
     -Math.sin(Math.PI*p)*h*0.4+h*0.4*land*land,
     1-0.5*land*land));
  }else{ /* topple */
   part(0,1.01,tiltFn(0.95*e,dx*0.35*e,dy*0.35*e,
     h*0.18*e*e,1-0.3*e));
  }
 }
}
function gl3DynGodzilla(B){
 if(!glCapFaces||!glCapFaces.length)return;
 var hd=[gz.hx,gz.hy],sd=[-gz.hy,gz.hx];
 var baseZ=elevAt(gz.x,gz.y)*ZS3;
 var bob=gzBobLast||0;
 var fa=(gz.fall||0)*1.35,fc=Math.cos(fa),fs=Math.sin(fa);
 function world(xyz,vi){
  var lp0=xyz[vi*3],y=xyz[vi*3+1],lp1=xyz[vi*3+2];
  var px=lp0*2,pz=lp1*2;
  var wk=1.12+0.43*smooth01((lp1-0.45)/0.80);
  var yy=y*wk*2+pz*(gz.roll||0);
  var yy2=yy*fc+pz*fs;
  var zz=Math.max(0.02,-yy*fs+pz*fc);
  return [gz.x+hd[0]*px+sd[0]*yy2,
          gz.y+hd[1]*px+sd[1]*yy2,
          baseZ+zz+bob*2*(1-(gz.fall||0))];
 }
 var _mn=[1e9,1e9,1e9],_mx=[-1e9,-1e9,-1e9];
 for(var fi=0;fi<glCapFaces.length;fi++){
  var f=glCapFaces[fi];
  var xyz=f.arr===0?GZ_BODY_XYZ:GZ_HEAD_XYZ;
  var c=gl3Hex(f.fill);
  var cls=(c[2]>0.55&&c[2]>c[0]+0.28&&c[1]>c[0]+0.12)
   ?13:12; /* lit dorsal plate: emits, not rock */
  var inds=f.inds,n=inds.length-1;
  var pts=[],mp=[];
  for(var i=0;i<n;i++){
   var vi2=inds[i]+f.off;
   pts.push(world(xyz,vi2));
   mp.push([xyz[vi2*3],xyz[vi2*3+1],xyz[vi2*3+2]]);
  }
  pts.forEach(function(q){for(var k=0;k<3;k++){
   if(q[k]<_mn[k])_mn[k]=q[k];if(q[k]>_mx[k])_mx[k]=q[k];}});
  for(var t=1;t<n-1;t++){
   B.tri(pts[0],pts[t],pts[t+1],c,cls,
     [mp[0][1]*3,mp[t][1]*3,mp[t+1][1]*3],
     [[mp[0][0]*3,mp[0][2]*3],[mp[t][0]*3,mp[t][2]*3],
      [mp[t+1][0]*3,mp[t+1][2]*3]]);
  }
 }
 gl3.gzBounds={mn:_mn,mx:_mx,faces:glCapFaces.length,
  eye:gl3.eye,target:gl3.target,dist:gl3.dist};
 /* soft shadow under him */
 var env=cityEnv();
 var shA=0.34*env.daylight*(1-env.cloud*0.6)+0.10;
 var seg=16;
 for(var si=0;si<seg;si++){
  var a0=si/seg*6.283,a1=(si+1)/seg*6.283;
  function SP(ang,rad){
   var lx=Math.cos(ang)*rad*2.6-0.6,
       ly=Math.sin(ang)*rad*1.5;
   return [gz.x+hd[0]*lx+sd[0]*ly,
           gz.y+hd[1]*lx+sd[1]*ly,baseZ+0.03];
  }
  B.tri(SP(a0,1),SP(a1,1),
        [gz.x-hd[0]*0.6,gz.y-hd[1]*0.6,baseZ+0.03],
        [0,0,0],16,shA,[[0,0],[0,0],[0,0]]);
 }
}
/* ---- mushroom / fire billboards: density sprites in
   the depth buffer, so the cap occludes and is occluded
   like a real mass of smoke ---- */
function gl3SmokeTexture(){
 if(gl3.smokeTex)return gl3.smokeTex;
 var gl=gl3.gl;
 var cv=document.createElement("canvas");
 cv.width=384;cv.height=384;
 var c=cv.getContext("2d");
 var variants=[[0,0],[1,0],[0,1],[1,1]];
 variants.forEach(function(v,i){
  var sp=gzSmokeSprite("255,255,255",v[0]*13.7,v[1]);
  if(!sp)return;
  /* copy raw pixels: drawImage would premultiply the
     shading into the density and the mass reads black */
  var px=sp.getContext("2d").getImageData(0,0,192,192);
  c.putImageData(px,(i%2)*192,Math.floor(i/2)*192);
 });
 var tex=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,
  gl.UNSIGNED_BYTE,cv);
 /* 384x384 is not a power of two: mipmaps would make
    the texture incomplete and sample pure black */
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,
  gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,
  gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,
  gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,
  gl.CLAMP_TO_EDGE);
 gl3.smokeTex=tex;
 return tex;
}
function gl3Ramp(age,stops){
 var a=stops[0],b=stops[stops.length-1];
 for(var i=0;i<stops.length-1;i++){
  if(age>=stops[i][0]&&age<=stops[i+1][0]){
   a=stops[i];b=stops[i+1];break;}
 }
 var k=b[0]>a[0]?Math.max(0,Math.min(1,
   (age-a[0])/(b[0]-a[0]))):0;
 return [(a[1][0]+(b[1][0]-a[1][0])*k)/255,
         (a[1][1]+(b[1][1]-a[1][1])*k)/255,
         (a[1][2]+(b[1][2]-a[1][2])*k)/255];
}
function gl3SmokeParticles(){
 var parts=[];
 var eye=gl3.eye;
 function push(x,y,z,size,alpha,col,variant,seed){
  if(alpha<=0.004||size<=0.02)return;
  parts.push({x:x,y:y,z:z,size:size,alpha:alpha,col:col,
   variant:variant,rot:gl3Hash(seed)*6.283+
    performance.now()/1000*0.02*(gl3Hash(seed+3)-0.5),
   d:Math.hypot(x-eye[0],y-eye[1],z-eye[2])});
 }
 gzFire.forEach(function(p){
  if(p.life<0)return;
  var seed=(p.seed==null?((p.x||p.ox||0)*12.3+
    (p.y||p.oy||0)*7.7):p.seed*997.3);
  if(p.kind==="ball"){
   var bage=p.life;
   var bScale=0.72+0.28*(p.scale||1);
   var br=(0.70+2.85*(1-Math.exp(-bage*1.15)))*bScale;
   var bz=(p.z+14+78*smooth01(bage/3.8))*ZS3;
   var bFade=1-smooth01((bage-3.8)/1.4);
   if(bFade<=0)return;
   var outer=gl3Ramp(bage,[[0,[255,224,140]],
     [1.4,[252,168,52]],[2.8,[230,104,34]],
     [4.6,[150,66,32]]]);
   var mid=gl3Ramp(bage,[[0,[255,250,220]],
     [1.2,[255,226,120]],[2.6,[252,160,52]],
     [4.6,[210,92,36]]]);
   var core=gl3Ramp(bage,[[0,[255,255,255]],
     [1.0,[255,250,214]],[2.2,[255,224,112]],
     [3.6,[250,160,58]],[4.6,[228,108,42]]]);
   push(p.x,p.y,bz,br*1.05,0.96*bFade,outer,2,seed);
   for(var li=0;li<16;li++){
    var la=seed+li*2.39996+bage*0.22;
    var lr=br*(0.3+0.62*gl3Hash(seed+li*7.7));
    push(p.x+Math.cos(la)*lr*0.8,
         p.y+Math.sin(la)*lr*0.8,
         bz+(gl3Hash(seed+li*3.1)-0.35)*br*0.7,
         br*(0.42+0.3*gl3Hash(seed+li*3.9)),
         0.85*bFade,li%3?mid:outer,2+(li%2),seed+li*31);
   }
   push(p.x,p.y,bz+br*0.12,br*0.72,0.98*bFade,mid,3,
        seed+101);
   push(p.x,p.y,bz+br*0.2,br*0.46,1.0*bFade,core,3,
        seed+211);
  }else if(p.kind==="stem2"){
   var sage=p.life+p.delay;
   var prog=Math.max(0,Math.min(1,p.life/p.rise));
   var topZ=gzCapZ(sage,p.baseZ)-10,botZ=p.baseZ+4;
   var sz=(botZ+(topZ-botZ)*Math.pow(prog,0.82))*ZS3;
   var sway=Math.sin(sage*1.3+p.seed*9)*0.035;
   var sx2=p.ox+Math.cos(p.ang)*p.rad*(1-prog*0.35)+sway;
   var sy2=p.oy+Math.sin(p.ang)*p.rad*(1-prog*0.35);
   var sFade=Math.min(1,p.life/0.5)*
     (1-smooth01((prog-0.82)/0.18))*
     (1-smooth01((sage-12.5)/2.5));
   if(sFade<=0.01)return;
   var sBase=gl3Ramp(sage,[[0.7,[168,116,72]],
     [3,[140,104,70]],[7,[116,94,74]],[12,[98,84,72]]]);
   var sDark=[sBase[0]*0.45,sBase[1]*0.45,sBase[2]*0.45];
   var sr=p.r*(0.75+prog*0.55);
   push(sx2,sy2,sz-sr*0.18,sr*1.05,0.62*sFade,sDark,0,
        seed+19);
   push(sx2,sy2,sz,sr*1.15,0.80*sFade,sBase,
        sage<6?2:0,seed);
   push(sx2,sy2,sz+sr*0.3,sr*0.7,0.55*sFade,
        [sBase[0]*1.25,sBase[1]*1.22,sBase[2]*1.18],
        sage<6?3:1,seed+73);
  }else if(p.kind==="cap2"){
   var cage=p.life+p.delay;
   var grow=smooth01((cage-0.6)/5.5);
   var crad=p.rad*(0.48+0.68*grow)*
            (0.72+0.28*(p.scale||1));
   var curl=smooth01((cage-3)/4)*Math.pow(p.rad/2.55,2);
   var cz=(gzCapZ(cage,p.baseZ)-curl*22+
           p.zoff*(1-grow*0.4))*ZS3;
   var cx2=p.ox+Math.cos(p.ang)*crad;
   var cy2=p.oy+Math.sin(p.ang)*crad;
   var cr=p.r*(0.55+0.75*grow)*(0.85+0.15*(p.scale||1));
   var cFade=Math.min(1,p.life/1.5)*
     Math.min(1,Math.max(0,(p.max-p.life)/4));
   if(cFade<=0.01)return;
   var stops=[[0.6,[238,116,38]],[3,[205,96,42]],
     [6,[150,92,58]],[10,[112,88,70]],[15.5,[92,78,68]]];
   var cBase=gl3Ramp(cage,stops);
   var cDark=[cBase[0]*0.42,cBase[1]*0.42,cBase[2]*0.42];
   var cLight=[Math.min(1,cBase[0]*1.3),
               Math.min(1,cBase[1]*1.28),
               Math.min(1,cBase[2]*1.24)];
   push(cx2,cy2,cz-cr*0.22,cr*1.1,0.72*cFade,cDark,
        cage<7?2:0,seed+19);
   var jit=0.80+0.42*gl3Hash(seed*3.7);
   push(cx2,cy2,cz,cr*1.2,0.82*cFade,
        [cBase[0]*jit,cBase[1]*jit,cBase[2]*jit],
        cage<7?2:0,seed);
   push(cx2,cy2,cz+cr*0.28,cr*0.72,0.55*cFade,cLight,
        cage<7?3:1,seed+73);
   if(cage<6){
    var hot=gl3Ramp(cage,[[0,[255,240,200]],
      [3,[255,190,90]],[6,[240,120,44]]]);
    push(cx2,cy2,cz-cr*0.3,cr*0.55,
         0.65*cFade*(1-cage/6),hot,3,seed+131);
   }
  }else if(p.kind==="flame"){
   var fade=1-p.life/p.max;
   if(fade<=0)return;
   var hot2=[1,0.72,0.34];
   push(p.x,p.y,p.z*ZS3+0.1,Math.max(0.12,p.r*1.15),
        0.8*fade,hot2,3,seed);
   push(p.x,p.y,p.z*ZS3+0.24,Math.max(0.09,p.r*0.8),
        0.55*fade,[0.32,0.24,0.19],0,seed+43);
  }
 });
 parts.sort(function(a,b){return b.d-a.d;});
 return parts;
}
function gl3DrawSmoke(){
 var parts=gl3SmokeParticles();
 if(!parts.length)return;
 var gl=gl3.gl,prog=gl3.smokeProg;
 var arr=new Float32Array(parts.length*6*12);
 var o=0;
 var corners=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
 parts.forEach(function(p){
  corners.forEach(function(cn){
   arr[o++]=p.x;arr[o++]=p.y;arr[o++]=p.z;
   arr[o++]=p.col[0];arr[o++]=p.col[1];
   arr[o++]=p.col[2];arr[o++]=p.alpha;
   arr[o++]=p.size;arr[o++]=p.rot;arr[o++]=p.variant;
   arr[o++]=cn[0];arr[o++]=cn[1];
  });
 });
 gl.useProgram(prog.p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl3.smokeBuf);
 gl.bufferData(gl.ARRAY_BUFFER,arr,gl.DYNAMIC_DRAW);
 var stride=12*4;
 function attr(name,size,off){
  var loc=prog.a[name];
  if(loc==null||loc<0)return;
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,size,gl.FLOAT,false,
   stride,off*4);
 }
 attr("aPos",3,0);attr("aCol",4,3);
 attr("aMisc",3,7);attr("aCorner",2,10);
 gl.uniformMatrix4fv(prog.u.uMat,false,gl3.mat);
 gl.uniform3fv(prog.u.uRight,gl3.right);
 gl.uniform3fv(prog.u.uUp,gl3.up);
 gl.activeTexture(gl.TEXTURE0);
 gl.bindTexture(gl.TEXTURE_2D,gl3SmokeTexture());
 gl.uniform1i(prog.u.uTex,0);
 gl.enable(gl.BLEND);
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.depthMask(false);
 gl.drawArrays(gl.TRIANGLES,0,parts.length*6);
 gl.depthMask(true);
 gl.disable(gl.BLEND);
}
/* ---- main GL draw + 2D overlay ---- */
function gl3EnvUniforms(env){
 var gl=gl3.gl,u=gl3.prog.u;
 var dl=env.daylight,tw=env.twilight,cl=env.cloud;
 var sunI=dl*(1-cl*0.62)*(0.55+0.45*
   Math.min(1,env.sunUp*2.2));
 var sunDir=[env.sunEast,-env.sunNorth,
             Math.max(0.08,env.sunUp)];
 var sl=Math.hypot(sunDir[0],sunDir[1],sunDir[2]);
 sunDir=[sunDir[0]/sl,sunDir[1]/sl,sunDir[2]/sl];
 if(dl<0.05)sunDir=[-0.4,0.35,0.85]; /* moonlight */
 gl.uniform3fv(u.uSunDir,sunDir);
 var sunCol=dl<0.05?[0.10,0.13,0.22]:
  [sunI*(1+0.5*tw),sunI*(0.94-0.1*tw),
   sunI*(0.86-0.42*tw)];
 gl.uniform3fv(u.uSunCol,sunCol);
 var amb=0.16+0.52*dl+0.14*cl*dl;
 gl.uniform3fv(u.uAmbSky,
  [amb*(0.92+0.25*tw),amb*(0.96-0.05*tw),
   amb*(1.05-0.35*tw)+(1-dl)*0.05]);
 gl.uniform3fv(u.uAmbGnd,
  [amb*0.62,amb*0.60,amb*0.58]);
 gl.uniform3fv(u.uCam,gl3.eye);
 gl.uniform1f(u.uTime,performance.now()/1000);
 gl.uniform1f(u.uNight,env.night);
 gl.uniform1f(u.uTwilight,tw);
 var fogCol=dl<0.05?[0.03,0.05,0.10]:
   tw>0.4?[0.72,0.52,0.42]:[0.62,0.70,0.78];
 if(cl>0.4&&dl>0.1)fogCol=[0.55,0.60,0.66];
 gl.uniform3fv(u.uFogCol,fogCol);
 gl.uniform1f(u.uFogDen,0.00065+env.fog*0.02+
   env.rain*0.004+cl*0.0005);
 /* point lights: dorsal glow, beam, explosion */
 var pts=[[0,0,-50],[0,0,-50],[0,0,-50]];
 var cols=[[0,0,0],[0,0,0],[0,0,0]];
 if(gz.mode!=="absent"&&gz.act==="beam"){
  var ph=gz.actPhase;
  if(ph<GZ_BEAM.end){
   /* v6.63: the blue light is where the fins are --
      one source rides the tail segment currently
      popping, one sits over the back rows, both strong
      enough to wash the surrounding streets, houses
      and ground blue, growing row by row */
   var str=ph<GZ_BEAM.hold?smooth01(ph/GZ_BEAM.fin)
    :ph<GZ_BEAM.fire?1
    :Math.max(0,1-(ph-GZ_BEAM.fire)/
      Math.max(0.01,GZ_BEAM.end-GZ_BEAM.fire));
   var rowsLit=0;
   while(rowsLit<16&&ph>=GZ_FIN_TIMES[rowsLit])rowsLit++;
   var actX=-3.15+3.25*Math.min(1,rowsLit/15);
   var tailStr=Math.min(1,0.25+rowsLit/7)*str;
   pts[0]=[gz.x+gz.hx*actX*GZ_SIZE,
           gz.y+gz.hy*actX*GZ_SIZE,
           elevAt(gz.x,gz.y)*ZS3+1.15];
   cols[0]=[0.55*tailStr,1.15*tailStr,2.3*tailStr];
   pts[1]=[gz.x-gz.hx*0.55,gz.y-gz.hy*0.55,
           elevAt(gz.x,gz.y)*ZS3+3.9];
   cols[1]=[0.50*str,1.05*str,2.1*str];
  }
  if(ph>=GZ_BEAM.fire&&ph<GZ_BEAM.boom){
   pts[1]=[(gz.x+gz.beamTx)/2,(gz.y+gz.beamTy)/2,
           elevAt(gz.beamTx,gz.beamTy)*ZS3+1.6];
   cols[1]=[0.5,0.95,1.9];
  }
  if(ph>=GZ_BEAM.boom){
   var fire=Math.max(0,1-(ph-GZ_BEAM.boom)/2.6);
   pts[2]=[gz.beamTx,gz.beamTy,
           elevAt(gz.beamTx,gz.beamTy)*ZS3+2.2];
   cols[2]=[3.2*fire,1.7*fire,0.55*fire];
  }
 }
 for(var i=0;i<3;i++){
  gl.uniform3fv(u["uPtPos["+i+"]"],pts[i]);
  gl.uniform3fv(u["uPtCol["+i+"]"],cols[i]);
 }
 /* helicopter searchlight: strong, contrasty */
 var spotPos=[0,0,-60],spotDir=[0,0,-1],
     spotCol=[0,0,0];
 if(typeof gzHeli!=="undefined"&&gzHeli.t>=0&&
    gzHeli.beam>0.02){
  spotPos=[gzHeli.x,gzHeli.y,
           elevAt(gzHeli.x,gzHeli.y)*ZS3+
           gzHeli.alt*ZS3];
  var chest=[gzHeli.aimX==null?gz.x:gzHeli.aimX,
   gzHeli.aimY==null?gz.y:gzHeli.aimY,
   elevAt(gz.x,gz.y)*ZS3+
   (gzHeli.aimZ==null?205:gzHeli.aimZ)*ZS3];
  spotDir=[chest[0]-spotPos[0],chest[1]-spotPos[1],
           chest[2]-spotPos[2]];
  var inten=gzHeli.beam*1.45;
  spotCol=[inten,inten*0.97,inten*0.88];
 }
 gl.uniform3fv(u.uSpotPos,spotPos);
 gl.uniform3fv(u.uSpotDir,spotDir);
 gl.uniform3fv(u.uSpotCol,spotCol);
 return fogCol;
}
function gl3DrawBuffer(buf,n){
 var gl=gl3.gl,prog=gl3.prog;
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);
 var stride=10*4;
 function attr(name,size,off){
  var loc=prog.a[name];
  if(loc==null||loc<0)return;
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc,size,gl.FLOAT,false,
   stride,off*4);
 }
 attr("aPos",3,0);attr("aCol",3,3);
 attr("aData",2,6);attr("aLocal",2,8);
 gl.drawArrays(gl.TRIANGLES,0,n);
}
function drawCity3D(dt){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 if(!gl3Init())return false;
 var gl=gl3.gl,cv=gl3.canvas;
 if(cv.width!==canvas.width||cv.height!==canvas.height){
  cv.width=canvas.width;cv.height=canvas.height;
 }
 gl3.on=true;
 gl3Camera(w,h);
 var env=cityEnv();
 /* static rebuild staging: zoom bucket, camera cell,
    house data arrival, destruction/scorch changes */
 var hitN=Object.keys(gzHit).length;
 var scorchN=Object.keys(gzScorch).length;
 var growActive=false;
 for(var gi=0;gi<tiles.length;gi+=7){
  var gt=tiles[gi];
  if(gt.b&&gt.b.grow<1){growActive=true;break;}
 }
 var key=(cam.zoom>=0.85?3:cam.zoom>=0.55?2:
          cam.zoom>=0.3?1:0)+"|"+
   Math.round(gl3.target[0]/7)+","+
   Math.round(gl3.target[1]/7)+"|"+
   (gl3.houses?1:0)+"|"+hitN+"|"+scorchN;
 if(gl3.dirty||key!==gl3.buildKey||
    (growActive&&performance.now()-gl3.lastBuild>350)){
  gl3.buildKey=key;
  gl3BuildStatic();
 }
 /* updates (same as the painter town) */
 var actors=updateKaiju(dt);
 updateCars(dt);updateTrain(dt);updateShips(dt);
 /* capture Godzilla's deformed mesh */
 glCapFaces=null;
 if(gz.mode!=="absent"&&gz.mode!=="omen"){
  glCapFaces=[];
  gl3Capturing=true;
  try{gzDrawBody(null);}catch(e){
   if(window.console)console.warn("gz capture",e);
  }
  gl3Capturing=false;
 }
 /* dynamic geometry */
 var B=gl3Builder();
 gl3DynCars(B);
 gl3DynHitBuildings(B);
 gl3DynGodzilla(B);
 /* GL pass */
 gl.viewport(0,0,cv.width,cv.height);
 gl.enable(gl.DEPTH_TEST);
 gl.depthFunc(gl.LEQUAL);
 gl.disable(gl.CULL_FACE);
 gl.useProgram(gl3.prog.p);
 var fogCol=gl3EnvUniforms(env);
 gl.clearColor(fogCol[0],fogCol[1],fogCol[2],1);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniformMatrix4fv(gl3.prog.u.uMat,false,gl3.mat);
 gl.enable(gl.BLEND);
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl3DrawBuffer(gl3.staticBuf,gl3.staticN);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl3.dynBuf);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(B.a),
  gl.DYNAMIC_DRAW);
 gl3DrawBuffer(gl3.dynBuf,B.n);
 gl.disable(gl.BLEND);
 gl3DrawSmoke();
 /* ---- 2D overlay ---- */
 ctx.clearRect(0,0,w,h);
 ctx.save();
 if(gz.shake>0.01){
  var sh=gz.shake*Math.min(11,TW()*0.16);
  var tNow=performance.now()/1000;
  ctx.translate(Math.sin(tNow*43)*sh+
    Math.sin(tNow*17.3)*sh*0.6,
    Math.sin(tNow*59+1.7)*sh*0.55);
 }
 gzDrawPrints();
 actors.forEach(function(k){
  if(k.kind==="godzilla"){
   var gt2=tile(Math.floor(k.x),Math.floor(k.y));
   if(gt2&&(gt2.t==="sea"||gt2.t==="shore")){
    var wp=proj(k.x,k.y,elevAt(k.x,k.y)+2);
    var wt=performance.now()/1000;
    ctx.lineCap="round";
    for(var wi=0;wi<3;wi++){
     var wr=TW()*(0.95+wi*0.62+
       0.14*Math.sin(wt*2.4+wi*2));
     for(var ws=0;ws<22;ws++){
      if(gzNoise(ws*7.7+wi*101)<0.36)continue;
      var wa=ws/22*6.283+wt*0.12*(wi%2?1:-1);
      var wr2=wr*(0.88+0.26*gzNoise(ws*3.3+wi*57));
      ctx.strokeStyle="rgba(232,246,250,"+
       ((0.40-wi*0.11)*(0.5+0.5*gzNoise(ws*5.1)))
       .toFixed(3)+")";
      ctx.lineWidth=Math.max(1,TW()*0.045);
      ctx.beginPath();
      ctx.moveTo(wp[0]+Math.cos(wa)*wr2,
       wp[1]+Math.sin(wa)*wr2*0.42);
      ctx.lineTo(wp[0]+Math.cos(wa+0.16)*wr2,
       wp[1]+Math.sin(wa+0.16)*wr2*0.42);
      ctx.stroke();
     }
    }
   }
   gzDrawBeam();gzDrawMouthGlow();
  }else{
   drawKaijuActor(k);
  }
 });
 gzDrawFire();gzDrawDebris();kaijuLabels(actors);
 if(!cachedOrder){
  cachedOrder=[];
  for(var oy=0;oy<H;oy++)for(var ox=0;ox<W;ox++)
   cachedOrder.push([depthKey(ox+0.5,oy+0.5),ox,oy]);
 }
 var cullM=TW()*3.2;
 drawCityEnv(w,h,env,cachedOrder,function(x,y){
  var q=proj(x+0.5,y+0.5,elevAt(x+0.5,y+0.5));
  return q[0]>-cullM&&q[0]<w+cullM&&
         q[1]>-cullM*1.6&&q[1]<h+cullM;
 });
 gzHeliDraw();
 drawSkyClouds(w,h,dt);
 if(cam.zoom>0.32){
  drawLabel(36.5,30.2,elevAt(36.5,30.2)+6,"海岸通り");
  drawLabel(34.5,29.2,elevAt(34.5,29.2)+10,"さくら坂");
  drawLabel(32.5,32.5,elevAt(32.5,32.5)+6,"港町通り");
  drawLabel(30.5,22.6,elevAt(30.5,22.6)+16,"雁耕坂");
  drawLabel(17.5+DX,5.2+DY,elevAt(17.5+DX,5.2+DY)+12,
   "湾岸坂上");
  drawLabel(22.5+DX,2.2+DY,elevAt(22.5+DX,2.2+DY)+34,
   "湾岸マンション");
  drawLabel(27.5,32.6,elevAt(27.5,32.6)+42,"港の丘");
  drawLabel(28.3,26.0,elevAt(28.3,26.0)+8,
   "東口ロータリー");
  drawLabel(43.5,4.5,60,"湾岸倉庫群");
  drawLabel(3.5,16.2,40,"西湾岸");
  drawLabel(7.5,24.5,36,"芝浦");
  drawLabel(8.5,31.5,36,"品川");
  drawLabel(36.5,34.5,30,"豊洲");
  drawLabel(39.5,28.2,36,"月島");
  drawLabel(41,44.5,24,"湾岸緑地公園");
  drawLabel(20,39.5,24,"隅田川");
  drawLabel(40,17.5,40,"湾岸線");
  drawLabel(84,34,34,"有明");
  drawLabel(112,44,34,"お台場");
  drawLabel(64,60,30,"晴海");
  drawLabel(104,66,30,"東京港");
  drawLabel(100,84,10,"東京湾");
  drawLabel(52,86,10,"東京湾");
 }
 ctx.restore();
 drawGrain(w,h);
 return true;
}
var gl3Capturing=false;
/* ============================================================
   Emergency broadcast (Shoma 23:38): when Godzilla
   appears, an emergency announcement calls for
   evacuation -- banner over the town, cycling lines,
   and a spoken announcement where the device voice is
   available. Tap to dismiss; it also ends by itself.
   ============================================================ */
var gzBroadcast={el:null,timer:0,until:0,line:0};
function gzEmergencyBroadcast(){
 if(!gzBroadcast.el){
  var el=document.createElement("div");
  el.id="scBroadcast";
  /* v6.63 (Shoma 2026-12-16 00:07): like the news
     inset in a film -- top-right corner, framed,
     with a live ticker. Voice announcement below. */
  el.style.cssText="position:absolute;right:8px;"+
   "top:8px;z-index:5;display:none;width:min(62vw,300px);"+
   "background:rgba(10,10,14,0.92);color:#fff;"+
   "font-family:inherit;box-sizing:border-box;"+
   "border:2px solid #d8d8d8;box-shadow:0 4px 18px rgba(0,0,0,.55);"+
   "-webkit-touch-callout:none;user-select:none";
  el.innerHTML=
   "<div style='display:flex;align-items:center;gap:6px;"+
   "background:#8f1414;padding:4px 8px'>"+
   "<span style='width:9px;height:9px;border-radius:50%;"+
   "background:#fff;display:inline-block'></span>"+
   "<span style='font-size:16px;letter-spacing:3px'>緊急放送</span>"+
   "<span style='margin-left:auto;font-size:11px;"+
   "letter-spacing:1px'>LIVE 東京湾岸</span></div>"+
   "<div id='scBroadcastText' style='font-size:14px;"+
   "line-height:1.45;padding:7px 9px'></div>"+
   "<div id='scBroadcastTicker' style='font-size:12px;"+
   "background:#111;border-top:1px solid #555;"+
   "padding:4px 9px;white-space:nowrap;overflow:hidden;"+
   "text-overflow:ellipsis'></div>";
  el.addEventListener("pointerdown",function(){
   gzBroadcastEnd();
  });
  stage.appendChild(el);
  gzBroadcast.el=el;
 }
 var lines=[
  "ゴジラが東京湾から上陸しています。沿岸部のみなさんは直ちに避難してください。",
  "繰り返します。ゴジラが東京湾から上陸しています。海岸や河川には近づかないでください。",
  "避難の際は、倒壊のおそれのある建物や電線に注意してください。"];
 gzBroadcast.until=performance.now()+26000;
 gzBroadcast.line=0;
 gzBroadcast.el.style.display="block";
 var textEl=document.getElementById("scBroadcastText");
 var tickEl=document.getElementById("scBroadcastTicker");
 function show(){
  if(textEl)textEl.textContent=lines[gzBroadcast.line%3];
  if(tickEl)tickEl.textContent=
   "死傷者 "+(gzCasualty.dead+gzCasualty.injured)
    .toLocaleString()+"人（死者 "+
   gzCasualty.dead.toLocaleString()+"・負傷者 "+
   gzCasualty.injured.toLocaleString()+
   "）　沿岸部は直ちに避難　海岸・河川に近づかないでください";
  gzBroadcast.line++;
 }
 show();
 clearInterval(gzBroadcast.timer);
 gzBroadcast.timer=setInterval(function(){
  if(performance.now()>gzBroadcast.until||
     !root.classList.contains("open")){
   gzBroadcastEnd();return;
  }
  show();
 },6500);
 try{
  if(window.speechSynthesis){
   window.speechSynthesis.cancel();
   var u=new SpeechSynthesisUtterance(
    "緊急放送。緊急放送。ゴジラが東京湾から上陸しています。"+
    "沿岸部のみなさんは直ちに避難してください。"+
    "繰り返します。ゴジラが東京湾から上陸しています。"+
    "海岸や河川には近づかないでください。");
   u.lang="ja-JP";u.rate=0.90;u.pitch=0.85;u.volume=1;
   var vs=window.speechSynthesis.getVoices()||[];
   for(var vi=0;vi<vs.length;vi++)
    if(vs[vi].lang&&vs[vi].lang.indexOf("ja")===0){
     u.voice=vs[vi];break;}
   window.speechSynthesis.speak(u);
  }
 }catch(e){}
}
function gzBroadcastEnd(){
 clearInterval(gzBroadcast.timer);
 if(gzBroadcast.el)gzBroadcast.el.style.display="none";
 try{if(window.speechSynthesis)
  window.speechSynthesis.cancel();}catch(e){}
}

var cachedOrder=null,cachedOrderKey="";
function drawCity(dt){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 /* v6.62: true-3D town first; painter town as fallback */
 if(!interior&&drawCity3D(dt))return;
 if(typeof gl3!=="undefined"){gl3.on=false;
  if(gl3.canvas)gl3.canvas.style.display="none";}
 ctx.fillStyle="#5d8a4a";ctx.fillRect(0,0,w,h);
 ctx.save();
 if(gz.shake>0.01){
  /* v5.90: a low seismic sway that rolls through the
     town, not frame-to-frame jitter */
  var sh=gz.shake*Math.min(11,TW()*0.16);
  var tNow=performance.now()/1000;
  ctx.translate(Math.sin(tNow*43)*sh+Math.sin(tNow*17.3)*sh*0.6,
                Math.sin(tNow*59+1.7)*sh*0.55);
 }
 // (v5.30: no flat slab -- terrain relief carries the ground)
 /* v6.14: depth order only changes with view/rotation;
    cache it instead of sorting 2,576 tiles every frame
    now that ~1,400 of them carry buildings */
 var orderKey=viewMode+"|"+cam.rot;
 if(!cachedOrder||cachedOrderKey!==orderKey){
  cachedOrder=[];
  for(var y=0;y<H;y++)for(var x=0;x<W;x++)
   cachedOrder.push([depthKey(x+0.5,y+0.5),x,y]);
  cachedOrder.sort(function(a,b){return a[0]-b[0];});
  cachedOrderKey=orderKey;
 }
 var order=cachedOrder;
 /* v5.97 (Shoma 14:51 freeze): at big zoom most of the
    56x46 town is off-screen; drawing every tile/building
    each frame (plus beam + blast) stalled the phone.
    Cull by projected centre with a generous margin so
    tall buildings/trees never pop at the edges. */
 var cullM=TW()*3.2;
 function onScr(x,y){
  var q=proj(x+0.5,y+0.5,elevAt(x+0.5,y+0.5));
  return q[0]>-cullM&&q[0]<w+cullM&&q[1]>-cullM*1.6&&q[1]<h+cullM;
 }
 order.forEach(function(o){if(onScr(o[1],o[2]))drawTile(o[1],o[2]);});
 drawSeaSurface(w,h);
 /* v5.99 (Shoma 15:06): one merged depth list. Buildings,
    trees, station detail, cars, train cars and kaiju all
    draw back-to-front, so a foreground building occludes
    Godzilla and he occludes what is behind him. */
 var actors=updateKaiju(dt);
 updateCars(dt);updateTrain(dt);updateShips(dt);
 gzDrawPrints();
 /* v6.14: plain data records, not a closure per building
    -- 1,400 closures a frame is garbage the phone then
    has to collect mid-destruction */
 var items=[];
 order.forEach(function(o){
  if(!onScr(o[1],o[2]))return;
  var x=o[1],y=o[2],a=tile(x,y);
  if(a.b)items.push({d:o[0],type:"building",x:x,y:y,a:a});
  else if(a.tree&&a.t==="grass")
   items.push({d:o[0],type:"tree",x:x,y:y,a:a});
 });
 items.push({d:depthKey(28.3,28.0),type:"station"});
 cars.forEach(function(car){
  items.push({d:depthKey(car.x,car.y),type:"car",o:car});
 });
 trainCars.forEach(function(tc){
  if(tc.x>-90)items.push({d:depthKey(tc.x,tc.y),
   type:"train",o:tc});
 });
 ships.forEach(function(sh){
  items.push({d:depthKey(sh.x,sh.y),type:"ship",o:sh});
 });
 actors.forEach(function(k){
  items.push({d:depthKey(k.x,k.y),type:"kaiju",o:k});
 });
 items.sort(function(a,b){return a.d-b.d;});
 items.forEach(function(it){
  if(it.type==="building")drawBuilding(it.x,it.y,it.a);
  else if(it.type==="tree"){
   var burn=gzScorchStrength(it.x,it.y);
   if(burn>0.36||gzRubbleStrength(it.x,it.y)>0.45)
    drawCharredTree(it.x,it.y,0.85,Math.max(burn,0.7));
   else drawTree(it.x,it.y,it.a.tree,0.85);
  }
  else if(it.type==="station"){
   drawStationFront();drawStationScorch();
  }
  else if(it.type==="car")drawCar(it.o);
  else if(it.type==="train")drawTrainCar(it.o);
  else if(it.type==="ship")drawShip(it.o);
  else if(it.type==="kaiju"){
   if(it.o.kind==="godzilla"){
    var _gt=tile(Math.floor(it.o.x),Math.floor(it.o.y));
    if(_gt&&(_gt.t==="sea"||_gt.t==="shore")){
     var _wp=proj(it.o.x,it.o.y,elevAt(it.o.x,it.o.y)+2);
     var _wt=performance.now()/1000;
     for(var _wi2=0;_wi2<3;_wi2++){
      var _wr=TW()*(0.95+_wi2*0.62+0.14*Math.sin(_wt*2.4+_wi2*2));
      ctx.lineCap="round";
      for(var _ws=0;_ws<22;_ws++){
       if(gzNoise(_ws*7.7+_wi2*101)<0.36)continue;
       var _wa=_ws/22*6.283+_wt*0.12*(_wi2%2?1:-1);
       var _wr2=_wr*(0.88+0.26*gzNoise(_ws*3.3+_wi2*57));
       ctx.strokeStyle="rgba(232,246,250,"+
        ((0.40-_wi2*0.11)*(0.5+0.5*gzNoise(_ws*5.1))).toFixed(3)+")";
       ctx.lineWidth=Math.max(1,TW()*0.045);
       ctx.beginPath();
       ctx.moveTo(_wp[0]+Math.cos(_wa)*_wr2,
        _wp[1]+Math.sin(_wa)*_wr2*(viewMode==="top"?0.92:0.42));
       ctx.lineTo(_wp[0]+Math.cos(_wa+0.16)*_wr2,
        _wp[1]+Math.sin(_wa+0.16)*_wr2*(viewMode==="top"?0.92:0.42));
       ctx.stroke();
      }
     }
    }
   }
   drawKaijuActor(it.o);
   if(it.o.kind==="godzilla"&&(gz.sink||0)>0.03){
    var _wl=proj(gz.x,gz.y,elevAt(gz.x,gz.y)+2);
    var _envWl=cityEnv();
    /* translucent water over the submerged legs */
    gzSmokeBlob(_wl[0],_wl[1]+TW()*0.10,TW()*1.45,TW()*0.52,
     731,0.20*Math.min(1,gz.sink*3)*(gz.sink>1?0.35:1),
     _envWl.night>0.5?"26,70,110":"52,130,180",0.4);
    gzSmokeBlob(_wl[0]-gz.hx*TW()*1.7,_wl[1]-gz.hy*TW()*0.8,
     TW()*1.1,TW()*0.4,733,0.26*Math.min(1,gz.sink*3),
     _envWl.night>0.5?"26,70,110":"52,130,180",0.4);
    /* foam collar where the legs break the surface */
    ctx.lineCap="round";
    var _wt3=performance.now()/1000;
    for(var _ci3=0;_ci3<26;_ci3++){
     if(gzNoise(_ci3*6.1+Math.floor(_wt3*2)*17)<0.34)continue;
     var _ca=_ci3/26*6.283+_wt3*0.25;
     var _cr=TW()*(1.05+0.30*gzNoise(_ci3*3.7));
     ctx.strokeStyle="rgba(235,247,250,"+
      (0.5*Math.min(1,gz.sink*3)*(0.5+0.5*gzNoise(_ci3*5.3))).toFixed(3)+")";
     ctx.lineWidth=Math.max(1,TW()*0.05);
     ctx.beginPath();
     ctx.moveTo(_wl[0]+Math.cos(_ca)*_cr,
      _wl[1]+Math.sin(_ca)*_cr*(viewMode==="top"?0.92:0.42));
     ctx.lineTo(_wl[0]+Math.cos(_ca+0.15)*_cr,
      _wl[1]+Math.sin(_ca+0.15)*_cr*(viewMode==="top"?0.92:0.42));
     ctx.stroke();
    }
   }
  }
 });
 gzDrawFire();gzDrawDebris();kaijuLabels(actors);
 var env=cityEnv();
 drawCityEnv(w,h,env,order,onScr);gzHeliDraw();
 drawSkyClouds(w,h,dt);
 if(cam.zoom>0.32){
  drawLabel(36.5,30.2,elevAt(36.5,30.2)+6,"海岸通り");
  drawLabel(34.5,29.2,elevAt(34.5,29.2)+10,"さくら坂");
  drawLabel(32.5,32.5,elevAt(32.5,32.5)+6,"港町通り");
  drawLabel(30.5,22.6,elevAt(30.5,22.6)+16,"雁耕坂");
  drawLabel(17.5+DX,5.2+DY,elevAt(17.5+DX,5.2+DY)+12,"湾岸坂上");
  drawLabel(22.5+DX,2.2+DY,elevAt(22.5+DX,2.2+DY)+34,"湾岸マンション");
  drawLabel(27.5,32.6,elevAt(27.5,32.6)+42,"港の丘");
  drawLabel(28.3,26.0,elevAt(28.3,26.0)+8,"東口ロータリー");
  drawLabel(43.5,4.5,60,"湾岸倉庫群");
  drawLabel(3.5,16.2,40,"西湾岸");
  drawLabel(7.5,24.5,36,"芝浦");
  drawLabel(8.5,31.5,36,"品川");
  drawLabel(36.5,34.5,30,"豊洲");
  drawLabel(39.5,28.2,36,"月島");
  drawLabel(41,44.5,24,"湾岸緑地公園");
  drawLabel(20,39.5,24,"隅田川");
  drawLabel(40,17.5,40,"湾岸線");
  drawLabel(84,34,34,"有明");
  drawLabel(112,44,34,"お台場");
  drawLabel(64,60,30,"晴海");
  drawLabel(104,66,30,"東京港");
  drawLabel(100,84,10,"東京湾");
  drawLabel(52,86,10,"東京湾");
 }
 ctx.restore();
 drawGrain(w,h);
}
/* ---------- interior (dollhouse) ---------- */
/* v6.15 (Shoma 2026-12-15 19:15): a simple interior with
   Keanu walking around it while the house is open. His
   update lives inside drawInterior, which only runs while
   the interior is on screen (and the city loop itself
   stops when the city closes), so he costs nothing the
   rest of the time. The room rotates (drag / twist /
   buttons): rotation turns the room plane itself, so the
   back walls, furniture faces and depth order all follow
   the viewing angle instead of the picture just spinning. */
function roomProjFactory(w,h){
 /* v6.55 (Shoma 22:33): the room was crushed into the
    top half with dark blank below -- scale came from
    width alone and the origin sat at h*0.24. Now the
    projected room bounds (floor + wall tops, at the
    current rotation) are fitted into the stage between
    the buttons and the name plate, centred, one scale
    for room, furniture and Keanu alike. */
 var co=Math.cos(roomRot),si=Math.sin(roomRot);
 function unit(x,y,z){
  var dx=x-3,dy=y-3,rx=dx*co-dy*si,ry=dx*si+dy*co;
  return [(rx-ry),(rx+ry)*0.5-(z||0)*0.92];}
 var mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;
 [[0,0,0],[6,0,0],[6,6,0],[0,6,0],
  [0,0,3.1],[6,0,3.1],[6,6,3.1],[0,6,3.1]].forEach(function(q){
  var u=unit(q[0],q[1],q[2]);
  mnx=Math.min(mnx,u[0]);mxx=Math.max(mxx,u[0]);
  mny=Math.min(mny,u[1]);mxy=Math.max(mxy,u[1]);});
 var availW=Math.max(120,w-6),availH=Math.max(160,h-122);
 var s=Math.min(availW/(mxx-mnx),availH/(mxy-mny));
 var ox=w/2-(mnx+mxx)/2*s;
 var oy=58+availH/2-(mny+mxy)/2*s;
 var P=function(x,y,z){
  var u=unit(x,y,z);return [ox+u[0]*s,oy+u[1]*s];};
 P.s=s;
 return P;
}
function roomViewerDir(){
 /* direction toward the viewer, in room axes (unnormalised) */
 var co=Math.cos(roomRot),si=Math.sin(roomRot);
 return [co+si,co-si];
}
/* furniture footprints Keanu steers around, per building kind */
var ROOM_OBSTACLES={
 R:[[0.3,0.3,1.4,2.1],[3.9,0.3,1.8,0.65],[2.3,2.7,1.4,0.9],
    [2.05,2.95,0.45,0.45],[3.85,2.95,0.45,0.45],[0.3,4.35,2.0,0.85],
    [5.35,3.55,0.2,1.45],[0.25,3.0,0.4,1.0],[4.4,3.9,1.0,1.0]],
 C:[[0.3,0.15,5.2,0.35],[0.4,0.75,4.6,0.9],
    [0.8,1.95,0.5,0.5],[1.85,1.95,0.5,0.5],[2.9,1.95,0.5,0.5],
    [3.95,1.95,0.5,0.5],[0.5,3.6,1.5,1.0],[3.4,3.8,1.5,1.0]],
 I:[[0.4,0.5,3.3,2.15],[3.9,0.6,1.7,1.2],[1.2,3.8,3.8,0.8]]};
function roomPointFree(kind,x,y,r){
 if(x<0.45||x>5.55||y<0.45||y>5.55)return false;
 var obs=ROOM_OBSTACLES[kind]||[];
 for(var i=0;i<obs.length;i++){var o=obs[i];
  if(x>o[0]-r&&x<o[0]+o[2]+r&&y>o[1]-r&&y<o[1]+o[3]+r)return false;}
 return true;
}
function updateInteriorPerson(kind,dt){
 var p=interiorPerson;
 if(!p)p=interiorPerson={x:3.1,y:5.25,tx:3.1,ty:5.25,
  heading:-Math.PI/2,phase:0,pause:0.6,stuck:0,lx:3.1,ly:5.25,
  moving:false};
 dt=Math.min(dt||0.016,0.05);
 if(p.pause>0){p.pause-=dt;p.moving=false;return p;}
 var dx=p.tx-p.x,dy=p.ty-p.y,dist=Math.hypot(dx,dy);
 if(dist<0.12){
  p.pause=0.8+Math.random()*2.2;p.moving=false;
  for(var tries=0;tries<24;tries++){
   var nx=0.6+Math.random()*4.8,ny=0.6+Math.random()*4.8;
   if(roomPointFree(kind,nx,ny,0.34)){p.tx=nx;p.ty=ny;break;}}
  return p;
 }
 var vx=dx/dist,vy=dy/dist;
 var obs=ROOM_OBSTACLES[kind]||[],R=0.34;
 for(var i=0;i<obs.length;i++){var o=obs[i];
  var cx=Math.max(o[0],Math.min(o[0]+o[2],p.x));
  var cy=Math.max(o[1],Math.min(o[1]+o[3],p.y));
  var ax=p.x-cx,ay=p.y-cy,ad=Math.hypot(ax,ay);
  if(ad<R){
   if(ad<0.001){ax=0;ay=1;ad=1;}
   var push=(R-ad)/R*1.6;vx+=ax/ad*push;vy+=ay/ad*push;}}
 var vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;
 var dh=Math.atan2(vy,vx)-p.heading;
 while(dh>Math.PI)dh-=Math.PI*2;
 while(dh<=-Math.PI)dh+=Math.PI*2;
 p.heading+=Math.max(-2.6*dt,Math.min(2.6*dt,dh));
 var speed=0.62*(Math.abs(dh)>1.2?0.35:1);
 var nx2=p.x+Math.cos(p.heading)*speed*dt;
 var ny2=p.y+Math.sin(p.heading)*speed*dt;
 /* slide along furniture instead of entering it */
 if(roomPointFree(kind,nx2,p.y,0.26))p.x=nx2;
 if(roomPointFree(kind,p.x,ny2,0.26))p.y=ny2;
 p.moving=true;p.phase+=dt*speed*7.5;
 p.stuck+=dt;
 if(p.stuck>1.6){
  if(Math.hypot(p.x-p.lx,p.y-p.ly)<0.05){p.tx=p.x;p.ty=p.y;p.pause=0.1;}
  p.lx=p.x;p.ly=p.y;p.stuck=0;
 }
 return p;
}
/* v6.55 (Shoma 22:33): the 3D Constantine himself in
   the room. Frames are rendered from the actual
   person5 model (Walking + Idle clips, 16 directions)
   into hv-keanu-room-b64.js, lazy-loaded on first
   interior open; depth-sorted with the furniture like
   everything else. The flat drawing below is only the
   fallback while the sheet loads / if it fails. */
var keanuSheet=null,keanuSheetState=0;
function keanuSheetLoad(){
 if(keanuSheetState)return;keanuSheetState=1;
 function use(b64){
  var img=new Image();
  img.onload=function(){keanuSheet=img;};
  img.src="data:image/png;base64,"+b64;
 }
 if(window.HV_KEANU_ROOM_B64){use(window.HV_KEANU_ROOM_B64);return;}
 if(typeof fetch!=="function")return;
 fetch("hv-keanu-room-b64.js?v=661").then(function(r){
  if(!r.ok)throw new Error(r.status);return r.text();
 }).then(function(t){
  (0,eval)(t);
  if(window.HV_KEANU_ROOM_B64)use(window.HV_KEANU_ROOM_B64);
 }).catch(function(){});
}
function drawKeanu3D(P,s,v,p){
 if(!keanuSheet){keanuSheetLoad();return false;}
 var feet=P(p.x,p.y,0);
 var viewAng=Math.atan2(v[1],v[0]);
 var rel=p.heading-viewAng;
 while(rel>Math.PI)rel-=Math.PI*2;
 while(rel<=-Math.PI)rel+=Math.PI*2;
 /* sheet columns: 0 = facing viewer, then turning */
 var dir=((Math.round(-rel/(Math.PI*2)*16)%16)+16)%16;
 var row=p.moving?1+(Math.floor(p.phase/Math.PI*4)%8):0;
 /* v6.56 (Shoma 22:54「キアヌちっさ」): he read tiny
    against the furniture, so the figure is drawn
    ~1.52x larger, shadow included. */
 var u=s*0.92*1.52;
 var dh=1.86*u*(144/132),dw=dh*72/108;
 ctx.fillStyle="rgba(0,0,0,.30)";ctx.beginPath();
 ctx.ellipse(feet[0],feet[1]+2,0.30*u,0.10*u,0,0,7);ctx.fill();
 ctx.drawImage(keanuSheet,dir*72,row*108,72,108,
  feet[0]-dw/2,feet[1]-dh*(138/144),dw,dh);
 return true;
}
function drawKeanu(P,s,v,p){
 if(drawKeanu3D(P,s,v,p))return;
 /* Constantine: black long coat, white shirt, loosened
    black tie, short black hair, light stubble. Drawn in
    screen space at his projected feet; shirt/tie/face
    only show when he faces the viewer. */
 var feet=P(p.x,p.y,0);
 var ahead=P(p.x+Math.cos(p.heading),p.y+Math.sin(p.heading),0);
 var flip=(ahead[0]-feet[0])<0?-1:1;
 var front=(Math.cos(p.heading)*v[0]+Math.sin(p.heading)*v[1])/2;
 var u=s*0.92*1.52; /* px per metre, vertical (v6.56: bigger, as above) */
 var swing=p.moving?Math.sin(p.phase):0;
 var bob=p.moving?Math.abs(Math.cos(p.phase))*0.03*u
                 :Math.sin(performance.now()/900)*0.006*u;
 var hipY=feet[1]-0.92*u-bob,shY=feet[1]-1.52*u-bob;
 var headY=feet[1]-1.70*u-bob;
 function X(off){return feet[0]+off*u*flip;}
 ctx.fillStyle="rgba(0,0,0,.28)";ctx.beginPath();
 ctx.ellipse(feet[0],feet[1]+2,0.30*u,0.10*u,0,0,7);ctx.fill();
 var leg,arm;
 for(leg=-1;leg<=1;leg+=2){
  var sw=swing*leg*0.30;
  var footX=X(0.10*leg+sw);
  var footY=feet[1]-(p.moving?Math.max(0,swing*leg)*0.07*u:0);
  ctx.strokeStyle="#23232a";ctx.lineWidth=Math.max(3,0.13*u);
  ctx.lineCap="round";ctx.beginPath();
  ctx.moveTo(X(0.09*leg),hipY);
  ctx.lineTo(X(0.09*leg+sw*0.4),feet[1]-0.48*u-bob*0.5);
  ctx.lineTo(footX,footY-2);ctx.stroke();
  ctx.fillStyle="#141416";ctx.beginPath();
  ctx.ellipse(footX+0.05*u*flip,footY-1,0.11*u,0.045*u,0,0,7);
  ctx.fill();
 }
 /* long coat, tails swinging behind him */
 var coatSwing=p.moving?-swing*0.05:0;
 ctx.fillStyle="#1d1d22";ctx.beginPath();
 ctx.moveTo(X(-0.24),shY);ctx.lineTo(X(0.24),shY);
 ctx.lineTo(X(0.30+coatSwing),feet[1]-0.42*u-bob);
 ctx.lineTo(X(0.10),feet[1]-0.50*u-bob);
 ctx.lineTo(X(-0.10),feet[1]-0.50*u-bob);
 ctx.lineTo(X(-0.30+coatSwing),feet[1]-0.42*u-bob);
 ctx.closePath();ctx.fill();
 ctx.strokeStyle="rgba(0,0,0,.5)";ctx.lineWidth=1;ctx.stroke();
 if(front>-0.25){
  ctx.globalAlpha=Math.min(1,(front+0.25)/0.75);
  ctx.fillStyle="#e8e4da";ctx.beginPath();
  ctx.moveTo(X(-0.13),shY+0.02*u);ctx.lineTo(X(0.13),shY+0.02*u);
  ctx.lineTo(X(0.05),hipY+0.06*u);ctx.lineTo(X(-0.05),hipY+0.06*u);
  ctx.closePath();ctx.fill();
  ctx.fillStyle="#15151a";ctx.beginPath(); /* loosened tie */
  ctx.moveTo(X(-0.035),shY+0.10*u);ctx.lineTo(X(0.035),shY+0.10*u);
  ctx.lineTo(X(0.055+swing*0.02),hipY-0.02*u);
  ctx.lineTo(X(-0.01),hipY+0.03*u);
  ctx.closePath();ctx.fill();
  ctx.globalAlpha=1;
 }
 for(arm=-1;arm<=1;arm+=2){
  var asw=-swing*arm*0.26;
  var handX=X(0.30*arm+asw),handY=feet[1]-0.86*u-bob;
  ctx.strokeStyle="#1d1d22";ctx.lineWidth=Math.max(3,0.11*u);
  ctx.lineCap="round";ctx.beginPath();
  ctx.moveTo(X(0.23*arm),shY+0.05*u);
  ctx.lineTo(X(0.29*arm+asw*0.4),feet[1]-1.16*u-bob);
  ctx.lineTo(handX,handY);ctx.stroke();
  ctx.fillStyle="#e0b896";ctx.beginPath();
  ctx.arc(handX,handY,0.055*u,0,7);ctx.fill();
 }
 /* head: hair cap over the face, stubble on the jaw */
 ctx.fillStyle="#17171c";ctx.beginPath();
 ctx.ellipse(feet[0],headY-0.03*u,0.12*u,0.13*u,0,0,7);ctx.fill();
 ctx.fillStyle="#e0b896";ctx.beginPath();
 ctx.ellipse(feet[0],headY+0.035*u,0.105*u,0.115*u,0,0,7);ctx.fill();
 if(front>-0.4){
  ctx.fillStyle="rgba(70,58,48,.45)";ctx.beginPath();
  ctx.ellipse(feet[0],headY+0.085*u,0.09*u,0.06*u,0,0,Math.PI);
  ctx.fill();
 }
 if(front>0.15){
  ctx.fillStyle="#26221e";
  ctx.beginPath();
  ctx.arc(X(-0.045),headY+0.01*u,Math.max(1,0.014*u),0,7);ctx.fill();
  ctx.beginPath();
  ctx.arc(X(0.045),headY+0.01*u,Math.max(1,0.014*u),0,7);ctx.fill();
 }
}
function drawInterior(dt){
 if(typeof gl3!=="undefined"){gl3.on=false;
  if(gl3.canvas)gl3.canvas.style.display="none";}
 var w=canvas.clientWidth,h=canvas.clientHeight;
 var _bg=ctx.createLinearGradient(0,0,0,h);
 _bg.addColorStop(0,"#39424f");_bg.addColorStop(1,"#20262f");
 ctx.fillStyle=_bg;ctx.fillRect(0,0,w,h);
 var b=interior.b,P=roomProjFactory(w,h),v=roomViewerDir();
 var s=P.s;
 var person=updateInteriorPerson(b.kind,dt);
 function poly2(pts,fill){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,.25)";ctx.lineWidth=1;ctx.stroke();}
 /* furniture and Keanu are depth-sorted together, so he
    passes behind the table and in front of the bed, and
    rotating the room reorders them correctly */
 var items=[];
 function item(cx,cy,fn){
  items.push({d:(cx-3)*v[0]+(cy-3)*v[1],fn:fn});}
 function box(x,y,ww,d,hh,c1,c2,c3){
  item(x+ww/2,y+d/2,function(){
   var A=P(x,y,hh),B=P(x+ww,y,hh),C=P(x+ww,y+d,hh),D=P(x,y+d,hh);
   var A0=P(x,y,0),B0=P(x+ww,y,0),C0=P(x+ww,y+d,0),D0=P(x,y+d,0);
   if(v[1]>0.001)poly2([D,C,C0,D0],c1);            /* south face */
   if(v[1]<-0.001)poly2([A,B,B0,A0],shade(c1,0.82)); /* north face */
   if(v[0]>0.001)poly2([B,C,C0,B0],c2);            /* east face */
   if(v[0]<-0.001)poly2([A,D,D0,A0],shade(c2,0.82)); /* west face */
   poly2([A,B,C,D],c3);});}
 // dollhouse base: the room sits on a wooden plinth
 // with a soft shadow, so portrait screens are not
 // half empty darkness around a small room
 var _base=[P(-0.55,-0.55,0),P(6.55,-0.55,0),
            P(6.55,6.55,0),P(-0.55,6.55,0)];
 ctx.fillStyle="rgba(0,0,0,.18)";ctx.beginPath();
 ctx.ellipse(w/2,_base[2][1]+14,w*0.44,16,0,0,7);ctx.fill();
 poly2(_base.map(function(q){return [q[0],q[1]+14];}),"#4a3826");
 poly2([_base[3],_base[2],
        [_base[2][0],_base[2][1]+14],[_base[3][0],_base[3][1]+14]],"#5d4630");
 poly2(_base,"#6d543a");
 // floor, with plank lines that turn with the room
 poly2([P(0,0,0),P(6,0,0),P(6,6,0),P(0,6,0)],
   b.kind==="I"?"#8a8d90":b.kind==="C"?"#9a7a54":"#b08c5e");
 ctx.strokeStyle="rgba(0,0,0,.14)";ctx.lineWidth=1;
 for(var g=1;g<6;g++){
  var ga=P(g,0,0),gb=P(g,6,0),gc=P(0,g,0),gd=P(6,g,0);
  ctx.beginPath();ctx.moveTo(ga[0],ga[1]);ctx.lineTo(gb[0],gb[1]);
  ctx.moveTo(gc[0],gc[1]);ctx.lineTo(gd[0],gd[1]);ctx.stroke();}
 // back walls only (cutaway): whichever two sides face away
 var walls=[
  {n:[0,-1],a:[0,0],b:[6,0],c:"#e6dcc8",side:"N"},
  {n:[0,1],a:[0,6],b:[6,6],c:"#e2d4bc",side:"S"},
  {n:[-1,0],a:[0,0],b:[0,6],c:"#d8cbb2",side:"W"},
  {n:[1,0],a:[6,0],b:[6,6],c:"#cfc0a2",side:"E"}];
 walls.forEach(function(wall){
  if(wall.n[0]*v[0]+wall.n[1]*v[1]>=-0.001)return;
  poly2([P(wall.a[0],wall.a[1],0),P(wall.b[0],wall.b[1],0),
         P(wall.b[0],wall.b[1],3.1),P(wall.a[0],wall.a[1],3.1)],wall.c);
  if(wall.side==="N"){
   poly2([P(3.7,0,1.1),P(5.4,0,1.1),P(5.4,0,2.5),P(3.7,0,2.5)],"#a8cfe0");
   poly2([P(0.7,0,1.3),P(1.9,0,1.3),P(1.9,0,2.4),P(0.7,0,2.4)],
     b.kind==="C"?"#c0392b":"#3a6a8a");
  }else if(wall.side==="S"){
   poly2([P(2.6,6,0),P(3.5,6,0),P(3.5,6,2.2),P(2.6,6,2.2)],"#7a5a38");
   var knob=P(3.35,6,1.05);
   ctx.fillStyle="#c8a23c";ctx.beginPath();
   ctx.arc(knob[0],knob[1],3,0,7);ctx.fill();
  }else if(wall.side==="E"){
   poly2([P(6,2.2,1.2),P(6,3.8,1.2),P(6,3.8,2.4),P(6,2.2,2.4)],"#a8cfe0");
  }else{
   poly2([P(0,2.0,1.3),P(0,3.2,1.3),P(0,3.2,2.4),P(0,2.0,2.4)],"#3a6a8a");
  }
 });
 // pendant lamp glow under everything standing
 var lp=P(4.2,4.2,3.1),lb=P(4.2,4.2,2.35);
 var _lampG=ctx.createRadialGradient(lb[0],lb[1]+s*0.18,2,
  lb[0],lb[1]+s*0.18,s*1.7);
 _lampG.addColorStop(0,"rgba(255,222,150,.34)");
 _lampG.addColorStop(1,"rgba(255,222,150,0)");
 ctx.fillStyle=_lampG;ctx.beginPath();
 ctx.arc(lb[0],lb[1]+s*0.18,s*1.7,0,7);ctx.fill();
 if(b.kind==="R"){
  poly2([P(1.9,2.5,0.01),P(4.6,2.5,0.01),P(4.6,4.6,0.01),P(1.9,4.6,0.01)],"#7a4a42"); // rug
  box(0.3,0.3,1.4,2.1,0.55,"#7a8aa0","#93a5ba","#e8e2d2");       // bed
  box(0.34,1.15,1.32,1.2,0.60,"#44557a","#54688f","#5d74a0");     // blanket
  box(0.45,0.4,1.1,0.55,0.68,"#c8d4e2","#dbe6f0","#f4f6f8");     // pillow
  box(3.9,0.3,1.8,0.65,0.9,"#8a9296","#a8b0b4","#c8ced2");       // kitchen
  box(4.15,0.42,0.7,0.4,0.92,"#5a6066","#6a7076","#3c4248");      // sink
  box(2.3,2.7,1.4,0.9,0.72,"#7a5a38","#8f6c44","#a87f52");       // table
  box(2.05,2.95,0.45,0.45,0.46,"#6a4c2e","#7d5a38","#8f6c44");   // chair
  box(3.85,2.95,0.45,0.45,0.46,"#6a4c2e","#7d5a38","#8f6c44");
  box(0.3,4.35,2.0,0.85,0.45,"#5a6a72","#6d7f88","#80929b");     // sofa seat
  box(0.3,4.95,2.0,0.25,0.85,"#4c5a62","#5d6f78","#6d7f88");     // sofa back
  box(0.3,4.35,0.25,0.85,0.68,"#4c5a62","#5d6f78","#6d7f88");    // arms
  box(2.05,4.35,0.25,0.85,0.68,"#4c5a62","#5d6f78","#6d7f88");
  box(5.35,3.55,0.16,1.45,1.05,"#2c2c30","#3a3a40","#222226");   // TV
  box(5.30,3.65,0.05,1.25,0.92,"#9fc4d8","#b8d8e8","#8ab4c8");   // screen
  box(0.25,3.0,0.4,1.0,1.8,"#6a4c2e","#7d5a38","#8f6c44");       // shelf
  for(var i=0;i<4;i++)box(0.32,3.08+i*0.24,0.36,0.18,1.45,
    ["#a83a2e","#2e5a8a","#3a7a4a","#c8a23c"][i],"#888","#aaa");
  // easel by the window (Toride / Geidai flavour)
  item(4.9,4.35,function(){
   var e1=P(4.6,4.9,0),e2=P(5.3,4.2,0),e3=P(4.95,4.55,1.7);
   ctx.strokeStyle="#7a5a38";ctx.lineWidth=4;
   ctx.beginPath();ctx.moveTo(e1[0],e1[1]);ctx.lineTo(e3[0],e3[1]);
   ctx.lineTo(e2[0],e2[1]);ctx.stroke();
   poly2([P(4.45,4.75,0.65),P(5.35,3.95,0.65),P(5.35,3.95,1.65),P(4.45,4.75,1.65)],"#e8e2d2");
   poly2([P(4.62,4.62,0.85),P(5.18,4.12,0.85),P(5.18,4.12,1.45),P(4.62,4.62,1.45)],"#7a9a6a");});
 }else if(b.kind==="C"){
  box(0.3,0.15,5.2,0.35,2.1,"#5a4030","#6d4e38","#7d5a44");      // back shelf
  for(var j=0;j<12;j++)box(0.55+j*0.42,0.22,0.16,0.16,1.35+((j*37)%3)*0.14,
    ["#3a7a4a","#a83a2e","#c8a23c","#2e5a8a"][j%4],"#888","#aaa"); // bottles
  box(0.4,0.75,4.6,0.9,1.05,"#6a4c2e","#7d5a38","#a87f52");      // counter
  for(var i2=0;i2<4;i2++)box(0.8+i2*1.05,1.95,0.5,0.5,0.72,
    "#8a2e2e","#a83a34","#c04a40");                               // stools
  box(0.5,3.6,1.5,1.0,0.72,"#7a5a38","#8f6c44","#a87f52");       // tables
  box(3.4,3.8,1.5,1.0,0.72,"#7a5a38","#8f6c44","#a87f52");
  // red lanterns
  [1.4,3.0,4.6].forEach(function(lx){
   item(lx,2.6,function(){
    var q=P(lx,2.6,2.45);
    ctx.fillStyle="#c0392b";ctx.beginPath();
    ctx.ellipse(q[0],q[1],13,17,0,0,7);ctx.fill();
    ctx.fillStyle="#f2ead8";ctx.font="13px DotGothic16,sans-serif";
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillText("酒",q[0],q[1]);});});
 }else{
  for(var k=0;k<5;k++)box(0.4+(k%3)*1.15,0.5+Math.floor(k/3)*1.15,1.0,1.0,
    0.85+(k%2)*0.35,"#a87f52","#bc9668","#cfa878");               // crates
  box(3.9,0.6,1.7,1.2,1.5,"#5a6a72","#6d7f88","#80929b");        // machine
  box(1.2,3.8,3.8,0.8,0.62,"#4c4f55","#5d6066","#33363c");       // conveyor
  box(2.0,3.95,0.6,0.5,1.05,"#c8a23c","#dcba54","#ecd27a");
  box(3.6,3.95,0.6,0.5,1.05,"#a87f52","#bc9668","#cfa878");
 }
 item(person.x,person.y,function(){drawKeanu(P,s,v,person);});
 items.sort(function(a,b2){return a.d-b2.d;});
 items.forEach(function(it){it.fn();});
 // pendant lamp itself hangs above everyone's head
 ctx.strokeStyle="#333";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(lp[0],lp[1]);ctx.lineTo(lb[0],lb[1]);ctx.stroke();
 ctx.fillStyle="#ffd98a";ctx.beginPath();
 ctx.arc(lb[0],lb[1]+s*0.1,Math.max(5,s*0.17),0,7);ctx.fill();
 // name plate
 ctx.font="17px DotGothic16,sans-serif";ctx.textAlign="left";ctx.textBaseline="top";
 var title=b.name+"（"+({R:"住宅",C:"商業",I:"工業"}[b.kind])+" Lv"+b.level+"）";
 var tw=ctx.measureText(title).width+16;
 ctx.fillStyle="rgba(16,20,28,.82)";ctx.fillRect(8,h-44,tw,30);
 ctx.fillStyle="#f2ead8";ctx.fillText(title,16,h-38);
}
/* ---------- loop / input ---------- */
function resize(){
 var r=stage.getBoundingClientRect();
 if(!(r.width>0&&r.height>0))return;
 /* v6.63 (Shoma 2026-12-16 00:07): 0.62x backing made
    the true-3D town a smear of huge pixels. Render at
    device resolution (capped by total pixels so the
    phone keeps up); the era look lives in the models
    and colours, not in a crushed framebuffer. */
 var scale=Math.min(2,window.devicePixelRatio||1,
  Math.sqrt(2800000/Math.max(1,r.width*r.height)));
 scale=Math.max(1,scale);
 canvas.width=Math.max(160,Math.round(r.width*scale));
 canvas.height=Math.max(160,Math.round(r.height*scale));
 ctx.setTransform(canvas.width/r.width,0,0,canvas.height/r.height,0,0);
 viewW=r.width;viewH=r.height;
 /* v5.91 (Shoma 14:27): labels were crushed and unreadable.
    v5.93 (Shoma 14:34): reverse-zoom makes the text smaller
    on screen, so 1 backing pixel per CSS pixel still crushes
    it on a retina phone. The label layer alone is rasterised
    at device resolution (up to 3x, capped by total backing
    pixels); coordinates stay in CSS pixels via the transform,
    so only the glyphs get sharper. City stays chunky 0.62. */
 var labelScale=Math.min(3,window.devicePixelRatio||1,
  Math.sqrt(3000000/Math.max(1,r.width*r.height)));
 labelScale=Math.max(1,labelScale);
 labelCanvas.width=Math.max(160,Math.round(r.width*labelScale));
 labelCanvas.height=Math.max(160,Math.round(r.height*labelScale));
 lctx.setTransform(labelCanvas.width/r.width,0,0,labelCanvas.height/r.height,0,0);
 lctx.imageSmoothingEnabled=true;
}
var lastDrawT=0,cityLoopOn=false;
function scheduleFrame(){
 if(cityLoopOn)return; /* v5.86: never two loops */
 cityLoopOn=true;raf=requestAnimationFrame(frame);
}
function frame(now){
 cityLoopOn=false;
 if(!root.classList.contains("open"))return;
 /* v5.97 (Shoma 14:51 freeze): schedule the NEXT frame
    before drawing, and guard the draw -- previously any
    throw (or a long blast frame) meant scheduleFrame()
    was never reached and the city froze for good. */
 scheduleFrame();
 try{ frameDraw(now); }catch(e){
  if(!frame._errLogged){frame._errLogged=true;
   if(window.console)console.warn("city frame",e);}
 }
}
/* v6.05 (Shoma 2026-12-15 17:41): rotating to landscape
   squeezed the city and left the bottom empty. iOS can
   fire resize before the new layout settles, and the old
   code then kept a backing store sized for the portrait
   stage, mapped onto the landscape box. Re-measure from
   the stage itself: a ResizeObserver, orientation and
   visual-viewport changes, and a cheap per-frame check
   all funnel into resize(), so the canvas always matches
   the box it is actually drawn in. */
var resizeQueued=false;
function queueResize(){
 if(resizeQueued||!root.classList.contains("open"))return;
 resizeQueued=true;
 requestAnimationFrame(function(){resizeQueued=false;
  if(root.classList.contains("open"))resize();});
}
if(window.ResizeObserver){
 new ResizeObserver(queueResize).observe(stage);
}
window.addEventListener("orientationchange",function(){
 queueResize();setTimeout(queueResize,60);setTimeout(queueResize,300);});
if(window.visualViewport)
 window.visualViewport.addEventListener("resize",queueResize);
function frameDraw(now){
 if(Math.abs(stage.clientWidth-viewW)>1||
    Math.abs(stage.clientHeight-viewH)>1)resize();
 /* v5.84: 30fps cap -- the whole town + kaiju at 60fps on
    top of the 3D world crashed Safari; chunky era screen
    reads the same at 30 */
 if(now-lastDrawT<33){return;} /* next frame already scheduled by frame() */
 lastDrawT=now;
 var dt=Math.min(0.05,(now-lastT)/1000||0.016);lastT=now;
 tiles.forEach(function(a){if(a.b&&a.b.grow<1)a.b.grow=Math.min(1,a.b.grow+dt*0.55);});
 var _sec=Math.floor(now/1000);
 if(_sec!==frameDraw._sec){frameDraw._sec=_sec;
  if(!interior)updateStatus();}
 pendingLabels=[];
 if(interior){drawInterior(dt);drawLabels();}else{drawCity(dt);drawLabels();}
}
function centerCam(){
 var r=stage.getBoundingClientRect();
 /* v6.63 (Shoma 2026-12-16 00:09): the start viewpoint
    is from the Tokyo Bay side -- eye out over the
    water to the south-east, looking across the shore
    into the town, so Godzilla lands toward the city
    in front of the viewer. */
 cam.zoom=viewMode==="top"
  ?Math.max(0.34,Math.min(0.62,r.width/760))
  :Math.max(0.42,Math.min(0.72,r.width/640));
 if(typeof gl3!=="undefined"){
  gl3.tx=86;gl3.ty=57;
  gl3.az=viewMode==="top"?0:0.38;
  var focal=(r.height/2)/Math.tan(0.34);
  var pxPerTile=viewMode==="top"?56*cam.zoom:46*cam.zoom;
  gl3.dist=Math.max(10,Math.min(160,focal/
   Math.max(2,pxPerTile)));
  gl3.camInit=true;gl3.camView=viewMode;
  cam.rot=(viewMode==="top"?0:Math.PI/4)-gl3.az;
 }
 cam.ox=0;cam.oy=0;
 var c=proj(86,57,0);
 cam.ox+=r.width/2-c[0];cam.oy+=r.height/2-c[1];
}
window.openSimCity=function(){
 window.__damplowCityOpen=true; /* v5.84: pause 3D world behind city */
 /* v5.86: fully stop the world render loop while the
    city is up (state saved inside the world) */
 if(window.HVWorld&&HVWorld.setActive)HVWorld.setActive(false);
 /* v5.94 (Shoma 14:41): opening the city must NOT stop
    the music. The 3D world render loop above still stops
    (one heavy thing at a time), but the BGM keeps playing
    over the city. Godzilla's own duck (roar -> silence ->
    theme) is a separate source and still applies. The
    close handler still releases any stale "city" duck
    left by an older version. */
 root.classList.add("open");document.body.style.overflow="hidden";
 var gb=document.getElementById("globalverbadge");if(gb)gb.style.display="none"; /* v5.28 (Shoma): no version badge at SimCity bottom-right */
 resize();centerCam();gzEnsureCtx();gzLoadAudio();
 if(gz.omenT>=0){
  gzBgmStop(true); /* reopening mid-omen: still no town music */
 }else if(gz.themeOn&&gz.mode!=="absent"&&gz.mode!=="leave"){
  gzBgmStop(true);gzThemeStart();
 }
 msg=msg||"";
 syncTools();updateStatus();lastT=performance.now();
 cancelAnimationFrame(raf);cityLoopOn=false;scheduleFrame();
};
function closeSimCity(){
 window.__damplowCityOpen=false;
 if(typeof resetGesture==="function")resetGesture();
 root.classList.remove("open");document.body.style.overflow="";
 var gb=document.getElementById("globalverbadge");if(gb)gb.style.display="";
 cancelAnimationFrame(raf);cityLoopOn=false;gzStopAudio(true);save();
 /* v5.86 (stability first): leaving the city releases
    its heavy leftovers instead of holding them next to
    the 3D world -- particles/debris/dust/fire/prints
    cleared, buffer sounds stopped, both canvas backing
    stores shrunk (resize() on open restores them), and
    the world loop resumes only if home is showing. */
 gzDebris.length=0;gzDust.length=0;gzFire.length=0;gzPrints.length=0;
 gzAudio.sources.slice().forEach(function(src){try{src.stop();}catch(e){}});
 gzAudio.sources.length=0;
 canvas.width=canvas.height=1;
 labelCanvas.width=labelCanvas.height=1;
 var home=document.getElementById("view-home");
 if(window.HVWorld&&HVWorld.setActive)
  HVWorld.setActive(!!(home&&home.classList.contains("active")));
 if(window.HVBGM&&HVBGM.duckForGodzilla)HVBGM.duckForGodzilla(false,"city");
}
document.getElementById("scClose").addEventListener("click",closeSimCity);
document.getElementById("scBack").addEventListener("click",function(){
 interior=null;root.classList.remove("interior");
 msg="街に戻った";updateStatus();});
document.getElementById("scRotL").addEventListener("click",function(){roomRot-=Math.PI/12;});
document.getElementById("scRotR").addEventListener("click",function(){roomRot+=Math.PI/12;});
window.addEventListener("resize",queueResize);
/* v5.81 (Shoma 12:42): pinch zoom and drag pan rebuilt as one
   explicit gesture state machine. The old handler kept stale
   pointers when iOS swallowed pointerup/cancel (phantom pinch,
   dead drag), never rebased the remaining finger after a pinch
   (jump / no pan), zoomed by raw distance ratio (a short finger
   spacing slammed the zoom), and never panned with the pinch
   centre. Now: pinch zooms by a clamped ratio around the centre
   and pans with it; lifting one pinch finger rebases the other
   with no jump and no tap; tap fires only for a genuine short
   single-finger press; all state clears on cancel / blur /
   hidden / close. */
var pointers={},gesture={mode:"idle"};
function ptrList(){return Object.keys(pointers).map(function(id){return pointers[id];});}
function resetGesture(){pointers={};gesture={mode:"idle"};}
function pinchState(){
 var p=ptrList();
 return {d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),
         cx:(p[0].x+p[1].x)/2,cy:(p[0].y+p[1].y)/2,
         ang:Math.atan2(p[1].y-p[0].y,p[1].x-p[0].x)};
}
canvas.addEventListener("pointerdown",function(e){
 try{canvas.setPointerCapture(e.pointerId);}catch(err){}
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 var n=Object.keys(pointers).length;
 if(n===1){
  gesture={mode:"maybeTap",downX:e.clientX,downY:e.clientY,
           lastX:e.clientX,lastY:e.clientY,t:performance.now()};
 }else if(n===2){
  var ps=pinchState();
  gesture={mode:"pinch",pinchD:ps.d,pinchCx:ps.cx,pinchCy:ps.cy,pinchAng:ps.ang};
 }else{
  gesture={mode:"dead"};
 }
});
canvas.addEventListener("pointermove",function(e){
 var prev=pointers[e.pointerId];if(!prev)return;
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 if(interior){
  /* v6.15 (Shoma 19:15): the room itself rotates -- one
     finger drags it around, two fingers twist it. Dragging
     right pulls the front of the room right (roomRot+ is
     clockwise seen from above, hence the minus). */
  if(gesture.mode==="pinch"){
   if(Object.keys(pointers).length!==2)return;
   var ps2=pinchState();
   if(gesture.pinchD>=24&&ps2.d>=24&&gesture.pinchAng!=null){
    var dAng2=ps2.ang-gesture.pinchAng;
    while(dAng2>Math.PI)dAng2-=Math.PI*2;
    while(dAng2<=-Math.PI)dAng2+=Math.PI*2;
    roomRot+=Math.max(-0.35,Math.min(0.35,dAng2));
   }
   gesture.pinchD=ps2.d;gesture.pinchCx=ps2.cx;gesture.pinchCy=ps2.cy;
   gesture.pinchAng=ps2.ang;
   return;
  }
  if(gesture.mode==="maybeTap"||gesture.mode==="rebase"){
   if(Math.hypot(e.clientX-gesture.downX,e.clientY-gesture.downY)<=9)return;
   gesture.mode="drag";
  }
  if(gesture.mode==="drag"){
   roomRot-=(e.clientX-gesture.lastX)*0.008;
   gesture.lastX=e.clientX;gesture.lastY=e.clientY;
  }
  return;
 }
 if(gesture.mode==="pinch"){
  if(Object.keys(pointers).length!==2)return;
  var ps=pinchState();
  var r=canvas.getBoundingClientRect();
  var cx=ps.cx-r.left,cy=ps.cy-r.top;
  if(typeof gl3!=="undefined"&&gl3.on&&gl3.camInit){
   if(gesture.pinchD>=24&&ps.d>=24){
    var ratio2=Math.max(0.78,Math.min(1.28,
     ps.d/gesture.pinchD));
    gl3.dist=Math.max(6,Math.min(190,gl3.dist/ratio2));
    var dAng3=ps.ang-gesture.pinchAng;
    while(dAng3>Math.PI)dAng3-=Math.PI*2;
    while(dAng3<=-Math.PI)dAng3+=Math.PI*2;
    gl3.az-=Math.max(-0.35,Math.min(0.35,dAng3));
   }
   gl3PanBy(ps.cx-gesture.pinchCx,ps.cy-gesture.pinchCy);
   gesture.pinchD=ps.d;gesture.pinchCx=ps.cx;
   gesture.pinchCy=ps.cy;gesture.pinchAng=ps.ang;
   return;
  }
  if(gesture.pinchD>=24&&ps.d>=24){
   var ratio=Math.max(0.78,Math.min(1.28,ps.d/gesture.pinchD));
   var nz=Math.max(0.13,Math.min(1.9,cam.zoom*ratio));
   cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
   cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
   cam.zoom=nz;
  }
  cam.ox+=ps.cx-gesture.pinchCx;
  cam.oy+=ps.cy-gesture.pinchCy;
  /* v6.11 (Shoma 18:31): two-finger twist turns the map
     around the pinch centre, like a paper map under the
     fingers. Clamped per event so crossing fingers or a
     swallowed pointer event cannot slam the angle. */
  if(gesture.pinchD>=24&&ps.d>=24&&gesture.pinchAng!=null){
   var dAng=ps.ang-gesture.pinchAng;
   while(dAng>Math.PI)dAng-=Math.PI*2;
   while(dAng<=-Math.PI)dAng+=Math.PI*2;
   dAng=Math.max(-0.35,Math.min(0.35,dAng));
   if(dAng)setMapRot(cam.rot+dAng,cx,cy);
  }
  gesture.pinchD=ps.d;gesture.pinchCx=ps.cx;gesture.pinchCy=ps.cy;
  gesture.pinchAng=ps.ang;
  return;
 }
 if(gesture.mode==="maybeTap"||gesture.mode==="rebase"){
  if(Math.hypot(e.clientX-gesture.downX,e.clientY-gesture.downY)<=9)
   return; /* lastX stays at the down point: no lost first 9px */
  gesture.mode="drag";
 }
 if(gesture.mode==="drag"){
  if(typeof gl3!=="undefined"&&gl3.on&&gl3.camInit){
   gl3PanBy(e.clientX-gesture.lastX,
            e.clientY-gesture.lastY);
  }else{
   cam.ox+=e.clientX-gesture.lastX;
   cam.oy+=e.clientY-gesture.lastY;
  }
  gesture.lastX=e.clientX;gesture.lastY=e.clientY;
 }
});
function pointerEnd(e,cancelled){
 if(!pointers[e.pointerId])return;
 var g=gesture;
 delete pointers[e.pointerId];
 var rest=ptrList();
 if(rest.length===1&&(g.mode==="pinch"||g.mode==="dead")){
  /* one finger left after a pinch: rebase it where it is.
     No jump, and it can never become a tap. */
  gesture={mode:"rebase",downX:rest[0].x,downY:rest[0].y,
           lastX:rest[0].x,lastY:rest[0].y,t:performance.now()};
  return;
 }
 if(rest.length>0){gesture={mode:"dead"};return;}
 gesture={mode:"idle"};
 if(cancelled||interior||g.mode!=="maybeTap")return;
 if(performance.now()-g.t>=600)return;
 if(Math.hypot(e.clientX-g.downX,e.clientY-g.downY)>9)return;
 var r=canvas.getBoundingClientRect();
 var px=e.clientX-r.left,py=e.clientY-r.top;
 // Elevation-aware picking (v5.30): raised tiles/buildings are drawn
 // higher on screen, so pick the nearest projected tile/building centre
 // instead of the flat inverse projection.
 var best=null,bd=1e9;
 for(var yy=0;yy<H;yy++)for(var xx=0;xx<W;xx++){
  var a=tile(xx,yy),e0=elevAt(xx+0.5,yy+0.5);
  var c=proj(xx+0.5,yy+0.5,e0);
  var d=Math.hypot((px-c[0])/(TW()/2),(py-c[1])/(TH()/2));
  if(a.b){var bc=proj(xx+0.5,yy+0.5,e0+22);
   d=Math.min(d,Math.hypot((px-bc[0])/(TW()/2),(py-bc[1])/(TH()/2)));}
  if(d<bd){bd=d;best=[xx,yy];}
 }
 if(best&&bd<(viewMode==="top"?0.85:1.6))applyTool(best[0],best[1]);
}
canvas.addEventListener("pointerup",function(e){pointerEnd(e,false);});
canvas.addEventListener("pointercancel",function(e){pointerEnd(e,true);});
canvas.addEventListener("lostpointercapture",function(e){pointerEnd(e,true);});
window.addEventListener("blur",resetGesture);
document.addEventListener("visibilitychange",function(){
 if(document.hidden)resetGesture();});
canvas.addEventListener("wheel",function(e){
 e.preventDefault();if(interior){roomRot+=(e.deltaY>0?1:-1)*0.06;return;}
 var r=canvas.getBoundingClientRect();
 var cx=e.clientX-r.left,cy=e.clientY-r.top;
 if(typeof gl3!=="undefined"&&gl3.on&&gl3.camInit){
  gl3.dist=Math.max(6,Math.min(190,
   gl3.dist*(e.deltaY<0?0.89:1.12)));
  return;
 }
 var nz=Math.max(0.13,Math.min(1.9,cam.zoom*(e.deltaY<0?1.12:0.89)));
 cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
 cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
 cam.zoom=nz;
},{passive:false});
window.HVSimCity={open:window.openSimCity,close:closeSimCity,_gz:gz,_cam:cam,_heli:gzHeli,_gl3:gl3,_emergency:gzEmergencyBroadcast,_gzFire:gzFire,_train:trainCars,_trainReset:trainReset,ships:function(){return ships;},spawnShips:function(){for(var i=0;i<4;i++)shipSpawn(true);},crashHeli:function(kind){gzHeliDamage(999,kind||"test",kind==="explode");},
 _cars:cars,_trainCars:trainCars,_scorch:gzScorch,_rubble:gzRubble,
 summonGodzilla:function(){summonKaiju("godzilla");},
 testSummonGodzilla:gzTestSummon,testBeam:gzTestBeam,
 summonKaiju:summonKaiju,
 setEnvOverride:function(o){
  window.__damplowCityEnvOverride=o;cityEnvCur=null;
  return cityEnv();},
 getEnv:function(){return cityEnv();},
 openInteriorAt:function(x,y){
  var a=tile(x,y);if(!a||!a.b)return null;
  interior={x:x,y:y,b:a.b};interiorPerson=null;
  root.classList.add("interior");
  return a.b.name;},
 setRoomRot:function(r){roomRot=r;return roomRot;},
 summonGhidorah:function(){summonKaiju("ghidorah");},
 summonKong:function(){summonKaiju("kong");},
 summonUltraman:function(){summonKaiju("ultraman");},
 getState:function(){var c=counts();var n=torideNowParts();
  return {funds:TORIDE_FUNDS_YEN,fundsLabel:formatYen(TORIDE_FUNDS_YEN),
  year:n.year,month:n.month,day:n.day,date:torideDateLabel(),
  pop:TORIDE_POPULATION,households:TORIDE_HOUSEHOLDS,
  buildingPop:c.buildingPop,jobs:c.jobs,buildings:c.buildings,tool:tool,
  interior:interior?interior.b.name:null,roomRot:+roomRot.toFixed(3),interiorPerson:interiorPerson?{x:+interiorPerson.x.toFixed(2),y:+interiorPerson.y.toFixed(2),moving:interiorPerson.moving}:null,godzilla:{x:+gz.x.toFixed(2),y:+gz.y.toFixed(2),mode:gz.mode,nextIn:Math.round(gz.nextIn),omenT:gz.omenT<0?-1:+gz.omenT.toFixed(2)}};},
 applyAt:function(x,y,t){if(t)tool=t;applyTool(x,y);return window.HVSimCity.getState();},
 tick:function(){tickMonth();return window.HVSimCity.getState();}};
syncTools();updateStatus();
})();
