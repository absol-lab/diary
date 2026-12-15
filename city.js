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
 shake:0,roll:0,swayAmp:0,roarIn:-1,roarPending:false,themeStarted:false,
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
 var _mp=gzHeadPoint([1.38,0,1.67-0.31*gzJawDrop()]);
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
/* v6.18 (Shoma 2026-12-15 19:12): lowpoly's whole
   Godzilla mesh (damplow.indexed-godzilla.v6) replaces
   the procedural box body and the v6.09 head. Head:
   skull 1314v/1076f, jaw 353v/326f, membrane 83v/54f,
   authored before gzHeadPoint with jaw weights and
   head/mouth face tags. Body: 3794v/3688f in body-local
   units, groups trunk / hind legs / forearms / tail /
   dorsal plate rows (vertex and face ranges below, in
   that order). Vertices are flat [x,y,z,...]; each face
   is [vertex indices..., palette index]. The rest pose
   is animated in gzDrawBody by group: walking legs and
   arms, tail sway, dorsal charge pop/glow, breath,
   roar, inhale arch and firing hunch. */
var GZ_HEAD_PALETTE=["#552627","#3c3c3e","#2a292b","#515052","#474648","#37373a","#180e12","#492122","#673530","#c8bba1","#211b19","#ca9e4d","#a83f25","#1c1512","#121013"];
var GZ_HEAD_MESH={skull:{v:[0.706,0.0295,1.5877,0.706,0,1.568,0.706,-0.0297,1.588,0.706,-0.0455,1.6305,0.706,-0.0513,1.6689,0.706,-0.053,1.7157,0.706,-0.0517,1.7722,0.706,-0.0491,1.8056,0.706,-0.0447,1.8384,0.706,-0.0358,1.8762,0.706,-0.0218,1.9065,0.706,0.0001,1.92,0.706,0.0218,1.9065,0.706,0.0358,1.8762,0.706,0.0447,1.8384,0.706,0.0491,1.8057,0.706,0.0517,1.7723,0.706,0.053,1.7158,0.706,0.0513,1.669,0.706,0.0455,1.6306,0.746,0.1626,1.6926,0.746,0.1443,1.6399,0.746,0.1682,1.7569,0.746,0.164,1.8343,0.746,0.1558,1.8802,0.746,0.1417,1.9251,0.746,0.1134,1.9769,0.746,0.0691,2.0185,0.746,0.0002,2.037,0.746,-0.0692,2.0185,0.746,-0.1135,1.9769,0.746,-0.1417,1.925,0.746,-0.1558,1.8801,0.746,-0.164,1.8341,0.746,-0.1682,1.7566,0.746,-0.1626,1.6925,0.746,-0.1443,1.6398,0.746,-0.0942,1.5815,0.746,-0.0001,1.554,0.746,0.0935,1.581,0.8314,0.2466,1.74,0.831,0.2174,1.6784,0.8314,0.2552,1.8151,0.8311,0.2475,1.9058,0.831,0.2347,1.9595,0.831,0.2134,2.0121,0.831,0.1708,2.0728,0.831,0.1041,2.1214,0.831,0.0004,2.143,0.831,-0.1042,2.1214,0.831,-0.1709,2.0727,0.831,-0.2134,2.012,0.831,-0.2347,1.9594,0.8311,-0.2475,1.9057,0.8314,-0.2552,1.8148,0.8314,-0.2466,1.7398,0.831,-0.2174,1.6783,0.831,-0.1419,1.6101,0.831,-0.0002,1.578,0.831,0.1409,1.6096,0.9222,0.2901,1.7663,0.9186,0.2477,1.7059,0.9225,0.3029,1.8418,0.9191,0.286,1.9346,0.9182,0.2693,1.9892,0.918,0.2438,2.0421,0.918,0.1951,2.1033,0.918,0.1189,2.1522,0.918,0.0004,2.174,0.918,-0.119,2.1522,0.918,-0.1952,2.1032,0.918,-0.2439,2.042,0.9182,-0.2694,1.9891,0.9191,-0.286,1.9345,0.9225,-0.3029,1.8415,0.9222,-0.2901,1.7662,0.9186,-0.2476,1.7058,0.918,-0.1621,1.6374,0.918,-0.0002,1.605,0.918,0.161,1.6368,1.0118,0.3361,1.7786,0.9972,0.2697,1.7245,1.013,0.3448,1.8525,0.9992,0.3091,1.9489,0.9956,0.2897,2.0039,0.995,0.2598,2.0562,0.995,0.2066,2.1163,0.995,0.1259,2.1644,0.995,0.0004,2.1859,0.995,-0.126,2.1644,0.995,-0.2067,2.1162,0.995,-0.2598,2.0561,0.9956,-0.2898,2.0038,0.9992,-0.3091,1.9488,1.013,-0.3449,1.8523,1.0118,-0.336,1.7786,0.9972,-0.2696,1.7244,0.995,-0.1717,1.6579,0.995,-0.0002,1.626,0.995,0.1705,1.6573,1.0909,0.3622,1.7887,1.0633,0.2777,1.7449,1.0932,0.3601,1.8571,1.067,0.309,1.9535,1.0602,0.2829,2.0065,1.0591,0.2659,2.0557,1.059,0.2039,2.1106,1.059,0.1243,2.1533,1.059,0.0004,2.1743,1.059,-0.1244,2.1532,1.059,-0.204,2.1105,1.0591,-0.266,2.0556,1.0602,-0.2829,2.0064,1.067,-0.3091,1.9534,1.0932,-0.3602,1.8568,1.0908,-0.362,1.7887,1.0632,-0.2775,1.7449,1.059,-0.1696,1.6837,1.059,-0.0002,1.654,1.059,0.1684,1.6832,1.1565,0.3403,1.8187,1.1231,0.2576,1.7874,1.1592,0.3344,1.875,1.1276,0.275,1.9612,1.1194,0.2383,2.0071,1.1181,0.2398,2.0485,1.118,0.1873,2.0879,1.118,0.1136,2.1117,1.118,0.0004,2.1349,1.118,-0.1137,2.1116,1.118,-0.1874,2.0878,1.1181,-0.2398,2.0485,1.1194,-0.2383,2.007,1.1276,-0.2751,1.9611,1.1592,-0.3345,1.8747,1.1564,-0.3403,1.8187,1.1231,-0.2575,1.7874,1.118,-0.155,1.737,1.118,-0.0002,1.712,1.118,0.1539,1.7365,1.198,0.3099,1.814,1.1685,0.2399,1.788,1.2004,0.3057,1.8616,1.172,0.24,1.9367,1.1614,0.1887,1.9773,1.1636,0.2013,2.0133,1.1637,0.1797,2.0384,1.1637,0.107,2.043,1.164,0.0004,2.0706,1.1637,-0.1071,2.043,1.1637,-0.1798,2.0384,1.1636,-0.2012,2.0132,1.1614,-0.1887,1.9772,1.172,-0.2402,1.9366,1.2005,-0.3058,1.8614,1.198,-0.3098,1.814,1.1685,-0.2397,1.788,1.164,-0.146,1.7447,1.164,-0.0002,1.723,1.164,0.145,1.7443,1.2398,0.2536,1.8037,1.2209,0.2046,1.7793,1.2413,0.2528,1.8434,1.2067,0.1882,1.906,1.1713,0.1268,1.9432,1.1954,0.1533,1.9729,1.2073,0.1593,1.9898,1.2103,0.0934,1.9888,1.218,0.0003,2.0137,1.2103,-0.0935,1.9888,1.2073,-0.1594,1.9898,1.1954,-0.1532,1.9728,1.1713,-0.1269,1.9431,1.2068,-0.1884,1.9058,1.2413,-0.2528,1.8432,1.2397,-0.2535,1.8037,1.2209,-0.2045,1.7792,1.218,-0.1274,1.7418,1.218,-0.0002,1.723,1.218,0.1265,1.7415,1.2709,0.2059,1.7776,1.2622,0.1724,1.7514,1.2715,0.2078,1.813,1.2521,0.1607,1.8642,1.2315,0.1118,1.8967,1.2181,0.1326,1.9294,1.2284,0.1343,1.9501,1.2527,0.0804,1.9561,1.2609,0.0003,1.9731,1.2527,-0.0804,1.956,1.2284,-0.1344,1.9501,1.218,-0.1325,1.9293,1.2315,-0.1118,1.8966,1.2522,-0.1609,1.8641,1.2715,-0.2078,1.8129,1.2709,-0.2059,1.7776,1.2622,-0.1723,1.7513,1.2609,-0.1094,1.7146,1.2609,-0.0001,1.697,1.2609,0.1086,1.7143,1.3012,0.1924,1.7587,1.2972,0.1725,1.7285,1.3015,0.1946,1.7908,1.2965,0.1701,1.832,1.2896,0.1433,1.858,1.2826,0.1515,1.8871,1.2796,0.1447,1.9108,1.2865,0.103,1.9309,1.2966,0.0021,1.9426,1.2865,-0.1031,1.9309,1.2796,-0.1447,1.9107,1.2826,-0.1514,1.8871,1.2896,-0.1433,1.8579,1.2965,-0.1702,1.8319,1.3015,-0.1946,1.7907,1.3012,-0.1924,1.7586,1.2972,-0.1724,1.7284,1.2966,-0.1272,1.6929,1.2966,-0.0013,1.676,1.2966,0.1266,1.6926,1.3405,0.1997,1.745,1.3393,0.1826,1.713,1.3406,0.2037,1.779,1.3394,0.1946,1.8163,1.3388,0.1824,1.8396,1.3379,0.1754,1.8667,1.3365,0.1542,1.8875,1.337,0.11,1.9157,1.3391,0.0022,1.9293,1.337,-0.1101,1.9157,1.3365,-0.1543,1.8875,1.3379,-0.1754,1.8667,1.3388,-0.1825,1.8396,1.3394,-0.1947,1.8163,1.3406,-0.2037,1.7789,1.3405,-0.1997,1.745,1.3393,-0.1826,1.713,1.3391,-0.1359,1.677,1.3391,-0.0014,1.66,1.3391,0.1353,1.6767,1.371,0.1845,1.7475,1.3706,0.1696,1.7204,1.3711,0.1886,1.776,1.3707,0.1839,1.8071,1.3705,0.1762,1.827,1.3704,0.1662,1.8511,1.3702,0.1436,1.8665,1.3701,0.1024,1.8878,1.3705,0.0021,1.899,1.3701,-0.1024,1.8878,1.3702,-0.1437,1.8665,1.3704,-0.1663,1.8511,1.3705,-0.1762,1.8269,1.3707,-0.184,1.8071,1.3711,-0.1886,1.7759,1.371,-0.1845,1.7474,1.3706,-0.1696,1.7204,1.3705,-0.1265,1.6902,1.3705,-0.0013,1.676,1.3705,0.1259,1.69,1.4033,0.1702,1.7493,1.4041,0.1568,1.7248,1.403,0.1742,1.7758,1.4028,0.171,1.8084,1.4027,0.1649,1.8273,1.4027,0.1547,1.8492,1.4026,0.133,1.8542,1.402,0.0947,1.8823,1.4031,0.0019,1.8923,1.402,-0.0948,1.8823,1.4026,-0.133,1.8542,1.4027,-0.1547,1.8492,1.4027,-0.165,1.8272,1.4028,-0.171,1.8083,1.403,-0.1742,1.7757,1.4033,-0.1702,1.7493,1.4041,-0.1568,1.7248,1.4059,-0.1171,1.698,1.4071,-0.0012,1.686,1.4059,0.1165,1.6978,1.4209,0.1476,1.7498,1.4236,0.1361,1.7299,1.4201,0.1511,1.7723,1.4197,0.1485,1.8067,1.4195,0.1433,1.8227,1.4192,0.1343,1.84,1.4174,0.1154,1.8336,1.4161,0.0822,1.8648,1.4205,0.0017,1.8745,1.4161,-0.0823,1.8648,1.4174,-0.1154,1.8336,1.4192,-0.1344,1.84,1.4195,-0.1433,1.8226,1.4197,-0.1485,1.8066,1.4201,-0.1511,1.7723,1.4209,-0.1476,1.7498,1.4236,-0.136,1.7299,1.429,-0.1016,1.7088,1.4326,-0.0011,1.701,1.4291,0.1011,1.7087,1.4345,0.1134,1.749,1.4385,0.1045,1.7344,1.4331,0.116,1.7666,1.4325,0.1141,1.8001,1.4317,0.1101,1.8123,1.43,0.1032,1.825,1.4304,0.0886,1.8175,1.432,0.0631,1.8432,1.4339,0.0013,1.8491,1.432,-0.0632,1.8432,1.4304,-0.0887,1.8175,1.43,-0.1032,1.825,1.4317,-0.1101,1.8123,1.4325,-0.1141,1.8001,1.4331,-0.116,1.7665,1.4345,-0.1134,1.749,1.4385,-0.1045,1.7344,1.4467,-0.0781,1.7198,1.4522,-0.0008,1.716,1.4468,0.0777,1.7197,1.4392,0.0655,1.753,1.4437,0.0604,1.7431,1.4377,0.067,1.7653,1.4371,0.0659,1.7949,1.4367,0.0636,1.8037,1.4365,0.0596,1.8134,1.4371,0.0512,1.8044,1.438,0.0365,1.8241,1.4385,0.0008,1.8275,1.438,-0.0365,1.8241,1.4371,-0.0512,1.8044,1.4365,-0.0596,1.8134,1.4367,-0.0636,1.8037,1.4371,-0.0659,1.7949,1.4377,-0.067,1.7652,1.4392,-0.0655,1.753,1.4437,-0.0604,1.7431,1.4529,-0.0451,1.7339,1.4589,-0.0005,1.733,1.453,0.0449,1.7338,0.8628,-0.2477,1.7193,0.8156,-0.2135,1.6802,0.7937,-0.2127,1.685,0.712,-0.0703,1.6392,0.9358,-0.2552,1.714,0.8996,-0.2279,1.679,0.8832,-0.2535,1.6903,0.8206,-0.2096,1.6564,1.0439,-0.3168,1.7615,1.0034,-0.289,1.7386,0.9908,-0.3074,1.7456,0.9276,-0.27,1.7251,1.1572,-0.284,1.8008,1.1131,-0.255,1.7766,1.1105,-0.3257,1.7775,1.0406,-0.2937,1.7364,0.8612,-0.2636,1.7571,0.8112,-0.2242,1.7094,0.788,-0.2202,1.7209,0.712,-0.0756,1.664,0.9671,-0.326,1.8017,0.912,-0.2877,1.7619,0.8894,-0.2899,1.7891,0.8046,-0.2266,1.7361,1.063,-0.3644,1.7946,1.0017,-0.3196,1.7639,0.9845,-0.3454,1.7847,0.8983,-0.2849,1.7532,1.1823,-0.3446,1.8352,1.1346,-0.3664,1.8114,1.1174,-0.3844,1.8191,1.0222,-0.3591,1.7967,1.2405,-0.2716,1.8241,1.2,-0.3206,1.8173,1.1881,-0.3457,1.8404,1.0954,-0.3804,1.804,0.8501,-0.2646,1.8351,0.8054,-0.2321,1.7777,0.7845,-0.2164,1.8004,0.712,-0.0759,1.7171,0.9222,-0.301,1.8693,0.8778,-0.2823,1.8192,0.8567,-0.2736,1.8543,0.781,-0.2079,1.7876,1.0101,-0.3418,1.8659,0.9738,-0.3339,1.8128,0.9521,-0.3218,1.8663,0.8892,-0.2896,1.8159,1.1526,-0.3174,1.9031,1.1224,-0.3707,1.8384,1.0803,-0.3482,1.8974,0.9936,-0.34,1.8484,0.8626,-0.213,2.0438,0.8175,-0.2067,1.9967,0.7962,-0.1792,2.0049,0.7166,-0.0726,1.872,0.9364,-0.2313,2.0707,0.8953,-0.247,2.0209,0.8759,-0.2169,2.063,0.8034,-0.1912,1.9931,1.0312,-0.267,2.0518,0.9842,-0.2809,2.0239,0.9619,-0.2682,2.0618,0.8789,-0.248,2.0194,0.8354,-0.1712,2.0762,0.8021,-0.1736,2.0164,0.7864,-0.1434,2.0347,0.7277,-0.0864,1.9272,0.9677,-0.1936,2.12,0.9239,-0.217,2.0869,0.9034,-0.1882,2.1212,0.8262,-0.1774,2.0707,1.0632,-0.2035,2.1094,1.0162,-0.2363,2.089,0.9941,-0.2145,2.1331,0.9113,-0.2134,2.0966,1.1295,-0.1723,2.0785,1.093,-0.2071,2.0931,1.0758,-0.1902,2.1252,1.0114,-0.2088,2.123,0.8246,-0.0983,2.1156,0.7928,-0.108,2.0661,0.7779,-0.0897,2.0797,0.7218,-0.051,1.9611,0.9327,-0.1009,2.162,0.9028,-0.1346,2.1403,0.8887,-0.1041,2.1712,0.8359,-0.1115,2.1375,1.0427,-0.0941,2.167,0.999,-0.1241,2.166,0.9785,-0.102,2.192,0.9014,-0.1067,2.1654,1.1421,-0.0894,2.084,1.0951,-0.1379,2.1242,1.073,-0.1088,2.1793,0.99,-0.1328,2.1809,1.2938,-0.2014,1.78,1.2795,-0.2098,1.7772,1.275,-0.2208,1.7928,1.2539,-0.2513,1.8043,1.3187,-0.1998,1.7711,1.3098,-0.1999,1.7635,1.3062,-0.2026,1.7749,1.2919,-0.2044,1.7762,1.3552,-0.1967,1.7617,1.3445,-0.2023,1.7473,1.3399,-0.2092,1.7624,1.3218,-0.2014,1.7596,1.39,-0.1816,1.7664,1.3806,-0.1871,1.758,1.3762,-0.1947,1.7655,1.3599,-0.1982,1.7607,1.2999,-0.1854,1.818,1.2853,-0.2002,1.8148,1.2732,-0.1955,1.8421,1.2479,-0.224,1.8585,1.3283,-0.1953,1.8108,1.3173,-0.1987,1.8037,1.3109,-0.195,1.82,1.2912,-0.1921,1.8229,1.3709,-0.1874,1.7978,1.3549,-0.1998,1.7879,1.3469,-0.2075,1.8068,1.3189,-0.2015,1.8055,1.4026,-0.1729,1.8046,1.3914,-0.1838,1.7895,1.3841,-0.1902,1.8071,1.357,-0.1988,1.8004,1.2735,-0.1362,1.8717,1.2511,-0.1345,1.8771,1.2317,-0.1168,1.904,1.1792,-0.1252,1.9313,1.3118,-0.1626,1.8524,1.3023,-0.1605,1.8471,1.2941,-0.1572,1.8661,1.2716,-0.1406,1.8728,1.3631,-0.1824,1.8222,1.3454,-0.1947,1.8187,1.3367,-0.1945,1.8376,1.3039,-0.1705,1.8416,1.3943,-0.1679,1.8327,1.3812,-0.1794,1.8211,1.375,-0.1778,1.8377,1.3519,-0.1842,1.8359,1.2672,-0.152,1.9176,1.2524,-0.158,1.9214,1.2472,-0.1582,1.942,1.2213,-0.1498,1.9565,1.3248,-0.1629,1.8851,1.3094,-0.1663,1.8852,1.3001,-0.1658,1.906,1.2666,-0.1599,1.9194,1.3623,-0.162,1.8641,1.3517,-0.1732,1.8646,1.3463,-0.1717,1.8781,1.3263,-0.1713,1.8818,1.4016,-0.1392,1.8533,1.3909,-0.1532,1.8575,1.384,-0.1516,1.8687,1.3578,-0.1612,1.8746,0.8846,-0.1606,2.1138,0.8602,-0.1713,2.094,0.8487,-0.1573,2.113,0.8055,-0.1428,2.0669,0.9374,-0.1731,2.1273,0.9209,-0.1915,2.1109,0.9131,-0.1745,2.1347,0.8838,-0.175,2.1123,1.0021,-0.1825,2.1346,0.9842,-0.1997,2.1223,0.9758,-0.1877,2.1472,0.9444,-0.1891,2.1303,1.0735,-0.1628,2.1277,1.0492,-0.19,2.1248,1.0377,-0.1712,2.1507,0.9947,-0.183,2.1443,1.1258,-0.1489,2.0882,1.1097,-0.1695,2.1006,1.1022,-0.1623,2.1267,1.0739,-0.1742,2.1346,0.9002,-0.1302,2.1398,0.8838,-0.1446,2.126,0.8761,-0.132,2.1454,0.8471,-0.1317,2.1258,0.9643,-0.1419,2.1518,0.9471,-0.1612,2.1393,0.939,-0.1491,2.1678,0.9086,-0.1512,2.1487,1.0379,-0.1411,2.1518,1.0125,-0.1635,2.1465,1.0005,-0.1456,2.1678,0.9557,-0.1509,2.1533,1.0981,-0.1178,2.1283,1.0748,-0.1477,2.1352,1.0639,-0.1279,2.163,1.0229,-0.1418,2.1631,1.1521,-0.1171,2.0573,1.1358,-0.1381,2.0768,1.1281,-0.1246,2.1041,1.0992,-0.1376,2.1275,0.8791,-0.094,2.146,0.8589,-0.111,2.1322,0.8494,-0.0976,2.1528,0.8138,-0.0946,2.1157,0.9483,-0.0923,2.1674,0.9233,-0.1141,2.1567,0.9116,-0.0938,2.173,0.8676,-0.0975,2.1493,1.0121,-0.09,2.1735,0.9865,-0.1117,2.1693,0.9745,-0.0985,2.1935,0.9293,-0.1022,2.1765,1.0728,-0.1002,2.153,1.049,-0.1227,2.1578,1.0378,-0.1103,2.1827,0.9958,-0.1181,2.1804,1.1261,-0.0822,2.1109,1.1098,-0.11,2.1221,1.1021,-0.0931,2.1549,1.0733,-0.1077,2.1644,0.8995,-0.0366,2.1658,0.8837,-0.0573,2.1577,0.8762,-0.045,2.1784,0.8482,-0.0497,2.1602,0.9635,-0.049,2.1784,0.9469,-0.07,2.173,0.9391,-0.057,2.1943,0.9098,-0.0624,2.18,1.0328,-0.0419,2.178,1.0113,-0.0678,2.1787,1.0012,-0.0453,2.1942,0.9633,-0.0562,2.1851,1.1004,-0.043,2.1459,1.0754,-0.0704,2.1593,1.0636,-0.0507,2.1844,1.0195,-0.063,2.1881,1.1571,-0.0297,2.0782,1.1369,-0.0552,2.1031,1.1274,-0.0395,2.1405,1.0918,-0.051,2.1652,0.7827,-0.1078,2.0219,0.8018,-0.1227,2.0338,0.7953,-0.1375,2.0123,0.7762,-0.1227,2.0004,0.738,-0.1567,2.0561,0.8509,-0.1158,2.0988,0.8709,-0.131,2.1086,0.8611,-0.1462,2.0887,0.8411,-0.131,2.0789,0.805,-0.165,2.1447,0.9287,-0.1272,2.1261,0.9478,-0.142,2.138,0.9413,-0.1569,2.1166,0.9222,-0.142,2.1047,0.884,-0.176,2.1604,1.0099,-0.0811,2.1557,1.0298,-0.0963,2.1655,1.0201,-0.1115,2.1456,1.0002,-0.0963,2.1358,0.964,-0.1303,2.2016,0.7598,-0.1287,1.94,0.7788,-0.1436,1.9519,0.7722,-0.1584,1.9305,0.7532,-0.1436,1.9186,0.715,-0.1776,1.9743,1.0158,-0.2944,1.9867,1.0165,-0.2918,2.016,1.0741,-0.2885,2.0298,1.0704,-0.2771,2.0064,1.0171,-0.2793,2.0464,1.0763,-0.2839,2.061,1.0153,-0.2524,2.0757,1.0721,-0.2442,2.0924,1.0146,-0.2257,2.1042,1.0696,-0.2083,2.1093,1.1179,-0.2757,2.0404,1.1097,-0.2432,2.0253,1.1222,-0.2765,2.0725,1.1147,-0.2244,2.1056,1.1096,-0.1797,2.1027,1.1739,-0.2472,2.0118,1.1626,-0.1965,2.004,1.1794,-0.2615,2.0396,1.1699,-0.2057,2.0659,1.1631,-0.1554,2.0424,1.2176,-0.215,1.9822,1.2039,-0.1751,1.9866,1.2201,-0.2175,1.9973,1.2049,-0.1605,2.018,1.2008,-0.1108,1.9955,1.241,-0.1649,1.9373,1.2283,-0.1396,1.9461,1.2528,-0.1664,1.9525,1.254,-0.1156,1.9793,1.2571,-0.0706,1.9658,1.2661,-0.1557,1.9277,1.2557,-0.1379,1.932,1.2763,-0.1561,1.9454,1.2763,-0.1114,1.9715,1.2774,-0.0682,1.9605,1.2831,-0.1212,1.9314,1.2729,-0.1171,1.9302,1.291,-0.1133,1.9442,1.2903,-0.075,1.9609,1.2893,-0.0293,1.9552,1.2936,-0.0907,1.9345,1.2872,-0.0992,1.9303,1.2977,-0.0741,1.9417,1.297,-0.0381,1.9495,1.296,-0.0355,1.9489,1.2821,-0.179,1.929,1.2771,-0.163,1.9556,1.2873,-0.133,1.9074,1.3,-0.094,1.9135,1.2974,-0.103,1.8853,1.2907,-0.155,1.8805,1.304,-0.133,1.961,1.3138,-0.1296,1.95,1.3092,-0.1202,1.95,1.3138,-0.1296,1.928,1.3092,-0.1202,1.928,1.304,-0.133,1.917,1.3031,-0.1143,1.95,1.3031,-0.1143,1.928,1.2973,-0.1133,1.95,1.2973,-0.1133,1.928,1.2933,-0.1177,1.95,1.2933,-0.1177,1.928,1.2921,-0.1261,1.95,1.2921,-0.1261,1.928,1.2942,-0.1364,1.95,1.2942,-0.1364,1.928,1.2989,-0.1457,1.95,1.2989,-0.1457,1.928,1.3049,-0.1517,1.95,1.3049,-0.1517,1.928,1.3107,-0.1527,1.95,1.3107,-0.1527,1.928,1.3148,-0.1483,1.95,1.3148,-0.1483,1.928,1.3159,-0.1399,1.95,1.3159,-0.1399,1.928,1.3135,-0.133,1.9575,1.3185,-0.1321,1.9487,1.3165,-0.1245,1.9487,1.3185,-0.1321,1.9312,1.3165,-0.1245,1.9312,1.3135,-0.133,1.9225,1.3136,-0.1193,1.9487,1.3136,-0.1193,1.9312,1.3107,-0.1177,1.9487,1.3107,-0.1177,1.9312,1.3086,-0.1202,1.9487,1.3086,-0.1202,1.9312,1.3077,-0.1261,1.9487,1.3077,-0.1261,1.9312,1.3085,-0.1339,1.9487,1.3085,-0.1339,1.9312,1.3105,-0.1415,1.9487,1.3105,-0.1415,1.9312,1.3134,-0.1467,1.9487,1.3134,-0.1467,1.9312,1.3163,-0.1483,1.9487,1.3163,-0.1483,1.9312,1.3184,-0.1458,1.9487,1.3184,-0.1458,1.9312,1.3193,-0.1399,1.9487,1.3193,-0.1399,1.9312,1.3187,-0.132,1.9555,1.3216,-0.132,1.9492,1.321,-0.1259,1.9492,1.3216,-0.132,1.9367,1.321,-0.1259,1.9367,1.3187,-0.132,1.9305,1.3196,-0.1221,1.9492,1.3196,-0.1221,1.9367,1.3178,-0.1221,1.9492,1.3178,-0.1221,1.9367,1.3164,-0.1259,1.9492,1.3164,-0.1259,1.9367,1.3158,-0.132,1.9492,1.3158,-0.132,1.9367,1.3164,-0.1381,1.9492,1.3164,-0.1381,1.9367,1.3178,-0.1419,1.9492,1.3178,-0.1419,1.9367,1.3196,-0.1419,1.9492,1.3196,-0.1419,1.9367,1.321,-0.1381,1.9492,1.321,-0.1381,1.9367,1.186,-0.2,1.99,1.287,-0.167,1.963,1.228,-0.153,2.003,1.163,-0.213,2.02,1.323,-0.142,1.948,1.266,-0.096,1.975,1.329,-0.107,1.933,1.29,-0.077,1.945,1.1261,-0.1856,1.7624,1.1721,-0.1734,1.7666,1.1721,-0.1594,1.7398,1.1261,-0.1716,1.7354,1.1721,-0.1394,1.7438,1.1261,-0.1516,1.7394,1.2281,-0.1497,1.757,1.2281,-0.1357,1.73,1.2281,-0.1157,1.734,1.2805,-0.1485,1.7233,1.2805,-0.1345,1.6963,1.2805,-0.1145,1.7003,1.3264,-0.1532,1.7022,1.3264,-0.1392,1.6752,1.3264,-0.1192,1.6792,1.3688,-0.1461,1.7087,1.3688,-0.1321,1.6817,1.3688,-0.1121,1.6857,1.4024,-0.136,1.7158,1.4024,-0.122,1.6887,1.4024,-0.102,1.6927,1.429,-0.1154,1.7264,1.429,-0.1014,1.6994,1.429,-0.0814,1.7034,1.4344,-0.069,1.8233,1.4353,-0.081,1.8164,1.4285,-0.0832,1.8372,1.4307,-0.0748,1.8392,1.4366,-0.0586,1.8164,1.438,-0.0654,1.8039,1.4387,-0.0379,1.8077,1.4383,-0.0441,1.7969,1.4385,-0.0235,1.7922,1.4386,-0.0285,1.7865,1.1413,-0.151,1.7636,1.132,-0.1583,1.7642,1.1407,-0.1655,1.7612,1.15,-0.1583,1.7606,1.13,-0.1488,1.7088,1.1923,-0.1355,1.7647,1.1824,-0.1433,1.7656,1.1917,-0.151,1.7621,1.2016,-0.1433,1.7613,1.181,-0.1347,1.7154,1.2432,-0.1149,1.7472,1.2327,-0.1232,1.7481,1.2428,-0.1316,1.7452,1.2527,-0.1232,1.7444,1.232,-0.1158,1.6852,1.2875,-0.1201,1.719,1.2783,-0.1286,1.7201,1.287,-0.1372,1.7163,1.2962,-0.1286,1.7152,1.2779,-0.1209,1.6704,1.3308,-0.1261,1.7002,1.3217,-0.1345,1.701,1.3304,-0.1429,1.6982,1.3395,-0.1345,1.6974,1.3213,-0.1265,1.6357,1.3742,-0.118,1.71,1.3656,-0.1259,1.711,1.3737,-0.1339,1.7077,1.3823,-0.1259,1.7067,1.3646,-0.1184,1.6581,1.4175,-0.1043,1.7201,1.4102,-0.1111,1.7213,1.4171,-0.118,1.718,1.4244,-0.1111,1.7167,1.408,-0.1045,1.6786,0.7932,0.2125,1.6798,0.8121,0.205,1.6697,0.8525,0.2417,1.7119,0.7222,0.0963,1.6367,0.8822,0.2643,1.7114,0.8972,0.2386,1.6916,0.932,0.2672,1.7313,0.8232,0.222,1.6746,0.9923,0.306,1.7348,1.0067,0.2673,1.7211,1.0546,0.3078,1.7579,0.9174,0.26,1.7041,1.1062,0.2919,1.7683,1.1215,0.2463,1.7804,1.1677,0.2509,1.7917,1.026,0.2781,1.7237,0.8014,0.2381,1.7531,0.8191,0.2404,1.7412,0.8573,0.267,1.7802,0.7352,0.1436,1.699,0.8764,0.2877,1.762,0.8952,0.2685,1.7384,0.9407,0.3051,1.7796,0.8038,0.2265,1.7145,0.9957,0.3576,1.8107,1.016,0.3439,1.7815,1.0753,0.3724,1.8154,0.9093,0.3001,1.778,1.086,0.3837,1.7881,1.0843,0.3309,1.775,1.1393,0.3567,1.8114,1.0088,0.3326,1.7639,1.2044,0.3326,1.8225,1.2081,0.3006,1.8113,1.2413,0.2681,1.8137,1.1408,0.3639,1.8115,0.7667,0.2041,1.812,0.7859,0.2124,1.7783,0.8267,0.25,1.851,0.712,0.0796,1.7343,0.8728,0.2836,1.9029,0.8879,0.2866,1.8466,0.917,0.2917,1.908,0.821,0.2516,1.8493,0.9653,0.3207,1.9179,0.9965,0.3426,1.8428,1.0366,0.3279,1.9163,0.8862,0.2885,1.8596,1.0664,0.3516,1.8993,1.1023,0.3699,1.8442,1.1305,0.3268,1.9033,0.9921,0.3405,1.8607,0.8067,0.1992,2.0129,0.8234,0.2254,1.9708,0.8588,0.2188,2.0311,0.7441,0.1488,1.9184,0.8852,0.2421,2.0429,0.9025,0.2607,1.9995,0.9391,0.2497,2.0445,0.8204,0.2198,1.9882,0.9712,0.2654,2.0522,0.9874,0.2825,2.0235,1.0213,0.2691,2.0479,0.9111,0.2566,2.0233,0.7888,0.1354,2.0555,0.8094,0.1646,2.0433,0.853,0.1599,2.0971,0.712,0.0516,1.9035,0.8865,0.1823,2.1235,0.9035,0.2007,2.0926,0.9396,0.1841,2.1198,0.8227,0.1694,2.0777,0.9991,0.1971,2.1528,1.0163,0.209,2.1153,1.0529,0.1843,2.1259,0.9345,0.1962,2.1271,1.1045,0.2053,2.1112,1.1198,0.2305,2.0675,1.1522,0.1865,2.0507,1.0471,0.2321,2.1066,0.7862,0.0899,2.0939,0.8046,0.1224,2.0743,0.8439,0.0992,2.1295,0.717,0.0469,1.9479,0.8764,0.0929,2.171,0.8989,0.1287,2.1414,0.9468,0.0916,2.1673,0.792,0.0896,2.0919,0.9956,0.0946,2.1957,1.0128,0.1182,2.1661,1.0494,0.0863,2.1675,0.9312,0.1036,2.175,1.0843,0.119,2.1614,1.1041,0.1331,2.1185,1.1462,0.1012,2.0729,1.01,0.1353,2.1739,1.2749,0.2211,1.7817,1.2761,0.2051,1.7693,1.29,0.2019,1.7733,1.2546,0.2392,1.7906,1.3053,0.2041,1.7754,1.3111,0.1995,1.7608,1.3255,0.2012,1.7692,1.2828,0.2103,1.7808,1.3387,0.2135,1.7703,1.3466,0.2035,1.7572,1.3634,0.1933,1.7682,1.3107,0.2031,1.7706,1.3749,0.1962,1.7685,1.3827,0.1868,1.761,1.3978,0.178,1.769,1.346,0.2062,1.7639,1.2747,0.1956,1.8367,1.285,0.2003,1.8151,1.2987,0.1872,1.8155,1.2508,0.2209,1.8533,1.3109,0.2023,1.8078,1.3199,0.2022,1.7889,1.3364,0.2018,1.797,1.2829,0.2036,1.8161,1.3483,0.2044,1.7913,1.3533,0.2013,1.7775,1.3633,0.1927,1.7874,1.3309,0.2041,1.7882,1.384,0.1888,1.8052,1.3916,0.1839,1.7882,1.4032,0.1727,1.8033,1.3558,0.1986,1.7988,1.23,0.1206,1.9103,1.2457,0.1293,1.8829,1.2565,0.1306,1.8875,1.2008,0.1166,1.9212,1.2969,0.1586,1.8509,1.3056,0.1764,1.8316,1.3163,0.1708,1.8392,1.273,0.1528,1.8588,1.337,0.1882,1.8402,1.3446,0.1937,1.8212,1.3598,0.1817,1.8272,1.3089,0.1691,1.8415,1.3745,0.1861,1.8321,1.3821,0.1818,1.8138,1.3969,0.1694,1.8254,1.346,0.1919,1.8315,1.2449,0.1661,1.9451,1.2541,0.1552,1.9129,1.2805,0.1543,1.902,1.2112,0.1596,1.9702,1.3011,0.1686,1.9018,1.3095,0.1671,1.8759,1.3218,0.1654,1.8831,1.2731,0.1592,1.9063,1.3459,0.1735,1.8846,1.3521,0.1725,1.8653,1.3643,0.1585,1.8648,1.3226,0.1719,1.8877,1.3835,0.1571,1.8665,1.3918,0.1577,1.8556,1.4042,0.1421,1.8509,1.3517,0.1683,1.8745,0.8496,0.1659,2.1126,0.8586,0.1768,2.0881,0.8776,0.1647,2.1069,0.8161,0.156,2.0766,0.9119,0.1594,2.1435,0.9228,0.1787,2.1217,0.9461,0.1596,2.1382,0.8709,0.1587,2.1176,0.9746,0.1942,2.1463,0.9863,0.2032,2.12,1.0111,0.1867,2.1306,0.9309,0.192,2.1268,1.0379,0.1821,2.1522,1.0488,0.197,2.1202,1.072,0.1699,2.1251,0.9971,0.1923,2.143,1.1017,0.1759,2.1258,1.1106,0.1819,2.0957,1.1295,0.159,2.0807,1.0683,0.1897,2.1323,0.8761,0.121,2.1491,0.8838,0.1377,2.1299,0.9003,0.1201,2.1446,0.847,0.1234,2.1294,0.9379,0.1354,2.1742,0.9488,0.1444,2.1488,0.9719,0.1284,2.1594,0.8971,0.1339,2.1529,1.002,0.1381,2.181,1.01,0.1497,2.1538,1.0272,0.1287,2.1588,0.9717,0.1425,2.1677,1.0643,0.1321,2.1639,1.0742,0.1481,2.1355,1.0953,0.1208,2.1295,1.0271,0.1438,2.1633,1.1272,0.1234,2.1151,1.1373,0.1309,2.0768,1.1585,0.1102,2.05,1.0894,0.1354,2.1422,0.8493,0.0901,2.1592,0.8591,0.0998,2.1368,0.8798,0.0839,2.1494,0.8127,0.086,2.1206,0.9123,0.0961,2.1827,0.9222,0.1079,2.1588,0.9434,0.0885,2.1675,0.8749,0.097,2.1593,0.9757,0.1028,2.1915,0.9846,0.1179,2.1669,1.0035,0.0951,2.1735,0.9423,0.1084,2.1762,1.0385,0.0944,2.1886,1.0479,0.113,2.1613,1.0679,0.0851,2.1602,1.0032,0.1057,2.1844,1.101,0.0869,2.1486,1.1117,0.1033,2.1228,1.1343,0.0793,2.0995,1.061,0.102,2.1679,0.8763,0.0653,2.174,0.8835,0.0802,2.1527,0.8986,0.0587,2.1625,0.8495,0.0705,2.1556,0.9375,0.0626,2.1919,0.9494,0.0766,2.1721,0.9747,0.056,2.1793,0.893,0.0667,2.172,1.0021,0.0393,2.201,1.0098,0.0631,2.1797,1.026,0.0328,2.18,0.9736,0.0521,2.1916,1.0652,0.0653,2.1845,1.0727,0.0829,2.1583,1.0888,0.0563,2.1523,1.0368,0.0765,2.1846,1.1271,0.0406,2.1356,1.1376,0.0539,2.1025,1.16,0.033,2.0738,1.0876,0.0506,2.1646,0.7953,0.1375,2.0123,0.8018,0.1227,2.0338,0.7827,0.1078,2.0219,0.7762,0.1227,2.0004,0.738,0.1567,2.0561,0.8611,0.1462,2.0887,0.8709,0.131,2.1086,0.8509,0.1158,2.0988,0.8411,0.131,2.0789,0.805,0.165,2.1447,0.9413,0.1569,2.1166,0.9478,0.142,2.138,0.9287,0.1272,2.1261,0.9222,0.142,2.1047,0.884,0.176,2.1604,1.0201,0.1115,2.1456,1.0298,0.0963,2.1655,1.0099,0.0811,2.1557,1.0002,0.0963,2.1358,0.964,0.1303,2.2016,0.7722,0.1584,1.9305,0.7788,0.1436,1.9519,0.7598,0.1287,1.94,0.7532,0.1436,1.9186,0.715,0.1776,1.9743,1.0704,0.2771,2.0064,1.0741,0.2885,2.0298,1.0165,0.2918,2.016,1.0158,0.2944,1.9867,1.0763,0.2839,2.061,1.0171,0.2793,2.0464,1.0721,0.2442,2.0924,1.0153,0.2524,2.0757,1.0696,0.2083,2.1093,1.0146,0.2257,2.1042,1.1097,0.2432,2.0253,1.1179,0.2757,2.0404,1.1222,0.2765,2.0725,1.1147,0.2244,2.1056,1.1096,0.1797,2.1027,1.1626,0.1965,2.004,1.1739,0.2472,2.0118,1.1794,0.2615,2.0396,1.1699,0.2057,2.0659,1.1631,0.1554,2.0424,1.2039,0.1751,1.9866,1.2176,0.215,1.9822,1.2201,0.2175,1.9973,1.2049,0.1605,2.018,1.2008,0.1108,1.9955,1.2283,0.1396,1.9461,1.241,0.1649,1.9373,1.2528,0.1664,1.9525,1.254,0.1156,1.9793,1.2571,0.0706,1.9658,1.2557,0.1379,1.932,1.2661,0.1557,1.9277,1.2763,0.1561,1.9454,1.2763,0.1114,1.9715,1.2774,0.0682,1.9605,1.2729,0.1171,1.9302,1.2831,0.1212,1.9314,1.291,0.1133,1.9442,1.2903,0.075,1.9609,1.2893,0.0293,1.9552,1.2872,0.0992,1.9303,1.2936,0.0907,1.9345,1.2977,0.0741,1.9417,1.297,0.0381,1.9495,1.296,0.0355,1.9489,1.2873,0.133,1.9074,1.2771,0.163,1.9556,1.2821,0.179,1.929,1.3,0.094,1.9135,1.2974,0.103,1.8853,1.2907,0.155,1.8805,1.304,0.133,1.961,1.3138,0.1296,1.95,1.3159,0.1399,1.95,1.3138,0.1296,1.928,1.3159,0.1399,1.928,1.304,0.133,1.917,1.3148,0.1483,1.95,1.3148,0.1483,1.928,1.3107,0.1527,1.95,1.3107,0.1527,1.928,1.3049,0.1517,1.95,1.3049,0.1517,1.928,1.2989,0.1457,1.95,1.2989,0.1457,1.928,1.2942,0.1364,1.95,1.2942,0.1364,1.928,1.2921,0.1261,1.95,1.2921,0.1261,1.928,1.2933,0.1177,1.95,1.2933,0.1177,1.928,1.2973,0.1133,1.95,1.2973,0.1133,1.928,1.3031,0.1143,1.95,1.3031,0.1143,1.928,1.3092,0.1202,1.95,1.3092,0.1202,1.928,1.3135,0.133,1.9575,1.3185,0.1321,1.9487,1.3193,0.1399,1.9487,1.3185,0.1321,1.9312,1.3193,0.1399,1.9312,1.3135,0.133,1.9225,1.3184,0.1458,1.9487,1.3184,0.1458,1.9312,1.3163,0.1483,1.9487,1.3163,0.1483,1.9312,1.3134,0.1467,1.9487,1.3134,0.1467,1.9312,1.3105,0.1415,1.9487,1.3105,0.1415,1.9312,1.3085,0.1339,1.9487,1.3085,0.1339,1.9312,1.3077,0.1261,1.9487,1.3077,0.1261,1.9312,1.3086,0.1202,1.9487,1.3086,0.1202,1.9312,1.3107,0.1177,1.9487,1.3107,0.1177,1.9312,1.3136,0.1193,1.9487,1.3136,0.1193,1.9312,1.3165,0.1245,1.9487,1.3165,0.1245,1.9312,1.3187,0.132,1.9555,1.3216,0.132,1.9492,1.321,0.1381,1.9492,1.3216,0.132,1.9367,1.321,0.1381,1.9367,1.3187,0.132,1.9305,1.3196,0.1419,1.9492,1.3196,0.1419,1.9367,1.3178,0.1419,1.9492,1.3178,0.1419,1.9367,1.3164,0.1381,1.9492,1.3164,0.1381,1.9367,1.3158,0.132,1.9492,1.3158,0.132,1.9367,1.3164,0.1259,1.9492,1.3164,0.1259,1.9367,1.3178,0.1221,1.9492,1.3178,0.1221,1.9367,1.3196,0.1221,1.9492,1.3196,0.1221,1.9367,1.321,0.1259,1.9492,1.321,0.1259,1.9367,1.163,0.213,2.02,1.228,0.153,2.003,1.287,0.167,1.963,1.186,0.2,1.99,1.266,0.096,1.975,1.323,0.142,1.948,1.29,0.077,1.945,1.329,0.107,1.933,1.1261,0.1716,1.7354,1.1721,0.1594,1.7398,1.1721,0.1734,1.7666,1.1261,0.1856,1.7624,1.1261,0.1516,1.7394,1.1721,0.1394,1.7438,1.2281,0.1357,1.73,1.2281,0.1497,1.757,1.2281,0.1157,1.734,1.2805,0.1345,1.6963,1.2805,0.1485,1.7233,1.2805,0.1145,1.7003,1.3264,0.1392,1.6752,1.3264,0.1532,1.7022,1.3264,0.1192,1.6792,1.3688,0.1321,1.6817,1.3688,0.1461,1.7087,1.3688,0.1121,1.6857,1.4024,0.122,1.6887,1.4024,0.136,1.7158,1.4024,0.102,1.6927,1.429,0.1014,1.6994,1.429,0.1154,1.7264,1.429,0.0814,1.7034,1.43,0.0748,1.8391,1.4272,0.0832,1.837,1.435,0.081,1.8163,1.4343,0.069,1.8233,1.438,0.0654,1.8039,1.4365,0.0586,1.8164,1.4385,0.0441,1.797,1.4387,0.0379,1.8077,1.4387,0.0285,1.7865,1.4385,0.0235,1.7922,1.1406,0.1656,1.7608,1.1319,0.1583,1.7649,1.1414,0.1509,1.764,1.1501,0.1583,1.7599,1.13,0.1488,1.722,1.1917,0.1516,1.7621,1.1817,0.1433,1.7656,1.1923,0.1349,1.7647,1.2023,0.1433,1.7612,1.181,0.1347,1.7135,1.2427,0.1314,1.745,1.233,0.1232,1.7486,1.2433,0.1151,1.7475,1.2524,0.1232,1.7438,1.232,0.1158,1.7009,1.2869,0.1369,1.7162,1.2786,0.1286,1.7203,1.2876,0.1204,1.7191,1.2959,0.1286,1.7149,1.2779,0.1209,1.6762,1.3303,0.1412,1.698,1.3236,0.1345,1.7013,1.3309,0.1279,1.7004,1.3376,0.1345,1.6971,1.3213,0.1265,1.6555,1.3738,0.134,1.7078,1.3655,0.1259,1.7109,1.3741,0.1179,1.7099,1.3824,0.1259,1.7068,1.3646,0.1184,1.6544,1.4171,0.1193,1.7181,1.4087,0.1111,1.7209,1.4175,0.103,1.7199,1.4259,0.1111,1.7171,1.408,0.1045,1.661,1.4095,-0.0996,1.7164,1.4029,-0.106,1.7181,1.4093,-0.1124,1.7156,1.416,-0.106,1.7139,1.3992,-0.1028,1.6712,1.4148,-0.0696,1.7163,1.4082,-0.076,1.7178,1.4147,-0.0824,1.7157,1.4214,-0.076,1.7142,1.4046,-0.0737,1.6631,1.4205,-0.0376,1.7162,1.4139,-0.044,1.7177,1.4205,-0.0504,1.7159,1.4271,-0.044,1.7143,1.4103,-0.0427,1.6615,1.426,-0.0066,1.7161,1.4195,-0.013,1.7182,1.426,-0.0194,1.7159,1.4326,-0.013,1.7138,1.4158,-0.0126,1.6744,1.4251,0.0244,1.7159,1.4185,0.018,1.7178,1.4251,0.0116,1.7161,1.4318,0.018,1.7142,1.4149,0.0175,1.6628,1.4199,0.0534,1.7158,1.4134,0.047,1.718,1.42,0.0406,1.7162,1.4265,0.047,1.714,1.4098,0.0456,1.6685,1.4142,0.0854,1.7157,1.4077,0.079,1.7182,1.4143,0.0726,1.7163,1.4208,0.079,1.7138,1.4041,0.0766,1.6742,1.4084,0.1174,1.7155,1.402,0.111,1.7181,1.4086,0.1046,1.7165,1.4151,0.111,1.7139,1.3983,0.1077,1.6716],w:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],t:"hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhmmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmhmhmhmhmhmhmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmhmhmhmhmhmhmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",f:[[0,1,2,2],[0,2,3,2],[0,3,4,2],[0,4,5,2],[0,5,6,2],[0,6,7,2],[0,7,8,2],[0,8,9,2],[0,9,10,2],[0,10,11,2],[0,11,12,2],[0,12,13,2],[0,13,14,2],[0,14,15,2],[0,15,16,2],[0,16,17,2],[0,17,18,2],[0,18,19,2],[19,18,20,21,2],[18,17,22,20,1],[17,16,23,22,1],[16,15,24,23,1],[15,14,25,24,1],[14,13,26,25,1],[13,12,27,26,1],[12,11,28,27,4],[11,10,29,28,4],[10,9,30,29,1],[9,8,31,30,1],[8,7,32,31,5],[7,6,33,32,1],[6,5,34,33,1],[5,4,35,34,5],[4,3,36,35,2],[3,2,37,36,2],[2,1,38,37,2],[1,0,39,38,2],[0,19,21,39,2],[21,20,40,41,2],[20,22,42,40,1],[22,23,43,42,1],[23,24,44,43,5],[24,25,45,44,1],[25,26,46,45,4],[26,27,47,46,4],[27,28,48,47,1],[28,29,49,48,1],[29,30,50,49,1],[30,31,51,50,1],[31,32,52,51,1],[32,33,53,52,1],[33,34,54,53,1],[34,35,55,54,1],[35,36,56,55,2],[36,37,57,56,2],[37,38,58,57,2],[38,39,59,58,2],[39,21,41,59,2],[41,40,60,61,2],[40,42,62,60,1],[42,43,63,62,1],[43,44,64,63,1],[44,45,65,64,1],[45,46,66,65,1],[46,47,67,66,5],[47,48,68,67,1],[48,49,69,68,1],[49,50,70,69,5],[50,51,71,70,4],[51,52,72,71,1],[52,53,73,72,5],[53,54,74,73,1],[54,55,75,74,1],[55,56,76,75,2],[56,57,77,76,2],[57,58,78,77,2],[58,59,79,78,2],[59,41,61,79,2],[61,60,80,81,2],[60,62,82,80,5],[62,63,83,82,1],[63,64,84,83,1],[64,65,85,84,1],[65,66,86,85,1],[66,67,87,86,1],[67,68,88,87,1],[68,69,89,88,4],[69,70,90,89,4],[70,71,91,90,1],[71,72,92,91,1],[72,73,93,92,5],[73,74,94,93,1],[74,75,95,94,1],[75,76,96,95,2],[76,77,97,96,2],[77,78,98,97,2],[78,79,99,98,2],[79,61,81,99,2],[81,80,100,101,2],[80,82,102,100,5],[82,83,103,102,1],[83,84,104,103,1],[84,85,105,104,5],[85,86,106,105,1],[86,87,107,106,4],[87,88,108,107,4],[88,89,109,108,1],[89,90,110,109,1],[90,91,111,110,1],[91,92,112,111,1],[92,93,113,112,1],[93,94,114,113,1],[94,95,115,114,1],[95,96,116,115,2],[96,97,117,116,2],[97,98,118,117,2],[98,99,119,118,2],[99,81,101,119,2],[101,100,120,121,2],[100,102,122,120,1],[102,103,123,122,1],[103,104,124,123,2],[104,105,125,124,2],[105,106,126,125,4],[106,107,127,126,1],[107,108,128,127,5],[108,109,129,128,1],[109,110,130,129,1],[110,111,131,130,5],[111,112,132,131,2],[112,113,133,132,2],[113,114,134,133,5],[114,115,135,134,1],[115,116,136,135,2],[116,117,137,136,2],[117,118,138,137,7],[118,119,139,138,7],[119,101,121,139,2],[121,120,140,141,2],[120,122,142,140,1],[122,123,143,142,5],[123,124,144,143,2],[124,125,145,144,2],[125,126,146,145,1],[126,127,147,146,1],[127,128,148,147,1],[128,129,149,148,1],[129,130,150,149,4],[130,131,151,150,4],[131,132,152,151,2],[132,133,153,152,2],[133,134,154,153,5],[134,135,155,154,1],[135,136,156,155,2],[136,137,157,156,2],[137,138,158,157,7],[138,139,159,158,7],[139,121,141,159,2],[141,140,160,161,2],[140,142,162,160,1],[142,143,163,162,5],[143,144,164,163,2],[144,145,165,164,2],[145,146,166,165,5],[146,147,167,166,1],[147,148,168,167,1],[148,149,169,168,5],[149,150,170,169,1],[150,151,171,170,1],[151,152,172,171,2],[152,153,173,172,2],[153,154,174,173,1],[154,155,175,174,1],[155,156,176,175,2],[156,157,177,176,2],[157,158,178,177,7],[158,159,179,178,7],[159,141,161,179,2],[161,160,180,181,2],[160,162,182,180,1],[162,163,183,182,1],[163,164,184,183,1],[164,165,185,184,1],[165,166,186,185,1],[166,167,187,186,1],[167,168,188,187,1],[168,169,189,188,5],[169,170,190,189,1],[170,171,191,190,1],[171,172,192,191,5],[172,173,193,192,1],[173,174,194,193,1],[174,175,195,194,5],[175,176,196,195,2],[176,177,197,196,2],[177,178,198,197,7],[178,179,199,198,7],[179,161,181,199,2],[181,180,200,201,2],[180,182,202,200,1],[182,183,203,202,1],[183,184,204,203,5],[184,185,205,204,1],[185,186,206,205,1],[186,187,207,206,1],[187,188,208,207,1],[188,189,209,208,1],[189,190,210,209,1],[190,191,211,210,1],[191,192,212,211,1],[192,193,213,212,1],[193,194,214,213,1],[194,195,215,214,5],[195,196,216,215,2],[196,197,217,216,2],[197,198,218,217,7],[198,199,219,218,7],[199,181,201,219,2],[201,200,220,221,2],[200,202,222,220,1],[202,203,223,222,1],[203,204,224,223,5],[204,205,225,224,1],[205,206,226,225,1],[206,207,227,226,5],[207,208,228,227,1],[208,209,229,228,1],[209,210,230,229,5],[210,211,231,230,1],[211,212,232,231,1],[212,213,233,232,1],[213,214,234,233,1],[214,215,235,234,1],[215,216,236,235,2],[216,217,237,236,2],[217,218,238,237,7],[218,219,239,238,7],[219,201,221,239,2],[221,220,240,241,2],[220,222,242,240,1],[222,223,243,242,1],[223,224,244,243,1],[224,225,245,244,1],[225,226,246,245,1],[226,227,247,246,1],[227,228,248,247,1],[228,229,249,248,1],[229,230,250,249,5],[230,231,251,250,1],[231,232,252,251,1],[232,233,253,252,5],[233,234,254,253,1],[234,235,255,254,1],[235,236,256,255,2],[236,237,257,256,2],[237,238,258,257,7],[238,239,259,258,7],[239,221,241,259,2],[241,240,260,261,2],[240,242,262,260,5],[242,243,263,262,1],[243,244,264,263,1],[244,245,265,264,5],[245,246,266,265,1],[246,247,267,266,1],[247,248,268,267,1],[248,249,269,268,1],[249,250,270,269,1],[250,251,271,270,1],[251,252,272,271,1],[252,253,273,272,1],[253,254,274,273,1],[254,255,275,274,1],[255,256,276,275,2],[256,257,277,276,2],[257,258,278,277,7],[258,259,279,278,7],[259,241,261,279,2],[261,260,280,281,2],[260,262,282,280,1],[262,263,283,282,1],[263,264,284,283,1],[264,265,285,284,5],[265,266,286,285,1],[266,267,287,286,1],[267,268,288,287,5],[268,269,289,288,1],[269,270,290,289,1],[270,271,291,290,5],[271,272,292,291,1],[272,273,293,292,1],[273,274,294,293,1],[274,275,295,294,1],[275,276,296,295,2],[276,277,297,296,2],[277,278,298,297,7],[278,279,299,298,7],[279,261,281,299,2],[281,280,300,301,2],[280,282,302,300,1],[282,283,303,302,1],[283,284,304,303,1],[284,285,305,304,1],[285,286,306,305,1],[286,287,307,306,1],[287,288,308,307,1],[288,289,309,308,1],[289,290,310,309,1],[290,291,311,310,5],[291,292,312,311,1],[292,293,313,312,1],[293,294,314,313,5],[294,295,315,314,1],[295,296,316,315,2],[296,297,317,316,2],[297,298,318,317,7],[298,299,319,318,7],[299,281,301,319,2],[301,300,320,321,2],[300,302,322,320,1],[302,303,323,322,5],[303,304,324,323,1],[304,305,325,324,1],[305,306,326,325,5],[306,307,327,326,1],[307,308,328,327,1],[308,309,329,328,1],[309,310,330,329,1],[310,311,331,330,1],[311,312,332,331,1],[312,313,333,332,1],[313,314,334,333,1],[314,315,335,334,1],[315,316,336,335,2],[316,317,337,336,2],[317,318,338,337,7],[318,319,339,338,7],[319,301,321,339,2],[326,327,328,5],[326,328,329,5],[326,329,330,5],[324,325,326,5],[324,326,330,5],[324,330,331,5],[324,331,332,5],[322,323,324,1],[322,324,332,1],[322,332,333,1],[322,333,334,1],[321,320,322,1],[321,322,334,1],[321,334,335,1],[321,335,336,1],[321,336,337,1],[321,337,338,1],[321,338,339,1],[340,341,342,4],[341,343,342,5],[344,345,346,4],[345,347,346,5],[348,349,350,4],[349,351,350,5],[352,353,354,4],[353,355,354,5],[356,357,358,4],[357,359,358,5],[360,361,362,4],[361,363,362,5],[364,365,366,4],[365,367,366,5],[368,369,370,4],[369,371,370,5],[372,373,374,4],[373,375,374,5],[376,377,378,4],[377,379,378,5],[380,381,382,4],[381,383,382,5],[384,385,386,4],[385,387,386,5],[388,389,390,4],[389,391,390,5],[392,393,394,4],[393,395,394,5],[396,397,398,4],[397,399,398,5],[400,401,402,4],[401,403,402,5],[404,405,406,4],[405,407,406,5],[408,409,410,4],[409,411,410,5],[412,413,414,4],[413,415,414,5],[416,417,418,4],[417,419,418,5],[420,421,422,4],[421,423,422,5],[424,425,426,4],[425,427,426,5],[428,429,430,4],[429,431,430,5],[432,433,434,4],[433,435,434,5],[436,437,438,4],[437,439,438,5],[440,441,442,4],[441,443,442,5],[444,445,446,4],[445,447,446,5],[448,449,450,4],[449,451,450,5],[452,453,454,4],[453,455,454,5],[456,457,458,4],[457,459,458,5],[460,461,462,4],[461,463,462,5],[464,465,466,4],[465,467,466,5],[468,469,470,4],[469,471,470,5],[472,473,474,4],[473,475,474,5],[476,477,478,4],[477,479,478,5],[480,481,482,4],[481,483,482,5],[484,485,486,4],[485,487,486,5],[488,489,490,4],[489,491,490,5],[492,493,494,4],[493,495,494,5],[496,497,498,4],[497,499,498,5],[500,501,502,4],[501,503,502,5],[504,505,506,4],[505,507,506,5],[508,509,510,4],[509,511,510,5],[512,513,514,4],[513,515,514,5],[516,517,518,4],[517,519,518,5],[520,521,522,4],[521,523,522,5],[524,525,526,4],[525,527,526,5],[528,529,530,4],[529,531,530,5],[532,533,534,4],[533,535,534,5],[536,537,538,4],[537,539,538,5],[540,541,542,4],[541,543,542,5],[544,545,546,4],[545,547,546,5],[548,549,550,4],[549,551,550,5],[552,553,554,4],[553,555,554,5],[556,557,558,4],[557,559,558,5],[560,561,562,4],[561,563,562,5],[564,565,566,4],[565,567,566,5],[568,569,570,4],[569,571,570,5],[572,573,574,4],[573,575,574,5],[576,577,578,4],[577,579,578,5],[580,581,582,583,4],[583,582,584,4],[582,581,584,4],[581,580,584,4],[580,583,584,4],[585,586,587,588,4],[588,587,589,4],[587,586,589,4],[586,585,589,4],[585,588,589,4],[590,591,592,593,4],[593,592,594,4],[592,591,594,4],[591,590,594,4],[590,593,594,4],[595,596,597,598,4],[598,597,599,4],[597,596,599,4],[596,595,599,4],[595,598,599,4],[600,601,602,603,4],[603,602,604,4],[602,601,604,4],[601,600,604,4],[600,603,604,4],[605,606,607,608,2],[606,609,610,607,5],[609,611,612,610,4],[611,613,614,612,1],[608,607,615,616,2],[607,610,617,615,5],[610,612,618,617,4],[612,614,619,618,1],[616,615,620,621,2],[615,617,622,620,5],[617,618,623,622,4],[618,619,624,623,1],[621,620,625,626,2],[620,622,627,625,5],[622,623,628,627,4],[623,624,629,628,1],[626,625,630,631,2],[625,627,632,630,5],[627,628,633,632,4],[628,629,634,633,1],[631,630,635,636,2],[630,632,637,635,5],[632,633,638,637,4],[633,634,639,638,1],[636,635,640,641,2],[635,637,642,640,5],[637,638,643,642,4],[638,639,644,643,1],[641,640,645,646,2],[640,642,647,645,5],[642,643,648,647,4],[643,644,649,648,1],[650,651,652,10],[651,653,652,10],[653,654,652,10],[654,655,652,10],[655,650,652,10],[656,657,658,11],[657,659,660,658,11],[661,660,659,11],[656,658,662,11],[658,660,663,662,11],[661,663,660,11],[656,662,664,11],[662,663,665,664,11],[661,665,663,11],[656,664,666,11],[664,665,667,666,11],[661,667,665,11],[656,666,668,11],[666,667,669,668,11],[661,669,667,11],[656,668,670,11],[668,669,671,670,11],[661,671,669,11],[656,670,672,11],[670,671,673,672,11],[661,673,671,11],[656,672,674,11],[672,673,675,674,11],[661,675,673,11],[656,674,676,11],[674,675,677,676,11],[661,677,675,11],[656,676,678,11],[676,677,679,678,11],[661,679,677,11],[656,678,680,11],[678,679,681,680,11],[661,681,679,11],[656,680,657,11],[680,681,659,657,11],[661,659,681,11],[682,683,684,12],[683,685,686,684,12],[687,686,685,12],[682,684,688,12],[684,686,689,688,12],[687,689,686,12],[682,688,690,12],[688,689,691,690,12],[687,691,689,12],[682,690,692,12],[690,691,693,692,12],[687,693,691,12],[682,692,694,12],[692,693,695,694,12],[687,695,693,12],[682,694,696,12],[694,695,697,696,12],[687,697,695,12],[682,696,698,12],[696,697,699,698,12],[687,699,697,12],[682,698,700,12],[698,699,701,700,12],[687,701,699,12],[682,700,702,12],[700,701,703,702,12],[687,703,701,12],[682,702,704,12],[702,703,705,704,12],[687,705,703,12],[682,704,706,12],[704,705,707,706,12],[687,707,705,12],[682,706,683,12],[706,707,685,683,12],[687,685,707,12],[708,709,710,13],[709,711,712,710,13],[713,712,711,13],[708,710,714,13],[710,712,715,714,13],[713,715,712,13],[708,714,716,13],[714,715,717,716,13],[713,717,715,13],[708,716,718,13],[716,717,719,718,13],[713,719,717,13],[708,718,720,13],[718,719,721,720,13],[713,721,719,13],[708,720,722,13],[720,721,723,722,13],[713,723,721,13],[708,722,724,13],[722,723,725,724,13],[713,725,723,13],[708,724,726,13],[724,725,727,726,13],[713,727,725,13],[708,726,728,13],[726,727,729,728,13],[713,729,727,13],[708,728,709,13],[728,729,711,709,13],[713,711,729,13],[730,731,732,733,1],[731,734,735,732,5],[734,736,737,735,2],[738,739,740,741,2],[741,740,742,743,0],[739,744,745,740,2],[740,745,746,742,0],[744,747,748,745,2],[745,748,749,746,0],[747,750,751,748,2],[748,751,752,749,0],[750,753,754,751,2],[751,754,755,752,0],[753,756,757,754,2],[754,757,758,755,0],[756,759,760,757,2],[757,760,761,758,0],[762,763,764,765,14],[766,767,763,762,14],[768,769,767,766,14],[770,771,769,768,14],[772,773,774,775,9],[775,774,776,9],[774,773,776,9],[773,772,776,9],[772,775,776,9],[777,778,779,780,9],[780,779,781,9],[779,778,781,9],[778,777,781,9],[777,780,781,9],[782,783,784,785,9],[785,784,786,9],[784,783,786,9],[783,782,786,9],[782,785,786,9],[787,788,789,790,9],[790,789,791,9],[789,788,791,9],[788,787,791,9],[787,790,791,9],[792,793,794,795,9],[795,794,796,9],[794,793,796,9],[793,792,796,9],[792,795,796,9],[797,798,799,800,9],[800,799,801,9],[799,798,801,9],[798,797,801,9],[797,800,801,9],[802,803,804,805,9],[805,804,806,9],[804,803,806,9],[803,802,806,9],[802,805,806,9],[807,808,809,4],[807,810,808,5],[811,812,813,4],[811,814,812,5],[815,816,817,4],[815,818,816,5],[819,820,821,4],[819,822,820,5],[823,824,825,4],[823,826,824,5],[827,828,829,4],[827,830,828,5],[831,832,833,4],[831,834,832,5],[835,836,837,4],[835,838,836,5],[839,840,841,4],[839,842,840,5],[843,844,845,4],[843,846,844,5],[847,848,849,4],[847,850,848,5],[851,852,853,4],[851,854,852,5],[855,856,857,4],[855,858,856,5],[859,860,861,4],[859,862,860,5],[863,864,865,4],[863,866,864,5],[867,868,869,4],[867,870,868,5],[871,872,873,4],[871,874,872,5],[875,876,877,4],[875,878,876,5],[879,880,881,4],[879,882,880,5],[883,884,885,4],[883,886,884,5],[887,888,889,4],[887,890,888,5],[891,892,893,4],[891,894,892,5],[895,896,897,4],[895,898,896,5],[899,900,901,4],[899,902,900,5],[903,904,905,4],[903,906,904,5],[907,908,909,4],[907,910,908,5],[911,912,913,4],[911,914,912,5],[915,916,917,4],[915,918,916,5],[919,920,921,4],[919,922,920,5],[923,924,925,4],[923,926,924,5],[927,928,929,4],[927,930,928,5],[931,932,933,4],[931,934,932,5],[935,936,937,4],[935,938,936,5],[939,940,941,4],[939,942,940,5],[943,944,945,4],[943,946,944,5],[947,948,949,4],[947,950,948,5],[951,952,953,4],[951,954,952,5],[955,956,957,4],[955,958,956,5],[959,960,961,4],[959,962,960,5],[963,964,965,4],[963,966,964,5],[967,968,969,4],[967,970,968,5],[971,972,973,4],[971,974,972,5],[975,976,977,4],[975,978,976,5],[979,980,981,4],[979,982,980,5],[983,984,985,4],[983,986,984,5],[987,988,989,4],[987,990,988,5],[991,992,993,4],[991,994,992,5],[995,996,997,4],[995,998,996,5],[999,1000,1001,4],[999,1002,1000,5],[1003,1004,1005,4],[1003,1006,1004,5],[1007,1008,1009,4],[1007,1010,1008,5],[1011,1012,1013,4],[1011,1014,1012,5],[1015,1016,1017,4],[1015,1018,1016,5],[1019,1020,1021,4],[1019,1022,1020,5],[1023,1024,1025,4],[1023,1026,1024,5],[1027,1028,1029,4],[1027,1030,1028,5],[1031,1032,1033,4],[1031,1034,1032,5],[1035,1036,1037,4],[1035,1038,1036,5],[1039,1040,1041,4],[1039,1042,1040,5],[1043,1044,1045,4],[1043,1046,1044,5],[1047,1048,1049,1050,4],[1050,1049,1051,4],[1049,1048,1051,4],[1048,1047,1051,4],[1047,1050,1051,4],[1052,1053,1054,1055,4],[1055,1054,1056,4],[1054,1053,1056,4],[1053,1052,1056,4],[1052,1055,1056,4],[1057,1058,1059,1060,4],[1060,1059,1061,4],[1059,1058,1061,4],[1058,1057,1061,4],[1057,1060,1061,4],[1062,1063,1064,1065,4],[1065,1064,1066,4],[1064,1063,1066,4],[1063,1062,1066,4],[1062,1065,1066,4],[1067,1068,1069,1070,4],[1070,1069,1071,4],[1069,1068,1071,4],[1068,1067,1071,4],[1067,1070,1071,4],[1072,1073,1074,1075,2],[1073,1076,1077,1074,5],[1076,1078,1079,1077,4],[1078,1080,1081,1079,1],[1082,1083,1073,1072,2],[1083,1084,1076,1073,5],[1084,1085,1078,1076,4],[1085,1086,1080,1078,1],[1087,1088,1083,1082,2],[1088,1089,1084,1083,5],[1089,1090,1085,1084,4],[1090,1091,1086,1085,1],[1092,1093,1088,1087,2],[1093,1094,1089,1088,5],[1094,1095,1090,1089,4],[1095,1096,1091,1090,1],[1097,1098,1093,1092,2],[1098,1099,1094,1093,5],[1099,1100,1095,1094,4],[1100,1101,1096,1095,1],[1102,1103,1098,1097,2],[1103,1104,1099,1098,5],[1104,1105,1100,1099,4],[1105,1106,1101,1100,1],[1107,1108,1103,1102,2],[1108,1109,1104,1103,5],[1109,1110,1105,1104,4],[1110,1111,1106,1105,1],[1112,1113,1108,1107,2],[1113,1114,1109,1108,5],[1114,1115,1110,1109,4],[1115,1116,1111,1110,1],[1117,1118,1119,10],[1117,1120,1118,10],[1117,1121,1120,10],[1117,1122,1121,10],[1117,1119,1122,10],[1123,1124,1125,11],[1124,1126,1127,1125,11],[1128,1127,1126,11],[1123,1125,1129,11],[1125,1127,1130,1129,11],[1128,1130,1127,11],[1123,1129,1131,11],[1129,1130,1132,1131,11],[1128,1132,1130,11],[1123,1131,1133,11],[1131,1132,1134,1133,11],[1128,1134,1132,11],[1123,1133,1135,11],[1133,1134,1136,1135,11],[1128,1136,1134,11],[1123,1135,1137,11],[1135,1136,1138,1137,11],[1128,1138,1136,11],[1123,1137,1139,11],[1137,1138,1140,1139,11],[1128,1140,1138,11],[1123,1139,1141,11],[1139,1140,1142,1141,11],[1128,1142,1140,11],[1123,1141,1143,11],[1141,1142,1144,1143,11],[1128,1144,1142,11],[1123,1143,1145,11],[1143,1144,1146,1145,11],[1128,1146,1144,11],[1123,1145,1147,11],[1145,1146,1148,1147,11],[1128,1148,1146,11],[1123,1147,1124,11],[1147,1148,1126,1124,11],[1128,1126,1148,11],[1149,1150,1151,12],[1150,1152,1153,1151,12],[1154,1153,1152,12],[1149,1151,1155,12],[1151,1153,1156,1155,12],[1154,1156,1153,12],[1149,1155,1157,12],[1155,1156,1158,1157,12],[1154,1158,1156,12],[1149,1157,1159,12],[1157,1158,1160,1159,12],[1154,1160,1158,12],[1149,1159,1161,12],[1159,1160,1162,1161,12],[1154,1162,1160,12],[1149,1161,1163,12],[1161,1162,1164,1163,12],[1154,1164,1162,12],[1149,1163,1165,12],[1163,1164,1166,1165,12],[1154,1166,1164,12],[1149,1165,1167,12],[1165,1166,1168,1167,12],[1154,1168,1166,12],[1149,1167,1169,12],[1167,1168,1170,1169,12],[1154,1170,1168,12],[1149,1169,1171,12],[1169,1170,1172,1171,12],[1154,1172,1170,12],[1149,1171,1173,12],[1171,1172,1174,1173,12],[1154,1174,1172,12],[1149,1173,1150,12],[1173,1174,1152,1150,12],[1154,1152,1174,12],[1175,1176,1177,13],[1176,1178,1179,1177,13],[1180,1179,1178,13],[1175,1177,1181,13],[1177,1179,1182,1181,13],[1180,1182,1179,13],[1175,1181,1183,13],[1181,1182,1184,1183,13],[1180,1184,1182,13],[1175,1183,1185,13],[1183,1184,1186,1185,13],[1180,1186,1184,13],[1175,1185,1187,13],[1185,1186,1188,1187,13],[1180,1188,1186,13],[1175,1187,1189,13],[1187,1188,1190,1189,13],[1180,1190,1188,13],[1175,1189,1191,13],[1189,1190,1192,1191,13],[1180,1192,1190,13],[1175,1191,1193,13],[1191,1192,1194,1193,13],[1180,1194,1192,13],[1175,1193,1195,13],[1193,1194,1196,1195,13],[1180,1196,1194,13],[1175,1195,1176,13],[1195,1196,1178,1176,13],[1180,1178,1196,13],[1197,1198,1199,1200,1],[1198,1201,1202,1199,5],[1201,1203,1204,1202,2],[1205,1206,1207,1208,2],[1209,1210,1206,1205,0],[1206,1211,1212,1207,2],[1210,1213,1211,1206,0],[1211,1214,1215,1212,2],[1213,1216,1214,1211,0],[1214,1217,1218,1215,2],[1216,1219,1217,1214,0],[1217,1220,1221,1218,2],[1219,1222,1220,1217,0],[1220,1223,1224,1221,2],[1222,1225,1223,1220,0],[1223,1226,1227,1224,2],[1225,1228,1226,1223,0],[1229,1230,1231,1232,14],[1232,1231,1233,1234,14],[1234,1233,1235,1236,14],[1236,1235,1237,1238,14],[1239,1240,1241,1242,9],[1242,1241,1243,9],[1241,1240,1243,9],[1240,1239,1243,9],[1239,1242,1243,9],[1244,1245,1246,1247,9],[1247,1246,1248,9],[1246,1245,1248,9],[1245,1244,1248,9],[1244,1247,1248,9],[1249,1250,1251,1252,9],[1252,1251,1253,9],[1251,1250,1253,9],[1250,1249,1253,9],[1249,1252,1253,9],[1254,1255,1256,1257,9],[1257,1256,1258,9],[1256,1255,1258,9],[1255,1254,1258,9],[1254,1257,1258,9],[1259,1260,1261,1262,9],[1262,1261,1263,9],[1261,1260,1263,9],[1260,1259,1263,9],[1259,1262,1263,9],[1264,1265,1266,1267,9],[1267,1266,1268,9],[1266,1265,1268,9],[1265,1264,1268,9],[1264,1267,1268,9],[1269,1270,1271,1272,9],[1272,1271,1273,9],[1271,1270,1273,9],[1270,1269,1273,9],[1269,1272,1273,9],[1274,1275,1276,1277,9],[1277,1276,1278,9],[1276,1275,1278,9],[1275,1274,1278,9],[1274,1277,1278,9],[1279,1280,1281,1282,9],[1282,1281,1283,9],[1281,1280,1283,9],[1280,1279,1283,9],[1279,1282,1283,9],[1284,1285,1286,1287,9],[1287,1286,1288,9],[1286,1285,1288,9],[1285,1284,1288,9],[1284,1287,1288,9],[1289,1290,1291,1292,9],[1292,1291,1293,9],[1291,1290,1293,9],[1290,1289,1293,9],[1289,1292,1293,9],[1294,1295,1296,1297,9],[1297,1296,1298,9],[1296,1295,1298,9],[1295,1294,1298,9],[1294,1297,1298,9],[1299,1300,1301,1302,9],[1302,1301,1303,9],[1301,1300,1303,9],[1300,1299,1303,9],[1299,1302,1303,9],[1304,1305,1306,1307,9],[1307,1306,1308,9],[1306,1305,1308,9],[1305,1304,1308,9],[1304,1307,1308,9],[1309,1310,1311,1312,9],[1312,1311,1313,9],[1311,1310,1313,9],[1310,1309,1313,9],[1309,1312,1313,9]]},jaw:{v:[0.726,0.1077,1.5162,0.726,0.065,1.479,0.726,0,1.466,0.726,-0.065,1.479,0.726,-0.1077,1.5162,0.726,-0.123,1.5769,0.726,-0.1077,1.6454,0.726,-0.065,1.6873,0.726,0,1.702,0.726,0.065,1.6873,0.726,0.1077,1.6454,0.726,0.123,1.5769,0.803,0.1936,1.5972,0.803,0.221,1.5261,0.803,0.1168,1.6407,0.803,0,1.656,0.803,-0.1168,1.6407,0.803,-0.1936,1.5972,0.803,-0.221,1.5261,0.803,-0.1936,1.4631,0.803,-0.1168,1.4245,0.803,0,1.411,0.803,0.1168,1.4245,0.803,0.1936,1.4631,0.9,0.2357,1.533,0.9,0.269,1.4689,0.9,0.1422,1.5722,0.9,0,1.586,0.9,-0.1422,1.5722,0.9,-0.2357,1.533,0.9,-0.269,1.4689,0.9,-0.2357,1.412,0.9,-0.1422,1.3772,0.9,0,1.365,0.9,0.1422,1.3772,0.9,0.2357,1.412,1.019,0.2488,1.5199,1.019,0.284,1.4512,1.019,0.1501,1.562,1.019,0,1.5768,1.019,-0.1501,1.562,1.019,-0.2488,1.5199,1.019,-0.284,1.4512,1.019,-0.2488,1.3903,1.019,-0.1501,1.3529,1.019,0,1.3398,1.019,0.1501,1.3529,1.019,0.2488,1.3903,1.116,0.233,1.5111,1.116,0.266,1.438,1.116,0.1406,1.5559,1.116,0,1.5716,1.116,-0.1406,1.5559,1.116,-0.233,1.5111,1.116,-0.266,1.438,1.116,-0.233,1.3732,1.116,-0.1406,1.3335,1.116,0,1.3196,1.116,0.1406,1.3335,1.116,0.233,1.3732,1.211,0.1954,1.501,1.211,0.223,1.4369,1.211,0.1179,1.5402,1.211,0,1.554,1.211,-0.1179,1.5402,1.211,-0.1954,1.501,1.211,-0.223,1.4369,1.211,-0.1954,1.38,1.211,-0.1179,1.3452,1.211,0,1.333,1.211,0.1179,1.3452,1.211,0.1954,1.38,1.2974,0.1647,1.5101,1.2974,0.188,1.4547,1.2974,0.0994,1.544,1.2974,0,1.5559,1.2974,-0.0994,1.544,1.2974,-0.1647,1.5101,1.2974,-0.188,1.4547,1.2974,-0.1647,1.4056,1.2974,-0.0994,1.3755,1.2974,0,1.3649,1.2974,0.0994,1.3755,1.2974,0.1647,1.4056,1.357,0.1349,1.5261,1.357,0.154,1.4777,1.357,0.0814,1.5558,1.357,0,1.5662,1.357,-0.0814,1.5558,1.357,-0.1349,1.5261,1.357,-0.154,1.4777,1.357,-0.1349,1.4347,1.357,-0.0814,1.4084,1.357,0,1.3992,1.357,0.0814,1.4084,1.357,0.1349,1.4347,1.4054,0.113,1.5475,1.4054,0.129,1.5052,1.4054,0.0682,1.5735,1.4054,0,1.5826,1.4054,-0.0682,1.5735,1.4054,-0.113,1.5475,1.4054,-0.129,1.5052,1.4054,-0.113,1.4676,1.4054,-0.0682,1.4446,1.4054,0,1.4366,1.4054,0.0682,1.4446,1.4054,0.113,1.4676,1.4368,0.0876,1.5586,1.4368,0.1,1.5267,1.4368,0.0529,1.5781,1.4368,0,1.585,1.4368,-0.0529,1.5781,1.4368,-0.0876,1.5586,1.4368,-0.1,1.5267,1.4368,-0.0876,1.4984,1.4368,-0.0529,1.4811,1.4368,0,1.475,1.4368,0.0529,1.4811,1.4368,0.0876,1.4984,1.4496,0.0534,1.5466,1.4496,0.061,1.5277,1.4496,0.0322,1.5581,1.4496,0,1.5622,1.4496,-0.0322,1.5581,1.4496,-0.0534,1.5466,1.4496,-0.061,1.5277,1.4496,-0.0534,1.511,1.4496,-0.0322,1.5008,1.4496,0,1.4972,1.4496,0.0322,1.5008,1.4496,0.0534,1.511,1.453,0.0202,1.5343,1.453,0.023,1.5276,1.453,0.0122,1.5384,1.453,0,1.5398,1.453,-0.0122,1.5384,1.453,-0.0202,1.5343,1.453,-0.023,1.5276,1.453,-0.0202,1.5217,1.453,-0.0122,1.5181,1.453,0,1.5168,1.453,0.0122,1.5181,1.453,0.0202,1.5217,1.174,0,1.5636,1.3067,0,1.572,1.2783,0.0579,1.5671,1.3067,0,1.543,1.2783,0.0579,1.5381,1.174,0,1.5056,1.1988,0.0887,1.5534,1.1988,0.0887,1.5244,1.1025,0.078,1.5368,1.1025,0.078,1.5078,1.0397,0.0308,1.5259,1.0397,0.0308,1.4969,1.0397,-0.0308,1.5259,1.0397,-0.0308,1.4969,1.1025,-0.078,1.5368,1.1025,-0.078,1.5078,1.1988,-0.0887,1.5534,1.1988,-0.0887,1.5244,1.2783,-0.0579,1.5671,1.2783,-0.0579,1.5381,0.9627,-0.2773,1.4481,0.9297,-0.2689,1.4317,0.9142,-0.2821,1.456,0.856,-0.2508,1.4711,1.0617,-0.2765,1.4341,1.0287,-0.2781,1.4166,1.0132,-0.2946,1.4423,0.955,-0.2792,1.4364,1.1607,-0.2462,1.4264,1.1277,-0.2572,1.4032,1.1122,-0.2781,1.4283,1.054,-0.2807,1.4217,1.2581,-0.2056,1.4369,1.2267,-0.215,1.4099,1.2112,-0.2343,1.4278,1.153,-0.2528,1.413,1.3422,-0.1631,1.464,1.3142,-0.1773,1.4354,1.301,-0.1974,1.448,1.2515,-0.212,1.4237,1.01,-0.2349,1.5092,1.069,-0.2283,1.5043,1.069,-0.2143,1.5322,1.01,-0.2209,1.5372,1.069,-0.1913,1.5422,1.01,-0.1979,1.5472,1.13,-0.216,1.4986,1.13,-0.202,1.5266,1.13,-0.179,1.5366,1.19,-0.1938,1.4912,1.19,-0.1798,1.5192,1.19,-0.1568,1.5292,1.2498,-0.1743,1.4924,1.2498,-0.1603,1.5204,1.2498,-0.1373,1.5304,1.2992,-0.1567,1.4968,1.2992,-0.1427,1.5248,1.2992,-0.1197,1.5348,1.3501,-0.1329,1.5095,1.3501,-0.1189,1.5375,1.3501,-0.0959,1.5475,1.3995,-0.1118,1.5291,1.3995,-0.0978,1.5571,1.3995,-0.0748,1.5671,1.4351,-0.0869,1.5404,1.4351,-0.0729,1.5684,1.4351,-0.0499,1.5784,1.0354,-0.1762,1.5318,1.0432,-0.1827,1.537,1.0346,-0.1893,1.5351,1.0268,-0.1827,1.5299,1.025,-0.1718,1.5704,1.0975,-0.1681,1.527,1.1059,-0.1752,1.5327,1.0965,-0.1824,1.5305,1.0881,-0.1752,1.5249,1.087,-0.1647,1.5653,1.1595,-0.1538,1.5198,1.167,-0.1603,1.5251,1.1585,-0.1668,1.5229,1.1509,-0.1603,1.5176,1.149,-0.1507,1.5542,1.2214,-0.1362,1.5135,1.2289,-0.1426,1.5185,1.2206,-0.149,1.5163,1.2131,-0.1426,1.5112,1.211,-0.1341,1.5482,1.2783,-0.1204,1.5175,1.2855,-0.1278,1.5229,1.2775,-0.1351,1.5204,1.2703,-0.1278,1.5151,1.2694,-0.1201,1.552,1.3308,-0.1024,1.5267,1.3384,-0.1099,1.5315,1.3304,-0.1174,1.5289,1.3228,-0.1099,1.5242,1.3221,-0.1033,1.5666,1.3835,-0.0852,1.5435,1.3896,-0.0913,1.5477,1.3831,-0.0974,1.5452,1.377,-0.0913,1.541,1.3748,-0.0858,1.5761,0.9142,0.2821,1.456,0.9297,0.2689,1.4317,0.9627,0.2773,1.4481,0.856,0.2508,1.4711,1.0132,0.2946,1.4423,1.0287,0.2781,1.4166,1.0617,0.2765,1.4341,0.955,0.2792,1.4364,1.1122,0.2781,1.4283,1.1277,0.2572,1.4032,1.1607,0.2462,1.4264,1.054,0.2807,1.4217,1.2112,0.2343,1.4278,1.2267,0.215,1.4099,1.2581,0.2056,1.4369,1.153,0.2528,1.413,1.301,0.1974,1.448,1.3142,0.1773,1.4354,1.3422,0.1631,1.464,1.2515,0.212,1.4237,1.01,0.2209,1.5372,1.069,0.2143,1.5322,1.069,0.2283,1.5043,1.01,0.2349,1.5092,1.01,0.1979,1.5472,1.069,0.1913,1.5422,1.13,0.202,1.5266,1.13,0.216,1.4986,1.13,0.179,1.5366,1.19,0.1798,1.5192,1.19,0.1938,1.4912,1.19,0.1568,1.5292,1.2498,0.1603,1.5204,1.2498,0.1743,1.4924,1.2498,0.1373,1.5304,1.2992,0.1427,1.5248,1.2992,0.1567,1.4968,1.2992,0.1197,1.5348,1.3501,0.1189,1.5375,1.3501,0.1329,1.5095,1.3501,0.0959,1.5475,1.3995,0.0978,1.5571,1.3995,0.1118,1.5291,1.3995,0.0748,1.5671,1.4351,0.0729,1.5684,1.4351,0.0869,1.5404,1.4351,0.0499,1.5784,1.0346,0.1881,1.535,1.0418,0.1827,1.5366,1.0354,0.1773,1.532,1.0282,0.1827,1.5304,1.025,0.1718,1.5669,1.0965,0.1825,1.5306,1.106,0.1752,1.5328,1.0975,0.1681,1.5269,1.088,0.1752,1.5247,1.087,0.1647,1.5633,1.1585,0.1677,1.5231,1.1682,0.1603,1.5255,1.1595,0.1529,1.5196,1.1498,0.1603,1.5172,1.149,0.1507,1.5556,1.2207,0.1504,1.5162,1.2306,0.1426,1.5187,1.2213,0.1348,1.5136,1.2114,0.1426,1.5111,1.211,0.1341,1.5592,1.2777,0.1338,1.52,1.2843,0.1278,1.5219,1.2781,0.1216,1.5179,1.2715,0.1278,1.516,1.2694,0.1201,1.5581,1.3304,0.1177,1.5289,1.3388,0.1099,1.5314,1.3308,0.1021,1.5268,1.3224,0.1099,1.5242,1.3221,0.1033,1.5707,1.3831,0.0974,1.5452,1.3896,0.0913,1.5475,1.3835,0.0852,1.5435,1.377,0.0913,1.5412,1.3748,0.0858,1.579,1.4208,-0.0474,1.5739,1.4265,-0.053,1.5768,1.4206,-0.0586,1.5745,1.4149,-0.053,1.5716,1.4122,-0.0503,1.6157,1.4207,-0.0234,1.574,1.4264,-0.029,1.5771,1.4206,-0.0346,1.5744,1.415,-0.029,1.5714,1.4122,-0.0276,1.6088,1.4207,-0.0004,1.5742,1.4265,-0.006,1.5769,1.4207,-0.0116,1.5742,1.4149,-0.006,1.5716,1.4122,-0.0057,1.6137,1.4207,0.0246,1.5743,1.4265,0.019,1.577,1.4207,0.0134,1.5741,1.4149,0.019,1.5715,1.4122,0.0181,1.6111,1.4206,0.0496,1.5745,1.4264,0.044,1.577,1.4208,0.0384,1.5739,1.4149,0.044,1.5714,1.4122,0.0418,1.6103],w:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],t:"hhhhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhmmmmhhhhhhhhhhhhhhhhhmmmmmmmmmmmmmmmmmmmmmmmmmmmhhhhhhhhhhhmhmhmhmhmhmhmhmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhmhmhmhmhmhmhmhmhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",f:[[0,1,2,2],[0,2,3,2],[0,3,4,2],[0,4,5,2],[0,5,6,2],[0,6,7,2],[0,7,8,2],[0,8,9,2],[0,9,10,2],[0,10,11,2],[11,10,12,13,1],[10,9,14,12,7],[9,8,15,14,7],[8,7,16,15,7],[7,6,17,16,7],[6,5,18,17,1],[5,4,19,18,2],[4,3,20,19,2],[3,2,21,20,2],[2,1,22,21,2],[1,0,23,22,2],[0,11,13,23,2],[13,12,24,25,1],[12,14,26,24,7],[14,15,27,26,7],[15,16,28,27,7],[16,17,29,28,7],[17,18,30,29,1],[18,19,31,30,2],[19,20,32,31,2],[20,21,33,32,2],[21,22,34,33,2],[22,23,35,34,2],[23,13,25,35,2],[25,24,36,37,1],[24,26,38,36,7],[26,27,39,38,7],[27,28,40,39,7],[28,29,41,40,7],[29,30,42,41,1],[30,31,43,42,2],[31,32,44,43,2],[32,33,45,44,2],[33,34,46,45,2],[34,35,47,46,2],[35,25,37,47,2],[37,36,48,49,1],[36,38,50,48,7],[38,39,51,50,7],[39,40,52,51,7],[40,41,53,52,7],[41,42,54,53,1],[42,43,55,54,2],[43,44,56,55,2],[44,45,57,56,2],[45,46,58,57,2],[46,47,59,58,2],[47,37,49,59,2],[49,48,60,61,1],[48,50,62,60,7],[50,51,63,62,7],[51,52,64,63,7],[52,53,65,64,7],[53,54,66,65,1],[54,55,67,66,2],[55,56,68,67,2],[56,57,69,68,2],[57,58,70,69,2],[58,59,71,70,2],[59,49,61,71,2],[61,60,72,73,1],[60,62,74,72,7],[62,63,75,74,7],[63,64,76,75,7],[64,65,77,76,7],[65,66,78,77,1],[66,67,79,78,2],[67,68,80,79,2],[68,69,81,80,2],[69,70,82,81,2],[70,71,83,82,2],[71,61,73,83,2],[73,72,84,85,1],[72,74,86,84,7],[74,75,87,86,7],[75,76,88,87,7],[76,77,89,88,7],[77,78,90,89,1],[78,79,91,90,2],[79,80,92,91,2],[80,81,93,92,2],[81,82,94,93,2],[82,83,95,94,2],[83,73,85,95,2],[85,84,96,97,1],[84,86,98,96,7],[86,87,99,98,7],[87,88,100,99,7],[88,89,101,100,7],[89,90,102,101,1],[90,91,103,102,2],[91,92,104,103,2],[92,93,105,104,2],[93,94,106,105,2],[94,95,107,106,2],[95,85,97,107,2],[97,96,108,109,1],[96,98,110,108,7],[98,99,111,110,7],[99,100,112,111,7],[100,101,113,112,7],[101,102,114,113,1],[102,103,115,114,2],[103,104,116,115,2],[104,105,117,116,2],[105,106,118,117,2],[106,107,119,118,2],[107,97,109,119,2],[109,108,120,121,1],[108,110,122,120,7],[110,111,123,122,7],[111,112,124,123,7],[112,113,125,124,7],[113,114,126,125,1],[114,115,127,126,2],[115,116,128,127,2],[116,117,129,128,2],[117,118,130,129,2],[118,119,131,130,2],[119,109,121,131,2],[121,120,132,133,1],[120,122,134,132,7],[122,123,135,134,7],[123,124,136,135,7],[124,125,137,136,7],[125,126,138,137,1],[126,127,139,138,2],[127,128,140,139,2],[128,129,141,140,2],[129,130,142,141,2],[130,131,143,142,2],[131,121,133,143,2],[133,132,134,1],[133,134,135,1],[133,135,136,1],[133,136,137,1],[133,137,138,1],[133,138,139,1],[133,139,140,1],[133,140,141,1],[133,141,142,1],[133,142,143,1],[144,145,146,8],[145,147,148,146,8],[149,148,147,8],[144,146,150,8],[146,148,151,150,8],[149,151,148,8],[144,150,152,8],[150,151,153,152,8],[149,153,151,8],[144,152,154,8],[152,153,155,154,8],[149,155,153,8],[144,154,156,8],[154,155,157,156,8],[149,157,155,8],[144,156,158,8],[156,157,159,158,8],[149,159,157,8],[144,158,160,8],[158,159,161,160,8],[149,161,159,8],[144,160,162,8],[160,161,163,162,8],[149,163,161,8],[144,162,145,8],[162,163,147,145,8],[149,147,163,8],[164,165,166,4],[165,167,166,5],[168,169,170,4],[169,171,170,5],[172,173,174,4],[173,175,174,5],[176,177,178,4],[177,179,178,5],[180,181,182,4],[181,183,182,5],[184,185,186,187,2],[187,186,188,189,0],[185,190,191,186,2],[186,191,192,188,0],[190,193,194,191,2],[191,194,195,192,0],[193,196,197,194,2],[194,197,198,195,0],[196,199,200,197,2],[197,200,201,198,0],[199,202,203,200,2],[200,203,204,201,0],[202,205,206,203,2],[203,206,207,204,0],[205,208,209,206,2],[206,209,210,207,0],[211,212,213,214,9],[214,213,215,9],[213,212,215,9],[212,211,215,9],[211,214,215,9],[216,217,218,219,9],[219,218,220,9],[218,217,220,9],[217,216,220,9],[216,219,220,9],[221,222,223,224,9],[224,223,225,9],[223,222,225,9],[222,221,225,9],[221,224,225,9],[226,227,228,229,9],[229,228,230,9],[228,227,230,9],[227,226,230,9],[226,229,230,9],[231,232,233,234,9],[234,233,235,9],[233,232,235,9],[232,231,235,9],[231,234,235,9],[236,237,238,239,9],[239,238,240,9],[238,237,240,9],[237,236,240,9],[236,239,240,9],[241,242,243,244,9],[244,243,245,9],[243,242,245,9],[242,241,245,9],[241,244,245,9],[246,247,248,4],[246,249,247,5],[250,251,252,4],[250,253,251,5],[254,255,256,4],[254,257,255,5],[258,259,260,4],[258,261,259,5],[262,263,264,4],[262,265,263,5],[266,267,268,269,2],[270,271,267,266,0],[267,272,273,268,2],[271,274,272,267,0],[272,275,276,273,2],[274,277,275,272,0],[275,278,279,276,2],[277,280,278,275,0],[278,281,282,279,2],[280,283,281,278,0],[281,284,285,282,2],[283,286,284,281,0],[284,287,288,285,2],[286,289,287,284,0],[287,290,291,288,2],[289,292,290,287,0],[293,294,295,296,9],[296,295,297,9],[295,294,297,9],[294,293,297,9],[293,296,297,9],[298,299,300,301,9],[301,300,302,9],[300,299,302,9],[299,298,302,9],[298,301,302,9],[303,304,305,306,9],[306,305,307,9],[305,304,307,9],[304,303,307,9],[303,306,307,9],[308,309,310,311,9],[311,310,312,9],[310,309,312,9],[309,308,312,9],[308,311,312,9],[313,314,315,316,9],[316,315,317,9],[315,314,317,9],[314,313,317,9],[313,316,317,9],[318,319,320,321,9],[321,320,322,9],[320,319,322,9],[319,318,322,9],[318,321,322,9],[323,324,325,326,9],[326,325,327,9],[325,324,327,9],[324,323,327,9],[323,326,327,9],[328,329,330,331,9],[331,330,332,9],[330,329,332,9],[329,328,332,9],[328,331,332,9],[333,334,335,336,9],[336,335,337,9],[335,334,337,9],[334,333,337,9],[333,336,337,9],[338,339,340,341,9],[341,340,342,9],[340,339,342,9],[339,338,342,9],[338,341,342,9],[343,344,345,346,9],[346,345,347,9],[345,344,347,9],[344,343,347,9],[343,346,347,9],[348,349,350,351,9],[351,350,352,9],[350,349,352,9],[349,348,352,9],[348,351,352,9]]},membrane:{v:[1.132,-0.154,1.5789,1.0804,-0.0986,1.5752,1.0904,-0.105,1.6198,1.142,-0.164,1.6235,1.0442,-0.0431,1.5715,1.0542,-0.0459,1.6161,1.031,0,1.5687,1.041,0,1.6132,1.0442,0.0431,1.5715,1.0542,0.0459,1.6161,1.0804,0.0986,1.5752,1.0904,0.105,1.6198,1.132,0.154,1.5789,1.142,0.164,1.6235,1.0664,-0.1126,1.678,1.118,-0.176,1.683,1.0302,-0.0493,1.6729,1.017,0,1.669,1.0302,0.0493,1.6729,1.0664,0.1126,1.678,1.118,0.176,1.683,1.0955,-0.1043,1.746,1.147,-0.163,1.751,1.0592,-0.0456,1.7409,1.046,0,1.737,1.0592,0.0456,1.7409,1.0955,0.1043,1.746,1.147,0.163,1.751,1.1155,-0.0941,1.777,1.167,-0.147,1.782,1.0792,-0.0412,1.7719,1.066,0,1.768,1.0792,0.0412,1.7719,1.1155,0.0941,1.777,1.167,0.147,1.782,0.784,-0.174,1.6474,0.847,-0.2032,1.6479,0.87,-0.1783,1.6724,0.802,-0.1461,1.652,0.79,-0.1751,1.6595,0.8461,-0.2001,1.6424,0.802,-0.164,1.6499,0.8581,-0.186,1.622,0.9005,-0.2195,1.6483,0.93,-0.1946,1.6906,0.8908,-0.2163,1.6293,0.9028,-0.2022,1.6006,0.9568,-0.2285,1.6536,0.9971,-0.2056,1.7083,0.9323,-0.2224,1.6265,0.9443,-0.2062,1.5928,1.0134,-0.2284,1.662,1.0602,-0.2036,1.7325,0.98,-0.2251,1.6239,0.992,-0.2108,1.5838,1.0738,-0.2139,1.6879,1.1253,-0.1838,1.7817,1.0339,-0.2182,1.625,1.0459,-0.2096,1.5738,0.802,0.1461,1.652,0.87,0.1783,1.6724,0.847,0.2032,1.6479,0.784,0.174,1.6474,0.8461,0.2001,1.6424,0.79,0.1751,1.6595,0.8581,0.186,1.622,0.802,0.164,1.6499,0.93,0.1946,1.6906,0.9005,0.2195,1.6483,0.8908,0.2163,1.6293,0.9028,0.2022,1.6006,0.9971,0.2056,1.7083,0.9568,0.2285,1.6536,0.9323,0.2224,1.6265,0.9443,0.2062,1.5928,1.0602,0.2036,1.7325,1.0134,0.2284,1.662,0.98,0.2251,1.6239,0.992,0.2108,1.5838,1.1253,0.1838,1.7817,1.0738,0.2139,1.6879,1.0339,0.2182,1.625,1.0459,0.2096,1.5738],w:[0.541,0.5679,0.2425,0.2156,0.5947,0.2693,0.6157,0.2903,0.5947,0.2693,0.5679,0.2425,0.541,0.2156,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.0406,0.0374,0,0.0076,0,0.0774,0.0228,0.2264,0.034,0,0.1728,0.3827,0,0,0.1934,0.4396,0,0,0.2121,0.5049,0,0,0.2047,0.5781,0.0076,0,0.0374,0.0406,0.0774,0,0.2264,0.0228,0,0.034,0.1728,0.3827,0,0,0.1934,0.4396,0,0,0.2121,0.5049,0,0,0.2047,0.5781],t:"mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm",f:[[0,1,2,3,6],[1,4,5,2,6],[4,6,7,5,6],[6,8,9,7,6],[8,10,11,9,6],[10,12,13,11,6],[3,2,14,15,0],[2,5,16,14,6],[5,7,17,16,6],[7,9,18,17,6],[9,11,19,18,6],[11,13,20,19,0],[15,14,21,22,0],[14,16,23,21,6],[16,17,24,23,6],[17,18,25,24,6],[18,19,26,25,6],[19,20,27,26,0],[22,21,28,29,6],[21,23,30,28,6],[23,24,31,30,6],[24,25,32,31,6],[25,26,33,32,6],[26,27,34,33,6],[35,36,37,38,6],[39,40,36,35,6],[41,42,40,39,6],[36,43,44,37,6],[40,45,43,36,6],[42,46,45,40,6],[43,47,48,44,0],[45,49,47,43,7],[46,50,49,45,0],[47,51,52,48,0],[49,53,51,47,7],[50,54,53,49,0],[51,55,56,52,0],[53,57,55,51,7],[54,58,57,53,0],[59,60,61,62,6],[62,61,63,64,6],[64,63,65,66,6],[60,67,68,61,6],[61,68,69,63,6],[63,69,70,65,6],[67,71,72,68,0],[68,72,73,69,7],[69,73,74,70,0],[71,75,76,72,0],[72,76,77,73,7],[73,77,78,74,0],[75,79,80,76,0],[76,80,81,77,7],[77,81,82,78,0]]}};
var GZ_BODY_PALETTE=["#424143","#2d2c2e","#464344","#39393a","#27272a","#504c49","#514d46","#5e574d","#686155"];
var GZ_BODY_MESH={v:[-0.03,0.3523,0.66,0.0627,0.3257,0.6799,0.1494,0.2732,0.6984,0.2086,0.1761,0.7111,0.2398,0.0608,0.7178,0.236,-0.06,0.717,0.211,-0.1779,0.7117,0.1437,-0.2646,0.6972,0.0618,-0.3224,0.6797,-0.03,-0.3518,0.66,-0.1224,-0.3247,0.6402,-0.2063,-0.2686,0.6222,-0.2646,-0.1731,0.6097,-0.2962,-0.06,0.6029,-0.2989,0.0606,0.6024,-0.2682,0.1758,0.609,-0.2079,0.2711,0.6219,-0.1229,0.3263,0.6401,-0.06,0.4914,0.8,0.0685,0.4572,0.8117,0.1886,0.3836,0.8226,0.2679,0.2451,0.8298,0.3154,0.0857,0.8341,0.3141,-0.0854,0.834,0.2659,-0.2437,0.8296,0.1817,-0.373,0.822,0.0721,-0.4699,0.812,-0.06,-0.4915,0.8,-0.1918,-0.4689,0.788,-0.3075,-0.3819,0.7775,-0.3828,-0.2413,0.7706,-0.4321,-0.0849,0.7662,-0.4261,0.0836,0.7667,-0.3854,0.2433,0.7704,-0.3049,0.3778,0.7777,-0.1911,0.4666,0.7881,-0.06,0.498,0.99,0.095,0.4839,0.9781,0.2229,0.3832,0.9682,0.3272,0.2541,0.9602,0.3918,0.0906,0.9552,0.379,-0.088,0.9562,0.3212,-0.2502,0.9607,0.226,-0.3874,0.968,0.0953,-0.4851,0.978,-0.06,-0.5092,0.99,-0.2167,-0.4893,1.0021,-0.3458,-0.3871,1.012,-0.4434,-0.2516,1.0195,-0.5012,-0.0884,1.0239,-0.4937,0.0869,1.0234,-0.4489,0.2552,1.0199,-0.3433,0.3838,1.0118,-0.2114,0.4729,1.0016,-0.03,0.4654,1.19,0.1238,0.4388,1.1624,0.259,0.3577,1.1381,0.3515,0.2288,1.1215,0.4153,0.0815,1.1101,0.4073,-0.0801,1.1115,0.3497,-0.2277,1.1219,0.255,-0.3528,1.1388,0.1226,-0.4355,1.1626,-0.03,-0.4663,1.19,-0.1798,-0.4274,1.2169,-0.3167,-0.3548,1.2414,-0.4191,-0.2333,1.2598,-0.4726,-0.0811,1.2694,-0.4665,0.0799,1.2683,-0.4096,0.2276,1.2581,-0.3209,0.36,1.2422,-0.1836,0.4383,1.2176,0.01,0.4268,1.38,0.1525,0.3913,1.3492,0.2775,0.3185,1.3222,0.3664,0.2056,1.3029,0.4226,0.0727,1.2908,0.4153,-0.0714,1.2924,0.3825,-0.2149,1.2995,0.2807,-0.3223,1.3215,0.1515,-0.3884,1.3494,0.01,-0.422,1.38,-0.1314,-0.3882,1.4106,-0.2613,-0.3231,1.4387,-0.3499,-0.2076,1.4578,-0.3981,-0.0719,1.4682,-0.4102,0.074,1.4708,-0.3541,0.21,1.4587,-0.2588,0.3201,1.4381,-0.1367,0.4027,1.4117,0.05,0.4503,1.56,0.1849,0.4168,1.5178,0.3063,0.3434,1.4799,0.3906,0.2211,1.4535,0.4384,0.077,1.4386,0.4416,-0.0776,1.4376,0.3909,-0.2213,1.4535,0.2972,-0.3313,1.4827,0.1863,-0.4209,1.5174,0.05,-0.4385,1.56,-0.0855,-0.4184,1.6023,-0.1998,-0.3348,1.6381,-0.2876,-0.2191,1.6655,-0.3425,-0.0778,1.6826,-0.3386,0.077,1.6814,-0.2958,0.2245,1.6681,-0.2018,0.3374,1.6387,-0.0825,0.4092,1.6014,0.11,0.4441,1.7,0.2157,0.4193,1.6335,0.3068,0.3387,1.5761,0.3711,0.2177,1.5356,0.4111,0.0767,1.5104,0.4068,-0.0756,1.5131,0.3721,-0.2185,1.535,0.3045,-0.3349,1.5775,0.2126,-0.4071,1.6354,0.11,-0.4438,1.7,0.0047,-0.4179,1.7663,-0.0843,-0.3344,1.8223,-0.1488,-0.2158,1.863,-0.1841,-0.0749,1.8852,-0.1865,0.0755,1.8867,-0.16,0.2251,1.87,-0.0889,0.3423,1.8252,0.0081,0.4045,1.7642,0.22,0.3643,1.83,0.3011,0.3423,1.759,0.3763,0.2861,1.6933,0.4326,0.1886,1.644,0.4546,0.0636,1.6247,0.452,-0.0628,1.627,0.4302,-0.1864,1.6461,0.3723,-0.2788,1.6968,0.3022,-0.3471,1.758,0.22,-0.3667,1.83,0.1371,-0.35,1.9025,0.0605,-0.2914,1.9706,0.0027,-0.1937,2.0234,-0.0301,-0.0686,2.0535,-0.0214,0.0661,2.0455,0.0103,0.1867,2.0164,0.0642,0.2846,1.9672,0.1359,0.3549,1.9036,0.3194,0.2768,1.9409,0.3832,0.2672,1.8707,0.4369,0.2144,1.8119,0.4773,0.1396,1.7677,0.4974,0.0481,1.7457,0.4987,-0.0485,1.7443,0.4788,-0.141,1.7661,0.438,-0.2162,1.8108,0.3834,-0.2677,1.8706,0.3194,-0.2824,1.9409,0.2511,-0.2742,2.017,0.1903,-0.2287,2.0856,0.1409,-0.1567,2.1414,0.1205,-0.0539,2.1645,0.1158,0.0553,2.1698,0.1419,0.1557,2.1402,0.1881,0.2328,2.088,0.2528,0.2673,2.0151,0.4401,0.2325,2.0534,0.4955,0.2145,1.9854,0.5412,0.1714,1.9297,0.569,0.1079,1.8959,0.5893,0.0386,1.8714,0.5884,-0.0383,1.8725,0.5738,-0.1123,1.8901,0.5406,-0.1703,1.9304,0.4936,-0.2071,1.9877,0.4401,-0.2291,2.0534,0.3847,-0.2241,2.1216,0.3321,-0.1966,2.1864,0.2957,-0.1307,2.2311,0.2785,-0.0452,2.2522,0.2763,0.0459,2.255,0.2992,0.1272,2.2268,0.3338,0.1931,2.1843,0.3838,0.2277,2.1227,0.527,0.2003,2.161,0.574,0.1838,2.1063,0.6179,0.15,2.0553,0.6462,0.094,2.0224,0.6625,0.0325,2.0036,0.6651,-0.0331,2.0005,0.6468,-0.0945,2.0218,0.6174,-0.1493,2.0558,0.5752,-0.1884,2.1049,0.527,-0.2001,2.161,0.4807,-0.1944,2.2149,0.4382,-0.1673,2.2642,0.412,-0.1072,2.2945,0.395,-0.0381,2.314,0.3935,0.0385,2.3157,0.4081,0.1111,2.2989,0.4389,0.1661,2.2634,0.48,0.1975,2.2157,0.5886,0.1791,2.2323,0.6306,0.1608,2.1958,0.6675,0.1281,2.1635,0.6972,0.0839,2.1375,0.7124,0.029,2.1242,0.7111,-0.0287,2.1253,0.6977,-0.0843,2.1371,0.6671,-0.1275,2.1639,0.6312,-0.1629,2.1953,0.5886,-0.177,2.2323,0.5474,-0.1659,2.2679,0.5113,-0.1378,2.2988,0.4867,-0.0891,2.3196,0.4736,-0.0309,2.3307,0.4729,0.0311,2.3313,0.4826,0.0929,2.3231,0.5118,0.137,2.2984,0.5471,0.1674,2.2683,0.6032,0.149,2.2896,0.64,0.1395,2.2737,0.6717,0.112,2.2598,0.6959,0.073,2.2491,0.7089,0.0253,2.2433,0.7101,-0.0256,2.2428,0.6971,-0.0739,2.2486,0.6723,-0.1129,2.2595,0.6396,-0.1382,2.2738,0.6032,-0.1491,2.2896,0.566,-0.1439,2.3056,0.5337,-0.1172,2.3193,0.5096,-0.0768,2.3294,0.4965,-0.0268,2.3349,0.496,0.0269,2.335,0.5111,0.0756,2.3288,0.5334,0.1179,2.3194,0.5668,0.1409,2.3053,-0.03,0,0.66,0.6032,0,2.2896,0.0685,0.4572,0.8117,0.1886,0.3836,0.8226,0.1394,0.4347,0.8431,0.095,0.4839,0.9781,0.2229,0.3832,0.9682,0.1566,0.437,0.9472,0.1886,0.3836,0.8226,0.2679,0.2451,0.8298,0.2511,0.3304,0.8492,0.2229,0.3832,0.9682,0.3272,0.2541,0.9602,0.2717,0.3224,0.9412,0.2679,0.2451,0.8298,0.3154,0.0857,0.8341,0.3165,0.1725,0.8529,0.3272,0.2541,0.9602,0.3918,0.0906,0.9552,0.354,0.1737,0.9368,0.3141,-0.0854,0.834,0.2659,-0.2437,0.8296,0.3168,-0.1727,0.8529,0.379,-0.088,0.9562,0.3212,-0.2502,0.9607,0.3458,-0.1708,0.9374,0.2659,-0.2437,0.8296,0.1817,-0.373,0.822,0.244,-0.3222,0.8489,0.3212,-0.2502,0.9607,0.226,-0.3874,0.968,0.2697,-0.3215,0.9413,0.1817,-0.373,0.822,0.0721,-0.4699,0.812,0.1382,-0.4358,0.843,0.226,-0.3874,0.968,0.0953,-0.4851,0.978,0.1577,-0.4395,0.947,0.095,0.4839,0.9781,0.2229,0.3832,0.9682,0.1732,0.4445,1.0015,0.1238,0.4388,1.1624,0.259,0.3577,1.1381,0.1889,0.4097,1.1204,0.2229,0.3832,0.9682,0.3272,0.2541,0.9602,0.2972,0.33,0.9896,0.259,0.3577,1.1381,0.3515,0.2288,1.1215,0.3048,0.3017,1.1016,0.3918,0.0906,0.9552,0.379,-0.088,0.9562,0.41,0.0012,0.979,0.4153,0.0815,1.1101,0.4073,-0.0801,1.1115,0.4132,0.0008,1.0841,0.379,-0.088,0.9562,0.3212,-0.2502,0.9607,0.3681,-0.1718,0.9831,0.4073,-0.0801,1.1115,0.3497,-0.2277,1.1219,0.3795,-0.1587,1.0896,0.3212,-0.2502,0.9607,0.226,-0.3874,0.968,0.2954,-0.3295,0.9898,0.3497,-0.2277,1.1219,0.255,-0.3528,1.1388,0.3022,-0.2992,1.1021,0.226,-0.3874,0.968,0.0953,-0.4851,0.978,0.1752,-0.448,1.0014,0.255,-0.3528,1.1388,0.1226,-0.4355,1.1626,0.1871,-0.4067,1.1207,0.1238,0.4388,1.1624,0.259,0.3577,1.1381,0.2064,0.4106,1.179,0.1525,0.3913,1.3492,0.2775,0.3185,1.3222,0.2141,0.3676,1.3042,0.3515,0.2288,1.1215,0.4153,0.0815,1.1101,0.4074,0.1606,1.1416,0.3664,0.2056,1.3029,0.4226,0.0727,1.2908,0.3985,0.144,1.2655,0.4153,0.0815,1.1101,0.4073,-0.0801,1.1115,0.4319,0.0008,1.1371,0.4226,0.0727,1.2908,0.4153,-0.0714,1.2924,0.4238,0.0007,1.2602,0.4073,-0.0801,1.1115,0.3497,-0.2277,1.1219,0.3983,-0.1582,1.1433,0.4153,-0.0714,1.2924,0.3825,-0.2149,1.2995,0.4012,-0.1471,1.2649,0.3497,-0.2277,1.1219,0.255,-0.3528,1.1388,0.3204,-0.2979,1.1578,0.3825,-0.2149,1.2995,0.2807,-0.3223,1.3215,0.3314,-0.2762,1.2795,0.2775,0.3185,1.3222,0.3664,0.2056,1.3029,0.3433,0.2806,1.3338,0.3063,0.3434,1.4799,0.3906,0.2211,1.4535,0.3486,0.283,1.4398,0.3664,0.2056,1.3029,0.4226,0.0727,1.2908,0.4113,0.146,1.3182,0.3906,0.2211,1.4535,0.4384,0.077,1.4386,0.4169,0.1496,1.4197,0.4226,0.0727,1.2908,0.4153,-0.0714,1.2924,0.4388,0.0005,1.3117,0.4384,0.077,1.4386,0.4416,-0.0776,1.4376,0.4425,-0.0001,1.4121,0.4153,-0.0714,1.2924,0.3825,-0.2149,1.2995,0.4153,-0.1494,1.3173,0.4416,-0.0776,1.4376,0.3909,-0.2213,1.4535,0.419,-0.1506,1.4191,0.2807,-0.3223,1.3215,0.1515,-0.3884,1.3494,0.2283,-0.3735,1.3608,0.2972,-0.3313,1.4827,0.1863,-0.4209,1.5174,0.2404,-0.3781,1.4719,0.1849,0.4168,1.5178,0.3063,0.3434,1.4799,0.2553,0.3954,1.5133,0.2157,0.4193,1.6335,0.3068,0.3387,1.5761,0.2612,0.3848,1.586,0.3063,0.3434,1.4799,0.3906,0.2211,1.4535,0.3594,0.2949,1.476,0.3068,0.3387,1.5761,0.3711,0.2177,1.5356,0.3447,0.2833,1.5391,0.3906,0.2211,1.4535,0.4384,0.077,1.4386,0.4217,0.1538,1.4539,0.3711,0.2177,1.5356,0.4111,0.0767,1.5104,0.4003,0.1499,1.5078,0.4384,0.077,1.4386,0.4416,-0.0776,1.4376,0.4475,-0.0002,1.4447,0.4111,0.0767,1.5104,0.4068,-0.0756,1.5131,0.4199,0.0004,1.4969,0.3909,-0.2213,1.4535,0.2972,-0.3313,1.4827,0.3553,-0.2893,1.4773,0.3721,-0.2185,1.535,0.3045,-0.3349,1.5775,0.3434,-0.281,1.5397,0.2972,-0.3313,1.4827,0.1863,-0.4209,1.5174,0.2535,-0.3949,1.5138,0.3045,-0.3349,1.5775,0.2126,-0.4071,1.6354,0.2583,-0.3775,1.5876,0.2157,0.4193,1.6335,0.3068,0.3387,1.5761,0.2799,0.3831,1.6207,0.3011,0.3423,1.759,0.3763,0.2861,1.6933,0.328,0.3307,1.7043,0.3068,0.3387,1.5761,0.3711,0.2177,1.5356,0.3591,0.2829,1.5678,0.3763,0.2861,1.6933,0.4326,0.1886,1.644,0.3971,0.2486,1.6472,0.3711,0.2177,1.5356,0.4111,0.0767,1.5104,0.416,0.1525,1.5296,0.4326,0.1886,1.644,0.4546,0.0636,1.6247,0.4395,0.1321,1.6124,0.4068,-0.0756,1.5131,0.3721,-0.2185,1.535,0.4144,-0.1522,1.5308,0.452,-0.0628,1.627,0.4302,-0.1864,1.6461,0.4371,-0.1309,1.6144,0.3721,-0.2185,1.535,0.3045,-0.3349,1.5775,0.3625,-0.2864,1.5653,0.4302,-0.1864,1.6461,0.3723,-0.2788,1.6968,0.3943,-0.2444,1.6496,0.3045,-0.3349,1.5775,0.2126,-0.4071,1.6354,0.2798,-0.3821,1.6206,0.3723,-0.2788,1.6968,0.3022,-0.3471,1.758,0.3263,-0.3283,1.7056,0.3011,0.3423,1.759,0.3763,0.2861,1.6933,0.3582,0.3223,1.7379,0.3832,0.2672,1.8707,0.4369,0.2144,1.8119,0.4003,0.2586,1.8201,0.3763,0.2861,1.6933,0.4326,0.1886,1.644,0.4234,0.2404,1.6789,0.4369,0.2144,1.8119,0.4773,0.1396,1.7677,0.4516,0.1913,1.7664,0.4546,0.0636,1.6247,0.452,-0.0628,1.627,0.4765,0.0003,1.6305,0.4974,0.0481,1.7457,0.4987,-0.0485,1.7443,0.4951,-0.0001,1.7208,0.452,-0.0628,1.627,0.4302,-0.1864,1.6461,0.462,-0.1269,1.6438,0.4987,-0.0485,1.7443,0.4788,-0.141,1.7661,0.4849,-0.1021,1.7314,0.4302,-0.1864,1.6461,0.3723,-0.2788,1.6968,0.4209,-0.2366,1.6811,0.4788,-0.141,1.7661,0.438,-0.2162,1.8108,0.4521,-0.1918,1.7657,0.3723,-0.2788,1.6968,0.3022,-0.3471,1.758,0.3556,-0.3174,1.7404,0.438,-0.2162,1.8108,0.3834,-0.2677,1.8706,0.4005,-0.2594,1.8198,0.3832,0.2672,1.8707,0.4369,0.2144,1.8119,0.4342,0.2479,1.8537,0.4955,0.2145,1.9854,0.5412,0.1714,1.9297,0.5034,0.2051,1.9344,0.4773,0.1396,1.7677,0.4974,0.0481,1.7457,0.5158,0.0979,1.7628,0.569,0.1079,1.8959,0.5893,0.0386,1.8714,0.5677,0.0788,1.8581,0.4974,0.0481,1.7457,0.4987,-0.0485,1.7443,0.522,-0.0001,1.756,0.5893,0.0386,1.8714,0.5884,-0.0383,1.8725,0.5778,0.0001,1.8461,0.4987,-0.0485,1.7443,0.4788,-0.141,1.7661,0.516,-0.0982,1.7626,0.5884,-0.0383,1.8725,0.5738,-0.1123,1.8901,0.5696,-0.0807,1.8558,0.4788,-0.141,1.7661,0.438,-0.2162,1.8108,0.4821,-0.1818,1.8004,0.5738,-0.1123,1.8901,0.5406,-0.1703,1.9304,0.544,-0.1515,1.8862,0.5412,0.1714,1.9297,0.569,0.1079,1.8959,0.579,0.1484,1.9205,0.6179,0.15,2.0553,0.6462,0.094,2.0224,0.6237,0.1282,2.0124,0.569,0.1079,1.8959,0.5893,0.0386,1.8714,0.602,0.0765,1.8929,0.6462,0.094,2.0224,0.6625,0.0325,2.0036,0.6471,0.0665,1.9849,0.5893,0.0386,1.8714,0.5884,-0.0383,1.8725,0.6126,0,1.8802,0.6625,0.0325,2.0036,0.6651,-0.0331,2.0005,0.6569,-0.0003,1.9736,0.5884,-0.0383,1.8725,0.5738,-0.1123,1.8901,0.6028,-0.0777,1.8919,0.6651,-0.0331,2.0005,0.6468,-0.0945,2.0218,0.6488,-0.0673,1.983,0.5406,-0.1703,1.9304,0.4936,-0.2071,1.9877,0.5361,-0.196,1.9722,0.6174,-0.1493,2.0558,0.5752,-0.1884,2.1049,0.5861,-0.1771,2.0564,0.574,0.1838,2.1063,0.6179,0.15,2.0553,0.6127,0.1805,2.0891,0.6306,0.1608,2.1958,0.6675,0.1281,2.1635,0.6427,0.1542,2.1606,0.6179,0.15,2.0553,0.6462,0.094,2.0224,0.655,0.1343,2.0424,0.6675,0.1281,2.1635,0.6972,0.0839,2.1375,0.678,0.1129,2.1277,0.6462,0.094,2.0224,0.6625,0.0325,2.0036,0.6739,0.0669,2.0211,0.6972,0.0839,2.1375,0.7124,0.029,2.1242,0.7014,0.0597,2.106,0.6625,0.0325,2.0036,0.6651,-0.0331,2.0005,0.6854,-0.0003,2.0085,0.7124,0.029,2.1242,0.7111,-0.0287,2.1253,0.7092,0.0001,2.0987,0.6468,-0.0945,2.0218,0.6174,-0.1493,2.0558,0.6521,-0.131,2.0454,0.6977,-0.0843,2.1371,0.6671,-0.1275,2.1639,0.678,-0.1128,2.1277,0.6174,-0.1493,2.0558,0.5752,-0.1884,2.1049,0.6106,-0.1768,2.0913,0.6671,-0.1275,2.1639,0.6312,-0.1629,2.1953,0.6428,-0.1552,2.1605,0.6306,0.1608,2.1958,0.6675,0.1281,2.1635,0.6573,0.1583,2.1895,0.64,0.1395,2.2737,0.6717,0.112,2.2598,0.6571,0.1355,2.2508,0.6675,0.1281,2.1635,0.6972,0.0839,2.1375,0.6915,0.1135,2.1619,0.6717,0.112,2.2598,0.6959,0.073,2.2491,0.6876,0.0998,2.2346,0.6972,0.0839,2.1375,0.7124,0.029,2.1242,0.7225,0.0635,2.1379,0.6959,0.073,2.2491,0.7089,0.0253,2.2433,0.7079,0.0531,2.2237,0.7111,-0.0287,2.1253,0.6977,-0.0843,2.1371,0.7221,-0.0635,2.1382,0.7101,-0.0256,2.2428,0.6971,-0.0739,2.2486,0.7088,-0.0536,2.2233,0.6977,-0.0843,2.1371,0.6671,-0.1275,2.1639,0.6944,-0.1164,2.16,0.6971,-0.0739,2.2486,0.6723,-0.1129,2.2595,0.6883,-0.1005,2.2343,0.6671,-0.1275,2.1639,0.6312,-0.1629,2.1953,0.6599,-0.1645,2.1877,0.6723,-0.1129,2.2595,0.6396,-0.1382,2.2738,0.6573,-0.1355,2.2507,-0.1169,-0.1353,1.0538,-0.2216,-0.1526,1.0115,-0.3154,-0.2034,0.9943,-0.3724,-0.2795,1.0102,-0.4013,-0.3623,1.044,-0.3668,-0.4349,1.1036,-0.3012,-0.4892,1.1681,-0.2033,-0.5057,1.2267,-0.0986,-0.4868,1.268,-0.0029,-0.4379,1.2873,0.052,-0.3605,1.2696,0.075,-0.2788,1.2335,0.0507,-0.2029,1.177,-0.0201,-0.1524,1.1122,-0.0572,-0.1128,0.9487,-0.1879,-0.1447,0.8814,-0.3002,-0.2204,0.8405,-0.3777,-0.3284,0.8318,-0.3913,-0.4505,0.8664,-0.3595,-0.5643,0.9253,-0.2671,-0.6405,1.0074,-0.1421,-0.6627,1.0902,-0.0126,-0.6339,1.1578,0.1044,-0.5632,1.2033,0.1747,-0.4509,1.2062,0.1991,-0.3279,1.1777,0.1508,-0.2215,1.1115,0.0666,-0.1402,1.0325,0.0355,-0.1212,0.8139,-0.0984,-0.1504,0.7377,-0.2091,-0.2348,0.6817,-0.2746,-0.357,0.657,-0.2715,-0.4907,0.6743,-0.2264,-0.6136,0.7154,-0.1238,-0.6946,0.7859,0.005,-0.7196,0.8653,0.136,-0.694,0.9402,0.2445,-0.6114,0.9951,0.3161,-0.4933,1.024,0.3106,-0.3595,1.0052,0.2595,-0.2416,0.9611,0.1674,-0.1485,0.8955,0.1191,-0.1655,0.6519,0.0007,-0.1915,0.5975,-0.0963,-0.2641,0.5526,-0.1382,-0.3752,0.5325,-0.1498,-0.4935,0.5261,-0.0948,-0.6016,0.5503,0.0019,-0.6754,0.5939,0.1209,-0.7009,0.6481,0.2364,-0.6686,0.7012,0.3365,-0.602,0.7475,0.3872,-0.4928,0.7717,0.3809,-0.3745,0.7698,0.3316,-0.2669,0.7482,0.2391,-0.1887,0.7065,0.1801,-0.2108,0.4977,0.0745,-0.2292,0.4981,-0.0111,-0.2879,0.4968,-0.0542,-0.375,0.4941,-0.0532,-0.4688,0.4906,-0.0068,-0.553,0.4871,0.0759,-0.612,0.4841,0.1799,-0.6323,0.4823,0.2833,-0.6108,0.482,0.366,-0.5525,0.4834,0.421,-0.4704,0.4858,0.4127,-0.3753,0.4894,0.3701,-0.2887,0.493,0.2826,-0.2347,0.4958,0.1183,-0.2479,0.3517,0.0513,-0.2681,0.4011,-0.0016,-0.3164,0.4396,-0.0301,-0.3847,0.4596,-0.0348,-0.4603,0.462,-0.002,-0.5265,0.4366,0.049,-0.5759,0.398,0.1157,-0.5932,0.3483,0.1819,-0.574,0.2995,0.2361,-0.528,0.2601,0.2686,-0.4604,0.237,0.27,-0.3834,0.2372,0.2405,-0.3135,0.2601,0.1859,-0.266,0.3013,-0.0091,-0.2591,0.237,-0.073,-0.2743,0.2669,-0.1259,-0.3177,0.2902,-0.1537,-0.3827,0.3005,-0.1563,-0.4537,0.2984,-0.13,-0.5187,0.2828,-0.0787,-0.5627,0.2562,-0.0148,-0.5726,0.2251,0.0476,-0.5582,0.196,0.1015,-0.518,0.172,0.129,-0.4531,0.1618,0.1317,-0.3825,0.1638,0.1047,-0.3184,0.1797,0.0521,-0.279,0.2068,0.0025,-0.2231,0.125,-0.0636,-0.2386,0.1151,-0.1165,-0.2914,0.1047,-0.144,-0.3687,0.0963,-0.1449,-0.4537,0.0911,-0.1094,-0.5254,0.0916,-0.0596,-0.5801,0.0952,0.0055,-0.6027,0.1027,0.0697,-0.5787,0.113,0.1214,-0.5275,0.1231,0.1489,-0.4524,0.1313,0.1525,-0.3684,0.1368,0.1218,-0.2922,0.1372,0.068,-0.2408,0.1329,-0.16,-0.32,1.14,0.004,-0.411,0.114,-0.3913,-0.4505,0.8664,-0.3595,-0.5643,0.9253,-0.3736,-0.5235,0.8528,-0.2715,-0.4907,0.6743,-0.2264,-0.6136,0.7154,-0.2772,-0.5479,0.7248,-0.3595,-0.5643,0.9253,-0.2671,-0.6405,1.0074,-0.3039,-0.6258,0.9256,-0.2264,-0.6136,0.7154,-0.1238,-0.6946,0.7859,-0.2038,-0.6516,0.7846,-0.2671,-0.6405,1.0074,-0.1421,-0.6627,1.0902,-0.1869,-0.6802,1.0121,-0.1238,-0.6946,0.7859,0.005,-0.7196,0.8653,-0.0863,-0.706,0.863,-0.0126,-0.6339,1.1578,0.1044,-0.5632,1.2033,0.0809,-0.6228,1.1551,0.136,-0.694,0.9402,0.2445,-0.6114,0.9951,0.1706,-0.6498,1.0072,0.1044,-0.5632,1.2033,0.1747,-0.4509,1.2062,0.186,-0.5258,1.1885,0.2445,-0.6114,0.9951,0.3161,-0.4933,1.024,0.2633,-0.548,1.0467,0.1747,-0.4509,1.2062,0.1991,-0.3279,1.1777,0.2257,-0.3956,1.173,0.3161,-0.4933,1.024,0.3106,-0.3595,1.0052,0.2996,-0.4202,1.0485,0.1508,-0.2215,1.1115,0.0666,-0.1402,1.0325,0.1413,-0.1667,1.0534,0.2595,-0.2416,0.9611,0.1674,-0.1485,0.8955,0.2017,-0.1865,0.9542,-0.2715,-0.4907,0.6743,-0.2264,-0.6136,0.7154,-0.2545,-0.564,0.6553,-0.1498,-0.4935,0.5261,-0.0948,-0.6016,0.5503,-0.1505,-0.5516,0.5608,-0.2264,-0.6136,0.7154,-0.1238,-0.6946,0.7859,-0.1721,-0.6736,0.7124,-0.0948,-0.6016,0.5503,0.0019,-0.6754,0.5939,-0.0732,-0.6474,0.5995,0.005,-0.7196,0.8653,0.136,-0.694,0.9402,0.0934,-0.727,0.8686,0.1209,-0.7009,0.6481,0.2364,-0.6686,0.7012,0.1623,-0.6968,0.714,0.136,-0.694,0.9402,0.2445,-0.6114,0.9951,0.2179,-0.6646,0.9341,0.2364,-0.6686,0.7012,0.3365,-0.602,0.7475,0.2754,-0.6446,0.7679,0.2445,-0.6114,0.9951,0.3161,-0.4933,1.024,0.3171,-0.5627,0.9808,0.3365,-0.602,0.7475,0.3872,-0.4928,0.7717,0.3552,-0.5516,0.8051,0.3106,-0.3595,1.0052,0.2595,-0.2416,0.9611,0.3177,-0.2941,0.9562,0.3809,-0.3745,0.7698,0.3316,-0.2669,0.7482,0.3515,-0.314,0.7999,0.2595,-0.2416,0.9611,0.1674,-0.1485,0.8955,0.2363,-0.1874,0.8998,0.3316,-0.2669,0.7482,0.2391,-0.1887,0.7065,0.2786,-0.216,0.7633,-0.1498,-0.4935,0.5261,-0.0948,-0.6016,0.5503,-0.1294,-0.5515,0.5244,-0.0532,-0.4688,0.4906,-0.0068,-0.553,0.4871,-0.053,-0.5204,0.4952,0.0019,-0.6754,0.5939,0.1209,-0.7009,0.6481,0.0655,-0.7056,0.5958,0.0759,-0.612,0.4841,0.1799,-0.6323,0.4823,0.1148,-0.6415,0.5055,0.1209,-0.7009,0.6481,0.2364,-0.6686,0.7012,0.1932,-0.6978,0.6434,0.1799,-0.6323,0.4823,0.2833,-0.6108,0.482,0.2248,-0.6404,0.5146,0.2364,-0.6686,0.7012,0.3365,-0.602,0.7475,0.3089,-0.6451,0.6875,0.2833,-0.6108,0.482,0.366,-0.5525,0.4834,0.3238,-0.597,0.5242,0.3872,-0.4928,0.7717,0.3809,-0.3745,0.7698,0.4206,-0.432,0.7309,0.421,-0.4704,0.4858,0.4127,-0.3753,0.4894,0.4197,-0.4247,0.5368,0.3809,-0.3745,0.7698,0.3316,-0.2669,0.7482,0.3818,-0.3137,0.7192,0.4127,-0.3753,0.4894,0.3701,-0.2887,0.493,0.3932,-0.3267,0.5377,0.3316,-0.2669,0.7482,0.2391,-0.1887,0.7065,0.3079,-0.2151,0.6926,0.3701,-0.2887,0.493,0.2826,-0.2347,0.4958,0.325,-0.2496,0.5347,-0.0068,-0.553,0.4871,0.0759,-0.612,0.4841,0.0122,-0.6022,0.4796,-0.002,-0.5265,0.4366,0.049,-0.5759,0.398,0.0199,-0.563,0.4301,0.0759,-0.612,0.4841,0.1799,-0.6323,0.4823,0.1131,-0.6462,0.4662,0.049,-0.5759,0.398,0.1157,-0.5932,0.3483,0.088,-0.5992,0.3919,0.1799,-0.6323,0.4823,0.2833,-0.6108,0.482,0.2247,-0.6453,0.453,0.1157,-0.5932,0.3483,0.1819,-0.574,0.2995,0.1645,-0.5982,0.3495,0.366,-0.5525,0.4834,0.421,-0.4704,0.4858,0.3927,-0.5191,0.4383,0.2361,-0.528,0.2601,0.2686,-0.4604,0.237,0.2833,-0.5005,0.2856,0.421,-0.4704,0.4858,0.4127,-0.3753,0.4894,0.4152,-0.4227,0.439,0.2686,-0.4604,0.237,0.27,-0.3834,0.2372,0.3021,-0.4221,0.2764,0.4127,-0.3753,0.4894,0.3701,-0.2887,0.493,0.395,-0.3224,0.4432,0.27,-0.3834,0.2372,0.2405,-0.3135,0.2601,0.2854,-0.3422,0.2869,-0.0348,-0.4603,0.462,-0.002,-0.5265,0.4366,-0.059,-0.5026,0.4346,-0.1563,-0.4537,0.2984,-0.13,-0.5187,0.2828,-0.1291,-0.4909,0.3211,-0.002,-0.5265,0.4366,0.049,-0.5759,0.398,-0.0108,-0.5671,0.4001,-0.13,-0.5187,0.2828,-0.0787,-0.5627,0.2562,-0.0879,-0.549,0.2969,0.049,-0.5759,0.398,0.1157,-0.5932,0.3483,0.0554,-0.6063,0.3537,-0.0787,-0.5627,0.2562,-0.0148,-0.5726,0.2251,-0.0271,-0.5788,0.2636,0.1819,-0.574,0.2995,0.2361,-0.528,0.2601,0.1985,-0.5655,0.256,0.0476,-0.5582,0.196,0.1015,-0.518,0.172,0.1016,-0.5467,0.1969,0.2361,-0.528,0.2601,0.2686,-0.4604,0.237,0.246,-0.5015,0.2246,0.1015,-0.518,0.172,0.129,-0.4531,0.1618,0.1447,-0.4905,0.1764,0.2686,-0.4604,0.237,0.27,-0.3834,0.2372,0.2624,-0.4212,0.2147,0.129,-0.4531,0.1618,0.1317,-0.3825,0.1638,0.1608,-0.4185,0.1707,0.2405,-0.3135,0.2601,0.1859,-0.266,0.3013,0.2073,-0.2689,0.2566,0.1047,-0.3184,0.1797,0.0521,-0.279,0.2068,0.1057,-0.2907,0.2051,-0.1627,-0.3091,0.0994,-0.1668,-0.325,0.0572,-0.1746,-0.3773,0.0336,-0.1825,-0.4398,0.0317,-0.1875,-0.4909,0.0583,-0.1875,-0.5083,0.1007,-0.183,-0.4896,0.1421,-0.1754,-0.4387,0.1663,-0.1675,-0.3763,0.1681,-0.1626,-0.3262,0.1411,-0.0681,-0.2284,0.0947,-0.0712,-0.2594,0.0427,-0.0777,-0.3585,0.0103,-0.0847,-0.4807,0.0116,-0.0892,-0.5757,0.0447,-0.0899,-0.6117,0.0953,-0.0867,-0.5783,0.1466,-0.0802,-0.4809,0.1788,-0.0733,-0.3594,0.1783,-0.0685,-0.2608,0.1464,0.0926,-0.2081,0.0928,0.0895,-0.2562,0.0418,0.086,-0.3581,0.0087,0.0832,-0.4886,0.0079,0.0821,-0.5971,0.0398,0.0836,-0.6298,0.0932,0.0864,-0.5963,0.1462,0.0899,-0.4867,0.1757,0.0929,-0.3565,0.1792,0.0937,-0.2544,0.1445,0.2478,-0.2381,0.0819,0.2442,-0.2747,0.0374,0.2418,-0.3698,0.0112,0.2413,-0.4844,0.0109,0.243,-0.5764,0.0384,0.2462,-0.6153,0.0821,0.2498,-0.5785,0.1263,0.2523,-0.4852,0.154,0.2526,-0.3709,0.1515,0.2511,-0.2746,0.1265,0.3148,-0.2689,0.0756,0.3125,-0.301,0.0373,0.3132,-0.3766,0.0129,0.3169,-0.4723,0.0113,0.3223,-0.5466,0.0365,0.3271,-0.5771,0.0744,0.3295,-0.5463,0.1125,0.3289,-0.4721,0.1381,0.325,-0.3771,0.1368,0.3197,-0.3008,0.1137,-0.175,-0.408,0.1,0.321,-0.424,0.075,0.244,-0.2093,0.07,0.2421,-0.2389,0.0171,0.2421,-0.3009,0.0174,0.244,-0.3312,0.07,0.2459,-0.3004,0.1218,0.2459,-0.2396,0.1217,0.355,-0.2188,0.066,0.3522,-0.2436,0.0195,0.3523,-0.2954,0.0212,0.355,-0.3209,0.066,0.3578,-0.2957,0.1112,0.3578,-0.2438,0.1122,0.441,-0.2374,0.058,0.4377,-0.2534,0.0224,0.4377,-0.2867,0.0223,0.441,-0.3035,0.058,0.4443,-0.2868,0.0939,0.4443,-0.2532,0.0939,0.244,-0.27,0.07,0.441,-0.27,0.058,0.425,-0.2409,0.062,0.4234,-0.27,0.0311,0.425,-0.2994,0.062,0.4266,-0.27,0.0931,0.502,-0.2474,0.058,0.4946,-0.27,0.0327,0.502,-0.2925,0.058,0.5093,-0.27,0.083,0.528,-0.2659,0.032,0.5238,-0.27,0.0278,0.528,-0.274,0.032,0.5322,-0.27,0.0362,0.425,-0.27,0.062,0.528,-0.27,0.032,0.2484,-0.3124,0.0698,0.2443,-0.3436,0.0181,0.2399,-0.4049,0.0174,0.2397,-0.4345,0.0702,0.2437,-0.4038,0.121,0.248,-0.3439,0.1213,0.3579,-0.3294,0.0658,0.3539,-0.3559,0.0199,0.351,-0.4076,0.0209,0.3521,-0.4346,0.0662,0.3561,-0.4077,0.1115,0.359,-0.3563,0.1112,0.4602,-0.3535,0.0579,0.4569,-0.3691,0.0217,0.4557,-0.4024,0.0228,0.4577,-0.4195,0.0581,0.4611,-0.4027,0.0939,0.4624,-0.3692,0.0941,0.244,-0.374,0.07,0.459,-0.386,0.058,0.4447,-0.3576,0.0619,0.4411,-0.386,0.0305,0.4412,-0.415,0.0621,0.4449,-0.386,0.0928,0.5104,-0.367,0.0576,0.501,-0.39,0.0334,0.5076,-0.4132,0.0585,0.5171,-0.39,0.0828,0.5352,-0.388,0.0319,0.5308,-0.392,0.0278,0.5348,-0.396,0.0322,0.5393,-0.392,0.0363,0.443,-0.386,0.062,0.535,-0.392,0.032,0.2526,-0.4184,0.0697,0.2465,-0.4476,0.0175,0.2377,-0.5085,0.0177,0.2352,-0.539,0.0703,0.2415,-0.5079,0.1216,0.2503,-0.4474,0.1225,0.3608,-0.442,0.0657,0.3553,-0.4683,0.0203,0.3496,-0.5198,0.0205,0.3494,-0.5445,0.0663,0.3547,-0.5204,0.113,0.3603,-0.4688,0.1106,0.4615,-0.4696,0.0578,0.4575,-0.4855,0.0224,0.4551,-0.5181,0.0234,0.4565,-0.5343,0.0582,0.4605,-0.5185,0.0936,0.463,-0.4853,0.0938,0.244,-0.478,0.07,0.459,-0.502,0.058,0.4472,-0.4726,0.0617,0.4407,-0.502,0.0308,0.4389,-0.5304,0.0623,0.4453,-0.502,0.0934,0.5009,-0.4877,0.0569,0.489,-0.51,0.0338,0.495,-0.5327,0.0591,0.507,-0.51,0.0824,0.5243,-0.5101,0.0317,0.5197,-0.514,0.0277,0.5237,-0.5179,0.0323,0.5282,-0.514,0.0362,0.443,-0.502,0.062,0.524,-0.514,0.032,0.2566,-0.5235,0.0695,0.2486,-0.552,0.0175,0.2355,-0.6125,0.0172,0.2309,-0.6427,0.0705,0.2395,-0.6112,0.1212,0.2524,-0.5518,0.1224,0.3643,-0.5551,0.0654,0.3568,-0.5807,0.0204,0.3474,-0.6321,0.0196,0.3455,-0.658,0.0666,0.3531,-0.6321,0.1131,0.3624,-0.5807,0.111,0.4454,-0.5859,0.0576,0.44,-0.6019,0.023,0.4355,-0.6343,0.0229,0.4365,-0.6508,0.0584,0.442,-0.6342,0.0933,0.4467,-0.6013,0.0938,0.244,-0.582,0.07,0.441,-0.618,0.058,0.4327,-0.5894,0.0613,0.4222,-0.618,0.0307,0.4175,-0.6457,0.0627,0.4278,-0.618,0.0931,0.4738,-0.6077,0.0559,0.4586,-0.63,0.0336,0.464,-0.6529,0.0601,0.479,-0.63,0.0814,0.4955,-0.632,0.0315,0.4907,-0.636,0.0277,0.4945,-0.6399,0.0324,0.4993,-0.636,0.0363,0.425,-0.618,0.062,0.495,-0.636,0.032,0.1723,-0.1502,1.6412,0.1021,-0.1751,1.5487,0.0065,-0.243,1.5119,-0.0739,-0.3278,1.5533,-0.1172,-0.3992,1.6435,-0.0955,-0.4251,1.7602,-0.0208,-0.3945,1.848,0.0724,-0.3275,1.8818,0.1542,-0.2442,1.847,0.192,-0.1765,1.7546,0.2415,-0.2619,1.601,0.1685,-0.2856,1.5125,0.0781,-0.3494,1.4752,0.0099,-0.4314,1.5175,-0.0125,-0.4956,1.6093,0.0186,-0.52,1.719,0.0919,-0.4952,1.8058,0.1816,-0.4323,1.8437,0.2503,-0.3506,1.8028,0.2746,-0.2849,1.7114,0.2564,-0.3354,1.5549,0.1746,-0.3632,1.5049,0.107,-0.4317,1.4946,0.0791,-0.5161,1.5284,0.0988,-0.5865,1.5927,0.1628,-0.6151,1.6661,0.246,-0.5865,1.7167,0.3142,-0.5168,1.7268,0.3425,-0.4313,1.6926,0.3217,-0.361,1.6274,0.2981,-0.405,1.4473,0.225,-0.4246,1.4255,0.1764,-0.4835,1.4212,0.1756,-0.5551,1.4369,0.2142,-0.612,1.4634,0.282,-0.633,1.4923,0.3539,-0.6138,1.5138,0.4002,-0.5554,1.5173,0.4077,-0.4839,1.5041,0.3685,-0.4246,1.4768,0.3038,-0.444,1.3484,0.2522,-0.459,1.3213,0.22,-0.5041,1.3052,0.2202,-0.5596,1.3066,0.2502,-0.6059,1.3236,0.3021,-0.6235,1.3516,0.3531,-0.604,1.3783,0.3876,-0.5604,1.3956,0.3882,-0.5036,1.3947,0.354,-0.4607,1.3755,0.3956,-0.4355,1.2587,0.3638,-0.4543,1.2124,0.3483,-0.498,1.1807,0.3547,-0.5522,1.1749,0.3817,-0.596,1.1984,0.418,-0.6118,1.2415,0.4501,-0.5957,1.2875,0.4664,-0.5523,1.3201,0.4596,-0.4977,1.3255,0.4323,-0.4543,1.3014,0.492,-0.4194,1.202,0.4741,-0.4326,1.1657,0.4705,-0.4681,1.1388,0.4824,-0.5118,1.1316,0.5049,-0.5483,1.1456,0.5302,-0.5614,1.1779,0.5469,-0.5459,1.2137,0.5514,-0.5118,1.2411,0.5393,-0.4685,1.2477,0.5169,-0.4333,1.2332,0.5538,-0.4004,1.1591,0.5408,-0.4125,1.1337,0.5403,-0.4441,1.1136,0.5517,-0.4816,1.1065,0.5702,-0.5132,1.1127,0.5896,-0.5233,1.1333,0.6024,-0.5122,1.158,0.6032,-0.4816,1.1778,0.5931,-0.4437,1.187,0.5737,-0.4141,1.1784,0.04,-0.286,1.7,0.572,-0.463,1.146,0.0099,-0.4314,1.5175,-0.0125,-0.4956,1.6093,0.004,-0.4839,1.5573,0.0791,-0.5161,1.5284,0.0988,-0.5865,1.5927,0.0703,-0.5388,1.559,-0.0125,-0.4956,1.6093,0.0186,-0.52,1.719,0.0154,-0.5339,1.6594,0.0988,-0.5865,1.5927,0.1628,-0.6151,1.6661,0.1065,-0.5888,1.6355,0.0919,-0.4952,1.8058,0.1816,-0.4323,1.8437,0.1635,-0.4841,1.818,0.246,-0.5865,1.7167,0.3142,-0.5168,1.7268,0.2573,-0.5391,1.7428,0.0791,-0.5161,1.5284,0.0988,-0.5865,1.5927,0.0924,-0.5659,1.5376,0.1756,-0.5551,1.4369,0.2142,-0.612,1.4634,0.1735,-0.5806,1.4674,0.1628,-0.6151,1.6661,0.246,-0.5865,1.7167,0.2248,-0.6199,1.6676,0.282,-0.633,1.4923,0.3539,-0.6138,1.5138,0.2994,-0.6237,1.5365,0.246,-0.5865,1.7167,0.3142,-0.5168,1.7268,0.3042,-0.5644,1.6954,0.3539,-0.6138,1.5138,0.4002,-0.5554,1.5173,0.3636,-0.5816,1.5527,0.2142,-0.612,1.4634,0.282,-0.633,1.4923,0.2471,-0.6364,1.4541,0.2502,-0.6059,1.3236,0.3021,-0.6235,1.3516,0.2699,-0.6203,1.3609,0.282,-0.633,1.4923,0.3539,-0.6138,1.5138,0.3226,-0.6322,1.4828,0.3021,-0.6235,1.3516,0.3531,-0.604,1.3783,0.3272,-0.6197,1.3891,0.2202,-0.5596,1.3066,0.2502,-0.6059,1.3236,0.2506,-0.5877,1.2874,0.3547,-0.5522,1.1749,0.3817,-0.596,1.1984,0.3432,-0.5781,1.2055,0.2502,-0.6059,1.3236,0.3021,-0.6235,1.3516,0.2938,-0.6269,1.3143,0.3817,-0.596,1.1984,0.418,-0.6118,1.2415,0.3783,-0.6101,1.2384,0.3531,-0.604,1.3783,0.3876,-0.5604,1.3956,0.3964,-0.5903,1.3818,0.4501,-0.5957,1.2875,0.4664,-0.5523,1.3201,0.4467,-0.5779,1.32,0.3547,-0.5522,1.1749,0.3817,-0.596,1.1984,0.3841,-0.5746,1.1685,0.4824,-0.5118,1.1316,0.5049,-0.5483,1.1456,0.4711,-0.54,1.1432,0.418,-0.6118,1.2415,0.4501,-0.5957,1.2875,0.4559,-0.6068,1.2547,0.5302,-0.5614,1.1779,0.5469,-0.5459,1.2137,0.5228,-0.5663,1.2079,0.4501,-0.5957,1.2875,0.4664,-0.5523,1.3201,0.479,-0.5719,1.2968,0.5469,-0.5459,1.2137,0.5514,-0.5118,1.2411,0.5367,-0.539,1.2428,0.561,-0.3723,1.153,0.5523,-0.3933,1.1214,0.5557,-0.4281,1.1337,0.5663,-0.4277,1.1719,0.5696,-0.3934,1.1842,0.6238,-0.3769,1.1362,0.6133,-0.3951,1.114,0.6202,-0.4239,1.1208,0.6353,-0.424,1.1474,0.6375,-0.395,1.157,0.6685,-0.3726,1.0935,0.6561,-0.3852,1.0774,0.6644,-0.4062,1.0801,0.6819,-0.4064,1.098,0.6843,-0.3852,1.1062,0.561,-0.403,1.153,0.671,-0.391,1.091,0.6667,-0.3739,1.0968,0.6497,-0.392,1.0832,0.6713,-0.4099,1.0853,0.6883,-0.392,1.0988,0.6805,-0.3681,1.0691,0.6673,-0.382,1.0652,0.6795,-0.3958,1.0589,0.693,-0.382,1.0627,0.6647,-0.3691,1.041,0.6606,-0.373,1.0422,0.6633,-0.3769,1.039,0.6673,-0.373,1.0378,0.669,-0.392,1.091,0.664,-0.373,1.04,0.561,-0.4176,1.13,0.5545,-0.4394,1.0981,0.557,-0.474,1.1105,0.565,-0.4743,1.1498,0.5675,-0.4394,1.1617,0.6471,-0.4235,1.1129,0.6382,-0.4411,1.0903,0.6441,-0.4699,1.0975,0.6569,-0.4696,1.1249,0.6589,-0.441,1.1347,0.6914,-0.4182,1.0705,0.6791,-0.4312,1.0543,0.6873,-0.4524,1.057,0.7047,-0.4521,1.0748,0.7069,-0.4314,1.0827,0.561,-0.449,1.13,0.694,-0.437,1.068,0.6897,-0.42,1.0737,0.6726,-0.438,1.0601,0.6943,-0.4561,1.0623,0.711,-0.438,1.0758,0.7035,-0.4143,1.0461,0.6901,-0.428,1.0423,0.7025,-0.4418,1.0359,0.716,-0.428,1.0397,0.6877,-0.4152,1.018,0.6837,-0.419,1.0192,0.6864,-0.4228,1.016,0.6904,-0.419,1.0148,0.692,-0.438,1.068,0.687,-0.419,1.017,0.561,-0.4634,1.153,0.5525,-0.4856,1.1224,0.5557,-0.5201,1.1338,0.5664,-0.5202,1.1724,0.5698,-0.4852,1.1847,0.6239,-0.4695,1.1362,0.6135,-0.4872,1.1143,0.6203,-0.5157,1.1209,0.6352,-0.516,1.1474,0.6374,-0.4871,1.1567,0.6685,-0.4645,1.0935,0.6564,-0.4773,1.0776,0.6645,-0.4978,1.0803,0.6815,-0.4978,1.0977,0.684,-0.4773,1.1059,0.561,-0.495,1.153,0.671,-0.483,1.091,0.6667,-0.466,1.0967,0.6495,-0.484,1.0831,0.6713,-0.5021,1.0853,0.6883,-0.484,1.0989,0.6805,-0.4601,1.0691,0.6672,-0.474,1.0653,0.6795,-0.4879,1.0589,0.6928,-0.474,1.0627,0.6647,-0.4611,1.041,0.6607,-0.465,1.0422,0.6633,-0.4689,1.039,0.6673,-0.465,1.0378,0.669,-0.484,1.091,0.664,-0.465,1.04,0.486,-0.4048,1.1999,0.4835,-0.4197,1.1708,0.5062,-0.443,1.168,0.5235,-0.4429,1.1961,0.511,-0.4196,1.2153,0.5325,-0.3613,1.1707,0.5298,-0.3757,1.1478,0.5465,-0.3981,1.1478,0.5598,-0.3986,1.1699,0.551,-0.3759,1.1837,0.581,-0.3557,1.1437,0.5775,-0.3621,1.1324,0.5831,-0.3725,1.1345,0.5899,-0.3727,1.1469,0.5885,-0.3622,1.1523,0.502,-0.426,1.19,0.584,-0.365,1.142,-0.2025,0.5021,1.225,-0.2978,0.485,1.1674,-0.3672,0.4351,1.1036,-0.4009,0.3622,1.0442,-0.3759,0.2788,1.008,-0.3166,0.2025,0.9932,-0.2225,0.1503,1.0098,-0.1159,0.1308,1.0517,-0.0185,0.1505,1.1119,0.0529,0.2017,1.1774,0.0725,0.2792,1.2325,0.0546,0.361,1.2712,-0.0045,0.4367,1.2858,-0.0969,0.4914,1.2715,-0.1414,0.6584,1.0891,-0.2618,0.6326,1.0078,-0.3601,0.5647,0.9251,-0.3995,0.4522,0.862,-0.3784,0.3283,0.8314,-0.2984,0.2219,0.8421,-0.1891,0.1413,0.8795,-0.0584,0.1206,0.9507,0.0656,0.1418,1.0325,0.1486,0.223,1.1107,0.1886,0.3301,1.1722,0.1752,0.4511,1.2065,0.0988,0.5585,1.1983,-0.0126,0.634,1.1578,0.0046,0.7259,0.8658,-0.1211,0.6896,0.7869,-0.226,0.6133,0.7156,-0.2826,0.4932,0.668,-0.2681,0.3585,0.661,-0.2092,0.2347,0.6816,-0.0971,0.1533,0.7388,0.0354,0.1229,0.8141,0.164,0.155,0.8942,0.2625,0.2394,0.9626,0.3135,0.3589,1.0068,0.3055,0.4909,1.0174,0.2471,0.6136,0.997,0.1345,0.6907,0.939,0.1209,0.6971,0.6481,0.0032,0.6725,0.5946,-0.0888,0.5969,0.5531,-0.1396,0.4912,0.5308,-0.1466,0.3733,0.5286,-0.0972,0.2634,0.5521,0.0012,0.1924,0.5977,0.1191,0.1685,0.6519,0.2357,0.1956,0.7049,0.3358,0.2636,0.7501,0.3787,0.375,0.7688,0.3854,0.4924,0.7708,0.3355,0.6012,0.747,0.2401,0.6762,0.7028,0.1799,0.6391,0.482,0.0756,0.6125,0.4841,-0.0055,0.5521,0.4871,-0.0562,0.4694,0.4906,-0.061,0.3736,0.4942,-0.0097,0.2889,0.4968,0.0751,0.2303,0.4981,0.1801,0.2087,0.4978,0.2839,0.2323,0.4959,0.3666,0.2912,0.4929,0.4112,0.3756,0.4894,0.4152,0.4692,0.4859,0.3677,0.5537,0.4833,0.2871,0.6178,0.4818,0.1158,0.5897,0.3483,0.0477,0.5789,0.399,-0.0031,0.5274,0.4374,-0.0328,0.4598,0.4605,-0.0342,0.3837,0.4627,-0.0029,0.3153,0.4405,0.0513,0.2681,0.4011,0.1183,0.248,0.3517,0.184,0.2703,0.3026,0.24,0.314,0.2605,0.2696,0.3835,0.2375,0.2673,0.4601,0.238,0.2386,0.5302,0.2582,0.182,0.5742,0.2995,-0.0149,0.5788,0.2249,-0.0785,0.5622,0.2561,-0.1266,0.5158,0.2813,-0.1559,0.4536,0.2983,-0.1549,0.3824,0.3011,-0.1257,0.3178,0.2901,-0.0714,0.2782,0.266,-0.0092,0.2632,0.2369,0.0548,0.2731,0.2057,0.1052,0.318,0.1795,0.1319,0.3825,0.1637,0.1268,0.4526,0.1629,0.101,0.5175,0.1723,0.0486,0.5607,0.1953,0.0055,0.6016,0.1028,-0.0606,0.5829,0.0949,-0.1099,0.5259,0.0916,-0.1437,0.4534,0.0913,-0.1414,0.3695,0.0966,-0.1146,0.2933,0.1048,-0.0635,0.2389,0.1151,0.0025,0.2228,0.125,0.0674,0.2422,0.1328,0.1174,0.2966,0.1363,0.1487,0.3695,0.1363,0.1508,0.4529,0.1316,0.1215,0.5276,0.1231,0.0704,0.5804,0.1129,-0.16,0.32,1.14,0.004,0.411,0.114,-0.1414,0.6584,1.0891,-0.2618,0.6326,1.0078,-0.1847,0.6767,1.012,0.0046,0.7259,0.8658,-0.1211,0.6896,0.7869,-0.0848,0.7055,0.8636,-0.2618,0.6326,1.0078,-0.3601,0.5647,0.9251,-0.3097,0.6307,0.923,-0.1211,0.6896,0.7869,-0.226,0.6133,0.7156,-0.2021,0.6488,0.7851,-0.3601,0.5647,0.9251,-0.3995,0.4522,0.862,-0.3809,0.5257,0.849,-0.226,0.6133,0.7156,-0.2826,0.4932,0.668,-0.2823,0.549,0.7219,0.0656,0.1418,1.0325,0.1486,0.223,1.1107,0.1365,0.1721,1.0518,0.164,0.155,0.8942,0.2625,0.2394,0.9626,0.2012,0.1886,0.9543,0.1486,0.223,1.1107,0.1886,0.3301,1.1722,0.21,0.2707,1.126,0.2625,0.2394,0.9626,0.3135,0.3589,1.0068,0.2752,0.2922,1.0144,0.1886,0.3301,1.1722,0.1752,0.4511,1.2065,0.2241,0.3963,1.1723,0.3135,0.3589,1.0068,0.3055,0.4909,1.0174,0.2956,0.4192,1.046,0.0988,0.5585,1.1983,-0.0126,0.634,1.1578,0.083,0.6267,1.157,0.2471,0.6136,0.997,0.1345,0.6907,0.939,0.1706,0.6489,1.007,-0.0126,0.634,1.1578,-0.1414,0.6584,1.0891,-0.0503,0.6738,1.0919,0.1345,0.6907,0.939,0.0046,0.7259,0.8658,0.0462,0.7061,0.9417,0.0046,0.7259,0.8658,-0.1211,0.6896,0.7869,-0.0447,0.7295,0.7902,0.1209,0.6971,0.6481,0.0032,0.6725,0.5946,0.0399,0.6969,0.6549,-0.1211,0.6896,0.7869,-0.226,0.6133,0.7156,-0.1698,0.6704,0.7133,0.0032,0.6725,0.5946,-0.0888,0.5969,0.5531,-0.0698,0.6438,0.601,0.164,0.155,0.8942,0.2625,0.2394,0.9626,0.2437,0.1805,0.9034,0.2357,0.1956,0.7049,0.3358,0.2636,0.7501,0.279,0.2179,0.7634,0.2625,0.2394,0.9626,0.3135,0.3589,1.0068,0.3159,0.2947,0.9554,0.3358,0.2636,0.7501,0.3787,0.375,0.7688,0.3528,0.3126,0.8005,0.3055,0.4909,1.0174,0.2471,0.6136,0.997,0.3124,0.562,0.9781,0.3854,0.4924,0.7708,0.3355,0.6012,0.747,0.3533,0.5511,0.8041,0.2471,0.6136,0.997,0.1345,0.6907,0.939,0.2173,0.663,0.9336,0.3355,0.6012,0.747,0.2401,0.6762,0.7028,0.2766,0.6473,0.7684,0.1345,0.6907,0.939,0.0046,0.7259,0.8658,0.0928,0.7278,0.8684,0.2401,0.6762,0.7028,0.1209,0.6971,0.6481,0.1637,0.6986,0.7147,0.1209,0.6971,0.6481,0.0032,0.6725,0.5946,0.0659,0.7042,0.596,0.1799,0.6391,0.482,0.0756,0.6125,0.4841,0.1148,0.644,0.5054,-0.0888,0.5969,0.5531,-0.1396,0.4912,0.5308,-0.1237,0.549,0.5274,-0.0055,0.5521,0.4871,-0.0562,0.4694,0.4906,-0.0524,0.5197,0.4958,0.2357,0.1956,0.7049,0.3358,0.2636,0.7501,0.3089,0.2157,0.693,0.2839,0.2323,0.4959,0.3666,0.2912,0.4929,0.3242,0.25,0.5347,0.3787,0.375,0.7688,0.3854,0.4924,0.7708,0.4186,0.4319,0.7302,0.4112,0.3756,0.4894,0.4152,0.4692,0.4859,0.4164,0.4243,0.5367,0.3854,0.4924,0.7708,0.3355,0.6012,0.747,0.3935,0.5535,0.7196,0.4152,0.4692,0.4859,0.3677,0.5537,0.4833,0.3939,0.5208,0.5321,0.3355,0.6012,0.747,0.2401,0.6762,0.7028,0.3096,0.6477,0.6878,0.3677,0.5537,0.4833,0.2871,0.6178,0.4818,0.3263,0.601,0.5241,0.0756,0.6125,0.4841,-0.0055,0.5521,0.4871,0.0128,0.6019,0.4797,0.0477,0.5789,0.399,-0.0031,0.5274,0.4374,0.0191,0.5645,0.4308,-0.0055,0.5521,0.4871,-0.0562,0.4694,0.4906,-0.048,0.5169,0.4877,-0.0031,0.5274,0.4374,-0.0328,0.4598,0.4605,-0.0276,0.5,0.4577,0.3666,0.2912,0.4929,0.4112,0.3756,0.4894,0.3864,0.3266,0.4451,0.24,0.314,0.2605,0.2696,0.3835,0.2375,0.2847,0.3427,0.2872,0.4112,0.3756,0.4894,0.4152,0.4692,0.4859,0.41,0.4223,0.4398,0.2696,0.3835,0.2375,0.2673,0.4601,0.238,0.3008,0.4219,0.2769,0.4152,0.4692,0.4859,0.3677,0.5537,0.4833,0.3839,0.516,0.4404,0.2673,0.4601,0.238,0.2386,0.5302,0.2582,0.2835,0.5014,0.2852,0.2871,0.6178,0.4818,0.1799,0.6391,0.482,0.2268,0.6523,0.4526,0.182,0.5742,0.2995,0.1158,0.5897,0.3483,0.1649,0.598,0.3495,0.1158,0.5897,0.3483,0.0477,0.5789,0.399,0.0551,0.6057,0.3539,-0.0149,0.5788,0.2249,-0.0785,0.5622,0.2561,-0.0272,0.5812,0.2636,0.0477,0.5789,0.399,-0.0031,0.5274,0.4374,-0.0134,0.571,0.4017,-0.0785,0.5622,0.2561,-0.1266,0.5158,0.2813,-0.0865,0.5479,0.2964,-0.0031,0.5274,0.4374,-0.0328,0.4598,0.4605,-0.0564,0.5016,0.4331,-0.1266,0.5158,0.2813,-0.1559,0.4536,0.2983,-0.1274,0.4897,0.3203,0.184,0.2703,0.3026,0.24,0.314,0.2605,0.2004,0.2786,0.2608,0.0548,0.2731,0.2057,0.1052,0.318,0.1795,0.1069,0.2884,0.2047,0.24,0.314,0.2605,0.2696,0.3835,0.2375,0.2543,0.3373,0.2228,0.1052,0.318,0.1795,0.1319,0.3825,0.1637,0.148,0.3464,0.1805,0.2696,0.3835,0.2375,0.2673,0.4601,0.238,0.2667,0.421,0.2122,0.1319,0.3825,0.1637,0.1268,0.4526,0.1629,0.1599,0.4182,0.1712,0.2386,0.5302,0.2582,0.182,0.5742,0.2995,0.2018,0.5696,0.2538,0.101,0.5175,0.1723,0.0486,0.5607,0.1953,0.1021,0.5478,0.1966,0.182,0.5742,0.2995,0.1158,0.5897,0.3483,0.1312,0.6022,0.3016,0.0486,0.5607,0.1953,-0.0149,0.5788,0.2249,0.0405,0.5801,0.2278,-0.1875,0.5084,0.1007,-0.1874,0.4903,0.0586,-0.1825,0.4398,0.0317,-0.1746,0.3764,0.0316,-0.167,0.3264,0.058,-0.1621,0.3048,0.0993,-0.1625,0.3253,0.1415,-0.1674,0.376,0.1688,-0.1754,0.4393,0.1677,-0.1831,0.4905,0.1425,-0.0903,0.6192,0.0953,-0.0895,0.5797,0.0434,-0.0847,0.4811,0.0111,-0.0778,0.3599,0.0123,-0.0714,0.2633,0.0439,-0.0681,0.228,0.0947,-0.0689,0.2655,0.1449,-0.0732,0.3584,0.1795,-0.0802,0.479,0.1762,-0.0865,0.5748,0.1455,0.0835,0.6326,0.0932,0.0823,0.5928,0.0411,0.0832,0.4881,0.0085,0.086,0.3582,0.0089,0.0896,0.2508,0.0401,0.0925,0.2131,0.0928,0.0938,0.2495,0.146,0.0927,0.3591,0.1759,0.09,0.4895,0.1793,0.0864,0.5917,0.1448,0.2462,0.6142,0.0821,0.243,0.576,0.0385,0.2414,0.4831,0.0126,0.2418,0.3704,0.012,0.2442,0.274,0.0373,0.2478,0.2394,0.0819,0.251,0.2798,0.125,0.2527,0.3703,0.1521,0.2522,0.4835,0.1519,0.2497,0.5749,0.1252,0.327,0.5743,0.0744,0.3223,0.5464,0.0365,0.317,0.4716,0.0122,0.3133,0.3773,0.0138,0.3124,0.2997,0.0369,0.3148,0.2698,0.0756,0.3197,0.3002,0.1139,0.325,0.377,0.137,0.3289,0.472,0.1379,0.3298,0.5512,0.114,-0.175,0.408,0.1,0.321,0.424,0.075,0.244,0.33,0.07,0.2421,0.3008,0.0175,0.2421,0.2398,0.0185,0.244,0.2085,0.07,0.2458,0.2402,0.1207,0.2459,0.3012,0.1231,0.355,0.3211,0.066,0.3522,0.296,0.0202,0.3522,0.2436,0.0195,0.355,0.2185,0.066,0.3579,0.2434,0.1129,0.3577,0.2954,0.1107,0.441,0.3028,0.058,0.4378,0.2862,0.0232,0.4376,0.2531,0.0219,0.441,0.2376,0.058,0.4442,0.2538,0.0927,0.4442,0.2862,0.0928,0.244,0.27,0.07,0.441,0.27,0.058,0.425,0.2983,0.062,0.4234,0.27,0.0309,0.425,0.2414,0.062,0.4266,0.27,0.0931,0.502,0.2934,0.058,0.4947,0.27,0.033,0.502,0.2467,0.058,0.5091,0.27,0.0825,0.528,0.274,0.032,0.5238,0.27,0.0278,0.528,0.2659,0.032,0.5322,0.27,0.0362,0.425,0.27,0.062,0.528,0.27,0.032,0.2396,0.435,0.0702,0.2399,0.4047,0.0177,0.2443,0.3443,0.0192,0.2483,0.3139,0.0698,0.248,0.3443,0.1207,0.2437,0.4049,0.1229,0.3522,0.4331,0.0662,0.351,0.4082,0.0198,0.3539,0.3558,0.0197,0.3578,0.3313,0.0658,0.3591,0.3556,0.1125,0.3561,0.4081,0.1122,0.4577,0.419,0.0581,0.4556,0.4024,0.0227,0.4569,0.3698,0.0231,0.4603,0.3531,0.0579,0.4624,0.3695,0.0935,0.4611,0.4026,0.0938,0.244,0.374,0.07,0.459,0.386,0.058,0.4413,0.4143,0.0621,0.4411,0.386,0.0307,0.4447,0.3574,0.0619,0.4449,0.386,0.0935,0.5076,0.4132,0.0585,0.5011,0.39,0.0338,0.5103,0.3671,0.0576,0.5171,0.39,0.0829,0.5349,0.396,0.0321,0.5307,0.392,0.0277,0.5352,0.388,0.0318,0.5393,0.392,0.0363,0.443,0.386,0.062,0.535,0.392,0.032,0.2352,0.5392,0.0703,0.2379,0.5079,0.0188,0.2465,0.4472,0.0168,0.2526,0.4182,0.0697,0.2502,0.4478,0.1218,0.2416,0.5077,0.1213,0.3493,0.545,0.0663,0.3496,0.5196,0.0207,0.3553,0.4677,0.0192,0.3608,0.442,0.0657,0.3604,0.4681,0.1119,0.3547,0.5204,0.1131,0.4565,0.535,0.0582,0.4551,0.5181,0.0235,0.4576,0.4858,0.0231,0.4615,0.4693,0.0578,0.463,0.4854,0.0936,0.4605,0.5186,0.0939,0.244,0.478,0.07,0.459,0.502,0.058,0.4388,0.5313,0.0623,0.4407,0.502,0.0306,0.4472,0.4731,0.0617,0.4452,0.502,0.0928,0.4951,0.5326,0.0591,0.4888,0.51,0.0333,0.5009,0.4876,0.0569,0.5071,0.51,0.0824,0.5237,0.5179,0.0323,0.5198,0.514,0.0278,0.5243,0.5101,0.0317,0.5282,0.514,0.0362,0.443,0.502,0.062,0.524,0.514,0.032,0.231,0.6422,0.0705,0.2359,0.6112,0.0194,0.2485,0.5525,0.0184,0.2566,0.5235,0.0695,0.2524,0.5521,0.1219,0.2395,0.6114,0.1214,0.3457,0.657,0.0666,0.3477,0.6311,0.0212,0.3568,0.5809,0.0208,0.3643,0.5547,0.0654,0.3623,0.581,0.1106,0.3532,0.6313,0.1116,0.4365,0.6502,0.0584,0.4356,0.634,0.0236,0.44,0.6019,0.023,0.4455,0.5859,0.0576,0.4466,0.6015,0.0935,0.442,0.6343,0.0935,0.244,0.582,0.07,0.441,0.618,0.058,0.4175,0.6457,0.0627,0.4223,0.618,0.0318,0.4324,0.5907,0.0613,0.4278,0.618,0.0927,0.4641,0.6527,0.0601,0.4586,0.63,0.0337,0.474,0.6071,0.0559,0.4794,0.63,0.0824,0.4945,0.64,0.0325,0.4908,0.636,0.0278,0.4955,0.632,0.0315,0.4993,0.636,0.0363,0.425,0.618,0.062,0.495,0.636,0.032,-0.0943,0.4238,1.7597,-0.1125,0.3959,1.6452,-0.0776,0.3291,1.5485,0.0078,0.2447,1.5192,0.1034,0.1728,1.5455,0.1746,0.1479,1.6402,0.1919,0.1766,1.7546,0.1572,0.243,1.8509,0.0737,0.3292,1.8893,-0.0215,0.3957,1.8498,0.0142,0.5251,1.7213,-0.0153,0.4976,1.6083,0.0084,0.4319,1.5157,0.0783,0.3496,1.476,0.1691,0.2839,1.5101,0.2426,0.2607,1.6004,0.2746,0.2849,1.7114,0.2502,0.3506,1.8027,0.1797,0.4308,1.8371,0.0904,0.4994,1.8117,0.1627,0.6153,1.6661,0.0979,0.5874,1.5926,0.0774,0.5167,1.5273,0.1037,0.4304,1.4908,0.1737,0.3603,1.5022,0.2566,0.3347,1.5547,0.3204,0.3623,1.6272,0.3412,0.4318,1.6918,0.3154,0.5173,1.7282,0.2458,0.586,1.7162,0.2818,0.6359,1.4929,0.2149,0.6112,1.4635,0.1743,0.5555,1.4365,0.1806,0.4849,1.423,0.2259,0.426,1.4261,0.298,0.4062,1.4475,0.3652,0.4286,1.4765,0.4059,0.4844,1.5035,0.4034,0.5564,1.5187,0.3551,0.6156,1.5146,0.3022,0.6201,1.3516,0.2516,0.6038,1.3243,0.2195,0.5598,1.3062,0.221,0.5045,1.3057,0.2527,0.4598,1.3216,0.3038,0.4429,1.3484,0.354,0.4607,1.3755,0.3877,0.5038,1.3944,0.3842,0.5593,1.3938,0.3547,0.6062,1.3792,0.4182,0.6136,1.2414,0.3813,0.597,1.1977,0.3556,0.5517,1.1762,0.3472,0.4975,1.1794,0.3632,0.4532,1.2119,0.396,0.4379,1.2585,0.4328,0.4528,1.3025,0.4589,0.498,1.3246,0.4672,0.5527,1.3211,0.4505,0.5962,1.2878,0.5303,0.5617,1.1779,0.505,0.5475,1.1462,0.483,0.5113,1.1329,0.4708,0.4683,1.1392,0.4746,0.4333,1.166,0.4919,0.419,1.202,0.5171,0.4317,1.2344,0.5403,0.4677,1.2497,0.5513,0.5118,1.241,0.5476,0.547,1.2141,0.5899,0.5244,1.1331,0.5702,0.5134,1.1126,0.5517,0.4815,1.1066,0.5408,0.4443,1.1141,0.5415,0.4136,1.134,0.5538,0.4004,1.1591,0.5737,0.4138,1.1786,0.5926,0.4442,1.1861,0.6029,0.4815,1.1776,0.6025,0.5123,1.158,0.04,0.286,1.7,0.572,0.463,1.146,0.0142,0.5251,1.7213,-0.0153,0.4976,1.6083,0.0144,0.5344,1.6597,0.1627,0.6153,1.6661,0.0979,0.5874,1.5926,0.1055,0.5899,1.6356,-0.0153,0.4976,1.6083,0.0084,0.4319,1.5157,-0.0016,0.4872,1.5539,0.0979,0.5874,1.5926,0.0774,0.5167,1.5273,0.0689,0.5396,1.5582,0.0904,0.4994,1.8117,0.0142,0.5251,1.7213,0.0747,0.5357,1.7605,0.2458,0.586,1.7162,0.1627,0.6153,1.6661,0.1777,0.5895,1.7064,0.1627,0.6153,1.6661,0.0979,0.5874,1.5926,0.1418,0.6207,1.606,0.2818,0.6359,1.4929,0.2149,0.6112,1.4635,0.2265,0.6239,1.5039,0.3154,0.5173,1.7282,0.2458,0.586,1.7162,0.3051,0.5646,1.696,0.4034,0.5564,1.5187,0.3551,0.6156,1.5146,0.3656,0.5827,1.5536,0.2458,0.586,1.7162,0.1627,0.6153,1.6661,0.2246,0.6181,1.6665,0.3551,0.6156,1.5146,0.2818,0.6359,1.4929,0.2998,0.6257,1.537,0.2149,0.6112,1.4635,0.1743,0.5555,1.4365,0.1885,0.5921,1.4232,0.2516,0.6038,1.3243,0.2195,0.5598,1.3062,0.2251,0.5846,1.3365,0.4034,0.5564,1.5187,0.3551,0.6156,1.5146,0.3853,0.5912,1.4991,0.3842,0.5593,1.3938,0.3547,0.6062,1.3792,0.3745,0.5858,1.41,0.3022,0.6201,1.3516,0.2516,0.6038,1.3243,0.2942,0.6261,1.3142,0.4182,0.6136,1.2414,0.3813,0.597,1.1977,0.3784,0.6108,1.2381,0.2516,0.6038,1.3243,0.2195,0.5598,1.3062,0.2504,0.5875,1.2871,0.3813,0.597,1.1977,0.3556,0.5517,1.1762,0.3435,0.5782,1.2057,0.3547,0.6062,1.3792,0.3022,0.6201,1.3516,0.3498,0.623,1.3507,0.4505,0.5962,1.2878,0.4182,0.6136,1.2414,0.4181,0.6106,1.2822,0.4182,0.6136,1.2414,0.3813,0.597,1.1977,0.4193,0.6116,1.204,0.5303,0.5617,1.1779,0.505,0.5475,1.1462,0.498,0.5673,1.1699,0.4672,0.5527,1.3211,0.4505,0.5962,1.2878,0.4814,0.5743,1.2992,0.5513,0.5118,1.241,0.5476,0.547,1.2141,0.5371,0.5395,1.2431,0.4505,0.5962,1.2878,0.4182,0.6136,1.2414,0.4558,0.607,1.2547,0.5476,0.547,1.2141,0.5303,0.5617,1.1779,0.5232,0.5671,1.208,0.561,0.4338,1.153,0.5522,0.4128,1.1213,0.5557,0.378,1.1338,0.5664,0.3775,1.1726,0.5694,0.4124,1.1834,0.6281,0.4288,1.1338,0.6144,0.4111,1.1129,0.6167,0.3819,1.1226,0.6318,0.382,1.1493,0.6391,0.4112,1.1566,0.6736,0.41,1.0885,0.658,0.3967,1.0761,0.6602,0.3757,1.0841,0.6776,0.3759,1.1019,0.6859,0.3968,1.1046,0.561,0.403,1.153,0.671,0.391,1.091,0.6713,0.4098,1.0853,0.6493,0.392,1.083,0.6667,0.374,1.0967,0.6882,0.392,1.0988,0.6795,0.3961,1.0588,0.6673,0.382,1.0653,0.6805,0.3678,1.0692,0.6929,0.382,1.0627,0.6633,0.3769,1.039,0.6606,0.373,1.0423,0.6647,0.3692,1.041,0.6674,0.373,1.0378,0.669,0.392,1.091,0.664,0.373,1.04,0.561,0.4806,1.13,0.5547,0.4584,1.099,0.557,0.4238,1.1103,0.565,0.424,1.1495,0.5676,0.4587,1.1622,0.6509,0.4749,1.1111,0.6391,0.457,1.0892,0.6411,0.4284,1.0991,0.654,0.4278,1.1267,0.66,0.457,1.1341,0.6965,0.4553,1.0656,0.6811,0.4427,1.0532,0.6832,0.4217,1.0611,0.7006,0.4219,1.0788,0.7088,0.4428,1.0816,0.561,0.449,1.13,0.694,0.437,1.068,0.6943,0.456,1.0623,0.6724,0.438,1.06,0.6897,0.4204,1.0736,0.7118,0.438,1.0761,0.7025,0.4418,1.0359,0.6899,0.428,1.0423,0.7035,0.414,1.0462,0.7159,0.428,1.0397,0.6864,0.4228,1.016,0.6837,0.419,1.0192,0.6877,0.4152,1.018,0.6904,0.419,1.0147,0.692,0.438,1.068,0.687,0.419,1.017,0.561,0.5261,1.153,0.5524,0.5045,1.1221,0.5556,0.4695,1.1334,0.5663,0.4703,1.172,0.5695,0.5044,1.1837,0.6282,0.5211,1.1338,0.6147,0.5029,1.1134,0.6168,0.4741,1.1227,0.6319,0.4738,1.1495,0.6388,0.503,1.1562,0.6736,0.502,1.0885,0.6578,0.4888,1.0759,0.6602,0.4677,1.0841,0.6777,0.4676,1.102,0.6859,0.4888,1.1046,0.561,0.495,1.153,0.671,0.483,1.091,0.6713,0.5019,1.0853,0.6499,0.484,1.0832,0.6666,0.4657,1.0968,0.6885,0.484,1.0989,0.6795,0.4883,1.0587,0.6672,0.474,1.0653,0.6805,0.4597,1.0693,0.6929,0.474,1.0627,0.6633,0.4688,1.039,0.6607,0.465,1.0422,0.6647,0.4611,1.041,0.6673,0.465,1.0378,0.669,0.484,1.091,0.664,0.465,1.04,0.5175,0.4465,1.1804,0.4928,0.4325,1.164,0.48,0.4087,1.1838,0.4979,0.4091,1.2119,0.5208,0.4324,1.2095,0.5554,0.4027,1.1573,0.5367,0.3884,1.1435,0.5281,0.3653,1.158,0.5415,0.3659,1.1802,0.5577,0.3881,1.1797,0.587,0.3743,1.1403,0.5795,0.3679,1.1315,0.5783,0.3576,1.1373,0.5849,0.3575,1.1494,0.5904,0.3679,1.1513,0.502,0.426,1.19,0.584,0.365,1.142,-0.1295,0.4344,0.9649,-0.1756,0.3779,1.1524,-0.2005,0.2103,1.2794,-0.2063,0,1.3402,-0.1817,-0.2106,1.2848,-0.1405,-0.3651,1.1548,-0.0905,-0.433,0.9751,-0.0463,-0.3672,0.7928,-0.0186,-0.2123,0.6576,-0.0142,0,0.6014,-0.0355,0.2187,0.6431,-0.0787,0.375,0.7802,-0.3785,0.3969,0.8985,-0.4343,0.3383,1.0649,-0.4716,0.1925,1.1916,-0.4784,-0.012,1.2404,-0.4514,-0.213,1.193,-0.402,-0.3583,1.0741,-0.3417,-0.4168,0.9115,-0.2871,-0.3557,0.7481,-0.248,-0.2174,0.6172,-0.2415,-0.012,0.5692,-0.2679,0.1905,0.6149,-0.318,0.334,0.736,-0.6165,0.3454,0.7916,-0.681,0.2924,0.9298,-0.732,0.1628,1.0369,-0.7473,-0.026,1.0654,-0.7352,-0.2143,1.0347,-0.6869,-0.3441,0.9269,-0.6234,-0.3936,0.7884,-0.5586,-0.3466,0.6493,-0.5106,-0.2104,0.5488,-0.4916,-0.026,0.5122,-0.5063,0.1598,0.5486,-0.5521,0.2969,0.6511,-0.8572,0.3175,0.6757,-0.9193,0.2745,0.7941,-0.971,0.1508,0.8697,-1.006,-0.006,0.902,-1.0044,-0.1651,0.8573,-0.9755,-0.2844,0.7661,-0.9221,-0.3234,0.6446,-0.8609,-0.2843,0.527,-0.8066,-0.1675,0.444,-0.7736,-0.006,0.4171,-0.7763,0.1522,0.4638,-0.8054,0.2696,0.555,-1.1011,0.3132,0.5555,-1.1487,0.2816,0.6586,-1.1965,0.1758,0.7234,-1.2335,0.04,0.7458,-1.246,-0.0971,0.7057,-1.2342,-0.1986,0.6231,-1.1998,-0.2382,0.5162,-1.1513,-0.2062,0.4111,-1.1015,-0.1018,0.3403,-1.0651,0.04,0.3228,-1.0543,0.1767,0.3669,-1.0657,0.2791,0.4487,-1.3745,0.3492,0.4578,-1.4044,0.3108,0.5471,-1.4399,0.2277,0.6142,-1.4717,0.106,0.6249,-1.493,-0.0113,0.5956,-1.4998,-0.1047,0.5278,-1.4857,-0.1381,0.4321,-1.4555,-0.0982,0.3432,-1.4203,-0.0132,0.2794,-1.3876,0.106,0.2619,-1.3667,0.2237,0.2939,-1.3608,0.3148,0.363,-1.6713,0.3791,0.4089,-1.6844,0.3578,0.4883,-1.7089,0.2798,0.5428,-1.7356,0.177,0.5598,-1.7587,0.0734,0.5389,-1.7713,-0.0031,0.4793,-1.7685,-0.0243,0.3992,-1.7544,0.0021,0.3225,-1.7311,0.0744,0.2655,-1.7045,0.177,0.2489,-1.6814,0.2803,0.2695,-1.6708,0.3497,0.3319,-1.9869,0.43,0.3867,-1.9962,0.4023,0.4533,-2.0136,0.3382,0.501,-2.0353,0.252,0.5201,-2.0561,0.1636,0.5023,-2.0697,0.099,0.4516,-2.0727,0.0757,0.3833,-2.0643,0.0993,0.3156,-2.0467,0.164,0.2666,-2.0248,0.252,0.2521,-2.0045,0.3384,0.2704,-1.9909,0.4024,0.3195,-2.2911,0.4752,0.3795,-2.2955,0.4556,0.4377,-2.3095,0.3998,0.4798,-2.3287,0.325,0.494,-2.348,0.2511,0.4789,-2.3632,0.1941,0.4387,-2.369,0.1743,0.3805,-2.3639,0.1965,0.3231,-2.3509,0.2489,0.2786,-2.3313,0.325,0.2645,-2.3119,0.3991,0.2808,-2.298,0.4511,0.3235,-2.6059,0.5353,0.39,-2.6076,0.5184,0.4378,-2.6172,0.4748,0.4763,-2.6343,0.41,0.4866,-2.6524,0.3457,0.4777,-2.6669,0.3007,0.4418,-2.674,0.285,0.394,-2.6731,0.2991,0.3451,-2.6627,0.3453,0.3079,-2.6459,0.41,0.2941,-2.6274,0.475,0.3054,-2.6135,0.5177,0.3429,-2.906,0.5987,0.4129,-2.9037,0.5847,0.4547,-2.9091,0.5429,0.4845,-2.9196,0.489,0.4964,-2.9327,0.4349,0.4879,-2.9456,0.3929,0.4604,-2.9541,0.3786,0.4191,-2.956,0.3943,0.3776,-2.9509,0.4349,0.3472,-2.9407,0.489,0.3334,-2.9273,0.542,0.3457,-2.915,0.581,0.3735,-3.2115,0.6298,0.4648,-3.2039,0.6182,0.4987,-3.2012,0.5838,0.523,-3.203,0.539,0.5332,-3.2098,0.4951,0.524,-3.2188,0.4616,0.5017,-3.2282,0.4513,0.4691,-3.2357,0.4616,0.436,-3.2391,0.4936,0.4103,-3.2368,0.539,0.4015,-3.2305,0.584,0.4086,-3.2212,0.617,0.432,-3.4659,0.6134,0.5545,-3.4544,0.6034,0.579,-3.4445,0.5774,0.5963,-3.4384,0.542,0.6024,-3.4384,0.5061,0.5943,-3.4445,0.4816,0.5744,-3.4542,0.4723,0.5495,-3.4655,0.4815,0.5253,-3.4754,0.5069,0.5081,-3.4817,0.542,0.5013,-3.4811,0.577,0.5107,-3.4756,0.603,0.5294,-3.6934,0.5423,0.6718,-3.6812,0.537,0.6895,-3.6688,0.5177,0.6986,-3.6594,0.494,0.6995,-3.6548,0.4695,0.6919,-3.6578,0.4521,0.6754,-3.6667,0.4462,0.6563,-3.6788,0.4521,0.6391,-3.6917,0.4693,0.6281,-3.701,0.494,0.6276,-3.7047,0.518,0.6368,-3.7018,0.5353,0.6528,-3.8543,0.4278,0.781,-3.845,0.4243,0.7916,-3.8343,0.4146,0.7972,-3.8254,0.401,0.7953,-3.8201,0.3876,0.7879,-3.8203,0.3779,0.776,-3.8256,0.374,0.763,-3.835,0.3777,0.7524,-3.8457,0.3875,0.747,-3.8552,0.401,0.7479,-3.8604,0.4147,0.7558,-3.8596,0.424,0.7681,-3.9743,0.2924,0.8474,-3.9701,0.2913,0.8538,-3.9642,0.2873,0.857,-3.9586,0.282,0.8566,-3.9549,0.2768,0.8524,-3.9534,0.2727,0.8459,-3.9554,0.2712,0.8385,-3.9598,0.2726,0.8321,-3.9658,0.2767,0.829,-3.9714,0.282,0.8294,-3.9752,0.2873,0.8336,-3.9764,0.2912,0.8401,-4.0313,0.1958,0.8616,-4.0305,0.1956,0.8635,-4.0292,0.1949,0.8647,-4.0279,0.194,0.8648,-4.0269,0.1931,0.864,-4.0264,0.1924,0.8624,-4.0267,0.1921,0.8603,-4.0276,0.1925,0.8585,-4.0288,0.1931,0.8574,-4.0301,0.194,0.8571,-4.031,0.1949,0.8581,-4.0315,0.1955,0.8597,-0.11,0,0.97,-4.029,0.194,0.861,-0.6165,0.3454,0.7916,-0.681,0.2924,0.9298,-0.6892,0.3279,0.8426,-0.8572,0.3175,0.6757,-0.9193,0.2745,0.7941,-0.8485,0.3037,0.7567,-0.732,0.1628,1.0369,-0.7473,-0.026,1.0654,-0.7853,0.0724,1.0329,-0.971,0.1508,0.8697,-1.006,-0.006,0.902,-0.9485,0.073,0.9168,-0.7473,-0.026,1.0654,-0.7352,-0.2143,1.0347,-0.7906,-0.1183,1.0325,-1.006,-0.006,0.902,-1.0044,-0.1651,0.8573,-0.9628,-0.0925,0.9114,-0.6869,-0.3441,0.9269,-0.6234,-0.3936,0.7884,-0.7056,-0.3684,0.8341,-0.9755,-0.2844,0.7661,-0.9221,-0.3234,0.6446,-0.9004,-0.3185,0.7314,-0.6234,-0.3936,0.7884,-0.5586,-0.3466,0.6493,-0.6407,-0.3674,0.6948,-0.9221,-0.3234,0.6446,-0.8609,-0.2843,0.527,-0.8413,-0.3187,0.6071,-0.5521,0.2969,0.6511,-0.6165,0.3454,0.7916,-0.6233,0.3314,0.7011,-0.8054,0.2696,0.555,-0.8572,0.3175,0.6757,-0.7896,0.302,0.6323,-0.9193,0.2745,0.7941,-0.971,0.1508,0.8697,-0.9846,0.2233,0.8148,-1.1487,0.2816,0.6586,-1.1965,0.1758,0.7234,-1.1353,0.2291,0.7169,-0.971,0.1508,0.8697,-1.006,-0.006,0.902,-1.0306,0.0822,0.872,-1.1965,0.1758,0.7234,-1.2335,0.04,0.7458,-1.1786,0.1032,0.7633,-1.0044,-0.1651,0.8573,-0.9755,-0.2844,0.7661,-1.0359,-0.221,0.7934,-1.246,-0.0971,0.7057,-1.2342,-0.1986,0.6231,-1.1998,-0.1637,0.691,-0.9755,-0.2844,0.7661,-0.9221,-0.3234,0.6446,-0.9966,-0.3031,0.6846,-1.2342,-0.1986,0.6231,-1.1998,-0.2382,0.5162,-1.1731,-0.2365,0.5928,-0.8054,0.2696,0.555,-0.8572,0.3175,0.6757,-0.87,0.3085,0.5944,-1.0657,0.2791,0.4487,-1.1011,0.3132,0.5555,-1.0405,0.2996,0.5204,-1.1011,0.3132,0.5555,-1.1487,0.2816,0.6586,-1.1678,0.3115,0.5919,-1.3745,0.3492,0.4578,-1.4044,0.3108,0.5471,-1.3449,0.3283,0.5209,-1.1487,0.2816,0.6586,-1.1965,0.1758,0.7234,-1.2145,0.2432,0.679,-1.4044,0.3108,0.5471,-1.4399,0.2277,0.6142,-1.3807,0.2656,0.6015,-1.2335,0.04,0.7458,-1.246,-0.0971,0.7057,-1.2852,-0.0204,0.7189,-1.4717,0.106,0.6249,-1.493,-0.0113,0.5956,-1.4433,0.0335,0.633,-1.246,-0.0971,0.7057,-1.2342,-0.1986,0.6231,-1.2862,-0.1405,0.6525,-1.493,-0.0113,0.5956,-1.4998,-0.1047,0.5278,-1.4551,-0.076,0.5809,-1.1998,-0.2382,0.5162,-1.1513,-0.2062,0.4111,-1.2261,-0.2147,0.4483,-1.4857,-0.1381,0.4321,-1.4555,-0.0982,0.3432,-1.4219,-0.1393,0.3993,-1.3745,0.3492,0.4578,-1.4044,0.3108,0.5471,-1.4354,0.3471,0.4961,-1.6713,0.3791,0.4089,-1.6844,0.3578,0.4883,-1.6291,0.3658,0.4585,-1.4399,0.2277,0.6142,-1.4717,0.106,0.6249,-1.5013,0.1817,0.6214,-1.7089,0.2798,0.5428,-1.7356,0.177,0.5598,-1.6781,0.2195,0.5664,-1.4717,0.106,0.6249,-1.493,-0.0113,0.5956,-1.5291,0.0567,0.6103,-1.7356,0.177,0.5598,-1.7587,0.0734,0.5389,-1.7039,0.1109,0.5631,-1.4998,-0.1047,0.5278,-1.4857,-0.1381,0.4321,-1.5423,-0.1159,0.4752,-1.7713,-0.0031,0.4793,-1.7685,-0.0243,0.3992,-1.7248,-0.0354,0.4466,-1.4857,-0.1381,0.4321,-1.4555,-0.0982,0.3432,-1.5209,-0.1095,0.3809,-1.7685,-0.0243,0.3992,-1.7544,0.0021,0.3225,-1.7137,-0.0327,0.3644,-1.3608,0.3148,0.363,-1.3745,0.3492,0.4578,-1.4146,0.3508,0.4015,-1.6708,0.3497,0.3319,-1.6713,0.3791,0.4089,-1.6195,0.3628,0.3764,-1.6844,0.3578,0.4883,-1.7089,0.2798,0.5428,-1.7461,0.3375,0.5171,-1.9962,0.4023,0.4533,-2.0136,0.3382,0.501,-1.953,0.3648,0.486,-1.7089,0.2798,0.5428,-1.7356,0.177,0.5598,-1.7724,0.2442,0.5581,-2.0136,0.3382,0.501,-2.0353,0.252,0.5201,-1.9741,0.2853,0.5211,-1.7587,0.0734,0.5389,-1.7713,-0.0031,0.4793,-1.8174,0.042,0.5106,-2.0561,0.1636,0.5023,-2.0697,0.099,0.4516,-2.0142,0.1122,0.4846,-1.7713,-0.0031,0.4793,-1.7685,-0.0243,0.3992,-1.8233,-0.009,0.4379,-2.0697,0.099,0.4516,-2.0727,0.0757,0.3833,-2.022,0.0668,0.4218,-1.6708,0.3497,0.3319,-1.6713,0.3791,0.4089,-1.7215,0.3829,0.3656,-1.9909,0.4024,0.3195,-1.9869,0.43,0.3867,-1.935,0.4113,0.3553,-1.9869,0.43,0.3867,-1.9962,0.4023,0.4533,-2.0387,0.4371,0.4208,-2.2911,0.4752,0.3795,-2.2955,0.4556,0.4377,-2.2421,0.4609,0.4113,-1.9962,0.4023,0.4533,-2.0136,0.3382,0.501,-2.0518,0.3913,0.483,-2.2955,0.4556,0.4377,-2.3095,0.3998,0.4798,-2.2522,0.4212,0.4642,-2.0353,0.252,0.5201,-2.0561,0.1636,0.5023,-2.0954,0.2179,0.5163,-2.3287,0.325,0.494,-2.348,0.2511,0.4789,-2.29,0.2734,0.4943,-2.0561,0.1636,0.5023,-2.0697,0.099,0.4516,-2.1137,0.1389,0.4797,-2.348,0.2511,0.4789,-2.3632,0.1941,0.4387,-2.3076,0.2043,0.4642,-2.0727,0.0757,0.3833,-2.0643,0.0993,0.3156,-2.1208,0.0933,0.3476,-2.369,0.1743,0.3805,-2.3639,0.1965,0.3231,-2.3178,0.1653,0.3506,-2.2911,0.4752,0.3795,-2.2955,0.4556,0.4377,-2.3431,0.4848,0.4113,-2.6059,0.5353,0.39,-2.6076,0.5184,0.4378,-2.5535,0.5203,0.4137,-2.3095,0.3998,0.4798,-2.3287,0.325,0.494,-2.3689,0.3794,0.4963,-2.6172,0.4748,0.4763,-2.6343,0.41,0.4866,-2.5742,0.4304,0.4861,-2.3287,0.325,0.494,-2.348,0.2511,0.4789,-2.3898,0.2995,0.4957,-2.6343,0.41,0.4866,-2.6524,0.3457,0.4777,-2.5928,0.3616,0.4866,-2.3632,0.1941,0.4387,-2.369,0.1743,0.3805,-2.4203,0.1888,0.4138,-2.6669,0.3007,0.4418,-2.674,0.285,0.394,-2.6207,0.271,0.4173,-2.369,0.1743,0.3805,-2.3639,0.1965,0.3231,-2.4212,0.1903,0.3522,-2.674,0.285,0.394,-2.6731,0.2991,0.3451,-2.6234,0.2705,0.3659,-2.298,0.4511,0.3235,-2.2911,0.4752,0.3795,-2.344,0.4856,0.3515,-2.6135,0.5177,0.3429,-2.6059,0.5353,0.39,-2.5562,0.5197,0.3632,-2.6076,0.5184,0.4378,-2.6172,0.4748,0.4763,-2.6587,0.5163,0.4654,-2.9037,0.5847,0.4547,-2.9091,0.5429,0.4845,-2.8565,0.5557,0.4698,-2.6172,0.4748,0.4763,-2.6343,0.41,0.4866,-2.6717,0.459,0.4949,-2.9091,0.5429,0.4845,-2.9196,0.489,0.4964,-2.8656,0.505,0.4926,-2.6524,0.3457,0.4777,-2.6669,0.3007,0.4418,-2.7075,0.3315,0.4674,-2.9327,0.4349,0.4879,-2.9456,0.3929,0.4604,-2.8932,0.3957,0.4741,-2.6669,0.3007,0.4418,-2.674,0.285,0.394,-2.7197,0.2966,0.4242,-2.9456,0.3929,0.4604,-2.9541,0.3786,0.4191,-2.9042,0.3665,0.437,-2.6135,0.5177,0.3429,-2.6059,0.5353,0.39,-2.6578,0.5459,0.3689,-2.915,0.581,0.3735,-2.906,0.5987,0.4129,-2.8595,0.5831,0.3879,-2.906,0.5987,0.4129,-2.9037,0.5847,0.4547,-2.9526,0.6109,0.4442,-3.2115,0.6298,0.4648,-3.2039,0.6182,0.4987,-3.1565,0.6224,0.4744,-2.9037,0.5847,0.4547,-2.9091,0.5429,0.4845,-2.9526,0.5807,0.4841,-3.2039,0.6182,0.4987,-3.2012,0.5838,0.523,-3.1523,0.5979,0.5062,-2.9196,0.489,0.4964,-2.9327,0.4349,0.4879,-2.9714,0.467,0.5098,-3.203,0.539,0.5332,-3.2098,0.4951,0.524,-3.1592,0.5065,0.5262,-2.9327,0.4349,0.4879,-2.9456,0.3929,0.4604,-2.9853,0.4136,0.489,-3.2098,0.4951,0.524,-3.2188,0.4616,0.5017,-3.1685,0.4645,0.5088,-2.9541,0.3786,0.4191,-2.956,0.3943,0.3776,-3.0036,0.3861,0.4053,-3.2282,0.4513,0.4691,-3.2357,0.4616,0.436,-3.1866,0.441,0.4429,-3.2115,0.6298,0.4648,-3.2039,0.6182,0.4987,-3.2488,0.6336,0.4983,-3.4659,0.6134,0.5545,-3.4544,0.6034,0.579,-3.4178,0.6149,0.5534,-3.2012,0.5838,0.523,-3.203,0.539,0.5332,-3.2375,0.5661,0.5534,-3.4445,0.5774,0.5963,-3.4384,0.542,0.6024,-3.4004,0.5613,0.591,-3.203,0.539,0.5332,-3.2098,0.4951,0.524,-3.2417,0.5144,0.5504,-3.4384,0.542,0.6024,-3.4384,0.5061,0.5943,-3.3986,0.5216,0.5903,-3.2188,0.4616,0.5017,-3.2282,0.4513,0.4691,-3.2607,0.4511,0.4999,-3.4445,0.4816,0.5744,-3.4542,0.4723,0.5495,-3.4116,0.4696,0.5499,-3.2282,0.4513,0.4691,-3.2357,0.4616,0.436,-3.2709,0.4478,0.4643,-3.4542,0.4723,0.5495,-3.4655,0.4815,0.5253,-3.4222,0.4696,0.5225,-3.2212,0.617,0.432,-3.2115,0.6298,0.4648,-3.2593,0.6324,0.4618,-3.4756,0.603,0.5294,-3.4659,0.6134,0.5545,-3.4285,0.6146,0.5256,-3.4544,0.6034,0.579,-3.4445,0.5774,0.5963,-3.4848,0.5915,0.6148,-3.6812,0.537,0.6895,-3.6688,0.5177,0.6986,-3.6368,0.5409,0.6788,-3.4445,0.5774,0.5963,-3.4384,0.542,0.6024,-3.474,0.5547,0.627,-3.6688,0.5177,0.6986,-3.6594,0.494,0.6995,-3.6255,0.5161,0.6859,-3.4384,0.5061,0.5943,-3.4445,0.4816,0.5744,-3.4725,0.4791,0.6068,-3.6548,0.4695,0.6919,-3.6578,0.4521,0.6754,-3.6189,0.4632,0.669,-3.4445,0.4816,0.5744,-3.4542,0.4723,0.5495,-3.4824,0.4629,0.5803,-3.6578,0.4521,0.6754,-3.6667,0.4462,0.6563,-3.6258,0.45,0.6489,-3.4756,0.603,0.5294,-3.4659,0.6134,0.5545,-3.5109,0.6058,0.5611,-3.7018,0.5353,0.6528,-3.6934,0.5423,0.6718,-3.6608,0.5542,0.6418,-3.6934,0.5423,0.6718,-3.6812,0.537,0.6895,-3.7166,0.53,0.7023,-3.8543,0.4278,0.781,-3.845,0.4243,0.7916,-3.8234,0.4485,0.7702,-3.6812,0.537,0.6895,-3.6688,0.5177,0.6986,-3.7018,0.5159,0.7173,-3.845,0.4243,0.7916,-3.8343,0.4146,0.7972,-3.8119,0.4402,0.7805,-3.6594,0.494,0.6995,-3.6548,0.4695,0.6919,-3.6775,0.4638,0.7208,-3.8254,0.401,0.7953,-3.8201,0.3876,0.7879,-3.7928,0.4078,0.7786,-3.6548,0.4695,0.6919,-3.6578,0.4521,0.6754,-3.6777,0.4407,0.704,-3.8201,0.3876,0.7879,-3.8203,0.3779,0.776,-3.7905,0.393,0.7671,-3.8543,0.4278,0.781,-3.845,0.4243,0.7916,-3.8742,0.4122,0.8024,-3.9743,0.2924,0.8474,-3.9701,0.2913,0.8538,-3.9533,0.3173,0.8418,-3.8343,0.4146,0.7972,-3.8254,0.401,0.7953,-3.8473,0.3903,0.8186,-3.9642,0.2873,0.857,-3.9586,0.282,0.8566,-3.9382,0.3061,0.8503,-3.8254,0.401,0.7953,-3.8201,0.3876,0.7879,-3.8397,0.3732,0.8085,-3.9586,0.282,0.8566,-3.9549,0.2768,0.8524,-3.9319,0.2976,0.847,-3.8203,0.3779,0.776,-3.8256,0.374,0.763,-3.8361,0.3475,0.7805,-3.9534,0.2727,0.8459,-3.9554,0.2712,0.8385,-3.93,0.2862,0.8298,-3.8596,0.424,0.7681,-3.8543,0.4278,0.781,-3.8842,0.4131,0.787,-3.9764,0.2912,0.8401,-3.9743,0.2924,0.8474,-3.9581,0.3173,0.8325,0.393,0.0021,2.1048,0.3712,0.0011,2.1376,0.3725,-0.0024,2.1509,0.3229,-0.0004,2.2031,0.3419,0.0025,2.2078,0.3767,-0.0002,2.1923,0.3597,-0.0024,2.237,0.4142,0.0008,2.2002,0.4454,0.0022,2.1461,0.4662,-0.0014,2.1043,0.4062,0.014,2.1404,0.4026,-0.0128,2.1442,0.2339,0.0034,1.994,0.2022,-0.002,2.044,0.1996,-0.0029,2.0644,0.1345,0.0027,2.1334,0.1525,0.0022,2.1545,0.2056,-0.0033,2.134,0.1938,-0.0014,2.1768,0.2563,0.0037,2.1543,0.3163,0.0004,2.0571,0.3442,-0.0038,1.9933,0.2539,0.0213,2.0484,0.2483,-0.0196,2.0542,0.0627,0.0009,1.8891,0.0212,-0.0061,1.9372,0.0129,0.0007,1.9702,-0.053,0.0059,2.0272,0.0088,-0.0022,2.003,-0.1027,-0.0053,2.1243,0.0092,0.0036,2.0363,-0.0878,0.0044,2.1986,0.0344,-0.0048,2.0871,-0.0051,-0.0032,2.1982,0.0642,0.0056,2.1159,0.1216,0.0018,2.1202,0.1323,-0.006,2.0571,0.1821,-0.0002,2.092,0.1941,0.0061,1.9913,0.2347,-0.0014,1.9443,0.2548,-0.0057,1.8879,0.099,0.0345,1.9772,0.09,-0.0317,1.9866,0.0744,-0.1506,1.8149,0.0483,-0.172,1.8597,0.0426,-0.1766,1.8779,-0.0106,-0.1925,1.9323,-0.0022,-0.2085,1.9668,0.0484,-0.2015,1.9385,0.0419,-0.2104,1.9737,0.089,-0.2054,1.9666,0.1493,-0.1749,1.8714,0.175,-0.1549,1.8142,0.0929,-0.1513,1.8636,0.0879,-0.1898,1.8688,0.0744,0.1498,1.8158,0.0573,0.1671,1.8547,0.0513,0.1759,1.8705,0.0023,0.1887,1.9152,0.0072,0.2055,1.9658,0.0602,0.1876,1.906,0.0415,0.2136,1.9741,0.0934,0.1984,1.9449,0.1396,0.1691,1.8649,0.1695,0.155,1.8152,0.0942,0.1849,1.8581,0.0898,0.1548,1.8626,-0.1323,-0.0069,1.7608,-0.1833,-0.005,1.8325,-0.1989,0.0082,1.8815,-0.3005,0.0029,1.9614,-0.1984,-0.0089,1.9305,-0.3631,-0.0006,2.0784,-0.2095,0.0091,1.996,-0.3473,-0.0017,2.2209,-0.1644,-0.0086,2.0361,-0.241,0.004,2.2689,-0.1172,0.0076,2.0729,-0.0406,-0.0059,2.1154,-0.0234,-0.0061,2.0208,0.0585,0.0075,2.0358,0.0777,0.0042,1.913,0.1258,-0.0086,1.843,0.1614,-0.0019,1.759,-0.0713,0.0515,1.892,-0.0848,-0.0473,1.906,-0.1069,-0.1781,1.688,-0.1412,-0.1969,1.7329,-0.1516,-0.1998,1.7635,-0.2131,-0.2181,1.8132,-0.1527,-0.2196,1.7942,-0.2575,-0.2548,1.8952,-0.1559,-0.2227,1.8299,-0.2485,-0.2822,1.9795,-0.1299,-0.2461,1.8634,-0.1761,-0.2888,1.9948,-0.1033,-0.2451,1.891,-0.0506,-0.2574,1.9045,-0.0427,-0.2406,1.8499,0.0085,-0.2384,1.866,0.0204,-0.2064,1.7833,0.0535,-0.1988,1.7394,0.0759,-0.1784,1.6868,-0.0711,-0.1737,1.7701,-0.0795,-0.2388,1.7789,-0.0965,0.1729,1.6893,-0.131,0.2051,1.7561,-0.1335,0.2129,1.7832,-0.2329,0.2409,1.8777,-0.2062,0.2653,1.9327,-0.1197,0.2379,1.8428,-0.1672,0.2832,1.9802,-0.0515,0.2453,1.8897,0.0114,0.2089,1.7735,0.0651,0.1802,1.6884,-0.0641,0.2314,1.7619,-0.0716,0.1797,1.7697,-0.3408,-0.012,1.6406,-0.413,0.005,1.739,-0.4209,0.0107,1.8062,-0.5886,-0.0078,1.9362,-0.4227,-0.0087,1.8734,-0.6428,0.01,2.048,-0.465,0.0061,1.9952,-0.601,-0.0116,2.2221,-0.3979,-0.0031,2.0304,-0.4949,0.0124,2.3648,-0.2994,-0.0001,2.0304,-0.243,-0.0124,2.1773,-0.1717,0.0033,1.9808,-0.0828,0.0115,2.0111,-0.0466,-0.0063,1.8494,0.0176,-0.0099,1.7534,0.0562,0.0088,1.6382,-0.2551,0.0706,1.8206,-0.2735,-0.0648,1.8398,-0.3816,-0.0007,1.8597,-0.3552,-0.0501,1.8719,-0.3772,-0.0502,1.8308,-0.5187,-0.0719,1.9332,-0.5058,-0.1007,1.9427,-0.5196,-0.1008,1.917,-0.6582,-0.1085,2.0079,-0.6571,-0.1114,2.0092,-0.6587,-0.1114,2.0063,-0.3713,-0.0336,1.8542,-0.658,-0.1104,2.0078,-0.3468,0.0662,1.9619,-0.3486,0.0172,1.9922,-0.3761,0.0172,1.9542,-0.4721,0.1101,2.0529,-0.4695,0.0816,2.0691,-0.4866,0.0817,2.0455,-0.5948,0.1123,2.142,-0.5941,0.1095,2.1436,-0.5961,0.1095,2.1409,-0.3571,0.0336,1.9694,-0.595,0.1104,2.1422,-0.1866,-0.0038,1.9298,-0.1713,-0.0485,1.8967,-0.2165,-0.0485,1.9089,-0.1655,-0.0729,2.008,-0.1545,-0.1002,1.9932,-0.1826,-0.1003,2.0007,-0.1434,-0.1085,2.0898,-0.142,-0.1114,2.0888,-0.1452,-0.1113,2.0896,-0.1914,-0.0336,1.9118,-0.1435,-0.1104,2.0894,-0.2741,-0.2063,1.5743,-0.3076,-0.2177,1.6216,-0.3151,-0.2238,1.6538,-0.3901,-0.2525,1.7111,-0.3151,-0.2472,1.6861,-0.4229,-0.2708,1.7732,-0.3309,-0.2564,1.7388,-0.4089,-0.312,1.8647,-0.2994,-0.2714,1.7568,-0.3511,-0.3231,1.9203,-0.2596,-0.2696,1.7677,-0.2229,-0.2975,1.8215,-0.1986,-0.2633,1.7423,-0.1499,-0.2597,1.7511,-0.1339,-0.2382,1.6745,-0.1034,-0.2261,1.6285,-0.0814,-0.1976,1.5732,-0.2336,-0.1984,1.6607,-0.2426,-0.2668,1.6699,-0.2909,0.2013,1.5705,-0.3544,0.2287,1.6321,-0.3441,0.233,1.6741,-0.4684,0.2703,1.7797,-0.3572,0.2586,1.7162,-0.4935,0.3068,1.85,-0.3897,0.2752,1.7955,-0.4418,0.3161,1.8945,-0.355,0.3112,1.8533,-0.3842,0.3497,1.9761,-0.2694,0.2836,1.8205,-0.2623,0.3343,1.9329,-0.1783,0.2747,1.7552,-0.1541,0.2942,1.8367,-0.1238,0.2406,1.7012,-0.0662,0.2299,1.6411,-0.0584,0.2037,1.569,-0.2468,0.2848,1.6831,-0.2584,0.2045,1.6952,-0.5379,-0.0039,1.5283,-0.6385,0.0139,1.639,-0.6263,0.0003,1.7146,-0.8439,-0.014,1.8932,-0.6412,0.0032,1.7902,-0.884,0.0131,2.0026,-0.7036,-0.0066,1.9414,-0.8028,-0.0114,2.1235,-0.6334,0.0096,2.0118,-0.7054,0.0089,2.3023,-0.4862,-0.0119,1.96,-0.468,-0.0059,2.1773,-0.3319,0.0134,1.8757,-0.2721,0.0024,1.9788,-0.2213,-0.014,1.7632,-0.132,0.0012,1.6552,-0.1101,0.0137,1.5256,-0.4496,0.0794,1.7308,-0.4703,-0.0729,1.7524,-0.5919,-0.0006,1.7748,-0.5622,-0.0564,1.7886,-0.5869,-0.0564,1.7424,-0.7461,-0.0809,1.8574,-0.7317,-0.1133,1.8681,-0.7471,-0.1134,1.8393,-0.9031,-0.1221,1.9415,-0.9018,-0.1253,1.943,-0.9036,-0.1253,1.9397,-0.5803,-0.0378,1.7686,-0.9028,-0.1242,1.9414,-0.5527,0.0746,1.8897,-0.5549,0.0196,1.9234,-0.5856,0.0194,1.8812,-0.6937,0.1239,1.9921,-0.6907,0.0918,2.0104,-0.7101,0.0918,1.9837,-0.8318,0.1263,2.0924,-0.831,0.1231,2.0942,-0.8332,0.1231,2.0912,-0.5644,0.0378,1.8982,-0.832,0.1242,2.0926,-0.3725,-0.0044,1.8536,-0.3555,-0.0544,1.8166,-0.4062,-0.0546,1.8301,-0.3488,-0.0823,1.9415,-0.3363,-0.1128,1.9249,-0.368,-0.1129,1.9334,-0.3239,-0.1221,2.0336,-0.3223,-0.1253,2.0325,-0.3259,-0.1253,2.0335,-0.378,-0.0378,1.8334,-0.3241,-0.1242,2.0332,-0.48,-0.2288,1.4616,-0.5314,-0.24,1.5228,-0.5294,-0.2588,1.5646,-0.6456,-0.3035,1.6567,-0.5349,-0.2788,1.6064,-0.671,-0.3107,1.7171,-0.5688,-0.3089,1.6892,-0.6341,-0.3574,1.8017,-0.5284,-0.3162,1.7182,-0.579,-0.3803,1.9027,-0.4533,-0.3161,1.6986,-0.4369,-0.3598,1.8132,-0.3705,-0.292,1.6615,-0.3293,-0.3084,1.7012,-0.3019,-0.279,1.5915,-0.2566,-0.2523,1.5317,-0.239,-0.2157,1.4601,-0.43,-0.2215,1.5736,-0.4416,-0.3101,1.5855,-0.4568,0.2313,1.4637,-0.5159,0.2452,1.5169,-0.5094,0.2511,1.5532,-0.6069,0.2911,1.6407,-0.523,0.2777,1.5895,-0.643,0.3198,1.7278,-0.5378,0.2847,1.6415,-0.6012,0.3376,1.7578,-0.5131,0.3218,1.7132,-0.5321,0.338,1.7842,-0.4502,0.3095,1.702,-0.4259,0.3396,1.7574,-0.3677,0.2856,1.6233,-0.3438,0.3083,1.7077,-0.3209,0.2663,1.5765,-0.2651,0.254,1.5247,-0.2581,0.2226,1.4625,-0.4225,0.2988,1.5609,-0.4326,0.2295,1.5713,-0.7051,0.0097,1.3717,-0.8307,0.0098,1.4885,-0.8096,-0.0123,1.5683,-1.0387,-0.0067,1.7697,-0.8374,0.014,1.6481,-1.0947,0.0031,1.9241,-0.888,-0.0148,1.786,-0.9939,0.0008,1.9915,-0.8262,0.0146,1.9188,-0.8692,-0.0045,2.1099,-0.6691,-0.0134,1.865,-0.6438,0.008,2.0484,-0.4929,0.0114,1.7177,-0.448,-0.0109,1.8936,-0.3946,-0.0086,1.6196,-0.2789,0.0131,1.5056,-0.2681,0.0052,1.3688,-0.6235,0.0838,1.5854,-0.6454,-0.077,1.6082,-0.7739,-0.0006,1.6319,-0.7425,-0.0594,1.6463,-0.7686,-0.0596,1.5975,-0.9365,-0.0857,1.719,-0.9212,-0.1198,1.7306,-0.9376,-0.1197,1.7,-1.1022,-0.1288,1.8078,-1.101,-0.1322,1.8094,-1.1028,-0.1322,1.8059,-0.7616,-0.0399,1.6253,-1.102,-0.1311,1.8077,-0.7325,0.0784,1.7532,-0.7346,0.0205,1.789,-0.767,0.0206,1.7443,-0.8812,0.1307,1.8613,-0.8782,0.0969,1.8805,-0.8984,0.0971,1.8526,-1.027,0.1334,1.9671,-1.0262,0.13,1.969,-1.0285,0.13,1.9658,-0.7447,0.0399,1.7621,-1.0272,0.1311,1.9673,-0.5422,-0.0048,1.7149,-0.5243,-0.0574,1.676,-0.5777,-0.0576,1.6902,-0.5172,-0.0867,1.8079,-0.5041,-0.119,1.7904,-0.5372,-0.119,1.7993,-0.4909,-0.1289,1.905,-0.4892,-0.1322,1.9039,-0.493,-0.1322,1.9049,-0.548,-0.0399,1.6937,-0.4911,-0.1311,1.9046,-0.6685,-0.2198,1.3034,-0.7439,-0.2414,1.3765,-0.7317,-0.2733,1.4265,-0.8793,-0.3217,1.5518,-0.7472,-0.2799,1.4764,-0.9091,-0.3403,1.6354,-0.7858,-0.3298,1.5706,-0.8477,-0.3683,1.6882,-0.7447,-0.338,1.6393,-0.7792,-0.4001,1.785,-0.6429,-0.3419,1.6003,-0.6346,-0.3805,1.7338,-0.5348,-0.295,1.5227,-0.5061,-0.3436,1.6195,-0.47,-0.288,1.4586,-0.4016,-0.2479,1.3872,-0.3924,-0.2157,1.3016,-0.6161,-0.2198,1.4372,-0.6299,-0.3257,1.4515,-0.6432,0.2296,1.3057,-0.7082,0.2412,1.3703,-0.7121,0.2594,1.4144,-0.8103,0.3039,1.5028,-0.7237,0.2826,1.4585,-0.8736,0.3367,1.6332,-0.7262,0.2968,1.5047,-0.8416,0.3781,1.7013,-0.6966,0.3272,1.5903,-0.7346,0.3606,1.6968,-0.6452,0.341,1.6129,-0.5817,0.3499,1.6286,-0.5478,0.2964,1.5172,-0.4967,0.3251,1.5947,-0.476,0.2811,1.4428,-0.4127,0.2546,1.3797,-0.3934,0.2152,1.3041,-0.5998,0.3137,1.4239,-0.6121,0.2294,1.4365,-0.7479,0.0131,1.194,-0.8608,-0.0036,1.2985,-0.8541,-0.0122,1.3699,-1.031,0.0067,1.5319,-0.8782,0.0104,1.4413,-1.1142,-0.0094,1.7233,-0.8947,-0.008,1.5303,-1.0416,0.0115,1.7961,-0.8464,0.0051,1.6766,-0.8882,-0.0128,1.8168,-0.7386,-0.0018,1.6782,-0.6674,0.0133,1.7488,-0.5783,-0.0017,1.5169,-0.5176,-0.0128,1.6741,-0.4796,0.005,1.4158,-0.3714,0.0115,1.3138,-0.3533,-0.008,1.1914,-0.6787,0.075,1.3852,-0.6983,-0.0688,1.4056,-0.8132,-0.0005,1.4268,-0.785,-0.0534,1.4399,-0.8084,-0.0531,1.3964,-0.9588,-0.0764,1.5048,-0.9452,-0.107,1.5149,-0.9597,-0.1071,1.4877,-1.107,-0.1153,1.5842,-1.1059,-0.1183,1.5856,-1.1075,-0.1183,1.5825,-0.8022,-0.0357,1.4209,-1.1068,-0.1173,1.5841,-0.7761,0.0706,1.5353,-0.778,0.0182,1.5675,-0.8073,0.0182,1.5272,-0.9092,0.1173,1.632,-0.9066,0.0868,1.6491,-0.9248,0.0867,1.6241,-1.0397,0.1193,1.7268,-1.039,0.1163,1.7284,-1.0411,0.1163,1.7255,-0.7871,0.0357,1.5433,-1.0399,0.1173,1.7269,-0.6059,-0.004,1.5012,-0.5896,-0.0516,1.466,-0.6374,-0.0514,1.479,-0.5836,-0.0778,1.5842,-0.5719,-0.1065,1.5686,-0.6017,-0.1066,1.5766,-0.5601,-0.1153,1.6712,-0.5585,-0.1183,1.6701,-0.5619,-0.1183,1.6711,-0.6111,-0.0357,1.4821,-0.5602,-0.1173,1.6708,-0.6887,-0.2189,1.1285,-0.7445,-0.2428,1.1787,-0.7383,-0.2626,1.213,-0.8304,-0.286,1.2957,-0.7512,-0.2628,1.2473,-0.8645,-0.3197,1.3779,-0.7652,-0.2927,1.2965,-0.825,-0.3239,1.4062,-0.7418,-0.3076,1.3641,-0.7598,-0.342,1.4312,-0.6824,-0.3115,1.3536,-0.6594,-0.3218,1.4059,-0.6045,-0.2791,1.2792,-0.582,-0.3165,1.3589,-0.5603,-0.2645,1.235,-0.5076,-0.24,1.1861,-0.501,-0.2261,1.1273,-0.6563,-0.223,1.2203,-0.6658,-0.2957,1.2301,-0.7318,0.2221,1.1244,-0.7848,0.2398,1.1899,-0.7989,0.2677,1.2346,-0.8878,0.2987,1.3086,-0.8024,0.2755,1.2793,-0.9554,0.3328,1.4351,-0.804,0.3053,1.3273,-0.9403,0.3845,1.549,-0.7682,0.3124,1.3856,-0.8305,0.3822,1.5586,-0.73,0.3437,1.427,-0.6511,0.3392,1.4377,-0.6394,0.3015,1.3575,-0.5673,0.3246,1.3913,-0.5502,0.2825,1.2633,-0.4985,0.247,1.1995,-0.4676,0.2164,1.1228,-0.6814,0.3147,1.2442,-0.6938,0.2294,1.2569,-0.8289,0.0045,1.0529,-0.908,-0.0104,1.139,-0.9192,-0.0018,1.1978,-1.0405,0.0109,1.3055,-0.9296,-0.001,1.2566,-1.1283,-0.0106,1.4818,-0.9289,0.0037,1.3153,-1.0954,0.0097,1.5974,-0.8861,-0.0063,1.4172,-0.9478,-0.0081,1.5902,-0.8279,0.0083,1.4621,-0.7305,0.0059,1.4708,-0.7031,-0.0099,1.346,-0.6216,-0.0034,1.4257,-0.5988,0.0107,1.2356,-0.5214,0.0006,1.1516,-0.4899,-0.0109,1.0508,-0.7666,0.0617,1.2104,-0.7827,-0.0567,1.2272,-0.8773,-0.0005,1.2446,-0.8542,-0.0438,1.2553,-0.8734,-0.0438,1.2195,-0.9972,-0.0631,1.3089,-0.9859,-0.0882,1.3173,-0.998,-0.0881,1.2949,-1.1193,-0.0949,1.3743,-1.1183,-0.0974,1.3754,-1.1197,-0.0974,1.3729,-0.8683,-0.0294,1.2398,-1.1191,-0.0966,1.3742,-0.8467,0.0582,1.334,-0.8484,0.0152,1.3603,-0.8724,0.0151,1.3274,-0.9565,0.0963,1.4137,-0.9542,0.0715,1.4277,-0.9691,0.0715,1.4072,-1.0638,0.0983,1.4917,-1.0633,0.0958,1.493,-1.065,0.0958,1.4907,-0.8559,0.0294,1.3406,-1.064,0.0966,1.4918,-0.7067,-0.0036,1.3058,-0.6933,-0.0424,1.277,-0.7326,-0.0423,1.2877,-0.6882,-0.0641,1.3742,-0.6784,-0.0878,1.3613,-0.7032,-0.0878,1.368,-0.6689,-0.095,1.4459,-0.6676,-0.0974,1.445,-0.6704,-0.0974,1.4458,-0.7109,-0.0294,1.2902,-0.669,-0.0966,1.4456,-0.7992,-0.2208,0.9832,-0.8471,-0.2475,1.0308,-0.85,-0.2582,1.0634,-0.9223,-0.2735,1.1285,-0.8586,-0.2651,1.0959,-0.9689,-0.3205,1.2246,-0.8603,-0.2798,1.1299,-0.9454,-0.3271,1.2747,-0.8385,-0.3041,1.1929,-0.8665,-0.3376,1.2715,-0.8007,-0.3063,1.2096,-0.7539,-0.3083,1.2212,-0.7289,-0.2869,1.1391,-0.6913,-0.308,1.1962,-0.676,-0.2576,1.0843,-0.6293,-0.2428,1.0378,-0.6152,-0.2306,0.9821,-0.7672,-0.2234,1.0703,-0.7763,-0.2923,1.0796,-0.7947,0.2211,0.9849,-0.8251,0.2502,1.0545,-0.8373,0.2673,1.0827,-0.9209,0.2903,1.1589,-0.916,0.3199,1.2531,-0.8219,0.2881,1.1495,-0.8492,0.3325,1.2597,-0.7647,0.3107,1.2211,-0.6773,0.2541,1.0726,-0.6257,0.2292,0.9839,-0.7597,0.2835,1.0605,-0.7675,0.2296,1.0686,-1.0568,-0.003,0.8568,-1.1222,-0.0122,0.9302,-1.1301,-0.0025,0.9803,-1.231,0.0131,1.0725,-1.1377,0.001,1.0304,-1.3012,0.0022,1.2227,-1.1356,0.0073,1.0804,-1.2698,0.0245,1.3204,-1.0966,0.0034,1.1678,-1.1443,0.0089,1.3141,-1.0455,0.0175,1.2057,-0.9626,0.016,1.2134,-0.942,-0.0029,1.1062,-0.8708,0.0059,1.1751,-0.8562,0.0099,1.0125,-0.7921,-0.0021,0.9409,-0.7681,-0.0164,0.855,-0.9998,0.0524,0.991,-1.0131,-0.0479,1.0054,-1.0655,-0.195,0.8037,-1.1031,-0.2227,0.8629,-1.1062,-0.2325,0.887,-1.1833,-0.2552,0.9688,-1.1619,-0.2649,0.9939,-1.0991,-0.2626,0.9695,-1.1131,-0.2786,1.0203,-1.0389,-0.2631,0.9936,-0.9678,-0.2255,0.8784,-0.9348,-0.2032,0.8028,-1.0418,-0.197,0.8681,-1.0485,-0.2479,0.875,-1.0723,0.1836,0.8037,-1.0981,0.2059,0.8629,-1.1092,0.221,0.887,-1.1768,0.2411,0.9498,-1.1741,0.2642,1.0302,-1.0962,0.2387,0.9481,-1.1132,0.273,1.0302,-1.0481,0.2601,1.0089,-0.971,0.2097,0.8784,-0.9298,0.1887,0.8028,-1.0424,0.2355,0.8681,-1.049,0.1895,0.875,-1.3164,0.0352,0.7027,-1.3668,0.0352,0.7722,-1.3808,0.0507,0.8197,-1.473,0.0546,0.8966,-1.3808,0.04,0.8671,-1.5366,0.0511,1.0234,-1.3835,0.0584,0.9225,-1.5175,0.0635,1.1539,-1.3411,0.0439,0.9742,-1.4046,0.0633,1.1776,-1.2983,0.0635,1.017,-1.2158,0.0532,1.0379,-1.2069,0.0436,0.9533,-1.1268,0.0576,0.9783,-1.1135,0.0532,0.8502,-1.0649,0.0366,0.7824,-1.0335,0.0339,0.701,-1.2558,0.0953,0.8298,-1.2684,0.0003,0.8434,-1.592,0.097,0.5824,-1.6357,0.1077,0.648,-1.6453,0.119,0.6928,-1.7443,0.1131,0.7708,-1.6433,0.1049,0.7376,-1.7884,0.1225,0.8603,-1.6605,0.1235,0.8086,-1.7654,0.1202,0.9891,-1.616,0.1121,0.8347,-1.6795,0.1358,1.0611,-1.5625,0.1226,0.8535,-1.5052,0.1143,0.9221,-1.4791,0.1149,0.8169,-1.4094,0.1257,0.8282,-1.3921,0.1119,0.7216,-1.3523,0.1007,0.6576,-1.3241,0.1074,0.5808,-1.5311,0.1582,0.7024,-1.543,0.0686,0.7152,-1.6022,-0.0434,0.5462,-1.6252,-0.0617,0.5992,-1.6351,-0.0636,0.6207,-1.6955,-0.0862,0.6768,-1.6931,-0.1172,0.7487,-1.6235,-0.0871,0.6753,-1.6387,-0.1093,0.7486,-1.5805,-0.1072,0.7296,-1.5116,-0.0683,0.613,-1.4748,-0.0384,0.5454,-1.5754,-0.0386,0.6038,-1.5813,-0.0841,0.6099,-1.604,0.2513,0.5462,-1.6333,0.2754,0.5992,-1.6329,0.2793,0.6207,-1.7145,0.3041,0.7009,-1.6876,0.3201,0.7318,-1.6226,0.3011,0.6711,-1.6607,0.3339,0.7778,-1.5648,0.3046,0.7001,-1.5188,0.2792,0.613,-1.4779,0.2547,0.5454,-1.5789,0.2957,0.6038,-1.5848,0.2546,0.6099,-1.8738,0.1701,0.5162,-1.9208,0.185,0.5778,-1.9195,0.1859,0.6199,-2.0295,0.1789,0.7087,-1.9219,0.1807,0.6619,-2.055,0.1965,0.7714,-1.951,0.1884,0.7435,-2.0181,0.1858,0.8652,-1.9087,0.19,0.7692,-1.9562,0.2061,0.9647,-1.838,0.185,0.7554,-1.8118,0.1869,0.8647,-1.7573,0.1913,0.7214,-1.7099,0.1935,0.7534,-1.6878,0.1765,0.6469,-1.6465,0.1759,0.5868,-1.6293,0.1833,0.5147,-1.818,0.226,0.6289,-1.8292,0.1419,0.6409,-2.1746,0.2514,0.4803,-2.2285,0.2613,0.5378,-2.2187,0.2541,0.577,-2.3307,0.2542,0.6733,-2.2275,0.2617,0.6163,-2.3498,0.2696,0.7333,-2.2569,0.2567,0.6933,-2.3022,0.262,0.7845,-2.2208,0.2705,0.7383,-2.2481,0.2735,0.8708,-2.1426,0.2556,0.7081,-2.1322,0.2672,0.8193,-2.0619,0.2673,0.6561,-2.0335,0.2624,0.7215,-2.0101,0.2503,0.6022,-1.9619,0.2573,0.5462,-1.9554,0.2575,0.4789,-2.1274,0.2977,0.5854,-2.1378,0.2192,0.5966,-2.1941,0.1439,0.4559,-2.2197,0.1316,0.5023,-2.2194,0.1215,0.5212,-2.2909,0.0926,0.5915,-2.2673,0.0871,0.6186,-2.2104,0.1087,0.5654,-2.2437,0.0701,0.6589,-2.1597,0.0935,0.5908,-2.1194,0.1262,0.5144,-2.0835,0.1473,0.4552,-2.1721,0.1465,0.5064,-2.1772,0.1066,0.5118,-2.1915,0.3626,0.4559,-2.2219,0.3749,0.5023,-2.2228,0.3794,0.5212,-2.2863,0.4088,0.5888,-2.266,0.4146,0.6024,-2.2174,0.4032,0.5852,-2.2317,0.4196,0.6298,-2.1681,0.4142,0.6003,-2.1158,0.3816,0.5144,-2.0894,0.3555,0.4552,-2.1732,0.3971,0.5064,-2.1784,0.3611,0.5118,-2.4594,0.3296,0.46,-2.5159,0.3303,0.5133,-2.5058,0.3225,0.5497,-2.6054,0.3316,0.6408,-2.5178,0.3373,0.5861,-2.6317,0.3372,0.7167,-2.5364,0.3268,0.6456,-2.5854,0.3402,0.7457,-2.5073,0.3431,0.7107,-2.5233,0.3375,0.7905,-2.4385,0.3303,0.6897,-2.421,0.3442,0.7647,-2.3596,0.3364,0.6179,-2.3359,0.3306,0.701,-2.3161,0.3272,0.5731,-2.2636,0.3338,0.5211,-2.2605,0.3253,0.4587,-2.42,0.3674,0.5575,-2.4297,0.2946,0.5679,-2.7591,0.4154,0.4584,-2.81,0.4095,0.5074,-2.8068,0.408,0.5408,-2.8858,0.4209,0.6153,-2.8167,0.4196,0.5743,-2.9236,0.4169,0.7071,-2.822,0.4139,0.6146,-2.8899,0.4293,0.7436,-2.7973,0.4224,0.6832,-2.816,0.4178,0.7502,-2.7487,0.4206,0.6868,-2.7118,0.4284,0.7157,-2.676,0.4156,0.6111,-2.6437,0.4147,0.6829,-2.6301,0.4174,0.5624,-2.5812,0.4172,0.5146,-2.5736,0.4051,0.4572,-2.7239,0.449,0.548,-2.7327,0.382,0.5576,-2.7926,0.3347,0.442,-2.8184,0.3167,0.4815,-2.8192,0.309,0.4976,-2.8734,0.2925,0.5552,-2.856,0.2892,0.5668,-2.8146,0.29,0.5521,-2.8268,0.2766,0.5902,-2.7726,0.29,0.565,-2.7281,0.3149,0.4919,-2.7055,0.3291,0.4414,-2.777,0.3331,0.485,-2.7814,0.2991,0.4895,-2.7988,0.4866,0.442,-2.8167,0.5002,0.4815,-2.8242,0.5105,0.4976,-2.8682,0.5249,0.5391,-2.8669,0.5392,0.5909,-2.816,0.523,0.5412,-2.8247,0.5441,0.589,-2.7841,0.5383,0.5803,-2.7309,0.5032,0.4919,-2.7048,0.4885,0.4414,-2.7793,0.5206,0.485,-2.7837,0.4899,0.4895,-3.049,0.4907,0.4713,-3.0886,0.4852,0.5159,-3.0935,0.4912,0.5463,-3.1546,0.5006,0.602,-3.098,0.4931,0.5767,-3.1973,0.494,0.6933,-3.0967,0.4971,0.6071,-3.1785,0.5075,0.7531,-3.073,0.4946,0.6598,-3.1022,0.4981,0.7494,-3.0421,0.5033,0.6831,-2.9916,0.5023,0.6876,-2.9794,0.4909,0.623,-2.9359,0.4963,0.6643,-2.9271,0.4987,0.5658,-2.8883,0.4913,0.5224,-2.8736,0.4827,0.4702,-3.0143,0.5244,0.5528,-3.0224,0.4636,0.5615,-3.3331,0.5361,0.512,-3.3621,0.5377,0.5793,-3.3741,0.5466,0.6066,-3.4464,0.55,0.6774,-3.4414,0.5468,0.7635,-3.3582,0.5448,0.6826,-3.3693,0.5557,0.7599,-3.3019,0.5512,0.7477,-3.2152,0.5376,0.5969,-3.1742,0.5388,0.5111,-3.2982,0.5708,0.5852,-3.3055,0.5162,0.593,-3.5625,0.5371,0.5868,-3.586,0.5442,0.6461,-3.5945,0.5502,0.6702,-3.6655,0.5482,0.7373,-3.656,0.5487,0.8156,-3.579,0.5504,0.725,-3.6018,0.5572,0.826,-3.5265,0.5485,0.785,-3.4599,0.5423,0.6616,-3.4177,0.5452,0.586,-3.5298,0.57,0.6513,-3.5362,0.5219,0.6582,-3.7748,0.4907,0.6903,-3.7979,0.499,0.7412,-3.8002,0.4994,0.7619,-3.8713,0.4972,0.8314,-3.8516,0.5017,0.8789,-3.7875,0.5031,0.8065,-3.8181,0.505,0.9106,-3.7355,0.4975,0.8459,-3.6893,0.4974,0.7545,-3.6509,0.4972,0.6896,-3.7474,0.5181,0.7457,-3.7529,0.4767,0.7516,-3.9214,0.4008,0.7883,-3.945,0.4059,0.8303,-3.9431,0.4027,0.8474,-4.007,0.404,0.9135,-3.9828,0.4094,0.9307,-3.9344,0.4082,0.8903,-3.9617,0.4075,0.9706,-3.8864,0.4048,0.9084,-3.8527,0.4061,0.8413,-3.823,0.4018,0.7876,-3.901,0.4209,0.8339,-3.9055,0.3867,0.8388,-4.0307,0.2837,0.8501,-4.0512,0.2846,0.8826,-4.0494,0.2818,0.8957,-4.0973,0.286,0.9476,-4.0781,0.2893,0.9524,-4.0441,0.286,0.9362,-4.06,0.2859,0.9818,-4.0066,0.2871,0.9441,-3.9778,0.286,0.891,-3.9581,0.2805,0.8497,-4.0165,0.2973,0.8854,-4.02,0.271,0.8891,-0.2787,-0.0039,1.8469,-0.3182,-0.0055,1.8992,-0.3271,-0.0058,1.9349,-0.4142,-0.0256,1.9995,-0.3288,-0.0242,1.9706,-0.4515,-0.0306,2.0658,-0.3501,-0.0237,2.0305,-0.4388,-0.0566,2.1655,-0.3157,-0.0353,2.0498,-0.3795,-0.0565,2.2308,-0.2702,-0.0314,2.0591,-0.2347,-0.0508,2.1231,-0.2015,-0.029,2.0318,-0.1495,-0.0239,2.0425,-0.1279,-0.0176,1.9578,-0.092,-0.0137,1.9068,-0.0659,0.006,1.8456,-0.2377,0.0239,1.9425,-0.248,-0.0497,1.9527,-0.0955,-0.0034,1.9997,-0.1332,-0.0025,2.0444,-0.1347,-0.0085,2.0749,-0.2197,-0.0278,2.1395,-0.1389,-0.019,2.1054,-0.2418,-0.025,2.1849,-0.1648,-0.0265,2.1647,-0.2205,-0.0477,2.2529,-0.1356,-0.0294,2.1834,-0.1814,-0.0489,2.3251,-0.0834,-0.0308,2.1733,-0.0708,-0.0469,2.2527,-0.0228,-0.0208,2.1486,0.0097,-0.0243,2.1719,0.0319,-0.0197,2.0945,0.0653,-0.0105,2.0509,0.082,0.0064,1.9986,-0.0616,0.0191,2.0815,-0.0704,-0.0438,2.0902,-0.0616,0.1201,1.9852,-0.1046,0.1389,2.0514,-0.1035,0.1381,2.0783,-0.2128,0.1587,2.1832,-0.1758,0.1714,2.2075,-0.0956,0.1587,2.1472,-0.1481,0.1785,2.2713,-0.0217,0.1584,2.1738,0.0397,0.1424,2.0686,0.0928,0.1207,1.9842,-0.0355,0.1635,2.0571,-0.0432,0.1111,2.0648,0.0797,0.0015,2.0999,0.0403,-0.0038,2.1637,0.0402,-0.0134,2.1896,-0.0638,-0.0344,2.2878,-0.0316,-0.0336,2.3208,0.049,-0.0193,2.2519,-0.0031,-0.0478,2.3785,0.118,-0.0326,2.284,0.178,-0.0077,2.1804,0.2309,0.005,2.099,0.106,0.0177,2.1693,0.0985,-0.0358,2.1767,0.2623,0.0038,2.1748,0.2254,-0.0042,2.2283,0.227,-0.0139,2.25,0.1389,-0.0282,2.3364,0.1708,-0.0241,2.3476,0.2318,-0.02,2.3114,0.1936,-0.0404,2.3998,0.2929,-0.0247,2.3271,0.3439,-0.0057,2.2422,0.3843,0.0013,2.174,0.282,0.0146,2.2329,0.2758,-0.0301,2.2391,0.2828,0.0757,2.1649,0.2493,0.0821,2.2119,0.2483,0.0832,2.231,0.1784,0.1034,2.3016,0.2006,0.1077,2.3124,0.2505,0.0987,2.295,0.2312,0.109,2.3443,0.301,0.1065,2.3086,0.3561,0.0871,2.2242,0.3865,0.0688,2.1642,0.2987,0.1034,2.216,0.2932,0.0662,2.2215,0.399,0.0045,2.231,0.3678,-0.0054,2.2744,0.368,-0.0123,2.2921,0.3007,-0.0203,2.3598,0.3239,-0.0185,2.3669,0.3703,-0.0198,2.3493,0.3484,-0.0306,2.4018,0.4186,-0.0188,2.3601,0.4661,-0.0055,2.2858,0.4954,-0.001,2.2303,0.4139,0.0119,2.2782,0.4088,-0.0245,2.2833,0.4889,0.0034,2.2475,0.4651,-0.0061,2.282,0.4628,-0.0093,2.2959,0.4152,-0.0136,2.3439,0.4274,-0.0162,2.3578,0.4645,-0.0176,2.3439,0.4546,-0.0215,2.3739,0.4991,-0.0152,2.3575,0.5434,-0.006,2.291,0.5649,-0.0015,2.247,0.5007,0.0093,2.2849,0.4967,-0.0195,2.2889,0.4953,0.0504,2.2446,0.4777,0.0544,2.2749,0.4723,0.0596,2.2872,0.4365,0.0692,2.3216,0.4383,0.0727,2.3514,0.4753,0.0659,2.3264,0.4702,0.075,2.3523,0.5002,0.0748,2.3497,0.545,0.0567,2.2828,0.5646,0.0486,2.2441,0.5072,0.0702,2.2776,0.5036,0.0461,2.2811,0.5207,0.0016,2.2527,0.5052,-0.0053,2.2779,0.5015,-0.0057,2.2881,0.4707,-0.0085,2.3182,0.4741,-0.014,2.3387,0.5035,-0.0129,2.3219,0.4991,-0.0139,2.3419,0.5253,-0.0121,2.3384,0.5616,-0.0057,2.2845,0.5774,-0.0007,2.2524,0.5301,0.0068,2.2801,0.5272,-0.0143,2.283],
 vr:[[0,608],[608,1114],[1114,1390],[1390,1902],[1902,2178],[2178,2792],[2792,3794]],
 fr:[[0,376],[376,790],[790,1036],[1036,1452],[1452,1698],[1698,2050],[2050,3688]],
 f:[[18,19,1,0,0],[19,20,2,1,0],[20,21,3,2,1],[21,22,4,3,1],[22,23,5,4,0],[23,24,6,5,2],[24,25,7,6,1],[25,26,8,7,2],[26,27,9,8,1],[27,28,10,9,0],[28,29,11,10,3],[29,30,12,11,0],[30,31,13,12,1],[31,32,14,13,0],[32,33,15,14,3],[33,34,16,15,3],[34,35,17,16,1],[35,18,0,17,3],[36,37,19,18,0],[37,38,20,19,2],[38,39,21,20,1],[39,40,22,21,1],[40,41,23,22,1],[41,42,24,23,3],[42,43,25,24,1],[43,44,26,25,3],[44,45,27,26,0],[45,46,28,27,2],[46,47,29,28,1],[47,48,30,29,3],[48,49,31,30,1],[49,50,32,31,3],[50,51,33,32,1],[51,52,34,33,1],[52,53,35,34,1],[53,36,18,35,1],[54,55,37,36,2],[55,56,38,37,3],[56,57,39,38,1],[57,58,40,39,3],[58,59,41,40,3],[59,60,42,41,1],[60,61,43,42,3],[61,62,44,43,3],[62,63,45,44,3],[63,64,46,45,1],[64,65,47,46,0],[65,66,48,47,3],[66,67,49,48,1],[67,68,50,49,1],[68,69,51,50,1],[69,70,52,51,2],[70,71,53,52,1],[71,54,36,53,3],[72,73,55,54,3],[73,74,56,55,3],[74,75,57,56,0],[75,76,58,57,3],[76,77,59,58,0],[77,78,60,59,2],[78,79,61,60,2],[79,80,62,61,1],[80,81,63,62,2],[81,82,64,63,3],[82,83,65,64,2],[83,84,66,65,0],[84,85,67,66,0],[85,86,68,67,3],[86,87,69,68,3],[87,88,70,69,3],[88,89,71,70,0],[89,72,54,71,3],[90,91,73,72,1],[91,92,74,73,3],[92,93,75,74,0],[93,94,76,75,3],[94,95,77,76,1],[95,96,78,77,3],[96,97,79,78,1],[97,98,80,79,2],[98,99,81,80,0],[99,100,82,81,3],[100,101,83,82,3],[101,102,84,83,1],[102,103,85,84,3],[103,104,86,85,2],[104,105,87,86,1],[105,106,88,87,2],[106,107,89,88,2],[107,90,72,89,3],[108,109,91,90,1],[109,110,92,91,3],[110,111,93,92,1],[111,112,94,93,3],[112,113,95,94,1],[113,114,96,95,0],[114,115,97,96,1],[115,116,98,97,2],[116,117,99,98,3],[117,118,100,99,2],[118,119,101,100,0],[119,120,102,101,3],[120,121,103,102,3],[121,122,104,103,3],[122,123,105,104,3],[123,124,106,105,3],[124,125,107,106,1],[125,108,90,107,0],[126,127,109,108,0],[127,128,110,109,1],[128,129,111,110,0],[129,130,112,111,3],[130,131,113,112,3],[131,132,114,113,1],[132,133,115,114,3],[133,134,116,115,1],[134,135,117,116,3],[135,136,118,117,2],[136,137,119,118,2],[137,138,120,119,0],[138,139,121,120,3],[139,140,122,121,2],[140,141,123,122,2],[141,142,124,123,3],[142,143,125,124,3],[143,126,108,125,2],[144,145,127,126,3],[145,146,128,127,1],[146,147,129,128,2],[147,148,130,129,1],[148,149,131,130,1],[149,150,132,131,3],[150,151,133,132,1],[151,152,134,133,1],[152,153,135,134,2],[153,154,136,135,0],[154,155,137,136,3],[155,156,138,137,0],[156,157,139,138,3],[157,158,140,139,0],[158,159,141,140,3],[159,160,142,141,3],[160,161,143,142,3],[161,144,126,143,2],[162,163,145,144,0],[163,164,146,145,0],[164,165,147,146,1],[165,166,148,147,1],[166,167,149,148,1],[167,168,150,149,3],[168,169,151,150,0],[169,170,152,151,0],[170,171,153,152,3],[171,172,154,153,1],[172,173,155,154,0],[173,174,156,155,2],[174,175,157,156,0],[175,176,158,157,1],[176,177,159,158,3],[177,178,160,159,3],[178,179,161,160,0],[179,162,144,161,2],[180,181,163,162,1],[181,182,164,163,3],[182,183,165,164,1],[183,184,166,165,0],[184,185,167,166,3],[185,186,168,167,0],[186,187,169,168,2],[187,188,170,169,1],[188,189,171,170,3],[189,190,172,171,2],[190,191,173,172,3],[191,192,174,173,1],[192,193,175,174,0],[193,194,176,175,0],[194,195,177,176,0],[195,196,178,177,1],[196,197,179,178,2],[197,180,162,179,1],[198,199,181,180,0],[199,200,182,181,1],[200,201,183,182,3],[201,202,184,183,1],[202,203,185,184,2],[203,204,186,185,2],[204,205,187,186,0],[205,206,188,187,0],[206,207,189,188,3],[207,208,190,189,0],[208,209,191,190,2],[209,210,192,191,0],[210,211,193,192,0],[211,212,194,193,1],[212,213,195,194,1],[213,214,196,195,0],[214,215,197,196,1],[215,198,180,197,1],[216,217,199,198,3],[217,218,200,199,1],[218,219,201,200,1],[219,220,202,201,2],[220,221,203,202,3],[221,222,204,203,2],[222,223,205,204,3],[223,224,206,205,1],[224,225,207,206,3],[225,226,208,207,3],[226,227,209,208,3],[227,228,210,209,2],[228,229,211,210,0],[229,230,212,211,2],[230,231,213,212,0],[231,232,214,213,1],[232,233,215,214,0],[233,216,198,215,1],[234,0,1,4],[234,1,2,4],[234,2,3,4],[234,3,4,4],[234,4,5,4],[234,5,6,4],[234,6,7,4],[234,7,8,4],[234,8,9,4],[234,9,10,4],[234,10,11,4],[234,11,12,4],[234,12,13,4],[234,13,14,4],[234,14,15,4],[234,15,16,4],[234,16,17,4],[234,17,0,4],[217,216,235,4],[218,217,235,4],[219,218,235,4],[220,219,235,4],[221,220,235,4],[222,221,235,4],[223,222,235,4],[224,223,235,4],[225,224,235,4],[226,225,235,4],[227,226,235,4],[228,227,235,4],[229,228,235,4],[230,229,235,4],[231,230,235,4],[232,231,235,4],[233,232,235,4],[216,233,235,4],[239,241,238,236,3],[241,240,237,238,5],[245,247,244,242,2],[247,246,243,244,6],[251,253,250,248,3],[253,252,249,250,1],[257,259,256,254,2],[259,258,255,256,2],[263,265,262,260,3],[265,264,261,262,2],[269,271,268,266,2],[271,270,267,268,6],[275,277,274,272,2],[277,276,273,274,6],[281,283,280,278,3],[283,282,279,280,5],[287,289,286,284,3],[289,288,285,286,5],[293,295,292,290,0],[295,294,291,292,1],[299,301,298,296,5],[301,300,297,298,5],[305,307,304,302,0],[307,306,303,304,5],[311,313,310,308,0],[313,312,309,310,6],[317,319,316,314,3],[319,318,315,316,5],[323,325,322,320,0],[325,324,321,322,1],[329,331,328,326,5],[331,330,327,328,6],[335,337,334,332,5],[337,336,333,334,6],[341,343,340,338,5],[343,342,339,340,5],[347,349,346,344,2],[349,348,345,346,2],[353,355,352,350,3],[355,354,351,352,5],[359,361,358,356,2],[361,360,357,358,1],[365,367,364,362,3],[367,366,363,364,2],[371,373,370,368,0],[373,372,369,370,2],[377,379,376,374,3],[379,378,375,376,1],[383,385,382,380,3],[385,384,381,382,6],[389,391,388,386,5],[391,390,387,388,5],[395,397,394,392,3],[397,396,393,394,1],[401,403,400,398,3],[403,402,399,400,1],[407,409,406,404,0],[409,408,405,406,1],[413,415,412,410,3],[415,414,411,412,5],[419,421,418,416,0],[421,420,417,418,6],[425,427,424,422,0],[427,426,423,424,2],[431,433,430,428,3],[433,432,429,430,2],[437,439,436,434,0],[439,438,435,436,5],[443,445,442,440,0],[445,444,441,442,5],[449,451,448,446,0],[451,450,447,448,2],[455,457,454,452,3],[457,456,453,454,6],[461,463,460,458,5],[463,462,459,460,6],[467,469,466,464,2],[469,468,465,466,6],[473,475,472,470,5],[475,474,471,472,2],[479,481,478,476,2],[481,480,477,478,6],[485,487,484,482,5],[487,486,483,484,5],[491,493,490,488,3],[493,492,489,490,1],[497,499,496,494,0],[499,498,495,496,5],[503,505,502,500,5],[505,504,501,502,1],[509,511,508,506,2],[511,510,507,508,5],[515,517,514,512,3],[517,516,513,514,5],[521,523,520,518,3],[523,522,519,520,2],[527,529,526,524,2],[529,528,525,526,5],[533,535,532,530,3],[535,534,531,532,1],[539,541,538,536,0],[541,540,537,538,6],[545,547,544,542,0],[547,546,543,544,2],[551,553,550,548,5],[553,552,549,550,2],[557,559,556,554,0],[559,558,555,556,2],[563,565,562,560,0],[565,564,561,562,5],[569,571,568,566,5],[571,570,567,568,1],[575,577,574,572,0],[577,576,573,574,2],[581,583,580,578,0],[583,582,579,580,1],[587,589,586,584,2],[589,588,585,586,2],[593,595,592,590,5],[595,594,591,592,1],[599,601,598,596,5],[601,600,597,598,6],[605,607,604,602,5],[607,606,603,604,6],[622,623,609,608,2],[623,624,610,609,0],[624,625,611,610,0],[625,626,612,611,0],[626,627,613,612,0],[627,628,614,613,3],[628,629,615,614,2],[629,630,616,615,3],[630,631,617,616,2],[631,632,618,617,1],[632,633,619,618,3],[633,634,620,619,0],[634,635,621,620,1],[635,622,608,621,0],[636,637,623,622,0],[637,638,624,623,3],[638,639,625,624,3],[639,640,626,625,1],[640,641,627,626,0],[641,642,628,627,2],[642,643,629,628,1],[643,644,630,629,0],[644,645,631,630,2],[645,646,632,631,0],[646,647,633,632,2],[647,648,634,633,0],[648,649,635,634,1],[649,636,622,635,3],[650,651,637,636,0],[651,652,638,637,2],[652,653,639,638,3],[653,654,640,639,2],[654,655,641,640,0],[655,656,642,641,1],[656,657,643,642,3],[657,658,644,643,3],[658,659,645,644,1],[659,660,646,645,1],[660,661,647,646,3],[661,662,648,647,1],[662,663,649,648,0],[663,650,636,649,0],[664,665,651,650,1],[665,666,652,651,0],[666,667,653,652,0],[667,668,654,653,2],[668,669,655,654,0],[669,670,656,655,0],[670,671,657,656,1],[671,672,658,657,2],[672,673,659,658,0],[673,674,660,659,2],[674,675,661,660,0],[675,676,662,661,2],[676,677,663,662,0],[677,664,650,663,3],[678,679,665,664,1],[679,680,666,665,1],[680,681,667,666,1],[681,682,668,667,1],[682,683,669,668,1],[683,684,670,669,0],[684,685,671,670,0],[685,686,672,671,0],[686,687,673,672,1],[687,688,674,673,0],[688,689,675,674,0],[689,690,676,675,0],[690,691,677,676,0],[691,678,664,677,1],[692,693,679,678,1],[693,694,680,679,1],[694,695,681,680,2],[695,696,682,681,3],[696,697,683,682,2],[697,698,684,683,3],[698,699,685,684,1],[699,700,686,685,1],[700,701,687,686,1],[701,702,688,687,0],[702,703,689,688,0],[703,704,690,689,2],[704,705,691,690,0],[705,692,678,691,3],[706,707,693,692,0],[707,708,694,693,3],[708,709,695,694,0],[709,710,696,695,1],[710,711,697,696,3],[711,712,698,697,0],[712,713,699,698,3],[713,714,700,699,1],[714,715,701,700,0],[715,716,702,701,0],[716,717,703,702,3],[717,718,704,703,1],[718,719,705,704,3],[719,706,692,705,1],[720,608,609,4],[720,609,610,4],[720,610,611,4],[720,611,612,4],[720,612,613,4],[720,613,614,4],[720,614,615,4],[720,615,616,4],[720,616,617,4],[720,617,618,4],[720,618,619,4],[720,619,620,4],[720,620,621,4],[720,621,608,4],[707,706,721,4],[708,707,721,4],[709,708,721,4],[710,709,721,4],[711,710,721,4],[712,711,721,4],[713,712,721,4],[714,713,721,4],[715,714,721,4],[716,715,721,4],[717,716,721,4],[718,717,721,4],[719,718,721,4],[706,719,721,4],[725,727,724,722,0],[727,726,723,724,5],[731,733,730,728,0],[733,732,729,730,1],[737,739,736,734,2],[739,738,735,736,6],[743,745,742,740,5],[745,744,741,742,1],[749,751,748,746,2],[751,750,747,748,2],[755,757,754,752,3],[757,756,753,754,2],[761,763,760,758,3],[763,762,759,760,1],[767,769,766,764,2],[769,768,765,766,5],[773,775,772,770,2],[775,774,771,772,5],[779,781,778,776,0],[781,780,777,778,1],[785,787,784,782,0],[787,786,783,784,6],[791,793,790,788,5],[793,792,789,790,2],[797,799,796,794,3],[799,798,795,796,2],[803,805,802,800,2],[805,804,801,802,2],[809,811,808,806,2],[811,810,807,808,6],[815,817,814,812,2],[817,816,813,814,2],[821,823,820,818,0],[823,822,819,820,6],[827,829,826,824,3],[829,828,825,826,2],[833,835,832,830,5],[835,834,831,832,6],[839,841,838,836,3],[841,840,837,838,6],[845,847,844,842,3],[847,846,843,844,5],[851,853,850,848,0],[853,852,849,850,2],[857,859,856,854,3],[859,858,855,856,5],[863,865,862,860,0],[865,864,861,862,6],[869,871,868,866,5],[871,870,867,868,1],[875,877,874,872,3],[877,876,873,874,6],[881,883,880,878,3],[883,882,879,880,1],[887,889,886,884,5],[889,888,885,886,6],[893,895,892,890,2],[895,894,891,892,5],[899,901,898,896,0],[901,900,897,898,1],[905,907,904,902,3],[907,906,903,904,5],[911,913,910,908,3],[913,912,909,910,6],[917,919,916,914,0],[919,918,915,916,1],[923,925,922,920,2],[925,924,921,922,1],[936,937,927,926,1],[937,938,928,927,3],[938,939,929,928,1],[939,940,930,929,0],[940,941,931,930,1],[941,942,932,931,2],[942,943,933,932,0],[943,944,934,933,3],[944,945,935,934,2],[945,936,926,935,1],[946,947,937,936,0],[947,948,938,937,2],[948,949,939,938,3],[949,950,940,939,1],[950,951,941,940,1],[951,952,942,941,1],[952,953,943,942,0],[953,954,944,943,1],[954,955,945,944,3],[955,946,936,945,1],[956,957,947,946,2],[957,958,948,947,2],[958,959,949,948,3],[959,960,950,949,2],[960,961,951,950,2],[961,962,952,951,1],[962,963,953,952,1],[963,964,954,953,0],[964,965,955,954,1],[965,956,946,955,1],[966,967,957,956,0],[967,968,958,957,3],[968,969,959,958,1],[969,970,960,959,1],[970,971,961,960,3],[971,972,962,961,0],[972,973,963,962,0],[973,974,964,963,2],[974,975,965,964,1],[975,966,956,965,0],[976,926,927,4],[976,927,928,4],[976,928,929,4],[976,929,930,4],[976,930,931,4],[976,931,932,4],[976,932,933,4],[976,933,934,4],[976,934,935,4],[976,935,926,4],[967,966,977,4],[968,967,977,4],[969,968,977,4],[970,969,977,4],[971,970,977,4],[972,971,977,4],[973,972,977,4],[974,973,977,4],[975,974,977,4],[966,975,977,4],[984,985,979,978,0],[985,986,980,979,0],[986,987,981,980,1],[987,988,982,981,0],[988,989,983,982,1],[989,984,978,983,1],[990,991,985,984,1],[991,992,986,985,3],[992,993,987,986,0],[993,994,988,987,3],[994,995,989,988,0],[995,990,984,989,0],[996,978,979,4],[996,979,980,4],[996,980,981,4],[996,981,982,4],[996,982,983,4],[996,983,978,4],[991,990,997,4],[992,991,997,4],[993,992,997,4],[994,993,997,4],[995,994,997,4],[990,995,997,4],[1002,1003,999,998,6],[1003,1004,1000,999,6],[1004,1005,1001,1000,6],[1005,1002,998,1001,7],[1006,1007,1003,1002,6],[1007,1008,1004,1003,7],[1008,1009,1005,1004,6],[1009,1006,1002,1005,6],[1010,998,999,6],[1010,999,1000,6],[1010,1000,1001,6],[1010,1001,998,6],[1007,1006,1011,6],[1008,1007,1011,6],[1009,1008,1011,6],[1006,1009,1011,6],[1018,1019,1013,1012,1],[1019,1020,1014,1013,3],[1020,1021,1015,1014,0],[1021,1022,1016,1015,3],[1022,1023,1017,1016,3],[1023,1018,1012,1017,3],[1024,1025,1019,1018,1],[1025,1026,1020,1019,3],[1026,1027,1021,1020,1],[1027,1028,1022,1021,0],[1028,1029,1023,1022,0],[1029,1024,1018,1023,0],[1030,1012,1013,4],[1030,1013,1014,4],[1030,1014,1015,4],[1030,1015,1016,4],[1030,1016,1017,4],[1030,1017,1012,4],[1025,1024,1031,4],[1026,1025,1031,4],[1027,1026,1031,4],[1028,1027,1031,4],[1029,1028,1031,4],[1024,1029,1031,4],[1036,1037,1033,1032,6],[1037,1038,1034,1033,8],[1038,1039,1035,1034,6],[1039,1036,1032,1035,6],[1040,1041,1037,1036,8],[1041,1042,1038,1037,7],[1042,1043,1039,1038,6],[1043,1040,1036,1039,8],[1044,1032,1033,6],[1044,1033,1034,6],[1044,1034,1035,6],[1044,1035,1032,6],[1041,1040,1045,6],[1042,1041,1045,6],[1043,1042,1045,6],[1040,1043,1045,6],[1052,1053,1047,1046,0],[1053,1054,1048,1047,3],[1054,1055,1049,1048,3],[1055,1056,1050,1049,2],[1056,1057,1051,1050,1],[1057,1052,1046,1051,1],[1058,1059,1053,1052,3],[1059,1060,1054,1053,0],[1060,1061,1055,1054,0],[1061,1062,1056,1055,2],[1062,1063,1057,1056,1],[1063,1058,1052,1057,1],[1064,1046,1047,4],[1064,1047,1048,4],[1064,1048,1049,4],[1064,1049,1050,4],[1064,1050,1051,4],[1064,1051,1046,4],[1059,1058,1065,4],[1060,1059,1065,4],[1061,1060,1065,4],[1062,1061,1065,4],[1063,1062,1065,4],[1058,1063,1065,4],[1070,1071,1067,1066,6],[1071,1072,1068,1067,7],[1072,1073,1069,1068,6],[1073,1070,1066,1069,8],[1074,1075,1071,1070,7],[1075,1076,1072,1071,8],[1076,1077,1073,1072,8],[1077,1074,1070,1073,6],[1078,1066,1067,6],[1078,1067,1068,6],[1078,1068,1069,6],[1078,1069,1066,6],[1075,1074,1079,6],[1076,1075,1079,6],[1077,1076,1079,6],[1074,1077,1079,6],[1086,1087,1081,1080,2],[1087,1088,1082,1081,1],[1088,1089,1083,1082,1],[1089,1090,1084,1083,1],[1090,1091,1085,1084,1],[1091,1086,1080,1085,0],[1092,1093,1087,1086,1],[1093,1094,1088,1087,2],[1094,1095,1089,1088,1],[1095,1096,1090,1089,3],[1096,1097,1091,1090,0],[1097,1092,1086,1091,0],[1098,1080,1081,4],[1098,1081,1082,4],[1098,1082,1083,4],[1098,1083,1084,4],[1098,1084,1085,4],[1098,1085,1080,4],[1093,1092,1099,4],[1094,1093,1099,4],[1095,1094,1099,4],[1096,1095,1099,4],[1097,1096,1099,4],[1092,1097,1099,4],[1104,1105,1101,1100,7],[1105,1106,1102,1101,7],[1106,1107,1103,1102,7],[1107,1104,1100,1103,6],[1108,1109,1105,1104,6],[1109,1110,1106,1105,8],[1110,1111,1107,1106,6],[1111,1108,1104,1107,6],[1112,1100,1101,6],[1112,1101,1102,6],[1112,1102,1103,6],[1112,1103,1100,6],[1109,1108,1113,6],[1110,1109,1113,6],[1111,1110,1113,6],[1108,1111,1113,6],[1124,1125,1115,1114,1],[1125,1126,1116,1115,0],[1126,1127,1117,1116,2],[1127,1128,1118,1117,1],[1128,1129,1119,1118,3],[1129,1130,1120,1119,3],[1130,1131,1121,1120,0],[1131,1132,1122,1121,0],[1132,1133,1123,1122,0],[1133,1124,1114,1123,1],[1134,1135,1125,1124,1],[1135,1136,1126,1125,1],[1136,1137,1127,1126,1],[1137,1138,1128,1127,1],[1138,1139,1129,1128,1],[1139,1140,1130,1129,1],[1140,1141,1131,1130,3],[1141,1142,1132,1131,3],[1142,1143,1133,1132,0],[1143,1134,1124,1133,1],[1144,1145,1135,1134,3],[1145,1146,1136,1135,1],[1146,1147,1137,1136,2],[1147,1148,1138,1137,3],[1148,1149,1139,1138,1],[1149,1150,1140,1139,0],[1150,1151,1141,1140,3],[1151,1152,1142,1141,3],[1152,1153,1143,1142,2],[1153,1144,1134,1143,0],[1154,1155,1145,1144,2],[1155,1156,1146,1145,0],[1156,1157,1147,1146,2],[1157,1158,1148,1147,0],[1158,1159,1149,1148,1],[1159,1160,1150,1149,1],[1160,1161,1151,1150,3],[1161,1162,1152,1151,2],[1162,1163,1153,1152,3],[1163,1154,1144,1153,3],[1164,1165,1155,1154,3],[1165,1166,1156,1155,0],[1166,1167,1157,1156,1],[1167,1168,1158,1157,3],[1168,1169,1159,1158,2],[1169,1170,1160,1159,3],[1170,1171,1161,1160,3],[1171,1172,1162,1161,1],[1172,1173,1163,1162,1],[1173,1164,1154,1163,0],[1174,1175,1165,1164,3],[1175,1176,1166,1165,0],[1176,1177,1167,1166,0],[1177,1178,1168,1167,2],[1178,1179,1169,1168,2],[1179,1180,1170,1169,1],[1180,1181,1171,1170,1],[1181,1182,1172,1171,2],[1182,1183,1173,1172,3],[1183,1174,1164,1173,1],[1184,1185,1175,1174,0],[1185,1186,1176,1175,0],[1186,1187,1177,1176,1],[1187,1188,1178,1177,0],[1188,1189,1179,1178,2],[1189,1190,1180,1179,1],[1190,1191,1181,1180,1],[1191,1192,1182,1181,0],[1192,1193,1183,1182,0],[1193,1184,1174,1183,0],[1194,1114,1115,4],[1194,1115,1116,4],[1194,1116,1117,4],[1194,1117,1118,4],[1194,1118,1119,4],[1194,1119,1120,4],[1194,1120,1121,4],[1194,1121,1122,4],[1194,1122,1123,4],[1194,1123,1114,4],[1185,1184,1195,4],[1186,1185,1195,4],[1187,1186,1195,4],[1188,1187,1195,4],[1189,1188,1195,4],[1190,1189,1195,4],[1191,1190,1195,4],[1192,1191,1195,4],[1193,1192,1195,4],[1184,1193,1195,4],[1199,1201,1198,1196,2],[1201,1200,1197,1198,1],[1205,1207,1204,1202,3],[1207,1206,1203,1204,1],[1211,1213,1210,1208,3],[1213,1212,1209,1210,6],[1217,1219,1216,1214,2],[1219,1218,1215,1216,5],[1223,1225,1222,1220,0],[1225,1224,1221,1222,1],[1229,1231,1228,1226,2],[1231,1230,1227,1228,2],[1235,1237,1234,1232,0],[1237,1236,1233,1234,1],[1241,1243,1240,1238,2],[1243,1242,1239,1240,1],[1247,1249,1246,1244,5],[1249,1248,1245,1246,2],[1253,1255,1252,1250,3],[1255,1254,1251,1252,2],[1259,1261,1258,1256,0],[1261,1260,1257,1258,5],[1265,1267,1264,1262,5],[1267,1266,1263,1264,5],[1271,1273,1270,1268,2],[1273,1272,1269,1270,1],[1277,1279,1276,1274,0],[1279,1278,1275,1276,1],[1285,1286,1281,1280,1],[1286,1287,1282,1281,2],[1287,1288,1283,1282,0],[1288,1289,1284,1283,3],[1289,1285,1280,1284,3],[1290,1291,1286,1285,2],[1291,1292,1287,1286,1],[1292,1293,1288,1287,1],[1293,1294,1289,1288,2],[1294,1290,1285,1289,0],[1295,1280,1281,4],[1295,1281,1282,4],[1295,1282,1283,4],[1295,1283,1284,4],[1295,1284,1280,4],[1291,1290,1296,4],[1292,1291,1296,4],[1293,1292,1296,4],[1294,1293,1296,4],[1290,1294,1296,4],[1301,1302,1298,1297,7],[1302,1303,1299,1298,7],[1303,1304,1300,1299,6],[1304,1301,1297,1300,7],[1305,1306,1302,1301,6],[1306,1307,1303,1302,7],[1307,1308,1304,1303,6],[1308,1305,1301,1304,8],[1309,1297,1298,6],[1309,1298,1299,6],[1309,1299,1300,6],[1309,1300,1297,6],[1306,1305,1310,6],[1307,1306,1310,6],[1308,1307,1310,6],[1305,1308,1310,6],[1316,1317,1312,1311,1],[1317,1318,1313,1312,1],[1318,1319,1314,1313,1],[1319,1320,1315,1314,1],[1320,1316,1311,1315,1],[1321,1322,1317,1316,1],[1322,1323,1318,1317,3],[1323,1324,1319,1318,2],[1324,1325,1320,1319,1],[1325,1321,1316,1320,1],[1326,1311,1312,4],[1326,1312,1313,4],[1326,1313,1314,4],[1326,1314,1315,4],[1326,1315,1311,4],[1322,1321,1327,4],[1323,1322,1327,4],[1324,1323,1327,4],[1325,1324,1327,4],[1321,1325,1327,4],[1332,1333,1329,1328,6],[1333,1334,1330,1329,6],[1334,1335,1331,1330,6],[1335,1332,1328,1331,7],[1336,1337,1333,1332,7],[1337,1338,1334,1333,8],[1338,1339,1335,1334,6],[1339,1336,1332,1335,6],[1340,1328,1329,6],[1340,1329,1330,6],[1340,1330,1331,6],[1340,1331,1328,6],[1337,1336,1341,6],[1338,1337,1341,6],[1339,1338,1341,6],[1336,1339,1341,6],[1347,1348,1343,1342,2],[1348,1349,1344,1343,3],[1349,1350,1345,1344,3],[1350,1351,1346,1345,1],[1351,1347,1342,1346,0],[1352,1353,1348,1347,1],[1353,1354,1349,1348,1],[1354,1355,1350,1349,3],[1355,1356,1351,1350,0],[1356,1352,1347,1351,3],[1357,1342,1343,4],[1357,1343,1344,4],[1357,1344,1345,4],[1357,1345,1346,4],[1357,1346,1342,4],[1353,1352,1358,4],[1354,1353,1358,4],[1355,1354,1358,4],[1356,1355,1358,4],[1352,1356,1358,4],[1363,1364,1360,1359,8],[1364,1365,1361,1360,6],[1365,1366,1362,1361,6],[1366,1363,1359,1362,6],[1367,1368,1364,1363,6],[1368,1369,1365,1364,6],[1369,1370,1366,1365,6],[1370,1367,1363,1366,8],[1371,1359,1360,6],[1371,1360,1361,6],[1371,1361,1362,6],[1371,1362,1359,6],[1368,1367,1372,6],[1369,1368,1372,6],[1370,1369,1372,6],[1367,1370,1372,6],[1378,1379,1374,1373,2],[1379,1380,1375,1374,1],[1380,1381,1376,1375,1],[1381,1382,1377,1376,0],[1382,1378,1373,1377,0],[1383,1384,1379,1378,2],[1384,1385,1380,1379,3],[1385,1386,1381,1380,1],[1386,1387,1382,1381,1],[1387,1383,1378,1382,3],[1388,1373,1374,4],[1388,1374,1375,4],[1388,1375,1376,4],[1388,1376,1377,4],[1388,1377,1373,4],[1384,1383,1389,4],[1385,1384,1389,4],[1386,1385,1389,4],[1387,1386,1389,4],[1383,1387,1389,4],[1404,1405,1391,1390,2],[1405,1406,1392,1391,3],[1406,1407,1393,1392,1],[1407,1408,1394,1393,0],[1408,1409,1395,1394,1],[1409,1410,1396,1395,2],[1410,1411,1397,1396,1],[1411,1412,1398,1397,2],[1412,1413,1399,1398,3],[1413,1414,1400,1399,3],[1414,1415,1401,1400,2],[1415,1416,1402,1401,1],[1416,1417,1403,1402,0],[1417,1404,1390,1403,0],[1418,1419,1405,1404,2],[1419,1420,1406,1405,3],[1420,1421,1407,1406,0],[1421,1422,1408,1407,2],[1422,1423,1409,1408,3],[1423,1424,1410,1409,3],[1424,1425,1411,1410,0],[1425,1426,1412,1411,3],[1426,1427,1413,1412,0],[1427,1428,1414,1413,2],[1428,1429,1415,1414,1],[1429,1430,1416,1415,0],[1430,1431,1417,1416,1],[1431,1418,1404,1417,1],[1432,1433,1419,1418,1],[1433,1434,1420,1419,3],[1434,1435,1421,1420,3],[1435,1436,1422,1421,0],[1436,1437,1423,1422,3],[1437,1438,1424,1423,2],[1438,1439,1425,1424,3],[1439,1440,1426,1425,3],[1440,1441,1427,1426,1],[1441,1442,1428,1427,3],[1442,1443,1429,1428,0],[1443,1444,1430,1429,3],[1444,1445,1431,1430,0],[1445,1432,1418,1431,1],[1446,1447,1433,1432,0],[1447,1448,1434,1433,3],[1448,1449,1435,1434,0],[1449,1450,1436,1435,3],[1450,1451,1437,1436,0],[1451,1452,1438,1437,0],[1452,1453,1439,1438,3],[1453,1454,1440,1439,0],[1454,1455,1441,1440,3],[1455,1456,1442,1441,3],[1456,1457,1443,1442,1],[1457,1458,1444,1443,0],[1458,1459,1445,1444,3],[1459,1446,1432,1445,3],[1460,1461,1447,1446,3],[1461,1462,1448,1447,3],[1462,1463,1449,1448,0],[1463,1464,1450,1449,0],[1464,1465,1451,1450,1],[1465,1466,1452,1451,2],[1466,1467,1453,1452,1],[1467,1468,1454,1453,0],[1468,1469,1455,1454,0],[1469,1470,1456,1455,3],[1470,1471,1457,1456,0],[1471,1472,1458,1457,0],[1472,1473,1459,1458,3],[1473,1460,1446,1459,1],[1474,1475,1461,1460,1],[1475,1476,1462,1461,0],[1476,1477,1463,1462,2],[1477,1478,1464,1463,0],[1478,1479,1465,1464,1],[1479,1480,1466,1465,1],[1480,1481,1467,1466,3],[1481,1482,1468,1467,0],[1482,1483,1469,1468,3],[1483,1484,1470,1469,2],[1484,1485,1471,1470,0],[1485,1486,1472,1471,0],[1486,1487,1473,1472,0],[1487,1474,1460,1473,2],[1488,1489,1475,1474,3],[1489,1490,1476,1475,1],[1490,1491,1477,1476,1],[1491,1492,1478,1477,2],[1492,1493,1479,1478,1],[1493,1494,1480,1479,1],[1494,1495,1481,1480,1],[1495,1496,1482,1481,0],[1496,1497,1483,1482,0],[1497,1498,1484,1483,3],[1498,1499,1485,1484,1],[1499,1500,1486,1485,1],[1500,1501,1487,1486,2],[1501,1488,1474,1487,3],[1502,1390,1391,4],[1502,1391,1392,4],[1502,1392,1393,4],[1502,1393,1394,4],[1502,1394,1395,4],[1502,1395,1396,4],[1502,1396,1397,4],[1502,1397,1398,4],[1502,1398,1399,4],[1502,1399,1400,4],[1502,1400,1401,4],[1502,1401,1402,4],[1502,1402,1403,4],[1502,1403,1390,4],[1489,1488,1503,4],[1490,1489,1503,4],[1491,1490,1503,4],[1492,1491,1503,4],[1493,1492,1503,4],[1494,1493,1503,4],[1495,1494,1503,4],[1496,1495,1503,4],[1497,1496,1503,4],[1498,1497,1503,4],[1499,1498,1503,4],[1500,1499,1503,4],[1501,1500,1503,4],[1488,1501,1503,4],[1507,1509,1506,1504,2],[1509,1508,1505,1506,5],[1513,1515,1512,1510,2],[1515,1514,1511,1512,6],[1519,1521,1518,1516,2],[1521,1520,1517,1518,6],[1525,1527,1524,1522,3],[1527,1526,1523,1524,2],[1531,1533,1530,1528,0],[1533,1532,1529,1530,6],[1537,1539,1536,1534,3],[1539,1538,1535,1536,5],[1543,1545,1542,1540,5],[1545,1544,1541,1542,5],[1549,1551,1548,1546,5],[1551,1550,1547,1548,2],[1555,1557,1554,1552,5],[1557,1556,1553,1554,6],[1561,1563,1560,1558,5],[1563,1562,1559,1560,1],[1567,1569,1566,1564,2],[1569,1568,1565,1566,5],[1573,1575,1572,1570,0],[1575,1574,1571,1572,5],[1579,1581,1578,1576,5],[1581,1580,1577,1578,6],[1585,1587,1584,1582,2],[1587,1586,1583,1584,2],[1591,1593,1590,1588,3],[1593,1592,1589,1590,5],[1597,1599,1596,1594,3],[1599,1598,1595,1596,2],[1603,1605,1602,1600,0],[1605,1604,1601,1602,5],[1609,1611,1608,1606,5],[1611,1610,1607,1608,6],[1615,1617,1614,1612,2],[1617,1616,1613,1614,5],[1621,1623,1620,1618,2],[1623,1622,1619,1620,1],[1627,1629,1626,1624,3],[1629,1628,1625,1626,6],[1633,1635,1632,1630,5],[1635,1634,1631,1632,6],[1639,1641,1638,1636,3],[1641,1640,1637,1638,1],[1645,1647,1644,1642,3],[1647,1646,1643,1644,2],[1651,1653,1650,1648,3],[1653,1652,1649,1650,1],[1657,1659,1656,1654,3],[1659,1658,1655,1656,6],[1663,1665,1662,1660,5],[1665,1664,1661,1662,5],[1669,1671,1668,1666,0],[1671,1670,1667,1668,5],[1675,1677,1674,1672,5],[1677,1676,1673,1674,6],[1681,1683,1680,1678,3],[1683,1682,1679,1680,5],[1687,1689,1686,1684,0],[1689,1688,1685,1686,1],[1693,1695,1692,1690,3],[1695,1694,1691,1692,6],[1699,1701,1698,1696,2],[1701,1700,1697,1698,1],[1705,1707,1704,1702,0],[1707,1706,1703,1704,6],[1711,1713,1710,1708,0],[1713,1712,1709,1710,1],[1724,1725,1715,1714,3],[1725,1726,1716,1715,0],[1726,1727,1717,1716,1],[1727,1728,1718,1717,0],[1728,1729,1719,1718,3],[1729,1730,1720,1719,1],[1730,1731,1721,1720,3],[1731,1732,1722,1721,3],[1732,1733,1723,1722,0],[1733,1724,1714,1723,1],[1734,1735,1725,1724,2],[1735,1736,1726,1725,1],[1736,1737,1727,1726,2],[1737,1738,1728,1727,1],[1738,1739,1729,1728,3],[1739,1740,1730,1729,0],[1740,1741,1731,1730,3],[1741,1742,1732,1731,3],[1742,1743,1733,1732,1],[1743,1734,1724,1733,3],[1744,1745,1735,1734,0],[1745,1746,1736,1735,1],[1746,1747,1737,1736,1],[1747,1748,1738,1737,3],[1748,1749,1739,1738,1],[1749,1750,1740,1739,3],[1750,1751,1741,1740,2],[1751,1752,1742,1741,2],[1752,1753,1743,1742,1],[1753,1744,1734,1743,0],[1754,1755,1745,1744,0],[1755,1756,1746,1745,1],[1756,1757,1747,1746,3],[1757,1758,1748,1747,3],[1758,1759,1749,1748,0],[1759,1760,1750,1749,3],[1760,1761,1751,1750,1],[1761,1762,1752,1751,1],[1762,1763,1753,1752,1],[1763,1754,1744,1753,2],[1764,1714,1715,4],[1764,1715,1716,4],[1764,1716,1717,4],[1764,1717,1718,4],[1764,1718,1719,4],[1764,1719,1720,4],[1764,1720,1721,4],[1764,1721,1722,4],[1764,1722,1723,4],[1764,1723,1714,4],[1755,1754,1765,4],[1756,1755,1765,4],[1757,1756,1765,4],[1758,1757,1765,4],[1759,1758,1765,4],[1760,1759,1765,4],[1761,1760,1765,4],[1762,1761,1765,4],[1763,1762,1765,4],[1754,1763,1765,4],[1772,1773,1767,1766,3],[1773,1774,1768,1767,0],[1774,1775,1769,1768,3],[1775,1776,1770,1769,1],[1776,1777,1771,1770,3],[1777,1772,1766,1771,1],[1778,1779,1773,1772,0],[1779,1780,1774,1773,3],[1780,1781,1775,1774,3],[1781,1782,1776,1775,0],[1782,1783,1777,1776,1],[1783,1778,1772,1777,0],[1784,1766,1767,4],[1784,1767,1768,4],[1784,1768,1769,4],[1784,1769,1770,4],[1784,1770,1771,4],[1784,1771,1766,4],[1779,1778,1785,4],[1780,1779,1785,4],[1781,1780,1785,4],[1782,1781,1785,4],[1783,1782,1785,4],[1778,1783,1785,4],[1790,1791,1787,1786,7],[1791,1792,1788,1787,6],[1792,1793,1789,1788,6],[1793,1790,1786,1789,7],[1794,1795,1791,1790,7],[1795,1796,1792,1791,6],[1796,1797,1793,1792,7],[1797,1794,1790,1793,6],[1798,1786,1787,6],[1798,1787,1788,6],[1798,1788,1789,6],[1798,1789,1786,6],[1795,1794,1799,6],[1796,1795,1799,6],[1797,1796,1799,6],[1794,1797,1799,6],[1806,1807,1801,1800,1],[1807,1808,1802,1801,0],[1808,1809,1803,1802,0],[1809,1810,1804,1803,1],[1810,1811,1805,1804,0],[1811,1806,1800,1805,1],[1812,1813,1807,1806,0],[1813,1814,1808,1807,3],[1814,1815,1809,1808,0],[1815,1816,1810,1809,0],[1816,1817,1811,1810,0],[1817,1812,1806,1811,2],[1818,1800,1801,4],[1818,1801,1802,4],[1818,1802,1803,4],[1818,1803,1804,4],[1818,1804,1805,4],[1818,1805,1800,4],[1813,1812,1819,4],[1814,1813,1819,4],[1815,1814,1819,4],[1816,1815,1819,4],[1817,1816,1819,4],[1812,1817,1819,4],[1824,1825,1821,1820,7],[1825,1826,1822,1821,6],[1826,1827,1823,1822,6],[1827,1824,1820,1823,6],[1828,1829,1825,1824,6],[1829,1830,1826,1825,6],[1830,1831,1827,1826,7],[1831,1828,1824,1827,8],[1832,1820,1821,6],[1832,1821,1822,6],[1832,1822,1823,6],[1832,1823,1820,6],[1829,1828,1833,6],[1830,1829,1833,6],[1831,1830,1833,6],[1828,1831,1833,6],[1840,1841,1835,1834,0],[1841,1842,1836,1835,2],[1842,1843,1837,1836,3],[1843,1844,1838,1837,3],[1844,1845,1839,1838,3],[1845,1840,1834,1839,1],[1846,1847,1841,1840,0],[1847,1848,1842,1841,1],[1848,1849,1843,1842,3],[1849,1850,1844,1843,0],[1850,1851,1845,1844,2],[1851,1846,1840,1845,2],[1852,1834,1835,4],[1852,1835,1836,4],[1852,1836,1837,4],[1852,1837,1838,4],[1852,1838,1839,4],[1852,1839,1834,4],[1847,1846,1853,4],[1848,1847,1853,4],[1849,1848,1853,4],[1850,1849,1853,4],[1851,1850,1853,4],[1846,1851,1853,4],[1858,1859,1855,1854,7],[1859,1860,1856,1855,6],[1860,1861,1857,1856,7],[1861,1858,1854,1857,6],[1862,1863,1859,1858,6],[1863,1864,1860,1859,6],[1864,1865,1861,1860,8],[1865,1862,1858,1861,8],[1866,1854,1855,6],[1866,1855,1856,6],[1866,1856,1857,6],[1866,1857,1854,6],[1863,1862,1867,6],[1864,1863,1867,6],[1865,1864,1867,6],[1862,1865,1867,6],[1874,1875,1869,1868,0],[1875,1876,1870,1869,1],[1876,1877,1871,1870,0],[1877,1878,1872,1871,1],[1878,1879,1873,1872,2],[1879,1874,1868,1873,1],[1880,1881,1875,1874,3],[1881,1882,1876,1875,0],[1882,1883,1877,1876,1],[1883,1884,1878,1877,3],[1884,1885,1879,1878,3],[1885,1880,1874,1879,1],[1886,1868,1869,4],[1886,1869,1870,4],[1886,1870,1871,4],[1886,1871,1872,4],[1886,1872,1873,4],[1886,1873,1868,4],[1881,1880,1887,4],[1882,1881,1887,4],[1883,1882,1887,4],[1884,1883,1887,4],[1885,1884,1887,4],[1880,1885,1887,4],[1892,1893,1889,1888,8],[1893,1894,1890,1889,7],[1894,1895,1891,1890,6],[1895,1892,1888,1891,6],[1896,1897,1893,1892,6],[1897,1898,1894,1893,8],[1898,1899,1895,1894,6],[1899,1896,1892,1895,8],[1900,1888,1889,6],[1900,1889,1890,6],[1900,1890,1891,6],[1900,1891,1888,6],[1897,1896,1901,6],[1898,1897,1901,6],[1899,1898,1901,6],[1896,1899,1901,6],[1912,1913,1903,1902,3],[1913,1914,1904,1903,0],[1914,1915,1905,1904,0],[1915,1916,1906,1905,2],[1916,1917,1907,1906,2],[1917,1918,1908,1907,0],[1918,1919,1909,1908,2],[1919,1920,1910,1909,0],[1920,1921,1911,1910,1],[1921,1912,1902,1911,3],[1922,1923,1913,1912,2],[1923,1924,1914,1913,0],[1924,1925,1915,1914,0],[1925,1926,1916,1915,3],[1926,1927,1917,1916,3],[1927,1928,1918,1917,0],[1928,1929,1919,1918,3],[1929,1930,1920,1919,0],[1930,1931,1921,1920,1],[1931,1922,1912,1921,0],[1932,1933,1923,1922,0],[1933,1934,1924,1923,3],[1934,1935,1925,1924,3],[1935,1936,1926,1925,1],[1936,1937,1927,1926,1],[1937,1938,1928,1927,0],[1938,1939,1929,1928,1],[1939,1940,1930,1929,3],[1940,1941,1931,1930,0],[1941,1932,1922,1931,3],[1942,1943,1933,1932,2],[1943,1944,1934,1933,0],[1944,1945,1935,1934,1],[1945,1946,1936,1935,0],[1946,1947,1937,1936,2],[1947,1948,1938,1937,0],[1948,1949,1939,1938,0],[1949,1950,1940,1939,1],[1950,1951,1941,1940,3],[1951,1942,1932,1941,0],[1952,1953,1943,1942,1],[1953,1954,1944,1943,3],[1954,1955,1945,1944,0],[1955,1956,1946,1945,1],[1956,1957,1947,1946,3],[1957,1958,1948,1947,1],[1958,1959,1949,1948,0],[1959,1960,1950,1949,3],[1960,1961,1951,1950,0],[1961,1952,1942,1951,1],[1962,1963,1953,1952,2],[1963,1964,1954,1953,3],[1964,1965,1955,1954,3],[1965,1966,1956,1955,1],[1966,1967,1957,1956,1],[1967,1968,1958,1957,3],[1968,1969,1959,1958,0],[1969,1970,1960,1959,1],[1970,1971,1961,1960,3],[1971,1962,1952,1961,0],[1972,1973,1963,1962,3],[1973,1974,1964,1963,3],[1974,1975,1965,1964,1],[1975,1976,1966,1965,1],[1976,1977,1967,1966,2],[1977,1978,1968,1967,1],[1978,1979,1969,1968,3],[1979,1980,1970,1969,0],[1980,1981,1971,1970,2],[1981,1972,1962,1971,0],[1982,1902,1903,4],[1982,1903,1904,4],[1982,1904,1905,4],[1982,1905,1906,4],[1982,1906,1907,4],[1982,1907,1908,4],[1982,1908,1909,4],[1982,1909,1910,4],[1982,1910,1911,4],[1982,1911,1902,4],[1973,1972,1983,4],[1974,1973,1983,4],[1975,1974,1983,4],[1976,1975,1983,4],[1977,1976,1983,4],[1978,1977,1983,4],[1979,1978,1983,4],[1980,1979,1983,4],[1981,1980,1983,4],[1972,1981,1983,4],[1987,1989,1986,1984,5],[1989,1988,1985,1986,6],[1993,1995,1992,1990,3],[1995,1994,1991,1992,1],[1999,2001,1998,1996,5],[2001,2000,1997,1998,5],[2005,2007,2004,2002,2],[2007,2006,2003,2004,1],[2011,2013,2010,2008,5],[2013,2012,2009,2010,1],[2017,2019,2016,2014,5],[2019,2018,2015,2016,6],[2023,2025,2022,2020,2],[2025,2024,2021,2022,5],[2029,2031,2028,2026,2],[2031,2030,2027,2028,1],[2035,2037,2034,2032,2],[2037,2036,2033,2034,2],[2041,2043,2040,2038,2],[2043,2042,2039,2040,6],[2047,2049,2046,2044,3],[2049,2048,2045,2046,2],[2053,2055,2052,2050,2],[2055,2054,2051,2052,1],[2059,2061,2058,2056,2],[2061,2060,2057,2058,1],[2065,2067,2064,2062,5],[2067,2066,2063,2064,1],[2073,2074,2069,2068,1],[2074,2075,2070,2069,2],[2075,2076,2071,2070,1],[2076,2077,2072,2071,1],[2077,2073,2068,2072,1],[2078,2079,2074,2073,0],[2079,2080,2075,2074,3],[2080,2081,2076,2075,1],[2081,2082,2077,2076,2],[2082,2078,2073,2077,3],[2083,2068,2069,4],[2083,2069,2070,4],[2083,2070,2071,4],[2083,2071,2072,4],[2083,2072,2068,4],[2079,2078,2084,4],[2080,2079,2084,4],[2081,2080,2084,4],[2082,2081,2084,4],[2078,2082,2084,4],[2089,2090,2086,2085,8],[2090,2091,2087,2086,7],[2091,2092,2088,2087,6],[2092,2089,2085,2088,7],[2093,2094,2090,2089,6],[2094,2095,2091,2090,7],[2095,2096,2092,2091,6],[2096,2093,2089,2092,6],[2097,2085,2086,6],[2097,2086,2087,6],[2097,2087,2088,6],[2097,2088,2085,6],[2094,2093,2098,6],[2095,2094,2098,6],[2096,2095,2098,6],[2093,2096,2098,6],[2104,2105,2100,2099,2],[2105,2106,2101,2100,1],[2106,2107,2102,2101,1],[2107,2108,2103,2102,1],[2108,2104,2099,2103,3],[2109,2110,2105,2104,3],[2110,2111,2106,2105,0],[2111,2112,2107,2106,0],[2112,2113,2108,2107,0],[2113,2109,2104,2108,0],[2114,2099,2100,4],[2114,2100,2101,4],[2114,2101,2102,4],[2114,2102,2103,4],[2114,2103,2099,4],[2110,2109,2115,4],[2111,2110,2115,4],[2112,2111,2115,4],[2113,2112,2115,4],[2109,2113,2115,4],[2120,2121,2117,2116,8],[2121,2122,2118,2117,6],[2122,2123,2119,2118,6],[2123,2120,2116,2119,6],[2124,2125,2121,2120,6],[2125,2126,2122,2121,6],[2126,2127,2123,2122,8],[2127,2124,2120,2123,6],[2128,2116,2117,6],[2128,2117,2118,6],[2128,2118,2119,6],[2128,2119,2116,6],[2125,2124,2129,6],[2126,2125,2129,6],[2127,2126,2129,6],[2124,2127,2129,6],[2135,2136,2131,2130,1],[2136,2137,2132,2131,1],[2137,2138,2133,2132,0],[2138,2139,2134,2133,1],[2139,2135,2130,2134,2],[2140,2141,2136,2135,1],[2141,2142,2137,2136,1],[2142,2143,2138,2137,3],[2143,2144,2139,2138,3],[2144,2140,2135,2139,0],[2145,2130,2131,4],[2145,2131,2132,4],[2145,2132,2133,4],[2145,2133,2134,4],[2145,2134,2130,4],[2141,2140,2146,4],[2142,2141,2146,4],[2143,2142,2146,4],[2144,2143,2146,4],[2140,2144,2146,4],[2151,2152,2148,2147,7],[2152,2153,2149,2148,7],[2153,2154,2150,2149,6],[2154,2151,2147,2150,6],[2155,2156,2152,2151,6],[2156,2157,2153,2152,6],[2157,2158,2154,2153,8],[2158,2155,2151,2154,8],[2159,2147,2148,6],[2159,2148,2149,6],[2159,2149,2150,6],[2159,2150,2147,6],[2156,2155,2160,6],[2157,2156,2160,6],[2158,2157,2160,6],[2155,2158,2160,6],[2166,2167,2162,2161,1],[2167,2168,2163,2162,0],[2168,2169,2164,2163,3],[2169,2170,2165,2164,3],[2170,2166,2161,2165,1],[2171,2172,2167,2166,1],[2172,2173,2168,2167,1],[2173,2174,2169,2168,0],[2174,2175,2170,2169,1],[2175,2171,2166,2170,1],[2176,2161,2162,4],[2176,2162,2163,4],[2176,2163,2164,4],[2176,2164,2165,4],[2176,2165,2161,4],[2172,2171,2177,4],[2173,2172,2177,4],[2174,2173,2177,4],[2175,2174,2177,4],[2171,2175,2177,4],[2190,2191,2179,2178,1],[2191,2192,2180,2179,0],[2192,2193,2181,2180,3],[2193,2194,2182,2181,3],[2194,2195,2183,2182,0],[2195,2196,2184,2183,1],[2196,2197,2185,2184,0],[2197,2198,2186,2185,1],[2198,2199,2187,2186,2],[2199,2200,2188,2187,0],[2200,2201,2189,2188,3],[2201,2190,2178,2189,1],[2202,2203,2191,2190,2],[2203,2204,2192,2191,3],[2204,2205,2193,2192,3],[2205,2206,2194,2193,3],[2206,2207,2195,2194,3],[2207,2208,2196,2195,1],[2208,2209,2197,2196,2],[2209,2210,2198,2197,0],[2210,2211,2199,2198,2],[2211,2212,2200,2199,0],[2212,2213,2201,2200,1],[2213,2202,2190,2201,3],[2214,2215,2203,2202,2],[2215,2216,2204,2203,1],[2216,2217,2205,2204,0],[2217,2218,2206,2205,3],[2218,2219,2207,2206,1],[2219,2220,2208,2207,0],[2220,2221,2209,2208,3],[2221,2222,2210,2209,3],[2222,2223,2211,2210,0],[2223,2224,2212,2211,0],[2224,2225,2213,2212,3],[2225,2214,2202,2213,0],[2226,2227,2215,2214,3],[2227,2228,2216,2215,0],[2228,2229,2217,2216,3],[2229,2230,2218,2217,0],[2230,2231,2219,2218,3],[2231,2232,2220,2219,2],[2232,2233,2221,2220,2],[2233,2234,2222,2221,1],[2234,2235,2223,2222,3],[2235,2236,2224,2223,3],[2236,2237,2225,2224,0],[2237,2226,2214,2225,0],[2238,2239,2227,2226,1],[2239,2240,2228,2227,2],[2240,2241,2229,2228,0],[2241,2242,2230,2229,3],[2242,2243,2231,2230,0],[2243,2244,2232,2231,0],[2244,2245,2233,2232,0],[2245,2246,2234,2233,0],[2246,2247,2235,2234,1],[2247,2248,2236,2235,2],[2248,2249,2237,2236,0],[2249,2238,2226,2237,1],[2250,2251,2239,2238,0],[2251,2252,2240,2239,0],[2252,2253,2241,2240,2],[2253,2254,2242,2241,0],[2254,2255,2243,2242,0],[2255,2256,2244,2243,3],[2256,2257,2245,2244,3],[2257,2258,2246,2245,3],[2258,2259,2247,2246,1],[2259,2260,2248,2247,1],[2260,2261,2249,2248,2],[2261,2250,2238,2249,0],[2262,2263,2251,2250,2],[2263,2264,2252,2251,0],[2264,2265,2253,2252,0],[2265,2266,2254,2253,2],[2266,2267,2255,2254,0],[2267,2268,2256,2255,3],[2268,2269,2257,2256,2],[2269,2270,2258,2257,1],[2270,2271,2259,2258,3],[2271,2272,2260,2259,1],[2272,2273,2261,2260,1],[2273,2262,2250,2261,0],[2274,2275,2263,2262,0],[2275,2276,2264,2263,3],[2276,2277,2265,2264,2],[2277,2278,2266,2265,0],[2278,2279,2267,2266,1],[2279,2280,2268,2267,3],[2280,2281,2269,2268,1],[2281,2282,2270,2269,3],[2282,2283,2271,2270,2],[2283,2284,2272,2271,3],[2284,2285,2273,2272,0],[2285,2274,2262,2273,2],[2286,2287,2275,2274,3],[2287,2288,2276,2275,3],[2288,2289,2277,2276,2],[2289,2290,2278,2277,3],[2290,2291,2279,2278,0],[2291,2292,2280,2279,1],[2292,2293,2281,2280,0],[2293,2294,2282,2281,1],[2294,2295,2283,2282,3],[2295,2296,2284,2283,0],[2296,2297,2285,2284,1],[2297,2286,2274,2285,0],[2298,2299,2287,2286,0],[2299,2300,2288,2287,0],[2300,2301,2289,2288,1],[2301,2302,2290,2289,2],[2302,2303,2291,2290,1],[2303,2304,2292,2291,1],[2304,2305,2293,2292,0],[2305,2306,2294,2293,1],[2306,2307,2295,2294,0],[2307,2308,2296,2295,1],[2308,2309,2297,2296,0],[2309,2298,2286,2297,0],[2310,2311,2299,2298,2],[2311,2312,2300,2299,0],[2312,2313,2301,2300,2],[2313,2314,2302,2301,1],[2314,2315,2303,2302,3],[2315,2316,2304,2303,1],[2316,2317,2305,2304,1],[2317,2318,2306,2305,3],[2318,2319,2307,2306,1],[2319,2320,2308,2307,0],[2320,2321,2309,2308,1],[2321,2310,2298,2309,1],[2322,2323,2311,2310,0],[2323,2324,2312,2311,1],[2324,2325,2313,2312,1],[2325,2326,2314,2313,1],[2326,2327,2315,2314,0],[2327,2328,2316,2315,3],[2328,2329,2317,2316,3],[2329,2330,2318,2317,2],[2330,2331,2319,2318,0],[2331,2332,2320,2319,3],[2332,2333,2321,2320,3],[2333,2322,2310,2321,0],[2334,2335,2323,2322,2],[2335,2336,2324,2323,0],[2336,2337,2325,2324,3],[2337,2338,2326,2325,2],[2338,2339,2327,2326,1],[2339,2340,2328,2327,0],[2340,2341,2329,2328,0],[2341,2342,2330,2329,2],[2342,2343,2331,2330,3],[2343,2344,2332,2331,2],[2344,2345,2333,2332,0],[2345,2334,2322,2333,0],[2346,2347,2335,2334,1],[2347,2348,2336,2335,2],[2348,2349,2337,2336,1],[2349,2350,2338,2337,3],[2350,2351,2339,2338,3],[2351,2352,2340,2339,0],[2352,2353,2341,2340,3],[2353,2354,2342,2341,1],[2354,2355,2343,2342,0],[2355,2356,2344,2343,0],[2356,2357,2345,2344,2],[2357,2346,2334,2345,1],[2358,2359,2347,2346,0],[2359,2360,2348,2347,1],[2360,2361,2349,2348,2],[2361,2362,2350,2349,0],[2362,2363,2351,2350,0],[2363,2364,2352,2351,2],[2364,2365,2353,2352,0],[2365,2366,2354,2353,3],[2366,2367,2355,2354,2],[2367,2368,2356,2355,2],[2368,2369,2357,2356,3],[2369,2358,2346,2357,3],[2370,2371,2359,2358,2],[2371,2372,2360,2359,1],[2372,2373,2361,2360,0],[2373,2374,2362,2361,3],[2374,2375,2363,2362,1],[2375,2376,2364,2363,3],[2376,2377,2365,2364,3],[2377,2378,2366,2365,1],[2378,2379,2367,2366,2],[2379,2380,2368,2367,2],[2380,2381,2369,2368,3],[2381,2370,2358,2369,0],[2382,2178,2179,4],[2382,2179,2180,4],[2382,2180,2181,4],[2382,2181,2182,4],[2382,2182,2183,4],[2382,2183,2184,4],[2382,2184,2185,4],[2382,2185,2186,4],[2382,2186,2187,4],[2382,2187,2188,4],[2382,2188,2189,4],[2382,2189,2178,4],[2371,2370,2383,4],[2372,2371,2383,4],[2373,2372,2383,4],[2374,2373,2383,4],[2375,2374,2383,4],[2376,2375,2383,4],[2377,2376,2383,4],[2378,2377,2383,4],[2379,2378,2383,4],[2380,2379,2383,4],[2381,2380,2383,4],[2370,2381,2383,4],[2387,2389,2386,2384,0],[2389,2388,2385,2386,2],[2393,2395,2392,2390,2],[2395,2394,2391,2392,5],[2399,2401,2398,2396,5],[2401,2400,2397,2398,6],[2405,2407,2404,2402,5],[2407,2406,2403,2404,5],[2411,2413,2410,2408,2],[2413,2412,2409,2410,1],[2417,2419,2416,2414,2],[2419,2418,2415,2416,5],[2423,2425,2422,2420,2],[2425,2424,2421,2422,5],[2429,2431,2428,2426,3],[2431,2430,2427,2428,1],[2435,2437,2434,2432,3],[2437,2436,2433,2434,2],[2441,2443,2440,2438,5],[2443,2442,2439,2440,5],[2447,2449,2446,2444,0],[2449,2448,2445,2446,2],[2453,2455,2452,2450,3],[2455,2454,2451,2452,6],[2459,2461,2458,2456,2],[2461,2460,2457,2458,6],[2465,2467,2464,2462,2],[2467,2466,2463,2464,1],[2471,2473,2470,2468,5],[2473,2472,2469,2470,2],[2477,2479,2476,2474,5],[2479,2478,2475,2476,6],[2483,2485,2482,2480,2],[2485,2484,2481,2482,6],[2489,2491,2488,2486,3],[2491,2490,2487,2488,5],[2495,2497,2494,2492,5],[2497,2496,2493,2494,1],[2501,2503,2500,2498,3],[2503,2502,2499,2500,5],[2507,2509,2506,2504,2],[2509,2508,2505,2506,6],[2513,2515,2512,2510,3],[2515,2514,2511,2512,5],[2519,2521,2518,2516,0],[2521,2520,2517,2518,5],[2525,2527,2524,2522,2],[2527,2526,2523,2524,2],[2531,2533,2530,2528,2],[2533,2532,2529,2530,5],[2537,2539,2536,2534,0],[2539,2538,2535,2536,6],[2543,2545,2542,2540,2],[2545,2544,2541,2542,2],[2549,2551,2548,2546,0],[2551,2550,2547,2548,2],[2555,2557,2554,2552,2],[2557,2556,2553,2554,5],[2561,2563,2560,2558,2],[2563,2562,2559,2560,6],[2567,2569,2566,2564,0],[2569,2568,2565,2566,2],[2573,2575,2572,2570,0],[2575,2574,2571,2572,1],[2579,2581,2578,2576,3],[2581,2580,2577,2578,6],[2585,2587,2584,2582,5],[2587,2586,2583,2584,6],[2591,2593,2590,2588,5],[2593,2592,2589,2590,1],[2597,2599,2596,2594,5],[2599,2598,2595,2596,1],[2603,2605,2602,2600,5],[2605,2604,2601,2602,5],[2609,2611,2608,2606,3],[2611,2610,2607,2608,1],[2615,2617,2614,2612,0],[2617,2616,2613,2614,5],[2621,2623,2620,2618,5],[2623,2622,2619,2620,6],[2627,2629,2626,2624,5],[2629,2628,2625,2626,2],[2633,2635,2632,2630,2],[2635,2634,2631,2632,1],[2639,2641,2638,2636,5],[2641,2640,2637,2638,6],[2645,2647,2644,2642,2],[2647,2646,2643,2644,2],[2651,2653,2650,2648,2],[2653,2652,2649,2650,6],[2657,2659,2656,2654,3],[2659,2658,2655,2656,6],[2663,2665,2662,2660,0],[2665,2664,2661,2662,1],[2669,2671,2668,2666,0],[2671,2670,2667,2668,2],[2675,2677,2674,2672,5],[2677,2676,2673,2674,5],[2681,2683,2680,2678,3],[2683,2682,2679,2680,2],[2687,2689,2686,2684,2],[2689,2688,2685,2686,1],[2693,2695,2692,2690,5],[2695,2694,2691,2692,6],[2699,2701,2698,2696,3],[2701,2700,2697,2698,6],[2705,2707,2704,2702,2],[2707,2706,2703,2704,5],[2711,2713,2710,2708,5],[2713,2712,2709,2710,2],[2717,2719,2716,2714,0],[2719,2718,2715,2716,6],[2723,2725,2722,2720,0],[2725,2724,2721,2722,5],[2729,2731,2728,2726,5],[2731,2730,2727,2728,5],[2735,2737,2734,2732,0],[2737,2736,2733,2734,6],[2741,2743,2740,2738,3],[2743,2742,2739,2740,6],[2747,2749,2746,2744,0],[2749,2748,2745,2746,1],[2753,2755,2752,2750,5],[2755,2754,2751,2752,1],[2759,2761,2758,2756,3],[2761,2760,2757,2758,6],[2765,2767,2764,2762,3],[2767,2766,2763,2764,5],[2771,2773,2770,2768,0],[2773,2772,2769,2770,1],[2777,2779,2776,2774,3],[2779,2778,2775,2776,2],[2783,2785,2782,2780,0],[2785,2784,2781,2782,1],[2789,2791,2788,2786,2],[2791,2790,2787,2788,5],[2792,2793,2802,5],[2792,2803,2793,6],[2793,2794,2802,0],[2793,2803,2794,4],[2794,2795,2802,4],[2794,2803,2795,2],[2795,2796,2802,6],[2795,2803,2796,4],[2796,2797,2802,1],[2796,2803,2797,3],[2797,2798,2802,5],[2797,2803,2798,2],[2798,2799,2802,1],[2798,2803,2799,3],[2799,2800,2802,1],[2799,2803,2800,3],[2800,2801,2802,1],[2800,2803,2801,3],[2801,2792,2802,5],[2801,2803,2792,2],[2804,2805,2814,0],[2804,2815,2805,4],[2805,2806,2814,6],[2805,2815,2806,3],[2806,2807,2814,4],[2806,2815,2807,2],[2807,2808,2814,6],[2807,2815,2808,2],[2808,2809,2814,1],[2808,2815,2809,1],[2809,2810,2814,4],[2809,2815,2810,1],[2810,2811,2814,6],[2810,2815,2811,6],[2811,2812,2814,4],[2811,2815,2812,1],[2812,2813,2814,6],[2812,2815,2813,2],[2813,2804,2814,5],[2813,2815,2804,2],[2816,2817,2833,0],[2816,2834,2817,1],[2817,2818,2833,4],[2817,2834,2818,6],[2818,2819,2833,1],[2818,2834,2819,4],[2833,2820,2819,5],[2820,2834,2819,6],[2820,2821,2833,6],[2820,2834,2821,6],[2833,2822,2821,5],[2822,2834,2821,3],[2822,2823,2833,6],[2822,2834,2823,1],[2823,2824,2833,4],[2823,2834,2824,3],[2824,2825,2833,0],[2824,2834,2825,6],[2825,2826,2833,4],[2825,2834,2826,2],[2826,2827,2833,1],[2826,2834,2827,6],[2827,2828,2833,4],[2827,2834,2828,6],[2828,2829,2833,0],[2828,2834,2829,2],[2829,2830,2833,5],[2829,2834,2830,4],[2830,2831,2833,5],[2830,2834,2831,2],[2831,2832,2833,4],[2831,2834,2832,1],[2832,2816,2833,6],[2832,2834,2816,3],[2835,2836,2845,5],[2835,2846,2836,6],[2836,2837,2845,5],[2836,2846,2837,2],[2837,2838,2845,6],[2837,2846,2838,1],[2838,2839,2845,6],[2838,2846,2839,1],[2839,2840,2845,5],[2839,2846,2840,1],[2840,2841,2845,4],[2840,2846,2841,4],[2841,2842,2845,1],[2841,2846,2842,2],[2842,2843,2845,1],[2842,2846,2843,6],[2843,2844,2845,6],[2843,2846,2844,2],[2844,2835,2845,6],[2844,2846,2835,2],[2847,2848,2857,0],[2847,2858,2848,1],[2848,2849,2857,4],[2848,2858,2849,6],[2849,2850,2857,5],[2849,2858,2850,6],[2850,2851,2857,4],[2850,2858,2851,6],[2851,2852,2857,0],[2851,2858,2852,1],[2852,2853,2857,5],[2852,2858,2853,4],[2853,2854,2857,1],[2853,2858,2854,1],[2854,2855,2857,0],[2854,2858,2855,4],[2855,2856,2857,6],[2855,2858,2856,4],[2856,2847,2857,6],[2856,2858,2847,1],[2859,2860,2876,4],[2859,2877,2860,3],[2860,2861,2876,1],[2860,2877,2861,6],[2861,2862,2876,0],[2861,2877,2862,4],[2876,2863,2862,6],[2863,2877,2862,6],[2863,2864,2876,0],[2863,2877,2864,6],[2864,2865,2876,1],[2864,2877,2865,4],[2865,2866,2876,0],[2865,2877,2866,2],[2866,2867,2876,5],[2866,2877,2867,2],[2867,2868,2876,1],[2867,2877,2868,4],[2868,2869,2876,6],[2868,2877,2869,4],[2869,2870,2876,1],[2869,2877,2870,1],[2870,2871,2876,6],[2870,2877,2871,1],[2871,2872,2876,1],[2871,2877,2872,4],[2872,2873,2876,4],[2872,2877,2873,4],[2873,2874,2876,0],[2873,2877,2874,6],[2874,2875,2876,4],[2874,2877,2875,2],[2875,2859,2876,6],[2875,2877,2859,3],[2878,2879,2895,5],[2878,2896,2879,1],[2879,2880,2895,6],[2879,2896,2880,3],[2880,2881,2895,0],[2880,2896,2881,2],[2895,2882,2881,1],[2882,2896,2881,1],[2882,2883,2895,5],[2882,2896,2883,3],[2883,2884,2895,6],[2883,2896,2884,3],[2884,2885,2895,0],[2884,2896,2885,4],[2885,2886,2895,4],[2885,2896,2886,6],[2886,2887,2895,0],[2886,2896,2887,2],[2887,2888,2895,5],[2887,2896,2888,4],[2888,2889,2895,4],[2888,2896,2889,6],[2889,2890,2895,6],[2889,2896,2890,6],[2890,2891,2895,6],[2890,2896,2891,4],[2891,2892,2895,0],[2891,2896,2892,1],[2892,2893,2895,0],[2892,2896,2893,1],[2893,2894,2895,0],[2893,2896,2894,1],[2894,2878,2895,0],[2894,2896,2878,3],[2897,2898,2907,6],[2897,2908,2898,4],[2898,2899,2907,0],[2898,2908,2899,2],[2899,2900,2907,6],[2899,2908,2900,1],[2900,2901,2907,0],[2900,2908,2901,4],[2901,2902,2907,6],[2901,2908,2902,1],[2902,2903,2907,6],[2902,2908,2903,1],[2903,2904,2907,6],[2903,2908,2904,2],[2904,2905,2907,1],[2904,2908,2905,4],[2905,2906,2907,6],[2905,2908,2906,2],[2906,2897,2907,5],[2906,2908,2897,1],[2909,2910,2926,6],[2909,2927,2910,4],[2910,2911,2926,5],[2910,2927,2911,1],[2911,2912,2926,1],[2911,2927,2912,1],[2926,2913,2912,4],[2913,2927,2912,1],[2913,2914,2926,4],[2913,2927,2914,1],[2914,2915,2926,5],[2914,2927,2915,6],[2915,2916,2926,4],[2915,2927,2916,1],[2916,2917,2926,0],[2916,2927,2917,6],[2917,2918,2926,1],[2917,2927,2918,3],[2918,2919,2926,1],[2918,2927,2919,4],[2919,2920,2926,6],[2919,2927,2920,1],[2920,2921,2926,1],[2920,2927,2921,4],[2921,2922,2926,5],[2921,2927,2922,1],[2922,2923,2926,6],[2922,2927,2923,3],[2923,2924,2926,5],[2923,2927,2924,1],[2924,2925,2926,5],[2924,2927,2925,1],[2925,2909,2926,5],[2925,2927,2909,2],[2931,2932,2929,2928,0],[2932,2933,2930,2929,4],[2933,2931,2928,2930,0],[2934,2935,2932,2931,6],[2935,2936,2933,2932,4],[2936,2934,2931,2933,6],[2937,2928,2929,4],[2937,2929,2930,4],[2937,2930,2928,4],[2935,2934,2938,4],[2936,2935,2938,4],[2934,2936,2938,4],[2942,2943,2940,2939,1],[2943,2944,2941,2940,6],[2944,2942,2939,2941,1],[2945,2946,2943,2942,4],[2946,2947,2944,2943,6],[2947,2945,2942,2944,5],[2948,2939,2940,4],[2948,2940,2941,4],[2948,2941,2939,4],[2946,2945,2949,4],[2947,2946,2949,4],[2945,2947,2949,4],[2953,2954,2951,2950,1],[2954,2955,2952,2951,2],[2955,2953,2950,2952,6],[2956,2957,2954,2953,0],[2957,2958,2955,2954,4],[2958,2956,2953,2955,1],[2959,2950,2951,4],[2959,2951,2952,4],[2959,2952,2950,4],[2957,2956,2960,4],[2958,2957,2960,4],[2956,2958,2960,4],[2961,2962,2978,6],[2961,2979,2962,2],[2962,2963,2978,4],[2962,2979,2963,2],[2963,2964,2978,1],[2963,2979,2964,1],[2978,2965,2964,4],[2965,2979,2964,6],[2965,2966,2978,1],[2965,2979,2966,6],[2966,2967,2978,6],[2966,2979,2967,3],[2967,2968,2978,6],[2967,2979,2968,2],[2968,2969,2978,5],[2968,2979,2969,2],[2969,2970,2978,5],[2969,2979,2970,2],[2970,2971,2978,5],[2970,2979,2971,6],[2971,2972,2978,4],[2971,2979,2972,2],[2972,2973,2978,6],[2972,2979,2973,3],[2973,2974,2978,6],[2973,2979,2974,1],[2974,2975,2978,1],[2974,2979,2975,4],[2975,2976,2978,0],[2975,2979,2976,3],[2976,2977,2978,1],[2976,2979,2977,1],[2977,2961,2978,0],[2977,2979,2961,1],[2980,2981,2997,5],[2980,2998,2981,2],[2981,2982,2997,6],[2981,2998,2982,4],[2982,2983,2997,0],[2982,2998,2983,2],[2997,2984,2983,5],[2984,2998,2983,3],[2984,2985,2997,4],[2984,2998,2985,3],[2985,2986,2997,0],[2985,2998,2986,2],[2986,2987,2997,1],[2986,2998,2987,3],[2987,2988,2997,4],[2987,2998,2988,2],[2988,2989,2997,0],[2988,2998,2989,4],[2989,2990,2997,1],[2989,2998,2990,1],[2990,2991,2997,5],[2990,2998,2991,4],[2991,2992,2997,4],[2991,2998,2992,1],[2997,2993,2992,1],[2993,2998,2992,4],[2993,2994,2997,4],[2993,2998,2994,4],[2994,2995,2997,6],[2994,2998,2995,4],[2995,2996,2997,0],[2995,2998,2996,6],[2996,2980,2997,5],[2996,2998,2980,4],[2999,3000,3016,6],[2999,3017,3000,3],[3000,3001,3016,1],[3000,3017,3001,3],[3001,3002,3016,0],[3001,3017,3002,6],[3016,3003,3002,1],[3003,3017,3002,2],[3003,3004,3016,0],[3003,3017,3004,2],[3004,3005,3016,4],[3004,3017,3005,6],[3005,3006,3016,6],[3005,3017,3006,1],[3006,3007,3016,0],[3006,3017,3007,3],[3007,3008,3016,0],[3007,3017,3008,1],[3008,3009,3016,6],[3008,3017,3009,3],[3009,3010,3016,1],[3009,3017,3010,2],[3010,3011,3016,5],[3010,3017,3011,6],[3016,3012,3011,5],[3012,3017,3011,6],[3012,3013,3016,4],[3012,3017,3013,2],[3013,3014,3016,4],[3013,3017,3014,6],[3014,3015,3016,5],[3014,3017,3015,3],[3015,2999,3016,1],[3015,3017,2999,1],[3021,3022,3019,3018,5],[3022,3023,3020,3019,2],[3023,3021,3018,3020,0],[3024,3025,3022,3021,4],[3025,3026,3023,3022,2],[3026,3024,3021,3023,4],[3027,3018,3019,4],[3027,3019,3020,4],[3027,3020,3018,4],[3025,3024,3028,4],[3026,3025,3028,4],[3024,3026,3028,4],[3032,3033,3030,3029,1],[3033,3034,3031,3030,0],[3034,3032,3029,3031,1],[3035,3036,3033,3032,4],[3036,3037,3034,3033,6],[3037,3035,3032,3034,0],[3038,3029,3030,4],[3038,3030,3031,4],[3038,3031,3029,4],[3036,3035,3039,4],[3037,3036,3039,4],[3035,3037,3039,4],[3043,3044,3041,3040,6],[3044,3045,3042,3041,6],[3045,3043,3040,3042,5],[3046,3047,3044,3043,2],[3047,3048,3045,3044,0],[3048,3046,3043,3045,1],[3049,3040,3041,4],[3049,3041,3042,4],[3049,3042,3040,4],[3047,3046,3050,4],[3048,3047,3050,4],[3046,3048,3050,4],[3051,3052,3068,6],[3051,3069,3052,2],[3052,3053,3068,0],[3052,3069,3053,4],[3053,3054,3068,5],[3053,3069,3054,3],[3068,3055,3054,1],[3055,3069,3054,6],[3055,3056,3068,5],[3055,3069,3056,1],[3056,3057,3068,4],[3056,3069,3057,3],[3057,3058,3068,5],[3057,3069,3058,6],[3058,3059,3068,1],[3058,3069,3059,1],[3059,3060,3068,6],[3059,3069,3060,1],[3060,3061,3068,4],[3060,3069,3061,2],[3061,3062,3068,1],[3061,3069,3062,6],[3062,3063,3068,1],[3062,3069,3063,4],[3063,3064,3068,4],[3063,3069,3064,4],[3064,3065,3068,6],[3064,3069,3065,6],[3065,3066,3068,6],[3065,3069,3066,2],[3066,3067,3068,6],[3066,3069,3067,2],[3067,3051,3068,0],[3067,3069,3051,3],[3070,3071,3087,6],[3070,3088,3071,1],[3071,3072,3087,0],[3071,3088,3072,2],[3072,3073,3087,5],[3072,3088,3073,2],[3087,3074,3073,6],[3074,3088,3073,2],[3074,3075,3087,1],[3074,3088,3075,2],[3087,3076,3075,1],[3076,3088,3075,2],[3076,3077,3087,5],[3076,3088,3077,4],[3077,3078,3087,6],[3077,3088,3078,3],[3078,3079,3087,1],[3078,3088,3079,4],[3079,3080,3087,1],[3079,3088,3080,2],[3080,3081,3087,1],[3080,3088,3081,1],[3081,3082,3087,4],[3081,3088,3082,2],[3087,3083,3082,1],[3083,3088,3082,2],[3083,3084,3087,6],[3083,3088,3084,6],[3084,3085,3087,0],[3084,3088,3085,3],[3085,3086,3087,1],[3085,3088,3086,6],[3086,3070,3087,6],[3086,3088,3070,2],[3089,3090,3106,5],[3089,3107,3090,3],[3090,3091,3106,5],[3090,3107,3091,2],[3091,3092,3106,4],[3091,3107,3092,3],[3106,3093,3092,4],[3093,3107,3092,2],[3093,3094,3106,0],[3093,3107,3094,2],[3094,3095,3106,6],[3094,3107,3095,6],[3095,3096,3106,5],[3095,3107,3096,1],[3096,3097,3106,6],[3096,3107,3097,4],[3097,3098,3106,5],[3097,3107,3098,4],[3098,3099,3106,0],[3098,3107,3099,1],[3099,3100,3106,6],[3099,3107,3100,2],[3100,3101,3106,5],[3100,3107,3101,2],[3106,3102,3101,6],[3102,3107,3101,4],[3102,3103,3106,1],[3102,3107,3103,2],[3103,3104,3106,6],[3103,3107,3104,1],[3104,3105,3106,5],[3104,3107,3105,6],[3105,3089,3106,1],[3105,3107,3089,3],[3111,3112,3109,3108,2],[3112,3113,3110,3109,4],[3113,3111,3108,3110,0],[3114,3115,3112,3111,0],[3115,3116,3113,3112,5],[3116,3114,3111,3113,1],[3117,3108,3109,4],[3117,3109,3110,4],[3117,3110,3108,4],[3115,3114,3118,4],[3116,3115,3118,4],[3114,3116,3118,4],[3122,3123,3120,3119,2],[3123,3124,3121,3120,1],[3124,3122,3119,3121,4],[3125,3126,3123,3122,4],[3126,3127,3124,3123,5],[3127,3125,3122,3124,1],[3128,3119,3120,4],[3128,3120,3121,4],[3128,3121,3119,4],[3126,3125,3129,4],[3127,3126,3129,4],[3125,3127,3129,4],[3133,3134,3131,3130,6],[3134,3135,3132,3131,1],[3135,3133,3130,3132,5],[3136,3137,3134,3133,2],[3137,3138,3135,3134,5],[3138,3136,3133,3135,0],[3139,3130,3131,4],[3139,3131,3132,4],[3139,3132,3130,4],[3137,3136,3140,4],[3138,3137,3140,4],[3136,3138,3140,4],[3141,3142,3158,4],[3141,3159,3142,1],[3142,3143,3158,6],[3142,3159,3143,4],[3143,3144,3158,5],[3143,3159,3144,2],[3158,3145,3144,6],[3145,3159,3144,4],[3145,3146,3158,6],[3145,3159,3146,4],[3146,3147,3158,0],[3146,3159,3147,2],[3147,3148,3158,4],[3147,3159,3148,2],[3148,3149,3158,5],[3148,3159,3149,3],[3149,3150,3158,0],[3149,3159,3150,6],[3150,3151,3158,1],[3150,3159,3151,4],[3151,3152,3158,0],[3151,3159,3152,2],[3152,3153,3158,5],[3152,3159,3153,1],[3158,3154,3153,6],[3154,3159,3153,3],[3154,3155,3158,5],[3154,3159,3155,4],[3155,3156,3158,4],[3155,3159,3156,1],[3156,3157,3158,1],[3156,3159,3157,6],[3157,3141,3158,5],[3157,3159,3141,6],[3160,3161,3177,1],[3160,3178,3161,2],[3161,3162,3177,6],[3161,3178,3162,2],[3162,3163,3177,0],[3162,3178,3163,4],[3177,3164,3163,0],[3164,3178,3163,1],[3164,3165,3177,5],[3164,3178,3165,3],[3177,3166,3165,6],[3166,3178,3165,6],[3166,3167,3177,5],[3166,3178,3167,3],[3167,3168,3177,4],[3167,3178,3168,1],[3168,3169,3177,6],[3168,3178,3169,1],[3169,3170,3177,4],[3169,3178,3170,4],[3170,3171,3177,0],[3170,3178,3171,6],[3171,3172,3177,5],[3171,3178,3172,4],[3172,3173,3177,4],[3173,3178,3172,6],[3173,3174,3177,6],[3173,3178,3174,6],[3174,3175,3177,0],[3174,3178,3175,2],[3175,3176,3177,0],[3175,3178,3176,6],[3176,3160,3177,0],[3176,3178,3160,3],[3179,3180,3196,5],[3179,3197,3180,6],[3180,3181,3196,6],[3180,3197,3181,4],[3181,3182,3196,6],[3181,3197,3182,6],[3196,3183,3182,5],[3183,3197,3182,6],[3183,3184,3196,6],[3183,3197,3184,2],[3196,3185,3184,0],[3185,3197,3184,4],[3185,3186,3196,4],[3185,3197,3186,2],[3186,3187,3196,6],[3186,3197,3187,1],[3187,3188,3196,6],[3187,3197,3188,3],[3188,3189,3196,5],[3188,3197,3189,3],[3189,3190,3196,5],[3189,3197,3190,3],[3190,3191,3196,0],[3190,3197,3191,4],[3196,3192,3191,5],[3192,3197,3191,4],[3192,3193,3196,1],[3192,3197,3193,4],[3193,3194,3196,0],[3193,3197,3194,4],[3194,3195,3196,6],[3194,3197,3195,3],[3195,3179,3196,6],[3195,3197,3179,6],[3201,3202,3199,3198,2],[3202,3203,3200,3199,1],[3203,3201,3198,3200,5],[3204,3205,3202,3201,2],[3205,3206,3203,3202,2],[3206,3204,3201,3203,6],[3207,3198,3199,4],[3207,3199,3200,4],[3207,3200,3198,4],[3205,3204,3208,4],[3206,3205,3208,4],[3204,3206,3208,4],[3212,3213,3210,3209,1],[3213,3214,3211,3210,1],[3214,3212,3209,3211,5],[3215,3216,3213,3212,2],[3216,3217,3214,3213,5],[3217,3215,3212,3214,5],[3218,3209,3210,4],[3218,3210,3211,4],[3218,3211,3209,4],[3216,3215,3219,4],[3217,3216,3219,4],[3215,3217,3219,4],[3223,3224,3221,3220,5],[3224,3225,3222,3221,2],[3225,3223,3220,3222,6],[3226,3227,3224,3223,0],[3227,3228,3225,3224,1],[3228,3226,3223,3225,1],[3229,3220,3221,4],[3229,3221,3222,4],[3229,3222,3220,4],[3227,3226,3230,4],[3228,3227,3230,4],[3226,3228,3230,4],[3231,3232,3248,1],[3231,3249,3232,6],[3232,3233,3248,6],[3232,3249,3233,4],[3233,3234,3248,5],[3233,3249,3234,1],[3248,3235,3234,6],[3235,3249,3234,1],[3235,3236,3248,5],[3235,3249,3236,4],[3248,3237,3236,0],[3237,3249,3236,6],[3237,3238,3248,6],[3237,3249,3238,4],[3238,3239,3248,0],[3238,3249,3239,3],[3239,3240,3248,1],[3239,3249,3240,1],[3240,3241,3248,0],[3240,3249,3241,6],[3241,3242,3248,5],[3241,3249,3242,4],[3242,3243,3248,6],[3242,3249,3243,1],[3248,3244,3243,6],[3244,3249,3243,4],[3244,3245,3248,6],[3244,3249,3245,4],[3245,3246,3248,1],[3245,3249,3246,2],[3246,3247,3248,0],[3246,3249,3247,2],[3247,3231,3248,0],[3247,3249,3231,6],[3250,3251,3267,4],[3250,3268,3251,2],[3251,3252,3267,4],[3251,3268,3252,2],[3252,3253,3267,5],[3252,3268,3253,3],[3267,3254,3253,1],[3254,3268,3253,3],[3254,3255,3267,6],[3254,3268,3255,6],[3267,3256,3255,4],[3256,3268,3255,6],[3256,3257,3267,6],[3256,3268,3257,1],[3257,3258,3267,4],[3257,3268,3258,3],[3258,3259,3267,0],[3258,3268,3259,6],[3259,3260,3267,1],[3259,3268,3260,1],[3260,3261,3267,4],[3260,3268,3261,4],[3261,3262,3267,1],[3261,3268,3262,6],[3262,3263,3267,1],[3262,3268,3263,1],[3263,3264,3267,5],[3263,3268,3264,3],[3264,3265,3267,6],[3264,3268,3265,4],[3265,3266,3267,5],[3265,3268,3266,2],[3266,3250,3267,0],[3266,3268,3250,2],[3269,3270,3286,5],[3269,3287,3270,6],[3270,3271,3286,5],[3270,3287,3271,3],[3271,3272,3286,1],[3271,3287,3272,1],[3286,3273,3272,0],[3273,3287,3272,4],[3273,3274,3286,1],[3273,3287,3274,4],[3286,3275,3274,1],[3275,3287,3274,2],[3275,3276,3286,0],[3275,3287,3276,4],[3276,3277,3286,0],[3276,3287,3277,1],[3277,3278,3286,4],[3277,3287,3278,4],[3278,3279,3286,4],[3278,3287,3279,3],[3279,3280,3286,4],[3279,3287,3280,2],[3280,3281,3286,5],[3280,3287,3281,6],[3281,3282,3286,0],[3281,3287,3282,2],[3282,3283,3286,1],[3282,3287,3283,3],[3283,3284,3286,5],[3283,3287,3284,1],[3284,3285,3286,4],[3284,3287,3285,4],[3285,3269,3286,4],[3285,3287,3269,1],[3291,3292,3289,3288,2],[3292,3293,3290,3289,6],[3293,3291,3288,3290,2],[3294,3295,3292,3291,5],[3295,3296,3293,3292,0],[3296,3294,3291,3293,6],[3297,3288,3289,4],[3297,3289,3290,4],[3297,3290,3288,4],[3295,3294,3298,4],[3296,3295,3298,4],[3294,3296,3298,4],[3302,3303,3300,3299,5],[3303,3304,3301,3300,1],[3304,3302,3299,3301,5],[3305,3306,3303,3302,6],[3306,3307,3304,3303,6],[3307,3305,3302,3304,1],[3308,3299,3300,4],[3308,3300,3301,4],[3308,3301,3299,4],[3306,3305,3309,4],[3307,3306,3309,4],[3305,3307,3309,4],[3313,3314,3311,3310,0],[3314,3315,3312,3311,5],[3315,3313,3310,3312,2],[3316,3317,3314,3313,6],[3317,3318,3315,3314,1],[3318,3316,3313,3315,4],[3319,3310,3311,4],[3319,3311,3312,4],[3319,3312,3310,4],[3317,3316,3320,4],[3318,3317,3320,4],[3316,3318,3320,4],[3321,3322,3338,4],[3321,3339,3322,2],[3322,3323,3338,5],[3322,3339,3323,3],[3323,3324,3338,6],[3323,3339,3324,3],[3338,3325,3324,1],[3325,3339,3324,4],[3325,3326,3338,0],[3325,3339,3326,4],[3338,3327,3326,4],[3327,3339,3326,1],[3327,3328,3338,0],[3327,3339,3328,2],[3328,3329,3338,1],[3328,3339,3329,1],[3329,3330,3338,1],[3329,3339,3330,1],[3330,3331,3338,0],[3330,3339,3331,6],[3331,3332,3338,4],[3331,3339,3332,2],[3332,3333,3338,1],[3332,3339,3333,4],[3333,3334,3338,4],[3334,3339,3333,6],[3334,3335,3338,6],[3334,3339,3335,2],[3335,3336,3338,4],[3335,3339,3336,1],[3336,3337,3338,1],[3336,3339,3337,4],[3337,3321,3338,0],[3337,3339,3321,6],[3340,3341,3350,0],[3340,3351,3341,6],[3341,3342,3350,0],[3341,3351,3342,6],[3342,3343,3350,6],[3342,3351,3343,4],[3343,3344,3350,5],[3343,3351,3344,2],[3344,3345,3350,0],[3344,3351,3345,4],[3345,3346,3350,1],[3345,3351,3346,6],[3346,3347,3350,5],[3346,3351,3347,4],[3347,3348,3350,0],[3347,3351,3348,1],[3348,3349,3350,1],[3348,3351,3349,1],[3349,3340,3350,0],[3349,3351,3340,6],[3352,3353,3369,6],[3352,3370,3353,1],[3353,3354,3369,4],[3353,3370,3354,6],[3354,3355,3369,4],[3354,3370,3355,3],[3369,3356,3355,4],[3356,3370,3355,6],[3356,3357,3369,6],[3356,3370,3357,3],[3369,3358,3357,1],[3358,3370,3357,1],[3358,3359,3369,4],[3358,3370,3359,2],[3359,3360,3369,4],[3359,3370,3360,2],[3360,3361,3369,5],[3360,3370,3361,3],[3361,3362,3369,6],[3361,3370,3362,6],[3362,3363,3369,6],[3362,3370,3363,6],[3363,3364,3369,4],[3363,3370,3364,1],[3364,3365,3369,5],[3364,3370,3365,3],[3365,3366,3369,0],[3365,3370,3366,6],[3366,3367,3369,0],[3366,3370,3367,3],[3367,3368,3369,5],[3367,3370,3368,3],[3368,3352,3369,6],[3368,3370,3352,3],[3371,3372,3381,5],[3371,3382,3372,4],[3372,3373,3381,6],[3372,3382,3373,1],[3373,3374,3381,6],[3373,3382,3374,1],[3374,3375,3381,1],[3374,3382,3375,4],[3375,3376,3381,0],[3375,3382,3376,2],[3376,3377,3381,5],[3376,3382,3377,6],[3377,3378,3381,6],[3377,3382,3378,3],[3378,3379,3381,0],[3378,3382,3379,1],[3379,3380,3381,5],[3379,3382,3380,4],[3380,3371,3381,4],[3380,3382,3371,6],[3383,3384,3393,6],[3383,3394,3384,4],[3384,3385,3393,1],[3384,3394,3385,1],[3385,3386,3393,4],[3385,3394,3386,1],[3386,3387,3393,0],[3386,3394,3387,4],[3387,3388,3393,5],[3387,3394,3388,6],[3388,3389,3393,1],[3388,3394,3389,4],[3389,3390,3393,1],[3389,3394,3390,2],[3390,3391,3393,4],[3390,3394,3391,2],[3391,3392,3393,4],[3391,3394,3392,4],[3392,3383,3393,1],[3392,3394,3383,2],[3395,3396,3412,4],[3395,3413,3396,1],[3396,3397,3412,4],[3396,3413,3397,6],[3397,3398,3412,5],[3397,3413,3398,2],[3412,3399,3398,4],[3399,3413,3398,6],[3399,3400,3412,6],[3399,3413,3400,6],[3400,3401,3412,0],[3400,3413,3401,3],[3401,3402,3412,4],[3401,3413,3402,3],[3402,3403,3412,6],[3402,3413,3403,4],[3403,3404,3412,6],[3403,3413,3404,1],[3404,3405,3412,0],[3404,3413,3405,4],[3405,3406,3412,0],[3405,3413,3406,1],[3406,3407,3412,6],[3406,3413,3407,4],[3407,3408,3412,0],[3407,3413,3408,4],[3408,3409,3412,5],[3408,3413,3409,4],[3409,3410,3412,0],[3409,3413,3410,1],[3410,3411,3412,1],[3410,3413,3411,6],[3411,3395,3412,0],[3411,3413,3395,3],[3414,3415,3431,0],[3414,3432,3415,1],[3415,3416,3431,5],[3415,3432,3416,2],[3416,3417,3431,6],[3416,3432,3417,3],[3431,3418,3417,5],[3418,3432,3417,1],[3418,3419,3431,4],[3418,3432,3419,3],[3419,3420,3431,4],[3419,3432,3420,2],[3420,3421,3431,1],[3420,3432,3421,6],[3421,3422,3431,1],[3421,3432,3422,6],[3422,3423,3431,0],[3422,3432,3423,4],[3423,3424,3431,0],[3423,3432,3424,3],[3424,3425,3431,1],[3424,3432,3425,4],[3425,3426,3431,4],[3425,3432,3426,4],[3426,3427,3431,0],[3426,3432,3427,2],[3427,3428,3431,0],[3427,3432,3428,2],[3428,3429,3431,0],[3428,3432,3429,3],[3429,3430,3431,0],[3429,3432,3430,4],[3430,3414,3431,4],[3430,3432,3414,2],[3433,3434,3443,4],[3433,3444,3434,3],[3434,3435,3443,6],[3434,3444,3435,3],[3435,3436,3443,1],[3435,3444,3436,1],[3436,3437,3443,5],[3436,3444,3437,4],[3437,3438,3443,4],[3437,3444,3438,6],[3438,3439,3443,4],[3438,3444,3439,2],[3439,3440,3443,5],[3439,3444,3440,2],[3440,3441,3443,4],[3440,3444,3441,1],[3441,3442,3443,5],[3441,3444,3442,2],[3442,3433,3443,4],[3442,3444,3433,1],[3445,3446,3455,0],[3445,3456,3446,2],[3446,3447,3455,1],[3446,3456,3447,2],[3447,3448,3455,4],[3447,3456,3448,3],[3448,3449,3455,0],[3448,3456,3449,6],[3449,3450,3455,5],[3449,3456,3450,4],[3450,3451,3455,0],[3450,3456,3451,6],[3451,3452,3455,6],[3451,3456,3452,4],[3452,3453,3455,4],[3452,3456,3453,3],[3453,3454,3455,0],[3453,3456,3454,3],[3454,3445,3455,5],[3454,3456,3445,6],[3457,3458,3474,5],[3457,3475,3458,2],[3458,3459,3474,4],[3458,3475,3459,1],[3459,3460,3474,4],[3459,3475,3460,2],[3474,3461,3460,5],[3461,3475,3460,3],[3461,3462,3474,1],[3461,3475,3462,1],[3462,3463,3474,4],[3462,3475,3463,3],[3463,3464,3474,4],[3463,3475,3464,4],[3464,3465,3474,6],[3464,3475,3465,2],[3465,3466,3474,0],[3465,3475,3466,6],[3466,3467,3474,1],[3466,3475,3467,4],[3467,3468,3474,5],[3467,3475,3468,3],[3468,3469,3474,0],[3468,3475,3469,2],[3469,3470,3474,5],[3469,3475,3470,1],[3470,3471,3474,4],[3470,3475,3471,1],[3471,3472,3474,6],[3471,3475,3472,6],[3472,3473,3474,4],[3472,3475,3473,2],[3473,3457,3474,5],[3473,3475,3457,2],[3476,3477,3493,1],[3476,3494,3477,1],[3477,3478,3493,5],[3477,3494,3478,6],[3478,3479,3493,5],[3478,3494,3479,4],[3493,3480,3479,5],[3480,3494,3479,2],[3480,3481,3493,0],[3480,3494,3481,2],[3481,3482,3493,4],[3481,3494,3482,3],[3482,3483,3493,4],[3482,3494,3483,6],[3483,3484,3493,6],[3483,3494,3484,3],[3484,3485,3493,5],[3484,3494,3485,4],[3485,3486,3493,0],[3485,3494,3486,1],[3486,3487,3493,0],[3486,3494,3487,6],[3487,3488,3493,1],[3487,3494,3488,1],[3493,3489,3488,4],[3489,3494,3488,3],[3489,3490,3493,1],[3489,3494,3490,2],[3490,3491,3493,6],[3490,3494,3491,2],[3491,3492,3493,6],[3491,3494,3492,6],[3492,3476,3493,6],[3492,3494,3476,3],[3495,3496,3505,0],[3495,3506,3496,6],[3496,3497,3505,4],[3496,3506,3497,6],[3497,3498,3505,5],[3497,3506,3498,4],[3498,3499,3505,5],[3498,3506,3499,4],[3499,3500,3505,6],[3499,3506,3500,2],[3500,3501,3505,6],[3500,3506,3501,4],[3501,3502,3505,0],[3501,3506,3502,4],[3502,3503,3505,4],[3502,3506,3503,3],[3503,3504,3505,0],[3503,3506,3504,2],[3504,3495,3505,1],[3504,3506,3495,3],[3507,3508,3517,6],[3507,3518,3508,2],[3508,3509,3517,1],[3508,3518,3509,4],[3509,3510,3517,1],[3509,3518,3510,4],[3510,3511,3517,1],[3510,3518,3511,2],[3511,3512,3517,5],[3511,3518,3512,2],[3512,3513,3517,1],[3512,3518,3513,3],[3513,3514,3517,6],[3513,3518,3514,1],[3514,3515,3517,0],[3514,3518,3515,6],[3515,3516,3517,4],[3515,3518,3516,4],[3516,3507,3517,6],[3516,3518,3507,6],[3519,3520,3536,4],[3519,3537,3520,1],[3520,3521,3536,0],[3520,3537,3521,6],[3521,3522,3536,4],[3521,3537,3522,6],[3536,3523,3522,6],[3523,3537,3522,2],[3523,3524,3536,5],[3523,3537,3524,6],[3524,3525,3536,1],[3525,3537,3524,4],[3525,3526,3536,5],[3525,3537,3526,6],[3526,3527,3536,5],[3526,3537,3527,4],[3527,3528,3536,6],[3527,3537,3528,4],[3528,3529,3536,0],[3528,3537,3529,4],[3529,3530,3536,6],[3529,3537,3530,1],[3530,3531,3536,4],[3530,3537,3531,3],[3536,3532,3531,6],[3532,3537,3531,1],[3532,3533,3536,6],[3532,3537,3533,1],[3533,3534,3536,1],[3533,3537,3534,6],[3534,3535,3536,5],[3534,3537,3535,6],[3535,3519,3536,0],[3535,3537,3519,2],[3538,3539,3555,4],[3538,3556,3539,2],[3539,3540,3555,1],[3539,3556,3540,4],[3540,3541,3555,5],[3540,3556,3541,4],[3555,3542,3541,1],[3542,3556,3541,6],[3542,3543,3555,6],[3542,3556,3543,4],[3555,3544,3543,0],[3544,3556,3543,4],[3544,3545,3555,1],[3544,3556,3545,1],[3545,3546,3555,0],[3545,3556,3546,2],[3546,3547,3555,5],[3546,3556,3547,6],[3547,3548,3555,4],[3547,3556,3548,4],[3548,3549,3555,6],[3548,3556,3549,2],[3549,3550,3555,6],[3549,3556,3550,1],[3555,3551,3550,4],[3551,3556,3550,3],[3551,3552,3555,4],[3551,3556,3552,1],[3552,3553,3555,6],[3552,3556,3553,1],[3553,3554,3555,0],[3553,3556,3554,6],[3554,3538,3555,6],[3554,3556,3538,1],[3557,3558,3567,6],[3557,3568,3558,6],[3558,3559,3567,0],[3558,3568,3559,1],[3559,3560,3567,5],[3559,3568,3560,6],[3560,3561,3567,0],[3560,3568,3561,4],[3561,3562,3567,0],[3561,3568,3562,4],[3562,3563,3567,4],[3562,3568,3563,4],[3563,3564,3567,6],[3563,3568,3564,2],[3564,3565,3567,5],[3564,3568,3565,2],[3565,3566,3567,1],[3565,3568,3566,4],[3566,3557,3567,0],[3566,3568,3557,3],[3569,3570,3579,4],[3569,3580,3570,2],[3570,3571,3579,5],[3570,3580,3571,2],[3571,3572,3579,0],[3571,3580,3572,6],[3572,3573,3579,6],[3572,3580,3573,3],[3573,3574,3579,6],[3573,3580,3574,1],[3574,3575,3579,1],[3574,3580,3575,1],[3575,3576,3579,5],[3575,3580,3576,4],[3576,3577,3579,6],[3576,3580,3577,2],[3577,3578,3579,0],[3577,3580,3578,1],[3578,3569,3579,4],[3578,3580,3569,6],[3581,3582,3598,0],[3581,3599,3582,1],[3582,3583,3598,6],[3582,3599,3583,4],[3583,3584,3598,0],[3583,3599,3584,2],[3598,3585,3584,0],[3585,3599,3584,6],[3585,3586,3598,5],[3585,3599,3586,1],[3598,3587,3586,4],[3587,3599,3586,2],[3587,3588,3598,5],[3587,3599,3588,1],[3588,3589,3598,0],[3588,3599,3589,3],[3589,3590,3598,4],[3589,3599,3590,3],[3590,3591,3598,1],[3590,3599,3591,4],[3591,3592,3598,0],[3591,3599,3592,1],[3592,3593,3598,1],[3592,3599,3593,6],[3593,3594,3598,5],[3593,3599,3594,6],[3594,3595,3598,5],[3594,3599,3595,2],[3595,3596,3598,1],[3595,3599,3596,6],[3596,3597,3598,5],[3596,3599,3597,6],[3597,3581,3598,0],[3597,3599,3581,6],[3600,3601,3610,6],[3600,3611,3601,6],[3601,3602,3610,5],[3601,3611,3602,2],[3602,3603,3610,1],[3602,3611,3603,1],[3603,3604,3610,6],[3603,3611,3604,4],[3604,3605,3610,0],[3604,3611,3605,4],[3605,3606,3610,5],[3605,3611,3606,1],[3606,3607,3610,6],[3606,3611,3607,4],[3607,3608,3610,6],[3607,3611,3608,4],[3608,3609,3610,0],[3608,3611,3609,3],[3609,3600,3610,4],[3609,3611,3600,3],[3612,3613,3622,1],[3612,3623,3613,3],[3613,3614,3622,0],[3613,3623,3614,6],[3614,3615,3622,5],[3614,3623,3615,6],[3615,3616,3622,5],[3615,3623,3616,1],[3616,3617,3622,5],[3616,3623,3617,2],[3617,3618,3622,4],[3617,3623,3618,3],[3618,3619,3622,5],[3618,3623,3619,6],[3619,3620,3622,1],[3619,3623,3620,4],[3620,3621,3622,4],[3620,3623,3621,6],[3621,3612,3622,1],[3621,3623,3612,3],[3624,3625,3634,1],[3624,3635,3625,2],[3625,3626,3634,0],[3625,3635,3626,2],[3626,3627,3634,1],[3626,3635,3627,6],[3627,3628,3634,4],[3627,3635,3628,1],[3628,3629,3634,5],[3628,3635,3629,6],[3629,3630,3634,6],[3629,3635,3630,6],[3630,3631,3634,1],[3630,3635,3631,1],[3631,3632,3634,6],[3631,3635,3632,2],[3632,3633,3634,4],[3632,3635,3633,4],[3633,3624,3634,1],[3633,3635,3624,3],[3636,3637,3646,5],[3636,3647,3637,1],[3637,3638,3646,4],[3637,3647,3638,4],[3638,3639,3646,1],[3638,3647,3639,6],[3639,3640,3646,0],[3639,3647,3640,4],[3640,3641,3646,1],[3640,3647,3641,6],[3641,3642,3646,6],[3641,3647,3642,1],[3642,3643,3646,1],[3642,3647,3643,3],[3643,3644,3646,0],[3643,3647,3644,2],[3644,3645,3646,0],[3644,3647,3645,4],[3645,3636,3646,6],[3645,3647,3636,6],[3648,3649,3658,0],[3648,3659,3649,1],[3649,3650,3658,6],[3649,3659,3650,3],[3650,3651,3658,0],[3650,3659,3651,2],[3651,3652,3658,6],[3651,3659,3652,4],[3652,3653,3658,6],[3652,3659,3653,3],[3653,3654,3658,0],[3653,3659,3654,1],[3654,3655,3658,4],[3654,3659,3655,6],[3655,3656,3658,0],[3655,3659,3656,2],[3656,3657,3658,5],[3656,3659,3657,6],[3657,3648,3658,0],[3657,3659,3648,6],[3660,3661,3677,6],[3660,3678,3661,1],[3661,3662,3677,5],[3661,3678,3662,4],[3662,3663,3677,4],[3662,3678,3663,2],[3677,3664,3663,0],[3664,3678,3663,2],[3664,3665,3677,4],[3664,3678,3665,1],[3665,3666,3677,1],[3665,3678,3666,6],[3666,3667,3677,0],[3666,3678,3667,6],[3667,3668,3677,0],[3667,3678,3668,6],[3668,3669,3677,5],[3668,3678,3669,4],[3669,3670,3677,6],[3669,3678,3670,4],[3670,3671,3677,1],[3670,3678,3671,1],[3671,3672,3677,0],[3671,3678,3672,1],[3672,3673,3677,0],[3672,3678,3673,3],[3673,3674,3677,6],[3673,3678,3674,3],[3674,3675,3677,1],[3674,3678,3675,2],[3675,3676,3677,1],[3675,3678,3676,1],[3676,3660,3677,1],[3676,3678,3660,1],[3679,3680,3696,0],[3679,3697,3680,4],[3680,3681,3696,0],[3680,3697,3681,2],[3681,3682,3696,1],[3681,3697,3682,3],[3696,3683,3682,1],[3683,3697,3682,4],[3683,3684,3696,4],[3683,3697,3684,4],[3684,3685,3696,0],[3684,3697,3685,3],[3685,3686,3696,4],[3685,3697,3686,2],[3686,3687,3696,5],[3686,3697,3687,2],[3687,3688,3696,0],[3687,3697,3688,4],[3688,3689,3696,0],[3688,3697,3689,4],[3689,3690,3696,6],[3689,3697,3690,2],[3690,3691,3696,1],[3690,3697,3691,4],[3691,3692,3696,4],[3691,3697,3692,3],[3692,3693,3696,1],[3692,3697,3693,6],[3693,3694,3696,1],[3693,3697,3694,2],[3694,3695,3696,6],[3694,3697,3695,3],[3695,3679,3696,5],[3695,3697,3679,6],[3698,3699,3708,1],[3698,3709,3699,4],[3699,3700,3708,0],[3699,3709,3700,4],[3700,3701,3708,4],[3700,3709,3701,6],[3701,3702,3708,1],[3701,3709,3702,2],[3702,3703,3708,4],[3702,3709,3703,4],[3703,3704,3708,4],[3703,3709,3704,2],[3704,3705,3708,5],[3704,3709,3705,4],[3705,3706,3708,6],[3705,3709,3706,4],[3706,3707,3708,6],[3706,3709,3707,2],[3707,3698,3708,0],[3707,3709,3698,2],[3710,3711,3720,1],[3710,3721,3711,4],[3711,3712,3720,4],[3711,3721,3712,4],[3712,3713,3720,4],[3712,3721,3713,6],[3713,3714,3720,6],[3713,3721,3714,3],[3714,3715,3720,4],[3714,3721,3715,2],[3715,3716,3720,6],[3715,3721,3716,6],[3716,3717,3720,5],[3716,3721,3717,4],[3717,3718,3720,1],[3717,3721,3718,1],[3718,3719,3720,0],[3718,3721,3719,6],[3719,3710,3720,6],[3719,3721,3710,6],[3722,3723,3732,0],[3722,3733,3723,2],[3723,3724,3732,4],[3723,3733,3724,6],[3724,3725,3732,4],[3724,3733,3725,3],[3725,3726,3732,0],[3725,3733,3726,6],[3726,3727,3732,6],[3726,3733,3727,3],[3727,3728,3732,1],[3727,3733,3728,2],[3728,3729,3732,4],[3728,3733,3729,3],[3729,3730,3732,5],[3729,3733,3730,1],[3730,3731,3732,0],[3730,3733,3731,6],[3731,3722,3732,5],[3731,3733,3722,3],[3734,3735,3744,5],[3734,3745,3735,2],[3735,3736,3744,4],[3735,3745,3736,2],[3736,3737,3744,5],[3736,3745,3737,4],[3737,3738,3744,6],[3737,3745,3738,1],[3738,3739,3744,5],[3738,3745,3739,2],[3739,3740,3744,0],[3739,3745,3740,1],[3740,3741,3744,1],[3740,3745,3741,4],[3741,3742,3744,4],[3741,3745,3742,4],[3742,3743,3744,5],[3742,3745,3743,6],[3743,3734,3744,1],[3743,3745,3734,1],[3746,3747,3756,1],[3746,3757,3747,2],[3747,3748,3756,0],[3747,3757,3748,3],[3748,3749,3756,0],[3748,3757,3749,6],[3749,3750,3756,0],[3749,3757,3750,3],[3750,3751,3756,6],[3750,3757,3751,2],[3751,3752,3756,0],[3751,3757,3752,4],[3752,3753,3756,6],[3752,3757,3753,6],[3753,3754,3756,1],[3753,3757,3754,3],[3754,3755,3756,1],[3754,3757,3755,3],[3755,3746,3756,4],[3755,3757,3746,2],[3758,3759,3768,4],[3758,3769,3759,6],[3759,3760,3768,6],[3759,3769,3760,3],[3760,3761,3768,1],[3760,3769,3761,2],[3761,3762,3768,0],[3761,3769,3762,1],[3762,3763,3768,4],[3762,3769,3763,3],[3763,3764,3768,0],[3763,3769,3764,6],[3764,3765,3768,4],[3764,3769,3765,4],[3765,3766,3768,4],[3765,3769,3766,3],[3766,3767,3768,4],[3766,3769,3767,1],[3767,3758,3768,5],[3767,3769,3758,2],[3770,3771,3780,4],[3770,3781,3771,4],[3771,3772,3780,6],[3771,3781,3772,1],[3772,3773,3780,4],[3772,3781,3773,4],[3773,3774,3780,0],[3773,3781,3774,2],[3774,3775,3780,5],[3774,3781,3775,4],[3775,3776,3780,5],[3775,3781,3776,1],[3776,3777,3780,1],[3776,3781,3777,3],[3777,3778,3780,4],[3777,3781,3778,3],[3778,3779,3780,1],[3778,3781,3779,4],[3779,3770,3780,5],[3779,3781,3770,2],[3782,3783,3792,5],[3782,3793,3783,6],[3783,3784,3792,1],[3783,3793,3784,3],[3784,3785,3792,5],[3784,3793,3785,4],[3785,3786,3792,4],[3785,3793,3786,3],[3786,3787,3792,4],[3786,3793,3787,4],[3787,3788,3792,6],[3787,3793,3788,6],[3788,3789,3792,1],[3788,3793,3789,6],[3789,3790,3792,1],[3789,3793,3790,3],[3790,3791,3792,6],[3790,3793,3791,4],[3791,3782,3792,0],[3791,3793,3782,6]]};
var GZ_MESH_META=null,GZ_FACE_POOL=[],GZ_FACE_LIST=[];
var GZ_BODY_XYZ=new Float32Array(3794*3),
 GZ_BODY_SCR=new Float32Array(3794*2),
 GZ_BODY_DEP=new Float32Array(3794),
 GZ_HEAD_XYZ=new Float32Array(1750*3),
 GZ_HEAD_SCR=new Float32Array(1750*2),
 GZ_HEAD_DEP=new Float32Array(1750);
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
    plate (69 of them) and give the whole plate one of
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
  var sum={},cnt={};
  for(var vi=vr[0];vi<vr[1];vi++){
   var r=find(vi);
   sum[r]=(sum[r]||0)+v[vi*3];cnt[r]=(cnt[r]||0)+1;
  }
  var startV=new Float32Array(v.length/3),
      startF=new Float32Array(f.length);
  function rowStart(cx){
   var row=Math.round((cx+4.03)/0.379);
   return Math.max(0,Math.min(12,row))*(14.7/12);
  }
  for(var vi2=vr[0];vi2<vr[1];vi2++){
   var r2=find(vi2);
   startV[vi2]=rowStart(sum[r2]/cnt[r2]);
  }
  for(var fi2=fr[0];fi2<fr[1];fi2++)startF[fi2]=startV[f[fi2][0]];
  GZ_MESH_META.body.finStartV=startV;
  GZ_MESH_META.body.finStartF=startF;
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
   swayZ:swayZ,roar:roar};
}
function gzHeadPoint(p,pose){
 pose=pose||gzHeadPose();
 var dx=(p[0]-GZ_HEAD_SRC_PIVOT[0])*GZ_HEAD_SCALE*GZ_HEAD_DEPTH;
 var dz=(p[2]-GZ_HEAD_SRC_PIVOT[2])*GZ_HEAD_SCALE;
 var ca=Math.cos(pose.angle),sa=Math.sin(pose.angle);
 var fx=dx*ca-dz*sa,fy=p[1]*GZ_HEAD_SCALE*GZ_HEAD_WIDTH;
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
 gz.roll=Math.sin(gz.phase)*0.075+Math.sin((gz.stagger||0)*22)*0.05*(gz.stagger||0);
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
 var bob=-0.04*Math.pow(Math.abs(Math.sin(gz.phase)),3)
        -(gz.compress||0)*0.035+pose0.lift*0.45;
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
  return Math.sin(ph*0.9-fi2*0.62)*0.040*fi2
   +gz.tailSweep*tt2*tt2*1.35
   +Math.sin(gz.actPhase*1.15-fi2*0.68)*0.034*fi2*chargeEnv
   +roarE*Math.sin(gz.roarT*3.4-fi2*0.55)*0.05*fi2;
 }
 var REST_TAIL_Y=[[-0.45,0],[-1,0.05],[-1.4,0.18],
  [-1.8,0.25],[-2.2,0.35],[-2.6,0.41],[-3,0.515],
  [-3.4,0.525],[-4.1,0.40]];
 /* v6.30 (Shoma 2026-12-15 20:21): the tail-end values
    used to sit far below the actual plate roots (0.55
    against a root at 0.85 at the tip), so scaling the
    plate height about that low anchor lifted the root
    itself clear of the thin tail when a row popped --
    the tip fins floated. The tail values now track the
    tail's top surface / plate roots, so roots stay
    planted and only the part above the surface grows. */
 var DORSAL_BASE=[[0.58,1.95],[0.40,2.02],[0.24,1.90],
  [0.04,1.72],[-0.24,1.48],[-0.52,1.18],[-0.84,0.92],
  [-1.24,0.76],[-1.64,0.62],[-2.04,0.54],[-2.42,0.46],
  [-2.82,0.47],[-3.22,0.50],[-3.62,0.60],[-4.10,0.86]];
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
 function projectInto(x,y,z,xyz,scr,dep,vi){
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
  var legSwing=0.40*Math.sin(lp),
      legLift=0.13*Math.max(0,Math.cos(lp));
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
    var ew=smooth01((1.40-z)/0.18);
    if(ew>0){
     var ea=(0.66+0.14*inh-1.05*slamE)*ew,
         eca=Math.cos(ea),esa=Math.sin(ea);
     var edx=x-0.28,edz=z-1.35;
     x=0.28+edx*eca-edz*esa;
     z=1.35+edx*esa+edz*eca;
    }
    var aw=Math.pow(clamp01((1.88-z)/0.88),1.15);
    x+=(armSwing*(1-Math.min(1,slamE))
     -0.16*roarE-0.14*leanE-0.10*slamE)*aw;
    y+=side*(0.34*roarE+0.08*slamE)*aw;
    z+=(0.42*roarE+0.06*leanE+0.12*inh-0.12*slamE)*aw;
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
         baseZ=gzInterp(DORSAL_BASE,x),h=z-baseZ;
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
 var headParts=[["skull",0],["jaw",1314],["membrane",1667]];
 headParts.forEach(function(hp){
  var part=GZ_HEAD_MESH[hp[0]],off=hp[1],hv=part.v;
  for(var vi2=0;vi2<hv.length/3;vi2++){
   var x=hv[vi2*3],y=hv[vi2*3+1],z=hv[vi2*3+2],w=part.w[vi2];
   if(w&&jawAngle){
    var jx=x-0.878,jz=z-1.604;
    var rx=0.878+jx*jca+jz*jsa,rz=1.604-jx*jsa+jz*jca;
    x+=(rx-x)*w;z+=(rz-z)*w;
   }
   var dx=(x-GZ_HEAD_SRC_PIVOT[0])*GZ_HEAD_SCALE*GZ_HEAD_DEPTH;
   var dz=(z-GZ_HEAD_SRC_PIVOT[2])*GZ_HEAD_SCALE;
   var fx2=dx*hca-dz*hsa,fy2=y*GZ_HEAD_SCALE*GZ_HEAD_WIDTH;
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
  var glowLocal=[[1.30,-0.075,1.62],[1.42,0,1.66],
   [1.30,0.075,1.62],[1.34,0,1.52]];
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
   if(area>0)sp.reverse();
   ctx.moveTo(sp[0][0],sp[0][1]);
   for(var sk=1;sk<sp.length;sk++)ctx.lineTo(sp[sk][0],sp[sk][1]);
   ctx.closePath();
  }
 }
 _shadowPart(GZ_BODY_XYZ,GZ_BODY_MESH.f,meta.body.normals,0);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.skull.f,meta.skull.normals,0);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.jaw.f,meta.jaw.normals,1314);
 _shadowPart(GZ_HEAD_XYZ,GZ_HEAD_MESH.membrane.f,
  meta.membrane.normals,1667);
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
 var _mouthLocal=gzHeadPoint([1.38,0,
  1.67-0.31*gzJawDrop()],headPose);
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
    (authored [1.304,+-0.133,1.939]). */
 if(gz.act==="beam"&&((gz.charge>0.9&&
      gz.actPhase<GZ_BEAM.hold)||
     (gz.actPhase>=GZ_BEAM.fire-0.45&&
      gz.actPhase<=GZ_BEAM.end))){
  var eyeSide=(sd[0]*viewer[0]+sd[1]*viewer[1])>=0?1:-1;
  var ep=P(HP([1.304,0.133*eyeSide,1.939]));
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
