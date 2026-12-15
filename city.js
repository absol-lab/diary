/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). SimCity (取手駅東口). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
(function(){
  var st=document.createElement('style');
  st.textContent="#navCity{position:relative;display:inline-flex;align-items:center;justify-content:center;width:33px;height:30px;padding:0;flex:none;background:var(--win-face);color:var(--win-ink);border-radius:0;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);box-shadow:inset 2px 2px 0 var(--win-hi),inset -2px -2px 0 var(--win-shadow);-webkit-touch-callout:none;user-select:none}\n#navCity:active{border-color:var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);box-shadow:inset 2px 2px 0 var(--win-shadow)}\n#simCity{position:fixed;inset:0;width:100dvw;height:100dvh;z-index:120;display:none;flex-direction:column;overflow:hidden;box-sizing:border-box;background:var(--win-teal,#008080);font-family:var(--win-font,\"DotGothic16\",sans-serif);color:#111}\n#simCity.open{display:flex}\n#simCity .sc-titlebar{display:flex;align-items:center;gap:6px;background:var(--win-navy,#000080);color:#fff;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;font-size:16px;line-height:1.2}\n#simCity .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden}\n#simCity .sc-close{flex:none;width:30px;height:26px;font-size:16px;line-height:1;background:var(--win-face,#c0c0c0);color:#111;border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-status{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;background:var(--win-face,#c0c0c0);padding:3px 8px;font-size:15px;border-bottom:2px solid var(--win-shadow,#808080)}\n#simCity .sc-status b{font-weight:400;color:var(--win-navy,#000080)}\n#simCity .sc-rci{display:inline-flex;align-items:flex-end;gap:2px;height:18px;vertical-align:-3px}\n#simCity .sc-rci i{display:block;width:7px;border:1px solid #333}\n#simCity .sc-titlebar,#simCity #scMenuBar,#simCity .sc-status,#simCity .sc-msg{flex:none}\n#simCity .sc-main{flex:1 1 auto;display:flex;min-height:0}\n#simCity .sc-tools{flex:none;width:58px;display:flex;flex-direction:column;gap:2px;padding:3px 2px;background:var(--win-face,#c0c0c0);border-right:2px solid var(--win-shadow,#808080);overflow-y:auto}\n#simCity .sc-tool{flex:none;min-height:44px;padding:2px 1px;font-family:inherit;font-size:13px;line-height:1.15;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-tool .chip{display:block;height:9px;margin:0 5px 2px;border:1px solid #333}\n#simCity .sc-tool.on{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080);background:#c0c0c0}\n#simCity .sc-stage{flex:1 1 auto;position:relative;min-width:0;min-height:0;background:#5d8a4a}\n#simCity canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated}\n#simCity #scLabels{z-index:2;pointer-events:none;image-rendering:auto}\n#simCity .sc-msg{background:var(--win-face,#c0c0c0);border-top:2px solid var(--win-shadow,#808080);padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));font-size:15px;line-height:1.35;min-height:30px}\n#simCity .sc-back{position:absolute;left:8px;top:8px;z-index:3;display:none;padding:6px 14px;font-family:inherit;font-size:16px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity.interior .sc-back{display:block}\n#simCity.interior .sc-tools{display:none}\n#simCity .sc-rotbtn{position:absolute;top:8px;z-index:3;display:none;width:48px;height:40px;font-family:inherit;font-size:19px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-rotbtn:active{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080)}\n#simCity #scRotL{right:62px}#simCity #scRotR{right:8px}\n#simCity.interior .sc-rotbtn{display:block}\n@media (orientation:landscape) and (max-height:540px){\n#simCity .sc-titlebar{padding:2px calc(6px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:14px;line-height:1.15}\n#simCity .sc-close{width:28px;height:22px;font-size:14px}\n#simCity #scMenuBar{display:flex;align-items:stretch}\n#simCity .sc-menubar{flex:none;height:22px}\n#simCity .sc-infostrip{flex:1 1 auto;min-width:0;height:22px;border-bottom:1px solid #808080}\n#simCity .sc-status{flex-wrap:nowrap;white-space:nowrap;overflow:hidden;gap:2px 8px;padding:2px calc(8px + env(safe-area-inset-right,0px)) 2px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25}\n#simCity .sc-tools{width:calc(54px + env(safe-area-inset-left,0px));padding:2px 2px 2px calc(2px + env(safe-area-inset-left,0px))}\n#simCity .sc-tool{min-height:38px;font-size:12px}\n#simCity .sc-msg{min-height:0;padding:2px calc(8px + env(safe-area-inset-right,0px)) 8px calc(8px + env(safe-area-inset-left,0px));font-size:13px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n}\n";
  document.head.appendChild(st);
  var wrap=document.createElement('div');
  wrap.innerHTML="<div id=\"simCity\" role=\"dialog\" aria-label=\"SimCity 取手駅東口\">\n  <div class=\"sc-titlebar\"><span class=\"sc-title\">取手駅東口 - SimCity v"+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+"</span><button type=\"button\" class=\"sc-close\" id=\"scClose\" aria-label=\"閉じる\">×</button></div>\n  <div class=\"sc-status\" id=\"scStatus\"></div>\n  <div class=\"sc-main\">\n    <div class=\"sc-tools\" id=\"scTools\"></div>\n    <div class=\"sc-stage\" id=\"scStage\">\n      <canvas id=\"scCanvas\" aria-label=\"取手駅東口の街。ドラッグで移動、建物をタップで中へ。中ではドラッグで部屋を回転\"></canvas>\n      <canvas id=\"scLabels\" aria-hidden=\"true\"></canvas>\n      <button type=\"button\" class=\"sc-back\" id=\"scBack\">‹ 街へ戻る</button><button type=\"button\" class=\"sc-rotbtn\" id=\"scRotL\" aria-label=\"部屋を左へ回転\">↺</button><button type=\"button\" class=\"sc-rotbtn\" id=\"scRotR\" aria-label=\"部屋を右へ回転\">↻</button>\n    </div>\n  </div>\n  <div class=\"sc-msg\" id=\"scMsg\"></div>\n</div>\n";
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
 try{localStorage.setItem(KEY,JSON.stringify({funds:funds,year:year,month:month,denseV:denseVersion,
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
 if(denseVersion>=614)return 0;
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
     (x>=45&&y>=12&&y<20&&h3>0.96))kind="I";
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
 denseVersion=614;save();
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
 if(window.confirm("取手駅東口の街を最初の姿に戻す？")){baseMap();densifyHouses();
  resetDestruction();interior=null;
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
 if(a.b){interior={x:x,y:y,b:a.b};interiorPerson=null;root.classList.add("interior");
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
var shadeCache={},shadeCacheN=0;
function shade(hex,f){
 /* v6.14: ~1,400 buildings + 2,576 tiles ask for the
    same few shaded colours every frame */
 var key=hex+"|"+Math.round(f*50);
 var hit=shadeCache[key];if(hit)return hit;
 var r,g,b;
 if(hex.charAt(0)==="#"){var n=parseInt(hex.slice(1),16);
  r=(n>>16)&255;g=(n>>8)&255;b=n&255;}
 else{var m=hex.match(/\d+/g);r=+m[0];g=+m[1];b=+m[2];}
 r=Math.min(255,Math.round(r*f));g=Math.min(255,Math.round(g*f));b=Math.min(255,Math.round(b*f));
 var out="rgb("+r+","+g+","+b+")";
 if(shadeCacheN>4000){shadeCache={};shadeCacheN=0;}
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
  }
  if(simple&&bestI>=0){ /* far view: front face + roof only */
   var bj=(bestI+1)%4;
   poly([top[bestI],top[bj],bot[bj],bot[bestI]],
    shade(colors[1],0.68+0.42*bestDot));
  }
  poly(top,colors[2]);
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
   [shade(pal[0],1),shade(pal[1],1),shade(pal[2],1)],bz,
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
 kaijuBodyBump(gz,1.9);
 vehicleCrush(gz.x,gz.y,1.25,"godzilla");
 gzCrushAt(gz.x,gz.y,1.35);
 var cx=Math.round(gz.x),cy=Math.round(gz.y);
 for(var y=cy-2;y<=cy+2;y++)for(var x=cx-2;x<=cx+2;x++){
  var a=tile(x,y);if(!a||!a.b)continue;
  var key=x+","+y;if(gzHit[key])continue;
  var d=Math.hypot(x+0.5-gz.x,y+0.5-gz.y);
  if(d>1.18)continue;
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
 cloudBlast(x,y,radius,power,big); /* v6.19: shockwave reaches the sky too */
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
  var px=(xx+0.5-x)||0.3,py=(yy+0.5-y)||0.2;
  var delay=big?Math.max(0,d-1.8)*0.09:0;
  gzAddHit(xx,yy,a,px,py,{crush:core,source:"blast",
   delay:delay,power:core?1:Math.max(0.15,1-d/radius)});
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
  gzFire.push({kind:"flash",x:x,y:y,z:baseZ,seed:rnd(),
   life:0,max:1.15,scale:blastScale}); /* v6.29 fiercer */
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
function gzBeamWake(ph,dt){
 if(ph<GZ_BEAM.fire||ph>GZ_BEAM.end)return;
 var grow=Math.min(1,(ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire));
 var reach=Math.pow(grow,0.85);
 /* v6.22: the shaft may leave at an angle to the body,
    so the corridor starts under the actual mouth, not
    a fixed step in front of the chest. */
 var _mp=gzHeadPoint([1.34,0,1.66-0.31*gzJawDrop()]);
 var _mf=_mp[0]*1.10-gzLeanShift(gzHeadPose().lean,_mp[2]);
 var sx=gz.x+gz.hx*_mf-gz.hy*_mp[1]*0.92,
     sy=gz.y+gz.hy*_mf+gz.hx*_mp[1]*0.92;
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
var GZ_HEAD_SCALE=1; /* v6.38: head verts are body-local */
/* v5.96 (Shoma 14:47): the head grew out of the front/side
   of the chest -- its pivot sat forward of the chest top
   (x 0.84) and below it (z 1.72 vs chest top ~1.81), so
   the skull emerged horizontally instead of sitting on
   the body. The pivot now sits back over the chest top
   and above it (x 0.50, z 1.88): skull back x~0.44,
   snout x~0.98, crown z~2.15, centred on y=0. The beam
   origin passes through this same transform, so the
   mouth, glow and shaft move with the head. */
var GZ_HEAD_SRC_PIVOT=[0.68,0,2.24]; /* v6.38 neck pivot, body-local */
var GZ_HEAD_PIVOT=[0.68,0,2.24];     /* atop the forward-leaning neck */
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
/* v6.18 (Shoma 2026-12-15 19:12): lowpoly's whole
   Godzilla mesh (damplow.indexed-godzilla.v6) replaces
   the procedural box body and the v6.09 head. Head:
   skull 1314v/1076f, jaw 353v/326f, membrane 83v/54f,
   authored before gzHeadPoint with jaw weights and
   head/mouth face tags.
   v6.37 (Shoma 2026-12-15 21:00): face reshaped from the
   Minus One Godzilla reference by irons3th (Sketchfab,
   CC BY 4.0; credit in Settings). Measured head: low
   flat crown sloping to a blunt squared snout, heavy
   brow, small deep amber eye, narrow cheek and jaw.
   Same topology/weights/tags, so jaw, mouth, beam and
   poses are unchanged. v6.36: lowpoly's new
   body-only GLB (Damplow-Godzilla-Body-Only.glb)
   replaces the body; the head, jaw, mouth and eyes
   above stay as they were. Body: 6017 welded vertices
   / 9260 triangular faces in the same body-local units
   and group order (trunk / hind legs / forearms /
   tail / dorsal plate rows), converted from glTF
   (x forward, y up, z side) to body-local (x forward,
   y side, z up). Vertices are flat [x,y,z,...]; each
   face is [vertex indices..., palette index]. The
   rest pose is animated in gzDrawBody by group:
   walking legs and arms, tail sway, dorsal charge
   pop/glow, breath, roar, inhale arch and firing
   hunch. */
var GZ_HEAD_PALETTE=["#552627","#3c3c3e","#2a292b","#515052","#474648","#37373a","#180e12","#492122","#673530","#c8bba1","#211b19","#ca9e4d","#a83f25","#1c1512","#121013"];
var GZ_HEAD_MESH={skull:{v:[0.8507,-0.0914,2.2422,0.8544,-0.0903,2.2444,0.8536,-0.0905,2.2337,0.9018,-0.0546,2.2257,0.9027,-0.0524,2.2249,0.8995,-0.0567,2.2354,0.8995,-0.0567,2.2354,0.9088,-0.0643,2.2237,0.8962,-0.0716,2.2414,0.8925,-0.0664,2.2472,0.8953,-0.0632,2.2436,0.8896,-0.0654,2.2472,0.8913,-0.0775,2.2458,0.8848,-0.08,2.2447,0.9295,-0.047,2.2167,0.9235,-0.0403,2.2184,0.9232,-0.0405,2.2182,0.9047,-0.0437,2.2273,0.9032,-0.0443,2.2249,0.904,-0.0445,2.2249,0.9107,-0.0565,2.2035,0.8746,-0.08,2.2225,0.8469,-0.0897,2.2211,0.8424,-0.0967,2.2298,0.8742,-0.0874,2.2125,0.8375,-0.1006,2.2163,0.8644,-0.0853,2.2058,0.8567,-0.0881,2.1999,0.8841,-0.0655,2.1871,0.8611,-0.0923,2.1993,0.9095,-0.055,2.1909,0.9159,-0.0623,2.1879,0.8542,-0.0937,2.1902,0.8974,-0.0632,2.1785,0.918,-0.0496,2.1792,0.9224,-0.0501,2.1919,0.9222,-0.025,2.1704,0.8765,-0.0389,2.1784,0.8894,-0.0015,2.1573,0.8603,-0.0371,2.1678,0.8795,0.0001,2.1543,0.94,-0.0393,2.1698,0.9335,-0.0067,2.1588,0.9338,0.0115,2.1606,0.8765,0.0389,2.1784,0.8603,0.0371,2.1678,0.8384,0.0847,2.1814,0.9222,0.025,2.1704,0.9649,-0.0258,2.1595,0.9598,-0.0117,2.1578,0.94,0.0393,2.1698,0.9551,0.0003,2.1558,0.9596,0.0129,2.1581,0.9639,0.0064,2.1514,0.9643,-0.0064,2.1513,0.9649,0.0258,2.1595,0.974,0.0086,2.1516,0.9802,0.0211,2.1636,0.9743,-0.0075,2.1513,0.9774,-0.0267,2.1698,0.9892,0,2.1727,0.9845,-0.0052,2.1628,0.9798,-0.0245,2.1786,0.954,-0.0415,2.1737,0.9786,-0.019,2.1848,0.9777,-0.0289,2.1811,0.961,-0.0416,2.1919,0.9813,-0.0061,2.1814,0.9749,-0.0139,2.1835,0.9752,-0.0134,2.184,0.9669,-0.0315,2.1946,0.9665,-0.0227,2.1892,0.9683,-0.0215,2.1895,0.9553,-0.0288,2.1997,0.9553,-0.0288,2.1997,0.9757,0.0276,2.1708,0.9798,0.0245,2.1786,0.9744,0.0145,2.1842,0.9753,0.0133,2.1844,0.9795,0.0174,2.1846,0.9746,0.0067,2.1813,0.9755,0.0065,2.1817,0.9267,-0.0365,2.2387,0.9276,-0.0365,2.2392,0.9167,-0.0376,2.2388,0.9167,-0.0376,2.2388,0.9309,-0.0003,2.2456,0.9365,-0.0366,2.2351,0.9362,-0.0366,2.2352,0.9585,-0.0309,2.2198,0.9505,-0.0001,2.239,0.9716,-0.026,2.2112,0.9718,-0.026,2.2112,0.9831,-0.0001,2.2134,0.9801,-0.0223,2.2071,0.9803,-0.0223,2.2075,0.9869,-0.0153,2.2067,0.9886,-0.0124,2.2053,0.9899,-0.0104,2.2072,0.9905,-0.0066,2.2064,0.9907,-0.0061,2.2062,0.99,-0.0001,2.2065,0.9901,0,2.2063,0.9907,0.0061,2.2062,0.9906,0.0066,2.2065,0.9898,0.0105,2.2074,0.9888,0.0122,2.2061,0.987,0.0151,2.2079,0.9787,0.0234,2.2109,0.9784,0.0232,2.2104,0.9656,0.0279,2.2189,0.9656,0.0279,2.2188,0.9499,0.0338,2.2281,0.9495,0.0338,2.2281,0.9365,0.037,2.2354,0.9365,0.037,2.2354,0.9277,0.0365,2.2392,0.9277,0.0365,2.2392,0.9174,0.0374,2.2393,0.9174,0.0374,2.2393,0.8536,0,2.2411,0.8526,-0.0287,2.2324,0.8016,0.0001,2.1954,0.8494,-0.0288,2.2151,0.9168,-0,2.206,0.9073,0.0451,2.2294,0.9086,0.0456,2.2272,0.9074,0.0454,2.2269,0.9247,0.04,2.2181,0.924,0.0403,2.2181,0.9153,-0.0439,2.2362,0.9158,-0.0429,2.2343,0.8494,0.0288,2.2151,0.8529,0.0294,2.2322,0.9163,0.0438,2.2367,0.9158,0.0447,2.2354,0.9677,0.0005,2.1863,0.9553,0.0288,2.1997,0.9553,0.0288,2.1997,0.9667,0.0226,2.1899,0.9684,0.0214,2.1895,0.8742,0.0874,2.2125,0.8469,0.0897,2.2211,0.8718,0.0791,2.2329,0.9224,0.0501,2.1918,0.9095,0.055,2.1909,0.911,0.0566,2.2037,0.9033,0.0677,2.2359,0.8841,0.0655,2.1871,0.8611,0.0923,2.1993,0.8644,0.0853,2.2058,0.9159,0.0623,2.1879,0.918,0.0496,2.1792,0.9539,0.0415,2.1737,0.8974,0.0632,2.1785,0.8542,0.0937,2.1902,0.8918,0.0772,2.246,0.8848,0.08,2.2447,0.8424,0.0967,2.2298,0.8375,0.1006,2.2163,0.8567,0.0881,2.1999,0.8507,0.0914,2.2422,0.8544,0.0903,2.2444,0.8536,0.0905,2.2337,0.919,0.0608,2.2197,0.8896,0.0654,2.2473,0.8896,0.0654,2.2473,0.8954,0.0626,2.2442,0.8985,0.0615,2.2422,0.9016,0.0573,2.2367,0.9033,0.0563,2.2271,0.9068,0.0508,2.2268,0.9316,0.046,2.2157,0.9777,0.0289,2.1811,0.9598,0.042,2.1924,0.9669,0.0315,2.1946,0.8858,0.0983,2.2623,0.8906,0.0661,2.2509,0.9061,0.0801,2.262,0.9159,0.0531,2.2498,0.9267,0.0469,2.238,0.9653,0.0369,2.2161,0.921,0.0752,2.2544,0.9261,0.0615,2.2466,0.9365,0.0605,2.2417,0.9596,0.0494,2.2328,0.9706,0.0454,2.2173,0.9592,0.0446,2.2749,0.955,0.039,2.2848,0.9457,0.0625,2.2888,0.9598,0.05,2.2658,0.9359,0.0742,2.2643,0.9964,0.0419,2.251,0.9744,0.0527,2.2621,0.9648,0.0544,2.2363,0.9763,0.0555,2.2445,0.9496,0.0524,2.2558,0.9911,0.0473,2.2266,0.9988,0.0451,2.238,1.0022,0.0352,2.2445,1.006,0.0251,2.2547,0.992,0.029,2.2616,0.9993,0.0145,2.2667,0.9809,0.0179,2.2737,1.0142,0.0217,2.2437,1.0049,0.0287,2.2217,1.0121,0.0264,2.2257,1.0195,0.0115,2.2234,1.0091,0.0131,2.2479,0.9949,-0.0129,2.2693,1.018,0.0033,2.2572,1.0174,0.0066,2.2385,1.0145,-0.0088,2.2536,1.0181,-0.0147,2.2208,1.0065,-0.0151,2.2096,0.9996,-0.0146,2.2133,1.0016,-0.0255,2.2122,1.0162,-0.0186,2.2393,1.0091,-0.0131,2.2474,1.0061,-0.025,2.2531,0.9945,-0.0265,2.2591,0.978,-0.0277,2.2712,1.0111,-0.0283,2.233,1.0015,-0.0341,2.2438,0.9764,-0.0184,2.274,0.9879,-0.0462,2.2235,0.9776,-0.0436,2.2213,0.9951,-0.0341,2.2145,0.9991,-0.0421,2.2377,0.9963,-0.0411,2.2518,1.0048,-0.0275,2.2207,0.9575,-0.0298,2.2778,0.9609,-0.0201,2.2841,0.9549,-0.0385,2.283,0.9447,-0.048,2.2917,0.9445,-0.0639,2.2872,0.9156,-0.0793,2.2811,0.929,-0.0459,2.2965,0.9372,-0.0342,2.2978,0.923,-0.0522,2.3032,0.9054,-0.0633,2.3137,0.9099,-0.0721,2.3031,0.9156,-0.0514,2.2495,0.892,-0.0652,2.2504,0.8856,-0.0985,2.2622,0.9296,-0.0468,2.2361,0.9391,-0.0711,2.2649,0.9072,-0.0727,2.2446,0.9234,-0.0655,2.2478,0.938,-0.0578,2.2394,0.957,-0.0447,2.2299,0.9439,-0.0553,2.2474,0.9588,-0.0505,2.2642,0.9591,-0.0441,2.2725,0.9713,-0.0351,2.2101,0.9702,-0.0455,2.2183,0.9675,-0.0517,2.2351,0.9665,-0.054,2.2569,0.9787,-0.0544,2.2433,0.9776,-0.0475,2.2634,0.9858,-0.0253,2.2054,0.9874,-0.0353,2.208,0.9969,-0.011,2.2066,0.994,-0.0251,2.2102,0.916,0.0784,2.2843,0.8929,0.0915,2.3011,0.9102,0.0721,2.3029,0.8347,0.1115,2.293,0.8662,0.1002,2.2531,0.8227,0.1006,2.2518,0.929,0.0458,2.2965,0.9451,0.0479,2.2925,0.9232,0.0519,2.3033,0.9053,0.0633,2.3138,0.9792,0.0084,2.2812,0.9566,0.0306,2.2782,0.9609,0.0196,2.2847,0.9694,0.0294,2.2764,1.0094,0.0148,2.2089,1.0164,-0.0033,2.2106,1.001,0.0107,2.2133,0.9989,0.0228,2.2115,0.9968,0.011,2.2066,0.9995,0.0298,2.2136,0.9939,0.0227,2.2119,0.9863,0.0365,2.2087,0.9844,0.0266,2.2077,0.9865,0.0458,2.2217,0.9777,0.0445,2.2212,0.8662,-0.1002,2.2531,0.8227,-0.1006,2.2518,0.8347,-0.1115,2.293,0.8929,-0.0915,2.3011,0.9359,-0.0199,2.3575,0.9382,-0.0054,2.3386,0.9284,-0.0183,2.3566,0.9216,-0.0112,2.3596,0.9406,-0.0016,2.3451,0.9249,-0.0019,2.3764,0.9256,0.0103,2.3544,0.8925,-0.0147,2.3836,0.9182,-0.0028,2.3758,0.9069,-0.0008,2.3873,0.8948,0.0131,2.382,0.9088,0.0164,2.3745,0.9171,0.021,2.3784,0.9269,0.0195,2.3566,0.8843,0.0206,2.3885,0.8984,-0.0026,2.399,0.8919,-0.0062,2.3917,0.8857,-0.0023,2.3969,0.8818,0.0152,2.3916,0.9086,-0.0167,2.3744,0.9046,-0.0283,2.3691,0.8957,-0.0302,2.3902,0.8853,-0.0248,2.3881,0.8652,-0.0014,2.4098,0.8713,-0.017,2.3924,0.8818,-0.0194,2.3919,0.8759,-0.0308,2.3946,0.8636,-0.0048,2.4034,0.8673,-0.0302,2.4005,0.8549,-0.0116,2.3969,0.8547,-0.0176,2.3943,0.8595,-0.0225,2.4088,0.8619,-0.0285,2.3938,0.8385,-0.0188,2.3948,0.8224,-0.0113,2.3989,0.8216,-0.024,2.3945,0.8359,-0.0224,2.3958,0.845,-0.0231,2.403,0.8638,-0.0352,2.3925,0.8492,-0.0407,2.3851,0.8579,-0.0538,2.3857,0.8592,-0.0415,2.3891,0.8617,-0.0466,2.3925,0.8475,-0.0268,2.3965,0.8456,-0.0359,2.4007,0.8449,-0.0353,2.3887,0.8632,-0.0536,2.3895,0.8669,-0.0434,2.3845,0.8584,-0.0566,2.3754,0.8606,-0.0744,2.3776,0.8478,-0.0591,2.3936,0.8613,-0.073,2.3706,0.8862,-0.0601,2.3655,0.897,-0.0479,2.3656,0.8911,-0.0471,2.3743,0.8846,-0.0417,2.3806,0.9068,-0.0464,2.3714,0.9167,-0.0361,2.3511,0.9326,-0.033,2.3429,0.9302,-0.0368,2.3517,0.8952,-0.0589,2.3682,0.8688,-0.0811,2.3424,0.842,-0.088,2.3588,0.8172,-0.0852,2.3747,0.9086,-0.0522,2.3513,0.928,-0.0439,2.3417,0.9345,-0.0244,2.3375,0.947,-0.0035,2.3421,0.9503,-0.0006,2.3269,0.9403,-0.0139,2.3373,0.9414,-0.029,2.3295,0.9318,-0.0334,2.3297,0.9406,-0.0342,2.3245,0.9508,-0.0171,2.3373,0.9497,-0.0082,2.3229,0.9404,-0.0196,2.3317,0.9466,-0.0284,2.3334,0.9468,-0.0172,2.3258,0.9532,-0.0214,2.3141,0.9592,-0.0163,2.3027,0.9607,-0.0085,2.293,0.96,-0.0241,2.298,0.964,-0.0025,2.3136,0.9572,-0.0165,2.2949,0.9435,-0.0264,2.2953,0.9383,-0.0398,2.3071,0.9315,-0.0501,2.3152,0.9239,-0.0547,2.3122,0.9666,0,2.29,0.9662,0.0001,2.2902,0.9658,0.0048,2.2968,0.958,0.0151,2.2951,0.9458,0.0249,2.2949,0.938,0.0322,2.2977,0.9453,0.0482,2.3139,0.9529,0.0369,2.3218,0.9486,0.0119,2.3244,0.9601,0.018,2.3004,0.9527,0.0204,2.3142,0.9404,0.0187,2.3319,0.9465,0.026,2.3341,0.9411,0.0276,2.3301,0.9406,0.0337,2.3246,0.9505,0.0142,2.3383,0.9318,0.0334,2.3298,0.9393,0.015,2.3376,0.9279,0.0436,2.342,0.9329,0.0527,2.3382,0.9367,0.0435,2.3112,0.9149,0.0333,2.3048,0.9226,0.0668,2.3311,0.9239,0.054,2.3127,0.9044,0.0588,2.3268,0.9172,0.0359,2.3507,0.9189,0.0266,2.3541,0.9087,0.0524,2.351,0.8924,0.0552,2.3665,0.8975,0.0628,2.3448,0.9005,0.0628,2.3301,0.8759,0.0689,2.3614,0.8983,0.0451,2.3657,0.8919,0.0429,2.373,0.9053,0.044,2.3735,0.8811,0.0346,2.3802,0.8605,0.0672,2.3761,0.8587,0.056,2.3748,0.863,0.0484,2.3899,0.8705,0.0355,2.3839,0.885,0.03,2.378,0.858,0.05,2.3857,0.859,0.0422,2.3926,0.8594,0.0427,2.3942,0.8553,0.04,2.3891,0.884,0.0341,2.383,0.8865,0.0333,2.3812,0.8488,0.041,2.3853,0.8433,0.0351,2.3895,0.8611,0.0314,2.392,0.8726,0.0265,2.3978,0.8614,0.0271,2.396,0.8445,0.0317,2.3995,0.8493,0.0305,2.4023,0.8424,0.0266,2.4008,0.8545,0.0176,2.3942,0.8368,0.0196,2.3953,0.8451,0.019,2.4031,0.8175,0.029,2.3951,0.8138,0.0396,2.3881,0.8301,0.0412,2.3892,0.8176,0.0355,2.4086,0.8218,0.0206,2.3937,0.8251,0.0155,2.4025,0.8225,0.0146,2.3956,0.8385,0.0163,2.3948,0.8438,0.0029,2.4035,0.8554,0.0127,2.3977,0.8716,0.0148,2.3924,0.8577,0.0171,2.4091,0.8645,0.0043,2.4,0.9047,0.028,2.3679,0.8967,0.0249,2.3899,0.891,0.0351,2.3739,0.9397,0.0024,2.3369,0.9377,0.0158,2.3488,0.9355,0.0168,2.3591,0.9299,0.0341,2.3532,0.9342,0.0234,2.3377,0.942,0.0085,2.335,0.9435,-0.0021,2.3456,0.9434,-0.0021,2.3459,0.9477,0.001,2.343,0.9757,-0.0116,2.2819,0.9732,-0.0001,2.2876,0.7717,0.0566,2.3855,0.792,0.044,2.3846,0.7707,0.0507,2.3739,0.7501,0.0457,2.366,0.7678,0.0404,2.387,0.7288,0.0408,2.3907,0.7638,0.0275,2.3868,0.7196,0.0369,2.384,0.749,0.0585,2.3742,0.7506,0.0555,2.3619,0.7395,0.0631,2.3522,0.7203,0.0426,2.3829,0.7364,0.0412,2.3681,0.7338,0.0591,2.3611,0.7103,0.044,2.3709,0.7095,0.0445,2.3536,0.7366,0.0333,2.3721,0.6986,0.0449,2.3673,0.7115,0.0307,2.3553,0.7309,0.0501,2.3534,0.7262,0.0263,2.3666,0.7087,0.0213,2.3546,0.688,0.0267,2.3448,0.7009,0.0235,2.3643,0.7018,0.0246,2.3398,0.6887,0.0106,2.3336,0.686,0.0032,2.344,0.6983,0.0403,2.3303,0.7125,0.058,2.3366,0.7092,0.0575,2.3268,0.7146,0.0636,2.3557,0.7059,0.0653,2.3345,0.714,0.0648,2.3388,0.6972,0.0647,2.3147,0.6983,0.0619,2.3219,0.713,0.064,2.33,0.7315,0.0593,2.3532,0.726,0.08,2.3527,0.7431,0.0717,2.3431,0.7724,0.0634,2.3729,0.7741,0.0731,2.3699,0.7654,0.0775,2.3556,0.7732,0.0873,2.3415,0.7974,0.0987,2.3435,0.7836,0.0544,2.3795,0.7774,0.081,2.3545,0.7751,0.0941,2.3584,0.7934,0.0845,2.3584,0.7983,0.0733,2.3704,0.7708,0.0752,2.3802,0.7812,0.0736,2.3868,0.7966,0.0881,2.3747,0.8369,0.0651,2.3792,0.8389,0.0748,2.3803,0.8226,0.0705,2.3765,0.811,0.0639,2.384,0.812,0.0498,2.3859,0.818,0.081,2.3756,0.8535,0.0865,2.3563,0.8766,0.0797,2.3221,0.8435,0.0556,2.3888,0.8478,0.0531,2.3935,0.8219,0.0644,2.3979,0.837,0.0455,2.3966,0.8353,0.0451,2.3877,0.8138,0.0486,2.3962,0.8103,0.0669,2.3937,0.7992,0.0479,2.3918,0.7937,0.0493,2.3901,0.797,0.0317,2.397,0.8016,0.0343,2.4026,0.7851,0.0227,2.3909,0.806,0.0229,2.39,0.7711,0.0375,2.4015,0.7856,0.0165,2.3921,0.7632,0.0191,2.4014,0.8067,0.0045,2.3981,0.8036,0.0179,2.3931,0.79,0.0092,2.3947,0.7649,0.0149,2.3881,0.7626,0.0229,2.3863,0.7633,0.0065,2.3899,0.7785,0.0064,2.401,0.7785,-0.0009,2.4134,0.7766,0,2.4054,0.7534,-0.0011,2.4081,0.7808,-0.0101,2.3946,0.7851,-0.0228,2.3911,0.8055,-0.0235,2.3913,0.7633,-0.0079,2.39,0.7559,-0.0009,2.3932,0.7648,-0.0169,2.3878,0.7127,-0.0018,2.3909,0.7118,0.0011,2.3878,0.7255,0.0053,2.3768,0.7233,-0.003,2.3766,0.7435,0.0211,2.3889,0.7462,0.0218,2.375,0.7178,0.0239,2.374,0.727,0.0191,2.3662,0.7286,-0.0092,2.3766,0.7006,-0.0004,2.3675,0.7101,0.0055,2.3595,0.7074,-0.0036,2.359,0.727,-0.0196,2.3662,0.7088,-0.0219,2.3546,0.7013,-0.026,2.3641,0.6826,-0.004,2.3418,0.6906,-0.0117,2.3354,0.7004,-0.0212,2.3408,0.688,-0.0303,2.3449,0.71,-0.0289,2.355,0.727,-0.0283,2.3669,0.7178,-0.0275,2.3739,0.6985,-0.0476,2.3673,0.7104,-0.0463,2.371,0.7112,-0.0373,2.3568,0.7109,-0.0473,2.3541,0.7377,-0.0434,2.3646,0.6977,-0.029,2.3359,0.704,-0.045,2.3452,0.7401,-0.0314,2.3734,0.7382,-0.0464,2.3738,0.6983,-0.0438,2.3299,0.7684,-0.0444,2.3774,0.7093,-0.0576,2.3267,0.7059,-0.0653,2.3345,0.7126,-0.058,2.3366,0.7319,-0.0551,2.3526,0.7671,-0.042,2.3878,0.7942,-0.0435,2.3853,0.7732,-0.0401,2.4018,0.7968,-0.0348,2.397,0.7146,-0.0636,2.3557,0.7493,-0.049,2.3648,0.714,-0.0648,2.3388,0.713,-0.064,2.33,0.719,-0.0722,2.3298,0.7399,-0.0642,2.3504,0.7269,-0.0782,2.3246,0.7431,-0.0759,2.3431,0.7259,-0.0831,2.3527,0.7758,-0.0768,2.3693,0.7724,-0.0642,2.3729,0.7234,-0.0914,2.3197,0.7369,-0.083,2.3188,0.7748,-0.0894,2.3395,0.7734,-0.0834,2.3492,0.7678,-0.0783,2.3562,0.722,-0.0861,2.3105,0.7759,-0.097,2.3556,0.7938,-0.086,2.3577,0.7936,-0.0937,2.3739,0.7994,-0.0799,2.3709,0.7972,-0.0988,2.3435,0.7617,-0.0944,2.3186,0.7812,-0.0774,2.3866,0.7709,-0.0805,2.3802,0.7812,-0.0612,2.3804,0.7718,-0.0541,2.3736,0.7846,-0.0498,2.3811,0.7937,-0.0493,2.3901,0.7992,-0.0479,2.3918,0.8119,-0.0499,2.3858,0.7717,-0.0567,2.3855,0.8114,-0.0676,2.3836,0.8222,-0.0699,2.3979,0.8104,-0.0732,2.3937,0.8434,-0.0597,2.3888,0.8228,-0.0723,2.3765,0.837,-0.0663,2.3793,0.8389,-0.0799,2.3794,0.8247,0.0924,2.3278,0.8387,0.0977,2.3204,0.8043,0.1019,2.3122,0.8086,0.1078,2.2975,0.8292,0.0906,2.3493,0.8204,0.0954,2.236,0.7916,0.1092,2.2571,0.7943,0.0991,2.2209,0.8021,0.0984,2.2255,0.8206,0.0961,2.236,0.7889,0.1039,2.2131,0.7783,0.1053,2.2374,0.7797,0.1081,2.2006,0.7797,0.1081,2.2006,0.76,0.1152,2.25,0.7666,0.1123,2.2768,0.7622,0.1347,2.2398,0.7464,0.1146,2.2497,0.7243,0.1125,2.2484,0.7471,0.1295,2.2448,0.7516,0.1155,2.2345,0.7629,0.0947,2.3186,0.7391,0.0946,2.3132,0.721,0.101,2.2719,0.7008,0.0714,2.315,0.7194,0.0716,2.3297,0.7295,0.0767,2.3245,0.7353,0.081,2.3188,0.6909,0.0904,2.2785,0.6894,0.0616,2.3109,0.6893,0.0767,2.3147,0.7235,0.0882,2.3208,0.7207,0.083,2.3118,0.7041,0.089,2.3004,0.685,0.0789,2.2814,0.6845,0.083,2.294,0.6725,0.0925,2.2826,0.6851,0.0654,2.2866,0.6695,0.0707,2.2702,0.6968,0.0757,2.3046,0.6881,0.0697,2.3066,0.6741,0.0601,2.2877,0.6674,0.0525,2.2849,0.6665,0.0582,2.2729,0.6419,0.0689,2.2759,0.6466,0.0652,2.2936,0.6577,0.0381,2.2816,0.6423,0.0485,2.256,0.666,0.0452,2.2879,0.6444,0.0363,2.2722,0.6862,0.0367,2.3153,0.6647,0.0393,2.2992,0.6655,0.06,2.3039,0.682,0.054,2.3186,0.6434,-0,2.3105,0.6203,0,2.2993,0.6369,0.0132,2.2847,0.6539,0.0095,2.3137,0.675,0.0174,2.315,0.6916,0.0253,2.3229,0.6723,0.0186,2.3028,0.6601,0.0229,2.3011,0.6234,-0.002,2.2757,0.6353,0.022,2.2739,0.6655,0.0271,2.3015,0.6263,0,2.2699,0.6355,0.0262,2.2867,0.6358,0.0338,2.2846,0.6353,0.025,2.2636,0.6279,0.0314,2.2706,0.5968,-0.0004,2.2531,0.6361,-0.0226,2.2734,0.6226,0.0428,2.2444,0.5895,0.0048,2.2325,0.6018,-0.0128,2.2451,0.6354,-0.025,2.2636,0.6444,-0.0363,2.2722,0.6418,-0.049,2.2553,0.6678,-0.0575,2.2848,0.6703,-0.0665,2.2741,0.6848,-0.069,2.2863,0.6576,-0.0382,2.2817,0.6663,-0.045,2.2886,0.6465,-0.0615,2.2622,0.6402,-0.0743,2.2742,0.5646,-0.0285,2.1993,0.5787,-0.0263,2.2196,0.5971,-0.0157,2.2302,0.5949,-0.0478,2.2061,0.5949,-0.0478,2.2061,0.6174,-0.0456,2.2233,0.6174,-0.0456,2.2233,0.6223,-0.0424,2.2444,0.6441,-0.07,2.2515,0.684,-0.0826,2.2789,0.6529,-0.0763,2.2625,0.6292,-0.0605,2.2297,0.6292,-0.0605,2.2297,0.6305,-0.0749,2.2145,0.6305,-0.0749,2.2145,0.6896,-0.0931,2.2758,0.6857,-0.0867,2.2676,0.6702,-0.0849,2.2617,0.627,-0.0966,2.1947,0.5993,-0.0922,2.1844,0.6095,-0.0883,2.1973,0.5963,-0.0934,2.1809,0.585,-0.1186,2.1734,0.5803,-0.1114,2.1509,0.5825,-0.1031,2.1536,0.5825,-0.1031,2.1536,0.5647,-0.1191,2.1342,0.6631,-0.1087,2.1979,0.5659,-0.1339,2.1489,0.5774,-0.0905,2.1689,0.575,-0.1415,2.1394,0.6328,-0.1287,2.1615,0.577,-0.1418,2.1189,0.5716,-0.1361,2.129,0.5845,-0.1579,2.1019,0.5781,0.2347,2.0325,0.5843,0.2531,2.0224,0.5511,0.285,2.0023,0.5856,0.2713,2.0116,0.5856,0.2713,2.0116,0.6201,0.2658,2.0183,0.6199,0.2644,2.0159,0.6199,0.2644,2.0159,0.6238,0.2421,2.0305,0.6289,0.2072,2.0433,0.6289,0.2072,2.0433,0.5695,0.2241,2.048,0.5672,0.2071,2.0639,0.5914,0.1945,2.079,0.6492,0.1602,2.1015,0.6632,0.1943,2.0746,0.6632,0.1943,2.0746,0.5737,-0.0135,2.2211,0.6078,0.029,2.2239,0.5787,0.0263,2.2195,0.5737,0.0135,2.2211,0.5646,0.0285,2.1993,0.6174,0.0455,2.2234,0.6174,0.0455,2.2234,0.6292,0.0604,2.2297,0.6292,0.0604,2.2297,0.5968,0.0473,2.2086,0.5968,0.0473,2.2086,0.5719,0.0422,2.1964,0.5825,0.1031,2.1536,0.5825,0.1031,2.1536,0.577,0.0901,2.1698,0.5655,0.0598,2.1751,0.5655,0.0598,2.1751,0.5841,0.0509,2.1881,0.5841,0.0509,2.1881,0.5995,0.0921,2.1846,0.5978,0.0942,2.1864,0.5803,0.1114,2.1509,0.5647,0.1191,2.1342,0.577,0.1418,2.1189,0.5716,0.1361,2.129,0.585,0.1186,2.1734,0.5659,0.1339,2.1489,0.575,0.1415,2.1394,0.5845,0.1579,2.1019,0.5741,0.1659,2.0848,0.6247,0.1659,2.1058,0.7175,-0.0392,2.384,0.7306,-0.0374,2.3778,0.7277,-0.044,2.3906,0.7472,-0.0215,2.3761,0.7645,-0.0286,2.3871,0.7574,-0.042,2.3998,0.7627,-0.0244,2.3863,0.7435,-0.0264,2.3889,0.7631,-0.0252,2.4015,0.8183,-0.0305,2.3956,0.8013,-0.0409,2.4024,0.8137,-0.0408,2.3885,0.8232,-0.0402,2.3911,0.8071,-0.0237,2.4018,0.8034,-0.0178,2.3941,0.8216,-0.0009,2.4135,0.7972,-0.0078,2.3974,0.8139,-0.0018,2.4059,0.8002,-0.0013,2.4108,0.7916,-0.0245,2.4024,0.7916,0.0217,2.4023,0.8402,-0.0041,2.4073,0.8088,0.0218,2.3991,0.8559,-0.0023,2.4103,0.833,-0.043,2.3912,0.8359,-0.0473,2.396,0.8359,-0.0472,2.3959,0.8324,-0.0446,2.388,0.8141,-0.0488,2.3959,0.7513,-0.0566,2.3613,0.7338,-0.0591,2.3611,0.749,-0.0585,2.3742,0.8204,-0.0954,2.236,0.8206,-0.0961,2.236,0.7943,-0.0991,2.2209,0.8021,-0.0984,2.2255,0.7889,-0.1039,2.2131,0.8387,-0.0977,2.3204,0.8086,-0.1078,2.2975,0.7783,-0.1053,2.2374,0.7797,-0.1081,2.2006,0.7797,-0.1081,2.2006,0.7656,-0.103,2.223,0.7573,-0.1105,2.1886,0.7573,-0.1105,2.1886,0.7519,-0.1083,2.205,0.7468,-0.1259,2.197,0.7485,-0.1173,2.221,0.7402,-0.1224,2.2177,0.76,-0.1152,2.25,0.7916,-0.1092,2.2571,0.7596,-0.1086,2.2263,0.7552,-0.1207,2.2075,0.7666,-0.1123,2.2768,0.7622,-0.1347,2.2398,0.7644,-0.1133,2.2349,0.7453,-0.115,2.2491,0.7471,-0.1295,2.2448,0.8043,-0.1018,2.3123,0.8247,-0.0924,2.3278,0.7516,-0.1155,2.2345,0.7399,-0.1259,2.2309,0.7592,-0.1217,2.224,0.7191,-0.1223,2.2061,0.7437,-0.1242,2.2411,0.726,-0.1364,2.2169,0.725,-0.1278,2.215,0.7215,-0.1185,2.2281,0.7088,-0.1246,2.2185,0.697,-0.142,2.196,0.6963,-0.1294,2.1969,0.7012,-0.1074,2.2201,0.6795,-0.1189,2.1976,0.6818,-0.1359,2.1861,0.6987,-0.133,2.1878,0.7094,-0.133,2.1921,0.6906,-0.1349,2.1807,0.7093,-0.1459,2.1822,0.7035,-0.1356,2.1781,0.717,-0.131,2.178,0.7228,-0.1347,2.149,0.7082,-0.1453,2.1295,0.7324,-0.122,2.1643,0.7324,-0.122,2.1643,0.7456,-0.1143,2.1827,0.744,-0.1353,2.1859,0.7318,-0.1198,2.1876,0.7442,-0.1131,2.1749,0.7442,-0.1131,2.1749,0.5574,-0.1864,2.0722,0.5741,-0.1659,2.0848,0.5914,-0.1945,2.079,0.6247,-0.1659,2.1058,0.6634,-0.1349,2.1582,0.6492,-0.1602,2.1015,0.6739,-0.1485,2.1269,0.6859,-0.1592,2.1016,0.5672,-0.2071,2.0639,0.6833,-0.1633,2.0991,0.6632,-0.1943,2.0746,0.6632,-0.1943,2.0746,0.6289,-0.2072,2.0433,0.6289,-0.2072,2.0433,0.5695,-0.2241,2.048,0.5781,-0.2347,2.0325,0.5843,-0.2531,2.0224,0.6201,-0.2658,2.0183,0.6238,-0.2421,2.0305,0.6199,-0.2644,2.0159,0.6199,-0.2644,2.0159,0.5868,-0.2702,2.0113,0.5856,-0.2713,2.0116,0.5511,-0.285,2.0023,0.5748,0.3487,1.9404,0.5919,0.3465,1.9388,0.582,0.3376,1.9544,0.5981,0.362,1.9363,0.5605,0.3099,1.9855,0.5549,0.2986,1.9938,0.5852,0.2951,1.9902,0.5825,0.3167,1.9761,0.5891,0.3437,1.9669,0.619,0.3271,1.9518,0.6005,0.3527,1.9457,0.6057,0.3564,1.9323,0.5634,0.3323,1.9751,0.6192,0.3314,1.9483,0.6293,0.33,1.9213,0.6185,0.3425,1.9307,0.6123,0.3491,1.9431,0.7011,0.2451,1.9468,0.7011,0.2451,1.9468,0.6859,0.2754,1.9415,0.6837,0.2937,1.9275,0.6809,0.2501,1.9791,0.6809,0.2499,1.9788,0.6523,0.3016,1.9447,0.6433,0.275,1.9897,0.6484,0.3264,1.9407,0.644,0.3227,1.9302,0.6138,0.3063,1.9739,0.5856,0.2852,2.0016,0.7993,-0.0809,1.9457,0.8149,-0.0417,1.925,0.81,-0.0899,1.91,0.7932,-0.0598,2.0241,0.7924,-0.0923,2.0514,0.7891,-0.1168,1.9686,0.7907,-0.1273,1.9324,0.7616,0.2079,1.915,0.7355,0.2279,1.9153,0.7907,0.1273,1.9324,0.7634,0.1671,1.959,0.7391,0.1983,1.9575,0.7208,0.2237,1.9521,0.81,0.0899,1.91,0.8149,0.0462,1.925,0.8176,0,1.9116,0.8067,-0.0373,1.9726,0.8048,0.0031,2.0018,0.8067,0.0373,1.9726,0.7923,0.0628,2.0226,0.7984,0.0759,2.0973,0.7924,0.0923,2.0514,0.7815,0.0963,2.1532,0.7667,0.1079,2.0954,0.7891,0.1168,1.9686,0.7648,0.1296,2.0098,0.7993,0.0809,1.9457,0.7454,0.1213,2.1101,0.7408,0.1377,2.0288,0.7315,0.1799,1.997,0.7153,0.1777,2.034,0.7317,0.1565,2.0683,0.7244,0.1246,2.0867,0.7571,0.1072,2.157,0.7026,0.1746,2.0637,0.7162,0.1422,2.1064,0.7319,0.1328,2.129,0.7939,0.0969,2.1782,0.8099,0.0928,2.1958,0.7228,0.1347,2.149,0.7082,0.1453,2.1296,0.7324,0.122,2.1643,0.7324,0.122,2.1643,0.7442,0.1131,2.1749,0.7442,0.1131,2.1749,0.7573,0.1105,2.1886,0.7573,0.1105,2.1886,0.822,0.0819,2.2047,0.8389,0.0822,2.2065,0.8285,0.0729,2.1867,0.8194,0.0833,2.1809,0.8436,0.0895,2.2355,0.8357,0.0892,2.218,0.8448,0.0892,2.2059,0.8295,0.0965,2.1974,0.8389,0.0309,2.1575,0.8385,0,2.1506,0.825,0,2.1338,0.8389,-0.0309,2.1575,0.816,-0.0214,2.1345,0.811,-0.0395,2.1417,0.8138,-0.0671,2.1598,0.8103,-0.0796,2.1488,0.816,0.0214,2.1345,0.8072,-0.0756,2.1208,0.8108,-0.048,2.1118,0.8206,0,2.1034,0.811,0.0395,2.1417,0.8138,0.0671,2.1598,0.8236,-0.0272,2.0974,0.8108,0.048,2.1118,0.8236,0.0272,2.0974,0.8173,0.0053,2.0641,0.8113,-0.027,2.0733,0.7984,-0.0759,2.0973,0.7815,-0.0963,2.1532,0.8103,0.0796,2.1488,0.8072,0.0756,2.1208,0.6839,-0.2947,1.9275,0.6524,-0.3017,1.9448,0.6439,-0.324,1.9313,0.645,-0.3311,1.9443,0.6047,-0.3022,1.9829,0.6429,-0.274,1.9934,0.5853,-0.2849,2.0012,0.6191,-0.3271,1.9518,0.6299,-0.33,1.9213,0.686,-0.2757,1.9416,0.6809,-0.2501,1.9791,0.6809,-0.2499,1.9788,0.7011,-0.2451,1.9468,0.7011,-0.2451,1.9468,0.6536,-0.2564,2.0031,0.6535,-0.2566,2.0034,0.569,-0.3348,1.9577,0.5808,-0.3437,1.946,0.5966,-0.3469,1.9516,0.6194,-0.3314,1.9483,0.5805,-0.3485,1.9302,0.5777,-0.3608,1.932,0.5719,-0.348,1.942,0.5881,-0.3604,1.9415,0.6121,-0.3489,1.9434,0.6191,-0.3425,1.9307,0.5995,-0.355,1.9366,0.5734,-0.3138,1.9772,0.585,-0.295,1.9902,0.5645,-0.342,1.9666,0.5549,-0.2986,1.9938,0.7315,-0.1799,1.997,0.6777,-0.1978,2.0254,0.7319,-0.1328,2.129,0.7162,-0.1422,2.1064,0.7026,-0.1746,2.0637,0.7208,-0.2237,1.9521,0.7391,-0.1983,1.9575,0.7634,-0.1671,1.959,0.7616,-0.2079,1.915,0.7355,-0.2279,1.9153,0.7667,-0.1079,2.0954,0.7648,-0.1296,2.0098,0.7408,-0.1377,2.0288,0.7454,-0.1213,2.1101,0.7939,-0.0969,2.1782,0.7571,-0.1072,2.157,0.7244,-0.1246,2.0867,0.7317,-0.1565,2.0683,0.7153,-0.1777,2.034,0.8194,-0.0833,2.1809,0.8285,-0.0729,2.1867,0.8384,-0.0847,2.1814,0.822,-0.0818,2.2047,0.8099,-0.0928,2.1958,0.8295,-0.0965,2.1974,0.8436,-0.0895,2.2355,0.8357,-0.0892,2.218,0.8389,-0.0822,2.2065,0.8448,-0.0892,2.2059,0.6535,0.2566,2.0034,0.6536,0.2564,2.0031,0.6777,0.1978,2.0254,0.6859,0.1592,2.1016,0.6833,0.1633,2.0991,0.5574,0.1864,2.0722,0.6634,0.1349,2.1582,0.6739,0.1485,2.1269,0.7318,0.1198,2.1876,0.7191,0.1223,2.2061,0.7094,0.133,2.1921,0.717,0.131,2.178,0.7093,0.1459,2.1822,0.7035,0.1356,2.1781,0.6906,0.1349,2.1807,0.7468,0.1259,2.197,0.7456,0.1143,2.1827,0.744,0.1353,2.1859,0.7656,0.103,2.223,0.7519,0.1083,2.205,0.7485,0.1173,2.221,0.7402,0.1224,2.2177,0.7399,0.1259,2.2309,0.7552,0.1207,2.2075,0.726,0.1364,2.2169,0.725,0.1278,2.215,0.7231,0.1191,2.2274,0.7437,0.1242,2.2411,0.7088,0.1246,2.2185,0.7592,0.1217,2.224,0.7596,0.1086,2.2263,0.7644,0.1133,2.2349,0.7016,0.1072,2.2202,0.6887,0.1046,2.2213,0.6852,0.085,2.2693,0.6707,0.0953,2.2368,0.6553,0.0738,2.2603,0.644,0.0666,2.2499,0.6472,0.0592,2.2625,0.6963,0.1294,2.1969,0.697,0.142,2.196,0.6818,0.1359,2.1861,0.6795,0.1189,2.1976,0.6492,0.1124,2.1842,0.626,0.0971,2.1939,0.6305,0.0742,2.2145,0.6305,0.0742,2.2145,0.6987,0.133,2.1878,0.5655,-0.0598,2.1751,0.5774,-0.0676,2.1822,0.5768,-0.0674,2.1823,0.5839,-0.0764,2.1789,0.6001,0.0762,2.2166,0.5841,0.0764,2.1787,0.5975,0.0675,2.2031,0.5753,0.0742,2.2115,0.5819,0.0773,2.2211,0.5768,0.0674,2.1824,0.5779,0.0676,2.1819,0.5871,0.0639,2.191,0.5915,0.0603,2.2077,0.5966,0.0572,2.2093,0.6057,0.0733,2.2312,0.6025,0.0612,2.2272,0.5835,-0.0521,2.1887,0.584,-0.0509,2.1879,0.6315,0.1325,2.1589,0.896,-0.064,2.3436,0.9328,-0.0534,2.3378,0.9534,-0.0365,2.3211,0.918,-0.0676,2.3335,0.9305,-0.0634,2.3235,0.9021,-0.0613,2.3286,0.8767,-0.0799,2.3215,0.7223,-0.1025,2.2701,0.7391,-0.096,2.3128,0.6903,-0.1042,2.2231,0.6718,-0.0957,2.2795,0.7024,-0.0884,2.3054,0.7021,-0.0691,2.3159,0.6931,-0.09,2.314,0.6966,-0.0759,2.305,0.6837,-0.0866,2.291,0.6905,-0.0755,2.3118,0.6954,-0.0663,2.314,0.6966,-0.0672,2.3228,0.6796,-0.056,2.3197,0.6915,-0.0253,2.3229,0.6779,-0.0104,2.3294,0.6859,-0.0365,2.3154,0.6726,-0.0141,2.3192,0.6617,0.0037,2.3189,0.6455,-0.0002,2.318,0.6674,-0.0162,2.306,0.6634,-0.0242,2.3022,0.6368,-0.0132,2.2847,0.6755,-0.0243,2.303,0.6542,-0.0096,2.3147,0.6355,-0.0262,2.2867,0.6279,-0.0314,2.2706,0.6357,-0.0338,2.2845,0.6647,-0.0407,2.2987,0.6726,-0.0598,2.3085,0.6893,-0.0646,2.3096,0.6742,-0.0653,2.2873,0.647,-0.07,2.2934,0.5812,-0.08,2.2189,0.5987,-0.079,2.2158,0.5742,-0.076,2.2083,0.5929,-0.0587,2.2049,0.5877,-0.062,2.2024,0.5952,-0.0688,2.1998,0.5863,-0.064,2.1898,0.6015,-0.0625,2.2261,0.6044,-0.0752,2.231,0.5715,0,2.2227,0.645,-0.1297,2.17,0.6638,-0.0013,2.3487,0.6742,-0.0048,2.3521,0.6834,0.0007,2.3549,0.6658,-0.0023,2.3347,0.6929,0.0885,2.3177,0.7008,0.0849,2.3067,0.9149,-0.0333,2.3048,0.8836,-0.032,2.379,0.9186,-0.027,2.3543,0.9176,-0.0238,2.3771,0.7574,0.0393,2.3997,0.8356,-0.0432,2.4042,0.8367,-0.0325,2.4051,0.8257,-0.02,2.4025,0.8177,-0.0406,2.4092,0.9323,0.0313,2.3436,0.9585,-0.0308,2.2192,0.9059,-0.0486,2.2295,0.9727,-0.0216,2.1904,0.9778,0.0106,2.1927,0.9747,0.0088,2.1841,0.9761,0.0077,2.184,0.9717,0.0149,2.186,0.9728,-0.0263,2.2063,0.9834,0.0006,2.2094,0.9779,0.0195,2.1918,0.9766,0.0307,2.2041,0.9606,-0.0245,2.1916,0.9679,-0.025,2.195,0.9674,-0.025,2.1944,0.9622,-0.022,2.1903,0.9623,-0.0215,2.1905,0.9628,-0.0275,2.1884,0.9677,-0.0247,2.1952,0.9704,-0.0263,2.2,0.9713,-0.0267,2.2006,0.972,-0.0258,2.1982,0.9711,-0.0268,2.1997,0.9715,-0.027,2.1971,0.9664,-0.0228,2.1855,0.9665,-0.024,2.1866,0.9249,0.0467,2.2193,0.9244,0.0451,2.2437,0.927,0.0457,2.2297,0.9239,0.0462,2.22,0.932,0.0502,2.2275,0.926,0.0465,2.244,0.9271,0.0466,2.232,0.9298,0.0536,2.2452,0.9278,0.0501,2.2504,0.9385,0.0468,2.2254,0.9388,0.0479,2.229,0.939,0.0483,2.2287,0.9413,0.0496,2.2299,0.938,0.049,2.225,0.938,0.049,2.225,0.9356,0.0484,2.2223,0.9356,0.048,2.2223,0.9371,0.0498,2.2236,0.9384,0.0465,2.2364,0.936,0.045,2.2353,0.9398,0.0441,2.2362,0.9394,0.0509,2.2363,0.921,0.0516,2.2401,0.9218,0.0479,2.2525,0.9192,0.05,2.2382,0.9238,0.0453,2.2525,0.9244,0.0458,2.2522,0.9188,0.0493,2.2377,0.9179,0.0501,2.238,0.9147,0.0515,2.2523,0.9163,0.0532,2.2484,0.9149,0.0522,2.2452,0.9168,0.053,2.2463,0.9171,0.0563,2.2488,0.914,0.0531,2.2449,0.9136,0.0486,2.2594,0.9157,0.0502,2.2598,0.9205,0.0537,2.2574,0.9051,-0.0473,2.2288,0.9062,-0.0447,2.2301,0.9064,-0.0481,2.2258,0.9037,-0.0449,2.2226,0.9026,-0.0436,2.2232,0.9026,-0.0462,2.2225,0.9016,-0.0474,2.2241,0.9057,-0.047,2.2305,0.9067,-0.0466,2.2339,0.9067,-0.0463,2.2337,0.8993,-0.0472,2.2243,0.9011,-0.0502,2.2238,0.909,-0.0458,2.23,0.9092,-0.0476,2.2286,0.9057,-0.0454,2.2224,0.9097,-0.0451,2.2333,0.9095,-0.0436,2.2318,0.9054,-0.0438,2.2223,0.9087,-0.046,2.2285,0.9069,-0.0443,2.2222,0.9084,-0.0444,2.2256,0.9096,-0.0435,2.2284,0.91,-0.0472,2.225,0.9333,-0.0407,2.2304,0.9203,-0.0379,2.2067,0.9281,-0.0411,2.2246,0.932,-0.0409,2.2311,0.932,-0.0406,2.2312,0.9326,-0.0456,2.2265,0.9197,-0.0445,2.2067,0.9119,-0.0396,2.2111,0.9153,-0.0372,2.2086,0.9228,-0.0387,2.2191,0.9148,-0.0356,2.2098,0.9198,-0.0447,2.2225,0.9217,-0.0439,2.2267,0.9227,-0.0431,2.2262,0.919,-0.0441,2.2231,0.9187,-0.0472,2.2205,0.9159,-0.0449,2.2141,0.9217,-0.0443,2.2232,0.9121,-0.0416,2.2162,0.9152,-0.0409,2.2148,0.9117,-0.0416,2.2163,0.9348,-0.0389,2.2169,0.9228,-0.0354,2.2065,0.9367,-0.0421,2.216,0.9358,-0.0373,2.2127,0.9281,-0.0354,2.2041,0.9278,-0.0407,2.2038,0.9234,-0.0362,2.2066,0.9462,-0.0369,2.2107,0.9352,-0.0308,2.2022,0.9429,-0.0357,2.2119,0.9351,-0.0309,2.2021,0.9436,-0.0352,2.2129,0.9432,-0.0347,2.2138,0.9462,-0.0358,2.2182,0.9386,-0.0381,2.2048,0.9301,-0.0347,2.2015,0.9401,-0.0347,2.1969,0.9397,-0.0359,2.2095,0.9384,-0.0294,2.2003,0.9424,-0.0322,2.1982,0.9477,-0.0308,2.2077,0.9473,-0.0309,2.2017,0.9482,-0.029,2.2085,0.9381,-0.0282,2.2017,0.9502,-0.0303,2.2104,0.9487,-0.028,2.2104,0.9484,-0.0291,2.2074,0.9539,-0.0296,2.1992,0.949,-0.0259,2.1941,0.9481,-0.0271,2.194,0.9556,-0.0292,2.2054,0.9555,-0.0293,2.207,0.9574,-0.0304,2.2071,0.9588,-0.028,2.1983,0.9549,-0.0323,2.2027,0.9457,-0.03,2.1952,0.9503,-0.0317,2.1927,0.9483,-0.0272,2.1931,0.9523,-0.0315,2.191,0.9542,-0.0289,2.1988,0.9578,-0.0296,2.2018,0.9569,-0.0285,2.2063,0.9574,-0.0273,2.2052,0.9558,-0.0263,2.199,0.9504,-0.0229,2.1927,0.9508,-0.0239,2.1918,0.9546,-0.0263,2.1967,0.9575,-0.0269,2.2056,0.9584,-0.0268,2.2015,0.964,-0.0229,2.1931,0.958,-0.0177,2.1873,0.9623,-0.0191,2.1965,0.9634,-0.0195,2.1977,0.9576,-0.0183,2.1873,0.9619,-0.0198,2.1997,0.9601,-0.0208,2.1967,0.9612,-0.0254,2.1881,0.9557,-0.0209,2.1882,0.9716,-0.0202,2.189,0.9706,-0.0236,2.189,0.9739,-0.0221,2.189,0.9747,-0.0222,2.1915,0.9711,-0.0209,2.1886,0.9648,-0.0204,2.188,0.9652,-0.0198,2.1888,0.9771,-0.0156,2.1902,0.9733,-0.0192,2.1817,0.9683,-0.0176,2.185,0.969,-0.0151,2.1851,0.969,-0.0147,2.1854,0.9721,-0.016,2.1871,0.9784,-0.0158,2.1931,0.9779,-0.0141,2.1927,0.9763,-0.0161,2.1899,0.972,-0.013,2.1832,0.9736,-0.0151,2.1862,0.9678,-0.0101,2.1842,0.978,-0.0157,2.1905,0.9741,-0.0156,2.1856,0.972,-0.013,2.1926,0.9711,-0.0122,2.1943,0.971,-0.0115,2.1936,0.9716,-0.0135,2.1912,0.9719,-0.016,2.1868,0.9704,-0.0133,2.189,0.9708,-0.0139,2.1872,0.9684,-0.0117,2.1848,0.9666,-0.0158,2.1842,0.9684,-0.0126,2.1841,0.9717,-0.0125,2.1811,0.9747,-0.01,2.191,0.9764,-0.0078,2.1895,0.9698,-0.0077,2.1805,0.9722,-0.0085,2.1868,0.973,-0.0088,2.1871,0.9678,-0.0091,2.1846,0.9753,-0.0078,2.1941,0.9753,-0.0074,2.1939,0.9747,-0.0064,2.1882,0.9735,-0.0065,2.1823,0.9769,-0.0081,2.18,0.9756,-0.0067,2.1809,0.981,-0.0071,2.1879,0.9809,-0.0077,2.1885,0.9809,-0.0069,2.1921,0.9791,-0.0075,2.1872,0.9785,-0.0072,2.1867,0.9731,-0.0062,2.1827,0.9838,-0.0071,2.1917,0.9812,-0.0065,2.1894,0.9673,0.0021,2.181,0.9717,0.0056,2.178,0.9735,0.0007,2.186,0.9753,0.0022,2.1871,0.9707,0.0019,2.1838,0.9746,0.0021,2.1898,0.9669,0.0025,2.1814,0.9761,0.004,2.1908,0.974,0.0028,2.1906,0.9732,0.0036,2.1853,0.9759,0.0078,2.1815,0.9741,0.0062,2.1817,0.9767,0.0053,2.1836,0.9774,0.0056,2.1862,0.9784,0.0052,2.1856,0.9782,0.0043,2.1859,0.9761,0.0061,2.1869,0.9747,0.007,2.1835,0.9792,0.0046,2.1887,0.9771,0.0044,2.1895,0.979,0.0052,2.1898,0.9765,0.0076,2.1849,0.9784,0.0074,2.1859,0.9784,0.0062,2.188,0.9807,0.0063,2.1866,0.9657,0.0218,2.1855,0.9629,0.0238,2.1864,0.9686,0.0211,2.1956,0.9621,0.0237,2.187,0.9673,0.0241,2.1924,0.9656,0.0236,2.1922,0.9694,0.0209,2.199,0.9699,0.018,2.1976,0.9702,0.0213,2.1958,0.9684,0.0265,2.1863,0.9698,0.0232,2.1889,0.9699,0.0232,2.1886,0.9708,0.0264,2.1939,0.9678,0.0288,2.1977,0.9588,0.024,2.1911,0.9664,0.0266,2.1992,0.969,0.0287,2.2013,0.9588,0.0248,2.191,0.9653,0.0285,2.1998,0.9563,0.0272,2.1925,0.9594,0.031,2.1894,0.9586,0.0317,2.2032,0.9558,0.0286,2.1909,0.9583,0.0282,2.204,0.9604,0.0294,2.2073,0.9519,0.0257,2.1939,0.9512,0.0266,2.1943,0.958,0.0296,2.2069,0.9584,0.0284,2.2075,0.9504,0.0336,2.1948,0.9564,0.0313,2.2055,0.9483,0.0319,2.1963,0.9502,0.0335,2.1952,0.9497,0.033,2.1958,0.9561,0.0307,2.209,0.9486,0.0288,2.1966,0.9488,0.0294,2.1964,0.952,0.0311,2.2001,0.9566,0.0307,2.2093,0.9552,0.0308,2.2063,0.9466,0.032,2.1974,0.9423,0.03,2.2,0.949,0.0295,2.212,0.9473,0.0304,2.21,0.9388,0.0304,2.2039,0.9391,0.0316,2.2026,0.9486,0.0304,2.2125,0.9511,0.0308,2.2121,0.9489,0.0307,2.2093,0.9477,0.0334,2.2043,0.9429,0.0347,2.2006,0.94,0.0338,2.2014,0.9466,0.0384,2.2123,0.9434,0.0371,2.2141,0.9358,0.0327,2.2044,0.9358,0.033,2.2043,0.9432,0.0361,2.2145,0.9469,0.0368,2.2204,0.9395,0.04,2.2076,0.9307,0.0366,2.2038,0.9382,0.0385,2.1995,0.937,0.0389,2.2192,0.9369,0.0397,2.2189,0.9265,0.034,2.2086,0.9263,0.0341,2.2094,0.937,0.0398,2.2214,0.9374,0.0432,2.2188,0.9292,0.0405,2.2062,0.9228,0.0383,2.2099,0.9211,0.0401,2.2098,0.9237,0.0403,2.2222,0.9161,0.0395,2.2117,0.9155,0.0378,2.2128,0.9206,0.0467,2.21,0.9127,0.0406,2.2144,0.9334,0.0464,2.2309,0.9291,0.0424,2.2277,0.933,0.0411,2.2338,0.933,0.0419,2.2338,0.9345,0.042,2.2338,0.9811,-0.0025,2.1922,0.9811,-0.0023,2.1923,0.9824,-0.0035,2.1921,0.9805,-0.0031,2.1894,0.9771,-0.0025,2.1802,0.9779,-0.0038,2.1835,0.9772,-0.0021,2.18,0.9814,-0.0015,2.1886,0.9771,-0.0006,2.1841,0.9759,-0.0009,2.1856,0.9737,-0.0019,2.1823,0.9736,-0.0019,2.1826,0.925,-0.0429,2.2191,0.9248,-0.0422,2.2195,0.9245,-0.0444,2.2177,0.93,-0.0448,2.221,0.9273,-0.0431,2.2323,0.9255,-0.0421,2.2417,0.925,-0.0421,2.2417,0.9286,-0.0492,2.223,0.9341,-0.0441,2.2402,0.9321,-0.0477,2.2429,0.9352,-0.0439,2.2197,0.9352,-0.044,2.2197,0.9369,-0.0457,2.2226,0.9393,-0.0436,2.2304,0.938,-0.0441,2.2274,0.9351,-0.0434,2.2199,0.9386,-0.0443,2.2233,0.9389,-0.0417,2.2342,0.9379,-0.0414,2.2334,0.939,-0.0468,2.2335,0.946,-0.0424,2.237,0.9458,-0.0423,2.2239,0.9461,-0.0447,2.2207,0.9464,-0.0464,2.2364,0.945,-0.0444,2.2184,0.9443,-0.0437,2.222,0.9446,-0.0416,2.2365,0.9428,-0.0446,2.2179,0.943,-0.0444,2.2179,0.9444,-0.0457,2.223,0.9429,-0.0343,2.2162,0.9463,-0.0322,2.2295,0.9472,-0.0323,2.2297,0.9422,-0.0327,2.2124,0.95,-0.0383,2.2268,0.9441,-0.033,2.2141,0.9588,-0.0322,2.2257,0.9552,-0.0364,2.2147,0.9552,-0.0361,2.2265,0.9536,-0.0307,2.2281,0.953,-0.0324,2.2184,0.9532,-0.0326,2.2191,0.954,-0.0308,2.2281,0.9481,-0.0338,2.211,0.9524,-0.0348,2.2147,0.971,-0.0223,2.2172,0.9715,-0.0264,2.2164,0.97,-0.0287,2.2047,0.9688,-0.0256,2.2049,0.9709,-0.0229,2.2175,0.969,-0.025,2.2074,0.966,-0.027,2.2018,0.9669,-0.0276,2.2029,0.9798,-0.0232,2.216,0.9801,-0.0232,2.2159,0.9798,-0.0232,2.216,0.9789,-0.0253,2.2166,0.9802,-0.0268,2.2157,0.9797,-0.0234,2.2114,0.9797,-0.0234,2.2115,0.9766,-0.0265,2.2026,0.9753,-0.0243,2.2036,0.9745,-0.0231,2.2036,0.976,-0.0258,2.2067,0.9764,-0.0239,2.2177,0.9762,-0.0234,2.2174,0.9783,-0.0236,2.2173,0.9761,-0.0241,2.212,0.9729,-0.0264,2.2004,0.9729,-0.0264,2.2004,0.9766,-0.0291,2.2174,0.9745,-0.0265,2.2042,0.9761,-0.0176,2.2182,0.9768,-0.0204,2.2052,0.9783,-0.0233,2.2172,0.9735,-0.0204,2.2054,0.9738,-0.0207,2.2064,0.9765,-0.0188,2.2186,0.9698,-0.0215,2.202,0.975,-0.0207,2.2193,0.9711,-0.022,2.2045,0.984,-0.02,2.2124,0.9822,-0.0215,2.2058,0.98,-0.0193,2.2066,0.9791,-0.0195,2.2032,0.9804,-0.0166,2.2143,0.9804,-0.0169,2.2146,0.9763,-0.021,2.2028,0.9763,-0.0205,2.2018,0.9756,-0.0208,2.2019,0.9797,-0.0222,2.2025,0.9774,-0.022,2.2023,0.9879,-0.0113,2.2134,0.9835,-0.0123,2.2022,0.9827,-0.0138,2.2026,0.9803,-0.0113,2.2045,0.9809,-0.0111,2.2005,0.9841,-0.0095,2.216,0.9838,-0.0096,2.2163,0.9824,-0.0115,2.2082,0.9796,-0.0127,2.2004,0.9809,-0.0137,2.2021,0.9796,-0.0127,2.2004,0.9795,0.0019,2.2052,0.9825,0.0008,2.2093,0.984,-0.0004,2.215,0.9833,0.0025,2.2099,0.9828,-0.0013,2.2154,0.9826,0.0022,2.2161,0.9858,0.0023,2.2139,0.9827,0.0021,2.2163,0.9815,0.0018,2.2057,0.9791,0.0015,2.2051,0.9791,0.0015,2.2051,0.9826,0.0036,2.2074,0.969,0.0375,2.2043,0.9699,0.0375,2.2063,0.9701,0.0318,2.2203,0.9727,0.0384,2.2079,0.9765,0.0334,2.2186,0.9709,0.0316,2.2205,0.9674,0.0381,2.2212,0.9615,0.0376,2.2053,0.9659,0.0321,2.2214,0.9655,0.0315,2.221,0.9632,0.0366,2.2086,0.9653,0.0374,2.2104,0.9708,0.0342,2.2191,0.9701,0.0274,2.2189,0.9662,0.031,2.203,0.966,0.0307,2.2031,0.9718,0.0293,2.2081,0.9713,0.0316,2.2184,0.9683,0.032,2.2058,0.969,0.0304,2.2069,0.9751,0.0277,2.2165,0.9695,0.0276,2.219,0.9747,-0.004,2.1903,0.9746,-0.005,2.1932,0.9709,-0.0021,2.18,0.9729,-0.0049,2.1878,0.9729,-0.0049,2.1878,0.969,-0.0025,2.1836,0.9684,-0.0019,2.1845,0.9716,-0.007,2.1811,0.9777,0.0084,2.1852,0.9774,0.0077,2.1886,0.9723,0.0098,2.1808,0.9792,0.01,2.1906,0.9789,0.0097,2.1908,0.9725,0.0109,2.1811,0.9762,0.0096,2.1856,0.9747,0.01,2.1832,0.9729,0.0103,2.1801,0.9791,0.0091,2.1907,0.9801,0.0099,2.1878,0.9759,0.0111,2.1782,0.9775,0.0112,2.1852,0.9756,0.0092,2.1904,0.9767,0.0083,2.1929,0.9697,0.0109,2.1859,0.9759,0.008,2.1956,0.9761,0.0099,2.1932,0.9701,0.0125,2.1861,0.9694,0.0124,2.1866,0.9786,0.0084,2.195,0.973,0.0161,2.1843,0.971,0.0104,2.1828,0.9693,0.0144,2.19,0.9703,0.0147,2.1954,0.9642,0.0158,2.1858,0.9646,0.0165,2.1857,0.9679,0.0158,2.19,0.9685,0.0152,2.1925,0.969,0.0138,2.1947,0.9709,0.0163,2.1847,0.9644,0.0194,2.1861,0.9227,0.0433,2.226,0.9211,0.044,2.2236,0.9137,0.0432,2.2192,0.9226,0.0442,2.2284,0.92,0.0452,2.2251,0.9219,0.0438,2.2304,0.9205,0.0454,2.225,0.9164,0.0469,2.218,0.9209,0.0463,2.227,0.9173,0.0472,2.2234,0.9138,0.0439,2.2174,0.9183,0.0437,2.2328,0.9135,0.0442,2.2288,0.9059,0.0436,2.221,0.9192,0.044,2.2375,0.918,0.0441,2.234,0.9196,0.0466,2.2277,0.9086,0.0504,2.2208,0.908,0.0477,2.2245,0.9054,0.0429,2.2219,0.9117,0.0441,2.2189,0.9069,0.0432,2.2257,0.9092,0.047,2.2305,0.9065,0.0463,2.2258,0.9109,0.0465,2.2327,0.9097,0.0458,2.2319,0.9112,0.0459,2.2359,0.9096,0.0488,2.2304,0.9044,0.0487,2.2266,0.9041,0.0459,2.2261,0.9038,0.0456,2.2266,0.9032,0.0479,2.2274,0.903,0.0471,2.227,0.9058,0.0468,2.2298,0.9058,0.0478,2.2295,0.9051,0.0477,2.2287,0.9073,0.0477,2.2338,0.9073,0.0469,2.2359,0.9011,0.0484,2.2271,0.9068,0.0477,2.2337,0.9035,0.051,2.2265,0.9053,0.0498,2.232,0.9079,0.0484,2.2329,0.9013,0.0446,2.2286,0.9101,-0.0531,2.2483,0.9086,-0.0535,2.2454,0.912,-0.0535,2.2467,0.9103,-0.0553,2.2471,0.9081,-0.0529,2.2438,0.9081,-0.0529,2.2438,0.9113,-0.0514,2.2604,0.9096,-0.0497,2.2601,0.9161,-0.0547,2.2576,0.9151,-0.0515,2.241,0.9132,-0.0504,2.2405,0.9174,-0.0501,2.2535,0.9217,-0.0525,2.2522,0.9138,-0.0486,2.2388,0.916,-0.0496,2.2405,0.9161,-0.0476,2.2535,0.917,-0.0488,2.2453,0.9157,-0.0466,2.2532,0.9193,-0.0462,2.2534,0.9904,0.0063,2.2158,0.987,0.0069,2.2175,0.9843,0.0063,2.2045,0.9844,0.0061,2.2045,0.9848,0.0053,2.2096,0.9845,0.0055,2.2104,0.9809,0.0045,2.2012,0.9916,0.0025,2.2153,0.9834,0.0043,2.205,0.9862,0.0041,2.2187,0.9853,0.004,2.2185,0.9846,0.0112,2.2017,0.9818,0.011,2.2,0.9811,0.0128,2.1998,0.9844,0.0095,2.2157,0.9809,0.0106,2.1997,0.9909,0.0088,2.2126,0.9836,0.0088,2.2026,0.9854,0.0092,2.216,0.9874,0.0114,2.2142,0.9817,0.0145,2.2065,0.9788,0.0158,2.2057,0.9816,0.0145,2.2073,0.9809,0.0136,2.2053,0.9799,0.0129,2.2054,0.9783,0.014,2.2049,0.9809,0.0116,2.2124,0.9818,0.0119,2.2109,0.984,0.0099,2.2178,0.9811,0.0121,2.2185,0.9829,0.011,2.2184,0.9842,0.0134,2.2177,0.9821,0.0184,2.2048,0.9819,0.0148,2.217,0.9806,0.0196,2.2002,0.9819,0.0148,2.217,0.9829,0.0163,2.2091,0.9831,0.0168,2.2084,0.9829,0.0169,2.2026,0.9838,0.0163,2.205,0.9858,0.0191,2.2061,0.9849,0.0132,2.2148,0.9862,0.017,2.2144,0.9855,0.0232,2.2141,0.9835,0.0212,2.2047,0.9823,0.0229,2.2032,0.9834,0.021,2.2156,0.9845,0.0198,2.2147,0.9822,0.0218,2.203,0.9867,0.0227,2.2049,0.9865,0.0228,2.2063,0.9876,0.0199,2.2128,0.9812,0.028,2.2067,0.9787,0.0239,2.2196,0.9792,0.0247,2.211,0.9743,0.0247,2.2033,0.9781,0.0249,2.2045,0.9855,0.0235,2.2161,0.9791,0.0245,2.22,0.9835,0.0263,2.2169,0.9735,0.0303,2.2025,0.9762,0.0261,2.219,0.9765,0.0261,2.2184,0.9759,0.0289,2.2046,0.9731,0.0307,2.202,0.9751,0.0282,2.2047,0.9817,0.0282,2.2169,0.9562,0.0386,2.2143,0.9611,0.0333,2.2259,0.9606,0.0331,2.2259,0.9585,0.036,2.2185,0.953,0.0381,2.2109,0.9608,0.0391,2.2143,0.9642,0.0334,2.2235,0.9629,0.0383,2.2244,0.952,0.0347,2.2302,0.9488,0.0397,2.2142,0.951,0.0399,2.2174,0.9517,0.0397,2.2178,0.9528,0.0429,2.218,0.9568,0.0403,2.2286,0.9509,0.0387,2.2171,0.9566,0.0355,2.2288,0.9534,0.0354,2.2304,0.9461,0.0457,2.2217,0.9428,0.0415,2.2164,0.9453,0.0411,2.2234,0.9463,0.0429,2.2196,0.9444,0.041,2.2178,0.9474,0.0396,2.2325,0.9459,0.0386,2.2323,0.9513,0.0433,2.2298,0.9462,0.0458,2.2326,0.9447,0.0485,2.2215,0.9449,0.0477,2.2219,0.9432,0.0482,2.2218,0.9433,0.0476,2.2213,0.9502,0.0455,2.2328,0.9457,0.0457,2.2251,0.9457,0.0457,2.2251,0.9456,0.0452,2.233,0.9435,0.0432,2.2324,0.947,0.0426,2.2332,0.9475,0.0482,2.234,0.9785,0.0174,2.1926,0.9785,0.0176,2.1955,0.9776,0.0187,2.1924,0.9775,0.0171,2.1902,0.9703,0.0199,2.1875,0.9715,0.019,2.1858,0.9721,0.0221,2.1855,0.9746,0.0218,2.1839,0.9758,0.0238,2.1896,0.9778,0.0217,2.1905,0.9703,0.0224,2.1875,0.9702,0.0211,2.1883,0.9779,0.0195,2.1911,0.9768,0.0219,2.188,0.9758,0.0238,2.1897,0.9712,0.0256,2.1869,0.9782,0.0214,2.1899,0.9602,-0.0321,2.2097,0.9532,-0.0306,2.2078,0.9616,-0.0265,2.2227,0.9592,-0.0287,2.215,0.9567,-0.0324,2.2108,0.9567,-0.0324,2.2108,0.9605,-0.0312,2.2243,0.9547,-0.0316,2.21,0.9642,-0.0319,2.2208,0.9622,-0.0275,2.2228,0.966,-0.0285,2.2194,0.9093,-0.0405,2.2163,0.915,-0.0431,2.2293,0.9165,-0.0433,2.2304,0.9172,-0.0442,2.2325,0.9184,-0.0448,2.2248,0.9105,-0.0465,2.2161,0.9192,-0.044,2.2349,0.9047,-0.0418,2.2185,0.9044,-0.0417,2.2183,0.9629,-0.0338,2.2078,0.9632,-0.034,2.2077,0.9629,-0.0347,2.203,0.9705,-0.0308,2.2178,0.9682,-0.0343,2.2191,0.965,-0.0321,2.2201,0.9655,-0.0287,2.2198,0.9831,-0.0081,2.2011,0.9832,-0.0075,2.2013,0.9865,-0.0089,2.2143,0.9828,-0.0073,2.2049,0.9801,-0.0064,2.1988,0.9879,-0.0052,2.2024,0.9905,-0.0054,2.2123,0.9853,-0.0058,2.2158,0.9848,-0.0058,2.2156,0.9707,-0.0316,2.2043,0.9702,-0.0302,2.2191,0.9716,-0.0252,2.2181,0.972,-0.0263,2.2179,0.9699,-0.0302,2.2041,0.9686,-0.0326,2.2058,0.9868,-0.0013,2.2165,0.9822,-0.0016,2.2018,0.9888,-0.0001,2.216,0.9838,-0.0005,2.2025,0.9915,-0.0011,2.2133,0.9861,-0.0009,2.2029,0.9833,-0.0025,2.2014,0.9876,-0.0038,2.2152,0.9847,-0.0025,2.2039,0.9292,0.0386,2.3169,0.9222,0.0397,2.3206,0.9245,0.0355,2.3198,0.9254,0.0332,2.3184,0.9308,0.0332,2.3128,0.9267,0.0278,2.3127,0.9264,0.0294,2.315,0.9309,0.031,2.3087,0.9262,0.0263,2.3082,0.9299,0.0303,2.3042,0.9254,0.0262,2.3055,0.9281,0.0311,2.2999,0.9221,0.0282,2.2985,0.9234,0.0272,2.3008,0.9328,0.0369,2.3066,0.9315,0.0388,2.3016,0.9257,0.0446,2.3172,0.9232,0.048,2.3154,0.9294,0.0449,2.302,0.9258,0.0335,2.2966,0.9195,0.0313,2.2958,0.9233,0.0369,2.2948,0.9165,0.0359,2.2946,0.9209,0.0409,2.2946,0.9208,0.0504,2.3121,0.9191,0.0512,2.3079,0.9181,0.0505,2.3034,0.9181,0.0483,2.2993,0.9191,0.0449,2.2962,0.9279,0.0431,2.2983,0.9245,0.0494,2.3029,0.9277,0.048,2.3107,0.9283,0.0476,2.3055,0.9317,0.0429,2.3099,0.9311,-0.0422,2.3025,0.9329,-0.0387,2.3065,0.9301,-0.0373,2.2997,0.9293,-0.0304,2.3019,0.9247,-0.035,2.2954,0.9309,-0.031,2.3087,0.9269,-0.0417,2.2973,0.9267,-0.0463,2.3001,0.925,-0.0499,2.3058,0.9291,-0.0472,2.3089,0.9199,-0.0512,2.31,0.918,-0.0497,2.3011,0.9191,-0.0449,2.2962,0.9209,-0.0409,2.2946,0.9245,-0.0466,2.3166,0.9193,-0.0316,2.2956,0.9167,-0.0356,2.2946,0.9208,-0.0298,2.2971,0.9154,-0.0381,2.2949,0.9134,-0.0425,2.2967,0.9126,-0.0447,2.2982,0.9121,-0.0477,2.3021,0.9123,-0.0486,2.3047,0.9141,-0.0494,2.312,0.9142,-0.0493,2.3124,0.9314,-0.0417,2.3119,0.9281,-0.0406,2.3174,0.9299,-0.0366,2.3158,0.9309,-0.0332,2.3127,0.9192,-0.0443,2.3193,0.9179,-0.0459,2.318,0.9222,-0.0397,2.3206,0.9245,-0.0355,2.3198,0.9254,-0.0332,2.3184,0.9267,-0.0278,2.3127,0.9267,-0.028,2.3131,0.9245,-0.0263,2.3028,0.9246,-0.0263,2.3031,0.9118,-0.0297,2.3154,0.9145,-0.0268,2.3133,0.9133,-0.026,2.3075,0.9155,-0.0277,2.2997,0.9179,-0.0253,2.303,0.9202,-0.0244,2.3094,0.9089,-0.0295,2.3095,0.9083,-0.0306,2.3046,0.9064,-0.0366,2.3049,0.9063,-0.0371,2.3109,0.9089,-0.036,2.316,0.9089,-0.0453,2.3111,0.9079,-0.0447,2.3066,0.9081,-0.041,2.3007,0.9106,-0.0351,2.2978,0.913,-0.0311,2.2979,0.9117,-0.0435,2.3172,0.9155,-0.0387,2.3204,0.9206,-0.0273,2.3158,0.9197,-0.0306,2.3189,0.9179,-0.0346,2.3205,0.9078,0.0314,2.305,0.9124,0.0264,2.3062,0.9178,0.0253,2.303,0.9141,0.0292,2.2985,0.9095,0.0372,2.2983,0.907,0.0336,2.3106,0.9122,0.0271,2.3117,0.9092,0.0328,2.3148,0.9133,0.031,2.3173,0.9094,0.0371,2.3166,0.9155,0.0387,2.3204,0.9179,0.0346,2.3205,0.9197,0.0306,2.3189,0.9206,0.0273,2.3158,0.9206,0.0251,2.3117,0.9196,0.0244,2.3072,0.913,0.0421,2.3185,0.9106,0.0445,2.3153,0.9064,0.0394,2.3102,0.9208,0.0421,2.32,0.9165,0.0476,2.3163,0.9166,0.0474,2.3166,0.9081,0.0453,2.3089,0.9064,0.0366,2.3049,0.9079,0.0425,2.3025,0.9126,0.0494,2.307,0.9126,0.0495,2.3073,0.9127,0.0444,2.298,0.9126,0.0447,2.2982,0.9154,0.0381,2.2949],f:[[4,6,7,1],[8,7,10,1],[10,7,6,1],[11,8,10,2],[13,8,11,1],[13,2,8,1],[1,2,13,1],[8,2,22,1],[86,87,82,3],[86,89,87,1],[90,89,86,1],[90,91,89,2],[93,91,90,1],[93,112,110,3],[90,112,93,1],[90,114,112,1],[86,114,90,2],[86,116,114,1],[82,118,86,3],[86,118,116,1],[120,118,82,1],[82,84,120,2],[120,84,121,1],[121,130,17,1],[130,121,84,1],[118,120,133,1],[134,118,133,2],[125,134,133,1],[143,157,147,1],[157,163,162,1],[143,163,157,1],[166,147,157,3],[168,147,166,1],[147,168,171,1],[171,164,147,2],[171,127,129,1],[165,156,177,3],[167,165,177,1],[135,170,169,1],[126,170,135,2],[177,169,167,1],[179,135,169,1],[179,169,177,1],[180,135,179,1],[113,180,181,2],[115,180,113,1],[117,135,180,1],[117,180,115,1],[119,135,117,1],[182,156,178,3],[179,177,183,1],[183,177,156,1],[180,179,183,2],[184,180,183,1],[184,185,180,3],[180,185,181,1],[181,185,186,1],[189,188,187,2],[189,187,190,1],[190,191,189,3],[178,191,182,1],[183,156,182,1],[193,190,277,2],[190,187,277,1],[191,190,182,1],[183,182,184,1],[185,184,194,1],[195,196,193,2],[195,194,196,1],[194,184,196,1],[196,184,182,2],[193,196,190,1],[190,196,182,3],[194,197,185,1],[195,197,194,1],[197,195,198,2],[192,198,195,1],[192,195,193,3],[199,201,200,1],[201,202,200,1],[201,203,202,2],[199,198,192,1],[204,199,200,1],[205,199,206,1],[199,204,206,1],[204,207,206,2],[204,208,207,1],[204,200,208,1],[203,209,202,1],[274,209,203,1],[200,210,208,3],[200,202,210,1],[211,208,210,1],[209,210,202,2],[207,208,211,1],[212,210,209,3],[212,211,210,1],[212,213,211,1],[213,214,279,2],[217,213,212,1],[212,218,217,1],[218,212,219,1],[212,209,219,1],[218,219,217,2],[219,209,220,1],[209,221,220,1],[222,217,219,1],[222,213,217,1],[222,230,213,3],[230,214,213,1],[214,230,216,1],[219,220,223,2],[219,223,222,1],[224,221,209,3],[223,220,229,1],[221,229,220,1],[229,258,223,2],[223,258,228,1],[228,225,230,3],[230,223,228,1],[231,221,224,1],[232,233,231,2],[232,234,233,1],[237,234,238,1],[241,239,240,1],[241,237,239,1],[234,241,235,2],[237,241,234,1],[241,236,235,1],[243,131,242,1],[244,12,236,1],[245,242,131,3],[235,236,246,1],[236,12,246,1],[246,12,247,2],[247,12,243,1],[248,243,242,3],[247,243,248,1],[249,248,242,1],[249,242,245,2],[245,250,249,1],[254,250,245,1],[246,247,248,1],[251,248,249,1],[235,246,252,2],[248,252,246,1],[251,252,248,1],[250,251,249,1],[255,250,254,1],[255,256,250,3],[251,257,252,1],[256,251,250,1],[225,258,256,2],[257,256,258,1],[251,256,257,3],[225,256,255,1],[228,258,225,1],[221,253,252,2],[257,258,259,1],[252,257,259,3],[231,253,221,1],[234,235,233,1],[253,231,233,2],[253,233,235,1],[252,253,235,1],[221,252,259,1],[259,229,221,1],[259,258,229,2],[225,255,226,1],[225,226,261,1],[225,261,227,2],[225,227,216,1],[225,216,230,3],[230,222,223,1],[178,156,176,1],[265,264,176,2],[265,266,264,1],[265,176,267,3],[267,176,268,1],[156,268,176,1],[161,268,156,2],[161,269,268,1],[271,266,270,1],[272,270,266,1],[273,266,265,1],[273,272,266,2],[189,264,266,1],[189,266,271,1],[191,264,189,1],[176,264,178,1],[264,191,178,3],[203,275,274,1],[275,188,276,1],[188,271,276,2],[188,189,271,1],[188,275,187,3],[199,192,201,1],[277,192,193,1],[201,192,277,2],[277,203,201,1],[275,203,277,1],[187,275,277,1],[281,206,278,1],[281,205,206,2],[281,283,205,1],[283,285,287,1],[285,288,287,1],[113,181,111,1],[287,186,185,3],[185,197,287,1],[288,186,287,1],[283,287,197,2],[205,197,198,1],[198,199,205,3],[205,283,197,1],[289,244,291,1],[244,236,292,2],[291,244,292,1],[236,241,292,3],[244,289,12,1],[12,289,0,1],[289,290,0,2],[243,5,131,1],[131,5,3,1],[9,5,243,1],[243,12,9,1],[292,241,240,2],[18,131,3,1],[85,245,131,1],[83,245,85,1],[88,254,245,1],[88,245,83,3],[1219,254,88,1],[213,279,207,1],[211,213,207,2],[278,207,279,1],[207,278,206,3],[294,295,293,1],[294,296,295,1],[297,299,298,2],[296,294,297,1],[300,296,301,1],[299,301,298,1],[300,301,302,1],[296,297,298,2],[298,301,296,1],[301,299,303,1],[304,303,299,1],[299,305,304,1],[299,306,305,3],[301,303,302,1],[309,302,308,1],[310,308,302,2],[310,302,303,1],[311,310,303,3],[296,300,312,1],[300,314,312,1],[314,300,315,2],[309,300,302,1],[310,309,308,3],[310,316,309,1],[318,315,300,1],[317,319,318,2],[318,319,315,1],[318,309,317,1],[300,309,318,1],[320,317,309,1],[309,316,320,2],[320,322,317,1],[324,317,322,1],[323,317,324,2],[322,323,324,1],[317,323,319,3],[325,321,319,1],[319,323,325,1],[323,322,326,2],[323,326,330,1],[326,322,327,3],[327,328,326,1],[329,323,330,1],[330,326,329,2],[319,321,331,1],[331,321,325,1],[335,334,332,1],[329,336,323,1],[325,323,336,2],[337,334,331,1],[331,325,337,1],[334,337,338,1],[332,334,338,1],[333,339,332,3],[335,332,340,1],[332,339,340,1],[340,334,335,2],[333,341,339,1],[343,333,332,3],[342,341,344,1],[342,345,341,1],[344,345,342,2],[341,346,339,1],[341,345,346,1],[339,346,347,1],[339,347,340,1],[340,347,348,2],[349,347,346,1],[346,350,349,1],[350,351,352,1],[350,346,353,1],[346,345,353,3],[354,345,344,1],[344,355,354,1],[350,353,357,2],[357,353,345,1],[358,351,350,3],[357,358,350,1],[358,359,351,1],[360,294,361,2],[362,294,293,1],[295,359,293,3],[359,362,293,1],[294,362,361,1],[363,359,364,2],[363,364,365,1],[362,367,361,1],[362,366,367,1],[370,366,362,1],[368,370,362,2],[359,368,362,1],[363,368,359,1],[363,369,368,1],[369,370,368,1],[366,370,367,3],[369,363,370,1],[363,365,370,1],[371,367,370,2],[371,370,365,1],[373,375,371,3],[371,372,373,1],[371,375,367,1],[367,375,361,2],[372,374,376,1],[373,372,376,1],[377,376,374,1],[377,374,378,1],[378,374,379,2],[383,381,382,1],[384,383,382,1],[375,373,381,1],[381,383,375,1],[385,386,401,3],[401,387,385,1],[361,375,389,1],[390,384,385,2],[387,390,385,1],[388,390,387,3],[391,390,388,1],[384,390,391,1],[391,383,384,2],[383,391,375,1],[391,389,375,3],[389,391,392,1],[392,391,393,1],[391,394,393,2],[391,395,394,1],[392,393,394,1],[459,392,394,1],[391,388,395,1],[395,397,394,2],[397,459,394,1],[398,392,459,1],[398,389,392,2],[399,459,397,1],[388,400,395,3],[402,386,270,1],[402,401,386,1],[403,388,387,2],[403,400,388,1],[395,400,397,3],[402,404,401,1],[404,405,401,1],[405,387,401,2],[403,387,405,1],[400,399,397,1],[406,399,408,1],[400,408,399,1],[408,400,403,2],[404,273,405,1],[404,272,273,1],[408,409,406,1],[410,409,408,1],[411,403,405,3],[410,403,411,1],[410,408,403,1],[412,409,410,2],[409,413,406,1],[405,273,411,3],[413,409,418,1],[418,414,413,1],[415,406,413,2],[413,414,415,1],[417,409,412,1],[418,409,417,1],[414,418,419,1],[416,414,420,2],[420,414,419,1],[416,420,421,1],[419,418,422,1],[420,419,423,1],[424,420,423,3],[424,425,420,1],[421,426,416,1],[428,425,423,2],[423,419,428,1],[428,419,422,3],[429,425,428,1],[430,425,429,1],[420,425,430,2],[431,420,430,1],[420,431,421,3],[430,432,431,1],[429,433,430,1],[433,434,430,2],[432,430,434,1],[435,436,432,1],[436,435,437,1],[438,436,437,1],[435,432,434,2],[441,440,439,1],[439,442,441,1],[428,441,429,1],[429,441,433,1],[433,441,442,3],[435,434,433,1],[442,435,433,1],[439,437,442,2],[439,443,437,1],[437,435,442,3],[443,444,437,1],[446,437,444,1],[443,445,444,2],[444,445,446,1],[436,447,448,1],[446,447,436,1],[445,447,446,1],[437,446,438,2],[438,446,436,1],[445,542,823,1],[445,823,447,1],[448,447,449,1],[450,448,449,3],[449,310,311,1],[451,310,449,1],[451,316,310,2],[449,447,451,1],[432,436,431,3],[311,431,449,1],[431,436,449,1],[450,449,436,2],[450,436,448,1],[307,431,311,3],[306,407,305,1],[305,407,452,1],[304,305,452,2],[307,303,453,1],[304,453,303,1],[303,307,311,1],[452,407,415,1],[454,426,421,2],[454,421,452,1],[452,415,454,1],[454,414,416,2],[454,415,414,1],[415,407,406,3],[416,427,454,1],[297,455,299,1],[455,456,299,2],[457,299,456,1],[306,299,457,3],[306,459,407,1],[459,458,407,1],[456,306,457,2],[456,459,306,1],[456,455,398,1],[398,459,456,1],[361,460,455,1],[361,455,463,2],[398,455,460,1],[461,455,297,1],[297,294,461,1],[462,455,461,1],[463,455,462,3],[360,361,463,1],[361,389,460,1],[389,396,460,2],[462,360,463,1],[461,294,360,3],[464,224,209,1],[464,209,274,1],[465,232,464,2],[464,274,465,1],[464,231,224,1],[464,232,231,1],[377,238,234,1],[377,234,232,2],[274,276,465,1],[275,276,274,1],[232,376,377,1],[465,382,373,1],[232,373,376,3],[465,373,232,1],[386,271,270,1],[384,382,276,2],[276,382,465,1],[276,385,384,3],[271,386,385,1],[276,271,385,1],[402,270,272,2],[402,272,404,1],[467,510,466,3],[468,466,510,1],[468,467,466,1],[468,469,467,2],[470,467,469,1],[470,469,471,1],[470,471,472,1],[471,473,472,1],[475,474,468,2],[468,510,475,1],[475,510,476,1],[471,469,477,1],[477,469,478,1],[468,474,469,3],[475,469,474,1],[475,479,469,1],[480,478,481,2],[477,482,473,1],[478,482,477,3],[482,478,480,1],[481,483,480,1],[484,483,481,2],[484,480,483,1],[485,478,469,1],[485,481,478,1],[482,480,484,1],[484,486,482,2],[484,481,490,1],[487,484,488,1],[486,484,489,1],[487,488,490,1],[487,490,491,3],[492,487,491,1],[493,490,481,1],[488,484,490,2],[485,494,481,1],[493,481,495,3],[495,481,494,1],[485,469,479,1],[485,496,494,2],[495,494,497,1],[494,498,497,3],[495,499,500,1],[495,501,499,1],[495,497,501,2],[498,501,497,1],[498,494,496,1],[476,502,475,1],[498,496,502,1],[479,502,485,2],[485,502,496,1],[502,479,475,1],[502,476,498,2],[476,503,504,1],[498,663,501,3],[498,476,663,1],[476,504,663,1],[503,476,505,2],[506,503,505,1],[503,507,504,3],[506,507,503,1],[508,504,507,1],[510,505,476,2],[508,507,511,1],[508,511,512,1],[512,513,508,1],[512,511,513,1],[511,507,513,2],[513,507,514,1],[514,507,506,1],[505,515,506,1],[506,515,514,1],[510,515,505,3],[516,515,510,1],[514,515,516,1],[513,514,517,2],[519,520,518,1],[514,521,520,3],[514,516,521,1],[510,522,521,1],[510,521,516,2],[523,520,519,1],[517,514,523,1],[514,520,523,1],[513,517,523,1],[412,410,524,2],[524,523,519,1],[524,519,412,1],[525,273,265,1],[411,273,525,1],[525,410,411,3],[524,410,525,1],[412,519,417,1],[519,518,417,2],[526,527,422,1],[418,526,422,3],[518,526,418,1],[417,518,418,1],[518,520,526,2],[520,528,526,1],[428,422,527,3],[428,529,441,1],[530,527,526,1],[428,527,530,2],[428,530,529,1],[529,530,441,1],[531,441,522,1],[522,441,530,1],[522,530,528,2],[528,530,526,1],[520,521,528,1],[440,441,531,1],[440,531,522,1],[528,521,532,3],[528,532,522,1],[522,532,521,1],[522,533,440,2],[534,467,533,1],[510,533,522,3],[467,534,510,1],[534,533,510,1],[467,440,533,2],[535,440,467,1],[535,536,440,1],[440,536,439,1],[539,472,537,1],[535,538,439,2],[537,538,539,1],[539,538,535,1],[439,536,535,1],[467,539,535,1],[539,467,470,3],[537,826,538,1],[540,826,537,1],[537,541,540,2],[542,543,544,1],[540,544,543,3],[540,541,545,1],[540,545,544,1],[546,541,537,2],[546,545,541,1],[472,546,537,3],[544,545,547,1],[544,547,548,1],[544,548,824,2],[542,544,824,1],[548,549,824,1],[548,550,549,1],[547,551,548,1],[549,550,552,2],[549,552,822,1],[550,548,551,1],[552,550,551,2],[553,822,552,1],[554,825,553,3],[551,555,552,1],[547,556,551,1],[552,557,553,2],[555,557,552,1],[559,558,547,3],[559,547,560,1],[545,546,562,1],[563,562,546,2],[472,563,546,1],[472,473,482,1],[482,563,472,1],[563,482,486,1],[564,565,563,2],[562,563,545,1],[545,563,547,1],[563,565,560,1],[563,560,547,1],[564,563,486,3],[565,564,486,1],[565,486,489,1],[487,565,489,2],[489,484,487,1],[565,487,560,3],[560,561,559,1],[566,558,561,1],[566,555,558,2],[561,560,567,1],[567,566,561,1],[559,561,558,1],[568,567,560,1],[566,567,569,2],[566,571,570,1],[572,570,571,1],[569,567,568,1],[569,571,566,1],[573,571,569,3],[574,571,573,1],[574,575,571,1],[573,569,1204,2],[575,576,571,1],[576,577,571,3],[571,577,572,1],[578,572,577,1],[572,578,570,2],[578,579,570,1],[580,581,582,3],[583,580,582,1],[581,580,583,1],[583,584,581,2],[581,584,578,1],[582,578,577,1],[582,581,578,1],[585,577,576,1],[586,577,585,2],[577,586,582,1],[586,583,582,1],[585,576,575,1],[578,587,579,1],[588,578,584,3],[587,578,588,1],[584,583,586,1],[589,586,585,2],[584,590,588,1],[591,586,589,3],[592,593,591,1],[593,586,591,1],[586,594,584,2],[593,594,586,1],[590,596,595,1],[595,596,597,1],[598,597,596,1],[584,594,600,2],[590,584,600,1],[593,599,594,1],[599,593,601,1],[592,601,593,1],[602,592,591,3],[592,602,601,1],[602,603,601,1],[603,604,601,2],[603,606,604,1],[605,606,603,3],[606,607,604,1],[609,607,608,1],[609,604,607,2],[610,611,605,1],[612,605,611,3],[606,605,612,1],[613,606,612,1],[614,606,613,2],[607,614,608,1],[606,614,607,1],[615,610,605,1],[611,610,615,1],[613,612,616,2],[612,617,616,1],[356,617,355,1],[618,619,617,2],[617,619,608,1],[608,614,617,3],[617,614,613,1],[617,613,616,1],[617,612,620,2],[355,617,620,1],[620,612,621,3],[356,618,617,1],[619,622,608,1],[622,623,608,2],[608,623,609,1],[609,623,624,1],[609,624,625,1],[626,628,627,1],[631,622,619,2],[628,596,627,1],[629,628,626,1],[626,625,624,1],[624,629,626,1],[624,623,622,3],[817,628,629,1],[628,817,596,1],[626,596,590,2],[626,627,596,1],[631,633,629,3],[629,633,632,1],[624,631,629,1],[622,631,624,2],[633,631,632,1],[634,833,632,1],[634,343,833,1],[833,343,332,1],[333,634,341,2],[333,343,634,1],[632,631,635,1],[634,632,635,1],[634,635,636,1],[344,637,355,3],[637,356,355,1],[341,636,344,1],[344,636,637,2],[341,634,636,1],[636,635,637,3],[635,631,619,1],[356,635,619,1],[356,619,618,2],[637,635,356,1],[638,639,641,3],[265,639,525,1],[525,642,524,1],[639,642,525,2],[639,638,642,1],[642,523,524,1],[642,513,523,1],[640,642,638,1],[509,508,513,2],[509,642,640,1],[509,513,642,1],[267,641,639,1],[267,639,265,1],[269,267,268,3],[640,638,641,1],[267,644,641,1],[644,267,269,2],[269,643,645,1],[643,269,161,3],[644,652,641,1],[653,640,641,1],[641,652,653,2],[652,644,654,1],[649,644,269,1],[644,649,654,1],[652,655,653,1],[1113,655,657,2],[652,657,655,1],[658,657,652,1],[659,509,640,1],[655,659,653,1],[659,640,653,3],[659,508,509,1],[659,660,508,1],[661,659,655,2],[661,660,659,1],[499,501,662,3],[501,663,662,1],[663,504,664,1],[508,664,504,2],[508,660,665,1],[665,664,508,3],[665,660,661,1],[656,661,655,1],[666,665,661,2],[668,499,662,1],[664,665,669,1],[664,669,670,1],[670,669,665,1],[665,671,670,2],[666,671,665,1],[672,673,674,1],[672,674,666,2],[671,666,674,1],[675,672,676,3],[673,671,674,1],[673,672,675,1],[675,1208,673,2],[1208,671,673,1],[677,1208,675,3],[678,677,675,1],[679,678,675,1],[679,675,680,2],[676,681,675,1],[675,681,680,1],[676,682,681,1],[683,679,680,1],[681,685,680,2],[662,677,668,1],[668,677,678,1],[678,499,668,1],[667,499,678,1],[680,684,686,3],[686,683,680,1],[685,687,680,1],[684,680,687,2],[689,698,688,1],[679,683,690,3],[690,667,679,1],[678,679,667,1],[683,686,689,2],[683,689,690,1],[691,667,690,1],[688,691,689,1],[689,691,690,1],[493,691,688,2],[495,691,493,1],[500,499,667,1],[495,500,691,1],[691,500,667,1],[695,694,693,3],[698,696,688,1],[493,688,697,1],[696,697,688,2],[696,698,1177,1],[698,695,1177,3],[699,695,698,1],[695,699,694,1],[701,700,694,2],[699,698,702,1],[701,703,700,3],[704,701,694,1],[704,694,699,1],[705,699,702,2],[705,704,699,1],[701,707,687,1],[701,687,706,1],[706,703,701,1],[702,698,689,2],[686,702,689,1],[702,686,684,1],[684,705,702,1],[705,684,687,1],[705,687,707,3],[707,704,705,1],[701,704,707,1],[708,703,706,2],[706,687,685,1],[713,703,708,3],[709,703,713,1],[703,709,700,1],[708,706,710,2],[708,710,711,1],[708,711,712,1],[712,713,708,1],[715,714,713,1],[716,714,715,2],[716,715,717,1],[716,717,718,1],[720,719,716,1],[714,716,719,1],[721,722,717,3],[717,715,721,1],[724,726,725,1],[725,726,728,2],[730,725,728,1],[722,721,731,3],[715,731,721,1],[717,732,718,1],[717,722,733,2],[722,731,733,1],[730,734,715,3],[730,728,734,1],[715,734,731,1],[734,736,731,2],[731,736,733,1],[739,738,732,1],[732,717,739,1],[739,717,740,1],[717,733,740,2],[740,733,741,1],[741,733,736,1],[741,736,742,2],[745,741,742,1],[745,742,746,3],[746,742,747,1],[746,747,749,1],[750,740,741,2],[751,745,746,1],[753,745,751,3],[754,745,753,1],[754,741,745,1],[755,754,753,2],[753,756,755,1],[761,759,763,1],[759,767,763,1],[758,767,759,1],[758,769,767,2],[767,769,771,1],[770,771,769,1],[771,772,767,1],[767,772,773,1],[706,685,710,3],[711,710,776,1],[776,777,711,1],[778,711,777,2],[780,776,710,1],[782,780,710,3],[780,784,776,1],[776,784,777,1],[779,777,786,2],[784,786,777,1],[790,786,792,1],[792,786,784,1],[787,794,796,1],[797,787,796,2],[796,794,800,1],[796,800,801,1],[798,799,802,1],[804,803,805,1],[587,807,808,3],[808,807,806,1],[806,588,808,1],[807,587,588,2],[807,588,806,1],[808,590,595,3],[588,590,808,1],[809,579,587,1],[809,570,579,2],[566,570,809,1],[810,809,587,3],[587,808,810,1],[810,808,595,1],[595,597,811,2],[555,566,809,1],[555,809,557,1],[556,547,558,1],[558,555,556,1],[551,556,555,2],[812,809,810,1],[812,813,809,1],[557,809,813,1],[813,812,557,1],[553,812,810,3],[553,814,812,1],[814,557,812,1],[811,810,595,2],[553,810,597,1],[597,810,811,3],[557,814,553,1],[598,553,597,1],[598,554,553,2],[815,554,598,1],[598,816,815,1],[817,816,598,1],[815,816,817,1],[596,817,598,2],[815,817,818,1],[554,819,820,1],[820,819,328,1],[820,328,327,1],[821,823,327,3],[823,821,447,1],[554,815,328,1],[328,819,554,2],[822,820,327,1],[327,824,822,3],[823,824,327,1],[824,549,822,1],[820,822,553,2],[820,825,554,1],[820,553,825,3],[542,824,823,1],[542,445,543,1],[826,540,543,2],[538,826,543,1],[447,821,827,1],[445,828,543,1],[543,828,538,1],[443,439,538,2],[445,443,828,1],[538,828,443,1],[322,821,327,2],[827,821,322,1],[320,827,322,3],[447,827,829,1],[320,829,827,1],[316,451,320,2],[451,829,320,1],[451,447,829,3],[329,328,815,1],[338,818,332,1],[332,818,830,2],[830,831,332,1],[332,831,833,1],[833,831,832,1],[833,832,830,1],[830,818,833,2],[817,834,818,1],[834,833,818,1],[632,833,629,1],[629,833,834,1],[629,834,817,3],[626,630,625,1],[630,626,590,1],[630,590,625,2],[600,836,835,1],[836,600,594,3],[835,836,594,1],[594,599,601,1],[601,604,594,2],[835,604,609,1],[835,609,625,1],[835,594,604,1],[600,837,590,1],[590,837,625,2],[625,837,835,1],[837,600,835,1],[0,290,838,1],[840,838,290,1],[289,291,290,3],[292,843,291,1],[843,844,291,1],[844,856,291,2],[290,291,856,1],[290,856,845,3],[844,855,856,1],[859,855,844,1],[860,856,855,2],[860,845,856,1],[862,863,855,3],[863,862,870,1],[859,862,855,1],[844,864,859,2],[844,843,865,1],[844,865,864,1],[855,863,866,1],[895,897,896,1],[897,898,896,2],[900,899,898,1],[901,899,900,1],[900,898,897,1],[905,901,900,1],[905,900,907,3],[907,900,897,1],[897,909,907,1],[909,897,903,2],[907,909,910,1],[911,907,910,3],[912,907,911,1],[912,911,917,1],[919,921,920,2],[925,926,923,1],[926,925,927,1],[921,926,927,1],[928,921,927,1],[920,921,929,2],[921,928,929,1],[920,929,922,1],[931,926,921,1],[928,932,929,1],[932,928,933,3],[935,929,932,1],[934,935,932,1],[935,930,929,2],[943,938,942,1],[944,943,942,3],[942,945,944,1],[946,945,928,1],[946,928,927,2],[927,925,946,1],[946,944,945,3],[944,946,943,1],[946,947,943,1],[925,947,946,2],[925,924,947,1],[947,762,943,1],[947,760,762,1],[162,163,999,1],[999,163,158,2],[162,999,647,1],[1029,1028,1027,1],[1028,1029,1030,2],[1030,1029,1031,1],[1029,1027,1031,3],[1032,1030,1031,1],[1031,916,1032,1],[1030,1033,1028,2],[1031,1027,1026,1],[1031,914,916,3],[1040,914,1031,1],[1035,1040,1031,1],[1042,1043,1044,2],[1042,1044,1033,1],[1044,1045,1033,1],[1034,1033,1045,1],[1042,1048,1043,1],[1048,1046,1043,2],[1047,1049,1043,1],[1049,1044,1043,1],[1044,1050,1045,1],[1050,1051,1045,1],[1044,1049,1052,3],[1050,1044,1052,1],[1032,1054,1030,1],[1055,1042,1033,2],[1053,1055,1054,1],[1055,1033,1030,3],[1030,1054,1055,1],[1032,1056,1054,1],[916,918,1032,2],[908,1061,906,1],[913,1058,908,1],[1041,1058,913,1],[1041,913,915,1],[839,1082,1,2],[23,2,1082,1],[1082,2,1,1],[766,1088,1086,1],[768,1088,766,1],[765,766,1086,3],[774,982,768,1],[943,762,764,1],[943,764,1087,2],[943,1087,938,1],[804,805,771,3],[804,771,1091,1],[771,805,772,1],[805,1092,772,2],[772,1092,1093,1],[772,1093,773,3],[1119,666,661,1],[1120,666,1119,1],[1121,1122,1120,2],[1122,682,676,1],[1122,1123,682,1],[1124,685,681,1],[1123,1124,682,1],[681,682,1124,2],[1122,676,1120,1],[1120,676,672,1],[672,666,1120,1],[1124,1123,685,1],[685,782,710,3],[1123,782,685,1],[1130,1122,1121,1],[1130,1121,1129,2],[1131,1122,1130,1],[1123,1131,782,3],[1122,1131,1123,1],[1132,795,1138,1],[1138,795,789,2],[1138,789,1139,1],[1140,1138,1139,1],[1140,1141,1138,1],[1141,1142,1138,1],[788,789,795,2],[1143,1145,1139,1],[1140,1139,1145,1],[1146,1140,1145,1],[1141,1140,1146,1],[1142,1148,1138,3],[1132,1138,1148,1],[1148,1142,1149,1],[1142,1141,1149,2],[1141,1147,1149,1],[783,1132,1148,3],[781,783,1148,1],[1149,781,1148,1],[1147,785,1149,2],[785,781,1149,1],[785,1147,793,3],[1147,1144,793,1],[791,793,1144,1],[724,1150,726,2],[1150,724,723,1],[805,1152,1092,1],[803,1152,805,1],[1152,1129,1128,1],[1128,1092,1152,2],[794,1130,800,1],[794,1131,1130,1],[798,1152,803,2],[802,1152,798,1],[1152,1130,1129,3],[801,800,802,1],[800,1130,1152,1],[802,800,1152,2],[1153,345,354,1],[1153,357,345,3],[364,359,358,1],[364,1154,365,1],[364,358,1154,2],[365,1154,1155,1],[365,1155,371,1],[358,357,1154,1],[1156,1154,357,1],[1156,357,1153,2],[1157,1154,1156,1],[1157,1155,1154,1],[1155,372,371,1],[1155,374,372,1],[379,374,1157,3],[374,1155,1157,1],[379,1157,1158,1],[1158,1157,1156,2],[1158,1156,1153,1],[1159,843,292,3],[292,240,1159,1],[1159,240,1158,1],[1159,1153,354,2],[1158,1153,1159,1],[1159,354,843,1],[354,355,865,1],[354,865,843,1],[865,355,864,2],[864,355,620,1],[859,621,862,1],[864,620,621,1],[859,864,621,1],[862,621,1160,3],[862,1160,873,1],[621,1161,1160,1],[611,1161,612,2],[612,1161,621,1],[1160,1161,615,3],[611,615,1161,1],[1160,615,738,1],[1160,738,1162,2],[1162,738,739,1],[1163,738,1164,3],[615,1164,738,1],[1165,603,602,1],[1166,603,1165,2],[1167,1166,1165,1],[1164,1166,1167,1],[1163,1164,1168,1],[738,1163,732,1],[1163,1168,732,2],[1169,1167,1165,1],[1164,615,1166,1],[1168,1164,718,1],[718,732,1168,1],[718,1164,1167,3],[1165,1170,1169,1],[1165,602,591,1],[1171,1165,591,2],[1171,591,1170,1],[1171,1170,1165,3],[589,1172,591,1],[1173,589,585,1],[575,574,585,2],[574,1174,585,1],[585,1174,1173,1],[1173,1175,589,1],[1175,1173,1176,1],[1174,1176,1173,2],[1174,1177,1176,1],[1177,1178,1176,1],[696,1177,491,1],[697,696,491,1],[697,491,493,3],[493,491,490,1],[1175,1172,589,1],[1175,1176,1182,2],[1176,1179,1182,1],[1182,1179,1180,3],[1181,1180,1183,1],[1179,1183,1180,1],[1180,1181,1184,2],[1180,1184,1186,1],[693,1181,1183,3],[1176,1178,1183,1],[1179,1176,1183,1],[1178,1177,695,2],[1183,692,693,1],[692,1183,1178,1],[693,692,695,1],[1178,695,692,1],[1181,709,1184,2],[1185,1184,709,1],[709,1181,700,1],[1186,1184,1185,2],[714,1185,709,1],[713,714,709,3],[1185,714,1186,1],[700,1181,693,1],[693,694,700,2],[1180,1186,719,1],[714,719,1186,3],[1172,1175,1188,1],[1172,1170,591,1],[1187,1188,1175,2],[1175,1182,1187,1],[1187,1182,1180,1],[719,720,1180,1],[1187,1180,720,1],[1189,1172,1188,2],[1189,1170,1172,1],[1169,1170,1189,1],[1190,1169,1189,1],[718,1167,1169,1],[718,1169,1190,3],[716,718,1190,1],[716,1190,1191,1],[716,1191,720,2],[720,1191,1187,1],[1188,1187,1191,3],[1190,1189,1188,1],[1188,1191,1190,1],[1192,1194,1193,2],[1194,1196,1197,1],[1194,1197,1193,1],[1196,1198,1197,1],[1198,1137,1197,1],[1137,1198,1136,2],[1137,752,1197,1],[752,1193,1197,1],[1199,1194,1192,1],[1199,1195,1194,1],[1193,1200,1192,3],[1200,1199,1192,1],[1193,752,743,1],[752,744,743,2],[748,744,752,1],[737,1193,743,3],[1200,1193,737,1],[1151,1134,1135,1],[1151,1135,1195,2],[727,1195,1199,1],[727,1151,1195,3],[1199,1200,729,1],[729,727,1199,1],[1200,735,729,2],[735,1200,737,1],[730,715,713,1],[730,713,712,1],[724,725,775,1],[725,730,712,2],[712,711,725,1],[778,1201,711,1],[711,1201,725,1],[725,1201,775,1],[1202,899,878,3],[899,1202,898,1],[878,750,1202,1],[1202,750,754,2],[754,750,741,1],[1202,754,757,3],[757,754,755,1],[898,757,896,1],[898,1202,757,2],[1204,1205,1203,1],[1203,573,1204,1],[1205,492,1203,1],[573,1203,492,1],[1206,1177,1174,2],[491,1177,1206,1],[573,1174,574,1],[1206,1174,573,1],[573,491,1206,1],[491,573,492,3],[560,487,568,1],[568,487,492,1],[1204,569,1205,2],[1205,568,492,1],[1205,569,568,3],[662,1207,677,1],[662,663,1207,1],[663,664,1207,2],[1207,664,1208,1],[1208,664,670,3],[1208,670,671,1],[677,1207,1208,1],[1158,240,379,2],[379,240,380,1],[240,239,380,1],[380,239,1209,1],[239,237,1209,1],[238,377,378,2],[238,378,1209,1],[237,238,1209,1],[378,380,1209,2],[378,379,380,1],[1166,615,605,3],[603,1166,605,1],[331,1210,319,1],[1210,331,340,2],[331,334,340,1],[1210,340,348,3],[315,319,1210,1],[1210,314,315,1],[314,313,312,2],[313,1210,347,1],[1210,348,347,1],[314,1210,313,1],[313,1211,1212,1],[347,349,313,2],[349,1211,313,1],[350,1211,349,1],[350,352,1211,1],[1211,359,295,1],[1212,1211,295,3],[313,1212,312,1],[296,1212,295,1],[312,1212,296,2],[352,351,359,1],[1211,352,359,3],[477,473,471,1],[452,421,453,1],[453,304,452,2],[307,453,421,1],[421,431,307,1],[470,472,1213,1],[1213,472,539,1],[1213,539,470,2],[1214,818,338,1],[338,337,1214,1],[337,325,336,1],[1214,337,1215,1],[337,336,1215,3],[329,1215,336,1],[815,1215,329,1],[1216,329,326,2],[328,1216,326,1],[329,1216,328,3],[1214,1217,818,1],[1214,1215,1217,1],[1217,1215,815,2],[818,1217,815,1],[406,1218,399,3],[459,1218,458,1],[399,1218,459,1],[407,458,406,2],[458,1218,406,1],[460,396,398,1],[398,396,389,1],[1245,1251,1244,9],[1249,1246,1248,9],[1249,1248,1251,9],[1245,1244,1250,9],[1248,1244,1251,9],[1246,1244,1248,9],[1246,1247,1244,9],[1254,1257,1256,9],[1264,1254,1256,9],[1256,1265,1264,9],[1264,1262,1254,9],[1255,1265,1261,9],[1255,1263,1265,9],[1258,1265,1256,9],[1265,1258,1261,9],[1259,1255,1261,9],[1266,1267,1252,9],[1269,1268,1252,9],[1271,1266,1252,9],[1272,1270,1266,9],[1270,1267,1266,9],[1278,1277,1276,9],[1278,1279,1277,9],[1277,1281,1276,9],[1280,1273,1275,9],[1276,1281,1275,9],[1275,1281,1280,9],[1277,1279,1281,9],[1278,1274,1279,9],[1284,1285,1282,9],[1220,1284,1282,9],[1286,1292,1289,9],[1220,1288,1284,9],[1293,1288,1220,9],[1289,1220,1290,9],[1289,1293,1220,9],[1292,1293,1289,9],[1294,1287,1295,9],[1294,1295,1297,9],[1294,1299,1287,9],[1302,1299,1294,9],[1295,1296,1304,9],[1304,1301,1300,9],[1295,1304,1300,9],[1308,1305,1314,9],[1310,1309,1312,9],[1309,1310,1305,9],[1320,1318,1319,9],[1530,1536,1540,9],[1532,1537,1536,9],[1536,1537,1538,9],[1536,1538,1540,9],[1531,1540,1539,9],[1556,1554,1557,9],[1556,1557,1558,9],[1556,1558,1561,9],[1562,1556,1561,9],[1560,1556,1562,9],[1553,1560,1559,9],[1559,1560,1562,9],[1565,1566,1563,9],[1565,1572,1566,9],[1569,1567,1570,9],[1569,1564,1567,9],[1569,1565,1568,9],[1569,1572,1565,9],[1570,1572,1569,9],[1572,1571,1566,9],[1574,1573,1575,9],[1576,1575,1573,9],[1574,1575,1580,9],[1578,1573,1574,9],[1582,1575,1576,9],[1576,1579,1582,9],[1582,1579,1577,9],[1581,1575,1582,9],[1587,1584,1583,9],[1587,1588,1585,9],[1591,1590,1589,9],[1594,1592,1589,9],[1594,1589,1597,9],[1591,1595,1597,9],[1593,1597,1595,9],[1736,1737,1738,9],[1738,1739,1735,9],[1730,1733,1732,9],[1744,1742,1741,9],[1741,1750,1746,9],[1746,1745,1741,9],[1745,1746,1747,9],[1745,1747,1743,9],[1741,1749,1750,9],[1742,1749,1741,9],[1752,1753,1748,9],[1757,1758,1755,9],[1756,1757,1755,9],[1752,1748,1757,9],[1755,1758,1759,9],[1748,1758,1757,9],[1754,1760,1751,9],[1761,1769,1764,9],[1770,1769,1761,9],[1769,1770,1771,9],[1768,1767,1771,9],[1768,1771,1770,9],[1766,1773,1763,9],[1776,1777,1778,9],[1774,1776,1779,9],[1776,1782,1777,9],[1774,1782,1776,9],[1780,1782,1774,9],[1782,1781,1777,9],[1777,1781,1775,9],[1786,1785,1783,9],[1785,1789,1784,9],[1790,1788,1787,9],[1788,1786,1783,9],[1790,1791,1792,9],[1790,1792,1788,9],[1786,1788,1792,9],[1798,1803,1794,9],[1823,1819,1821,9],[1847,1850,1851,9],[1863,1866,1862,9],[1860,1866,1863,9],[1860,1861,1867,9],[1865,1867,1866,9],[1869,1868,1872,9],[1873,1874,1872,9],[1875,1874,1873,9],[1876,1870,1875,9],[1872,1868,1873,9],[1869,1871,1868,9],[1882,1879,1881,9],[1881,1884,1882,9],[1877,1884,1881,9],[1877,1883,1884,9],[1878,1883,1877,9],[1880,1883,1878,9],[1887,1888,1886,9],[1888,1885,1886,9],[1889,1890,1891,9],[1889,1886,1890,9],[1895,1893,1891,9],[1890,1895,1891,9],[1886,1896,1890,9],[1886,1885,1896,9],[1887,1894,1885,9],[1892,1894,1887,9],[1922,1917,1923,9],[1914,1922,1920,9],[1920,1916,1921,9],[1929,1925,1928,9],[1930,1928,1931,9],[1930,1929,1928,9],[1931,1926,1933,9],[1965,1966,1968,11],[1965,1968,1969,11],[1969,1968,1970,11],[1969,1970,1972,11],[1972,1970,1974,11],[1974,1970,1975,11],[1974,1975,1976,11],[1976,1975,1977,11],[1979,1972,1974,11],[1980,1974,1976,11],[1979,1974,1980,11],[1979,1969,1972,11],[1979,1965,1969,11],[1983,1980,1994,11],[1980,1976,1984,11],[1976,1977,1984,11],[1984,1977,1986,11],[1986,1977,1987,11],[1986,1987,1988,11],[1980,1984,1994,11],[1994,1984,1986,11],[1994,1986,1988,11],[1994,1988,1993,11],[1994,1993,1995,11],[1995,1993,1992,11],[1995,1992,1991,11],[1995,1991,1990,11],[1995,1990,1996,11],[1996,1990,1989,11],[1996,1989,1982,11],[1997,1995,1996,11],[1983,1994,1995,11],[1983,1995,1997,11],[1997,1996,1998,11],[1983,1997,1998,11],[1996,1982,1981,11],[1998,1981,1965,11],[1996,1981,1998,11],[1998,1965,1979,11],[1983,1998,1980,11],[1998,1979,1980,11],[2001,2000,1999,11],[2003,2002,2001,11],[2001,2002,2000,11],[2002,2004,2000,11],[2005,2003,2001,11],[2005,2001,1999,11],[2006,2005,1999,11],[2008,2006,1999,11],[2008,2007,2006,11],[2009,2010,2007,11],[2007,2010,2006,11],[2010,2011,2006,11],[2006,2012,2005,11],[2011,2012,2006,11],[2012,2003,2005,11],[2008,2009,2007,11],[2013,2009,2008,11],[2012,2014,2003,11],[2011,2017,2012,11],[2017,2014,2012,11],[2019,2017,2011,11],[2010,2019,2011,11],[2009,2021,2010,11],[2021,2019,2010,11],[2023,2021,2009,11],[2013,2023,2009,11],[2024,2013,2008,11],[2025,2013,2024,11],[2026,2025,2024,11],[2000,2026,2024,11],[2004,2027,2000,11],[2027,2026,2000,11],[2000,2024,2008,11],[2000,2008,1999,11],[2029,2023,2013,11],[2025,2030,2013,11],[2030,2029,2013,11],[2026,2030,2025,11],[2032,2030,2026,11],[2027,2032,2026,11],[2033,2032,2027,11],[2004,2033,2027,11],[2002,2033,2004,11],[2035,2033,2002,11],[2014,2035,2003,11],[2003,2035,2002,11],[2039,2037,2038,11],[2040,2039,2041,11],[2039,2038,2042,11],[2041,2039,2042,11],[2043,2037,2039,11],[2044,2039,2040,11],[2044,2043,2039,11],[2046,2044,2045,11],[2044,2046,2043,11],[2046,2047,2043,11],[2048,2046,2049,11],[2046,2045,2049,11],[2049,2045,2050,11],[2045,2044,2050,11],[2050,2044,2051,11],[2051,2044,2052,11],[2052,2044,2040,11],[2053,2046,2048,11],[2047,2046,2053,11],[2050,2051,2018,11],[2051,2052,2015,11],[2018,2051,2015,11],[2020,2050,2018,11],[2049,2050,2020,11],[2022,2049,2020,11],[2048,2049,2022,11],[2053,2048,2022,11],[2028,2053,2022,11],[2054,2053,2028,11],[2054,2047,2053,11],[2042,2038,2055,11],[2038,2037,2055,11],[2055,2037,2056,11],[2056,2037,2057,11],[2037,2047,2057,11],[2057,2047,2054,11],[2047,2037,2043,11],[2031,2054,2028,11],[2057,2054,2031,11],[2056,2057,2031,11],[2055,2056,2034,11],[2034,2056,2031,11],[2042,2055,2034,11],[2036,2042,2034,11],[2041,2042,2036,11],[2016,2041,2036,11],[2040,2041,2016,11],[2052,2040,2015,11],[2015,2040,2016,11],[2060,2059,2061,11],[2061,2059,2058,11],[2061,2058,2062,11],[2063,2058,2064,11],[2059,2064,2058,11],[2063,2064,2065,11],[2066,2065,2064,11],[2067,2065,2066,11],[2069,2067,2066,11],[2068,2067,2069,11],[2069,2066,2070,11],[2071,2066,2064,11],[2070,2066,2071,11],[2071,2064,2072,11],[2073,2064,2059,11],[2072,2064,2073,11],[2073,2059,2060,11],[2067,2063,2065,11],[2074,2067,2068,11],[2075,2067,2074,11],[2075,2076,2067,11],[2076,2063,2067,11],[1973,2072,2073,11],[1978,2073,2060,11],[1973,2073,1978,11],[1973,2071,2072,11],[1971,2071,1973,11],[1971,2070,2071,11],[1967,2070,1971,11],[1967,2069,2070,11],[1967,2068,2069,11],[2077,2068,1967,11],[2077,2074,2068,11],[2078,2074,2077,11],[2078,2075,2074,11],[2080,2076,2075,11],[2062,2058,2081,11],[2062,2081,2082,11],[2080,2081,2076,11],[2082,2081,2080,11],[2081,2058,2063,11],[2081,2063,2076,11],[2078,2080,2075,11],[2083,2080,2078,11],[2083,2082,2080,11],[2085,2062,2082,11],[2085,2082,2083,11],[2087,2061,2062,11],[2087,2062,2085,11],[1985,2061,2087,11],[1985,2060,2061,11],[1978,2060,1985,11],[1988,1987,1993,11],[1993,2086,1992,11],[1993,1987,2086,11],[1992,2086,1991,11],[1991,2086,2084,11],[1991,2084,1990,11],[1990,2084,1989,11],[1989,2084,2079,11],[1989,2079,1982,11],[1982,2079,1981,11],[1981,2079,1966,11],[1981,1966,1965,11]],w:[0.0504,0.0302,0.1169,0.1887,0.198,0.0812,0.0812,0.2106,0.019,0,0,0,0,0,0.2783,0.2663,0.2697,0.1697,0.1975,0.1973,0.45,0.2189,0.2116,0.1438,0.3127,0.2348,0.3602,0.3947,0.5794,0.4097,0.5977,0.6463,0.4672,0.7077,0.7581,0.5974,0.8647,0.6417,0.8401,0.6751,0.7865,0.8456,0.9921,0.9686,0.6417,0.6751,0.4799,0.8647,0.9368,0.9647,0.8456,0.9974,0.9613,1,1,0.9368,1,0.8631,1,0.7894,0.7369,0.8662,0.6767,0.7758,0.6022,0.6487,0.5403,0.6396,0.6229,0.6172,0.4977,0.565,0.5586,0.4511,0.4511,0.7803,0.6767,0.6159,0.6118,0.6032,0.6517,0.6454,0.0093,0.0018,0.0227,0.0227,0,0.0398,0.039,0.197,0,0.2844,0.2843,0.2395,0.3226,0.3173,0.3176,0.3325,0.3071,0.3161,0.3185,0.3156,0.3173,0.318,0.3149,0.3045,0.3225,0.3027,0.2779,0.2846,0.1981,0.1985,0.1064,0.1071,0.036,0.036,0.0013,0.0013,0.0159,0.0159,0.0574,0.1272,0.2664,0.2601,0.4256,0.1444,0.1696,0.1731,0.2679,0.2699,0.0563,0.0798,0.2601,0.1288,0.0498,0.0662,0.5991,0.4511,0.4511,0.5563,0.5587,0.3127,0.2116,0.1221,0.5981,0.5976,0.4484,0.0723,0.5794,0.4097,0.3602,0.6463,0.7581,0.7758,0.7077,0.4672,0,0,0.1438,0.2348,0.3947,0.0504,0.0302,0.1169,0.2575,0,0,0,0.0067,0.0648,0.1731,0.175,0.2874,0.6487,0.5351,0.4977,0,0,0,0,0.0187,0.2333,0,0,0,0.0336,0.21,0,0,0,0,0,0,0,0,0,0,0.0636,0,0,0,0,0,0,0,0.1045,0.0437,0.0615,0,0,0,0,0,0.0958,0.2526,0.2165,0.2266,0,0,0,0,0,0,0,0,0.1072,0.1504,0.2085,0,0,0.1162,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0376,0,0,0,0,0.0735,0,0,0,0.2984,0.1979,0,0,0,0,0.3354,0.301,0.3033,0.2638,0,0,0,0,0,0.0007,0,0,0,0,0,0,0,0,0.2563,0.2248,0.2142,0.2398,0.3034,0.2133,0.2429,0.2935,0.3084,0.1321,0.1509,0,0.0007,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0937,0,0.1383,0.1313,0.0941,0.1567,0.0585,0.1715,0.1715,0.0161,0,0.036,0.0089,0,0.0135,0.0294,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0937,0.0941,0.1383,0.1313,0.1567,0,0,0.0585,0.1715,0.1715,0.0746,0.108,0.108,0.064,0.0519,0.037,0.0159,0.0161,0,0.0557,0.0725,0,0.036,0.0482,0.0087,0.0135,0,0,0.0294,0.0106,0.0586,0,0.0122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0573,0.0468,0,0.0509,0.0509,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.3504,0.4356,0.4085,0.3172,0.3131,0.2953,0.304,0.1457,0.0039,0.304,0.1554,0.0234,0,0.4085,0.4356,0.4502,0.3906,0.3802,0.3906,0.3125,0.3456,0.3131,0.254,0.1734,0.2953,0.1631,0.3504,0.0576,0.0325,0,0,0,0,0.1209,0,0,0,0.3078,0.2923,0,0,0,0,0.0509,0.0509,0.108,0.108,0.2787,0.3058,0.4085,0.4079,0.1021,0.2208,0.3225,0.3435,0.5656,0.5637,0.4905,0.5656,0.4413,0.4143,0.4292,0.4105,0.4413,0.3934,0.4131,0.4664,0.4143,0.4292,0.4826,0.4131,0.4826,0.4486,0.4156,0.3455,0.254,0.4105,0.3934,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0234,0.1554,0.1457,0.0039,0.1734,0.1631,0.0324,0.0576,0.3078,0.1209,0,0,0,0.4079,0.4085,0.4799,0.2787,0.2923,0.3435,0.1021,0.2208,0.3058,0.3225,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0519,0.0573,0.0468,0.0746,0.064,0.037,0.0159,0.0106,0.0725,0,0,0,0.0122,0,0.0586,0.0557,0.0482,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2047,0.1443,0.5412,0.505,0.6167,0.6154,0.5976,0.3437,0.2893,0.5162,0.3655,0.5442,0.4914,0.4995,0.558,0.5552,0.5805,0.4892,0.4253,0.4158,0.4452,0.4277,0.4593,0.6111,0.5977,0.2528,0,0.1205,0.2456,0.1402,0,0.0924,0,0,0.1571,0.1124,0.1154,0.097,0.1634,0.1626,0.2006,0.1994,0.1818,0.0208,0.0381,0.0215,0.0202,0.0009,0,0.0275,0,0,0.0339,0.0307,0,0,0,0,0,0,0,0,0,0.1521,0.1367,0.187,0.2236,0.2174,0.225,0.2072,0.1321,0.093,0.0947,0.205,0.2109,0.1366,0.1532,0.2266,0.0967,0.1143,0.2272,0.154,0.2279,0.1883,0.1554,0.1944,0.1032,0.4167,0.1827,0.0961,0.0945,0.1518,0.418,0.361,0.3928,0.2588,0.3783,0.2205,0.1665,0.1713,0.2149,0.2475,0.3262,0.2096,0.2992,0.3173,0.2986,0.2679,0.4149,0.2772,0.3184,0.4375,0.442,0.4131,0.3282,0.4508,0.3188,0.4517,0.3045,0.2944,0.2352,0.4132,0.4664,0.5091,0.3525,0.4689,0.4898,0.3628,0.4388,0.3524,0.4526,0.3263,0.3282,0.3666,0.4602,0.531,0.5326,0.3805,0.3611,0.3562,0.4634,0.4148,0.5212,0.5453,0.5438,0.5645,0.4636,0.422,0.3675,0.3805,0.4593,0.5459,0.5564,0.4896,0.3749,0.4239,0.5204,0.6008,0.4808,0.464,0.6019,0.4415,0.4818,0.5867,0.5936,0.56,0.561,0.557,0.5245,0.5654,0.5823,0.5716,0.5376,0.6482,0.6148,0.6128,0.6091,0.5823,0.4989,0.5046,0.5416,0.6318,0.5918,0.6249,0.5315,0.5986,0.5153,0.4947,0.504,0.5329,0.5864,0.5613,0.5832,0.6174,0.6274,0.6255,0.6579,0.5309,0.5465,0.6686,0.5864,0.5813,0.6206,0.4907,0.4932,0.5652,0.6408,0.6641,0.6541,0.5596,0.5523,0.5072,0.5706,0.5778,0.6356,0.5084,0.5401,0.6664,0.6965,0.5943,0.5784,0.6263,0.5455,0.6617,0.5315,0.5372,0.6041,0.6472,0.6473,0.6191,0.5867,0.5926,0.5881,0.5799,0.6241,0.5525,0.545,0.5386,0.603,0.5882,0.5628,0.5759,0.6127,0.6047,0.4825,0.5993,0.5246,0.5292,0.4393,0.456,0.4781,0.5982,0.5641,0.5675,0.5009,0.457,0.5533,0.4407,0.4112,0.5545,0.4349,0.5392,0.5737,0.4033,0.5598,0.3935,0.3497,0.5285,0.5251,0.3584,0.3497,0.5193,0.3781,0.5047,0.5146,0.5078,0.3343,0.4997,0.5024,0.4513,0.3302,0.3694,0.4927,0.4677,0.3074,0.3355,0.424,0.4399,0.3028,0.3041,0.3418,0.4054,0.4584,0.4532,0.3079,0.2899,0.4218,0.423,0.2861,0.2068,0.3768,0.4365,0.4795,0.2362,0.24,0.3836,0.3737,0.2085,0.2411,0.4092,0.3738,0.3771,0.2192,0.3553,0.3417,0.3747,0.3219,0.0964,0.1422,0.0608,0.0615,0.0584,0.5057,0.5053,0.5054,0.5416,0.6605,0.619,0.6633,0.5509,0.6127,0.5961,0.6402,0.6371,0.2553,0.2505,0.2734,0.2251,0.088,0,0,0.2016,0,0,0.2331,0.2331,0.1938,0.0934,0.133,0.2312,0.1826,0.047,0.0581,0.0554,0.0024,0.1653,0.2044,0.0094,0.2343,0.1903,0.0107,0.244,0.2441,0.1777,0.2649,0.0941,0.0913,0.3137,0.1225,0.2887,0.1232,0.2654,0.119,0.1013,0.222,0.2138,0.1003,0.3216,0.2692,0.211,0.2199,0.3673,0.3663,0.207,0.3347,0.4088,0.3949,0.2121,0.2134,0.2121,0.2064,0.2152,0.2693,0.269,0.3834,0.3736,0.3747,0.3339,0.196,0.1998,0.1989,0.267,0.4165,0.4165,0.2003,0.367,0.19,0.3514,0.1993,0.3535,0.3401,0.1853,0.4015,0.1789,0.3682,0.2515,0.3356,0.3284,0.3725,0.2323,0.2288,0.3817,0.3945,0.3938,0.3807,0.3858,0.233,0.3781,0.3743,0.354,0.4031,0.2057,0.2032,0.3055,0.4063,0.3835,0.4063,0.3471,0.2914,0.2184,0.2825,0.2149,0.207,0.2291,0.2043,0.3372,0.3484,0.3484,0.3148,0.3743,0.3481,0.1737,0.3236,0.1855,0.1695,0.1659,0.373,0.1666,0.1717,0.3288,0.3034,0.1867,0.1913,0.3937,0.3936,0.3223,0.195,0.3563,0.3417,0.2135,0.1906,0.5391,0.5037,0.6729,0.5731,0.5728,0.6312,0.6209,0.6585,0.5984,0.557,0.6611,0.5292,0.5264,0.657,0.5955,0.6281,0.6687,0.5275,0.5619,0.6872,0.5984,0.5369,0.5044,0.6014,0.4711,0.5015,0.5985,0.5934,0.4749,0.6159,0.6378,0.5515,0.483,0.6106,0.612,0.5533,0.5208,0.4937,0.6148,0.6069,0.1732,0.2059,0.2642,0.1443,0.1883,0.1197,0.1889,0.279,0.1639,0.2124,0.2855,0.0953,0.1473,0.2418,0.035,0.081,0.1569,0.2443,0.2009,0.2317,0.2674,0.1871,0.1306,0.1869,0.1032,0.1134,0.0652,0.1318,0.1786,0.1836,0.1782,0.1691,0.174,0.1409,0.1441,0.1541,0.0928,0.0692,0.173,0.0952,0.1791,0.1159,0.1032,0.156,0,0,0,0,0,0,0,0,0,0,0.0075,0,0,0.0274,0.0032,0,0,0,0,0.1993,0.183,0.3492,0.3486,0.2841,0.2748,0.3953,0.2041,0.3442,0.1694,0.1729,0.3823,0.4078,0.4118,0.2096,0.4136,0.2378,0.3727,0.2039,0.223,0.3271,0.3424,0.3176,0.3434,0.3439,0.353,0.2559,0.273,0.1839,0.179,0.1784,0.1851,0.3481,0.197,0.4076,0.1972,0.2939,0.3014,0.3739,0.3433,0.3259,0.2191,0.2227,0.2274,0.348,0.3678,0.2114,0.222,0.3701,0.3405,0.323,0.2399,0.326,0.1694,0.2753,0.3788,0.358,0.2022,0.1633,0.1954,0.39,0.18,0.1881,0.3602,0.3967,0.3602,0.1982,0.2683,0.1176,0.1186,0.2129,0.3153,0.2624,0.1425,0.1338,0.0771,0.2809,0.2375,0.2324,0.2281,0.0896,0.2417,0.088,0.0729,0.1924,0.2628,0.1714,0.218,0.2424,0.0555,0.0609,0.0834,0.0561,0.1966,0.1918,0.1952,0.2008,0.0478,0.1502,0.1501,0.0519,0.0625,0.0477,0.0366,0.5052,0.4687,0.5092,0.536,0.5805,0.6001,0.6023,0.6185,0.5467,0.5325,0.5807,0.5712,0.5243,0.5645,0.5458,0.5863,0.5388,0.3194,0.3545,0.1563,0.2553,0.3111,0.3111,0.1385,0.3247,0.1762,0.1541,0.1905,0.2972,0.1407,0.1265,0.0999,0.1941,0.3002,0.0679,0.2708,0.2733,0.3396,0.3402,0.3997,0.2044,0.1906,0.1841,0.1867,0.3923,0.3893,0.2237,0.3461,0.4262,0.3693,0.2424,0.207,0.2103,0.3708,0.188,0.1981,0.2004,0.375,0.356,0.1959,0.3852,0.1993,0.3736,0.2283,0.366,0.3885,0.2105,0.3553,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t:"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"},jaw:{v:[0.8507,-0.0914,2.2422,0.8544,-0.0903,2.2444,0.8536,-0.0905,2.2337,0.9018,-0.0546,2.2257,0.9027,-0.0524,2.2249,0.8995,-0.0567,2.2354,0.8995,-0.0567,2.2354,0.9088,-0.0643,2.2237,0.8962,-0.0716,2.2414,0.8925,-0.0664,2.2472,0.8953,-0.0632,2.2436,0.8896,-0.0654,2.2472,0.8913,-0.0775,2.2458,0.8848,-0.08,2.2447,0.9295,-0.047,2.2167,0.9235,-0.0403,2.2184,0.9232,-0.0405,2.2182,0.9047,-0.0437,2.2273,0.9032,-0.0443,2.2249,0.904,-0.0445,2.2249,0.9107,-0.0565,2.2035,0.8746,-0.08,2.2225,0.8469,-0.0897,2.2211,0.8424,-0.0967,2.2298,0.8742,-0.0874,2.2125,0.8375,-0.1006,2.2163,0.8644,-0.0853,2.2058,0.8567,-0.0881,2.1999,0.8841,-0.0655,2.1871,0.8611,-0.0923,2.1993,0.9095,-0.055,2.1909,0.9159,-0.0623,2.1879,0.8542,-0.0937,2.1902,0.8974,-0.0632,2.1785,0.918,-0.0496,2.1792,0.9224,-0.0501,2.1919,0.9222,-0.025,2.1704,0.8765,-0.0389,2.1784,0.8894,-0.0015,2.1573,0.8603,-0.0371,2.1678,0.8795,0.0001,2.1543,0.94,-0.0393,2.1698,0.9335,-0.0067,2.1588,0.9338,0.0115,2.1606,0.8765,0.0389,2.1784,0.8603,0.0371,2.1678,0.8384,0.0847,2.1814,0.9222,0.025,2.1704,0.9649,-0.0258,2.1595,0.9598,-0.0117,2.1578,0.94,0.0393,2.1698,0.9551,0.0003,2.1558,0.9596,0.0129,2.1581,0.9639,0.0064,2.1514,0.9643,-0.0064,2.1513,0.9649,0.0258,2.1595,0.974,0.0086,2.1516,0.9802,0.0211,2.1636,0.9743,-0.0075,2.1513,0.9774,-0.0267,2.1698,0.9892,0,2.1727,0.9845,-0.0052,2.1628,0.9798,-0.0245,2.1786,0.954,-0.0415,2.1737,0.9786,-0.019,2.1848,0.9777,-0.0289,2.1811,0.961,-0.0416,2.1919,0.9813,-0.0061,2.1814,0.9749,-0.0139,2.1835,0.9752,-0.0134,2.184,0.9669,-0.0315,2.1946,0.9665,-0.0227,2.1892,0.9683,-0.0215,2.1895,0.9553,-0.0288,2.1997,0.9553,-0.0288,2.1997,0.9757,0.0276,2.1708,0.9798,0.0245,2.1786,0.9744,0.0145,2.1842,0.9753,0.0133,2.1844,0.9795,0.0174,2.1846,0.9746,0.0067,2.1813,0.9755,0.0065,2.1817,0.9267,-0.0365,2.2387,0.9276,-0.0365,2.2392,0.9167,-0.0376,2.2388,0.9167,-0.0376,2.2388,0.9309,-0.0003,2.2456,0.9365,-0.0366,2.2351,0.9362,-0.0366,2.2352,0.9585,-0.0309,2.2198,0.9505,-0.0001,2.239,0.9716,-0.026,2.2112,0.9718,-0.026,2.2112,0.9831,-0.0001,2.2134,0.9801,-0.0223,2.2071,0.9803,-0.0223,2.2075,0.9869,-0.0153,2.2067,0.9886,-0.0124,2.2053,0.9899,-0.0104,2.2072,0.9905,-0.0066,2.2064,0.9907,-0.0061,2.2062,0.99,-0.0001,2.2065,0.9901,0,2.2063,0.9907,0.0061,2.2062,0.9906,0.0066,2.2065,0.9898,0.0105,2.2074,0.9888,0.0122,2.2061,0.987,0.0151,2.2079,0.9787,0.0234,2.2109,0.9784,0.0232,2.2104,0.9656,0.0279,2.2189,0.9656,0.0279,2.2188,0.9499,0.0338,2.2281,0.9495,0.0338,2.2281,0.9365,0.037,2.2354,0.9365,0.037,2.2354,0.9277,0.0365,2.2392,0.9277,0.0365,2.2392,0.9174,0.0374,2.2393,0.9174,0.0374,2.2393,0.8536,0,2.2411,0.8526,-0.0287,2.2324,0.8016,0.0001,2.1954,0.8494,-0.0288,2.2151,0.9168,-0,2.206,0.9073,0.0451,2.2294,0.9086,0.0456,2.2272,0.9074,0.0454,2.2269,0.9247,0.04,2.2181,0.924,0.0403,2.2181,0.9153,-0.0439,2.2362,0.9158,-0.0429,2.2343,0.8494,0.0288,2.2151,0.8529,0.0294,2.2322,0.9163,0.0438,2.2367,0.9158,0.0447,2.2354,0.9677,0.0005,2.1863,0.9553,0.0288,2.1997,0.9553,0.0288,2.1997,0.9667,0.0226,2.1899,0.9684,0.0214,2.1895,0.8742,0.0874,2.2125,0.8469,0.0897,2.2211,0.8718,0.0791,2.2329,0.9224,0.0501,2.1918,0.9095,0.055,2.1909,0.911,0.0566,2.2037,0.9033,0.0677,2.2359,0.8841,0.0655,2.1871,0.8611,0.0923,2.1993,0.8644,0.0853,2.2058,0.9159,0.0623,2.1879,0.918,0.0496,2.1792,0.9539,0.0415,2.1737,0.8974,0.0632,2.1785,0.8542,0.0937,2.1902,0.8918,0.0772,2.246,0.8848,0.08,2.2447,0.8424,0.0967,2.2298,0.8375,0.1006,2.2163,0.8567,0.0881,2.1999,0.8507,0.0914,2.2422,0.8544,0.0903,2.2444,0.8536,0.0905,2.2337,0.919,0.0608,2.2197,0.8896,0.0654,2.2473,0.8896,0.0654,2.2473,0.8954,0.0626,2.2442,0.8985,0.0615,2.2422,0.9016,0.0573,2.2367,0.9033,0.0563,2.2271,0.9068,0.0508,2.2268,0.9316,0.046,2.2157,0.9777,0.0289,2.1811,0.9598,0.042,2.1924,0.9669,0.0315,2.1946,0.8858,0.0983,2.2623,0.8906,0.0661,2.2509,0.9061,0.0801,2.262,0.9159,0.0531,2.2498,0.9267,0.0469,2.238,0.9653,0.0369,2.2161,0.921,0.0752,2.2544,0.9261,0.0615,2.2466,0.9365,0.0605,2.2417,0.9596,0.0494,2.2328,0.9706,0.0454,2.2173,0.9592,0.0446,2.2749,0.955,0.039,2.2848,0.9457,0.0625,2.2888,0.9598,0.05,2.2658,0.9359,0.0742,2.2643,0.9964,0.0419,2.251,0.9744,0.0527,2.2621,0.9648,0.0544,2.2363,0.9763,0.0555,2.2445,0.9496,0.0524,2.2558,0.9911,0.0473,2.2266,0.9988,0.0451,2.238,1.0022,0.0352,2.2445,1.006,0.0251,2.2547,0.992,0.029,2.2616,0.9993,0.0145,2.2667,0.9809,0.0179,2.2737,1.0142,0.0217,2.2437,1.0049,0.0287,2.2217,1.0121,0.0264,2.2257,1.0195,0.0115,2.2234,1.0091,0.0131,2.2479,0.9949,-0.0129,2.2693,1.018,0.0033,2.2572,1.0174,0.0066,2.2385,1.0145,-0.0088,2.2536,1.0181,-0.0147,2.2208,1.0065,-0.0151,2.2096,0.9996,-0.0146,2.2133,1.0016,-0.0255,2.2122,1.0162,-0.0186,2.2393,1.0091,-0.0131,2.2474,1.0061,-0.025,2.2531,0.9945,-0.0265,2.2591,0.978,-0.0277,2.2712,1.0111,-0.0283,2.233,1.0015,-0.0341,2.2438,0.9764,-0.0184,2.274,0.9879,-0.0462,2.2235,0.9776,-0.0436,2.2213,0.9951,-0.0341,2.2145,0.9991,-0.0421,2.2377,0.9963,-0.0411,2.2518,1.0048,-0.0275,2.2207,0.9575,-0.0298,2.2778,0.9609,-0.0201,2.2841,0.9549,-0.0385,2.283,0.9447,-0.048,2.2917,0.9445,-0.0639,2.2872,0.9156,-0.0793,2.2811,0.929,-0.0459,2.2965,0.9372,-0.0342,2.2978,0.923,-0.0522,2.3032,0.9054,-0.0633,2.3137,0.9099,-0.0721,2.3031,0.9156,-0.0514,2.2495,0.892,-0.0652,2.2504,0.8856,-0.0985,2.2622,0.9296,-0.0468,2.2361,0.9391,-0.0711,2.2649,0.9072,-0.0727,2.2446,0.9234,-0.0655,2.2478,0.938,-0.0578,2.2394,0.957,-0.0447,2.2299,0.9439,-0.0553,2.2474,0.9588,-0.0505,2.2642,0.9591,-0.0441,2.2725,0.9713,-0.0351,2.2101,0.9702,-0.0455,2.2183,0.9675,-0.0517,2.2351,0.9665,-0.054,2.2569,0.9787,-0.0544,2.2433,0.9776,-0.0475,2.2634,0.9858,-0.0253,2.2054,0.9874,-0.0353,2.208,0.9969,-0.011,2.2066,0.994,-0.0251,2.2102,0.916,0.0784,2.2843,0.8929,0.0915,2.3011,0.9102,0.0721,2.3029,0.8347,0.1115,2.293,0.8662,0.1002,2.2531,0.8227,0.1006,2.2518,0.929,0.0458,2.2965,0.9451,0.0479,2.2925,0.9232,0.0519,2.3033,0.9053,0.0633,2.3138,0.9792,0.0084,2.2812,0.9566,0.0306,2.2782,0.9609,0.0196,2.2847,0.9694,0.0294,2.2764,1.0094,0.0148,2.2089,1.0164,-0.0033,2.2106,1.001,0.0107,2.2133,0.9989,0.0228,2.2115,0.9968,0.011,2.2066,0.9995,0.0298,2.2136,0.9939,0.0227,2.2119,0.9863,0.0365,2.2087,0.9844,0.0266,2.2077,0.9865,0.0458,2.2217,0.9777,0.0445,2.2212,0.8662,-0.1002,2.2531,0.8227,-0.1006,2.2518,0.8347,-0.1115,2.293,0.8929,-0.0915,2.3011,0.9359,-0.0199,2.3575,0.9382,-0.0054,2.3386,0.9284,-0.0183,2.3566,0.9216,-0.0112,2.3596,0.9406,-0.0016,2.3451,0.9249,-0.0019,2.3764,0.9256,0.0103,2.3544,0.8925,-0.0147,2.3836,0.9182,-0.0028,2.3758,0.9069,-0.0008,2.3873,0.8948,0.0131,2.382,0.9088,0.0164,2.3745,0.9171,0.021,2.3784,0.9269,0.0195,2.3566,0.8843,0.0206,2.3885,0.8984,-0.0026,2.399,0.8919,-0.0062,2.3917,0.8857,-0.0023,2.3969,0.8818,0.0152,2.3916,0.9086,-0.0167,2.3744,0.9046,-0.0283,2.3691,0.8957,-0.0302,2.3902,0.8853,-0.0248,2.3881,0.8652,-0.0014,2.4098,0.8713,-0.017,2.3924,0.8818,-0.0194,2.3919,0.8759,-0.0308,2.3946,0.8636,-0.0048,2.4034,0.8673,-0.0302,2.4005,0.8549,-0.0116,2.3969,0.8547,-0.0176,2.3943,0.8595,-0.0225,2.4088,0.8619,-0.0285,2.3938,0.8385,-0.0188,2.3948,0.8224,-0.0113,2.3989,0.8216,-0.024,2.3945,0.8359,-0.0224,2.3958,0.845,-0.0231,2.403,0.8638,-0.0352,2.3925,0.8492,-0.0407,2.3851,0.8579,-0.0538,2.3857,0.8592,-0.0415,2.3891,0.8617,-0.0466,2.3925,0.8475,-0.0268,2.3965,0.8456,-0.0359,2.4007,0.8449,-0.0353,2.3887,0.8632,-0.0536,2.3895,0.8669,-0.0434,2.3845,0.8584,-0.0566,2.3754,0.8606,-0.0744,2.3776,0.8478,-0.0591,2.3936,0.8613,-0.073,2.3706,0.8862,-0.0601,2.3655,0.897,-0.0479,2.3656,0.8911,-0.0471,2.3743,0.8846,-0.0417,2.3806,0.9068,-0.0464,2.3714,0.9167,-0.0361,2.3511,0.9326,-0.033,2.3429,0.9302,-0.0368,2.3517,0.8952,-0.0589,2.3682,0.8688,-0.0811,2.3424,0.842,-0.088,2.3588,0.8172,-0.0852,2.3747,0.9086,-0.0522,2.3513,0.928,-0.0439,2.3417,0.9345,-0.0244,2.3375,0.947,-0.0035,2.3421,0.9503,-0.0006,2.3269,0.9403,-0.0139,2.3373,0.9414,-0.029,2.3295,0.9318,-0.0334,2.3297,0.9406,-0.0342,2.3245,0.9508,-0.0171,2.3373,0.9497,-0.0082,2.3229,0.9404,-0.0196,2.3317,0.9466,-0.0284,2.3334,0.9468,-0.0172,2.3258,0.9532,-0.0214,2.3141,0.9592,-0.0163,2.3027,0.9607,-0.0085,2.293,0.96,-0.0241,2.298,0.964,-0.0025,2.3136,0.9572,-0.0165,2.2949,0.9435,-0.0264,2.2953,0.9383,-0.0398,2.3071,0.9315,-0.0501,2.3152,0.9239,-0.0547,2.3122,0.9666,0,2.29,0.9662,0.0001,2.2902,0.9658,0.0048,2.2968,0.958,0.0151,2.2951,0.9458,0.0249,2.2949,0.938,0.0322,2.2977,0.9453,0.0482,2.3139,0.9529,0.0369,2.3218,0.9486,0.0119,2.3244,0.9601,0.018,2.3004,0.9527,0.0204,2.3142,0.9404,0.0187,2.3319,0.9465,0.026,2.3341,0.9411,0.0276,2.3301,0.9406,0.0337,2.3246,0.9505,0.0142,2.3383,0.9318,0.0334,2.3298,0.9393,0.015,2.3376,0.9279,0.0436,2.342,0.9329,0.0527,2.3382,0.9367,0.0435,2.3112,0.9149,0.0333,2.3048,0.9226,0.0668,2.3311,0.9239,0.054,2.3127,0.9044,0.0588,2.3268,0.9172,0.0359,2.3507,0.9189,0.0266,2.3541,0.9087,0.0524,2.351,0.8924,0.0552,2.3665,0.8975,0.0628,2.3448,0.9005,0.0628,2.3301,0.8759,0.0689,2.3614,0.8983,0.0451,2.3657,0.8919,0.0429,2.373,0.9053,0.044,2.3735,0.8811,0.0346,2.3802,0.8605,0.0672,2.3761,0.8587,0.056,2.3748,0.863,0.0484,2.3899,0.8705,0.0355,2.3839,0.885,0.03,2.378,0.858,0.05,2.3857,0.859,0.0422,2.3926,0.8594,0.0427,2.3942,0.8553,0.04,2.3891,0.884,0.0341,2.383,0.8865,0.0333,2.3812,0.8488,0.041,2.3853,0.8433,0.0351,2.3895,0.8611,0.0314,2.392,0.8726,0.0265,2.3978,0.8614,0.0271,2.396,0.8445,0.0317,2.3995,0.8493,0.0305,2.4023,0.8424,0.0266,2.4008,0.8545,0.0176,2.3942,0.8368,0.0196,2.3953,0.8451,0.019,2.4031,0.8175,0.029,2.3951,0.8138,0.0396,2.3881,0.8301,0.0412,2.3892,0.8176,0.0355,2.4086,0.8218,0.0206,2.3937,0.8251,0.0155,2.4025,0.8225,0.0146,2.3956,0.8385,0.0163,2.3948,0.8438,0.0029,2.4035,0.8554,0.0127,2.3977,0.8716,0.0148,2.3924,0.8577,0.0171,2.4091,0.8645,0.0043,2.4,0.9047,0.028,2.3679,0.8967,0.0249,2.3899,0.891,0.0351,2.3739,0.9397,0.0024,2.3369,0.9377,0.0158,2.3488,0.9355,0.0168,2.3591,0.9299,0.0341,2.3532,0.9342,0.0234,2.3377,0.942,0.0085,2.335,0.9435,-0.0021,2.3456,0.9434,-0.0021,2.3459,0.9477,0.001,2.343,0.9757,-0.0116,2.2819,0.9732,-0.0001,2.2876,0.7717,0.0566,2.3855,0.792,0.044,2.3846,0.7707,0.0507,2.3739,0.7501,0.0457,2.366,0.7678,0.0404,2.387,0.7288,0.0408,2.3907,0.7638,0.0275,2.3868,0.7196,0.0369,2.384,0.749,0.0585,2.3742,0.7506,0.0555,2.3619,0.7395,0.0631,2.3522,0.7203,0.0426,2.3829,0.7364,0.0412,2.3681,0.7338,0.0591,2.3611,0.7103,0.044,2.3709,0.7095,0.0445,2.3536,0.7366,0.0333,2.3721,0.6986,0.0449,2.3673,0.7115,0.0307,2.3553,0.7309,0.0501,2.3534,0.7262,0.0263,2.3666,0.7087,0.0213,2.3546,0.688,0.0267,2.3448,0.7009,0.0235,2.3643,0.7018,0.0246,2.3398,0.6887,0.0106,2.3336,0.686,0.0032,2.344,0.6983,0.0403,2.3303,0.7125,0.058,2.3366,0.7092,0.0575,2.3268,0.7146,0.0636,2.3557,0.7059,0.0653,2.3345,0.714,0.0648,2.3388,0.6972,0.0647,2.3147,0.6983,0.0619,2.3219,0.713,0.064,2.33,0.7315,0.0593,2.3532,0.726,0.08,2.3527,0.7431,0.0717,2.3431,0.7724,0.0634,2.3729,0.7741,0.0731,2.3699,0.7654,0.0775,2.3556,0.7732,0.0873,2.3415,0.7974,0.0987,2.3435,0.7836,0.0544,2.3795,0.7774,0.081,2.3545,0.7751,0.0941,2.3584,0.7934,0.0845,2.3584,0.7983,0.0733,2.3704,0.7708,0.0752,2.3802,0.7812,0.0736,2.3868,0.7966,0.0881,2.3747,0.8369,0.0651,2.3792,0.8389,0.0748,2.3803,0.8226,0.0705,2.3765,0.811,0.0639,2.384,0.812,0.0498,2.3859,0.818,0.081,2.3756,0.8535,0.0865,2.3563,0.8766,0.0797,2.3221,0.8435,0.0556,2.3888,0.8478,0.0531,2.3935,0.8219,0.0644,2.3979,0.837,0.0455,2.3966,0.8353,0.0451,2.3877,0.8138,0.0486,2.3962,0.8103,0.0669,2.3937,0.7992,0.0479,2.3918,0.7937,0.0493,2.3901,0.797,0.0317,2.397,0.8016,0.0343,2.4026,0.7851,0.0227,2.3909,0.806,0.0229,2.39,0.7711,0.0375,2.4015,0.7856,0.0165,2.3921,0.7632,0.0191,2.4014,0.8067,0.0045,2.3981,0.8036,0.0179,2.3931,0.79,0.0092,2.3947,0.7649,0.0149,2.3881,0.7626,0.0229,2.3863,0.7633,0.0065,2.3899,0.7785,0.0064,2.401,0.7785,-0.0009,2.4134,0.7766,0,2.4054,0.7534,-0.0011,2.4081,0.7808,-0.0101,2.3946,0.7851,-0.0228,2.3911,0.8055,-0.0235,2.3913,0.7633,-0.0079,2.39,0.7559,-0.0009,2.3932,0.7648,-0.0169,2.3878,0.7127,-0.0018,2.3909,0.7118,0.0011,2.3878,0.7255,0.0053,2.3768,0.7233,-0.003,2.3766,0.7435,0.0211,2.3889,0.7462,0.0218,2.375,0.7178,0.0239,2.374,0.727,0.0191,2.3662,0.7286,-0.0092,2.3766,0.7006,-0.0004,2.3675,0.7101,0.0055,2.3595,0.7074,-0.0036,2.359,0.727,-0.0196,2.3662,0.7088,-0.0219,2.3546,0.7013,-0.026,2.3641,0.6826,-0.004,2.3418,0.6906,-0.0117,2.3354,0.7004,-0.0212,2.3408,0.688,-0.0303,2.3449,0.71,-0.0289,2.355,0.727,-0.0283,2.3669,0.7178,-0.0275,2.3739,0.6985,-0.0476,2.3673,0.7104,-0.0463,2.371,0.7112,-0.0373,2.3568,0.7109,-0.0473,2.3541,0.7377,-0.0434,2.3646,0.6977,-0.029,2.3359,0.704,-0.045,2.3452,0.7401,-0.0314,2.3734,0.7382,-0.0464,2.3738,0.6983,-0.0438,2.3299,0.7684,-0.0444,2.3774,0.7093,-0.0576,2.3267,0.7059,-0.0653,2.3345,0.7126,-0.058,2.3366,0.7319,-0.0551,2.3526,0.7671,-0.042,2.3878,0.7942,-0.0435,2.3853,0.7732,-0.0401,2.4018,0.7968,-0.0348,2.397,0.7146,-0.0636,2.3557,0.7493,-0.049,2.3648,0.714,-0.0648,2.3388,0.713,-0.064,2.33,0.719,-0.0722,2.3298,0.7399,-0.0642,2.3504,0.7269,-0.0782,2.3246,0.7431,-0.0759,2.3431,0.7259,-0.0831,2.3527,0.7758,-0.0768,2.3693,0.7724,-0.0642,2.3729,0.7234,-0.0914,2.3197,0.7369,-0.083,2.3188,0.7748,-0.0894,2.3395,0.7734,-0.0834,2.3492,0.7678,-0.0783,2.3562,0.722,-0.0861,2.3105,0.7759,-0.097,2.3556,0.7938,-0.086,2.3577,0.7936,-0.0937,2.3739,0.7994,-0.0799,2.3709,0.7972,-0.0988,2.3435,0.7617,-0.0944,2.3186,0.7812,-0.0774,2.3866,0.7709,-0.0805,2.3802,0.7812,-0.0612,2.3804,0.7718,-0.0541,2.3736,0.7846,-0.0498,2.3811,0.7937,-0.0493,2.3901,0.7992,-0.0479,2.3918,0.8119,-0.0499,2.3858,0.7717,-0.0567,2.3855,0.8114,-0.0676,2.3836,0.8222,-0.0699,2.3979,0.8104,-0.0732,2.3937,0.8434,-0.0597,2.3888,0.8228,-0.0723,2.3765,0.837,-0.0663,2.3793,0.8389,-0.0799,2.3794,0.8247,0.0924,2.3278,0.8387,0.0977,2.3204,0.8043,0.1019,2.3122,0.8086,0.1078,2.2975,0.8292,0.0906,2.3493,0.8204,0.0954,2.236,0.7916,0.1092,2.2571,0.7943,0.0991,2.2209,0.8021,0.0984,2.2255,0.8206,0.0961,2.236,0.7889,0.1039,2.2131,0.7783,0.1053,2.2374,0.7797,0.1081,2.2006,0.7797,0.1081,2.2006,0.76,0.1152,2.25,0.7666,0.1123,2.2768,0.7622,0.1347,2.2398,0.7464,0.1146,2.2497,0.7243,0.1125,2.2484,0.7471,0.1295,2.2448,0.7516,0.1155,2.2345,0.7629,0.0947,2.3186,0.7391,0.0946,2.3132,0.721,0.101,2.2719,0.7008,0.0714,2.315,0.7194,0.0716,2.3297,0.7295,0.0767,2.3245,0.7353,0.081,2.3188,0.6909,0.0904,2.2785,0.6894,0.0616,2.3109,0.6893,0.0767,2.3147,0.7235,0.0882,2.3208,0.7207,0.083,2.3118,0.7041,0.089,2.3004,0.685,0.0789,2.2814,0.6845,0.083,2.294,0.6725,0.0925,2.2826,0.6851,0.0654,2.2866,0.6695,0.0707,2.2702,0.6968,0.0757,2.3046,0.6881,0.0697,2.3066,0.6741,0.0601,2.2877,0.6674,0.0525,2.2849,0.6665,0.0582,2.2729,0.6419,0.0689,2.2759,0.6466,0.0652,2.2936,0.6577,0.0381,2.2816,0.6423,0.0485,2.256,0.666,0.0452,2.2879,0.6444,0.0363,2.2722,0.6862,0.0367,2.3153,0.6647,0.0393,2.2992,0.6655,0.06,2.3039,0.682,0.054,2.3186,0.6434,-0,2.3105,0.6203,0,2.2993,0.6369,0.0132,2.2847,0.6539,0.0095,2.3137,0.675,0.0174,2.315,0.6916,0.0253,2.3229,0.6723,0.0186,2.3028,0.6601,0.0229,2.3011,0.6234,-0.002,2.2757,0.6353,0.022,2.2739,0.6655,0.0271,2.3015,0.6263,0,2.2699,0.6355,0.0262,2.2867,0.6358,0.0338,2.2846,0.6353,0.025,2.2636,0.6279,0.0314,2.2706,0.5968,-0.0004,2.2531,0.6361,-0.0226,2.2734,0.6226,0.0428,2.2444,0.5895,0.0048,2.2325,0.6018,-0.0128,2.2451,0.6354,-0.025,2.2636,0.6444,-0.0363,2.2722,0.6418,-0.049,2.2553,0.6678,-0.0575,2.2848,0.6703,-0.0665,2.2741,0.6848,-0.069,2.2863,0.6576,-0.0382,2.2817,0.6663,-0.045,2.2886,0.6465,-0.0615,2.2622,0.6402,-0.0743,2.2742,0.5646,-0.0285,2.1993,0.5787,-0.0263,2.2196,0.5971,-0.0157,2.2302,0.5949,-0.0478,2.2061,0.5949,-0.0478,2.2061,0.6174,-0.0456,2.2233,0.6174,-0.0456,2.2233,0.6223,-0.0424,2.2444,0.6441,-0.07,2.2515,0.684,-0.0826,2.2789,0.6529,-0.0763,2.2625,0.6292,-0.0605,2.2297,0.6292,-0.0605,2.2297,0.6305,-0.0749,2.2145,0.6305,-0.0749,2.2145,0.6896,-0.0931,2.2758,0.6857,-0.0867,2.2676,0.6702,-0.0849,2.2617,0.627,-0.0966,2.1947,0.5993,-0.0922,2.1844,0.6095,-0.0883,2.1973,0.5963,-0.0934,2.1809,0.585,-0.1186,2.1734,0.5803,-0.1114,2.1509,0.5825,-0.1031,2.1536,0.5825,-0.1031,2.1536,0.5647,-0.1191,2.1342,0.6631,-0.1087,2.1979,0.5659,-0.1339,2.1489,0.5774,-0.0905,2.1689,0.575,-0.1415,2.1394,0.6328,-0.1287,2.1615,0.577,-0.1418,2.1189,0.5716,-0.1361,2.129,0.5845,-0.1579,2.1019,0.5781,0.2347,2.0325,0.5843,0.2531,2.0224,0.5511,0.285,2.0023,0.5856,0.2713,2.0116,0.5856,0.2713,2.0116,0.6201,0.2658,2.0183,0.6199,0.2644,2.0159,0.6199,0.2644,2.0159,0.6238,0.2421,2.0305,0.6289,0.2072,2.0433,0.6289,0.2072,2.0433,0.5695,0.2241,2.048,0.5672,0.2071,2.0639,0.5914,0.1945,2.079,0.6492,0.1602,2.1015,0.6632,0.1943,2.0746,0.6632,0.1943,2.0746,0.5737,-0.0135,2.2211,0.6078,0.029,2.2239,0.5787,0.0263,2.2195,0.5737,0.0135,2.2211,0.5646,0.0285,2.1993,0.6174,0.0455,2.2234,0.6174,0.0455,2.2234,0.6292,0.0604,2.2297,0.6292,0.0604,2.2297,0.5968,0.0473,2.2086,0.5968,0.0473,2.2086,0.5719,0.0422,2.1964,0.5825,0.1031,2.1536,0.5825,0.1031,2.1536,0.577,0.0901,2.1698,0.5655,0.0598,2.1751,0.5655,0.0598,2.1751,0.5841,0.0509,2.1881,0.5841,0.0509,2.1881,0.5995,0.0921,2.1846,0.5978,0.0942,2.1864,0.5803,0.1114,2.1509,0.5647,0.1191,2.1342,0.577,0.1418,2.1189,0.5716,0.1361,2.129,0.585,0.1186,2.1734,0.5659,0.1339,2.1489,0.575,0.1415,2.1394,0.5845,0.1579,2.1019,0.5741,0.1659,2.0848,0.6247,0.1659,2.1058,0.7175,-0.0392,2.384,0.7306,-0.0374,2.3778,0.7277,-0.044,2.3906,0.7472,-0.0215,2.3761,0.7645,-0.0286,2.3871,0.7574,-0.042,2.3998,0.7627,-0.0244,2.3863,0.7435,-0.0264,2.3889,0.7631,-0.0252,2.4015,0.8183,-0.0305,2.3956,0.8013,-0.0409,2.4024,0.8137,-0.0408,2.3885,0.8232,-0.0402,2.3911,0.8071,-0.0237,2.4018,0.8034,-0.0178,2.3941,0.8216,-0.0009,2.4135,0.7972,-0.0078,2.3974,0.8139,-0.0018,2.4059,0.8002,-0.0013,2.4108,0.7916,-0.0245,2.4024,0.7916,0.0217,2.4023,0.8402,-0.0041,2.4073,0.8088,0.0218,2.3991,0.8559,-0.0023,2.4103,0.833,-0.043,2.3912,0.8359,-0.0473,2.396,0.8359,-0.0472,2.3959,0.8324,-0.0446,2.388,0.8141,-0.0488,2.3959,0.7513,-0.0566,2.3613,0.7338,-0.0591,2.3611,0.749,-0.0585,2.3742,0.8204,-0.0954,2.236,0.8206,-0.0961,2.236,0.7943,-0.0991,2.2209,0.8021,-0.0984,2.2255,0.7889,-0.1039,2.2131,0.8387,-0.0977,2.3204,0.8086,-0.1078,2.2975,0.7783,-0.1053,2.2374,0.7797,-0.1081,2.2006,0.7797,-0.1081,2.2006,0.7656,-0.103,2.223,0.7573,-0.1105,2.1886,0.7573,-0.1105,2.1886,0.7519,-0.1083,2.205,0.7468,-0.1259,2.197,0.7485,-0.1173,2.221,0.7402,-0.1224,2.2177,0.76,-0.1152,2.25,0.7916,-0.1092,2.2571,0.7596,-0.1086,2.2263,0.7552,-0.1207,2.2075,0.7666,-0.1123,2.2768,0.7622,-0.1347,2.2398,0.7644,-0.1133,2.2349,0.7453,-0.115,2.2491,0.7471,-0.1295,2.2448,0.8043,-0.1018,2.3123,0.8247,-0.0924,2.3278,0.7516,-0.1155,2.2345,0.7399,-0.1259,2.2309,0.7592,-0.1217,2.224,0.7191,-0.1223,2.2061,0.7437,-0.1242,2.2411,0.726,-0.1364,2.2169,0.725,-0.1278,2.215,0.7215,-0.1185,2.2281,0.7088,-0.1246,2.2185,0.697,-0.142,2.196,0.6963,-0.1294,2.1969,0.7012,-0.1074,2.2201,0.6795,-0.1189,2.1976,0.6818,-0.1359,2.1861,0.6987,-0.133,2.1878,0.7094,-0.133,2.1921,0.6906,-0.1349,2.1807,0.7093,-0.1459,2.1822,0.7035,-0.1356,2.1781,0.717,-0.131,2.178,0.7228,-0.1347,2.149,0.7082,-0.1453,2.1295,0.7324,-0.122,2.1643,0.7324,-0.122,2.1643,0.7456,-0.1143,2.1827,0.744,-0.1353,2.1859,0.7318,-0.1198,2.1876,0.7442,-0.1131,2.1749,0.7442,-0.1131,2.1749,0.5574,-0.1864,2.0722,0.5741,-0.1659,2.0848,0.5914,-0.1945,2.079,0.6247,-0.1659,2.1058,0.6634,-0.1349,2.1582,0.6492,-0.1602,2.1015,0.6739,-0.1485,2.1269,0.6859,-0.1592,2.1016,0.5672,-0.2071,2.0639,0.6833,-0.1633,2.0991,0.6632,-0.1943,2.0746,0.6632,-0.1943,2.0746,0.6289,-0.2072,2.0433,0.6289,-0.2072,2.0433,0.5695,-0.2241,2.048,0.5781,-0.2347,2.0325,0.5843,-0.2531,2.0224,0.6201,-0.2658,2.0183,0.6238,-0.2421,2.0305,0.6199,-0.2644,2.0159,0.6199,-0.2644,2.0159,0.5868,-0.2702,2.0113,0.5856,-0.2713,2.0116,0.5511,-0.285,2.0023,0.5748,0.3487,1.9404,0.5919,0.3465,1.9388,0.582,0.3376,1.9544,0.5981,0.362,1.9363,0.5605,0.3099,1.9855,0.5549,0.2986,1.9938,0.5852,0.2951,1.9902,0.5825,0.3167,1.9761,0.5891,0.3437,1.9669,0.619,0.3271,1.9518,0.6005,0.3527,1.9457,0.6057,0.3564,1.9323,0.5634,0.3323,1.9751,0.6192,0.3314,1.9483,0.6293,0.33,1.9213,0.6185,0.3425,1.9307,0.6123,0.3491,1.9431,0.7011,0.2451,1.9468,0.7011,0.2451,1.9468,0.6859,0.2754,1.9415,0.6837,0.2937,1.9275,0.6809,0.2501,1.9791,0.6809,0.2499,1.9788,0.6523,0.3016,1.9447,0.6433,0.275,1.9897,0.6484,0.3264,1.9407,0.644,0.3227,1.9302,0.6138,0.3063,1.9739,0.5856,0.2852,2.0016,0.7993,-0.0809,1.9457,0.8149,-0.0417,1.925,0.81,-0.0899,1.91,0.7932,-0.0598,2.0241,0.7924,-0.0923,2.0514,0.7891,-0.1168,1.9686,0.7907,-0.1273,1.9324,0.7616,0.2079,1.915,0.7355,0.2279,1.9153,0.7907,0.1273,1.9324,0.7634,0.1671,1.959,0.7391,0.1983,1.9575,0.7208,0.2237,1.9521,0.81,0.0899,1.91,0.8149,0.0462,1.925,0.8176,0,1.9116,0.8067,-0.0373,1.9726,0.8048,0.0031,2.0018,0.8067,0.0373,1.9726,0.7923,0.0628,2.0226,0.7984,0.0759,2.0973,0.7924,0.0923,2.0514,0.7815,0.0963,2.1532,0.7667,0.1079,2.0954,0.7891,0.1168,1.9686,0.7648,0.1296,2.0098,0.7993,0.0809,1.9457,0.7454,0.1213,2.1101,0.7408,0.1377,2.0288,0.7315,0.1799,1.997,0.7153,0.1777,2.034,0.7317,0.1565,2.0683,0.7244,0.1246,2.0867,0.7571,0.1072,2.157,0.7026,0.1746,2.0637,0.7162,0.1422,2.1064,0.7319,0.1328,2.129,0.7939,0.0969,2.1782,0.8099,0.0928,2.1958,0.7228,0.1347,2.149,0.7082,0.1453,2.1296,0.7324,0.122,2.1643,0.7324,0.122,2.1643,0.7442,0.1131,2.1749,0.7442,0.1131,2.1749,0.7573,0.1105,2.1886,0.7573,0.1105,2.1886,0.822,0.0819,2.2047,0.8389,0.0822,2.2065,0.8285,0.0729,2.1867,0.8194,0.0833,2.1809,0.8436,0.0895,2.2355,0.8357,0.0892,2.218,0.8448,0.0892,2.2059,0.8295,0.0965,2.1974,0.8389,0.0309,2.1575,0.8385,0,2.1506,0.825,0,2.1338,0.8389,-0.0309,2.1575,0.816,-0.0214,2.1345,0.811,-0.0395,2.1417,0.8138,-0.0671,2.1598,0.8103,-0.0796,2.1488,0.816,0.0214,2.1345,0.8072,-0.0756,2.1208,0.8108,-0.048,2.1118,0.8206,0,2.1034,0.811,0.0395,2.1417,0.8138,0.0671,2.1598,0.8236,-0.0272,2.0974,0.8108,0.048,2.1118,0.8236,0.0272,2.0974,0.8173,0.0053,2.0641,0.8113,-0.027,2.0733,0.7984,-0.0759,2.0973,0.7815,-0.0963,2.1532,0.8103,0.0796,2.1488,0.8072,0.0756,2.1208,0.6839,-0.2947,1.9275,0.6524,-0.3017,1.9448,0.6439,-0.324,1.9313,0.645,-0.3311,1.9443,0.6047,-0.3022,1.9829,0.6429,-0.274,1.9934,0.5853,-0.2849,2.0012,0.6191,-0.3271,1.9518,0.6299,-0.33,1.9213,0.686,-0.2757,1.9416,0.6809,-0.2501,1.9791,0.6809,-0.2499,1.9788,0.7011,-0.2451,1.9468,0.7011,-0.2451,1.9468,0.6536,-0.2564,2.0031,0.6535,-0.2566,2.0034,0.569,-0.3348,1.9577,0.5808,-0.3437,1.946,0.5966,-0.3469,1.9516,0.6194,-0.3314,1.9483,0.5805,-0.3485,1.9302,0.5777,-0.3608,1.932,0.5719,-0.348,1.942,0.5881,-0.3604,1.9415,0.6121,-0.3489,1.9434,0.6191,-0.3425,1.9307,0.5995,-0.355,1.9366,0.5734,-0.3138,1.9772,0.585,-0.295,1.9902,0.5645,-0.342,1.9666,0.5549,-0.2986,1.9938,0.7315,-0.1799,1.997,0.6777,-0.1978,2.0254,0.7319,-0.1328,2.129,0.7162,-0.1422,2.1064,0.7026,-0.1746,2.0637,0.7208,-0.2237,1.9521,0.7391,-0.1983,1.9575,0.7634,-0.1671,1.959,0.7616,-0.2079,1.915,0.7355,-0.2279,1.9153,0.7667,-0.1079,2.0954,0.7648,-0.1296,2.0098,0.7408,-0.1377,2.0288,0.7454,-0.1213,2.1101,0.7939,-0.0969,2.1782,0.7571,-0.1072,2.157,0.7244,-0.1246,2.0867,0.7317,-0.1565,2.0683,0.7153,-0.1777,2.034,0.8194,-0.0833,2.1809,0.8285,-0.0729,2.1867,0.8384,-0.0847,2.1814,0.822,-0.0818,2.2047,0.8099,-0.0928,2.1958,0.8295,-0.0965,2.1974,0.8436,-0.0895,2.2355,0.8357,-0.0892,2.218,0.8389,-0.0822,2.2065,0.8448,-0.0892,2.2059,0.6535,0.2566,2.0034,0.6536,0.2564,2.0031,0.6777,0.1978,2.0254,0.6859,0.1592,2.1016,0.6833,0.1633,2.0991,0.5574,0.1864,2.0722,0.6634,0.1349,2.1582,0.6739,0.1485,2.1269,0.7318,0.1198,2.1876,0.7191,0.1223,2.2061,0.7094,0.133,2.1921,0.717,0.131,2.178,0.7093,0.1459,2.1822,0.7035,0.1356,2.1781,0.6906,0.1349,2.1807,0.7468,0.1259,2.197,0.7456,0.1143,2.1827,0.744,0.1353,2.1859,0.7656,0.103,2.223,0.7519,0.1083,2.205,0.7485,0.1173,2.221,0.7402,0.1224,2.2177,0.7399,0.1259,2.2309,0.7552,0.1207,2.2075,0.726,0.1364,2.2169,0.725,0.1278,2.215,0.7231,0.1191,2.2274,0.7437,0.1242,2.2411,0.7088,0.1246,2.2185,0.7592,0.1217,2.224,0.7596,0.1086,2.2263,0.7644,0.1133,2.2349,0.7016,0.1072,2.2202,0.6887,0.1046,2.2213,0.6852,0.085,2.2693,0.6707,0.0953,2.2368,0.6553,0.0738,2.2603,0.644,0.0666,2.2499,0.6472,0.0592,2.2625,0.6963,0.1294,2.1969,0.697,0.142,2.196,0.6818,0.1359,2.1861,0.6795,0.1189,2.1976,0.6492,0.1124,2.1842,0.626,0.0971,2.1939,0.6305,0.0742,2.2145,0.6305,0.0742,2.2145,0.6987,0.133,2.1878,0.5655,-0.0598,2.1751,0.5774,-0.0676,2.1822,0.5768,-0.0674,2.1823,0.5839,-0.0764,2.1789,0.6001,0.0762,2.2166,0.5841,0.0764,2.1787,0.5975,0.0675,2.2031,0.5753,0.0742,2.2115,0.5819,0.0773,2.2211,0.5768,0.0674,2.1824,0.5779,0.0676,2.1819,0.5871,0.0639,2.191,0.5915,0.0603,2.2077,0.5966,0.0572,2.2093,0.6057,0.0733,2.2312,0.6025,0.0612,2.2272,0.5835,-0.0521,2.1887,0.584,-0.0509,2.1879,0.6315,0.1325,2.1589,0.896,-0.064,2.3436,0.9328,-0.0534,2.3378,0.9534,-0.0365,2.3211,0.918,-0.0676,2.3335,0.9305,-0.0634,2.3235,0.9021,-0.0613,2.3286,0.8767,-0.0799,2.3215,0.7223,-0.1025,2.2701,0.7391,-0.096,2.3128,0.6903,-0.1042,2.2231,0.6718,-0.0957,2.2795,0.7024,-0.0884,2.3054,0.7021,-0.0691,2.3159,0.6931,-0.09,2.314,0.6966,-0.0759,2.305,0.6837,-0.0866,2.291,0.6905,-0.0755,2.3118,0.6954,-0.0663,2.314,0.6966,-0.0672,2.3228,0.6796,-0.056,2.3197,0.6915,-0.0253,2.3229,0.6779,-0.0104,2.3294,0.6859,-0.0365,2.3154,0.6726,-0.0141,2.3192,0.6617,0.0037,2.3189,0.6455,-0.0002,2.318,0.6674,-0.0162,2.306,0.6634,-0.0242,2.3022,0.6368,-0.0132,2.2847,0.6755,-0.0243,2.303,0.6542,-0.0096,2.3147,0.6355,-0.0262,2.2867,0.6279,-0.0314,2.2706,0.6357,-0.0338,2.2845,0.6647,-0.0407,2.2987,0.6726,-0.0598,2.3085,0.6893,-0.0646,2.3096,0.6742,-0.0653,2.2873,0.647,-0.07,2.2934,0.5812,-0.08,2.2189,0.5987,-0.079,2.2158,0.5742,-0.076,2.2083,0.5929,-0.0587,2.2049,0.5877,-0.062,2.2024,0.5952,-0.0688,2.1998,0.5863,-0.064,2.1898,0.6015,-0.0625,2.2261,0.6044,-0.0752,2.231,0.5715,0,2.2227,0.645,-0.1297,2.17,0.6638,-0.0013,2.3487,0.6742,-0.0048,2.3521,0.6834,0.0007,2.3549,0.6658,-0.0023,2.3347,0.6929,0.0885,2.3177,0.7008,0.0849,2.3067,0.9149,-0.0333,2.3048,0.8836,-0.032,2.379,0.9186,-0.027,2.3543,0.9176,-0.0238,2.3771,0.7574,0.0393,2.3997,0.8356,-0.0432,2.4042,0.8367,-0.0325,2.4051,0.8257,-0.02,2.4025,0.8177,-0.0406,2.4092,0.9323,0.0313,2.3436,0.9585,-0.0308,2.2192,0.9059,-0.0486,2.2295,0.9727,-0.0216,2.1904,0.9778,0.0106,2.1927,0.9747,0.0088,2.1841,0.9761,0.0077,2.184,0.9717,0.0149,2.186,0.9728,-0.0263,2.2063,0.9834,0.0006,2.2094,0.9779,0.0195,2.1918,0.9766,0.0307,2.2041,0.9606,-0.0245,2.1916,0.9679,-0.025,2.195,0.9674,-0.025,2.1944,0.9622,-0.022,2.1903,0.9623,-0.0215,2.1905,0.9628,-0.0275,2.1884,0.9677,-0.0247,2.1952,0.9704,-0.0263,2.2,0.9713,-0.0267,2.2006,0.972,-0.0258,2.1982,0.9711,-0.0268,2.1997,0.9715,-0.027,2.1971,0.9664,-0.0228,2.1855,0.9665,-0.024,2.1866,0.9249,0.0467,2.2193,0.9244,0.0451,2.2437,0.927,0.0457,2.2297,0.9239,0.0462,2.22,0.932,0.0502,2.2275,0.926,0.0465,2.244,0.9271,0.0466,2.232,0.9298,0.0536,2.2452,0.9278,0.0501,2.2504,0.9385,0.0468,2.2254,0.9388,0.0479,2.229,0.939,0.0483,2.2287,0.9413,0.0496,2.2299,0.938,0.049,2.225,0.938,0.049,2.225,0.9356,0.0484,2.2223,0.9356,0.048,2.2223,0.9371,0.0498,2.2236,0.9384,0.0465,2.2364,0.936,0.045,2.2353,0.9398,0.0441,2.2362,0.9394,0.0509,2.2363,0.921,0.0516,2.2401,0.9218,0.0479,2.2525,0.9192,0.05,2.2382,0.9238,0.0453,2.2525,0.9244,0.0458,2.2522,0.9188,0.0493,2.2377,0.9179,0.0501,2.238,0.9147,0.0515,2.2523,0.9163,0.0532,2.2484,0.9149,0.0522,2.2452,0.9168,0.053,2.2463,0.9171,0.0563,2.2488,0.914,0.0531,2.2449,0.9136,0.0486,2.2594,0.9157,0.0502,2.2598,0.9205,0.0537,2.2574,0.9051,-0.0473,2.2288,0.9062,-0.0447,2.2301,0.9064,-0.0481,2.2258,0.9037,-0.0449,2.2226,0.9026,-0.0436,2.2232,0.9026,-0.0462,2.2225,0.9016,-0.0474,2.2241,0.9057,-0.047,2.2305,0.9067,-0.0466,2.2339,0.9067,-0.0463,2.2337,0.8993,-0.0472,2.2243,0.9011,-0.0502,2.2238,0.909,-0.0458,2.23,0.9092,-0.0476,2.2286,0.9057,-0.0454,2.2224,0.9097,-0.0451,2.2333,0.9095,-0.0436,2.2318,0.9054,-0.0438,2.2223,0.9087,-0.046,2.2285,0.9069,-0.0443,2.2222,0.9084,-0.0444,2.2256,0.9096,-0.0435,2.2284,0.91,-0.0472,2.225,0.9333,-0.0407,2.2304,0.9203,-0.0379,2.2067,0.9281,-0.0411,2.2246,0.932,-0.0409,2.2311,0.932,-0.0406,2.2312,0.9326,-0.0456,2.2265,0.9197,-0.0445,2.2067,0.9119,-0.0396,2.2111,0.9153,-0.0372,2.2086,0.9228,-0.0387,2.2191,0.9148,-0.0356,2.2098,0.9198,-0.0447,2.2225,0.9217,-0.0439,2.2267,0.9227,-0.0431,2.2262,0.919,-0.0441,2.2231,0.9187,-0.0472,2.2205,0.9159,-0.0449,2.2141,0.9217,-0.0443,2.2232,0.9121,-0.0416,2.2162,0.9152,-0.0409,2.2148,0.9117,-0.0416,2.2163,0.9348,-0.0389,2.2169,0.9228,-0.0354,2.2065,0.9367,-0.0421,2.216,0.9358,-0.0373,2.2127,0.9281,-0.0354,2.2041,0.9278,-0.0407,2.2038,0.9234,-0.0362,2.2066,0.9462,-0.0369,2.2107,0.9352,-0.0308,2.2022,0.9429,-0.0357,2.2119,0.9351,-0.0309,2.2021,0.9436,-0.0352,2.2129,0.9432,-0.0347,2.2138,0.9462,-0.0358,2.2182,0.9386,-0.0381,2.2048,0.9301,-0.0347,2.2015,0.9401,-0.0347,2.1969,0.9397,-0.0359,2.2095,0.9384,-0.0294,2.2003,0.9424,-0.0322,2.1982,0.9477,-0.0308,2.2077,0.9473,-0.0309,2.2017,0.9482,-0.029,2.2085,0.9381,-0.0282,2.2017,0.9502,-0.0303,2.2104,0.9487,-0.028,2.2104,0.9484,-0.0291,2.2074,0.9539,-0.0296,2.1992,0.949,-0.0259,2.1941,0.9481,-0.0271,2.194,0.9556,-0.0292,2.2054,0.9555,-0.0293,2.207,0.9574,-0.0304,2.2071,0.9588,-0.028,2.1983,0.9549,-0.0323,2.2027,0.9457,-0.03,2.1952,0.9503,-0.0317,2.1927,0.9483,-0.0272,2.1931,0.9523,-0.0315,2.191,0.9542,-0.0289,2.1988,0.9578,-0.0296,2.2018,0.9569,-0.0285,2.2063,0.9574,-0.0273,2.2052,0.9558,-0.0263,2.199,0.9504,-0.0229,2.1927,0.9508,-0.0239,2.1918,0.9546,-0.0263,2.1967,0.9575,-0.0269,2.2056,0.9584,-0.0268,2.2015,0.964,-0.0229,2.1931,0.958,-0.0177,2.1873,0.9623,-0.0191,2.1965,0.9634,-0.0195,2.1977,0.9576,-0.0183,2.1873,0.9619,-0.0198,2.1997,0.9601,-0.0208,2.1967,0.9612,-0.0254,2.1881,0.9557,-0.0209,2.1882,0.9716,-0.0202,2.189,0.9706,-0.0236,2.189,0.9739,-0.0221,2.189,0.9747,-0.0222,2.1915,0.9711,-0.0209,2.1886,0.9648,-0.0204,2.188,0.9652,-0.0198,2.1888,0.9771,-0.0156,2.1902,0.9733,-0.0192,2.1817,0.9683,-0.0176,2.185,0.969,-0.0151,2.1851,0.969,-0.0147,2.1854,0.9721,-0.016,2.1871,0.9784,-0.0158,2.1931,0.9779,-0.0141,2.1927,0.9763,-0.0161,2.1899,0.972,-0.013,2.1832,0.9736,-0.0151,2.1862,0.9678,-0.0101,2.1842,0.978,-0.0157,2.1905,0.9741,-0.0156,2.1856,0.972,-0.013,2.1926,0.9711,-0.0122,2.1943,0.971,-0.0115,2.1936,0.9716,-0.0135,2.1912,0.9719,-0.016,2.1868,0.9704,-0.0133,2.189,0.9708,-0.0139,2.1872,0.9684,-0.0117,2.1848,0.9666,-0.0158,2.1842,0.9684,-0.0126,2.1841,0.9717,-0.0125,2.1811,0.9747,-0.01,2.191,0.9764,-0.0078,2.1895,0.9698,-0.0077,2.1805,0.9722,-0.0085,2.1868,0.973,-0.0088,2.1871,0.9678,-0.0091,2.1846,0.9753,-0.0078,2.1941,0.9753,-0.0074,2.1939,0.9747,-0.0064,2.1882,0.9735,-0.0065,2.1823,0.9769,-0.0081,2.18,0.9756,-0.0067,2.1809,0.981,-0.0071,2.1879,0.9809,-0.0077,2.1885,0.9809,-0.0069,2.1921,0.9791,-0.0075,2.1872,0.9785,-0.0072,2.1867,0.9731,-0.0062,2.1827,0.9838,-0.0071,2.1917,0.9812,-0.0065,2.1894,0.9673,0.0021,2.181,0.9717,0.0056,2.178,0.9735,0.0007,2.186,0.9753,0.0022,2.1871,0.9707,0.0019,2.1838,0.9746,0.0021,2.1898,0.9669,0.0025,2.1814,0.9761,0.004,2.1908,0.974,0.0028,2.1906,0.9732,0.0036,2.1853,0.9759,0.0078,2.1815,0.9741,0.0062,2.1817,0.9767,0.0053,2.1836,0.9774,0.0056,2.1862,0.9784,0.0052,2.1856,0.9782,0.0043,2.1859,0.9761,0.0061,2.1869,0.9747,0.007,2.1835,0.9792,0.0046,2.1887,0.9771,0.0044,2.1895,0.979,0.0052,2.1898,0.9765,0.0076,2.1849,0.9784,0.0074,2.1859,0.9784,0.0062,2.188,0.9807,0.0063,2.1866,0.9657,0.0218,2.1855,0.9629,0.0238,2.1864,0.9686,0.0211,2.1956,0.9621,0.0237,2.187,0.9673,0.0241,2.1924,0.9656,0.0236,2.1922,0.9694,0.0209,2.199,0.9699,0.018,2.1976,0.9702,0.0213,2.1958,0.9684,0.0265,2.1863,0.9698,0.0232,2.1889,0.9699,0.0232,2.1886,0.9708,0.0264,2.1939,0.9678,0.0288,2.1977,0.9588,0.024,2.1911,0.9664,0.0266,2.1992,0.969,0.0287,2.2013,0.9588,0.0248,2.191,0.9653,0.0285,2.1998,0.9563,0.0272,2.1925,0.9594,0.031,2.1894,0.9586,0.0317,2.2032,0.9558,0.0286,2.1909,0.9583,0.0282,2.204,0.9604,0.0294,2.2073,0.9519,0.0257,2.1939,0.9512,0.0266,2.1943,0.958,0.0296,2.2069,0.9584,0.0284,2.2075,0.9504,0.0336,2.1948,0.9564,0.0313,2.2055,0.9483,0.0319,2.1963,0.9502,0.0335,2.1952,0.9497,0.033,2.1958,0.9561,0.0307,2.209,0.9486,0.0288,2.1966,0.9488,0.0294,2.1964,0.952,0.0311,2.2001,0.9566,0.0307,2.2093,0.9552,0.0308,2.2063,0.9466,0.032,2.1974,0.9423,0.03,2.2,0.949,0.0295,2.212,0.9473,0.0304,2.21,0.9388,0.0304,2.2039,0.9391,0.0316,2.2026,0.9486,0.0304,2.2125,0.9511,0.0308,2.2121,0.9489,0.0307,2.2093,0.9477,0.0334,2.2043,0.9429,0.0347,2.2006,0.94,0.0338,2.2014,0.9466,0.0384,2.2123,0.9434,0.0371,2.2141,0.9358,0.0327,2.2044,0.9358,0.033,2.2043,0.9432,0.0361,2.2145,0.9469,0.0368,2.2204,0.9395,0.04,2.2076,0.9307,0.0366,2.2038,0.9382,0.0385,2.1995,0.937,0.0389,2.2192,0.9369,0.0397,2.2189,0.9265,0.034,2.2086,0.9263,0.0341,2.2094,0.937,0.0398,2.2214,0.9374,0.0432,2.2188,0.9292,0.0405,2.2062,0.9228,0.0383,2.2099,0.9211,0.0401,2.2098,0.9237,0.0403,2.2222,0.9161,0.0395,2.2117,0.9155,0.0378,2.2128,0.9206,0.0467,2.21,0.9127,0.0406,2.2144,0.9334,0.0464,2.2309,0.9291,0.0424,2.2277,0.933,0.0411,2.2338,0.933,0.0419,2.2338,0.9345,0.042,2.2338,0.9811,-0.0025,2.1922,0.9811,-0.0023,2.1923,0.9824,-0.0035,2.1921,0.9805,-0.0031,2.1894,0.9771,-0.0025,2.1802,0.9779,-0.0038,2.1835,0.9772,-0.0021,2.18,0.9814,-0.0015,2.1886,0.9771,-0.0006,2.1841,0.9759,-0.0009,2.1856,0.9737,-0.0019,2.1823,0.9736,-0.0019,2.1826,0.925,-0.0429,2.2191,0.9248,-0.0422,2.2195,0.9245,-0.0444,2.2177,0.93,-0.0448,2.221,0.9273,-0.0431,2.2323,0.9255,-0.0421,2.2417,0.925,-0.0421,2.2417,0.9286,-0.0492,2.223,0.9341,-0.0441,2.2402,0.9321,-0.0477,2.2429,0.9352,-0.0439,2.2197,0.9352,-0.044,2.2197,0.9369,-0.0457,2.2226,0.9393,-0.0436,2.2304,0.938,-0.0441,2.2274,0.9351,-0.0434,2.2199,0.9386,-0.0443,2.2233,0.9389,-0.0417,2.2342,0.9379,-0.0414,2.2334,0.939,-0.0468,2.2335,0.946,-0.0424,2.237,0.9458,-0.0423,2.2239,0.9461,-0.0447,2.2207,0.9464,-0.0464,2.2364,0.945,-0.0444,2.2184,0.9443,-0.0437,2.222,0.9446,-0.0416,2.2365,0.9428,-0.0446,2.2179,0.943,-0.0444,2.2179,0.9444,-0.0457,2.223,0.9429,-0.0343,2.2162,0.9463,-0.0322,2.2295,0.9472,-0.0323,2.2297,0.9422,-0.0327,2.2124,0.95,-0.0383,2.2268,0.9441,-0.033,2.2141,0.9588,-0.0322,2.2257,0.9552,-0.0364,2.2147,0.9552,-0.0361,2.2265,0.9536,-0.0307,2.2281,0.953,-0.0324,2.2184,0.9532,-0.0326,2.2191,0.954,-0.0308,2.2281,0.9481,-0.0338,2.211,0.9524,-0.0348,2.2147,0.971,-0.0223,2.2172,0.9715,-0.0264,2.2164,0.97,-0.0287,2.2047,0.9688,-0.0256,2.2049,0.9709,-0.0229,2.2175,0.969,-0.025,2.2074,0.966,-0.027,2.2018,0.9669,-0.0276,2.2029,0.9798,-0.0232,2.216,0.9801,-0.0232,2.2159,0.9798,-0.0232,2.216,0.9789,-0.0253,2.2166,0.9802,-0.0268,2.2157,0.9797,-0.0234,2.2114,0.9797,-0.0234,2.2115,0.9766,-0.0265,2.2026,0.9753,-0.0243,2.2036,0.9745,-0.0231,2.2036,0.976,-0.0258,2.2067,0.9764,-0.0239,2.2177,0.9762,-0.0234,2.2174,0.9783,-0.0236,2.2173,0.9761,-0.0241,2.212,0.9729,-0.0264,2.2004,0.9729,-0.0264,2.2004,0.9766,-0.0291,2.2174,0.9745,-0.0265,2.2042,0.9761,-0.0176,2.2182,0.9768,-0.0204,2.2052,0.9783,-0.0233,2.2172,0.9735,-0.0204,2.2054,0.9738,-0.0207,2.2064,0.9765,-0.0188,2.2186,0.9698,-0.0215,2.202,0.975,-0.0207,2.2193,0.9711,-0.022,2.2045,0.984,-0.02,2.2124,0.9822,-0.0215,2.2058,0.98,-0.0193,2.2066,0.9791,-0.0195,2.2032,0.9804,-0.0166,2.2143,0.9804,-0.0169,2.2146,0.9763,-0.021,2.2028,0.9763,-0.0205,2.2018,0.9756,-0.0208,2.2019,0.9797,-0.0222,2.2025,0.9774,-0.022,2.2023,0.9879,-0.0113,2.2134,0.9835,-0.0123,2.2022,0.9827,-0.0138,2.2026,0.9803,-0.0113,2.2045,0.9809,-0.0111,2.2005,0.9841,-0.0095,2.216,0.9838,-0.0096,2.2163,0.9824,-0.0115,2.2082,0.9796,-0.0127,2.2004,0.9809,-0.0137,2.2021,0.9796,-0.0127,2.2004,0.9795,0.0019,2.2052,0.9825,0.0008,2.2093,0.984,-0.0004,2.215,0.9833,0.0025,2.2099,0.9828,-0.0013,2.2154,0.9826,0.0022,2.2161,0.9858,0.0023,2.2139,0.9827,0.0021,2.2163,0.9815,0.0018,2.2057,0.9791,0.0015,2.2051,0.9791,0.0015,2.2051,0.9826,0.0036,2.2074,0.969,0.0375,2.2043,0.9699,0.0375,2.2063,0.9701,0.0318,2.2203,0.9727,0.0384,2.2079,0.9765,0.0334,2.2186,0.9709,0.0316,2.2205,0.9674,0.0381,2.2212,0.9615,0.0376,2.2053,0.9659,0.0321,2.2214,0.9655,0.0315,2.221,0.9632,0.0366,2.2086,0.9653,0.0374,2.2104,0.9708,0.0342,2.2191,0.9701,0.0274,2.2189,0.9662,0.031,2.203,0.966,0.0307,2.2031,0.9718,0.0293,2.2081,0.9713,0.0316,2.2184,0.9683,0.032,2.2058,0.969,0.0304,2.2069,0.9751,0.0277,2.2165,0.9695,0.0276,2.219,0.9747,-0.004,2.1903,0.9746,-0.005,2.1932,0.9709,-0.0021,2.18,0.9729,-0.0049,2.1878,0.9729,-0.0049,2.1878,0.969,-0.0025,2.1836,0.9684,-0.0019,2.1845,0.9716,-0.007,2.1811,0.9777,0.0084,2.1852,0.9774,0.0077,2.1886,0.9723,0.0098,2.1808,0.9792,0.01,2.1906,0.9789,0.0097,2.1908,0.9725,0.0109,2.1811,0.9762,0.0096,2.1856,0.9747,0.01,2.1832,0.9729,0.0103,2.1801,0.9791,0.0091,2.1907,0.9801,0.0099,2.1878,0.9759,0.0111,2.1782,0.9775,0.0112,2.1852,0.9756,0.0092,2.1904,0.9767,0.0083,2.1929,0.9697,0.0109,2.1859,0.9759,0.008,2.1956,0.9761,0.0099,2.1932,0.9701,0.0125,2.1861,0.9694,0.0124,2.1866,0.9786,0.0084,2.195,0.973,0.0161,2.1843,0.971,0.0104,2.1828,0.9693,0.0144,2.19,0.9703,0.0147,2.1954,0.9642,0.0158,2.1858,0.9646,0.0165,2.1857,0.9679,0.0158,2.19,0.9685,0.0152,2.1925,0.969,0.0138,2.1947,0.9709,0.0163,2.1847,0.9644,0.0194,2.1861,0.9227,0.0433,2.226,0.9211,0.044,2.2236,0.9137,0.0432,2.2192,0.9226,0.0442,2.2284,0.92,0.0452,2.2251,0.9219,0.0438,2.2304,0.9205,0.0454,2.225,0.9164,0.0469,2.218,0.9209,0.0463,2.227,0.9173,0.0472,2.2234,0.9138,0.0439,2.2174,0.9183,0.0437,2.2328,0.9135,0.0442,2.2288,0.9059,0.0436,2.221,0.9192,0.044,2.2375,0.918,0.0441,2.234,0.9196,0.0466,2.2277,0.9086,0.0504,2.2208,0.908,0.0477,2.2245,0.9054,0.0429,2.2219,0.9117,0.0441,2.2189,0.9069,0.0432,2.2257,0.9092,0.047,2.2305,0.9065,0.0463,2.2258,0.9109,0.0465,2.2327,0.9097,0.0458,2.2319,0.9112,0.0459,2.2359,0.9096,0.0488,2.2304,0.9044,0.0487,2.2266,0.9041,0.0459,2.2261,0.9038,0.0456,2.2266,0.9032,0.0479,2.2274,0.903,0.0471,2.227,0.9058,0.0468,2.2298,0.9058,0.0478,2.2295,0.9051,0.0477,2.2287,0.9073,0.0477,2.2338,0.9073,0.0469,2.2359,0.9011,0.0484,2.2271,0.9068,0.0477,2.2337,0.9035,0.051,2.2265,0.9053,0.0498,2.232,0.9079,0.0484,2.2329,0.9013,0.0446,2.2286,0.9101,-0.0531,2.2483,0.9086,-0.0535,2.2454,0.912,-0.0535,2.2467,0.9103,-0.0553,2.2471,0.9081,-0.0529,2.2438,0.9081,-0.0529,2.2438,0.9113,-0.0514,2.2604,0.9096,-0.0497,2.2601,0.9161,-0.0547,2.2576,0.9151,-0.0515,2.241,0.9132,-0.0504,2.2405,0.9174,-0.0501,2.2535,0.9217,-0.0525,2.2522,0.9138,-0.0486,2.2388,0.916,-0.0496,2.2405,0.9161,-0.0476,2.2535,0.917,-0.0488,2.2453,0.9157,-0.0466,2.2532,0.9193,-0.0462,2.2534,0.9904,0.0063,2.2158,0.987,0.0069,2.2175,0.9843,0.0063,2.2045,0.9844,0.0061,2.2045,0.9848,0.0053,2.2096,0.9845,0.0055,2.2104,0.9809,0.0045,2.2012,0.9916,0.0025,2.2153,0.9834,0.0043,2.205,0.9862,0.0041,2.2187,0.9853,0.004,2.2185,0.9846,0.0112,2.2017,0.9818,0.011,2.2,0.9811,0.0128,2.1998,0.9844,0.0095,2.2157,0.9809,0.0106,2.1997,0.9909,0.0088,2.2126,0.9836,0.0088,2.2026,0.9854,0.0092,2.216,0.9874,0.0114,2.2142,0.9817,0.0145,2.2065,0.9788,0.0158,2.2057,0.9816,0.0145,2.2073,0.9809,0.0136,2.2053,0.9799,0.0129,2.2054,0.9783,0.014,2.2049,0.9809,0.0116,2.2124,0.9818,0.0119,2.2109,0.984,0.0099,2.2178,0.9811,0.0121,2.2185,0.9829,0.011,2.2184,0.9842,0.0134,2.2177,0.9821,0.0184,2.2048,0.9819,0.0148,2.217,0.9806,0.0196,2.2002,0.9819,0.0148,2.217,0.9829,0.0163,2.2091,0.9831,0.0168,2.2084,0.9829,0.0169,2.2026,0.9838,0.0163,2.205,0.9858,0.0191,2.2061,0.9849,0.0132,2.2148,0.9862,0.017,2.2144,0.9855,0.0232,2.2141,0.9835,0.0212,2.2047,0.9823,0.0229,2.2032,0.9834,0.021,2.2156,0.9845,0.0198,2.2147,0.9822,0.0218,2.203,0.9867,0.0227,2.2049,0.9865,0.0228,2.2063,0.9876,0.0199,2.2128,0.9812,0.028,2.2067,0.9787,0.0239,2.2196,0.9792,0.0247,2.211,0.9743,0.0247,2.2033,0.9781,0.0249,2.2045,0.9855,0.0235,2.2161,0.9791,0.0245,2.22,0.9835,0.0263,2.2169,0.9735,0.0303,2.2025,0.9762,0.0261,2.219,0.9765,0.0261,2.2184,0.9759,0.0289,2.2046,0.9731,0.0307,2.202,0.9751,0.0282,2.2047,0.9817,0.0282,2.2169,0.9562,0.0386,2.2143,0.9611,0.0333,2.2259,0.9606,0.0331,2.2259,0.9585,0.036,2.2185,0.953,0.0381,2.2109,0.9608,0.0391,2.2143,0.9642,0.0334,2.2235,0.9629,0.0383,2.2244,0.952,0.0347,2.2302,0.9488,0.0397,2.2142,0.951,0.0399,2.2174,0.9517,0.0397,2.2178,0.9528,0.0429,2.218,0.9568,0.0403,2.2286,0.9509,0.0387,2.2171,0.9566,0.0355,2.2288,0.9534,0.0354,2.2304,0.9461,0.0457,2.2217,0.9428,0.0415,2.2164,0.9453,0.0411,2.2234,0.9463,0.0429,2.2196,0.9444,0.041,2.2178,0.9474,0.0396,2.2325,0.9459,0.0386,2.2323,0.9513,0.0433,2.2298,0.9462,0.0458,2.2326,0.9447,0.0485,2.2215,0.9449,0.0477,2.2219,0.9432,0.0482,2.2218,0.9433,0.0476,2.2213,0.9502,0.0455,2.2328,0.9457,0.0457,2.2251,0.9457,0.0457,2.2251,0.9456,0.0452,2.233,0.9435,0.0432,2.2324,0.947,0.0426,2.2332,0.9475,0.0482,2.234,0.9785,0.0174,2.1926,0.9785,0.0176,2.1955,0.9776,0.0187,2.1924,0.9775,0.0171,2.1902,0.9703,0.0199,2.1875,0.9715,0.019,2.1858,0.9721,0.0221,2.1855,0.9746,0.0218,2.1839,0.9758,0.0238,2.1896,0.9778,0.0217,2.1905,0.9703,0.0224,2.1875,0.9702,0.0211,2.1883,0.9779,0.0195,2.1911,0.9768,0.0219,2.188,0.9758,0.0238,2.1897,0.9712,0.0256,2.1869,0.9782,0.0214,2.1899,0.9602,-0.0321,2.2097,0.9532,-0.0306,2.2078,0.9616,-0.0265,2.2227,0.9592,-0.0287,2.215,0.9567,-0.0324,2.2108,0.9567,-0.0324,2.2108,0.9605,-0.0312,2.2243,0.9547,-0.0316,2.21,0.9642,-0.0319,2.2208,0.9622,-0.0275,2.2228,0.966,-0.0285,2.2194,0.9093,-0.0405,2.2163,0.915,-0.0431,2.2293,0.9165,-0.0433,2.2304,0.9172,-0.0442,2.2325,0.9184,-0.0448,2.2248,0.9105,-0.0465,2.2161,0.9192,-0.044,2.2349,0.9047,-0.0418,2.2185,0.9044,-0.0417,2.2183,0.9629,-0.0338,2.2078,0.9632,-0.034,2.2077,0.9629,-0.0347,2.203,0.9705,-0.0308,2.2178,0.9682,-0.0343,2.2191,0.965,-0.0321,2.2201,0.9655,-0.0287,2.2198,0.9831,-0.0081,2.2011,0.9832,-0.0075,2.2013,0.9865,-0.0089,2.2143,0.9828,-0.0073,2.2049,0.9801,-0.0064,2.1988,0.9879,-0.0052,2.2024,0.9905,-0.0054,2.2123,0.9853,-0.0058,2.2158,0.9848,-0.0058,2.2156,0.9707,-0.0316,2.2043,0.9702,-0.0302,2.2191,0.9716,-0.0252,2.2181,0.972,-0.0263,2.2179,0.9699,-0.0302,2.2041,0.9686,-0.0326,2.2058,0.9868,-0.0013,2.2165,0.9822,-0.0016,2.2018,0.9888,-0.0001,2.216,0.9838,-0.0005,2.2025,0.9915,-0.0011,2.2133,0.9861,-0.0009,2.2029,0.9833,-0.0025,2.2014,0.9876,-0.0038,2.2152,0.9847,-0.0025,2.2039],f:[[4,7,14,1],[16,4,14,1],[4,16,19,1],[7,8,20,2],[20,8,21,1],[8,22,21,1],[2,23,22,1],[7,66,14,1],[20,21,24,3],[21,22,24,1],[24,22,25,1],[25,26,24,2],[27,26,25,1],[26,27,29,3],[24,28,20,1],[29,28,24,1],[26,29,24,2],[28,30,20,1],[27,32,29,3],[29,32,28,1],[33,30,28,1],[34,31,30,2],[33,34,30,1],[35,31,34,1],[30,31,35,1],[30,35,20,1],[35,7,20,2],[7,35,66,1],[28,32,1078,1],[36,34,33,1],[36,33,37,1],[1078,37,28,3],[28,37,33,1],[39,37,1078,1],[37,39,38,2],[40,38,39,1],[36,37,42,3],[42,37,38,1],[42,34,36,1],[41,34,42,2],[38,43,42,1],[40,43,38,1],[40,44,43,1],[40,45,44,1],[46,44,45,2],[43,44,47,1],[49,48,41,1],[49,41,42,1],[47,152,43,1],[43,152,50,3],[42,43,51,1],[51,49,42,1],[43,50,52,2],[43,52,51,1],[53,51,52,3],[50,55,52,1],[51,53,54,1],[51,54,49,2],[55,56,52,1],[53,52,56,3],[53,56,58,1],[54,53,58,1],[57,56,55,2],[49,58,48,1],[58,49,54,1],[48,58,59,1],[61,59,58,1],[62,59,61,2],[62,61,60,1],[66,35,41,1],[35,34,41,2],[41,48,63,1],[59,63,48,3],[62,60,64,1],[65,59,62,1],[65,63,59,2],[66,41,63,1],[66,63,65,3],[64,60,67,1],[62,64,65,1],[14,66,70,2],[70,66,65,1],[69,67,81,1],[67,69,64,1],[64,70,65,1],[70,64,72,2],[72,64,69,1],[74,70,72,1],[70,16,14,1],[74,16,70,1],[57,55,75,3],[57,75,76,1],[79,78,81,1],[79,81,67,2],[67,60,79,1],[79,60,76,3],[61,57,60,1],[57,58,56,1],[61,58,57,2],[60,57,76,1],[93,94,91,1],[93,96,94,1],[93,98,96,1],[93,100,98,2],[93,101,100,1],[93,103,101,1],[93,105,103,1],[93,107,105,1],[93,108,107,3],[93,110,108,1],[122,120,121,1],[122,121,123,2],[123,121,17,1],[123,17,122,3],[124,122,17,1],[125,122,124,1],[124,128,125,2],[132,122,125,1],[122,132,133,3],[132,125,133,1],[122,133,120,1],[136,71,68,2],[136,73,71,1],[136,15,73,1],[124,15,136,1],[124,17,15,1],[124,137,128,2],[136,137,124,1],[136,139,137,1],[77,139,136,1],[80,77,136,1],[136,68,80,3],[141,142,143,1],[146,144,145,1],[143,147,146,2],[141,143,146,1],[146,148,141,3],[141,148,149,1],[141,149,150,1],[146,145,148,2],[144,151,145,1],[152,151,144,1],[50,152,144,1],[153,55,50,1],[148,44,46,2],[154,44,148,1],[148,145,154,1],[145,152,154,1],[44,154,47,1],[154,152,47,3],[145,151,152,1],[46,155,148,1],[148,155,149,2],[159,142,141,1],[141,150,159,3],[159,150,160,1],[149,160,150,1],[149,155,160,2],[142,163,143,1],[142,158,163,3],[146,164,144,1],[147,164,146,1],[172,164,171,2],[174,144,164,1],[172,174,164,1],[50,144,174,1],[55,153,75,1],[76,75,173,2],[75,153,173,1],[173,153,174,1],[153,50,174,2],[175,174,172,1],[173,174,175,3],[173,79,76,1],[173,175,79,1],[140,79,175,2],[78,79,140,1],[140,175,138,3],[175,129,138,1],[172,129,175,1],[172,171,129,2],[214,216,215,1],[254,260,261,1],[255,254,261,1],[261,226,255,1],[92,254,1219,2],[95,254,92,1],[95,260,254,1],[97,260,95,1],[262,260,97,1],[215,260,262,3],[260,215,263,1],[261,260,263,1],[216,263,215,2],[263,227,261,1],[216,227,263,3],[280,281,278,1],[262,282,280,1],[284,281,280,2],[284,280,282,1],[106,282,104,1],[104,282,102,1],[102,282,262,1],[282,286,284,2],[106,286,282,1],[284,283,281,1],[285,283,284,1],[284,286,285,1],[109,286,106,3],[186,288,285,1],[285,286,181,1],[109,181,286,2],[285,181,186,1],[111,181,109,3],[99,262,97,1],[102,262,99,1],[215,262,280,2],[280,214,215,1],[278,214,280,3],[278,279,214,1],[649,269,645,1],[650,649,645,2],[840,290,845,1],[840,845,846,1],[846,845,848,1],[846,848,849,1],[849,848,851,2],[852,849,851,1],[853,852,851,1],[848,845,857,1],[857,858,848,1],[853,858,857,3],[851,858,853,1],[848,858,851,1],[845,860,861,2],[845,861,857,1],[861,860,855,3],[861,855,857,1],[857,855,866,1],[868,857,866,2],[853,857,868,1],[868,866,853,1],[866,867,854,1],[854,853,866,1],[869,853,854,2],[852,853,869,1],[867,866,870,1],[870,866,863,1],[871,854,867,1],[871,872,854,3],[854,872,869,1],[871,867,870,1],[873,870,862,2],[871,870,873,1],[872,871,873,3],[874,872,873,1],[869,872,874,1],[875,869,876,2],[876,869,874,1],[877,874,873,3],[874,878,876,1],[877,878,874,1],[878,879,876,2],[879,880,876,1],[880,875,876,1],[875,881,869,1],[875,880,881,1],[880,882,881,2],[884,883,881,1],[882,884,881,1],[882,880,879,2],[885,883,884,1],[883,885,881,3],[885,884,886,1],[888,885,886,1],[890,885,888,2],[890,849,852,1],[891,890,852,3],[852,892,891,1],[892,852,869,1],[881,885,892,2],[892,869,881,1],[893,890,888,1],[890,893,849,1],[892,885,890,1],[890,891,892,2],[882,879,899,1],[901,882,899,1],[886,884,882,1],[902,886,901,1],[886,882,901,3],[902,901,905,1],[938,940,936,1],[942,938,939,2],[948,949,951,1],[951,952,953,3],[953,948,951,1],[948,953,950,1],[958,955,959,2],[960,959,956,1],[951,949,964,1],[964,963,965,1],[965,963,966,1],[966,967,965,2],[967,968,965,1],[967,969,968,1],[969,970,968,1],[971,970,969,1],[966,962,967,3],[957,973,972,1],[958,973,957,1],[972,971,969,2],[973,971,972,1],[972,969,967,3],[961,972,974,1],[967,974,972,1],[967,962,974,2],[973,975,971,1],[976,975,973,3],[973,958,976,1],[959,960,977,1],[977,960,941,2],[959,977,958,1],[976,958,977,1],[977,978,976,1],[978,979,976,1],[976,980,975,2],[979,980,976,1],[975,981,971,1],[971,981,970,1],[978,982,979,1],[979,983,980,3],[982,983,979,1],[983,984,980,1],[980,984,975,2],[984,981,975,1],[981,985,970,3],[986,985,648,1],[983,988,984,1],[984,990,981,2],[988,990,984,1],[990,992,981,1],[992,994,981,1],[994,651,981,1],[981,651,985,2],[651,648,985,1],[647,986,648,1],[646,647,648,1],[995,986,647,1],[997,995,996,3],[986,995,998,1],[986,998,985,1],[1000,647,999,2],[995,647,1000,1],[1000,996,995,3],[1000,159,996,1],[999,158,1000,1],[996,159,1001,2],[1001,159,160,1],[160,155,1001,3],[1001,1002,996,1],[155,1002,1001,1],[46,1002,155,2],[997,996,1002,1],[45,1003,46,1],[1004,1005,1003,1],[1006,1005,1004,1],[1007,1005,1006,2],[1008,1007,1006,1],[1003,1005,1011,1],[46,1003,997,2],[1002,46,997,1],[1013,1009,1010,3],[1008,1009,1013,1],[1007,1008,1013,1],[1005,1007,1014,2],[1014,1011,1005,1],[1003,1011,1015,3],[997,1003,1015,1],[998,997,1015,1],[995,997,998,2],[1016,998,1015,1],[1014,1007,1017,1],[1007,1013,1017,1],[1018,1016,1015,1],[1018,1015,1011,2],[1019,1018,1011,1],[1019,1011,1014,1],[1014,1017,1020,1],[1020,1019,1014,1],[1020,1017,1021,3],[1017,1013,1021,1],[1021,1013,1022,1],[1013,1010,1012,2],[1013,1012,1022,1],[985,998,1016,3],[1024,985,1016,1],[1024,1016,1018,1],[1020,1018,1019,2],[1020,1021,965,1],[1022,1023,952,1],[1022,952,951,1],[1025,985,1024,1],[970,985,1025,2],[968,970,1025,1],[1025,1024,1018,1],[968,1018,1020,1],[968,1025,1018,1],[965,968,1020,3],[1021,1022,951,1],[965,1021,951,1],[965,951,964,2],[1035,1031,1026,1],[1038,1036,1035,3],[1036,1040,1035,1],[1041,1057,1058,1],[1037,1057,1041,2],[1059,887,1060,1],[1060,887,1061,3],[1061,887,904,1],[1061,904,906,1],[1058,1061,908,2],[1037,1062,1057,1],[1057,1062,1063,1],[1064,1057,1063,1],[1063,1065,1064,1],[1066,1063,1062,2],[1062,1037,1039,1],[952,1023,1067,1],[952,1067,953,1],[953,1067,1068,1],[954,1068,1064,3],[953,1068,954,1],[1069,1064,1068,1],[1057,1064,1069,2],[1068,1070,1069,1],[1067,1070,1068,3],[1012,1023,1022,1],[1012,1071,1023,1],[1010,1071,1012,2],[1009,1071,1010,1],[1023,1072,1067,1],[1067,1072,1070,1],[1070,1059,1073,1],[1073,1059,1060,2],[1070,1073,1069,1],[1073,1060,1074,1],[1074,1060,1061,1],[1069,1073,1074,1],[1069,1074,1075,3],[1069,1075,1057,1],[1061,1058,1075,1],[1074,1061,1075,2],[1058,1057,1075,1],[1070,1072,1059,3],[1023,1071,1072,1],[1008,1076,1009,1],[1009,1076,1071,2],[1071,847,1072,1],[1071,842,847,3],[1072,847,850,1],[1072,850,894,1],[1072,894,889,2],[1059,889,887,1],[1072,889,1059,1],[1008,1006,1077,1],[1008,1077,1076,1],[1004,39,1006,2],[40,39,1004,1],[1003,45,1004,1],[1004,45,40,2],[1078,1006,39,1],[1077,1006,1078,3],[1076,1077,1079,1],[1076,1079,1080,1],[1071,1076,1080,2],[842,1071,1080,1],[1077,1078,1081,3],[842,839,841,1],[842,1080,839,1],[1083,23,1082,2],[1082,839,1083,1],[839,1080,1079,1],[1083,839,1079,1],[1084,25,1083,1],[1079,1084,1083,2],[1084,1079,1077,1],[1081,1084,1077,1],[25,22,1083,1],[22,23,1083,1],[1085,32,27,3],[27,25,1085,1],[1085,25,1084,1],[32,1081,1078,2],[1085,1081,32,1],[1084,1081,1085,3],[1086,977,941,1],[937,941,960,1],[1088,977,1086,2],[978,1088,982,1],[768,982,1088,1],[978,977,1088,1],[774,1090,982,1],[1090,988,982,2],[982,988,983,1],[938,1087,940,1],[1096,1095,1094,1],[1094,1097,1096,1],[1096,1097,1098,3],[1099,1098,1097,1],[1096,1098,1099,1],[1096,1099,1100,2],[1092,1100,1093,1],[987,1099,1097,3],[1100,1099,987,1],[1093,1100,987,1],[1095,1101,1094,2],[773,1093,1089,1],[1093,987,1089,3],[987,1097,989,1],[989,1097,1102,1],[1101,1102,1103,2],[1103,1094,1101,1],[1101,993,1102,1],[989,1102,991,1],[993,991,1102,1],[1094,1103,1102,2],[1102,1097,1094,1],[1104,649,650,1],[993,1104,650,1],[1105,1104,993,1],[1105,993,1101,3],[1105,1101,1106,1],[1095,1106,1101,1],[1107,1106,1095,2],[1106,1109,1105,1],[1108,1107,1110,3],[1112,1110,1111,1],[1113,1108,1110,1],[1112,1113,1110,2],[1107,1111,1110,1],[1095,1111,1107,1],[1113,658,1108,1],[657,658,1113,1],[1112,1111,1114,2],[1114,1111,1095,1],[1106,658,1115,1],[1107,1108,658,1],[658,1106,1107,1],[658,652,1116,3],[1117,654,649,1],[652,654,1117,1],[1116,652,1117,2],[655,1113,1112,1],[655,1112,656,3],[1112,1114,656,1],[1118,661,656,1],[656,1114,1118,2],[1119,661,1118,1],[1121,1120,1119,3],[1114,1095,1125,1],[1095,1096,1126,1],[1125,1095,1126,2],[1092,1127,1100,1],[1128,1119,1118,1],[1114,1128,1118,1],[1125,1128,1114,1],[1125,1127,1128,2],[1129,1119,1128,1],[1129,1121,1119,1],[1125,1126,1133,2],[1096,1100,1133,1],[1127,1133,1100,3],[1125,1133,1127,1],[1096,1133,1126,1],[1127,1092,1128,2],[1162,739,740,1],[1162,740,750,3],[878,899,879,1],[873,1160,877,1],[877,1160,1162,2],[877,1162,878,1],[878,1162,750,1],[1000,142,159,1],[1000,158,142,1],[658,1116,1115,2],[1116,649,1104,1],[1116,1109,1106,1],[1116,1117,649,1],[1115,1116,1106,1],[1104,1109,1116,3],[1105,1109,1104,1],[1230,1231,1233,9],[1240,1237,1235,9],[1235,1237,1230,9],[1230,1237,1236,9],[1240,1235,1241,9],[1235,1243,1241,9],[1234,1232,1239,9],[1239,1232,1238,9],[1241,1243,1239,9],[1243,1234,1239,9],[1296,1295,1287,9],[1305,1310,1306,9],[1306,1310,1311,9],[1311,1310,1312,9],[1314,1305,1306,9],[1314,1306,1315,9],[1312,1307,1313,9],[1309,1307,1312,9],[1320,1321,1316,9],[1321,1324,1316,9],[1324,1317,1322,9],[1324,1323,1317,9],[1320,1319,1321,9],[1321,1319,1325,9],[1329,1326,1328,9],[1329,1328,1330,9],[1330,1328,1331,9],[1326,1327,1328,9],[1331,1328,1327,9],[1330,1332,1329,9],[1329,1332,1326,9],[1333,1334,1335,9],[1342,1334,1333,9],[1340,1333,1335,9],[1336,1341,1337,9],[1340,1342,1333,9],[1343,1340,1339,9],[1339,1338,1343,9],[1343,1337,1341,9],[1343,1341,1340,9],[1342,1340,1341,9],[1344,1345,1346,9],[1347,1346,1345,9],[1346,1348,1344,9],[1349,1347,1345,9],[1352,1349,1351,9],[1347,1349,1352,9],[1350,1347,1352,9],[1359,1353,1357,9],[1353,1354,1357,9],[1360,1353,1358,9],[1355,1361,1356,9],[1360,1356,1361,9],[1360,1362,1353,9],[1362,1354,1353,9],[1360,1361,1362,9],[1363,1364,1365,9],[1366,1365,1364,9],[1365,1368,1369,9],[1365,1369,1363,9],[1370,1363,1369,9],[1367,1365,1366,9],[1366,1364,1374,9],[1371,1374,1364,9],[1374,1371,1372,9],[1374,1372,1368,9],[1366,1374,1373,9],[1375,1376,1377,9],[1375,1377,1381,9],[1382,1375,1380,9],[1379,1383,1378,9],[1382,1376,1375,9],[1380,1378,1383,9],[1382,1380,1383,9],[1385,1242,1386,9],[1386,1384,1387,9],[1221,1389,1385,9],[1221,1388,1389,9],[1385,1389,1242,9],[1386,1242,1384,9],[1242,1390,1384,9],[1391,1393,1392,9],[1391,1392,1397,9],[1396,1393,1391,9],[1394,1393,1396,9],[1392,1395,1401,9],[1409,1401,1395,9],[1398,1404,1409,9],[1403,1404,1398,9],[1392,1401,1399,9],[1400,1411,1405,9],[1408,1400,1405,9],[1410,1413,1408,9],[1410,1408,1407,9],[1405,1406,1408,9],[1410,1412,1413,9],[1400,1408,1413,9],[1400,1414,1411,9],[1402,1415,1416,9],[1415,1418,1417,9],[1419,1402,1416,9],[1419,1416,1422,9],[1417,1416,1415,9],[1418,1421,1420,9],[1417,1420,1423,9],[1418,1420,1417,9],[1417,1423,1416,9],[1428,1432,1426,9],[1428,1430,1432,9],[1426,1432,1425,9],[1431,1435,1433,9],[1427,1433,1435,9],[1429,1427,1435,9],[1434,1429,1435,9],[1436,1437,1438,9],[1438,1437,1439,9],[1440,1436,1438,9],[1440,1438,1441,9],[1438,1439,1444,9],[1441,1445,1442,9],[1437,1442,1445,9],[1437,1445,1443,9],[1447,1223,1450,9],[1457,1446,1449,9],[1455,1448,1451,9],[1458,1459,1454,9],[1450,1223,1460,9],[1450,1460,1456,9],[1468,1462,1461,9],[1465,1462,1468,9],[1469,1461,1470,9],[1469,1470,1473,9],[1467,1469,1473,9],[1467,1466,1463,9],[1466,1467,1473,9],[1464,1466,1473,9],[1473,1470,1464,9],[1476,1475,1474,9],[1474,1479,1476,9],[1479,1480,1478,9],[1477,1479,1478,9],[1481,1474,1475,9],[1481,1479,1474,9],[1479,1481,1480,9],[1484,1486,1483,9],[1482,1489,1483,9],[1482,1490,1488,9],[1490,1482,1483,9],[1487,1485,1488,9],[1492,1487,1488,9],[1488,1490,1492,9],[1498,1496,1491,9],[1499,1498,1491,9],[1500,1501,1497,9],[1495,1491,1493,9],[1491,1496,1494,9],[1501,1495,1493,9],[1501,1500,1495,9],[1503,1502,1509,9],[1503,1505,1502,9],[1510,1508,1502,9],[1511,1510,1502,9],[1511,1507,1510,9],[1506,1504,1507,9],[1507,1511,1506,9],[1514,1512,1513,9],[1514,1515,1512,9],[1514,1513,1519,9],[1513,1521,1519,9],[1521,1513,1512,9],[1518,1519,1517,9],[1520,1516,1517,9],[1519,1520,1517,9],[1520,1519,1521,9],[1522,1524,1528,9],[1527,1526,1522,9],[1528,1527,1522,9],[1523,1529,1525,9],[1529,1523,1526,9],[1529,1527,1528,9],[1527,1529,1526,9],[1530,1540,1531,9],[1533,1530,1531,9],[1535,1536,1534,9],[1535,1532,1536,9],[1534,1536,1530,9],[1546,1547,1544,9],[1548,1544,1547,9],[1543,1544,1548,9],[1549,1545,1541,9],[1549,1551,1545,9],[1547,1552,1548,9],[1548,1552,1550,9],[1548,1550,1542,9],[1554,1556,1555,9],[1555,1556,1560,9],[1553,1555,1560,9],[1583,1584,1586,9],[1588,1586,1585,9],[1583,1588,1587,9],[1590,1597,1589,9],[1590,1591,1597,9],[1593,1596,1597,9],[1598,1599,1226,9],[1600,1226,1599,9],[1603,1598,1226,9],[1603,1226,1604,9],[1226,1600,1604,9],[1599,1602,1600,9],[1600,1602,1605,9],[1601,1604,1602,9],[1608,1610,1616,9],[1616,1610,1613,9],[1612,1615,1609,9],[1618,1627,1620,9],[1620,1609,1615,9],[1610,1617,1624,9],[1614,1624,1617,9],[1614,1622,1624,9],[1613,1610,1624,9],[1613,1624,1621,9],[1625,1607,1626,9],[1611,1626,1607,9],[1606,1619,1611,9],[1629,1625,1626,9],[1629,1626,1631,9],[1628,1631,1630,9],[1632,1630,1633,9],[1619,1632,1633,9],[1633,1631,1626,9],[1611,1619,1633,9],[1633,1626,1611,9],[1636,1634,1635,9],[1636,1638,1634,9],[1641,1636,1637,9],[1638,1636,1641,9],[1636,1635,1642,9],[1635,1634,1643,9],[1634,1639,1643,9],[1643,1639,1644,9],[1640,1644,1639,9],[1647,1646,1645,9],[1646,1649,1645,9],[1645,1649,1650,9],[1652,1650,1649,9],[1645,1651,1647,9],[1648,1654,1651,9],[1648,1653,1654,9],[1647,1651,1654,9],[1647,1655,1646,9],[1663,1659,1660,9],[1662,1658,1227,9],[1656,1227,1658,9],[1227,1666,1664,9],[1664,1662,1227,9],[1667,1661,1662,9],[1657,1661,1667,9],[1665,1657,1667,9],[1664,1667,1662,9],[1672,1669,1671,9],[1672,1673,1669,9],[1671,1670,1672,9],[1668,1670,1671,9],[1675,1677,1674,9],[1679,1677,1675,9],[1675,1674,1680,9],[1678,1680,1676,9],[1675,1680,1678,9],[1685,1684,1687,9],[1684,1688,1683,9],[1686,1689,1685,9],[1683,1688,1681,9],[1682,1689,1686,9],[1688,1684,1685,9],[1693,1424,1691,9],[1692,1690,1697,9],[1424,1697,1690,9],[1693,1695,1697,9],[1693,1697,1424,9],[1692,1696,1690,9],[1690,1696,1694,9],[1700,1699,1704,9],[1701,1698,1708,9],[1702,1710,1706,9],[1698,1700,1709,9],[1698,1709,1708,9],[1707,1708,1710,9],[1708,1709,1710,9],[1710,1709,1706,9],[1711,1713,1720,9],[1713,1712,1716,9],[1712,1714,1716,9],[1718,1711,1222,9],[1719,1715,1222,9],[1711,1720,1222,9],[1222,1720,1719,9],[1717,1715,1719,9],[1721,1722,1723,9],[1721,1728,1727,9],[1725,1729,1724,9],[1721,1723,1728,9],[1728,1726,1727,9],[1729,1725,1726,9],[1729,1726,1728,9],[1737,1736,1731,9],[1737,1739,1738,9],[1740,1734,1739,9],[1739,1737,1740,9],[1731,1732,1737,9],[1746,1750,1747,9],[1796,1794,1793,9],[1795,1798,1794,9],[1799,1798,1795,9],[1800,1801,1793,9],[1793,1801,1796,9],[1802,1797,1801,9],[1802,1801,1800,9],[1806,1807,1804,9],[1809,1810,1804,9],[1810,1808,1804,9],[1810,1811,1805,9],[1811,1810,1809,9],[1804,1807,1809,9],[1814,1824,1813,9],[1812,1816,1813,9],[1816,1812,1821,9],[1815,1817,1821,9],[1815,1818,1817,9],[1821,1817,1816,9],[1824,1812,1813,9],[1814,1822,1824,9],[1820,1822,1814,9],[1826,1825,1830,9],[1825,1833,1832,9],[1829,1834,1828,9],[1825,1826,1835,9],[1825,1835,1833,9],[1835,1831,1833,9],[1829,1827,1831,9],[1834,1829,1831,9],[1831,1835,1834,9],[1837,1836,1843,9],[1837,1840,1836,9],[1842,1836,1844,9],[1842,1844,1841,9],[1841,1844,1838,9],[1838,1844,1839,9],[1849,1846,1845,9],[1847,1848,1849,9],[1845,1850,1849,9],[1849,1850,1847,9],[1852,1850,1845,9],[1845,1846,1852,9],[1853,1854,1229,9],[1854,1853,1856,9],[1858,1857,1229,9],[1229,1854,1859,9],[1859,1858,1229,9],[1855,1858,1859,9],[1860,1864,1861,9],[1866,1860,1865,9],[1867,1865,1860,9],[1874,1869,1872,9],[1878,1877,1881,9],[1898,1901,1897,9],[1904,1228,1900,9],[1228,1899,1900,9],[1904,1902,1228,9],[1900,1225,1904,9],[1901,1900,1897,9],[1225,1900,1901,9],[1908,1909,1905,9],[1913,1907,1910,9],[1906,1910,1912,9],[1472,1911,1912,9],[1910,1903,1912,9],[1910,1907,1903,9],[1905,1471,1908,9],[1914,1915,1917,9],[1914,1920,1918,9],[1914,1918,1915,9],[1921,1916,1915,9],[1919,1920,1921,9],[1914,1917,1922,9],[1930,1925,1929,9],[1930,1931,1933,9],[1925,1932,1927,9],[1937,1938,1936,9],[1938,1939,1936,9],[1936,1939,1934,9],[1934,1937,1936,9],[1940,1937,1934,9],[1939,1924,1935,9],[1943,1944,1942,9],[1942,1944,1945,9],[1947,1945,1948,9],[1946,1945,1947,9],[1941,1945,1946,9],[1941,1946,1947,9],[1947,1943,1941,9],[1943,1949,1944,9],[1623,1951,1955,9],[1951,1952,1950,9],[1953,1623,1954,9],[1955,1954,1623,9],[1959,1957,1956,9],[1961,1959,1960,9],[1962,1961,1960,9],[1963,1958,1964,9],[1964,1958,1957,9],[1960,1959,1956,9],[1960,1963,1962,9]],w:[0.0504,0.0302,0.1169,0.1887,0.198,0.0812,0.0812,0.2106,0.019,0,0,0,0,0,0.2783,0.2663,0.2697,0.1697,0.1975,0.1973,0.45,0.2189,0.2116,0.1438,0.3127,0.2348,0.3602,0.3947,0.5794,0.4097,0.5977,0.6463,0.4672,0.7077,0.7581,0.5974,0.8647,0.6417,0.8401,0.6751,0.7865,0.8456,0.9921,0.9686,0.6417,0.6751,0.4799,0.8647,0.9368,0.9647,0.8456,0.9974,0.9613,1,1,0.9368,1,0.8631,1,0.7894,0.7369,0.8662,0.6767,0.7758,0.6022,0.6487,0.5403,0.6396,0.6229,0.6172,0.4977,0.565,0.5586,0.4511,0.4511,0.7803,0.6767,0.6159,0.6118,0.6032,0.6517,0.6454,0.0093,0.0018,0.0227,0.0227,0,0.0398,0.039,0.197,0,0.2844,0.2843,0.2395,0.3226,0.3173,0.3176,0.3325,0.3071,0.3161,0.3185,0.3156,0.3173,0.318,0.3149,0.3045,0.3225,0.3027,0.2779,0.2846,0.1981,0.1985,0.1064,0.1071,0.036,0.036,0.0013,0.0013,0.0159,0.0159,0.0574,0.1272,0.2664,0.2601,0.4256,0.1444,0.1696,0.1731,0.2679,0.2699,0.0563,0.0798,0.2601,0.1288,0.0498,0.0662,0.5991,0.4511,0.4511,0.5563,0.5587,0.3127,0.2116,0.1221,0.5981,0.5976,0.4484,0.0723,0.5794,0.4097,0.3602,0.6463,0.7581,0.7758,0.7077,0.4672,0,0,0.1438,0.2348,0.3947,0.0504,0.0302,0.1169,0.2575,0,0,0,0.0067,0.0648,0.1731,0.175,0.2874,0.6487,0.5351,0.4977,0,0,0,0,0.0187,0.2333,0,0,0,0.0336,0.21,0,0,0,0,0,0,0,0,0,0,0.0636,0,0,0,0,0,0,0,0.1045,0.0437,0.0615,0,0,0,0,0,0.0958,0.2526,0.2165,0.2266,0,0,0,0,0,0,0,0,0.1072,0.1504,0.2085,0,0,0.1162,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0376,0,0,0,0,0.0735,0,0,0,0.2984,0.1979,0,0,0,0,0.3354,0.301,0.3033,0.2638,0,0,0,0,0,0.0007,0,0,0,0,0,0,0,0,0.2563,0.2248,0.2142,0.2398,0.3034,0.2133,0.2429,0.2935,0.3084,0.1321,0.1509,0,0.0007,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0937,0,0.1383,0.1313,0.0941,0.1567,0.0585,0.1715,0.1715,0.0161,0,0.036,0.0089,0,0.0135,0.0294,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0937,0.0941,0.1383,0.1313,0.1567,0,0,0.0585,0.1715,0.1715,0.0746,0.108,0.108,0.064,0.0519,0.037,0.0159,0.0161,0,0.0557,0.0725,0,0.036,0.0482,0.0087,0.0135,0,0,0.0294,0.0106,0.0586,0,0.0122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0573,0.0468,0,0.0509,0.0509,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.3504,0.4356,0.4085,0.3172,0.3131,0.2953,0.304,0.1457,0.0039,0.304,0.1554,0.0234,0,0.4085,0.4356,0.4502,0.3906,0.3802,0.3906,0.3125,0.3456,0.3131,0.254,0.1734,0.2953,0.1631,0.3504,0.0576,0.0325,0,0,0,0,0.1209,0,0,0,0.3078,0.2923,0,0,0,0,0.0509,0.0509,0.108,0.108,0.2787,0.3058,0.4085,0.4079,0.1021,0.2208,0.3225,0.3435,0.5656,0.5637,0.4905,0.5656,0.4413,0.4143,0.4292,0.4105,0.4413,0.3934,0.4131,0.4664,0.4143,0.4292,0.4826,0.4131,0.4826,0.4486,0.4156,0.3455,0.254,0.4105,0.3934,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0234,0.1554,0.1457,0.0039,0.1734,0.1631,0.0324,0.0576,0.3078,0.1209,0,0,0,0.4079,0.4085,0.4799,0.2787,0.2923,0.3435,0.1021,0.2208,0.3058,0.3225,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0519,0.0573,0.0468,0.0746,0.064,0.037,0.0159,0.0106,0.0725,0,0,0,0.0122,0,0.0586,0.0557,0.0482,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2047,0.1443,0.5412,0.505,0.6167,0.6154,0.5976,0.3437,0.2893,0.5162,0.3655,0.5442,0.4914,0.4995,0.558,0.5552,0.5805,0.4892,0.4253,0.4158,0.4452,0.4277,0.4593,0.6111,0.5977,0.2528,0,0.1205,0.2456,0.1402,0,0.0924,0,0,0.1571,0.1124,0.1154,0.097,0.1634,0.1626,0.2006,0.1994,0.1818,0.0208,0.0381,0.0215,0.0202,0.0009,0,0.0275,0,0,0.0339,0.0307,0,0,0,0,0,0,0,0,0,0.1521,0.1367,0.187,0.2236,0.2174,0.225,0.2072,0.1321,0.093,0.0947,0.205,0.2109,0.1366,0.1532,0.2266,0.0967,0.1143,0.2272,0.154,0.2279,0.1883,0.1554,0.1944,0.1032,0.4167,0.1827,0.0961,0.0945,0.1518,0.418,0.361,0.3928,0.2588,0.3783,0.2205,0.1665,0.1713,0.2149,0.2475,0.3262,0.2096,0.2992,0.3173,0.2986,0.2679,0.4149,0.2772,0.3184,0.4375,0.442,0.4131,0.3282,0.4508,0.3188,0.4517,0.3045,0.2944,0.2352,0.4132,0.4664,0.5091,0.3525,0.4689,0.4898,0.3628,0.4388,0.3524,0.4526,0.3263,0.3282,0.3666,0.4602,0.531,0.5326,0.3805,0.3611,0.3562,0.4634,0.4148,0.5212,0.5453,0.5438,0.5645,0.4636,0.422,0.3675,0.3805,0.4593,0.5459,0.5564,0.4896,0.3749,0.4239,0.5204,0.6008,0.4808,0.464,0.6019,0.4415,0.4818,0.5867,0.5936,0.56,0.561,0.557,0.5245,0.5654,0.5823,0.5716,0.5376,0.6482,0.6148,0.6128,0.6091,0.5823,0.4989,0.5046,0.5416,0.6318,0.5918,0.6249,0.5315,0.5986,0.5153,0.4947,0.504,0.5329,0.5864,0.5613,0.5832,0.6174,0.6274,0.6255,0.6579,0.5309,0.5465,0.6686,0.5864,0.5813,0.6206,0.4907,0.4932,0.5652,0.6408,0.6641,0.6541,0.5596,0.5523,0.5072,0.5706,0.5778,0.6356,0.5084,0.5401,0.6664,0.6965,0.5943,0.5784,0.6263,0.5455,0.6617,0.5315,0.5372,0.6041,0.6472,0.6473,0.6191,0.5867,0.5926,0.5881,0.5799,0.6241,0.5525,0.545,0.5386,0.603,0.5882,0.5628,0.5759,0.6127,0.6047,0.4825,0.5993,0.5246,0.5292,0.4393,0.456,0.4781,0.5982,0.5641,0.5675,0.5009,0.457,0.5533,0.4407,0.4112,0.5545,0.4349,0.5392,0.5737,0.4033,0.5598,0.3935,0.3497,0.5285,0.5251,0.3584,0.3497,0.5193,0.3781,0.5047,0.5146,0.5078,0.3343,0.4997,0.5024,0.4513,0.3302,0.3694,0.4927,0.4677,0.3074,0.3355,0.424,0.4399,0.3028,0.3041,0.3418,0.4054,0.4584,0.4532,0.3079,0.2899,0.4218,0.423,0.2861,0.2068,0.3768,0.4365,0.4795,0.2362,0.24,0.3836,0.3737,0.2085,0.2411,0.4092,0.3738,0.3771,0.2192,0.3553,0.3417,0.3747,0.3219,0.0964,0.1422,0.0608,0.0615,0.0584,0.5057,0.5053,0.5054,0.5416,0.6605,0.619,0.6633,0.5509,0.6127,0.5961,0.6402,0.6371,0.2553,0.2505,0.2734,0.2251,0.088,0,0,0.2016,0,0,0.2331,0.2331,0.1938,0.0934,0.133,0.2312,0.1826,0.047,0.0581,0.0554,0.0024,0.1653,0.2044,0.0094,0.2343,0.1903,0.0107,0.244,0.2441,0.1777,0.2649,0.0941,0.0913,0.3137,0.1225,0.2887,0.1232,0.2654,0.119,0.1013,0.222,0.2138,0.1003,0.3216,0.2692,0.211,0.2199,0.3673,0.3663,0.207,0.3347,0.4088,0.3949,0.2121,0.2134,0.2121,0.2064,0.2152,0.2693,0.269,0.3834,0.3736,0.3747,0.3339,0.196,0.1998,0.1989,0.267,0.4165,0.4165,0.2003,0.367,0.19,0.3514,0.1993,0.3535,0.3401,0.1853,0.4015,0.1789,0.3682,0.2515,0.3356,0.3284,0.3725,0.2323,0.2288,0.3817,0.3945,0.3938,0.3807,0.3858,0.233,0.3781,0.3743,0.354,0.4031,0.2057,0.2032,0.3055,0.4063,0.3835,0.4063,0.3471,0.2914,0.2184,0.2825,0.2149,0.207,0.2291,0.2043,0.3372,0.3484,0.3484,0.3148,0.3743,0.3481,0.1737,0.3236,0.1855,0.1695,0.1659,0.373,0.1666,0.1717,0.3288,0.3034,0.1867,0.1913,0.3937,0.3936,0.3223,0.195,0.3563,0.3417,0.2135,0.1906,0.5391,0.5037,0.6729,0.5731,0.5728,0.6312,0.6209,0.6585,0.5984,0.557,0.6611,0.5292,0.5264,0.657,0.5955,0.6281,0.6687,0.5275,0.5619,0.6872,0.5984,0.5369,0.5044,0.6014,0.4711,0.5015,0.5985,0.5934,0.4749,0.6159,0.6378,0.5515,0.483,0.6106,0.612,0.5533,0.5208,0.4937,0.6148,0.6069,0.1732,0.2059,0.2642,0.1443,0.1883,0.1197,0.1889,0.279,0.1639,0.2124,0.2855,0.0953,0.1473,0.2418,0.035,0.081,0.1569,0.2443,0.2009,0.2317,0.2674,0.1871,0.1306,0.1869,0.1032,0.1134,0.0652,0.1318,0.1786,0.1836,0.1782,0.1691,0.174,0.1409,0.1441,0.1541,0.0928,0.0692,0.173,0.0952,0.1791,0.1159,0.1032,0.156,0,0,0,0,0,0,0,0,0,0,0.0075,0,0,0.0274,0.0032,0,0,0,0,0.1993,0.183,0.3492,0.3486,0.2841,0.2748,0.3953,0.2041,0.3442,0.1694,0.1729,0.3823,0.4078,0.4118,0.2096,0.4136,0.2378,0.3727,0.2039,0.223,0.3271,0.3424,0.3176,0.3434,0.3439,0.353,0.2559,0.273,0.1839,0.179,0.1784,0.1851,0.3481,0.197,0.4076,0.1972,0.2939,0.3014,0.3739,0.3433,0.3259,0.2191,0.2227,0.2274,0.348,0.3678,0.2114,0.222,0.3701,0.3405,0.323,0.2399,0.326,0.1694,0.2753,0.3788,0.358,0.2022,0.1633,0.1954,0.39,0.18,0.1881,0.3602,0.3967,0.3602,0.1982,0.2683,0.1176,0.1186,0.2129,0.3153,0.2624,0.1425,0.1338,0.0771,0.2809,0.2375,0.2324,0.2281,0.0896,0.2417,0.088,0.0729,0.1924,0.2628,0.1714,0.218,0.2424,0.0555,0.0609,0.0834,0.0561,0.1966,0.1918,0.1952,0.2008,0.0478,0.1502,0.1501,0.0519,0.0625,0.0477,0.0366,0.5052,0.4687,0.5092,0.536,0.5805,0.6001,0.6023,0.6185,0.5467,0.5325,0.5807,0.5712,0.5243,0.5645,0.5458,0.5863,0.5388,0.3194,0.3545,0.1563,0.2553,0.3111,0.3111,0.1385,0.3247,0.1762,0.1541,0.1905,0.2972,0.1407,0.1265,0.0999,0.1941,0.3002,0.0679,0.2708,0.2733,0.3396,0.3402,0.3997,0.2044,0.1906,0.1841,0.1867,0.3923,0.3893,0.2237,0.3461,0.4262,0.3693,0.2424,0.207,0.2103,0.3708,0.188,0.1981,0.2004,0.375,0.356,0.1959,0.3852,0.1993,0.3736,0.2283,0.366,0.3885,0.2105,0.3553],t:"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm"},membrane:{v:[0.88,-0.0252,2.2148,0.88,-0.0252,2.2148,0.8674,-0.02,2.2144,0.8688,-0.02,2.2128,0.8688,-0.02,2.2128,0.8816,0.0017,2.2275,0.866,0.0161,2.216,0.8824,0,2.2275,0.8821,-0.0017,2.2277,0.9069,0,2.2283,0.9048,-0.0126,2.2277,0.9195,-0.0121,2.2255,0.92,-0.0204,2.2223,0.9405,-0.0172,2.2156,0.9349,-0.0205,2.2139,0.921,-0.0228,2.2184,0.9206,-0.0228,2.216,0.9206,-0.0228,2.216,0.9001,-0.0248,2.2208,0.9068,-0.0241,2.2174,0.9068,-0.0241,2.2174,0.8931,-0.0252,2.2163,0.8931,-0.0252,2.2163,0.8805,-0.0252,2.2187,0.8661,-0.0162,2.216,0.8643,-0.0004,2.2181,0.8813,-0.0123,2.226,0.8644,-0.0003,2.218,0.8644,-0.0003,2.218,0.8644,-0.0003,2.218,0.9037,-0.021,2.2246,0.881,-0.0208,2.2225,0.9553,0.0078,2.1981,0.9387,0.017,2.207,0.9361,0.0105,2.2053,0.9357,0.0019,2.2051,0.9355,-0,2.2058,0.9163,-0.0002,2.2096,0.9036,-0.0004,2.2091,0.9357,-0.0018,2.2051,0.8898,-0.0001,2.2071,0.917,0.0122,2.2101,0.8804,-0.0116,2.2083,0.904,-0.0126,2.2105,0.8788,-0.0013,2.2067,0.8789,0,2.2065,0.904,0.0126,2.2105,0.9112,0.0208,2.2138,0.9345,0.0205,2.2119,0.9345,0.0205,2.2119,0.948,0.0168,2.2067,0.9479,0.0166,2.2068,0.9582,0.0122,2.2009,0.9582,0.0122,2.2009,0.9206,0.0228,2.216,0.9206,0.0228,2.216,0.9068,0.0241,2.2174,0.9068,0.0241,2.2174,0.9634,0.0075,2.198,0.9634,0.0075,2.198,0.9647,-0,2.1974,0.9647,0,2.1975,0.8797,0.0128,2.2086,0.8803,0.0213,2.2113,0.8931,0.0252,2.2163,0.8931,0.0252,2.2163,0.88,0.0252,2.2148,0.88,0.0252,2.2148,0.8701,0.0162,2.2113,0.8688,0.02,2.2128,0.8688,0.02,2.2128,0.8709,0.0082,2.2103,0.8788,0.0013,2.2067,0.8718,-0,2.2088,0.8719,-0,2.2091,0.8719,-0,2.2091,0.8719,-0,2.2091,0.9634,-0.0075,2.198,0.9634,-0.0075,2.198,0.9571,-0,2.1978,0.9389,-0.0171,2.207,0.9345,-0.0205,2.2119,0.9345,-0.0205,2.2119,0.9479,-0.0166,2.2068,0.9479,-0.0166,2.2068,0.9517,-0.0113,2.2005,0.9582,-0.0122,2.2009,0.9582,-0.0122,2.2009,0.9555,-0.007,2.1979,0.9374,-0.0102,2.2049,0.917,-0.0122,2.2101,0.9183,-0.0203,2.2128,0.905,-0.0209,2.2136,0.8809,-0.0212,2.2113,0.8701,-0.0162,2.2113,0.9597,-0.0001,2.2052,0.9652,0.0002,2.1991,0.956,-0.0099,2.2083,0.964,0.0075,2.1996,0.964,-0.0075,2.1996,0.9393,-0.0102,2.2181,0.9192,0,2.226,0.9483,-0.0167,2.2085,0.9588,-0.0122,2.2026,0.9288,0.0218,2.2164,0.9451,0.0156,2.2136,0.9588,0.0122,2.2026,0.9561,0.0093,2.2084,0.9384,0.0023,2.2189,0.9383,-0.0001,2.2181,0.9384,-0.0018,2.2188,0.9382,0.011,2.2185,0.9525,-0,2.2105,0.882,0.0117,2.2265,0.881,0.0208,2.2224,0.9038,0.0211,2.2246,0.8805,0.0252,2.2187,0.9003,0.0248,2.2208,0.9246,0.0203,2.221,0.8674,0.02,2.2144,0.9068,0.0124,2.2276,0.9195,0.0121,2.2255],f:[[1,2,4,12],[29,5,6,12],[28,7,5,12],[8,9,7,12],[8,10,9,12],[10,11,9,12],[10,12,11,12],[12,13,11,12],[12,14,13,12],[15,14,12,12],[15,17,14,12],[15,18,17,12],[17,18,20,12],[20,18,22,12],[18,23,22,12],[22,23,1,12],[23,2,1,12],[2,23,24,12],[25,26,8,12],[26,10,8,12],[30,15,12,12],[18,15,30,12],[30,12,10,12],[26,30,10,12],[25,31,26,12],[31,30,26,12],[24,23,31,12],[23,18,31,12],[31,18,30,12],[24,31,25,12],[27,8,7,12],[34,33,32,12],[34,32,35,12],[37,35,36,12],[37,34,35,12],[35,32,79,12],[35,79,36,12],[37,36,39,12],[41,34,37,12],[41,33,34,12],[38,41,37,12],[40,38,42,12],[42,38,43,12],[38,37,43,12],[44,40,42,12],[45,40,44,12],[46,41,38,12],[40,46,38,12],[47,33,41,12],[46,47,41,12],[47,49,33,12],[51,33,49,12],[33,53,32,12],[51,53,33,12],[55,49,47,12],[57,55,47,12],[59,32,53,12],[59,61,32,12],[62,47,46,12],[62,46,40,12],[63,57,47,12],[63,47,62,12],[65,57,63,12],[67,65,63,12],[68,67,63,12],[70,67,68,12],[68,63,71,12],[71,63,62,12],[72,40,45,12],[72,62,40,12],[71,62,76,12],[76,62,72,12],[75,72,45,12],[61,77,79,12],[32,61,79,12],[39,36,79,12],[16,80,81,12],[83,81,80,12],[85,83,80,12],[86,83,85,12],[86,85,77,12],[79,77,88,12],[77,85,88,12],[80,88,85,12],[39,79,89,12],[89,79,88,12],[89,88,80,12],[90,39,89,12],[37,39,90,12],[43,37,90,12],[91,89,80,12],[90,89,91,12],[91,80,16,12],[92,90,91,12],[43,90,92,12],[42,43,93,12],[93,43,92,12],[74,45,44,12],[73,44,42,12],[94,42,93,12],[73,42,94,12],[94,93,3,12],[3,93,0,12],[93,92,21,12],[0,93,21,12],[19,91,16,12],[21,92,19,12],[92,91,19,12],[98,96,58,12],[52,98,58,12],[58,96,60,12],[95,99,96,12],[97,99,95,12],[13,97,100,12],[11,13,100,12],[9,11,101,12],[11,100,101,12],[13,14,102,12],[13,102,97,12],[99,97,103,12],[97,102,103,12],[82,102,14,12],[14,17,82,12],[84,102,82,12],[103,102,87,12],[87,102,84,12],[99,103,78,12],[78,103,87,12],[60,99,78,12],[96,99,60,12],[54,104,48,12],[104,50,48,12],[104,105,50,12],[106,98,52,12],[105,106,50,12],[107,106,105,12],[107,96,98,12],[106,107,98,12],[112,107,108,12],[109,112,108,12],[101,100,110,12],[101,110,109,12],[107,105,111,12],[108,107,111,12],[97,112,100,12],[97,95,112,12],[112,109,110,12],[100,112,110,12],[95,96,107,12],[95,107,112,12],[50,106,52,12],[7,9,113,12],[5,7,113,12],[6,5,113,12],[114,113,115,12],[114,115,116,12],[116,115,117,12],[117,118,104,12],[115,118,117,12],[118,105,104,12],[118,111,105,12],[6,113,114,12],[119,114,116,12],[6,114,119,12],[116,69,119,12],[66,69,116,12],[117,66,116,12],[64,66,117,12],[56,64,117,12],[54,56,104,12],[104,56,117,12],[101,109,108,12],[113,120,115,12],[9,101,120,12],[113,9,120,12],[121,111,118,12],[115,121,118,12],[120,121,115,12],[121,108,111,12],[101,108,121,12],[120,101,121,12]],w:[0.7244,0.7244,0.7103,0.7364,0.7364,0.5257,0.6854,0.5252,0.522,0.5026,0.5135,0.5452,0.6073,0.6922,0.7388,0.6825,0.7316,0.7316,0.6412,0.7039,0.7039,0.7158,0.7158,0.6647,0.6866,0.6537,0.5489,0.6558,0.6558,0.6558,0.5716,0.6054,1,0.8674,0.907,0.9118,0.8978,0.8596,0.8545,0.9121,0.8655,0.8502,0.8276,0.8286,0.849,0.8519,0.8284,0.775,0.7788,0.7788,0.8497,0.8494,0.9412,0.9412,0.7316,0.7316,0.7039,0.7039,0.987,0.987,0.9953,0.9935,0.8209,0.7794,0.7158,0.7158,0.7244,0.7244,0.7609,0.7364,0.7364,0.777,0.8489,0.801,0.7966,0.7966,0.7966,0.987,0.987,1,0.8673,0.7788,0.7788,0.8494,0.8494,0.9657,0.9412,0.9412,1,0.9122,0.8502,0.7983,0.774,0.7818,0.7609,0.8535,0.9614,0.8001,0.9527,0.9527,0.6447,0.535,0.8142,0.9073,0.7042,0.7212,0.9073,0.798,0.6313,0.6463,0.6338,0.6391,0.7639,0.5415,0.6054,0.5724,0.6647,0.641,0.6223,0.7103,0.5153,0.5452],t:"mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm"}};
var GZ_BODY_PALETTE=["#38383a", "#302f31", "#404043", "#444244", "#28282a", "#4b4846", "#514d46", "#686156", "#605a50"];
var GZ_BODY_MESH={v:[-0.06,0.4686,0.69,0.0213,0.4524,0.74,0.0798,0.2979,0.6208,0.03,0.3111,0.58,0.0993,0.4115,0.788,0.1277,0.2713,0.66,0.1632,0.3329,0.8274,0.1673,0.2199,0.6923,0.2156,0.2373,0.8596,0.1976,0.155,0.7171,0.2472,0.1228,0.8791,0.2441,-0.1215,0.8771,0.2156,-0.0797,0.7318,0.2103,-0.2327,0.8563,0.1958,-0.1533,0.7156,0.0221,-0.4572,0.7405,0.0801,-0.2997,0.621,-0.06,-0.464,0.69,0.03,-0.3082,0.58,-0.142,-0.4564,0.6395,-0.0197,-0.2974,0.5393,-0.2824,-0.3317,0.5531,-0.1072,-0.2198,0.4678,-0.3362,-0.2379,0.52,-0.1386,-0.1559,0.4421,-0.13,0.5858,0.84,-0.0069,0.5694,0.8698,0.1057,0.5058,0.8971,0.2069,0.4174,0.9217,0.2785,0.2922,0.939,0.3267,0.1516,0.9507,0.3338,-0.154,0.9524,0.2858,-0.2974,0.9408,0.1108,-0.5168,0.8984,-0.0066,-0.5706,0.8699,-0.13,-0.5867,0.84,-0.2533,-0.5703,0.8101,-0.3691,-0.5131,0.782,-0.14,0.6153,1.02,-0.004,0.5865,1.008,0.1226,0.5254,0.9968,0.2291,0.4265,0.9874,0.3164,0.3045,0.9797,0.3642,0.1561,0.9755,0.3946,0,0.9728,0.3705,-0.158,0.975,0.3133,-0.3024,0.98,0.1216,-0.5236,0.9969,-0.003,-0.5905,1.0079,-0.14,-0.6063,1.02,-0.2756,-0.5848,1.032,-0.4061,-0.5326,1.0435,-0.5959,-0.3041,1.0602,-0.6556,-0.1596,1.0655,-0.6747,0,1.0672,-0.6522,0.1586,1.0652,-0.6019,0.3081,1.0608,-0.5143,0.4325,1.053,-0.4051,0.5305,1.0434,-0.1,0.5397,1.18,0.0237,0.5148,1.1375,0.1435,0.4705,1.0963,0.2404,0.3797,1.063,0.3204,0.2707,1.0355,0.3642,0.1387,1.0204,0.3813,0,1.0146,0.3705,-0.1406,1.0183,0.1413,-0.4662,1.097,0.0241,-0.5168,1.1373,-0.1,-0.5407,1.18,-0.5185,-0.2695,1.3239,-0.5631,-0.1384,1.3392,-0.5806,0,1.3452,-0.5642,0.1388,1.3396,-0.5142,0.2668,1.3224,-0.4426,0.3822,1.2978,-0.3426,0.4687,1.2634,-0.2243,0.5174,1.2227,0.0779,0.4558,1.2928,0.1794,0.4105,1.2484,0.2718,0.3415,1.208,0.3723,0.122,1.164,0.3879,0,1.1572,0.3737,-0.1224,1.1634,0.3368,-0.2397,1.1795,0.2711,-0.3408,1.2083,0.1795,-0.4107,1.2484,0.0778,-0.4553,1.2929,-0.03,-0.479,1.34,-0.1381,-0.4566,1.3873,-0.2405,-0.4127,1.4321,-0.3266,-0.3357,1.4698,-0.3963,-0.2394,1.5002,-0.4405,-0.1245,1.5196,-0.4537,0,1.5253,-0.3909,0.2359,1.4979,-0.3242,0.333,1.4687,-0.2399,0.4115,1.4318,-0.1403,0.4659,1.3883,0.1609,0.4627,1.4583,0.2715,0.4112,1.4202,0.3671,0.3354,1.3872,0.4866,0.1227,1.346,0.505,0,1.3397,0.4894,-0.1235,1.345,0.445,-0.2397,1.3604,0.3685,-0.3368,1.3867,0.2726,-0.4132,1.4198,0.04,-0.4765,1.5,-0.0787,-0.4544,1.5409,-0.1922,-0.4124,1.5801,-0.2876,-0.3359,1.613,-0.3629,-0.2385,1.6389,-0.4035,-0.1219,1.6529,-0.4237,0,1.6599,-0.3645,0.2395,1.6395,-0.2841,0.3324,1.6118,-0.1928,0.4134,1.5803,-0.0801,0.4595,1.5414,0.07,0.5056,1.63,0.1851,0.4853,1.5974,0.2892,0.429,1.5679,0.3808,0.3512,1.5419,0.4504,0.2481,1.5222,0.516,0,1.5036,0.4976,-0.1294,1.5088,0.4564,-0.252,1.5205,0.3811,-0.3514,1.5419,-0.1536,-0.4374,1.6933,-0.2425,-0.353,1.7185,-0.3623,-0.1309,1.7525,-0.373,0,1.7555,-0.3607,0.1304,1.7521,-0.3159,0.2517,1.7393,-0.2389,0.349,1.7175,-0.1487,0.4279,1.692,-0.0451,0.4852,1.6626,0.108,0.4547,1.74,0.2026,0.4429,1.6927,0.2919,0.3996,1.648,0.3691,0.3275,1.6094,0.4258,0.2301,1.5811,0.461,0.1186,1.5635,0.4783,0,1.5548,0.4607,-0.1186,1.5637,0.4235,-0.2285,1.5822,0.3684,-0.3267,1.6098,0.2923,-0.4004,1.6479,0.2029,-0.4442,1.6926,0.108,-0.4631,1.74,0.0139,-0.4403,1.787,-0.0759,-0.3995,1.8319,-0.1522,-0.3264,1.8701,-0.2546,0,1.9213,-0.2417,0.1175,1.9148,-0.2066,0.2278,1.8973,-0.1542,0.3289,1.8711,-0.0742,0.3959,1.8311,0.0133,0.4435,1.7874,0.18,0.4015,1.85,0.2534,0.3882,1.7959,0.455,0.1044,1.6475,0.4647,0,1.6404,0.4539,-0.104,1.6483,0.4244,-0.1999,1.67,0.3804,-0.284,1.7024,0.3234,-0.3518,1.7444,0.254,-0.3915,1.7955,0.18,-0.4057,1.85,0.1057,-0.3928,1.9047,0.0361,-0.353,1.9559,-0.0207,-0.2844,1.9978,-0.0685,-0.2033,2.033,-0.0939,-0.104,2.0517,-0.1044,0,2.0594,-0.0988,0.1058,2.0553,-0.0707,0.2051,2.0346,-0.0223,0.2866,1.999,0.27,0.3401,1.96,0.3289,0.3341,1.9011,0.3818,0.2945,1.8482,0.4277,0.2398,1.8024,0.4634,0.1698,1.7666,0.4876,0.0887,1.7424,0.497,0,1.733,0.4851,-0.0877,1.7449,0.4631,-0.1696,1.7669,0.4295,-0.2426,1.8005,0.3811,-0.2926,1.8489,0.27,-0.3395,1.96,0.2112,-0.3335,2.0188,0.1569,-0.2979,2.0731,0.1108,-0.2421,2.1192,0.0742,-0.1719,2.1558,0.0555,-0.0874,2.1745,0.0472,0,2.1828,0.0546,0.0878,2.1754,0.0755,0.1708,2.1545,0.1101,0.2432,2.1199,0.38,0.2873,2.05,0.4264,0.2804,1.9959,0.4693,0.2506,1.9458,0.5074,0.2064,1.9014,0.5371,0.1469,1.8668,0.535,-0.145,1.8692,0.5054,-0.2031,1.9037,0.333,-0.2842,2.1048,0.2898,-0.253,2.1552,0.2523,-0.2069,2.199,0.48,0.24,2.14,0.5216,0.2323,2.0984,0.5593,0.2053,2.0607,0.5942,0.1708,2.0258,0.4,-0.2073,2.22,0.3683,-0.167,2.2517,0.3659,0.1706,2.2541,0.3999,0.2075,2.2201,0.55,0.1849,2.22,0.5851,0.1783,2.1887,0.6182,0.1609,2.1592,0.647,0.1321,2.1335,0.6839,0.0488,2.1007,0.6873,0,2.0976,0.682,-0.0482,2.1023,0.6696,-0.094,2.1134,0.6194,-0.1637,2.1581,0.5853,-0.1791,2.1886,0.55,-0.1861,2.22,0.514,-0.1829,2.2521,0.4819,-0.1606,2.2807,0.4532,-0.1318,2.3063,0.4311,-0.0934,2.326,0.4534,0.1315,2.3061,0.4813,0.1619,2.2812,0.5142,0.182,2.2519,0.603,0.1358,2.278,0.6475,0.1156,2.2282,0.6672,0.0964,2.2061,0.6817,0.0683,2.1898,0.6898,0.0349,2.1808,0.6939,0,2.1762,0.6894,-0.0348,2.1812,0.6805,-0.0672,2.1912,0.667,-0.0961,2.2063,0.6478,-0.1166,2.2278,0.6264,-0.1312,2.2518,0.603,-0.1361,2.278,0.5797,-0.1306,2.3041,0.5575,-0.1184,2.329,0.54,-0.0946,2.3486,0.5259,-0.0668,2.3644,0.5389,0.0962,2.3498,0.5575,0.1184,2.329,0.58,0.129,2.3038,0.6564,0.0728,2.2542,0.6654,0.0589,2.2378,0.6732,0.0425,2.2235,0.677,0.0217,2.2165,0.6788,0,2.2133,0.6655,-0.0592,2.2375,0.6566,-0.0735,2.2538,0.6225,-0.0807,2.316,0.6117,-0.0727,2.3357,0.6021,-0.0599,2.3531,0.6026,0.0589,2.3522,0.6115,0.0732,2.336,0.6226,0.0802,2.3159,0.2412,-0.3497,0.9182,0.2089,-0.3076,0.8614,0.0558,-0.5328,0.865,0.0639,-0.4677,0.7859,0.0981,-0.4085,0.7873,-0.0705,0.6049,0.9876,-0.0661,0.6081,0.8816,0.1769,0.4802,0.9786,0.1738,0.4861,0.9242,0.3835,-0.0799,0.9712,0.3646,-0.0799,0.9587,0.3493,0,0.9562,0.3436,-0.233,0.9728,0.3422,-0.2398,0.9536,0.349,0.2123,1.0181,0.3664,0.2382,0.9806,0.2448,-0.3846,1.0615,0.1949,-0.4407,1.0638,0.1911,-0.485,1.0043,0.2343,-0.4324,0.987,0.3862,0.0635,1.1339,0.3961,0.0712,1.0328,0.2243,-0.3904,1.2018,0.2082,-0.4313,1.1003,0.3925,0.2915,1.3423,0.3353,0.3018,1.2182,0.4838,0.0623,1.3096,0.4191,0.0638,1.1833,0.124,0.4985,1.591,0.1078,0.4948,1.5007,0.04,0.4712,1.5,0.5127,-0.0653,1.4766,0.5205,-0.0653,1.3628,0.4227,-0.3044,1.503,0.424,-0.3031,1.395,0.2917,-0.4338,1.5672,0.2373,-0.4619,1.5576,0.2278,-0.4599,1.4606,0.2482,0.4347,1.6548,0.2483,0.4781,1.5937,0.4556,0.1802,1.5602,0.4896,0.1962,1.5173,0.4835,0.0615,1.5475,0.5282,0.0684,1.5048,0.5021,0.1308,1.5076,0.2486,-0.4357,1.6546,0.2463,-0.4714,1.5945,0.1516,-0.4673,1.6989,0.1342,-0.5023,1.63,0.1846,-0.4832,1.5975,0.4251,0.2005,1.6695,0.4468,0.1595,1.6404,0.4624,0.1815,1.5749,0.4677,-0.0544,1.6261,0.4908,-0.0621,1.5596,0.3461,0.3305,1.8556,0.3042,0.3781,1.7836,0.3991,0.2816,1.8055,0.3716,0.3298,1.731,0.3211,0.3463,1.7461,0.5393,0.1177,1.8339,0.4999,0.1345,1.7579,0.527,0.234,2.0593,0.4696,0.2816,1.9821,0.6327,0.0612,1.9873,0.6279,0.0329,1.955,0.5836,0.0393,1.8522,0.5553,0.0761,1.8455,0.5936,0.1851,2.1562,0.5583,0.2372,2.088,0.6829,0.0265,2.0747,0.6613,0.0329,1.9871,0.6822,-0.0263,2.0753,0.6633,-0.0333,1.9851,0.6382,0,1.9818,0.6264,0.1309,2.2518,0.6332,0.1383,2.2269,0.6145,0.1856,2.1782,0.6739,0.0607,2.2201,0.6834,0.0892,2.1902,0.6852,-0.0131,2.202,0.7017,-0.019,2.1679,0.6729,-0.0422,2.2241,0.6737,-0.0606,2.2204,0.6841,-0.0904,2.189,-0.049,0.5518,0.8076,-0.0308,0.572,0.8709,-0.0981,0.5895,0.8545,0.0453,0.5253,0.8428,0.0886,0.4451,0.812,0.0738,0.506,0.8711,0.0133,0.5427,0.8516,0.2269,0.3554,0.9039,0.218,0.2826,0.875,0.2423,0.3275,0.9194,0.2803,0.2017,0.9113,0.2082,0.2088,0.8528,0.2859,0.2339,0.9313,0.2821,-0.2222,0.914,0.2408,-0.1406,0.8735,0.2965,-0.1977,0.9309,0.2313,-0.3331,0.8939,0.1607,-0.3194,0.8303,0.2194,-0.3779,0.9125,-0.0508,-0.5712,0.8187,-0.1,-0.5669,0.8217,-0.0327,-0.5635,0.8537,-0.481,-0.2139,0.6352,-0.4035,-0.1457,0.5502,-0.3604,-0.2348,0.5455,-0.4775,0.2214,0.6291,-0.3399,0.2519,0.5347,-0.3548,0.1273,0.4983,-0.5074,0.2736,0.698,0.0758,0.5567,0.983,0.009,0.5644,0.9151,0.0411,0.567,1.0115,0.1824,0.485,0.9609,0.1196,0.4946,0.9097,0.2075,0.4424,0.9834,0.1538,0.4925,0.9836,0.2735,0.3823,0.9595,0.2706,0.3164,0.9381,0.2115,0.4038,0.9305,0.2824,0.3321,0.9685,0.2447,0.393,0.9682,0.3386,0.2358,0.9654,0.32,0.1733,0.9479,0.2818,0.2735,0.9413,0.3504,0.1916,0.9768,0.17,-0.4975,0.9488,0.1141,-0.507,0.91,0.1835,-0.4402,0.9074,0.0604,-0.5671,0.9738,0.0061,-0.5699,0.9106,0.0974,-0.5224,0.9043,0.0216,-0.5762,1.0055,0.0851,-0.5454,1.0164,-0.1977,-0.6117,0.9474,-0.2414,-0.5735,0.8557,-0.1334,-0.5876,0.8454,-0.6279,0.231,0.9724,-0.6041,0.2784,1.029,-0.6387,0.1863,1.0393,-0.3521,0.568,0.9436,-0.2861,0.5598,0.8144,-0.3687,0.515,0.7787,-0.3213,0.5709,1.0314,-0.3821,0.5426,1.0421,-0.2032,0.6195,0.97,-0.1447,0.5919,0.8812,-0.2396,0.5776,0.8556,-0.1666,0.6083,1.0197,-0.2334,0.6013,1.0246,-0.0539,0.5882,1.0904,-0.0164,0.5842,1.0119,-0.1322,0.6146,1.0216,-0.0043,0.5351,1.1166,0.1843,0.4609,1.0513,0.2096,0.4331,1.0104,0.1301,0.5099,1.0205,0.1573,0.4621,1.0736,0.3031,0.3403,1.0271,0.2457,0.3979,0.9967,0.3153,0.2747,1.0454,0.2682,0.3379,1.0591,0.1893,-0.477,1.0454,0.1203,-0.5143,1.023,0.1393,-0.4765,1.071,0.2053,-0.4222,1.0606,0.0631,-0.5474,1.0651,-0.0016,-0.5833,1.0203,0.0888,-0.545,0.9888,0.0261,-0.5292,1.1054,0.0909,-0.4949,1.0979,-0.0339,-0.5592,1.1307,-0.1103,-0.5784,1.0807,-0.0764,-0.5326,1.1701,-0.5172,-0.3389,1.2721,-0.5088,-0.4034,1.0982,-0.4478,-0.3367,1.3587,-0.4228,0.4552,1.2071,-0.3969,0.5172,1.0743,-0.5084,0.4319,1.07,-0.3526,0.4617,1.2686,-0.42,0.3957,1.2967,-0.3175,0.5437,1.1592,-0.2638,0.5193,1.1984,-0.3163,0.4908,1.2198,-0.1995,0.5818,1.114,-0.1554,0.6094,1.0221,-0.1376,0.557,1.1413,-0.2218,0.5393,1.1673,0.0033,0.516,1.2463,-0.067,0.5265,1.1869,0.0397,0.4749,1.2606,-0.0095,0.4817,1.2865,0.2244,0.4194,1.1447,0.2284,0.3942,1.0574,0.1524,0.4607,1.0681,0.2499,0.3589,1.1876,0.2025,0.3976,1.2155,0.3035,0.3273,1.1285,0.2506,0.3664,1.0677,0.2802,0.3255,1.1762,0.3661,0.1969,1.1258,0.3575,0.1584,1.0681,0.3311,0.2416,1.0665,0.3627,0.1535,1.1524,0.3717,-0.2042,1.0912,0.3616,-0.1558,1.0117,0.3631,-0.1568,1.1379,0.3174,-0.315,1.1329,0.2635,-0.354,1.0707,0.2879,-0.3142,1.1967,0.1175,-0.4734,1.2332,0.0539,-0.4888,1.191,0.1245,-0.4609,1.1511,-0.0025,-0.5122,1.2696,-0.0157,-0.4743,1.3336,0.0406,-0.4599,1.3223,-0.1156,-0.4956,1.3282,-0.1935,-0.5041,1.2678,-0.1162,-0.5247,1.219,-0.128,-0.4599,1.3807,-0.0659,-0.4665,1.3661,-0.236,-0.4749,1.3398,-0.3144,-0.4636,1.2875,-0.2308,-0.5102,1.2393,-0.185,-0.46,1.3614,-0.4193,-0.2951,1.435,-0.4814,-0.2682,1.3676,-0.443,-0.3369,1.3349,-0.4073,-0.2539,1.4691,-0.3698,-0.2974,1.4635,-0.4869,0.1826,1.4529,-0.5055,0.2287,1.3552,-0.5545,0.1409,1.3526,-0.4223,0.2034,1.4823,-0.4418,0.1407,1.5008,-0.4099,0.3233,1.425,-0.3261,0.332,1.4711,-0.3606,0.2649,1.4982,-0.3418,0.4107,1.3689,-0.4284,0.3927,1.2936,-0.3303,0.3676,1.4142,-0.1089,0.506,1.3164,-0.1013,0.5233,1.2103,-0.2034,0.5191,1.227,-0.1032,0.4595,1.3901,0.1989,0.4449,1.3729,0.2597,0.4157,1.4184,0.2021,0.4446,1.453,0.3084,0.3863,1.3567,0.2786,0.35,1.2564,0.2075,0.3966,1.2594,0.3525,0.3529,1.4083,0.2996,-0.3806,1.3226,0.2123,-0.3986,1.2735,0.2856,-0.336,1.2293,0.2722,-0.392,1.3642,0.3308,-0.349,1.3491,0.0998,-0.4843,1.4413,0.0205,-0.4713,1.3798,0.0851,-0.4697,1.4972,-0.2722,-0.3789,1.5452,-0.2545,-0.3962,1.4453,-0.2311,-0.3844,1.5782,-0.35,-0.2924,1.6029,-0.3896,-0.2345,1.54,-0.3235,-0.328,1.4974,-0.3537,-0.2444,1.65,-0.405,0.1964,1.5977,-0.4302,0.1355,1.5318,-0.3702,0.2349,1.6119,-0.401,0.16,1.6301,-0.149,0.4521,1.5374,-0.1277,0.4582,1.4416,-0.2192,0.418,1.4582,-0.0253,0.4788,1.4743,-0.0108,0.4713,1.3857,0.0248,0.4686,1.4966,-0.0305,0.4639,1.5266,0.4926,0.1976,1.4663,0.4398,0.2366,1.3867,0.4622,0.223,1.5276,0.4888,-0.2049,1.4583,0.4469,-0.2404,1.3825,0.4809,-0.1415,1.352,0.4237,-0.3197,1.4885,0.3768,-0.3356,1.4398,0.4288,-0.2662,1.4116,0.2509,-0.4692,1.5438,0.1927,-0.451,1.4797,0.2656,-0.4161,1.4382,0.2208,-0.4693,1.6061,0.274,-0.4489,1.5986,0.0065,-0.4973,1.5792,-0.0542,-0.4608,1.5468,0.0453,-0.4752,1.5061,-0.0271,-0.4737,1.6072,0.0437,-0.4853,1.5896,-0.3173,-0.2968,1.6816,-0.3648,-0.2323,1.6363,-0.3005,-0.3259,1.603,-0.3804,-0.1876,1.7081,-0.3671,-0.2121,1.6492,-0.3428,-0.2031,1.719,-0.3651,0.1913,1.7233,-0.325,0.2268,1.7387,-0.3488,0.1599,1.7518,-0.2952,0.3098,1.7061,-0.2728,0.336,1.6391,-0.2425,0.3391,1.7249,-0.2883,0.2813,1.7458,-0.1346,0.4656,1.6341,-0.0943,0.4555,1.5518,-0.0707,0.4684,1.6577,-0.0018,0.5009,1.5875,0.0363,0.473,1.5082,0.0507,0.4954,1.6093,0.1462,0.4845,1.6944,0.1897,0.4438,1.701,0.1205,0.4525,1.7323,0.262,0.4557,1.6244,0.287,0.4044,1.6427,0.2347,0.4296,1.6679,0.3346,0.3901,1.5929,0.3562,0.3675,1.5525,0.3035,0.4171,1.5661,0.3479,0.3553,1.6035,0.3113,0.3865,1.6208,0.4611,-0.1876,1.5567,0.4469,-0.2339,1.5423,0.4808,-0.1441,1.5252,0.4278,-0.2133,1.579,0.4473,-0.1499,1.5734,0.4155,-0.3086,1.5657,0.383,-0.3446,1.5537,0.4378,-0.2666,1.5283,0.4098,-0.2654,1.5815,0.3427,-0.388,1.5863,0.3018,-0.4217,1.5724,0.3736,-0.3567,1.5392,0.3547,-0.3509,1.5968,0.248,-0.453,1.6296,0.2022,-0.4704,1.6079,0.2742,-0.4389,1.5727,0.2159,-0.4447,1.6595,0.2661,-0.4195,1.6442,0.0572,-0.4707,1.7412,-0.0071,-0.4655,1.7054,0.0776,-0.4845,1.6609,0.0968,-0.4539,1.7613,-0.0384,-0.4454,1.7818,-0.0402,-0.4042,1.8398,0.0184,-0.4244,1.8273,-0.1647,-0.3951,1.7842,-0.2257,-0.3608,1.7272,-0.166,-0.4281,1.6878,-0.1116,-0.3886,1.8123,-0.2449,-0.2976,1.8093,-0.2684,-0.3517,1.6858,-0.172,-0.3043,1.8646,-0.2648,-0.192,1.8868,-0.2381,-0.1445,1.9093,-0.2114,-0.2031,1.9071,-0.2751,0.1738,1.8765,-0.3498,0.1297,1.7647,-0.2156,0.1291,1.9418,0.2744,0.4162,1.7158,0.2167,0.4383,1.6827,0.2616,0.3882,1.7574,0.4583,0.1694,1.631,0.4509,0.1365,1.5965,0.4308,0.2036,1.6007,0.4468,0.1282,1.6578,0.4327,0.1717,1.6704,0.4593,-0.1739,1.6155,0.4242,-0.2207,1.5989,0.4558,-0.1257,1.5721,0.4057,-0.2788,1.6496,0.379,-0.2848,1.6979,0.4083,-0.2294,1.6858,0.3522,-0.3609,1.67,0.3077,-0.386,1.6435,0.3293,-0.3461,1.714,0.3603,-0.312,1.7011,0.2769,-0.4069,1.7463,0.2238,-0.4231,1.7299,0.2827,-0.3942,1.6854,0.2522,-0.3934,1.7787,0.0441,-0.4129,1.8971,0.0122,-0.4328,1.7981,0.1064,-0.3789,1.93,-0.1258,-0.1663,2.0292,-0.1955,-0.1161,1.9581,-0.0759,-0.1108,2.0652,-0.0396,0.3529,1.9396,-0.0527,0.3768,1.8673,0.01,0.3476,1.9414,0.0237,0.3987,1.8916,0.0203,0.4211,1.8224,0.0681,0.3913,1.891,0.1122,0.4286,1.8405,0.1513,0.4082,1.8419,0.1112,0.4002,1.8722,0.254,0.3876,1.8815,0.2405,0.3865,1.8178,0.1868,0.3981,1.8489,0.2858,0.3526,1.8873,0.3952,0.2921,1.7982,0.4148,0.2548,1.813,0.3931,0.2799,1.8382,0.4773,0.1486,1.7145,0.4271,0.1946,1.6728,0.4708,0.1533,1.772,0.4994,0.0401,1.6808,0.4649,0.0074,1.645,0.493,0.0076,1.7272,0.4678,-0.1507,1.705,0.4263,-0.1995,1.6775,0.448,-0.1138,1.6455,0.4566,-0.1722,1.7505,0.4759,-0.1106,1.7409,0.4477,-0.2285,1.7421,0.3984,-0.257,1.7117,0.4174,-0.2122,1.6794,0.4395,-0.2209,1.7945,0.4588,-0.185,1.7861,0.3487,-0.3329,1.8538,0.3222,-0.3457,1.7713,0.3828,-0.2904,1.8878,0.2772,-0.3724,1.8809,0.2091,-0.3952,1.8427,0.2438,-0.3957,1.7917,0.2044,-0.376,1.963,0.1373,-0.3722,1.9467,0.1954,-0.3856,1.8838,0.193,-0.3422,1.9971,0.2407,-0.3463,1.9631,0.1257,-0.3552,1.9976,0.0571,-0.3548,1.9566,0.0857,-0.3846,1.9115,0.1421,-0.3168,2.036,0.1749,-0.3306,2.0184,0.0457,-0.2379,2.1059,-0.0059,-0.2703,2.0173,0.0779,-0.1981,2.1346,0.103,-0.2296,2.1246,-0.0212,0.1609,2.1082,-0.0797,0.2139,2.0225,-0.1225,0.1261,2.0287,0.0518,0.1811,2.1326,0.0441,0.1171,2.1542,0.0565,0.2317,2.1232,0.1164,0.2317,2.1318,0.1011,0.1888,2.1564,0.0979,0.3035,2.0735,0.0782,0.3304,1.996,0.0222,0.2831,2.0254,0.1478,0.297,2.071,0.1216,0.2599,2.1026,0.227,0.3695,1.964,0.2196,0.3765,1.8899,0.27,0.3414,1.9608,0.4049,0.3034,1.9151,0.3776,0.2975,1.856,0.3323,0.3287,1.8867,0.4364,0.2678,1.9251,0.4155,0.2838,1.9566,0.4745,0.2514,1.8921,0.5031,0.2126,1.9142,0.4868,0.2349,1.9417,0.4951,0.1946,1.817,0.4672,0.1641,1.7668,0.429,0.2288,1.7918,0.5141,0.1526,1.8349,0.4959,0.194,1.8624,0.5365,0.13,1.8192,0.4964,0.0976,1.7666,0.4687,0.1686,1.7751,0.5648,0.0434,1.8076,0.5056,0.0731,1.7681,0.5678,0.0149,1.8515,0.5673,0.055,1.861,0.5472,-0.0438,1.7984,0.5054,-0.0788,1.7728,0.5078,-0.0095,1.7568,0.5523,-0.0203,1.8275,0.5422,-0.1253,1.8247,0.494,-0.1513,1.8073,0.5338,-0.1362,1.859,0.4807,-0.2568,1.8997,0.4323,-0.2449,1.8301,0.5112,-0.2113,1.9395,0.4072,-0.3062,1.9301,0.4127,-0.2888,1.9749,0.4424,-0.268,1.9528,0.3128,-0.3265,2.0413,0.2851,-0.3323,1.9692,0.3525,-0.2982,2.0406,0.2625,-0.299,2.1167,0.184,-0.2914,2.0841,0.2025,-0.3197,2.0385,0.1781,-0.2005,2.1964,0.0953,-0.1801,2.1562,0.2298,-0.1577,2.2238,0.2557,-0.1907,2.2105,0.1711,-0.1186,2.2459,0.1159,-0.1464,2.1812,0.2284,-0.1195,2.2422,0.2245,0.2558,2.1623,0.1771,0.2858,2.0911,0.1236,0.2425,2.1215,0.293,0.2455,2.1649,0.2756,0.21,2.197,0.2854,0.2927,2.1214,0.2566,0.3081,2.0577,0.204,0.2859,2.0955,0.4534,0.275,2.0658,0.417,0.2822,1.9978,0.372,0.2933,2.0231,0.4801,0.2433,2.1149,0.5413,0.2186,1.9944,0.5087,0.2096,1.9182,0.4623,0.2534,1.9443,0.5813,0.1734,1.9539,0.6059,0.1354,2.0022,0.5991,0.1586,2.0229,0.6317,0.0369,1.9375,0.5778,0.0085,1.8725,0.5633,0.0685,1.8606,0.6005,-0.1103,1.9156,0.5494,-0.1332,1.8869,0.5579,-0.0861,1.8622,0.6036,-0.0842,1.9476,0.5863,-0.1586,1.9569,0.5365,-0.1418,1.8715,0.5942,-0.1591,2.0171,0.6165,-0.1226,2.0052,0.5582,-0.2127,2.0163,0.4901,-0.2385,1.9715,0.573,-0.1984,2.0767,0.508,-0.247,2.024,0.4609,-0.2563,1.9351,0.5229,-0.2265,2.0809,0.5526,-0.2072,2.0614,0.4723,-0.268,2.0863,0.4843,-0.2386,2.1292,0.5125,-0.2309,2.109,0.2684,-0.1121,2.2765,0.2263,-0.1462,2.2306,0.3152,-0.1178,2.2696,0.2632,0.1017,2.2773,0.2235,0.1328,2.236,0.3112,0.1122,2.272,0.4388,0.2651,2.1378,0.3604,0.2732,2.1048,0.465,0.2274,2.1754,0.5586,0.2134,2.1817,0.5449,0.2097,2.1379,0.5125,0.2188,2.1582,0.5599,0.1843,2.2055,0.6815,0.027,2.0589,0.689,0.0037,2.1028,0.6891,0.0371,2.1119,0.6767,-0.0867,2.0664,0.6294,-0.1116,2.0278,0.6727,-0.0909,2.1204,0.6538,-0.1312,2.0764,0.6286,-0.1132,2.0261,0.6588,-0.102,2.1008,0.4914,-0.226,2.2041,0.4412,-0.2322,2.177,0.4614,-0.2424,2.1415,0.4662,-0.1963,2.2511,0.4196,-0.1957,2.2326,0.4424,-0.2195,2.1983,0.499,-0.1779,2.257,0.3814,-0.1459,2.3029,0.3408,-0.125,2.2729,0.3537,-0.1678,2.2458,0.4141,-0.1044,2.3125,0.4344,-0.1296,2.3006,0.393,-0.0873,2.327,0.3562,-0.0644,2.3041,0.3625,-0.1176,2.2866,0.4151,-0.0575,2.3333,0.4287,-0.092,2.3262,0.4067,0.1346,2.306,0.4557,0.1292,2.3075,0.4469,0.0992,2.3243,0.4211,0.178,2.2844,0.4027,0.1892,2.2388,0.4593,0.1577,2.2805,0.653,0.1312,2.1833,0.6219,0.1572,2.1491,0.6531,0.1093,2.2235,0.6733,0.1089,2.153,0.646,0.1335,2.1242,0.6655,0.0978,2.1921,0.6953,0.0573,2.1569,0.6914,0.031,2.1848,0.6847,0.0552,2.196,0.658,-0.1288,2.1983,0.6451,-0.1308,2.1523,0.6648,-0.0951,2.2251,0.598,-0.1698,2.2455,0.579,-0.1779,2.197,0.6206,-0.1308,2.2623,0.56,-0.1769,2.2675,0.5447,-0.1819,2.2301,0.5784,-0.1489,2.2697,0.5541,-0.1475,2.3112,0.5217,-0.1716,2.2615,0.575,-0.1098,2.3339,0.595,-0.1167,2.3218,0.5145,-0.1336,2.3379,0.5265,-0.1006,2.3416,0.5434,-0.1155,2.3292,0.4611,-0.0653,2.3643,0.4135,-0.0518,2.3368,0.5039,-0.0371,2.3709,0.518,-0.0599,2.3653,0.4836,0.1054,2.3471,0.4638,0.1178,2.3159,0.5098,0.0998,2.3399,0.5142,0.1369,2.3342,0.4976,0.1486,2.2936,0.5503,0.1197,2.3272,0.5392,0.1623,2.306,0.577,0.1271,2.3092,0.5689,0.1173,2.3244,0.5631,0.1761,2.2668,0.5457,0.1847,2.2227,0.5132,0.1866,2.241,0.5953,0.1398,2.2737,0.5814,0.1338,2.2941,0.2155,0.0796,0.7318,0.2526,0,0.8823,0.2252,0,0.7397,0.162,-0.3311,0.8266,0.1672,-0.2198,0.6923,0.1261,-0.2666,0.6586,-0.2159,-0.4028,0.594,-0.0666,-0.2681,0.5009,-0.3633,-0.1212,0.5034,-0.1561,-0.0799,0.4277,-0.3719,0,0.4981,-0.1638,0,0.4214,-0.363,0.1211,0.5035,-0.1562,0.0799,0.4277,-0.3347,0.2366,0.521,-0.1396,0.1568,0.4413,-0.2826,0.3321,0.553,-0.1068,0.2193,0.468,-0.2193,0.4117,0.5919,-0.1411,0.4517,0.6401,-0.0202,0.3,0.5389,0.2057,-0.416,0.9214,-0.4692,-0.4203,0.7578,-0.5399,-0.2932,0.7406,-0.5917,-0.1533,0.7281,-0.6099,0,0.7237,-0.5937,0.1539,0.7276,-0.4648,0.4148,0.7588,-0.3709,0.517,0.7816,-0.2542,0.5742,0.8099,-0.5134,-0.4314,1.0529,-0.2778,0.5943,1.0322,0.3196,-0.2702,1.0358,-0.2258,-0.5236,1.2232,-0.3418,-0.4672,1.2631,-0.4392,-0.3783,1.2966,-0.03,0.4721,1.34,0.3381,0.2405,1.179,-0.4398,0.1243,1.5193,0.4389,0.2361,1.3625,0.1593,-0.4568,1.4588,-0.412,0.1242,1.6559,0.07,-0.4937,1.63,-0.0437,-0.4795,1.6622,-0.3134,-0.2501,1.7386,-0.2075,-0.2285,1.8977,-0.2451,-0.1187,1.9166,0.3799,0.2833,1.7028,0.0371,0.3507,1.9553,0.1063,0.3895,1.9042,0.3286,-0.3329,1.9014,0.1569,0.2979,2.0731,0.2115,0.3322,2.0185,0.5617,0,1.838,0.5557,-0.0763,1.845,0.4698,-0.252,1.9452,0.4267,-0.2823,1.9955,0.38,-0.29,2.05,0.225,-0.145,2.2308,0.2079,-0.0747,2.2507,0.1989,0,2.2613,0.2061,0.0755,2.2528,0.2241,0.1459,2.2319,0.2542,0.2039,2.1968,0.2891,0.255,2.156,0.3333,0.2822,2.1045,0.6171,0.1184,2.0029,0.6335,-0.0615,1.9865,0.6178,-0.119,2.0022,0.5929,-0.1688,2.0271,0.5589,-0.2043,2.0611,0.3413,-0.1198,2.2787,0.3275,-0.0611,2.2925,0.322,0,2.298,0.3252,0.062,2.2948,0.3406,0.1204,2.2794,0.439,0.2287,2.181,0.6694,0.0939,2.1136,0.6471,-0.1322,2.1334,0.4164,-0.0487,2.3391,0.4141,0,2.3412,0.416,0.0489,2.3395,0.4325,0.0924,2.3247,0.5152,-0.0353,2.3764,0.513,0,2.3788,0.5161,0.035,2.3753,0.5248,0.0678,2.3656,0.634,0.0834,2.295,0.6454,-0.0803,2.2741,0.5955,-0.0418,2.3652,0.5903,-0.022,2.3747,0.5888,0,2.3774,0.5906,0.0219,2.3742,0.5951,0.0421,2.3659,0.0536,0.5275,0.8645,0.067,0.4771,0.7873,0.2391,0.3487,0.918,0.215,0.314,0.8645,0.2973,0.2186,0.9348,0.2593,0.1959,0.8882,0.3803,0.0789,0.9712,0.3652,0.0793,0.9583,0.2749,-0.371,0.9752,0.2676,-0.3742,0.941,0.1789,-0.4827,0.9786,0.1736,-0.4871,0.9244,0.3815,0.072,1.0087,0.4066,0.0808,0.9754,0.3847,-0.0729,1.0077,0.4049,-0.0811,0.9761,-0.0426,-0.5482,1.1344,-0.0631,-0.6117,1.0375,0.1239,0.4504,1.2439,0.0999,0.5065,1.1391,0.2243,0.3906,1.2017,0.2091,0.4338,1.0999,0.3061,-0.3014,1.1674,0.299,-0.3326,1.0677,0.2044,0.4436,1.41,0.1502,0.452,1.296,0.3954,-0.2934,1.3413,0.3379,-0.3038,1.2173,0.4061,0.2874,1.5826,0.4297,0.3117,1.5361,0.3356,-0.3749,1.6148,0.3478,-0.407,1.5622,0.2829,0.3837,1.7528,0.2591,0.4288,1.684,0.351,0.3295,1.7062,0.3469,0.3779,1.6368,0.4065,-0.2531,1.6681,0.4165,-0.2914,1.5993,0.4917,-0.0463,1.7181,0.4828,-0.0541,1.6446,0.3998,-0.2825,1.8049,0.3708,-0.3286,1.7318,0.477,-0.2406,1.9045,0.429,-0.2814,1.8306,0.6727,-0.0774,2.0839,0.6502,-0.0966,1.9979,0.654,-0.1232,2.101,0.6263,-0.1521,2.0213,0.6271,-0.1608,2.1256,0.5977,-0.2031,2.0494,0.6961,-0.0195,2.1601,0.7026,-0.0261,2.0966,0.6887,-0.0574,2.168,0.6911,-0.0758,2.1075,0.6777,-0.022,2.2152,0.0234,0.4641,0.7482,-0.0644,0.4646,0.6943,0.0016,0.4856,0.7689,0.1516,0.4559,0.8864,0.1718,0.3607,0.8481,0.0911,0.43,0.807,0.2422,0.1308,0.8715,0.2564,-0.326,0.9307,0.0197,-0.4857,0.7733,-0.1806,-0.5814,0.7955,-0.1888,-0.4989,0.7063,-0.0799,-0.5003,0.7317,-0.544,0.1937,0.6997,-0.2833,0.5296,0.7359,-0.2641,0.4318,0.6385,-0.3263,0.5129,0.7579,0.1191,0.5252,1.0115,0.2013,0.424,0.9237,0.3297,0.2614,0.977,0.1343,-0.5079,0.9628,0.184,-0.4633,0.9694,-0.0748,-0.6129,0.9643,-0.1376,-0.5906,0.8865,-0.0133,-0.5735,0.8798,-0.5533,-0.3778,0.9488,-0.4677,-0.4169,0.7542,-0.535,-0.4028,1.0688,-0.6076,0.1516,0.8121,-0.0798,0.5476,1.1397,0.0948,0.5297,1.0836,0.1315,0.5058,1.0281,0.0185,0.5581,1.0431,0.1334,0.4764,1.0937,0.0582,0.5066,1.1142,0.3159,0.2977,0.9895,0.2146,-0.4422,0.9961,-0.3813,0.5402,1.0526,-0.2856,0.5955,1.0326,0.1012,0.4816,1.2048,0.1148,0.4774,1.1114,0.0232,0.5191,1.1276,0.0862,0.4532,1.2728,0.3011,0.294,1.0618,0.3123,0.2794,1.1571,0.3459,0.2083,1.1647,0.307,-0.2878,1.0354,0.3208,-0.2635,1.1931,0.2327,-0.4007,1.1784,0.2395,-0.3843,1.0866,0.2516,-0.355,1.2162,-0.0765,-0.5279,1.2025,-0.0066,-0.5192,1.1543,-0.251,-0.4338,1.3791,-0.4979,-0.2132,1.4257,-0.5162,-0.2599,1.3279,-0.4722,-0.1634,1.4484,-0.4447,-0.2263,1.4459,-0.5056,0.2886,1.3132,-0.3435,0.4558,1.2787,-0.2832,0.4162,1.387,-0.0441,0.4708,1.3557,0.0769,0.4879,1.4164,0.085,0.4582,1.3255,-0.0138,0.4679,1.3459,0.1919,0.4075,1.2661,0.0897,0.4489,1.2815,0.3167,0.3845,1.4346,0.1822,-0.4624,1.3807,0.1603,-0.4512,1.4286,0.2155,-0.4302,1.4158,0.1443,-0.4591,1.4839,-0.4104,-0.1873,1.6246,-0.3953,-0.1347,1.6679,-0.3656,-0.2098,1.6651,-0.0933,0.4526,1.5673,-0.149,0.4247,1.5984,0.3401,-0.3936,1.4842,0.2835,-0.4111,1.4435,0.3668,-0.3377,1.4066,0.3588,-0.3638,1.5028,-0.1234,-0.4684,1.6502,-0.1732,-0.4202,1.5956,-0.1025,-0.4454,1.5577,-0.0789,-0.4669,1.6888,-0.3995,0.1311,1.6697,-0.3486,0.249,1.65,-0.2037,0.4031,1.5708,-0.14,0.4354,1.6873,-0.0708,0.4557,1.5275,0.4045,0.3004,1.5786,0.4141,0.2504,1.59,0.3733,0.3128,1.6085,0.461,0.1985,1.5479,0.4588,0.2412,1.5177,0.4284,0.2088,1.5795,0.3061,-0.3981,1.6125,0.1604,-0.483,1.6877,0.1896,-0.4712,1.6177,0.1916,-0.4478,1.7034,0.0337,-0.4447,1.7793,-0.2271,0.3151,1.8298,-0.229,0.3392,1.7481,-0.2789,0.2773,1.7503,-0.1561,0.3828,1.8011,-0.2363,0.3527,1.7174,-0.1384,0.3399,1.8625,-0.049,0.4472,1.7734,0.004,0.4351,1.8023,-0.0389,0.4074,1.8276,0.4259,-0.1963,1.6542,0.4472,-0.1289,1.6451,0.41,-0.2506,1.5847,0.1131,-0.4389,1.844,0.0924,-0.4014,1.8767,0.1528,-0.4118,1.8457,-0.0291,-0.4003,1.8444,0.0639,-0.3632,1.9449,-0.066,-0.3635,1.9195,-0.089,-0.3921,1.8316,-0.0097,-0.3478,1.9321,-0.1023,-0.2743,1.9806,-0.1344,-0.3055,1.8954,-0.0776,-0.2277,2.0021,-0.0476,-0.2692,1.9923,-0.0969,0.2646,1.997,-0.1206,0.2968,1.9162,-0.1709,0.2304,1.9278,-0.0367,0.2684,2.0063,-0.0569,0.2194,2.0283,-0.113,0.3321,1.8883,-0.0203,0.313,1.9672,0.2572,0.3549,1.9192,0.3412,0.3423,1.8487,0.3348,0.3314,1.7907,0.2807,0.3685,1.825,0.3664,0.3069,1.8509,0.3353,0.3276,1.8833,0.4545,0.0743,1.6394,0.4904,0.0522,1.7366,0.5046,-0.0444,1.7048,0.4875,-0.0632,1.7386,0.4936,-0.0216,1.7379,0.1384,0.3496,2.0199,0.1097,0.3742,1.9275,0.0415,0.3489,1.9595,0.2059,0.3213,2.0377,0.1756,0.2959,2.0766,0.4021,0.2781,1.8568,0.5568,0.0895,1.8578,0.5478,0.1356,1.8779,0.5042,-0.0982,1.7833,0.5469,-0.0983,1.8513,0.5173,-0.1946,1.8484,0.4525,-0.2212,1.8217,0.4687,-0.1736,1.783,0.5185,-0.1887,1.9064,0.5397,-0.1517,1.8941,0.4862,-0.2374,1.9553,0.367,-0.3024,1.8601,0.3671,-0.316,1.9903,0.3144,-0.3345,1.9066,0.4226,-0.2801,2.0188,0.2418,-0.3228,2.0321,0.3264,-0.2669,2.1327,0.1019,-0.235,2.1202,0.1826,0.1869,2.1988,0.1291,0.2153,2.1434,0.0936,0.177,2.1578,0.2355,0.1873,2.2035,0.2288,0.1572,2.2226,0.331,0.277,2.1151,0.3077,0.2571,2.1494,0.5203,0.2494,2.0499,0.4914,0.2399,1.9935,0.4541,0.2647,2.0171,0.544,0.2145,2.062,0.5274,0.227,2.0887,0.6186,0.1013,1.9539,0.5787,0.0724,1.8913,0.5541,0.1385,1.8959,0.6341,0.0636,1.9933,0.6265,0.1063,2.0127,0.6464,0.0081,2.0005,0.6476,0.0481,2.013,0.5056,-0.2115,1.9281,0.5966,-0.174,2.0644,0.4297,-0.2767,2.0118,0.3665,-0.2542,2.1727,0.3837,-0.2217,2.1979,0.4087,-0.2328,2.1796,0.2215,-0.0805,2.2513,0.1966,0.0781,2.2473,0.3073,0.0724,2.2853,0.2859,0.1629,2.251,0.2567,0.1891,2.2081,0.2241,0.1462,2.2291,0.6375,0.0536,1.9979,0.6314,-0.1737,2.1174,0.5998,-0.1632,2.0469,0.6524,-0.131,2.157,0.584,-0.2087,2.125,0.5367,-0.216,2.1012,0.5576,-0.2054,2.0674,0.5502,-0.2094,2.1808,0.5247,-0.2234,2.1141,0.582,-0.1759,2.2021,0.5044,-0.1908,2.2367,0.528,-0.1909,2.2224,0.4749,-0.1666,2.2734,0.3763,0.1638,2.2606,0.344,0.1273,2.2747,0.3744,0.1711,2.2527,0.4494,0.1405,2.2964,0.4523,0.2158,2.2401,0.3897,0.2135,2.2078,0.4987,0.1868,2.2427,0.4789,0.1701,2.2699,0.6635,0.1,2.2073,0.6737,0.0811,2.126,0.6812,-0.1083,2.1578,0.6537,-0.1196,2.148,0.6671,-0.0948,2.1279,0.6643,-0.0991,2.1892,0.6749,-0.0792,2.1824,0.5623,-0.1487,2.2815,0.485,-0.1092,2.3539,0.5245,-0.0705,2.3608,0.5416,-0.0896,2.352,0.413,-0.0893,2.3204,0.446,0.0983,2.3239,0.5053,0.0839,2.3491,-0.5425,0.2951,0.74,0.521,-0.2288,2.099,0.48,-0.2401,2.14,0.4386,-0.2312,2.1814,0.6456,0.0812,2.2739,0.634,-0.084,2.295,0.0602,0.5604,0.9828,0.0568,0.5572,0.9037,0.1937,0.4401,1.0641,0.1949,0.4918,1.0033,0.3603,-0.1883,1.1448,0.3622,-0.2086,1.0451,0.1237,-0.4501,1.244,0.0963,-0.4978,1.1405,0.3092,-0.3814,1.3723,0.2517,-0.3904,1.2534,0.5143,0.0658,1.4761,0.5192,0.065,1.3633,0.1237,-0.4927,1.5911,0.108,-0.5003,1.5007,0.3355,0.3745,1.6148,0.3495,0.4092,1.5614,0.4068,0.2532,1.6679,0.409,0.2835,1.604,0.4929,0.0468,1.717,0.4863,0.0549,1.6416,0.4738,-0.1358,1.7351,0.4621,-0.1585,1.6607,0.4776,0.2414,1.9038,0.4273,0.2783,1.8324,0.5136,0.1864,1.863,0.4724,0.2171,1.7859,0.6172,-0.0968,1.9661,0.5748,-0.1176,1.8624,0.5953,-0.1539,1.9888,0.548,-0.1853,1.893,0.5941,-0.1863,2.1558,0.5583,-0.2366,2.088,0.6762,0.0923,2.1812,0.6727,0.1207,2.1244,0.6632,0.0788,2.2372,0.6652,0.1146,2.2122,0.1315,0.4988,0.9101,0.1729,0.351,0.8522,0.2159,0.3804,0.9112,0.2996,0.1748,0.9339,0.2022,-0.2279,0.838,-0.0846,-0.5054,0.7439,-0.2369,-0.5771,0.8141,-0.1718,-0.5904,0.8482,-0.5091,-0.1775,0.6626,-0.4971,-0.242,0.6774,-0.3659,0.4413,0.6878,-0.2334,0.4073,0.5945,-0.2737,0.3252,0.5461,-0.3915,0.4857,0.7714,-0.4436,0.4432,0.7672,-0.1782,0.4873,0.6885,-0.0421,-0.5938,1.0117,-0.2407,-0.5866,0.9863,-0.1684,-0.5981,1.0002,-0.5473,-0.2956,0.7852,-0.5827,-0.3182,1.0477,-0.616,-0.2414,0.9148,-0.5812,-0.1816,0.7345,-0.5383,-0.2713,0.6964,-0.632,-0.1992,1.0308,-0.6113,-0.2618,1.0526,0.2103,0.4139,1.0591,0.0056,-0.5663,1.0433,0.0064,-0.5173,1.1593,-0.576,0.2217,1.2588,-0.5785,0.2968,1.1239,-0.636,0.1647,1.108,-0.5205,0.2607,1.319,-0.5496,0.1666,1.3394,0.013,0.5083,1.1697,0.1429,0.4326,1.2413,0.326,-0.2565,1.0397,0.3375,-0.2286,1.1405,0.1712,-0.4349,1.1283,0.2013,-0.3953,1.2281,0.0864,-0.4547,1.2699,0.1387,-0.4305,1.2558,-0.5409,-0.1652,1.3541,0.1278,0.4618,1.4408,0.0686,0.4688,1.4728,0.4627,0.1959,1.3193,0.4079,0.1319,1.2273,0.3567,0.2439,1.2226,0.4902,0.1424,1.3748,0.469,0.2188,1.3951,0.0978,-0.4528,1.3265,0.1655,-0.4218,1.283,0.0936,-0.4559,1.3319,-0.3187,-0.3382,1.4864,-0.3037,-0.3084,1.639,-0.4293,-0.1244,1.5525,-0.3932,-0.2345,1.5208,-0.3814,0.2451,1.5251,-0.1021,0.4651,1.4042,0.4936,0.148,1.5094,0.4597,-0.2383,1.5234,0.4843,-0.1718,1.5255,0.3892,-0.336,1.523,0.4259,-0.2896,1.5175,0.3005,-0.4127,1.5159,-0.1326,-0.446,1.6979,-0.2282,-0.4021,1.6774,-0.2706,-0.3424,1.6352,-0.2015,-0.4041,1.6021,-0.2348,-0.3637,1.7071,-0.1829,-0.4083,1.6964,-0.3193,-0.2543,1.7179,-0.269,-0.3203,1.7086,-0.3928,-0.1358,1.666,-0.3646,-0.1499,1.7214,-0.3562,0.2304,1.6672,-0.2266,0.3952,1.6583,-0.278,0.3373,1.6061,-0.2248,0.3647,1.6927,-0.0186,0.4873,1.6383,0.0774,0.4915,1.6611,0.2083,0.4729,1.5877,0.4336,0.2561,1.5402,0.3772,0.3508,1.5559,0.0991,-0.4812,1.662,0.1268,-0.4582,1.7232,-0.0398,-0.4737,1.6747,-0.318,-0.2499,1.7289,-0.2207,-0.2382,1.8709,-0.304,-0.1448,1.8194,-0.2799,-0.2325,1.7946,-0.303,0.2212,1.7728,-0.1733,0.3192,1.8469,-0.1977,0.2745,1.8641,-0.151,0.4148,1.7053,-0.091,0.386,1.8339,-0.1195,0.436,1.701,0.2992,0.3693,1.729,0.3491,-0.3445,1.6073,0.2961,-0.3693,1.7568,0.1213,-0.4466,1.7666,-0.1316,-0.3321,1.874,-0.051,-0.3111,1.9486,-0.1596,-0.2403,1.9277,-0.1813,-0.2181,1.9253,-0.0474,-0.178,2.0603,-0.0511,0.3895,1.8522,0.028,0.3654,1.9219,0.1125,0.4381,1.7753,0.0432,0.4334,1.8049,0.3826,0.2816,1.7436,0.3424,0.3256,1.7646,0.485,0.101,1.7521,0.4733,-0.0144,1.6733,0.3982,-0.3007,1.7938,0.3395,-0.3329,1.772,0.3798,-0.2868,1.722,0.3854,-0.2893,1.8453,0.4197,-0.2515,1.8236,0.3219,-0.3313,1.9142,-0.0262,0.2096,2.0574,0.1502,0.3719,1.9336,0.2316,0.3327,2.0013,0.4412,0.2384,1.8348,0.5181,0.0133,1.7727,0.3123,-0.2961,2.0757,0.1158,-0.0876,2.202,0.2128,-0.0812,2.2487,0.4974,0.2422,2.0843,0.5783,0.1807,2.0213,0.5583,0.2052,2.0552,0.5341,0.1594,1.8859,0.5068,0.1999,1.8891,0.406,-0.2786,2.0588,0.3061,-0.2533,2.1521,0.325,-0.2776,2.1138,0.3234,0.1668,2.2429,0.3122,0.1345,2.2624,0.4067,0.2744,2.0753,0.5765,0.1827,2.1845,0.6298,0.175,2.1089,0.6086,0.1592,2.0577,0.5734,0.1928,2.0765,0.6262,0.1526,2.1557,0.6472,0.0036,2.0071,0.6367,-0.0662,2.0026,0.6844,-0.0572,2.1184,0.611,-0.151,2.0545,0.6421,-0.1305,2.1108,0.5757,-0.1921,2.0879,0.628,-0.1561,2.1711,0.5816,-0.1845,2.1613,0.6028,-0.1724,2.1483,0.5553,-0.1842,2.2194,0.419,-0.1759,2.2791,0.3847,-0.2001,2.2217,0.4675,-0.1516,2.2875,0.4346,0.2286,2.1818,0.4965,0.2206,2.2111,0.4385,0.2316,2.1757,0.5162,0.1828,2.2448,0.6648,0.0996,2.1157,0.6763,0.0786,2.1767,0.6292,-0.1467,2.1783,0.6508,-0.1114,2.2337,0.6251,-0.1578,2.2063,0.5958,-0.1714,2.1885,0.6109,-0.1659,2.1641,0.6223,-0.1375,2.2329,0.6365,-0.1284,2.2237,0.5594,-0.1774,2.2283,0.6009,-0.137,2.2757,0.5079,-0.1513,2.2901,0.484,-0.1176,2.3209,0.4992,-0.1439,2.2975,0.4468,-0.1305,2.3044,0.4693,0.1287,2.3098,0.5398,0.1017,2.3433,0.5168,0.17,2.2635,0.4902,0.1657,2.2754,-0.0671,0.2695,0.5005,0.156,0.4535,0.894,0.1437,0.4017,0.8279,0.3333,-0.0756,0.9447,0.2882,-0.0678,0.9017,0.1574,-0.457,0.8942,0.146,-0.4055,0.8285,0.3411,0.2324,0.9726,0.3359,0.2367,0.9522,-0.0701,-0.603,0.9875,-0.0658,-0.6096,0.8817,0.3516,-0.2129,1.0173,0.3637,-0.2361,0.9812,0.0145,0.4824,1.2898,-0.0251,0.5399,1.184,0.3066,0.3017,1.1672,0.2991,0.3322,1.0676,0.3598,0.1883,1.145,0.3644,0.2102,1.0441,0.0145,-0.4853,1.2898,-0.0242,-0.5482,1.1836,0.0887,0.4743,1.4517,0.0399,0.4905,1.3423,0.3082,0.3801,1.3727,0.257,0.3978,1.2513,0.4851,-0.0627,1.3092,0.4279,-0.0652,1.1799,0.4554,-0.1846,1.3198,0.3977,-0.1918,1.1924,0.2042,-0.4419,1.4101,0.1527,-0.4579,1.295,0.2365,0.4611,1.5579,0.2255,0.4554,1.4613,0.4195,0.3022,1.504,0.4226,0.3025,1.3955,0.481,0.1909,1.4859,0.4888,0.1917,1.3735,0.4054,-0.2867,1.5831,0.4301,-0.3115,1.5362,0.2842,-0.3875,1.7519,0.2623,-0.4392,1.6821,0.4751,0.1364,1.7338,0.4662,0.1608,1.6573,0.4436,-0.2172,1.7635,0.4192,-0.2466,1.6944,0.5528,0.0402,1.8187,0.5212,0.047,1.7358,0.5384,-0.1168,1.8349,0.5047,-0.1377,1.7527,0.4346,-0.2821,1.9524,0.3773,-0.331,1.8837,0.5643,-0.1998,2.0208,0.5123,-0.2411,1.9335,0.6267,0.1598,2.1259,0.5937,0.1954,2.0532,0.6894,0.0579,2.1672,0.6926,0.0765,2.106,0.6964,0.0197,2.1598,0.699,0.0256,2.1002,0.6505,0.092,2.2575,0.6458,0.1413,2.2352,0.6813,0.0383,2.2083,0.7,0.0591,2.1695,0.6849,0.0129,2.2025,0.6999,0.0186,2.1705,0.6634,-0.0792,2.2369,0.6675,-0.1198,2.209,0.6506,-0.092,2.2574,0.645,-0.138,2.2362,0.1836,0.4399,0.9253,0.2165,-0.242,0.8679,0.2716,-0.2622,0.919,-0.2565,0.5415,0.7771,0.1244,0.5064,0.9336,-0.1268,-0.6033,0.9984,-0.5651,0.2873,0.8414,-0.5739,-0.2909,1.1431,-0.5027,-0.2656,1.355,-0.2952,0.5707,1.0549,-0.4292,0.3781,1.3108,-0.2801,-0.3447,1.5892,0.4881,0.1289,1.3884,-0.1981,0.4054,1.5927,-0.1751,0.4096,1.6712,0.1826,0.4717,1.631,0.2867,0.4291,1.5679,0.4831,0.1643,1.5144,0.45,0.1584,1.5687,0.3746,-0.3213,1.5923,-0.1107,-0.4358,1.7215,-0.1618,-0.346,1.8233,-0.2007,0.1945,1.9232,-0.0439,0.4692,1.6898,0.278,0.4021,1.6573,0.3685,-0.3241,1.6211,0.0428,-0.4252,1.8252,0.4554,0.1133,1.6641,0.4686,-0.0741,1.6868,0.2899,-0.3651,1.8178,0.3514,-0.3119,1.9049,0.2864,-0.3399,1.9338,-0.02,-0.2183,2.0519,0.0197,0.2656,2.0419,0.5445,-0.0683,1.8291,0.4124,-0.275,1.8734,0.3399,-0.3248,1.9089,0.2875,-0.3336,1.9613,0.3886,-0.287,2.0424,0.2962,-0.254,2.1523,0.5913,-0.1182,1.9534,0.5206,-0.1891,1.9139,0.437,-0.2739,1.9868,0.2995,-0.0748,2.2791,0.4836,0.2346,2.1447,0.6441,0.1342,2.1313,0.4983,-0.2258,2.1553,0.371,-0.1681,2.251,0.4464,-0.1355,2.2994,0.475,0.2312,2.1572,0.5316,0.1893,2.2221,0.6424,0.1349,2.1408,0.6852,0.0422,2.1239,0.5285,-0.1752,2.2543,0.4411,-0.0957,2.3259,0.03,0,0.58,0.634,0,2.295,0.3026,-0.2212,0.9359,0.2554,-0.1932,0.8857,-0.0429,0.5474,1.1344,-0.064,0.6096,1.0376,0.285,0.3371,1.0371,0.2906,0.3732,0.991,0.0815,-0.5099,1.0975,0.0706,-0.5663,1.02,0.4823,-0.1923,1.4855,0.4947,-0.1947,1.3716,0.483,-0.0613,1.5476,0.5221,-0.0672,1.5069,0.4458,-0.1589,1.6411,0.4625,-0.1814,1.5747,0.3521,-0.332,1.7054,0.3473,-0.3789,1.6365,0.5528,-0.0402,1.8187,0.5181,-0.0461,1.7391,0.5652,0.2012,2.0199,0.5145,0.245,1.9311,0.5959,0.1549,1.9881,0.5456,0.1826,1.8955,0.6167,0.0966,1.9666,0.5745,0.1177,1.8627,0.5266,-0.2324,2.0597,0.4709,-0.2866,1.9806,0.6539,0.1232,2.1011,0.6283,0.1546,2.0194,0.6756,-0.0917,2.1818,0.6781,-0.1265,2.1191,0.6335,-0.1391,2.2266,0.6157,-0.1894,2.177,-0.0912,-0.1082,0.918,-0.2385,-0.1367,0.8715,-0.2563,-0.1104,0.9718,-0.1293,-0.0873,0.9756,-0.5063,-0.5523,0.9473,-0.4354,-0.6522,1.0196,-0.3266,-0.7219,1.0938,-0.1882,-0.7477,1.1605,0.1867,-0.5514,1.2241,0.1292,-0.4354,1.2797,0.2351,-0.43,1.19,0.167,-0.34,1.2145,0.0478,-0.1363,0.9859,-0.0325,-0.0853,0.8583,-0.4197,-0.5902,0.7445,-0.3468,-0.709,0.8049,-0.2324,-0.7931,0.8808,-0.0878,-0.8186,0.9623,0.0604,-0.792,1.0361,0.1919,-0.7134,1.0917,0.2808,-0.5911,1.1166,0.1121,-0.1076,0.9391,0.0206,-0.1364,0.7363,-0.3259,-0.6147,0.6103,-0.2487,-0.7237,0.6611,0.1247,-0.7983,0.8589,0.2413,-0.7251,0.9105,0.3205,-0.6122,0.9389,0.3585,-0.48,0.9443,0.3392,-0.3447,0.9203,0.1528,-0.1593,0.8059,0.0803,-0.1792,0.6341,-0.0364,-0.1952,0.5734,-0.1884,-0.5949,0.4797,-0.1223,-0.6924,0.51,-0.027,-0.7634,0.5564,0.0897,-0.7799,0.6159,0.3622,-0.595,0.7634,0.3838,-0.48,0.779,0.3639,-0.3628,0.7732,0.1371,-0.2328,0.5247,0.0357,-0.2492,0.5083,-0.0489,-0.3017,0.4912,-0.106,-0.3786,0.4761,-0.1214,-0.47,0.4661,-0.1006,-0.5602,0.4615,-0.0406,-0.6346,0.4641,0.0421,-0.689,0.4718,0.143,-0.7097,0.485,0.1267,-0.2666,0.4028,0.0522,-0.284,0.4403,-0.0129,-0.3243,0.471,-0.0586,-0.386,0.4897,-0.0753,-0.46,0.4922,-0.0634,-0.5339,0.4797,-0.0222,-0.5955,0.4529,0.0388,-0.6386,0.4174,0.1134,-0.649,0.3775,0.0228,-0.2835,0.2771,-0.0309,-0.2943,0.3164,-0.0779,-0.3304,0.3485,-0.0439,-0.6063,0.2994,0.0092,-0.616,0.2589,0.0765,-0.2923,0.2363,-0.052,-0.2661,0.1654,-0.1099,-0.278,0.1833,-0.1595,-0.316,0.197,-0.1931,-0.3729,0.2044,0.0826,-0.3743,0.1157,0.0516,-0.3186,0.129,0.0057,-0.2775,0.1461,-0.038,-0.2431,0.1,-0.0959,-0.2587,0.0824,-0.1435,-0.3031,0.068,-0.1762,-0.3657,0.058,0.1028,-0.3643,0.1428,0.0687,-0.3015,0.1324,0.0188,-0.262,0.1172,-0.3099,-0.7464,0.8779,-0.3838,-0.7191,1.0191,-0.1788,-0.8014,0.9569,-0.247,-0.7641,1.0955,0.2924,-0.5169,1.1332,0.2518,-0.5005,1.2051,0.3199,-0.45,1.1117,0.3048,-0.3764,1.1084,0.2691,-0.3665,1.1608,-0.3096,-0.6699,0.6562,-0.3816,-0.6619,0.7454,0.2793,-0.6699,0.9582,0.2655,-0.6699,1.0877,0.3496,-0.4055,0.9628,0.3321,-0.382,1.0744,0.3039,-0.6973,0.7295,0.3304,-0.654,0.7794,0.3039,-0.6746,0.9027,-0.1335,-0.5202,0.463,-0.2084,-0.5379,0.4654,-0.2153,-0.48,0.4702,-0.091,-0.6092,0.4657,-0.1621,-0.6494,0.4815,0.2863,-0.6822,0.5435,0.2733,-0.737,0.6741,0.3302,-0.6395,0.5189,0.4054,-0.47,0.5445,0.3987,-0.4223,0.5877,0.4015,-0.4172,0.7465,0.3568,-0.3314,0.5854,0.3512,-0.3065,0.7293,0.3248,-0.3017,0.5468,0.2969,-0.2629,0.7426,0.2795,-0.2634,0.5734,0.2642,-0.222,0.6936,-0.1252,-0.516,0.4701,-0.084,-0.5014,0.4832,0.1595,-0.6601,0.3802,0.19,-0.7075,0.4692,0.188,-0.6365,0.3395,0.2354,-0.63,0.3546,0.2893,-0.6758,0.4762,0.2444,-0.6912,0.5017,-0.0864,-0.568,0.3345,-0.0571,-0.5985,0.3387,-0.0155,-0.6298,0.4211,0.1099,-0.5695,0.1876,0.1563,-0.5498,0.1945,0.2637,-0.5704,0.2706,0.2513,-0.594,0.31,0.1834,-0.4177,0.1868,0.2969,-0.4194,0.2646,0.1461,-0.3861,0.1762,0.2981,-0.3883,0.3029,-0.1938,-0.5063,0.1967,-0.1715,-0.5404,0.2191,-0.1314,-0.5537,0.3297,-0.1159,-0.5148,0.3611,-0.1305,-0.589,0.1999,-0.0907,-0.6086,0.2987,-0.1146,-0.5994,0.1657,-0.0763,-0.6146,0.1769,-0.0335,-0.6338,0.2595,0.0496,-0.5641,0.115,0.0817,-0.5411,0.1192,0.1324,-0.5543,0.1572,0.0826,-0.5068,0.1078,0.142,-0.5145,0.1682,0.1046,-0.4765,0.1141,0.1542,-0.4844,0.1478,0.0441,-0.2936,0.1494,0.0989,-0.288,0.1999,0.1195,-0.3307,0.2008,-0.1242,-0.3319,0.0172,-0.2198,-0.3646,0.0366,-0.1293,-0.44,0.0054,-0.2234,-0.436,0.029,-0.137,-0.6241,0.0489,-0.2265,-0.5566,0.0631,-0.1378,-0.6556,0.0901,-0.2252,-0.5777,0.0964,-0.1318,-0.5469,0.1619,-0.1268,-0.44,0.1724,0.0382,-0.6505,0.0484,0.0366,-0.6916,0.092,0.0381,-0.6534,0.1362,0.0414,-0.5677,0.1693,0.046,-0.448,0.1818,0.0505,-0.3313,0.1673,0.2303,-0.6776,0.0903,0.2333,-0.6454,0.1324,0.2369,-0.5669,0.1648,0.2404,-0.454,0.176,0.2428,-0.3399,0.1653,0.3941,-0.2566,0.022,0.3941,-0.3155,0.0218,0.399,-0.3455,0.077,0.4039,-0.3154,0.132,0.2729,-0.321,0.1415,0.404,-0.2562,0.1328,0.2729,-0.2517,0.1404,0.4655,-0.2676,0.0207,0.4654,-0.3048,0.0198,0.4735,-0.3227,0.063,0.4816,-0.3047,0.106,0.3928,-0.5824,0.0775,0.2626,-0.5756,0.0813,0.4003,-0.5534,0.1326,0.2686,-0.5426,0.1415,0.4095,-0.5836,0.0761,0.3992,-0.6133,0.0202,0.2756,-0.5844,0.0198,0.2836,-0.5518,0.0806,0.389,-0.6719,0.0225,0.2627,-0.6532,0.0209,0.3888,-0.7007,0.0779,0.4625,-0.6736,0.0202,0.4679,-0.6908,0.064,-0.3404,-0.738,0.9102,-0.3296,-0.7214,1.0435,-0.4239,-0.6564,1.0082,0.214,-0.6299,1.1747,0.2033,-0.5458,1.2148,0.1073,-0.6494,1.2144,-0.1087,-0.8439,0.8324,-0.065,-0.8237,0.9309,-0.2068,-0.7934,0.8673,-0.0361,-0.8262,0.8411,0.1897,-0.7673,0.94,0.2265,-0.7327,0.9119,0.1687,-0.77,0.8781,0.2741,-0.6815,0.9744,0.2749,-0.617,1.0667,0.2011,-0.7119,1.0637,0.3024,-0.64,0.9259,0.2574,-0.7071,0.9014,0.346,-0.5322,1.0028,0.3517,-0.4956,0.9474,0.334,-0.5668,0.9384,0.2438,-0.7644,0.767,0.2849,-0.707,0.7425,0.2138,-0.7516,0.6985,0.3363,-0.668,0.7942,0.3173,-0.6271,0.8824,0.2618,-0.708,0.8781,0.352,-0.6186,0.7451,0.3839,-0.5331,0.8671,0.3799,-0.4881,0.7998,0.3664,-0.5521,0.7841,0.3382,-0.3031,0.7973,0.2849,-0.2661,0.8505,0.3168,-0.2921,0.735,0.1274,-0.1444,0.7234,0.0532,-0.1468,0.7366,0.089,-0.1701,0.6878,0.0724,-0.7526,0.5254,0.1333,-0.7157,0.5074,0.0711,-0.7004,0.4794,0.1735,-0.7488,0.5558,0.207,-0.7097,0.5324,0.1612,-0.7154,0.5085,0.4163,-0.5327,0.6235,0.3866,-0.4909,0.7111,0.3663,-0.5821,0.7168,0.397,-0.4882,0.5832,0.2801,-0.2407,0.5915,0.205,-0.2159,0.6671,0.2452,-0.2592,0.5152,0.303,-0.2936,0.522,0.3131,-0.5831,0.3697,0.3494,-0.5642,0.4578,0.3197,-0.6157,0.4754,0.3775,-0.5185,0.4003,0.3183,-0.477,0.3169,0.3021,-0.5257,0.2983,0.3726,-0.4234,0.4258,0.3812,-0.3955,0.5322,0.4017,-0.4591,0.5444,0.333,-0.402,0.3916,0.3389,-0.4456,0.3773,0.3376,-0.3488,0.4362,0.2813,-0.3412,0.3563,0.3037,-0.3807,0.3353,0.277,-0.2763,0.4482,0.2594,-0.2641,0.5489,0.2271,-0.2891,0.4001,-0.0884,-0.5745,0.4154,-0.0731,-0.5745,0.353,-0.1007,-0.5339,0.3642,-0.0591,-0.6239,0.3537,-0.0409,-0.603,0.316,-0.0671,-0.5835,0.3272,0.0673,-0.6515,0.2666,0.1419,-0.6278,0.3081,0.0606,-0.6083,0.2333,0.2006,-0.4804,0.1854,0.268,-0.4566,0.2546,0.2732,-0.5137,0.2699,0.1477,-0.4513,0.1592,-0.1604,-0.5515,0.2558,-0.0918,-0.5678,0.3243,-0.1616,-0.5574,0.1902,-0.1841,-0.5242,0.1929,0.0583,-0.6069,0.1518,0.0932,-0.5735,0.1832,0.0526,-0.5734,0.1373,0.0219,-0.5933,0.1474,0.0968,-0.5462,0.1233,0.1242,-0.5101,0.1513,0.087,-0.5126,0.1146,0.132,-0.4836,0.1186,0.1406,-0.4551,0.154,0.1358,-0.5096,0.1604,0.103,-0.4555,0.1193,0.0758,-0.2815,0.1629,0.0808,-0.3007,0.2204,0.0267,-0.292,0.151,0.0117,-0.2449,0.1847,0.0099,-0.2809,0.2417,0.0666,-0.2914,0.2225,-0.3739,-0.202,0.8461,-0.3691,-0.1635,0.9927,-0.4646,-0.3094,0.8571,-0.4515,-0.2438,1.0393,-0.5169,-0.43,0.8892,-0.4803,-0.34,1.1066,-0.0404,-0.7266,1.2104,0.0891,-0.6534,1.2299,0.047,-0.5148,1.3256,-0.1788,-0.1124,0.7855,-0.3078,-0.1909,0.7313,-0.3968,-0.3106,0.7058,-0.4399,-0.45,0.7083,0.303,-0.3085,1.077,0.2293,-0.1886,1.0161,-0.1156,-0.1539,0.6688,-0.2326,-0.2314,0.6174,-0.3062,-0.3487,0.5923,-0.3472,-0.48,0.5853,-0.1399,-0.7986,0.7243,-0.009,-0.833,0.7945,0.2603,-0.2367,0.8688,-0.1324,-0.2642,0.5213,-0.1982,-0.3625,0.4836,0.2039,-0.7587,0.6755,0.3842,-0.5607,0.5336,0.2982,-0.5338,0.2905,0.3118,-0.46,0.2897,-0.1112,-0.3849,0.3687,-0.1248,-0.45,0.3733,0.0629,-0.6055,0.2197,0.1561,-0.45,0.1632,-0.2059,-0.44,0.2045,-0.0013,-0.5984,0.1293,0.0925,-0.44,0.1086,-0.188,-0.44,0.0545,-0.1767,-0.5145,0.0579,0.2258,-0.6478,1.1285,0.167,-0.619,1.215,0.2605,-0.246,1.0568,0.2249,-0.2429,1.0939,0.2214,-0.3093,1.1315,-0.3591,-0.5442,0.6158,-0.4383,-0.5293,0.6931,0.0808,-0.7191,0.4954,0.0368,-0.7839,0.5651,0.3842,-0.3785,0.5492,0.0024,-0.6309,0.4408,-0.0113,-0.6728,0.4629,0.0771,-0.6608,0.4106,0.0844,-0.7144,0.4638,0.2597,-0.3268,0.3281,0.2428,-0.2947,0.3783,0.2897,-0.258,0.5092,0.0563,-0.6238,0.2578,0.1348,-0.6591,0.3348,-0.1935,-0.4763,0.2319,-0.1482,-0.4843,0.3469,-0.1632,-0.5632,0.1834,-0.1185,-0.2302,0.0899,-0.1202,-0.2542,0.0482,-0.2159,-0.3131,0.0617,-0.2129,-0.2968,0.0956,-0.1339,-0.547,0.0181,-0.226,-0.5069,0.0375,-0.1356,-0.6227,0.1311,-0.2221,-0.5562,0.1295,-0.2146,-0.436,0.1631,-0.122,-0.3313,0.163,-0.212,-0.3645,0.155,-0.1191,-0.258,0.1307,-0.2117,-0.3177,0.1283,0.055,-0.2138,0.092,0.046,-0.448,0.005,0.0414,-0.5676,0.0148,0.0539,-0.2421,0.1363,0.2419,-0.2244,0.0897,0.2388,-0.2586,0.0467,0.2351,-0.3423,0.016,0.2316,-0.454,0.0049,0.2292,-0.5684,0.0145,0.2288,-0.6505,0.0469,0.2431,-0.26,0.1325,0.3609,-0.2736,0.0757,0.3567,-0.2941,0.0414,0.3527,-0.3628,0.0166,0.35,-0.546,0.019,0.3515,-0.6159,0.0424,0.355,-0.6415,0.0763,0.3593,-0.6129,0.1096,0.3633,-0.5497,0.1357,0.3646,-0.2941,0.11,0.271,-0.3555,0.081,0.4021,-0.3467,0.0768,0.3961,-0.3749,0.0204,0.3929,-0.4349,0.0211,0.267,-0.4309,0.0222,0.3958,-0.4653,0.0773,0.2666,-0.4671,0.0811,0.4018,-0.4338,0.1312,0.2707,-0.4315,0.1409,0.496,-0.3724,0.0628,0.489,-0.3905,0.02,0.4875,-0.4273,0.0207,0.493,-0.446,0.0632,0.3977,-0.4941,0.0204,0.3914,-0.5534,0.022,0.4066,-0.4944,0.1324,0.4897,-0.5137,0.0201,0.4866,-0.5507,0.0197,0.4914,-0.5697,0.0635,0.4993,-0.5506,0.1065,0.5024,-0.5134,0.106,0.3988,-0.6716,0.1318,0.2665,-0.6529,0.1409,0.4089,-0.6144,0.1309,0.2793,-0.5847,0.1411,0.4791,-0.6191,0.0619,0.4683,-0.6364,0.0192,0.4786,-0.6732,0.1059,0.4841,-0.6371,0.1041,-0.028,-0.8077,1.0351,-0.0291,-0.7456,1.1582,0.0525,-0.8113,0.9803,-0.0192,-0.8282,0.9359,0.3123,-0.369,1.1219,0.2456,-0.3084,1.1169,0.2532,-0.43,1.1657,0.2958,-0.3268,1.0832,0.3088,-0.411,1.1104,0.1464,-0.1274,0.9918,0.1327,-0.1948,1.0518,0.1818,-0.1592,0.9899,0.0497,-0.838,0.8709,-0.0421,-0.8181,0.9245,0.0308,-0.8211,0.8134,0.1065,-0.774,1.0072,0.3247,-0.4654,1.0776,0.2919,-0.5649,1.0952,0.3044,-0.2672,0.9855,0.2972,-0.297,1.0756,0.3112,-0.311,0.9546,0.0558,-0.1054,0.8169,-0.0171,-0.094,0.8474,0.0734,-0.105,0.9101,0.0234,-0.1284,0.7703,0.0902,-0.1412,0.7999,0.1243,-0.8111,0.675,0.1248,-0.7886,0.7666,0.032,-0.8116,0.7381,0.1675,-0.7642,0.657,0.3203,-0.6712,0.7203,0.3288,-0.3312,0.8935,0.3512,-0.3399,0.7452,-0.1265,-0.6169,0.464,-0.0712,-0.6188,0.4704,-0.0987,-0.5746,0.461,-0.0492,-0.706,0.4924,-0.0379,-0.7338,0.5306,-0.0994,-0.6986,0.5179,-0.0423,-0.6674,0.4819,0.1832,-0.7534,0.6358,0.2838,-0.7021,0.5832,0.2882,-0.7019,0.6962,0.2194,-0.7489,0.6942,0.3109,-0.6518,0.5259,0.2684,-0.6751,0.4975,0.385,-0.5488,0.5667,0.366,-0.3208,0.6387,0.3106,-0.2861,0.7274,0.3566,-0.3511,0.7618,0.3689,-0.3615,0.5673,0.282,-0.257,0.7136,0.085,-0.6941,0.4248,0.0725,-0.6921,0.4773,0.1096,-0.6551,0.4017,0.0698,-0.6454,0.4036,0.3035,-0.5509,0.3412,0.2763,-0.5832,0.3344,0.4019,-0.4862,0.546,0.3977,-0.5613,0.5727,0.2635,-0.3146,0.3831,-0.0178,-0.6007,0.454,-0.0461,-0.5462,0.4947,0.0056,-0.6228,0.3822,0.0951,-0.6409,0.3531,0.2171,-0.3457,0.246,0.3101,-0.3769,0.3264,0.1546,-0.3683,0.1991,0.1369,-0.2955,0.2511,0.225,-0.3182,0.3192,0.0956,-0.3173,0.206,-0.1322,-0.6149,0.2123,-0.0618,-0.6012,0.2724,-0.0821,-0.5782,0.3058,-0.1281,-0.5942,0.1525,-0.1522,-0.5776,0.1557,-0.0024,-0.6253,0.1728,0.0439,-0.6041,0.2089,-0.0019,-0.6022,0.1469,0.0963,-0.5668,0.1698,0.0624,-0.5508,0.1211,0.0938,-0.492,0.1181,0.1197,-0.33,0.2113,0.0039,-0.2775,0.1559,-0.4146,-0.5183,1.2513,-0.3124,-0.5699,1.307,-0.19,-0.5868,1.3401,-0.0621,-0.5735,1.3514,0.1549,-0.2438,1.1404,0.1629,-0.2021,1.0609,0.0948,-0.1615,1.0686,0.1943,-0.2035,0.6919,0.2373,-0.2525,0.538,0.1995,-0.2852,0.3632,-0.058,-0.6125,0.1467,-0.1445,-0.5783,0.0677,-0.038,-0.6374,0.1,0.0195,-0.6203,0.1175,0.112,-0.44,0.1455,-0.0296,-0.8014,1.0329,-0.0959,-0.7637,1.1598,-0.0907,-0.8218,0.7865,-0.1513,-0.8283,0.8947,-0.2313,-0.5405,0.4919,-0.3407,-0.551,0.5639,0.3743,-0.5403,0.8032,0.3674,-0.5491,0.9248,0.3314,-0.3051,0.7836,0.3225,-0.2827,0.8803,0.2434,-0.221,0.7392,0.2241,-0.1877,0.8224,0.3277,-0.5014,0.3304,0.404,-0.5168,0.494,0.2982,-0.3504,0.3537,0.3643,-0.329,0.5074,0.163,-0.3541,0.2064,0.2668,-0.349,0.2875,-0.2182,-0.5072,0.1551,0.0539,-0.2424,0.0478,0.0506,-0.3294,0.0154,0.3502,-0.456,0.008,0.3658,-0.456,0.1437,0.3662,-0.3636,0.1346,0.399,-0.2275,0.077,0.271,-0.2181,0.081,0.2691,-0.3213,0.0199,0.4735,-0.2483,0.063,0.2754,-0.3267,0.0809,0.4051,-0.3751,0.1329,0.275,-0.3631,0.1398,0.4053,-0.4654,0.0765,0.2734,-0.474,0.0216,0.2795,-0.4396,0.0807,0.277,-0.4743,0.1397,-0.2704,-0.7636,0.8773,-0.3239,-0.7268,0.8272,-0.1557,-0.7553,1.1342,0.1878,-0.6583,1.1398,0.0432,-0.1308,0.9826,0.1112,-0.1183,0.9491,-0.1262,-0.8062,0.7843,-0.0195,-0.8153,0.6623,-0.1149,-0.7992,0.713,-0.0286,-0.7776,0.6201,0.1124,-0.7756,0.6204,0.3257,-0.581,0.9626,0.148,-0.1626,0.7949,0.158,-0.1845,0.719,-0.1191,-0.654,0.4918,-0.1716,-0.5962,0.4827,-0.0063,-0.6969,0.4959,0.3344,-0.3136,0.5694,-0.0225,-0.5985,0.4147,0.132,-0.4886,0.1543,0.1762,-0.2917,0.3297,0.0786,-0.2984,0.229,-0.1089,-0.5207,0.3602,0.0086,-0.6137,0.2387,0.044,-0.3103,0.1338,-0.4732,-0.4356,1.1795,-0.0075,-0.1099,1.0128,-0.096,-0.6216,0.0824,0.0684,-0.5781,0.1323,0.0988,-0.5136,0.1415,-0.4045,-0.6455,0.8075,-0.4806,-0.624,0.9415,-0.2148,-0.7657,0.7162,-0.2894,-0.774,0.8127,0.3398,-0.5432,0.9741,0.3237,-0.5281,1.0946,0.2052,-0.1834,0.8622,0.1922,-0.1354,0.9593,-0.0989,-0.7398,0.5578,-0.1851,-0.7714,0.6612,0.1333,-0.7847,0.6769,0.0757,-0.8249,0.7988,0.1876,-0.7197,0.5189,0.1581,-0.7738,0.6206,0.3596,-0.6119,0.565,0.3533,-0.6488,0.7147,0.3277,-0.4227,0.3371,0.3979,-0.4209,0.503,-0.0973,-0.5494,0.3708,-0.074,-0.5759,0.4585,-0.0035,-0.6243,0.2993,0.055,-0.6633,0.3791,0.0381,-0.5889,0.1334,0.0882,-0.6091,0.1821,0.2691,-0.2512,0.0208,0.4815,-0.2675,0.1055,0.2713,-0.3633,0.0225,0.5001,-0.4276,0.1062,0.5016,-0.3903,0.1063,0.2648,-0.5427,0.0206,0.4976,-0.4944,0.0626,0.2582,-0.6873,0.0814,0.2453,-0.5832,1.1504,0.0692,-0.7959,0.9624,0.1002,-0.8049,0.8558,0.1994,-0.721,1.0296,0.2459,-0.2196,1.023,0.2727,-0.2538,0.9337,-0.0004,-0.8183,0.7574,0.0413,-0.7943,0.6646,0.2511,-0.7208,0.8632,0.1368,-0.791,0.8262,0.3524,-0.4857,0.9502,0.0929,-0.7767,0.5998,-0.0098,-0.7684,0.5799,0.109,-0.7725,0.6247,0.1278,-0.6966,0.4605,0.3464,-0.3195,0.5718,0.3956,-0.3733,0.5918,0.3216,-0.2962,0.5589,0.0164,-0.6138,0.2515,0.2685,-0.3328,0.3305,0.1462,-0.3379,0.2195,-0.0329,-0.6082,0.1569,0.057,-0.6036,0.2093,-0.028,-0.2719,0.1788,-0.16,-0.34,1.16,-0.038,-0.44,0.1,-0.219,-0.436,0.096,0.358,-0.456,0.076,0.271,-0.286,0.081,0.4735,-0.286,0.063,0.271,-0.397,0.081,0.4945,-0.409,0.063,0.271,-0.508,0.081,0.4945,-0.532,0.063,0.271,-0.619,0.081,0.4735,-0.655,0.063,0.1774,-0.7665,0.9175,0.1476,-0.7734,1.043,-0.1835,-0.652,0.5153,-0.2843,-0.6776,0.603,0.2462,-0.74,0.7352,0.2081,-0.7764,0.8619,0.1816,-0.4861,0.1823,0.3015,-0.4994,0.255,0.105,-0.4074,0.1182,0.1584,-0.4121,0.1509,0.5385,-0.2629,0.058,0.5316,-0.286,0.0335,0.456,-0.286,0.0318,0.4575,-0.2565,0.062,0.5385,-0.309,0.058,0.4575,-0.3157,0.062,0.459,-0.286,0.0933,0.5645,-0.282,0.032,0.5602,-0.286,0.0278,0.5645,-0.29,0.032,0.5688,-0.286,0.0363,0.4575,-0.286,0.062,0.5645,-0.286,0.032,0.5488,-0.3901,0.0576,0.5398,-0.413,0.0336,0.4767,-0.409,0.0316,0.4802,-0.3804,0.0619,0.5462,-0.4361,0.0584,0.4769,-0.4374,0.0621,0.5551,-0.413,0.0822,0.4803,-0.409,0.0937,0.5737,-0.411,0.0318,0.5693,-0.415,0.0278,0.5734,-0.4189,0.0322,0.5778,-0.415,0.0363,0.4785,-0.409,0.062,0.5735,-0.415,0.032,0.5384,-0.5174,0.057,0.5268,-0.54,0.034,0.4763,-0.532,0.0304,0.4826,-0.5028,0.0617,0.5326,-0.5627,0.0591,0.4746,-0.5602,0.0623,0.5443,-0.54,0.0823,0.4806,-0.532,0.0922,0.5618,-0.54,0.0317,0.5572,-0.544,0.0277,0.5612,-0.548,0.0323,0.5658,-0.544,0.0363,0.4785,-0.532,0.062,0.5615,-0.544,0.032,0.4924,-0.667,0.034,0.4548,-0.655,0.0317,0.4648,-0.6275,0.0613,0.4978,-0.689,0.06,0.4501,-0.6831,0.0627,0.4603,-0.655,0.0934,0.529,-0.669,0.0315,0.5242,-0.673,0.0278,0.528,-0.677,0.0325,0.5327,-0.673,0.0362,0.4575,-0.655,0.062,0.5285,-0.673,0.032,0.5454,-0.286,0.0826,0.5073,-0.6445,0.056,0.5125,-0.667,0.0816,0.1937,-0.2795,1.5712,0.1019,-0.2991,1.5359,0.053,-0.1798,1.604,0.1416,-0.1594,1.6693,-0.0413,-0.431,1.5846,-0.0542,-0.5077,1.6553,-0.0186,-0.5638,1.7343,0.1481,-0.5632,1.8345,0.2343,-0.5074,1.8293,0.2888,-0.431,1.7839,0.1831,-0.312,1.9268,0.3054,-0.3538,1.7149,0.2155,-0.2364,1.8553,0.0874,-0.39,1.4863,0.0253,-0.4452,1.5071,-0.0048,-0.519,1.543,0.0132,-0.5927,1.5863,0.0652,-0.6491,1.6254,0.2264,-0.6476,1.6494,0.2886,-0.5927,1.6289,0.32,-0.519,1.5932,0.3037,-0.4438,1.5493,0.1608,-0.4126,1.4382,0.0897,-0.4321,1.4371,0.0385,-0.4835,1.4435,0.0161,-0.552,1.4553,0.035,-0.6215,1.47,0.2819,-0.6219,1.4869,0.2998,-0.552,1.4746,0.2843,-0.4818,1.46,0.2315,-0.4319,1.4467,0.1659,-0.4311,1.3958,0.1179,-0.4468,1.3559,0.0842,-0.492,1.3261,0.0714,-0.553,1.3124,0.0857,-0.6152,1.3208,0.1721,-0.6744,1.3882,0.2202,-0.6594,1.4281,0.2655,-0.553,1.4707,0.2524,-0.4908,1.4633,0.2148,-0.4462,1.435,0.2075,-0.4282,1.3891,0.2091,-0.4454,1.332,0.2137,-0.4891,1.2907,0.2202,-0.548,1.2736,0.227,-0.6068,1.2909,0.2321,-0.6501,1.3321,0.2342,-0.6657,1.3889,0.233,-0.6515,1.4465,0.2218,-0.548,1.5038,0.2149,-0.4884,1.4886,0.2099,-0.4459,1.4459,0.2994,-0.4311,1.3898,0.3052,-0.4441,1.3364,0.3152,-0.4833,1.2984,0.3264,-0.536,1.2862,0.3356,-0.5878,1.3012,0.3411,-0.627,1.3391,0.3345,-0.626,1.4445,0.3248,-0.5889,1.4839,0.304,-0.483,1.4829,0.2988,-0.4443,1.4433,0.3902,-0.4229,1.3985,0.3981,-0.4341,1.3509,0.4118,-0.4661,1.3173,0.4403,-0.5516,1.3204,0.4485,-0.5847,1.3547,0.4479,-0.5955,1.4035,0.4401,-0.5847,1.4516,0.4262,-0.5517,1.4842,0.3973,-0.4657,1.483,0.3895,-0.4334,1.4472,0.4885,-0.3981,1.4061,0.4945,-0.4067,1.3663,0.5066,-0.4331,1.337,0.5345,-0.5063,1.3401,0.5431,-0.5339,1.3692,0.5437,-0.5425,1.4099,0.5373,-0.5328,1.4493,0.5254,-0.5069,1.4789,0.4976,-0.4339,1.4756,0.4891,-0.4066,1.4465,0.5897,-0.3736,1.4126,0.6334,-0.4888,1.3857,0.6345,-0.4971,1.4154,0.6298,-0.4891,1.4449,0.62,-0.4657,1.4653,0.5976,-0.4042,1.4639,0.5908,-0.3817,1.442,0.0643,-0.5861,1.339,0.0185,-0.591,1.4327,0.0933,-0.6431,1.3575,0.0595,-0.6547,1.4507,0.1235,-0.6591,1.3493,0.0861,-0.6727,1.4833,0.4175,-0.537,1.3041,0.3508,-0.5615,1.2779,0.4319,-0.603,1.3754,0.364,-0.6455,1.3631,0.3408,-0.6417,1.3923,0.5132,-0.4965,1.3247,0.4521,-0.5271,1.301,0.6362,-0.3772,1.3889,0.593,-0.3855,1.3903,0.6355,-0.4071,1.3727,0.593,-0.4108,1.3744,0.6341,-0.4448,1.368,0.6307,-0.4997,1.4011,0.593,-0.4923,1.4015,0.6299,-0.5,1.4268,0.593,-0.4915,1.4264,0.6328,-0.4068,1.4558,0.6346,-0.3778,1.439,0.6749,-0.4076,1.3816,0.6696,-0.4489,1.3774,0.6611,-0.4866,1.4454,0.6656,-0.4488,1.455,0.6712,-0.407,1.4524,0.6761,-0.3763,1.4377,0.6735,-0.4843,1.4368,0.6813,-0.451,1.4434,0.7155,-0.3721,1.4907,0.6593,-0.3744,1.4534,0.735,-0.4276,1.4794,0.7264,-0.4369,1.4973,0.6607,-0.4386,1.4544,0.7147,-0.4275,1.5132,0.65,-0.4293,1.4702,0.7065,-0.4047,1.5181,0.6453,-0.4067,1.4764,0.707,-0.382,1.5086,0.649,-0.3841,1.4695,0.7459,-0.362,1.5163,0.7493,-0.3679,1.4982,0.7605,-0.3833,1.4905,0.7725,-0.3986,1.4968,0.7781,-0.4046,1.5143,0.7746,-0.3986,1.5323,0.7635,-0.3833,1.5399,0.7515,-0.3679,1.5338,0.7841,-0.3361,1.497,0.7785,-0.3402,1.485,0.7815,-0.3501,1.4758,0.7949,-0.3403,1.5046,0.7366,-0.4639,1.3895,0.7319,-0.4865,1.3982,0.7819,-0.4523,1.3887,0.7833,-0.4705,1.3798,0.7911,-0.4888,1.3843,0.8005,-0.4964,1.3992,0.8062,-0.489,1.4161,0.8047,-0.4705,1.425,0.7969,-0.4522,1.4204,0.8108,-0.4276,1.3721,0.8136,-0.4373,1.3629,0.8231,-0.4471,1.3619,0.8337,-0.451,1.3695,0.8392,-0.447,1.3813,0.8364,-0.4373,1.3905,0.8269,-0.4275,1.3917,0.7272,-0.4817,1.3501,0.7148,-0.4902,1.3338,0.7013,-0.5109,1.3308,0.7112,-0.5314,1.3791,0.7247,-0.5109,1.3821,0.6686,-0.4683,1.4001,0.7313,-0.4903,1.37,0.6791,-0.4503,1.388,0.7573,-0.501,1.3306,0.7484,-0.5091,1.3153,0.7467,-0.5278,1.3072,0.7537,-0.5465,1.3118,0.7647,-0.5545,1.3255,0.7735,-0.5465,1.3407,0.7753,-0.5278,1.349,0.7683,-0.5092,1.3443,0.7832,-0.4809,1.3097,0.7777,-0.4849,1.2978,0.7901,-0.5045,1.2874,0.8008,-0.5084,1.2952,0.6064,-0.3346,1.4343,0.5873,-0.3821,1.4168,0.644,-0.3485,1.426,0.6301,-0.3958,1.4108,0.6539,-0.3583,1.4433,0.6401,-0.4053,1.4309,0.6475,-0.3622,1.4642,0.6323,-0.4092,1.4537,0.6295,-0.3582,1.4764,0.6116,-0.4054,1.4662,0.61,-0.3485,1.4726,0.6001,-0.3386,1.4553,0.5795,-0.3862,1.44,0.6346,-0.2851,1.4598,0.6452,-0.2904,1.4449,0.6589,-0.3021,1.4417,0.6679,-0.3139,1.4525,0.6673,-0.319,1.4707,0.657,-0.3141,1.4861,0.6431,-0.3021,1.4888,0.6337,-0.2901,1.4783,0.6732,-0.2783,1.4661,0.6752,-0.2829,1.4528,0.6787,-0.2937,1.4476,0.6819,-0.3046,1.453,0.6828,-0.3092,1.4665,0.6809,-0.3047,1.48,0.0145,-0.3538,1.5391,-0.0411,-0.2351,1.5819,-0.1146,-0.312,1.6116,-0.1482,-0.3887,1.6834,-0.1319,-0.4442,1.7785,0.0548,-0.5857,1.8012,0.2683,-0.2985,1.6358,0.2024,-0.1793,1.7615,0.1694,-0.3697,1.4878,0.1444,-0.6704,1.6493,0.2487,-0.3891,1.5107,0.1572,-0.6889,1.4913,0.2287,-0.6727,1.4931,0.2556,-0.6153,1.4594,0.2283,-0.607,1.4875,0.3135,-0.536,1.498,0.4107,-0.509,1.4966,0.5214,-0.47,1.3275,0.5942,-0.3809,1.3831,0.604,-0.4041,1.3626,0.6157,-0.435,1.3548,0.6264,-0.466,1.3638,0.0527,-0.6467,1.4992,0.028,-0.6387,1.5877,0.2987,-0.5832,1.5036,0.3169,-0.5649,1.5925,0.2709,-0.5862,1.4698,0.3056,-0.5923,1.486,0.197,-0.5802,1.2828,0.0947,-0.5885,1.2941,0.2412,-0.6455,1.4551,0.234,-0.635,1.4666,0.3239,-0.644,1.3634,0.2543,-0.6738,1.3563,0.3211,-0.6437,1.4198,0.2538,-0.6739,1.423,0.3036,-0.5665,1.4975,0.241,-0.5801,1.5136,0.4281,-0.5787,1.3305,0.3589,-0.6094,1.3143,0.4166,-0.5788,1.4716,0.3485,-0.61,1.4745,0.5248,-0.532,1.3477,0.465,-0.5712,1.3287,0.6358,-0.3669,1.4141,0.6323,-0.48,1.3788,0.593,-0.4739,1.3805,0.6301,-0.4794,1.4486,0.6312,-0.4446,1.4592,0.593,-0.4433,1.457,0.593,-0.4103,1.4543,0.593,-0.3848,1.4381,0.6788,-0.3641,1.417,0.6783,-0.3763,1.3961,0.6642,-0.4863,1.387,0.6601,-0.5104,1.4048,0.659,-0.5097,1.4269,0.6995,-0.3769,1.4169,0.6973,-0.3874,1.4024,0.6908,-0.415,1.3925,0.6822,-0.4511,1.3898,0.674,-0.4849,1.3959,0.6692,-0.5042,1.4088,0.6689,-0.5044,1.4241,0.697,-0.3864,1.4317,0.7274,-0.3816,1.4745,0.6701,-0.3838,1.4374,0.7354,-0.4047,1.4701,0.6748,-0.4067,1.4313,0.6711,-0.4295,1.4382,0.8046,-0.3501,1.5037,0.7468,-0.4318,1.4167,0.7428,-0.4414,1.3973,0.6679,-0.4166,1.3951,0.6701,-0.4073,1.4141,0.6613,-0.4378,1.3868,0.6539,-0.4591,1.3944,0.7313,-0.4956,1.4181,0.7351,-0.4868,1.4378,0.7413,-0.4639,1.445,0.6587,-0.4378,1.4407,0.7462,-0.441,1.4368,0.6661,-0.4164,1.4329,0.7875,-0.4447,1.4054,0.8161,-0.4233,1.3841,0.6671,-0.4502,1.3516,0.6787,-0.4425,1.368,0.6515,-0.4683,1.3486,0.7807,-0.4947,1.2887,0.8062,-0.5044,1.307,0.7939,-0.4848,1.3174,0.6245,-0.3388,1.4223,0.6085,-0.3864,1.4053,0.5898,-0.3958,1.4601,0.6773,-0.2937,1.4852,0.6741,-0.2828,1.4798,-0.0712,-0.464,1.8703,0.0169,-0.4455,1.9377,0.1095,-0.3872,1.9542,0.4273,-0.509,1.3058,0.5106,-0.47,1.4879,0.6083,-0.435,1.4735,0.0162,-0.583,1.4795,-0.0054,-0.5643,1.5474,0.2596,-0.6467,1.5168,0.266,-0.6336,1.6186,0.2446,-0.6432,1.4532,0.2656,-0.66,1.4884,0.321,-0.6151,1.3146,0.2495,-0.6351,1.303,0.593,-0.3757,1.414,0.593,-0.4434,1.3704,0.593,-0.4739,1.4475,0.69,-0.415,1.4411,0.7911,-0.3599,1.4747,0.8018,-0.364,1.4824,0.8074,-0.3599,1.4943,0.65,-0.4681,1.4132,0.652,-0.4593,1.4324,0.6947,-0.5315,1.3431,0.641,-0.4862,1.3604,0.6989,-0.5398,1.363,0.6416,-0.4937,1.3802,0.653,-0.4863,1.3966,0.8036,-0.4947,1.3164,0.1971,-0.6749,1.4232,0.1967,-0.6912,1.4805,0.2187,-0.6652,1.3605,0.1612,-0.6854,1.3627,0.2284,-0.6657,1.4173,0.2046,-0.6778,1.4122,0.4018,-0.5372,1.4962,0.3356,-0.5606,1.5047,0.5262,-0.5518,1.431,0.4652,-0.5966,1.4329,0.516,-0.5318,1.4691,0.4534,-0.5745,1.4835,0.5014,-0.4968,1.4904,0.4351,-0.5265,1.5023,0.035,-0.312,1.77,0.612,-0.435,1.414,0.593,-0.435,1.414,0.684,-0.4417,1.4167,0.66,-0.4067,1.4539,0.793,-0.3501,1.4897,0.66,-0.4378,1.4136,0.825,-0.4373,1.3767,0.66,-0.4683,1.3741,0.792,-0.4947,1.3024,0.61,-0.3958,1.4354,0.678,-0.2937,1.4663,0.1171,-0.6826,1.5142,0.1036,-0.6755,1.6165,0.8008,-0.3295,1.4916,0.7954,-0.3322,1.4813,0.7737,-0.3461,1.4805,0.774,-0.3386,1.4961,0.8016,-0.3378,1.4726,0.7836,-0.3605,1.4764,0.8132,-0.3405,1.4745,0.7941,-0.3679,1.4882,0.8185,-0.3377,1.4848,0.7943,-0.3604,1.5038,0.8123,-0.3323,1.4934,0.7844,-0.3461,1.5077,0.8024,-0.3067,1.4765,0.7915,-0.3122,1.4792,0.7915,-0.3141,1.4717,0.7971,-0.3122,1.4667,0.8026,-0.3085,1.469,0.7894,-0.2998,1.4745,0.7888,-0.3005,1.4763,0.7874,-0.3019,1.4764,0.7866,-0.3026,1.4747,0.7872,-0.3019,1.4729,0.7886,-0.3005,1.4729,0.784,-0.3532,1.4921,0.788,-0.3012,1.4746,0.8328,-0.4167,1.3787,0.8274,-0.4195,1.3683,0.8055,-0.4331,1.3672,0.8061,-0.4261,1.383,0.8337,-0.425,1.3597,0.8156,-0.4477,1.3636,0.8452,-0.4277,1.3616,0.8259,-0.4549,1.3753,0.8505,-0.425,1.3719,0.8263,-0.4477,1.3909,0.8443,-0.4195,1.3804,0.8164,-0.4333,1.3947,0.8345,-0.3939,1.3636,0.8235,-0.3994,1.3663,0.8235,-0.4013,1.3587,0.8291,-0.3994,1.3537,0.8346,-0.3958,1.356,0.8214,-0.387,1.3616,0.8208,-0.3877,1.3633,0.8194,-0.3891,1.3634,0.8186,-0.3898,1.3617,0.8192,-0.3891,1.3599,0.8206,-0.3877,1.3599,0.816,-0.4405,1.3791,0.82,-0.3884,1.3616,0.7997,-0.474,1.3046,0.7944,-0.4768,1.2941,0.7726,-0.4906,1.2931,0.773,-0.4832,1.3088,0.8007,-0.4823,1.2855,0.7826,-0.5051,1.2892,0.8123,-0.4852,1.2871,0.7929,-0.5122,1.301,0.8174,-0.4823,1.2976,0.7933,-0.505,1.3165,0.8113,-0.4768,1.3064,0.7834,-0.4907,1.3204,0.8014,-0.4513,1.2893,0.7959,-0.4531,1.2944,0.7904,-0.4568,1.292,0.7905,-0.4586,1.2845,0.7961,-0.4568,1.2794,0.8016,-0.4531,1.2817,0.7884,-0.4444,1.2873,0.7878,-0.4451,1.2891,0.7864,-0.4464,1.2891,0.7856,-0.4472,1.2875,0.7862,-0.4465,1.2857,0.7876,-0.4451,1.2856,0.783,-0.4978,1.3049,0.787,-0.4458,1.2874,0.687,-0.2703,1.4606,0.6829,-0.2758,1.4498,0.6607,-0.2886,1.4514,0.662,-0.2816,1.4687,0.6869,-0.2867,1.4473,0.6698,-0.3028,1.4483,0.6951,-0.2924,1.4553,0.6799,-0.3097,1.4621,0.6991,-0.2868,1.4661,0.6811,-0.3027,1.479,0.6951,-0.2758,1.4687,0.6722,-0.2887,1.4824,0.6952,-0.2761,1.4441,0.6953,-0.2831,1.4437,0.7021,-0.2866,1.4449,0.696,-0.2778,1.4354,0.6945,-0.2788,1.4363,0.6945,-0.2808,1.4363,0.696,-0.2818,1.4354,0.6975,-0.2808,1.4345,0.6975,-0.2788,1.4345,0.671,-0.2957,1.4654,0.696,-0.2798,1.4354,0.7969,-0.3085,1.4818,0.8289,-0.3957,1.3688,0.7019,-0.2726,1.4458,0.7089,-0.2832,1.4467,0.7088,-0.2761,1.4471,-0.1888,0.7518,1.1621,-0.3257,0.7204,1.0935,-0.3115,0.5687,1.3062,-0.1902,0.5884,1.3413,-0.4432,0.6581,1.0191,-0.4108,0.5157,1.25,-0.5099,0.5536,0.9464,-0.3714,0.2044,0.8482,-0.3681,0.1643,0.9936,-0.2391,0.1349,0.8705,-0.2557,0.1118,0.9729,0.1594,0.2047,1.0606,0.0899,0.165,1.0704,0.221,0.3094,1.1314,0.1475,0.2461,1.1408,0.2343,0.43,1.1897,0.1683,0.34,1.2147,0.1911,0.553,1.2266,0.1262,0.4344,1.2785,0.095,0.6591,1.2348,0.0507,0.5179,1.3285,-0.0402,0.727,1.2106,-0.0647,0.5672,1.3463,-0.0876,0.8161,0.9619,-0.2279,0.784,0.8816,-0.3466,0.7089,0.8049,-0.422,0.5911,0.7435,0.1112,0.1094,0.939,0.23,0.188,1.0163,0.3024,0.3088,1.0767,0.3194,0.45,1.1114,0.276,0.5891,1.1137,0.1849,0.7061,1.0866,0.058,0.7854,1.0337,-0.0088,0.8276,0.7941,-0.1426,0.8045,0.7236,-0.2476,0.7226,0.6615,0.1549,0.1547,0.8065,0.2626,0.2345,0.8697,0.3338,0.3469,0.9178,0.3555,0.48,0.9428,0.3228,0.6132,0.9402,0.242,0.7258,0.9109,0.1242,0.7972,0.8585,0.0898,0.7848,0.6157,-0.1273,0.6975,0.5072,-0.1942,0.5974,0.4766,0.3882,0.48,0.7813,0.3616,0.5947,0.7631,0.2061,0.764,0.6765,0.1429,0.7028,0.4856,-0.0436,0.6373,0.4634,-0.1017,0.5606,0.4613,0.0354,0.2484,0.5083,0.137,0.2309,0.5249,0.3249,0.3015,0.5469,0.381,0.3796,0.5486,0.4019,0.47,0.544,0.3802,0.5592,0.5332,0.3278,0.6374,0.5187,0.2437,0.6896,0.5017,0.039,0.6381,0.4173,-0.0228,0.5961,0.4532,-0.0624,0.5334,0.4792,-0.0736,0.46,0.4913,-0.0531,0.3883,0.4866,0.0527,0.2854,0.4399,0.1265,0.2719,0.4025,0.2611,0.3255,0.3275,0.3034,0.3861,0.3003,0.252,0.5948,0.3096,0.1877,0.6357,0.3397,-0.0432,0.6044,0.2991,-0.0874,0.5693,0.3352,-0.1141,0.5139,0.3598,-0.1224,0.45,0.3715,-0.1093,0.3859,0.3672,-0.0781,0.3302,0.3486,0.0754,0.2951,0.2368,0.1193,0.3309,0.2009,0.1479,0.3852,0.1749,0.156,0.45,0.1633,0.1413,0.5141,0.1688,0.1111,0.571,0.1866,-0.058,0.6123,0.1467,-0.1148,0.6,0.1657,-0.1624,0.5623,0.1832,-0.1939,0.5063,0.1967,-0.2047,0.44,0.2041,-0.1922,0.3734,0.2041,-0.1571,0.3189,0.196,0.0058,0.2772,0.1461,0.0544,0.3153,0.1283,0.0832,0.374,0.1155,0.0969,0.44,0.1072,0.0799,0.5055,0.1087,0.0496,0.5641,0.115,-0.0005,0.6007,0.1289,-0.038,0.6326,0.1,-0.0959,0.6215,0.0824,-0.1445,0.5782,0.0677,-0.1763,0.5144,0.058,-0.1903,0.44,0.0538,-0.1749,0.3664,0.0584,-0.1453,0.3008,0.0674,0.0198,0.2589,0.1175,0.0671,0.3036,0.1319,0.11,0.44,0.1449,0.0996,0.514,0.1418,0.0192,0.6193,0.1174,-0.1768,0.7968,0.9572,-0.2481,0.7695,1.0969,0.2905,0.5162,1.1321,0.2521,0.5008,1.2054,-0.215,0.767,0.7162,-0.2814,0.7622,0.8151,0.346,0.4064,0.961,0.343,0.3799,1.0798,0.0128,0.7865,0.6149,-0.0634,0.8353,0.7283,0.1875,0.7169,0.5192,0.1605,0.7837,0.6211,0.002,0.6312,0.4408,-0.0129,0.6743,0.4627,0.0423,0.6885,0.4719,-0.0867,0.6051,0.4647,-0.0543,0.5747,0.4662,-0.0573,0.5983,0.3389,-0.0181,0.6333,0.4224,-0.097,0.5496,0.3706,-0.0652,0.57,0.4536,0.1643,0.3536,0.2056,0.2721,0.346,0.2848,0.0855,0.3424,0.1301,0.1353,0.3462,0.171,-0.1376,0.6531,0.0901,-0.1371,0.6261,0.0484,-0.2264,0.5552,0.0635,-0.225,0.5732,0.0964,-0.134,0.549,0.0168,-0.2258,0.5054,0.0388,-0.1293,0.44,0.0055,-0.1243,0.3333,0.0182,-0.2198,0.3645,0.0366,-0.1204,0.2582,0.0491,-0.2159,0.3148,0.0622,-0.1181,0.2219,0.0899,-0.119,0.254,0.1316,-0.1318,0.5487,0.1632,-0.1357,0.625,0.1316,-0.2221,0.5569,0.1297,0.046,0.448,0.0014,0.0506,0.3291,0.0152,0.054,0.2404,0.0473,0.0551,0.2123,0.092,0.0539,0.2416,0.1364,0.0505,0.3298,0.1683,0.0414,0.5681,0.1695,0.0381,0.6535,0.1362,0.2288,0.6482,0.0474,0.2292,0.5681,0.0147,0.235,0.3402,0.0146,0.2388,0.2608,0.0472,0.2417,0.2333,0.0897,0.2432,0.2593,0.1327,0.2428,0.3401,0.1652,0.2404,0.454,0.1762,0.2369,0.5662,0.1643,0.3514,0.618,0.0419,0.3497,0.5494,0.0168,0.3609,0.2757,0.0757,0.3643,0.3003,0.1087,0.3656,0.456,0.1425,0.3633,0.5491,0.1354,0.399,0.3451,0.077,0.394,0.316,0.0208,0.2691,0.321,0.0203,0.3941,0.2567,0.0221,0.2692,0.2523,0.0226,0.4038,0.3148,0.131,0.4735,0.3228,0.063,0.4656,0.3042,0.0211,0.4654,0.2673,0.0201,0.4816,0.3048,0.1063,0.3958,0.4645,0.0773,0.3928,0.4352,0.0206,0.267,0.4316,0.021,0.2667,0.4657,0.0811,0.3961,0.375,0.0207,0.2713,0.3619,0.0201,0.4022,0.3455,0.0767,0.4049,0.3761,0.1311,0.4019,0.4346,0.1326,0.2707,0.4315,0.1409,0.496,0.3728,0.0628,0.5014,0.3908,0.1051,0.5,0.4273,0.1055,0.3928,0.5822,0.0775,0.3915,0.5531,0.0225,0.3977,0.4945,0.0212,0.4053,0.4654,0.0765,0.4004,0.5539,0.1336,0.4915,0.5682,0.0634,0.4866,0.5508,0.0196,0.4897,0.5133,0.0192,0.4975,0.4954,0.0626,0.4993,0.5505,0.1063,0.3887,0.7011,0.0779,0.3891,0.6716,0.023,0.2584,0.6864,0.0814,0.3992,0.6146,0.0225,0.2754,0.5856,0.0219,0.4095,0.5836,0.0761,0.2837,0.5511,0.0806,0.3988,0.6723,0.1332,0.2664,0.6537,0.1423,0.4678,0.6916,0.0641,0.4624,0.6736,0.0202,0.4684,0.6371,0.0207,0.4791,0.6187,0.0619,0.4786,0.6731,0.1056,-0.4512,0.6241,0.8618,-0.5032,0.5563,0.9391,-0.4625,0.6295,1.0056,0.0279,0.0882,0.9165,0.0435,0.1257,0.9699,0.0766,0.105,0.9255,0.2481,0.2309,1.0717,0.1547,0.1979,1.0607,0.2255,0.2125,1.0357,0.3106,0.3647,1.1197,0.2371,0.3003,1.1198,0.3069,0.4214,1.1159,0.3001,0.334,1.082,0.3037,0.5043,1.1558,0.2542,0.4266,1.1759,0.3013,0.4697,1.1181,0.1199,0.748,1.0995,0.0984,0.6672,1.2162,0.1805,0.738,1.0307,-0.0234,0.8029,1.0432,-0.1204,0.7717,1.0916,-0.0187,0.7463,1.151,-0.052,0.805,0.989,0.0269,0.7932,1.0123,-0.3401,0.6736,0.6927,-0.3527,0.6934,0.7918,-0.2836,0.6911,0.6745,0.206,0.1529,0.8748,0.2062,0.1786,0.9671,0.2315,0.2123,0.8417,0.1817,0.1786,0.8012,0.3428,0.5279,1.0347,0.293,0.5573,1.0882,0.3174,0.5621,1.0003,0.3357,0.5028,0.9943,0.2649,0.6802,1.0168,0.195,0.696,1.0831,0.2459,0.6184,1.1198,0.0407,0.8279,0.9027,-0.0037,0.8195,0.8402,0.0935,0.7993,0.8792,0.3827,0.3976,0.8621,0.3536,0.4512,0.9232,0.3295,0.3461,0.9215,0.3701,0.4459,0.8231,0.3566,0.3749,0.806,0.1132,0.8112,0.709,0.0189,0.8151,0.7576,0.1139,0.7972,0.8246,0.0861,0.7896,0.6506,0.1603,0.7736,0.6782,-0.0209,0.7019,0.4756,-0.0779,0.6824,0.4972,-0.0028,0.736,0.5281,-0.0234,0.6481,0.46,0.0355,0.6784,0.4747,-0.1146,0.6294,0.4687,-0.1205,0.6799,0.4956,-0.0663,0.6297,0.4709,0.3526,0.3143,0.6524,0.3531,0.355,0.7541,0.2933,0.2661,0.7608,0.3708,0.6308,0.6488,0.3074,0.6757,0.746,0.3542,0.6059,0.7934,0.3337,0.6296,0.5608,0.3691,0.5756,0.563,0.2904,0.7146,0.6161,0.2204,0.7506,0.6976,0.2889,0.7067,0.747,0.2564,0.692,0.5408,0.0785,0.6736,0.4148,0.0496,0.6725,0.4587,0.1318,0.6899,0.4541,0.1881,0.2308,0.4476,0.2337,0.2572,0.5007,0.2105,0.2768,0.4156,0.1506,0.2672,0.4185,0.2702,0.2699,0.4291,0.3076,0.2994,0.5172,0.2644,0.316,0.3756,0.2197,0.2915,0.3736,0.314,0.3305,0.35,0.3381,0.3616,0.4632,0.281,0.3683,0.2846,0.3552,0.4082,0.3369,0.3684,0.4453,0.463,0.3648,0.3854,0.4961,0.2914,0.3963,0.2585,0.1751,0.6779,0.4012,0.2372,0.6819,0.4742,0.1831,0.6402,0.3607,-0.0635,0.616,0.3465,-0.0337,0.5922,0.4156,0.0204,0.6289,0.3977,0.0964,0.2661,0.3136,0.1187,0.2726,0.3981,0.0483,0.2825,0.2974,0.1276,0.2847,0.2368,0.1887,0.3238,0.2746,0.1461,0.2856,0.3185,0.1161,0.3234,0.2141,0.2476,0.4167,0.2238,0.3109,0.3947,0.3044,0.1895,0.4022,0.2043,0.1198,0.6136,0.2227,0.1917,0.5924,0.272,0.1015,0.5825,0.2036,0.0714,0.6404,0.2625,0.1511,0.6266,0.3076,0.0276,0.6175,0.26,0.0609,0.6076,0.2328,-0.0859,0.6349,0.1793,-0.0651,0.6023,0.2553,-0.0132,0.6133,0.2459,-0.1201,0.5996,0.1475,-0.0941,0.6064,0.124,-0.1272,0.6044,0.2404,-0.0949,0.5684,0.3123,-0.0529,0.5965,0.3063,-0.1249,0.5861,0.185,-0.1758,0.5513,0.2277,-0.1814,0.5233,0.1978,-0.1713,0.5484,0.1827,-0.003,0.2616,0.179,0.0049,0.2788,0.1529,-0.0353,0.2709,0.1693,0.0642,0.2769,0.1677,0.0951,0.3187,0.1999,0.0495,0.3051,0.1498,0.1049,0.3439,0.1303,0.1125,0.3404,0.1811,0.0847,0.3708,0.1169,0.0658,0.3389,0.1247,0.1252,0.4852,0.1091,0.1209,0.5039,0.1479,0.1359,0.4634,0.1504,0.0863,0.4941,0.1126,0.0071,0.6327,0.185,0.0084,0.6143,0.2383,-0.0215,0.6113,0.1826,-0.4751,0.4362,1.1796,-0.5208,0.43,0.8877,-0.4902,0.34,1.105,-0.469,0.3077,0.8546,-0.4481,0.245,1.0407,-0.0913,0.1091,0.9183,-0.1298,0.092,0.979,0.0516,0.1303,0.9848,-0.4387,0.45,0.7089,-0.4033,0.3079,0.7019,-0.3054,0.1934,0.7331,-0.178,0.1147,0.7864,-0.0321,0.0798,0.8575,-0.32,0.6123,0.6131,-0.3431,0.48,0.5874,-0.3092,0.3475,0.5907,-0.2313,0.2328,0.6183,-0.115,0.1553,0.6692,0.0206,0.136,0.7362,-0.0248,0.7578,0.5577,-0.1965,0.3632,0.4844,-0.1286,0.268,0.5231,-0.0357,0.197,0.5737,0.0802,0.1757,0.6342,0.196,0.1992,0.693,0.2958,0.264,0.742,0.3584,0.3651,0.7703,0.2981,0.6915,0.7267,-0.0497,0.3009,0.4911,0.2381,0.2508,0.5383,0.1134,0.6512,0.3773,-0.0134,0.3238,0.4713,0.1997,0.2849,0.3631,0.3159,0.46,0.2875,0.2938,0.532,0.293,0.0091,0.6181,0.2588,-0.0306,0.2953,0.3161,0.0229,0.2827,0.2772,0.0626,0.6045,0.22,-0.109,0.2806,0.1829,-0.052,0.2681,0.1653,0.1027,0.3644,0.1427,0.0682,0.5778,0.1322,-0.4063,0.6464,0.807,-0.4859,0.6273,0.9408,0.2602,0.246,1.0567,0.2259,0.2425,1.0945,0.3391,0.5434,0.9738,0.3289,0.5289,1.0974,0.0467,0.8181,0.8565,0.0004,0.8247,0.974,0.244,0.2191,0.7395,0.2302,0.1784,0.825,0.3284,0.3065,0.7821,0.3199,0.2835,0.879,0.3279,0.6516,0.7782,0.3052,0.6752,0.9035,0.0811,0.716,0.4958,0.0388,0.7781,0.5663,-0.0937,0.6111,0.4649,-0.1615,0.6493,0.4811,-0.1364,0.5206,0.4624,-0.2132,0.5393,0.4634,0.355,0.3321,0.5849,0.3455,0.3098,0.7268,0.2435,0.2939,0.3781,0.2852,0.2641,0.5094,0.293,0.5734,0.3375,0.3559,0.6022,0.4857,0.2353,0.6297,0.3545,0.2915,0.6792,0.4752,0.1849,0.4171,0.1859,0.3037,0.4178,0.2609,0.0561,0.6244,0.2579,0.1355,0.6662,0.3338,-0.1711,0.5401,0.219,-0.1331,0.5554,0.3304,-0.2114,0.3129,0.1296,-0.1221,0.3343,0.161,-0.2122,0.367,0.1529,-0.2182,0.5059,0.1541,0.0414,0.5682,0.0144,0.2301,0.6831,0.0903,0.2315,0.454,0.0027,0.2332,0.6472,0.1329,0.3551,0.6375,0.0763,0.3501,0.456,0.0071,0.3567,0.3004,0.0427,0.3593,0.6162,0.1103,0.271,0.3538,0.081,0.399,0.2278,0.077,0.271,0.2171,0.081,0.4038,0.257,0.1313,0.2729,0.2514,0.1409,0.2728,0.3199,0.1396,0.4735,0.2493,0.063,0.4813,0.2679,0.1047,0.2753,0.3286,0.0809,0.275,0.3624,0.141,0.493,0.4464,0.0632,0.4876,0.4272,0.021,0.2647,0.5429,0.0203,0.2624,0.5765,0.0813,0.2734,0.4736,0.0209,0.2794,0.4412,0.0807,0.4065,0.4948,0.1318,0.277,0.4745,0.1394,0.2686,0.5418,0.1401,0.2629,0.6524,0.0225,0.409,0.6141,0.1315,0.2792,0.585,0.1406,0.4844,0.6366,0.1053,-0.2067,0.8104,0.9775,-0.1807,0.7636,1.0993,-0.1442,0.7983,0.9566,-0.3406,0.735,0.8953,-0.3552,0.7063,0.8436,-0.2842,0.7476,0.8793,-0.4341,0.5954,0.7986,-0.3958,0.6506,0.8206,-0.0612,0.1107,0.9241,0.012,0.0918,0.8879,0.1554,0.1386,0.994,0.1538,0.1904,1.0402,0.1886,0.1717,1.0046,0.2219,0.2993,1.1158,0.2587,0.4292,1.16,0.103,0.7749,1.0197,-0.1018,0.8264,0.7967,-0.2027,0.7899,0.8489,-0.0891,0.8128,0.9357,-0.1198,0.8066,0.7168,-0.0306,0.8245,0.7537,-0.2195,0.7743,0.7222,-0.2135,0.7865,0.8431,-0.1532,0.7874,0.6967,-0.3944,0.6165,0.7417,0.1258,0.1201,0.9364,0.3147,0.4674,1.1004,0.241,0.7051,0.9517,0.0699,0.784,1.0172,-0.2084,0.652,0.5206,-0.2879,0.608,0.581,-0.24,0.7022,0.631,-0.1382,0.6644,0.4877,0.1212,0.1473,0.7031,0.1547,0.1644,0.7789,0.0293,0.1404,0.7256,0.0712,0.7488,0.5145,0.0154,0.7432,0.5462,0.0876,0.7631,0.5791,0.0539,0.7068,0.4938,0.2794,0.2345,0.6339,0.2086,0.2112,0.6927,0.2472,0.2481,0.5929,0.3668,0.3651,0.5973,0.329,0.3073,0.5768,0.4029,0.4271,0.6032,0.3987,0.4592,0.5569,0.3871,0.4092,0.5459,0.0468,0.6396,0.4019,0.1496,0.238,0.5253,0.251,0.2586,0.5479,0.3142,0.3158,0.4958,0.3041,0.4376,0.2675,0.3612,0.5147,0.3987,0.3751,0.553,0.5253,0.4022,0.4896,0.5543,0.3092,0.5315,0.3289,0.3168,0.4857,0.317,0.302,0.576,0.339,0.309,0.6055,0.4426,0.3469,0.563,0.4624,0.2585,0.5777,0.2926,0.1719,0.2861,0.3479,0.096,0.2907,0.2754,0.076,0.2979,0.2338,0.2201,0.3456,0.2308,0.2794,0.3357,0.3328,0.1366,0.3473,0.2017,0.3053,0.4508,0.2834,0.1885,0.5683,0.214,0.2229,0.5898,0.2851,0.2643,0.544,0.2822,0.1326,0.5718,0.2045,0.1458,0.5383,0.1898,0.1364,0.6209,0.2896,-0.145,0.5676,0.206,-0.1375,0.5234,0.2917,-0.1119,0.561,0.2917,0.0498,0.2892,0.2048,0.0003,0.2798,0.2418,0.1231,0.4,0.1123,0.1369,0.4334,0.1506,0.1365,0.3894,0.1641,0.0842,0.4196,0.1023,0.0755,0.388,0.1037,0.0907,0.4654,0.1087,0.0539,0.6054,0.2248,0.0041,0.6048,0.1647,-0.0069,0.109,1.0123,-0.2148,0.48,0.4705,-0.1263,0.47,0.4653,-0.1013,0.3803,0.4767,-0.0962,0.2577,0.0823,-0.038,0.248,0.1,0.3043,0.3765,1.1081,0.2582,0.3684,1.1563,0.2217,0.6445,1.1257,0.1723,0.6225,1.2187,0.207,0.1807,0.8629,0.1905,0.138,0.9588,0.3755,0.4196,0.8051,0.3732,0.4103,0.9165,0.0385,0.59,0.1332,0.0865,0.6057,0.1831,-0.2234,0.436,0.0299,-0.213,0.2995,0.0956,-0.1267,0.44,0.1748,-0.2146,0.436,0.1621,0.0367,0.6903,0.092,0.0381,0.6531,0.0479,0.046,0.448,0.1827,0.3528,0.3646,0.0177,0.4889,0.3904,0.0197,0.5024,0.5134,0.106,-0.2955,0.7402,1.0192,-0.3233,0.7238,1.0244,0.0663,0.137,0.9891,0.1356,0.1331,0.9648,0.2638,0.2828,1.0785,0.2213,0.5471,1.1865,-0.3037,0.7185,0.7663,-0.2259,0.7387,0.662,0.0824,0.1113,0.8269,-0.003,0.0935,0.8559,0.1317,0.1434,0.8321,0.054,0.1314,0.7837,0.2823,0.6546,0.9552,-0.0617,0.8152,0.9359,-0.1865,0.6024,0.4717,0.0927,0.1759,0.6575,0.3232,0.6678,0.7854,0.2595,0.7108,0.8691,0.3035,0.6414,0.9148,0.3093,0.6788,0.7035,0.3466,0.6274,0.7076,0.1083,0.7142,0.5075,-0.1626,0.6059,0.4802,-0.1038,0.5838,0.4633,0.1739,0.1904,0.5887,0.1008,0.1839,0.641,0.2111,0.2376,0.5682,0.1568,0.2287,0.5436,0.2916,0.2642,0.7057,0.3892,0.4656,0.6955,0.3697,0.3923,0.7121,0.3078,0.6532,0.5488,0.1013,0.6459,0.3899,0.2558,0.3389,0.278,0.2757,0.5448,0.2819,0.1493,0.6906,0.4714,-0.0622,0.5923,0.2873,0.2909,0.3818,0.2972,0.0708,0.2961,0.2244,0.026,0.2879,0.1582,0.1299,0.3848,0.1594,-0.3086,0.743,0.8782,-0.3879,0.7219,1.0187,-0.4518,0.517,0.755,-0.5192,0.4998,0.8778,-0.0306,0.7979,1.0318,-0.0953,0.7738,1.1635,-0.0913,0.821,0.786,-0.1484,0.8195,0.8947,-0.3068,0.6685,0.6574,-0.3835,0.663,0.7445,0.2992,0.2797,0.9219,0.2952,0.2405,1.0312,-0.1002,0.74,0.5572,-0.1903,0.7797,0.659,0.1343,0.7884,0.6772,0.0777,0.8329,0.7998,0.2799,0.2624,0.5736,0.267,0.2168,0.6949,0.2847,0.6806,0.5433,0.2698,0.7341,0.6729,-0.1355,0.5176,0.4705,-0.0834,0.5013,0.4825,0.3269,0.5005,0.3305,0.3932,0.5146,0.4947,-0.0032,0.6245,0.2991,0.0541,0.6687,0.3792,-0.1165,0.4858,0.3896,-0.096,0.4984,0.4771,0.1813,0.4858,0.1826,0.2968,0.4975,0.2581,-0.0764,0.6148,0.1769,-0.0319,0.6271,0.259,-0.1303,0.5888,0.1999,-0.0886,0.6045,0.2979,0.1073,0.4072,0.1174,0.1652,0.4104,0.1474,0.3661,0.365,0.1337,-0.2312,0.7769,0.919,-0.4152,0.6705,0.9464,0.2713,0.5498,1.1337,0.0056,0.7325,1.1651,-0.3229,0.6366,0.6548,0.1168,0.1176,0.9097,0.1736,0.1881,0.7049,0.1876,0.2051,0.6568,0.3012,0.2808,0.6159,0.1278,0.6522,0.3742,-0.0895,0.5712,0.3153,0.1645,0.3786,0.1943,0.2023,0.4412,0.2031,0.0744,0.6043,0.2256,0.087,0.6367,0.3314,-0.16,0.34,1.16,-0.038,0.44,0.1,-0.219,0.436,0.096,0.358,0.456,0.076,0.271,0.286,0.081,0.4735,0.286,0.063,0.271,0.397,0.081,0.4945,0.409,0.063,0.271,0.508,0.081,0.4945,0.532,0.063,0.271,0.619,0.081,0.4735,0.655,0.063,0.1767,0.7651,0.9169,0.1464,0.772,1.0419,-0.2326,0.5413,0.4911,-0.3318,0.5492,0.5683,0.2447,0.7397,0.7345,0.2058,0.7731,0.8606,0.3957,0.5198,0.58,0.4008,0.5379,0.741,0.3564,0.6099,0.5644,0.3532,0.6479,0.7143,0.331,0.4219,0.335,0.401,0.4202,0.5013,0.1562,0.5502,0.1945,0.2691,0.5753,0.2666,0.0453,0.2924,0.1492,0.0953,0.2948,0.2015,0.1053,0.4759,0.1139,0.155,0.4843,0.1475,-0.0173,0.6151,0.1536,0.0277,0.6303,0.2196,0.5385,0.3094,0.058,0.5315,0.286,0.0332,0.4559,0.286,0.0306,0.4575,0.3146,0.062,0.4575,0.2571,0.062,0.4591,0.286,0.0935,0.5645,0.2899,0.032,0.5603,0.286,0.0278,0.5645,0.282,0.032,0.5688,0.286,0.0363,0.4575,0.286,0.062,0.5645,0.286,0.032,0.5462,0.4358,0.0584,0.5395,0.413,0.0327,0.4767,0.409,0.0305,0.4768,0.4385,0.0621,0.5488,0.39,0.0576,0.4802,0.3802,0.0619,0.5555,0.413,0.0834,0.4803,0.409,0.0925,0.5734,0.4189,0.0322,0.5692,0.415,0.0277,0.5737,0.4111,0.0318,0.5778,0.415,0.0363,0.4785,0.409,0.062,0.5735,0.415,0.032,0.5326,0.5626,0.059,0.5266,0.54,0.0333,0.4763,0.532,0.0305,0.4745,0.5606,0.0623,0.5384,0.5173,0.0569,0.4825,0.5037,0.0617,0.5441,0.54,0.0819,0.4807,0.532,0.0934,0.5612,0.548,0.0323,0.5572,0.544,0.0277,0.5618,0.5401,0.0317,0.5658,0.544,0.0363,0.4785,0.532,0.062,0.5615,0.544,0.032,0.4977,0.6895,0.06,0.4924,0.667,0.0341,0.4547,0.655,0.0304,0.4499,0.6836,0.0627,0.5073,0.6447,0.056,0.4651,0.6265,0.0613,0.5128,0.667,0.0824,0.4603,0.655,0.0935,0.528,0.677,0.0325,0.5243,0.673,0.0278,0.529,0.6691,0.0315,0.5328,0.673,0.0363,0.4575,0.655,0.062,0.5285,0.673,0.032,0.5385,0.2634,0.058,0.5454,0.286,0.0825,0.0562,0.5827,1.7989,-0.0172,0.5624,1.7338,-0.1312,0.4438,1.7784,-0.072,0.465,1.871,-0.0541,0.5076,1.6553,-0.0396,0.431,1.5856,0.0166,0.3553,1.542,-0.0398,0.2364,1.585,0.1022,0.3005,1.5375,0.0527,0.1818,1.6065,0.1947,0.2773,1.5696,0.1421,0.1587,1.6688,0.2668,0.2999,1.6363,0.2018,0.1798,1.7615,0.3048,0.3541,1.7148,0.2176,0.2355,1.8563,0.29,0.431,1.7846,0.1852,0.312,1.929,0.1483,0.5642,1.8356,0.1447,0.6671,1.6475,0.065,0.6493,1.6255,0.01,0.5944,1.5867,-0.0026,0.519,1.5433,0.0223,0.4435,1.5057,0.0875,0.3903,1.4864,0.1695,0.3682,1.487,0.2483,0.3896,1.5109,0.2272,0.6491,1.6504,0.0858,0.6733,1.4834,0.0371,0.6203,1.4699,0.0358,0.482,1.4431,0.0904,0.4333,1.4374,0.1608,0.4153,1.4387,0.2321,0.431,1.4466,0.2819,0.4831,1.4601,0.302,0.552,1.4748,0.2822,0.622,1.4869,0.2282,0.6717,1.4928,0.1234,0.6592,1.3492,0.0865,0.6146,1.3214,0.0711,0.553,1.3121,0.0836,0.4916,1.3256,0.1174,0.4457,1.3556,0.1659,0.4311,1.3958,0.2149,0.446,1.4351,0.2518,0.4912,1.4628,0.2649,0.553,1.4702,0.2548,0.6147,1.4587,0.2195,0.658,1.4276,0.2342,0.6654,1.3889,0.2271,0.6079,1.2889,0.2202,0.548,1.275,0.2137,0.4891,1.2907,0.2093,0.4469,1.3328,0.2076,0.4285,1.3891,0.2099,0.4457,1.446,0.215,0.4894,1.4869,0.2218,0.548,1.5015,0.2284,0.6078,1.4888,0.233,0.6508,1.4462,0.3404,0.6398,1.3922,0.3152,0.483,1.2979,0.3053,0.4445,1.3367,0.3042,0.4837,1.4817,0.3136,0.536,1.4965,0.3248,0.5891,1.4843,0.3347,0.6271,1.4451,0.4478,0.5953,1.4035,0.4272,0.509,1.3058,0.4118,0.4663,1.3178,0.3981,0.4338,1.3507,0.3895,0.4334,1.4472,0.3973,0.4656,1.483,0.4108,0.509,1.4962,0.4262,0.5519,1.4846,0.4396,0.5827,1.4503,0.5428,0.5331,1.3697,0.5344,0.5062,1.3403,0.5214,0.47,1.3275,0.5068,0.4337,1.3381,0.4891,0.4066,1.4464,0.4974,0.4334,1.4765,0.5107,0.47,1.4868,0.5253,0.5065,1.4781,0.6332,0.4884,1.3859,0.6263,0.4657,1.3643,0.6157,0.435,1.3544,0.6039,0.4037,1.3619,0.5976,0.404,1.4642,0.6083,0.435,1.4728,0.6201,0.4659,1.4655,0.1169,0.6837,1.5143,0.1037,0.674,1.6157,0.0648,0.5858,1.3392,0.0153,0.5918,1.4311,0.0177,0.552,1.4554,0.244,0.6423,1.4527,0.2662,0.6603,1.4886,0.2073,0.6344,1.3112,0.121,0.6495,1.3198,0.2411,0.6458,1.4556,0.2338,0.6349,1.4669,0.2283,0.6653,1.4171,0.2053,0.6838,1.4131,0.1722,0.6757,1.3881,0.321,0.6151,1.3145,0.25,0.6383,1.2993,0.3356,0.5878,1.3012,0.3036,0.5667,1.497,0.241,0.5795,1.5095,0.4273,0.602,1.4272,0.3599,0.6457,1.426,0.5132,0.4965,1.3247,0.4529,0.5284,1.296,0.5159,0.5314,1.4687,0.4516,0.568,1.4766,0.5372,0.5325,1.4492,0.6302,0.503,1.4139,0.6314,0.4922,1.3891,0.6332,0.463,1.3725,0.593,0.4592,1.3744,0.6349,0.4253,1.3685,0.593,0.4265,1.3699,0.636,0.3908,1.3795,0.593,0.3964,1.3808,0.6361,0.3697,1.4011,0.593,0.3776,1.4014,0.6353,0.3704,1.4269,0.593,0.3779,1.4265,0.6305,0.463,1.4555,0.6298,0.492,1.4387,0.6592,0.5122,1.4159,0.6618,0.501,1.3948,0.6725,0.4275,1.3777,0.677,0.389,1.3871,0.6631,0.4689,1.4515,0.6597,0.5005,1.437,0.6685,0.5065,1.4164,0.6711,0.4965,1.4019,0.6772,0.4687,1.441,0.6705,0.497,1.4312,0.7351,0.4277,1.4793,0.6709,0.4291,1.4384,0.7355,0.4047,1.4699,0.6747,0.4067,1.4315,0.7274,0.3817,1.4746,0.6699,0.3843,1.4378,0.7156,0.3724,1.4907,0.6593,0.375,1.4535,0.7068,0.3817,1.5088,0.649,0.3841,1.4695,0.7065,0.4047,1.5181,0.6451,0.4067,1.4766,0.7785,0.405,1.5143,0.7725,0.3986,1.4968,0.7605,0.3833,1.4904,0.7458,0.3619,1.5163,0.7515,0.368,1.5337,0.7635,0.3833,1.5401,0.7745,0.3984,1.5321,0.8018,0.364,1.4824,0.8074,0.36,1.4943,0.7319,0.4864,1.3983,0.6538,0.4593,1.3942,0.7366,0.4639,1.3895,0.6613,0.4378,1.3869,0.7817,0.4519,1.3884,0.7874,0.4445,1.4054,0.7969,0.452,1.4206,0.8105,0.4274,1.372,0.8161,0.4233,1.3841,0.8269,0.4275,1.3916,0.6989,0.5397,1.363,0.6946,0.5316,1.343,0.6414,0.4941,1.3803,0.7013,0.5109,1.3309,0.7148,0.4901,1.3338,0.667,0.4503,1.3516,0.727,0.4821,1.3502,0.6785,0.4428,1.368,0.7112,0.5315,1.3793,0.653,0.4863,1.3966,0.7648,0.5547,1.3255,0.7535,0.5469,1.3115,0.7468,0.5278,1.3074,0.7482,0.5088,1.3151,0.7573,0.5015,1.3306,0.7684,0.509,1.3444,0.7736,0.5467,1.3409,0.8008,0.5085,1.2952,0.7804,0.4947,1.2884,0.7778,0.4849,1.2978,0.7832,0.4809,1.3097,0.7939,0.4848,1.3174,0.8064,0.5045,1.3071,0.6062,0.3345,1.4342,0.5874,0.3822,1.4169,0.6006,0.3388,1.4552,0.5797,0.3862,1.4399,0.6099,0.3485,1.4728,0.5895,0.3958,1.4605,0.6295,0.3581,1.4763,0.6671,0.3187,1.4706,0.668,0.3139,1.4524,0.659,0.3021,1.4413,0.6451,0.2902,1.4447,0.6338,0.2901,1.4783,0.6432,0.3021,1.4887,0.6569,0.314,1.4859,0.6827,0.309,1.4665,0.6819,0.3044,1.4532,0.6787,0.2937,1.4475,0.6752,0.283,1.4528,0.6741,0.2829,1.4796,0.6772,0.2937,1.4853,-0.1443,0.3871,1.6853,-0.114,0.312,1.6122,0.2332,0.5066,1.8279,0.017,0.4446,1.9366,0.3035,0.4439,1.5493,0.3176,0.519,1.5928,0.2903,0.5937,1.6297,0.1572,0.6916,1.4918,0.341,0.6268,1.3392,0.3264,0.536,1.2863,0.299,0.4451,1.4428,0.4481,0.5836,1.3554,0.4406,0.5521,1.3196,0.5438,0.5428,1.4099,0.4947,0.407,1.3665,0.4885,0.3979,1.4061,0.6346,0.4972,1.4154,0.5941,0.3806,1.383,0.5897,0.3737,1.4126,0.5908,0.3817,1.442,0.6299,0.4895,1.4451,0.0531,0.6466,1.4992,0.0261,0.64,1.588,0.2997,0.5834,1.5038,0.3191,0.5659,1.5931,0.1971,0.5806,1.2826,0.0956,0.5879,1.2957,0.3135,0.5661,1.2861,0.2425,0.5793,1.2694,0.5294,0.5519,1.3866,0.4705,0.5985,1.3765,0.593,0.4938,1.414,0.6337,0.3911,1.4484,0.593,0.3967,1.4469,0.6319,0.4253,1.4596,0.593,0.4267,1.457,0.593,0.4595,1.4539,0.593,0.4846,1.4378,0.6668,0.4692,1.3806,0.6789,0.3674,1.406,0.6779,0.3663,1.428,0.6738,0.39,1.4459,0.6867,0.4324,1.3897,0.6945,0.3994,1.3966,0.6992,0.3785,1.4093,0.7265,0.4371,1.4973,0.6607,0.4388,1.4544,0.7147,0.4276,1.5133,0.6501,0.4292,1.4701,0.7495,0.3682,1.4985,0.7911,0.36,1.4745,0.7815,0.3501,1.4757,0.7785,0.3402,1.485,0.7948,0.3403,1.5045,0.8044,0.3501,1.5035,0.7313,0.4956,1.4181,0.6499,0.4685,1.4132,0.7428,0.4414,1.3974,0.6681,0.4161,1.3947,0.7468,0.4318,1.4167,0.67,0.4075,1.4141,0.7462,0.4412,1.4366,0.7413,0.4639,1.4451,0.7351,0.4868,1.4378,0.652,0.4593,1.4324,0.8006,0.4965,1.3992,0.7911,0.4888,1.3842,0.7832,0.4705,1.3795,0.8047,0.4705,1.425,0.8061,0.4888,1.416,0.8231,0.4471,1.3618,0.8136,0.4373,1.363,0.8366,0.4373,1.3907,0.8393,0.4471,1.3813,0.7247,0.5109,1.3821,0.6685,0.4683,1.3998,0.7753,0.5278,1.3489,0.7901,0.5046,1.2873,0.8035,0.4947,1.3164,0.6476,0.3623,1.4643,0.6535,0.3582,1.4434,0.6398,0.4052,1.431,0.6322,0.4091,1.4536,0.6439,0.3485,1.426,0.6303,0.3958,1.4106,0.6349,0.2855,1.4599,0.6733,0.2785,1.4661,0.232,0.6492,1.3326,0.2996,0.432,1.3898,0.3905,0.4239,1.3985,0.142,0.6758,1.3885,0.1219,0.6965,1.4678,0.428,0.5785,1.3304,0.3603,0.6136,1.3098,0.5262,0.5516,1.4308,0.4663,0.5998,1.4336,0.593,0.4848,1.3901,0.6684,0.4277,1.4547,0.6779,0.469,1.3918,0.6987,0.38,1.4245,0.6938,0.3992,1.4372,0.6858,0.4324,1.4435,0.7842,0.3363,1.4969,0.6661,0.4164,1.4329,0.6587,0.4378,1.4406,0.8339,0.4514,1.3693,0.7311,0.4905,1.3699,0.6791,0.4502,1.388,0.6245,0.3387,1.4221,0.6084,0.3862,1.4046,0.6116,0.4054,1.4661,0.6808,0.3045,1.4798,0.1096,0.3873,1.9544,0.2599,0.5866,1.4807,0.2335,0.5806,1.4951,0.3237,0.643,1.3634,0.2543,0.6738,1.3563,0.3138,0.6158,1.4693,0.2489,0.6393,1.4805,0.641,0.4862,1.3604,0.6515,0.4683,1.3484,0.035,0.312,1.77,0.612,0.435,1.414,0.593,0.435,1.414,0.684,0.4417,1.4167,0.66,0.4067,1.4539,0.793,0.3501,1.4897,0.66,0.4378,1.4136,0.825,0.4373,1.3767,0.66,0.4683,1.3741,0.792,0.4947,1.3024,0.61,0.3958,1.4354,0.678,0.2937,1.4663,0.4019,0.5373,1.4962,0.3356,0.5619,1.5089,0.8132,0.3405,1.4744,0.8017,0.3378,1.4726,0.7836,0.3604,1.4765,0.7941,0.3679,1.4882,0.7736,0.346,1.4803,0.8008,0.3295,1.4916,0.7742,0.339,1.496,0.8123,0.3322,1.4935,0.7844,0.346,1.5079,0.8186,0.3378,1.4849,0.7944,0.3605,1.5039,0.7915,0.314,1.4717,0.7915,0.3122,1.4792,0.7969,0.3085,1.4818,0.8025,0.3067,1.4766,0.8025,0.3086,1.4691,0.7971,0.3122,1.4666,0.7866,0.3026,1.4747,0.7874,0.3019,1.4764,0.7888,0.3005,1.4763,0.7894,0.2998,1.4745,0.7886,0.3005,1.4729,0.7872,0.3019,1.4729,0.784,0.3532,1.4921,0.788,0.3012,1.4746,0.8156,0.4476,1.3636,0.826,0.4551,1.3752,0.8274,0.4195,1.3683,0.8056,0.4332,1.3673,0.8328,0.4168,1.3786,0.8059,0.4258,1.3831,0.8443,0.4195,1.3805,0.8164,0.4333,1.3946,0.8505,0.425,1.3719,0.8263,0.4476,1.3908,0.8235,0.4013,1.3587,0.8235,0.3994,1.3663,0.8289,0.3958,1.3687,0.8344,0.394,1.3636,0.8345,0.3958,1.3561,0.8291,0.3995,1.3536,0.8186,0.3898,1.3617,0.8194,0.3891,1.3634,0.8208,0.3877,1.3633,0.8214,0.387,1.3616,0.8206,0.3877,1.3599,0.8192,0.3891,1.3599,0.816,0.4405,1.3791,0.82,0.3884,1.3616,0.8122,0.485,1.2873,0.8007,0.4823,1.2854,0.7826,0.5051,1.2891,0.793,0.5123,1.301,0.7944,0.4768,1.294,0.7726,0.4906,1.2931,0.7997,0.4741,1.3045,0.7732,0.4835,1.3088,0.8114,0.4768,1.3064,0.7834,0.4906,1.3205,0.8174,0.4823,1.2976,0.7933,0.505,1.3166,0.7905,0.4586,1.2845,0.7904,0.4568,1.2921,0.7959,0.4531,1.2944,0.8014,0.4513,1.2893,0.8016,0.4531,1.2818,0.7961,0.4568,1.2794,0.7856,0.4472,1.2875,0.7864,0.4465,1.2892,0.7878,0.4451,1.289,0.7884,0.4444,1.2873,0.7876,0.4451,1.2856,0.7862,0.4465,1.2857,0.783,0.4978,1.3049,0.787,0.4458,1.2874,0.6951,0.2924,1.4553,0.6869,0.2868,1.4471,0.6698,0.3028,1.4481,0.68,0.3098,1.462,0.6829,0.2758,1.4498,0.6607,0.2886,1.4514,0.6621,0.2818,1.4686,0.6951,0.2757,1.4688,0.6722,0.2887,1.4825,0.6992,0.2868,1.4662,0.6811,0.3027,1.479,0.7021,0.2867,1.4449,0.6953,0.2831,1.4437,0.6951,0.2761,1.4441,0.7019,0.2727,1.4458,0.7088,0.2761,1.4471,0.7089,0.2831,1.4467,0.696,0.2818,1.4354,0.6945,0.2808,1.4363,0.6945,0.2788,1.4363,0.696,0.2778,1.4354,0.6975,0.2788,1.4345,0.6975,0.2808,1.4345,0.671,0.2957,1.4654,0.696,0.2798,1.4354,0.1928,0.6831,1.5206,0.1897,0.6734,1.6275,0.1967,0.675,1.423,0.198,0.6984,1.4817,0.4316,0.6023,1.3757,0.3635,0.6435,1.3634,0.7956,0.3323,1.4813,0.8453,0.4278,1.3614,0.8337,0.425,1.3596,0.687,0.2702,1.4606,-0.4106,0.4638,0.9096,-0.469,0.4038,1.08,-0.2235,0.4492,1.1728,-0.174,0.5037,0.984,-0.5105,0.2779,1.2269,-0.5172,0.0795,1.3054,-0.2561,0.1108,1.4163,-0.4945,-0.135,1.3122,-0.2309,-0.1094,1.418,-0.2487,-0.469,0.7748,-0.2126,-0.3275,0.6373,-0.2236,0.0805,0.5405,-0.009,0.1095,0.5816,-0.2728,0.2765,0.6083,-0.0536,0.3112,0.6528,-0.6489,0.374,0.7937,-0.7176,0.3399,0.9384,-0.7658,0.2161,1.0568,-0.7701,-0.1557,1.1279,-0.7282,-0.3318,1.0726,-0.6635,-0.4501,0.9617,-0.5909,-0.4951,0.8224,-0.5229,-0.4558,0.6783,-0.4753,-0.332,0.5611,-0.4579,-0.1552,0.4963,-0.4681,0.0389,0.4843,-0.5124,0.2122,0.5449,-0.9428,0.2778,0.7913,-0.9912,0.1707,0.8888,-1.02,-0.1573,0.9367,-0.9985,-0.3149,0.8856,-0.9526,-0.4185,0.7853,-0.8957,-0.4568,0.6643,-0.8371,-0.4219,0.5427,-0.7902,-0.3112,0.4484,-0.7623,-0.1574,0.3956,-0.7604,0.013,0.3982,-0.7814,0.171,0.4483,-1.1313,0.3002,0.5607,-1.1782,0.2612,0.6711,-1.2229,0.1652,0.7563,-1.2585,0.0287,0.8046,-1.274,-0.1255,0.7939,-1.272,-0.2667,0.7415,-1.1616,-0.3645,0.4188,-1.1169,-0.2641,0.3347,-1.0651,0.0281,0.2959,-1.0682,0.1683,0.3509,-1.0928,0.2623,0.4467,-1.3908,0.3102,0.4686,-1.4966,0.069,0.6995,-1.5214,-0.0693,0.687,-1.5342,-0.1945,0.6364,-1.5306,-0.2845,0.5485,-1.3769,0.0689,0.2155,-1.3647,0.1952,0.269,-1.3705,0.2789,0.3607,-1.716,0.2382,0.585,-1.7485,0.1279,0.6271,-1.8024,-0.1072,0.5767,-1.8119,-0.1801,0.4946,-1.8091,-0.211,0.3975,-1.7917,-0.1836,0.3006,-1.7316,0.0045,0.1845,-1.7016,0.1265,0.1915,-1.6786,0.2365,0.2359,-1.6684,0.3113,0.3157,-1.9769,0.3617,0.4791,-1.9987,0.2954,0.5484,-2.0287,0.2001,0.5846,-2.0609,0.0947,0.5886,-2.0887,0.0002,0.5467,-2.1066,-0.0639,0.4753,-2.1114,-0.0861,0.3883,-2.1039,-0.0683,0.2998,-2.0514,0.0958,0.195,-2.0193,0.2007,0.1937,-1.9919,0.2939,0.2352,-1.9735,0.3595,0.3048,-2.269,0.4294,0.4631,-2.2892,0.3719,0.5212,-2.3182,0.2933,0.5561,-2.3519,0.2049,0.5566,-2.416,0.0496,0.3933,-2.4106,0.0696,0.3193,-2.3912,0.125,0.2597,-2.3618,0.2048,0.2261,-2.2971,0.3717,0.2582,-2.2735,0.4293,0.3148,-2.6931,0.2715,0.2971,-2.6678,0.3398,0.2679,-2.9013,0.6435,0.4376,-3.0034,0.3665,0.3998,-2.9975,0.4066,0.3539,-2.9156,0.6283,0.3851,-3.2138,0.7087,0.5048,-3.2757,0.4706,0.4756,-3.2778,0.5055,0.4392,-3.2281,0.6969,0.4627,-3.488,0.7237,0.5942,-3.4612,0.5972,0.6694,-3.4678,0.556,0.6549,-3.5012,0.7123,0.5614,-3.716,0.6691,0.702,-3.6654,0.5776,0.7464,-3.6652,0.5479,0.732,-3.7155,0.5467,0.6417,-3.7278,0.5775,0.6353,-3.7286,0.6621,0.6759,-3.8349,0.5053,0.8401,-3.8325,0.4875,0.8276,-3.8372,0.4755,0.8105,-3.8476,0.4712,0.7925,-3.8615,0.4754,0.7772,-3.8762,0.4882,0.7684,-3.8893,0.5052,0.7655,-3.9725,0.3848,0.9071,-3.9802,0.3828,0.8959,-3.9902,0.3852,0.887,-4.0957,0.2992,1.0048,-4.0899,0.2983,1.0099,-4.0836,0.2958,1.0129,-4.0801,0.2805,0.9911,-4.0861,0.2815,0.9858,-4.0924,0.2842,0.9832,-4.0978,0.2879,0.9833,-4.1001,0.2984,0.9983,-4.1483,0.1781,1.043,-4.1474,0.178,1.0439,-4.1464,0.1777,1.0445,-4.1457,0.1759,1.041,-4.1466,0.176,1.0401,-4.1476,0.1763,1.0395,-4.1485,0.1768,1.0394,-4.149,0.178,1.0419,-0.6437,0.3759,0.8884,-0.4828,0.4361,0.9755,-0.7016,0.2937,1.0266,-0.5355,0.3411,1.1338,-0.7332,0.1385,1.1231,-0.5633,0.1777,1.2486,-0.7825,0.0374,1.1205,-0.7045,-0.2447,1.135,-0.5214,-0.2409,1.2613,-0.9682,-0.2405,0.9475,-0.8008,-0.2541,1.0867,-0.9303,-0.376,0.8689,-0.7467,-0.4032,0.9967,-0.8141,-0.4515,0.627,-0.607,-0.4832,0.7237,-1.2313,-0.206,0.7965,-1.0588,-0.2373,0.8989,-1.1783,-0.3943,0.6125,-0.9768,-0.4426,0.7043,-1.208,-0.3924,0.5315,-1.4401,0.1292,0.7004,-1.2837,0.1123,0.7791,-1.5086,-0.309,0.4395,-1.4418,-0.3137,0.4009,-1.2378,-0.3825,0.4566,-1.3346,0.2984,0.4287,-1.1532,0.3013,0.4866,-1.6713,0.3411,0.4124,-1.6334,0.3281,0.472,-1.449,0.3192,0.5154,-1.6584,0.2748,0.5618,-1.484,0.2558,0.612,-1.4607,0.1945,0.6567,-1.763,-0.1648,0.5482,-1.583,-0.2382,0.5918,-1.7635,-0.2184,0.4549,-1.5713,-0.2927,0.4879,-1.9216,0.3731,0.4408,-1.7248,0.3501,0.4594,-1.6887,0.3137,0.5086,-1.9391,0.3249,0.5227,-1.7468,0.2982,0.5505,-2.0509,-0.0556,0.5184,-1.8613,-0.143,0.5432,-2.058,-0.1032,0.3437,-1.8563,-0.195,0.3445,-1.9183,0.372,0.3499,-1.7154,0.3497,0.3588,-2.2634,0.4499,0.3887,-2.2151,0.4347,0.4286,-2.015,0.403,0.4372,-1.9667,0.3884,0.3917,-2.2543,0.3215,0.5487,-2.0589,0.2711,0.5782,-2.2866,0.2321,0.5677,-2.0931,0.1643,0.5987,-2.3198,0.1424,0.5506,-2.1266,0.0582,0.5788,-2.3832,0.1253,0.5249,-2.363,0.0305,0.4318,-2.1645,-0.0677,0.4346,-2.5275,0.4933,0.4956,-2.3214,0.4363,0.5041,-2.5872,0.4821,0.5184,-2.8515,0.6249,0.4031,-2.6268,0.5719,0.3726,-2.573,0.5424,0.402,-3.1555,0.698,0.5171,-2.947,0.6595,0.4765,-3.1506,0.6733,0.561,-2.9464,0.6302,0.5292,-3.2022,0.6624,0.5847,-2.903,0.5884,0.5372,-3.1675,0.6976,0.4702,-2.9559,0.6665,0.4186,-3.4351,0.7217,0.5976,-3.2506,0.7268,0.5436,-3.4753,0.7124,0.6273,-3.2041,0.6982,0.5486,-3.4481,0.5073,0.6015,-3.2977,0.4613,0.5551,-3.4919,0.5184,0.5957,-3.2663,0.4586,0.5193,-3.7003,0.662,0.7263,-3.6543,0.6646,0.7229,-3.5041,0.7064,0.6668,-3.6313,0.5985,0.7415,-3.4891,0.6158,0.6962,-3.6597,0.5167,0.6552,-3.5306,0.5088,0.5916,-3.6997,0.5264,0.6599,-3.5047,0.5276,0.5627,-3.6853,0.6805,0.6696,-3.5346,0.7222,0.5947,-3.8018,0.5047,0.8223,-3.68,0.5417,0.7698,-3.8038,0.4859,0.8049,-3.688,0.5161,0.7426,-3.8126,0.4757,0.7841,-3.6986,0.4982,0.7144,-3.6715,0.5262,0.71,-3.8727,0.5702,0.7695,-3.7694,0.6486,0.6795,-3.8944,0.554,0.8016,-3.8639,0.5804,0.7903,-3.7555,0.6607,0.7092,-3.9819,0.4531,0.9098,-3.9041,0.5544,0.8544,-3.9958,0.425,0.9272,-3.8704,0.5539,0.8343,-3.993,0.4531,0.8964,-3.917,0.5464,0.8294,-4.0059,0.4273,0.9182,-3.8844,0.5587,0.8194,-4.0919,0.3214,0.9781,-4.0423,0.4099,0.9137,-4.0135,0.4252,0.9069,-0.6708,0.3176,1.0454,-0.7267,0.2492,1.0518,-0.7112,0.3186,0.9689,-0.6801,0.152,1.1633,-0.5564,0.1049,1.2636,-0.7452,0.0812,1.1295,-0.7525,0.1692,1.0866,-0.6917,-0.2391,1.156,-0.5274,-0.3166,1.1995,-0.746,-0.3075,1.0704,-0.5452,0.3891,0.744,-0.4565,0.4311,0.854,-0.6297,0.3659,0.7651,-0.6054,0.3356,0.6819,-0.8734,0.262,0.9073,-0.7783,0.2293,1.0247,-0.7136,0.3321,0.9507,-0.95,0.1979,0.8924,-0.9341,0.2616,0.8219,-0.9008,-0.0416,1.0507,-0.9399,-0.1016,0.9993,-0.9538,-0.0021,0.9914,-0.9172,-0.3846,0.8843,-0.9292,-0.4106,0.8116,-0.9759,-0.3356,0.8757,-0.8634,-0.4633,0.7628,-0.6753,-0.4783,0.8041,-0.9489,-0.444,0.6629,-0.7329,-0.4715,0.6573,-0.7674,-0.4361,0.5982,-0.8108,-0.4531,0.6585,-0.7398,0.3291,0.6555,-0.8104,0.3216,0.6737,-0.7865,0.2957,0.5989,-1.0996,0.3002,0.6366,-1.0197,0.2775,0.7263,-0.9594,0.3095,0.6457,-1.159,-0.0698,0.8786,-1.2048,-0.1267,0.8319,-1.2105,-0.0193,0.8316,-1.1611,-0.337,0.7639,-0.9894,-0.3951,0.7892,-0.9863,-0.3131,0.8916,-1.2398,-0.3417,0.6756,-1.3903,0.2417,0.6477,-1.2863,0.1715,0.7305,-1.2191,0.2582,0.6593,-1.479,0.2013,0.6421,-1.4382,-0.3317,0.5106,-1.3135,-0.3607,0.5099,-1.4682,-0.3168,0.4678,-1.4301,-0.3197,0.4049,-1.2817,-0.3347,0.4006,-1.4758,-0.285,0.3555,-1.2415,0.2971,0.463,-1.1242,0.2928,0.5433,-1.3208,0.3007,0.4697,-1.6457,0.0443,0.6707,-1.7035,0.0193,0.6395,-1.7006,0.0892,0.6412,-1.6885,-0.0908,0.63,-1.5761,-0.1786,0.6277,-1.5348,-0.0732,0.6786,-1.7512,-0.1127,0.5906,-1.7514,-0.0318,0.6187,-1.7645,-0.1745,0.5525,-1.6177,-0.236,0.5464,-1.5846,-0.195,0.607,-1.6493,-0.2518,0.3602,-1.686,-0.2187,0.325,-1.7109,-0.2311,0.3782,-1.5959,0.3339,0.3819,-1.4758,0.3165,0.4428,-1.6636,0.3353,0.402,-1.6708,0.3218,0.3499,-1.9104,0.3271,0.5297,-1.768,0.2513,0.5747,-1.709,0.3135,0.5082,-2.0236,0.3065,0.5377,-2.0249,0.3568,0.4873,-1.9253,0.2439,0.59,-1.7835,0.1676,0.6086,-1.7298,0.2247,0.5887,-1.9849,0.1411,0.605,-1.8508,0.0542,0.6124,-1.7943,0.135,0.6175,-2.0815,0.1308,0.5819,-2.0805,0.1971,0.5803,-2.0279,-0.08,0.515,-2.1232,-0.0576,0.4717,-2.1314,-0.0076,0.519,-2.0282,-0.1239,0.3462,-1.8916,-0.1523,0.3197,-2.0766,-0.0825,0.3232,-2.2083,0.4367,0.4275,-2.309,0.4415,0.4469,-2.322,0.4575,0.4043,-2.1504,0.3838,0.4993,-2.2464,0.3798,0.5063,-2.2518,0.4151,0.4729,-2.2148,0.1972,0.5864,-2.1057,0.1155,0.582,-2.0552,0.1849,0.5828,-2.3402,0.0128,0.4334,-2.1872,-0.0508,0.3914,-2.4263,0.0567,0.3988,-2.435,0.5079,0.4276,-2.488,0.506,0.4437,-2.4985,0.5167,0.4144,-2.4193,0.458,0.5005,-2.2761,0.3697,0.5189,-2.2262,0.4056,0.4688,-2.4701,0.4012,0.5436,-2.5675,0.4106,0.5428,-2.5708,0.4521,0.5271,-2.5439,0.1624,0.5008,-2.4186,0.0821,0.4737,-2.3745,0.1065,0.5117,-2.6132,0.1902,0.4807,-2.6146,0.2238,0.5071,-2.742,0.5997,0.4562,-2.8117,0.6031,0.4774,-2.8269,0.6146,0.4493,-2.7374,0.5697,0.5055,-2.5716,0.4865,0.508,-2.5243,0.5104,0.4641,-2.8558,0.5811,0.5234,-2.8695,0.6122,0.4964,-2.9513,0.3174,0.4115,-3.001,0.3668,0.3993,-3.0124,0.3616,0.4413,-3.1091,0.6988,0.5128,-3.1813,0.6919,0.5417,-3.1997,0.7033,0.5146,-3.0674,0.6585,0.5468,-2.9361,0.604,0.5321,-3.1378,0.6556,0.5644,-3.2153,0.4254,0.4764,-3.0616,0.3884,0.4206,-3.3106,0.4846,0.4895,-3.4203,0.7312,0.5985,-3.2725,0.6999,0.5703,-3.2515,0.7091,0.522,-3.3786,0.7031,0.6278,-3.2578,0.6697,0.5954,-3.4453,0.6849,0.6454,-3.3704,0.5499,0.6544,-3.2781,0.5177,0.6053,-3.4243,0.5507,0.6446,-3.4063,0.7194,0.5409,-3.2924,0.7085,0.5177,-3.2809,0.6994,0.4851,-3.4462,0.7166,0.5675,-3.463,0.7118,0.5536,-0.253,0.3107,1.327,-0.4455,-0.3266,1.2435,-0.187,-0.3139,1.3503,-0.3805,-0.4682,1.1177,-0.1272,-0.453,1.203,-0.3104,-0.5107,0.9481,-0.0668,-0.496,1.0157,-0.0164,-0.4496,0.8271,0.0112,-0.3066,0.6773,-0.3398,0.4049,0.7434,-0.113,0.4426,0.8017,-0.8842,0.3179,0.6697,-1.0203,0.0152,0.9439,-0.8275,0.2739,0.549,-1.2482,-0.3641,0.6465,-1.0813,-0.1269,0.2869,-1.4229,0.2808,0.5744,-1.4766,-0.2778,0.3358,-1.4042,-0.0699,0.2126,-1.7789,0.0048,0.6211,-2.0816,-0.0005,0.2304,-2.4069,0.0676,0.4677,-2.3281,0.2931,0.2256,-2.5723,0.5299,0.4663,-2.6123,0.4141,0.5477,-2.6423,0.3399,0.5503,-2.6954,0.2261,0.4765,-2.7079,0.2093,0.4141,-2.7064,0.227,0.3508,-2.6377,0.4142,0.2651,-2.5843,0.5287,0.3391,-2.8977,0.6269,0.4913,-2.9187,0.53,0.5632,-2.94,0.4657,0.5682,-2.9813,0.4661,0.3291,-2.9365,0.5882,0.3446,-3.2078,0.6117,0.6058,-3.2193,0.556,0.6101,-3.2351,0.5054,0.5941,-3.2723,0.5562,0.4178,-3.2608,0.6121,0.4136,-3.2448,0.6612,0.4314,-3.4653,0.6842,0.6542,-3.4602,0.643,0.6696,-3.4788,0.5279,0.6285,-3.5199,0.597,0.5204,-3.5187,0.6428,0.5208,-3.6845,0.6412,0.7442,-3.6718,0.6108,0.7516,-3.6841,0.5192,0.6841,-3.8558,0.5419,0.8437,-3.843,0.5247,0.8461,-3.8971,0.5247,0.772,-3.9853,0.4187,0.932,-3.9762,0.4099,0.9323,-3.9704,0.4001,0.9273,-3.9694,0.3913,0.9182,-4.0008,0.3913,0.882,-4.0101,0.4,0.8814,-4.0157,0.4099,0.8866,-4.0782,0.2921,1.0127,-4.0748,0.2879,1.0096,-4.0736,0.2841,1.0044,-4.0759,0.2816,0.9977,-4.1012,0.2921,0.9865,-4.145,0.1768,1.0441,-4.1447,0.1763,1.0433,-4.1491,0.1772,1.0399,-0.5802,-0.4815,0.9168,-0.3922,-0.5088,1.0142,-0.5732,0.3722,0.74,-0.415,0.4432,0.8047,-0.8758,0.3138,0.7541,-0.7239,0.3673,0.8466,-0.9311,0.2384,0.8693,-0.7828,0.2802,0.9777,-1.2277,-0.0521,0.8285,-1.0707,-0.0672,0.9389,-1.1317,-0.3947,0.4954,-0.9192,-0.4524,0.5776,-1.4018,0.2388,0.6354,-1.2416,0.237,0.7103,-1.6201,0.3269,0.3717,-1.4234,0.3216,0.4031,-2.0287,0.0279,0.5782,-1.8405,-0.0412,0.6047,-2.8427,0.6244,0.4602,-2.6208,0.5687,0.4416,-2.8447,0.5956,0.5137,-2.6268,0.5368,0.5048,-2.9268,0.3605,0.5259,-2.7349,0.2625,0.5124,-2.9841,0.3689,0.5063,-3.2279,0.4411,0.485,-3.0525,0.3567,0.4363,-3.6448,0.5167,0.6837,-3.5143,0.5034,0.6288,-3.8502,0.5803,0.8102,-3.739,0.663,0.7387,-3.947,0.4233,0.9203,-3.8524,0.4967,0.869,-3.9426,0.4102,0.9116,-3.8409,0.4719,0.8608,-3.9998,0.4471,0.8817,-3.9302,0.54,0.8063,-0.6074,0.3914,0.9112,-0.519,0.3961,1.0349,-0.4428,0.4427,0.9162,-0.5193,0.3861,1.0589,-0.5435,-0.1322,1.2798,-0.7916,-0.1828,1.1034,-0.6376,-0.4022,1.0645,-0.4597,-0.4397,1.0994,-0.4738,-0.3448,1.2059,-0.7108,-0.4245,0.9666,-0.7603,-0.3585,1.0166,-0.3788,0.4014,0.7507,-0.8603,0.326,0.7535,-0.7978,0.3194,0.8572,-0.7297,0.3539,0.7573,-0.9087,0.2932,0.7774,-0.8808,0.312,0.6978,-0.9146,0.0942,1.0112,-0.976,0.0315,0.9685,-0.9772,0.1081,0.9318,-0.659,0.3611,0.7586,-0.5871,0.3319,0.6669,-1.1579,0.2711,0.6493,-1.1396,0.2914,0.5832,-1.0492,-0.1574,0.92,-1.0207,-0.004,0.9407,-1.1423,-0.2145,0.8552,-1.1976,-0.2517,0.7907,-1.2178,-0.1559,0.8162,-1.0108,0.2943,0.5371,-0.8384,0.2776,0.5593,-1.0896,0.2706,0.477,-1.3541,0.2962,0.5574,-1.2646,0.2695,0.631,-1.2176,0.2915,0.565,-1.4648,0.2639,0.5803,-1.4064,-0.2874,0.6486,-1.4566,-0.284,0.5949,-1.4752,-0.2364,0.6334,-1.4922,-0.3023,0.5136,-1.2874,-0.3658,0.4956,-1.5106,-0.2978,0.4118,-1.3211,0.2858,0.4153,-1.4989,0.0582,0.6957,-1.8469,-0.151,0.5049,-1.8612,-0.11,0.5388,-1.5158,-0.2683,0.3378,-1.5126,-0.2987,0.4205,-1.875,-0.1775,0.3832,-2.095,-0.0881,0.3663,-1.8741,0.3795,0.362,-1.7194,0.3221,0.3276,-1.9575,0.3667,0.3342,-2.0592,0.3842,0.4613,-2.019,0.3946,0.4011,-2.0126,0.3163,0.5285,-1.965,0.3541,0.4838,-2.438,0.0775,0.4535,-2.2806,0.3509,0.5274,-2.5809,0.1451,0.4484,-2.4282,0.0615,0.4093,-2.3849,0.0577,0.4664,-2.4493,0.5039,0.3571,-2.2879,0.4504,0.3726,-2.2599,0.4279,0.3241,-2.5472,0.5296,0.3833,-2.5697,0.5271,0.3526,-2.5778,0.5408,0.417,-2.7998,0.5329,0.5555,-2.8665,0.5289,0.5526,-2.87,0.5623,0.5407,-2.9258,0.3512,0.5341,-2.8084,0.2936,0.4967,-2.7696,0.3127,0.5252,-2.9789,0.3785,0.5158,-2.9801,0.4048,0.5379,-2.8201,0.2824,0.3657,-2.794,0.2543,0.4206,-3.1507,0.6766,0.5472,-3.1782,0.448,0.5694,-3.0185,0.4184,0.5461,-3.2501,0.4964,0.5838,-3.0224,0.3649,0.449,-3.5332,0.7225,0.6177,-3.3761,0.6628,0.6518,-3.2709,0.6266,0.618,-3.249,0.6585,0.5988,-3.412,0.6187,0.6761,-3.2629,0.6211,0.6189,-3.4932,0.6099,0.6772,-3.5025,0.6457,0.6792,-3.2471,0.5585,0.615,-3.4269,0.5832,0.6573,-3.393,0.4831,0.5872,-3.2748,0.4767,0.5657,-3.4351,0.5059,0.5822,-3.4354,0.515,0.6087,-3.465,0.5017,0.5625,-3.3267,0.4776,0.5305,-3.531,0.5307,0.5976,-0.5767,0.3308,0.6548,-2.6717,0.2738,0.5239,-2.6082,0.4805,0.2916,-2.9635,0.4082,0.547,-2.9991,0.3514,0.4545,-2.9599,0.53,0.3251,-3.252,0.4706,0.5615,-3.5144,0.5565,0.5365,-3.5124,0.6847,0.5344,-3.7351,0.6107,0.6388,-3.7355,0.6411,0.6532,-3.8992,0.5422,0.7846,-4.0166,0.4187,0.8957,-4.1023,0.2959,0.9916,-4.1455,0.1772,1.0446,-0.6496,-0.3972,1.0478,-0.4628,-0.4108,1.1629,-0.9823,-0.0691,0.9766,-0.8266,-0.0611,1.1134,-0.815,0.3115,0.6274,-0.6526,0.3558,0.7028,-1.1147,0.2897,0.6362,-0.954,0.3171,0.7157,-1.2035,0.0995,0.8081,-1.0497,0.1015,0.906,-1.4704,-0.0082,0.7169,-1.3112,-0.0403,0.796,-1.4888,-0.2574,0.6123,-1.3096,-0.3148,0.6839,-1.4722,-0.3164,0.5106,-1.2811,-0.3861,0.576,-2.5782,0.3557,0.5565,-2.3826,0.2704,0.574,-2.6605,0.186,0.3771,-2.469,0.0694,0.3578,-2.5248,0.5253,0.3661,-2.3147,0.47,0.3517,-2.8572,0.5437,0.5525,-2.6478,0.4728,0.5466,-3.1648,0.5695,0.607,-2.9721,0.5121,0.5939,-3.181,0.512,0.6001,-2.9966,0.4424,0.583,-3.4177,0.6624,0.6558,-3.2426,0.6498,0.6193,-3.4237,0.5657,0.6574,-3.2623,0.527,0.6305,-3.4615,0.5071,0.5648,-3.3123,0.4556,0.5084,-3.634,0.5326,0.7107,-3.5005,0.5263,0.6632,-3.8341,0.57,0.8257,-3.719,0.6504,0.7659,-3.9688,0.447,0.9191,-3.8834,0.5359,0.8642,-4.0518,0.3025,0.9963,-3.9766,0.3735,0.944,-0.5779,0.2758,1.1577,-0.8035,0.0447,1.1018,-0.7641,0.1625,1.0788,-0.7853,-0.1094,1.1149,-0.7694,0.0375,1.1306,-0.6857,-0.4524,0.9193,-0.9995,-0.4212,0.7173,-0.6083,-0.483,0.7795,-1.1062,0.2339,0.7679,-1.0172,0.179,0.8615,-0.9514,0.2749,0.7884,-1.177,0.1816,0.7639,-1.1585,0.2461,0.6995,-1.0083,-0.2943,0.8876,-0.9934,-0.1612,0.9489,-1.2776,-0.2783,0.7259,-1.0953,-0.4152,0.6359,-0.9218,-0.4481,0.6611,-0.9234,-0.4306,0.7612,-1.2119,-0.3783,0.6112,-0.9014,0.3065,0.6352,-1.4087,0.281,0.5684,-1.4004,0.2975,0.5142,-1.2763,-0.3403,0.6549,-1.2613,-0.2826,0.7269,-1.3127,-0.3496,0.5885,-1.0778,0.2688,0.4795,-1.5743,0.2736,0.5771,-1.6436,0.2522,0.5772,-1.6405,0.2919,0.5368,-2.0315,0.2321,0.5713,-2.0351,0.2805,0.552,-1.9321,-0.0023,0.5946,-1.8178,-0.0771,0.5821,-1.7747,-0.0087,0.6169,-1.9921,-0.0082,0.5665,-1.9911,0.0486,0.5872,-1.8772,-0.159,0.4849,-1.8308,-0.1085,0.5588,-2.0159,-0.1342,0.4323,-1.8913,-0.1743,0.3995,-2.0579,-0.1054,0.399,-2.2787,0.1852,0.564,-2.2725,0.2428,0.5616,-2.1477,-0.0453,0.4715,-2.2942,0.4541,0.3998,-2.5229,0.4622,0.5141,-2.529,0.5009,0.4797,-2.3319,0.3122,0.5493,-2.5388,0.2278,0.5506,-2.4045,0.1355,0.5237,-2.3481,0.1816,0.5485,-2.6291,0.253,0.5238,-2.627,0.3025,0.5404,-2.6876,0.219,0.4695,-2.6128,0.1456,0.3764,-2.6731,0.2067,0.3586,-2.6892,0.2014,0.4062,-2.6045,0.5387,0.4626,-2.6806,0.4573,0.5439,-2.7915,0.4464,0.5721,-2.6675,0.3589,0.5513,-2.6152,0.4123,0.5461,-2.8724,0.4487,0.5629,-2.8701,0.4987,0.5612,-2.756,0.6039,0.3852,-2.6314,0.5577,0.4002,-2.6207,0.5375,0.3442,-2.7973,0.6069,0.4149,-2.8167,0.6012,0.3798,-2.9721,0.6441,0.5042,-2.9496,0.6499,0.4548,-2.9074,0.6233,0.4989,-3.0585,0.3999,0.5232,-3.2469,0.4724,0.5624,-3.4607,0.7001,0.6348,-3.4413,0.6714,0.6518,-3.296,0.5757,0.6276,-3.3676,0.5075,0.6203,-3.2533,0.4752,0.5647,-3.213,0.4993,0.5857,-3.4533,0.5483,0.646,-3.3054,0.4714,0.5368,-3.525,0.5329,0.5749,-0.2037,-0.1348,0.5548,0.0149,-0.1099,0.5874,-1.4393,-0.1967,0.251,-1.7637,-0.104,0.2273,-4.145,0.176,1.0421,-4.1492,0.1777,1.0408,-1.6902,0.1777,0.6235,-1.5216,0.1489,0.6807,-1.7485,-0.0678,0.6145,-1.5754,-0.1258,0.6631,-1.9984,0.1339,0.5991,-1.8114,0.0799,0.6309,-2.5489,0.4319,0.5393,-2.3489,0.36,0.5522,-2.6372,0.2194,0.5031,-2.4469,0.1115,0.5044,-2.6555,0.1854,0.4441,-2.4668,0.0668,0.437,-3.1993,0.4663,0.5729,-3.0211,0.3871,0.548,-3.4176,0.614,0.6652,-3.2489,0.5899,0.6362,-3.8187,0.5515,0.834,-3.702,0.6167,0.7754,-3.9438,0.3995,0.8986,-3.8475,0.4565,0.8382,-0.685,0.3466,0.9305,-0.6605,0.3697,0.8346,-0.5224,0.2422,1.2314,-0.78,-0.434,0.8937,-0.8143,-0.3275,1.0094,-0.5864,-0.4534,0.6717,-1.1712,-0.398,0.5604,-1.1001,0.2922,0.5425,-1.4676,0.2197,0.6297,-1.421,0.2715,0.5818,-1.5419,-0.0337,0.6827,-1.4418,0.2919,0.3744,-1.8678,-0.1631,0.4713,-2.0687,-0.0868,0.447,-1.7445,0.3557,0.4178,-1.9427,0.3846,0.3976,-2.3188,0.4511,0.4437,-2.6769,0.1994,0.4283,-2.4693,0.0994,0.3335,-2.445,0.0659,0.3987,-2.6414,0.4903,0.524,-3.3241,0.4842,0.5194,-3.5094,0.7142,0.6391,-3.2361,0.6889,0.5677,-3.4305,0.6469,0.6583,-3.449,0.5243,0.6228,-3.3575,0.491,0.5116,-0.12,0,1,-4.147,0.177,1.042,-2.3644,0.031,0.3531,-2.1633,-0.0682,0.3434,-2.903,0.4123,0.5597,-2.7071,0.3215,0.5535,-2.9453,0.3307,0.476,-2.7559,0.2244,0.4553,-3.6402,0.6354,0.7386,-3.494,0.6645,0.6878,-4.0794,0.3246,0.9971,-4.0229,0.4207,0.95,-4.0616,0.3158,1.0047,-3.9877,0.4009,0.9655,-4.0552,0.3092,1.0023,-3.98,0.3858,0.9555,-4.057,0.2936,0.9775,-3.9788,0.3504,0.9121,0.5229,-0.0177,2.3337,0.4875,-0.0152,2.3677,0.5323,-0.0059,2.3508,0.5321,-0.0294,2.3513,0.5117,-0.0183,2.3612,0.5521,-0.0156,2.3548,0.5644,-0.0167,2.3325,0.3708,0.0281,2.3377,0.4298,0.0413,2.3181,0.3997,0.0233,2.3338,0.3192,-0.0268,2.2471,0.254,-0.0299,2.3051,0.334,-0.0064,2.2806,0.3335,-0.0514,2.2816,0.2861,-0.0309,2.3073,0.4003,-0.0358,2.2467,0.1749,0.0386,2.2054,0.083,0.0313,2.2948,0.2018,0.0727,2.2559,0.303,0.0338,2.2033,-0.1179,-0.0548,2.25,0.0405,-0.0921,2.1918,-0.0536,-0.0408,2.2446,0.1105,-0.0558,2.1978,0.1702,-0.0385,2.1189,0.0906,-0.1996,2.1,0.027,-0.2271,2.1536,0.1023,-0.1962,2.1305,-0.2147,0.0541,2.07,-0.1199,0.1044,2.08,-0.121,-0.0071,2.0823,-0.3147,0.0541,2.1475,-0.236,0.0377,2.1363,-0.0963,0.0318,2.161,-0.0622,0.0444,2.1898,-0.0214,0.0588,2.0892,-0.0662,-0.2344,1.9738,-0.1715,-0.2727,2.0649,-0.0458,-0.2265,2.0224,-0.0465,-0.2928,2.0237,0.0073,-0.2582,2.0356,0.0489,-0.2404,1.9721,-0.0694,0.2438,1.9754,-0.1628,0.2698,2.0596,-0.0476,0.2942,2.0237,-0.0484,0.2291,2.0251,-0.1223,0.2778,2.0655,-0.0006,0.2615,2.0336,0.0515,0.2354,1.974,-0.2883,0.0188,1.9689,-0.29,-0.1411,1.9722,-0.1992,-0.0479,2.107,-0.1564,-0.0586,1.9873,-0.0553,-0.0753,1.8428,-0.2109,-0.2737,1.8421,-0.1838,-0.2585,1.8944,-0.0833,-0.2668,1.8382,-0.1843,0.3313,1.8946,-0.1308,0.3033,1.9089,-0.0763,0.2652,1.8405,-0.4894,0.0771,1.679,-0.4207,0.1687,1.8245,-0.4227,-0.0279,1.8286,-0.763,0.0585,1.9367,-0.6187,0.0669,1.9506,-0.2934,0.093,1.9763,-0.2773,0.0568,1.8592,-0.1285,0.0514,1.6719,-0.3516,-0.3046,1.6807,-0.5211,-0.3584,1.8512,-0.3015,-0.2709,1.7639,-0.4098,-0.344,1.8202,-0.3357,0.3015,1.6777,-0.5213,0.3639,1.8362,-0.301,0.3858,1.7637,-0.4136,0.3404,1.8207,-0.2086,0.349,1.7878,-0.132,0.2845,1.6754,-0.5604,-0.0395,1.5735,-0.6906,-0.061,1.7122,-0.484,0.0666,1.7495,-0.4864,-0.1697,1.7545,-0.9231,-0.0634,1.9083,-0.7069,-0.0295,1.8892,-0.4283,-0.0148,1.9264,-0.3174,-0.0418,1.9372,-0.3224,-0.0721,1.7991,-0.3911,-0.2907,1.5797,-0.5371,-0.3461,1.7297,-0.3445,-0.2591,1.6559,-0.3457,-0.3665,1.6581,-0.4545,-0.3268,1.7165,-0.1923,-0.2694,1.5723,-0.3818,0.2791,1.5778,-0.3436,0.3643,1.6555,-0.2548,0.3286,1.6737,-0.1939,0.2801,1.5728,-0.6241,0.0721,1.437,-0.5277,0.1974,1.6298,-0.5304,-0.0645,1.6352,-0.3506,0.0486,1.868,-0.3364,0.0593,1.678,-0.1678,0.0875,1.4325,-0.462,-0.2819,1.4299,-0.6727,-0.3776,1.6348,-0.4021,-0.2467,1.542,-0.4038,-0.4027,1.5452,-0.5754,-0.3565,1.6399,-0.1728,-0.2757,1.423,-0.4635,0.2624,1.4293,-0.6934,0.3823,1.657,-0.3982,0.3983,1.5403,-0.3999,0.245,1.5435,-0.5397,0.3602,1.6128,-0.1835,0.285,1.4184,-0.7754,-0.0829,1.2594,-0.8672,-0.095,1.4185,-0.656,0.0599,1.4539,-0.6587,-0.2101,1.4596,-1.167,-0.0617,1.6513,-0.4972,-0.1093,1.7272,-0.433,-0.0585,1.4872,-0.295,-0.0478,1.2479,-0.5047,-0.2919,1.3485,-0.4175,-0.3663,1.368,-0.3212,-0.3247,1.2568,-0.5579,0.3042,1.2616,-0.7264,0.3893,1.435,-0.5056,0.2935,1.3509,-0.6264,0.3937,1.4149,-0.3322,0.3237,1.2528,-0.8328,0.0586,0.9927,-0.9105,0.0751,1.1292,-0.7272,0.181,1.1504,-0.7294,-0.0401,1.155,-1.1205,0.083,1.2908,-0.9544,0.0544,1.2567,-0.5319,0.0922,1.1688,-0.4246,0.0771,0.9778,-0.6216,-0.3443,1.0029,-0.823,-0.4322,1.1727,-0.5845,-0.3334,1.0999,-0.5859,-0.4648,1.1026,-0.7221,-0.4419,1.1728,-0.4864,-0.4039,1.1263,-0.3898,-0.3703,1.0018,-0.6405,0.3548,1.0062,-0.8172,0.4244,1.1813,-0.588,0.4662,1.1002,-0.5894,0.3371,1.1029,-0.7319,0.4448,1.1813,-0.4921,0.3928,1.1128,-0.3964,0.3604,0.9994,-0.7128,-0.0848,0.66,-0.7879,-0.0641,0.7635,-0.6407,0.0015,0.7777,-0.6423,-0.1618,0.7811,-0.9172,-0.0783,0.8673,-0.8133,-0.1003,0.8716,-0.502,-0.0732,0.7941,-0.4056,-0.0913,0.6488,-0.5318,-0.3459,0.7062,-0.5092,-0.3374,0.7605,-0.403,-0.3533,0.7044,-0.5329,0.3524,0.7068,-0.6369,0.3818,0.801,-0.5083,0.409,0.7607,-0.5091,0.3362,0.7623,-0.5918,0.3912,0.8075,-0.3975,0.3436,0.705,-0.8556,-0.066,1.1438,-0.7238,-0.1327,1.1718,-1.061,-0.0203,1.2973,-0.7617,0.1826,0.9832,-0.8846,0.2148,1.0951,-0.7324,0.2486,1.0465,-0.7334,0.1627,1.0483,-0.6706,0.2027,1.058,-0.601,0.1756,0.9806,-1.0835,-0.0905,0.8605,-1.001,0.0269,0.9991,-1.0032,-0.1665,1.0031,-1.3427,-0.0527,1.1128,-1.2103,-0.0832,1.1005,-0.9681,-0.0861,1.1441,-0.9118,-0.0573,1.1861,-0.8317,-0.0527,1.0154,-0.7204,-0.0861,0.8467,-1.3107,-0.0366,0.7192,-1.2631,0.0187,0.8327,-1.2649,-0.1354,0.8359,-1.234,-0.0643,0.9617,-1.1719,-0.0577,0.9519,-1.1516,-0.0718,0.8591,-1.0276,-0.0558,0.7132,-1.304,-0.2384,0.6776,-1.4132,-0.2853,0.777,-1.278,-0.2224,0.7338,-1.2789,-0.2999,0.7354,-1.2231,-0.271,0.744,-1.1613,-0.2428,0.6753,-1.3107,0.1343,0.6788,-1.4231,0.1878,0.791,-1.278,0.2013,0.7338,-1.2789,0.125,0.7354,-1.3522,0.1845,0.7727,-1.1693,0.1478,0.6731,-1.6608,-0.0212,0.695,-1.5404,0.0617,0.7192,-1.5421,-0.0864,0.7223,-1.8296,-0.0342,0.827,-1.5131,-0.0132,0.8188,-1.4453,-0.04,0.8467,-1.4382,-0.0256,0.7486,-1.9418,0.0565,0.6311,-1.8286,0.1347,0.6479,-1.8302,-0.0092,0.6508,-2.1013,0.0729,0.7486,-1.7574,0.0482,0.7954,-1.7062,0.0754,0.6626,-1.629,0.0727,0.5371,-1.9813,-0.1257,0.6159,-1.8457,-0.0725,0.5624,-1.9151,-0.1158,0.5987,-2.1562,0.1414,0.5179,-2.1133,0.2086,0.5972,-2.1146,0.099,0.5995,-2.0216,0.1613,0.6124,-1.9599,0.1544,0.511,-2.5233,0.2579,0.5629,-2.4173,0.3175,0.5801,-2.4186,0.1993,0.5825,-2.6353,0.2561,0.6539,-2.3367,0.2494,0.6039,-2.2377,0.2449,0.4894,-2.4587,0.3669,0.4692,-2.5445,0.3873,0.5451,-2.44,0.4106,0.5127,-2.4406,0.3518,0.514,-2.5081,0.3942,0.5504,-2.3496,0.3593,0.4679,-2.7366,0.3774,0.4977,-2.8649,0.3734,0.6158,-2.705,0.4256,0.5645,-2.7061,0.3344,0.5664,-2.8095,0.3845,0.623,-2.6397,0.3732,0.5766,-2.5672,0.371,0.495,-3.0471,0.4904,0.5235,-3.1642,0.4912,0.6426,-3.0121,0.453,0.5842,-2.8941,0.5074,0.5174,-3.0549,0.4168,0.5039,-3.1147,0.3908,0.5568,-3.0418,0.4241,0.5342,-3.0423,0.3825,0.5351,-3.0893,0.3928,0.5605,-2.9788,0.4122,0.503,-3.0595,0.577,0.5047,-3.1186,0.6045,0.5642,-3.0423,0.5722,0.5351,-3.083,0.605,0.5562,-3.3249,0.5873,0.5724,-3.4482,0.578,0.6829,-3.2986,0.6164,0.6287,-3.3685,0.5697,0.663,-3.2348,0.5835,0.6424,-3.1894,0.5881,0.5691,-3.7697,0.5908,0.7319,-3.844,0.5932,0.8046,-3.7484,0.6229,0.771,-3.749,0.5688,0.7721,-3.9229,0.5111,0.834,-3.9795,0.5247,0.8898,-3.907,0.5369,0.8612,-3.9075,0.4991,0.862,-3.9422,0.5229,0.8792,-3.8757,0.519,0.8654,-3.854,0.5176,0.8313,-4.0391,0.4068,0.9241,-4.0869,0.41,0.9648,-4.0303,0.4213,0.9459,-4.0306,0.3918,0.9466,-4.0587,0.4051,0.9602,-4.1297,0.2915,1.0069,-4.1224,0.3011,1.024,-4.0872,0.2881,1.0065,0.4891,-0.0199,2.3828,0.5181,-0.012,2.366,0.5177,-0.0236,2.368,0.5117,-0.0165,2.3713,0.5096,-0.0157,2.3954,0.5231,-0.0194,2.3807,0.533,-0.0192,2.3836,0.4193,0.0269,2.2946,0.4295,0.0097,2.3188,0.3734,0.0275,2.3619,0.4102,0.0189,2.3412,0.4553,0.0288,2.3247,0.4748,0.0222,2.294,0.2571,-0.0219,2.3377,0.3068,-0.0162,2.3098,0.306,-0.0381,2.3135,0.297,-0.0239,2.3161,0.278,-0.0266,2.3822,0.3264,-0.0277,2.327,0.3312,-0.0199,2.3507,0.3676,-0.0279,2.2892,0.2011,0.0036,2.2574,0.1253,0.0394,2.3002,0.086,0.0459,2.3331,0.1602,0.0553,2.3006,0.1589,0.0213,2.3063,0.1162,0.0333,2.4061,0.1901,0.043,2.3233,0.2518,0.0326,2.2651,0.1019,-0.2376,2.1314,0.0592,-0.2303,2.1533,0.0753,-0.2395,2.1605,0.0485,-0.2577,2.2218,0.0918,-0.2382,2.1748,0.0974,-0.2388,2.1914,0.1333,-0.2182,2.139,0.1636,-0.2077,2.0996,0.0862,0.2023,2.1006,0.0305,0.2238,2.1556,0.1021,0.1965,2.1311,0.0766,0.2377,2.1568,0.0672,0.2299,2.1702,0.0506,0.25,2.2141,-0.1869,0.0708,2.1519,-0.189,0.0154,2.1612,-0.2311,0.0321,2.2842,-0.1667,0.0507,2.2221,-0.1083,0.0379,2.2399,0.0348,0.0488,1.9925,-0.108,-0.2781,2.0535,-0.0875,-0.2613,2.0648,-0.0703,-0.2995,2.1018,-0.0501,-0.297,2.1128,-0.1615,0.3,2.0994,-0.0893,0.295,2.0662,-0.0908,0.265,2.0716,-0.1035,0.2844,2.0804,-0.1374,0.3158,2.1692,-0.0611,0.2907,2.0878,-0.0583,0.3138,2.1343,-0.5582,-0.0624,2.055,-0.4569,-0.0795,2.0648,-0.3845,-0.0245,2.0721,-0.4042,-0.048,2.096,-0.5846,-0.0747,2.2637,-0.2518,-0.0707,2.1009,-0.2495,0.025,2.1065,-0.2316,-0.0032,2.1049,-0.2659,-0.0034,2.1148,-0.2395,0.0032,2.1518,-0.2384,0.0012,2.1513,-0.2407,0.0012,2.1518,-0.3232,-0.309,1.947,-0.1846,-0.331,1.8959,-0.2481,-0.3085,1.9262,-0.231,-0.3345,1.9468,-0.25,-0.3188,1.9585,-0.2588,-0.3442,2.0286,-0.1864,-0.3425,1.9957,-0.1236,-0.2935,1.9057,-0.205,0.2801,1.8412,-0.3149,0.309,1.9341,-0.1851,0.26,1.8961,-0.2616,0.3063,1.9361,-0.3123,0.3389,1.9875,-0.2299,0.3322,1.9411,-0.2316,0.2994,1.9471,-0.2805,0.3572,2.056,-0.2011,0.3232,1.9701,-0.1938,0.3482,2.0041,-0.6033,0.0828,1.8001,-0.7683,0.0996,2.0417,-0.5391,0.1237,1.9516,-0.5429,0.0277,1.968,-0.5784,0.0828,2.0042,-0.7645,0.0658,2.1702,-0.6147,0.0824,2.0655,-0.4735,0.0738,2.0363,-0.4282,0.0652,2.1168,-0.3735,0.0889,1.9889,-0.7061,0.0178,2.0424,-0.6903,-0.0177,2.0584,-0.3969,-0.0027,1.8468,-0.4332,0.0725,1.8126,-0.7194,-0.0174,2.0251,-0.461,-0.003,1.7706,-0.8179,0.0048,2.148,-0.817,0.0023,2.1491,-0.3028,-0.388,1.7663,-0.3751,-0.3324,1.8389,-0.1399,-0.2785,1.6722,-0.3022,0.2707,1.7662,-0.5164,0.3924,1.9244,-0.3746,0.3873,1.8387,-0.3773,0.3343,1.8484,-0.8935,-0.0146,2.0042,-0.6264,0.0161,1.9024,-0.6309,-0.0989,1.9221,-0.7005,-0.0527,1.9893,-0.7657,-0.0058,2.2761,-0.5216,-0.0595,1.9809,-0.5169,-0.0276,2.1442,-0.8083,-0.1514,2.0307,-0.4554,-0.1401,1.7769,-0.8437,-0.1512,1.9909,-0.5325,-0.1401,1.6854,-0.5364,-0.3613,1.7721,-0.412,-0.3155,1.7246,-0.5501,0.3539,1.7316,-0.3448,0.2588,1.6578,-0.4393,0.3275,1.7027,-0.4111,0.3657,1.7243,-0.4136,0.3171,1.7332,-0.4414,0.3557,1.7475,-0.4571,0.4049,1.8586,-0.3916,0.3596,1.7907,-0.3478,0.3668,1.8033,-0.7383,0.0391,1.5875,-1.0335,0.0675,1.8259,-0.9782,0.0729,1.9414,-0.6854,0.1346,1.799,-0.6904,0.0064,1.8209,-0.7795,0.0474,1.8927,-0.9352,0.0867,2.0097,-0.8044,0.102,2.0241,-0.8321,0.0662,2.1639,-0.5713,0.0539,1.8956,-0.5621,0.1005,2.0894,-0.4703,0.0861,1.7981,-0.6712,-0.3817,1.7086,-0.5001,-0.3286,1.6418,-0.2896,-0.3467,1.5585,-0.6902,0.3871,1.7324,-0.4963,0.4003,1.6402,-0.4999,0.3297,1.653,-0.5403,0.3792,1.6909,-0.5564,0.4532,1.8174,-0.4723,0.4033,1.734,-0.9159,-0.0635,1.5733,-0.8183,-0.0164,1.6282,-0.8235,-0.1499,1.6506,-0.8981,-0.0938,1.6947,-1.1,-0.0631,1.8621,-0.9451,-0.1219,1.949,-0.7325,-0.0822,1.7649,-0.6619,-0.0652,1.9027,-0.6004,-0.0929,1.6204,-0.5905,0.0665,1.6867,-0.6723,0.0577,1.424,-0.6175,0.0183,1.7006,-0.7317,-0.0424,1.4594,-0.7184,-0.3915,1.4141,-0.5061,-0.4144,1.351,-0.6421,-0.3887,1.4249,-0.5817,-0.3562,1.4269,-0.5845,-0.4201,1.437,-0.5043,0.4139,1.3484,-0.7254,0.4069,1.4835,-0.5841,0.36,1.4369,-0.6129,0.3936,1.4728,-0.6389,0.4532,1.5724,-1.1199,0.0292,1.4568,-0.8601,0.114,1.293,-0.9,0.0724,1.3232,-0.7077,0.0539,1.4773,-0.6812,0.0371,1.3038,-0.6118,0.0546,1.3732,-1.0491,-0.0174,1.396,-1.0304,-0.056,1.4127,-0.7444,0.0739,1.1397,-1.0607,-0.0563,1.3734,-0.7701,-0.0089,1.0896,-1.1399,-0.0402,1.4448,-1.1392,-0.0429,1.4462,-0.8181,-0.4641,1.2711,-0.6671,-0.4024,1.184,-0.6701,-0.471,1.1949,-0.7563,-0.5297,1.3902,-0.617,-0.4659,1.2394,-0.6005,-0.4687,1.2942,-0.6705,0.4679,1.1843,-0.6736,0.4084,1.1952,-0.6251,0.4699,1.2328,-0.6065,0.4989,1.3286,-0.7388,-0.0446,0.8831,-0.742,-0.1253,0.8967,-0.7585,-0.0679,0.9042,-0.9443,-0.0949,1.0772,-0.6041,-0.0962,0.9089,-0.5528,-0.0715,0.9247,-0.601,0.0054,0.9185,-0.5827,-0.0237,0.9159,-0.608,-0.0608,0.7566,-0.6505,0.001,0.7594,-0.6172,-0.0235,0.9269,-0.6864,-0.0604,0.781,-0.6494,-0.3892,0.8076,-0.51,-0.4115,0.762,-0.5791,-0.3954,0.7956,-0.6464,-0.42,0.8625,-0.5557,-0.3763,0.8079,-0.5574,-0.415,0.8141,-0.5753,-0.391,0.8183,-0.5955,-0.4369,0.9125,-0.5142,-0.4158,0.8618,-0.45,-0.3729,0.7754,-0.6355,0.4153,0.8447,-0.5548,0.41,0.8081,-0.5566,0.3765,0.8143,-0.5707,0.3979,0.8246,-0.6084,0.4331,0.9228,-0.5235,0.4054,0.8322,-0.5202,0.431,0.8848,-0.4557,0.3721,0.7715,-0.7218,0.04,1.1682,-0.8906,-0.023,1.2457,-1.0355,-0.0312,1.3943,-0.8327,0.0095,1.28,-0.8369,-0.0738,1.2945,-0.7491,0.0089,1.4628,-0.6921,-0.0361,1.2743,-0.6261,-0.0419,1.3403,-0.9837,-0.0774,1.3593,-0.9718,-0.1084,1.3749,-0.7015,-0.1122,1.1896,-0.9959,-0.1084,1.344,-0.7562,-0.1119,1.1214,-1.0713,-0.0851,1.4213,-1.0722,-0.0872,1.4204,-0.6894,0.0682,1.3146,-0.6685,0.0384,1.3178,-0.6856,-0.0272,1.1515,-0.7064,0.0386,1.3266,-0.7706,-0.0275,1.1729,-0.6804,0.0521,1.3652,-0.6791,0.0499,1.3651,-0.7324,-0.2801,1.0465,-0.7334,-0.3673,1.0483,-0.8178,-0.3482,1.0894,-0.8951,-0.3704,1.166,-0.7884,-0.3237,1.1024,-0.7906,-0.369,1.1096,-0.811,-0.3398,1.1134,-0.8412,-0.3937,1.2299,-0.7419,-0.3663,1.1674,-0.6641,-0.3221,1.0645,-0.6048,-0.3034,0.9807,-0.8321,0.2275,1.102,-0.7884,0.2475,1.1024,-0.7906,0.2077,1.1096,-0.8528,0.2689,1.2345,-0.753,0.2427,1.1308,-1.1675,-0.0587,0.9822,-1.125,-0.0206,1.1241,-1.1296,-0.1155,1.1402,-1.0982,-0.0449,1.2461,-0.9963,-0.0684,1.2721,-1.5347,-0.0799,0.9195,-1.4246,-0.0769,0.9313,-1.5455,-0.0616,1.0037,-1.3616,-0.0315,0.932,-1.3654,-0.1085,0.9448,-1.3934,-0.0683,0.9716,-1.55,-0.1028,1.1048,-1.4841,-0.1524,1.0149,-1.2429,-0.1135,0.8499,-1.5057,-0.1523,0.9887,-1.2913,-0.1131,0.7896,-1.2334,0.0133,0.9668,-1.2502,-0.0142,0.97,-1.2382,-0.0137,1.0299,-1.2393,-0.0156,1.0295,-1.3665,-0.2787,0.7831,-1.4128,-0.2857,0.8197,-1.3278,-0.2612,0.7835,-1.3297,-0.3014,0.7899,-1.2931,-0.3053,0.8659,-1.4227,0.1921,0.8239,-1.3278,0.2003,0.7835,-1.3297,0.165,0.7899,-1.3495,0.1869,0.8116,-1.3617,0.2218,0.872,-1.3147,0.202,0.8264,-1.2854,0.2022,0.8568,-1.2158,0.1637,0.7411,-1.8043,-0.0308,0.8873,-1.635,0.0107,0.8146,-1.6385,-0.0635,0.8269,-1.6908,-0.0477,0.8701,-1.7831,-0.0413,0.9367,-1.571,-0.0459,0.8647,-1.5777,-0.0391,0.9766,-1.7658,-0.0815,0.8839,-1.7524,-0.1072,0.894,-1.5524,-0.0091,0.7128,-1.7732,-0.1072,0.869,-1.5673,-0.0646,0.6775,-1.8537,-0.1052,0.9632,-1.8529,-0.1071,0.964,-1.8543,-0.107,0.9624,-1.8891,0.0546,0.5448,-2.0929,0.0402,0.8455,-1.9207,0.0939,0.7407,-1.9242,0.0228,0.7527,-1.9586,0.0586,0.7692,-1.9871,0.0498,0.871,-1.9934,0.0391,0.9061,-1.8873,0.0639,0.8213,-1.8386,0.0655,0.8773,-1.8046,0.0485,0.7394,-1.8465,-0.1449,0.5639,-1.981,-0.1451,0.6466,-1.8922,-0.1087,0.6089,-1.894,-0.1463,0.6148,-1.9125,-0.1412,0.6351,-1.9239,-0.1515,0.6916,-1.88,-0.1377,0.649,-1.8527,-0.159,0.6773,-1.7875,-0.1128,0.5692,-1.8671,0.2251,0.5093,-1.9842,0.2631,0.609,-1.8457,0.2763,0.5624,-1.8465,0.205,0.5639,-1.8922,0.2754,0.6089,-1.9117,0.2691,0.6193,-1.9324,0.2981,0.7102,-1.8743,0.266,0.6494,-1.8524,0.2784,0.6614,-1.7879,0.2533,0.5769,-1.741,0.2172,0.5075,-2.4506,0.2578,0.492,-2.5364,0.2696,0.6538,-2.6317,0.2878,0.7068,-2.4932,0.2975,0.6566,-2.496,0.2406,0.6665,-2.626,0.2744,0.7759,-2.5465,0.2862,0.7308,-2.5724,0.3044,0.8471,-2.3945,0.2824,0.6743,-2.3412,0.2747,0.6711,-2.4576,0.1377,0.4689,-2.5542,0.1065,0.5512,-2.44,0.1467,0.5127,-2.4406,0.087,0.514,-2.4965,0.1013,0.5407,-2.5526,0.083,0.5951,-2.4783,0.1168,0.551,-2.4798,0.0858,0.5559,-2.4944,0.105,0.5596,-2.5114,0.072,0.6345,-2.4636,0.0837,0.5844,-2.4455,0.0864,0.5943,-2.3923,0.1186,0.5247,-2.3537,0.1324,0.4674,-2.4798,0.3826,0.5559,-2.5235,0.4248,0.644,-2.4533,0.405,0.5705,-2.7635,0.4054,0.6234,-2.7657,0.361,0.631,-2.8299,0.3831,0.7627,-2.7258,0.3907,0.6534,-2.7213,0.3959,0.7213,-3.093,0.4994,0.6263,-3.066,0.4692,0.6427,-2.9454,0.4897,0.5896,-3.1143,0.3897,0.5818,-3.0685,0.4033,0.5609,-3.0696,0.3817,0.5644,-3.0776,0.3896,0.5698,-3.1,0.3645,0.6257,-3.0499,0.3809,0.6037,-3.0123,0.3987,0.5404,-3.0418,0.6132,0.5342,-3.1185,0.6086,0.581,-3.0685,0.6126,0.5609,-3.0696,0.5936,0.5644,-3.0603,0.6138,0.5824,-3.0465,0.615,0.6024,-2.9829,0.5841,0.5017,-3.3479,0.5896,0.6784,-3.3333,0.5578,0.7258,-3.3029,0.5593,0.7349,-3.5539,0.6261,0.6442,-3.5392,0.5903,0.6859,-3.598,0.6106,0.7166,-3.6361,0.6162,0.7546,-3.5735,0.6282,0.72,-3.5748,0.6011,0.7246,-3.586,0.6182,0.7273,-3.6132,0.6037,0.8075,-3.5515,0.6109,0.7415,-3.5468,0.6168,0.7686,-3.4983,0.618,0.6954,-3.456,0.6151,0.6437,-3.8087,0.6017,0.8048,-3.7831,0.6109,0.806,-3.7844,0.5846,0.8105,-3.7642,0.6044,0.826,-3.7571,0.6023,0.8661,-3.7086,0.5905,0.7763,-3.6681,0.5938,0.7291,-3.979,0.521,0.9078,-3.9323,0.5123,0.8888,-3.9422,0.5216,0.8984,-3.9094,0.5221,0.9191,-4.05,0.4011,0.9675,-4.0571,0.4116,0.9691,-4.0659,0.4124,1.0074,-4.1227,0.2779,1.0245,-4.1488,0.2881,1.0386,-4.1373,0.2945,1.039,-4.1378,0.283,1.0409,-4.1424,0.2889,1.0435,-4.1548,0.285,1.0759,-4.1273,0.289,1.0468,-4.1265,0.2902,1.0624,-4.1058,0.2883,1.0278,0.4108,0.0344,2.3386,0.4028,0.0302,2.3426,0.3947,0.0292,2.3853,0.4211,0.0245,2.3552,0.4295,0.0292,2.3624,0.1965,0.0445,2.3747,-0.0004,-0.0501,2.1245,0.0414,-0.0008,2.1899,-0.0135,-0.0275,2.2489,-0.0152,-0.0727,2.2564,-0.0338,-0.0606,2.2817,-0.0593,-0.0565,2.3681,0.0162,-0.0421,2.2865,0.038,-0.0566,2.3486,0.0285,-0.2377,2.1848,0.0763,-0.2179,2.1571,0.1026,0.2372,2.1303,0.0308,0.2379,2.1742,0.0912,0.2382,2.1718,0.0966,0.2477,2.2022,0.1327,0.2141,2.1343,0.1631,0.2036,2.0986,-0.3188,0.0304,2.2329,-0.2041,0.0523,2.1655,-0.1688,-0.3007,2.1137,-0.089,-0.2959,2.0703,-0.105,-0.2747,2.0743,-0.3558,-0.0635,1.853,-0.4349,-0.0444,1.9542,-0.575,-0.0611,2.1681,-0.3876,-0.1033,2.0854,-0.4405,-0.0786,2.1716,-0.5208,-0.1153,2.1464,-0.5302,-0.1439,2.1311,-0.5975,-0.131,2.2036,-0.5982,-0.133,2.2027,-0.2566,-0.0422,1.9486,-0.3327,-0.0418,1.9723,-0.3209,-0.3422,1.9907,-0.2294,-0.2966,1.9408,-0.2174,-0.3373,1.9862,-0.2465,0.3241,1.9504,-0.6434,0.1106,2.2623,-0.3498,0.1526,1.9941,-0.382,0.0934,1.8011,-0.3937,0.1526,2.0032,-0.476,0.0929,1.8305,-0.3732,0.1632,2.0786,-0.376,0.1632,2.0785,-0.5192,-0.3974,1.9041,-0.3778,-0.3936,1.8486,-0.4077,-0.3837,1.8794,-0.4214,-0.4051,1.9716,-0.356,-0.3857,1.9069,-0.3077,-0.4168,1.9445,-0.2061,-0.3343,1.776,-0.4409,0.4303,2.0084,-0.3407,0.3733,1.9006,-0.31,0.399,1.9253,-0.8634,-0.0409,2.1203,-0.729,-0.0084,2.0662,-0.1423,-0.0549,1.5702,-0.8268,-0.1089,2.0112,-0.9686,-0.1204,2.1532,-0.9675,-0.1233,2.1546,-0.97,-0.1233,2.1522,-0.4145,-0.3716,1.7335,-0.439,-0.3691,1.7647,-0.4663,-0.3936,1.8564,-0.3847,-0.3517,1.7739,-0.3556,-0.3943,1.8376,-0.2622,-0.3248,1.6646,-0.5463,0.362,1.8006,-0.9081,-0.0083,1.9201,-0.8871,-0.0556,1.941,-0.925,-0.0551,1.8968,-1.0508,-0.0286,2.0485,-1.0497,-0.0318,2.05,-1.0522,-0.0318,2.0472,-0.4642,0.2186,1.8543,-0.434,0.1723,1.8549,-0.4768,0.0976,1.5983,-0.5448,0.1948,1.5966,-0.4912,0.1723,1.8679,-0.6001,0.0974,1.6367,-0.5037,-0.4101,1.6547,-0.5349,-0.3979,1.6896,-0.4421,-0.3746,1.6962,-0.4255,-0.4321,1.8127,-0.4052,0.4032,1.7743,-0.2699,0.3317,1.5583,-1.1259,-0.1137,1.8152,-0.9333,-0.0886,1.8778,-1.0487,-0.1721,1.7538,-1.0263,-0.2203,1.7743,-0.6212,-0.1738,1.4841,-0.6758,-0.0723,1.44,-0.5604,0.0182,1.6825,-0.5682,0.0283,1.7514,-0.5665,0.025,1.7504,-0.5702,0.025,1.7517,-0.5436,-0.3081,1.259,-0.7156,-0.4002,1.4913,-0.608,-0.3947,1.4507,-0.6711,-0.4791,1.6196,-0.5813,0.4154,1.4268,-0.5536,0.4216,1.487,-0.8643,0.0041,1.3114,-1.1231,0.0607,1.5254,-0.9431,0.0296,1.4764,-0.9487,0.031,1.5484,-0.8162,0.0722,1.4298,-1.1407,-0.0429,1.4434,-0.6735,0.1796,1.3416,-0.6493,0.1407,1.3361,-0.6476,0.1485,1.378,-0.6466,0.1458,1.3767,-0.6977,-0.4295,1.1999,-0.8162,0.4679,1.2395,-0.7006,0.4429,1.2277,-0.752,0.5069,1.3646,-0.9336,-0.0888,0.9883,-0.807,-0.0845,1.0993,-0.7084,-0.0737,0.9815,-0.6246,-0.0998,1.0017,-0.8782,-0.1386,0.9591,-0.6526,-0.0786,0.7692,-0.8875,-0.1679,0.943,-0.6729,-0.1395,0.7327,-0.536,-0.4188,0.8487,-0.8912,-0.0365,1.3285,-0.9311,-0.0228,1.4931,-0.7763,-0.0237,1.3611,-0.7303,-0.0459,1.1562,-1.0707,-0.0872,1.4224,-0.7327,0.0347,1.1427,-0.7569,-0.2914,0.9823,-0.8974,-0.3398,1.1,-0.7634,-0.3707,1.1479,-1.3633,-0.0756,1.2618,-1.1534,-0.0487,1.1468,-1.295,-0.1272,1.2136,-1.2805,-0.1617,1.2296,-1.0129,-0.0691,0.9877,-1.3064,-0.162,1.1947,-1.0385,-0.1415,0.9452,-1.3804,-0.1437,1.2612,-1.3798,-0.1461,1.2624,-0.9425,0.0071,1.1642,-0.9614,-0.0471,0.9782,-0.9834,0.007,1.1763,-1.0552,-0.0471,1.0018,-1.405,-0.0446,0.8141,-1.4254,-0.0786,1.0206,-1.4565,-0.0783,1.1733,-1.3162,-0.0795,1,-1.4977,-0.1251,1.0041,-1.275,-0.0562,0.8255,-1.6811,-0.0084,0.7971,-1.4952,0.0262,0.846,-1.5105,0.0063,0.7007,-1.5283,0.0262,0.8508,-1.5826,0.0063,0.7188,-1.9746,0.0637,0.7121,-2.087,0.0688,0.8746,-2.0474,0.0109,0.8076,-2.0359,-0.0146,0.8188,-1.8385,0.0643,0.6403,-2.0552,-0.0149,0.793,-1.856,0.0103,0.6074,-2.111,-0.0054,0.8454,-2.112,-0.0053,0.8436,-1.8012,0.1378,0.7718,-1.7851,0.1124,0.7701,-1.816,0.1123,0.779,-1.788,0.118,0.8002,-1.7871,0.1162,0.7995,-1.789,0.1162,0.8004,-1.8763,-0.0961,0.511,-1.9143,0.2471,0.5964,-1.894,0.2423,0.6148,-2.326,0.172,0.6792,-2.2122,0.1605,0.6464,-2.3236,0.1554,0.7399,-2.1836,0.1867,0.668,-2.1863,0.1336,0.6772,-2.2155,0.1638,0.6992,-2.2278,0.1833,0.7972,-2.1674,0.1629,0.737,-2.527,0.2701,0.6961,-2.4478,0.2654,0.6995,-2.4409,0.2776,0.7684,-2.544,0.4131,0.581,-2.4783,0.4098,0.551,-2.4515,0.4243,0.6123,-2.3977,0.3808,0.5217,-2.864,0.395,0.6663,-2.7836,0.3812,0.6465,-3.0111,0.5358,0.5825,-3.1638,0.4839,0.6761,-3.064,0.5104,0.6358,-3.0864,0.4806,0.6669,-3.1021,0.4883,0.733,-3.0473,0.4931,0.6789,-3.0191,0.4772,0.7185,-3.009,0.5917,0.5378,-3.2995,0.5393,0.6303,-3.4458,0.5564,0.7343,-3.3497,0.5508,0.6848,-3.3697,0.5739,0.694,-3.3833,0.5626,0.7775,-3.6376,0.6129,0.7146,-3.5385,0.645,0.6848,-3.8438,0.6028,0.829,-3.818,0.6,0.8814,-3.9256,0.525,0.9084,-4.0859,0.4092,0.987,-4.0492,0.4154,0.965,-4.0413,0.4067,0.9813,-4.0066,0.41,0.952,-3.9873,0.4032,0.9234,-4.1634,0.2868,1.0365,-0.1155,-0.0486,2.2877,0.0666,-0.2263,2.162,0.0571,0.2303,2.156,0.0756,0.219,2.1602,-0.3232,0.0413,2.2748,-0.2275,0.0272,2.2392,-0.1225,-0.3148,2.1576,-0.4545,-0.0561,2.2944,-0.5079,-0.1438,2.1584,-0.268,-0.1198,1.9868,-0.2998,-0.0592,1.9603,-0.5968,-0.1329,2.2045,-0.2982,0.0177,1.9504,-0.8189,0.0023,2.147,-0.373,0.1875,1.9928,-0.4337,0.1653,1.7991,-0.3746,0.1656,2.0786,-0.4048,0.3776,1.8538,-0.4266,0.0934,1.9515,-0.3986,0.0521,1.9544,-0.4345,0.0709,2.0674,-0.4327,0.0679,2.0676,-0.7692,0.0974,1.7594,-0.4964,-0.03,1.6584,-0.5449,0.0693,1.6144,-0.5805,-0.0304,1.5584,-0.602,-0.4684,1.8636,-1.0638,-0.2202,1.7275,-0.7095,-0.1734,1.3793,-1.1713,-0.1997,1.8367,-1.1724,-0.2031,1.8351,-0.6035,-0.0423,1.4195,-0.5293,-0.4002,1.4676,-0.5241,-0.425,1.5495,-0.5153,0.4299,1.5517,-0.4088,0.3494,1.3585,-0.6956,0.1406,1.3532,-0.6492,0.1458,1.3786,-1.0163,0.002,1.4244,-0.918,-0.0058,1.44,-0.5844,-0.0361,1.1923,-0.4817,-0.048,1.0367,-0.7494,0.2684,1.1953,-1.203,-0.0843,1.2693,-1.2161,-0.0639,1.3598,-0.9645,0.0412,1.1647,-1.0121,0.0244,0.9748,-1.5878,-0.1476,1.0838,-1.587,-0.1495,1.0846,-1.5885,-0.1495,1.0829,-1.216,-0.0144,0.9648,-1.2317,-0.0393,0.8138,-1.2708,0.0192,0.8178,-1.3075,-0.0394,0.8329,-1.2371,-0.0156,1.0297,-1.3849,-0.3314,0.9009,-1.2963,-0.2846,0.8087,-1.5848,0.0133,0.61,-1.7089,-0.0257,0.9335,-1.7336,-0.058,1.0318,-1.3274,0.016,0.6081,-1.5117,0.0527,0.8486,-1.5475,0.0614,0.706,-1.8109,0.0107,0.6638,-2.1115,-0.0035,0.8445,-1.8363,0.1333,0.6318,-1.8691,0.0801,0.6489,-1.7441,-0.0794,0.5057,-1.9823,0.275,0.6623,-2.1189,0.158,0.7562,-2.4914,0.3998,0.5638,-3.0511,0.3897,0.5745,-3.0798,0.6048,0.5765,-3.0882,0.6237,0.6096,-3.7957,0.5941,0.8239,-3.9313,0.5305,0.8857,-3.9466,0.5312,0.929,-4.0328,0.4107,0.9868,-4.163,0.2907,1.0513,0.146,0.0361,2.318,-0.3513,-0.0543,2.1638,-0.2758,-0.0795,2.1884,-0.3197,-0.1192,1.9254,-0.4983,-0.0495,1.7347,-0.4515,0.0522,1.964,-0.4362,0.0679,2.0673,-1.1703,-0.2031,1.8383,-0.6994,-0.0089,1.1736,-0.6835,0.0973,1.1212,-0.79,0.0973,1.1543,-0.7958,-0.1041,0.991,-0.8646,-0.1679,0.9715,-0.6198,-0.1397,0.7957,-0.9525,-0.1554,1.0094,-0.9519,-0.1575,1.0104,-0.5876,-0.0175,0.9578,-0.5866,-0.0195,0.9572,-0.5888,-0.0195,0.958,-0.8841,0.2508,1.1431,-0.8077,0.2316,1.1243,-1.3781,-0.0567,1.3436,-0.977,-0.1415,1.0219,-1.3812,-0.1461,1.26,-0.9451,0.0164,1.202,-0.9464,0.014,1.2024,-1.281,-0.0971,1.059,-1.3449,-0.2901,0.8029,-1.5178,0.0248,0.9111,-1.5167,0.0231,0.9108,-0.1728,0.0429,2.0004,-0.4614,0.1873,1.958,-0.4595,0.184,1.9579,-0.7401,0.1808,1.1273,-0.9532,-0.1575,1.0085,-0.7878,-0.0682,1.0428,-0.6816,0.0499,1.3655,-0.944,0.014,1.2011,-1.5206,-0.065,0.7356,-1.5188,0.0231,0.9107,-1.7987,0.0798,0.6313,-0.2961,-0.0995,1.9572,-0.5975,-0.1323,2.2036,-0.2961,-0.0223,1.9572,-0.2395,0.0019,2.1516,-0.4302,0.0221,1.8101,-0.8179,0.0032,2.148,-0.4302,0.1172,1.8101,-0.3746,0.164,2.0786,-0.4954,-0.1101,1.7323,-0.9687,-0.1223,2.1533,-0.4366,-0.0246,1.7219,-0.4999,0.0616,1.7179,-0.5491,-0.0242,1.7568,-0.4954,0.0043,1.7323,-0.4345,0.0689,2.0674,-0.5404,0.0025,1.6106,-1.0509,-0.0307,2.0486,-0.4633,0.184,1.958,-0.5404,0.1292,1.6106,-0.4614,0.1851,1.958,-0.6691,-0.1394,1.4343,-1.1713,-0.202,1.8367,-0.6691,-0.0091,1.4343,-0.5683,0.0261,1.7512,-0.7379,0.0183,1.1343,-1.1399,-0.042,1.4448,-0.7379,0.1251,1.1343,-0.6478,0.1467,1.3778,-0.6485,-0.1191,0.7658,-0.9525,-0.1568,1.0094,-0.6485,-0.0402,0.7658,-0.5877,-0.0189,0.9577,-0.7295,-0.09,1.1556,-1.0714,-0.0865,1.4214,-0.7295,-0.0064,1.1556,-0.6804,0.0506,1.3653,-1.0095,-0.1169,0.985,-1.3805,-0.1453,1.2612,-1.0095,-0.0234,0.985,-0.9452,0.0148,1.2018,-1.2699,-0.0941,0.8215,-1.5878,-0.1488,1.0837,-1.2699,-0.0198,0.8215,-1.2382,-0.015,1.0297,-1.5469,-0.0464,0.7085,-1.8536,-0.1064,0.9632,-1.5469,0.025,0.7085,-1.5177,0.0236,0.9109,-1.8349,0.0285,0.6374,-2.1115,-0.0047,0.8445,-1.8349,0.098,0.6374,-1.788,0.1168,0.8001],
 vr:[[0, 1666], [1666, 2383], [2383, 2847], [2847, 3616], [3616, 4076], [4076, 4899], [4899, 6017]],
 fr:[[0, 2104], [2104, 3216], [3216, 4104], [4104, 5260], [5260, 6140], [6140, 7344], [7344, 9260]],
 f:[[0,1,2,0],[0,2,3,0],[1,4,5,0],[1,5,2,0],[6,8,9,0],[6,9,7,0],[11,13,14,0],[11,14,12,0],[15,17,18,0],[15,18,16,0],[17,19,20,0],[17,20,18,0],[21,23,24,0],[21,24,22,0],[25,26,1,0],[25,1,0,0],[26,27,4,0],[26,4,1,0],[29,30,10,0],[29,10,8,0],[35,36,19,0],[35,19,17,0],[40,41,28,0],[40,28,27,0],[41,42,29,0],[41,29,28,0],[45,46,32,0],[45,32,31,0],[47,48,34,0],[47,34,33,0],[49,50,36,0],[49,36,35,0],[50,51,37,0],[50,37,36,0],[59,60,39,0],[59,39,38,0],[60,61,40,0],[60,40,39,0],[62,63,42,0],[62,42,41,0],[63,64,43,0],[63,43,42,0],[65,66,45,0],[65,45,44,0],[68,69,49,0],[68,49,48,0],[70,71,53,0],[70,53,52,0],[72,73,55,0],[72,55,54,0],[74,75,57,0],[74,57,56,0],[75,76,58,0],[75,58,57,0],[78,79,61,0],[78,61,60,0],[82,83,66,0],[82,66,65,0],[86,87,68,0],[86,68,67,0],[93,94,72,0],[93,72,71,0],[95,96,75,0],[95,75,74,0],[97,98,77,0],[97,77,76,0],[100,101,80,0],[100,80,79,0],[102,103,82,0],[102,82,81,0],[103,104,83,0],[103,83,82,0],[104,105,84,0],[104,84,83,0],[106,107,86,0],[106,86,85,0],[108,109,89,0],[108,89,88,0],[110,111,91,0],[110,91,90,0],[111,112,92,0],[111,92,91,0],[112,113,93,0],[112,93,92,0],[113,114,94,0],[113,94,93,0],[115,116,96,0],[115,96,95,0],[117,118,98,0],[117,98,97,0],[120,121,100,0],[120,100,99,0],[126,127,106,0],[126,106,105,0],[130,131,114,0],[130,114,113,0],[137,138,120,0],[137,120,119,0],[138,139,121,0],[138,121,120,0],[139,140,122,0],[139,122,121,0],[140,141,123,0],[140,123,122,0],[143,144,125,0],[143,125,124,0],[144,145,126,0],[144,126,125,0],[145,146,127,0],[145,127,126,0],[151,152,129,0],[151,129,128,0],[153,154,132,0],[153,132,131,0],[154,155,133,0],[154,133,132,0],[156,157,135,0],[156,135,134,0],[157,158,136,0],[157,136,135,0],[159,160,138,0],[159,138,137,0],[161,162,143,0],[161,143,142,0],[162,163,144,0],[162,144,143,0],[163,164,145,0],[163,145,144,0],[164,165,146,0],[164,146,145,0],[166,167,148,0],[166,148,147,0],[167,168,149,0],[167,149,148,0],[169,170,151,0],[169,151,150,0],[176,177,156,0],[176,156,155,0],[178,179,160,0],[178,160,159,0],[183,184,162,0],[183,162,161,0],[184,185,163,0],[184,163,162,0],[187,188,166,0],[187,166,165,0],[189,190,169,0],[189,169,168,0],[190,191,170,0],[190,170,169,0],[192,193,172,0],[192,172,171,0],[193,194,173,0],[193,173,172,0],[195,196,175,0],[195,175,174,0],[196,197,176,0],[196,176,175,0],[197,198,177,0],[197,177,176,0],[200,201,180,0],[200,180,179,0],[201,202,181,0],[201,181,180,0],[202,203,182,0],[202,182,181,0],[204,205,187,0],[204,187,186,0],[206,207,191,0],[206,191,190,0],[209,210,200,0],[209,200,199,0],[213,214,208,0],[213,208,207,0],[217,218,210,0],[217,210,209,0],[218,219,211,0],[218,211,210,0],[219,220,212,0],[219,212,211,0],[232,233,216,0],[232,216,215,0],[239,240,222,0],[239,222,221,0],[241,242,224,0],[241,224,223,0],[244,245,226,0],[244,226,225,0],[246,247,228,0],[246,228,227,0],[248,249,230,0],[248,230,229,0],[249,250,231,0],[249,231,230,0],[251,252,233,0],[251,233,232,0],[253,235,217,0],[253,217,234,0],[254,255,237,0],[254,237,236,0],[255,256,238,0],[255,238,237,0],[257,258,240,0],[257,240,239,0],[259,260,244,0],[259,244,243,0],[261,262,248,0],[261,248,247,0],[262,263,249,0],[262,249,248,0],[264,265,252,0],[264,252,251,0],[265,266,253,0],[265,253,252,0],[32,267,268,0],[32,268,13,0],[33,269,270,0],[33,270,271,0],[38,272,273,0],[38,273,25,0],[40,274,275,0],[40,275,27,0],[44,276,277,0],[44,277,278,0],[45,279,280,0],[45,280,31,0],[63,281,282,0],[63,282,42,0],[283,284,285,0],[283,285,286,0],[81,287,288,0],[81,288,64,0],[85,289,290,0],[85,290,283,0],[101,291,292,0],[101,292,80,0],[102,293,294,0],[102,294,81,0],[119,295,296,0],[119,296,297,0],[124,298,299,0],[124,299,103,0],[126,300,301,0],[126,301,105,0],[302,303,304,0],[302,304,107,0],[138,305,306,0],[138,306,120,0],[141,307,308,0],[141,308,123,0],[142,309,310,0],[142,310,311,0],[147,312,313,0],[147,313,302,0],[148,314,315,0],[148,315,316,0],[317,318,319,0],[317,319,141,0],[162,320,321,0],[162,321,143,0],[179,322,323,0],[179,323,160,0],[180,324,325,0],[180,325,326,0],[203,327,328,0],[203,328,182,0],[210,329,330,0],[210,330,200,0],[331,332,333,0],[331,333,334,0],[218,335,336,0],[218,336,210,0],[221,337,338,0],[221,338,331,0],[222,339,340,0],[222,340,341,0],[342,343,344,0],[342,344,218,0],[255,345,346,0],[255,346,237,0],[258,347,348,0],[258,348,240,0],[349,350,351,0],[349,351,242,0],[352,354,353,0],[355,357,356,0],[355,358,357,0],[359,361,360,0],[362,363,364,0],[365,366,367,0],[368,370,369,0],[371,373,372,0],[374,375,376,0],[377,378,379,0],[377,380,378,0],[381,382,383,0],[384,387,386,0],[384,385,387,0],[388,389,390,0],[388,392,391,0],[388,390,392,0],[393,394,395,0],[393,396,394,0],[397,398,399,0],[400,403,401,0],[400,402,404,0],[405,406,407,0],[408,410,409,0],[411,414,412,0],[411,413,415,0],[416,419,417,0],[416,418,420,0],[421,422,423,0],[421,424,422,0],[425,426,427,0],[425,427,428,0],[429,432,431,0],[429,430,432,0],[433,435,434,0],[433,436,435,0],[437,440,438,0],[437,439,441,0],[442,444,443,0],[445,446,447,0],[448,451,449,0],[448,452,451,0],[448,450,452,0],[453,455,454,0],[456,458,457,0],[456,459,458,0],[460,463,462,0],[460,461,463,0],[464,467,465,0],[464,466,468,0],[469,470,471,0],[472,473,474,0],[472,475,473,0],[476,477,478,0],[479,481,480,0],[482,483,484,0],[485,487,486,0],[488,489,490,0],[488,492,491,0],[488,490,492,0],[493,494,495,0],[493,495,496,0],[497,500,498,0],[497,499,501,0],[502,503,504,0],[502,506,505,0],[507,509,508,0],[510,511,512,0],[513,514,515,0],[513,515,516,0],[517,519,518,0],[520,521,522,0],[520,523,521,0],[524,527,525,0],[524,526,528,0],[529,531,530,0],[532,533,534,0],[535,536,537,0],[535,538,536,0],[539,542,541,0],[539,540,542,0],[543,544,545,0],[546,548,547,0],[546,549,548,0],[550,551,552,0],[553,554,555,0],[556,557,558,0],[559,562,560,0],[559,563,562,0],[559,561,563,0],[564,567,565,0],[564,568,567,0],[564,566,568,0],[569,570,571,0],[572,573,574,0],[575,577,576,0],[578,580,579,0],[578,581,580,0],[582,584,583,0],[585,587,586,0],[588,590,589,0],[591,593,592,0],[594,597,595,0],[594,596,598,0],[599,600,601,0],[599,603,602,0],[599,601,603,0],[604,605,606,0],[604,606,607,0],[608,609,610,0],[608,610,611,0],[612,613,614,0],[612,616,615,0],[617,618,619,0],[617,619,620,0],[621,623,622,0],[624,625,626,0],[624,626,627,0],[628,629,630,0],[631,633,632,0],[634,635,636,0],[637,638,639,0],[640,641,642,0],[640,644,643,0],[640,642,644,0],[645,646,647,0],[648,650,649,0],[651,653,652,0],[651,654,653,0],[655,656,657,0],[655,658,656,0],[659,660,661,0],[662,664,663,0],[665,667,666,0],[668,670,669,0],[671,673,672,0],[674,675,676,0],[674,677,675,0],[678,680,679,0],[681,682,683,0],[684,686,685,0],[687,690,688,0],[687,689,691,0],[692,695,693,0],[692,694,696,0],[697,698,699,0],[700,701,702,0],[703,704,705,0],[703,707,706,0],[708,709,710,0],[708,711,709,0],[708,712,711,0],[713,716,715,0],[713,714,716,0],[717,720,718,0],[717,719,721,0],[722,724,723,0],[725,726,727,0],[725,728,726,0],[725,727,729,0],[730,732,731,0],[733,736,734,0],[733,737,736,0],[733,735,737,0],[738,740,739,0],[741,744,742,0],[741,743,745,0],[746,747,748,0],[749,752,751,0],[749,750,752,0],[753,754,755,0],[753,755,756,0],[757,759,758,0],[760,761,762,0],[763,765,764,0],[766,767,768,0],[769,770,771,0],[772,774,773,0],[772,775,774,0],[776,777,778,0],[779,782,780,0],[779,781,783,0],[784,785,786,0],[787,788,789,0],[787,789,790,0],[791,792,793,0],[794,796,795,0],[797,798,799,0],[800,801,802,0],[800,802,803,0],[804,807,806,0],[804,805,807,0],[808,810,809,0],[811,814,813,0],[811,812,814,0],[815,817,816,0],[818,819,820,0],[821,823,822,0],[824,825,826,0],[827,828,829,0],[827,829,830,0],[831,833,832,0],[834,836,835,0],[837,838,839,0],[840,841,842,0],[843,844,845,0],[843,845,846,0],[847,848,849,0],[847,851,850,0],[852,853,854,0],[852,855,853,0],[852,856,855,0],[857,859,858,0],[860,862,861,0],[863,864,865,0],[866,867,868,0],[869,871,870,0],[872,873,874,0],[875,876,877,0],[878,879,880,0],[881,884,883,0],[881,882,884,0],[885,887,886,0],[888,890,889,0],[888,891,890,0],[892,894,893,0],[895,897,896,0],[898,900,899,0],[901,904,902,0],[901,903,905,0],[4,6,7,1],[4,7,5,1],[10,907,908,1],[10,908,906,1],[13,909,910,1],[13,910,14,1],[909,271,911,1],[909,911,910,1],[271,15,16,1],[271,16,911,1],[19,912,913,1],[19,913,20,1],[912,21,22,1],[912,22,913,1],[914,916,917,1],[914,917,915,1],[916,918,919,1],[916,919,917,1],[918,920,921,1],[918,921,919,1],[920,922,923,1],[920,923,921,1],[925,0,3,1],[925,3,926,1],[28,29,8,1],[28,8,6,1],[30,278,907,1],[30,907,10,1],[928,929,23,1],[928,23,21,1],[933,934,924,1],[933,924,922,1],[935,25,0,1],[935,0,925,1],[38,39,26,1],[38,26,25,1],[39,40,27,1],[39,27,26,1],[286,47,33,1],[286,33,927,1],[936,52,929,1],[936,929,928,1],[52,53,930,1],[52,930,929,1],[53,54,931,1],[53,931,930,1],[54,55,932,1],[54,932,931,1],[937,38,25,1],[937,25,935,1],[283,67,47,1],[283,47,286,1],[67,68,48,1],[67,48,47,1],[69,939,50,1],[69,50,49,1],[939,940,51,1],[939,51,50,1],[71,72,54,1],[71,54,53,1],[80,943,63,1],[80,63,62,1],[84,85,283,1],[84,283,938,1],[85,86,67,1],[85,67,283,1],[91,92,70,1],[91,70,941,1],[96,97,76,1],[96,76,75,1],[98,942,59,1],[98,59,77,1],[945,102,81,1],[945,81,943,1],[107,946,87,1],[107,87,86,1],[946,108,88,1],[946,88,87,1],[109,110,90,1],[109,90,89,1],[947,115,95,1],[947,95,944,1],[116,117,97,1],[116,97,96,1],[118,297,942,1],[118,942,98,1],[949,128,110,1],[949,110,109,1],[129,950,112,1],[129,112,111,1],[950,130,113,1],[950,113,112,1],[134,135,117,1],[134,117,116,1],[135,136,118,1],[135,118,117,1],[146,147,302,1],[146,302,127,1],[148,149,948,1],[148,948,316,1],[951,952,130,1],[951,130,950,1],[160,326,139,1],[160,139,138,1],[953,317,141,1],[953,141,140,1],[317,161,142,1],[317,142,141,1],[172,173,952,1],[172,952,951,1],[174,175,154,1],[174,154,153,1],[175,176,155,1],[175,155,154,1],[954,955,158,1],[954,158,157,1],[955,159,137,1],[955,137,158,1],[179,180,326,1],[179,326,160,1],[180,181,953,1],[180,953,326,1],[181,182,317,1],[181,317,953,1],[199,200,179,1],[199,179,178,1],[960,204,186,1],[960,186,185,1],[961,962,956,1],[961,956,188,1],[962,963,189,1],[962,189,956,1],[207,208,192,1],[207,192,191,1],[208,964,193,1],[208,193,192,1],[969,970,957,1],[969,957,198,1],[971,199,178,1],[971,178,958,1],[210,211,201,1],[210,201,200,1],[211,212,202,1],[211,202,201,1],[212,972,203,1],[212,203,202,1],[331,341,959,1],[331,959,334,1],[341,973,960,1],[341,960,959,1],[975,976,961,1],[975,961,205,1],[977,978,965,1],[977,965,964,1],[979,980,967,1],[979,967,966,1],[980,981,968,1],[980,968,967,1],[215,216,970,1],[215,970,969,1],[982,209,199,1],[982,199,971,1],[983,221,331,1],[983,331,972,1],[221,222,341,1],[221,341,331,1],[224,984,975,1],[224,975,974,1],[984,225,976,1],[984,976,975,1],[229,230,214,1],[229,214,213,1],[986,987,980,1],[986,980,979,1],[235,342,218,1],[235,218,217,1],[342,236,219,1],[342,219,218,1],[238,239,221,1],[238,221,983,1],[240,241,223,1],[240,223,222,1],[242,243,984,1],[242,984,224,1],[243,244,225,1],[243,225,984,1],[245,246,227,1],[245,227,226,1],[247,248,229,1],[247,229,228,1],[989,990,986,1],[989,986,985,1],[992,251,232,1],[992,232,988,1],[256,257,239,1],[256,239,238,1],[260,994,245,1],[260,245,244,1],[263,995,250,1],[263,250,249,1],[995,996,989,1],[995,989,250,1],[996,997,990,1],[996,990,989,1],[997,998,991,1],[997,991,990,1],[998,999,992,1],[998,992,991,1],[999,264,251,1],[999,251,992,1],[266,993,235,1],[266,235,253,1],[1000,27,4,1],[1000,4,1001,1],[1002,29,8,1],[1002,8,1003,1],[1004,30,10,1],[1004,10,1005,1],[1006,44,278,1],[1006,278,1007,1],[1008,286,927,1],[1008,927,1009,1],[1010,47,33,1],[1010,33,1011,1],[281,64,43,1],[281,43,282,1],[1012,65,44,1],[1012,44,1013,1],[1014,66,45,1],[1014,45,1015,1],[1016,69,49,1],[1016,49,1017,1],[1018,79,61,1],[1018,61,1019,1],[1020,80,62,1],[1020,62,1021,1],[1022,85,283,1],[1022,283,1023,1],[289,86,67,1],[289,67,290,1],[1024,100,79,1],[1024,79,1025,1],[293,103,82,1],[293,82,294,1],[1026,106,85,1],[1026,85,1027,1],[1028,141,123,1],[1028,123,1029,1],[309,143,124,1],[309,124,310,1],[1030,147,302,1],[1030,302,1031,1],[1032,326,139,1],[1032,139,1033,1],[1034,953,140,1],[1034,140,1035,1],[318,161,142,1],[318,142,319,1],[1036,165,146,1],[1036,146,1037,1],[1038,185,163,1],[1038,163,1039,1],[1040,188,166,1],[1040,166,1041,1],[327,334,183,1],[327,183,328,1],[1042,961,188,1],[1042,188,1043,1],[337,222,341,1],[337,341,338,1],[1044,224,974,1],[1044,974,1045,1],[1046,984,975,1],[1046,975,1047,1],[1048,225,976,1],[1048,976,1049,1],[1050,241,223,1],[1050,223,1051,1],[1052,242,224,1],[1052,224,1053,1],[347,1054,241,1],[347,241,348,1],[352,1055,1056,1],[355,1057,358,1],[1058,1059,1060,1],[362,1061,363,1],[368,1062,370,1],[371,1063,373,1],[1064,1065,1066,1],[377,1067,380,1],[377,379,1067,1],[1068,1069,1070,1],[381,383,1071,1],[384,1072,385,1],[393,1073,396,1],[397,1075,1074,1],[397,399,1075,1],[400,404,403,1],[1076,1077,1078,1],[1079,1080,1081,1],[408,1082,410,1],[411,412,413,1],[411,415,414,1],[421,423,1083,1],[1084,1085,1086,1],[1084,1088,1087,1],[1084,1086,1088,1],[429,1089,430,1],[433,1090,436,1],[437,441,440,1],[453,1091,455,1],[456,457,1092,1],[1093,1094,1095,1],[1093,1095,1096,1],[464,468,467,1],[469,1097,470,1],[469,471,1098,1],[472,1099,475,1],[479,1101,481,1],[479,1100,1101,1],[1102,1103,1104,1],[485,1105,1106,1],[485,1106,487,1],[493,496,1107,1],[497,498,499,1],[1108,1111,1110,1],[1108,1109,1111,1],[502,504,506,1],[507,1112,509,1],[510,1113,511,1],[510,512,1114,1],[513,516,1115,1],[1116,1117,1118,1],[517,1119,1120,1],[520,1121,523,1],[520,522,1121,1],[1122,1124,1123,1],[529,1125,531,1],[1126,1128,1127,1],[543,1130,1129,1],[1131,1132,1133,1],[1131,1133,1134,1],[559,560,561,1],[1135,1136,1137,1],[1135,1137,1138,1],[575,1139,577,1],[578,1140,581,1],[582,1141,1142,1],[585,586,1143,1],[1144,1146,1145,1],[1147,1148,1149,1],[608,611,1150,1],[1151,1152,1153,1],[617,620,1154,1],[1155,1156,1157,1],[1158,1159,1160,1],[1161,1163,1162,1],[645,1165,1164,1],[645,647,1165,1],[648,1166,650,1],[1167,1169,1168,1],[659,1170,660,1],[659,661,1171,1],[1172,1173,1174,1],[1175,1178,1177,1],[1175,1176,1178,1],[1179,1180,1181,1],[1179,1183,1182,1],[665,666,1184,1],[665,1184,1185,1],[674,1186,677,1],[674,676,1186,1],[1187,1188,1189,1],[1187,1191,1190,1],[684,685,1192,1],[684,1192,1193,1],[1194,1196,1195,1],[687,688,689,1],[708,710,712,1],[717,721,720,1],[1197,1198,1199,1],[1197,1201,1200,1],[738,1202,740,1],[741,745,744,1],[746,1204,1203,1],[757,1205,1206,1],[1207,1208,1209,1],[1207,1211,1210,1],[760,762,1212,1],[763,1213,765,1],[1214,1215,1216,1],[766,1217,767,1],[769,771,1218,1],[772,1219,775,1],[1220,1221,1222,1],[1220,1224,1223,1],[1220,1222,1224,1],[779,783,782,1],[784,1226,1225,1],[1227,1228,1229,1],[1227,1231,1230,1],[1232,1233,1234,1],[1232,1236,1235,1],[1232,1234,1236,1],[797,1238,1237,1],[808,1240,810,1],[808,1239,1240,1],[815,1241,817,1],[1242,1244,1243,1],[818,1245,819,1],[821,1246,1247,1],[1248,1249,1250,1],[831,1251,833,1],[1252,1253,1254,1],[1255,1256,1257,1],[1258,1259,1260,1],[840,1262,1261,1],[840,842,1262,1],[843,846,1263,1],[847,849,851,1],[852,854,856,1],[857,1264,1265,1],[857,1265,859,1],[860,861,1266,1],[860,1266,1267,1],[1268,1271,1270,1],[1268,1269,1271,1],[863,865,1272,1],[869,1273,871,1],[1274,1275,1276,1],[1274,1278,1277,1],[1274,1276,1278,1],[878,880,1279,1],[1280,1282,1281,1],[888,1283,891,1],[892,1284,1285,1],[8,10,906,2],[8,906,9,2],[907,11,12,2],[907,12,908,2],[23,914,915,2],[23,915,24,2],[278,31,11,2],[278,11,907,2],[31,32,13,2],[31,13,11,2],[32,927,909,2],[32,909,13,2],[927,33,271,2],[927,271,909,2],[33,34,15,2],[33,15,271,2],[34,35,17,2],[34,17,15,2],[37,928,21,2],[37,21,912,2],[931,932,918,2],[931,918,916,2],[932,1286,920,2],[932,920,918,2],[1286,933,922,2],[1286,922,920,2],[42,43,30,2],[42,30,29,2],[43,44,278,2],[43,278,30,2],[46,286,927,2],[46,927,32,2],[51,936,928,2],[51,928,37,2],[57,58,934,2],[57,934,933,2],[58,937,935,2],[58,935,934,2],[61,62,41,2],[61,41,40,2],[938,283,286,2],[938,286,46,2],[941,70,52,2],[941,52,936,2],[73,74,56,2],[73,56,55,2],[77,59,38,2],[77,38,937,2],[83,84,938,2],[83,938,66,2],[89,90,940,2],[89,940,939,2],[90,91,941,2],[90,941,940,2],[94,944,73,2],[94,73,72,2],[944,95,74,2],[944,74,73,2],[297,99,78,2],[297,78,942,2],[101,945,943,2],[101,943,80,2],[121,122,101,2],[121,101,100,2],[123,311,102,2],[123,102,945,2],[311,124,103,2],[311,103,102,2],[124,125,104,2],[124,104,103,2],[127,302,107,2],[127,107,106,2],[316,948,108,2],[316,108,946,2],[948,949,109,2],[948,109,108,2],[128,129,111,2],[128,111,110,2],[131,132,947,2],[131,947,114,2],[132,133,115,2],[132,115,947,2],[133,134,116,2],[133,116,115,2],[136,119,297,2],[136,297,118,2],[141,142,311,2],[141,311,123,2],[147,148,316,2],[147,316,302,2],[149,150,949,2],[149,949,948,2],[952,153,131,2],[952,131,130,2],[155,156,134,2],[155,134,133,2],[158,137,119,2],[158,119,136,2],[165,166,147,2],[165,147,146,2],[170,171,152,2],[170,152,151,2],[177,954,157,2],[177,157,156,2],[185,186,164,2],[185,164,163,2],[186,187,165,2],[186,165,164,2],[188,956,167,2],[188,167,166,2],[198,957,954,2],[198,954,177,2],[957,958,955,2],[957,955,954,2],[958,178,159,2],[958,159,955,2],[203,334,183,2],[203,183,182,2],[205,961,188,2],[205,188,187,2],[963,206,190,2],[963,190,189,2],[964,965,194,2],[964,194,193,2],[965,966,195,2],[965,195,194,2],[966,967,196,2],[966,196,195,2],[967,968,197,2],[967,197,196,2],[968,969,198,2],[968,198,197,2],[970,971,958,2],[970,958,957,2],[972,331,334,2],[972,334,203,2],[973,974,204,2],[973,204,960,2],[974,975,205,2],[974,205,204,2],[976,1287,962,2],[976,962,961,2],[1287,1288,963,2],[1287,963,962,2],[1289,213,207,2],[1289,207,206,2],[978,979,966,2],[978,966,965,2],[981,215,969,2],[981,969,968,2],[216,982,971,2],[216,971,970,2],[220,983,972,2],[220,972,212,2],[222,223,973,2],[222,973,341,2],[223,224,974,2],[223,974,973,2],[225,226,1287,2],[225,1287,976,2],[226,227,1288,2],[226,1288,1287,2],[227,228,1289,2],[227,1289,1288,2],[228,229,213,2],[228,213,1289,2],[230,231,977,2],[230,977,214,2],[988,232,215,2],[988,215,981,2],[233,234,982,2],[233,982,216,2],[234,217,209,2],[234,209,982,2],[236,237,220,2],[236,220,219,2],[237,238,983,2],[237,983,220,2],[991,992,988,2],[991,988,987,2],[252,253,234,2],[252,234,233,2],[993,1290,342,2],[993,342,235,2],[1290,254,236,2],[1290,236,342,2],[258,1054,241,2],[258,241,240,2],[1054,349,242,2],[1054,242,241,2],[1291,261,247,2],[1291,247,246,2],[29,1004,1005,2],[29,1005,8,2],[39,1292,1293,2],[39,1293,26,2],[43,1006,1007,2],[43,1007,30,2],[286,1010,1011,2],[286,1011,927,2],[61,1294,1295,2],[61,1295,40,2],[65,1014,1015,2],[65,1015,44,2],[83,1296,1297,2],[83,1297,66,2],[86,1298,1299,2],[86,1299,67,2],[105,1026,1027,2],[105,1027,84,2],[106,1300,1301,2],[106,1301,85,2],[311,1302,1303,2],[311,1303,102,2],[316,1304,1305,2],[316,1305,946,2],[139,1306,1307,2],[139,1307,121,2],[146,1030,1031,2],[146,1031,127,2],[160,1032,1033,2],[160,1033,138,2],[953,1308,1309,2],[953,1309,140,2],[183,1310,1311,2],[183,1311,161,2],[185,1312,1313,2],[185,1313,163,2],[187,1040,1041,2],[187,1041,165,2],[201,1314,1315,2],[201,1315,180,2],[202,1316,1317,2],[202,1317,181,2],[205,1042,1043,2],[205,1043,187,2],[973,1318,1319,2],[973,1319,960,2],[974,1320,1321,2],[974,1321,204,2],[225,1322,1323,2],[225,1323,976,2],[237,1324,1325,2],[237,1325,220,2],[241,1052,1053,2],[241,1053,223,2],[254,1326,1327,2],[254,1327,236,2],[352,353,1055,2],[352,1056,354,2],[355,356,1057,2],[1058,1060,1328,2],[359,1330,361,2],[359,1329,1330,2],[362,364,1331,2],[368,1332,1062,2],[371,1333,1063,2],[1064,1334,1065,2],[1064,1066,1335,2],[374,1337,1336,2],[374,376,1337,2],[1338,1339,1340,2],[1338,1341,1339,2],[1338,1342,1341,2],[1338,1340,1342,2],[1068,1343,1069,2],[393,395,1073,2],[400,401,402,2],[1076,1078,1344,2],[405,1346,1345,2],[405,407,1346,2],[1079,1347,1080,2],[1079,1081,1348,2],[1349,1350,1351,2],[1349,1352,1350,2],[1349,1353,1352,2],[1349,1351,1353,2],[416,420,419,2],[425,428,1354,2],[429,431,1089,2],[437,438,439,2],[442,443,1355,2],[442,1356,444,2],[442,1355,1356,2],[1357,1358,1359,2],[1357,1361,1360,2],[1357,1359,1361,2],[448,449,450,2],[456,1092,459,2],[460,1362,461,2],[460,462,1362,2],[1093,1363,1094,2],[464,465,466,2],[472,474,1099,2],[476,1365,1364,2],[476,478,1365,2],[1102,1366,1103,2],[1102,1367,1366,2],[1102,1104,1367,2],[482,1369,1368,2],[482,484,1369,2],[1108,1370,1109,2],[513,1115,514,2],[1116,1372,1371,2],[1116,1118,1372,2],[517,1120,519,2],[1373,1374,1375,2],[1373,1377,1376,2],[1373,1375,1377,2],[1122,1378,1379,2],[1122,1379,1124,2],[529,1380,1125,2],[532,1381,533,2],[535,1382,538,2],[535,537,1382,2],[1126,1383,1384,2],[1126,1384,1128,2],[539,1385,540,2],[543,545,1130,2],[546,547,1386,2],[546,1386,549,2],[550,552,1387,2],[553,1389,1388,2],[553,555,1389,2],[556,1390,557,2],[556,1391,1390,2],[556,558,1391,2],[1131,1392,1132,2],[564,565,566,2],[1135,1138,1393,2],[1394,1397,1395,2],[1394,1396,1398,2],[569,1400,1399,2],[569,571,1400,2],[572,1402,1401,2],[575,1403,1139,2],[578,579,1140,2],[1404,1405,1406,2],[582,1142,584,2],[585,1407,587,2],[585,1143,1407,2],[588,1408,590,2],[591,1409,593,2],[1144,1410,1411,2],[1144,1411,1146,2],[599,602,600,2],[612,615,613,2],[612,614,616,2],[1151,1412,1152,2],[1151,1153,1413,2],[621,1414,623,2],[628,1416,1415,2],[631,1417,1418,2],[631,1418,633,2],[634,1419,635,2],[1155,1420,1156,2],[1155,1157,1421,2],[1158,1423,1422,2],[1158,1160,1423,2],[1161,1424,1163,2],[637,639,1425,2],[651,1426,654,2],[655,1427,658,2],[655,657,1427,2],[1167,1428,1169,2],[1172,1430,1429,2],[1175,1177,1431,2],[662,1433,664,2],[662,1432,1433,2],[1179,1182,1180,2],[1179,1181,1183,2],[665,1185,667,2],[668,669,1434,2],[668,1434,1435,2],[671,672,1436,2],[671,1437,673,2],[1187,1190,1188,2],[1187,1189,1191,2],[678,1438,1439,2],[678,1439,680,2],[681,683,1440,2],[684,1193,686,2],[1194,1441,1196,2],[687,691,690,2],[692,696,695,2],[1442,1443,1444,2],[1442,1445,1443,2],[1442,1444,1446,2],[700,702,1447,2],[703,705,707,2],[722,1448,724,2],[725,729,728,2],[1197,1199,1201,2],[730,1449,1450,2],[738,1451,1202,2],[746,748,1204,2],[749,751,1452,2],[757,758,1205,2],[1207,1209,1211,2],[766,1453,1217,2],[766,768,1453,2],[772,773,1219,2],[776,1455,1454,2],[779,780,781,2],[784,1225,785,2],[784,786,1226,2],[787,1456,788,2],[787,790,1456,2],[1227,1230,1228,2],[1227,1229,1231,2],[791,1458,1457,2],[791,793,1458,2],[794,795,1459,2],[794,1460,796,2],[797,799,1238,2],[808,809,1239,2],[815,1461,1241,2],[1242,1462,1463,2],[1242,1243,1462,2],[1242,1463,1244,2],[1248,1465,1464,2],[1248,1250,1465,2],[824,1466,825,2],[827,1467,828,2],[827,830,1467,2],[1468,1469,1470,2],[1468,1470,1471,2],[831,1472,1251,2],[831,832,1472,2],[834,835,1473,2],[834,1473,1474,2],[837,1475,838,2],[837,839,1476,2],[1252,1477,1253,2],[1252,1478,1477,2],[1252,1254,1478,2],[1255,1480,1479,2],[1255,1257,1480,2],[1258,1260,1481,2],[1482,1483,1484,2],[860,1267,862,2],[1268,1485,1269,2],[1486,1487,1488,2],[866,1489,867,2],[866,1490,1489,2],[872,1492,1491,2],[1493,1494,1495,2],[1493,1497,1496,2],[1493,1495,1497,2],[875,1498,876,2],[875,1499,1498,2],[875,877,1499,2],[881,1500,882,2],[885,1501,1502,2],[885,1502,887,2],[1280,1503,1282,2],[895,896,1504,2],[895,1504,1505,2],[898,1506,1507,2],[898,899,1506,2],[898,1507,900,2],[901,902,903,2],[922,924,1508,3],[922,1508,923,3],[924,925,926,3],[924,926,1508,3],[27,28,6,3],[27,6,4,3],[36,37,912,3],[36,912,19,3],[929,930,914,3],[929,914,23,3],[930,931,916,3],[930,916,914,3],[934,935,925,3],[934,925,924,3],[44,45,31,3],[44,31,278,3],[48,49,35,3],[48,35,34,3],[55,56,1286,3],[55,1286,932,3],[56,57,933,3],[56,933,1286,3],[64,65,44,3],[64,44,43,3],[66,938,46,3],[66,46,45,3],[940,941,936,3],[940,936,51,3],[76,77,937,3],[76,937,58,3],[942,78,60,3],[942,60,59,3],[79,80,62,3],[79,62,61,3],[943,81,64,3],[943,64,63,3],[81,82,65,3],[81,65,64,3],[87,88,69,3],[87,69,68,3],[88,89,939,3],[88,939,69,3],[92,93,71,3],[92,71,70,3],[99,100,79,3],[99,79,78,3],[105,106,85,3],[105,85,84,3],[114,947,944,3],[114,944,94,3],[119,120,99,3],[119,99,297,3],[122,123,945,3],[122,945,101,3],[125,126,105,3],[125,105,104,3],[302,316,946,3],[302,946,107,3],[142,143,124,3],[142,124,311,3],[150,151,128,3],[150,128,949,3],[152,951,950,3],[152,950,129,3],[326,953,140,3],[326,140,139,3],[168,169,150,3],[168,150,149,3],[171,172,951,3],[171,951,152,3],[173,174,153,3],[173,153,952,3],[182,183,161,3],[182,161,317,3],[956,189,168,3],[956,168,167,3],[191,192,171,3],[191,171,170,3],[194,195,174,3],[194,174,173,3],[334,959,184,3],[334,184,183,3],[959,960,185,3],[959,185,184,3],[1288,1289,206,3],[1288,206,963,3],[214,977,964,3],[214,964,208,3],[231,985,978,3],[231,978,977,3],[985,986,979,3],[985,979,978,3],[987,988,981,3],[987,981,980,3],[250,989,985,3],[250,985,231,3],[990,991,987,3],[990,987,986,3],[349,259,243,3],[349,243,242,3],[994,1291,246,3],[994,246,245,3],[27,1509,1510,3],[27,1510,4,3],[28,1002,1003,3],[28,1003,6,3],[278,1511,1512,3],[278,1512,907,3],[927,1513,1514,3],[927,1514,909,3],[1292,40,27,3],[1292,27,1293,3],[1515,43,30,3],[1515,30,1516,3],[276,45,31,3],[276,31,277,3],[48,1517,1518,3],[48,1518,34,3],[1294,62,41,3],[1294,41,1295,3],[66,1519,1520,3],[66,1520,45,3],[1521,78,60,3],[1521,60,1522,3],[78,1018,1019,3],[78,1019,60,3],[1523,943,63,3],[1523,63,1524,3],[943,1525,1526,3],[943,1526,63,3],[84,1022,1023,3],[84,1023,938,3],[87,1527,1528,3],[87,1528,68,3],[297,1529,1530,3],[297,1530,942,3],[100,1531,1532,3],[100,1532,79,3],[1531,101,80,3],[1531,80,1532,3],[291,945,943,3],[291,943,292,3],[103,1533,1534,3],[103,1534,82,3],[104,1535,1536,3],[104,1536,83,3],[1537,946,87,3],[1537,87,1538,3],[295,120,99,3],[295,99,296,3],[120,1539,1540,3],[120,1540,99,3],[1539,121,100,3],[1539,100,1540,3],[122,1541,1542,3],[122,1542,101,3],[123,1543,1544,3],[123,1544,945,3],[1543,311,102,3],[1543,102,1544,3],[298,125,104,3],[298,104,299,3],[1304,948,108,3],[1304,108,1305,3],[145,1545,1546,3],[145,1546,126,3],[326,1034,1035,3],[326,1035,139,3],[1308,317,141,3],[1308,141,1309,3],[164,1036,1037,3],[164,1037,145,3],[166,1547,1548,3],[166,1548,147,3],[1547,167,148,3],[1547,148,1548,3],[182,1549,1550,3],[182,1550,317,3],[184,1038,1039,3],[184,1039,162,3],[1312,186,164,3],[1312,164,1313,3],[186,1551,1552,3],[186,1552,164,3],[334,1553,1554,3],[334,1554,183,3],[1555,204,186,3],[1555,186,1556,3],[961,1557,1558,3],[961,1558,188,3],[1557,962,956,3],[1557,956,1558,3],[332,341,959,3],[332,959,333,3],[975,1559,1560,3],[975,1560,205,3],[1559,976,961,3],[1559,961,1560,3],[219,1561,1562,3],[219,1562,211,3],[224,1046,1047,3],[224,1047,974,3],[984,1048,1049,3],[984,1049,975,3],[1322,226,1287,3],[1322,1287,1323,3],[1563,239,221,3],[1563,221,1564,3],[239,1565,1566,3],[239,1566,221,3],[240,1050,1051,3],[240,1051,222,3],[1290,1567,1568,3],[1290,1568,342,3],[345,256,238,3],[345,238,346,3],[256,1569,1570,3],[256,1570,238,3],[257,1571,1572,3],[257,1572,239,3],[259,1573,1574,3],[259,1574,243,3],[1575,994,245,3],[1575,245,1576,3],[1058,1328,1577,3],[359,360,1329,3],[365,1578,366,3],[365,367,1579,3],[368,369,1332,3],[371,372,1333,3],[1064,1335,1334,3],[374,1336,375,3],[1068,1580,1343,3],[1068,1070,1580,3],[381,1581,382,3],[381,1071,1581,3],[388,391,389,3],[397,1074,398,3],[1076,1344,1582,3],[1079,1348,1347,3],[408,1583,1082,3],[408,409,1583,3],[416,417,418,3],[421,1083,424,3],[1084,1087,1085,3],[433,434,1090,3],[445,1584,446,3],[445,447,1585,3],[1357,1360,1358,3],[453,1586,1091,3],[453,454,1586,3],[1093,1096,1363,3],[469,1098,1097,3],[476,1364,477,3],[479,480,1100,3],[482,1368,483,3],[488,491,489,3],[493,1107,494,3],[497,501,500,3],[507,1587,1112,3],[510,1114,1113,3],[1116,1371,1117,3],[1373,1376,1374,3],[524,525,526,3],[524,528,527,3],[529,530,1380,3],[532,1588,1381,3],[532,534,1588,3],[1126,1127,1383,3],[539,541,1385,3],[550,1589,551,3],[1131,1134,1392,3],[1135,1393,1136,3],[1394,1395,1396,3],[1394,1398,1397,3],[572,1401,573,3],[572,574,1402,3],[575,576,1403,3],[1404,1590,1405,3],[1404,1406,1591,3],[582,583,1141,3],[588,1592,1408,3],[588,589,1592,3],[591,1593,1409,3],[594,595,596,3],[594,598,597,3],[1144,1145,1410,3],[1147,1594,1148,3],[1147,1149,1595,3],[604,607,1596,3],[621,1597,1414,3],[624,627,1598,3],[628,1415,629,3],[628,630,1416,3],[631,632,1417,3],[634,1599,1419,3],[634,636,1599,3],[1155,1421,1420,3],[1158,1422,1159,3],[1161,1600,1424,3],[1161,1162,1600,3],[637,1601,638,3],[637,1425,1601,3],[645,1164,646,3],[648,1602,1166,3],[651,652,1426,3],[1167,1603,1428,3],[659,1171,1170,3],[1172,1429,1173,3],[1172,1174,1430,3],[1175,1431,1176,3],[662,663,1432,3],[668,1435,670,3],[671,1436,1437,3],[678,679,1438,3],[681,1604,682,3],[1194,1605,1441,3],[692,693,694,3],[1442,1446,1445,3],[697,1606,698,3],[697,699,1607,3],[700,1608,701,3],[700,1447,1608,3],[713,1609,714,3],[713,715,1609,3],[717,718,719,3],[722,1610,1448,3],[730,731,1449,3],[730,1450,732,3],[733,734,735,3],[741,742,743,3],[749,1452,750,3],[753,1611,754,3],[753,756,1611,3],[757,1206,759,3],[760,1612,761,3],[763,1613,1213,3],[763,764,1613,3],[1214,1614,1215,3],[1214,1216,1615,3],[769,1218,1616,3],[776,1454,777,3],[776,778,1455,3],[1220,1223,1221,3],[791,1457,792,3],[794,1459,1460,3],[1232,1235,1233,3],[797,1237,798,3],[800,1617,801,3],[800,803,1617,3],[804,1618,805,3],[811,1619,812,3],[811,813,1619,3],[818,1620,1245,3],[818,820,1620,3],[821,822,1246,3],[821,1247,823,3],[1248,1464,1249,3],[824,826,1621,3],[1468,1622,1469,3],[1468,1471,1622,3],[834,1474,836,3],[1255,1479,1256,3],[1258,1623,1259,3],[843,1263,844,3],[1482,1624,1483,3],[1482,1625,1624,3],[1482,1484,1625,3],[1268,1270,1485,3],[1486,1626,1487,3],[1486,1488,1627,3],[863,1628,864,3],[863,1272,1628,3],[866,868,1490,3],[869,1629,1273,3],[872,1491,873,3],[872,874,1492,3],[878,1630,879,3],[878,1279,1630,3],[885,886,1501,3],[1280,1631,1503,3],[888,889,1283,3],[892,893,1284,3],[892,1285,894,3],[895,1505,897,3],[901,905,904,3],[1632,3,2,4],[1632,2,5,4],[1632,5,7,4],[1632,7,9,4],[1632,9,906,4],[1632,906,908,4],[1632,908,12,4],[1632,12,14,4],[1632,14,910,4],[1632,910,911,4],[1632,911,16,4],[1632,16,18,4],[1632,18,20,4],[1632,20,913,4],[1632,913,22,4],[1632,22,24,4],[1632,24,915,4],[1632,915,917,4],[1632,917,919,4],[1632,919,921,4],[1632,921,923,4],[1632,923,1508,4],[1632,1508,926,4],[1632,926,3,4],[1290,993,1633,4],[254,1290,1633,4],[255,254,1633,4],[256,255,1633,4],[257,256,1633,4],[258,257,1633,4],[1054,258,1633,4],[349,1054,1633,4],[259,349,1633,4],[260,259,1633,4],[994,260,1633,4],[1291,994,1633,4],[261,1291,1633,4],[262,261,1633,4],[263,262,1633,4],[995,263,1633,4],[996,995,1633,4],[997,996,1633,4],[998,997,1633,4],[999,998,1633,4],[264,999,1633,4],[265,264,1633,4],[266,265,1633,4],[993,266,1633,4],[26,1000,1001,5],[26,1001,1,5],[1509,28,6,5],[1509,6,1510,5],[1511,31,11,5],[1511,11,1512,5],[31,1634,1635,5],[31,1635,11,5],[1634,32,13,5],[1634,13,1635,5],[272,39,26,5],[272,26,273,5],[42,1515,1516,5],[42,1516,29,5],[46,1008,1009,5],[46,1009,32,5],[59,1636,1637,5],[59,1637,38,5],[1636,60,39,5],[1636,39,1637,5],[62,1638,1639,5],[62,1639,41,5],[64,1012,1013,5],[64,1013,43,5],[1519,938,46,5],[1519,46,1520,5],[67,1640,1641,5],[67,1641,47,5],[68,1016,1017,5],[68,1017,48,5],[942,1521,1522,5],[942,1522,59,5],[79,1020,1021,5],[79,1021,61,5],[80,1523,1524,5],[80,1524,62,5],[1298,87,68,5],[1298,68,1299,5],[1527,88,69,5],[1527,69,1528,5],[99,1024,1025,5],[99,1025,78,5],[1533,104,83,5],[1533,83,1534,5],[1535,105,84,5],[1535,84,1536,5],[107,1537,1538,5],[107,1538,86,5],[125,1642,1643,5],[125,1643,104,5],[303,316,946,5],[303,946,304,5],[305,139,121,5],[305,121,306,5],[140,1028,1029,5],[140,1029,122,5],[143,1644,1645,5],[143,1645,124,5],[1545,146,127,5],[1545,127,1546,5],[312,148,316,5],[312,316,313,5],[163,1646,1647,5],[163,1647,144,5],[1646,164,145,5],[1646,145,1647,5],[165,1648,1649,5],[165,1649,146,5],[1648,166,147,5],[1648,147,1649,5],[322,180,326,5],[322,326,323,5],[1549,183,161,5],[1549,161,1550,5],[1314,202,181,5],[1314,181,1315,5],[1553,959,184,5],[1553,184,1554,5],[959,1650,1651,5],[959,1651,184,5],[1650,960,185,5],[1650,185,1651,5],[960,1555,1556,5],[960,1556,185,5],[211,1652,1653,5],[211,1653,201,5],[212,1654,1655,5],[212,1655,202,5],[1654,972,203,5],[1654,203,1655,5],[972,1656,1657,5],[972,1657,203,5],[1318,974,204,5],[1318,204,1319,5],[976,1658,1659,5],[976,1659,961,5],[220,1660,1661,5],[220,1661,212,5],[1660,983,972,5],[1660,972,1661,5],[223,1044,1045,5],[223,1045,973,5],[343,236,219,5],[343,219,344,5],[238,1563,1564,5],[238,1564,983,5],[1565,240,222,5],[1565,222,1566,5],[242,1662,1663,5],[242,1663,224,5],[1662,243,984,5],[1662,984,1663,5],[244,1664,1665,5],[244,1665,225,5],[1567,254,236,5],[1567,236,1568,5],[350,259,243,5],[350,243,351,5],[1573,260,244,5],[1573,244,1574,5],[260,1575,1576,5],[260,1576,244,5],[1058,1577,1059,5],[362,1331,1061,5],[365,1579,1578,5],[384,386,1072,5],[1076,1582,1077,5],[405,1345,406,5],[425,1354,426,5],[445,1585,1584,5],[485,486,1105,5],[1108,1110,1370,5],[502,505,503,5],[507,508,1587,5],[517,518,1119,5],[1122,1123,1378,5],[543,1129,544,5],[550,1387,1589,5],[553,1388,554,5],[569,1399,570,5],[1404,1591,1590,5],[591,592,1593,5],[1147,1595,1594,5],[604,1596,605,5],[608,1150,609,5],[1151,1413,1412,5],[617,1154,618,5],[621,622,1597,5],[624,1598,625,5],[640,643,641,5],[648,649,1602,5],[1167,1168,1603,5],[681,1440,1604,5],[1194,1195,1605,5],[697,1607,1606,5],[703,706,704,5],[722,723,1610,5],[1197,1200,1198,5],[738,739,1451,5],[746,1203,747,5],[1207,1210,1208,5],[760,1212,1612,5],[1214,1615,1614,5],[769,1616,770,5],[804,806,1618,5],[815,816,1461,5],[824,1621,1466,5],[837,1476,1475,5],[1258,1481,1623,5],[840,1261,841,5],[847,850,848,5],[857,858,1264,5],[1486,1627,1626,5],[869,870,1629,5],[1274,1277,1275,5],[1493,1496,1494,5],[881,883,1500,5],[1280,1281,1631,5],[267,927,909,6],[267,909,268,6],[1513,33,271,6],[1513,271,1514,6],[269,34,15,6],[269,15,270,6],[274,41,28,6],[274,28,275,6],[279,46,32,6],[279,32,280,6],[1517,49,35,6],[1517,35,1518,6],[1638,63,42,6],[1638,42,1639,6],[284,67,47,6],[284,47,285,6],[1640,68,48,6],[1640,48,1641,6],[1525,81,64,6],[1525,64,1526,6],[287,82,65,6],[287,65,288,6],[1296,84,938,6],[1296,938,1297,6],[1529,99,78,6],[1529,78,1530,6],[1300,107,86,6],[1300,86,1301,6],[1541,123,945,6],[1541,945,1542,6],[1302,124,103,6],[1302,103,1303,6],[1642,126,105,6],[1642,105,1643,6],[300,127,106,6],[300,106,301,6],[1306,140,122,6],[1306,122,1307,6],[307,142,311,6],[307,311,308,6],[1644,144,125,6],[1644,125,1645,6],[314,149,948,6],[314,948,315,6],[320,163,144,6],[320,144,321,6],[324,181,953,6],[324,953,325,6],[1310,184,162,6],[1310,162,1311,6],[1551,187,165,6],[1551,165,1552,6],[1316,203,182,6],[1316,182,1317,6],[329,211,201,6],[329,201,330,6],[1652,212,202,6],[1652,202,1653,6],[1656,331,334,6],[1656,334,1657,6],[1320,975,205,6],[1320,205,1321,6],[1658,1287,962,6],[1658,962,1659,6],[335,219,211,6],[335,211,336,6],[1561,220,212,6],[1561,212,1562,6],[339,223,973,6],[339,973,340,6],[1324,238,983,6],[1324,983,1325,6],[1664,245,226,6],[1664,226,1665,6],[1326,255,237,6],[1326,237,1327,6],[1569,257,239,6],[1569,239,1570,6],[1571,258,240,6],[1571,240,1572,6],[1666,1667,1668,3],[1666,1668,1669,3],[1674,1676,1677,3],[1674,1677,1675,3],[1680,1681,1671,3],[1680,1671,1670,3],[1682,1683,1673,3],[1682,1673,1672,3],[1687,1679,1666,3],[1687,1666,1678,3],[1691,1692,1685,3],[1691,1685,1684,3],[1692,1693,1686,3],[1692,1686,1685,3],[1696,1688,1679,3],[1696,1679,1687,3],[1699,1700,1690,3],[1699,1690,1689,3],[1703,1704,1694,3],[1703,1694,1693,3],[1704,1705,1695,3],[1704,1695,1694,3],[1706,1707,1698,3],[1706,1698,1697,3],[1713,1714,1702,3],[1713,1702,1701,3],[1715,1716,1707,3],[1715,1707,1706,3],[1716,1717,1708,3],[1716,1708,1707,3],[1709,1710,1719,3],[1709,1719,1718,3],[1710,1711,1720,3],[1710,1720,1719,3],[1721,1722,1713,3],[1721,1713,1712,3],[1722,1723,1714,3],[1722,1714,1713,3],[1725,1726,1717,3],[1725,1717,1716,3],[1727,1728,1723,3],[1727,1723,1722,3],[1736,1730,1724,3],[1736,1724,1729,3],[1738,1739,1732,3],[1738,1732,1731,3],[1739,1740,1733,3],[1739,1733,1732,3],[1734,1735,1742,3],[1734,1742,1741,3],[1743,1737,1730,3],[1743,1730,1736,3],[1681,1744,1745,3],[1681,1745,1671,3],[1682,1746,1747,3],[1682,1747,1672,3],[1686,1748,1749,3],[1686,1749,1674,3],[1750,1751,1752,3],[1750,1752,1676,3],[1689,1753,1754,3],[1689,1754,1680,3],[1692,1755,1756,3],[1692,1756,1685,3],[1694,1757,1758,3],[1694,1758,1750,3],[1759,1760,1761,3],[1759,1761,1692,3],[1760,1703,1693,3],[1760,1693,1761,3],[1710,1762,1763,3],[1710,1763,1764,3],[1765,1712,1700,3],[1765,1700,1766,3],[1767,1769,1759,3],[1767,1759,1768,3],[1770,1771,1772,3],[1770,1772,1704,3],[1773,1775,1776,3],[1773,1776,1774,3],[1775,1777,1778,3],[1775,1778,1776,3],[1779,1711,1720,3],[1779,1720,1780,3],[1723,1781,1782,3],[1723,1782,1714,3],[1783,1784,1785,3],[1783,1785,1786,3],[1787,1788,1789,3],[1787,1789,1721,3],[1788,1727,1722,3],[1788,1722,1789,3],[1790,1791,1792,3],[1790,1792,1793,3],[1794,1796,1797,3],[1794,1797,1795,3],[1798,1799,1800,3],[1798,1800,1801,3],[1802,1804,1727,3],[1802,1727,1803,3],[1804,1805,1806,3],[1804,1806,1727,3],[1807,1808,1809,3],[1807,1809,1790,3],[1808,1810,1811,3],[1808,1811,1809,3],[1810,1812,1813,3],[1810,1813,1811,3],[1735,1814,1815,3],[1735,1815,1816,3],[1817,1819,1820,3],[1817,1820,1818,3],[1821,1823,1824,3],[1821,1824,1822,3],[1827,1828,1823,3],[1827,1823,1821,3],[1830,1831,1826,3],[1830,1826,1825,3],[1833,1834,1829,3],[1833,1829,1828,3],[1834,1835,1830,3],[1834,1830,1829,3],[1836,1837,1832,3],[1836,1832,1831,3],[1841,1843,1844,3],[1841,1844,1842,3],[1845,1846,1839,3],[1845,1839,1838,3],[1847,1848,1841,3],[1847,1841,1840,3],[1849,1851,1852,3],[1849,1852,1850,3],[1853,1854,1855,3],[1853,1855,1856,3],[1854,1857,1858,3],[1854,1858,1855,3],[1860,1861,1859,3],[1860,1859,1857,3],[1862,1863,1864,3],[1865,1866,1867,3],[1868,1869,1870,3],[1868,1871,1869,3],[1872,1874,1873,3],[1875,1876,1877,3],[1875,1878,1876,3],[1875,1879,1878,3],[1880,1882,1881,3],[1883,1885,1884,3],[1886,1887,1888,3],[1886,1889,1887,3],[1890,1892,1891,3],[1893,1895,1894,3],[1896,1898,1897,3],[1899,1901,1900,3],[1902,1904,1903,3],[1905,1906,1907,3],[1905,1908,1906,3],[1909,1911,1910,3],[1909,1912,1911,3],[1913,1914,1915,3],[1916,1918,1917,3],[1919,1920,1921,3],[1919,1922,1920,3],[1919,1923,1922,3],[1924,1926,1925,3],[1927,1929,1928,3],[1930,1932,1931,3],[1933,1935,1934,3],[1936,1938,1937,3],[1939,1940,1941,3],[1939,1942,1940,3],[1943,1945,1944,3],[1943,1946,1945,3],[1947,1949,1948,3],[1947,1950,1949,3],[1951,1953,1952,3],[1954,1955,1956,3],[1954,1957,1955,3],[1958,1960,1959,3],[1961,1962,1963,3],[1667,1964,1965,2],[1667,1965,1668,2],[1966,1968,1969,2],[1966,1969,1967,2],[1971,1674,1675,2],[1971,1675,1972,2],[1973,1974,1964,2],[1973,1964,1667,2],[1974,1975,1966,2],[1974,1966,1964,2],[1975,1976,1968,2],[1975,1968,1966,2],[1976,1680,1670,2],[1976,1670,1968,2],[1684,1685,1971,2],[1684,1971,1970,2],[1980,1981,1975,2],[1980,1975,1974,2],[1689,1690,1681,2],[1689,1681,1680,2],[1695,1985,1978,2],[1695,1978,1977,2],[1985,1696,1687,2],[1985,1687,1978,2],[1697,1698,1979,2],[1697,1979,1688,2],[1986,1987,1981,2],[1986,1981,1980,2],[1987,1764,1982,2],[1987,1982,1981,2],[1701,1702,1984,2],[1701,1984,1983,2],[1702,1988,1691,2],[1702,1691,1984,2],[1708,1709,1718,2],[1708,1718,1717,2],[1793,1990,1989,2],[1793,1989,1769,2],[1990,1991,1770,2],[1990,1770,1989,2],[1993,1801,1720,2],[1993,1720,1719,2],[1732,1733,1992,2],[1732,1992,1726,2],[1997,1807,1790,2],[1997,1790,1994,2],[1807,1810,1811,2],[1807,1811,1790,2],[1810,1998,1995,2],[1810,1995,1811,2],[1735,1736,1729,2],[1735,1729,1816,2],[1999,2000,1798,2],[1999,1798,1996,2],[1685,2001,2002,2],[1685,2002,1971,2],[1977,2003,2004,2],[1977,2004,2005,2],[1982,2006,2007,2],[1982,2007,1976,2],[1711,1765,1766,2],[1711,1766,1699,2],[1713,2008,2009,2],[1713,2009,1701,2],[1786,1767,1768,2],[1786,1768,1988,2],[2010,1773,1774,2],[2010,1774,1705,2],[1721,2011,2012,2],[1721,2012,1712,2],[1722,2013,2014,2],[1722,2014,1713,2],[2015,2016,2017,2],[2015,2017,1775,2],[1728,2018,2019,2],[1728,2019,1723,2],[1995,1794,1795,2],[1995,1795,1991,2],[1996,2020,2021,2],[1996,2021,1993,2],[2022,1802,1803,2],[2022,1803,1787,2],[2024,1817,1818,2],[2024,1818,2025,2],[2027,1821,1822,2],[2027,1822,2028,2],[1823,2029,2030,2],[1823,2030,1824,2],[1826,2032,2033,2],[1826,2033,2031,2],[2034,2023,2026,2],[2034,2026,2035,2],[2039,2036,2023,2],[2039,2023,2034,2],[2043,2044,2038,2],[2043,2038,2037,2],[2045,1833,1828,2],[2045,1828,1827,2],[1837,2046,2039,2],[1837,2039,1832,2],[2048,2049,2042,2],[2048,2042,2041,2],[2050,2051,2045,2],[2050,2045,2044,2],[2052,2053,1834,2],[2052,1834,1833,2],[2053,2054,1835,2],[2053,1835,1834,2],[2055,2047,2040,2],[2055,2040,2046,2],[1840,1841,1842,2],[1840,1842,2056,2],[2059,2061,2062,2],[2059,2062,2060,2],[2061,2063,2064,2],[2061,2064,2062,2],[2065,2066,2058,2],[2065,2058,2057,2],[2067,2068,2061,2],[2067,2061,2059,2],[2072,2073,2070,2],[2072,2070,2069,2],[2073,2074,1849,2],[2073,1849,2070,2],[2075,2076,2071,2],[2075,2071,1851,2],[2077,2079,2080,2],[2077,2080,2078,2],[2081,2082,1854,2],[2081,1854,1853,2],[1861,2083,2077,2],[1861,2077,1859,2],[2083,2084,2079,2],[2083,2079,2077,2],[2084,2081,1853,2],[2084,1853,2079,2],[2085,2087,2086,2],[2085,2088,2087,2],[2089,2092,2090,2],[2089,2093,2092,2],[2089,2091,2093,2],[2094,2095,2096,2],[2097,2098,2099,2],[1872,2100,1874,2],[1880,2101,2102,2],[2103,2104,2105,2],[2106,2107,2108,2],[2106,2110,2109,2],[2111,2112,2113,2],[2111,2114,2112,2],[1886,2115,1889,2],[1886,1888,2115,2],[1893,2116,2117,2],[2118,2120,2119,2],[2121,2122,2123,2],[2121,2123,2124,2],[1902,1903,2125,2],[2126,2127,2128,2],[2126,2129,2127,2],[2126,2128,2130,2],[1905,2131,1908,2],[2132,2133,2134,2],[2132,2134,2135,2],[1909,1910,2136,2],[1909,2136,1912,2],[2137,2140,2139,2],[2137,2138,2140,2],[1913,2142,2141,2],[1916,2143,2144,2],[1919,1921,1923,2],[1927,2145,1929,2],[1930,2146,2147,2],[1930,1931,2146,2],[1930,2147,1932,2],[1933,1934,2148,2],[1936,1937,2149,2],[2150,2151,2152,2],[2153,2154,2155,2],[2156,2159,2157,2],[2156,2160,2159,2],[2156,2158,2160,2],[2161,2163,2162,2],[1951,2164,2165,2],[1954,1956,2166,2],[1958,1959,2167,2],[1961,1963,2168,2],[1964,1966,1967,1],[1964,1967,1965,1],[1671,1672,2170,1],[1671,2170,2169,1],[1673,1970,2172,1],[1673,2172,2171,1],[1970,1971,1972,1],[1970,1972,2172,1],[1676,2005,2173,1],[1676,2173,1677,1],[2005,2174,2175,1],[2005,2175,2173,1],[1679,1973,1667,1],[1679,1667,1666,1],[1683,1684,1970,1],[1683,1970,1673,1],[1685,1686,1674,1],[1685,1674,1971,1],[1686,1750,1676,1],[1686,1676,1674,1],[1977,1978,2174,1],[1977,2174,2005,1],[1978,1687,1678,1],[1978,1678,2174,1],[1982,1689,1680,1],[1982,1680,1976,1],[1690,1983,1682,1],[1690,1682,1681,1],[1698,1986,1980,1],[1698,1980,1979,1],[1988,1759,1692,1],[1988,1692,1691,1],[1759,1703,1693,1],[1759,1693,1692,1],[1705,1776,1985,1],[1705,1985,1695,1],[1776,2176,1696,1],[1776,1696,1985,1],[2176,1697,1688,1],[2176,1688,1696,1],[1710,1711,1699,1],[1710,1699,1764,1],[1711,1712,1700,1],[1711,1700,1699,1],[1712,1713,1701,1],[1712,1701,1700,1],[1786,1769,1759,1],[1786,1759,1988,1],[1770,2010,1705,1],[1770,1705,1704,1],[2010,1775,1776,1],[2010,1776,1705,1],[2177,1706,1697,1],[2177,1697,2176,1],[1991,1797,2010,1],[1991,2010,1770,1],[2015,2178,2177,1],[2015,2177,1775,1],[2178,1715,1706,1],[2178,1706,2177,1],[1724,1725,1716,1],[1724,1716,1715,1],[1726,1992,1718,1],[1726,1718,1717,1],[1992,1993,1719,1],[1992,1719,1718,1],[1801,1787,1721,1],[1801,1721,1720,1],[1787,1727,1722,1],[1787,1722,1721,1],[1994,1790,1793,1],[1994,1793,1783,1],[1811,1995,1991,1],[1811,1991,1990,1],[1730,1731,1725,1],[1730,1725,1724,1],[1731,1732,1726,1],[1731,1726,1725,1],[1733,1996,1993,1],[1733,1993,1992,1],[1996,1798,1801,1],[1996,1801,1993,1],[2022,1804,1727,1],[2022,1727,1787,1],[1804,2179,1728,1],[1804,1728,1727,1],[2179,1997,1994,1],[2179,1994,1728,1],[1734,1735,1816,1],[1734,1816,1796,1],[1740,1999,1996,1],[1740,1996,1733,1],[2000,2180,2022,1],[2000,2022,1798,1],[2181,2182,1997,1],[2181,1997,2179,1],[1998,1734,1741,1],[1998,1741,2183,1],[2184,1684,1970,1],[2184,1970,2185,1],[1751,1977,2005,1],[1751,2005,1752,1],[2186,1984,1683,1],[2186,1683,2187,1],[1755,1693,1686,1],[1755,1686,1756,1],[1757,1695,1977,1],[1757,1977,1758,1],[2188,1699,1689,1],[2188,1689,2189,1],[2190,1704,1694,1],[2190,1694,2191,1],[2192,1776,1985,1],[2192,1985,2193,1],[2194,2176,1696,1],[2194,1696,2195,1],[1762,1711,1699,1],[1762,1699,1763,1],[2013,1723,1714,1],[2013,1714,2014,1],[2196,1991,1770,1],[2196,1770,2197,1],[2198,2015,1775,1],[2198,1775,2199,1],[2018,1994,1783,1],[2018,1783,2019,1],[2200,1816,2015,1],[2200,2015,2201,1],[1812,1998,1995,1],[1812,1995,1813,1],[2023,2024,2025,1],[2023,2025,2026,1],[1819,2027,2028,1],[1819,2028,1820,1],[2029,1825,2202,1],[2029,2202,2030,1],[1825,1826,2031,1],[1825,2031,2202,1],[2032,2034,2035,1],[2032,2035,2033,1],[2203,2204,1817,1],[2203,1817,2024,1],[2037,2038,2027,1],[2037,2027,1819,1],[1828,1829,2029,1],[1828,2029,1823,1],[1829,1830,1825,1],[1829,1825,2029,1],[2040,2041,2203,1],[2040,2203,2036,1],[2041,2042,2204,1],[2041,2204,2203,1],[2044,2045,1827,1],[2044,1827,2038,1],[1835,1836,1831,1],[1835,1831,1830,1],[2046,2040,2036,1],[2046,2036,2039,1],[2047,2048,2041,1],[2047,2041,2040,1],[2049,2205,2043,1],[2049,2043,2042,1],[2205,2050,2044,1],[2205,2044,2043,1],[2051,2052,1833,1],[2051,1833,2045,1],[2054,2206,1836,1],[2054,1836,1835,1],[2206,2207,1837,1],[2206,1837,1836,1],[1839,1840,2056,1],[1839,2056,2210,1],[1843,2208,2209,1],[1843,2209,1844,1],[2211,1845,1838,1],[2211,1838,2208,1],[1846,1847,1840,1],[1846,1840,1839,1],[2063,2213,2214,1],[2063,2214,2064,1],[2213,2057,2212,1],[2213,2212,2214,1],[2066,2067,2059,1],[2066,2059,2058,1],[2215,2069,2216,1],[2215,2216,2217,1],[1851,2071,2218,1],[1851,2218,1852,1],[2074,2075,1851,1],[2074,1851,1849,1],[1862,2220,2219,1],[1862,1864,2220,1],[2085,2086,2221,1],[2085,2221,2088,1],[1865,1867,2222,1],[2094,2223,2095,1],[2094,2096,2224,1],[1868,1870,2225,1],[1880,2102,1882,1],[2106,2108,2110,1],[2226,2227,2228,1],[2111,2229,2114,1],[1890,2230,1892,1],[1893,1894,2116,1],[1896,2232,1898,1],[1896,2231,2232,1],[2118,2233,2234,1],[2121,2124,2235,1],[1905,1907,2131,1],[2132,2135,2236,1],[1916,2144,1918,1],[1933,2148,2237,1],[1933,2237,1935,1],[1939,1941,2238,1],[2153,2239,2154,1],[2153,2155,2240,1],[1943,1944,2241,1],[2161,2162,2242,1],[1951,1952,2164,1],[1951,2165,1953,1],[1954,2166,1957,1],[1958,2243,1960,1],[1958,2167,2243,1],[1968,1670,2244,0],[1968,2244,1969,0],[1670,1671,2169,0],[1670,2169,2244,0],[1672,1673,2171,0],[1672,2171,2170,0],[2174,1678,2245,0],[2174,2245,2175,0],[1678,1666,1669,0],[1678,1669,2245,0],[1681,1682,1672,0],[1681,1672,1671,0],[1750,1977,2005,0],[1750,2005,1676,0],[1688,1979,1973,0],[1688,1973,1679,0],[1979,1980,1974,0],[1979,1974,1973,0],[1981,1982,1976,0],[1981,1976,1975,0],[1983,1984,1683,0],[1983,1683,1682,0],[1984,1691,1684,0],[1984,1684,1683,0],[1693,1694,1750,0],[1693,1750,1686,0],[1694,1695,1977,0],[1694,1977,1750,0],[1764,1699,1689,0],[1764,1689,1982,0],[1700,1701,1983,0],[1700,1983,1690,0],[1707,1708,1986,0],[1707,1986,1698,0],[1708,1709,1987,0],[1708,1987,1986,0],[1709,1710,1764,0],[1709,1764,1987,0],[1714,1786,1988,0],[1714,1988,1702,0],[1769,1989,1703,0],[1769,1703,1759,0],[1989,1770,1704,0],[1989,1704,1703,0],[1775,2177,2176,0],[1775,2176,1776,0],[1720,1721,1712,0],[1720,1712,1711,0],[1723,1783,1786,0],[1723,1786,1714,0],[1783,1793,1769,0],[1783,1769,1786,0],[1797,2015,1775,0],[1797,1775,2010,0],[1728,1994,1783,0],[1728,1783,1723,0],[1790,1811,1990,0],[1790,1990,1793,0],[1995,1796,1797,0],[1995,1797,1991,0],[1796,1816,2015,0],[1796,2015,1797,0],[1816,1729,2178,0],[1816,2178,2015,0],[1729,1724,1715,0],[1729,1715,2178,0],[1798,2022,1787,0],[1798,1787,1801,0],[1998,1734,1796,0],[1998,1796,1995,0],[1737,1738,1731,0],[1737,1731,1730,0],[2180,2246,1804,0],[2180,1804,2022,0],[2246,2181,2179,0],[2246,2179,1804,0],[1997,1807,2247,0],[1997,2247,2182,0],[1807,1810,2248,0],[1807,2248,2247,0],[1810,1998,2183,0],[1810,2183,2248,0],[1742,1743,1736,0],[1742,1736,1735,0],[1680,2249,2250,0],[1680,2250,1670,0],[1690,2251,2252,0],[1690,2252,1681,0],[1983,2186,2187,0],[1983,2187,1682,0],[1693,2253,2254,0],[1693,2254,1686,0],[1985,2255,2256,0],[1985,2256,1978,0],[1700,2257,2258,0],[1700,2258,1690,0],[1702,2259,2260,0],[1702,2260,1984,0],[1705,2192,2193,0],[1705,2193,1695,0],[1714,2261,2262,0],[1714,2262,1702,0],[1769,2263,2264,0],[1769,2264,1759,0],[1990,2196,2197,0],[1990,2197,1989,0],[1991,2265,2266,0],[1991,2266,1770,0],[1797,2198,2199,0],[1797,2199,2010,0],[1801,2267,2268,0],[1801,2268,1720,0],[1727,2269,2270,0],[1727,2270,1722,0],[1796,2200,2201,0],[1796,2201,1797,0],[1997,2271,2272,0],[1997,2272,1994,0],[2036,2203,2024,0],[2036,2024,2023,0],[2204,2037,1819,0],[2204,1819,1817,0],[2038,1827,1821,0],[2038,1821,2027,0],[1831,1832,2032,0],[1831,2032,1826,0],[1832,2039,2034,0],[1832,2034,2032,0],[2042,2043,2037,0],[2042,2037,2204,0],[2207,2055,2046,0],[2207,2046,1837,0],[2208,1838,2273,0],[2208,2273,2209,0],[1838,1839,2210,0],[1838,2210,2273,0],[1848,2274,1843,0],[1848,1843,1841,0],[2274,2211,2208,0],[2274,2208,1843,0],[2057,2058,2275,0],[2057,2275,2212,0],[2058,2059,2060,0],[2058,2060,2275,0],[2068,2276,2063,0],[2068,2063,2061,0],[2276,2277,2213,0],[2276,2213,2063,0],[2277,2065,2057,0],[2277,2057,2213,0],[2069,2070,2278,0],[2069,2278,2216,0],[2070,1849,1850,0],[2070,1850,2278,0],[2071,2215,2217,0],[2071,2217,2218,0],[2279,2072,2069,0],[2279,2069,2215,0],[2076,2279,2215,0],[2076,2215,2071,0],[1857,1859,2280,0],[1857,2280,1858,0],[1859,2077,2078,0],[1859,2078,2280,0],[2079,1853,1856,0],[2079,1856,2080,0],[2082,1860,1857,0],[2082,1857,1854,0],[1862,2219,1863,0],[1865,2222,2281,0],[2089,2090,2091,0],[2094,2224,2223,0],[1868,2225,1871,0],[2097,2282,2098,0],[2097,2099,2283,0],[1872,2284,2100,0],[1872,1873,2284,0],[1875,1877,1879,0],[1880,1881,2101,0],[2103,2285,2104,0],[2103,2105,2286,0],[2106,2109,2107,0],[2226,2287,2227,0],[2226,2228,2288,0],[2111,2113,2229,0],[1883,2289,2290,0],[1883,2290,1885,0],[1890,2291,2230,0],[1893,2117,1895,0],[1896,1897,2231,0],[2118,2234,2120,0],[1899,2292,2293,0],[1899,1900,2292,0],[1899,2293,1901,0],[1902,2125,2294,0],[1902,2294,1904,0],[2126,2130,2129,0],[2137,2295,2138,0],[2137,2139,2295,0],[1913,2141,1914,0],[1913,1915,2142,0],[1924,2296,2297,0],[1924,2297,1926,0],[1927,1928,2298,0],[1927,2298,2145,0],[1936,2299,1938,0],[1936,2149,2299,0],[1939,2238,1942,0],[2150,2300,2151,0],[2150,2301,2300,0],[2150,2152,2301,0],[2153,2240,2239,0],[1943,2241,1946,0],[2156,2157,2158,0],[2161,2302,2163,0],[2161,2242,2302,0],[1947,1948,2303,0],[1947,2303,1950,0],[1961,2304,1962,0],[1961,2168,2304,0],[2305,1669,1668,4],[2305,1668,1965,4],[2305,1965,1967,4],[2305,1967,1969,4],[2305,1969,2244,4],[2305,2244,2169,4],[2305,2169,2170,4],[2305,2170,2171,4],[2305,2171,2172,4],[2305,2172,1972,4],[2305,1972,1675,4],[2305,1675,1677,4],[2305,1677,2173,4],[2305,2173,2175,4],[2305,2175,2245,4],[2305,2245,1669,4],[1738,1737,2306,4],[1739,1738,2306,4],[1740,1739,2306,4],[1999,1740,2306,4],[2000,1999,2306,4],[2180,2000,2306,4],[2246,2180,2306,4],[2181,2246,2306,4],[2182,2181,2306,4],[2247,2182,2306,4],[2248,2247,2306,4],[2183,2248,2306,4],[1741,2183,2306,4],[1742,1741,2306,4],[1743,1742,2306,4],[1737,1743,2306,4],[2307,2026,2025,4],[2307,2025,1818,4],[2307,1818,1820,4],[2307,1820,2028,4],[2307,2028,1822,4],[2307,1822,1824,4],[2307,1824,2030,4],[2307,2030,2202,4],[2307,2202,2031,4],[2307,2031,2033,4],[2307,2033,2035,4],[2307,2035,2026,4],[2048,2047,2308,4],[2049,2048,2308,4],[2205,2049,2308,4],[2050,2205,2308,4],[2051,2050,2308,4],[2052,2051,2308,4],[2053,2052,2308,4],[2054,2053,2308,4],[2206,2054,2308,4],[2207,2206,2308,4],[2055,2207,2308,4],[2047,2055,2308,4],[2309,2209,2273,4],[2309,2273,2210,4],[2309,2210,2056,4],[2309,2056,1842,4],[2309,1842,1844,4],[2309,1844,2209,4],[1845,2211,2310,4],[1846,1845,2310,4],[1847,1846,2310,4],[1848,1847,2310,4],[2274,1848,2310,4],[2211,2274,2310,4],[2311,2212,2275,4],[2311,2275,2060,4],[2311,2060,2062,4],[2311,2062,2064,4],[2311,2064,2214,4],[2311,2214,2212,4],[2066,2065,2312,4],[2067,2066,2312,4],[2068,2067,2312,4],[2276,2068,2312,4],[2277,2276,2312,4],[2065,2277,2312,4],[2313,2217,2216,4],[2313,2216,2278,4],[2313,2278,1850,4],[2313,1850,1852,4],[2313,1852,2218,4],[2313,2218,2217,4],[2072,2279,2314,4],[2073,2072,2314,4],[2074,2073,2314,4],[2075,2074,2314,4],[2076,2075,2314,4],[2279,2076,2314,4],[2315,1856,1855,4],[2315,1855,1858,4],[2315,1858,2280,4],[2315,2280,2078,4],[2315,2078,2080,4],[2315,2080,1856,4],[2082,2081,2316,4],[1860,2082,2316,4],[1861,1860,2316,4],[2083,1861,2316,4],[2084,2083,2316,4],[2081,2084,2316,4],[2249,1681,1671,5],[2249,1671,2250,5],[1744,1682,1672,5],[1744,1672,1745,5],[1746,1683,1673,5],[1746,1673,1747,5],[1683,2184,2185,5],[1683,2185,1673,5],[1748,1750,1676,5],[1748,1676,1749,5],[2003,1978,2174,5],[2003,2174,2004,5],[2006,1689,1680,5],[2006,1680,2007,5],[1753,1690,1681,5],[1753,1681,1754,5],[1691,2317,2318,5],[1691,2318,1684,5],[2317,1692,1685,5],[2317,1685,2318,5],[2255,1696,1687,5],[2255,1687,2256,5],[1764,2188,2189,5],[1764,2189,1982,5],[1699,2319,2320,5],[1699,2320,1689,5],[2257,1701,1983,5],[2257,1983,2258,5],[1988,2321,2322,5],[1988,2322,1691,5],[2321,1759,1692,5],[2321,1692,2322,5],[1703,2190,2191,5],[1703,2191,1693,5],[1776,2194,2195,5],[1776,2195,1985,5],[2008,1714,1702,5],[2008,1702,2009,5],[2261,1786,1988,5],[2261,1988,2262,5],[1710,1779,1780,5],[1710,1780,1719,5],[2011,1722,1713,5],[2011,1713,2012,5],[2265,1797,2010,5],[2265,2010,2266,5],[2016,2178,2177,5],[2016,2177,2017,5],[2267,1787,1721,5],[2267,1721,2268,5],[2269,1728,1723,5],[2269,1723,2270,5],[1811,2323,2324,5],[1811,2324,1990,5],[2323,1995,1991,5],[2323,1991,2324,5],[1998,2325,2326,5],[1998,2326,1995,5],[2325,1734,1796,5],[2325,1796,2326,5],[1865,2281,1866,5],[2097,2283,2282,5],[2103,2286,2285,5],[2226,2288,2287,5],[1883,1884,2289,5],[1890,1891,2291,5],[2118,2119,2233,5],[2121,2235,2122,5],[2132,2236,2133,5],[1916,1917,2143,5],[1924,1925,2296,5],[2001,1686,1674,6],[2001,1674,2002,6],[2251,1983,1682,6],[2251,1682,2252,6],[2253,1694,1750,6],[2253,1750,2254,6],[2319,1700,1690,6],[2319,1690,2320,6],[2259,1988,1691,6],[2259,1691,2260,6],[2263,1989,1703,6],[2263,1703,2264,6],[1771,2010,1705,6],[1771,1705,1772,6],[1777,2177,2176,6],[1777,2176,1778,6],[1781,1783,1786,6],[1781,1786,1782,6],[1784,1793,1769,6],[1784,1769,1785,6],[1791,1811,1990,6],[1791,1990,1792,6],[2020,1798,1801,6],[2020,1801,2021,6],[1799,2022,1787,6],[1799,1787,1800,6],[1805,2179,1728,6],[1805,1728,1806,6],[2271,1807,1790,6],[2271,1790,2272,6],[1814,1736,1729,6],[1814,1729,1815,6],[2328,2331,2332,6],[2328,2332,2329,6],[2334,2335,2328,6],[2334,2328,2327,6],[2335,2336,2331,6],[2335,2331,2328,6],[2338,2330,2329,6],[2338,2329,2332,6],[2338,2332,2333,6],[2338,2333,2330,6],[2335,2334,2339,6],[2336,2335,2339,6],[2337,2336,2339,6],[2334,2337,2339,6],[2341,2344,2345,6],[2341,2345,2342,6],[2344,2346,2347,6],[2344,2347,2345,6],[2346,2340,2343,6],[2346,2343,2347,6],[2349,2350,2344,6],[2349,2344,2341,6],[2350,2351,2346,6],[2350,2346,2344,6],[2351,2348,2340,6],[2351,2340,2346,6],[2352,2343,2342,6],[2352,2342,2345,6],[2352,2345,2347,6],[2352,2347,2343,6],[2349,2348,2353,6],[2350,2349,2353,6],[2351,2350,2353,6],[2348,2351,2353,6],[2355,2358,2359,6],[2355,2359,2356,6],[2362,2363,2355,6],[2362,2355,2354,6],[2363,2364,2358,6],[2363,2358,2355,6],[2364,2365,2360,6],[2364,2360,2358,6],[2366,2357,2356,6],[2366,2356,2359,6],[2366,2359,2361,6],[2366,2361,2357,6],[2363,2362,2367,6],[2364,2363,2367,6],[2365,2364,2367,6],[2362,2365,2367,6],[2368,2371,2372,6],[2368,2372,2369,6],[2378,2370,2369,6],[2378,2369,2372,6],[2378,2372,2373,6],[2378,2373,2370,6],[2375,2374,2379,6],[2376,2375,2379,6],[2377,2376,2379,6],[2374,2377,2379,6],[2327,2328,2329,7],[2327,2329,2330,7],[2331,2380,2333,7],[2331,2333,2332,7],[2340,2341,2342,7],[2340,2342,2343,7],[2348,2349,2341,7],[2348,2341,2340,7],[2354,2355,2356,7],[2354,2356,2357,7],[2365,2362,2354,7],[2365,2354,2360,7],[2381,2368,2369,7],[2381,2369,2370,7],[2371,2382,2373,7],[2371,2373,2372,7],[2374,2375,2368,7],[2374,2368,2381,7],[2375,2376,2371,7],[2375,2371,2368,7],[2380,2327,2330,8],[2380,2330,2333,8],[2336,2337,2380,8],[2336,2380,2331,8],[2337,2334,2327,8],[2337,2327,2380,8],[2358,2360,2361,8],[2358,2361,2359,8],[2360,2354,2357,8],[2360,2357,2361,8],[2382,2381,2370,8],[2382,2370,2373,8],[2376,2377,2382,8],[2376,2382,2371,8],[2377,2374,2381,8],[2377,2381,2382,8],[2383,2384,2385,1],[2383,2385,2386,1],[2392,2394,2395,1],[2392,2395,2393,1],[2398,2399,2388,1],[2398,2388,2387,1],[2399,2400,2389,1],[2399,2389,2388,1],[2401,2402,2391,1],[2401,2391,2390,1],[2406,2407,2397,1],[2406,2397,2396,1],[2408,2409,2399,1],[2408,2399,2398,1],[2410,2411,2403,1],[2410,2403,2402,1],[2411,2412,2404,1],[2411,2404,2403,1],[2414,2415,2406,1],[2414,2406,2405,1],[2416,2417,2408,1],[2416,2408,2407,1],[2417,2418,2409,1],[2417,2409,2408,1],[2411,2412,2422,1],[2411,2422,2421,1],[2422,2423,2413,1],[2422,2413,2412,1],[2419,2420,2430,1],[2420,2431,2430,1],[2421,2422,2433,1],[2421,2433,2432,1],[2422,2423,2434,1],[2422,2434,2433,1],[2435,2436,2425,1],[2435,2425,2424,1],[2437,2438,2427,1],[2437,2427,2426,1],[2438,2439,2428,1],[2438,2428,2427,1],[2439,2440,2429,1],[2439,2429,2428,1],[2443,2444,2434,1],[2443,2434,2433,1],[2448,2449,2440,1],[2448,2440,2439,1],[2451,2452,2442,1],[2451,2442,2441,1],[2454,2445,2435,1],[2454,2435,2444,1],[2456,2457,2447,1],[2456,2447,2446,1],[2458,2459,2449,1],[2458,2449,2448,1],[2459,2460,2450,1],[2459,2450,2449,1],[2463,2464,2454,1],[2463,2454,2453,1],[2466,2467,2460,1],[2466,2460,2459,1],[2468,2469,2462,1],[2468,2462,2461,1],[2470,2471,2464,1],[2470,2464,2463,1],[2471,2465,2455,1],[2471,2455,2464,1],[2472,2418,2409,1],[2472,2409,2473,1],[2474,2476,2477,1],[2474,2477,2475,1],[2478,2448,2439,1],[2478,2439,2479,1],[2480,2450,2482,1],[2480,2482,2481,1],[2483,2458,2448,1],[2483,2448,2484,1],[2485,2487,2488,1],[2485,2488,2486,1],[2490,2492,2493,1],[2490,2493,2491,1],[2496,2497,2489,1],[2496,2489,2487,1],[2500,2501,2495,1],[2500,2495,2494,1],[2502,2503,2499,1],[2502,2499,2498,1],[2507,2509,2510,1],[2507,2510,2508,1],[2511,2513,2514,1],[2511,2514,2512,1],[2513,2504,2505,1],[2513,2505,2514,1],[2518,2519,2507,1],[2518,2507,2506,1],[2520,2521,2511,1],[2520,2511,2509,1],[2524,2525,2517,1],[2524,2517,2516,1],[2526,2523,2515,1],[2526,2515,2522,1],[2530,2531,2528,1],[2530,2528,2527,1],[2536,2537,2530,1],[2536,2530,2529,1],[2538,2539,2532,1],[2538,2532,2531,1],[2539,2540,2533,1],[2539,2533,2532,1],[2541,2542,2535,1],[2541,2535,2534,1],[2547,2549,2550,1],[2547,2550,2548,1],[2551,2552,2544,1],[2551,2544,2543,1],[2552,2553,2545,1],[2552,2545,2544,1],[2556,2557,2547,1],[2556,2547,2546,1],[2558,2551,2543,1],[2558,2543,2549,1],[2559,2560,2552,1],[2559,2552,2551,1],[2561,2562,2555,1],[2561,2555,2554,1],[2565,2567,2568,1],[2565,2568,2566,1],[2569,2571,2572,1],[2569,2572,2570,1],[2574,2563,2564,1],[2574,2564,2575,1],[2582,2583,2574,1],[2582,2574,2573,1],[2584,2585,2577,1],[2584,2577,2576,1],[2586,2587,2579,1],[2586,2579,2578,1],[2588,2589,2581,1],[2588,2581,2580,1],[2384,2590,2591,2],[2384,2591,2385,2],[2590,2387,2592,2],[2590,2592,2591,2],[2388,2389,2594,2],[2388,2594,2593,2],[2394,2596,2597,2],[2394,2597,2395,2],[2598,2396,2384,2],[2598,2384,2383,2],[2400,2599,2595,2],[2400,2595,2389,2],[2404,2600,2596,2],[2404,2596,2394,2],[2601,2602,2401,2],[2601,2401,2599,2],[2413,2405,2598,2],[2413,2598,2600,2],[2415,2416,2407,2],[2415,2407,2406,2],[2418,2476,2477,2],[2418,2477,2409,2],[2476,2419,2601,2],[2476,2601,2477,2],[2420,2603,2431,2],[2603,2604,2431,2],[2434,2424,2423,2],[2424,2414,2423,2],[2482,2441,2431,2],[2482,2431,2430,2],[2441,2442,2604,2],[2441,2604,2431,2],[2442,2605,2432,2],[2442,2432,2604,2],[2445,2446,2436,2],[2445,2436,2435,2],[2449,2450,2482,2],[2449,2482,2440,2],[2450,2451,2441,2],[2450,2441,2482,2],[2606,2453,2443,2],[2606,2443,2605,2],[2460,2461,2451,2],[2460,2451,2450,2],[2464,2455,2445,2],[2464,2445,2454,2],[2465,2608,2456,2],[2465,2456,2455,2],[2608,2609,2457,2],[2608,2457,2456,2],[2610,2611,2458,2],[2610,2458,2607,2],[2409,2612,2613,2],[2409,2613,2399,2],[2410,2614,2615,2],[2410,2615,2402,2],[2417,2472,2473,2],[2417,2473,2408,2],[2418,2474,2475,2],[2418,2475,2409,2],[2603,2616,2617,2],[2603,2617,2410,2],[2427,2618,2619,2],[2427,2619,2417,2],[2420,2620,2431,2],[2620,2621,2431,2],[2440,2622,2623,2],[2440,2623,2429,2],[2482,2624,2625,2],[2482,2625,2430,2],[2442,2626,2627,2],[2442,2627,2604,2],[2448,2628,2629,2],[2448,2629,2439,2],[2451,2630,2631,2],[2451,2631,2441,2],[2458,2632,2633,2],[2458,2633,2448,2],[2635,2490,2491,2],[2635,2491,2636,2],[2638,2494,2640,2],[2638,2640,2639,2],[2494,2495,2641,2],[2494,2641,2640,2],[2643,2496,2487,2],[2643,2487,2485,2],[2498,2499,2638,2],[2498,2638,2637,2],[2501,2642,2634,2],[2501,2634,2495,2],[2647,2648,2643,2],[2647,2643,2642,2],[2648,2649,2496,2],[2648,2496,2643,2],[2649,2650,2497,2],[2649,2497,2496,2],[2651,2652,2645,2],[2651,2645,2644,2],[2652,2653,2646,2],[2652,2646,2645,2],[2654,2647,2642,2],[2654,2642,2501,2],[2655,2657,2658,2],[2655,2658,2656,2],[2657,2506,2659,2],[2657,2659,2658,2],[2509,2511,2512,2],[2509,2512,2510,2],[2515,2516,2655,2],[2515,2655,2504,2],[2516,2517,2657,2],[2516,2657,2655,2],[2519,2520,2509,2],[2519,2509,2507,2],[2523,2524,2516,2],[2523,2516,2515,2],[2660,2526,2522,2],[2660,2522,2521,2],[2661,2662,2663,2],[2661,2663,2664,2],[2527,2528,2666,2],[2527,2666,2665,2],[2669,2671,2672,2],[2669,2672,2670,2],[2671,2661,2664,2],[2671,2664,2672,2],[2673,2529,2662,2],[2673,2662,2661,2],[2532,2533,2668,2],[2532,2668,2667,2],[2534,2535,2671,2],[2534,2671,2669,2],[2674,2536,2529,2],[2674,2529,2673,2],[2537,2538,2531,2],[2537,2531,2530,2],[2540,2541,2534,2],[2540,2534,2533,2],[2544,2545,2677,2],[2544,2677,2675,2],[2549,2543,2676,2],[2549,2676,2550,2],[2560,2678,2553,2],[2560,2553,2552,2],[2562,2679,2556,2],[2562,2556,2555,2],[2680,2559,2551,2],[2680,2551,2558,2],[2681,2565,2566,2],[2681,2566,2682,2],[2567,2569,2570,2],[2567,2570,2568,2],[2573,2574,2575,2],[2573,2575,2683,2],[2576,2577,2681,2],[2576,2681,2563,2],[2577,2578,2565,2],[2577,2565,2681,2],[2578,2579,2567,2],[2578,2567,2565,2],[2581,2582,2573,2],[2581,2573,2571,2],[2684,2685,2583,2],[2684,2583,2582,2],[2387,2388,2593,0],[2387,2593,2592,0],[2389,2595,2686,0],[2389,2686,2594,0],[2595,2390,2687,0],[2595,2687,2686,0],[2390,2391,2688,0],[2390,2688,2687,0],[2391,2392,2393,0],[2391,2393,2688,0],[2596,2383,2386,0],[2596,2386,2597,0],[2396,2397,2590,0],[2396,2590,2384,0],[2397,2398,2387,0],[2397,2387,2590,0],[2599,2401,2390,0],[2599,2390,2595,0],[2402,2403,2392,0],[2402,2392,2391,0],[2405,2406,2396,0],[2405,2396,2598,0],[2602,2410,2402,0],[2602,2402,2401,0],[2419,2420,2602,0],[2419,2602,2601,0],[2420,2603,2410,0],[2420,2410,2602,0],[2410,2411,2421,0],[2410,2421,2603,0],[2423,2414,2405,0],[2423,2405,2413,0],[2424,2425,2415,0],[2424,2415,2414,0],[2425,2426,2416,0],[2425,2416,2415,0],[2429,2430,2419,0],[2429,2419,2476,0],[2440,2482,2430,0],[2440,2430,2429,0],[2605,2443,2433,0],[2605,2433,2432,0],[2447,2689,2438,0],[2447,2438,2437,0],[2452,2606,2605,0],[2452,2605,2442,0],[2457,2607,2689,0],[2457,2689,2447,0],[2607,2458,2448,0],[2607,2448,2689,0],[2462,2690,2606,0],[2462,2606,2452,0],[2609,2610,2607,0],[2609,2607,2457,0],[2469,2691,2690,0],[2469,2690,2462,0],[2408,2692,2693,0],[2408,2693,2398,0],[2602,2694,2695,0],[2602,2695,2401,0],[2420,2696,2697,0],[2420,2697,2602,0],[2439,2698,2699,0],[2439,2699,2428,0],[2607,2483,2484,0],[2607,2484,2689,0],[2634,2485,2486,0],[2634,2486,2700,0],[2489,2635,2636,0],[2489,2636,2701,0],[2492,2637,2702,0],[2492,2702,2493,0],[2637,2638,2639,0],[2637,2639,2702,0],[2495,2634,2700,0],[2495,2700,2641,0],[2642,2643,2485,0],[2642,2485,2634,0],[2497,2644,2635,0],[2497,2635,2489,0],[2644,2645,2490,0],[2644,2490,2635,0],[2645,2646,2492,0],[2645,2492,2490,0],[2646,2498,2637,0],[2646,2637,2492,0],[2499,2500,2494,0],[2499,2494,2638,0],[2650,2651,2644,0],[2650,2644,2497,0],[2503,2703,2500,0],[2503,2500,2499,0],[2703,2654,2501,0],[2703,2501,2500,0],[2504,2655,2656,0],[2504,2656,2505,0],[2506,2507,2508,0],[2506,2508,2659,0],[2517,2518,2506,0],[2517,2506,2657,0],[2522,2515,2504,0],[2522,2504,2513,0],[2525,2704,2518,0],[2525,2518,2517,0],[2704,2705,2519,0],[2704,2519,2518,0],[2706,2660,2521,0],[2706,2521,2520,0],[2662,2527,2665,0],[2662,2665,2663,0],[2667,2668,2708,0],[2667,2708,2707,0],[2668,2669,2670,0],[2668,2670,2708,0],[2529,2530,2527,0],[2529,2527,2662,0],[2535,2673,2661,0],[2535,2661,2671,0],[2542,2674,2673,0],[2542,2673,2535,0],[2543,2544,2675,0],[2543,2675,2676,0],[2545,2709,2710,0],[2545,2710,2677,0],[2709,2711,2712,0],[2709,2712,2710,0],[2546,2547,2548,0],[2546,2548,2713,0],[2554,2555,2711,0],[2554,2711,2709,0],[2555,2556,2546,0],[2555,2546,2711,0],[2557,2558,2549,0],[2557,2549,2547,0],[2678,2561,2554,0],[2678,2554,2553,0],[2679,2714,2557,0],[2679,2557,2556,0],[2714,2680,2558,0],[2714,2558,2557,0],[2563,2681,2682,0],[2563,2682,2564,0],[2571,2573,2683,0],[2571,2683,2572,0],[2579,2580,2569,0],[2579,2569,2567,0],[2580,2581,2571,0],[2580,2571,2569,0],[2583,2576,2563,0],[2583,2563,2574,0],[2587,2588,2580,0],[2587,2580,2579,0],[2685,2584,2576,0],[2685,2576,2583,0],[2403,2404,2394,3],[2403,2394,2392,3],[2600,2598,2383,3],[2600,2383,2596,3],[2407,2408,2398,3],[2407,2398,2397,3],[2409,2477,2400,3],[2409,2400,2399,3],[2477,2601,2599,3],[2477,2599,2400,3],[2412,2413,2600,3],[2412,2600,2404,3],[2426,2427,2417,3],[2426,2417,2416,3],[2427,2428,2418,3],[2427,2418,2417,3],[2428,2429,2476,3],[2428,2476,2418,3],[2603,2421,2432,3],[2603,2432,2604,3],[2436,2437,2426,3],[2436,2426,2425,3],[2444,2435,2424,3],[2444,2424,2434,3],[2446,2447,2437,3],[2446,2437,2436,3],[2689,2448,2439,3],[2689,2439,2438,3],[2453,2454,2444,3],[2453,2444,2443,3],[2455,2456,2446,3],[2455,2446,2445,3],[2461,2462,2452,3],[2461,2452,2451,3],[2690,2463,2453,3],[2690,2453,2606,3],[2611,2466,2459,3],[2611,2459,2458,3],[2467,2468,2461,3],[2467,2461,2460,3],[2691,2470,2463,3],[2691,2463,2690,3],[2694,2410,2402,3],[2694,2402,2695,3],[2419,2715,2716,3],[2419,2716,2601,3],[2696,2603,2410,3],[2696,2410,2697,3],[2617,2411,2421,3],[2617,2421,2616,3],[2429,2717,2718,3],[2429,2718,2476,3],[2720,2420,2719,3],[2420,2431,2719,3],[2620,2603,2604,3],[2620,2604,2621,3],[2689,2478,2479,3],[2689,2479,2438,3],[2721,2606,2605,3],[2721,2605,2722,3],[2460,2723,2724,3],[2460,2724,2450,3],[2461,2725,2726,3],[2461,2726,2451,3],[2725,2462,2452,3],[2725,2452,2726,3],[2462,2727,2728,3],[2462,2728,2452,3],[2487,2489,2701,3],[2487,2701,2488,3],[2653,2502,2498,3],[2653,2498,2646,3],[2521,2522,2513,3],[2521,2513,2511,3],[2705,2706,2520,3],[2705,2520,2519,3],[2528,2667,2707,3],[2528,2707,2666,3],[2531,2532,2667,3],[2531,2667,2528,3],[2533,2534,2669,3],[2533,2669,2668,3],[2711,2546,2713,3],[2711,2713,2712,3],[2553,2554,2709,3],[2553,2709,2545,3],[2585,2586,2578,3],[2585,2578,2577,3],[2589,2684,2582,3],[2589,2582,2581,3],[2729,2386,2385,4],[2729,2385,2591,4],[2729,2591,2592,4],[2729,2592,2593,4],[2729,2593,2594,4],[2729,2594,2686,4],[2729,2686,2687,4],[2729,2687,2688,4],[2729,2688,2393,4],[2729,2393,2395,4],[2729,2395,2597,4],[2729,2597,2386,4],[2608,2465,2730,4],[2609,2608,2730,4],[2610,2609,2730,4],[2611,2610,2730,4],[2466,2611,2730,4],[2467,2466,2730,4],[2468,2467,2730,4],[2469,2468,2730,4],[2691,2469,2730,4],[2470,2691,2730,4],[2471,2470,2730,4],[2465,2471,2730,4],[2731,2700,2486,4],[2731,2486,2488,4],[2731,2488,2701,4],[2731,2701,2636,4],[2731,2636,2491,4],[2731,2491,2493,4],[2731,2493,2702,4],[2731,2702,2639,4],[2731,2639,2640,4],[2731,2640,2641,4],[2731,2641,2700,4],[2648,2647,2732,4],[2649,2648,2732,4],[2650,2649,2732,4],[2651,2650,2732,4],[2652,2651,2732,4],[2653,2652,2732,4],[2502,2653,2732,4],[2503,2502,2732,4],[2703,2503,2732,4],[2654,2703,2732,4],[2647,2654,2732,4],[2733,2505,2656,4],[2733,2656,2658,4],[2733,2658,2659,4],[2733,2659,2508,4],[2733,2508,2510,4],[2733,2510,2512,4],[2733,2512,2514,4],[2733,2514,2505,4],[2524,2523,2734,4],[2525,2524,2734,4],[2704,2525,2734,4],[2705,2704,2734,4],[2706,2705,2734,4],[2660,2706,2734,4],[2526,2660,2734,4],[2523,2526,2734,4],[2735,2664,2663,4],[2735,2663,2665,4],[2735,2665,2666,4],[2735,2666,2707,4],[2735,2707,2708,4],[2735,2708,2670,4],[2735,2670,2672,4],[2735,2672,2664,4],[2536,2674,2736,4],[2537,2536,2736,4],[2538,2537,2736,4],[2539,2538,2736,4],[2540,2539,2736,4],[2541,2540,2736,4],[2542,2541,2736,4],[2674,2542,2736,4],[2737,2676,2675,4],[2737,2675,2677,4],[2737,2677,2710,4],[2737,2710,2712,4],[2737,2712,2713,4],[2737,2713,2548,4],[2737,2548,2550,4],[2737,2550,2676,4],[2560,2559,2738,4],[2678,2560,2738,4],[2561,2678,2738,4],[2562,2561,2738,4],[2679,2562,2738,4],[2714,2679,2738,4],[2680,2714,2738,4],[2559,2680,2738,4],[2739,2564,2682,4],[2739,2682,2566,4],[2739,2566,2568,4],[2739,2568,2570,4],[2739,2570,2572,4],[2739,2572,2683,4],[2739,2683,2575,4],[2739,2575,2564,4],[2585,2584,2740,4],[2586,2585,2740,4],[2587,2586,2740,4],[2588,2587,2740,4],[2589,2588,2740,4],[2684,2589,2740,4],[2685,2684,2740,4],[2584,2685,2740,4],[2692,2409,2399,6],[2692,2399,2693,6],[2741,2601,2599,6],[2741,2599,2742,6],[2614,2411,2403,6],[2614,2403,2615,6],[2715,2420,2602,6],[2715,2602,2716,6],[2624,2441,2431,6],[2624,2431,2625,6],[2628,2449,2440,6],[2628,2440,2629,6],[2630,2452,2442,6],[2630,2442,2631,6],[2743,2744,2745,6],[2743,2745,2746,6],[2744,2747,2748,6],[2744,2748,2745,6],[2751,2753,2754,6],[2751,2754,2752,6],[2756,2757,2747,6],[2757,2749,2747,6],[2757,2758,2749,6],[2758,2751,2749,6],[2759,2755,2743,6],[2759,2743,2753,6],[2762,2763,2757,6],[2762,2757,2756,6],[2766,2746,2745,6],[2766,2745,2748,6],[2766,2748,2750,6],[2766,2750,2752,6],[2766,2752,2754,6],[2766,2754,2746,6],[2761,2760,2767,6],[2762,2761,2767,6],[2763,2762,2767,6],[2764,2763,2767,6],[2765,2764,2767,6],[2760,2765,2767,6],[2769,2772,2773,6],[2769,2773,2770,6],[2772,2774,2775,6],[2772,2775,2773,6],[2776,2778,2779,6],[2776,2779,2777,6],[2781,2782,2772,6],[2782,2774,2772,6],[2784,2780,2768,6],[2784,2768,2778,6],[2787,2788,2782,6],[2787,2782,2781,6],[2788,2789,2783,6],[2788,2783,2782,6],[2789,2790,2784,6],[2789,2784,2783,6],[2790,2785,2780,6],[2790,2780,2784,6],[2791,2771,2770,6],[2791,2770,2773,6],[2791,2773,2775,6],[2791,2775,2777,6],[2791,2777,2779,6],[2791,2779,2771,6],[2786,2785,2792,6],[2787,2786,2792,6],[2788,2787,2792,6],[2789,2788,2792,6],[2790,2789,2792,6],[2785,2790,2792,6],[2793,2794,2795,6],[2793,2795,2796,6],[2794,2797,2798,6],[2794,2798,2795,6],[2801,2803,2804,6],[2801,2804,2802,6],[2806,2807,2794,6],[2807,2797,2794,6],[2808,2809,2799,6],[2809,2801,2799,6],[2809,2810,2803,6],[2809,2803,2801,6],[2810,2805,2793,6],[2810,2793,2803,6],[2812,2813,2807,6],[2812,2807,2806,6],[2813,2814,2808,6],[2813,2808,2807,6],[2814,2815,2809,6],[2814,2809,2808,6],[2815,2816,2810,6],[2815,2810,2809,6],[2817,2796,2795,6],[2817,2795,2798,6],[2817,2798,2800,6],[2817,2800,2802,6],[2817,2802,2804,6],[2817,2804,2796,6],[2812,2811,2818,6],[2813,2812,2818,6],[2814,2813,2818,6],[2815,2814,2818,6],[2816,2815,2818,6],[2811,2816,2818,6],[2819,2820,2821,6],[2819,2821,2822,6],[2823,2825,2826,6],[2823,2826,2824,6],[2825,2827,2828,6],[2825,2828,2826,6],[2827,2829,2830,6],[2827,2830,2828,6],[2831,2832,2823,6],[2831,2823,2820,6],[2832,2833,2825,6],[2832,2825,2823,6],[2835,2836,2832,6],[2835,2832,2831,6],[2836,2837,2833,6],[2836,2833,2832,6],[2840,2822,2821,6],[2840,2821,2824,6],[2840,2824,2826,6],[2840,2826,2828,6],[2840,2828,2830,6],[2840,2830,2822,6],[2835,2834,2841,6],[2836,2835,2841,6],[2837,2836,2841,6],[2838,2837,2841,6],[2839,2838,2841,6],[2834,2839,2841,6],[2612,2477,2400,5],[2612,2400,2613,5],[2477,2741,2742,5],[2477,2742,2400,5],[2618,2428,2418,5],[2618,2418,2619,5],[2717,2430,2419,5],[2717,2419,2718,5],[2430,2719,2720,5],[2430,2720,2419,5],[2698,2440,2429,5],[2698,2429,2699,5],[2622,2482,2430,5],[2622,2430,2623,5],[2626,2605,2432,5],[2626,2432,2627,5],[2449,2480,2481,5],[2449,2481,2440,5],[2452,2721,2722,5],[2452,2722,2442,5],[2632,2459,2449,5],[2632,2449,2633,5],[2723,2461,2451,5],[2723,2451,2724,5],[2727,2690,2606,5],[2727,2606,2728,5],[2747,2749,2750,7],[2747,2750,2748,7],[2755,2842,2743,7],[2842,2744,2743,7],[2758,2759,2753,7],[2758,2753,2751,7],[2760,2761,2842,7],[2760,2842,2755,7],[2843,2781,2769,7],[2781,2772,2769,7],[2782,2783,2774,7],[2783,2776,2774,7],[2785,2786,2843,7],[2785,2843,2780,7],[2786,2787,2781,7],[2786,2781,2843,7],[2797,2799,2800,7],[2797,2800,2798,7],[2799,2801,2802,7],[2799,2802,2800,7],[2803,2793,2796,7],[2803,2796,2804,7],[2805,2806,2793,7],[2806,2794,2793,7],[2811,2812,2806,7],[2811,2806,2805,7],[2833,2845,2827,7],[2833,2827,2825,7],[2845,2846,2829,7],[2845,2829,2827,7],[2834,2835,2831,7],[2834,2831,2844,7],[2837,2838,2845,7],[2837,2845,2833,7],[2839,2834,2844,7],[2839,2844,2846,7],[2749,2751,2752,8],[2749,2752,2750,8],[2753,2743,2746,8],[2753,2746,2754,8],[2842,2756,2744,8],[2756,2747,2744,8],[2761,2762,2756,8],[2761,2756,2842,8],[2763,2764,2758,8],[2763,2758,2757,8],[2764,2765,2759,8],[2764,2759,2758,8],[2765,2760,2755,8],[2765,2755,2759,8],[2768,2769,2770,8],[2768,2770,2771,8],[2774,2776,2777,8],[2774,2777,2775,8],[2778,2768,2771,8],[2778,2771,2779,8],[2780,2843,2768,8],[2843,2769,2768,8],[2783,2784,2778,8],[2783,2778,2776,8],[2807,2808,2797,8],[2808,2799,2797,8],[2816,2811,2805,8],[2816,2805,2810,8],[2820,2823,2824,8],[2820,2824,2821,8],[2829,2819,2822,8],[2829,2822,2830,8],[2844,2831,2820,8],[2844,2820,2819,8],[2846,2844,2819,8],[2846,2819,2829,8],[2838,2839,2846,8],[2838,2846,2845,8],[2847,2848,2849,2],[2847,2849,2850,2],[2848,2851,2852,2],[2848,2852,2849,2],[2854,2856,2857,2],[2854,2857,2855,2],[2858,2860,2861,2],[2858,2861,2859,2],[2860,2862,2863,2],[2860,2863,2861,2],[2862,2864,2865,2],[2862,2865,2863,2],[2866,2868,2869,2],[2866,2869,2867,2],[2871,2872,2851,2],[2871,2851,2848,2],[2872,2873,2853,2],[2872,2853,2851,2],[2875,2876,2860,2],[2875,2860,2858,2],[2876,2877,2862,2],[2876,2862,2860,2],[2881,2882,2871,2],[2881,2871,2870,2],[2882,2883,2872,2],[2882,2872,2871,2],[2884,2885,2875,2],[2884,2875,2874,2],[2885,2886,2876,2],[2885,2876,2875,2],[2887,2888,2878,2],[2887,2878,2877,2],[2888,2889,2879,2],[2888,2879,2878,2],[2890,2881,2870,2],[2890,2870,2880,2],[2894,2895,2888,2],[2894,2888,2887,2],[2898,2899,2893,2],[2898,2893,2892,2],[2904,2905,2895,2],[2904,2895,2894,2],[2907,2897,2891,2],[2907,2891,2896,2],[2898,2899,2910,2],[2898,2910,2909,2],[2913,2914,2901,2],[2913,2901,2900,2],[2915,2916,2903,2],[2915,2903,2902,2],[2917,2918,2907,2],[2917,2907,2906,2],[2919,2920,2909,2],[2919,2909,2908,2],[2920,2921,2910,2],[2920,2910,2909,2],[2922,2923,2912,2],[2922,2912,2911,2],[2933,2934,2921,2],[2933,2921,2920,2],[2934,2935,2922,2],[2934,2922,2921,2],[2936,2937,2924,2],[2936,2924,2923,2],[2938,2939,2926,2],[2938,2926,2925,2],[2940,2941,2928,2],[2940,2928,2927,2],[2942,2943,2930,2],[2942,2930,2929,2],[2945,2946,2932,2],[2945,2932,2931,2],[2947,2948,2934,2],[2947,2934,2933,2],[2949,2950,2936,2],[2949,2936,2935,2],[2950,2951,2937,2],[2950,2937,2936,2],[2938,2939,2953,2],[2938,2953,2952,2],[2941,2942,2955,2],[2941,2955,2954,2],[2956,2945,2931,2],[2956,2931,2944,2],[2870,2957,2958,2],[2870,2958,2847,2],[2877,2959,2960,2],[2877,2960,2862,2],[2882,2961,2962,2],[2882,2962,2871,2],[2886,2963,2964,2],[2886,2964,2876,2],[2891,2965,2966,2],[2891,2966,2881,2],[2907,2967,2968,2],[2907,2968,2896,2],[2908,2969,2970,2],[2908,2970,2971,2],[2898,2972,2973,2],[2898,2973,2909,2],[2919,2974,2975,2],[2919,2975,2908,2],[2920,2976,2977,2],[2920,2977,2909,2],[2926,2978,2979,2],[2926,2979,2915,2],[2939,2980,2981,2],[2939,2981,2926,2],[2983,2986,2987,2],[2983,2987,2984,2],[2989,2991,2992,2],[2989,2992,2990,2],[2996,2982,2985,2],[2996,2985,2997,2],[2998,2999,2989,2],[2998,2989,2988,2],[3000,3001,2993,2],[3000,2993,2991,2],[3001,3002,2994,2],[3001,2994,2993,2],[3004,3005,2996,2],[3004,2996,2995,2],[3008,3009,3000,2],[3008,3000,2999,2],[3011,3012,3003,2],[3011,3003,3002,2],[3015,3016,3007,2],[3015,3007,3006,2],[3017,3018,3011,2],[3017,3011,3010,2],[3019,3020,3014,2],[3019,3014,3013,2],[3022,3024,3025,2],[3022,3025,3023,2],[3027,3028,3022,2],[3027,3022,3021,2],[3028,3029,3024,2],[3028,3024,3022,2],[3030,3027,3021,2],[3030,3021,3026,2],[3032,3035,3036,2],[3032,3036,3033,2],[3039,3031,3034,2],[3039,3034,3040,2],[3041,3042,3038,2],[3041,3038,3037,2],[3042,3043,3039,2],[3042,3039,3038,2],[3049,3050,3045,2],[3049,3045,3044,2],[3051,3052,3047,2],[3051,3047,3046,2],[3053,3049,3044,2],[3053,3044,3048,2],[3057,3059,3060,2],[3057,3060,3058,2],[3061,3054,3056,2],[3061,3056,3062,2],[3063,3064,3055,2],[3063,3055,3054,2],[3065,3066,3059,2],[3065,3059,3057,2],[3067,3063,3054,2],[3067,3054,3061,2],[3068,3069,3070,2],[3071,3073,3072,2],[3074,3075,3076,2],[3077,3080,3079,2],[3077,3078,3080,2],[3081,3082,3083,2],[3084,3085,3086,2],[3087,3090,3088,2],[3087,3089,3091,2],[3092,3093,3094,2],[3095,3097,3096,2],[3095,3098,3097,2],[3099,3101,3100,2],[3099,3102,3101,2],[3103,3104,3105,2],[3106,3108,3107,2],[3109,3112,3110,2],[3109,3111,3113,2],[3114,3117,3115,2],[3114,3116,3118,2],[3119,3120,3121,2],[3119,3122,3120,2],[3119,3121,3123,2],[3124,3125,3126,2],[3127,3128,3129,2],[3130,3131,3132,2],[3130,3134,3133,2],[3135,3136,3137,2],[3135,3138,3136,2],[3139,3140,3141,2],[3142,3144,3143,2],[3142,3145,3144,2],[3146,3148,3147,2],[3146,3149,3148,2],[3150,3152,3151,2],[3153,3154,3155,2],[3153,3155,3156,2],[3157,3158,3159,2],[3160,3161,3162,2],[3163,3164,3165,2],[3166,3167,3168,2],[3166,3169,3167,2],[3170,3171,3172,2],[3173,3174,3175,2],[3176,3179,3178,2],[3176,3177,3179,2],[3180,3181,3182,2],[3180,3184,3183,2],[3185,3186,3187,2],[3185,3187,3188,2],[3189,3191,3190,2],[3192,3194,3193,2],[3195,3197,3196,2],[3198,3201,3200,2],[3198,3199,3201,2],[3202,3203,3204,2],[3202,3205,3203,2],[3206,3208,3207,2],[2851,2853,3209,0],[2851,3209,2852,0],[2853,3210,3211,0],[2853,3211,3209,0],[3210,3212,3213,0],[3210,3213,3211,0],[2856,3214,3215,0],[2856,3215,2857,0],[2864,2866,2867,0],[2864,2867,2865,0],[2874,2875,2858,0],[2874,2858,3216,0],[3223,3224,3218,0],[3223,3218,3217,0],[3224,3225,3219,0],[3224,3219,3218,0],[3226,3227,3221,0],[3226,3221,3220,0],[3227,2884,2874,0],[3227,2874,3221,0],[2886,2887,2877,0],[2886,2877,2876,0],[3228,2892,2883,0],[3228,2883,2882,0],[2892,2893,3222,0],[2892,3222,2883,0],[3229,3230,3225,0],[3229,3225,3224,0],[3231,3232,3227,0],[3231,3227,3226,0],[3232,3233,2884,0],[3232,2884,3227,0],[3235,2894,2887,0],[3235,2887,2886,0],[2895,3236,2889,0],[2895,2889,2888,0],[3236,2896,2890,0],[3236,2890,2889,0],[2897,2971,3228,0],[2897,3228,2891,0],[3237,2900,3231,0],[3237,3231,3230,0],[2900,2901,3232,0],[2900,3232,3231,0],[3238,2902,3234,0],[3238,3234,3233,0],[2905,2906,3236,0],[2905,3236,2895,0],[3239,2908,2971,0],[3239,2971,2897,0],[2908,2909,2898,0],[2908,2898,2971,0],[3240,2913,2900,0],[3240,2900,3237,0],[3241,2915,2902,0],[3241,2902,3238,0],[2916,3242,2904,0],[2916,2904,2903,0],[3242,3243,2905,0],[3242,2905,2904,0],[3243,2917,2906,0],[3243,2906,2905,0],[2923,2924,3240,0],[2923,3240,2912,0],[3245,3246,2914,0],[3245,2914,2913,0],[3246,2925,3241,0],[3246,3241,2914,0],[2925,2926,2915,0],[2925,2915,3241,0],[2926,2927,2916,0],[2926,2916,2915,0],[2930,3247,2918,0],[2930,2918,2917,0],[2937,3248,3245,0],[2937,3245,2924,0],[3248,3249,3246,0],[3248,3246,3245,0],[2944,2931,3244,0],[2944,3244,3247,0],[2939,2940,3250,0],[2939,3250,2953,0],[2940,2941,2954,0],[2940,2954,3250,0],[2942,2943,3251,0],[2942,3251,2955,0],[3251,2956,2944,0],[3251,2944,2943,0],[2872,3252,3253,0],[2872,3253,2851,0],[2875,3254,3255,0],[2875,3255,2858,0],[2887,3256,3257,0],[2887,3257,2877,0],[2890,3258,3259,0],[2890,3259,2880,0],[3233,3260,3261,0],[3233,3261,2884,0],[3234,3262,3263,0],[3234,3263,2885,0],[2895,3264,3265,0],[2895,3265,2888,0],[2897,3266,3267,0],[2897,3267,2891,0],[2898,3268,3269,0],[2898,3269,2892,0],[2899,3270,3271,0],[2899,3271,2893,0],[2902,3272,3273,0],[2902,3273,3234,0],[3241,3274,3275,0],[3241,3275,3238,0],[3243,3276,3277,0],[3243,3277,2905,0],[2917,3278,3279,0],[2917,3279,2906,0],[2927,3280,3281,0],[2927,3281,2916,0],[3247,3282,3283,0],[3247,3283,2918,0],[2933,3284,3285,0],[2933,3285,2920,0],[2982,2983,2984,0],[2982,2984,2985,0],[2994,3287,3288,0],[2994,3288,3286,0],[2995,2996,2997,0],[2995,2997,3289,0],[3002,3003,3287,0],[3002,3287,2994,0],[3007,3292,2998,0],[3007,2998,3290,0],[3010,3011,3002,0],[3010,3002,3001,0],[3014,3293,3005,0],[3014,3005,3004,0],[3294,3015,3006,0],[3294,3006,3291,0],[3016,3295,3292,0],[3016,3292,3007,0],[3296,3017,3010,0],[3296,3010,3009,0],[3297,3294,3291,0],[3297,3291,3293,0],[3021,3022,3023,0],[3021,3023,3298,0],[3024,3299,3300,0],[3024,3300,3025,0],[3299,3301,3302,0],[3299,3302,3300,0],[3301,3026,3303,0],[3301,3303,3302,0],[3304,3305,3301,0],[3304,3301,3299,0],[3031,3032,3033,0],[3031,3033,3034,0],[3037,3038,3307,0],[3037,3307,3306,0],[3038,3039,3040,0],[3038,3040,3307,0],[3308,3309,3032,0],[3308,3032,3031,0],[3043,3308,3031,0],[3043,3031,3039,0],[3044,3045,3310,0],[3044,3310,3311,0],[3046,3047,3313,0],[3046,3313,3312,0],[3314,3048,3316,0],[3314,3316,3315,0],[3055,3057,3058,0],[3055,3058,3317,0],[3059,3318,3319,0],[3059,3319,3060,0],[3320,3067,3061,0],[3320,3061,3318,0],[3321,3322,3323,0],[3324,3326,3325,0],[3068,3327,3069,0],[3068,3070,3328,0],[3071,3072,3329,0],[3071,3330,3073,0],[3331,3333,3332,0],[3074,3334,3075,0],[3077,3335,3078,0],[3084,3086,3336,0],[3087,3088,3089,0],[3337,3340,3338,0],[3337,3339,3341,0],[3342,3343,3344,0],[3092,3345,3093,0],[3095,3096,3346,0],[3099,3100,3347,0],[3099,3347,3102,0],[3103,3348,3104,0],[3106,3349,3108,0],[3350,3351,3352,0],[3350,3352,3353,0],[3354,3355,3356,0],[3109,3113,3112,0],[3357,3358,3359,0],[3357,3360,3358,0],[3361,3362,3363,0],[3127,3364,3128,0],[3127,3365,3364,0],[3366,3368,3367,0],[3130,3132,3134,0],[3139,3369,3140,0],[3142,3143,3370,0],[3146,3147,3371,0],[3146,3371,3149,0],[3150,3151,3372,0],[3153,3373,3154,0],[3374,3375,3376,0],[3374,3378,3377,0],[3374,3376,3378,0],[3379,3380,3381,0],[3379,3382,3380,0],[3163,3384,3383,0],[3166,3168,3385,0],[3386,3387,3388,0],[3170,3389,3171,0],[3390,3393,3391,0],[3390,3392,3394,0],[3173,3395,3174,0],[3185,3396,3186,0],[3189,3397,3398,0],[3192,3399,3400,0],[3192,3193,3399,0],[3192,3400,3194,0],[3401,3402,3403,0],[3401,3405,3404,0],[3401,3403,3405,0],[3202,3406,3205,0],[3202,3204,3406,0],[3206,3407,3408,0],[3212,2854,2855,1],[3212,2855,3213,1],[3214,3216,3409,1],[3214,3409,3215,1],[3216,2858,2859,1],[3216,2859,3409,1],[2868,2847,2850,1],[2868,2850,2869,1],[3217,3218,3212,1],[3217,3212,3210,1],[3218,3219,2854,1],[3218,2854,3212,1],[3219,3220,2856,1],[3219,2856,2854,1],[3220,3221,3214,1],[3220,3214,2856,1],[3221,2874,3216,1],[3221,3216,3214,1],[2880,2870,2847,1],[2880,2847,2868,1],[2883,3222,2873,1],[2883,2873,2872,1],[3222,3223,3217,1],[3222,3217,2873,1],[2893,3410,3223,1],[2893,3223,3222,1],[3410,3229,3224,1],[3410,3224,3223,1],[3230,3231,3226,1],[3230,3226,3225,1],[2971,2898,2892,1],[2971,2892,3228,1],[2899,3411,3410,1],[2899,3410,2893,1],[3411,3412,3229,1],[3411,3229,3410,1],[2901,3238,3233,1],[2901,3233,3232,1],[2902,2903,3235,1],[2902,3235,3234,1],[2903,2904,2894,1],[2903,2894,3235,1],[2906,2907,2896,1],[2906,2896,3236,1],[2899,3411,2911,1],[2899,2911,2910,1],[2914,3241,3238,1],[2914,3238,2901,1],[2918,3239,2897,1],[2918,2897,2907,1],[3244,2919,2908,1],[3244,2908,3239,1],[2924,3245,2913,1],[2924,2913,3240,1],[2928,2929,3243,1],[2928,3243,3242,1],[2929,2930,2917,1],[2929,2917,3243,1],[2932,2933,2920,1],[2932,2920,2919,1],[2935,2936,2923,1],[2935,2923,2922,1],[2943,2944,3247,1],[2943,3247,2930,1],[2946,2947,2933,1],[2946,2933,2932,1],[2948,2949,2935,1],[2948,2935,2934,1],[2951,3413,3248,1],[2951,3248,2937,1],[3413,3414,3249,1],[3413,3249,3248,1],[3414,2952,2938,1],[3414,2938,3249,1],[2957,2871,2848,1],[2957,2848,2958,1],[3252,2873,2853,1],[3252,2853,3253,1],[3254,2876,2860,1],[3254,2860,3255,1],[3415,2877,2862,1],[3415,2862,3416,1],[2959,2878,2864,1],[2959,2864,2960,1],[3417,2879,2866,1],[3417,2866,3418,1],[3419,2885,2875,1],[3419,2875,3420,1],[2963,2887,2877,1],[2963,2877,2964,1],[3256,2888,2878,1],[3256,2878,3257,1],[3258,2881,2870,1],[3258,2870,3259,1],[3421,2894,2887,1],[3421,2887,3422,1],[3270,3411,3410,1],[3270,3410,3271,1],[3272,2903,3235,1],[3272,3235,3273,1],[2976,2921,2910,1],[2976,2910,2977,1],[3423,2944,3247,1],[3423,3247,3424,1],[2986,2988,3425,1],[2986,3425,2987,1],[2988,2989,2990,1],[2988,2990,3425,1],[2991,2993,3426,1],[2991,3426,2992,1],[2993,2994,3286,1],[2993,3286,3426,1],[3287,3427,3428,1],[3287,3428,3288,1],[3427,2995,3289,1],[3427,3289,3428,1],[3430,3290,2986,1],[3430,2986,2983,1],[3290,2998,2988,1],[3290,2988,2986,1],[3003,3431,3427,1],[3003,3427,3287,1],[3006,3007,3290,1],[3006,3290,3430,1],[3292,3008,2999,1],[3292,2999,2998,1],[3012,3013,3431,1],[3012,3431,3003,1],[3293,3291,3429,1],[3293,3429,3005,1],[3295,3432,3008,1],[3295,3008,3292,1],[3020,3297,3293,1],[3020,3293,3014,1],[3026,3021,3298,1],[3026,3298,3303,1],[3035,3037,3306,1],[3035,3306,3036,1],[3433,3041,3037,1],[3433,3037,3035,1],[3045,3046,3312,1],[3045,3312,3310,1],[3047,3314,3315,1],[3047,3315,3313,1],[3048,3044,3311,1],[3048,3311,3316,1],[3052,3434,3314,1],[3052,3314,3047,1],[3434,3053,3048,1],[3434,3048,3314,1],[3054,3055,3317,1],[3054,3317,3056,1],[3064,3065,3057,1],[3064,3057,3055,1],[3321,3435,3322,1],[3324,3436,3326,1],[3068,3328,3327,1],[3071,3329,3330,1],[3331,3437,3438,1],[3074,3076,3439,1],[3081,3440,3082,1],[3087,3091,3090,1],[3337,3338,3339,1],[3337,3341,3340,1],[3342,3441,3343,1],[3342,3344,3442,1],[3443,3446,3445,1],[3443,3444,3446,1],[3095,3346,3098,1],[3103,3447,3348,1],[3103,3105,3447,1],[3106,3448,3349,1],[3350,3353,3449,1],[3354,3356,3450,1],[3109,3110,3111,1],[3451,3452,3453,1],[3451,3455,3454,1],[3451,3453,3455,1],[3114,3118,3117,1],[3357,3359,3456,1],[3124,3457,3125,1],[3124,3126,3458,1],[3459,3462,3461,1],[3459,3460,3462,1],[3361,3463,3362,1],[3127,3129,3365,1],[3366,3464,3465,1],[3366,3465,3368,1],[3135,3466,3138,1],[3135,3137,3466,1],[3139,3141,3467,1],[3142,3370,3145,1],[3150,3468,3152,1],[3150,3372,3468,1],[3153,3156,3373,1],[3379,3381,3469,1],[3157,3470,3158,1],[3160,3162,3471,1],[3163,3165,3384,1],[3386,3472,3387,1],[3390,3391,3392,1],[3180,3182,3184,1],[3185,3188,3396,1],[3189,3398,3191,1],[3195,3473,3474,1],[3198,3475,3199,1],[3206,3207,3407,1],[2870,2871,2848,3],[2870,2848,2847,3],[2873,3217,3210,3],[2873,3210,2853,3],[2877,2878,2864,3],[2877,2864,2862,3],[2878,2879,2866,3],[2878,2866,2864,3],[2879,2880,2868,3],[2879,2868,2866,3],[3225,3226,3220,3],[3225,3220,3219,3],[2889,2890,2880,3],[2889,2880,2879,3],[2891,3228,2882,3],[2891,2882,2881,3],[3233,3234,2885,3],[3233,2885,2884,3],[3234,3235,2886,3],[3234,2886,2885,3],[2896,2891,2881,3],[2896,2881,2890,3],[3412,3237,3230,3],[3412,3230,3229,3],[3411,3412,2912,3],[3411,2912,2911,3],[2912,3240,3237,3],[2912,3237,3412,3],[2921,2922,2911,3],[2921,2911,2910,3],[2927,2928,3242,3],[2927,3242,2916,3],[3247,3244,3239,3],[3247,3239,2918,3],[2931,2932,2919,3],[2931,2919,3244,3],[3249,2938,2925,3],[3249,2925,3246,3],[2939,2940,2927,3],[2939,2927,2926,3],[2941,2942,2929,3],[2941,2929,2928,3],[2871,3476,3477,3],[2871,3477,2848,3],[3476,2872,2851,3],[3476,2851,3477,3],[2873,3478,3479,3],[2873,3479,2853,3],[2876,3415,3416,3],[2876,3416,2860,3],[2878,3417,3418,3],[2878,3418,2864,3],[2880,3480,3481,3],[2880,3481,2868,3],[2881,3482,3483,3],[2881,3483,2870,3],[3484,3222,2873,3],[3484,2873,3485,3],[2884,3419,3420,3],[2884,3420,2874,3],[2885,3486,3487,3],[2885,3487,2875,3],[3486,2886,2876,3],[3486,2876,3487,3],[2965,3228,2882,3],[2965,2882,2966,3],[3228,3488,3489,3],[3228,3489,2882,3],[3488,2892,2883,3],[3488,2883,3489,3],[3235,3421,3422,3],[3235,3422,2886,3],[3264,3236,2889,3],[3264,2889,3265,3],[3490,2891,2881,3],[3490,2881,3491,3],[3238,3492,3493,3],[3238,3493,3233,3],[3494,2907,2896,3],[3494,2896,3495,3],[2967,2897,2891,3],[2967,2891,2968,3],[2899,3496,3497,3],[2899,3497,2910,3],[3274,2915,2902,3],[3274,2902,3275,3],[3498,3243,2905,3],[3498,2905,3499,3],[3278,2918,2907,3],[3278,2907,3279,3],[3244,3500,3501,3],[3244,3501,3239,3],[3502,2922,2911,3],[3502,2911,3503,3],[2978,2927,2916,3],[2978,2916,2979,3],[3280,2928,3242,3],[3280,3242,3281,3],[2928,3504,3505,3],[2928,3505,3242,3],[3282,3244,3239,3],[3282,3239,3283,3],[3506,2932,2919,3],[3506,2919,3507,3],[2932,3508,3509,3],[2932,3509,2919,3],[3510,2941,2928,3],[3510,2928,3511,3],[2943,3423,3424,3],[2943,3424,2930,3],[3429,3430,2983,3],[3429,2983,2982,3],[2999,3000,2991,3],[2999,2991,2989,3],[3431,3004,2995,3],[3431,2995,3427,3],[3005,3429,2982,3],[3005,2982,2996,3],[3291,3006,3430,3],[3291,3430,3429,3],[3009,3010,3001,3],[3009,3001,3000,3],[3013,3014,3004,3],[3013,3004,3431,3],[3432,3296,3009,3],[3432,3009,3008,3],[3018,3512,3012,3],[3018,3012,3011,3],[3512,3019,3013,3],[3512,3013,3012,3],[3029,3304,3299,3],[3029,3299,3024,3],[3305,3030,3026,3],[3305,3026,3301,3],[3309,3433,3035,3],[3309,3035,3032,3],[3050,3051,3046,3],[3050,3046,3045,3],[3318,3061,3062,3],[3318,3062,3319,3],[3066,3320,3318,3],[3066,3318,3059,3],[3321,3323,3513,3],[3324,3514,3436,3],[3331,3332,3437,3],[3331,3438,3333,3],[3074,3439,3334,3],[3077,3079,3335,3],[3081,3515,3440,3],[3081,3083,3515,3],[3084,3516,3085,3],[3092,3517,3345,3],[3092,3094,3517,3],[3443,3518,3444,3],[3443,3445,3518,3],[3106,3107,3448,3],[3354,3450,3519,3],[3114,3115,3116,3],[3357,3456,3360,3],[3119,3123,3122,3],[3124,3458,3457,3],[3459,3520,3460,3],[3459,3461,3520,3],[3361,3363,3521,3],[3366,3367,3464,3],[3130,3133,3131,3],[3139,3467,3369,3],[3374,3377,3375,3],[3379,3469,3382,3],[3157,3159,3522,3],[3160,3523,3161,3],[3160,3471,3523,3],[3163,3383,3164,3],[3166,3385,3169,3],[3386,3524,3472,3],[3386,3388,3524,3],[3170,3172,3525,3],[3390,3394,3393,3],[3173,3526,3395,3],[3173,3175,3526,3],[3176,3527,3177,3],[3180,3183,3181,3],[3189,3190,3397,3],[3195,3196,3473,3],[3195,3474,3197,3],[3206,3408,3208,3],[3528,2850,2849,4],[3528,2849,2852,4],[3528,2852,3209,4],[3528,3209,3211,4],[3528,3211,3213,4],[3528,3213,2855,4],[3528,2855,2857,4],[3528,2857,3215,4],[3528,3215,3409,4],[3528,3409,2859,4],[3528,2859,2861,4],[3528,2861,2863,4],[3528,2863,2865,4],[3528,2865,2867,4],[3528,2867,2869,4],[3528,2869,2850,4],[2946,2945,3529,4],[2947,2946,3529,4],[2948,2947,3529,4],[2949,2948,3529,4],[2950,2949,3529,4],[2951,2950,3529,4],[3413,2951,3529,4],[3414,3413,3529,4],[2952,3414,3529,4],[2953,2952,3529,4],[3250,2953,3529,4],[2954,3250,3529,4],[2955,2954,3529,4],[3251,2955,3529,4],[2956,3251,3529,4],[2945,2956,3529,4],[3530,2985,2984,4],[3530,2984,2987,4],[3530,2987,3425,4],[3530,3425,2990,4],[3530,2990,2992,4],[3530,2992,3426,4],[3530,3426,3286,4],[3530,3286,3288,4],[3530,3288,3428,4],[3530,3428,3289,4],[3530,3289,2997,4],[3530,2997,2985,4],[3015,3294,3531,4],[3016,3015,3531,4],[3295,3016,3531,4],[3432,3295,3531,4],[3296,3432,3531,4],[3017,3296,3531,4],[3018,3017,3531,4],[3512,3018,3531,4],[3019,3512,3531,4],[3020,3019,3531,4],[3297,3020,3531,4],[3294,3297,3531,4],[3532,3298,3023,4],[3532,3023,3025,4],[3532,3025,3300,4],[3532,3300,3302,4],[3532,3302,3303,4],[3532,3303,3298,4],[3028,3027,3533,4],[3029,3028,3533,4],[3304,3029,3533,4],[3305,3304,3533,4],[3030,3305,3533,4],[3027,3030,3533,4],[3534,3034,3033,4],[3534,3033,3036,4],[3534,3036,3306,4],[3534,3306,3307,4],[3534,3307,3040,4],[3534,3040,3034,4],[3309,3308,3535,4],[3433,3309,3535,4],[3041,3433,3535,4],[3042,3041,3535,4],[3043,3042,3535,4],[3308,3043,3535,4],[3536,3311,3310,4],[3536,3310,3312,4],[3536,3312,3313,4],[3536,3313,3315,4],[3536,3315,3316,4],[3536,3316,3311,4],[3050,3049,3537,4],[3051,3050,3537,4],[3052,3051,3537,4],[3434,3052,3537,4],[3053,3434,3537,4],[3049,3053,3537,4],[3538,3056,3317,4],[3538,3317,3058,4],[3538,3058,3060,4],[3538,3060,3319,4],[3538,3319,3062,4],[3538,3062,3056,4],[3064,3063,3539,4],[3065,3064,3539,4],[3066,3065,3539,4],[3320,3066,3539,4],[3067,3320,3539,4],[3063,3067,3539,4],[3478,3217,3210,5],[3478,3210,3479,5],[2961,2883,2872,5],[2961,2872,2962,5],[2883,3484,3485,5],[2883,3485,2872,5],[2889,3540,3541,5],[2889,3541,2879,5],[2893,3542,3543,5],[2893,3543,3222,5],[3260,3234,2885,5],[3260,2885,3261,5],[3236,3544,3545,5],[3236,3545,2889,5],[3544,2896,2890,5],[3544,2890,3545,5],[2896,3490,3491,5],[2896,3491,2890,5],[3268,2899,2893,5],[3268,2893,3269,5],[3492,2902,3234,5],[3492,3234,3493,5],[2904,3546,3547,5],[2904,3547,2894,5],[2905,3548,3549,5],[2905,3549,2895,5],[3548,2906,3236,5],[3548,3236,3549,5],[2906,3494,3495,5],[2906,3495,3236,5],[2969,2909,2898,5],[2969,2898,2970,5],[2972,2899,2910,5],[2972,2910,2973,5],[2916,3550,3551,5],[2916,3551,2903,5],[3242,3498,3499,5],[3242,3499,2904,5],[3276,2917,2906,5],[3276,2906,3277,5],[3500,2919,2908,5],[3500,2908,3501,5],[2974,2920,2909,5],[2974,2909,2975,5],[2921,3502,3503,5],[2921,3503,2910,5],[2929,3552,3553,5],[2929,3553,3243,5],[3552,2930,2917,5],[3552,2917,3553,5],[2931,3506,3507,5],[2931,3507,3244,5],[3508,2933,2920,5],[3508,2920,3509,5],[2938,3554,3555,5],[2938,3555,2925,5],[3554,2939,2926,5],[3554,2926,3555,5],[2980,2940,2927,5],[2980,2927,2981,5],[2940,3510,3511,5],[2940,3511,2927,5],[2941,3556,3557,5],[2941,3557,2928,5],[3556,2942,2929,5],[3556,2929,3557,5],[2944,3558,3559,5],[2944,3559,3247,5],[3321,3513,3435,5],[3324,3325,3514,5],[3084,3336,3516,5],[3342,3442,3441,5],[3350,3449,3351,5],[3354,3519,3355,5],[3451,3454,3452,5],[3361,3521,3463,5],[3157,3522,3470,5],[3170,3525,3389,5],[3176,3178,3527,5],[3198,3200,3475,5],[3401,3404,3402,5],[3480,2870,2847,6],[3480,2847,3481,6],[3482,2882,2871,6],[3482,2871,3483,6],[3540,2890,2880,6],[3540,2880,3541,6],[3542,3410,3223,6],[3542,3223,3543,6],[3262,3235,2886,6],[3262,2886,3263,6],[3266,2971,3228,6],[3266,3228,3267,6],[3546,2905,2895,6],[3546,2895,3547,6],[3496,3411,2911,6],[3496,2911,3497,6],[3550,3242,2904,6],[3550,2904,3551,6],[3504,2929,3243,6],[3504,3243,3505,6],[3284,2934,2921,6],[3284,2921,3285,6],[3558,2931,3244,6],[3558,3244,3559,6],[3560,3561,3562,6],[3560,3562,3563,6],[3566,3567,3561,6],[3566,3561,3560,6],[3570,3563,3562,6],[3570,3562,3564,6],[3570,3564,3565,6],[3570,3565,3563,6],[3567,3566,3571,6],[3568,3567,3571,6],[3569,3568,3571,6],[3566,3569,3571,6],[3572,3573,3574,6],[3572,3574,3575,6],[3576,3578,3579,6],[3576,3579,3577,6],[3580,3581,3573,6],[3580,3573,3572,6],[3581,3582,3576,6],[3581,3576,3573,6],[3582,3583,3578,6],[3582,3578,3576,6],[3584,3575,3574,6],[3584,3574,3577,6],[3584,3577,3579,6],[3584,3579,3575,6],[3581,3580,3585,6],[3582,3581,3585,6],[3583,3582,3585,6],[3580,3583,3585,6],[3586,3587,3588,6],[3586,3588,3589,6],[3587,3590,3591,6],[3587,3591,3588,6],[3592,3586,3589,6],[3592,3589,3593,6],[3598,3589,3588,6],[3598,3588,3591,6],[3598,3591,3593,6],[3598,3593,3589,6],[3595,3594,3599,6],[3596,3595,3599,6],[3597,3596,3599,6],[3594,3597,3599,6],[3601,3604,3605,6],[3601,3605,3602,6],[3604,3606,3607,6],[3604,3607,3605,6],[3610,3611,3606,6],[3610,3606,3604,6],[3611,3608,3600,6],[3611,3600,3606,6],[3612,3603,3602,6],[3612,3602,3605,6],[3612,3605,3607,6],[3612,3607,3603,6],[3609,3608,3613,6],[3610,3609,3613,6],[3611,3610,3613,6],[3608,3611,3613,6],[3561,3614,3564,7],[3561,3564,3562,7],[3614,3615,3565,7],[3614,3565,3564,7],[3567,3568,3614,7],[3567,3614,3561,7],[3568,3569,3615,7],[3568,3615,3614,7],[3590,3592,3593,7],[3590,3593,3591,7],[3594,3595,3587,7],[3594,3587,3586,7],[3595,3596,3590,7],[3595,3590,3587,7],[3597,3594,3586,7],[3597,3586,3592,7],[3600,3601,3602,7],[3600,3602,3603,7],[3615,3560,3563,8],[3615,3563,3565,8],[3569,3566,3560,8],[3569,3560,3615,8],[3573,3576,3577,8],[3573,3577,3574,8],[3578,3572,3575,8],[3578,3575,3579,8],[3583,3580,3572,8],[3583,3572,3578,8],[3596,3597,3592,8],[3596,3592,3590,8],[3606,3600,3603,8],[3606,3603,3607,8],[3608,3609,3601,8],[3608,3601,3600,8],[3609,3610,3604,8],[3609,3604,3601,8],[3616,3617,3618,1],[3616,3618,3619,1],[3622,3624,3625,1],[3622,3625,3623,1],[3626,3628,3629,1],[3626,3629,3627,1],[3630,3632,3633,1],[3630,3633,3631,1],[3635,3636,3617,1],[3635,3617,3616,1],[3637,3638,3621,1],[3637,3621,3620,1],[3641,3642,3628,1],[3641,3628,3626,1],[3643,3635,3616,1],[3643,3616,3634,1],[3646,3647,3640,1],[3646,3640,3639,1],[3647,3648,3641,1],[3647,3641,3640,1],[3648,3649,3642,1],[3648,3642,3641,1],[3654,3655,3645,1],[3654,3645,3644,1],[3659,3660,3649,1],[3659,3649,3648,1],[3649,3650,3661,1],[3649,3661,3660,1],[3662,3663,3652,1],[3662,3652,3651,1],[3663,3664,3653,1],[3663,3653,3652,1],[3666,3667,3656,1],[3666,3656,3655,1],[3667,3668,3657,1],[3667,3657,3656,1],[3668,3669,3658,1],[3668,3658,3657,1],[3659,3660,3670,1],[3660,3671,3670,1],[3663,3664,3675,1],[3663,3675,3674,1],[3679,3680,3673,1],[3679,3673,3672,1],[3682,3676,3665,1],[3682,3665,3675,1],[3685,3686,3678,1],[3685,3678,3677,1],[3688,3689,3680,1],[3688,3680,3679,1],[3689,3690,3681,1],[3689,3681,3680,1],[3691,3683,3676,1],[3691,3676,3682,1],[3694,3695,3685,1],[3694,3685,3684,1],[3696,3697,3688,1],[3696,3688,3687,1],[3698,3699,3690,1],[3698,3690,3689,1],[3700,3701,3693,1],[3700,3693,3692,1],[3702,3703,3695,1],[3702,3695,3694,1],[3704,3705,3698,1],[3704,3698,3697,1],[3705,3706,3699,1],[3705,3699,3698,1],[3707,3644,3636,1],[3707,3636,3708,1],[3709,3656,3711,1],[3709,3711,3710,1],[3712,3664,3653,1],[3712,3653,3713,1],[3714,3666,3655,1],[3714,3655,3715,1],[3716,3664,3675,1],[3716,3675,3717,1],[3718,3665,3720,1],[3718,3720,3719,1],[3721,3723,3666,1],[3721,3666,3722,1],[3724,3681,3674,1],[3724,3674,3725,1],[3726,3683,3676,1],[3726,3676,3727,1],[3728,3694,3684,1],[3728,3684,3729,1],[3730,3732,3691,1],[3730,3691,3731,1],[3735,3737,3738,1],[3735,3738,3736,1],[3737,3739,3740,1],[3737,3740,3738,1],[3739,3741,3742,1],[3739,3742,3740,1],[3741,3743,3744,1],[3741,3744,3742,1],[3747,3748,3734,1],[3747,3734,3733,1],[3749,3750,3739,1],[3749,3739,3737,1],[3751,3752,3746,1],[3751,3746,3745,1],[3753,3754,3748,1],[3753,3748,3747,1],[3755,3756,3752,1],[3755,3752,3751,1],[3757,3759,3760,1],[3757,3760,3758,1],[3759,3761,3762,1],[3759,3762,3760,1],[3761,3763,3764,1],[3761,3764,3762,1],[3765,3767,3768,1],[3765,3768,3766,1],[3770,3771,3759,1],[3770,3759,3757,1],[3772,3773,3765,1],[3772,3765,3763,1],[3773,3774,3767,1],[3773,3767,3765,1],[3777,3776,3769,1],[3777,3769,3775,1],[3778,3780,3781,1],[3778,3781,3779,1],[3785,3786,3783,1],[3785,3783,3782,1],[3786,3787,3784,1],[3786,3784,3783,1],[3792,3794,3795,1],[3792,3795,3793,1],[3796,3788,3790,1],[3796,3790,3797,1],[3799,3800,3791,1],[3799,3791,3789,1],[3806,3807,3801,1],[3806,3801,3800,1],[3807,3808,3802,1],[3807,3802,3801,1],[3808,3809,3803,1],[3808,3803,3802,1],[3810,3805,3798,1],[3810,3798,3804,1],[3811,3813,3814,1],[3811,3814,3812,1],[3813,3815,3816,1],[3813,3816,3814,1],[3822,3823,3815,1],[3822,3815,3813,1],[3823,3824,3817,1],[3823,3817,3815,1],[3825,3826,3819,1],[3825,3819,3818,1],[3827,3828,3821,1],[3827,3821,3820,1],[3829,3830,3823,1],[3829,3823,3822,1],[3617,3620,3831,0],[3617,3831,3618,0],[3621,3622,3623,0],[3621,3623,3832,0],[3634,3616,3619,0],[3634,3619,3834,0],[3835,3836,3632,0],[3835,3632,3630,0],[3837,3643,3634,0],[3837,3634,3833,0],[3838,3644,3636,0],[3838,3636,3635,0],[3645,3711,3638,0],[3645,3638,3637,0],[3651,3652,3837,0],[3651,3837,3836,0],[3652,3653,3643,0],[3652,3643,3837,0],[3653,3838,3635,0],[3653,3635,3643,0],[3720,3654,3644,0],[3720,3644,3838,0],[3657,3658,3647,0],[3657,3647,3646,0],[3660,3661,3672,0],[3660,3672,3671,0],[3661,3662,3673,0],[3661,3673,3672,0],[3662,3663,3674,0],[3662,3674,3673,0],[3723,3840,3667,0],[3723,3667,3666,0],[3677,3678,3669,0],[3677,3669,3668,0],[3841,3679,3672,0],[3841,3672,3671,0],[3683,3842,3839,0],[3683,3839,3676,0],[3842,3843,3723,0],[3842,3723,3839,0],[3684,3685,3677,0],[3684,3677,3840,0],[3687,3688,3679,0],[3687,3679,3841,0],[3692,3693,3843,0],[3692,3843,3842,0],[3732,3844,3683,0],[3732,3683,3691,0],[3847,3700,3692,0],[3847,3692,3844,0],[3848,3849,3846,0],[3848,3846,3845,0],[3849,3850,3696,0],[3849,3696,3846,0],[3850,3704,3697,0],[3850,3697,3696,0],[3851,3847,3844,0],[3851,3844,3732,0],[3644,3852,3853,0],[3644,3853,3636,0],[3651,3854,3855,0],[3651,3855,3836,0],[3666,3856,3857,0],[3666,3857,3655,0],[3723,3858,3859,0],[3723,3859,3666,0],[3680,3724,3725,0],[3680,3725,3673,0],[3691,3726,3727,0],[3691,3727,3682,0],[3844,3860,3861,0],[3844,3861,3683,0],[3863,3865,3866,0],[3863,3866,3864,0],[3865,3745,3867,0],[3865,3867,3866,0],[3746,3733,3862,0],[3746,3862,3868,0],[3869,3749,3737,0],[3869,3737,3735,0],[3870,3871,3743,0],[3870,3743,3741,0],[3871,3872,3863,0],[3871,3863,3743,0],[3873,3874,3750,0],[3873,3750,3749,0],[3874,3875,3870,0],[3874,3870,3750,0],[3876,3757,3758,0],[3876,3758,3877,0],[3763,3765,3766,0],[3763,3766,3764,0],[3767,3878,3879,0],[3767,3879,3768,0],[3878,3876,3877,0],[3878,3877,3879,0],[3769,3770,3757,0],[3769,3757,3876,0],[3774,3775,3878,0],[3774,3878,3767,0],[3776,3881,3770,0],[3776,3770,3769,0],[3882,3883,3880,0],[3882,3880,3771,0],[3884,3885,3774,0],[3884,3774,3773,0],[3888,3890,3891,0],[3888,3891,3889,0],[3894,3886,3887,0],[3894,3887,3895,0],[3896,3897,3778,0],[3896,3778,3886,0],[3897,3898,3780,0],[3897,3780,3778,0],[3898,3782,3888,0],[3898,3888,3780,0],[3782,3783,3890,0],[3782,3890,3888,0],[3783,3784,3892,0],[3783,3892,3890,0],[3899,3900,3894,0],[3899,3894,3893,0],[3901,3902,3898,0],[3901,3898,3897,0],[3903,3904,3900,0],[3903,3900,3899,0],[3905,3796,3797,0],[3905,3797,3906,0],[3804,3798,3788,0],[3804,3788,3796,0],[3805,3908,3799,0],[3805,3799,3798,0],[3908,3806,3800,0],[3908,3800,3799,0],[3909,3810,3804,0],[3909,3804,3907,0],[3910,3911,3912,0],[3910,3912,3913,0],[3911,3914,3915,0],[3911,3915,3912,0],[3818,3819,3911,0],[3818,3911,3910,0],[3826,3827,3820,0],[3826,3820,3819,0],[3828,3917,3916,0],[3828,3916,3821,0],[3917,3829,3822,0],[3917,3822,3916,0],[3620,3621,3832,2],[3620,3832,3831,2],[3628,3630,3631,2],[3628,3631,3629,2],[3636,3637,3620,2],[3636,3620,3617,2],[3639,3640,3624,2],[3639,3624,3622,2],[3640,3641,3626,2],[3640,3626,3624,2],[3642,3835,3630,2],[3642,3630,3628,2],[3644,3645,3637,2],[3644,3637,3636,2],[3649,3650,3835,2],[3649,3835,3642,2],[3650,3651,3836,2],[3650,3836,3835,2],[3655,3656,3711,2],[3655,3711,3645,2],[3656,3657,3646,2],[3656,3646,3711,2],[3658,3659,3648,2],[3658,3648,3647,2],[3650,3651,3662,2],[3650,3662,3661,2],[3665,3918,3654,2],[3665,3654,3720,2],[3918,3666,3655,2],[3918,3655,3654,2],[3675,3665,3664,2],[3665,3720,3664,2],[3840,3677,3668,2],[3840,3668,3667,2],[3678,3919,3670,2],[3678,3670,3669,2],[3843,3684,3840,2],[3843,3840,3723,2],[3686,3920,3919,2],[3686,3919,3678,2],[3693,3694,3684,2],[3693,3684,3843,2],[3695,3845,3686,2],[3695,3686,3685,2],[3846,3696,3687,2],[3846,3687,3920,2],[3699,3732,3691,2],[3699,3691,3690,2],[3701,3702,3694,2],[3701,3694,3693,2],[3703,3848,3845,2],[3703,3845,3695,2],[3706,3851,3732,2],[3706,3732,3699,2],[3838,3707,3708,2],[3838,3708,3635,2],[3720,3921,3922,2],[3720,3922,3838,2],[3675,3718,3664,2],[3718,3719,3664,2],[3842,3923,3924,2],[3842,3924,3839,2],[3732,3925,3926,2],[3732,3926,3691,2],[3734,3735,3736,2],[3734,3736,3927,2],[3743,3863,3864,2],[3743,3864,3744,2],[3745,3746,3868,2],[3745,3868,3867,2],[3748,3869,3735,2],[3748,3735,3734,2],[3750,3870,3741,2],[3750,3741,3739,2],[3872,3928,3865,2],[3872,3865,3863,2],[3752,3747,3733,2],[3752,3733,3746,2],[3754,3929,3869,2],[3754,3869,3748,2],[3929,3873,3749,2],[3929,3749,3869,2],[3875,3930,3871,2],[3875,3871,3870,2],[3931,3932,3928,2],[3931,3928,3872,2],[3932,3755,3751,2],[3932,3751,3928,2],[3756,3753,3747,2],[3756,3747,3752,2],[3880,3772,3763,2],[3880,3763,3761,2],[3775,3769,3876,2],[3775,3876,3878,2],[3881,3882,3771,2],[3881,3771,3770,2],[3883,3933,3772,2],[3883,3772,3880,2],[3885,3777,3775,2],[3885,3775,3774,2],[3886,3778,3779,2],[3886,3779,3887,2],[3890,3892,3934,2],[3890,3934,3891,2],[3892,3893,3935,2],[3892,3935,3934,2],[3893,3894,3895,2],[3893,3895,3935,2],[3784,3899,3893,2],[3784,3893,3892,2],[3900,3896,3886,2],[3900,3886,3894,2],[3936,3901,3897,2],[3936,3897,3896,2],[3794,3937,3938,2],[3794,3938,3795,2],[3937,3905,3906,2],[3937,3906,3938,2],[3800,3801,3792,2],[3800,3792,3791,2],[3907,3804,3796,2],[3907,3796,3905,2],[3809,3909,3907,2],[3809,3907,3803,2],[3939,3811,3812,2],[3939,3812,3940,2],[3815,3817,3941,2],[3815,3941,3816,2],[3817,3910,3913,2],[3817,3913,3941,2],[3819,3820,3914,2],[3819,3914,3911,2],[3820,3821,3939,2],[3820,3939,3914,2],[3916,3822,3813,2],[3916,3813,3811,2],[3942,3825,3818,2],[3942,3818,3824,2],[3624,3626,3627,3],[3624,3627,3625,3],[3632,3833,3943,3],[3632,3943,3633,3],[3833,3634,3834,3],[3833,3834,3943,3],[3638,3639,3622,3],[3638,3622,3621,3],[3836,3837,3833,3],[3836,3833,3632,3],[3711,3646,3639,3],[3711,3639,3638,3],[3664,3720,3838,3],[3664,3838,3653,3],[3669,3670,3659,3],[3669,3659,3658,3],[3676,3839,3918,3],[3676,3918,3665,3],[3839,3723,3666,3],[3839,3666,3918,3],[3919,3841,3671,3],[3919,3671,3670,3],[3680,3681,3674,3],[3680,3674,3673,3],[3681,3682,3675,3],[3681,3675,3674,3],[3920,3687,3841,3],[3920,3841,3919,3],[3690,3691,3682,3],[3690,3682,3681,3],[3844,3692,3842,3],[3844,3842,3683,3],[3845,3846,3920,3],[3845,3920,3686,3],[3697,3698,3689,3],[3697,3689,3688,3],[3852,3645,3637,3],[3852,3637,3853,3],[3655,3709,3710,3],[3655,3710,3645,3],[3918,3714,3715,3],[3918,3715,3654,3],[3662,3944,3945,3],[3662,3945,3673,3],[3676,3946,3947,3],[3676,3947,3665,3],[3681,3948,3949,3],[3681,3949,3674,3],[3693,3728,3729,3],[3693,3729,3843,3],[3733,3734,3927,3],[3733,3927,3862,3],[3928,3751,3745,3],[3928,3745,3865,3],[3930,3931,3872,3],[3930,3872,3871,3],[3771,3880,3761,3],[3771,3761,3759,3],[3933,3884,3773,3],[3933,3773,3772,3],[3780,3888,3889,3],[3780,3889,3781,3],[3902,3785,3782,3],[3902,3782,3898,3],[3787,3903,3899,3],[3787,3899,3784,3],[3904,3936,3896,3],[3904,3896,3900,3],[3788,3789,3950,3],[3788,3950,3790,3],[3789,3791,3951,3],[3789,3951,3950,3],[3791,3792,3793,3],[3791,3793,3951,3],[3798,3799,3789,3],[3798,3789,3788,3],[3801,3802,3794,3],[3801,3794,3792,3],[3802,3803,3937,3],[3802,3937,3794,3],[3803,3907,3905,3],[3803,3905,3937,3],[3914,3939,3940,3],[3914,3940,3915,3],[3821,3916,3811,3],[3821,3811,3939,3],[3824,3818,3910,3],[3824,3910,3817,3],[3830,3942,3824,3],[3830,3824,3823,3],[3952,3619,3618,4],[3952,3618,3831,4],[3952,3831,3832,4],[3952,3832,3623,4],[3952,3623,3625,4],[3952,3625,3627,4],[3952,3627,3629,4],[3952,3629,3631,4],[3952,3631,3633,4],[3952,3633,3943,4],[3952,3943,3834,4],[3952,3834,3619,4],[3700,3847,3953,4],[3701,3700,3953,4],[3702,3701,3953,4],[3703,3702,3953,4],[3848,3703,3953,4],[3849,3848,3953,4],[3850,3849,3953,4],[3704,3850,3953,4],[3705,3704,3953,4],[3706,3705,3953,4],[3851,3706,3953,4],[3847,3851,3953,4],[3954,3862,3927,4],[3954,3927,3736,4],[3954,3736,3738,4],[3954,3738,3740,4],[3954,3740,3742,4],[3954,3742,3744,4],[3954,3744,3864,4],[3954,3864,3866,4],[3954,3866,3867,4],[3954,3867,3868,4],[3954,3868,3862,4],[3754,3753,3955,4],[3929,3754,3955,4],[3873,3929,3955,4],[3874,3873,3955,4],[3875,3874,3955,4],[3930,3875,3955,4],[3931,3930,3955,4],[3932,3931,3955,4],[3755,3932,3955,4],[3756,3755,3955,4],[3753,3756,3955,4],[3956,3877,3758,4],[3956,3758,3760,4],[3956,3760,3762,4],[3956,3762,3764,4],[3956,3764,3766,4],[3956,3766,3768,4],[3956,3768,3879,4],[3956,3879,3877,4],[3881,3776,3957,4],[3882,3881,3957,4],[3883,3882,3957,4],[3933,3883,3957,4],[3884,3933,3957,4],[3885,3884,3957,4],[3777,3885,3957,4],[3776,3777,3957,4],[3958,3887,3779,4],[3958,3779,3781,4],[3958,3781,3889,4],[3958,3889,3891,4],[3958,3891,3934,4],[3958,3934,3935,4],[3958,3935,3895,4],[3958,3895,3887,4],[3901,3936,3959,4],[3902,3901,3959,4],[3785,3902,3959,4],[3786,3785,3959,4],[3787,3786,3959,4],[3903,3787,3959,4],[3904,3903,3959,4],[3936,3904,3959,4],[3960,3790,3950,4],[3960,3950,3951,4],[3960,3951,3793,4],[3960,3793,3795,4],[3960,3795,3938,4],[3960,3938,3906,4],[3960,3906,3797,4],[3960,3797,3790,4],[3908,3805,3961,4],[3806,3908,3961,4],[3807,3806,3961,4],[3808,3807,3961,4],[3809,3808,3961,4],[3909,3809,3961,4],[3810,3909,3961,4],[3805,3810,3961,4],[3962,3913,3912,4],[3962,3912,3915,4],[3962,3915,3940,4],[3962,3940,3812,4],[3962,3812,3814,4],[3962,3814,3816,4],[3962,3816,3941,4],[3962,3941,3913,4],[3826,3825,3963,4],[3827,3826,3963,4],[3828,3827,3963,4],[3917,3828,3963,4],[3829,3917,3963,4],[3830,3829,3963,4],[3942,3830,3963,4],[3825,3942,3963,4],[3854,3652,3837,6],[3854,3837,3855,6],[3946,3839,3918,6],[3946,3918,3947,6],[3858,3840,3667,6],[3858,3667,3859,6],[3948,3682,3675,6],[3948,3675,3949,6],[3964,3690,3681,6],[3964,3681,3965,6],[3925,3844,3683,6],[3925,3683,3926,6],[3966,3967,3968,6],[3966,3968,3969,6],[3971,3973,3974,6],[3971,3974,3972,6],[3977,3978,3966,6],[3978,3967,3966,6],[3980,3981,3973,6],[3980,3973,3971,6],[3981,3982,3975,6],[3981,3975,3973,6],[3985,3986,3980,6],[3985,3980,3979,6],[3989,3969,3968,6],[3989,3968,3970,6],[3989,3970,3972,6],[3989,3972,3974,6],[3989,3974,3976,6],[3989,3976,3969,6],[3984,3983,3990,6],[3985,3984,3990,6],[3986,3985,3990,6],[3987,3986,3990,6],[3988,3987,3990,6],[3983,3988,3990,6],[3995,3997,3998,6],[3995,3998,3996,6],[4003,4004,3993,6],[4004,3995,3993,6],[4004,4005,3997,6],[4004,3997,3995,6],[4005,4006,3999,6],[4005,3999,3997,6],[4007,4008,4002,6],[4007,4002,4001,6],[4008,4009,4003,6],[4008,4003,4002,6],[4010,4011,4005,6],[4010,4005,4004,6],[4011,4012,4006,6],[4011,4006,4005,6],[4013,3992,3991,6],[4013,3991,3994,6],[4013,3994,3996,6],[4013,3996,3998,6],[4013,3998,4000,6],[4013,4000,3992,6],[4008,4007,4014,6],[4009,4008,4014,6],[4010,4009,4014,6],[4011,4010,4014,6],[4012,4011,4014,6],[4007,4012,4014,6],[4016,4019,4020,6],[4016,4020,4017,6],[4021,4023,4024,6],[4021,4024,4022,6],[4023,4025,4026,6],[4023,4026,4024,6],[4025,4015,4018,6],[4025,4018,4026,6],[4027,4028,4015,6],[4028,4016,4015,6],[4028,4029,4016,6],[4029,4019,4016,6],[4031,4032,4025,6],[4031,4025,4023,6],[4035,4036,4030,6],[4035,4030,4029,6],[4036,4037,4031,6],[4036,4031,4030,6],[4038,4033,4027,6],[4038,4027,4032,6],[4039,4018,4017,6],[4039,4017,4020,6],[4039,4020,4022,6],[4039,4022,4024,6],[4039,4024,4026,6],[4039,4026,4018,6],[4034,4033,4040,6],[4035,4034,4040,6],[4036,4035,4040,6],[4037,4036,4040,6],[4038,4037,4040,6],[4033,4038,4040,6],[4042,4045,4046,6],[4042,4046,4043,6],[4052,4053,4042,6],[4052,4042,4041,6],[4056,4057,4050,6],[4056,4050,4048,6],[4057,4052,4041,6],[4057,4041,4050,6],[4058,4059,4053,6],[4058,4053,4052,6],[4060,4061,4055,6],[4060,4055,4054,6],[4062,4063,4057,6],[4062,4057,4056,6],[4064,4044,4043,6],[4064,4043,4046,6],[4064,4046,4047,6],[4064,4047,4049,6],[4064,4049,4051,6],[4064,4051,4044,6],[4059,4058,4065,6],[4060,4059,4065,6],[4061,4060,4065,6],[4062,4061,4065,6],[4063,4062,4065,6],[4058,4063,4065,6],[3653,4066,4067,5],[3653,4067,3643,5],[4066,3838,3635,5],[4066,3635,4067,5],[3921,3654,3644,5],[3921,3644,3922,5],[3663,3712,3713,5],[3663,3713,3652,5],[3664,4068,4069,5],[3664,4069,3653,5],[4068,3720,3838,5],[4068,3838,4069,5],[3856,3667,3656,5],[3856,3656,3857,5],[3944,3663,3674,5],[3944,3674,3945,5],[3663,3716,3717,5],[3663,3717,3674,5],[3839,3721,3722,5],[3839,3722,3918,5],[3683,4070,4071,5],[3683,4071,3676,5],[4070,3842,3839,5],[4070,3839,4071,5],[3923,3843,3723,5],[3923,3723,3924,5],[3689,3964,3965,5],[3689,3965,3680,5],[3860,3692,3842,5],[3860,3842,3861,5],[3699,3730,3731,5],[3699,3731,3690,5],[3967,4072,3970,8],[3967,3970,3968,8],[3975,3966,3969,8],[3975,3969,3976,8],[3983,3984,3978,8],[3983,3978,3977,8],[3984,3985,3979,8],[3984,3979,3978,8],[3986,3987,3981,8],[3986,3981,3980,8],[3987,3988,3982,8],[3987,3982,3981,8],[3988,3983,3977,8],[3988,3977,3982,8],[4073,4074,3991,8],[4073,3991,3992,8],[3997,3999,4000,8],[3997,4000,3998,8],[4002,4003,4074,8],[4003,3993,4074,8],[4006,4001,3999,8],[4001,4073,3999,8],[4012,4007,4001,8],[4012,4001,4006,8],[4030,4031,4023,8],[4030,4023,4021,8],[4032,4027,4025,8],[4027,4015,4025,8],[4033,4034,4028,8],[4033,4028,4027,8],[4037,4038,4032,8],[4037,4032,4031,8],[4041,4042,4043,8],[4041,4043,4044,8],[4045,4075,4047,8],[4045,4047,4046,8],[4050,4041,4044,8],[4050,4044,4051,8],[4061,4062,4056,8],[4061,4056,4055,8],[4063,4058,4052,8],[4063,4052,4057,8],[4072,3971,3972,7],[4072,3972,3970,7],[3973,3975,3976,7],[3973,3976,3974,7],[3978,3979,3967,7],[3979,4072,3967,7],[3979,3980,4072,7],[3980,3971,4072,7],[3982,3977,3975,7],[3977,3966,3975,7],[4074,3993,3994,7],[4074,3994,3991,7],[3993,3995,3996,7],[3993,3996,3994,7],[3999,4073,3992,7],[3999,3992,4000,7],[4001,4002,4073,7],[4002,4074,4073,7],[4009,4010,4004,7],[4009,4004,4003,7],[4015,4016,4017,7],[4015,4017,4018,7],[4019,4021,4022,7],[4019,4022,4020,7],[4029,4030,4019,7],[4030,4021,4019,7],[4034,4035,4029,7],[4034,4029,4028,7],[4075,4048,4049,7],[4075,4049,4047,7],[4048,4050,4051,7],[4048,4051,4049,7],[4053,4054,4045,7],[4053,4045,4042,7],[4054,4055,4075,7],[4054,4075,4045,7],[4055,4056,4048,7],[4055,4048,4075,7],[4059,4060,4054,7],[4059,4054,4053,7],[4076,4077,4078,3],[4076,4078,4079,3],[4081,4083,4084,3],[4081,4084,4082,3],[4087,4089,4090,3],[4087,4090,4088,3],[4091,4092,4077,3],[4091,4077,4076,3],[4092,4093,4080,3],[4092,4080,4077,3],[4098,4099,4086,3],[4098,4086,4085,3],[4101,4102,4089,3],[4101,4089,4087,3],[4105,4106,4095,3],[4105,4095,4094,3],[4106,4107,4096,3],[4106,4096,4095,3],[4107,4108,4097,3],[4107,4097,4096,3],[4109,4110,4099,3],[4109,4099,4098,3],[4111,4112,4101,3],[4111,4101,4100,3],[4112,4113,4102,3],[4112,4102,4101,3],[4115,4116,4104,3],[4115,4104,4103,3],[4120,4121,4110,3],[4120,4110,4109,3],[4126,4127,4118,3],[4126,4118,4117,3],[4127,4128,4119,3],[4127,4119,4118,3],[4130,4131,4123,3],[4130,4123,4122,3],[4132,4125,4114,3],[4132,4114,4124,3],[4135,4136,4129,3],[4135,4129,4128,3],[4144,4145,4134,3],[4144,4134,4133,3],[4147,4148,4136,3],[4147,4136,4135,3],[4149,4150,4138,3],[4149,4138,4137,3],[4151,4152,4140,3],[4151,4140,4139,3],[4152,4153,4141,3],[4152,4141,4140,3],[4153,4154,4142,3],[4153,4142,4141,3],[4155,4156,4144,3],[4155,4144,4143,3],[4157,4158,4146,3],[4157,4146,4145,3],[4159,4160,4150,3],[4159,4150,4149,3],[4163,4164,4154,3],[4163,4154,4153,3],[4165,4166,4162,3],[4165,4162,4161,3],[4172,4173,4169,3],[4172,4169,4168,3],[4174,4171,4167,3],[4174,4167,4170,3],[4180,4181,4177,3],[4180,4177,4176,3],[4184,4179,4175,3],[4184,4175,4178,3],[4185,4186,4181,3],[4185,4181,4180,3],[4190,4191,4183,3],[4190,4183,4182,3],[4192,4193,4188,3],[4192,4188,4187,3],[4193,4194,4189,3],[4193,4189,4188,3],[4204,4205,4197,3],[4204,4197,4196,3],[4206,4207,4199,3],[4206,4199,4198,3],[4208,4209,4201,3],[4208,4201,4200,3],[4210,4203,4195,3],[4210,4195,4202,3],[4091,4211,4212,3],[4091,4212,4076,3],[4211,4092,4077,3],[4211,4077,4212,3],[4213,4093,4080,3],[4213,4080,4214,3],[4093,4215,4216,3],[4093,4216,4080,3],[4215,4217,4081,3],[4215,4081,4216,3],[4094,4218,4219,3],[4094,4219,4083,3],[4105,4220,4221,3],[4105,4221,4094,3],[4106,4222,4223,3],[4106,4223,4095,3],[4108,4224,4225,3],[4108,4225,4097,3],[4226,4119,4106,3],[4226,4106,4227,3],[4228,4230,4108,3],[4228,4108,4229,3],[4231,4126,4117,3],[4231,4117,4232,3],[4233,4234,4235,3],[4233,4235,4230,3],[4132,4236,4237,3],[4132,4237,4124,3],[4238,4239,4240,3],[4238,4240,4125,3],[4241,4133,4243,3],[4241,4243,4242,3],[4244,4136,4129,3],[4244,4129,4245,3],[4246,4137,4233,3],[4246,4233,4247,3],[4248,4143,4250,3],[4248,4250,4249,3],[4143,4251,4252,3],[4143,4252,4250,3],[4251,4144,4133,3],[4251,4133,4252,3],[4147,4253,4254,3],[4147,4254,4135,3],[4149,4255,4256,3],[4149,4256,4137,3],[4154,4257,4258,3],[4154,4258,4142,3],[4259,4260,4261,3],[4259,4261,4262,3],[4263,4157,4145,3],[4263,4145,4264,3],[4157,4265,4266,3],[4157,4266,4145,3],[4265,4158,4146,3],[4265,4146,4266,3],[4267,4269,4147,3],[4267,4147,4268,3],[4270,4159,4149,3],[4270,4149,4271,3],[4272,4274,4156,3],[4272,4156,4273,3],[4275,4167,4277,3],[4275,4277,4276,3],[4171,4278,4279,3],[4171,4279,4167,3],[4280,4282,4283,3],[4280,4283,4281,3],[4174,4284,4285,3],[4174,4285,4170,3],[4286,4288,4289,3],[4286,4289,4287,3],[4290,4292,4293,3],[4290,4293,4291,3],[4294,4295,4296,3],[4294,4296,4288,3],[4297,4180,4176,3],[4297,4176,4298,3],[4299,4301,4302,3],[4299,4302,4300,3],[4303,4179,4175,3],[4303,4175,4304,3],[4305,4186,4181,3],[4305,4181,4306,3],[4186,4307,4308,3],[4186,4308,4181,3],[4187,4309,4310,3],[4187,4310,4311,3],[4312,4314,4184,3],[4312,4184,4313,3],[4314,4315,4316,3],[4314,4316,4184,3],[4317,4319,4320,3],[4317,4320,4318,3],[4321,4323,4324,3],[4321,4324,4322,3],[4325,4202,4327,3],[4325,4327,4326,3],[4328,4330,4329,3],[4331,4333,4332,3],[4331,4334,4333,3],[4335,4337,4336,3],[4338,4340,4339,3],[4338,4341,4340,3],[4342,4343,4344,3],[4342,4346,4345,3],[4347,4349,4348,3],[4350,4352,4351,3],[4353,4355,4354,3],[4356,4358,4357,3],[4359,4361,4360,3],[4362,4363,4364,3],[4365,4367,4366,3],[4368,4369,4370,3],[4368,4371,4369,3],[4372,4373,4374,3],[4372,4375,4373,3],[4376,4378,4377,3],[4379,4381,4380,3],[4382,4384,4383,3],[4385,4387,4386,3],[4388,4389,4390,3],[4388,4392,4391,3],[4393,4394,4395,3],[4396,4398,4397,3],[4399,4401,4400,3],[4399,4402,4401,3],[4403,4404,4405,3],[4403,4407,4406,3],[4408,4409,4410,3],[4411,4412,4413,3],[4411,4414,4412,3],[4411,4415,4414,3],[4416,4418,4417,3],[4419,4421,4420,3],[4422,4424,4423,3],[4425,4427,4426,3],[4428,4429,4430,3],[4431,4433,4432,3],[4434,4436,4435,3],[4437,4438,4439,3],[4440,4442,4441,3],[4443,4444,4445,3],[4443,4447,4446,3],[4448,4450,4449,3],[4451,4452,4453,3],[4451,4455,4454,3],[4456,4458,4457,3],[4459,4461,4460,3],[4462,4464,4463,3],[4465,4467,4466,3],[4468,4469,4470,3],[4471,4473,4472,3],[4474,4476,4475,3],[4477,4478,4479,3],[4477,4481,4480,3],[4077,4080,4482,1],[4077,4482,4078,1],[4483,4485,4486,1],[4483,4486,4484,1],[4487,4085,4489,1],[4487,4489,4488,1],[4085,4086,4490,1],[4085,4490,4489,1],[4491,4076,4079,1],[4491,4079,4492,1],[4217,4094,4083,1],[4217,4083,4081,1],[4094,4095,4483,1],[4094,4483,4083,1],[4493,4103,4092,1],[4493,4092,4091,1],[4104,4494,4217,1],[4104,4217,4093,1],[4114,4115,4103,1],[4114,4103,4493,1],[4118,4119,4106,1],[4118,4106,4105,1],[4119,4496,4107,1],[4119,4107,4106,1],[4496,4230,4108,1],[4496,4108,4107,1],[4497,4122,4112,1],[4497,4112,4111,1],[4122,4123,4113,1],[4122,4113,4112,1],[4124,4114,4493,1],[4124,4493,4495,1],[4498,4243,4116,1],[4498,4116,4115,1],[4243,4126,4117,1],[4243,4117,4116,1],[4233,4499,4120,1],[4233,4120,4230,1],[4131,4132,4124,1],[4131,4124,4123,1],[4133,4134,4126,1],[4133,4126,4243,1],[4136,4137,4233,1],[4136,4233,4129,1],[4139,4140,4130,1],[4139,4130,4500,1],[4142,4238,4125,1],[4142,4125,4132,1],[4145,4146,4501,1],[4145,4501,4134,1],[4154,4262,4238,1],[4154,4238,4142,1],[4503,4159,4149,1],[4503,4149,4148,1],[4161,4162,4151,1],[4161,4151,4502,1],[4504,4163,4153,1],[4504,4153,4152,1],[4505,4274,4156,1],[4505,4156,4155,1],[4506,4507,4158,1],[4506,4158,4157,1],[4508,4509,4159,1],[4508,4159,4503,1],[4509,4510,4160,1],[4509,4160,4159,1],[4510,4165,4161,1],[4510,4161,4160,1],[4166,4511,4504,1],[4166,4504,4162,1],[4512,4277,4259,1],[4512,4259,4164,1],[4167,4513,4505,1],[4167,4505,4277,1],[4514,4515,4507,1],[4514,4507,4506,1],[4170,4167,4277,1],[4170,4277,4512,1],[4518,4519,4515,1],[4518,4515,4514,1],[4173,4521,4516,1],[4173,4516,4169,1],[4523,4174,4170,1],[4523,4170,4517,1],[4288,4524,4282,1],[4288,4282,4289,1],[4524,4525,4518,1],[4524,4518,4282,1],[4525,4176,4519,1],[4525,4519,4518,1],[4176,4177,4520,1],[4176,4520,4519,1],[4527,4528,4522,1],[4527,4522,4521,1],[4178,4175,4171,1],[4178,4171,4174,1],[4181,4311,4526,1],[4181,4526,4177,1],[4531,4301,4302,1],[4531,4302,4292,1],[4532,4533,4530,1],[4532,4530,4529,1],[4319,4535,4532,1],[4319,4532,4320,1],[4194,4539,4190,1],[4194,4190,4189,1],[4540,4541,4534,1],[4540,4534,4191,1],[4195,4196,4319,1],[4195,4319,4323,1],[4197,4542,4536,1],[4197,4536,4535,1],[4542,4543,4537,1],[4542,4537,4536,1],[4544,4545,4192,1],[4544,4192,4538,1],[4198,4199,4194,1],[4198,4194,4193,1],[4203,4204,4196,1],[4203,4196,4195,1],[4547,4548,4544,1],[4547,4544,4543,1],[4209,4549,4546,1],[4209,4546,4201,1],[4550,4097,4487,1],[4550,4487,4551,1],[4552,4091,4076,1],[4552,4076,4553,1],[4554,4103,4092,1],[4554,4092,4555,1],[4556,4104,4093,1],[4556,4093,4557,1],[4558,4118,4105,1],[4558,4105,4559,1],[4560,4120,4109,1],[4560,4109,4561,1],[4562,4243,4116,1],[4562,4116,4563,1],[4239,4250,4498,1],[4239,4498,4240,1],[4564,4238,4125,1],[4564,4125,4565,1],[4566,4147,4135,1],[4566,4135,4567,1],[4253,4148,4136,1],[4253,4136,4254,1],[4568,4513,4505,1],[4568,4505,4569,1],[4570,4283,4274,1],[4570,4274,4571,1],[4572,4574,4508,1],[4572,4508,4573,1],[4575,4172,4168,1],[4575,4168,4576,1],[4284,4171,4167,1],[4284,4167,4285,1],[4577,4531,4292,1],[4577,4292,4578,1],[4579,4320,4294,1],[4579,4294,4580,1],[4315,4324,4179,1],[4315,4179,4316,1],[4581,4537,4185,1],[4581,4185,4582,1],[4583,4538,4186,1],[4583,4186,4584,1],[4585,4327,4314,1],[4585,4314,4586,1],[4587,4588,4589,1],[4328,4590,4330,1],[4335,4591,4592,1],[4593,4594,4595,1],[4593,4597,4596,1],[4338,4339,4598,1],[4599,4600,4601,1],[4599,4603,4602,1],[4604,4606,4605,1],[4359,4607,4608,1],[4362,4610,4609,1],[4365,4611,4612,1],[4613,4615,4614,1],[4616,4617,4618,1],[4619,4620,4621,1],[4372,4374,4622,1],[4623,4625,4624,1],[4376,4626,4378,1],[4379,4627,4628,1],[4382,4629,4384,1],[4385,4630,4387,1],[4393,4632,4631,1],[4396,4633,4634,1],[4403,4405,4407,1],[4419,4635,4636,1],[4637,4638,4639,1],[4422,4640,4641,1],[4425,4642,4643,1],[4431,4644,4433,1],[4440,4645,4442,1],[4646,4647,4648,1],[4649,4650,4651,1],[4649,4653,4652,1],[4448,4654,4450,1],[4655,4657,4656,1],[4658,4659,4660,1],[4658,4662,4661,1],[4456,4663,4664,1],[4462,4665,4464,1],[4666,4667,4668,1],[4465,4466,4669,1],[4468,4470,4670,1],[4671,4672,4673,1],[4674,4677,4676,1],[4674,4675,4677,1],[4474,4679,4476,1],[4474,4678,4679,1],[4680,4683,4682,1],[4680,4681,4683,1],[4684,4685,4686,1],[4080,4081,4082,0],[4080,4082,4482,0],[4485,4487,4488,0],[4485,4488,4486,0],[4097,4098,4085,0],[4097,4085,4487,0],[4102,4687,4491,0],[4102,4491,4089,0],[4495,4493,4091,0],[4495,4091,4687,0],[4116,4117,4494,0],[4116,4494,4104,0],[4117,4118,4105,0],[4117,4105,4494,0],[4123,4124,4495,0],[4123,4495,4113,0],[4128,4129,4496,0],[4128,4496,4119,0],[4129,4233,4230,0],[4129,4230,4496,0],[4500,4130,4122,0],[4500,4122,4497,0],[4501,4135,4128,0],[4501,4128,4127,0],[4141,4142,4132,0],[4141,4132,4131,0],[4146,4147,4135,0],[4146,4135,4501,0],[4148,4149,4137,0],[4148,4137,4136,0],[4156,4157,4145,0],[4156,4145,4144,0],[4158,4269,4147,0],[4158,4147,4146,0],[4160,4161,4502,0],[4160,4502,4150,0],[4162,4504,4152,0],[4162,4152,4151,0],[4277,4505,4155,0],[4277,4155,4259,0],[4688,4508,4503,0],[4688,4503,4269,0],[4689,4512,4164,0],[4689,4164,4163,0],[4283,4514,4506,0],[4283,4506,4274,0],[4515,4690,4688,0],[4515,4688,4507,0],[4690,4574,4508,0],[4690,4508,4688,0],[4691,4168,4510,0],[4691,4510,4509,0],[4169,4516,4166,0],[4169,4166,4165,0],[4171,4289,4513,0],[4171,4513,4167,0],[4289,4282,4283,0],[4289,4283,4513,0],[4519,4520,4690,0],[4519,4690,4515,0],[4293,4172,4168,0],[4293,4168,4691,0],[4522,4523,4517,0],[4522,4517,4692,0],[4526,4292,4293,0],[4526,4293,4693,0],[4292,4302,4172,0],[4292,4172,4293,0],[4694,4527,4521,0],[4694,4521,4173,0],[4695,4178,4174,0],[4695,4174,4523,0],[4294,4529,4524,0],[4294,4524,4288,0],[4529,4530,4525,0],[4529,4525,4524,0],[4183,4696,4528,0],[4183,4528,4527,0],[4696,4697,4695,0],[4696,4695,4528,0],[4186,4187,4311,0],[4186,4311,4181,0],[4187,4188,4531,0],[4187,4531,4311,0],[4188,4189,4301,0],[4188,4301,4531,0],[4191,4534,4696,0],[4191,4696,4183,0],[4698,4314,4184,0],[4698,4184,4697,0],[4537,4538,4186,0],[4537,4186,4185,0],[4541,4699,4698,0],[4541,4698,4534,0],[4545,4198,4193,0],[4545,4193,4192,0],[4199,4200,4539,0],[4199,4539,4194,0],[4546,4700,4699,0],[4546,4699,4541,0],[4700,4202,4327,0],[4700,4327,4699,0],[4202,4195,4323,0],[4202,4323,4327,0],[4205,4701,4542,0],[4205,4542,4197,0],[4701,4547,4543,0],[4701,4543,4542,0],[4095,4702,4703,0],[4095,4703,4483,0],[4096,4550,4551,0],[4096,4551,4485,0],[4687,4552,4553,0],[4687,4553,4491,0],[4494,4704,4705,0],[4494,4705,4217,0],[4495,4706,4707,0],[4495,4707,4687,0],[4114,4708,4709,0],[4114,4709,4493,0],[4116,4710,4711,0],[4116,4711,4104,0],[4118,4226,4227,0],[4118,4227,4105,0],[4496,4228,4229,0],[4496,4229,4107,0],[4126,4712,4713,0],[4126,4713,4117,0],[4128,4714,4715,0],[4128,4715,4119,0],[4129,4716,4717,0],[4129,4717,4496,0],[4135,4244,4245,0],[4135,4245,4128,0],[4505,4272,4273,0],[4505,4273,4155,0],[4506,4718,4719,0],[4506,4719,4157,0],[4509,4720,4721,0],[4509,4721,4159,0],[4512,4722,4723,0],[4512,4723,4164,0],[4283,4724,4725,0],[4283,4725,4274,0],[4518,4726,4727,0],[4518,4727,4514,0],[4519,4728,4729,0],[4519,4729,4515,0],[4524,4730,4731,0],[4524,4731,4282,0],[4176,4732,4733,0],[4176,4733,4519,0],[4526,4290,4291,0],[4526,4291,4693,0],[4292,4734,4735,0],[4292,4735,4293,0],[4181,4736,4737,0],[4181,4737,4177,0],[4324,4579,4580,0],[4324,4580,4179,0],[4320,4738,4739,0],[4320,4739,4294,0],[4185,4305,4306,0],[4185,4306,4180,0],[4319,4740,4741,0],[4319,4741,4320,0],[4699,4585,4586,0],[4699,4586,4698,0],[4543,4742,4743,0],[4543,4743,4537,0],[4328,4329,4744,0],[4335,4336,4591,0],[4593,4595,4597,0],[4599,4601,4603,0],[4342,4345,4343,0],[4604,4605,4745,0],[4604,4746,4606,0],[4347,4747,4748,0],[4353,4750,4355,0],[4353,4749,4750,0],[4356,4751,4358,0],[4362,4364,4610,0],[4752,4753,4754,0],[4752,4755,4753,0],[4752,4756,4755,0],[4752,4754,4756,0],[4613,4757,4758,0],[4613,4614,4757,0],[4368,4370,4759,0],[4760,4761,4762,0],[4760,4762,4763,0],[4616,4764,4617,0],[4619,4765,4620,0],[4619,4766,4765,0],[4619,4621,4766,0],[4372,4622,4375,0],[4623,4767,4768,0],[4376,4769,4626,0],[4382,4770,4629,0],[4771,4773,4772,0],[4388,4390,4392,0],[4393,4395,4632,0],[4396,4634,4398,0],[4403,4406,4404,0],[4408,4774,4409,0],[4408,4775,4774,0],[4411,4413,4415,0],[4776,4777,4778,0],[4776,4780,4779,0],[4416,4417,4781,0],[4416,4782,4418,0],[4783,4785,4784,0],[4419,4636,4421,0],[4428,4787,4786,0],[4428,4430,4787,0],[4431,4432,4788,0],[4434,4789,4436,0],[4437,4790,4438,0],[4437,4791,4790,0],[4437,4439,4791,0],[4440,4792,4645,0],[4793,4794,4795,0],[4793,4797,4796,0],[4793,4795,4797,0],[4443,4446,4444,0],[4646,4648,4798,0],[4799,4801,4800,0],[4649,4651,4653,0],[4448,4802,4654,0],[4451,4453,4455,0],[4655,4656,4803,0],[4804,4807,4805,0],[4804,4808,4807,0],[4804,4806,4808,0],[4456,4664,4458,0],[4809,4812,4810,0],[4809,4811,4813,0],[4459,4814,4815,0],[4459,4460,4814,0],[4462,4463,4816,0],[4666,4818,4817,0],[4666,4668,4818,0],[4471,4819,4473,0],[4671,4673,4820,0],[4674,4821,4675,0],[4674,4676,4821,0],[4474,4475,4678,0],[4822,4823,4824,0],[4822,4824,4825,0],[4680,4826,4681,0],[4680,4682,4826,0],[4684,4686,4827,0],[4477,4479,4481,0],[4083,4483,4484,2],[4083,4484,4084,2],[4086,4828,4829,2],[4086,4829,4490,2],[4828,4087,4088,2],[4828,4088,4829,2],[4089,4491,4492,2],[4089,4492,4090,2],[4093,4217,4081,2],[4093,4081,4080,2],[4095,4096,4485,2],[4095,4485,4483,2],[4096,4097,4487,2],[4096,4487,4485,2],[4099,4100,4828,2],[4099,4828,4086,2],[4100,4101,4087,2],[4100,4087,4828,2],[4687,4091,4076,2],[4687,4076,4491,2],[4103,4104,4093,2],[4103,4093,4092,2],[4494,4105,4094,2],[4494,4094,4217,2],[4108,4109,4098,2],[4108,4098,4097,2],[4110,4111,4100,2],[4110,4100,4099,2],[4113,4495,4687,2],[4113,4687,4102,2],[4230,4120,4109,2],[4230,4109,4108,2],[4121,4497,4111,2],[4121,4111,4110,2],[4125,4498,4115,2],[4125,4115,4114,2],[4499,4830,4121,2],[4499,4121,4120,2],[4830,4500,4497,2],[4830,4497,4121,2],[4238,4250,4498,2],[4238,4498,4125,2],[4250,4133,4243,2],[4250,4243,4498,2],[4134,4501,4127,2],[4134,4127,4126,2],[4137,4138,4499,2],[4137,4499,4233,2],[4138,4831,4830,2],[4138,4830,4499,2],[4831,4139,4500,2],[4831,4500,4830,2],[4140,4141,4131,2],[4140,4131,4130,2],[4262,4143,4250,2],[4262,4250,4238,2],[4143,4144,4133,2],[4143,4133,4250,2],[4150,4502,4831,2],[4150,4831,4138,2],[4502,4151,4139,2],[4502,4139,4831,2],[4259,4155,4143,2],[4259,4143,4262,2],[4269,4503,4148,2],[4269,4148,4147,2],[4164,4259,4262,2],[4164,4262,4154,2],[4274,4506,4157,2],[4274,4157,4156,2],[4507,4688,4269,2],[4507,4269,4158,2],[4511,4689,4163,2],[4511,4163,4504,2],[4513,4283,4274,2],[4513,4274,4505,2],[4574,4691,4509,2],[4574,4509,4508,2],[4168,4169,4165,2],[4168,4165,4510,2],[4516,4692,4511,2],[4516,4511,4166,2],[4692,4517,4689,2],[4692,4689,4511,2],[4517,4170,4512,2],[4517,4512,4689,2],[4282,4518,4514,2],[4282,4514,4283,2],[4520,4693,4574,2],[4520,4574,4690,2],[4693,4293,4691,2],[4693,4691,4574,2],[4521,4522,4692,2],[4521,4692,4516,2],[4175,4288,4289,2],[4175,4289,4171,2],[4177,4526,4693,2],[4177,4693,4520,2],[4302,4694,4173,2],[4302,4173,4172,2],[4528,4695,4523,2],[4528,4523,4522,2],[4179,4294,4288,2],[4179,4288,4175,2],[4530,4180,4176,2],[4530,4176,4525,2],[4311,4531,4292,2],[4311,4292,4526,2],[4301,4182,4694,2],[4301,4694,4302,2],[4182,4183,4527,2],[4182,4527,4694,2],[4697,4184,4178,2],[4697,4178,4695,2],[4324,4320,4294,2],[4324,4294,4179,2],[4320,4532,4529,2],[4320,4529,4294,2],[4533,4185,4180,2],[4533,4180,4530,2],[4189,4190,4182,2],[4189,4182,4301,2],[4534,4698,4697,2],[4534,4697,4696,2],[4314,4324,4179,2],[4314,4179,4184,2],[4323,4319,4320,2],[4323,4320,4324,2],[4535,4536,4533,2],[4535,4533,4532,2],[4536,4537,4185,2],[4536,4185,4533,2],[4538,4192,4187,2],[4538,4187,4186,2],[4539,4540,4191,2],[4539,4191,4190,2],[4699,4327,4314,2],[4699,4314,4698,2],[4327,4323,4324,2],[4327,4324,4314,2],[4196,4197,4535,2],[4196,4535,4319,2],[4543,4544,4538,2],[4543,4538,4537,2],[4200,4201,4540,2],[4200,4540,4539,2],[4201,4546,4541,2],[4201,4541,4540,2],[4548,4832,4545,2],[4548,4545,4544,2],[4832,4206,4198,2],[4832,4198,4545,2],[4207,4208,4200,2],[4207,4200,4199,2],[4549,4833,4700,2],[4549,4700,4546,2],[4833,4210,4202,2],[4833,4202,4700,2],[4092,4213,4214,2],[4092,4214,4077,2],[4103,4556,4557,2],[4103,4557,4092,2],[4230,4560,4561,2],[4230,4561,4108,2],[4250,4241,4242,2],[4250,4242,4498,2],[4133,4834,4835,2],[4133,4835,4243,2],[4501,4836,4837,2],[4501,4837,4127,2],[4136,4246,4247,2],[4136,4247,4129,2],[4142,4564,4565,2],[4142,4565,4132,2],[4262,4248,4249,2],[4262,4249,4238,2],[4145,4838,4839,2],[4145,4839,4134,2],[4156,4263,4264,2],[4156,4264,4144,2],[4503,4270,4271,2],[4503,4271,4148,2],[4274,4840,4841,2],[4274,4841,4156,2],[4688,4842,4843,2],[4688,4843,4269,2],[4508,4844,4845,2],[4508,4845,4503,2],[4520,4846,4847,2],[4520,4847,4690,2],[4293,4575,4576,2],[4293,4576,4691,2],[4525,4848,4849,2],[4525,4849,4518,2],[4184,4303,4304,2],[4184,4304,4178,2],[4532,4850,4851,2],[4532,4851,4529,2],[4698,4312,4313,2],[4698,4313,4697,2],[4323,4317,4318,2],[4323,4318,4324,2],[4537,4583,4584,2],[4537,4584,4185,2],[4538,4852,4853,2],[4538,4853,4186,2],[4587,4855,4854,2],[4587,4589,4855,2],[4328,4744,4590,2],[4331,4332,4856,2],[4331,4856,4334,2],[4335,4592,4337,2],[4593,4596,4594,2],[4338,4598,4341,2],[4599,4602,4600,2],[4342,4344,4346,2],[4604,4745,4746,2],[4347,4748,4349,2],[4350,4857,4858,2],[4350,4351,4857,2],[4350,4858,4352,2],[4353,4354,4749,2],[4356,4859,4751,2],[4356,4357,4859,2],[4359,4360,4607,2],[4359,4608,4361,2],[4362,4609,4363,2],[4365,4612,4367,2],[4613,4758,4615,2],[4368,4759,4371,2],[4760,4860,4761,2],[4760,4763,4860,2],[4616,4861,4764,2],[4616,4618,4861,2],[4623,4768,4625,2],[4376,4377,4769,2],[4379,4380,4627,2],[4379,4628,4381,2],[4382,4383,4770,2],[4771,4862,4863,2],[4771,4772,4862,2],[4771,4863,4773,2],[4385,4864,4630,2],[4385,4386,4864,2],[4388,4391,4389,2],[4399,4400,4865,2],[4399,4865,4402,2],[4408,4410,4775,2],[4776,4778,4780,2],[4416,4781,4782,2],[4783,4784,4866,2],[4783,4867,4785,2],[4783,4866,4867,2],[4419,4420,4635,2],[4637,4868,4638,2],[4637,4639,4869,2],[4422,4423,4640,2],[4422,4641,4424,2],[4425,4643,4427,2],[4431,4788,4644,2],[4434,4870,4789,2],[4434,4435,4870,2],[4440,4441,4792,2],[4443,4445,4447,2],[4646,4871,4647,2],[4646,4798,4871,2],[4799,4872,4873,2],[4799,4800,4872,2],[4799,4873,4801,2],[4649,4652,4650,2],[4451,4454,4452,2],[4655,4803,4874,2],[4655,4874,4657,2],[4804,4805,4806,2],[4658,4660,4662,2],[4809,4810,4811,2],[4809,4813,4812,2],[4459,4815,4461,2],[4462,4816,4665,2],[4666,4817,4667,2],[4465,4875,4467,2],[4465,4669,4875,2],[4468,4876,4469,2],[4468,4670,4876,2],[4471,4472,4877,2],[4471,4877,4819,2],[4671,4820,4878,2],[4822,4825,4879,2],[4684,4880,4685,2],[4477,4480,4478,2],[4881,4079,4078,4],[4881,4078,4482,4],[4881,4482,4082,4],[4881,4082,4084,4],[4881,4084,4484,4],[4881,4484,4486,4],[4881,4486,4488,4],[4881,4488,4489,4],[4881,4489,4490,4],[4881,4490,4829,4],[4881,4829,4088,4],[4881,4088,4090,4],[4881,4090,4492,4],[4881,4492,4079,4],[4204,4203,4882,4],[4205,4204,4882,4],[4701,4205,4882,4],[4547,4701,4882,4],[4548,4547,4882,4],[4832,4548,4882,4],[4206,4832,4882,4],[4207,4206,4882,4],[4208,4207,4882,4],[4209,4208,4882,4],[4549,4209,4882,4],[4833,4549,4882,4],[4210,4833,4882,4],[4203,4210,4882,4],[4218,4095,4483,5],[4218,4483,4219,5],[4493,4554,4555,5],[4493,4555,4091,5],[4704,4105,4094,5],[4704,4094,4705,5],[4220,4106,4095,5],[4220,4095,4221,5],[4222,4107,4096,5],[4222,4096,4223,5],[4710,4117,4494,5],[4710,4494,4711,5],[4117,4558,4559,5],[4117,4559,4494,5],[4498,4562,4563,5],[4498,4563,4115,5],[4243,4231,4232,5],[4243,4232,4116,5],[4234,4499,4120,5],[4234,4120,4235,5],[4236,4125,4114,5],[4236,4114,4237,5],[4838,4146,4501,5],[4838,4501,4839,5],[4146,4566,4567,5],[4146,4567,4501,5],[4255,4150,4138,5],[4255,4138,4256,5],[4257,4262,4238,5],[4257,4238,4258,5],[4158,4267,4268,5],[4158,4268,4146,5],[4159,4883,4884,5],[4159,4884,4149,5],[4883,4160,4150,5],[4883,4150,4884,5],[4840,4506,4157,5],[4840,4157,4841,5],[4718,4507,4158,5],[4718,4158,4719,5],[4842,4508,4503,5],[4842,4503,4843,5],[4844,4509,4159,5],[4844,4159,4845,5],[4722,4277,4259,5],[4722,4259,4723,5],[4167,4568,4569,5],[4167,4569,4277,5],[4513,4570,4571,5],[4513,4571,4505,5],[4515,4885,4886,5],[4515,4886,4507,5],[4690,4572,4573,5],[4690,4573,4688,5],[4574,4887,4888,5],[4574,4888,4508,5],[4887,4691,4509,5],[4887,4509,4888,5],[4170,4275,4276,5],[4170,4276,4512,5],[4289,4280,4281,5],[4289,4281,4513,5],[4175,4286,4287,5],[4175,4287,4171,5],[4848,4176,4519,5],[4848,4519,4849,5],[4732,4177,4520,5],[4732,4520,4733,5],[4529,4889,4890,5],[4529,4890,4524,5],[4889,4530,4525,5],[4889,4525,4890,5],[4530,4297,4298,5],[4530,4298,4525,5],[4736,4311,4526,5],[4736,4526,4737,5],[4311,4577,4578,5],[4311,4578,4526,5],[4531,4299,4300,5],[4531,4300,4292,5],[4536,4581,4582,5],[4536,4582,4533,5],[4852,4192,4187,5],[4852,4187,4853,5],[4327,4321,4322,5],[4327,4322,4314,5],[4195,4891,4892,5],[4195,4892,4323,5],[4197,4893,4894,5],[4197,4894,4535,5],[4893,4542,4536,5],[4893,4536,4894,5],[4542,4895,4896,5],[4542,4896,4536,5],[4895,4543,4537,5],[4895,4537,4896,5],[4545,4897,4898,5],[4545,4898,4192,5],[4700,4325,4326,5],[4700,4326,4699,5],[4587,4854,4588,5],[4347,4348,4747,5],[4365,4366,4611,5],[4623,4624,4767,5],[4393,4631,4394,5],[4396,4397,4633,5],[4776,4779,4777,5],[4637,4869,4868,5],[4425,4426,4642,5],[4428,4786,4429,5],[4793,4796,4794,5],[4448,4449,4802,5],[4658,4661,4659,5],[4456,4457,4663,5],[4671,4878,4672,5],[4822,4879,4823,5],[4684,4827,4880,5],[4702,4096,4485,6],[4702,4485,4703,6],[4224,4109,4098,6],[4224,4098,4225,6],[4706,4493,4091,6],[4706,4091,4707,6],[4708,4115,4103,6],[4708,4103,4709,6],[4712,4127,4118,6],[4712,4118,4713,6],[4714,4129,4496,6],[4714,4496,4715,6],[4716,4233,4230,6],[4716,4230,4717,6],[4834,4134,4126,6],[4834,4126,4835,6],[4836,4135,4128,6],[4836,4128,4837,6],[4260,4155,4143,6],[4260,4143,4261,6],[4720,4510,4160,6],[4720,4160,4721,6],[4724,4514,4506,6],[4724,4506,4725,6],[4885,4690,4688,6],[4885,4688,4886,6],[4278,4289,4513,6],[4278,4513,4279,6],[4726,4519,4515,6],[4726,4515,4727,6],[4728,4520,4690,6],[4728,4690,4729,6],[4846,4693,4574,6],[4846,4574,4847,6],[4730,4525,4518,6],[4730,4518,4731,6],[4734,4302,4172,6],[4734,4172,4735,6],[4295,4529,4524,6],[4295,4524,4296,6],[4738,4532,4529,6],[4738,4529,4739,6],[4850,4533,4530,6],[4850,4530,4851,6],[4307,4187,4311,6],[4307,4311,4308,6],[4309,4188,4531,6],[4309,4531,4310,6],[4740,4535,4532,6],[4740,4532,4741,6],[4891,4196,4319,6],[4891,4319,4892,6],[4742,4544,4538,6],[4742,4538,4743,6],[4897,4198,4193,6],[4897,4193,4898,6],[4899,4900,4901,0],[4902,4903,4900,0],[4904,4905,4901,0],[4902,4905,4904,0],[4902,4899,4905,0],[4906,4908,4907,0],[4909,4910,4911,0],[4910,4913,4911,0],[4912,4913,4910,0],[4914,4909,4911,0],[4915,4916,4917,0],[4918,4915,4917,0],[4920,4921,4919,0],[4920,4923,4922,0],[4924,4925,4926,0],[4927,4930,4928,0],[4929,4931,4930,0],[4929,4933,4932,0],[4933,4934,4928,0],[4929,4934,4933,0],[4938,4936,4935,0],[4939,4940,4937,0],[4938,4940,4939,0],[4941,4942,4943,0],[4942,4945,4943,0],[4944,4947,4946,0],[4950,4951,4948,0],[4949,4952,4951,0],[4955,4953,4954,0],[4957,4958,4956,0],[4961,4963,4962,0],[4961,4965,4964,0],[4961,4966,4965,0],[4966,4959,4960,0],[4967,4968,4969,0],[4968,4970,4969,0],[4971,4972,4973,0],[4972,4974,4973,0],[4975,4976,4973,0],[4977,4978,4979,0],[4978,4981,4979,0],[4980,4982,4981,0],[4983,4984,4979,0],[4980,4985,4984,0],[4989,4987,4986,0],[4987,4990,4988,0],[4989,4986,4991,0],[4994,4995,4993,0],[4995,4992,4993,0],[4998,5000,4999,0],[5000,5001,4997,0],[4998,4996,5001,0],[5002,5003,5004,0],[5003,5006,5004,0],[5005,5002,5007,0],[5011,5009,5008,0],[5009,5012,5010,0],[5013,5008,5010,0],[5015,5018,5016,0],[5017,5020,5019,0],[5021,5014,5016,0],[5023,5024,5022,0],[5027,5028,5026,0],[5027,5025,5029,0],[5030,5031,5032,0],[5031,5034,5032,0],[5033,5035,5034,0],[5036,5037,5032,0],[5033,5030,5037,0],[5038,5039,5040,0],[5041,5039,5038,0],[5041,5042,5039,0],[5041,5044,5043,0],[5044,5038,5040,0],[5048,5049,5046,0],[5050,5051,5047,0],[5051,5045,5047,0],[5052,5053,5054,0],[5055,5053,5052,0],[5056,5057,5054,0],[5058,5059,5054,0],[5059,5052,5054,0],[5062,5060,5061,0],[5063,5064,5065,0],[5066,5067,5064,0],[5066,5063,5068,0],[5070,5071,5069,0],[5075,5073,5072,0],[5076,5077,5074,0],[5075,5077,5076,0],[5080,5082,5081,0],[5083,5084,5079,0],[5084,5085,5079,0],[5085,5086,5079,0],[5086,5078,5079,0],[5080,5078,5086,0],[5090,5091,5088,0],[5089,5092,5091,0],[5092,5093,5088,0],[5089,5093,5092,0],[5093,5087,5088,0],[5094,5095,5096,0],[5097,5095,5094,0],[5098,5099,5096,0],[5097,5099,5098,0],[5099,5094,5096,0],[5103,5104,5101,0],[5105,5100,5102,0],[5106,5109,5107,0],[5108,5109,5106,0],[5110,5111,5107,0],[5111,5112,5107,0],[5113,5116,5114,0],[5117,5118,5114,0],[5115,5119,5118,0],[5120,5122,5121,0],[5126,5127,5124,0],[5125,5127,5126,0],[5125,5123,5127,0],[5130,5131,5128,0],[5132,5133,5129,0],[5135,5138,5136,0],[5137,5134,5139,0],[5143,5144,5141,0],[5143,5146,5145,0],[5146,5140,5142,0],[5149,5148,5147,0],[5149,5147,5150,0],[5152,5155,5153,0],[5156,5151,5153,0],[5154,5151,5156,0],[5159,5158,5157,0],[5159,5160,5158,0],[5162,5164,5163,0],[5165,5166,5163,0],[5166,5161,5163,0],[5167,5168,5169,0],[5170,5168,5167,0],[5174,5175,5172,0],[5174,5177,5176,0],[5177,5171,5173,0],[5181,5179,5178,0],[5179,5182,5180,0],[5181,5182,5179,0],[5185,5183,5184,0],[4902,4900,4899,1],[4900,4903,4901,1],[5187,4901,4903,1],[4903,4902,5188,1],[5188,5189,5186,1],[5188,5190,5189,1],[5188,5191,5190,1],[5191,5192,5187,1],[5188,5192,5191,1],[5196,5195,4908,1],[5197,5198,4907,1],[5196,5194,5197,1],[5198,5193,4907,1],[4913,5199,5200,1],[5202,5203,5200,1],[5203,5204,5200,1],[5205,5206,5200,1],[5201,5206,5205,1],[5201,4912,5206,1],[4916,5208,4917,1],[5207,5208,4916,1],[5208,5209,5210,1],[5211,5209,5208,1],[5211,5213,5212,1],[5214,4918,4917,1],[5216,5215,5217,1],[5217,5219,5218,1],[5217,5221,5220,1],[5217,5215,5221,1],[5222,4924,4926,1],[5225,5224,5223,1],[5227,5228,5226,1],[5231,5232,5229,1],[5232,5233,5229,1],[5230,4929,4932,1],[4934,5234,4928,1],[5236,4937,5235,1],[5237,5238,5236,1],[4940,4935,4937,1],[4944,4942,4941,1],[4944,4945,4942,1],[4945,5239,5240,1],[5239,5242,5240,1],[5242,5243,5240,1],[5241,5244,5243,1],[5245,4946,5240,1],[4946,4947,4943,1],[4947,4941,4943,1],[5246,5247,4948,1],[4949,5247,5246,1],[5248,4948,5247,1],[5248,5250,5249,1],[5251,4950,4948,1],[5256,5257,5254,1],[5256,5254,5253,1],[5257,5255,5252,1],[5257,5252,5254,1],[5259,5260,5258,1],[5261,5263,5262,1],[5261,5265,5264,1],[5266,5267,4956,1],[5272,5270,5269,1],[5269,5268,5272,1],[5272,5274,5273,1],[5272,4957,5275,1],[4957,4956,5271,1],[4958,5266,4956,1],[4959,5276,4960,1],[5276,4962,4960,1],[5277,5280,5278,1],[5281,5282,5278,1],[5279,5282,5281,1],[5278,5284,5283,1],[5283,5284,5279,1],[5285,4960,5278,1],[4961,4964,5285,1],[5279,4961,5285,1],[5286,5287,5288,1],[5286,5288,5289,1],[5287,5290,5291,1],[5287,5291,5288,1],[5292,5293,5287,1],[5292,5287,5286,1],[5294,4968,4967,1],[5294,4970,4968,1],[5295,4969,4970,1],[5294,4967,5296,1],[4974,5298,5299,1],[5300,5297,4975,1],[4981,4982,4979,1],[5302,4979,4982,1],[5303,5301,4982,1],[5301,5304,5302,1],[5305,5306,5302,1],[5303,5306,5305,1],[5307,4983,5302,1],[5308,5310,5311,1],[5308,5311,5309,1],[4989,4990,4987,1],[4990,5312,5313,1],[4991,4986,4988,1],[4992,5314,4993,1],[5315,5314,4992,1],[5317,4993,5316,1],[5318,5320,5319,1],[5320,5321,5317,1],[5318,5321,5320,1],[5318,5322,5321,1],[5323,5324,4997,1],[5327,5328,5325,1],[5326,5329,5328,1],[5328,5329,5327,1],[5327,5331,5330,1],[5332,5333,5327,1],[5333,5334,5326,1],[4998,5001,5000,1],[5006,5335,5336,1],[5005,5007,5337,1],[5007,5002,5004,1],[5008,5009,5010,1],[5339,5010,5012,1],[5338,5341,5339,1],[5341,5342,5339,1],[5340,5342,5341,1],[5342,5343,5339,1],[5018,5344,5016,1],[5346,5348,5347,1],[5349,5350,5345,1],[5351,5352,5345,1],[5355,5353,5354,1],[5355,5354,5356,1],[5358,5359,5357,1],[5360,5022,5359,1],[5361,5358,5023,1],[5364,5365,5363,1],[5364,5366,5365,1],[5029,5025,5362,1],[5034,5035,5032,1],[5367,5369,5368,1],[5370,5371,5368,1],[5372,5036,5032,1],[5376,5373,5375,1],[5376,5375,5377,1],[5378,5379,5374,1],[5378,5374,5373,1],[5039,5042,5040,1],[5382,5380,5042,1],[5382,5384,5383,1],[5381,5385,5384,1],[5046,5049,5047,1],[5386,5047,5049,1],[5388,5389,5387,1],[5389,5050,5386,1],[5387,5048,5050,1],[5390,5054,5057,1],[5391,5393,5392,1],[5055,5395,5394,1],[5397,5400,5401,1],[5397,5401,5398,1],[5400,5396,5399,1],[5400,5399,5401,1],[5403,5402,5060,1],[5407,5405,5404,1],[5406,5408,5405,1],[5405,5408,5407,1],[5408,5409,5406,1],[5407,5409,5408,1],[5410,5411,5406,1],[5411,5061,5406,1],[5064,5067,5065,1],[5414,5415,5412,1],[5414,5416,5415,1],[5417,5418,5414,1],[5418,5419,5413,1],[5414,5419,5418,1],[5421,5422,5423,1],[5421,5070,5424,1],[5424,5426,5425,1],[5426,5420,5423,1],[5070,5427,5426,1],[5429,5431,5432,1],[5429,5432,5430,1],[5434,5433,5428,1],[5434,5428,5431,1],[5436,5438,5439,1],[5436,5439,5437,1],[5440,5441,5436,1],[5440,5436,5435,1],[5447,5445,5444,1],[5448,5449,5446,1],[5447,5449,5448,1],[5447,5451,5450,1],[5451,5452,5442,1],[5451,5442,5446,1],[5443,5452,5451,1],[5072,5073,5074,1],[5454,5074,5453,1],[5455,5457,5456,1],[5078,5458,5079,1],[5080,5081,5458,1],[5082,5080,5460,1],[5461,5462,5459,1],[5089,5464,5463,1],[5464,5465,5466,1],[5464,5089,5467,1],[5467,5468,5465,1],[5466,5469,5468,1],[5468,5469,5467,1],[5470,5472,5473,1],[5470,5473,5471,1],[5477,5476,5474,1],[5477,5474,5475,1],[5095,5478,5096,1],[5481,5479,5478,1],[5478,5097,5481,1],[5482,5098,5480,1],[5481,5097,5098,1],[5485,5483,5104,1],[5485,5486,5483,1],[5486,5487,5484,1],[5488,5489,5484,1],[5485,5490,5489,1],[5493,5494,5491,1],[5492,5495,5494,1],[5494,5495,5493,1],[5492,5497,5496,1],[5493,5108,5110,1],[5501,5498,5500,1],[5501,5500,5502,1],[5504,5505,5501,1],[5504,5501,5499,1],[5505,5503,5498,1],[5505,5498,5501,1],[5506,5113,5114,1],[5507,5510,5508,1],[5511,5512,5508,1],[5509,5513,5512,1],[5509,5514,5513,1],[5515,5114,5508,1],[5516,5122,5120,1],[5519,5517,5122,1],[5517,5520,5518,1],[5520,5521,5518,1],[5519,5521,5520,1],[5519,5523,5522,1],[5519,5516,5524,1],[5528,5526,5525,1],[5530,5531,5529,1],[5532,5533,5529,1],[5534,5535,5527,1],[5534,5527,5529,1],[5528,5535,5534,1],[5535,5525,5527,1],[5536,5128,5129,1],[5130,5128,5536,1],[5128,5131,5129,1],[5130,5537,5131,1],[5540,5538,5537,1],[5541,5542,5539,1],[5542,5543,5539,1],[5540,5543,5542,1],[5544,5129,5539,1],[5130,5545,5544,1],[5130,5132,5545,1],[5549,5547,5546,1],[5550,5551,5552,1],[5550,5549,5553,1],[5552,5554,5551,1],[5553,5556,5555,1],[5556,5557,5552,1],[5558,5559,5548,1],[5558,5548,5552,1],[5549,5559,5558,1],[5553,5549,5558,1],[5559,5546,5548,1],[5549,5546,5559,1],[5134,5135,5136,1],[5137,5138,5135,1],[5560,5562,5561,1],[5563,5142,5144,1],[5565,5566,5563,1],[5563,5567,5566,1],[5566,5567,5564,1],[5568,5149,5569,1],[5149,5150,5570,1],[5154,5152,5151,1],[5155,5571,5572,1],[5573,5571,5155,1],[5574,5575,5572,1],[5576,5577,5572,1],[5573,5577,5576,1],[5577,5156,5153,1],[5160,5579,5580,1],[5160,5159,5581,1],[5581,5583,5582,1],[5584,5157,5578,1],[5161,5162,5163,1],[5586,5587,5585,1],[5590,5591,5592,1],[5591,5594,5592,1],[5594,5595,5592,1],[5596,5597,5593,1],[5589,5599,5598,1],[5593,5589,5598,1],[5589,5588,5599,1],[5168,5600,5169,1],[5601,5169,5600,1],[5601,5604,5603,1],[5605,5169,5601,1],[5602,5170,5605,1],[5606,5167,5169,1],[5608,5609,5607,1],[5608,5176,5610,1],[5611,5613,5612,1],[5616,5184,5615,1],[5615,5614,5617,1],[5617,5619,5618,1],[5619,5620,5616,1],[5621,5622,5616,1],[5622,5184,5616,1],[5617,5614,5622,1],[4903,5186,5187,3],[5189,5190,5187,3],[5624,5625,5623,3],[5625,5626,5623,3],[5626,5627,5623,3],[5194,5193,5198,3],[5201,5204,5203,3],[4912,4914,5206,3],[5212,5213,5210,3],[5628,5214,5210,3],[5211,5214,5628,3],[5207,4915,4918,3],[4920,4919,5629,3],[5633,5634,5631,3],[5631,5636,5635,3],[5635,5636,5632,3],[5632,4922,5636,3],[4922,4923,5630,3],[5216,5637,5638,3],[5638,5220,5219,3],[5221,5222,4926,3],[5223,5224,5639,3],[5640,5227,5226,3],[5228,5641,5226,3],[5642,5643,5226,3],[5644,5223,5639,3],[5645,5646,5230,3],[5230,4932,5233,3],[4929,5234,4934,3],[5648,5647,5235,3],[5236,5649,5647,3],[5648,5238,5237,3],[4938,4935,4940,3],[5243,5244,5240,3],[5244,5245,5241,3],[5241,4946,5245,3],[4944,4941,4947,3],[5650,5651,4948,3],[5651,5246,4948,3],[4949,5246,5651,3],[5247,5652,5248,3],[5652,5249,5248,3],[5653,5249,5652,3],[5250,5654,5248,3],[4949,4950,5251,3],[5658,5657,5655,3],[5658,5655,5656,3],[5253,5254,5660,3],[5253,5660,5659,3],[4953,5258,4954,3],[5258,5260,4954,3],[5260,5661,5662,3],[5263,5663,5662,3],[5265,4955,4954,3],[5259,4953,4955,3],[5664,5273,5271,3],[5273,5274,5271,3],[5274,5275,5272,3],[5278,5281,5280,3],[5279,5665,5282,3],[5665,5283,5278,3],[5284,5285,5278,3],[5285,4964,4960,3],[5666,5668,5669,3],[5666,5669,5667,3],[5670,5671,5668,3],[5670,5668,5666,3],[5673,5672,4970,3],[5672,5674,5295,3],[5673,5675,5674,3],[5675,5676,5295,3],[5676,5677,5295,3],[5678,5296,4969,3],[5679,5680,5299,3],[5680,5681,5299,3],[5300,5681,5680,3],[4976,4971,4973,3],[4980,4978,4977,3],[5304,5682,5303,3],[5303,5683,5682,3],[5303,4983,5307,3],[4980,4984,4983,3],[4980,5684,4985,3],[5686,5687,5308,3],[5686,5308,5685,3],[5688,5686,5685,3],[5688,5685,5310,3],[4986,4987,4988,3],[5690,5691,5313,3],[5692,5693,5689,3],[5693,5694,5313,3],[4989,4991,5694,3],[5318,5695,5316,3],[5315,4992,4995,3],[5329,5330,5326,3],[5330,5331,5326,3],[5326,5333,5332,3],[5699,5700,5697,3],[5699,5697,5696,3],[5700,5701,5698,3],[5700,5698,5697,3],[5703,5706,5707,3],[5703,5707,5704,3],[5706,5702,5705,3],[5706,5705,5707,3],[5335,5709,5336,3],[5708,5709,5335,3],[5336,5711,5710,3],[5711,5337,5336,3],[5012,5338,5339,3],[5340,5341,5338,3],[5340,5343,5342,3],[5343,5712,5339,3],[5011,5013,5713,3],[5011,5008,5013,3],[5714,5347,5345,3],[5346,5715,5348,3],[5345,5351,5350,3],[5020,5021,5016,3],[5716,5717,5718,3],[5716,5718,5719,3],[5721,5722,5720,3],[5721,5720,5353,3],[5722,5723,5355,3],[5722,5355,5720,3],[5724,5357,5022,3],[5361,5726,5725,3],[5726,5727,5360,3],[5024,5724,5022,3],[5027,5026,5025,3],[5364,5363,5028,3],[5366,5729,5728,3],[5035,5367,5368,3],[5367,5369,5730,3],[5369,5731,5368,3],[5731,5732,5368,3],[5732,5733,5368,3],[5730,5370,5734,3],[5033,5036,5372,3],[5037,5030,5032,3],[5735,5378,5373,3],[5735,5373,5376,3],[5738,5739,5737,3],[5738,5737,5736,3],[5740,5383,5381,3],[5383,5384,5381,3],[5045,5046,5047,3],[5049,5741,5386,3],[5741,5742,5386,3],[5387,5742,5741,3],[5743,5388,5386,3],[5386,5389,5388,3],[5048,5045,5051,3],[5055,5056,5053,3],[5744,5392,5390,3],[5391,5746,5745,3],[5747,5394,5390,3],[5391,5394,5747,3],[5055,5059,5058,3],[5750,5748,5749,3],[5750,5749,5751,3],[5402,5404,5061,3],[5409,5752,5406,3],[5407,5752,5409,3],[5411,5062,5061,3],[5066,5064,5063,3],[5422,5753,5423,3],[5754,5755,5423,3],[5431,5428,5756,3],[5431,5756,5432,3],[5433,5757,5429,3],[5433,5429,5428,3],[5438,5435,5758,3],[5438,5758,5439,3],[5443,5760,5759,3],[5449,5761,5446,3],[5447,5761,5449,3],[5443,5759,5452,3],[5456,5457,5454,3],[5080,5458,5078,3],[5762,5763,5459,3],[5762,5763,5460,3],[5462,5083,5459,3],[5767,5764,5766,3],[5767,5766,5768,3],[5769,5770,5765,3],[5769,5765,5764,3],[5771,5773,5774,3],[5771,5774,5772,3],[5089,5775,5087,3],[5467,5777,5776,3],[5467,5778,5777,3],[5089,5087,5093,3],[5472,5779,5780,3],[5472,5780,5473,3],[5097,5094,5099,3],[5101,5104,5102,3],[5485,5488,5487,3],[5485,5489,5488,3],[5108,5781,5109,3],[5108,5112,5111,3],[5782,5784,5785,3],[5782,5785,5783,3],[5115,5786,5116,3],[5510,5787,5508,3],[5787,5511,5508,3],[5513,5514,5508,3],[5515,5117,5114,3],[5115,5117,5515,3],[5119,5506,5114,3],[5115,5506,5119,3],[5791,5788,5790,3],[5791,5790,5792,3],[5793,5794,5791,3],[5793,5791,5789,3],[5799,5800,5797,3],[5799,5797,5796,3],[5800,5798,5795,3],[5800,5795,5797,3],[5516,5120,5801,3],[5519,5520,5517,3],[5521,5522,5518,3],[5519,5522,5521,3],[5526,5802,5527,3],[5528,5802,5526,3],[5803,5531,5530,3],[5803,5532,5531,3],[5803,5533,5532,3],[5123,5804,5124,3],[5808,5806,5805,3],[5809,5810,5807,3],[5810,5811,5807,3],[5538,5812,5539,3],[5540,5812,5538,3],[5543,5813,5539,3],[5539,5814,5813,3],[5540,5544,5814,3],[5545,5132,5129,3],[5130,5133,5132,3],[5554,5555,5552,3],[5553,5555,5554,3],[5553,5557,5556,3],[5557,5558,5552,3],[5138,5815,5816,3],[5817,5818,5816,3],[5560,5818,5817,3],[5137,5139,5818,3],[5144,5819,5563,3],[5564,5820,5819,3],[5564,5565,5820,3],[5564,5566,5565,3],[5567,5145,5563,3],[5145,5146,5142,3],[5147,5148,5821,3],[5568,5822,5823,3],[5569,5825,5824,3],[5569,5826,5825,3],[5569,5570,5827,3],[5151,5152,5153,3],[5154,5155,5152,3],[5573,5575,5574,3],[5154,5156,5577,3],[5581,5579,5160,3],[5583,5828,5580,3],[5581,5828,5583,3],[5831,5830,5164,3],[5830,5832,5585,3],[5833,5586,5585,3],[5831,5587,5586,3],[5829,5161,5166,3],[5834,5590,5835,3],[5593,5596,5595,3],[5602,5836,5600,3],[5602,5603,5837,3],[5605,5606,5169,3],[5172,5175,5173,3],[5608,5610,5838,3],[5182,5839,5840,3],[5611,5841,5613,3],[5842,5843,5180,3],[5844,5615,5184,3],[5614,5615,5844,3],[5614,5185,5622,3],[5614,5183,5185,3],[5188,5186,4903,6],[5195,5624,5196,6],[5196,5626,5625,6],[5197,4907,5623,6],[5194,5198,5197,6],[4912,4910,4909,6],[5200,5205,5204,6],[5206,4914,4911,6],[5208,5207,5211,6],[5207,4918,5214,6],[5632,5633,5845,6],[4922,5630,5631,6],[5638,4926,5216,6],[5846,5218,5638,6],[5217,5218,5846,6],[5218,5219,5638,6],[5219,5220,5217,6],[5220,5221,5638,6],[5221,4926,5638,6],[5848,5640,5847,6],[5848,5227,5640,6],[5848,5228,5227,6],[5848,5641,5228,6],[5643,5639,5226,6],[5230,5850,5849,6],[4932,4933,4928,6],[4932,4928,5229,6],[5235,4938,5648,6],[5647,5649,5648,6],[5648,5851,5649,6],[5851,5237,5236,6],[5648,5237,5851,6],[5648,4939,5238,6],[5241,5239,4945,6],[5240,5245,5244,6],[4949,5651,5650,6],[5653,5852,5654,6],[5251,4948,5248,6],[4952,5650,4948,6],[5655,5853,5854,6],[5655,5854,5855,6],[5657,5856,5853,6],[5657,5853,5655,6],[5856,5658,5656,6],[5856,5656,5853,6],[5252,5253,5659,6],[5252,5659,5857,6],[5254,5252,5857,6],[5254,5857,5660,6],[5662,4954,5260,6],[5260,5259,5261,6],[5661,5262,5662,6],[5261,5262,5661,6],[5259,4955,5265,6],[5267,5269,4956,6],[5271,5664,5270,6],[5275,4957,5271,6],[5268,4958,4957,6],[4961,5276,4959,6],[4962,4963,4960,6],[4963,4961,5279,6],[5280,5281,5279,6],[5293,5858,5290,6],[5293,5290,5287,6],[5668,5859,5860,6],[5668,5860,5669,6],[5671,5861,5859,6],[5671,5859,5668,6],[5674,5675,5295,6],[5677,5678,5295,6],[5298,5862,5300,6],[5300,5679,5862,6],[5300,4975,5681,6],[5297,4976,4975,6],[5297,4971,4976,6],[4982,4980,5303,6],[5302,5682,5304,6],[5682,5683,5302,6],[5303,5305,5683,6],[5302,5307,5306,6],[5684,4977,4979,6],[5687,5688,5310,6],[5687,5310,5308,6],[5865,5866,5864,6],[5865,5864,5863,6],[5689,5690,5312,6],[5689,5691,5690,6],[5689,5692,5691,6],[5313,5693,5692,6],[5694,4991,4988,6],[5314,5316,4993,6],[5316,5315,5318,6],[5315,4995,4994,6],[4996,5323,4997,6],[4998,5323,4996,6],[5324,5867,4997,6],[5867,5325,5326,6],[5867,4998,5327,6],[5325,5328,5326,6],[5327,5330,5329,6],[5327,5334,5333,6],[4998,4999,5334,6],[5696,5697,5868,6],[5696,5868,5869,6],[5697,5698,5870,6],[5697,5870,5868,6],[5698,5696,5869,6],[5698,5869,5870,6],[5336,5004,5006,6],[5871,5710,5336,6],[5708,5710,5871,6],[5710,5711,5708,6],[5337,5004,5336,6],[5708,5005,5337,6],[5712,5713,5339,6],[5340,5011,5713,6],[5014,5015,5016,6],[5346,5714,5344,6],[5345,5348,5347,6],[5715,5349,5345,6],[5346,5349,5715,6],[5346,5350,5349,6],[5350,5351,5346,6],[5017,5019,5352,6],[5346,5017,5352,6],[5017,5021,5020,6],[5017,5014,5021,6],[5717,5872,5873,6],[5717,5873,5718,6],[5875,5874,5716,6],[5875,5716,5872,6],[5353,5720,5876,6],[5353,5876,5354,6],[5720,5355,5356,6],[5720,5356,5876,6],[5358,5357,5724,6],[5361,5727,5726,6],[5361,5877,5727,6],[5877,5878,5361,6],[5358,5724,5024,6],[5025,5026,5362,6],[5728,5362,5028,6],[5363,5365,5728,6],[5365,5366,5728,6],[5364,5729,5366,6],[5729,5879,5364,6],[5027,5029,5880,6],[5033,5034,5031,6],[5368,5032,5035,6],[5035,5033,5730,6],[5730,5731,5369,6],[5730,5732,5731,6],[5730,5733,5732,6],[5730,5734,5733,6],[5033,5372,5371,6],[5730,5033,5371,6],[5739,5882,5881,6],[5739,5881,5737,6],[5882,5738,5736,6],[5882,5736,5881,6],[5380,5740,5382,6],[5384,5385,5382,6],[5043,5040,5381,6],[5041,5038,5044,6],[5387,5741,5049,6],[5057,5744,5390,6],[5744,5392,5391,6],[5395,5058,5054,6],[5403,5404,5402,6],[5404,5405,5406,6],[5407,5410,5752,6],[5407,5411,5410,6],[5403,5060,5062,6],[5413,5065,5067,6],[5414,5412,5067,6],[5412,5415,5413,6],[5415,5416,5413,6],[5416,5417,5413,6],[5419,5068,5065,6],[5066,5068,5419,6],[5069,5071,5420,6],[5071,5421,5420,6],[5423,5883,5753,6],[5424,5883,5753,6],[5883,5884,5423,6],[5424,5755,5754,6],[5423,5425,5755,6],[5425,5426,5423,6],[5426,5427,5420,6],[5424,5070,5426,6],[5070,5885,5427,6],[5885,5886,5420,6],[5757,5434,5431,6],[5757,5431,5429,6],[5443,5444,5760,6],[5444,5445,5446,6],[5761,5450,5446,6],[5073,5453,5074,6],[5457,5887,5455,6],[5887,5076,5454,6],[5076,5074,5454,6],[5455,5075,5076,6],[5077,5072,5074,6],[5075,5072,5077,6],[5458,5081,5079,6],[5082,5762,5459,6],[5459,5079,5082,6],[5888,5889,5459,6],[5889,5461,5459,6],[5080,5085,5084,6],[5773,5890,5891,6],[5773,5891,5774,6],[5087,5775,5088,6],[5463,5464,5088,6],[5466,5088,5464,6],[5465,5468,5466,6],[5777,5778,5466,6],[5467,5089,5090,6],[5779,5470,5471,6],[5779,5471,5780,6],[5893,5894,5472,6],[5893,5472,5470,6],[5894,5892,5779,6],[5894,5779,5472,6],[5474,5895,5896,6],[5474,5896,5897,6],[5475,5474,5897,6],[5475,5897,5898,6],[5476,5899,5895,6],[5476,5895,5474,6],[5481,5901,5900,6],[5481,5098,5482,6],[5098,5096,5480,6],[5100,5101,5102,6],[5103,5101,5100,6],[5485,5487,5486,6],[5902,5106,5107,6],[5109,5781,5107,6],[5493,5491,5781,6],[5491,5494,5492,6],[5493,5904,5903,6],[5493,5110,5497,6],[5112,5905,5107,6],[5784,5906,5907,6],[5784,5907,5785,6],[5115,5113,5506,6],[5507,5510,5509,6],[5512,5513,5508,6],[5509,5515,5514,6],[5509,5115,5515,6],[5788,5789,5908,6],[5788,5908,5790,6],[5794,5909,5788,6],[5794,5788,5791,6],[5797,5795,5910,6],[5797,5910,5911,6],[5798,5799,5796,6],[5798,5796,5795,6],[5122,5517,5518,6],[5523,5524,5518,6],[5524,5912,5121,6],[5525,5526,5527,6],[5802,5913,5529,6],[5803,5913,5802,6],[5803,5534,5533,6],[5804,5805,5124,6],[5807,5124,5805,6],[5808,5809,5806,6],[5808,5810,5809,6],[5808,5914,5811,6],[5914,5126,5807,6],[5808,5126,5914,6],[5126,5124,5807,6],[5812,5541,5540,6],[5540,5813,5543,6],[5813,5814,5540,6],[5544,5545,5129,6],[5552,5548,5550,6],[5553,5551,5550,6],[5555,5556,5552,6],[5137,5135,5134,6],[5815,5915,5816,6],[5560,5915,5815,6],[5562,5817,5560,6],[5564,5145,5567,6],[5822,5824,5823,6],[5824,5825,5823,6],[5826,5827,5823,6],[5569,5827,5826,6],[5827,5570,5823,6],[5150,5147,5821,6],[5155,5154,5573,6],[5575,5916,5572,6],[5572,5576,5916,6],[5157,5158,5578,6],[5580,5578,5160,6],[5579,5917,5580,6],[5581,5917,5579,6],[5581,5582,5918,6],[5159,5584,5828,6],[5164,5830,5585,6],[5585,5163,5164,6],[5831,5586,5833,6],[5165,5163,5585,6],[5593,5591,5590,6],[5597,5598,5592,6],[5598,5599,5835,6],[5598,5835,5592,6],[5599,5588,5835,6],[5600,5836,5601,6],[5602,5919,5836,6],[5171,5172,5173,6],[5174,5172,5171,6],[5175,5174,5608,6],[5608,5921,5609,6],[5176,5177,5173,6],[5176,5173,5920,6],[5840,5180,5182,6],[5182,5181,5611,6],[5612,5613,5840,6],[5613,5841,5840,6],[5841,5922,5840,6],[5181,5178,5843,6],[5614,5844,5183,6],[5615,5923,5616,6],[5618,5619,5616,6],[5617,5620,5619,6],[5616,5621,5620,6],[5186,5189,5187,5],[5190,5191,5187,5],[5188,4902,4904,5],[5623,4907,4908,5],[5623,5624,5195,5],[5196,5627,5626,5],[5627,5197,5623,5],[5196,5197,5627,5],[5200,4911,4913,5],[5209,5924,5210,5],[5211,5924,5209,5],[5210,5628,5213,5],[5214,4917,5210,5],[4921,5845,5631,5],[5632,5845,4921,5],[5632,5634,5633,5],[5632,4920,4922,5],[5217,5637,5216,5],[5637,5846,5217,5],[5226,5639,5847,5],[5847,5225,5848,5],[5226,5642,5641,5],[5641,5642,5848,5],[5848,5643,5642,5],[4931,5645,5229,5],[5230,5645,4931,5],[4931,4929,5230,5],[5645,5646,5229,5],[5646,5849,5229,5],[5849,5850,5229,5],[5850,5231,5229,5],[5230,5232,5231,5],[5233,4932,5229,5],[5649,5851,5236,5],[5238,4939,5236,5],[5240,4943,4945,5],[5241,5242,5239,5],[5241,5243,5242,5],[4946,4943,5240,5],[5653,5652,5247,5],[5247,4949,5653,5],[5653,5250,5249,5],[5653,5654,5250,5],[5852,5925,5248,5],[5925,5926,5248,5],[5653,5926,5925,5],[5926,5251,5248,5],[5853,5656,5927,5],[5853,5927,5854,5],[5262,5263,5662,5],[5663,5264,5662,5],[5265,4954,5662,5],[5271,4956,5269,5],[5271,5275,5274,5],[5272,5268,4957,5],[4963,5277,5278,5],[5278,4960,4963,5],[5279,5277,4963,5],[5282,5665,5278,5],[5290,5286,5289,5],[5290,5289,5291,5],[5858,5292,5286,5],[5858,5286,5290,5],[4970,5672,5295,5],[4970,5294,5673,5],[5673,5677,5676,5],[5299,4973,4974,5],[5300,5298,4974,5],[4974,5297,5300,5],[5299,5862,5298,5],[5862,5679,5299,5],[5300,5680,5679,5],[5681,4975,5299,5],[4975,4973,5299,5],[5303,5304,5301,5],[5683,5305,5302,5],[5306,5307,5303,5],[5310,5685,5928,5],[5310,5928,5311,5],[5866,5930,5929,5],[5866,5929,5864,5],[5689,5312,4990,5],[4990,4989,5689,5],[5689,5694,5693,5],[5694,4988,5313,5],[5689,4989,5694,5],[5316,5695,5317,5],[5695,5319,5317,5],[5321,5322,5317,5],[5322,4994,5317,5],[5318,4994,5322,5],[5318,5315,4994,5],[5326,4997,5867,5],[5327,5325,5867,5],[5331,5332,5326,5],[5334,4997,5326,5],[5327,4998,5334,5],[5709,5871,5336,5],[5708,5337,5711,5],[5012,5011,5340,5],[5340,5712,5343,5],[5713,5010,5339,5],[5344,5714,5345,5],[5345,5016,5344,5],[5346,5352,5351,5],[5352,5016,5345,5],[5874,5931,5717,5],[5874,5717,5716,5],[5931,5875,5872,5],[5931,5872,5717,5],[5723,5721,5353,5],[5723,5353,5355,5],[5359,5725,5360,5],[5361,5725,5359,5],[5725,5726,5360,5],[5727,5877,5360,5],[5878,5023,5360,5],[5361,5023,5878,5],[5023,5022,5360,5],[5028,5363,5728,5],[5028,5027,5364,5],[5729,5879,5728,5],[5879,5880,5728,5],[5364,5027,5880,5],[5730,5367,5035,5],[5733,5734,5368,5],[5371,5032,5368,5],[5374,5376,5377,5],[5374,5377,5932,5],[5737,5881,5934,5],[5737,5934,5933,5],[5381,5040,5042,5],[5042,5041,5382,5],[5381,5740,5380,5],[5382,5383,5740,5],[5385,5043,5381,5],[5382,5041,5043,5],[5742,5743,5386,5],[5387,5050,5389,5],[5050,5047,5386,5],[5393,5935,5390,5],[5935,5745,5390,5],[5746,5747,5390,5],[5748,5936,5937,5],[5748,5937,5749,5],[5936,5750,5751,5],[5936,5751,5937,5],[5938,5939,5936,5],[5938,5936,5748,5],[5940,5941,5397,5],[5940,5397,5396,5],[5941,5942,5400,5],[5941,5400,5397,5],[5406,5061,5404,5],[5407,5403,5411,5],[5067,5412,5413,5],[5419,5065,5413,5],[5414,5066,5419,5],[5423,5420,5421,5],[5884,5754,5423,5],[5755,5425,5424,5],[5435,5436,5437,5],[5435,5437,5758,5],[5446,5442,5444,5],[5444,5443,5447,5],[5445,5448,5447,5],[5450,5451,5446,5],[5447,5443,5451,5],[5453,5943,5454,5],[5455,5943,5453,5],[5455,5944,5943,5],[5455,5456,5944,5],[5455,5076,5887,5],[5460,5945,5763,5],[5945,5888,5459,5],[5460,5888,5945,5],[5460,5462,5461,5],[5460,5083,5462,5],[5083,5079,5459,5],[5460,5080,5083,5],[5764,5765,5946,5],[5764,5946,5766,5],[5947,5769,5764,5],[5947,5764,5767,5],[5949,5948,5890,5],[5949,5890,5773,5],[5467,5465,5464,5],[5469,5776,5466,5],[5950,5090,5466,5],[5467,5090,5950,5],[5090,5088,5466,5],[5895,5475,5898,5],[5895,5898,5896,5],[5899,5477,5475,5],[5899,5475,5895,5],[5478,5479,5480,5],[5479,5951,5480,5],[5951,5900,5480,5],[5900,5901,5480,5],[5484,5102,5104,5],[5104,5103,5485,5],[5490,5102,5484,5],[5485,5103,5490,5],[5781,5491,5492,5],[5492,5107,5781,5],[5781,5108,5493,5],[5495,5903,5492,5],[5903,5904,5492,5],[5496,5497,5493,5],[5497,5110,5492,5],[5503,5504,5499,5],[5503,5499,5498,5],[5952,5953,5782,5],[5952,5782,5906,5],[5786,5507,5508,5],[5508,5114,5786,5],[5509,5787,5510,5],[5509,5511,5787,5],[5509,5512,5511,5],[5789,5791,5792,5],[5789,5792,5908,5],[5909,5793,5789,5],[5909,5789,5788,5],[5518,5121,5122,5],[5122,5516,5519,5],[5519,5524,5523,5],[5524,5121,5518,5],[5529,5530,5913,5],[5913,5530,5803,5],[5533,5534,5529,5],[5805,5806,5807,5],[5806,5809,5807,5],[5808,5811,5810,5],[5539,5129,5537,5],[5537,5130,5540,5],[5540,5542,5541,5],[5814,5544,5539,5],[5540,5130,5544,5],[5551,5554,5553,5],[5816,5136,5138,5],[5560,5815,5138,5],[5138,5137,5560,5],[5915,5561,5816,5],[5560,5561,5915,5],[5561,5562,5816,5],[5816,5817,5562,5],[5818,5136,5816,5],[5560,5137,5818,5],[5564,5819,5144,5],[5144,5143,5564,5],[5819,5820,5563,5],[5145,5142,5563,5],[5823,5821,5568,5],[5569,5822,5568,5],[5569,5824,5822,5],[5825,5826,5823,5],[5571,5574,5572,5],[5916,5576,5573,5],[5577,5153,5572,5],[5573,5154,5577,5],[5828,5578,5580,5],[5830,5832,5831,5],[5587,5165,5585,5],[5831,5165,5587,5],[5590,5589,5593,5],[5593,5595,5594,5],[5595,5596,5592,5],[5592,5597,5596,5],[5600,5170,5602,5],[5836,5919,5601,5],[5602,5837,5919,5],[5604,5605,5601,5],[5602,5605,5604,5],[5608,5607,5175,5],[5607,5609,5920,5],[5609,5921,5920,5],[5921,5838,5920,5],[5608,5838,5921,5],[5838,5610,5920,5],[5608,5174,5176,5],[5922,5842,5840,5],[5611,5181,5842,5],[5617,5923,5615,5],[5620,5621,5617,5],[5192,4904,5187,2],[5188,4904,5192,2],[4905,4899,4901,2],[5193,4906,4907,2],[5194,4906,5193,2],[5194,4908,4906,2],[4908,5195,5623,2],[5196,5625,5624,2],[5201,5199,4913,2],[5199,5202,5200,2],[5199,5202,5201,2],[5201,5203,5202,2],[5204,5205,5201,2],[5924,5212,5210,2],[5211,5212,5924,2],[5213,5628,5211,2],[5629,4919,5630,2],[5845,5633,5631,2],[5634,5635,5631,2],[5632,5635,5634,2],[5636,4922,5631,2],[4920,5629,4923,2],[5215,4925,4924,2],[4925,5216,4926,2],[5638,5846,5637,2],[5225,5847,5224,2],[5847,5640,5226,2],[4929,4927,5954,2],[4930,4931,4928,2],[5230,5849,5646,2],[5230,5231,5850,2],[5230,5233,5232,2],[5234,5954,4928,2],[4929,5954,5234,2],[5235,5647,5236,2],[5654,5852,5248,2],[5653,5925,5852,2],[5653,5251,5926,2],[5656,5655,5855,2],[5656,5855,5927,2],[5259,5258,4953,2],[5261,5661,5260,2],[5261,5663,5263,2],[5261,5264,5663,2],[5264,5265,5662,2],[5268,5267,5266,2],[5269,5270,5271,2],[5270,5664,5272,2],[5272,5273,5664,2],[4961,4962,5276,2],[5279,5280,5277,2],[5279,5283,5665,2],[5279,5285,5284,2],[4964,4965,4960,2],[4961,4959,4966,2],[5859,5666,5667,2],[5859,5667,5860,2],[5673,5674,5672,2],[5673,5676,5675,2],[5673,5678,5677,2],[5296,4967,4969,2],[5297,4974,4972,2],[4980,4981,4978,2],[4982,5301,5302,2],[4984,4985,4979,2],[4985,5684,4979,2],[5685,5308,5309,2],[5685,5309,5928,2],[5930,5865,5863,2],[5930,5863,5929,2],[5312,5690,5313,2],[5691,5692,5313,2],[5318,5319,5695,2],[5319,5320,5317,2],[4998,5867,5324,2],[5327,5332,5331,2],[5701,5699,5696,2],[5701,5696,5698,2],[5702,5703,5704,2],[5702,5704,5705,2],[5955,5956,5703,2],[5955,5703,5702,2],[5005,5003,5002,2],[5708,5335,5006,2],[5708,5871,5709,2],[5340,5338,5012,2],[5340,5713,5712,2],[5017,5018,5015,2],[5017,5344,5018,2],[5346,5347,5714,2],[5348,5715,5345,2],[5872,5716,5719,2],[5872,5719,5873,2],[5360,5878,5877,2],[5364,5880,5879,2],[5033,5031,5030,2],[5734,5370,5368,2],[5730,5371,5370,2],[5373,5374,5932,2],[5373,5932,5375,2],[5881,5736,5957,2],[5881,5957,5934,2],[5042,5380,5381,2],[5382,5043,5385,2],[5043,5044,5040,2],[5048,5046,5045,2],[5387,5743,5742,2],[5387,5388,5743,2],[5053,5056,5054,2],[5055,5057,5056,2],[5391,5744,5057,2],[5390,5393,5392,2],[5391,5935,5393,2],[5391,5745,5935,2],[5745,5746,5390,2],[5391,5747,5746,2],[5055,5052,5059,2],[5939,5958,5750,2],[5939,5750,5936,2],[5958,5938,5748,2],[5958,5748,5750,2],[5396,5397,5398,2],[5396,5398,5399,2],[5942,5940,5396,2],[5942,5396,5400,2],[5060,5402,5061,2],[5752,5410,5406,2],[5403,5062,5411,2],[5414,5417,5416,2],[5413,5418,5417,2],[5959,5069,5420,2],[5070,5069,5959,2],[5070,5421,5071,2],[5424,5422,5421,2],[5424,5753,5422,2],[5424,5884,5883,2],[5424,5754,5884,2],[5070,5959,5886,2],[5441,5960,5438,2],[5441,5438,5436,2],[5960,5440,5435,2],[5960,5435,5438,2],[5446,5448,5445,2],[5447,5450,5761,2],[5452,5759,5442,2],[5943,5944,5454,2],[5944,5456,5454,2],[5454,5887,5457,2],[5460,5762,5082,2],[5763,5945,5459,2],[5460,5889,5888,2],[5460,5461,5889,2],[5890,5771,5772,2],[5890,5772,5891,2],[5948,5961,5771,2],[5948,5771,5890,2],[5089,5463,5775,2],[5467,5776,5469,2],[5776,5777,5466,2],[5466,5950,5778,2],[5778,5950,5467,2],[5089,5091,5090,2],[5097,5478,5095,2],[5481,5951,5479,2],[5481,5900,5951,2],[5480,5482,5901,2],[5901,5482,5481,2],[5104,5483,5484,2],[5483,5486,5484,2],[5487,5488,5484,2],[5489,5490,5484,2],[5490,5105,5102,2],[5103,5105,5490,2],[5108,5106,5902,2],[5493,5903,5495,2],[5904,5496,5492,2],[5493,5496,5904,2],[5108,5111,5110,2],[5905,5902,5107,2],[5108,5902,5905,2],[5498,5499,5962,2],[5498,5962,5500,2],[5906,5782,5783,2],[5906,5783,5907,2],[5963,5952,5906,2],[5963,5906,5784,2],[5115,5116,5113,2],[5116,5786,5114,2],[5509,5507,5786,2],[5514,5515,5508,2],[5115,5118,5117,2],[5795,5796,5964,2],[5795,5964,5910,2],[5522,5523,5518,2],[5516,5912,5524,2],[5912,5801,5121,2],[5516,5801,5912,2],[5531,5532,5529,2],[5528,5525,5535,2],[5125,5804,5123,2],[5125,5805,5804,2],[5811,5914,5807,2],[5537,5538,5539,2],[5539,5541,5812,2],[5130,5536,5133,2],[5546,5547,5548,2],[5549,5550,5547,2],[5553,5558,5557,2],[5818,5139,5136,2],[5140,5141,5142,2],[5141,5144,5142,2],[5820,5565,5563,2],[5143,5140,5146,2],[5148,5568,5821,2],[5573,5574,5571,2],[5573,5916,5575,2],[5158,5160,5578,2],[5917,5918,5580,2],[5581,5918,5917,2],[5918,5582,5580,2],[5582,5583,5580,2],[5828,5584,5578,2],[5832,5833,5585,2],[5831,5833,5832,2],[5829,5166,5165,2],[5589,5834,5588,2],[5589,5590,5834,2],[5591,5594,5593,2],[5593,5598,5597,2],[5919,5837,5601,2],[5837,5603,5601,2],[5603,5604,5602,2],[5170,5167,5606,2],[5175,5607,5920,2],[5610,5176,5920,2],[5174,5171,5177,2],[5178,5179,5180,2],[5611,5839,5182,2],[5840,5612,5839,2],[5839,5612,5611,2],[5611,5922,5841,2],[5611,5842,5922,2],[5843,5178,5180,2],[5923,5618,5616,2],[5617,5618,5923,2],[5617,5622,5621,2],[4904,4901,5187,4],[4908,5194,5196,4],[4913,4912,5201,4],[5206,4911,5200,4],[4912,4909,4914,4],[5207,4916,4915,4],[5210,4917,5208,4],[5211,5207,5214,4],[4919,4921,5630,4],[5631,5630,4921,4],[4921,4920,5632,4],[4923,5629,5630,4],[5215,5216,4925,4],[5215,5222,5221,4],[5215,4924,5222,4],[5224,5847,5639,4],[5643,5644,5639,4],[5225,5644,5643,4],[5848,5225,5643,4],[5225,5223,5644,4],[5954,4927,4928,4],[4929,4930,4927,4],[5229,4928,4931,4],[4935,4936,4937,4],[4936,5235,4937,4],[4938,5235,4936,4],[4939,4937,5236,4],[5648,4938,4939,4],[4945,4944,5241,4],[5241,4944,4946,4],[5653,4949,5251,4],[4949,4951,4950,4],[4951,4952,4948,4],[4949,5650,4952,4],[5965,5855,5854,4],[5965,5854,5927,4],[5965,5927,5855,4],[5856,5657,5966,4],[5658,5856,5966,4],[5657,5658,5966,4],[5255,5256,5253,4],[5255,5253,5252,4],[5967,5857,5659,4],[5967,5659,5660,4],[5967,5660,5857,4],[5256,5255,5968,4],[5257,5256,5968,4],[5255,5257,5968,4],[5261,5259,5265,4],[5268,5269,5267,4],[5268,5266,4958,4],[4965,4966,4960,4],[5969,5289,5288,4],[5969,5288,5291,4],[5969,5291,5289,4],[5293,5292,5970,4],[5858,5293,5970,4],[5292,5858,5970,4],[5861,5670,5666,4],[5861,5666,5859,4],[5971,5860,5667,4],[5971,5667,5669,4],[5971,5669,5860,4],[5670,5861,5972,4],[5671,5670,5972,4],[5861,5671,5972,4],[5678,4969,5295,4],[5294,5296,5678,4],[5673,5294,5678,4],[5297,4972,4971,4],[4983,4979,5302,4],[5303,4980,4983,4],[4980,4977,5684,4],[5973,5928,5309,4],[5973,5309,5311,4],[5973,5311,5928,4],[5687,5686,5974,4],[5688,5687,5974,4],[5686,5688,5974,4],[5863,5864,5975,4],[5863,5975,5976,4],[5864,5929,5977,4],[5864,5977,5975,4],[5929,5863,5976,4],[5929,5976,5977,4],[5978,5976,5975,4],[5978,5975,5977,4],[5978,5977,5976,4],[5866,5865,5979,4],[5930,5866,5979,4],[5865,5930,5979,4],[5313,4988,4990,4],[5315,5316,5314,4],[4994,4993,5317,4],[4998,5324,5323,4],[5334,4999,4997,4],[4999,5000,4997,4],[5001,4996,4997,4],[5980,5869,5868,4],[5980,5868,5870,4],[5980,5870,5869,4],[5700,5699,5981,4],[5701,5700,5981,4],[5699,5701,5981,4],[5956,5982,5706,4],[5956,5706,5703,4],[5982,5955,5702,4],[5982,5702,5706,4],[5983,5705,5704,4],[5983,5704,5707,4],[5983,5707,5705,4],[5956,5955,5984,4],[5982,5956,5984,4],[5955,5982,5984,4],[5005,5006,5003,4],[5006,5005,5708,4],[5337,5007,5004,4],[5011,5012,5009,4],[5713,5013,5010,4],[5017,5015,5014,4],[5344,5017,5346,4],[5352,5019,5016,4],[5019,5020,5016,4],[5985,5719,5718,4],[5985,5718,5873,4],[5985,5873,5719,4],[5931,5874,5986,4],[5875,5931,5986,4],[5874,5875,5986,4],[5987,5354,5876,4],[5987,5876,5356,4],[5987,5356,5354,4],[5722,5721,5988,4],[5723,5722,5988,4],[5721,5723,5988,4],[5357,5359,5022,4],[5359,5358,5361,4],[5358,5024,5023,4],[5026,5028,5362,4],[5880,5029,5362,4],[5880,5362,5728,4],[5371,5372,5032,4],[5033,5037,5036,4],[5379,5735,5376,4],[5379,5376,5374,4],[5989,5375,5932,4],[5989,5932,5377,4],[5989,5377,5375,4],[5379,5378,5990,4],[5735,5379,5990,4],[5378,5735,5990,4],[5736,5737,5933,4],[5736,5933,5957,4],[5991,5957,5933,4],[5991,5933,5934,4],[5991,5934,5957,4],[5739,5738,5992,4],[5882,5739,5992,4],[5738,5882,5992,4],[5049,5048,5387,4],[5048,5051,5050,4],[5057,5055,5391,4],[5394,5395,5054,4],[5394,5054,5390,4],[5391,5055,5394,4],[5055,5058,5395,4],[5993,5749,5937,4],[5993,5937,5751,4],[5993,5751,5749,4],[5939,5938,5994,4],[5958,5939,5994,4],[5938,5958,5994,4],[5995,5399,5398,4],[5995,5398,5401,4],[5995,5401,5399,4],[5941,5940,5996,4],[5942,5941,5996,4],[5940,5942,5996,4],[5404,5403,5407,4],[5067,5066,5414,4],[5068,5063,5065,4],[5427,5885,5420,4],[5070,5886,5885,4],[5886,5959,5420,4],[5428,5429,5430,4],[5428,5430,5756,4],[5997,5756,5430,4],[5997,5430,5432,4],[5997,5432,5756,4],[5757,5433,5998,4],[5434,5757,5998,4],[5433,5434,5998,4],[5999,5758,5437,4],[5999,5437,5439,4],[5999,5439,5758,4],[5441,5440,6000,4],[5960,5441,6000,4],[5440,5960,6000,4],[5759,5760,5442,4],[5760,5444,5442,4],[5075,5453,5073,4],[5453,5075,5455,4],[5081,5082,5079,4],[5080,5084,5083,4],[5080,5086,5085,4],[5765,5767,5768,4],[5765,5768,5946,4],[5770,5947,5767,4],[5770,5767,5765,4],[6001,5766,5946,4],[6001,5946,5768,4],[6001,5768,5766,4],[5770,5769,6002,4],[5947,5770,6002,4],[5769,5947,6002,4],[5961,5949,5773,4],[5961,5773,5771,4],[6003,5891,5772,4],[6003,5772,5774,4],[6003,5774,5891,4],[5961,5948,6004,4],[5949,5961,6004,4],[5948,5949,6004,4],[5775,5463,5088,4],[5091,5092,5088,4],[5892,5893,5470,4],[5892,5470,5779,4],[6005,5780,5471,4],[6005,5471,5473,4],[6005,5473,5780,4],[5893,5892,6006,4],[5894,5893,6006,4],[5892,5894,6006,4],[6007,5897,5896,4],[6007,5896,5898,4],[6007,5898,5897,4],[5899,5476,6008,4],[5477,5899,6008,4],[5476,5477,6008,4],[5480,5096,5478,4],[5103,5100,5105,4],[5110,5107,5492,4],[5108,5905,5112,4],[5499,5501,5502,4],[5499,5502,5962,4],[6009,5500,5962,4],[6009,5962,5502,4],[6009,5502,5500,4],[5504,5503,6010,4],[5505,5504,6010,4],[5503,5505,6010,4],[5953,5963,5784,4],[5953,5784,5782,4],[6011,5907,5783,4],[6011,5783,5785,4],[6011,5785,5907,4],[5953,5952,6012,4],[5963,5953,6012,4],[5952,5963,6012,4],[5786,5115,5509,4],[5118,5119,5114,4],[6013,5790,5908,4],[6013,5908,5792,4],[6013,5792,5790,4],[5793,5909,6014,4],[5794,5793,6014,4],[5909,5794,6014,4],[5796,5797,5911,4],[5796,5911,5964,4],[6015,5910,5964,4],[6015,5964,5911,4],[6015,5911,5910,4],[5799,5798,6016,4],[5800,5799,6016,4],[5798,5800,6016,4],[5801,5120,5121,4],[5529,5527,5802,4],[5802,5528,5803,4],[5803,5528,5534,4],[5805,5125,5808,4],[5808,5125,5126,4],[5127,5123,5124,4],[5131,5537,5129,4],[5133,5536,5129,4],[5547,5550,5548,4],[5139,5134,5136,4],[5143,5141,5140,4],[5564,5143,5145,4],[5149,5568,5148,4],[5570,5150,5821,4],[5570,5821,5823,4],[5569,5149,5570,4],[5572,5153,5155,4],[5581,5159,5828,4],[5159,5157,5584,4],[5829,5162,5161,4],[5829,5164,5162,4],[5164,5829,5831,4],[5831,5829,5165,4],[5588,5834,5835,4],[5592,5835,5590,4],[5170,5600,5168,4],[5170,5606,5605,4],[5920,5173,5175,4],[5842,5180,5840,4],[5181,5843,5842,4],[5183,5844,5184,4],[5622,5185,5184,4]]};
var GZ_MESH_META=null,GZ_FACE_POOL=[],GZ_FACE_LIST=[];
var GZ_BODY_XYZ=new Float32Array(6017*3),
 GZ_BODY_SCR=new Float32Array(6017*2),
 GZ_BODY_DEP=new Float32Array(6017),
 GZ_HEAD_XYZ=new Float32Array(4200*3),
 GZ_HEAD_SCR=new Float32Array(4200*2),
 GZ_HEAD_DEP=new Float32Array(4200);
function gzMeshMeta(){
 if(GZ_MESH_META)return GZ_MESH_META;
 function build(v,f,palette){
  var normals=new Float32Array(f.length*3),
      fills=new Array(f.length),rgb=new Float32Array(f.length*3),
      cx=new Float32Array(f.length),cz=new Float32Array(f.length);
  for(var i=0;i<f.length;i++){
   var fc=f[i],n=fc.length-1,a=fc[0]*3,b=fc[1]*3,c=fc[2]*3;
   var ux=v[b]-v[a],uy=v[b+1]-v[a+1],uz=v[b+2]-v[a+2],
       wx=v[c]-v[a],wy=v[c+1]-v[a+1],wz=v[c+2]-v[a+2];
   var nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;
   var nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
   normals[i*3]=nx;normals[i*3+1]=ny;normals[i*3+2]=nz;
   var li=Math.min(1.25,0.72+0.62*Math.max(0,
     nx*0.45+ny*-0.35+nz*0.82));
   var col=palette[fc[n]],num2=parseInt(col.slice(1),16);
   var r=Math.min(255,Math.round(((num2>>16)&255)*li)),
       g=Math.min(255,Math.round(((num2>>8)&255)*li)),
       bl=Math.min(255,Math.round((num2&255)*li));
   rgb[i*3]=r;rgb[i*3+1]=g;rgb[i*3+2]=bl;
   fills[i]="rgb("+r+","+g+","+bl+")";
   var sx=0,sz=0;
   for(var j=0;j<n;j++){sx+=v[fc[j]*3];sz+=v[fc[j]*3+2];}
   cx[i]=sx/n;cz[i]=sz/n;
  }
  return {normals:normals,fills:fills,rgb:rgb,cx:cx,cz:cz};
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
  function rowStart(cx){
   var row=Math.round((cx+4.03)/0.379);
   return Math.max(0,Math.min(12,row))*(14.7/12);
  }
  for(var vi2=vr[0];vi2<vr[1];vi2++){
   var r2=find(vi2);
   startV[vi2]=rowStart(sum[r2]/cnt[r2]);
   baseV[vi2]=rootZ[r2];
  }
  for(var fi2=fr[0];fi2<fr[1];fi2++)startF[fi2]=startV[f[fi2][0]];
  GZ_MESH_META.body.finStartV=startV;
  GZ_MESH_META.body.finStartF=startF;
  GZ_MESH_META.body.finBaseV=baseV;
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
 /* v6.31 (Shoma 2026-12-15 20:24): arch back about
    twice as far as before, and hunch further forward
    on the shot. Asymmetric on purpose -- the lean
    values themselves stay, so the arms, tail and
    inhale normalisation that read lean directly keep
    their tuned amounts; only the body shear grows.
    Arch coefficient 0.26 -> 0.52 (double), hunch
    0.26 -> 0.39 (half again). The roar's arch rides
    the same coefficient and deepens with it.
    v6.33 (Shoma 20:35): that height-proportional
    shear kept growing all the way through the neck,
    so arching stretched the neck diagonally and it
    read as suddenly thicker. The arch is a chest
    thrust, not the whole upper body falling back:
    the bend now happens through the abdomen and
    chest (z 1.02 -> 1.82) and then PLATEAUS, so
    neck and head travel back as one piece with no
    shear inside the neck itself. The chest itself
    is pushed forward and up against this shift in
    gzDrawBody, which is what makes it read as
    chest-out. The firing hunch keeps its old curve. */
 if(lean>=0){
  var qa=Math.max(0,Math.min(1,(z-1.02)/0.80));
  return 0.375*lean*qa*qa*(3-2*qa);
 }
 var q=Math.max(0,Math.min(1,(z-0.75)/1.65));
 return 0.39*(lean||0)*Math.pow(q,1.35);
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
 if(gz.act!=="beam"||gz.mode==="dead")return 0;
 var ph=gz.actPhase;
 if(ph<GZ_BEAM.fin)return 0.25+0.75*smooth01(ph/GZ_BEAM.fin);
 if(ph<GZ_BEAM.hold)
  return 1+0.3*smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
 if(ph<GZ_BEAM.fire)return Math.max(0,1-(ph-GZ_BEAM.hold)/0.15)*0.6; /* silence: tremor stops */
 if(ph<=GZ_BEAM.end)return 0.35;
 return 0.35*(1-smooth01((ph-GZ_BEAM.end)/(GZ_BEAM.dur-GZ_BEAM.end)));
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
  yaw=(gz.beamAim||0)*(ph<=GZ_BEAM.end
   ?smooth01(ph/3.5)
   :1-smooth01((ph-GZ_BEAM.end)/(GZ_BEAM.dur-GZ_BEAM.end)));
  if(ph<GZ_BEAM.fin){
   var k=smooth01(ph/GZ_BEAM.fin);
   angle=-0.035*k;lift=-0.012*k;
  }else if(ph<GZ_BEAM.hold){
   /* inhale: head up AND the upper body arches back */
   var k2=smooth01((ph-GZ_BEAM.fin)/(GZ_BEAM.hold-GZ_BEAM.fin));
   /* v6.17 (Shoma 19:18): face further up, arch deeper.
      v6.31 (20:24): with the arch doubled the face
      lifts further up with it (0.62 -> 0.78). */
   angle=-0.035+0.815*k2;
   lift=-0.012+0.212*k2;
   breath=k2;
   lean=1.45*k2;
  }else if(ph<GZ_BEAM.fire){
   /* gachan + silence: the arch is HELD (deepening a
      little as he compresses), chest still full -- the
      release is saved for the firing instant */
   var k3=smooth01((ph-GZ_BEAM.hold)/(GZ_BEAM.fire-GZ_BEAM.hold));
   angle=0.78-0.06*k3;
   lift=0.20-0.01*k3;
   breath=1-0.25*k3;
   lean=1.45+0.10*k3;
  }else if(ph<=GZ_BEAM.end){
   /* firing: in 0.22s he snaps from the arch into a
      forward hunch, head dropping toward the target as
      the beam leaves his mouth, then keeps pushing
      into the hunch while the shaft travels */
   var u=Math.min(1,(ph-GZ_BEAM.fire)/0.22);
   var snap=1-Math.pow(1-u,3); /* ease-out: sudden */
   /* v6.17 (Shoma 19:18): hunch deeper still, but the
      face itself stays pointing forward at the target
      (angle settles level instead of dropping -0.24) */
   lean=1.55-2.90*snap
    -0.10*smooth01(Math.min(1,
      (ph-GZ_BEAM.fire)/(GZ_BEAM.hit-GZ_BEAM.fire)));
   angle=0.72-0.67*snap; /* settles at 0.05: face forward */
   lift=0.19-0.21*snap;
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
   var k4=smooth01((ph-GZ_BEAM.end)/(GZ_BEAM.dur-GZ_BEAM.end));
   angle=0.05*(1-k4);lift=-0.02*(1-k4);
   lean=-1.45*(1-k4);
   breath=0.1875*(1-k4);
   slam=1-k4; /* arms come back up to the thrust */
  }
 }
 var it=gz.idleT||0,alive=1-(gz.fall||0);
 var idleBreath=(0.5+0.5*Math.sin(it*0.85+Math.sin(it*0.13)*1.7))*alive;
 if(alive>0){
  var lookAmp=gz.act==="beam"?0.25:1;
  yaw+=(0.055*Math.sin(it*0.21)+0.04*Math.sin(it*0.083+2.1))*lookAmp*alive;
  angle+=0.020*Math.sin(it*0.37+1.0)*alive;
  swayX+=0.008*Math.sin(it*0.43+2.0)*alive;
  swayY+=0.012*Math.sin(it*0.29+0.5)*alive;
  lift+=(0.010*idleBreath-0.005)*alive;
  var trem=gzTremorEnv()*alive;
  if(trem>0){
   swayX+=trem*(0.006*Math.sin(it*47)+0.004*Math.sin(it*61+1.7));
   swayY+=trem*(0.005*Math.sin(it*53+0.6)+0.003*Math.sin(it*71));
   angle+=trem*0.006*Math.sin(it*57+1.2);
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
  if(gz.actT<=0&&gz.x>4&&gz.x<W-4&&gz.y>4&&gz.y<H-4&&
     (!foe||fdist<16)){
   var nextAct=foe?(fdist<3.4?"tail":"beam")
             :((gz.actCount=(gz.actCount||0)+1)%2?"beam":"tail");
   if(nextAct==="beam")gzStartBeam();
   else{
    gz.act="tail";gz.actPhase=0;gz.tailHitDone=false;
    gz.actDur=1.5;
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
  var rowsOut=Math.min(13,Math.floor(ph/(14.7/12))+1);
  if(ph<GZ_BEAM.hold&&(gz.finRowSounded||0)<rowsOut){
   gz.finRowSounded=rowsOut;
   gzPlayBuf(gzAudio.crashBuf,
    0.16*gzScreenVol(gz.x,gz.y),1.7+rowsOut*0.07);
  }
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
   gz.shake=Math.min(2.2,gz.shake+1.05);
   gzPlayBuf(gzAudio.crashBuf,0.75*gzScreenVol(gz.x,gz.y),1.5);
   gzPlayBuf(gzAudio.crashBuf,0.45*gzScreenVol(gz.x,gz.y),2.3,0.02);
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
  gzBeamWake(ph,dt); /* v6.10: corridor buildings blow away */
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
    gzAddHit(xx,yy,a,px,py,{source:"tail",power:0.86});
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
   every frame so no white can be left behind.
   v6.29 (Shoma 20:13): fiercer. No ramp -- the first frame
   is already full white and holds ~0.13s so the impact
   point is simply gone, then the screen white decays
   slower than before while an irregular white core stays
   blown out over the impact point a beat longer. */
function gzFlashBlob(cx,cy,rx,ry,seed,alpha){
 if(rx<0.6||alpha<=0.003)return;
 var n=13,pts=[];
 for(var i=0;i<n;i++){
  var a=i/n*Math.PI*2;
  var w=0.72+0.52*gzNoise(seed+i*3.17);
  pts.push([cx+Math.cos(a)*rx*w,cy+Math.sin(a)*ry*w]);
 }
 lctx.fillStyle="rgba(255,255,255,"+alpha.toFixed(3)+")";
 lctx.beginPath();
 var mx=(pts[n-1][0]+pts[0][0])/2,my=(pts[n-1][1]+pts[0][1])/2;
 lctx.moveTo(mx,my);
 for(var j=0;j<n;j++){
  var q=pts[j],r=pts[(j+1)%n];
  lctx.quadraticCurveTo(q[0],q[1],(q[0]+r[0])/2,(q[1]+r[1])/2);
 }
 lctx.closePath();lctx.fill();
}
function gzDrawFlash(){
 for(var i=0;i<gzFire.length;i++){
  var p=gzFire[i];
  if(p.kind!=="flash"||p.life<0)continue;
  var t=p.life;
  var a=t<0.13?1:Math.exp(-(t-0.13)*3.1);
  if(a>=0.01){
   lctx.fillStyle="rgba(255,255,255,"+a.toFixed(3)+")";
   lctx.fillRect(0,0,viewW,viewH);
  }
  /* the impact point itself stays white longest */
  var ca=t<0.20?1:Math.exp(-(t-0.20)*5.5);
  if(ca<0.01)continue;
  var s=gzFirePoint(p.x,p.y,p.z+14);
  var cr=TW()*(1.1+2.6*(1-Math.exp(-t*7)))*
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
 var order={omen:0,disc:0,stem2:1,stem:1,flame:2,ball:3,cap2:4,cap:4,ring:0};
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
  if(p.kind==="omen"){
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
 var local=exit?[1.00,0,2.22-jawExtra*0.10]
               :[0.92,0,2.23-jawExtra*0.06];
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
  if(gz.nextIn<=0)gzStartOmen(kaijuRoute(true));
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
 var speed=gz.act!=="none"?0:((gz.mode==="approach"||gz.mode==="leave")?0.26:(foe?0.26:0.20));
 speed*=1-0.65*gzRoarEnv(); /* he plants himself to roar */
 if(foe&&d<=3.6)speed=0; /* in range: stand and fight */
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
 }
 var prevPhase=gz.phase;
 gz.phase+=dt*speed/0.78*Math.PI;
 /* v6.07: neck sway follows walking, easing out at rest */
 gz.swayAmp=(gz.swayAmp||0)+
  ((speed>0?1:0)-(gz.swayAmp||0))*Math.min(1,dt*1.8);
 gz.stagger=Math.max(0,(gz.stagger||0)-dt);
 /* the whole mass rolls onto the planted leg */
 gz.roll=Math.sin(gz.phase)*0.075*gz.swayAmp
  +(1-gz.swayAmp)*(0.020*Math.sin((gz.idleT||0)*0.23+0.7)
   +0.011*Math.sin((gz.idleT||0)*0.11+2.4))*(1-(gz.fall||0))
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
 var bob=-0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)*gz.swayAmp
        -(gz.compress||0)*0.035+pose0.lift*0.45
        +(0.008*(pose0.idleBreath||0)-0.004)*(1-(gz.fall||0));
 /* v6.23: the gachan lands in the body -- a short dip
    as every fin slams back into the back at once. */
 if(gz.act==="beam"&&gz.actPhase>=GZ_BEAM.hold&&
    gz.actPhase<GZ_BEAM.hold+0.5)
  bob-=0.04*Math.sin(Math.PI*(gz.actPhase-GZ_BEAM.hold)/0.5);
 var viewer=viewerDir(); /* v6.11: turns with the map */
 function P(p){
  /* v5.83 (Shoma 13:09-13:10): less deformed -- longer
     body axis, slimmer width, slightly lower stance, closer
     to the real suit proportions */
  var px=p[0]*1.10-gzLeanShift(pose0.lean,p[2]), pz=p[2]*0.96;
  /* v6.13: lean shear -- arch back on the inhale, snap
     into the forward hunch at firing (see gzHeadPose) */
  var yy0=p[1]*0.92+pz*gz.roll;
  /* v6.27: death topple -- rotate side/up so the whole
     mass lies on its side, underside flattened at 0 */
  var fa=(gz.fall||0)*1.35,fc=Math.cos(fa),fs=Math.sin(fa);
  var yy=yy0*fc+pz*fs;
  var zz=Math.max(0.02,-yy0*fs+pz*fc);
  return [base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(zz+bob*(1-(gz.fall||0))),
          base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(zz+bob*(1-(gz.fall||0)))];
 }
 function depth(p){
  var lx=p[0]-gzLeanShift(pose0.lean,p[2])/1.10;
  var wx=hd[0]*lx+sd[0]*p[1],wy=hd[1]*lx+sd[1]*p[1];
  return wx*viewer[0]+wy*viewer[1]+p[2]*0.12;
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
 var chargeEnv=0;
 if(gz.act==="beam")
  chargeEnv=gz.actPhase<GZ_BEAM.hold
   ?Math.min(1,gz.actPhase/2.2)
   :Math.max(0,1-(gz.actPhase-GZ_BEAM.hold)/0.28);
 function spineYAt(x){
  if(x>=-0.45)return 0;
  var fi2=Math.min(11,(-0.45-x)/0.36),tt2=fi2/11;
   return Math.sin(ph*0.9-fi2*0.62)*0.040*fi2*gz.swayAmp
   +Math.sin((gz.idleT||0)*0.45-fi2*0.55)*0.008*fi2*(1-(gz.fall||0))
   +gz.tailSweep*tt2*tt2*1.35
   +Math.sin(gz.actPhase*1.15-fi2*0.68)*0.034*fi2*chargeEnv
   +roarE*Math.sin(gz.roarT*3.4-fi2*0.55)*0.05*fi2;
 }
 /* v6.36: rest centreline of the new body's tail
    (measured from the GLB), so the live spine replaces
    it without a permanent sideways shift. */
 var REST_TAIL_Y=[[-0.45,0],[-1,-0.07],[-1.4,0],
  [-1.8,0.05],[-2.2,0.20],[-2.6,0.34],[-3,0.47],
  [-3.4,0.56],[-4.1,0.42]];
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
 var DORSAL_BASE=[[0.58,2.33],[0.42,2.29],[0.31,2.25],
  [0.17,2.20],[0.0,2.10],[-0.18,1.99],[-0.36,1.84],
  [-0.51,1.67],[-0.65,1.43],[-0.83,0.98],[-1.10,0.85],
  [-1.34,0.71],[-1.62,0.61],[-1.90,0.51],[-2.47,0.47],
  [-3.06,0.50],[-3.57,0.64],[-3.93,0.83],[-4.13,1.01]];
 /* v6.30 (Shoma 20:22): toward the tip the tail axis
    climbs at roughly 28 degrees, so the swept-back
    plates stand at a visibly wrong angle to it. Lean
    them headward, toward perpendicular to the tail --
    near-perpendicular, not dead perpendicular, and
    not overdone: 25 degrees at the very tip, fading
    out where the tail levels off. */
 var TAIL_FIN_TILT=[[-1.8,0],[-2.4,0.03],[-2.9,0.10],
  [-3.4,0.24],[-3.8,0.36],[-4.1,0.44]];
 function finStartAt(x){
  /* v6.23: 13 discrete rows, tail first -- the same
     rows the plates themselves use (see gzMeshMeta). */
  var row=Math.round((x+4.03)/0.379);
  return Math.max(0,Math.min(12,row))*(14.7/12);
 }
 function prePopLift(start){
  if(gz.act!=="beam")return 0;
  var dtp=start-gz.actPhase;
  if(dtp<-0.35||dtp>0.70)return 0;
  var q=dtp>0?1-dtp/0.70:1+dtp/0.35;
  q=Math.max(0,Math.min(1,q));
  return q*q*(3-2*q);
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
    /* v6.23: a row does not glide out over 1.6s -- it
       shoots out in about 0.2s, overshoots, and settles
       by 0.42s, one row at a time from the tail. */
    var k=Math.min(1,t/0.42),c=2.4,u=k-1;
    ext=Math.max(0,Math.min(1.22,1+(c+1)*u*u*u+c*u*u));
    lit=Math.max(lit,Math.min(1,t/0.12));
   }
   if(lit>0)lit*=0.86+0.14*Math.sin(gz.actPhase*13+start*3.4)
    +0.05*Math.sin(gz.actPhase*29+start*6.1);
   if(gz.actPhase>=GZ_BEAM.hold){
    /* v6.23: the gachan -- every row slams back in
       0.13s, sinks a little past rest, then settles;
       the light cuts out almost at once. */
    var s=gz.actPhase-GZ_BEAM.hold;
    if(s<0.13){var b=s/0.13;ext=1-1.14*b*b;}
    else if(s<0.50){var b2=(s-0.13)/0.37;ext=-0.14*(1-b2)*(1-b2);}
    else ext=0;
    lit*=Math.max(0,1-s/0.06);
   }
  }
  st=[ext,Math.max(0,Math.min(1.05,lit)),prePopLift(start)];
  finStateCache[key]=st;return st;
 }
 function finStateAt(x){return finStateForStart(finStartAt(x));}
 var meta=gzMeshMeta();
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
 }
 var _it=gz.idleT||0,_trem=pose0.tremor||0;
 var _tremX=_trem*(0.007*Math.sin(_it*49+0.4)+0.004*Math.sin(_it*67)),
     _tremY=_trem*(0.006*Math.sin(_it*59+1.9)+0.003*Math.sin(_it*73+0.8));
 function projectInto(x,y,z,xyz,scr,dep,vi){
  /* tremor grows with height: feet stay planted */
  var _hw=smooth01((z-0.25)/1.35);
  x+=_tremX*_hw;y+=_tremY*_hw;
  xyz[vi*3]=x;xyz[vi*3+1]=y;xyz[vi*3+2]=z;
  var px=x*1.10-gzLeanShift(pose0.lean,z),pz=z*0.96;
  var yy=y*0.92+pz*gz.roll;
  scr[vi*2]=base[0]+fwdS[0]*px+sideS[0]*yy+upS[0]*(pz+bob);
  scr[vi*2+1]=base[1]+fwdS[1]*px+sideS[1]*yy+upS[1]*(pz+bob);
  var lx=x-gzLeanShift(pose0.lean,z)/1.10;
  dep[vi]=(hd[0]*lx+sd[0]*y)*viewer[0]
   +(hd[1]*lx+sd[1]*y)*viewer[1]+z*0.12;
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
    var cw=smooth01((z-1.08)/0.42)
     *(1-smooth01((z-1.78)/0.34));
    var fw=smooth01((x+0.02)/0.38);
    var bw2=smooth01((-x-0.02)/0.35);
    x+=chestEnv*cw*(0.220*fw+0.030-0.050*bw2);
    z+=chestEnv*cw*(0.090*fw+0.020);
    y*=1+chestEnv*cw*(0.035+0.055*fw);
    var ib=(headPose.idleBreath||0)*(1-chestEnv);
    x+=ib*cw*0.032*fw;z+=ib*cw*0.012*fw;
    y*=1+ib*cw*0.014;
    /* the lift is shared with the upper chest instead
       of starting at the neck, so the neck is carried
       up rather than stretched up */
    var nw=smooth01((z-1.35)/0.87);
    x+=(headPose.swayX||0)*nw;y+=(headPose.swayY||0)*nw;
    z+=(headPose.lift||0)*nw;
    /* v6.22: the neck twists part-way with a side aim,
       so the yawed head does not tear off the trunk */
    if(headPose.yaw){
     var nyw=headPose.yaw*nw*0.55,ncy=Math.cos(nyw),nsy=Math.sin(nyw);
     var ndx=x-GZ_HEAD_PIVOT[0];
     x=GZ_HEAD_PIVOT[0]+ndx*ncy-y*nsy;y=ndx*nsy+y*ncy;
    }
   }else if(gi===1||gi===3){ /* hind legs */
    var lw=Math.pow(clamp01((1.18-z)/1.08),1.25);
    x+=legSwing*lw
     +0.10*Math.max(0,Math.cos(lp))*Math.sin(Math.PI*lw);
    z+=legLift*Math.pow(lw,1.5);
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
    /* v6.36: the new body's arms already rest in the
       forward thrust (hands at x 0.85, z 1.35), so the
       old elbow lift would raise them to the face.
       The elbow now only adds the inhale rise and the
       firing slam-down, pivoting at the new elbow
       (0.08,1.45) and fading out up the upper arm. */
    var ew=smooth01((x-0.02)/0.38)
     *(1-smooth01((z-1.58)/0.20));
    if(ew>0){
     var ea=(0.20*inh-0.98*slamE)*ew,
         eca=Math.cos(ea),esa=Math.sin(ea);
     var edx=x-0.08,edz=z-1.45;
     x=0.08+edx*eca-edz*esa;
     z=1.45+edx*esa+edz*eca;
    }
    var aw=Math.pow(clamp01((1.88-z)/0.88),1.15);
    x+=(armSwing*gz.swayAmp*(1-Math.min(1,slamE))
     +0.022*Math.sin((gz.idleT||0)*0.85-0.9+side*0.6)*(1-(gz.fall||0))
     -0.16*roarE-0.14*leanE-0.10*slamE)*aw;
    y+=side*(0.34*roarE+0.08*slamE)*aw;
    z+=(0.42*roarE+0.06*leanE+0.12*inh-0.12*slamE
     +0.014*Math.sin((gz.idleT||0)*0.85-1.3+side*0.6)*(1-(gz.fall||0)))*aw;
    /* v6.33: chest-out opens the shoulder girdle --
       the shoulders roll back, out and a little down
       while the chest thrusts forward between them,
       instead of the arms just trailing with the lean */
    var chestEnv2=Math.max(breath,inh);
    var shw=smooth01((z-1.48)/0.30);
    x-=0.070*chestEnv2*shw;
    y+=side*0.050*chestEnv2*shw;
    z-=0.025*chestEnv2*shw;
   }else{ /* tail + dorsal rows ride the live spine */
    if(x<-0.45){
     var tt=clamp01((-0.45-x)/3.55),st=finStateAt(x);
     y+=spineYAt(x)-gzInterp(REST_TAIL_Y,x);
     z+=st[2]*0.15*(1-tt*0.30)+roarE*tt*0.12
      -leanE*tt*0.05+Math.abs(gz.tailSweep)*tt*0.18;
    }else{
     var fw=smooth01((z-1.55)/0.65);
     x+=(headPose.swayX||0)*fw*0.8;
     y+=(headPose.swayY||0)*fw*0.8;
     z+=(headPose.lift||0)*fw*0.8;
    }
    if(gi===6){ /* dorsal plates pop out of the back */
     /* v6.23: anchored at the back. The old code lifted
        the whole plate, root included, so the fins
        floated off the back. Now the root stays planted
        and the plate grows out of it: rest height is a
        little sunk (0.86), a popped row stands 1.26x,
        and the gachan slams it back past rest. */
     var st2=finStateForStart(meta.body.finStartV[vi]),
         baseZ=meta.body.finBaseV[vi],h=z-baseZ;
     if(h>0){
      var hh2=h*(0.86+0.40*st2[0]),
          tilt=gzInterp(TAIL_FIN_TILT,x);
      z=baseZ+hh2*Math.cos(tilt);
      x+=hh2*Math.sin(tilt)-st2[0]*0.05*h;
     }
    }
   }
   projectInto(x,y,z,GZ_BODY_XYZ,GZ_BODY_SCR,GZ_BODY_DEP,vi);
  }
 }
 /* --- body faces (back faces culled, fills precomputed) --- */
 var bm=meta.body;
 for(var fi=0;fi<GZ_BODY_MESH.f.length;fi++){
  var nx=bm.normals[fi*3],ny=bm.normals[fi*3+1],nz=bm.normals[fi*3+2];
  if(nx*lvx+ny*lvy+nz*lvz<=0)continue;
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
  if(_mxx-_mnx<0.7&&_mxy-_mny<0.7)continue;
  var fill=bm.fills[fi];
  if(fi>=GZ_BODY_MESH.fr[5][0]){
   var fst=fi>=GZ_BODY_MESH.fr[6][0]
    ?finStateForStart(bm.finStartF[fi])
    :finStateAt(bm.cx[fi]),lit=fst[1];
   if(fi<GZ_BODY_MESH.fr[6][0])lit*=0.38; /* tail: glow under skin */
   if(lit>0.03){
    var hh=fi>=GZ_BODY_MESH.fr[6][0]
     ?clamp01((bm.cz[fi]-gzInterp(DORSAL_BASE,bm.cx[fi]))/0.55):0.35;
    var k2=Math.min(1,lit*(0.35+0.65*hh));
    fill="rgb("+Math.round(bm.rgb[fi*3]+(70-bm.rgb[fi*3])*k2)+","
     +Math.round(bm.rgb[fi*3+1]+(175-bm.rgb[fi*3+1])*k2)+","
     +Math.round(bm.rgb[fi*3+2]+(255-bm.rgb[fi*3+2])*k2)+")";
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
    var jx=x-0.758,jz=z-2.249;
    var rx=0.758+jx*jca+jz*jsa,rz=2.249-jx*jsa+jz*jca;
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
   var nx2=hm.normals[fi2*3],ny2=hm.normals[fi2*3+1],
       nz2=hm.normals[fi2*3+2];
   /* v6.22: cull with the yawed normal, or a side-turned
      head loses the faces that actually face the viewer */
   var yw3=headPose.yaw||0;
   if(yw3){
    var cy3=Math.cos(yw3),sy3=Math.sin(yw3);
    var tx3=nx2*cy3-ny2*sy3;ny2=nx2*sy3+ny2*cy3;nx2=tx3;
   }
   if(nx2*lvx+ny2*lvy+nz2*lvz<=0)continue;
   /* v6 head notes: no full outlines on individual facets */
   pushFace(GZ_HEAD_SCR,GZ_HEAD_DEP,part.f[fi2],hm.fills[fi2],
    part.t.charAt(fi2)==="m"?"mouth":"head",null,off);
  }
 });
 /* mouth-cavity glow while charging / firing, inside the
    mesh mouth and before the shaft (tag "mouth"). */
 if(gz.act==="beam"&&((gz.actPhase>=GZ_BEAM.fin&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  var glowLocal=[[0.90,-0.05,2.21],[0.99,0,2.23],
   [0.90,0.05,2.21],[0.92,0,2.16]];
  var gf=GZ_FACE_POOL[faceCount];
  if(!gf){gf={p:new Float32Array(8),n:0,d:0,fill:"",tag:"",stroke:null};
   GZ_FACE_POOL[faceCount]=gf;}
  var gd=0;
  glowLocal.forEach(function(p,pi){
   var q=HP(p),sp=P(q);gd+=depth(q);
   gf.p[pi*2]=sp[0];gf.p[pi*2+1]=sp[1];
  });
  gf.n=4;gf.d=gd/4;gf.tag="mouth";gf.stroke=null;
  gf.fill=gz.actPhase>=GZ_BEAM.fire-0.45?"#eaf7ff":"#7fc4ff";
  GZ_FACE_LIST[faceCount++]=gf;
 }
 var faces=GZ_FACE_LIST;faces.length=faceCount;
 var finGlowPts=[];
 [0.40,0.04,-0.52,-1.24,-2.04,-2.82,-3.62].forEach(function(fx){
  var st=finStateAt(fx);
  if(st[1]>0.03)finGlowPts.push([fx,spineYAt(fx),
   gzInterp(DORSAL_BASE,fx)+(fx<-2.4?0.12+0.08*st[0]
    :0.28+0.20*st[0]),st[1],0.34]);
 });
 faces.sort(function(a,b){return a.d-b.d;});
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
 ctx.fillStyle="rgba(0,0,0,.30)";
 ctx.beginPath();
 function _shadowPart(xyz,faceList,normals,off){
  for(var fi3=0;fi3<faceList.length;fi3++){
   if(normals[fi3*3]*0.19-normals[fi3*3+1]*0.28
      +normals[fi3*3+2]*0.94<=-0.25)continue;
   var inds=faceList[fi3],n3=inds.length-1,sp=[],area=0;
   for(var si=0;si<n3;si++){
    var vi3=inds[si]+off;
    var qx0=xyz[vi3*3],qy0=xyz[vi3*3+1],qz0=xyz[vi3*3+2];
    var qh0=qz0*0.96+bob;
    var qfa=(gz.fall||0)*1.35,qfc=Math.cos(qfa),qfs=Math.sin(qfa);
    var qyRaw=qy0*0.92+qh0*gz.roll;
    var qh=Math.max(0,-qyRaw*qfs+qh0*qfc);
    var qx=qx0*1.10-gzLeanShift(pose0.lean,qz0)-0.20*qh;
    var qy=qyRaw*qfc+qh0*qfs+0.30*qh;
    sp.push([base[0]+fwdS[0]*qx+sideS[0]*qy,
             base[1]+fwdS[1]*qx+sideS[1]*qy]);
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
 _shadowPart(GZ_BODY_XYZ,GZ_BODY_MESH.f,meta.body.normals,0);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.skull.f,meta.skull.normals,0);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.jaw.f,meta.jaw.normals,
  GZ_HEAD_MESH.skull.v.length/3);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.membrane.f,
  meta.membrane.normals,
  GZ_HEAD_MESH.skull.v.length/3+GZ_HEAD_MESH.jaw.v.length/3);
 ctx.fill();
 /* blue aura along the lit dorsal rows */
 finGlowPts.forEach(function(g){
  var gp=P([g[0],g[1],g[2]]),gr=TW()*(0.16+g[4]*0.30);
  var gg=ctx.createRadialGradient(gp[0],gp[1],0,gp[0],gp[1],gr);
  gg.addColorStop(0,"rgba(120,200,255,"+(0.13*g[3]).toFixed(3)+")");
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
 var _mouthLocal=gzHeadPoint([0.94,0,
  2.25-0.14*gzJawDrop()],headPose);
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
 /* v6.18: the v6 mesh carries modelled eyes; only the
    charging glow is overlaid, on the viewer-side iris
    (authored [1.33,+-0.15,1.875]). */
 if(gz.act==="beam"&&((gz.charge>0.9&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
  var ep=P(HP([0.92,0.045*eyeSide,2.31]));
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
 msg="地鳴りが近づいてくる…";updateStatus();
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
 var rt=route||kaijuRoute(true);
 gz.mode="approach";gz.x=rt.x;gz.y=rt.y;gz.wi=0;gzWay=rt.way;
 gz.hx=rt.hx;gz.hy=rt.hy;gz.hp=GZ_HP_MAX;gz.hpMax=GZ_HP_MAX;gz.hurtAgo=99;gz.fall=0;gz.deadT=0;gz.stagger=0;
 gz.foe=null;gz.anger=0;
 gz.roaredLeave=false;gz.roarT=-1;
 gz.act="none";gz.actT=8+rnd()*6;gz.charge=0;gz.tailSweep=0;gz.compress=0;
 gzLoadAudio();gzAppearanceAudio();
 msg="ゴジラ出現";updateStatus();
}
function gzTestSummon(){
 gzEnsureCtx();gzLoadAudio();
 if(gz.mode==="omen"){
  /* press again to hear the omen from the top */
  gzStartOmen(gz.omenRoute);
 }else if(gz.mode==="absent"||gz.mode==="leave"||gz.mode==="dead"){
  gz.beamQueued=false;
  gzStartOmen(kaijuRoute(true));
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
  gzStartOmen(kaijuRoute(true));gz.beamQueued=true;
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
 gzUpdate(dt);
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
function skyWindApply(speedMs,dirDeg,gustMs,cover){
 var th=dirDeg*Math.PI/180;
 /* tiles are ~50m; clouds aloft run faster than the 10m
    wind, but keep it stately: 3m/s -> 0.06, 8 -> 0.14,
    15 -> 0.25 tiles/s */
 var sp=Math.min(0.30,0.012+speedMs*0.016);
 skyWind.vx=-Math.sin(th)*sp;skyWind.vy=Math.cos(th)*sp;
 skyWind.speed=speedMs;skyWind.dir=dirDeg;
 skyWind.gust=gustMs;skyWind.cover=cover;
 skyWind.at=Date.now();
 try{localStorage.setItem("hvCityWind1",JSON.stringify(skyWind));}catch(e){}
}
function skyWindFetch(lat,lon){
 if(skyWind.fetching||typeof fetch!=="function")return;
 skyWind.fetching=true;
 var url="https://api.open-meteo.com/v1/forecast?latitude="+lat+
  "&longitude="+lon+"&current=wind_speed_10m,wind_direction_10m,"+
  "wind_gusts_10m,cloud_cover&wind_speed_unit=ms&timezone=Asia%2FTokyo";
 fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);
  return r.json();}).then(function(d){
  var cu=d&&d.current;
  if(!cu||cu.wind_speed_10m==null||cu.wind_direction_10m==null)
   throw new Error("wind payload");
  skyWindApply(+cu.wind_speed_10m,+cu.wind_direction_10m,
   cu.wind_gusts_10m==null?null:+cu.wind_gusts_10m,
   cu.cloud_cover==null?null:+cu.cloud_cover);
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
  ctx.globalAlpha=c.alpha*(1-c.tear*0.48)*(shadow?0.45:1)
   *(skyWind.cover==null?1:0.55+skyWind.cover/100*0.70);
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
var cachedOrder=null,cachedOrderKey="";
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
 /* v5.99 (Shoma 15:06): one merged depth list. Buildings,
    trees, station detail, cars, train cars and kaiju all
    draw back-to-front, so a foreground building occludes
    Godzilla and he occludes what is behind him. */
 var actors=updateKaiju(dt);
 updateCars(dt);updateTrain(dt);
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
  else if(it.type==="kaiju")drawKaijuActor(it.o);
 });
 gzDrawFire();gzDrawDebris();kaijuLabels(actors);
 drawSkyClouds(w,h,dt);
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
 var s=Math.min(w,h)/8.0,ox=w/2,oy=h*0.24;
 var co=Math.cos(roomRot),si=Math.sin(roomRot);
 return function(x,y,z){
  var dx=x-3,dy=y-3,rx=dx*co-dy*si,ry=dx*si+dy*co;
  return [ox+(rx-ry)*s,oy+(rx+ry)*s*0.5-(z||0)*s*0.92];};
}
function roomViewerDir(){
 /* direction toward the viewer, in room axes (unnormalised) */
 var co=Math.cos(roomRot),si=Math.sin(roomRot);
 return [co+si,co-si];
}
/* furniture footprints Keanu steers around, per building kind */
var ROOM_OBSTACLES={
 R:[[0.3,0.4,1.5,2.6],[3.9,0.3,1.8,0.8],[2.2,2.6,1.7,1.1],
    [2.0,2.9,0.45,0.45],[4.1,2.9,0.45,0.45],[0.3,4.2,2.2,0.9],
    [5.1,3.4,0.35,1.7],[0.25,3.0,0.5,1.1],[4.4,3.9,1.0,1.0]],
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
function drawKeanu(P,s,v,p){
 /* Constantine: black long coat, white shirt, loosened
    black tie, short black hair, light stubble. Drawn in
    screen space at his projected feet; shirt/tie/face
    only show when he faces the viewer. */
 var feet=P(p.x,p.y,0);
 var ahead=P(p.x+Math.cos(p.heading),p.y+Math.sin(p.heading),0);
 var flip=(ahead[0]-feet[0])<0?-1:1;
 var front=(Math.cos(p.heading)*v[0]+Math.sin(p.heading)*v[1])/2;
 var u=s*0.92; /* px per metre, vertical */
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
 var w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.fillStyle="#2c3440";ctx.fillRect(0,0,w,h);
 var b=interior.b,P=roomProjFactory(w,h),v=roomViewerDir();
 var s=Math.min(w,h)/8.0;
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
 var lp=P(3,3,3.0),lb=P(3,3,2.35);
 ctx.fillStyle="rgba(255,217,138,.20)";ctx.beginPath();
 ctx.arc(lb[0],lb[1]+10,52,0,7);ctx.fill();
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
 ctx.fillStyle="#ffd98a";ctx.beginPath();ctx.arc(lb[0],lb[1]+6,10,0,7);ctx.fill();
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
 if(interior){drawInterior(dt);drawLabels();}else{drawCity(dt);drawLabels();}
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
 e.preventDefault();if(interior){roomRot+=(e.deltaY>0?1:-1)*0.06;return;}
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
 testSummonGodzilla:gzTestSummon,testBeam:gzTestBeam,
 summonKaiju:summonKaiju,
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
