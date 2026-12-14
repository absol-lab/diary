/* Damplow: split from index.html in v5.23 (Shoma 2026-12-14). SimCity (取手駅東口). Classic script, loaded in the original order; globals and localStorage keys unchanged. */
(function(){
  var st=document.createElement('style');
  st.textContent="#navCity{position:relative;display:inline-flex;align-items:center;justify-content:center;width:33px;height:30px;padding:0;flex:none;background:var(--win-face);color:var(--win-ink);border-radius:0;border:2px solid;border-color:var(--win-light) var(--win-dark) var(--win-dark) var(--win-light);box-shadow:inset 2px 2px 0 var(--win-hi),inset -2px -2px 0 var(--win-shadow);-webkit-touch-callout:none;user-select:none}\n#navCity:active{border-color:var(--win-dark) var(--win-light) var(--win-light) var(--win-dark);box-shadow:inset 2px 2px 0 var(--win-shadow)}\n#simCity{position:fixed;inset:0;z-index:120;display:none;flex-direction:column;background:var(--win-teal,#008080);font-family:var(--win-font,\"DotGothic16\",sans-serif);color:#111}\n#simCity.open{display:flex}\n#simCity .sc-titlebar{display:flex;align-items:center;gap:6px;background:var(--win-navy,#000080);color:#fff;padding:calc(4px + env(safe-area-inset-top,0px)) 6px 4px;font-size:16px;line-height:1.2}\n#simCity .sc-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden}\n#simCity .sc-close{flex:none;width:30px;height:26px;font-size:16px;line-height:1;background:var(--win-face,#c0c0c0);color:#111;border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-status{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;background:var(--win-face,#c0c0c0);padding:3px 8px;font-size:15px;border-bottom:2px solid var(--win-shadow,#808080)}\n#simCity .sc-status b{font-weight:400;color:var(--win-navy,#000080)}\n#simCity .sc-rci{display:inline-flex;align-items:flex-end;gap:2px;height:18px;vertical-align:-3px}\n#simCity .sc-rci i{display:block;width:7px;border:1px solid #333}\n#simCity .sc-main{flex:1;display:flex;min-height:0}\n#simCity .sc-tools{flex:none;width:58px;display:flex;flex-direction:column;gap:2px;padding:3px 2px;background:var(--win-face,#c0c0c0);border-right:2px solid var(--win-shadow,#808080);overflow-y:auto}\n#simCity .sc-tool{flex:none;min-height:44px;padding:2px 1px;font-family:inherit;font-size:13px;line-height:1.15;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity .sc-tool .chip{display:block;height:9px;margin:0 5px 2px;border:1px solid #333}\n#simCity .sc-tool.on{border-color:var(--win-dark,#000) var(--win-light,#fff) var(--win-light,#fff) var(--win-dark,#000);box-shadow:inset 2px 2px 0 var(--win-shadow,#808080);background:repeating-conic-gradient(#d8d8d8 0% 25%,#b8b8b8 0% 50%) 0 0/4px 4px}\n#simCity .sc-stage{flex:1;position:relative;min-width:0;background:#5d8a4a}\n#simCity canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;image-rendering:pixelated}\n#simCity #scLabels{z-index:2;pointer-events:none}\n#simCity .sc-msg{background:var(--win-face,#c0c0c0);border-top:2px solid var(--win-shadow,#808080);padding:4px 8px calc(4px + env(safe-area-inset-bottom,0px));font-size:15px;line-height:1.35;min-height:30px}\n#simCity .sc-back{position:absolute;left:8px;top:8px;z-index:3;display:none;padding:6px 14px;font-family:inherit;font-size:16px;color:#111;background:var(--win-face,#c0c0c0);border:2px solid;border-color:var(--win-light,#fff) var(--win-dark,#000) var(--win-dark,#000) var(--win-light,#fff);box-shadow:inset 2px 2px 0 var(--win-hi,#fff),inset -2px -2px 0 var(--win-shadow,#808080);-webkit-touch-callout:none;user-select:none}\n#simCity.interior .sc-back{display:block}\n#simCity.interior .sc-tools{display:none}\n";
  document.head.appendChild(st);
  var wrap=document.createElement('div');
  wrap.innerHTML="<div id=\"simCity\" role=\"dialog\" aria-label=\"SimCity 取手駅東口\">\n  <div class=\"sc-titlebar\"><span class=\"sc-title\">取手駅東口 - SimCity v"+(typeof APP_VERSION!=='undefined'?APP_VERSION:'')+"</span><button type=\"button\" class=\"sc-close\" id=\"scClose\" aria-label=\"閉じる\">×</button></div>\n  <div class=\"sc-status\" id=\"scStatus\"></div>\n  <div class=\"sc-main\">\n    <div class=\"sc-tools\" id=\"scTools\"></div>\n    <div class=\"sc-stage\" id=\"scStage\">\n      <canvas id=\"scCanvas\" aria-label=\"取手駅東口の街。ドラッグで移動、タップで区画指定、建物をタップで中へ\"></canvas>\n      <canvas id=\"scLabels\" aria-hidden=\"true\"></canvas>\n      <button type=\"button\" class=\"sc-back\" id=\"scBack\">‹ 街へ戻る</button>\n    </div>\n  </div>\n  <div class=\"sc-msg\" id=\"scMsg\"></div>\n</div>\n";
  document.body.appendChild(wrap.firstElementChild);
})();
(function(){
"use strict";
var W=28,H=22,KEY="hvSimCityToride3",OLDKEYS=["hvSimCityToride2","hvSimCityToride1"];
var root=document.getElementById("simCity"),canvas=document.getElementById("scCanvas"),
    stage=document.getElementById("scStage"),statusEl=document.getElementById("scStatus"),
    msgEl=document.getElementById("scMsg"),toolsEl=document.getElementById("scTools");
var ctx=canvas.getContext("2d");
var labelCanvas=document.getElementById("scLabels"),lctx=labelCanvas.getContext("2d");
var pendingLabels=[],viewW=0,viewH=0;
var tiles=[],funds=2000,year=2026,month=4,tool="R",speed=1,msg="";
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
function mkBuilding(kind,level,special,name){
 return {kind:kind,level:level||1,seed:Math.floor(rnd()*1e9),grow:1,
   special:special||null,name:name||NAMES[kind][Math.floor(rnd()*NAMES[kind].length)]};
}
function baseMap(){
 tiles=[];seed=20261214;
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)
  tiles.push({t:"grass",zone:null,b:null,tree:rnd()<0.10?(rnd()<0.25?2:1):0,fixed:false});
 function set(x,y,t,fixed){var a=tile(x,y);if(a){a.t=t;a.tree=0;if(fixed)a.fixed=true;}}
 function road(x,y){var a=tile(x,y);if(a&&a.t==="grass"){a.t="road";a.tree=0;}}
 function build(x,y,kind,level,special,name){
   var a=tile(x,y);if(!a)return;a.t="grass";a.tree=0;a.zone=kind;
   a.b=mkBuilding(kind,level,special,name);if(special)a.fixed=true;}
 var x,y;
 /* 平面図投影 (v5.25): 実際の緯度経度を上から格子へ写した配置。
    1マス=約50m、x=東、y=南。原点=取手駅(35.89575,140.06297)を(2,5)に置く。
    常陽銀行(35.89440,140.06475)=駅の南東約220m -> (5,8)
    長禅寺(35.89369,140.06400)=駅の南南東約250mの丘 -> (4,10)
    井野団地=駅から北東約1.5km・徒歩15-20分(資料)。v5.26でやり方を変えた:
    距離をそのまま写すと団地が東の端へ押し出されて実感と合わないため、
    東西の距離は圧縮し、北東の向き(坂を上った先)を優先して (19..22,2と4) へ。
    立体の向き: 北=右上、東=右下、南=左下、西=左上(方位記号も同じ向き)。
    利根川=駅の南約800mを東へ流れる -> 下端 y19..21 */
 // 利根川 (south) + levee, flowing east
 for(x=0;x<W;x++){set(x,19,"levee",true);set(x,20,"water",true);set(x,21,"water",true);}
 // 常磐線 tracks west edge, bending south-east to the river bridge
 for(y=0;y<15;y++)set(1,y,"track",true);
 [[2,15],[2,16],[3,17],[3,18],[4,19]].forEach(function(p){set(p[0],p[1],"track",true);});
 // station: long building along tracks; east exit is the southern part
 for(y=2;y<10;y++)set(2,y,"plaza",true);
 for(y=3;y<9;y++)build(2,y,"C",3,"station",y===6?"取手駅 東口":"取手駅東口駅舎");
 // 東口ロータリー east of the exit: taxi north, bus 1-4 south, dolphin by bus stop 1
 for(y=4;y<8;y++)for(x=3;x<6;x++)set(x,y,"plaza",true);
 set(4,5,"park",true);set(4,6,"park",true);
 build(3,6,"C",1,"dolphin","シュプリンゲン（イルカの像）");
 // 雁耕坂: slope climbing north from the rotary
 for(y=1;y<4;y++)for(x=4;x<7;x++)if(x-4>=3-y)set(x,y,"slope",true);
 road(5,3);road(5,2);road(6,1);
 // 県道269号: south from the rotary (~200m) to 県道11号 east-west
 for(y=8;y<14;y++)road(6,y);
 for(x=6;x<24;x++)road(x,13);
 // 芸大通り: south-east diagonal from the station front, さくら坂 cherries
 [[7,7],[8,8],[9,8],[10,9],[11,9],[12,10],[13,10],[14,11],[15,11],[16,12],[17,12],[18,13]]
  .forEach(function(p){road(p[0],p[1]);});
 [[8,7],[10,8],[12,9],[14,10],[16,11],[18,12]].forEach(function(p){
   var a=tile(p[0],p[1]);if(a&&a.t==="grass"){a.tree=2;a.b=null;a.zone=null;}});
 // 大師通り: narrow north-south street east of 県道269, curving east at the south end
 for(y=6;y<14;y++)road(8,y);
 [[9,14],[10,14],[11,15],[12,15],[13,16]].forEach(function(p){road(p[0],p[1]);});
 // east-west road to 井野団地 (bus route via 台宿坂上), south front of danchi
 for(x=7;x<24;x++)road(x,5);
 for(y=2;y<6;y++)road(23,y);
 [11,15,19].forEach(function(rx){for(y=6;y<13;y++)road(rx,y);});
 for(x=10;x<24;x++)road(x,9);
 // 長禅寺 on its hill south-east of the station + 大師公園 beside it
 [[4,10],[5,10],[4,11],[5,11]].forEach(function(p){set(p[0],p[1],"park",true);tile(p[0],p[1]).tree=2;});
 build(4,10,"C",2,"temple","長禅寺");
 // 常陽銀行: south-east of the rotary, on the way to the temple
 build(5,8,"C",3,"bank","常陽銀行 取手支店");
 // 大師通り small old shops + izakaya along the narrow street
 build(7,7,"C",2,"conveni","コンビニ（東口ロータリー前）");
 build(7,9,"C",2,"izakaya","居酒屋 さつま本店");
 build(7,10,"C",1,null,"居酒屋");build(7,11,"C",2,null,"食堂");
 build(7,12,"C",2,"matsuya","松屋・松のや");
 build(9,8,"C",1,null,"商店");build(9,10,"C",2,null,"食堂");
 build(9,12,"C",1,null,"商店");
 // 井野団地: 5-storey UR slabs north-east of the station (compressed distance)
 for(x=19;x<23;x++){build(x,2,"R",5,"danchi","井野団地 "+(x-18)+"号棟");
   build(x,4,"R",5,"danchi","井野団地 "+(x-14)+"号棟");}
 // green east of the danchi (empty lots to zone later)
 [[24,2],[25,3],[24,7],[26,6]].forEach(function(p){set(p[0],p[1],"park");tile(p[0],p[1]).tree=1;});
 // prebuilt town between station and danchi (leaving many empty lots to zone)
 var pre=[[10,3,"R",2],[12,3,"R",1],[14,4,"R",3],[10,6,"R",1],[13,6,"C",2],
  [16,3,"R",2],[18,4,"R",1], [17,2,"R",2],[21,7,"R",1],[20,7,"C",2],
  [12,11,"R",2],[14,12,"C",1],[17,10,"R",1],[19,11,"R",3],[21,10,"C",2],
  [10,15,"R",1],[14,15,"C",2],[17,15,"R",2],[20,15,"R",1],[22,14,"C",1],
  [18,17,"I",2],[20,17,"I",1],[22,17,"I",2],[24,16,"I",1],[9,16,"R",1],[11,17,"R",2]];
 pre.forEach(function(p){build(p[0],p[1],p[2],p[3]);});
 [[12,7],[16,8],[20,12],[24,9]].forEach(function(p){set(p[0],p[1],"park");tile(p[0],p[1]).tree=1;});
 funds=2000;year=2026;month=4;
}
function save(){
 try{localStorage.setItem(KEY,JSON.stringify({funds:funds,year:year,month:month,
  tiles:tiles.map(function(a){return [a.t,a.zone,a.b?[a.b.kind,a.b.level,a.b.seed,a.b.special,a.b.name]:null,a.tree,a.fixed?1:0];})}));}catch(e){}
}
function parseSave(k){
 try{var s=JSON.parse(localStorage.getItem(k)||"null");
  if(!s||!s.tiles||s.tiles.length!==W*H)return null;return s;}catch(e){return null;}
}
function load(){
 var s=parseSave(KEY);
 if(s){
  tiles=s.tiles.map(function(a){return {t:a[0],zone:a[1],
   b:a[2]?{kind:a[2][0],level:a[2][1],seed:a[2][2],special:a[2][3],name:a[2][4],grow:1}:null,
   tree:a[3]||0,fixed:!!a[4]};});
  funds=s.funds;year=s.year;month=s.month;return true;
 }
 var old=null;
 for(var oi=0;oi<OLDKEYS.length&&!old;oi++)old=parseSave(OLDKEYS[oi]);
 if(old){
  /* layout fix (v5.25/v5.26): keep the grown city (funds/date/buildings) on the new
     plan-projected map; fixed landmarks/roads/river take their real places. */
  baseMap();
  old.tiles.forEach(function(a,i){
   var t=tiles[i];if(!t||t.fixed||t.t!=="grass"||t.b)return;
   if(a[2]&&!a[2][3]){t.zone=a[1]||a[2][0];
    t.b={kind:a[2][0],level:a[2][1],seed:a[2][2],special:null,name:a[2][4],grow:1};t.tree=0;}
   else if(a[1]&&!a[2]){t.zone=a[1];t.tree=0;}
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
 for(var y=0;y<H;y++)for(var x=0;x<W;x++){
  var a=tile(x,y);
  if(a.zone&&!a.b&&a.t==="grass"&&nearRoad(x,y)){
   var d=demand[a.zone];
   if(d>-20&&rnd()<0.10+d*0.0022){
    a.b=mkBuilding(a.zone,1);a.b.grow=0.05;a.tree=0;
    msg=a.b.name+"が建ち始めた（"+x+","+y+"）";
   }
  }else if(a.b&&!a.b.special&&a.b.grow>=1){
   var dd=demand[a.b.kind];
   if(a.b.level<5&&dd>25&&rnd()<0.05){a.b.level++;a.b.grow=0.45;
    msg=a.b.name+"が大きくなった";}
   else if(a.b.level>1&&dd<-55&&rnd()<0.04){a.b.level--;}
  }
 }
 if(funds<0)msg="資金が尽きた。区画と税収を見直そう";
 updateStatus();save();
}
/* ---------- tools / UI ---------- */
var TOOLS=[["R","住宅","#3fae4a"],["C","商業","#3a6fd8"],["I","工業","#e8c33c"],
 ["road","道路","#555"],["park","公園","#7ac74f"],["bull","壊す","#c0392b"],
 ["enter","中へ","#f2ead8"]];
TOOLS.forEach(function(t){
 var b=document.createElement("button");b.type="button";b.className="sc-tool";
 b.dataset.tool=t[0];
 b.innerHTML='<span class="chip" style="background:'+t[2]+'"></span>'+t[1]+
   (COST[t[0]]?'<br>'+COST[t[0]]+"万":"");
 b.addEventListener("click",function(){tool=t[0];syncTools();
  msg={R:"住宅区画：空き地をタップ",C:"商業区画：空き地をタップ",I:"工業区画：空き地をタップ",
   road:"道路：空き地をタップ",park:"公園：空き地をタップ",bull:"壊す：建物・道路をタップ",
   enter:"建物をタップすると中が見える"}[tool];updateStatus();});
 toolsEl.appendChild(b);
});
var speedBtn=document.createElement("button");speedBtn.type="button";speedBtn.className="sc-tool";
speedBtn.addEventListener("click",function(){speed=(speed+1)%3;syncTools();});
toolsEl.appendChild(speedBtn);
var resetBtn=document.createElement("button");resetBtn.type="button";resetBtn.className="sc-tool";
resetBtn.textContent="最初";
resetBtn.addEventListener("click",function(){
 if(window.confirm("取手駅東口の街を最初から作り直す？")){baseMap();interior=null;
  root.classList.remove("interior");msg="取手駅東口。区画を指定して街を育てよう";save();updateStatus();}});
toolsEl.appendChild(resetBtn);
function syncTools(){
 Array.prototype.forEach.call(toolsEl.querySelectorAll(".sc-tool"),function(b){
  if(b.dataset.tool)b.classList.toggle("on",b.dataset.tool===tool);});
 speedBtn.textContent="速度\n"+["止","▶","▶▶"][speed];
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
 msgEl.textContent=msg||"区画を指定すると家が建つ。建物をタップすると中が見える。";
}
function applyTool(x,y){
 var a=tile(x,y);if(!a)return;
 sel={x:x,y:y};
 if(a.b&&(tool==="enter"||tool==="R"||tool==="C"||tool==="I")){
  interior={x:x,y:y,b:a.b};root.classList.add("interior");
  msg=a.b.name+"の中";updateStatus();return;
 }
 if(a.fixed){msg="ここは壊せない・変えられない場所";updateStatus();return;}
 if(tool==="bull"){
  if(a.b||a.zone||a.t==="road"||a.t==="park"){
   if(funds<COST.bull){msg="資金が足りない";updateStatus();return;}
   funds-=COST.bull;a.b=null;a.zone=null;a.t="grass";msg="更地にした";
  }else msg="壊すものがない";
 }else if(tool==="R"||tool==="C"||tool==="I"){
  if(a.t!=="grass"||a.b){msg="空き地にだけ区画指定できる";}
  else if(funds<COST[tool]){msg="資金が足りない";}
  else{funds-=COST[tool];a.zone=tool;a.tree=0;
   msg={R:"住宅区画を指定した",C:"商業区画を指定した",I:"工業区画を指定した"}[tool]+
     (nearRoad(x,y)?"。人が来れば建ち始める":"。道路に面していないと建ちにくい");}
 }else if(tool==="road"||tool==="park"){
  if(a.t!=="grass"||a.b||a.zone){msg="空き地にだけ作れる";}
  else if(funds<COST[tool]){msg="資金が足りない";}
  else{funds-=COST[tool];a.t=tool;a.tree=tool==="park"?1:0;
   msg=tool==="road"?"道路を敷いた":"公園を作った";}
 }else if(tool==="enter"){
  msg=a.zone?"まだ建っていない区画":"空き地。区画を指定しよう";
 }
 updateStatus();save();
}
/* ---------- isometric drawing ---------- */
function TW(){return 64*cam.zoom;}function TH(){return 32*cam.zoom;}
function proj(x,y,z){return [cam.ox+(x-y)*TW()/2,cam.oy+(x+y)*TH()/2-(z||0)*cam.zoom];}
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
 var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.min(255,Math.round(r*f));g=Math.min(255,Math.round(g*f));b=Math.min(255,Math.round(b*f));
 return "rgb("+r+","+g+","+b+")";
}
function boxIso(x,y,w,d,h,colors,inset){
 var i=inset==null?0.10:inset;
 var A=proj(x+i,y+i,h),B=proj(x+w-i,y+i,h),C=proj(x+w-i,y+d-i,h),D=proj(x+i,y+d-i,h);
 var C0=proj(x+w-i,y+d-i,0),D0=proj(x+i,y+d-i,0),B0=proj(x+w-i,y+i,0);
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
 var p=proj(x+0.5,y+0.5,0);s=(s||1)*cam.zoom;
 ctx.fillStyle="#5a4030";ctx.fillRect(p[0]-1.5*s,p[1]-10*s,3*s,10*s);
 var cols=kind===2?["#e8a7bf","#d97fa5","#f2c4d4"]:["#2e6b34","#3d8544","#57a05a"];
 [[0,-20,13],[-8,-14,9],[8,-14,9],[0,-27,9]].forEach(function(o,i){
  ctx.fillStyle=cols[i%3];ctx.beginPath();
  ctx.arc(p[0]+o[0]*s,p[1]+o[1]*s,o[2]*s,0,7);ctx.fill();});
}
function drawBuilding(x,y,a){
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
 if(b.special==="dolphin"){drawDolphin(x,y);return;}
 var h=baseH*(0.9+((s>>4)%20)/100)*grow;
 var inset=b.special==="danchi"||b.special==="station"?0.03:0.13;
 var f=boxIso(x,y,1,1,h,[shade(pal[0],1),shade(pal[1],1),shade(pal[2],1)],inset);
 var D0=proj(x+inset,y+1-inset,0),C0=proj(x+1-inset,y+1-inset,0),B0=proj(x+1-inset,y+inset,0);
 var rows=Math.max(1,Math.round(h/15)),cols=b.special==="danchi"?4:3;
 if(grow>0.55){
  windowsOn(D0,C0,h*z,rows,cols,s);
  windowsOn(C0,B0,h*z,rows,2,s>>5);
 }
 if(b.kind==="R"&&b.level<=2&&!b.special){
  // gable roof
  var ridge1=proj(x+0.13,y+0.5,h+9*grow),ridge2=proj(x+0.87,y+0.5,h+9*grow);
  poly([f.D,f.C,ridge2,ridge1],shade(pal[2],0.82));
  poly([f.B,f.C,ridge2],shade(pal[2],1.05));
 }
 if(b.special==="danchi"){
  // balconies on the south face, floor by floor
  ctx.strokeStyle="rgba(60,60,60,.55)";ctx.lineWidth=Math.max(1,1.6*z);
  for(var r=1;r<5;r++){
   var v=r/5;
   ctx.beginPath();
   ctx.moveTo(D0[0],D0[1]-h*z*v);ctx.lineTo(C0[0],C0[1]-h*z*v);ctx.stroke();}
 }
 if(b.kind==="C"&&grow>0.7){
  // awning + sign board on south face
  var aw1=proj(x+0.08,y+0.98,13*grow),aw2=proj(x+0.92,y+0.98,13*grow),
      aw3=proj(x+0.92,y+0.82,17*grow),aw4=proj(x+0.08,y+0.82,17*grow);
  poly([aw1,aw2,aw3,aw4],b.special==="izakaya"?"#8a2e2e":
    b.special==="conveni"?"#2e6fd8":"#3a6a4a");
 }
 if(b.kind==="I"&&grow>0.7){
  var ch=boxIso(x+0.68,y+0.15,0.18,0.18,h+18*grow,
    ["#7a6a5a","#9a8a76","#5a4f42"],0.02);
  ctx.fillStyle="rgba(230,230,230,.75)";
  var t=performance.now()/900;
  for(var i=0;i<3;i++){ctx.beginPath();
   ctx.arc(ch.A[0]+Math.sin(t+i)*4*z,ch.A[1]-(6+i*8)*z,(3+i*2)*z,0,7);ctx.fill();}
 }
 if(grow<1){
  // construction scaffold
  ctx.strokeStyle="#c8a24a";ctx.lineWidth=Math.max(1,1.5*z);
  [f.D,f.C,f.B].forEach(function(p){
   ctx.beginPath();ctx.moveTo(p[0],p[1]+h*z);ctx.lineTo(p[0],p[1]-8*z);ctx.stroke();});
  var cp=proj(x+0.5,y+0.5,h+16*grow);
  ctx.beginPath();ctx.moveTo(cp[0]-16*z,cp[1]);ctx.lineTo(cp[0]+16*z,cp[1]);ctx.stroke();
 }
 if(b.special&&cam.zoom>0.72){
  var label={station:"取手駅東口",danchi:"井野団地",izakaya:"居酒屋",
   conveni:"コンビニ",bank:"常陽銀行",temple:"長禅寺",matsuya:"松屋"}[b.special];
  var show=(b.special!=="station"&&b.special!=="danchi")||
   (b.special==="station"&&/東口$/.test(b.name))||
   (b.special==="danchi"&&/1号棟$/.test(b.name));
  if(label&&show)drawLabel(x+0.5,y+0.5,h+14,label);
 }
}
function drawDolphin(x,y){
 var p=proj(x+0.5,y+0.5,0),z=cam.zoom;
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
 if(cam.zoom>0.72)drawLabel(x+0.5,y+0.5,52,"シュプリンゲン");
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
 // 方位記号（左下）: 立体と同じ向き。北=右上、東=右下、南=左下、西=左上。
 // Grid axes: +x=east -> screen right-down, -y=north -> screen right-up.
 var cx=46,cy=viewH-46;
 if(viewW<150||viewH<150)return;
 lctx.fillStyle="rgba(16,20,28,.82)";
 lctx.fillRect(cx-40,cy-40,80,80);
 lctx.strokeStyle="rgba(242,234,216,.55)";lctx.lineWidth=1;
 lctx.strokeRect(cx-40.5,cy-40.5,80,80);
 var dirs=[["N",26,-13,"#e05545"],["E",26,13,"#f2ead8"],
           ["S",-26,13,"#f2ead8"],["W",-26,-13,"#f2ead8"]];
 // iso diamond outline
 lctx.beginPath();
 dirs.forEach(function(d,i){
  var px=cx+d[1],py=cy+d[2];
  if(i===0)lctx.moveTo(px,py);else lctx.lineTo(px,py);});
 lctx.closePath();lctx.stroke();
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
 lctx.fillStyle="#f2ead8";
 lctx.beginPath();lctx.arc(cx,cy,2,0,7);lctx.fill();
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
function drawTile(x,y){
 var a=tile(x,y),z=cam.zoom;
 var checker=(x+y)%2===0;
 if(a.t==="water"){
  poly(diamond(x,y,0),"#2e6a9e");
  ctx.strokeStyle="rgba(190,225,245,.55)";ctx.lineWidth=1.4*z;
  var t=performance.now()/1400,off=((x*7+y*13+t)%1);
  var p1=proj(x+0.15+off*0.3,y+0.45,0),p2=proj(x+0.55+off*0.3,y+0.45,0);
  ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke();
  return;
 }
 if(a.t==="levee"){
  var f=boxIso(x,y,1,1,10,["#6f9a52","#82b062","#93bd72"],0);
  var p=proj(x+0.5,y+0.5,10);
  ctx.strokeStyle="#cbb98f";ctx.lineWidth=5*z;
  var q1=proj(x,y+0.5,10),q2=proj(x+1,y+0.5,10);
  ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();
  return;
 }
 if(a.t==="slope"){
  var hh=6+(x-3)*5;
  boxIso(x,y,1,1,hh,["#7d9a5e","#8fae6c","#a3bd7e"],0);
  return;
 }
 var ground=checker?"#6f9a52":"#67904c";
 if(a.t==="park")ground=checker?"#7fae5e":"#76a356";
 poly(diamond(x,y,0),ground,"rgba(0,0,0,.13)");
 if(a.zone&&!a.b){
  var zc={R:"rgba(63,174,74,.55)",C:"rgba(58,111,216,.55)",I:"rgba(232,195,60,.60)"}[a.zone];
  poly(diamond(x,y,0.6,0.06),zc,"rgba(255,255,255,.65)");
  var p=proj(x+0.5,y+0.5,0);
  ctx.fillStyle="#fff";ctx.font="bold "+Math.max(10,15*z)+"px sans-serif";
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(a.zone,p[0],p[1]);
 }
 if(a.t==="road"||a.t==="plaza"){
  poly(diamond(x,y,0.4,0.02),"#8f9296");
  poly(diamond(x,y,0.8,0.10),"#4c4f55");
  // centre lines toward connected neighbours
  var c=proj(x+0.5,y+0.5,1);
  ctx.strokeStyle="#e8e2c8";ctx.lineWidth=Math.max(1,2*z);
  ctx.setLineDash([5*z,5*z]);
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
   var n=tile(x+d[0],y+d[1]);
   if(n&&(n.t==="road"||n.t==="plaza")){
    var q=proj(x+0.5+d[0]*0.5,y+0.5+d[1]*0.5,1);
    ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}});
  ctx.setLineDash([]);
  if(a.t==="plaza"&&y===4&&x===4){
   var tp=proj(x+0.5,y+0.5,0);
   ctx.fillStyle="#f2ead8";ctx.font=Math.max(9,11*z)+"px DotGothic16,sans-serif";
   ctx.textAlign="center";ctx.fillText("タクシー",tp[0],tp[1]);}
  if(a.t==="plaza"&&y===7&&x===4){
   var bp=proj(x+0.5,y+0.5,0);
   ctx.fillStyle="#f2ead8";ctx.font=Math.max(9,11*z)+"px DotGothic16,sans-serif";
   ctx.textAlign="center";ctx.fillText("バスのりば",bp[0],bp[1]);}
 }
 if(a.t==="track"){
  poly(diamond(x,y,0.4,0.05),"#7d7668");
  ctx.strokeStyle="#3c3c40";ctx.lineWidth=Math.max(1,2*z);
  [-0.16,0.16].forEach(function(o){
   var q1=proj(x+0.5+o,y,1),q2=proj(x+0.5+o,y+1,1);
   ctx.beginPath();ctx.moveTo(q1[0],q1[1]);ctx.lineTo(q2[0],q2[1]);ctx.stroke();});
  ctx.strokeStyle="#5a4632";ctx.lineWidth=Math.max(1,2.4*z);
  for(var i=0;i<3;i++){
   var s1=proj(x+0.28,y+0.18+i*0.32,0.8),s2=proj(x+0.72,y+0.18+i*0.32,0.8);
   ctx.beginPath();ctx.moveTo(s1[0],s1[1]);ctx.lineTo(s2[0],s2[1]);ctx.stroke();}
 }
 if(a.t==="park"){
  var pp=proj(x+0.5,y+0.5,0);
  ctx.strokeStyle="#cbb98f";ctx.lineWidth=4*z;
  var r1=proj(x+0.1,y+0.5,0),r2=proj(x+0.9,y+0.5,0);
  ctx.beginPath();ctx.moveTo(r1[0],r1[1]);ctx.lineTo(r2[0],r2[1]);ctx.stroke();
  if(!a.b)drawTree(x,y,a.tree||1,0.9);
 }
 if(sel&&sel.x===x&&sel.y===y)
  poly(diamond(x,y,1.2,0.02),null,"#ffe95a");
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
   [shade(car.color,0.75),shade(car.color,1),shade(car.color,1.15)],0.02);
  return true;
 });
}
function drawTrain(dt){
 trainWait-=dt;
 if(trainWait<=0){trainY+=dt*7;if(trainY>H+4){trainY=-8;trainWait=6+rnd()*8;}}
 if(trainY<-7)return;
 for(var i=0;i<3;i++){
  var ty=trainY+i*3.1;
  var f=boxIso(0.68,ty,0.64,2.9,30,["#b9c2c8","#d7dee2","#9aa6ae"],0.02);
  // blue-green stripe + windows on east face
  var p1=proj(1.32,ty+0.1,17),p2=proj(1.32,ty+2.8,17);
  ctx.strokeStyle="#1a7a8c";ctx.lineWidth=4*cam.zoom;
  ctx.beginPath();ctx.moveTo(p1[0],p1[1]);ctx.lineTo(p2[0],p2[1]);ctx.stroke();
  var w1=proj(1.32,ty+0.2,24),w2=proj(1.32,ty+2.7,24);
  ctx.strokeStyle="#24384a";ctx.lineWidth=5*cam.zoom;
  ctx.beginPath();ctx.moveTo(w1[0],w1[1]);ctx.lineTo(w2[0],w2[1]);ctx.stroke();
 }
}
function drawCity(dt){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 ctx.fillStyle="#5d8a4a";ctx.fillRect(0,0,w,h);
 // ground slab edge
 poly([proj(0,0,0),proj(W,0,0),proj(W,H,0),proj(0,H,0)],"#67904c");
 var order=[];
 for(var y=0;y<H;y++)for(var x=0;x<W;x++)order.push([x+y,x,y]);
 order.sort(function(a,b){return a[0]-b[0];});
 order.forEach(function(o){drawTile(o[1],o[2]);});
 order.forEach(function(o){
  var a=tile(o[1],o[2]);
  if(a.b)drawBuilding(o[1],o[2],a);
  else if(a.tree&&a.t==="grass")drawTree(o[1],o[2],a.tree,0.85);
 });
 drawCars(dt);drawTrain(dt);
 if(cam.zoom>0.66){
  drawLabel(13.5,10.2,4,"芸大通り");
  drawLabel(8.5,11.5,4,"大師通り");
  drawLabel(5.5,2.2,26,"雁耕坂");
  drawLabel(20.5,18.6,20,"利根川堤防");
  drawLabel(4.5,4.2,4,"東口ロータリー");
 }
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
 cam.zoom=Math.max(0.62,Math.min(0.95,r.width/430));
 var c=proj(10.5,10,0);
 cam.ox+=r.width/2-c[0];cam.oy+=r.height/2-c[1];
}
window.openSimCity=function(){
 root.classList.add("open");document.body.style.overflow="hidden";
 resize();if(!cam.ox)centerCam();
 msg=msg||"取手駅東口。区画を指定して街を育てよう";
 syncTools();updateStatus();lastT=performance.now();
 cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
};
function closeSimCity(){
 root.classList.remove("open");document.body.style.overflow="";
 cancelAnimationFrame(raf);save();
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
   var nz=Math.max(0.3,Math.min(1.7,cam.zoom*d/pinchD));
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
  var dx=(px-cam.ox)/(TW()/2),dy=(py-cam.oy)/(TH()/2);
  var tx=Math.floor((dx+dy)/2),ty=Math.floor((dy-dx)/2);
  if(inB(tx,ty))applyTool(tx,ty);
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
 var nz=Math.max(0.3,Math.min(1.7,cam.zoom*(e.deltaY<0?1.12:0.89)));
 cam.ox=cx-(cx-cam.ox)*nz/cam.zoom;
 cam.oy=cy-(cy-cam.oy)*nz/cam.zoom;
 cam.zoom=nz;
},{passive:false});
window.HVSimCity={open:window.openSimCity,close:closeSimCity,
 getState:function(){var c=counts();return {funds:funds,year:year,month:month,
  pop:c.pop,jobs:c.jobs,buildings:c.buildings,demand:demand,tool:tool,
  interior:interior?interior.b.name:null};},
 applyAt:function(x,y,t){if(t)tool=t;applyTool(x,y);return window.HVSimCity.getState();},
 tick:function(){tickMonth();return window.HVSimCity.getState();}};
syncTools();updateStatus();
})();
