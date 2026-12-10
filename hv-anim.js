/* Human Voyager 作画アニメーション v2 — 部屋のパースに沿って歩く。
   床の奥行き(z)で足の位置と大きさが決まる。方向で歩行シートを切替。
   行動も静止画でなくループ作画。第四の壁突破あり。 */
(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var pos=document.getElementById('hvPos'); if(pos) pos.style.display='none';
  var L='https://lh3.googleusercontent.com/d/';
  var SHEETS={
    side:{url:L+'1Yt3v7w_2m4lzGPCC8AqB3TuU4Mx9L5eo=w1400',n:7,ar:'200/175'},
    front:{url:L+'1lNhFxs79BC4Cl5JpxHWjVK9CDYiVGYIr=w1600',n:8,ar:'200/717'},
    back:{url:L+'1_yvaHp2GeUuE7kgllTpBF_Xx0YZRyRsd=w1600',n:8,ar:'200/382'},
    paint:{url:L+'1uT7jd9EAUvkBejaLnvr8faQiW9mwgdxt=w1600',n:6,ar:'266/504'},
    read:{url:L+'1qwTWYje2MDuZmy6p9G0s_UjIwZ_6jT6C=w1600',n:6,ar:'266/511'},
    poses:{url:L+'1ErSKUxrK5bqQtUuH5onzjSSEadGhxCV3=w1400',n:6,ar:'233/458'}
  };
  Object.keys(SHEETS).forEach(function(k){ var i=new Image(); i.src=SHEETS[k].url; });
  var shadow=document.createElement('div');
  shadow.style.cssText='position:absolute;left:47%;bottom:8%;width:16%;height:3.2%;'
    +'transform:translateX(-50%);border-radius:50%;pointer-events:none;'
    +'background:radial-gradient(ellipse at center,rgba(24,14,6,.42),rgba(24,14,6,0) 70%);';
  wrap.appendChild(shadow);
  var el=document.createElement('div');
  el.style.cssText='position:absolute;left:47%;bottom:9%;height:56%;'
    +'transform:translateX(-50%);pointer-events:none;background-repeat:no-repeat;'
    +'image-rendering:pixelated;';
  wrap.appendChild(el);
  var label=document.getElementById('hvPose');
  var sheet='side', frame=0;
  function setSheet(name,f){
    sheet=name; var s=SHEETS[name];
    el.style.backgroundImage='url('+s.url+')';
    el.style.backgroundSize=(s.n*100)+'% 100%';
    el.style.aspectRatio=s.ar;
    setFrame(f||0);
  }
  function setFrame(i){
    frame=i; var n=SHEETS[sheet].n;
    el.style.backgroundPosition=(n>1?i*100/(n-1):0)+'% 0';
  }
  /* 床のパース: z=0 奥(窓際) 〜 1 手前。足のbottomと高さが連動 */
  function floorY(z){ return 26-Math.pow(z,1.25)*30; }        /* % */
  function heightAt(z){ return 34+Math.pow(z,1.15)*52; }      /* % */
  var SPOTS=[
    {x:22,z:0.28,act:'paint',name:'絵を描いてる'},
    {x:46,z:0.12,act:'poses',pose:5,name:'窓の外を見てる',back:true},
    {x:70,z:0.30,act:'read',name:'本を読んでる'},
    {x:83,z:0.42,act:'poses',pose:2,name:'ベッドに寝転がってる',lie:true},
    {x:60,z:0.38,act:'poses',pose:0,name:'観葉植物を眺めてる'},
    {x:36,z:0.62,act:'poses',pose:0,name:'しゃがんで床を見てる'},
    {x:44,z:0.66,act:'poses',pose:1,name:'手を振ってる'},
    {x:50,z:1.28,act:'poses',pose:5,name:'画面の前に来てる',glass:true}
  ];
  var cur={x:47,z:0.45}, idx=-1, mode='stay', target=null, from=null, t0=0, lastF=0, flip=false;
  function place(){
    var y=floorY(cur.z), h=heightAt(cur.z);
    el.style.left=cur.x+'%'; el.style.bottom=y+'%'; el.style.height=h+'%';
    el.style.transform='translateX(-50%)'+(flip?' scaleX(-1)':'')
      +(mode==='stay'&&target&&target.lie?' rotate(-9deg)':'');
    shadow.style.left=cur.x+'%'; shadow.style.bottom=(y-0.6)+'%';
    shadow.style.width=(9+cur.z*13)+'%';
    shadow.style.opacity=mode==='stay'&&target&&target.lie?0.35:1;
  }
  function next(){
    var i; do{ i=Math.floor(Math.random()*SPOTS.length); }while(i===idx);
    idx=i; target=SPOTS[i]; from={x:cur.x,z:cur.z}; t0=performance.now(); mode='walk';
    var dx=target.x-from.x, dz=target.z-from.z;
    if(Math.abs(dz)>Math.abs(dx)*0.55) setSheet(dz>0?'front':'back');
    else setSheet('side');
    flip=sheet==='side'&&dx<0;
    if(label) label.textContent='移動中…';
  }
  function tick(now){
    requestAnimationFrame(tick);
    if(mode==='walk'){
      var d=Math.hypot(target.x-from.x,(target.z-from.z)*46);
      var dur=Math.max(1000,d*62), p=Math.min(1,(now-t0)/dur);
      var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
      cur.x=from.x+(target.x-from.x)*e;
      cur.z=from.z+(target.z-from.z)*e;
      place();
      var stepMs=sheet==='side'?105:120;
      if(now-lastF>stepMs){ lastF=now; setFrame((frame+1)%SHEETS[sheet].n); }
      if(p>=1){
        mode='stay'; flip=false;
        if(label) label.textContent=target.name;
        if(target.back) setSheet('back',2);
        else if(target.act==='paint') setSheet('paint',0);
        else if(target.act==='read') setSheet('read',0);
        else setSheet('poses',target.pose||0);
        place();
        setTimeout(next,6500+Math.random()*6000);
      }
    } else if(target){
      if((sheet==='paint'||sheet==='read')&&now-lastF>240){
        lastF=now; setFrame((frame+1)%SHEETS[sheet].n);
      }
      if(target.pose===1&&sheet==='poses')
        el.style.transform='translateX(-50%) rotate('+Math.sin(now/300)*2+'deg)';
      if(target.glass)
        el.style.transform='translateX(-50%) scale('+(1+Math.sin(now/950)*0.012)+')';
    }
  }
  setSheet('side',3); place();
  setTimeout(next,2200);
  requestAnimationFrame(tick);
})();
