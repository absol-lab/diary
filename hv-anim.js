/* Human Voyager 作画アニメーション — 歩行7コマ＋ポーズ6種。第四の壁突破あり。 */
(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var pos=document.getElementById('hvPos'); if(pos) pos.style.display='none';
  var WALK='https://lh3.googleusercontent.com/d/1Yt3v7w_2m4lzGPCC8AqB3TuU4Mx9L5eo=w1400';
  var POSES='https://lh3.googleusercontent.com/d/1ErSKUxrK5bqQtUuH5onzjSSEadGhxCV3=w1400';
  var el=document.createElement('div');
  el.style.cssText='position:absolute;left:47%;bottom:9%;height:58%;aspect-ratio:200/175;'
    +'transform:translateX(-50%);pointer-events:none;'
    +'background-image:url('+WALK+');background-size:700% 100%;background-repeat:no-repeat;'
    +'image-rendering:pixelated;filter:drop-shadow(0 6px 5px rgba(20,12,6,.35));';
  wrap.appendChild(el);
  var label=document.getElementById('hvPose');
  /* pose: 0しゃがむ 1手を振る 2寝転がる 3本 4絵 5ガラス */
  var SPOTS=[
    {x:24,y:12,h:56,pose:4,name:'絵を描いてる'},
    {x:47,y:15,h:54,pose:-1,name:'窓の外を見てる'},
    {x:72,y:13,h:56,pose:3,name:'本を読んでる'},
    {x:83,y:21,h:40,pose:2,name:'ベッドに寝転がってる'},
    {x:61,y:10,h:60,pose:-1,name:'観葉植物を眺めてる'},
    {x:38,y:8,h:62,pose:0,name:'しゃがんで床を見てる'},
    {x:44,y:8,h:64,pose:1,name:'手を振ってる'},
    {x:50,y:-6,h:118,pose:5,name:'画面の前に来てる'}
  ];
  var cur={x:47,y:11,h:58}, idx=-1, frame=0, mode='stay', target=null, t0=0, from=null;
  function setFrame(i){ el.style.backgroundPosition=(i*100/6)+'% 0'; }
  function setPose(i){
    el.style.backgroundImage='url('+POSES+')';
    el.style.backgroundSize='600% 100%';
    el.style.aspectRatio='233/458';
    el.style.backgroundPosition=(i*100/5)+'% 0';
  }
  function setWalk(){
    el.style.backgroundImage='url('+WALK+')';
    el.style.backgroundSize='700% 100%';
    el.style.aspectRatio='200/175';
  }
  function place(x,y,h,flip){
    el.style.left=x+'%'; el.style.bottom=y+'%'; el.style.height=h+'%';
    el.style.transform='translateX(-50%)'+(flip?' scaleX(-1)':'');
  }
  function next(){
    var i; do{ i=Math.floor(Math.random()*SPOTS.length); }while(i===idx);
    idx=i; target=SPOTS[i]; from={x:cur.x,y:cur.y,h:cur.h}; t0=performance.now();
    mode='walk'; setWalk();
    if(label) label.textContent='移動中…';
  }
  var lastFrame=0;
  function tick(now){
    requestAnimationFrame(tick);
    if(mode==='walk'){
      var d=Math.hypot(target.x-from.x,(target.y-from.y)*1.6);
      var dur=Math.max(900,d*55), p=Math.min(1,(now-t0)/dur);
      var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      cur.x=from.x+(target.x-from.x)*e;
      cur.y=from.y+(target.y-from.y)*e;
      cur.h=from.h+(target.h-from.h)*e;
      place(cur.x,cur.y,cur.h,target.x<from.x);
      if(now-lastFrame>110){ lastFrame=now; frame=(frame+1)%7; setFrame(frame); }
      if(p>=1){
        mode='stay'; t0=now;
        if(label) label.textContent=target.name;
        if(target.pose>=0) setPose(target.pose); else { setWalk(); setFrame(3); }
        place(cur.x,cur.y,cur.h,false);
        if(target.pose===2) el.style.transform='translateX(-50%) rotate(-9deg)';
        setTimeout(next,6000+Math.random()*6000);
      }
    } else if(target && target.pose===1){
      el.style.transform='translateX(-50%) rotate('+Math.sin(now/280)*2.2+'deg)';
    } else if(target && target.pose===5){
      var s=1+Math.sin(now/900)*0.015;
      el.style.transform='translateX(-50%) scale('+s+')';
    }
  }
  place(cur.x,cur.y,cur.h,false); setFrame(3);
  setTimeout(next,2500);
  requestAnimationFrame(tick);
})();
