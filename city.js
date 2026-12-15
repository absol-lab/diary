/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). SimCity (取手駅東口). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
(function(){
  var st=document.createElement('style');
  st.textContent="#navCity{position:relative;display:inline-flex;align-items:center;justify-content:center;width:33px;height:30px;padding:0;flex:none;background:var(--win-face);color:var(--win-ink);border-radius:0;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);box-shadow:inset 2px 2px 0 var(--win-hi),inset -2px -2px 0 var(--win-shadow);-webkit-touch-callout:none;user-select:none}\n#navCity:active{border-color:var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);box-shadow:inset 2px 2px 0 var(--win-shadow)}\n#simCity{position:fixed;inset:0;width:100dvw;height:100dvh;z-index:120;display:none;flex-direction:column;overflow:hidden;box-sizing:border-box;background:var(--win-teal,#008080);font-family:var(--win-font,\"DotGothic16\",sans-serif);color:#111}\n#simCity.open{display:flex}\n#simCity .sc-titlebar{display:flex;align-items:center;gap:6px;background:var(--win-navy,#000080);color:#fff;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;font-size:16px;line-height:1.2}\n#simCity .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden}\n#simCity .sc-close{flex:none;width:30px;height:26px;font-size:16px;line-height:1;background:var(--win-face,#c0c0c0);color:#111;border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-status{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;background:var(--win-face,#c0c0c0);padding:3px 8px;font-size:15px;border-bottom:2px solid var(--win-shadow,#808080)}\n#simCity .sc-status b{font-weight:400;color:var(--win-navy,#000080)}\n#simCity .sc-rci{display:inline-flex;align-items:flex-end;gap:2px;height:18px;vertical-align:-3px}\n#simCity .sc-rci i{display:block;width:7px;border:1px solid #333}\n#simCity .sc-titlebar,#simCity #scMenuBar,#simCity .sc-status,#simCity .sc-msg{flex:none}\n#simCity .sc-main{flex:1 1 auto;display:flex;min-height:0}\n#simCity .sc-tools{flex:none;width:58px;display:flex;flex-direction:column;gap:2px;padding:3px 2px;background:var(--win-face,#c0c0c0);border-right:2px solid var(--win-shadow,#808080);overflow-y:auto}\n#simCity .sc-tool{flex:none;min-height:44px;padding:2px 1px;font-family:inherit;font-size:13px;line-height:1.15;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-tool .chip{display:block;height:9px;margin:0 5px 2px;border:1px solid #333}\n#simCity .sc-tool.on{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080);background:#c0c0c0}\n#simCity .sc-stage{flex:1 1 auto;position:relative;min-width:0;min-height:0;background:#5d8a4a}\n#simCity canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated}\n#simCity #scLabels{z-index:2;pointer-events:none;image-rendering:auto}\n#simCity .sc-msg{background:var(--win-face,#c0c0c0);border-top:2px solid var(--win-shadow,#808080);padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));font-size:15px;line-height:1.35;min-height:30px}\n#simCity .sc-back{position:absolute;left:8px;top:8px;z-index:3;display:none;padding:6px 14px;font-family:inherit;font-size:16px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity.interior .sc-back{display:block}\n#simCity.interior .sc-tools{display:none}\n@media (orientation:landscape) and (max-height:540px){\n#simCity .sc-titlebar{padding:2px calc(6px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:14px;line-height:1.15}\n#simCity .sc-close{width:28px;height:22px;font-size:14px}\n#simCity #scMenuBar{display:flex;align-items:stretch}\n#simCity .sc-menubar{flex:none;height:22px}\n#simCity .sc-infostrip{flex:1 1 auto;min-width:0;height:22px;border-bottom:1px solid #808080}\n#simCity .sc-status{flex-wrap:nowrap;white-space:nowrap;overflow:hidden;gap:2px 8px;padding:2px calc(8px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25}\n#simCity .sc-tools{width:calc(54px + env(safe-area-inset-left,0px));padding:2px 2px 2px calc(2px + env(safe-area-inset-left,0px))}\n#simCity .sc-tool{min-height:38px;font-size:12px}\n#simCity .sc-msg{min-height:0;padding:2px calc(8px + env(safe-area-inset-right,0px)) 8px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n}\n";
  document.head.appendChild(st);
  var wrap=document.createElement('div');
  wrap.innerHTML="<div id=\"simCity\" role=\"dialog\" aria-label=\"SimCity 取手駅東口\">\n  <div class=\"sc-titlebar\"><span class=\"sc-title\">取手駅東口 - SimCity v"+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+"</span><button type=\"button\" class=\"sc-close\" id=\"scClose\" aria-label=\"閉じる\">×</button></div>\n  <div class=\"sc-status\" id=\"scStatus\"></div>\n  <div class=\"sc-main\">\n    <div class=\"sc-tools\" id=\"scTools\"></div>\n    <div class=\"sc-stage\" id=\"scStage\">\n      <canvas id=\"scCanvas\" aria-label=\"取手駅東口の街。ドラッグで移動、建物をタップで中へ\"></canvas>\n      <canvas id=\"scLabels\" aria-hidden=\"true\"></canvas>\n      <button type=\"button\" class=\"sc-back\" id=\"scBack\">‹ 街へ戻る</button>\n    </div>\n  </div>\n  <div class=\"sc-msg\" id=\"scMsg\"></div>\n</div>\n";
  document.body.appendChild(wrap.firstElementChild);
})();
(function(){
"use strict";
var W=56,H=46,KEY="hvSimCityToride7",OLDKEYS=["hvSimCityToride6","hvSimCityToride5","hvSimCityToride4","hvSimCityToride3","hvSimCityToride2","hvSimCityToride1"];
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
var TORIDE_POPULATION=105545,TORIDE_HOUSEHOLDS=53459;
var TORIDE_FUNDS_YEN=3303919000;
var tiles=[],funds=TORIDE_FUNDS_YEN,year=2026,month=12,tool="enter",msg="";
var cam={ox:0,oy:0,zoom:0.72,rot:0},sel=null,interior=null,raf=0,lastT=0;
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
var NAMES={R:["一戸建て","アパート","井野団地風の住棟","マンション","住宅"],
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
 if(x>=39&&y<11)return -12;          // キリン工場 NNW-SSE sheds
 if(x<20)return -28;                 // 白山・新町: diagonal streets
 if(y>=31&&x>=27)return -18;         // 台宿 grid tilt
 if(x>=36&&y>=20&&y<31)return 4;     // 井野団地・東側 grid
 return 10;                          // 駅東の街
}
function riverY(x){return 38+Math.min(4,Math.floor(x/12));} /* levee row; water below */
var JOBAN=[[56,11],[50,14],[44,17],[38,20],[33,21],[29.5,21.5],[27.5,23],[26.5,26],[25.5,29],[23.5,34],[20.5,40],[17.5,45]];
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
 var oku=Math.floor(v/100000000),rest=v-oku*100000000;
 var man=Math.floor(rest/10000),yen=rest-man*10000;
 var out="";
 if(oku)out+=oku+"億";
 if(man)out+=man.toLocaleString()+"万";
 if(yen||!out)out+=yen.toLocaleString();
 return out+"円";
}
function baseMap(){
 tiles=[];seed=20261214;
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
 for(x=0;x<W;x++){var ry=riverY(x);set(x,ry,"levee",true);
  set(x,ry+1,"water",true);set(x,ry+2,"water",true);
  for(y=ry+3;y<H;y++)set(x,y,"park",true);}
 // 常磐線: big curve from the north-east, through Toride, south-west to the bridge
 line(JOBAN,function(x,y){set(x,y,"track",true);});
 // 関東鉄道常総線: Nishi-Toride down to Toride station
 line(JOSO,function(x,y){set(x,y,"track",true);});
 build(3,17,"C",2,"nishitoride","西取手駅",-35);
 set(2,17,"plaza",true);set(4,17,"plaza",true);set(3,18,"plaza",true);
 // 国道6号: diagonal from south-west to north-east, west of the Kirin plant
 line([[0,35],[7,28],[13,21],[20,14],[28,8],[36,3],[42,0]],
  function(x,y){road(x,y);});
 // キリンビール取手工場: large plant grounds north-east, long sheds N-S
 for(y=1;y<9;y++)for(x=40;x<48;x++)set(x,y,"plaza",true);
 [[41,2],[42,2],[44,2],[45,2],[41,4],[42,4],[44,4],[45,4],[41,6],[44,6],[46,3],[46,5]]
  .forEach(function(p){build(p[0],p[1],"I",4,"kirin","キリンビール取手工場",-12);});
 road(39,5);for(y=5;y<20;y++)road(39,y);for(x=32;x<40;x++)road(x,9);
 // station: long axis SSW-NNE along the Joban curve (rot=22). West exit
 // (Atre) on the north-west side, east exit at the southern end, south-east
 // side -- diagonal opposite, as in reality. Rotary south-east of the east
 // exit, elongated parallel to the station; shops along its east street.
 build(26,23,"C",3,"station","取手駅 西口",22);
 build(27,24,"C",3,"station","取手駅東口駅舎",22);
 build(26,26,"C",3,"station","取手駅東口駅舎",22);
 build(25,28,"C",3,"station","取手駅 東口",22);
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
 build(27,32,"C",2,"temple","長禅寺",15);
 build(32,30,"C",3,"bank","常陽銀行 取手支店",22);
 // 駅前ロータリー東側の店並び: row parallel to the station (rot=22),
 // stepping south-west as it goes south, like the real street
 build(31,26,"C",2,"conveni","ローソン 取手駅東口バスターミナル",22);
 build(31,27,"C",2,"matsuya","松屋・松のや 取手店",22);
 build(31,28,"C",2,"hidakaya","日高屋 取手東口店",22);
 build(30,29,"C",2,"bamiyan","バーミヤン 取手駅東口店",22);
 build(30,30,"C",2,"izakaya","居酒屋 さつま本店",22);
 build(29,31,"C",1,"mosh","MOSH＆TACOS",22);
 build(33,28,"C",1,"shinroku","新六",10);
 build(33,30,"C",2,null,"食堂",10);
 build(33,32,"C",1,null,"商店",-10);
 // 井野団地: 5-storey UR slabs east of the station (home mark in the photo)
 for(x=21;x<25;x++){build(x+DX,1+DY,"R",5,"danchi","井野団地 "+(x-20)+"号棟",6);
   build(x+DX,3+DY,"R",5,"danchi","井野団地 "+(x-16)+"号棟",6);}
 // 越後屋 south-west of the danchi, 台宿 district to the south
 build(39,29,"C",2,"echigoya","越後屋",-10);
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
 funds=TORIDE_FUNDS_YEN;var _now=torideNowParts();year=_now.year;month=_now.month;
}
function save(){
 var _now=torideNowParts();year=_now.year;month=_now.month;
 funds=TORIDE_FUNDS_YEN;
 try{localStorage.setItem(KEY,JSON.stringify({funds:funds,year:year,month:month,
  tiles:tiles.map(function(a){return [a.t,a.zone,a.b?[a.b.kind,a.b.level,a.b.seed,a.b.special,a.b.name,a.b.rot||0]:null,a.tree,a.fixed?1:0];})}));}catch(e){}
}
function parseSave(k){
 try{var s=JSON.parse(localStorage.getItem(k)||"null");
  if(!s||!s.tiles||(s.tiles.length!==W*H&&s.tiles.length!==28*22))return null;
  return s;}catch(e){return null;}
}
function load(){
 var s=parseSave(KEY);
 if(s){
  tiles=s.tiles.map(function(a){return {t:a[0],zone:a[1],
   b:a[2]?{kind:a[2][0],level:a[2][1],seed:a[2][2],special:a[2][3],name:a[2][4],rot:a[2][5]||0,grow:1}:null,
   tree:a[3]||0,fixed:!!a[4]};});
  funds=TORIDE_FUNDS_YEN;var _n1=torideNowParts();year=_n1.year;month=_n1.month;return true;
 }
 var old=null;
 for(var oi=0;oi<OLDKEYS.length&&!old;oi++)old=parseSave(OLDKEYS[oi]);
 if(old){
  /* layout fix (v5.25/v5.26/v5.29): keep the grown city (funds/date/buildings) on the new
     plan-projected map; fixed landmarks/roads/river take their real places. */
  baseMap();
  var displaced=[];
  var oldW=old.tiles.length===28*22?28:W;
  old.tiles.forEach(function(a,i){
   /* v5.31: the map grew west/north; grown buildings keep their place
      relative to the station, shifted by (DX,DY) onto the wider frame. */
   var ox=i%oldW,oy=Math.floor(i/oldW);
   var t=oldW===W?tiles[i]:tile(ox+DX,oy+DY);if(!t)return;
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
   destruction has something to spread through. Empty
   lots along the streets fill in deterministically
   (same town every load, existing saved buildings and
   fixed landmarks untouched, station front / rotary /
   Kirin grounds / river park kept clear). Runs once on
   the saved town too, then saves, so his current map
   gains the houses instead of only a fresh map. */
function densifyHouses(){
 function hh(x,y,n){var v=Math.sin(x*127.1+y*311.7+n*74.7)*43758.5453;
  return v-Math.floor(v);}
 var added=0;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var a=tile(x,y);
  if(!a||a.t!=="grass"||a.b||a.fixed)continue;
  if(x>=23&&x<=33&&y>=20&&y<=32)continue; /* station front */
  if(x>=39&&x<=48&&y<=9)continue;         /* Kirin grounds */
  if(y>=riverY(x))continue;                /* levee/river/park */
  var orthRoad=false,diagRoad=false,orthTrack=false,near2=false;
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++){
   if(!dx&&!dy)continue;
   var b=tile(x+dx,y+dy);if(!b)continue;
   var ad=Math.abs(dx)+Math.abs(dy),ch=Math.max(Math.abs(dx),Math.abs(dy));
   if(b.t==="road"||b.t==="plaza"){
    if(ad===1)orthRoad=true;
    else if(ch===1)diagRoad=true;
    else near2=true;
   }else if(b.t==="track"&&ad===1)orthTrack=true;
  }
  var base=orthRoad?0.58:diagRoad?0.36:orthTrack?0.20:near2?0.15:0;
  if(!base)continue;
  var f=(x<20&&y>=17)||(x>=29&&y>=19)?1
       :x>=28?0.78:(y>=34?0.80:0.62);
  var prob=Math.min(0.85,base*f+(a.zone?0.22:0));
  if(hh(x,y,1)>=prob)continue;
  var h2=hh(x,y,2),h3=hh(x,y,3);
  var kind="R";
  if(x>=36&&y<14&&h3>0.93)kind="I";
  else if(h3<(x>=34&&x<=40&&y>=23&&y<=34?0.20:0.12))kind="C";
  var level=h2<0.55?1:h2<0.85?2:h2<0.96?3:4;
  if(kind==="R"&&x>=36&&y>=19&&y<=30&&h2>0.80)level=3;
  a.zone=kind;a.tree=0;
  a.b={kind:kind,level:level,
   seed:Math.floor(hh(x,y,4)*1e9),grow:1,
   rot:districtRot(x,y),special:null,
   name:NAMES[kind][Math.floor(hh(x,y,5)*NAMES[kind].length)]};
  added++;
 }
 if(added)save();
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
var resetBtn=document.createElement("button");resetBtn.type="button";resetBtn.className="sc-tool";
resetBtn.textContent="最初";
resetBtn.addEventListener("click",function(){
 if(window.confirm("取手駅東口の街を最初の姿に戻す？")){baseMap();interior=null;
  root.classList.remove("interior");msg="取手駅東口の街";save();updateStatus();}});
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
var ghidorahBtn=document.createElement("button");ghidorahBtn.type="button";
ghidorahBtn.className="sc-tool";
ghidorahBtn.innerHTML='<span class="chip" style="background:#c39a26"></span>キング<br>ギドラ';
ghidorahBtn.addEventListener("click",function(){
 summonKaiju("ghidorah");msg="空が暗くなった";updateStatus();});
toolsEl.appendChild(ghidorahBtn);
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
  TORIDE_POPULATION.toLocaleString()+"人</b></span>"+
  "<span>世帯 <b>"+TORIDE_HOUSEHOLDS.toLocaleString()+"世帯</b></span>";
 msgEl.textContent=msg||"";
}
function applyTool(x,y){
 var a=tile(x,y);if(!a)return;
 sel={x:x,y:y};
 if(a.b){interior={x:x,y:y,b:a.b};root.classList.add("interior");
  msg=a.b.name+"の中";updateStatus();return;}
 msg={road:"道路",plaza:"駅前広場",park:"公園",levee:"利根川の堤防",
  water:"利根川",track:"線路",slope:"坂",grass:"空き地"}[a.t]||"空き地";
 if(a.zone)msg="区画（建っていない）";
 updateStatus();
}
/* ---------- isometric drawing ---------- */
function TW(){return viewMode==="top"?56*cam.zoom:64*cam.zoom;}
function TH(){return viewMode==="top"?56*cam.zoom:32*cam.zoom;}
var MAP_CX=W/2,MAP_CY=H/2;
function proj(x,y,z){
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
function shade(hex,f){
 var r,g,b;
 if(hex.charAt(0)==="#"){var n=parseInt(hex.slice(1),16);
  r=(n>>16)&255;g=(n>>8)&255;b=n&255;}
 else{var m=hex.match(/\d+/g);r=+m[0];g=+m[1];b=+m[2];}
 r=Math.min(255,Math.round(r*f));g=Math.min(255,Math.round(g*f));b=Math.min(255,Math.round(b*f));
 return "rgb("+r+","+g+","+b+")";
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
function elevAt(x,y){
 x+=projOX;y+=projOY;
 if(y>=riverY(Math.floor(x))+0.5)return y>=riverY(Math.floor(x))+2.5?10:-5;
 if(y>=riverY(Math.floor(x))-0.5)return 13;  // 利根川堤防 crown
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
  if(dot>0.02)poly(sd[0],shade(sd[2],0.82+0.26*dot));
 });
 poly([A,B,C,D],colors[2]);         // roof
 return {A:A,B:B,C:C,D:D};
}
function windowsOn(faceP,faceQ,h,rows,cols,litSeed){
 // faceP->faceQ: bottom edge endpoints (screen), h: height px
 for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){
  var u=(c+0.5)/cols,v=(r+0.5)/rows;
  var px=faceP[0]+(faceQ[0]-faceP[0])*u;
  var py=faceP[1]+(faceQ[1]-faceP[1])*u-h*v;
  var lit=((litSeed>>(r*cols+c))&3)===0;
  ctx.fillStyle=lit?"#ffd98a":"#2c3e50";
  var s=Math.max(2,3.2*cam.zoom);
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
function boxRot(cx,cy,w,d,rot,h,colors,baseZ){
 var bz=baseZ||0,ax=rotAxes(rot);
 var local=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
 var grid=local.map(function(q){return localPt(cx,cy,q[0],q[1],rot);});
 var top=grid.map(function(q){return proj(q[0],q[1],bz+h);});
 var bot=grid.map(function(q){return proj(q[0],q[1],bz);});
 if(viewMode==="top"){
  poly(top,colors[2],"rgba(0,0,0,.35)");
 }else{
  var normals=[[-ax.v[0],-ax.v[1]],ax.u,ax.v,[-ax.u[0],-ax.u[1]]];
  var vd=viewerDir();
  for(var i=0;i<4;i++){
   var n=normals[i],dot=n[0]*vd[0]+n[1]*vd[1];
   if(dot<=0.03)continue; /* face away from viewer */
   var j=(i+1)%4;
   poly([top[i],top[j],bot[j],bot[i]],shade(colors[1],0.68+0.42*dot));
  }
  poly(top,colors[2]);
 }
 return {A:top[0],B:top[1],C:top[2],D:top[3],
         A0:bot[0],B0:bot[1],C0:bot[2],D0:bot[3],grid:grid};
}
/* v5.47: buildings Godzilla touched topple (visual only).
   Saved town data is untouched; rubble stands back up after
   he leaves (see gzPhysics). */
function drawBuilding(x,y,a){
 var hit=(typeof gzHit!=="undefined")?gzHit[x+","+y]:null;
 if(!hit||hit.t<0){drawBuildingRaw(x,y,a);return;}
 var crush=!!hit.crush;
 var p=Math.min(1,hit.t/(crush?0.85:1.5)),e=p*p*(3-2*p);
 var bz=elevAt(x+0.5,y+0.5),base=proj(x+0.5,y+0.5,bz);
 if(p<1){
  /* v6.10: slide along the ground direction through
     proj(), so a building blown sideways in the
     isometric view falls sideways on the ground, not
     along a screen axis. Top view is unchanged. */
  var slide=proj(x+0.5+hit.dx*(crush?0.28:0.55)*e,
                 y+0.5+hit.dy*(crush?0.28:0.55)*e,bz);
  ctx.save();
  ctx.translate(slide[0],slide[1]);
  ctx.rotate((hit.dx>=0?1:-1)*(crush?0.20:0.42)*e);
  ctx.scale(1+(crush?0.22:0)*e,1-(crush?0.92:0.62)*e*e);
  ctx.translate(-base[0],-base[1]);
  drawBuildingRaw(x,y,a);
  ctx.restore();
 }
 /* rubble mound: pulverised slabs, roof fragments and
    broken beams heaped where the house stood */
 var s=hit.seed;
 var mound=proj(x+0.5+hit.dx*0.18*e,y+0.5+hit.dy*0.18*e,bz+2);
 gzSmokeBlob(mound[0],mound[1],TW()*(crush?0.52:0.40),
  TW()*(viewMode==="top"?0.46:0.26)*(crush?1.15:1),
  s%997,0.55+0.35*e,"96,84,70",0);
 var cols=["#7d7a72","#655c4e","#94876f","#57504a","#8a5a44","#6a6255"];
 var slabs=crush?12:5;
 for(var i=0;i<slabs;i++){
  var ox=((s>>(i*3))%9-4)*0.10+hit.dx*0.20*e,
      oy=((s>>(i*3+1))%9-4)*0.10+hit.dy*0.20*e;
  boxRot(x+0.5+ox,y+0.5+oy,
   (crush?0.34:0.55)-((s>>i)%3)*0.09,crush?0.30:0.42,
   ((s>>(i*2))%110)-55,
   (crush?3:5)+((s>>(i*4))%10)*(crush?1.25:1)*e,
   [cols[i%6],cols[(i+1)%6],cols[(i+2)%6]],bz);
 }
 if(crush&&e>0.45){
  ctx.strokeStyle="rgba(48,34,22,.9)";ctx.lineCap="round";
  for(var j=0;j<5;j++){
   var bx=x+0.22+((s>>(j*4))%55)/100;
   var by=y+0.22+((s>>(j*4+2))%55)/100;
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
   (b.special?[0.92,0.98]:[0.86,0.72]);
 var f=boxRot(x+0.5,y+0.5,fp[0],fp[1],b.rot||0,h,
   [shade(pal[0],1),shade(pal[1],1),shade(pal[2],1)],bz);
 var D0=f.D0,C0=f.C0,B0=f.B0;
 var rows=Math.max(1,Math.round(h/15)),
     cols=b.special==="danchi"?6:(b.special==="station"?2:3);
 var _ax=rotAxes(b.rot||0),_vd=viewerDir();
 var _sdot=_ax.v[0]*_vd[0]+_ax.v[1]*_vd[1],
     _edot=_ax.u[0]*_vd[0]+_ax.u[1]*_vd[1];
 var _south=_sdot>0,_east=_edot>0;
 if(grow>0.55&&viewMode!=="top"){
  /* v6.11: windows on the faces the viewer can see;
     a face edge-on to the viewer gets none, instead of
     a dotted line of squashed windows along its edge */
  if(_sdot>0.12)windowsOn(D0,C0,h*z,rows,cols,s);
  else if(_sdot<-0.12)windowsOn(f.A0,B0,h*z,rows,cols,s);
  if(_edot>0.12)windowsOn(C0,B0,h*z,rows,2,s>>5);
  else if(_edot<-0.12)windowsOn(f.A0,D0,h*z,rows,2,s>>5);
 }
 if(b.kind==="R"&&b.level<=2&&!b.special&&viewMode!=="top"){
  // gable roof
  var rp1=localPt(x+0.5,y+0.5,-0.37,0,b.rot||0),
      rp2=localPt(x+0.5,y+0.5,0.37,0,b.rot||0);
  var ridge1=proj(rp1[0],rp1[1],bz+h+9*grow),ridge2=proj(rp2[0],rp2[1],bz+h+9*grow);
  if(_south)poly([f.D,f.C,ridge2,ridge1],shade(pal[2],0.82));
  else poly([f.B,f.A,ridge1,ridge2],shade(pal[2],0.82));
  if(_east)poly([f.B,f.C,ridge2],shade(pal[2],1.05));
  else poly([f.A,f.D,ridge1],shade(pal[2],1.05));
 }
 if(b.special==="danchi"&&viewMode!=="top"){
  // balconies on the south face, floor by floor
  ctx.strokeStyle="rgba(60,60,60,.55)";ctx.lineWidth=Math.max(1,1.6*z);
  var _b0=_south?D0:f.A0,_b1=_south?C0:B0;
  for(var r=1;r<5;r++){
   var v=r/5;
   ctx.beginPath();
   ctx.moveTo(_b0[0],_b0[1]-h*z*v);ctx.lineTo(_b1[0],_b1[1]-h*z*v);ctx.stroke();}
 }
 if(b.kind==="C"&&grow>0.7&&viewMode!=="top"){
  // awning + sign board on south face
  var _sy=_south?1:-1;
  var awp=[[-0.42,0.55*_sy],[0.42,0.55*_sy],[0.42,0.38*_sy],[-0.42,0.38*_sy]].map(function(q){
    return localPt(x+0.5,y+0.5,q[0],q[1],b.rot||0);});
  var aw1=proj(awp[0][0],awp[0][1],bz+13*grow),aw2=proj(awp[1][0],awp[1][1],bz+13*grow),
      aw3=proj(awp[2][0],awp[2][1],bz+17*grow),aw4=proj(awp[3][0],awp[3][1],bz+17*grow);
  poly([aw1,aw2,aw3,aw4],{izakaya:"#8a2e2e",conveni:"#2e6fd8",matsuya:"#e8b81c",
    hidakaya:"#c0392b",bamiyan:"#e88aa0",shinroku:"#4a3a2a",mosh:"#2a6a6a"}[b.special]||"#3a6a4a");
 }
 if(b.kind==="I"&&grow>0.7&&viewMode!=="top"){
  var chp=localPt(x+0.5,y+0.5,0.25,-0.45,b.rot||0);
  var ch=boxRot(chp[0],chp[1],0.18,0.18,b.rot||0,h+18*grow,
    ["#7a6a5a","#9a8a76","#5a4f42"],bz);
  ctx.fillStyle="rgba(230,230,230,.75)";
  var t=performance.now()/900;
  for(var i=0;i<3;i++){ctx.beginPath();
   ctx.arc(ch.A[0]+Math.sin(t+i)*4*z,ch.A[1]-(6+i*8)*z,(3+i*2)*z,0,7);ctx.fill();}
 }
 if(grow<1&&viewMode!=="top"){
  // construction scaffold
  ctx.strokeStyle="#c8a24a";ctx.lineWidth=Math.max(1,1.5*z);
  [f.D,f.C,f.B].forEach(function(p){
   ctx.beginPath();ctx.moveTo(p[0],p[1]+h*z);ctx.lineTo(p[0],p[1]-8*z);ctx.stroke();});
  var cp=proj(x+0.5,y+0.5,bz+h+16*grow);
  ctx.beginPath();ctx.moveTo(cp[0]-16*z,cp[1]);ctx.lineTo(cp[0]+16*z,cp[1]);ctx.stroke();
 }
 if(b.special&&cam.zoom>0.38){
  var label={station:"取手駅東口",danchi:"井野団地",izakaya:"さつま本店",
   conveni:"ローソン",bank:"常陽銀行",temple:"長禅寺",matsuya:"松屋・松のや",
   hidakaya:"日高屋",bamiyan:"バーミヤン",shinroku:"新六",mosh:"MOSH＆TACOS",
   kirin:"キリンビール取手工場",nishitoride:"西取手駅",echigoya:"越後屋"}[b.special];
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
function mixHex(a,b,t){
 t=Math.max(0,Math.min(1,t));
 function rgb(h){
  if(h.charAt(0)==="#"){var n=parseInt(h.slice(1),16);
   return [(n>>16)&255,(n>>8)&255,n&255];}
  var m=h.match(/\d+/g);return [+m[0],+m[1],+m[2]];
 }
 var A=rgb(a),B=rgb(b);
 return "rgb("+Math.round(A[0]+(B[0]-A[0])*t)+","+
  Math.round(A[1]+(B[1]-A[1])*t)+","+
  Math.round(A[2]+(B[2]-A[2])*t)+")";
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
  if(gzHit[key]){gzHit[key].crush=true;continue;}
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2,pl=Math.hypot(px,py)||1;
  gzHit[key]={t:0,dx:px/pl,dy:py/pl,seed:a.b.seed,crush:true};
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
function drawTile(x,y){
 var a=tile(x,y),z=cam.zoom,e=elevAt(x+0.5,y+0.5);
 var checker=(x+y)%2===0;
 var sc=gzScorchAt(x,y),burn=sc?sc.s:0;
 if(a.t==="water"){
  poly(diamond(x,y,e),"#2e6a9e");
  ctx.strokeStyle="rgba(190,225,245,.55)";ctx.lineWidth=1.4*z;
  var t=performance.now()/1400,off=((x*7+y*13+t)%1);
  var p1=proj(x+0.15+off*0.3,y+0.45,e),p2=proj(x+0.55+off*0.3,y+0.45,e);
  ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke();
  return;
 }
 if(viewMode!=="top")terrainSides(x,y,e);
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
 poly(diamond(x,y,e),shade(ground,lf),"rgba(0,0,0,.13)");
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
  poly(diamond(x,y,e+0.4,0.02),mixHex("#8f9296","#191512",burn));
  poly(diamond(x,y,e+0.8,0.10),
   mixHex(a.t==="plaza"?"#5a5e66":"#4c4f55","#0c0a09",burn*0.96));
  if(burn<0.86){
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
  var linked=false;
  for(var ty2=-1;ty2<=1;ty2++)for(var tx2=-1;tx2<=1;tx2++){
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
 drawScorchDetail(x,y,e,sc);
 drawRubbleGround(x,y,e);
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
 if(typeof gz!=="undefined"&&gz.mode!=="absent"&&gz.mode!=="leave")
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
 for(var attempt=0;attempt<28;attempt++){
  var roads=[];
  tiles.forEach(function(a,i){if(a.t==="road")roads.push(i);});
  if(!roads.length)return;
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
function vehicleCrush(x,y,radius,kind){
 var hit=false;
 cars.forEach(function(car){
  if(car.state==="wreck")return;
  if(Math.hypot(car.x-x,car.y-y)>radius)return;
  car.state="wreck";car.wreckKind="crushed";car.wreckAge=0;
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
var gz={kind:"godzilla",name:"ゴジラ",foe:null,anger:0,hp:100,hpMax:100,
 x:-6,y:34.5,wi:0,phase:0,hx:1,hy:0,stepSide:-1,lastStep:0,
 mode:"absent",nextIn:10,roared:false,themeOn:false,bgmStopped:false,
 shake:0,roll:0,swayAmp:0,roarIn:-1,roarPending:false,themeStarted:false,
 themeRetry:0,roaredLeave:false,roarT:-1,
 actT:9,act:"none",actPhase:0,actDur:0,beamTx:0,beamTy:0,charge:0,tailSweep:0,
 compress:0,snapped:false,hidden:false};
var GZ_WAY=[[20.5,33.5],[24.5,31.5],[28.5,28.5],[31.5,26.5],
 [36.5,25.5],[41.5,24.5],[44.5,21.5],[47.5,17.5],[52.5,13.5],
 [58.5,10.5],[64,8]];
var gzWay=GZ_WAY;
/* v5.79 (Shoma 12:25): he may come from any direction. Pick a
   random edge to enter from, cross the town near its centre
   with a wandering line, and leave by the opposite side. */
function kaijuRoute(){
 var side=Math.floor(rnd()*4),along=0.22+rnd()*0.56,
     out=0.22+rnd()*0.56,bend=(rnd()-0.5)*15;
 var ex,ey,lx,ly;
 if(side===0){ex=-7;ey=along*H;lx=W+7;ly=out*H;}
 else if(side===1){ex=W+7;ey=along*H;lx=-7;ly=out*H;}
 else if(side===2){ex=along*W;ey=-7;lx=out*W;ly=H+7;}
 else{ex=along*W;ey=H+7;lx=out*W;ly=-7;}
 var dx=lx-ex,dy=ly-ey,d=Math.hypot(dx,dy)||1,px=-dy/d,py=dx/d;
 var way=[];
 for(var i=1;i<=6;i++){
  var t=i/6,off=Math.sin(t*Math.PI)*bend;
  way.push([ex+dx*t+px*off,ey+dy*t+py*off]);
 }
 return {x:ex,y:ey,way:way,hx:dx/d,hy:dy/d};
}
var gzHit={},gzScorch={},gzRubble={},gzDebris=[],gzDust=[],gzPrints=[],gzFire=[];
/* v5.93: inhale sound. Real sample, not synthesised:
   "100 CC0 SFX #2" by rubberduck (CC0 1.0,
   opengameart.org/content/100-cc0-sfx-2), air whoosh
   reversed, pitched down and slowed into a huge breath.
   Embedded (17KB mp3) so breath -> snap -> beam ->
   explosion never waits on the relay. */
var GZ_BREATH_B64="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6HoGhcCK+fxHlWiCPWgbf+tG8pQQnMeh0/zW0TOFaUVtNxNTCkQBAkwDGTcax/qUc5Yk8j5lCw0RtG2ewTDB//s0xOgACJyNaeYkxMDeBa78xhgY+L0CaT6hFDzMxRM5mdpFpqMFNQsGOyNs/631WnZLpmUGogHve+q7abSJPB4BKkHPS6mjQXFQpcoI+QjoaQRp8CGOXq55RmbcmDLJlxhkoeyziwEBX8V6us8JjrFqWXSIkAAJQAv5jCUL6TzwukY4JovPR3OFpi6arIeg//s0xOcAR+iFc6ekZxDtGq6s8YpSxQ9r2GRpo6sZCGrUvViM3qkhcgMdjKu1wN1N2olkMHigdQhlqpuGVUCIXwADEUDap2RBmQ0QwAJoJkDLiXhLJU5MlrzpVHYEY9WvWtU6O0kST+gWUdI62qZBAFUWaqYZVMkBXgAJhMN0QEw9gMqjwvL9iVFRS0z1oHIr//s0xOcAB7TTcYeMTZEQGa08wwm4VJEJgCY9GaeVg0TPaITsDnM1fQ1u/8voZXi0FWy1SIm3VVUgAFaACEKx/Kg7KlZNCkXjq6ymHVey8fQsDImsQN0Gzzin9BGRZ8PkzrrF/2VKOlG02bFZkumxhdwmaoml4qEYxRIXwAKKAHpNVBKJIgnAklhYdk1z2TE+//s0xOOABuyFdaYMTVEPme088YnwsZGEIfExE2oe114VLjUlq6lLGWGQErrFfyCmUP9/3yuu3iSqLP0qTEFNRTMuMTAwqqoJNJyZgjwAwSSgMGmpImukxkxkBFQEEBMGP1moYUFJnExvUpS9jX/alSDLc1DCjWAsRLd/9VVMQU1FMy4xMDBVVVVVVVVVVVVV//s0xOMABsxRdYwkY5EGkSy09gxyVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xOSABxiHbeYYR0Dzmey8wIpgVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xOcACAiNY+YEcgELkWs8wI4RVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//s0xN0DxqSPOYekYIAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
var gzAudio={ctx:null,roar:null,theme:null,roarGain:null,themeGain:null,
 stepBuf:null,crashBuf:null,beamBuf:null,breathBuf:null,
 stepB64:null,crashB64:null,beamB64:null,breathB64:GZ_BREATH_B64,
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
 var pr=[["breathB64","breathBuf"],["stepB64","stepBuf"],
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
  },function(){gzAudio.decoding=false;gzDecodeBufs();});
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
function gzPlayBuf(buf,vol,rate,delay){
 if(document.hidden||gzAudio.sources.length>=4)return; /* v5.84 cap */ /* v5.64: no sound off-screen */
 if(!buf||!gzAudio.ctx||gzAudio.ctx.state!=="running")return;
 try{
  var src=gzAudio.ctx.createBufferSource();src.buffer=buf;
  src.playbackRate.value=rate||1;
  var g=gzAudio.ctx.createGain();g.gain.value=Math.min(1,vol);
  src.connect(g);g.connect(gzAudio.eraInput||gzAudio.ctx.destination);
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
 kaijuBodyBump(gz,1.9);
 vehicleCrush(gz.x,gz.y,1.25,"godzilla");
 gzCrushAt(gz.x,gz.y,1.35);
 var cx=Math.round(gz.x),cy=Math.round(gz.y);
 for(var y=cy-2;y<=cy+2;y++)for(var x=cx-2;x<=cx+2;x++){
  var a=tile(x,y);if(!a||!a.b)continue;
  var key=x+","+y;if(gzHit[key])continue;
  var d=Math.hypot(x+0.5-gz.x,y+0.5-gz.y);
  if(d>1.18)continue;
  var px=(x+0.5-gz.x)+gz.hx*0.9,py=(y+0.5-gz.y)+gz.hy*0.9,
      pl=Math.hypot(px,py)||1;
  gzHit[key]={t:0,dx:px/pl,dy:py/pl,seed:a.b.seed};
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
 var fx=gz.x+gz.hx*0.35+(-gz.hy)*0.34*side,
     fy=gz.y+gz.hy*0.35+(gz.hx)*0.34*side;
 var vol=gzScreenVol(gz.x,gz.y);
 /* v5.90 (Shoma 14:12): each step lands like a huge
    earthquake -- the real step sample pitched far down,
    then a delayed low rumble of the ground answering,
    a hard shake, dust bursting out and chunks kicked up */
 gzPlayBuf(gzAudio.stepBuf,1.0*vol,0.70+rnd()*0.06);
 gzPlayBuf(gzAudio.crashBuf,0.38*vol,0.52+rnd()*0.05,0.16);
 gz.shake=Math.min(2.0,gz.shake+1.05*vol);
 gzSpawnDust(fx,fy,7,true);
 gzSpawnDebris(fx,fy,3,1.4,12);
 gzPrints.push({x:fx,y:fy,ang:Math.atan2(gz.hy,gz.hx),life:0,
  kind:"godzilla",side:side});
 if(gzPrints.length>60)gzPrints.shift();
 vehicleCrush(fx,fy,0.82,"godzilla");
 gzCrushAt(fx,fy,0.98);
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
 kaijuBlastHits(attacker,x,y,radius,dmg||0);
 gzScorchAdd(x,y,radius,power,big);
 gzTrampleAdd(x,y,radius,big?0.92:0.55);
 vehicleBlast(x,y,radius,power,big);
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
  if(gzHit[key]){if(core)gzHit[key].crush=true;continue;}
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2,pl=Math.hypot(px,py)||1;
  var delay=big?Math.max(0,d-1.8)*0.09:0;
  gzHit[key]={t:-delay,dx:px/pl,dy:py/pl,seed:a.b.seed,crush:core};
  gzSpawnDebris(xx+0.5,yy+0.5,12,5.2,52);
 }
 gzSpawnDust(x,y,big?24:6,true);
 var nf=big?34:6; /* v5.97 freeze trim */
 for(var i=0;i<nf;i++){
  var ang=rnd()*6.28,sp=(0.4+rnd()*1.9)*power;
  gzFire.push({kind:"flame",x:x,y:y,z:elevAt(x,y)+6+rnd()*(big?46:22),
   vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,vz:(26+rnd()*52)*(big?1.55:1),
   r:(0.30+rnd()*0.46)*(big?1.35:1),life:0,max:1.0+rnd()*1.25});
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
  gzFire.push({kind:"flash",x:x,y:y,z:baseZ,life:0,max:0.70});
  gzFire.push({kind:"disc",x:x,y:y,z:baseZ,life:0,max:3.2,
   scale:blastScale});
  gzFire.push({kind:"ball",x:x,y:y,z:baseZ,seed:rnd(),
   life:0,max:3.4,scale:blastScale});
  /* thin stem: puffs are born at the ground one after
     another for ~10s and each climbs to the cap underside,
     so the column stays connected ground-to-cap while it
     forms, then thins out under the hanging cap */
  for(i=0;i<56;i++){
   var sa=rnd()*6.28,sr=Math.pow(rnd(),0.6)*0.17;
   var sdelay=0.75+i*0.17;
   gzFire.push({kind:"stem2",ox:x,oy:y,baseZ:baseZ,
    ang:sa,rad:sr,seed:rnd(),r:0.26+rnd()*0.16,
    delay:sdelay,rise:5.2,life:-sdelay,max:5.2});
  }
  /* cap: one orange mass that rises, flattens and spreads;
     outer puffs end lower than the centre (rim curl) */
  for(i=0;i<42;i++){
   var ca2=rnd()*6.28,cr2=Math.pow(rnd(),0.62)*2.05;
   var cdelay=0.55+rnd()*0.9;
   gzFire.push({kind:"cap2",ox:x,oy:y,baseZ:baseZ,
    ang:ca2,rad:cr2,seed:rnd(),zoff:(rnd()-0.5)*13,
    r:0.42+rnd()*0.40,delay:cdelay,scale:blastScale,
    life:-cdelay,max:15.5-cdelay});
  }
 }
 if(gzFire.length>320)gzFire.splice(0,gzFire.length-320);
 gz.shake=Math.min(2.8,gz.shake+(big?2.3:1.0)*gzScreenVol(x,y));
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
function gzBeamWake(ph){
 if(ph<GZ_BEAM.fire||ph>GZ_BEAM.end)return;
 var grow=Math.min(1,(ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire));
 var reach=Math.pow(grow,0.85);
 var sx=gz.x+gz.hx*1.0,sy=gz.y+gz.hy*1.0;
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
  gzHit[key]={t:-Math.max(0,nb.dist-1.4)*0.10,
   dx:nb.dx,dy:nb.dy,seed:a.b.seed};
  hitNew=true;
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
 var best=null,bd=1e9;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var a=tile(x,y);if(!a||!a.b||gzHit[x+","+y])continue;
  var dx=x+0.5-gz.x,dy=y+0.5-gz.y,d=Math.hypot(dx,dy);
  if(d<6.5||d>17)continue; /* v5.64: far target, long beam */
  var dot=(dx*gz.hx+dy*gz.hy)/(d||1);
  /* v5.97 (Shoma 14:51): dot>0.35 let him fire up to ~69deg
     off his facing; the shaft then passed BEHIND his torso
     and came out under his belly ("ura kara deteru").
     Only targets roughly straight ahead now. */
  if(dot<0.82)continue;
  var score=Math.abs(d-12.5)-dot*6;
  if(score<bd){bd=score;best=[x+0.5,y+0.5];}
 }
 return best||[gz.x+gz.hx*13,gz.y+gz.hy*13];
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
var GZ_BEAM={fin:16.5,hold:19.1,fire:20.0,hit:21.0,end:21.22,boom:21.58,dur:22.48};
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
var GZ_HEAD_SCALE=0.48;
/* v5.96 (Shoma 14:47): the head grew out of the front/side
   of the chest -- its pivot sat forward of the chest top
   (x 0.84) and below it (z 1.72 vs chest top ~1.81), so
   the skull emerged horizontally instead of sitting on
   the body. The pivot now sits back over the chest top
   and above it (x 0.50, z 1.88): skull back x~0.44,
   snout x~0.98, crown z~2.15, centred on y=0. The beam
   origin passes through this same transform, so the
   mouth, glow and shaft move with the head. */
var GZ_HEAD_SRC_PIVOT=[0.84,0,1.72]; /* authored coords */
var GZ_HEAD_PIVOT=[0.64,0,2.22];     /* atop the forward-leaning neck */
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
var GZ_HEAD_DEPTH=1.22,GZ_HEAD_WIDTH=1.02;
/* v6.09 (Shoma 2026-12-15 18:05): lowpoly's indexed
   Godzilla head (damplow.indexed-head.v1), authored in
   the same pre-gzHeadPoint units as the old box head:
   +X forward, +Y side, +Z up, pivot [0.84,0,1.72].
   Skull 764 vertices / 754 faces, jaw 241 / 248; the
   jaw's rest pose is already open, so animation adds
   only opening beyond rest around [0.878,0,1.604].
   Vertices are flat [x,y,z,...]; each face is
   [vertex indices..., palette index] (3 or 4 indices). */
var GZ_HEAD_PALETTE=["#552627","#404043","#303034","#515052","#474648","#37373a","#180e12","#713739","#874646","#c8bba1","#211b19","#bba471","#1c1512","#211d1e"];
var GZ_HEAD_MESH={skull:{v:[0.708,0.0297,1.6706,0.708,-0.00004,1.655,0.708,-0.02991,1.67086,0.708,-0.0455,1.70454,0.708,-0.05109,1.73498,0.708,-0.05297,1.772,0.708,-0.05173,1.80078,0.708,-0.04919,1.81782,0.708,-0.04479,1.83446,0.708,-0.03595,1.85371,0.708,-0.02204,1.86914,0.708,0.00008,1.876,0.708,0.02202,1.86915,0.708,0.03593,1.85374,0.708,0.04478,1.8345,0.708,0.04918,1.81785,0.708,0.05173,1.80083,0.708,0.05297,1.77213,0.708,0.0511,1.73503,0.708,0.04551,1.70458,0.752,0.14138,1.76678,0.752,0.12607,1.71359,0.752,0.14687,1.83158,0.752,0.14347,1.8817,0.752,0.1364,1.91144,0.752,0.1242,1.94051,0.752,0.09967,1.97411,0.752,0.06108,2.00104,0.752,0.00022,2.013,0.752,-0.06113,2.00102,0.752,-0.09971,1.97407,0.752,-0.12423,1.94045,0.752,-0.13642,1.91138,0.752,-0.14348,1.88163,0.752,-0.14687,1.83135,0.752,-0.14137,1.7667,0.752,-0.12604,1.71353,0.752,-0.08294,1.6547,0.752,-0.00012,1.627,0.752,0.08237,1.65424,0.833,0.19337,1.79957,0.833,0.17448,1.73466,0.833,0.20513,1.87863,0.833,0.20107,1.93979,0.833,0.19115,1.97608,0.833,0.17405,2.01155,0.833,0.13967,2.05255,0.833,0.08559,2.08541,0.833,0.00031,2.1,0.833,-0.08567,2.08538,0.833,-0.13973,2.0525,0.833,-0.1741,2.01148,0.833,-0.19118,1.976,0.833,-0.20108,1.9397,0.833,-0.20512,1.87835,0.833,-0.19335,1.79946,0.833,-0.17445,1.73458,0.833,-0.11622,1.6628,0.833,-0.00016,1.629,0.833,0.11542,1.66224,0.961,0.20764,1.82305,0.961,0.18703,1.75264,0.961,0.22745,1.90883,0.961,0.22006,1.97519,0.961,0.2082,2.01456,0.961,0.19031,2.05303,0.961,0.15189,2.09752,0.961,0.09307,2.13317,0.961,0.00034,2.149,0.961,-0.09315,2.13313,0.961,-0.15196,2.09746,0.961,-0.19036,2.05296,0.961,-0.20823,2.01447,0.961,-0.22009,1.97509,0.961,-0.22745,1.90853,0.961,-0.2076,1.82294,0.961,-0.187,1.75255,0.961,-0.12636,1.67468,0.961,-0.00018,1.638,0.961,0.12549,1.67406,1.037,0.2204,1.83488,1.037,0.18888,1.76529,1.037,0.23548,1.91965,1.037,0.21778,1.98523,1.037,0.20426,2.02413,1.037,0.19343,2.06216,1.037,0.14995,2.10613,1.037,0.09182,2.14135,1.037,0.00033,2.157,1.037,-0.09191,2.14132,1.037,-0.15001,2.10607,1.037,-0.19348,2.06209,1.037,-0.20429,2.02405,1.037,-0.21782,1.98513,1.037,-0.2355,1.91935,1.037,-0.22035,1.83477,1.037,-0.18883,1.7652,1.037,-0.12469,1.68825,1.037,-0.00017,1.652,1.037,0.12383,1.68764,1.113,0.21691,1.83631,1.113,0.18251,1.77264,1.113,0.22607,1.91386,1.113,0.18867,1.97385,1.113,0.17319,2.00945,1.113,0.18875,2.04424,1.113,0.14309,2.08446,1.113,0.08767,2.11669,1.113,0.00032,2.131,1.113,-0.08775,2.11666,1.113,-0.14316,2.08441,1.113,-0.18878,2.04417,1.113,-0.17318,2.00937,1.113,-0.18875,1.97376,1.113,-0.22611,1.91358,1.113,-0.21686,1.83621,1.113,-0.18246,1.77256,1.113,-0.11906,1.70216,1.113,-0.00017,1.669,1.113,0.11824,1.70161,1.171,0.21227,1.83637,1.171,0.18227,1.77877,1.171,0.21741,1.90654,1.171,0.17041,1.96082,1.171,0.15371,1.99302,1.171,0.18273,2.0245,1.171,0.14287,2.06089,1.171,0.08767,2.09005,1.171,0.00032,2.103,1.171,-0.08775,2.09002,1.171,-0.14293,2.06084,1.171,-0.18274,2.02444,1.171,-0.15368,1.99295,1.171,-0.1705,1.96074,1.171,-0.21744,1.90629,1.171,-0.21223,1.83628,1.171,-0.18222,1.7787,1.171,-0.11906,1.715,1.171,-0.00017,1.685,1.171,0.11824,1.7145,1.231,0.18665,1.82109,1.231,0.1637,1.77121,1.231,0.19128,1.88186,1.231,0.16446,1.92887,1.231,0.15204,1.95676,1.231,0.16252,1.98402,1.231,0.1287,2.01553,1.231,0.07894,2.04078,1.231,0.00029,2.052,1.231,-0.07901,2.04076,1.231,-0.12876,2.01549,1.231,-0.16254,1.98396,1.231,-0.15203,1.95669,1.231,-0.16452,1.9288,1.231,-0.1913,1.88164,1.231,-0.18662,1.82102,1.231,-0.16366,1.77115,1.231,-0.10721,1.71598,1.231,-0.00015,1.69,1.231,0.10647,1.71555,1.291,0.16018,1.79616,1.291,0.14513,1.75234,1.291,0.16432,1.84954,1.291,0.15703,1.89083,1.291,0.15008,1.91533,1.291,0.14447,1.93928,1.291,0.11956,1.96696,1.291,0.08029,1.98915,1.291,0.00083,1.999,1.291,-0.08035,1.98913,1.291,-0.11961,1.96693,1.291,-0.1445,1.93923,1.291,-0.15009,1.91528,1.291,-0.15705,1.89077,1.291,-0.16433,1.84935,1.291,-0.16017,1.79609,1.291,-0.1451,1.75228,1.291,-0.10298,1.70382,1.291,-0.00049,1.681,1.291,0.1024,1.70344,1.38,0.15571,1.7708,1.38,0.14153,1.72712,1.38,0.16002,1.82401,1.38,0.15684,1.86517,1.38,0.15053,1.8896,1.38,0.13964,1.91347,1.38,0.11665,1.94106,1.38,0.07833,1.96318,1.38,0.00081,1.973,1.38,-0.07839,1.96316,1.38,-0.11669,1.94103,1.38,-0.13967,1.91342,1.38,-0.15055,1.88954,1.38,-0.15685,1.86511,1.38,-0.16002,1.82382,1.38,-0.1557,1.77073,1.38,-0.14151,1.72706,1.38,-0.10047,1.67875,1.38,-0.00048,1.656,1.38,0.0999,1.67837,1.45,0.14693,1.75885,1.45,0.13357,1.71971,1.45,0.151,1.80652,1.45,0.14805,1.8434,1.45,0.14209,1.86528,1.45,0.13167,1.88612,1.45,0.11009,1.90428,1.45,0.07393,1.92734,1.45,0.00077,1.9387,1.45,-0.07398,1.92732,1.45,-0.11013,1.90426,1.45,-0.13169,1.88608,1.45,-0.1421,1.86523,1.45,-0.14806,1.84334,1.45,-0.151,1.80635,1.45,-0.14692,1.75879,1.45,-0.13354,1.71966,1.45,-0.09482,1.67638,1.45,-0.00045,1.656,1.45,0.09428,1.67604,1.505,0.12261,1.76683,1.505,0.11146,1.73417,1.505,0.126,1.80661,1.505,0.12354,1.83739,1.505,0.11856,1.85563,1.505,0.10986,1.87208,1.505,0.09186,1.87588,1.505,0.06169,1.90075,1.505,0.00064,1.91466,1.505,-0.06173,1.90072,1.505,-0.09189,1.87587,1.505,-0.10989,1.87205,1.505,-0.11858,1.85559,1.505,-0.12354,1.83734,1.505,-0.126,1.80647,1.505,-0.1226,1.76678,1.505,-0.11143,1.73413,1.505,-0.07912,1.69801,1.505,-0.00038,1.681,1.505,0.07867,1.69773,1.538,0.08174,1.77282,1.538,0.0743,1.74816,1.538,0.084,1.80287,1.538,0.08236,1.82611,1.538,0.07904,1.8399,1.538,0.07324,1.85315,1.538,0.06124,1.86597,1.538,0.04112,1.87982,1.538,0.00043,1.88645,1.538,-0.04115,1.87981,1.538,-0.06126,1.86595,1.538,-0.07326,1.85313,1.538,-0.07905,1.83987,1.538,-0.08236,1.82608,1.538,-0.084,1.80276,1.538,-0.08173,1.77278,1.538,-0.07429,1.74813,1.538,-0.05275,1.72085,1.538,-0.00025,1.708,1.538,0.05245,1.72063,1.556,0.02919,1.78451,1.556,0.02654,1.77252,1.556,0.03,1.79911,1.556,0.02941,1.81041,1.556,0.02823,1.81711,1.556,0.02616,1.82362,1.556,0.02187,1.83071,1.556,0.01469,1.83702,1.556,0.00015,1.8399,1.556,-0.0147,1.83701,1.556,-0.02188,1.8307,1.556,-0.02616,1.82361,1.556,-0.02823,1.81709,1.556,-0.02942,1.81039,1.556,-0.03,1.79906,1.556,-0.02919,1.78449,1.556,-0.02653,1.7725,1.556,-0.01884,1.75924,1.556,-0.00009,1.753,1.556,0.01873,1.75914,1.562,0.00876,1.79169,1.562,0.00796,1.78838,1.562,0.009,1.79572,1.562,0.00882,1.79884,1.562,0.00847,1.80069,1.562,0.00785,1.80247,1.562,0.00656,1.80432,1.562,0.00441,1.80611,1.562,0.00005,1.80695,1.562,-0.00441,1.80611,1.562,-0.00656,1.80432,1.562,-0.00785,1.80247,1.562,-0.00847,1.80068,1.562,-0.00882,1.79883,1.562,-0.009,1.79571,1.562,-0.00876,1.79169,1.562,-0.00796,1.78838,1.562,-0.00565,1.78472,1.562,-0.00003,1.783,1.562,0.00562,1.78469,0.863,0,1.684,0.94008,0,1.64,0.9175,0.08512,1.64,0.94008,0,1.552,0.9175,0.08512,1.552,0.863,0,1.508,0.863,0.12038,1.64,0.863,0.12038,1.552,0.8085,0.08512,1.64,0.8085,0.08512,1.552,0.78592,0,1.64,0.78592,0,1.552,0.8085,-0.08512,1.64,0.8085,-0.08512,1.552,0.863,-0.12038,1.64,0.863,-0.12038,1.552,0.9175,-0.08512,1.64,0.9175,-0.08512,1.552,0.75794,-0.15723,1.75583,0.78696,-0.15867,1.74225,0.83802,-0.19545,1.79227,0.714,-0.07088,1.73513,0.78696,-0.17334,1.80869,0.84772,-0.20022,1.76038,0.8716,-0.17851,1.73305,0.91363,-0.19262,1.78066,0.80855,-0.17885,1.75943,0.8716,-0.20261,1.82085,0.94437,-0.21138,1.8059,0.96705,-0.19983,1.78466,1.00696,-0.21557,1.82156,0.90718,-0.2023,1.80476,0.96705,-0.22154,1.84883,1.04843,-0.23064,1.81186,1.07133,-0.1924,1.77208,1.11163,-0.21443,1.82285,1.01088,-0.21772,1.8161,1.07133,-0.23897,1.87968,0.77898,-0.18149,1.8326,0.80907,-0.18573,1.80415,0.86204,-0.21194,1.86972,0.72962,-0.10702,1.79142,0.80907,-0.19107,1.89992,0.87826,-0.21968,1.89934,0.90727,-0.21138,1.84557,0.95832,-0.23088,1.91837,0.8307,-0.21167,1.88663,0.90727,-0.21677,1.95419,0.96548,-0.24385,1.89761,0.99248,-0.22404,1.84758,1.04001,-0.24017,1.90842,0.92119,-0.22565,1.88854,0.99248,-0.22905,1.95841,1.06679,-0.24389,1.93084,1.09325,-0.23713,1.88466,1.13983,-0.22215,1.92199,1.02338,-0.24088,1.93091,1.09325,-0.21406,1.96075,0.78797,-0.13675,2.01245,0.81728,-0.1664,2.00098,0.86887,-0.15773,2.05497,0.7399,-0.09625,1.93383,0.81728,-0.12061,2.04959,0.90024,-0.17999,2.06386,0.92813,-0.19177,2.03893,0.97722,-0.17988,2.0744,0.8545,-0.17189,2.03671,0.92813,-0.15788,2.08129,0.97562,-0.18186,2.08809,1.00276,-0.19409,2.05982,1.05054,-0.17555,2.08159,0.9311,-0.17744,2.06616,1.00276,-0.15742,2.09994,1.06813,-0.18497,2.08367,1.09104,-0.19595,2.03556,1.13134,-0.17507,2.05477,1.03057,-0.1845,2.08032,1.09104,-0.14574,2.09349,0.82435,-0.11227,2.07851,0.85221,-0.14377,2.06081,0.90126,-0.11625,2.1003,0.77864,-0.09464,2.0199,0.85221,-0.07695,2.09739,0.91463,-0.11179,2.12214,0.94295,-0.13402,2.10665,0.99279,-0.1102,2.13067,0.86819,-0.10857,2.09292,0.94295,-0.08286,2.13108,1.00423,-0.11088,2.14477,1.03073,-0.1446,2.1132,1.07737,-0.10411,2.12388,0.96077,-0.11196,2.12845,1.03073,-0.06308,2.15057,0.8391,-0.0855,2.11852,0.86827,-0.10216,2.09409,0.91961,-0.07737,2.12362,0.79126,-0.06705,2.04699,0.86827,-0.04529,2.11075,0.92899,-0.08222,2.13941,0.95197,-0.11605,2.12096,0.9924,-0.07947,2.14241,0.89132,-0.08057,2.1128,0.95197,-0.03853,2.14381,1.03288,-0.07996,2.16553,1.06055,-0.10838,2.12775,1.10926,-0.07016,2.12473,0.98749,-0.07774,2.14351,1.06055,-0.03163,2.14787,1.21175,-0.21094,1.87142,1.228,-0.19598,1.83774,1.2566,-0.18444,1.85234,1.1851,-0.22199,1.88219,1.228,-0.19119,1.90004,1.26975,-0.17562,1.89708,1.286,-0.16992,1.86142,1.3146,-0.1643,1.8746,1.2431,-0.17944,1.91072,1.286,-0.15889,1.90458,1.32775,-0.17189,1.8235,1.344,-0.16358,1.79488,1.3726,-0.16416,1.8116,1.3011,-0.17184,1.83208,1.344,-0.16532,1.84908,1.38575,-0.16709,1.85674,1.402,-0.16109,1.82727,1.4306,-0.15585,1.84073,1.3591,-0.16715,1.86178,1.402,-0.15594,1.86842,0.78275,-0.08471,2.00341,0.80176,-0.09956,2.01531,0.79525,-0.1144,1.99385,0.77624,-0.09956,1.98195,0.738,-0.13356,2.03763,0.85093,-0.08715,2.06869,0.87085,-0.10235,2.07848,0.86107,-0.11755,2.05856,0.84115,-0.10235,2.04878,0.805,-0.13635,2.11463,0.92875,-0.0899,2.09931,0.94776,-0.10475,2.11122,0.94125,-0.11959,2.08976,0.92224,-0.10475,2.07786,0.884,-0.13875,2.13354,1.00993,-0.05254,2.13148,1.02985,-0.06774,2.14126,1.02007,-0.08293,2.12134,1.00015,-0.06774,2.11156,0.964,-0.10174,2.17741,0.75975,-0.10349,1.94491,0.77876,-0.11833,1.95682,0.77225,-0.13318,1.93536,0.75324,-0.11833,1.92346,0.715,-0.15233,1.97914,1.126,-0.1861,1.99133,1.165,-0.1611,1.99333,1.186,-0.1611,1.97833,1.225,-0.1791,1.96533,1.198,-0.1641,1.95833,1.148,-0.1711,1.95833,1.194,-0.1641,1.98433,1.20503,-0.16186,1.97983,1.1987,-0.15894,1.97983,1.20503,-0.16186,1.97083,1.1987,-0.15894,1.97083,1.194,-0.1641,1.96633,1.18766,-0.16117,1.97983,1.18766,-0.16117,1.97083,1.18297,-0.16634,1.97983,1.18297,-0.16634,1.97083,1.1893,-0.16926,1.97983,1.1893,-0.16926,1.97083,1.20034,-0.16702,1.97983,1.20034,-0.16702,1.97083,0.861,-0.115,1.638,0.949,-0.147,1.663,0.934,-0.126,1.593,1.055,-0.143,1.674,1.007,-0.12,1.613,0.982,-0.137,1.552,0.986,-0.148,1.506,0.916,-0.149,1.528,0.873,-0.117,1.565,1.488,-0.09048,1.8828,1.50537,-0.09585,1.8803,1.49957,-0.08385,1.8803,1.50537,-0.09585,1.8753,1.49957,-0.08385,1.8753,1.488,-0.09048,1.8728,1.48219,-0.07847,1.8803,1.48219,-0.07847,1.8753,1.47063,-0.0851,1.8803,1.47063,-0.0851,1.8753,1.47643,-0.0971,1.8803,1.47643,-0.0971,1.8753,1.49381,-0.10248,1.8803,1.49381,-0.10248,1.8753,1.11037,-0.13279,1.73572,1.10157,-0.13978,1.7373,1.10963,-0.14676,1.73343,1.11843,-0.13978,1.73185,1.095,-0.13139,1.68813,1.16551,-0.13197,1.74535,1.15598,-0.13953,1.74732,1.16449,-0.14708,1.74261,1.17402,-0.13953,1.74064,1.15,-0.13115,1.70342,1.22047,-0.12133,1.74405,1.2119,-0.12817,1.74603,1.21953,-0.13501,1.74167,1.2281,-0.12817,1.73969,1.205,-0.12048,1.70453,1.2754,-0.11311,1.73245,1.26688,-0.11996,1.73442,1.2746,-0.1268,1.7303,1.28312,-0.11996,1.72833,1.26,-0.11276,1.69139,1.33027,-0.10543,1.71733,1.31977,-0.11386,1.71915,1.32974,-0.12228,1.71539,1.34023,-0.11386,1.71357,1.315,-0.10702,1.66129,1.38527,-0.10407,1.70284,1.37561,-0.11183,1.70463,1.38473,-0.11959,1.70099,1.39439,-0.11183,1.6992,1.37,-0.10512,1.65003,1.44046,-0.09913,1.69952,1.43092,-0.10686,1.70202,1.43954,-0.1146,1.69724,1.44908,-0.10686,1.69474,1.425,-0.10045,1.66099,0.84019,0.19368,1.78552,0.79182,0.15717,1.73105,0.76433,0.16063,1.75141,0.71926,0.08094,1.73461,0.79182,0.17689,1.81272,0.90827,0.19458,1.79078,0.86989,0.18024,1.73758,0.84809,0.20017,1.77362,0.81233,0.18377,1.77067,0.86989,0.20741,1.83902,1.02142,0.20681,1.79724,0.98377,0.18765,1.74723,0.96238,0.2042,1.78266,0.92729,0.1981,1.78206,0.98377,0.2209,1.84203,1.11307,0.2105,1.81583,1.06584,0.18979,1.766,1.03901,0.2217,1.80595,0.995,0.21217,1.80581,1.06584,0.23755,1.86981,0.85072,0.21175,1.89673,0.80881,0.19016,1.83463,0.785,0.18386,1.86394,0.74595,0.14191,1.83403,0.80881,0.18972,1.91044,0.95065,0.22901,1.92143,0.90507,0.2092,1.83891,0.87917,0.22365,1.90472,0.8367,0.21384,1.89349,0.90507,0.21396,1.96605,1.04679,0.23665,1.93544,0.99716,0.23396,1.88444,0.96895,0.24192,1.92796,0.9227,0.22713,1.91632,0.99716,0.2275,1.96584,1.12044,0.23213,1.89551,1.07866,0.22865,1.84439,1.05492,0.24382,1.8988,1.01599,0.24165,1.89733,1.07866,0.22219,1.95698,0.8723,0.16878,2.04405,0.83414,0.18734,1.99519,0.81245,0.15878,2.02268,0.77689,0.13662,1.97919,0.83414,0.13493,2.06026,0.95912,0.16769,2.08545,0.91546,0.18601,2.04151,0.89065,0.16459,2.07129,0.84997,0.16036,2.04787,0.91546,0.13555,2.09413,1.06678,0.18023,2.07245,1.01837,0.19842,2.05605,0.99086,0.1934,2.09205,0.94575,0.1833,2.06604,1.01837,0.16188,2.09725,1.15044,0.17146,2.0499,1.10092,0.19462,2.03633,1.07279,0.18015,2.08335,1.02664,0.18191,2.08239,1.10092,0.1426,2.09242,0.87587,0.12099,2.08721,0.83599,0.14996,2.04805,0.81333,0.11875,2.07015,0.77617,0.09882,2.01416,0.83599,0.08039,2.08992,0.98036,0.1162,2.12645,0.9359,0.15112,2.09075,0.91064,0.11926,2.12084,0.86921,0.11409,2.09059,0.9359,0.07275,2.13127,1.06645,0.11844,2.12054,1.02702,0.15365,2.10547,1.00461,0.12692,2.14025,0.96787,0.12593,2.12214,1.02702,0.08291,2.14491,0.90172,0.07491,2.11735,0.86007,0.10668,2.08863,0.8364,0.08146,2.11423,0.79759,0.06726,2.05407,0.86007,0.03544,2.10884,1.00697,0.06054,2.14864,0.96749,0.09468,2.13474,0.94506,0.07313,2.16474,0.90828,0.06312,2.12375,0.96749,0.02352,2.14919,1.08264,0.06547,2.13502,1.04132,0.10005,2.13815,1.01784,0.07217,2.16233,0.97933,0.07184,2.14416,1.04132,0.03053,2.15454,1.2566,0.18444,1.85234,1.228,0.19598,1.83774,1.21175,0.21094,1.87142,1.1851,0.22199,1.88219,1.228,0.19119,1.90004,1.3146,0.1643,1.8746,1.286,0.16992,1.86142,1.26975,0.17562,1.89708,1.2431,0.17944,1.91072,1.286,0.15889,1.90458,1.3726,0.16416,1.8116,1.344,0.16358,1.79488,1.32775,0.17189,1.8235,1.3011,0.17184,1.83208,1.344,0.16532,1.84908,1.4306,0.15585,1.84073,1.402,0.16109,1.82727,1.38575,0.16709,1.85674,1.3591,0.16715,1.86178,1.402,0.15594,1.86842,0.79525,0.1144,1.99385,0.80176,0.09956,2.01531,0.78275,0.08471,2.00341,0.77624,0.09956,1.98195,0.738,0.13356,2.03763,0.86107,0.11755,2.05856,0.87085,0.10235,2.07848,0.85093,0.08715,2.06869,0.84115,0.10235,2.04878,0.805,0.13635,2.11463,0.94125,0.11959,2.08976,0.94776,0.10475,2.11122,0.92875,0.0899,2.09931,0.92224,0.10475,2.07786,0.884,0.13875,2.13354,1.02007,0.08293,2.12134,1.02985,0.06774,2.14126,1.00993,0.05254,2.13148,1.00015,0.06774,2.11156,0.964,0.10174,2.17741,0.77225,0.13318,1.93536,0.77876,0.11833,1.95682,0.75975,0.10349,1.94491,0.75324,0.11833,1.92346,0.715,0.15233,1.97914,1.186,0.1611,1.97833,1.165,0.1611,1.99333,1.126,0.1861,1.99133,1.225,0.1791,1.96533,1.198,0.1641,1.95833,1.148,0.1711,1.95833,1.194,0.1641,1.98433,1.20503,0.16186,1.97983,1.20034,0.16702,1.97983,1.20503,0.16186,1.97083,1.20034,0.16702,1.97083,1.194,0.1641,1.96633,1.1893,0.16926,1.97983,1.1893,0.16926,1.97083,1.18297,0.16634,1.97983,1.18297,0.16634,1.97083,1.18766,0.16117,1.97983,1.18766,0.16117,1.97083,1.1987,0.15894,1.97983,1.1987,0.15894,1.97083,0.934,0.126,1.593,0.949,0.147,1.663,0.861,0.115,1.638,1.055,0.143,1.674,1.007,0.12,1.613,0.982,0.137,1.552,0.986,0.148,1.506,0.916,0.149,1.528,0.873,0.117,1.565,1.488,0.09048,1.8828,1.50537,0.09585,1.8803,1.49381,0.10248,1.8803,1.50537,0.09585,1.8753,1.49381,0.10248,1.8753,1.488,0.09048,1.8728,1.47643,0.0971,1.8803,1.47643,0.0971,1.8753,1.47063,0.0851,1.8803,1.47063,0.0851,1.8753,1.48219,0.07847,1.8803,1.48219,0.07847,1.8753,1.49957,0.08385,1.8803,1.49957,0.08385,1.8753,1.10978,0.14718,1.73365,1.10092,0.13978,1.73671,1.11022,0.13238,1.7355,1.11908,0.13978,1.73244,1.095,0.13139,1.67075,1.16442,0.14659,1.74259,1.15666,0.13953,1.74743,1.16558,0.13246,1.74537,1.17334,0.13953,1.74053,1.15,0.13115,1.70769,1.21977,0.13634,1.74191,1.21,0.12817,1.74526,1.22023,0.11999,1.74381,1.23,0.12817,1.74046,1.205,0.12048,1.68038,1.27483,0.12666,1.73065,1.26679,0.11996,1.73332,1.27517,0.11325,1.7321,1.28321,0.11996,1.72943,1.26,0.11276,1.66796,1.32962,0.12159,1.71527,1.32077,0.11386,1.71957,1.33038,0.10612,1.71745,1.33923,0.11386,1.71315,1.315,0.10702,1.67325,1.38461,0.11876,1.70089,1.37679,0.11183,1.70501,1.38539,0.10489,1.70294,1.39321,0.11183,1.69882,1.37,0.10512,1.66208,1.43959,0.11349,1.69738,1.43224,0.10686,1.70157,1.44041,0.10024,1.69938,1.44776,0.10686,1.69519,1.425,0.10045,1.66188,1.51405,-0.04661,1.73629,1.5061,-0.053,1.73725,1.51395,-0.05939,1.73571,1.5219,-0.053,1.73475,1.505,-0.05035,1.67906,1.51402,-0.0116,1.7361,1.50611,-0.018,1.73731,1.51398,-0.0244,1.7359,1.52189,-0.018,1.73469,1.505,-0.0171,1.68177,1.51397,0.0244,1.73587,1.50617,0.018,1.73763,1.51403,0.0116,1.73613,1.52183,0.018,1.73437,1.505,0.0171,1.69266,1.51395,0.05939,1.73571,1.5061,0.053,1.73727,1.51405,0.04661,1.73629,1.5219,0.053,1.73473,1.505,0.05035,1.67983],f:[[0,1,2,2],[0,2,3,2],[0,3,4,2],[0,4,5,2],[0,5,6,2],[0,6,7,2],[0,7,8,2],[0,8,9,2],[0,9,10,2],[0,10,11,2],[0,11,12,2],[0,12,13,2],[0,13,14,2],[0,14,15,2],[0,15,16,2],[0,16,17,2],[0,17,18,2],[0,18,19,2],[19,18,20,21,2],[18,17,22,20,1],[17,16,23,22,1],[16,15,24,23,1],[15,14,25,24,1],[14,13,26,25,1],[13,12,27,26,1],[12,11,28,27,1],[11,10,29,28,4],[10,9,30,29,1],[9,8,31,30,1],[8,7,32,31,5],[7,6,33,32,1],[6,5,34,33,1],[5,4,35,34,5],[4,3,36,35,2],[3,2,37,36,2],[2,1,38,37,2],[1,0,39,38,2],[0,19,21,39,2],[21,20,40,41,2],[20,22,42,40,1],[22,23,43,42,1],[23,24,44,43,5],[24,25,45,44,1],[25,26,46,45,1],[26,27,47,46,5],[27,28,48,47,4],[28,29,49,48,1],[29,30,50,49,1],[30,31,51,50,1],[31,32,52,51,1],[32,33,53,52,1],[33,34,54,53,1],[34,35,55,54,1],[35,36,56,55,2],[36,37,57,56,2],[37,38,58,57,2],[38,39,59,58,2],[39,21,41,59,2],[41,40,60,61,2],[40,42,62,60,1],[42,43,63,62,1],[43,44,64,63,1],[44,45,65,64,1],[45,46,66,65,1],[46,47,67,66,4],[47,48,68,67,1],[48,49,69,68,1],[49,50,70,69,5],[50,51,71,70,1],[51,52,72,71,1],[52,53,73,72,5],[53,54,74,73,1],[54,55,75,74,1],[55,56,76,75,2],[56,57,77,76,2],[57,58,78,77,2],[58,59,79,78,2],[59,41,61,79,2],[61,60,80,81,2],[60,62,82,80,5],[62,63,83,82,1],[63,64,84,83,2],[64,65,85,84,2],[65,66,86,85,1],[66,67,87,86,1],[67,68,88,87,1],[68,69,89,88,1],[69,70,90,89,4],[70,71,91,90,1],[71,72,92,91,2],[72,73,93,92,2],[73,74,94,93,1],[74,75,95,94,1],[75,76,96,95,2],[76,77,97,96,2],[77,78,98,97,2],[78,79,99,98,2],[79,61,81,99,2],[81,80,100,101,2],[80,82,102,100,5],[82,83,103,102,1],[83,84,104,103,2],[84,85,105,104,2],[85,86,106,105,1],[86,87,107,106,1],[87,88,108,107,5],[88,89,109,108,4],[89,90,110,109,1],[90,91,111,110,1],[91,92,112,111,2],[92,93,113,112,2],[93,94,114,113,1],[94,95,115,114,1],[95,96,116,115,2],[96,97,117,116,2],[97,98,118,117,7],[98,99,119,118,7],[99,81,101,119,2],[101,100,120,121,2],[100,102,122,120,1],[102,103,123,122,1],[103,104,124,123,2],[104,105,125,124,2],[105,106,126,125,1],[106,107,127,126,1],[107,108,128,127,4],[108,109,129,128,1],[109,110,130,129,1],[110,111,131,130,5],[111,112,132,131,2],[112,113,133,132,2],[113,114,134,133,5],[114,115,135,134,1],[115,116,136,135,2],[116,117,137,136,2],[117,118,138,137,7],[118,119,139,138,7],[119,101,121,139,2],[121,120,140,141,2],[120,122,142,140,1],[122,123,143,142,5],[123,124,144,143,2],[124,125,145,144,2],[125,126,146,145,1],[126,127,147,146,1],[127,128,148,147,1],[128,129,149,148,1],[129,130,150,149,1],[130,131,151,150,1],[131,132,152,151,2],[132,133,153,152,2],[133,134,154,153,5],[134,135,155,154,1],[135,136,156,155,2],[136,137,157,156,2],[137,138,158,157,7],[138,139,159,158,7],[139,121,141,159,2],[141,140,160,161,2],[140,142,162,160,1],[142,143,163,162,5],[143,144,164,163,2],[144,145,165,164,2],[145,146,166,165,5],[146,147,167,166,1],[147,148,168,167,1],[148,149,169,168,5],[149,150,170,169,1],[150,151,171,170,1],[151,152,172,171,2],[152,153,173,172,2],[153,154,174,173,1],[154,155,175,174,1],[155,156,176,175,2],[156,157,177,176,2],[157,158,178,177,7],[158,159,179,178,7],[159,141,161,179,2],[161,160,180,181,2],[160,162,182,180,1],[162,163,183,182,1],[163,164,184,183,1],[164,165,185,184,1],[165,166,186,185,1],[166,167,187,186,1],[167,168,188,187,1],[168,169,189,188,5],[169,170,190,189,1],[170,171,191,190,1],[171,172,192,191,5],[172,173,193,192,1],[173,174,194,193,1],[174,175,195,194,5],[175,176,196,195,2],[176,177,197,196,2],[177,178,198,197,7],[178,179,199,198,7],[179,161,181,199,2],[181,180,200,201,2],[180,182,202,200,1],[182,183,203,202,1],[183,184,204,203,5],[184,185,205,204,1],[185,186,206,205,1],[186,187,207,206,1],[187,188,208,207,1],[188,189,209,208,1],[189,190,210,209,1],[190,191,211,210,1],[191,192,212,211,1],[192,193,213,212,1],[193,194,214,213,1],[194,195,215,214,5],[195,196,216,215,2],[196,197,217,216,2],[197,198,218,217,7],[198,199,219,218,7],[199,181,201,219,2],[201,200,220,221,2],[200,202,222,220,1],[202,203,223,222,1],[203,204,224,223,5],[204,205,225,224,1],[205,206,226,225,1],[206,207,227,226,5],[207,208,228,227,1],[208,209,229,228,1],[209,210,230,229,5],[210,211,231,230,1],[211,212,232,231,1],[212,213,233,232,1],[213,214,234,233,1],[214,215,235,234,1],[215,216,236,235,2],[216,217,237,236,2],[217,218,238,237,7],[218,219,239,238,7],[219,201,221,239,2],[221,220,240,241,2],[220,222,242,240,1],[222,223,243,242,1],[223,224,244,243,1],[224,225,245,244,1],[225,226,246,245,1],[226,227,247,246,1],[227,228,248,247,1],[228,229,249,248,1],[229,230,250,249,5],[230,231,251,250,1],[231,232,252,251,1],[232,233,253,252,5],[233,234,254,253,1],[234,235,255,254,1],[235,236,256,255,2],[236,237,257,256,2],[237,238,258,257,7],[238,239,259,258,7],[239,221,241,259,2],[241,240,260,261,2],[240,242,262,260,5],[242,243,263,262,1],[243,244,264,263,1],[244,245,265,264,5],[245,246,266,265,1],[246,247,267,266,1],[247,248,268,267,1],[248,249,269,268,1],[249,250,270,269,1],[250,251,271,270,1],[251,252,272,271,1],[252,253,273,272,1],[253,254,274,273,1],[254,255,275,274,1],[255,256,276,275,2],[256,257,277,276,2],[257,258,278,277,7],[258,259,279,278,7],[259,241,261,279,2],[261,260,280,281,2],[260,262,282,280,1],[262,263,283,282,1],[263,264,284,283,1],[264,265,285,284,5],[265,266,286,285,1],[266,267,287,286,1],[267,268,288,287,5],[268,269,289,288,1],[269,270,290,289,1],[270,271,291,290,5],[271,272,292,291,1],[272,273,293,292,1],[273,274,294,293,1],[274,275,295,294,1],[275,276,296,295,2],[276,277,297,296,2],[277,278,298,297,7],[278,279,299,298,7],[279,261,281,299,2],[281,280,282,1],[281,282,283,1],[281,283,284,1],[281,284,285,1],[281,285,286,1],[281,286,287,1],[281,287,288,1],[281,288,289,1],[281,289,290,1],[281,290,291,1],[281,291,292,1],[281,292,293,1],[281,293,294,1],[281,294,295,1],[281,295,296,1],[281,296,297,1],[281,297,298,1],[281,298,299,1],[300,301,302,6],[301,303,304,302,6],[305,304,303,6],[300,302,306,6],[302,304,307,306,6],[305,307,304,6],[300,306,308,6],[306,307,309,308,6],[305,309,307,6],[300,308,310,6],[308,309,311,310,6],[305,311,309,6],[300,310,312,6],[310,311,313,312,6],[305,313,311,6],[300,312,314,6],[312,313,315,314,6],[305,315,313,6],[300,314,316,6],[314,315,317,316,6],[305,317,315,6],[300,316,301,6],[316,317,303,301,6],[305,303,317,6],[318,319,320,4],[318,321,319,5],[318,322,321,5],[318,320,322,3],[323,324,325,4],[323,326,324,5],[323,327,326,5],[323,325,327,3],[328,329,330,4],[328,331,329,5],[328,332,331,5],[328,330,332,4],[333,334,335,4],[333,336,334,5],[333,337,336,5],[333,335,337,4],[338,339,340,4],[338,341,339,5],[338,342,341,5],[338,340,342,4],[343,344,345,4],[343,346,344,5],[343,347,346,5],[343,345,347,4],[348,349,350,4],[348,351,349,5],[348,352,351,5],[348,350,352,4],[353,354,355,4],[353,356,354,5],[353,357,356,5],[353,355,357,4],[358,359,360,4],[358,361,359,5],[358,362,361,5],[358,360,362,3],[363,364,365,4],[363,366,364,5],[363,367,366,5],[363,365,367,4],[368,369,370,4],[368,371,369,5],[368,372,371,5],[368,370,372,4],[373,374,375,4],[373,376,374,5],[373,377,376,5],[373,375,377,4],[378,379,380,4],[378,381,379,5],[378,382,381,5],[378,380,382,4],[383,384,385,4],[383,386,384,5],[383,387,386,5],[383,385,387,4],[388,389,390,4],[388,391,389,5],[388,392,391,5],[388,390,392,4],[393,394,395,4],[393,396,394,5],[393,397,396,5],[393,395,397,3],[398,399,400,4],[398,401,399,5],[398,402,401,5],[398,400,402,3],[403,404,405,4],[403,406,404,5],[403,407,406,5],[403,405,407,4],[408,409,410,4],[408,411,409,5],[408,412,411,5],[408,410,412,4],[413,414,415,4],[413,416,414,5],[413,417,416,5],[413,415,417,3],[418,419,420,4],[418,421,419,5],[418,422,421,5],[418,420,422,4],[423,424,425,4],[423,426,424,5],[423,427,426,5],[423,425,427,4],[428,429,430,431,4],[431,430,432,4],[430,429,432,4],[429,428,432,4],[428,431,432,4],[433,434,435,436,4],[436,435,437,4],[435,434,437,4],[434,433,437,4],[433,436,437,4],[438,439,440,441,4],[441,440,442,4],[440,439,442,4],[439,438,442,4],[438,441,442,4],[443,444,445,446,4],[446,445,447,4],[445,444,447,4],[444,443,447,4],[443,446,447,4],[448,449,450,451,4],[451,450,452,4],[450,449,452,4],[449,448,452,4],[448,451,452,4],[453,454,455,10],[454,456,455,10],[456,457,455,10],[457,458,455,10],[458,453,455,10],[459,460,461,11],[460,462,463,461,11],[464,463,462,11],[459,461,465,11],[461,463,466,465,11],[464,466,463,11],[459,465,467,11],[465,466,468,467,11],[464,468,466,11],[459,467,469,11],[467,468,470,469,11],[464,470,468,11],[459,469,471,11],[469,470,472,471,11],[464,472,470,11],[459,471,460,11],[471,472,462,460,11],[464,462,472,11],[473,474,475,6],[474,476,475,7],[476,477,475,7],[477,478,475,6],[478,479,475,7],[479,480,475,7],[480,481,475,6],[481,473,475,6],[482,483,484,13],[483,485,486,484,13],[487,486,485,13],[482,484,488,13],[484,486,489,488,13],[487,489,486,13],[482,488,490,13],[488,489,491,490,13],[487,491,489,13],[482,490,492,13],[490,491,493,492,13],[487,493,491,13],[482,492,494,13],[492,493,495,494,13],[487,495,493,13],[482,494,483,13],[494,495,485,483,13],[487,485,495,13],[496,497,498,499,9],[499,498,500,9],[498,497,500,9],[497,496,500,9],[496,499,500,9],[501,502,503,504,9],[504,503,505,9],[503,502,505,9],[502,501,505,9],[501,504,505,9],[506,507,508,509,9],[509,508,510,9],[508,507,510,9],[507,506,510,9],[506,509,510,9],[511,512,513,514,9],[514,513,515,9],[513,512,515,9],[512,511,515,9],[511,514,515,9],[516,517,518,519,9],[519,518,520,9],[518,517,520,9],[517,516,520,9],[516,519,520,9],[521,522,523,524,9],[524,523,525,9],[523,522,525,9],[522,521,525,9],[521,524,525,9],[526,527,528,529,9],[529,528,530,9],[528,527,530,9],[527,526,530,9],[526,529,530,9],[531,532,533,4],[532,534,533,5],[534,535,533,5],[535,531,533,4],[536,537,538,4],[537,539,538,5],[539,540,538,5],[540,536,538,3],[541,542,543,4],[542,544,543,5],[544,545,543,5],[545,541,543,3],[546,547,548,4],[547,549,548,5],[549,550,548,5],[550,546,548,4],[551,552,553,4],[552,554,553,5],[554,555,553,5],[555,551,553,3],[556,557,558,4],[557,559,558,5],[559,560,558,5],[560,556,558,4],[561,562,563,4],[562,564,563,5],[564,565,563,5],[565,561,563,4],[566,567,568,4],[567,569,568,5],[569,570,568,5],[570,566,568,3],[571,572,573,4],[572,574,573,5],[574,575,573,5],[575,571,573,4],[576,577,578,4],[577,579,578,5],[579,580,578,5],[580,576,578,3],[581,582,583,4],[582,584,583,5],[584,585,583,5],[585,581,583,4],[586,587,588,4],[587,589,588,5],[589,590,588,5],[590,586,588,3],[591,592,593,4],[592,594,593,5],[594,595,593,5],[595,591,593,3],[596,597,598,4],[597,599,598,5],[599,600,598,5],[600,596,598,3],[601,602,603,4],[602,604,603,5],[604,605,603,5],[605,601,603,4],[606,607,608,4],[607,609,608,5],[609,610,608,5],[610,606,608,4],[611,612,613,4],[612,614,613,5],[614,615,613,5],[615,611,613,3],[616,617,618,4],[617,619,618,5],[619,620,618,5],[620,616,618,3],[621,622,623,4],[622,624,623,5],[624,625,623,5],[625,621,623,3],[626,627,628,4],[627,629,628,5],[629,630,628,5],[630,626,628,3],[631,632,633,4],[632,634,633,5],[634,635,633,5],[635,631,633,3],[636,637,638,4],[637,639,638,5],[639,640,638,5],[640,636,638,3],[641,642,643,644,4],[644,643,645,4],[643,642,645,4],[642,641,645,4],[641,644,645,4],[646,647,648,649,4],[649,648,650,4],[648,647,650,4],[647,646,650,4],[646,649,650,4],[651,652,653,654,4],[654,653,655,4],[653,652,655,4],[652,651,655,4],[651,654,655,4],[656,657,658,659,4],[659,658,660,4],[658,657,660,4],[657,656,660,4],[656,659,660,4],[661,662,663,664,4],[664,663,665,4],[663,662,665,4],[662,661,665,4],[661,664,665,4],[666,667,668,10],[666,669,667,10],[666,670,669,10],[666,671,670,10],[666,668,671,10],[672,673,674,11],[673,675,676,674,11],[677,676,675,11],[672,674,678,11],[674,676,679,678,11],[677,679,676,11],[672,678,680,11],[678,679,681,680,11],[677,681,679,11],[672,680,682,11],[680,681,683,682,11],[677,683,681,11],[672,682,684,11],[682,683,685,684,11],[677,685,683,11],[672,684,673,11],[684,685,675,673,11],[677,675,685,11],[686,687,688,6],[686,689,687,7],[686,690,689,7],[686,691,690,6],[686,692,691,7],[686,693,692,7],[686,694,693,6],[686,688,694,6],[695,696,697,13],[696,698,699,697,13],[700,699,698,13],[695,697,701,13],[697,699,702,701,13],[700,702,699,13],[695,701,703,13],[701,702,704,703,13],[700,704,702,13],[695,703,705,13],[703,704,706,705,13],[700,706,704,13],[695,705,707,13],[705,706,708,707,13],[700,708,706,13],[695,707,696,13],[707,708,698,696,13],[700,698,708,13],[709,710,711,712,9],[712,711,713,9],[711,710,713,9],[710,709,713,9],[709,712,713,9],[714,715,716,717,9],[717,716,718,9],[716,715,718,9],[715,714,718,9],[714,717,718,9],[719,720,721,722,9],[722,721,723,9],[721,720,723,9],[720,719,723,9],[719,722,723,9],[724,725,726,727,9],[727,726,728,9],[726,725,728,9],[725,724,728,9],[724,727,728,9],[729,730,731,732,9],[732,731,733,9],[731,730,733,9],[730,729,733,9],[729,732,733,9],[734,735,736,737,9],[737,736,738,9],[736,735,738,9],[735,734,738,9],[734,737,738,9],[739,740,741,742,9],[742,741,743,9],[741,740,743,9],[740,739,743,9],[739,742,743,9],[744,745,746,747,9],[747,746,748,9],[746,745,748,9],[745,744,748,9],[744,747,748,9],[749,750,751,752,9],[752,751,753,9],[751,750,753,9],[750,749,753,9],[749,752,753,9],[754,755,756,757,9],[757,756,758,9],[756,755,758,9],[755,754,758,9],[754,757,758,9],[759,760,761,762,9],[762,761,763,9],[761,760,763,9],[760,759,763,9],[759,762,763,9]]},jaw:{v:[0.811,0.09299,1.57292,0.811,0.05641,1.55669,0.811,0,1.551,0.811,-0.05641,1.55669,0.811,-0.09299,1.57292,0.811,-0.106,1.5994,0.811,-0.09299,1.6331,0.811,-0.05641,1.65375,0.811,0,1.661,0.811,0.05641,1.65375,0.811,0.09299,1.6331,0.811,0.106,1.5994,0.9,0.14388,1.56137,0.9,0.164,1.5292,0.9,0.08728,1.58108,0.9,0,1.588,0.9,-0.08728,1.58108,0.9,-0.14388,1.56137,0.9,-0.164,1.5292,0.9,-0.14388,1.50392,0.9,-0.08728,1.48843,0.9,0,1.483,0.9,0.08728,1.48843,0.9,0.14388,1.50392,1.004,0.15353,1.48824,1.004,0.175,1.44504,1.004,0.09313,1.51471,1.004,0,1.524,1.004,-0.09313,1.51471,1.004,-0.15353,1.48824,1.004,-0.175,1.44504,1.004,-0.15353,1.4111,1.004,-0.09313,1.3903,1.004,0,1.383,1.004,0.09313,1.3903,1.004,0.15353,1.4111,1.118,0.14125,1.43137,1.118,0.161,1.3992,1.118,0.08568,1.45108,1.118,0,1.458,1.118,-0.08568,1.45108,1.118,-0.14125,1.43137,1.118,-0.161,1.3992,1.118,-0.14125,1.37392,1.118,-0.08568,1.35843,1.118,0,1.353,1.118,0.08568,1.35843,1.118,0.14125,1.37392,1.24,0.12195,1.3941,1.24,0.139,1.3604,1.24,0.07397,1.41475,1.24,0,1.422,1.24,-0.07397,1.41475,1.24,-0.12195,1.3941,1.24,-0.139,1.3604,1.24,-0.12195,1.33392,1.24,-0.07397,1.31769,1.24,0,1.312,1.24,0.07397,1.31769,1.24,0.12195,1.33392,1.348,0.10265,1.38712,1.348,0.117,1.35464,1.348,0.06227,1.40702,1.348,0,1.414,1.348,-0.06227,1.40702,1.348,-0.10265,1.38712,1.348,-0.117,1.35464,1.348,-0.10265,1.32912,1.348,-0.06227,1.31349,1.348,0,1.308,1.348,0.06227,1.31349,1.348,0.10265,1.32912,1.418,0.06843,1.40553,1.418,0.078,1.38684,1.418,0.04151,1.41698,1.418,0,1.421,1.418,-0.04151,1.41698,1.418,-0.06843,1.40553,1.418,-0.078,1.38684,1.418,-0.06843,1.37215,1.418,-0.04151,1.36316,1.418,0,1.36,1.418,0.04151,1.36316,1.418,0.06843,1.37215,1.453,0.03334,1.41884,1.453,0.038,1.40536,1.453,0.02022,1.4271,1.453,0,1.43,1.453,-0.02022,1.4271,1.453,-0.03334,1.41884,1.453,-0.038,1.40536,1.453,-0.03334,1.39477,1.453,-0.02022,1.38828,1.453,0,1.386,1.453,0.02022,1.38828,1.453,0.03334,1.39477,1.192,0,1.46,1.3323,0,1.441,1.29947,0.04231,1.441,1.3323,0,1.403,1.29947,0.04231,1.403,1.192,0,1.384,1.21636,0.06482,1.441,1.21636,0.06482,1.403,1.12185,0.057,1.441,1.12185,0.057,1.403,1.06016,0.02251,1.441,1.06016,0.02251,1.403,1.06016,-0.02251,1.441,1.06016,-0.02251,1.403,1.12185,-0.057,1.441,1.12185,-0.057,1.403,1.21636,-0.06482,1.441,1.21636,-0.06482,1.403,1.29947,-0.04231,1.441,1.29947,-0.04231,1.403,0.91375,-0.17758,1.51518,0.94,-0.16708,1.48079,0.9862,-0.17705,1.45664,0.8707,-0.15285,1.55009,0.94,-0.16918,1.51314,1.02375,-0.18469,1.43369,1.05,-0.16816,1.40947,1.0962,-0.16761,1.40564,0.9807,-0.18046,1.46113,1.05,-0.17028,1.4439,1.13375,-0.17029,1.39138,1.16,-0.15273,1.37144,1.2062,-0.14904,1.36889,1.0907,-0.17229,1.40781,1.16,-0.15464,1.40049,1.24375,-0.15037,1.35731,1.27,-0.13282,1.3441,1.3162,-0.12743,1.3541,1.2007,-0.15403,1.37064,1.27,-0.13448,1.37375,1.02833,-0.10466,1.48326,1.03724,-0.11225,1.48705,1.02767,-0.11985,1.48553,1.01876,-0.11225,1.48174,1.016,-0.10552,1.52616,1.08739,-0.10006,1.4518,1.09599,-0.10753,1.45594,1.08661,-0.11499,1.45418,1.07801,-0.10753,1.45004,1.075,-0.10108,1.48951,1.14622,-0.09594,1.42728,1.15304,-0.10175,1.43007,1.14578,-0.10755,1.42884,1.13896,-0.10175,1.42605,1.134,-0.09564,1.47008,1.20523,-0.08917,1.40955,1.21181,-0.09481,1.41236,1.20477,-0.10045,1.41103,1.19819,-0.09481,1.40822,1.193,-0.08912,1.44983,1.26431,-0.08037,1.39717,1.27254,-0.0875,1.40096,1.26369,-0.09463,1.39904,1.25546,-0.0875,1.39525,1.252,-0.08225,1.43402,1.3232,-0.07212,1.39331,1.33215,-0.07966,1.39649,1.3228,-0.08719,1.3948,1.31385,-0.07966,1.39163,1.311,-0.07488,1.43923,1.38212,-0.05807,1.39851,1.38917,-0.06398,1.40082,1.38188,-0.06988,1.39943,1.37483,-0.06398,1.39712,1.37,-0.06014,1.44543,0.9862,0.17705,1.45664,0.94,0.16708,1.48079,0.91375,0.17758,1.51518,0.8707,0.15285,1.55009,0.94,0.16918,1.51314,1.0962,0.16761,1.40564,1.05,0.16816,1.40947,1.02375,0.18469,1.43369,0.9807,0.18046,1.46113,1.05,0.17028,1.4439,1.2062,0.14904,1.36889,1.16,0.15273,1.37144,1.13375,0.17029,1.39138,1.0907,0.17229,1.40781,1.16,0.15464,1.40049,1.3162,0.12743,1.3541,1.27,0.13282,1.3441,1.24375,0.15037,1.35731,1.2007,0.15403,1.37064,1.27,0.13448,1.37375,1.02752,0.11888,1.48564,1.03588,0.11225,1.48744,1.02848,0.10563,1.48315,1.02012,0.11225,1.48135,1.016,0.10552,1.51548,1.08661,0.1145,1.45414,1.09536,0.10753,1.45586,1.08739,0.10056,1.45184,1.07864,0.10753,1.45012,1.075,0.10108,1.48795,1.14579,0.10845,1.42887,1.15419,0.10175,1.43013,1.14621,0.09504,1.42725,1.13781,0.10175,1.42598,1.134,0.09564,1.47545,1.2048,0.10168,1.41108,1.21337,0.09481,1.41246,1.2052,0.08794,1.4095,1.19663,0.09481,1.40812,1.193,0.08912,1.45667,1.26359,0.09484,1.39917,1.27267,0.0875,1.40141,1.26441,0.08016,1.39704,1.25533,0.0875,1.3948,1.252,0.08225,1.4296,1.32275,0.08756,1.3949,1.33254,0.07966,1.39684,1.32325,0.07176,1.39321,1.31346,0.07966,1.39127,1.311,0.07488,1.43518,1.38171,0.07171,1.39977,1.39113,0.06398,1.40232,1.38229,0.05625,1.39817,1.37287,0.06398,1.39562,1.37,0.06014,1.43171,1.43404,-0.03541,1.42063,1.44097,-0.041,1.42168,1.43396,-0.04659,1.42137,1.42703,-0.041,1.42032,1.431,-0.03895,1.45176,1.434,0.0056,1.421,1.44096,0,1.42174,1.434,-0.0056,1.421,1.42704,0,1.42026,1.431,0,1.44931,1.43396,0.04659,1.42137,1.44097,0.041,1.42168,1.43404,0.03541,1.42063,1.42703,0.041,1.42032,1.431,0.03895,1.4518],f:[[0,1,2,2],[0,2,3,2],[0,3,4,2],[0,4,5,2],[0,5,6,2],[0,6,7,2],[0,7,8,2],[0,8,9,2],[0,9,10,2],[0,10,11,2],[11,10,12,13,1],[10,9,14,12,7],[9,8,15,14,7],[8,7,16,15,7],[7,6,17,16,7],[6,5,18,17,1],[5,4,19,18,2],[4,3,20,19,2],[3,2,21,20,2],[2,1,22,21,2],[1,0,23,22,2],[0,11,13,23,2],[13,12,24,25,1],[12,14,26,24,7],[14,15,27,26,7],[15,16,28,27,7],[16,17,29,28,7],[17,18,30,29,1],[18,19,31,30,2],[19,20,32,31,2],[20,21,33,32,2],[21,22,34,33,2],[22,23,35,34,2],[23,13,25,35,2],[25,24,36,37,1],[24,26,38,36,7],[26,27,39,38,7],[27,28,40,39,7],[28,29,41,40,7],[29,30,42,41,1],[30,31,43,42,2],[31,32,44,43,2],[32,33,45,44,2],[33,34,46,45,2],[34,35,47,46,2],[35,25,37,47,2],[37,36,48,49,1],[36,38,50,48,7],[38,39,51,50,7],[39,40,52,51,7],[40,41,53,52,7],[41,42,54,53,1],[42,43,55,54,2],[43,44,56,55,2],[44,45,57,56,2],[45,46,58,57,2],[46,47,59,58,2],[47,37,49,59,2],[49,48,60,61,1],[48,50,62,60,7],[50,51,63,62,7],[51,52,64,63,7],[52,53,65,64,7],[53,54,66,65,1],[54,55,67,66,2],[55,56,68,67,2],[56,57,69,68,2],[57,58,70,69,2],[58,59,71,70,2],[59,49,61,71,2],[61,60,72,73,1],[60,62,74,72,7],[62,63,75,74,7],[63,64,76,75,7],[64,65,77,76,7],[65,66,78,77,1],[66,67,79,78,2],[67,68,80,79,2],[68,69,81,80,2],[69,70,82,81,2],[70,71,83,82,2],[71,61,73,83,2],[73,72,84,85,1],[72,74,86,84,7],[74,75,87,86,7],[75,76,88,87,7],[76,77,89,88,7],[77,78,90,89,1],[78,79,91,90,2],[79,80,92,91,2],[80,81,93,92,2],[81,82,94,93,2],[82,83,95,94,2],[83,73,85,95,2],[85,84,86,1],[85,86,87,1],[85,87,88,1],[85,88,89,1],[85,89,90,1],[85,90,91,1],[85,91,92,1],[85,92,93,1],[85,93,94,1],[85,94,95,1],[96,97,98,8],[97,99,100,98,8],[101,100,99,8],[96,98,102,8],[98,100,103,102,8],[101,103,100,8],[96,102,104,8],[102,103,105,104,8],[101,105,103,8],[96,104,106,8],[104,105,107,106,8],[101,107,105,8],[96,106,108,8],[106,107,109,108,8],[101,109,107,8],[96,108,110,8],[108,109,111,110,8],[101,111,109,8],[96,110,112,8],[110,111,113,112,8],[101,113,111,8],[96,112,114,8],[112,113,115,114,8],[101,115,113,8],[96,114,97,8],[114,115,99,97,8],[101,99,115,8],[116,117,118,4],[116,119,117,5],[116,120,119,5],[116,118,120,4],[121,122,123,4],[121,124,122,5],[121,125,124,5],[121,123,125,3],[126,127,128,4],[126,129,127,5],[126,130,129,5],[126,128,130,3],[131,132,133,4],[131,134,132,5],[131,135,134,5],[131,133,135,4],[136,137,138,139,9],[139,138,140,9],[138,137,140,9],[137,136,140,9],[136,139,140,9],[141,142,143,144,9],[144,143,145,9],[143,142,145,9],[142,141,145,9],[141,144,145,9],[146,147,148,149,9],[149,148,150,9],[148,147,150,9],[147,146,150,9],[146,149,150,9],[151,152,153,154,9],[154,153,155,9],[153,152,155,9],[152,151,155,9],[151,154,155,9],[156,157,158,159,9],[159,158,160,9],[158,157,160,9],[157,156,160,9],[156,159,160,9],[161,162,163,164,9],[164,163,165,9],[163,162,165,9],[162,161,165,9],[161,164,165,9],[166,167,168,169,9],[169,168,170,9],[168,167,170,9],[167,166,170,9],[166,169,170,9],[171,172,173,4],[172,174,173,5],[174,175,173,5],[175,171,173,4],[176,177,178,4],[177,179,178,5],[179,180,178,5],[180,176,178,4],[181,182,183,4],[182,184,183,5],[184,185,183,5],[185,181,183,4],[186,187,188,4],[187,189,188,5],[189,190,188,5],[190,186,188,3],[191,192,193,194,9],[194,193,195,9],[193,192,195,9],[192,191,195,9],[191,194,195,9],[196,197,198,199,9],[199,198,200,9],[198,197,200,9],[197,196,200,9],[196,199,200,9],[201,202,203,204,9],[204,203,205,9],[203,202,205,9],[202,201,205,9],[201,204,205,9],[206,207,208,209,9],[209,208,210,9],[208,207,210,9],[207,206,210,9],[206,209,210,9],[211,212,213,214,9],[214,213,215,9],[213,212,215,9],[212,211,215,9],[211,214,215,9],[216,217,218,219,9],[219,218,220,9],[218,217,220,9],[217,216,220,9],[216,219,220,9],[221,222,223,224,9],[224,223,225,9],[223,222,225,9],[222,221,225,9],[221,224,225,9],[226,227,228,229,9],[229,228,230,9],[228,227,230,9],[227,226,230,9],[226,229,230,9],[231,232,233,234,9],[234,233,235,9],[233,232,235,9],[232,231,235,9],[231,234,235,9],[236,237,238,239,9],[239,238,240,9],[238,237,240,9],[237,236,240,9],[236,239,240,9]]}};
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
/* v6.13 (Shoma 2026-12-15 19:07): the final inhale is
   not just the face lifting -- his whole upper body
   arches BACK as he draws the breath in, holds that
   arch through the gachan and the silence, and at the
   instant of firing snaps from the arch into a forward
   hunch as the beam spouts from his mouth. lean is
   +1 arched back / -1 hunched forward; the shift grows
   with height (feet and pelvis stay planted, chest
   moves less than the head), so the torso bends instead
   of the whole body sliding. The same shift drives the
   body projection, the depth sort and the mouth/beam
   origin, so the shaft root can never detach. */
function gzLeanShift(lean,z){
 var q=Math.max(0,Math.min(1,(z-0.75)/1.65));
 return 0.20*(lean||0)*Math.pow(q,1.35);
}
function gzHeadPose(){
 var angle=0,lift=0,breath=0,lean=0;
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
  if(ph<GZ_BEAM.fin){
   var k=smooth01(ph/GZ_BEAM.fin);
   angle=-0.035*k;lift=-0.012*k;
  }else if(ph<GZ_BEAM.hold){
   /* inhale: head up AND the upper body arches back */
   var k2=smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
   angle=-0.035+0.435*k2;
   lift=-0.012+0.122*k2;
   breath=k2;
   lean=k2;
  }else if(ph<GZ_BEAM.fire){
   /* gachan + silence: the arch is HELD (deepening a
      little as he compresses), chest still full -- the
      release is saved for the firing instant */
   var k3=smooth01((ph-GZ_BEAM.hold)/(GZ_BEAM.fire-GZ_BEAM.hold));
   angle=0.40-0.06*k3;
   lift=0.11-0.01*k3;
   breath=1-0.25*k3;
   lean=1+0.08*k3;
  }else if(ph<=GZ_BEAM.end){
   /* firing: in 0.22s he snaps from the arch into a
      forward hunch, head dropping toward the target as
      the beam leaves his mouth, then keeps pushing
      into the hunch while the shaft travels */
   var u=Math.min(1,(ph-GZ_BEAM.fire)/0.22);
   var snap=1-Math.pow(1-u,3); /* ease-out: sudden */
   lean=1.08-1.96*snap
    -0.10*smooth01(Math.min(1,
      (ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire)));
   angle=0.34-0.58*snap;
   lift=0.10-0.17*snap;
   breath=0.75*(1-0.75*snap);
  }else{
   var k4=smooth01((ph-GZ_BEAM.end)/(GZ_BEAM.dur-GZ_BEAM.end));
   angle=-0.24*(1-k4);lift=-0.07*(1-k4);
   lean=-0.98*(1-k4);
   breath=0.1875*(1-k4);
  }
 }
 var roar=gzRoarEnv();
 if(roar>0){
  /* head thrown up and back, further than the inhale,
      with a tremor running through the neck */
   angle+=0.55*roar;
   lift+=0.10*roar;
   lean=Math.max(lean,0.65*roar);
   breath=Math.max(breath,roar);
   swayX+=roar*0.012*Math.sin(gz.roarT*52);
   swayY+=roar*0.010*Math.sin(gz.roarT*47+1.3);
  }
 return {angle:angle,lift:lift,breath:Math.max(0,breath),
   lean:lean,swayX:swayX,swayY:swayY,swayZ:swayZ,roar:roar};
}
function gzHeadPoint(p,pose){
 pose=pose||gzHeadPose();
 var dx=(p[0]-GZ_HEAD_SRC_PIVOT[0])*GZ_HEAD_SCALE*GZ_HEAD_DEPTH;
 var dz=(p[2]-GZ_HEAD_SRC_PIVOT[2])*GZ_HEAD_SCALE;
 var ca=Math.cos(pose.angle),sa=Math.sin(pose.angle);
 return [GZ_HEAD_PIVOT[0]+(pose.swayX||0)+dx*ca-dz*sa,
         p[1]*GZ_HEAD_SCALE*GZ_HEAD_WIDTH+(pose.swayY||0),
         GZ_HEAD_PIVOT[2]+pose.lift+dx*sa+dz*ca];
}
/* v6.06 (Shoma 17:45, Godzilla 2023 head model): the
   mouth hangs wide open even at rest, red interior and
   thin fangs showing; wider still for the inhale/shot. */
function gzJawDrop(){
 var roarJaw=0.22+0.38*gzRoarEnv(); /* roar: widest of all */
 if(gz.act!=="beam")return roarJaw;
 var ph=gz.actPhase;
 var beamJaw;
 if(ph<GZ_BEAM.fin)beamJaw=0.22;
 else if(ph<GZ_BEAM.hold)
  beamJaw=0.22+0.22*smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
 else if(ph<GZ_BEAM.fire)
  beamJaw=0.44+0.10*smooth01((ph-GZ_BEAM.hold)/(GZ_BEAM.fire-GZ_BEAM.hold));
 else if(ph<=GZ_BEAM.end)beamJaw=0.54;
 else beamJaw=0.22+0.32*(1-smooth01((ph-GZ_BEAM.end)/(GZ_BEAM.dur-GZ_BEAM.end)));
 return Math.max(beamJaw,roarJaw);
}
function gzActUpdate(dt){
 if(gz.mode!=="walk"){gz.charge=0;return;}
 var foe=kaijuFoe(gz);
 if(foe){
  /* v5.81: angry -- face the foe and keep the beam on him */
  kaijuTurn(gz,foe.x-gz.x,foe.y-gz.y,dt,0.9);
  gz.beamTx=foe.x;gz.beamTy=foe.y;
 }
 if(gz.act==="none"){
  gz.actT-=dt;
  var fdist=foe?Math.hypot(foe.x-gz.x,foe.y-gz.y):1e9;
  if(gz.actT<=0&&gz.x>4&&gz.x<W-4&&gz.y>4&&gz.y<H-4&&
     (!foe||fdist<16)){
   gz.act=foe?(fdist<3.4?"tail":"beam")
             :((gz.actCount=(gz.actCount||0)+1)%2?"beam":"tail");
   gz.actPhase=0;gz.tailHitDone=false;
   gz.actDur=gz.act==="beam"?GZ_BEAM.dur:1.5;
   if(gz.act==="beam"){
    if(!foe){var t=gzPickBeamTarget();gz.beamTx=t[0];gz.beamTy=t[1];}
    gz.beamBoomed=false;gz.beamCut=false;gz.beamVoice=null;
    gz.beamWakeSnd=0;
    gz.beamSounded=false;gz.snapped=false;gz.compress=0;
    gz.breathSounded=false;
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
  if(ph>=GZ_BEAM.fin&&!gz.breathSounded){
   gz.breathSounded=true;
   gzPlayBuf(gzAudio.breathBuf,0.95*gzScreenVol(gz.x,gz.y),0.92);
  }
  if(ph<GZ_BEAM.hold&&rnd()<dt*2.2){
   var back2=0.6+rnd()*3.4;
   gzSpawnDust(gz.x-gz.hx*back2+(rnd()-0.5)*1.4,
               gz.y-gz.hy*back2+(rnd()-0.5)*1.4,1,false);
  }
  if(ph>=GZ_BEAM.hold&&!gz.snapped){
   gz.snapped=true;
   gz.shake=Math.min(2.0,gz.shake+0.85);
   gzPlayBuf(gzAudio.crashBuf,0.55*gzScreenVol(gz.x,gz.y),1.5);
   gzPlayBuf(gzAudio.stepBuf,0.70*gzScreenVol(gz.x,gz.y),0.55,0.07);
   if(gzAudio.theme)gzAudio.themeFade={to:0,t:0,keep:true}; /* silence */
  }
  if(ph>=GZ_BEAM.fire&&!gz.beamSounded){
   gz.beamSounded=true;
   /* v6.13: the arch-to-hunch snap lands in the ground */
   gz.shake=Math.max(gz.shake,0.45*gzScreenVol(gz.x,gz.y));
   gz.beamVoice=gzPlayBuf(gzAudio.beamBuf,
    1.0*gzScreenVol(gz.x,gz.y),0.96);
   /* v6.07: the theme stays down through impact and the
      stillness; it returns only with the explosion. */
  }
  gzBeamWake(ph); /* v6.10: corridor buildings blow away */
  if(ph>=GZ_BEAM.end&&!gz.beamCut){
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
   gz.tailHitDone=true;kaijuMeleeHit(gz,3.4,14);
  }
  if(k>0.32&&k<0.72){
   /* tail arc behind him flattens what it passes through */
   var bx=gz.x-gz.hx*2.3+(-gz.hy)*gz.tailSweep*0.8,
       by=gz.y-gz.hy*2.3+(gz.hx)*gz.tailSweep*0.8;
   vehicleShock(bx,by,2.2,2.0,"godzilla");
   gzCrushAt(bx,by,1.5);
   var cx=Math.round(bx),cy=Math.round(by);
   for(var yy=cy-2;yy<=cy+2;yy++)for(var xx=cx-2;xx<=cx+2;xx++){
    var a=tile(xx,yy);if(!a||!a.b)continue;
    var key=xx+","+yy;if(gzHit[key])continue;
    if(Math.hypot(xx+0.5-bx,yy+0.5-by)>1.35)continue;
    var px=(-gz.hy),py=(gz.hx);
    gzHit[key]={t:0,dx:px,dy:py,seed:a.b.seed};
    gzSpawnDebris(xx+0.5,yy+0.5,10,4.4,40);
    gzSpawnDust(xx+0.5,yy+0.5,4,true);
    gz.shake=Math.min(1.8,gz.shake+0.85*gzScreenVol(xx,yy));
    gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(xx,yy),0.9+rnd()*0.14);
   }
  }
 }
 if(gz.actPhase>=gz.actDur){
  var wasBeam=gz.act==="beam";
  gz.act="none";gz.actPhase=0;gz.charge=0;gz.tailSweep=0;
  gz.compress=0;gz.snapped=false;gz.breathSounded=false;
  /* the shot burns him too: no rapid fire */
  gz.actT=wasBeam?(kaijuFoe(gz)?6+rnd()*4:14+rnd()*10)
                 :(kaijuFoe(gz)?2.5+rnd()*2:9+rnd()*8);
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
 if(viewMode==="top")s[1]-=z*cam.zoom;
 return s;
}
/* v5.94 (Shoma 14:39): first the whole screen blows out
   white. Drawn on the label layer, over the town and the
   name plates, after they are drawn; the layer is cleared
   every frame so no white can be left behind. */
function gzDrawFlash(){
 for(var i=0;i<gzFire.length;i++){
  var p=gzFire[i];
  if(p.kind!=="flash"||p.life<0)continue;
  var a=p.life<0.06?(p.life/0.06)*0.97
                   :0.97*Math.exp(-(p.life-0.06)*5.2);
  if(a<0.01)continue;
  lctx.fillStyle="rgba(255,255,255,"+a.toFixed(3)+")";
  lctx.fillRect(0,0,viewW,viewH);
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
function gzSmokeBlob(cx,cy,rx,ry,seed,alpha,rgb,grain){
 if(rx<0.6||alpha<=0.003)return;
 grain=grain==null?0.7:grain;
 ctx.fillStyle="rgba("+rgb+","+alpha.toFixed(3)+")";
 gzSmokePath(cx,cy,rx,ry,seed);ctx.fill();
 ctx.fillStyle="rgba("+rgb+","+(alpha*0.55).toFixed(3)+")";
 gzSmokePath(cx-rx*0.22,cy-ry*0.18,rx*0.68,ry*0.66,seed+41.3);
 ctx.fill();
 /* v5.99 (Shoma 15:13): grain particles removed for now */
}
function gzFlameTongues(cx,cy,rx,ry,seed,alpha,count){
 if(alpha<=0.01)return;
 count=count||9;
 for(var i=0;i<count;i++){
  var a=(i/count)*6.283+gzNoise(seed+i*2.9)*0.45;
  var bx=cx+Math.cos(a)*rx*0.55,by=cy+Math.sin(a)*ry*0.45;
  var len=ry*(0.75+0.85*gzNoise(seed+i*6.13));
  var tx=bx+Math.cos(a)*rx*0.55,ty=by-len;
  var px=-Math.sin(a),py=Math.cos(a)*0.35;
  var w=rx*(0.16+0.13*gzNoise(seed+i*4.71));
  var cols=["255,214,112","255,146,38","226,74,24"];
  ctx.fillStyle="rgba("+cols[i%3]+","+(alpha*0.88).toFixed(3)+")";
  ctx.beginPath();
  ctx.moveTo(bx+px*w,by+py*w);
  ctx.quadraticCurveTo(bx+px*w*0.25,by-len*0.58,tx,ty);
  ctx.quadraticCurveTo(bx-px*w*0.25,by-len*0.52,bx-px*w,by-py*w);
  ctx.quadraticCurveTo(bx,by+ry*0.18,bx+px*w,by+py*w);
  ctx.fill();
 }
}
function gzDrawFire(){
 var order={disc:0,stem2:1,stem:1,flame:2,ball:3,cap2:4,cap:4,ring:0};
 var smokeBlue=(gz.act==="beam"&&gz.actPhase>=GZ_BEAM.fire&&
   gz.actPhase<=GZ_BEAM.end)?0.45:0;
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
  var seed=(p.seed==null?((p.x||p.ox||0)*12.3+(p.y||p.oy||0)*7.7)
                        :p.seed*997.3);
  if(p.kind==="disc"){
   var dage=p.life;
   var dr=(0.35+2.65*(1-Math.exp(-dage*1.9)))*TW()*(p.scale||1);
   var ds=gzFirePoint(p.x,p.y,p.z+18+10*smooth01(dage/2));
   var alpha=0.72*Math.min(1,dage/0.12)*
     Math.max(0,1-Math.max(0,dage-1.8)/1.4);
   if(alpha<=0.01)return;
   var segs=36;
   for(var i=0;i<segs;i++){
    if(gzNoise(seed+i*9.17)<0.16+Math.min(0.4,dage*0.14))continue;
    var a=i/segs*6.283+gzNoise(seed+i)*0.09;
    var rad=dr*(0.86+0.27*gzNoise(seed+i*3.71));
    var cx=ds[0]+Math.cos(a)*rad;
    var cy=ds[1]+Math.sin(a)*rad*(viewMode==="top"?0.92:0.42);
    var pr=TW()*(0.085+0.13*gzNoise(seed+i*5.33))*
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
   var bage=p.life;
   var br=Math.max(2,(0.42+1.18*(1-Math.exp(-bage*1.55)))*TW()*(0.72+0.28*(p.scale||1)));
   var bs=gzFirePoint(p.x,p.y,p.z+16+46*smooth01(bage/2.8));
   var bFade=1-smooth01((bage-2.3)/1.1);
   if(bFade<=0)return;
   var outer=rgbOf(bage,[[0,[255,238,180]],[1.1,[250,182,76]],
    [2.4,[222,112,42]],[3.4,[146,70,36]]]);
   var mid=rgbOf(bage,[[0,[255,252,232]],[0.9,[255,228,132]],
    [2.1,[250,164,58]],[3.4,[206,96,38]]]);
   var core=rgbOf(bage,[[0,[255,255,255]],[0.7,[255,248,205]],
    [1.7,[255,218,110]],[2.8,[248,156,60]],[3.4,[226,112,44]]]);
   gzSmokeBlob(bs[0],bs[1],br,br*0.84,seed,0.78*bFade,outer,1.0);
   for(var li=0;li<9;li++){
    var la=seed+li*2.39996+bage*0.22;
    var lr=br*(0.34+0.48*gzNoise(seed+li*7.7));
    gzSmokeBlob(bs[0]+Math.cos(la)*lr,
     bs[1]+Math.sin(la)*lr*0.82,
     br*(0.30+0.18*gzNoise(seed+li*3.9)),
     br*(0.24+0.14*gzNoise(seed+li*5.1)),
     seed+900+li*31,0.52*bFade,mid,0.9);
   }
   gzSmokeBlob(bs[0]-br*0.13,bs[1]-br*0.16,br*0.62,br*0.50,
    seed+101,0.88*bFade,mid,0.9);
   gzSmokeBlob(bs[0]-br*0.08,bs[1]-br*0.22,br*0.36,br*0.29,
    seed+211,0.97*bFade,core,0.65);
   if(bage<2.3)
    gzFlameTongues(bs[0],bs[1]+br*0.18,br*0.92,br*0.74,
     seed+307,bFade*(1-bage/2.6),13);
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
   gzSmokeBlob(ss[0],ss[1],srx,sry,seed,0.72*sFade,sBase,1.0);
   gzSmokeBlob(ss[0]-srx*0.22,ss[1]-sry*0.24,srx*0.58,sry*0.56,
    seed+73,0.50*sFade,sLight,0.75);
  }else if(p.kind==="cap2"){
   var cage=p.life+p.delay;
   var grow=smooth01((cage-0.6)/5.5);
   var crad=p.rad*(0.28+0.88*grow)*(0.72+0.28*(p.scale||1));
   var curl=smooth01((cage-3)/4)*Math.pow(p.rad/2.05,2);
   var cz=gzCapZ(cage,p.baseZ)-curl*22+p.zoff*(1-grow*0.4);
   var cs=gzFirePoint(p.ox+Math.cos(p.ang)*crad,
                      p.oy+Math.sin(p.ang)*crad,cz);
   var crx=Math.max(2,p.r*(0.55+0.75*grow)*TW()*(0.85+0.15*(p.scale||1)));
   var cry=crx*(viewMode==="top"?0.80:0.50);
   var cFade=Math.min(1,p.life/0.8)*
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
   gzSmokeBlob(cs[0],cs[1],crx,cry,seed,0.74*cFade,cBase,1.0);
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
 var local=exit?[1.49,0,1.55-jawExtra*0.20]
               :[1.27,0,1.53-jawExtra*0.12];
 var p=gzHeadPoint(local,pose);
 var bob=-0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)
        -(gz.compress||0)*0.035+pose.lift*0.45;
 /* v6.13: no backward recoil any more -- at firing he
    thrusts FORWARD into the hunch, and the mouth (and
    the beam root) travel with that same lean shift */
 var px=p[0]*1.10-gzLeanShift(pose.lean,p[2]);
 var pz=p[2]*0.96;
 var yy=p[1]*0.92+pz*(gz.roll||0);
 return [base[0]+(pf[0]-base[0])*px+(ps[0]-base[0])*yy,
         base[1]+(pf[1]-base[1])*px+(ps[1]-base[1])*yy
           -TW()*0.98*(pz+bob)];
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
 var tail=ph<=GZ_BEAM.hit?0:
   smooth01((ph-GZ_BEAM.hit)/(GZ_BEAM.end-GZ_BEAM.hit));
 var fade=Math.min(1,(ph-GZ_BEAM.fire)/0.06)*
   (1-0.45*tail);
 var grow=Math.min(1,(ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire));
 var reach=Math.pow(grow,0.85);
 var sx=gz.beamTx,sy=gz.beamTy;
 var hit=proj(sx,sy,elevAt(sx,sy)+16);
 var tip=[mouth[0]+(hit[0]-mouth[0])*reach,
          mouth[1]+(hit[1]-mouth[1])*reach];
 ctx.lineCap="round";
 var layers=[[0.27,"rgba(40,110,255,",0.30,1],
             [0.155,"rgba(90,180,255,",0.55,0.75],
             [0.082,"rgba(190,235,255,",0.9,0.45],
             [0.038,"rgba(255,255,255,",1,0.25]];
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
   var root=0.10+0.90*smooth01((arc-TW()*0.03)/(TW()*0.95));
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
  ctx.strokeStyle="rgba(90,180,255,"+(0.38*fade)+")";
  ctx.lineWidth=Math.max(0.8,TW()*0.034);
  ctx.beginPath();ctx.moveTo(tp[0],tp[1]);
  ctx.quadraticCurveTo(tp[0]+bpx*side*tl*0.75,
    tp[1]+bpy*side*tl*0.75-TW()*0.03,ex,ey);ctx.stroke();
  ctx.strokeStyle="rgba(190,235,255,"+(0.5*fade)+")";
  ctx.lineWidth=Math.max(0.6,TW()*0.016);
  ctx.beginPath();ctx.moveTo(tp[0],tp[1]);
  ctx.quadraticCurveTo(tp[0]+bpx*side*tl*0.55,
    tp[1]+bpy*side*tl*0.55-TW()*0.02,
    tp[0]+(ex-tp[0])*0.72,tp[1]+(ey-tp[1])*0.72);ctx.stroke();
 }
 /* v5.99 (Shoma 15:13): droplet particles removed */
 if(grow<1){
  gzSmokeBlob(tip[0],tip[1],TW()*0.30,TW()*0.22,ph*91,
   0.55*fade,"150,214,255",0);
  gzSmokeBlob(tip[0],tip[1],TW()*0.16,TW()*0.12,ph*57,
   0.95*fade,"255,255,255",0);
 }
 if(grow>=1){
  /* impact core: fierce at the strike, dying to a smoulder
     through the stillness, gone when the boom takes over */
  var ig=ph<=GZ_BEAM.end?1:
    Math.max(0.10,1-(ph-GZ_BEAM.end)/
      (GZ_BEAM.boom-GZ_BEAM.end)*0.90);
  var isc=0.45+0.55*ig;
  gzSmokeBlob(hit[0],hit[1],TW()*0.58*isc,TW()*0.42*isc,ph*71,
   0.50*fade*ig,"150,210,255",0);
  gzSmokeBlob(hit[0],hit[1],TW()*0.30*isc,TW()*0.22*isc,ph*43,
   0.92*fade*ig,"255,255,255",0);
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
  gzSmokeBlob(cx,cy,rx,ry,seed,alpha*0.55,"110,195,255",0);
  gzSmokeBlob(cx,cy,rx*0.55,ry*0.55,seed+31,alpha,"235,250,255",0);
 }
 if(ph>=GZ_BEAM.fin&&ph<GZ_BEAM.hold){
  var k=(ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin);
  core(TW()*(0.024+0.030*k),TW()*(0.017+0.020*k),0.35+0.55*k,ph*67);
 }else if(ph>=GZ_BEAM.fire-0.45&&ph<GZ_BEAM.fire){
  var k2=(ph-(GZ_BEAM.fire-0.45))/0.45;
  core(TW()*0.027,TW()*0.018,0.65*k2,ph*67);
 }else if(ph>=GZ_BEAM.fire&&ph<=GZ_BEAM.end){
  var fade=Math.min(1,(ph-GZ_BEAM.fire)/0.06)*
   (ph<=GZ_BEAM.hit?1:
    Math.max(0,(GZ_BEAM.end-ph)/(GZ_BEAM.end-GZ_BEAM.hit)));
  core(TW()*0.05,TW()*0.033,0.95*fade,ph*67);
 }
}
function gzUpdate(dt){
 if(gz.roarT>=0){
  gz.roarT+=dt;
  if(gz.roarT>3.1)gz.roarT=-1;
  else gz.shake=Math.max(gz.shake,
   0.22*gzRoarEnv()*gzScreenVol(gz.x,gz.y));
 }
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
  if(gz.nextIn<=0){
   var rt=kaijuRoute();
   gz.mode="approach";gz.x=rt.x;gz.y=rt.y;gz.wi=0;gzWay=rt.way;
   gz.hx=rt.hx;gz.hy=rt.hy;gz.hp=100;gz.hpMax=100;gz.stagger=0;
   gz.foe=null;gz.anger=0;
   gz.roaredLeave=false;gz.roarT=-1;
   gz.act="none";gz.actT=8+rnd()*6;gz.charge=0;gz.tailSweep=0;gz.compress=0;
   gzLoadAudio();gzAppearanceAudio();
  }
  return;
 }
 gz.anger=Math.max(0,(gz.anger||0)-dt);
 if(gz.anger<=0)gz.foe=null;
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
 var speed=gz.act!=="none"?0:((gz.mode==="approach"||gz.mode==="leave")?0.26:(foe?0.26:0.20));
 speed*=1-0.65*gzRoarEnv(); /* he plants himself to roar */
 if(foe&&d<=3.6)speed=0; /* in range: stand and fight */
 /* v5.97 (Shoma 14:51): during the 20s charge he kept
    turning toward his next waypoint, so by firing time
    his body no longer faced the beam target and the
    shaft emerged from behind/under him. While the beam
    act runs he turns ONLY toward the target, slowly,
    so mouth, body axis and shaft stay one line. */
 if(gz.act==="beam")
  kaijuTurn(gz,gz.beamTx-gz.x,gz.beamTy-gz.y,dt,0.30);
 else
  kaijuTurn(gz,dx,dy,dt,0.57); /* turning that mass is slow */
 if(d>0.05){
  var step=Math.min(speed*dt,d);
  gz.x+=dx/d*step;gz.y+=dy/d*step;
 }
 var prevPhase=gz.phase;
 gz.phase+=dt*speed/0.78*Math.PI;
 /* v6.07: neck sway follows walking, easing out at rest */
 gz.swayAmp=(gz.swayAmp||0)+
  ((speed>0?1:0)-(gz.swayAmp||0))*Math.min(1,dt*1.8);
 gz.stagger=Math.max(0,(gz.stagger||0)-dt);
 /* the whole mass rolls onto the planted leg */
 gz.roll=Math.sin(gz.phase)*0.075+Math.sin((gz.stagger||0)*22)*0.05*(gz.stagger||0);
 if(Math.floor((gz.phase-Math.PI/2)/Math.PI)!==
    Math.floor((prevPhase-Math.PI/2)/Math.PI))
  gzFootPlant();
 gzSmash();
 if(gz.mode==="approach"){
  if(gz.x>1&&gz.x<W-1&&gz.y>1&&gz.y<H-1)gz.mode="walk";
 }else if(gz.mode==="walk"&&(gz.x<-3||gz.x>W+3||gz.y<-3||gz.y>H+3)){
  gzTheme(false);gz.roarIn=-1;gz.roarPending=false;gz.mode="leave";
  gz.act="none";gz.charge=0;gz.compress=0;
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
 var bob=-0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)
        -(gz.compress||0)*0.035+pose0.lift*0.45;
 var viewer=viewerDir(); /* v6.11: turns with the map */
 function P(p){
  /* v5.83 (Shoma 13:09-13:10): less deformed -- longer
     body axis, slimmer width, slightly lower stance, closer
     to the real suit proportions */
  var px=p[0]*1.10-gzLeanShift(pose0.lean,p[2]), pz=p[2]*0.96;
  /* v6.13: lean shear -- arch back on the inhale, snap
     into the forward hunch at firing (see gzHeadPose) */
  var yy=p[1]*0.92+pz*gz.roll;
  return [base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(pz+bob),
          base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(pz+bob)];
 }
 function depth(p){
  var lx=p[0]-gzLeanShift(pose0.lean,p[2])/1.10;
  var wx=hd[0]*lx+sd[0]*p[1],wy=hd[1]*lx+sd[1]*p[1];
  return wx*viewer[0]+wy*viewer[1]+p[2]*0.12;
 }
 var faces=kaijuFacePool;faces.length=0; /* v5.86: reused */
 var faceTag="",faceStroke=null;
 function addFace(pts,color){
  var a=pts[0],b=pts[1],c=pts[2];
  var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
      vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  var nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  /* light from upper-left-front; limited palette shading */
  var li=0.72+0.62*Math.max(0,nx*0.45+ny*-0.35+nz*0.82);
  var dsum=0;pts.forEach(function(p){dsum+=depth(p);});
  faces.push({pts:pts.map(P),d:dsum/pts.length,tag:faceTag,
   stroke:faceStroke,fill:shade(color,Math.min(1.25,li))});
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
 function prism(profile,halfW,color){
  /* v5.79: extrude an x-z side profile across the body axis.
     profile points are [x,z] or [x,z,widthScale]; this gives
     the head a real 1954 silhouette instead of stacked boxes. */
  var L=profile.map(function(q){return [q[0],-halfW*(q[2]==null?1:q[2]),q[1]];});
  var R=profile.map(function(q){return [q[0], halfW*(q[2]==null?1:q[2]),q[1]];});
  addFace(L.slice().reverse(),color);
  addFace(R,color);
  for(var i=0;i<profile.length;i++){
   var j=(i+1)%profile.length;
   addFace([L[i],L[j],R[j],R[i]],color);
  }
 }
 /* head-space wrapper: every mesh vertex is scaled and
    pitched as one rigid head, so the inhale motion cannot
    tear the face apart. */
 var headPose=pose0;
 function HP(p){return gzHeadPoint(p,headPose);}
 function hbox(cx,cy,cz,lx,ly,lz,color,opt){
  opt=opt||{};
  var tt=opt.taperTop==null?1:opt.taperTop,
      tf=opt.taperFront==null?1:opt.taperFront,
      sx=opt.shiftTopX||0;
  var x0=cx-lx/2,x1=cx+lx/2,y0=cy-ly/2,y1=cy+ly/2,
      z0=cz-lz/2,z1=cz+lz/2;
  var c000=HP([x0,y0,z0]),
      c100=HP([x1,cy+(y0-cy)*tf,z0+lz*(1-tf)/2]),
      c110=HP([x1,cy+(y1-cy)*tf,z0+lz*(1-tf)/2]),
      c010=HP([x0,y1,z0]),
      c001=HP([x0+sx,cy+(y0-cy)*tt,z1]),
      c101=HP([x1+sx,cy+(y0-cy)*tt*tf,z1-lz*(1-tf)/2]),
      c111=HP([x1+sx,cy+(y1-cy)*tt*tf,z1-lz*(1-tf)/2]),
      c011=HP([x0+sx,cy+(y1-cy)*tt,z1]);
  addFace([c000,c100,c110,c010],color);
  addFace([c001,c011,c111,c101],color);
  addFace([c000,c001,c101,c100],color);
  addFace([c010,c110,c111,c011],color);
  addFace([c000,c010,c011,c001],color);
  addFace([c100,c101,c111,c110],color);
 }
 function fin(x,z,s,yOff,color,ext,central,spineY){
  /* v5.64: ext 0..1 pushes the whole plate out of his back
     (up and taller), the Minus One pop-out, not just a glow.
     v5.82 (Shoma 12:51): the plate shape itself is now built
     from Godzilla Minus One -- not one simple maple leaf, but
     a cluster of dark, jagged, flame-like plates.
     v5.91 (Shoma 14:24, from the dorsal-fin prop photos):
     the fin BRANCHES -- a gnarled trunk splits like a dead
     tree / coral into long tapered prongs with gaps between
     them, smaller twigs off the prongs, deep notches cut
     almost to the base. One plate remains as the web at the
     root; the silhouette above it is branches, not a leaf.
     Every fin differs a little (seeded by its place on the
     back), so the row reads grown, not stamped. */
  ext=ext||0;z=z+s*0.22*ext;s=s*(1+0.28*ext);
  /* v5.92 (Shoma 14:29): yOff is measured from the spine
     centreline at this x, which sways with the tail; splay
     and the shape seed use only the offset FROM that
     centreline, so the fin neither tilts nor morphs as
     the tail swings underneath it. */
  spineY=spineY||0;
  var t=Math.max(0.026,s*0.075),splay=(yOff-spineY)*0.55;
  var seed=x*3.7+(yOff-spineY)*9.1;
  /* normalised Minus One plate outline: [along-body, height],
     rear base -> serrated crest -> front base */
  /* notches cut deep, almost to the root, so the plate
     itself already forks before the branches take over */
  var outline=[[-0.74,0],[-0.68,0.34],[-0.56,0.13],[-0.50,0.62],
   [-0.38,0.22],[-0.30,0.92],[-0.18,0.34],[-0.08,1.14],
   [0.02,0.42],[0.14,1.24],[0.24,0.48],[0.38,0.96],
   [0.44,0.32],[0.58,0.70],[0.60,0.18],[0.74,0]];
  function plate(scale,xOff,zOff,yBase,col,detail){
   var pts=outline.map(function(p,pi){
    var vary=p[1]>0.25?1+0.11*Math.sin(seed+pi*2.35):1;
    var px=x+xOff+p[0]*s*scale;
    var pz=z+zOff+p[1]*s*scale*vary;
    var h=Math.max(0,(pz-z)/s);
    return [px-s*0.30*h,yBase+splay*h,pz];
   });
   if(detail){
    /* raised inner plate on each outer face */
    [-1,1].forEach(function(side){
     addFace(pts.map(function(p){
      return [p[0],p[1]+side*(t+0.016),p[2]];}),col);
    });
    return;
   }
   var L=pts.map(function(p){return [p[0],p[1]-t,p[2]];});
   var R=pts.map(function(p){return [p[0],p[1]+t,p[2]];});
   addFace(L.slice().reverse(),col);
   addFace(R,col);
   /* thickness: the rim between the two faces, darker */
   for(var i=0;i<pts.length-1;i++)
    addFace([L[i],L[i+1],R[i+1],R[i]],shade(col,0.55));
  }
  /* the web at the root only -- branches carry the rest */
  plate(0.92,0,0,yOff,color,false);
  /* gnarled trunk splitting into prongs (v5.91). Central
     row gets the full branching; side rows fewer prongs,
     so the face count stays below the old plate cluster. */
  central=!!central;
  var trunkBase=[x-s*0.04,yOff,z-s*0.06];
  var trunkMid=[x-s*0.24,yOff+splay*0.4,z+s*0.46];
  seg(trunkBase,trunkMid,Math.max(0.026,s*0.125),
      Math.max(0.018,s*0.085),shade(color,0.80));
  var forks=central
   ?[[-0.92,0.94,0.30],[-0.60,1.24,0.52],[-0.16,1.36,0.82],
     [0.24,1.26,0.64],[0.54,0.90,0.42]]
   :[[-0.72,1.06,0.40],[-0.14,1.38,0.78],[0.42,0.96,0.50]];
  forks.forEach(function(fk,fi2){
   var vary=1+0.10*Math.sin(seed+fi2*2.9);
   var from=[trunkBase[0]+(trunkMid[0]-trunkBase[0])*fk[2],
             yOff+splay*fk[2]*0.4+((fi2%2)?1:-1)*t*1.5,
             trunkBase[2]+(trunkMid[2]-trunkBase[2])*fk[2]];
   var tip=[x+fk[0]*s-s*0.30*fk[1],
            yOff+splay*fk[1]+((fi2%2)?1:-1)*t*2.2,
            z+fk[1]*s*vary];
   var mid=[(from[0]+tip[0])/2+s*0.05*Math.sin(seed+fi2*4.1),
            (from[1]+tip[1])/2,(from[2]+tip[2])/2];
   var fw=Math.max(0.018,s*(central?0.105:0.088));
   seg(from,mid,fw,fw*0.62,shade(color,0.92));
   seg(mid,tip,fw*0.62,Math.max(0.005,s*0.012),
       shade(color,1.14));
   /* a twig off the prong, reaching up and out */
   if(central&&s>0.15&&fi2<4){
    var twigTip=[mid[0]+(fi2<2?-1:1)*s*0.30,
                 mid[1]+((fi2%2)?-1:1)*t*2.6,
                 mid[2]+s*0.34*vary];
    seg(mid,twigTip,Math.max(0.010,s*0.034),
        Math.max(0.004,s*0.008),shade(color,1.28));
   }
  });
 }
 /* v5.93 (Shoma 14:33): skin like rock / solidified lava,
    keloid-burnt; body thick and heavy, neck extended up,
    head one third of its former size (v6.06). v6.04 (Shoma 17:39-17:40): it read brown --
    grey-leaning black now, belly plates a lighter grey. */
 var BODY="#3c3c3e",DARK="#242426",BELLY="#63635f",FIN="#2f2f31";
 var ph=gz.phase;
 /* tail: dragging, swaying, and tapering all the way to a
    point (v5.79, Shoma 12:23: it used to end mid-way, cut
    flat while still thick). v5.82 (Shoma 12:50): slimmer --
    it was so fat the dorsal fins were buried in it. */
 var tailPts=[[-0.45,0,0.98]],tailGlow=[0];
 /* v5.91 (Shoma 14:24): during the charge the tail itself
    undulates, the blue light runs up it from the tip, and
    just BEFORE each fin pops out, that spot of the tail
    LIFTS -- the fin is pushed up from underneath, the
    skin rising first, then the plate bursting through. */
 var chargeEnv=0;
 if(gz.act==="beam")
  chargeEnv=gz.actPhase<GZ_BEAM.hold
   ?Math.min(1,gz.actPhase/2.2)
   :Math.max(0,1-(gz.actPhase-GZ_BEAM.hold)/0.28);
 /* v5.92 (Shoma 14:29): the dorsal row was fixed on the
    body centreline while the tail sways sideways under
    it, so the fins drifted onto the edge of the tail.
    One spine function now drives BOTH the tail segments
    and every fin, so the row can never leave the
    centreline of the tail/body at its x. */
 function spineYAt(x){
  if(x>=-0.45)return 0;
  var fi2=Math.min(11,(-0.45-x)/0.36),tt2=fi2/11;
  return Math.sin(ph*0.9-fi2*0.62)*0.040*fi2
   +gz.tailSweep*tt2*tt2*1.35
   +Math.sin(gz.actPhase*1.15-fi2*0.68)*0.034*fi2*chargeEnv
   /* v6.11: the tail lashes while he roars */
   +gzRoarEnv()*Math.sin(gz.roarT*3.4-fi2*0.55)*0.05*fi2;
 }
 function finStartAt(x){
  /* fin row x -> pop start time (tail tip first) */
  var fi=3+(-0.44-x)/0.40,order=12-fi;
  return order*(14.7/12); /* v5.98: stretched fin rise */
 }
 function prePopLift(start){
  if(gz.act!=="beam")return 0;
  var dtp=start-gz.actPhase; /* >0: fin not out yet */
  if(dtp<-0.80||dtp>1.60)return 0;
  var q=1-Math.abs(dtp-0.25)/1.35;
  q=Math.max(0,Math.min(1,q));
  return q*q*(3-2*q);
 }
 for(var i=1;i<=11;i++){
  var tt=i/11,tx=-0.45-i*0.36;
  var lift=prePopLift(finStartAt(tx));
  var glow=0;
  if(gz.act==="beam"&&gz.actPhase<GZ_BEAM.hold){
   var gdtp=finStartAt(tx)-gz.actPhase;
   glow=Math.exp(-gdtp*gdtp/1.8)
        *(gdtp<-1.2?Math.max(0,1-(-gdtp-1.2)/2.6):1);
  }
  tailGlow.push(glow);
  tailPts.push([tx,spineYAt(tx),
   Math.max(0.09,0.98-i*0.095)+Math.abs(gz.tailSweep)*tt*0.18
    +lift*0.15*(1-tt*0.30)+gzRoarEnv()*tt*0.12
     -(headPose.lean||0)*tt*0.05]); /* counterbalance */
 }
 function tailW(i){return 0.35*Math.pow(1-i/11,0.88)+0.006;}
 for(i=0;i<11;i++){
  /* stepped rings: each segment keeps its thickness, then
     steps down -- the 1954 tail, not a smooth cone. The
     charge light tints the segment it is passing through. */
  var tg=Math.max(tailGlow[i],tailGlow[i+1]||0);
  tg*=0.55; /* a glow under the skin, not a blue block */
  var tcol=tg>0.04
   ?("rgb("+Math.round(60+25*tg)+","+Math.round(60+105*tg)+","
     +Math.round(62+178*tg)+")"):BODY;
  seg(tailPts[i],tailPts[i+1],tailW(i),
      i===10?0.006:tailW(i)*0.90,tcol);
 }
 /* legs: thigh, shin, planted foot with toes */
 [1,-1].forEach(function(side){
  var lp=ph+(side>0?0:Math.PI);
  var fx=0.40*Math.sin(lp),
      lift=0.13*Math.max(0,Math.cos(lp));
  /* v5.97 (Shoma 14:51): proportions -- legs were short
     stubs under a huge box torso. Longer columnar legs,
     hip higher, thigh/shin thick like the Minus One suit. */
  var hip=[-0.14,0.28*side,1.04],
      knee=[(hip[0]+fx)/2+0.20,0.34*side,0.58+lift*0.45],
      ankle=[fx-0.04,0.32*side,0.17+lift];
  seg(hip,knee,0.46,0.32,BODY);
  seg(knee,ankle,0.31,0.21,DARK);
  box(fx+0.09,0.32*side,0.075+lift,0.56,0.38,0.18,DARK,
   {taperFront:0.8});
  [-0.10,0,0.10].forEach(function(to){
   box(fx+0.38,0.32*side+to,0.05+lift,0.16,0.085,0.09,BELLY,
    {taperFront:0.45});
  });
 });
 /* pelvis + chest, upright and heavy */
 /* v5.97: torso narrower and less boxy -- thick and heavy
    (Minus One) but not a crate wider than the hips/legs */
 box(-0.14,0,1.10,0.98,0.96,0.92,BODY,{taperTop:0.82,shiftTopX:0.08});
 box(0.26+headPose.breath*0.025,0,1.34+headPose.breath*0.035,
     0.88,1.00*(1+headPose.breath*0.055),
     1.02*(1+headPose.breath*0.045),BODY,
     {taperTop:0.74,shiftTopX:0.14});
 /* segmented belly plates down the front (1954 suit) */
 [0.84,1.08,1.32,1.54].forEach(function(bz,bi){
  box(0.54-bi*0.015+headPose.breath*0.035,0,
      bz+headPose.breath*0.02,0.30,0.54-bi*0.03,0.19,BELLY,
      {taperTop:0.92});
 });
 /* short arms with claws */
 var roarE=headPose.roar||0;
 [1,-1].forEach(function(side){
  var sw=Math.sin(ph+(side>0?Math.PI:0))*0.07*(1-roarE);
  /* v6.11: roaring, the short arms spread wide and rise,
     claws splayed -- the whole upper body opens up */
  /* v6.13: arms trail back in the arch and thrust
     forward/down in the firing hunch */
  var leanE=headPose.lean||0;
  var sh=[0.48,0.40*side,1.52],
      el=[0.56+sw-0.10*roarE-0.08*leanE,(0.48+0.22*roarE)*side,1.22+0.18*roarE+0.03*leanE],
      ha=[0.74+sw-0.16*roarE-0.14*leanE,(0.45+0.34*roarE)*side,1.04+0.42*roarE+0.06*leanE];
  seg(sh,el,0.13,0.10,BODY);
  seg(el,ha,0.095,0.07,DARK);
  [-0.06,0,0.06].forEach(function(co){
   seg([ha[0],ha[1]+co*(1+roarE),ha[2]-0.03],
       [ha[0]+0.17-0.05*leanE,ha[1]+co*1.6*(1+roarE*1.4),ha[2]-0.16+0.10*roarE],
       0.032,0.006,BELLY);
  });
 });
 /* keloid rock-skin lumps over torso, pelvis, legs and
    tail (the head already carries its own) */
 [1,-1].forEach(function(side){
  [[0.44,1.64],[0.20,1.46],[0.00,1.26],[0.36,1.06],
   [-0.26,1.20],[-0.44,0.94],[-0.02,0.74],[0.12,0.50]
  ].forEach(function(q,qi){
   seg([q[0],0.50*side,q[1]],[q[0]-0.04,0.59*side,q[1]+0.04],
       0.075,0.045,(qi%2)?DARK:shade(BODY,1.18));
  });
 });
 [2,4,6,8].forEach(function(ti,qi){
  var tp=tailPts[ti],tw2=tailW(ti),sd2=(qi%2)?1:-1;
  seg([tp[0],tp[1]+tw2*0.7*sd2,tp[2]+tw2*0.35],
      [tp[0]-0.05,tp[1]+(tw2+0.05)*sd2,tp[2]+tw2*0.45],
      0.055,0.032,(qi%2)?DARK:shade(BODY,1.15));
 });
 /* neck + head. v5.91 (Shoma 14:27-14:28): the face is
    Godzilla Minus One, not 1954 -- the old round white eye
    made him look foolish. Small sharp dark eye sunk under
    a heavy overhanging brow shelf, angular skull, short
    blunt snout with flared nostrils, no visible ears,
    irregular conical teeth, keloid-burnt skin. */
 /* v6.06 (Shoma 17:43): from where the old head sat, the
    neck extended upward and the small head rode on top.
    v6.07 (Shoma 17:55-17:56): the top reach is removed,
    the head is twice the v6.06 size seated in its place,
    the neck is a little slimmer (widths ~10% down), and
    it leans forward ~20 degrees instead of rising dead
    vertical like a neck brace / cast. Each reach follows
    a growing share of the inhale lift and the walking
    sway, so the neck stretches and shakes with the head
    instead of tearing from it. */
 var nswX=headPose.swayX||0,nswY=headPose.swayY||0;
 seg([0.32,0,1.42+headPose.breath*0.03],
     [0.50+nswX*0.45,nswY*0.45,1.90+headPose.lift*0.35],
     0.40,0.24,BODY);
 seg([0.50+nswX*0.45,nswY*0.45,1.90+headPose.lift*0.35],
     [0.62+nswX,nswY,2.20+headPose.lift],0.24,0.145,BODY);
 /* throat plates climbing the front of the leaning neck,
    continuing the belly row up toward the jaw */
 [[0.74,1.74,0.28],[0.78,1.98,0.22]]
 .forEach(function(q,qi){
  var qf=0.35+qi*0.35;
  box(q[0]+headPose.breath*0.02+nswX*qf,nswY*qf,
      q[1]+headPose.lift*(0.3+qi*0.35),
      0.15,0.32-qi*0.05,q[2],BELLY,{taperTop:0.9});
 });
 /* keloid lumps along the sides of the neck */
 [1,-1].forEach(function(side){
  [[0.46,1.82,0.27],[0.56,2.06,0.20]]
  .forEach(function(q,qi){
   var qf=0.4+qi*0.35;
   seg([q[0]+nswX*qf,q[2]*side+nswY*qf,
        q[1]+headPose.lift*(0.35+qi*0.35)],
       [q[0]-0.03+nswX*qf,(q[2]+0.05)*side+nswY*qf,
        q[1]+0.04+headPose.lift*(0.35+qi*0.35)],
       0.050,0.030,(qi%2)?DARK:shade(BODY,1.18));
  });
 });
 /* overlapping scale rows down both sides of the neck,
    shrinking toward the head */
 [1,-1].forEach(function(side){
  for(var ni=0;ni<5;ni++){
   var nz=1.84+ni*0.080,nx=0.48+ni*0.030,
       nw=0.25-ni*0.022,nf=0.3+ni*0.16;
   seg([nx+nswX*nf,nw*side+nswY*nf,
        nz+headPose.lift*(0.3+ni*0.16)],
       [nx-0.07+nswX*nf,(nw+0.035)*side+nswY*nf,
        nz+0.035+headPose.lift*(0.3+ni*0.16)],
       0.036-ni*0.003,0.015,(ni%2)?DARK:shade(BODY,1.16));
  }
 });
 /* the jaw opens as he throws his head up and inhales,
    wider still for compression and the shot, then closes
    again in recovery (shared with the beam origin) */
 var jawDrop=gzJawDrop();
 /* v6.09: lowpoly indexed head mesh replaces the stacked
    boxes. Both parts pass through HP(), so head pose,
    walking sway, inhale arch and firing hunch move the whole
    skull as one rigid piece; the jaw additionally rotates
    about its own pivot by the opening beyond its baked
    open rest pose (gzJawDrop rest 0.22 -> max 0.54).
    Back faces are culled against the viewer direction in
    body-local axes (outward winding), roughly halving the
    ~1000 faces before the shared depth sort. Head faces
    keep tag "head", so the beam still interleaves: far
    side first, shaft, then near jaw/teeth over the root. */
 faceTag="head";faceStroke="rgba(10,10,12,.07)";
 var _lvx=viewer[0]*hd[0]+viewer[1]*hd[1],
     _lvy=viewer[0]*sd[0]+viewer[1]*sd[1],
     _lvz=viewMode==="top"?1.4:0.8;
 function _headPart(part,jawAngle){
  var mv=part.v,pts=new Array(mv.length/3);
  var ca=Math.cos(jawAngle),sa=Math.sin(jawAngle);
  for(var vi=0;vi<pts.length;vi++){
   var vx=mv[vi*3],vy=mv[vi*3+1],vz=mv[vi*3+2];
   if(jawAngle){
    var jx=vx-0.878,jz=vz-1.604;
    vx=0.878+jx*ca+jz*sa;vz=1.604-jx*sa+jz*ca;
   }
   pts[vi]=HP([vx,vy,vz]);
  }
  for(var fi2=0;fi2<part.f.length;fi2++){
   var fc2=part.f[fi2],n=fc2.length-1;
   var a=pts[fc2[0]],b=pts[fc2[1]],c=pts[fc2[2]];
   var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
       wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
   var nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;
   if(nx*_lvx+ny*_lvy+nz*_lvz<=0)continue;
   var polyPts=[];
   for(var pi=0;pi<n;pi++)polyPts.push(pts[fc2[pi]]);
   addFace(polyPts,GZ_HEAD_PALETTE[fc2[n]]);
  }
 }
 _headPart(GZ_HEAD_MESH.skull,0);
 _headPart(GZ_HEAD_MESH.jaw,Math.max(0,jawDrop-0.22)*1.5);
 faceStroke=null;
 /* mouth-cavity glow while charging / firing: a small
    core inside the mesh mouth, drawn before the shaft
    (tag "mouth" is not interleaved over it). */
 if(gz.act==="beam"&&((gz.actPhase>=GZ_BEAM.fin&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  faceTag="mouth";
  hbox(1.08,0,1.56,0.26,0.10,0.09,
       gz.actPhase>=GZ_BEAM.fire-0.45?"#eaf7ff":"#7fc4ff");
  faceTag="head";
 }
 faceTag="";
 /* dorsal fins: three rows, biggest mid-back. v5.82: the
    tail row sits higher and larger now that the tail itself
    is slimmer, so every plate stands clear of the tail
    instead of being buried in it (Shoma 12:50). */
 /* v5.96: the front of the row starts behind the head,
    on the neck/back centreline, so no fin grows through
    the relocated skull. */
 /* v6.07: the front rows climb the back of the leaning
    neck (top reach removed), shrinking toward the head */
 var finLine=[[0.40,2.14,0.12],[0.24,1.98,0.20],[0.04,1.82,0.30],
   [-0.24,1.60,0.46],
   [-0.52,1.30,0.62],[-0.84,1.02,0.54],[-1.24,0.86,0.46],
   [-1.64,0.70,0.38],[-2.04,0.62,0.34],[-2.42,0.52,0.28],
   [-2.82,0.40,0.20],[-3.22,0.32,0.15],[-3.62,0.24,0.11],
   [-4.00,0.16,0.08]];
 var finGlowPts=[];
 finLine.forEach(function(f,fi){
  /* v5.64 (Shoma 08:50): fins pop OUT one by one from the
     tail, glowing blue as each extends; when all are out
     they all snap back at once and the glow compresses
     toward his throat. fi 0 is nearest the head. */
  var ext=0,lit=0,preLift=0;
  if(gz.act==="beam"){
   var order=finLine.length-1-fi; /* 0 = tail tip */
   var start=order*(14.7/Math.max(1,finLine.length-1)); /* v5.98 */
   /* v5.91: the spot lifts and starts to glow just before
      the fin bursts out (strongest on the tail) */
   preLift=prePopLift(start)*(fi>=3?0.13:0.05);
   var dtp2=start-gz.actPhase;
   if(dtp2>0&&dtp2<1.5)lit=Math.max(lit,0.42*(1-dtp2/1.5));
   var k=(gz.actPhase-start)/1.6;
   if(k>0){
    k=Math.min(1,k);
    /* pushed out from the base, heavy, slight overshoot */
    var c=1.2,u=k-1;
    ext=Math.max(0,Math.min(1.08,1+(c+1)*u*u*u+c*u*u));
    lit=Math.max(lit,Math.min(1,k*1.25));
   }
   /* flame-like flicker, each row out of phase */
   if(lit>0)lit*=0.86+0.14*Math.sin(gz.actPhase*13+fi*1.7)
                  +0.05*Math.sin(gz.actPhase*29+fi*3.1);
   if(gz.actPhase>=GZ_BEAM.hold){
    /* gachan: all fins slam back together in 0.25s and
       the light disappears completely */
    var back=Math.min(1,(gz.actPhase-GZ_BEAM.hold)/0.25);
    ext*=1-back*back;
    lit*=1-back;
   }
  }
  lit=Math.max(0,Math.min(1.05,lit));
  var fc=lit>0.03?("rgb("+Math.round(47+8*lit)+","+
    Math.round(47+121*lit)+","+Math.round(49+206*lit)+")"):FIN;
  /* v5.93: rows overlap irregularly -- deterministic jitter
     in position and size per row, never a neat comb. Every
     row still rides the spine centreline at its own x
     (v5.92), side rows offset from that line. */
  var jx=((fi*37)%5-2)*0.018,jz=((fi*53)%5-2)*0.016,
      js=0.92+((fi*29)%5)*0.045;
  /* front rows ride the neck's walking sway */
  var fsw=fi===0?0.8:(fi===1?0.55:(fi===2?0.3:0));
  var fx=f[0]+jx+(headPose.swayX||0)*fsw,
      fz=f[1]+preLift+jz+(headPose.swayZ||0)*fsw;
  var spC=spineYAt(fx)+(headPose.swayY||0)*fsw,
      spS=spineYAt(fx-0.10-jx*0.6)+(headPose.swayY||0)*fsw;
  fin(fx,fz,f[2]*js,spC,fc,ext,true,spC);
  var sideOff=Math.min(0.20,f[2]*0.34)*(0.9+((fi*17)%3)*0.1);
  fin(fx-0.10-jx*0.6,fz-0.06-preLift*0.2,f[2]*0.72*(1.08-js*0.12),
      spS+sideOff,fc,ext,false,spS);
  fin(fx-0.10+jx*0.4,fz-0.075-preLift*0.2,f[2]*0.68*(0.96+js*0.08),
      spS-sideOff,fc,ext,false,spS);
  if(lit>0.03)finGlowPts.push([fx,spC,fz+f[2]*0.55,lit,f[2]]);
 });
 faces.sort(function(a,b){return a.d-b.d;});
 /* shadow first */
 ctx.save();
 ctx.fillStyle="rgba(0,0,0,.30)";
 ctx.beginPath();
 var shA=Math.atan2(fwdS[1],fwdS[0]);
 ctx.ellipse(base[0]-fwdS[0]*0.9,base[1]-fwdS[1]*0.9+TW()*0.06,
  TW()*1.75,TW()*0.32,shA,0,7);
 ctx.fill();
 /* blue aura along the lit dorsal rows */
 finGlowPts.forEach(function(g){
  var gp=P([g[0],g[1],g[2]]),gr=TW()*(0.30+g[4]*0.55);
  var gg=ctx.createRadialGradient(gp[0],gp[1],0,gp[0],gp[1],gr);
  gg.addColorStop(0,"rgba(120,200,255,"+(0.20*g[3]).toFixed(3)+")");
  gg.addColorStop(1,"rgba(60,140,255,0)");
  ctx.fillStyle=gg;ctx.beginPath();ctx.arc(gp[0],gp[1],gr,0,7);ctx.fill();
 });
 ctx.lineJoin="round";
 /* v5.99 (Shoma 15:10): the beam is interleaved with the
    head itself. Far-side head faces and the whole body
    draw first, then the shaft, then near-side skull/jaw/
    teeth over its root -- so it spouts from inside the
    mouth aperture, neither from behind the body nor
    pasted on top of the face. */
 var _mouthLocal=gzHeadPoint([1.27,0,1.53-
  Math.max(0,gzJawDrop()-0.22)*0.12],headPose);
 var _mouthDepth=depth(_mouthLocal);
 function _drawFace(f){poly(f.pts,f.fill,
   f.stroke===null?"rgba(12,20,15,.55)":f.stroke);}
 if(beamFn){
  faces.forEach(function(f){
   if(f.tag!=="head"||f.d<_mouthDepth-0.015)_drawFace(f);});
  beamFn();
  faces.forEach(function(f){
   if(f.tag==="head"&&f.d>=_mouthDepth-0.015)_drawFace(f);});
 }else faces.forEach(_drawFace);
 /* v6.09: the mesh carries its own socket/iris; only the
    charging glow is overlaid, on the viewer-side iris
    (authored [1.194,+-0.16,1.975]). */
 if(gz.act==="beam"&&((gz.charge>0.9&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
  var ep=P(HP([1.194,0.16*eyeSide,1.975]));
  ctx.fillStyle="#bfe6ff";ctx.beginPath();
  ctx.ellipse(ep[0],ep[1],Math.max(0.7,TW()*0.013),
              Math.max(0.5,TW()*0.009),-0.35*eyeSide,0,7);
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
   :{cx:0.19,cy:-0.046,rx:0.31,ry:0.175,
     toeX:0.51,toeRx:0.088,toeRy:0.039,toeGap:0.092};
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
  mode:"absent",wi:0,way:[],hp:100,hpMax:100,foe:null,anger:0,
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
function summonKaiju(kind){
 gzEnsureCtx();gzLoadAudio();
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
 k.victory=0;k.timer=0;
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
  var px=(x+0.5-k.x)+k.hx*0.9,py=(y+0.5-k.y)+k.hy*0.9,
      pl=Math.hypot(px,py)||1;
  gzHit[key]={t:0,dx:px/pl,dy:py/pl,seed:a.b.seed};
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
  k.x+=(k.x-attacker.x)*0.12;k.y+=(k.y-attacker.y)*0.12;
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
function kaijuRetreat(k){
 k.foe=null;k.anger=0;
 if(k===gz){
  gz.mode="leave";gz.act="none";gz.charge=0;gz.compress=0;
  gzWay=[[gz.x+gz.hx*34,gz.y+gz.hy*34]];gz.wi=0;
  gzTheme(false);gz.roarIn=-1;gz.roarPending=false;gzRoarOnce(true);
  return;
 }
 k.mode="leave";k.act="none";
 k.way=[[k.x+k.hx*34,k.y+k.hy*34]];k.wi=0;
}
function kaijuDamage(k,amt,attacker){
 if(!k||k.mode==="absent"||k.mode==="leave")return;
 k.hp=(k.hp==null?100:k.hp)-amt;
 if(attacker&&k.hp>0)kaijuAnger(k,attacker);
 k.stagger=Math.min(1,(k.stagger||0)+0.55);
 gzSpawnDust(k.x+k.hx,k.y+k.hy,7,true);
 gz.shake=Math.min(2.0,gz.shake+0.55);
 gzPlayBuf(gzAudio.crashBuf,0.75*gzScreenVol(k.x,k.y),1.25+rnd()*0.2);
 if(k.hp<=0)kaijuRetreat(k);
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
    if(dist<2.4){ /* knock the kaiju back a step */
     foe.x+=k.hx*0.35;foe.y+=k.hy*0.35;
    }
   }
   if(k.actPhase>=0.95){
    k.act="none";k.actT=Math.max(k.actT,0.4);
    if(foe.mode==="leave")k.victory=2.2;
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
 var bob=k.kind==="ghidorah"?Math.sin(k.phase*1.7)*0.07
        :k.kind==="kong"?-0.04*Math.pow(Math.abs(Math.sin(k.phase)),3)
        :Math.abs(Math.sin(k.phase))*0.025;
 var viewer=viewerDir(); /* v6.11: turns with the map */
 function P(p){
  /* v5.83 (Shoma 13:10): less deformed, closer to the real
     proportions -- Ghidorah longer/slimmer, Kong less wide,
     Ultraman a slim tall humanoid */
  var sc=k.kind==="ghidorah"?[1.08,0.94,1.0]
        :k.kind==="kong"?[1.06,0.90,0.98]:[0.92,0.82,1.04];
  var px=p[0]*sc[0], pz=p[2]*sc[2];
  var yy=p[1]*sc[1]+pz*(k.roll||0);
  return [base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(pz+bob+(k.zOff||0)),
          base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(pz+bob+(k.zOff||0))];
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
     (0.26+0.55*t)*side+Math.sin(ph*0.9-i*0.7+side)*0.05*i,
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
  var flap=Math.sin(ph*1.7)*0.42;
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
   var sway=Math.sin(ph*0.8+n*2.1)*0.10;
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
   box(0.58,0.30*side,1.72,0.34,0.52,0.55,CHEST,{taperTop:0.85});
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
   var sway=Math.sin(ph*0.8+n*2.1)*0.10;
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
   var sway=Math.sin(k.phase*0.8+n*2.1)*0.10;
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
 gzUpdate(dt);
 KAIJU.forEach(function(k){kaijuUpdate(k,dt);});
 var actors=[];
 if(gz.mode!=="absent")actors.push(gz);
 KAIJU.forEach(function(k){if(k.mode!=="absent")actors.push(k);});
 return actors;
}
function drawKaijuActor(k){
 if(k===gz){
  gzDrawBody(function(){gzDrawBeam();gzDrawMouthGlow();});
 }else{
  kaijuDrawBeam(k);kaijuDraw(k);
 }
}
function kaijuLabels(actors){
 if(cam.zoom<=0.32)return;
 actors.forEach(function(k){
  if(k.mode==="approach")return;
  drawLabel(k.x,k.y,elevAt(k.x,k.y)+(k===gz?192:165),
   (k===gz?"ゴジラ":k.name)+(kaijuFoe(k)?"！":""));
  if(k.hp!=null&&k.hpMax&&k.hp<k.hpMax){
   var bp=proj(k.x,k.y,elevAt(k.x,k.y)+(k===gz?217:190));
   var bw=TW()*0.95,bh=Math.max(3,TW()*0.07);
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
/* v5.34: no flat fill -- deterministic dither grain over the
   whole scene, as a palette screen would leave it. */
var grainPat=null;
function drawGrain(w,h){
 if(!grainPat){
  var c=document.createElement("canvas");c.width=c.height=128;
  var g=c.getContext("2d"),seed=534;
  function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
  for(var i=0;i<2600;i++){
   var v=rnd();
   g.fillStyle=v<0.5?"rgba(0,0,0,0.10)":"rgba(255,255,255,0.10)";
   g.fillRect(Math.floor(rnd()*128),Math.floor(rnd()*128),2,2);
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
 ctx.save();ctx.fillStyle=grainPat;ctx.fillRect(0,0,w,h);ctx.restore();
}
function drawCity(dt){
 var w=canvas.clientWidth,h=canvas.clientHeight;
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
 var order=[];
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)
  order.push([depthKey(x+0.5,y+0.5),x,y]);
 order.sort(function(a,b){return a[0]-b[0];});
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
 /* v5.99 (Shoma 15:06): one merged depth list. Buildings,
    trees, station detail, cars, train cars and kaiju all
    draw back-to-front, so a foreground building occludes
    Godzilla and he occludes what is behind him. */
 var actors=updateKaiju(dt);
 updateCars(dt);updateTrain(dt);
 gzDrawPrints();
 var items=[];
 order.forEach(function(o){
  if(!onScr(o[1],o[2]))return;
  var x=o[1],y=o[2],a=tile(x,y);
  if(a.b)items.push({d:depthKey(x+0.5,y+0.5),f:function(){
   drawBuilding(x,y,a);}});
  else if(a.tree&&a.t==="grass")items.push({d:depthKey(x+0.5,y+0.5),
   f:function(){
    var burn=gzScorchStrength(x,y);
    if(burn>0.36||gzRubbleStrength(x,y)>0.45)
     drawCharredTree(x,y,0.85,Math.max(burn,0.7));
    else drawTree(x,y,a.tree,0.85);
   }});
 });
 items.push({d:depthKey(28.3,28.0),f:function(){
  drawStationFront();drawStationScorch();}});
 cars.forEach(function(car){
  items.push({d:depthKey(car.x,car.y),f:function(){drawCar(car);}});
 });
 trainCars.forEach(function(tc){
  if(tc.x>-90)items.push({d:depthKey(tc.x,tc.y),
   f:function(){drawTrainCar(tc);}});
 });
 actors.forEach(function(k){
  items.push({d:depthKey(k.x,k.y),f:function(){drawKaijuActor(k);}});
 });
 items.sort(function(a,b){return a.d-b.d;});
 items.forEach(function(it){it.f();});
 gzDrawFire();gzDrawDebris();kaijuLabels(actors);
 if(cam.zoom>0.32){
  drawLabel(36.5,30.2,elevAt(36.5,30.2)+6,"芸大通り");
  drawLabel(34.5,29.2,elevAt(34.5,29.2)+10,"さくら坂");
  drawLabel(32.5,32.5,elevAt(32.5,32.5)+6,"大師通り");
  drawLabel(30.5,22.6,elevAt(30.5,22.6)+16,"雁耕坂");
  drawLabel(17.5+DX,5.2+DY,elevAt(17.5+DX,5.2+DY)+12,"台宿坂上");
  drawLabel(22.5+DX,2.2+DY,elevAt(22.5+DX,2.2+DY)+34,"井野団地");
  drawLabel(27.5,32.6,elevAt(27.5,32.6)+42,"長禅寺の丘");
  drawLabel(28.3,26.0,elevAt(28.3,26.0)+8,"東口ロータリー");
  drawLabel(43.5,4.5,60,"キリンビール取手工場");
  drawLabel(3.5,16.2,40,"西取手");
  drawLabel(7.5,24.5,36,"白山");
  drawLabel(8.5,31.5,36,"新町");
  drawLabel(36.5,34.5,30,"台宿");
  drawLabel(39.5,28.2,36,"越後屋");
  drawLabel(41,44.5,24,"取手緑地運動公園");
  drawLabel(20,39.5,24,"利根川");
  drawLabel(40,17.5,40,"常磐線");
 }
 ctx.restore();
 drawGrain(w,h);
}
/* ---------- interior (dollhouse) ---------- */
function roomProjFactory(w,h){
 var s=Math.min(w,h)/8.0,ox=w/2,oy=h*0.24;
 return function(x,y,z){return [ox+(x-y)*s,oy+(x+y)*s*0.5-(z||0)*s*0.92];};
}
function drawInterior(){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.fillStyle="#2c3440";ctx.fillRect(0,0,w,h);
 var b=interior.b,P=roomProjFactory(w,h);
 function poly2(pts,fill){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  ctx.strokeStyle="rgba(0,0,0,.25)";ctx.stroke();}
 function box(x,y,ww,d,hh,c1,c2,c3){
  var A=P(x,y,hh),B=P(x+ww,y,hh),C=P(x+ww,y+d,hh),D=P(x,y+d,hh);
  var C0=P(x+ww,y+d,0),D0=P(x,y+d,0),B0=P(x+ww,y,0);
  poly2([D,C,C0,D0],c1);poly2([B,C,C0,B0],c2);poly2([A,B,C,D],c3);}
 // floor + back walls (cutaway: south/east open)
 poly2([P(0,0,0),P(6,0,0),P(6,6,0),P(0,6,0)],
   b.kind==="I"?"#8a8d90":b.kind==="C"?"#9a7a54":"#b08c5e");
 poly2([P(0,0,0),P(6,0,0),P(6,0,3.1),P(0,0,3.1)],"#e6dcc8"); // north wall
 poly2([P(0,0,0),P(0,6,0),P(0,6,3.1),P(0,0,3.1)],"#d8cbb2"); // west wall
 // window on north wall + poster
 poly2([P(3.7,0,1.1),P(5.4,0,1.1),P(5.4,0,2.5),P(3.7,0,2.5)],"#a8cfe0");
 poly2([P(0.7,0,1.3),P(1.9,0,1.3),P(1.9,0,2.4),P(0.7,0,2.4)],
   b.kind==="C"?"#c0392b":"#3a6a8a");
 // pendant lamp
 var lp=P(3,3,3.0),lb=P(3,3,2.35);
 ctx.strokeStyle="#333";ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(lp[0],lp[1]);ctx.lineTo(lb[0],lb[1]);ctx.stroke();
 ctx.fillStyle="#ffd98a";ctx.beginPath();ctx.arc(lb[0],lb[1]+6,10,0,7);ctx.fill();
 ctx.fillStyle="rgba(255,217,138,.20)";ctx.beginPath();ctx.arc(lb[0],lb[1]+10,52,0,7);ctx.fill();
 var t=performance.now()/1000;
 if(b.kind==="R"){
  box(0.3,0.4,1.5,2.6,0.55,"#7a8aa0","#93a5ba","#e8e2d2");       // bed
  box(0.3,0.4,1.5,0.7,0.72,"#c8d4e2","#dbe6f0","#f4f6f8");       // pillow
  box(3.9,0.3,1.8,0.8,0.95,"#8a9296","#a8b0b4","#c8ced2");       // kitchen
  box(2.2,2.6,1.7,1.1,0.72,"#7a5a38","#8f6c44","#a87f52");       // table
  box(2.0,2.9,0.45,0.45,0.48,"#6a4c2e","#7d5a38","#8f6c44");     // chair
  box(4.1,2.9,0.45,0.45,0.48,"#6a4c2e","#7d5a38","#8f6c44");
  box(0.3,4.2,2.2,0.9,0.75,"#5a6a72","#6d7f88","#80929b");       // sofa
  box(5.1,3.4,0.35,1.7,1.25,"#2c2c30","#3a3a40","#222226");      // TV
  box(0.25,3.0,0.5,1.1,1.8,"#6a4c2e","#7d5a38","#8f6c44");       // shelf
  for(var i=0;i<4;i++)box(0.32,3.08+i*0.24,0.36,0.18,1.45,
    ["#a83a2e","#2e5a8a","#3a7a4a","#c8a23c"][i],"#888","#aaa");
  // easel by the window (Toride / Geidai flavour)
  var e1=P(4.6,4.9,0),e2=P(5.3,4.2,0),e3=P(4.95,4.55,1.7);
  ctx.strokeStyle="#7a5a38";ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(e1[0],e1[1]);ctx.lineTo(e3[0],e3[1]);
  ctx.lineTo(e2[0],e2[1]);ctx.stroke();
  poly2([P(4.45,4.75,0.65),P(5.35,3.95,0.65),P(5.35,3.95,1.65),P(4.45,4.75,1.65)],"#e8e2d2");
  poly2([P(4.62,4.62,0.85),P(5.18,4.12,0.85),P(5.18,4.12,1.45),P(4.62,4.62,1.45)],"#7a9a6a");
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
   var q=P(lx,2.6,2.45);
   ctx.fillStyle="#c0392b";ctx.beginPath();
   ctx.ellipse(q[0],q[1],13,17,0,0,7);ctx.fill();
   ctx.fillStyle="#f2ead8";ctx.font="13px DotGothic16,sans-serif";
   ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("酒",q[0],q[1]);});
 }else{
  for(var k=0;k<5;k++)box(0.4+(k%3)*1.15,0.5+Math.floor(k/3)*1.15,1.0,1.0,
    0.85+(k%2)*0.35,"#a87f52","#bc9668","#cfa878");               // crates
  box(3.9,0.6,1.7,1.2,1.5,"#5a6a72","#6d7f88","#80929b");        // machine
  box(1.2,3.8,3.8,0.8,0.62,"#4c4f55","#5d6066","#33363c");       // conveyor
  box(2.0,3.95,0.6,0.5,1.05,"#c8a23c","#dcba54","#ecd27a");
  box(3.6,3.95,0.6,0.5,1.05,"#a87f52","#bc9668","#cfa878");
 }
 // resident / keeper, gently bobbing
 var pp=P(3.1+Math.sin(t*0.6)*0.5,4.6,0),bob=Math.abs(Math.sin(t*3))*3;
 ctx.fillStyle="#2c2c30";ctx.fillRect(pp[0]-5,pp[1]-34-bob,10,20);   // coat
 ctx.fillStyle="#e0b896";ctx.beginPath();ctx.arc(pp[0],pp[1]-42-bob,8,0,7);ctx.fill();
 ctx.fillStyle="#222";ctx.beginPath();ctx.arc(pp[0],pp[1]-46-bob,8,Math.PI,0);ctx.fill();
 ctx.fillStyle="#333";ctx.fillRect(pp[0]-5,pp[1]-14-bob,4,14);
 ctx.fillRect(pp[0]+1,pp[1]-14-bob,4,14);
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
 var scale=0.62; // chunky pixels, era screen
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
 if(interior){drawInterior();drawLabels();}else{drawCity(dt);drawLabels();}
}
function centerCam(){
 var r=stage.getBoundingClientRect();
 cam.zoom=viewMode==="top"
  ?Math.max(0.34,Math.min(0.62,r.width/760))
  :Math.max(0.5,Math.min(0.85,r.width/560));
 cam.ox=0;cam.oy=0;
 var c=proj(30,25,0);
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
 resize();if(!cam.ox&&!cam.oy)centerCam();gzEnsureCtx();gzLoadAudio();
 if(gz.themeOn&&gz.mode!=="absent"&&gz.mode!=="leave"){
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
 if(interior)return;
 if(gesture.mode==="pinch"){
  if(Object.keys(pointers).length!==2)return;
  var ps=pinchState();
  var r=canvas.getBoundingClientRect();
  var cx=ps.cx-r.left,cy=ps.cy-r.top;
  if(gesture.pinchD>=24&&ps.d>=24){
   var ratio=Math.max(0.78,Math.min(1.28,ps.d/gesture.pinchD));
   var nz=Math.max(0.22,Math.min(1.9,cam.zoom*ratio));
   cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
   cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
   cam.zoom=nz;
  }
  /* pan with the pinch centre, in client px = map px */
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
  cam.ox+=e.clientX-gesture.lastX;
  cam.oy+=e.clientY-gesture.lastY;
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
 e.preventDefault();if(interior)return;
 var r=canvas.getBoundingClientRect();
 var cx=e.clientX-r.left,cy=e.clientY-r.top;
 var nz=Math.max(0.22,Math.min(1.9,cam.zoom*(e.deltaY<0?1.12:0.89)));
 cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
 cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
 cam.zoom=nz;
},{passive:false});
window.HVSimCity={open:window.openSimCity,close:closeSimCity,_gz:gz,_cam:cam,
 _cars:cars,_trainCars:trainCars,_scorch:gzScorch,_rubble:gzRubble,
 summonGodzilla:function(){summonKaiju("godzilla");},
 summonKaiju:summonKaiju,
 summonGhidorah:function(){summonKaiju("ghidorah");},
 summonKong:function(){summonKaiju("kong");},
 summonUltraman:function(){summonKaiju("ultraman");},
 getState:function(){var c=counts();var n=torideNowParts();
  return {funds:TORIDE_FUNDS_YEN,fundsLabel:formatYen(TORIDE_FUNDS_YEN),
  year:n.year,month:n.month,day:n.day,date:torideDateLabel(),
  pop:TORIDE_POPULATION,households:TORIDE_HOUSEHOLDS,
  buildingPop:c.buildingPop,jobs:c.jobs,buildings:c.buildings,tool:tool,
  interior:interior?interior.b.name:null,godzilla:{x:+gz.x.toFixed(2),y:+gz.y.toFixed(2),mode:gz.mode,nextIn:Math.round(gz.nextIn)}};},
 applyAt:function(x,y,t){if(t)tool=t;applyTool(x,y);return window.HVSimCity.getState();},
 tick:function(){tickMonth();return window.HVSimCity.getState();}};
syncTools();updateStatus();
})();
