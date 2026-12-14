/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). SimCity (取手駅東口). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
(function(){
  var st=document.createElement('style');
  st.textContent="#navCity{position:relative;display:inline-flex;align-items:center;justify-content:center;width:33px;height:30px;padding:0;flex:none;background:var(--win-face);color:var(--win-ink);border-radius:0;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);box-shadow:inset 2px 2px 0 var(--win-hi),inset -2px -2px 0 var(--win-shadow);-webkit-touch-callout:none;user-select:none}\n#navCity:active{border-color:var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);box-shadow:inset 2px 2px 0 var(--win-shadow)}\n#simCity{position:fixed;inset:0;z-index:120;display:none;flex-direction:column;background:var(--win-teal,#008080);font-family:var(--win-font,\"DotGothic16\",sans-serif);color:#111}\n#simCity.open{display:flex}\n#simCity .sc-titlebar{display:flex;align-items:center;gap:6px;background:var(--win-navy,#000080);color:#fff;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;font-size:16px;line-height:1.2}\n#simCity .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden}\n#simCity .sc-close{flex:none;width:30px;height:26px;font-size:16px;line-height:1;background:var(--win-face,#c0c0c0);color:#111;border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-status{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;background:var(--win-face,#c0c0c0);padding:3px 8px;font-size:15px;border-bottom:2px solid var(--win-shadow,#808080)}\n#simCity .sc-status b{font-weight:400;color:var(--win-navy,#000080)}\n#simCity .sc-rci{display:inline-flex;align-items:flex-end;gap:2px;height:18px;vertical-align:-3px}\n#simCity .sc-rci i{display:block;width:7px;border:1px solid #333}\n#simCity .sc-main{flex:1;display:flex;min-height:0}\n#simCity .sc-tools{flex:none;width:58px;display:flex;flex-direction:column;gap:2px;padding:3px 2px;background:var(--win-face,#c0c0c0);border-right:2px solid var(--win-shadow,#808080);overflow-y:auto}\n#simCity .sc-tool{flex:none;min-height:44px;padding:2px 1px;font-family:inherit;font-size:13px;line-height:1.15;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-tool .chip{display:block;height:9px;margin:0 5px 2px;border:1px solid #333}\n#simCity .sc-tool.on{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080);background:repeating-conic-gradient(#d8d8d8 0% 25%,#b8b8b8 0% 50%) 0 0/4px 4px}\n#simCity .sc-stage{flex:1;position:relative;min-width:0;background:#5d8a4a}\n#simCity canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated}\n#simCity #scLabels{z-index:2;pointer-events:none}\n#simCity .sc-msg{background:var(--win-face,#c0c0c0);border-top:2px solid var(--win-shadow,#808080);padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));font-size:15px;line-height:1.35;min-height:30px}\n#simCity .sc-back{position:absolute;left:8px;top:8px;z-index:3;display:none;padding:6px 14px;font-family:inherit;font-size:16px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity.interior .sc-back{display:block}\n#simCity.interior .sc-tools{display:none}\n";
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
var projOX=0,projOY=0,projRot=0,projPivotX=0,projPivotY=0; /* v5.32: station-front detail frame rotation */
var root=document.getElementById("simCity"),canvas=document.getElementById("scCanvas"),
    stage=document.getElementById("scStage"),statusEl=document.getElementById("scStatus"),
    msgEl=document.getElementById("scMsg"),toolsEl=document.getElementById("scTools");
var ctx=canvas.getContext("2d");
var labelCanvas=document.getElementById("scLabels"),lctx=labelCanvas.getContext("2d");
var pendingLabels=[],viewW=0,viewH=0;
var tiles=[],funds=2000,year=2026,month=4,tool="enter",speed=1,msg="";
var cam={ox:0,oy:0,zoom:0.72},sel=null,interior=null,raf=0,lastT=0,tickAcc=0;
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
 funds=2000;year=2026;month=4;
}
function save(){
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
  funds=s.funds;year=s.year;month=s.month;return true;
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
  funds=old.funds;year=old.year;month=old.month;save();return true;
 }
 return false;
}
if(!load())baseMap();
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
 return {pop:pop,jobs:jobs,buildings:buildings,roads:roads,zoned:zoned};
}
function nearRoad(x,y){
 var d=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(var i=0;i<d.length;i++){var a=tile(x+d[i][0],y+d[i][1]);
  if(a&&(a.t==="road"||a.t==="plaza"))return true;}
 return false;
}
function tickMonth(){
 month++;if(month>12){month=1;year++;}
 var c=counts();
 demand.R=Math.max(-100,Math.min(100,Math.round((c.jobs*2.2-c.pop)*0.15)+35));
 demand.C=Math.max(-100,Math.min(100,Math.round(c.pop*0.08-c.jobs*0.10)+10));
 demand.I=Math.max(-100,Math.min(100,Math.round(c.pop*0.05-c.jobs*0.07)+15));
 var tax=Math.round(c.pop*0.030+c.jobs*0.025);
 var upkeep=Math.round(c.roads*0.15+c.buildings*0.3);
 funds+=tax-upkeep;
 /* v5.40 (Shoma 2026-12-14 23:38): buildings no longer grow on
    their own -- no auto-spawn on zoned land, no level up/down.
    The month still passes and tax/upkeep still settle. */
 if(funds<0)msg="資金が尽きた";
 updateStatus();save();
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
  msg="建物をタップすると中が見える";updateStatus();});
 toolsEl.appendChild(b);
});
var speedBtn=document.createElement("button");speedBtn.type="button";speedBtn.className="sc-tool";
speedBtn.addEventListener("click",function(){speed=(speed+1)%3;syncTools();});
toolsEl.appendChild(speedBtn);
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
function syncTools(){
 Array.prototype.forEach.call(toolsEl.querySelectorAll(".sc-tool"),function(b){
  if(b.dataset.tool)b.classList.toggle("on",b.dataset.tool===tool);});
 speedBtn.textContent="速度\n"+["止","▶","▶▶"][speed];
 viewBtn.textContent=viewMode==="top"?"立体へ":"上から";
}
function rciBar(v,color){
 var h=4+Math.max(0,v)/100*13;
 return '<i style="height:'+h+'px;background:'+color+'"></i>';
}
function updateStatus(){
 var c=counts();
 statusEl.innerHTML="<span><b>"+year+"年"+month+"月</b></span>"+
  "<span>資金 <b>"+funds.toLocaleString()+"万円</b></span>"+
  "<span>人口 <b>"+c.pop.toLocaleString()+"人</b></span>"+
  "<span>仕事 <b>"+c.jobs.toLocaleString()+"</b></span>"+
  '<span class="sc-rci" title="需要 R/C/I">'+rciBar(demand.R,"#3fae4a")+
  rciBar(demand.C,"#3a6fd8")+rciBar(demand.I,"#e8c33c")+"</span>";
 msgEl.textContent=msg||"建物をタップすると中が見える。ドラッグで移動。";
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
function proj(x,y,z){
 x+=projOX;y+=projOY;
 if(projRot){var dx=x-projPivotX,dy=y-projPivotY,
   co=Math.cos(projRot),si=Math.sin(projRot);
  x=projPivotX+dx*co-dy*si;y=projPivotY+dx*si+dy*co;}
 if(viewMode==="top")return [cam.ox+x*TW(),cam.oy+y*TH()];
 return [cam.ox+(x-y)*TW()/2,cam.oy+(x+y)*TH()/2-(z||0)*cam.zoom];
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
 var C0=proj(x+w-i,y+d-i,bz),D0=proj(x+i,y+d-i,bz),B0=proj(x+w-i,y+i,bz);
 poly([D,C,C0,D0],colors[0]);       // south face
 poly([B,C,C0,B0],colors[1]);       // east face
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
  for(var i=0;i<4;i++){
   var n=normals[i],dot=n[0]*0.707+n[1]*0.707;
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
 if(!hit){drawBuildingRaw(x,y,a);return;}
 var p=Math.min(1,hit.t/1.5),e=p*p*(3-2*p);
 var bz=elevAt(x+0.5,y+0.5),base=proj(x+0.5,y+0.5,bz);
 if(p<1){
  ctx.save();
  ctx.translate(base[0]+hit.dx*TW()*0.55*e,base[1]+hit.dy*TH()*0.55*e);
  ctx.rotate((hit.dx>=0?1:-1)*0.42*e);
  ctx.scale(1,1-0.62*e*e);
  ctx.translate(-base[0],-base[1]);
  drawBuildingRaw(x,y,a);
  ctx.restore();
 }
 /* rubble pile: broken slabs at odd angles */
 var s=hit.seed;
 var cols=["#7d7a72","#655c4e","#94876f","#57504a"];
 for(var i=0;i<5;i++){
  var ox=((s>>(i*3))%7-3)*0.11+hit.dx*0.22*e,
      oy=((s>>(i*3+1))%7-3)*0.11+hit.dy*0.22*e;
  boxRot(x+0.5+ox,y+0.5+oy,0.55-((s>>i)%3)*0.12,0.42,
   ((s>>(i*2))%70)-35,5+((s>>(i*4))%9),
   [cols[i%4],cols[(i+1)%4],cols[(i+2)%4]],bz);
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
 if(grow>0.55&&viewMode!=="top"){
  windowsOn(D0,C0,h*z,rows,cols,s);
  windowsOn(C0,B0,h*z,rows,2,s>>5);
 }
 if(b.kind==="R"&&b.level<=2&&!b.special&&viewMode!=="top"){
  // gable roof
  var rp1=localPt(x+0.5,y+0.5,-0.37,0,b.rot||0),
      rp2=localPt(x+0.5,y+0.5,0.37,0,b.rot||0);
  var ridge1=proj(rp1[0],rp1[1],bz+h+9*grow),ridge2=proj(rp2[0],rp2[1],bz+h+9*grow);
  poly([f.D,f.C,ridge2,ridge1],shade(pal[2],0.82));
  poly([f.B,f.C,ridge2],shade(pal[2],1.05));
 }
 if(b.special==="danchi"&&viewMode!=="top"){
  // balconies on the south face, floor by floor
  ctx.strokeStyle="rgba(60,60,60,.55)";ctx.lineWidth=Math.max(1,1.6*z);
  for(var r=1;r<5;r++){
   var v=r/5;
   ctx.beginPath();
   ctx.moveTo(D0[0],D0[1]-h*z*v);ctx.lineTo(C0[0],C0[1]-h*z*v);ctx.stroke();}
 }
 if(b.kind==="C"&&grow>0.7&&viewMode!=="top"){
  // awning + sign board on south face
  var awp=[[-0.42,0.55],[0.42,0.55],[0.42,0.38],[-0.42,0.38]].map(function(q){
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
 // Labels are collected and drawn last, on their own layer: the city canvas
 // is rendered at 0.62x for chunky pixels, which crushed 13px label text to
 // ~8 backing pixels and made names unreadable (Shoma 2026-12-14 20:37).
 // The label layer is 1x, so DotGothic16 at 14px stays barely-readable
 // rough -- readable, but not clean. Drawing last also stops buildings in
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
 var dirs=viewMode==="top"
  ?[["N",0,-26,"#e05545"],["E",26,0,"#f2ead8"],["S",0,26,"#f2ead8"],["W",-26,0,"#f2ead8"]]
  :[["N",26,-13,"#e05545"],["E",26,13,"#f2ead8"],["S",-26,13,"#f2ead8"],["W",-26,-13,"#f2ead8"]];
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
 if(!pendingLabels.length)return;
 lctx.font="14px DotGothic16,sans-serif";
 lctx.textAlign="center";lctx.textBaseline="middle";
 pendingLabels.forEach(function(L){
  var w=Math.ceil(lctx.measureText(L.text).width)+10,h=19;
  var x=Math.round(Math.max(2,Math.min(viewW-w-2,L.x-w/2)));
  var y=Math.round(Math.max(2,Math.min(viewH-h-2,L.y-h/2)));
  lctx.fillStyle="rgba(16,20,28,.82)";
  lctx.fillRect(x,y,w,h);
  lctx.fillStyle="#f2ead8";
  lctx.fillText(L.text,x+w/2,y+h/2+0.5);
 });
}
function terrainSides(x,y,e){
 // Exposed south/east faces where this tile stands above its neighbour:
 // this is what makes the slopes read as real relief, not flat colour.
 var se=elevAt(x+0.5,y+1.5),ee=elevAt(x+1.5,y+0.5);
 if(e-se>0.7){
  var steep=e-se>7;
  poly([proj(x,y+1,e),proj(x+1,y+1,e),proj(x+1,y+1,se),proj(x,y+1,se)],
   steep?"#8a7a5e":"#5d7f45");
  if(steep){ // retaining-wall courses on steep faces
   ctx.strokeStyle="rgba(70,60,45,.6)";ctx.lineWidth=1;
   for(var i=1;i<4;i++){var zz=se+(e-se)*i/4;
    var q1=proj(x,y+1,zz),q2=proj(x+1,y+1,zz);
    ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();}
  }
 }
 if(e-ee>0.7){
  var steep2=e-ee>7;
  poly([proj(x+1,y,e),proj(x+1,y+1,e),proj(x+1,y+1,ee),proj(x+1,y,ee)],
   steep2?"#7d6e54":"#54763e");
 }
}
function drawTile(x,y){
 var a=tile(x,y),z=cam.zoom,e=elevAt(x+0.5,y+0.5);
 var checker=(x+y)%2===0;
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
  poly(diamond(x,y,e),"#93bd72","rgba(0,0,0,.13)");
  ctx.strokeStyle="#cbb98f";ctx.lineWidth=5*z;
  var q1=proj(x,y+0.5,e+0.4),q2=proj(x+1,y+0.5,e+0.4);
  ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();
  return;
 }
 var ground=checker?"#6f9a52":"#67904c";
 if(a.t==="park")ground=checker?"#7fae5e":"#76a356";
 if(a.t==="slope")ground=checker?"#84a862":"#7a9c58";
 // hill shading: higher ground reads lighter, valley floors deeper green
 var lf=0.82+Math.min(0.38,Math.max(0,e)/70);
 poly(diamond(x,y,e),shade(ground,lf),"rgba(0,0,0,.13)");
 if(a.t==="slope"){
  // contour/step lines across the slope face direction (雁耕坂)
  ctx.strokeStyle="rgba(240,235,210,.5)";ctx.lineWidth=Math.max(1,1.6*z);
  for(var si=1;si<4;si++){
   var s1=proj(x+0.08,y+si/4,e+0.3),s2=proj(x+0.92,y+si/4,e+0.3);
   ctx.beginPath();ctx.moveTo(s1[0],s1[1]);ctx.lineTo(s2[0],s2[1]);ctx.stroke();}
 }
 if(a.zone&&!a.b){
  var zc={R:"rgba(63,174,74,.55)",C:"rgba(58,111,216,.55)",I:"rgba(232,195,60,.60)"}[a.zone];
  poly(diamond(x,y,e+0.6,0.06),zc,"rgba(255,255,255,.65)");
  var p=proj(x+0.5,y+0.5,e);
  ctx.fillStyle="#fff";ctx.font="bold "+Math.max(10,15*z)+"px sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(a.zone,p[0],p[1]);
 }
 if(a.t==="road"||a.t==="plaza"){
  poly(diamond(x,y,e+0.4,0.02),"#8f9296");
  poly(diamond(x,y,e+0.8,0.10),a.t==="plaza"?"#5a5e66":"#4c4f55");
  var c=proj(x+0.5,y+0.5,e+1);
  ctx.strokeStyle="#e8e2c8";ctx.lineWidth=Math.max(1,2*z);
  ctx.setLineDash([5*z,5*z]);
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
   var n=tile(x+d[0],y+d[1]);
   if(n&&(n.t==="road"||n.t==="plaza")){
    var ne=elevAt(x+d[0]+0.5,y+d[1]+0.5);
    var q=proj(x+0.5+d[0]*0.5,y+0.5+d[1]*0.5,(e+ne)/2+1);
    ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}});
  ctx.setLineDash([]);
 }
 if(a.t==="track"){
  poly(diamond(x,y,e+0.4,0.02),"#7d7668");
  var c2=proj(x+0.5,y+0.5,e+1);
  ctx.strokeStyle="#3c3c40";ctx.lineWidth=Math.max(1,2.4*z);
  var linked=false;
  for(var ty2=-1;ty2<=1;ty2++)for(var tx2=-1;tx2<=1;tx2++){
   if(!tx2&&!ty2)continue;
   var nn=tile(x+tx2,y+ty2);
   if(nn&&nn.t==="track"){linked=true;
    var qq=proj(x+0.5+tx2*0.5,y+0.5+ty2*0.5,e+1);
    ctx.beginPath();ctx.moveTo(c2[0],c2[1]);ctx.lineTo(qq[0],qq[1]);ctx.stroke();}}
  if(!linked){ctx.beginPath();ctx.arc(c2[0],c2[1],2*z,0,7);ctx.fillStyle="#3c3c40";ctx.fill();}
 }
 if(a.t==="park"){
  ctx.strokeStyle="#cbb98f";ctx.lineWidth=4*z;
  var r1=proj(x+0.1,y+0.5,e+0.3),r2=proj(x+0.9,y+0.5,e+0.3);
  ctx.beginPath();ctx.moveTo(r1[0],r1[1]);ctx.lineTo(r2[0],r2[1]);ctx.stroke();
  if(!a.b)drawTree(x,y,a.tree||1,0.9);
 }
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
function drawCars(dt){
 // spawn/keep simple road agents
 if(cars.length<14&&rnd()<0.05){
  var roads=[];
  tiles.forEach(function(a,i){if(a.t==="road")roads.push(i);});
  if(roads.length){var ri=roads[Math.floor(rnd()*roads.length)];
   cars.push({x:ri%W+0.5,y:Math.floor(ri/W)+0.5,tx:ri%W+0.5,ty:Math.floor(ri/W)+0.5,
    dx:0,dy:0,
    color:["#c0392b","#2e6fd8","#e8e8e8","#333","#e8a33c"][Math.floor(rnd()*5)],
    speed:1.4+rnd()});}
 }
 cars=cars.filter(function(car){
  var dx=car.tx-car.x,dy=car.ty-car.y,d=Math.hypot(dx,dy);
  if(d<0.05){
   // Run through: keep the heading, prefer straight, never U-turn
   // (the old code picked a random neighbour each tile, so cars
   //  jittered back and forth -- Shoma 2026-12-14 20:47).
   var cx=Math.floor(car.x),cy=Math.floor(car.y),opts=[];
   [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(dd){
    if(car.dx||car.dy){if(dd[0]===-car.dx&&dd[1]===-car.dy)return;}
    var n=tile(cx+dd[0],cy+dd[1]);
    if(n&&(n.t==="road"||n.t==="plaza"))opts.push(dd);});
   if(!opts.length)return false; // dead end: leave, never reverse visibly
   var straight=null;
   opts.forEach(function(dd){if(dd[0]===car.dx&&dd[1]===car.dy)straight=dd;});
   var pick=(straight&&rnd()<0.78)?straight:
     opts[Math.floor(rnd()*opts.length)];
   car.dx=pick[0];car.dy=pick[1];
   car.tx=cx+pick[0]+0.5;car.ty=cy+pick[1]+0.5;
  }else{car.x+=dx/d*car.speed*dt;car.y+=dy/d*car.speed*dt;}
  var horiz=car.dx!==0||Math.abs(car.tx-car.x)>Math.abs(car.ty-car.y);
  boxIso(car.x-(horiz?0.22:0.13),car.y-(horiz?0.13:0.22),
   horiz?0.44:0.26,horiz?0.26:0.44,9,
   [shade(car.color,0.75),shade(car.color,1),shade(car.color,1.15)],0.02,
   elevAt(car.x,car.y)+0.8);
  return true;
 });
}
var trainS=-6;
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
function drawTrain(dt){
 trainWait-=dt;
 if(trainWait<=0){trainS+=dt*7;
  if(trainS>pathLen(JOBAN)+6){trainS=-6;trainWait=6+rnd()*8;}}
 if(trainS<-5)return;
 for(var i=0;i<3;i++){
  var pt=pathPoint(JOBAN,trainS-i*3.1);if(!pt)continue;
  var p=proj(pt[0],pt[1],11),q=proj(pt[0]+Math.cos(pt[2]),pt[1]+Math.sin(pt[2]),11);
  var ang=Math.atan2(q[1]-p[1],q[0]-p[0]);
  var len=TW()*1.35,wid=(viewMode==="top"?0.42:0.30)*TW();
  ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(ang);
  ctx.fillStyle="#d7dee2";ctx.fillRect(-len/2,-wid/2,len,wid);
  ctx.fillStyle="#1a7a8c";ctx.fillRect(-len/2,wid*0.08,len,wid*0.22);
  ctx.fillStyle="#24384a";ctx.fillRect(-len/2,-wid*0.34,len,wid*0.26);
  ctx.strokeStyle="rgba(0,0,0,.4)";ctx.lineWidth=1;
  ctx.strokeRect(-len/2,-wid/2,len,wid);
  ctx.restore();
 }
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
var gz={x:-6,y:34.5,wi:0,phase:0,hx:1,hy:0,stepSide:-1,lastStep:0,
 mode:"absent",nextIn:10,roared:false,themeOn:false,bgmStopped:false,
 shake:0,roll:0,themeIn:-1,themeRetry:0,roaredLeave:false,
 actT:9,act:"none",actPhase:0,actDur:0,beamTx:0,beamTy:0,charge:0,tailSweep:0,
 compress:0,snapped:false,hidden:false};
var GZ_WAY=[[20.5,33.5],[24.5,31.5],[28.5,28.5],[31.5,26.5],
 [36.5,25.5],[41.5,24.5],[44.5,21.5],[47.5,17.5],[52.5,13.5],
 [58.5,10.5],[64,8]];
var gzHit={},gzDebris=[],gzDust=[],gzPrints=[],gzFire=[];
var gzAudio={ctx:null,roar:null,theme:null,roarGain:null,themeGain:null,
 stepBuf:null,crashBuf:null,beamBuf:null,stepB64:null,crashB64:null,beamB64:null,
 loading:false,loaded:false,sources:[]};
function gzLoadAudio(){
 if(gzAudio.loaded||gzAudio.loading)return;
 gzAudio.loading=true;
 function get(name,key){
  var cached=null;
  try{cached=localStorage.getItem(key);}catch(e){}
  if(cached)return Promise.resolve(cached);
  if(typeof relayCall!=="function"||!relayReady())
   return Promise.reject(new Error("relay"));
  return relayCall("get",name).then(function(got){
   var c=got.content||"",m=c.indexOf('"b64"');
   var q1=m>=0?c.indexOf('"',c.indexOf(":",m)+1):-1;
   var q2=q1>=0?c.indexOf('"',q1+1):-1;
   var b64=(q1>=0&&q2>q1)?c.slice(q1+1,q2):null;
   if(!b64)throw new Error("empty");
   setTimeout(function(){try{localStorage.setItem(key,b64);}catch(e){}},800);
   return b64;
  });
 }
 function toUrl(b64){
  return fetch("data:audio/mpeg;base64,"+b64)
   .then(function(r){return r.blob();})
   .then(function(b){return URL.createObjectURL(b);});
 }
 Promise.all([get("damplow-godzilla-roar.json","damplow.gzRoarB64"),
              get("damplow-godzilla-theme.json","damplow.gzThemeB64"),
              get("damplow-godzilla-step.json","damplow.gzStepB64")
               .catch(function(){return null;}),
              get("damplow-godzilla-crash.json","damplow.gzCrashB64")
               .catch(function(){return null;}),
              get("damplow-godzilla-beam.json","damplow.gzBeamB64")
               .catch(function(){return null;})])
 .then(function(bs){
  gzAudio.stepB64=bs[2];gzAudio.crashB64=bs[3];gzAudio.beamB64=bs[4];
  return Promise.all([toUrl(bs[0]),toUrl(bs[1])]);
 }).then(function(urls){
  gzAudio.roar=new Audio(urls[0]);gzAudio.roar.preload="auto";
  gzAudio.theme=new Audio(urls[1]);gzAudio.theme.preload="auto";
  gzAudio.theme.loop=true;
  gzAudio.loaded=true;gzAudio.loading=false;
  gzDecodeBufs();
  /* v5.56: if he appeared before the audio arrived, the one
     roar (and then the theme) starts now instead of never. */
  if(document.hidden){/* v5.64: never start sound off-screen */}
  else if(gz.mode!=="absent"&&!gz.roared)gzRoarOnce();
  else if(gz.themeOn)gzThemeStart();
 }).catch(function(){gzAudio.loading=false;});
}
function gzDecodeBufs(){
 if(!gzAudio.ctx||gzAudio.ctx.state!=="running")return;
 [["stepB64","stepBuf"],["crashB64","crashBuf"],["beamB64","beamBuf"]].forEach(function(pr){
  if(!gzAudio[pr[0]]||gzAudio[pr[1]])return;
  try{
   var bin=atob(gzAudio[pr[0]]),buf=new ArrayBuffer(bin.length),
       u8=new Uint8Array(buf);
   for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
   gzAudio.ctx.decodeAudioData(buf,function(b){gzAudio[pr[1]]=b;},
    function(){});
  }catch(e){}
 });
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
function gzPlayBuf(buf,vol,rate){
 if(document.hidden)return; /* v5.64: no sound off-screen */
 if(!buf||!gzAudio.ctx||gzAudio.ctx.state!=="running")return;
 try{
  var src=gzAudio.ctx.createBufferSource();src.buffer=buf;
  src.playbackRate.value=rate||1;
  var g=gzAudio.ctx.createGain();g.gain.value=Math.min(1,vol);
  src.connect(g);g.connect(gzAudio.eraInput||gzAudio.ctx.destination);
  gzAudio.sources.push(src);
  src.onended=function(){var i=gzAudio.sources.indexOf(src);
   if(i>=0)gzAudio.sources.splice(i,1);};
  src.start();
 }catch(e){}
}
function gzBgmStop(on){
 if(on===gz.bgmStopped)return;
 gz.bgmStopped=on;
 if(window.HVBGM&&HVBGM.duckForGodzilla)HVBGM.duckForGodzilla(on);
}
function gzRoarOnce(leave){
 /* Shoma 01:02/01:14/07:45/07:51: roar when he appears, and
    once more before he leaves. The first cuts the BGM hard,
    then silence, then his theme. No repeated roaring. */
 if(leave?gz.roaredLeave:gz.roared)return;
 gzBgmStop(true);
 if(document.hidden){/* mark done so it never fires late off-screen;
    theme countdown still runs on return via gzUpdate */
  if(leave)gz.roaredLeave=true;else{gz.roared=true;gz.themeIn=6.4;}
  return;}
 if(!gzAudio.roar){gzLoadAudio();return;}
 if(leave)gz.roaredLeave=true;else gz.roared=true;
 gzEnsureCtx();
 try{gzAudio.roar.currentTime=0;}catch(e){}
 gzSetVol(gzAudio.roar,gzAudio.roarGain,1.0);
 var pr=gzAudio.roar.play();if(pr&&pr.catch)pr.catch(function(){});
 if(!leave)gz.themeIn=6.4; /* roar 5.6s: silence, then theme */
}
function gzThemeStart(){
 if(document.hidden)return; /* v5.64 */
 if(!gz.themeOn||!gzAudio.theme)return;
 gzEnsureCtx();
 gzAudio.theme.loop=true;
 if(gzAudio.theme.paused){
  gzSetVol(gzAudio.theme,gzAudio.themeGain,0);
  var pr=gzAudio.theme.play();
  if(pr&&pr.catch)pr.catch(function(){gz.themeRetry=1;});
 }
 gzAudio.themeFade={to:0.55,t:0};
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
function gzStopAudio(){
 /* Leftover check: leaving/closing leaves no sound behind,
    and the BGM comes back. */
 if(gzAudio.roar){gzAudio.roar.pause();try{gzAudio.roar.currentTime=0;}catch(e){}}
 if(gzAudio.theme){gzAudio.theme.pause();try{gzAudio.theme.currentTime=0;}catch(e){}}
 gzAudio.themeFade=null;gz.themeOn=false;gz.themeIn=-1;gz.themeRetry=0;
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
 /* if the roar was cut by leaving, themeIn continues in
    gzUpdate and the theme follows; no second roar. */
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
 var cols=["#8a8d90","#6a6255","#a89880","#5a4f42","#c8b8a0","#7a3a2e"];
 for(var i=0;i<n;i++){
  gzDebris.push({x:x+(rnd()-0.5)*0.7,y:y+(rnd()-0.5)*0.7,
   z:elevAt(x,y)+8+rnd()*30,
   vx:(rnd()-0.5)*spread+gz.hx*1.6,vy:(rnd()-0.5)*spread+gz.hy*1.6,
   vz:up*(0.4+rnd()*0.9),rot:rnd()*6.28,vr:(rnd()-0.5)*9,
   s:0.10+rnd()*0.20,c:cols[Math.floor(rnd()*cols.length)],life:0});
 }
 if(gzDebris.length>260)gzDebris.splice(0,gzDebris.length-260);
}
function gzSpawnDust(x,y,n,big){
 for(var i=0;i<n;i++){
  gzDust.push({x:x+(rnd()-0.5)*0.9,y:y+(rnd()-0.5)*0.9,
   z:elevAt(x,y)+4+rnd()*10,vx:(rnd()-0.5)*0.7,vy:(rnd()-0.5)*0.7,
   vz:6+rnd()*9,r:(big?0.35:0.2)+rnd()*0.3,life:0,
   max:1.6+rnd()*1.4});
 }
 if(gzDust.length>160)gzDust.splice(0,gzDust.length-160);
}
function gzSmash(){
 if(gz.x<-1||gz.x>W+1)return;
 var cx=Math.round(gz.x),cy=Math.round(gz.y);
 for(var y=cy-2;y<=cy+2;y++)for(var x=cx-2;x<=cx+2;x++){
  var a=tile(x,y);if(!a||!a.b)continue;
  var key=x+","+y;if(gzHit[key])continue;
  var d=Math.hypot(x+0.5-gz.x,y+0.5-gz.y);
  if(d>1.18)continue;
  var px=(x+0.5-gz.x)+gz.hx*0.9,py=(y+0.5-gz.y)+gz.hy*0.9,
      pl=Math.hypot(px,py)||1;
  gzHit[key]={t:0,dx:px/pl,dy:py/pl,seed:a.b.seed};
  gzSpawnDebris(x+0.5,y+0.5,24,3.4,34);
  gzSpawnDust(x+0.5,y+0.5,9,true);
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
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  if(p.kind==="cap"){p.vz*=0.965;p.r+=dt*1.15;}
  else if(p.kind==="stem"){p.vz*=0.98;p.r+=dt*0.35;}
  else{p.vz-=55*dt;if(p.z<elevAt(p.x,p.y)+2)p.z=elevAt(p.x,p.y)+2;}
  if(p.life>p.max)gzFire.splice(i,1);}
 for(i=gzPrints.length-1;i>=0;i--){gzPrints[i].life+=dt;
  if(gzPrints[i].life>26)gzPrints.splice(i,1);}
 Object.keys(gzHit).forEach(function(key){
  var hit=gzHit[key];hit.t+=dt;
  /* After he leaves, the town stands back up (regrow). */
  if(gz.mode==="absent"&&hit.t>2.2){
   var xy=key.split(","),a=tile(+xy[0],+xy[1]);
   if(a&&a.b)a.b.grow=Math.min(a.b.grow,0.15);
   delete gzHit[key];
  }
 });
 gz.shake=Math.max(0,gz.shake-dt*2.6);
}
function gzFootPlant(){
 gz.stepSide*=-1;
 var side=gz.stepSide;
 var fx=gz.x+gz.hx*0.35+(-gz.hy)*0.34*side,
     fy=gz.y+gz.hy*0.35+(gz.hx)*0.34*side;
 var vol=gzScreenVol(gz.x,gz.y);
 gzPlayBuf(gzAudio.stepBuf,0.95*vol,0.94+rnd()*0.1);
 gz.shake=Math.min(1.4,gz.shake+0.55*vol);
 gzSpawnDust(fx,fy,4,false);
 gzPrints.push({x:fx,y:fy,ang:Math.atan2(gz.hy,gz.hx),life:0});
 if(gzPrints.length>60)gzPrints.shift();
}

/* v5.58 (Shoma 07:51-07:52): atomic breath the Godzilla
   Minus One way -- dorsal fins pop out one by one from the
   tail, glowing blue, the charge runs up to his head, then
   he fires and the impact is a mushroom-cloud blast. Plus a
   tail sweep that flattens buildings. Visual only; the
   saved town is never touched. Beam sound is a real sample
   (Kenney CC0 laserLarge + explosionCrunch, pitched down),
   never synthesised. */
function gzBlastAt(x,y,radius,power){
 var cx=Math.round(x),cy=Math.round(y);
 for(var yy=cy-3;yy<=cy+3;yy++)for(var xx=cx-3;xx<=cx+3;xx++){
  var a=tile(xx,yy);if(!a||!a.b)continue;
  var key=xx+","+yy;if(gzHit[key])continue;
  var d=Math.hypot(xx+0.5-x,yy+0.5-y);
  if(d>radius)continue;
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2,pl=Math.hypot(px,py)||1;
  gzHit[key]={t:0,dx:px/pl,dy:py/pl,seed:a.b.seed};
  gzSpawnDebris(xx+0.5,yy+0.5,26,5.2,52);
 }
 gzSpawnDust(x,y,16,true);
 for(var i=0;i<26;i++){
  var ang=rnd()*6.28,sp=(0.4+rnd()*1.6)*power;
  gzFire.push({kind:"flame",x:x,y:y,z:elevAt(x,y)+6+rnd()*22,
   vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,vz:26+rnd()*46,
   r:0.30+rnd()*0.42,life:0,max:0.9+rnd()*1.1});
 }
 /* mushroom cloud: stem column + expanding cap */
 for(i=0;i<15;i++)
  gzFire.push({kind:"stem",x:x+(rnd()-0.5)*0.5,y:y+(rnd()-0.5)*0.5,
   z:elevAt(x,y)+8+i*9,vx:(rnd()-0.5)*0.25,vy:(rnd()-0.5)*0.25,
   vz:34+rnd()*16,r:0.34+rnd()*0.3,life:-i*0.07,max:3.6+rnd()});
 for(i=0;i<13;i++){
  var ca=rnd()*6.28;
  gzFire.push({kind:"cap",x:x+Math.cos(ca)*0.4,y:y+Math.sin(ca)*0.4,
   z:elevAt(x,y)+118+rnd()*26,vx:Math.cos(ca)*0.85,
   vy:Math.sin(ca)*0.85,vz:9+rnd()*8,r:0.55+rnd()*0.55,
   life:-0.35-rnd()*0.3,max:4.2+rnd()*1.4});
 }
 if(gzFire.length>320)gzFire.splice(0,gzFire.length-320);
 gz.shake=Math.min(2.0,gz.shake+1.25*gzScreenVol(x,y));
 gzPlayBuf(gzAudio.crashBuf,1.0*gzScreenVol(x,y),0.78+rnd()*0.1);
}
function gzPickBeamTarget(){
 var best=null,bd=1e9;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var a=tile(x,y);if(!a||!a.b||gzHit[x+","+y])continue;
  var dx=x+0.5-gz.x,dy=y+0.5-gz.y,d=Math.hypot(dx,dy);
  if(d<6.5||d>17)continue; /* v5.64: far target, long beam */
  var dot=(dx*gz.hx+dy*gz.hy)/(d||1);
  if(dot<0.35)continue;
  var score=Math.abs(d-12.5)-dot*3;
  if(score<bd){bd=score;best=[x+0.5,y+0.5];}
 }
 return best||[gz.x+gz.hx*13,gz.y+gz.hy*13];
}
function gzActUpdate(dt){
 if(gz.mode!=="walk"){gz.charge=0;return;}
 if(gz.act==="none"){
  gz.actT-=dt;
  if(gz.actT<=0&&gz.x>17&&gz.x<53){
   gz.act=(gz.actCount=(gz.actCount||0)+1)%2?"beam":"tail";
   gz.actPhase=0;
   gz.actDur=gz.act==="beam"?8.4:1.5;
   if(gz.act==="beam"){
    var t=gzPickBeamTarget();gz.beamTx=t[0];gz.beamTy=t[1];
    gz.beamBlasted=false;gz.snapped=false;gz.compress=0;
   }
  }
  return;
 }
 gz.actPhase+=dt;
 if(gz.act==="beam"){
  /* v5.64 (Shoma 08:50) Minus One sequence, slowed right
     down: 0-4.4s fins pop OUT one by one from the tail,
     glowing as they extend; 4.4-4.9 hold, all out;
     4.9-5.1 every fin snaps back at once (gachan);
     5.1-5.6 the energy compresses, throat glowing;
     5.6-7.8 long beam; recover to 8.4s. */
  var ph=gz.actPhase;
  gz.charge=Math.min(1,ph/4.4);
  gz.compress=ph<4.9?0:Math.min(1,(ph-4.9)/0.7);
  if(ph>=4.9&&!gz.snapped){
   gz.snapped=true;
   gz.shake=Math.min(2.0,gz.shake+0.85);
   gzPlayBuf(gzAudio.crashBuf,0.55*gzScreenVol(gz.x,gz.y),1.5);
  }
  if(ph>=5.6&&!gz.beamBlasted){
   gz.beamBlasted=true;
   gzPlayBuf(gzAudio.beamBuf,1.0*gzScreenVol(gz.x,gz.y),0.96);
   gzBlastAt(gz.beamTx,gz.beamTy,1.85,1.5);
   gz.shake=Math.min(2.0,gz.shake+0.7);
  }
  if(ph>5.6&&ph<7.8&&rnd()<dt*14){
   /* beam keeps chewing the impact point, sweeping a little */
   var sx=gz.beamTx+Math.sin(ph*2.6)*0.8,
       sy=gz.beamTy+Math.cos(ph*2.1)*0.8;
   gzBlastAt(sx,sy,1.15,0.8);
  }
 }else if(gz.act==="tail"){
  var k=gz.actPhase/gz.actDur;
  gz.tailSweep=Math.sin(Math.min(1,k)*Math.PI)*1.9;
  if(k>0.32&&k<0.72){
   /* tail arc behind him flattens what it passes through */
   var bx=gz.x-gz.hx*2.3+(-gz.hy)*gz.tailSweep*0.8,
       by=gz.y-gz.hy*2.3+(gz.hx)*gz.tailSweep*0.8;
   var cx=Math.round(bx),cy=Math.round(by);
   for(var yy=cy-2;yy<=cy+2;yy++)for(var xx=cx-2;xx<=cx+2;xx++){
    var a=tile(xx,yy);if(!a||!a.b)continue;
    var key=xx+","+yy;if(gzHit[key])continue;
    if(Math.hypot(xx+0.5-bx,yy+0.5-by)>1.35)continue;
    var px=(-gz.hy),py=(gz.hx);
    gzHit[key]={t:0,dx:px,dy:py,seed:a.b.seed};
    gzSpawnDebris(xx+0.5,yy+0.5,24,4.4,40);
    gzSpawnDust(xx+0.5,yy+0.5,9,true);
    gz.shake=Math.min(1.8,gz.shake+0.85*gzScreenVol(xx,yy));
    gzPlayBuf(gzAudio.crashBuf,0.95*gzScreenVol(xx,yy),0.9+rnd()*0.14);
   }
  }
 }
 if(gz.actPhase>=gz.actDur){
  gz.act="none";gz.actPhase=0;gz.charge=0;gz.tailSweep=0;
  gz.compress=0;gz.snapped=false;
  gz.actT=9+rnd()*8;
 }
}
function gzDrawFire(){
 gzFire.forEach(function(p){
  if(p.life<0)return;
  var s=proj(p.x,p.y,p.z),fade=1-p.life/p.max;
  if(p.kind==="flame"){
   var cols=["255,214,120","255,150,50","232,84,32","160,44,26"];
   var ci=Math.min(3,Math.floor(p.life/p.max*4));
   ctx.fillStyle="rgba("+cols[ci]+","+(0.85*fade).toFixed(3)+")";
  }else if(p.kind==="cap"){
   ctx.fillStyle="rgba(96,90,86,"+(0.55*fade).toFixed(3)+")";
  }else{
   ctx.fillStyle="rgba(120,112,102,"+(0.5*fade).toFixed(3)+")";
  }
  ctx.beginPath();ctx.arc(s[0],s[1],Math.max(1.5,p.r*TW()),0,7);ctx.fill();
 });
}
function gzMouthScreen(){
 /* same projection the body uses, so the beam really
    leaves his mouth (head local x 1.57, z 1.74) */
 var base=proj(gz.x,gz.y,elevAt(gz.x,gz.y));
 var pf=proj(gz.x+gz.hx,gz.y+gz.hy,elevAt(gz.x,gz.y));
 var bob=Math.abs(Math.sin(gz.phase))*0.045-(gz.compress||0)*0.07;
 return [base[0]+(pf[0]-base[0])*1.57,
         base[1]+(pf[1]-base[1])*1.57-TW()*0.98*(1.74+bob)];
}
function gzDrawBeam(){
 if(gz.act!=="beam")return;
 var ph=gz.actPhase,mouth=gzMouthScreen();
 ctx.save();
 if(ph>=4.9&&ph<5.6){
  /* compression: a small, fierce glow gathers in his
     throat -- not an explosion at his mouth */
  var k=(ph-4.9)/0.7,r=TW()*(0.10+0.16*k);
  var g0=ctx.createRadialGradient(mouth[0],mouth[1],0,mouth[0],mouth[1],r);
  g0.addColorStop(0,"rgba(255,255,255,"+(0.55+0.45*k)+")");
  g0.addColorStop(0.4,"rgba(140,210,255,"+(0.5*k)+")");
  g0.addColorStop(1,"rgba(60,140,255,0)");
  ctx.fillStyle=g0;ctx.beginPath();ctx.arc(mouth[0],mouth[1],r,0,7);ctx.fill();
  ctx.restore();return;
 }
 if(ph<5.6||ph>7.8){ctx.restore();return;}
 var fade=Math.min(1,(ph-5.6)/0.10,(7.8-ph)/0.35);
 var sx=gz.beamTx+Math.sin(ph*2.6)*0.8,
     sy=gz.beamTy+Math.cos(ph*2.1)*0.8;
 var hit=proj(sx,sy,elevAt(sx,sy)+16);
 /* v5.64: a long beam, drawn as tapered segments --
    thick blue sheath, bright core, white centre line.
    It reaches far across town to the impact point. */
 ctx.lineCap="round";
 var layers=[[0.30,"rgba(40,110,255,",0.30],
             [0.18,"rgba(90,180,255,",0.55],
             [0.09,"rgba(190,235,255,",0.9],
             [0.04,"rgba(255,255,255,",1]];
 var seg=16,pts=[];
 for(var i=0;i<=seg;i++){
  var t=i/seg;
  var jit=(i>0&&i<seg)?(rnd()-0.5)*TW()*0.05:0;
  pts.push([mouth[0]+(hit[0]-mouth[0])*t+jit,
            mouth[1]+(hit[1]-mouth[1])*t+jit*0.6,t]);
 }
 layers.forEach(function(L){
  ctx.strokeStyle=L[1]+(L[2]*fade)+")";
  for(var i=1;i<=seg;i++){
   var t=pts[i][2];
   /* taper: full at the mouth, slimmer far away */
   ctx.lineWidth=Math.max(1,TW()*L[0]*(1.15-0.55*t));
   ctx.beginPath();ctx.moveTo(pts[i-1][0],pts[i-1][1]);
   ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();
  }
 });
 /* sparks streaming along the beam */
 ctx.fillStyle="rgba(200,238,255,"+(0.85*fade)+")";
 for(i=0;i<26;i++){
  var tt=rnd(),px=mouth[0]+(hit[0]-mouth[0])*tt,
      py=mouth[1]+(hit[1]-mouth[1])*tt;
  ctx.beginPath();
  ctx.arc(px+(rnd()-0.5)*TW()*0.16,py+(rnd()-0.5)*TW()*0.10,
          Math.max(0.8,TW()*0.022),0,7);ctx.fill();
 }
 /* impact flash */
 var fr=TW()*(0.55+0.25*Math.sin(ph*31));
 var grd=ctx.createRadialGradient(hit[0],hit[1],0,hit[0],hit[1],fr);
 grd.addColorStop(0,"rgba(255,255,255,"+(0.95*fade)+")");
 grd.addColorStop(0.35,"rgba(150,210,255,"+(0.7*fade)+")");
 grd.addColorStop(1,"rgba(60,120,255,0)");
 ctx.fillStyle=grd;ctx.beginPath();ctx.arc(hit[0],hit[1],fr,0,7);ctx.fill();
 /* small mouth glow only -- the beam is the show */
 grd=ctx.createRadialGradient(mouth[0],mouth[1],0,mouth[0],mouth[1],TW()*0.20);
 grd.addColorStop(0,"rgba(230,248,255,"+(0.85*fade)+")");
 grd.addColorStop(1,"rgba(60,140,255,0)");
 ctx.fillStyle=grd;ctx.beginPath();
 ctx.arc(mouth[0],mouth[1],TW()*0.20,0,7);ctx.fill();
 ctx.restore();
}
function gzUpdate(dt){
 gzPhysics(dt);
 gzActUpdate(dt);
 if(gzAudio.themeFade&&gzAudio.theme){
  var f=gzAudio.themeFade;f.t+=dt;
  var cur=gzAudio.theme._gzRouted&&gzAudio.themeGain?
   gzAudio.themeGain.gain.value:gzAudio.theme.volume;
  var nv=cur+(f.to-cur)*Math.min(1,dt*1.4);
  gzSetVol(gzAudio.theme,gzAudio.themeGain,nv);
  if(Math.abs(nv-f.to)<0.02){
   if(f.to===0){gzAudio.theme.pause();
    try{gzAudio.theme.currentTime=0;}catch(e){}}
   gzAudio.themeFade=null;
  }
 }
 if(gz.mode==="absent"){
  gz.nextIn-=dt;
  if(gz.nextIn<=0){
   gz.mode="approach";gz.x=-6;gz.y=34.5;gz.wi=0;
   gz.roared=false;gz.roaredLeave=false;gz.themeOn=false;gz.themeIn=-1;
   gz.act="none";gz.actT=8+rnd()*6;gz.charge=0;gz.tailSweep=0;gz.compress=0;
   gzLoadAudio();gzRoarOnce();
  }
  return;
 }
 var target=GZ_WAY[Math.min(gz.wi,GZ_WAY.length-1)];
 var dx=target[0]-gz.x,dy=target[1]-gz.y,d=Math.hypot(dx,dy);
 if(d<0.2){
  gz.wi++;
  if(gz.wi>=GZ_WAY.length){
   gz.mode="absent";gz.nextIn=150+rnd()*180;
   gzStopAudio();
   return;
  }
  return;
 }
 var speed=gz.act!=="none"?0:(gz.mode==="approach"?1.35:0.62);
 gz.hx=dx/d;gz.hy=dy/d;
 gz.x+=gz.hx*Math.min(speed*dt,d);
 gz.y+=gz.hy*Math.min(speed*dt,d);
 var prevPhase=gz.phase;
 gz.phase+=dt*speed/0.55*Math.PI;
 gz.roll=Math.sin(gz.phase)*0.045;
 if(Math.floor((gz.phase-Math.PI/2)/Math.PI)!==
    Math.floor((prevPhase-Math.PI/2)/Math.PI))
  gzFootPlant();
 gzSmash();
 if(!gz.roared)gzRoarOnce();
 if(gz.mode==="approach"){
  if(gz.x>=20.5)gz.mode="walk";
 }else if(gz.mode==="walk"&&gz.x>=56){
  gzTheme(false);gz.themeIn=-1;gz.mode="leave";
  gz.act="none";gz.charge=0;gz.compress=0;
  gzRoarOnce(true); /* one last roar before he goes */
 }
 if(gz.themeIn>0){gz.themeIn-=dt;
  if(gz.themeIn<=0){gz.themeIn=-1;gzTheme(true);}}
 else if(gz.roared&&gz.mode!=="leave"&&gz.x<56){
  /* Theme must actually sound until he leaves: retry a
     rejected play(), and resume after close/reopen. */
  if(!gz.themeOn)gzTheme(true);
  else if(gzAudio.theme&&gzAudio.theme.paused){
   gz.themeRetry-=dt;
   if(gz.themeRetry<=0){gz.themeRetry=1;gzThemeStart();}
  }
 }
}
/* ---------- 3D body: shaded boxes in map space ---------- */
function gzDrawBody(){
 var base=proj(gz.x,gz.y,elevAt(gz.x,gz.y));
 var hd=[gz.hx,gz.hy],sd=[-gz.hy,gz.hx];
 var pf=proj(gz.x+hd[0],gz.y+hd[1],elevAt(gz.x,gz.y)),
     ps=proj(gz.x+sd[0],gz.y+sd[1],elevAt(gz.x,gz.y));
 var fwdS=[pf[0]-base[0],pf[1]-base[1]],
     sideS=[ps[0]-base[0],ps[1]-base[1]],
     upS=[0,-TW()*0.98];
 var bob=Math.abs(Math.sin(gz.phase))*0.045-(gz.compress||0)*0.07;
 var viewer=viewMode==="top"?[0.35,0.94]:[0.707,0.707];
 function P(p){
  var yy=p[1]+p[2]*gz.roll;
  return [base[0]+fwdS[0]*p[0]+sideS[0]*yy+upS[0]*(p[2]+bob),
          base[1]+fwdS[1]*p[0]+sideS[1]*yy+upS[1]*(p[2]+bob)];
 }
 function depth(p){
  var wx=hd[0]*p[0]+sd[0]*p[1],wy=hd[1]*p[0]+sd[1]*p[1];
  return wx*viewer[0]+wy*viewer[1]+p[2]*0.12;
 }
 var faces=[];
 function addFace(pts,color){
  var a=pts[0],b=pts[1],c=pts[2];
  var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],
      vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  var nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  var nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
  /* light from upper-left-front; limited palette shading */
  var li=0.72+0.62*Math.max(0,nx*0.45+ny*-0.35+nz*0.82);
  var dsum=0;pts.forEach(function(p){dsum+=depth(p);});
  faces.push({pts:pts.map(P),d:dsum/pts.length,
   fill:shade(color,Math.min(1.25,li))});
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
 function fin(x,z,s,yOff,color,ext){
  /* v5.64: ext 0..1 pushes the whole plate out of his back
     (up and taller), the Minus One pop-out, not just a glow. */
  ext=ext||0;z=z+s*0.42*ext;s=s*(1+0.62*ext);
  /* 1954 dorsal fin: irregular maple-leaf plate leaning back,
     not a neat triangle; side rows splay outward. */
  var t=0.04,splay=yOff*0.55;
  var shape=[[x-s*0.62,z],[x-s*0.52,z+s*0.38],[x-s*0.34,z+s*0.30],
             [x-s*0.30,z+s*0.72],[x-s*0.12,z+s*0.52],[x+s*0.02,z+s*1.02],
             [x+s*0.16,z+s*0.55],[x+s*0.34,z+s*0.78],[x+s*0.42,z+s*0.34],
             [x+s*0.62,z]];
  [-t,t].forEach(function(yy){
   addFace(shape.map(function(p){
    var h=(p[1]-z)/s;
    return [p[0]-s*0.16*h,yOff+yy+splay*h,p[1]];}),color);
  });
 }
 var BODY="#62665a",DARK="#40443c",BELLY="#b3ab90",FIN="#e2dcc4";
 var ph=gz.phase;
 /* tail: thick, dragging, swaying behind */
 var tailPts=[[ -0.45,0,0.98]];
 for(var i=1;i<=6;i++){
  tailPts.push([-0.45-i*0.40,
   Math.sin(ph*0.9-i*0.75)*0.055*i+gz.tailSweep*(i/6)*(i/6)*1.15,
   Math.max(0.14,0.98-i*0.145)+Math.abs(gz.tailSweep)*(i/6)*0.22]);
 }
 for(i=0;i<6;i++)
  seg(tailPts[i],tailPts[i+1],0.54*(1-i/11),0.54*(1-(i+1)/11),BODY);
 /* legs: thigh, shin, planted foot with toes */
 [1,-1].forEach(function(side){
  var lp=ph+(side>0?0:Math.PI);
  var fx=0.44*Math.sin(lp),
      lift=0.17*Math.max(0,Math.cos(lp));
  var hip=[-0.16,0.30*side,0.94],
      knee=[(hip[0]+fx)/2+0.24,0.37*side,0.54+lift*0.45],
      ankle=[fx-0.06,0.35*side,0.16+lift];
  seg(hip,knee,0.46,0.30,BODY);
  seg(knee,ankle,0.29,0.18,DARK);
  box(fx+0.09,0.35*side,0.075+lift,0.52,0.36,0.17,DARK,
   {taperFront:0.8});
  [-0.10,0,0.10].forEach(function(to){
   box(fx+0.38,0.35*side+to,0.05+lift,0.16,0.085,0.09,BELLY,
    {taperFront:0.45});
  });
 });
 /* pelvis + chest, upright and heavy */
 box(-0.16,0,1.02,1.02,1.02,0.92,BODY,{taperTop:0.84,shiftTopX:0.08});
 box(0.28,0,1.28,0.94,1.08,1.06,BODY,{taperTop:0.76,shiftTopX:0.14});
 /* segmented belly plates down the front (1954 suit) */
 [0.78,1.02,1.26,1.50].forEach(function(bz,bi){
  box(0.60-bi*0.015,0,bz,0.36,0.62-bi*0.03,0.20,BELLY,{taperTop:0.92});
 });
 /* short arms with claws */
 [1,-1].forEach(function(side){
  var sw=Math.sin(ph+(side>0?Math.PI:0))*0.07;
  var sh=[0.52,0.43*side,1.48],el=[0.60+sw,0.52*side,1.14],
      ha=[0.80+sw,0.49*side,0.94];
  seg(sh,el,0.14,0.11,BODY);
  seg(el,ha,0.10,0.075,DARK);
  [-0.06,0,0.06].forEach(function(co){
   seg([ha[0],ha[1]+co,ha[2]-0.03],
       [ha[0]+0.17,ha[1]+co*1.6,ha[2]-0.16],0.032,0.006,BELLY);
  });
 });
 /* neck + head: brow, snout, open jaw */
 seg([0.52,0,1.52],[0.86,0,1.80],0.40,0.28,BODY);
 /* v5.58 face rebuild (Shoma 07:52): small head on a huge
    body, skull low and long, brow shelf jutting far over
    tiny deep-set eyes, blunt squared snout, jaw dropped. */
 box(1.02,0,1.88,0.52,0.42,0.40,BODY,{taperFront:0.82});
 box(0.88,0,2.02,0.40,0.40,0.22,BODY,{taperFront:0.9});
 /* brow shelf: two heavy ridges angled down toward nose */
 box(1.16,0.13,2.04,0.46,0.24,0.16,DARK,{taperFront:0.7});
 box(1.16,-0.13,2.04,0.46,0.24,0.16,DARK,{taperFront:0.7});
 box(1.30,0,1.99,0.30,0.34,0.13,DARK,{taperFront:0.66});
 /* blunt squared snout, wider than tall */
 box(1.36,0,1.84,0.34,0.38,0.26,BODY,{taperFront:0.86});
 box(1.50,0,1.80,0.14,0.32,0.20,DARK,{taperFront:0.9});
 [1,-1].forEach(function(side){
  seg([1.50,0.10*side,1.93],[1.56,0.11*side,1.96],0.04,0.026,DARK);
  /* small ears behind the jaw -- a 1954-only trait */
  seg([0.82,0.21*side,1.94],[0.74,0.30*side,2.01],0.05,0.018,DARK);
 });
 var jawDrop=(gz.act==="beam"&&gz.actPhase>4.9)?0.34:0.13;
 seg([1.00,0,1.72],[1.48,0,1.72-jawDrop],0.16,0.10,DARK);
 box(1.34,0,1.70-jawDrop*0.8,0.34,0.30,0.12,DARK,{taperFront:0.8});
 /* dorsal fins: three rows, biggest mid-back (1954) */
 var finLine=[[0.62,1.80,0.40],[0.28,1.84,0.56],[-0.08,1.60,0.62],
   [-0.44,1.34,0.56],[-0.84,1.14,0.47],[-1.24,0.96,0.39],
   [-1.64,0.78,0.31],[-2.04,0.60,0.23],[-2.42,0.44,0.16]];
 finLine.forEach(function(f,fi){
  /* v5.64 (Shoma 08:50): fins pop OUT one by one from the
     tail, glowing blue as each extends; when all are out
     they all snap back at once and the glow compresses
     toward his throat. fi 0 is nearest the head. */
  var ext=0,lit=0;
  if(gz.act==="beam"){
   var order=finLine.length-1-fi; /* 0 = tail tip */
   var start=order*0.46;          /* each fin 0.46s apart */
   var k=(gz.actPhase-start)/0.42;
   if(k>0){
    k=Math.min(1,k);
    /* back-out overshoot: it springs out, then settles */
    var c=1.9,u=k-1;
    ext=Math.max(0,Math.min(1.18,1+(c+1)*u*u*u+c*u*u));
    lit=Math.min(1,k*1.6);
   }
   if(gz.actPhase>=4.9){
    /* gachan: all fins slam back together in 0.18s */
    var back=Math.min(1,(gz.actPhase-4.9)/0.18);
    ext*=1-back*back;
    lit*=1-back*0.85;
   }
  }
  var fc=lit>0.03?("rgb("+Math.round(226-176*lit)+","+
    Math.round(220-52*lit)+","+Math.round(196+59*lit)+")"):FIN;
  fin(f[0],f[1],f[2],0,fc,ext);
  fin(f[0]-0.12,f[1]-0.08,f[2]*0.66,0.20,fc,ext);
  fin(f[0]-0.12,f[1]-0.08,f[2]*0.66,-0.20,fc,ext);
 });
 faces.sort(function(a,b){return a.d-b.d;});
 /* shadow first */
 ctx.save();
 ctx.fillStyle="rgba(0,0,0,.30)";
 ctx.beginPath();
 var shA=Math.atan2(fwdS[1],fwdS[0]);
 ctx.ellipse(base[0]-fwdS[0]*0.4,base[1]-fwdS[1]*0.4+TW()*0.06,
  TW()*1.15,TW()*0.30,shA,0,7);
 ctx.fill();
 ctx.lineJoin="round";
 faces.forEach(function(f){
  poly(f.pts,f.fill,"rgba(12,20,15,.55)");
 });
 /* eye + teeth on the viewer side */
 var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
 var ep=P([1.20,0.22*eyeSide,1.92]);
 ctx.fillStyle="rgba(10,12,10,.85)";ctx.beginPath();
 ctx.ellipse(ep[0],ep[1],Math.max(2,TW()*0.055),Math.max(1.4,TW()*0.038),0,0,7);ctx.fill();
 ctx.fillStyle=(gz.compress>0.3||gz.charge>0.9)?"#bfe8ff":"#e8d84a";ctx.beginPath();
 ctx.arc(ep[0],ep[1],Math.max(1.1,TW()*0.026),0,7);ctx.fill();
 ctx.fillStyle="#14181a";ctx.beginPath();
 ctx.arc(ep[0]+TW()*0.008,ep[1],Math.max(0.6,TW()*0.012),0,7);ctx.fill();
 ctx.fillStyle="#f0f0e6";
 for(i=0;i<6;i++){
  var tx=1.22+i*0.06,tl=(i===0||i===5)?0.20:0.11;
  var t1=P([tx,0.17*eyeSide,1.74]),t2=P([tx+0.04,0.17*eyeSide,1.74]),
      t3=P([tx+0.02,0.17*eyeSide,1.74-tl]);
  poly([t1,t2,t3],"#f0f0e6");
 }
 ctx.restore();
}
function gzDrawPrints(){
 gzPrints.forEach(function(p){
  var s=proj(p.x,p.y,elevAt(p.x,p.y));
  var a=0.34*(1-p.life/26);
  ctx.save();ctx.translate(s[0],s[1]);
  var q=proj(p.x+Math.cos(p.ang),p.y+Math.sin(p.ang),elevAt(p.x,p.y));
  ctx.rotate(Math.atan2(q[1]-s[1],q[0]-s[0]));
  ctx.fillStyle="rgba(30,26,18,"+a.toFixed(3)+")";
  ctx.beginPath();ctx.ellipse(0,0,TW()*0.20,TW()*0.13,0,0,7);ctx.fill();
  [-0.10,0,0.10].forEach(function(to){
   ctx.beginPath();
   ctx.ellipse(TW()*0.22,to*TW(),TW()*0.07,TW()*0.045,0,0,7);ctx.fill();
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
  ctx.fillStyle="rgba(196,184,158,"+a.toFixed(3)+")";
  ctx.beginPath();ctx.arc(s[0],s[1],p.r*TW(),0,7);ctx.fill();
  ctx.fillStyle="rgba(160,148,124,"+(a*0.7).toFixed(3)+")";
  ctx.beginPath();
  ctx.arc(s[0]+p.r*TW()*0.4,s[1]+p.r*TW()*0.25,p.r*TW()*0.62,0,7);
  ctx.fill();
 });
}
function drawGodzilla(dt){
 gzUpdate(dt);
 gzDrawPrints();
 if(gz.mode==="absent"){gzDrawFire();gzDrawDebris();return;}
 gzDrawBody();
 gzDrawBeam();
 gzDrawFire();
 gzDrawDebris();
 if(cam.zoom>0.32&&gz.mode!=="approach")
  drawLabel(gz.x,gz.y,elevAt(gz.x,gz.y)+150,"ゴジラ");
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
  var gs=Math.max(0.35,Math.min(3.2,cam.zoom/0.62));
  grainPat.setTransform(new DOMMatrix()
   .translate(cam.ox%128,cam.oy%128).scale(gs,gs));
 }
 ctx.save();ctx.fillStyle=grainPat;ctx.fillRect(0,0,w,h);ctx.restore();
}
function drawCity(dt){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.fillStyle="#5d8a4a";ctx.fillRect(0,0,w,h);
 ctx.save();
 if(gz.shake>0.01){
  var sh=gz.shake*Math.min(9,TW()*0.14);
  ctx.translate((Math.random()-0.5)*2*sh,(Math.random()-0.5)*1.4*sh);
 }
 // (v5.30: no flat slab -- terrain relief carries the ground)
 var order=[];
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)order.push([x+y,x,y]);
 order.sort(function(a,b){return a[0]-b[0];});
 order.forEach(function(o){drawTile(o[1],o[2]);});
 order.forEach(function(o){
  var a=tile(o[1],o[2]);
  if(a.b)drawBuilding(o[1],o[2],a);
  else if(a.tree&&a.t==="grass")drawTree(o[1],o[2],a.tree,0.85);
 });
 drawStationFront();
 drawCars(dt);drawTrain(dt);drawGodzilla(dt);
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
 var scale=0.62; // chunky pixels, era screen
 canvas.width=Math.max(160,Math.round(r.width*scale));
 canvas.height=Math.max(160,Math.round(r.height*scale));
 ctx.setTransform(canvas.width/r.width,0,0,canvas.height/r.height,0,0);
 viewW=r.width;viewH=r.height;
 labelCanvas.width=Math.max(160,Math.round(r.width));
 labelCanvas.height=Math.max(160,Math.round(r.height));
 lctx.setTransform(labelCanvas.width/r.width,0,0,labelCanvas.height/r.height,0,0);
}
function frame(now){
 if(!root.classList.contains("open"))return;
 var dt=Math.min(0.05,(now-lastT)/1000||0.016);lastT=now;
 tiles.forEach(function(a){if(a.b&&a.b.grow<1)a.b.grow=Math.min(1,a.b.grow+dt*0.55);});
 if(speed>0&&!interior){
  tickAcc+=dt*(speed===2?2.6:1);
  if(tickAcc>1.25){tickAcc=0;tickMonth();}
 }
 pendingLabels=[];
 if(interior){drawInterior();drawLabels();}else{drawCity(dt);drawLabels();}
 raf=requestAnimationFrame(frame);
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
 root.classList.add("open");document.body.style.overflow="hidden";
 var gb=document.getElementById("globalverbadge");if(gb)gb.style.display="none"; /* v5.28 (Shoma): no version badge at SimCity bottom-right */
 resize();if(!cam.ox&&!cam.oy)centerCam();gzEnsureCtx();gzLoadAudio();
 msg=msg||"取手駅東口の街。建物をタップすると中が見える";
 syncTools();updateStatus();lastT=performance.now();
 cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
};
function closeSimCity(){
 root.classList.remove("open");document.body.style.overflow="";
 var gb=document.getElementById("globalverbadge");if(gb)gb.style.display="";
 cancelAnimationFrame(raf);gzStopAudio();save();
}
document.getElementById("scClose").addEventListener("click",closeSimCity);
document.getElementById("scBack").addEventListener("click",function(){
 interior=null;root.classList.remove("interior");
 msg="街に戻った";updateStatus();});
window.addEventListener("resize",function(){
 if(root.classList.contains("open"))resize();});
var pointers={},downInfo=null,pinchD=0;
canvas.addEventListener("pointerdown",function(e){
 canvas.setPointerCapture(e.pointerId);
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 if(Object.keys(pointers).length===2){
  var p=Object.values(pointers);
  pinchD=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);downInfo=null;
 }else downInfo={x:e.clientX,y:e.clientY,t:performance.now(),moved:false};
});
canvas.addEventListener("pointermove",function(e){
 var prev=pointers[e.pointerId];if(!prev)return;
 var dx=e.clientX-prev.x,dy=e.clientY-prev.y;
 pointers[e.pointerId]={x:e.clientX,y:e.clientY};
 if(interior)return;
 if(Object.keys(pointers).length===2){
  var p=Object.values(pointers);
  var d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
  if(pinchD>0){
   var r=canvas.getBoundingClientRect();
   var cx=(p[0].x+p[1].x)/2-r.left,cy=(p[0].y+p[1].y)/2-r.top;
   var nz=Math.max(0.22,Math.min(1.9,cam.zoom*d/pinchD));
   cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
   cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
   cam.zoom=nz;
  }
  pinchD=d;return;
 }
 if(downInfo&&Math.hypot(e.clientX-downInfo.x,e.clientY-downInfo.y)>9)
  downInfo.moved=true;
 if(downInfo&&downInfo.moved){cam.ox+=dx;cam.oy+=dy;}
});
function pointerUp(e){
 var wasDown=downInfo;
 delete pointers[e.pointerId];
 if(interior){downInfo=null;return;}
 if(wasDown&&!wasDown.moved&&performance.now()-wasDown.t<600){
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
 downInfo=null;
}
canvas.addEventListener("pointerup",pointerUp);
canvas.addEventListener("pointercancel",function(e){
 delete pointers[e.pointerId];downInfo=null;});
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
 summonGodzilla:function(){gzEnsureCtx();gzLoadAudio();
  if(gz.mode==="absent")gz.nextIn=Math.min(gz.nextIn,0.1);},
 getState:function(){var c=counts();return {funds:funds,year:year,month:month,
  pop:c.pop,jobs:c.jobs,buildings:c.buildings,demand:demand,tool:tool,
  interior:interior?interior.b.name:null,godzilla:{x:+gz.x.toFixed(2),y:+gz.y.toFixed(2),mode:gz.mode,nextIn:Math.round(gz.nextIn)}};},
 applyAt:function(x,y,t){if(t)tool=t;applyTool(x,y);return window.HVSimCity.getState();},
 tick:function(){tickMonth();return window.HVSimCity.getState();}};
syncTools();updateStatus();
})();
