/* Human Voyager 部屋ごと3D（PS2風）試作 — 部屋と体が同じ空間。 */
(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var pos=document.getElementById('hvPos'); if(pos) pos.style.display='none';
  var img=wrap.querySelector('img'); if(img) img.style.display='none';
  var canvas=document.createElement('canvas');
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated;border-radius:inherit;';
  wrap.appendChild(canvas);
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload=init; document.head.appendChild(s);
  function init(){
    var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false});
    renderer.setPixelRatio(1); renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.BasicShadowMap;
    var scene=new THREE.Scene();
    scene.background=new THREE.Color(0x2a2118);
    scene.fog=new THREE.Fog(0x2a2118,7,13);
    var camera=new THREE.PerspectiveCamera(42,1.35,0.1,40);
    camera.position.set(0,1.72,4.35); camera.lookAt(0,1.02,-0.4);
    scene.add(new THREE.HemisphereLight(0xd8e4ee,0x4a3826,0.75));
    var sun=new THREE.DirectionalLight(0xffe9c4,1.05);
    sun.position.set(-1.6,3.2,-1.2); sun.castShadow=true;
    sun.shadow.mapSize.set(512,512); scene.add(sun);
    var lamp=new THREE.PointLight(0xffc98a,0.55,5); lamp.position.set(1.85,1.5,-0.9); scene.add(lamp);


    function photoTex(uri,rx,ry){
      var t=new THREE.TextureLoader().load(uri);
      t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rx||1,ry||1);
      t.magFilter=THREE.NearestFilter; t.minFilter=THREE.NearestFilter;
      return new THREE.MeshLambertMaterial({map:t});
    }
    function M(c){ return new THREE.MeshLambertMaterial({color:c}); }
    function box(w,h,d,c,x,y,z,ry){
      var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));
      m.position.set(x,y,z); if(ry)m.rotation.y=ry;
      m.castShadow=true; m.receiveShadow=true; scene.add(m); return m;
    }
    /* 部屋 */
    var floorM=new THREE.Mesh(new THREE.BoxGeometry(7,0.1,6),photoTex('data:image/jpeg;base64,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',3,3)); floorM.position.set(0,-0.05,-0.6); floorM.receiveShadow=true; scene.add(floorM);                       /* 床 */
    for(var i=0;i<9;i++) box(7,0.012,0.03,0x543e2a,0,0.006,-3.2+i*0.62);
    var wallM=new THREE.Mesh(new THREE.BoxGeometry(7,3.4,0.1),photoTex('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDQozQaSuU6gNJQaSgBDSZpSaaTQAhoopDQAE0lBpKADNIaM0maAAmmmlJpKAEJpM0UlAGgaSikzQAUlGaQ0AIaQmlppoAM0maKSgANIaKSgAzSUUhNAAaSgmkoAM0lFIaAL9JRmkzQAGm5pTTaAFzSGjNNzQAUlFGaAEpDRSGgApCaM0lABSUUlABSUUlAF+koooAQmkzQTSGgBDRRTaACkpc0lACUlKaSgBKQmlpKACkopKACkNFJQBeopB0ozQAhpM0GkJoAKbRSUALmmk0UlABmjNJSUALmkNBNJQAUlFJQAGkozSGgC/nikNA6UUAIaSlpuaACmmlzSGgBDSUGigBDSUpptACUUUlAAaSiigBKQ0UhpAX1PFFIOlFMApDRmkNACGkpaSgBDSUGkNACGkozSUAFIaWkJoAKaTS5pKAEpKWmmpGX1PFKTTRS1QhKSlppoADSUd6SgANIaDTaAA0lBpCaADNITRSUABpDQaSkAhNJQaSkNH//2Q==',2,1)); wallM.position.set(0,1.7,-2.6); wallM.receiveShadow=true; scene.add(wallM);                       /* 奥壁 */
    box(0.1,3.4,6,0xbfb096,-3.1,1.7,-0.6);
    box(0.1,3.4,6,0xb5a488,3.1,1.7,-0.6);
    /* 窓 */
    box(1.7,1.9,0.06,0x9db8c4,-0.55,1.85,-2.53);
    box(1.86,0.09,0.1,0x7a5c3e,-0.55,2.83,-2.5);
    box(1.86,0.09,0.12,0x7a5c3e,-0.55,0.87,-2.5);
    box(0.07,1.9,0.09,0x7a5c3e,-0.55,1.85,-2.5);
    box(0.5,2.15,0.08,0xa89a86,-1.62,1.8,-2.48);              /* カーテン */
    box(0.5,2.15,0.08,0xa89a86,0.52,1.8,-2.48);
    var sky=new THREE.Mesh(new THREE.PlaneGeometry(1.62,1.82),
      new THREE.MeshBasicMaterial({color:0xcfe0e8}));
    sky.position.set(-0.55,1.85,-2.56); scene.add(sky);
    /* ラグ */
    var rug=new THREE.Mesh(new THREE.CircleGeometry(1.05,20),photoTex('data:image/jpeg;base64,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',2,2));
    rug.rotation.x=-Math.PI/2; rug.position.set(-0.1,0.012,0.35);
    rug.receiveShadow=true; scene.add(rug);
    /* 本棚 */
    box(1.25,2.25,0.05,0x6e4e30,1.75,1.13,-2.44);
    box(0.06,2.25,0.34,0x7d5a38,1.15,1.13,-2.28);
    box(0.06,2.25,0.34,0x7d5a38,2.35,1.13,-2.28);
    box(1.25,0.06,0.34,0x7d5a38,1.75,2.24,-2.28);
    var bookCols=[0x8a4a3a,0x4a5a6a,0xa08b5a,0x5a6a4a,0xcabfa8,0x6a4a5a];
    for(var sh=0;sh<4;sh++){
      box(1.13,0.05,0.3,0x6e4e30,1.75,0.42+sh*0.52,-2.26);
      for(var b=0;b<9;b++){
        if(Math.random()<0.16) continue;
        box(0.09,0.34+Math.random()*0.1,0.22,bookCols[(b+sh)%6],
          1.28+b*0.115,0.62+sh*0.52,-2.26);
      }
    }
    /* 机とランプ */
    box(1.15,0.06,0.55,0x8a6a44,1.8,0.78,-1.55);
    [[1.3,-1.78],[2.3,-1.78],[1.3,-1.32],[2.3,-1.32]].forEach(function(p){
      box(0.06,0.78,0.06,0x6e5238,p[0],0.39,p[1]); });
    box(0.34,0.04,0.26,0xe8e0cc,1.62,0.83,-1.55,0.2);
    var shade=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.17,0.2,10),
      new THREE.MeshBasicMaterial({color:0xf2d8a8}));
    shade.position.set(2.18,1.22,-1.66); scene.add(shade);
    box(0.04,0.42,0.04,0x4a3a28,2.18,0.98,-1.66);
    /* ベッド */
    box(1.15,0.32,2.1,0x9a7a56,2.35,0.24,-0.15);
    box(1.08,0.2,2.0,0xd8d2c2,2.35,0.48,-0.15);
    box(1.08,0.1,1.25,0xb8ac94,2.35,0.55,0.22);
    box(0.62,0.14,0.4,0xece6d6,2.35,0.6,-0.95);
    /* イーゼル */
    var easel=new THREE.Group(); easel.position.set(-1.95,0,-1.15); easel.rotation.y=0.5; scene.add(easel);
    function ebox(w,h,d,c,x,y,z,rz){ var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));
      m.position.set(x,y,z); if(rz)m.rotation.z=rz; m.castShadow=true; easel.add(m); return m; }
    ebox(0.06,1.9,0.06,0x8a6a44,-0.34,0.95,0,0.1);
    ebox(0.06,1.9,0.06,0x8a6a44,0.34,0.95,0,-0.1);
    ebox(0.85,0.06,0.08,0x8a6a44,0,0.55,0.03);
    ebox(0.78,0.98,0.04,0xe6ddc8,0,1.12,0.05);
    ebox(0.6,0.7,0.045,0x9a8a72,0,1.16,0.055);
    /* 観葉植物 */
    var pot=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.13,0.3,10),M(0x9a5f3d));
    pot.position.set(0.95,0.15,-1.7); pot.castShadow=true; scene.add(pot);
    for(var lf=0;lf<7;lf++){
      var leaf=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.55,6),M(0x4d6a42));
      var a=lf/7*Math.PI*2;
      leaf.position.set(0.95+Math.cos(a)*0.12,0.55,-1.7+Math.sin(a)*0.12);
      leaf.rotation.set(Math.sin(a)*0.5,0,Math.cos(a)*0.5); scene.add(leaf);
    }

    /* Human Voyager — デッサン人形のデザインそのまま */

    function scorched(base,dark,amount){
      var c=document.createElement('canvas'); c.width=64; c.height=128;
      var g=c.getContext('2d'); var gr=g.createLinearGradient(0,0,0,128);
      gr.addColorStop(0,dark); gr.addColorStop(Math.min(1,amount),base); gr.addColorStop(1,base);
      g.fillStyle=gr; g.fillRect(0,0,64,128);
      for(var i=0;i<260;i++){ g.fillStyle='rgba(20,16,12,'+(Math.random()*0.16)+')';
        g.fillRect(Math.random()*64,Math.random()*128*amount*1.4,2,3); }
      var t=new THREE.CanvasTexture(c); return new THREE.MeshLambertMaterial({map:t});
    }
    function faceTex(){
      var c=document.createElement('canvas'); c.width=128; c.height=128;
      var g=c.getContext('2d'); g.clearRect(0,0,128,128);
      [38,84].forEach(function(x){
        g.fillStyle='rgba(216,204,224,0.85)';
        g.beginPath(); g.ellipse(x,58,15,26,0,0,7); g.fill();
        g.fillStyle='rgba(30,28,36,0.9)';
        g.fillRect(x-9,50,6,4); g.fillRect(x+4,50,6,4);
        g.fillRect(x-2,58,4,10); g.fillRect(x-6,76,12,3);
        for(var i=0;i<120;i++){ g.fillStyle='rgba(27,27,32,'+(Math.random()*0.5)+')';
          g.fillRect(x-15+Math.random()*30,32+Math.random()*52,2,2); }
      });
      return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)});
    }
    var BLACK=M(0x26262b),DARK=M(0x191a1f),CREAM=M(0xead9bd),
        BLUE=M(0x33456b),RED=M(0xb23a30),TEAL=M(0x2f9e86);
    function seg(r,len,mat){
      var g=new THREE.Group();
      var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.9,len,10),mat);
      c.position.y=-len/2; c.castShadow=true; g.add(c);
      var a=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),mat); a.castShadow=true; g.add(a);
      var b=new THREE.Mesh(new THREE.SphereGeometry(r*0.9,10,8),mat);
      b.position.y=-len; b.castShadow=true; g.add(b);
      return g;
    }
    var root=new THREE.Group(); scene.add(root);
    var hips=new THREE.Group(); hips.position.y=0.94; root.add(hips);
    var pelvis=new THREE.Mesh(new THREE.SphereGeometry(0.20,14,10),scorched('#e3d2b2','#2a2420',0.55));
    pelvis.scale.set(1.02,0.8,0.84); pelvis.castShadow=true; hips.add(pelvis);
    for(var wr=0;wr<3;wr++){
      var ring=new THREE.Mesh(new THREE.TorusGeometry(0.145-wr*0.008,0.028,8,16),CREAM);
      ring.rotation.x=Math.PI/2; ring.position.y=0.14+wr*0.055; ring.castShadow=true; hips.add(ring);
    }
    var chest=new THREE.Group(); chest.position.y=0.26; hips.add(chest);
    var torso=new THREE.Mesh(new THREE.SphereGeometry(0.265,16,12),new THREE.MeshLambertMaterial({map:new THREE.TextureLoader().load('data:image/jpeg;base64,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')}));
    torso.scale.set(1.1,1.18,0.82); torso.position.y=0.22; torso.castShadow=true; chest.add(torso);
    var neck=new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.075,0.15,10),CREAM);
    neck.position.y=0.55; chest.add(neck);
    var headG=new THREE.Group(); headG.position.y=0.60; chest.add(headG);
    var head=new THREE.Mesh(new THREE.SphereGeometry(0.175,16,12),scorched('#4a4238','#17171c',0.8));
    var faceP=new THREE.Mesh(new THREE.PlaneGeometry(0.20,0.30),
      new THREE.MeshBasicMaterial({map:new THREE.TextureLoader().load('data:image/jpeg;base64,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')}));
    faceP.position.set(0,0.15,0.145); headG.add(faceP);
    head.scale.set(0.86,1.24,0.94); head.position.y=0.16; head.castShadow=true; headG.add(head);
    function arm(side,up,fore){
      var sh=new THREE.Group(); sh.position.set(0.295*side,0.42,0); chest.add(sh);
      var ball=new THREE.Mesh(new THREE.SphereGeometry(0.095,12,10),side<0?BLACK:CREAM);
      ball.castShadow=true; sh.add(ball);
      sh.add(seg(0.078,0.29,up));
      var el=new THREE.Group(); el.position.y=-0.33; sh.add(el);
      el.add(seg(0.072,0.27,fore));
      var hand=new THREE.Mesh(new THREE.SphereGeometry(0.075,10,8),side<0?BLACK:CREAM);
      hand.scale.set(0.75,1.5,0.32); hand.position.y=-0.42; hand.castShadow=true; el.add(hand);
      sh.rotation.z=0.13*side; el.rotation.x=-0.14;
      return {sh:sh,el:el};
    }
    function leg(side,shin){
      var hip=new THREE.Group(); hip.position.set(0.125*side,-0.05,0); hips.add(hip);
      hip.add(seg(0.10,0.39,photoTex('data:image/jpeg;base64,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')));
      var knee=new THREE.Group(); knee.position.y=-0.45; hip.add(knee);
      knee.add(seg(0.08,0.37,shin));
      var foot=new THREE.Mesh(new THREE.SphereGeometry(0.085,10,8),shin);
      foot.scale.set(0.85,0.45,1.75); foot.position.set(0,-0.46,0.07);
      foot.castShadow=true; knee.add(foot);
      return {hip:hip,knee:knee};
    }
    var armL=arm(-1,photoTex('data:image/jpeg;base64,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'),scorched('#c23b2e','#5e1a14',0.35)), armR=arm(1,photoTex('data:image/jpeg;base64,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'),scorched('#e3d2b2','#2a2420',0.45));
    var legL=leg(-1,scorched('#e9dabf','#3a3026',0.25)), legR=leg(1,scorched('#2f9e86','#173f36',0.35));
    root.position.set(0.1,0,-0.35); root.rotation.y=-0.25;

    var brush=new THREE.Group();
    var bh=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.24,6),M(0x8a5a34)); brush.add(bh);
    var bt=new THREE.Mesh(new THREE.ConeGeometry(0.02,0.07,6),M(0x2a2a30)); bt.position.y=0.15; brush.add(bt);
    brush.position.set(0,-0.45,0.03); brush.rotation.x=1.1; brush.visible=false; armR.el.add(brush);
    var book=new THREE.Group();
    var bk1=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.24,0.02),M(0xe8e0cc)); bk1.rotation.y=0.35; book.add(bk1);
    var bk2=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.24,0.02),M(0xded2ba)); bk2.rotation.y=-0.35; bk2.position.x=0.11; book.add(bk2);
    book.position.set(0.12,0.32,0.34); book.rotation.x=-0.5; book.visible=false; chest.add(book);
    var yaw=0,pitch=0,drag=null;
    wrap.style.touchAction='none';
    wrap.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,moved:false}; });
    wrap.addEventListener('pointermove',function(e){ if(!drag)return;
      var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
      if(Math.abs(dx)+Math.abs(dy)>4) drag.moved=true;
      yaw=Math.max(-0.85,Math.min(0.85,yaw-dx*0.005));
      pitch=Math.max(-0.35,Math.min(0.45,pitch+dy*0.004));
      drag.x=e.clientX; drag.y=e.clientY; });
    wrap.addEventListener('pointerup',function(e){
      if(drag&&drag.moved){ e.stopPropagation(); e.preventDefault(); } drag=null; },true);

    /* 行動：歩いて移動→行動、表示ラベルも同じ状態から */
    var SPOTS=[
      {x:-1.35,z:-0.55,ry:-0.9,act:'paint',label:'絵を描いてる',dur:9},
      {x:-0.55,z:-1.75,ry:3.14,act:'window',label:'窓の外を見てる',dur:7},
      {x:1.35,z:-1.15,ry:2.6,act:'read',label:'本を読んでる',dur:9},
      {x:2.35,z:-0.15,ry:0,act:'lie',label:'ベッドに寝転がってる',dur:10},
      {x:0.55,z:-1.15,ry:2.2,act:'plant',label:'観葉植物を眺めてる',dur:6},
      {x:-0.2,z:0.55,ry:0.2,act:'crouch',label:'しゃがんでる',dur:5},
      {x:0.1,z:0.9,ry:0,act:'wave',label:'手を振ってる',dur:5},
      {x:0,z:2.35,ry:0,act:'glass',label:'画面の向こうを見てる',dur:6},
      {x:-0.9,z:0.2,ry:1.2,act:'idle',label:'ぼんやりしてる',dur:6}
    ];
    var cur=null,phase='act',phaseT=0,from=null,walkDur=1,lastT=0;
    var poseEl=document.getElementById('hvPose');
    function setLabel(txt){ if(poseEl) poseEl.textContent=txt; }
    function pick(){
      var n; do{ n=SPOTS[Math.floor(Math.random()*SPOTS.length)]; }while(n===cur);
      from={x:root.position.x,z:root.position.z};
      cur=n; phase='walk'; phaseT=0;
      var d=Math.hypot(cur.x-from.x,cur.z-from.z);
      walkDur=Math.max(0.8,d/0.85);
      setLabel('歩いてる');
      brush.visible=false; book.visible=false;
    }
    function lerp(a,b,k){ return a+(b-a)*k; }
    function angLerp(a,b,k){ var d=(b-a)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return a+d*k; }
    function resetPose(){
      hips.position.y=0.94; hips.rotation.set(0,0,0); chest.rotation.set(0,0,0);
      armL.sh.rotation.set(0,0,-0.13); armR.sh.rotation.set(0,0,0.13);
      armL.el.rotation.x=-0.14; armR.el.rotation.x=-0.14;
      legL.hip.rotation.x=0; legR.hip.rotation.x=0;
      legL.knee.rotation.x=0; legR.knee.rotation.x=0;
      headG.rotation.set(0,0,0);
    }
    function step(t){
      var dt=Math.min(0.05,t-lastT||0.016); lastT=t; phaseT+=dt;
      if(!cur){ cur=SPOTS[8]; phase='act'; phaseT=0; setLabel(cur.label); }
      if(phase==='walk'){
        var k=Math.min(1,phaseT/walkDur), e=k*k*(3-2*k);
        var nx=lerp(from.x,cur.x,e), nz=lerp(from.z,cur.z,e);
        var dir=Math.atan2(cur.x-from.x,cur.z-from.z);
        root.rotation.y=angLerp(root.rotation.y,dir,0.12);
        root.position.x=nx; root.position.z=nz;
        var sw=Math.sin(t*7.5);
        resetPose();
        legL.hip.rotation.x=sw*0.55; legR.hip.rotation.x=-sw*0.55;
        legL.knee.rotation.x=Math.max(0,-sw)*0.7; legR.knee.rotation.x=Math.max(0,sw)*0.7;
        armL.sh.rotation.x=-sw*0.45; armR.sh.rotation.x=sw*0.45;
        hips.position.y=0.94+Math.abs(Math.cos(t*7.5))*0.035;
        chest.rotation.x=0.06;
        if(k>=1){ phase='act'; phaseT=0; setLabel(cur.label);
          brush.visible=(cur.act==='paint'); book.visible=(cur.act==='read'); }
      } else {
        resetPose();
        root.rotation.y=angLerp(root.rotation.y,cur.ry,0.06);
        chest.position.y=0.26+Math.sin(t*1.6)*0.008;
        var a=cur.act;
        if(a==='paint'){ armR.sh.rotation.x=-0.9+Math.sin(t*2.6)*0.16; armR.el.rotation.x=-0.5+Math.cos(t*2.6)*0.2;
          headG.rotation.x=0.12; chest.rotation.x=0.1; }
        else if(a==='read'){ armL.sh.rotation.x=-0.75; armR.sh.rotation.x=-0.75;
          armL.el.rotation.x=-0.7; armR.el.rotation.x=-0.7; headG.rotation.x=0.38; }
        else if(a==='lie'){ root.position.y=0.42; hips.rotation.x=-Math.PI/2+0.08; hips.position.y=0.35;
          armL.sh.rotation.z=-0.5; armR.sh.rotation.z=0.5; }
        else if(a==='window'){ headG.rotation.y=Math.sin(t*0.35)*0.3; armL.sh.rotation.x=-0.25; armR.sh.rotation.x=-0.25; }
        else if(a==='plant'){ hips.position.y=0.72; legL.hip.rotation.x=-0.9; legR.hip.rotation.x=-0.9;
          legL.knee.rotation.x=1.5; legR.knee.rotation.x=1.5; chest.rotation.x=0.35; headG.rotation.x=0.2; }
        else if(a==='crouch'){ hips.position.y=0.55; legL.hip.rotation.x=-1.9; legR.hip.rotation.x=-1.9;
          legL.knee.rotation.x=2.2; legR.knee.rotation.x=2.2; chest.rotation.x=0.45;
          armL.sh.rotation.x=-0.6; armR.sh.rotation.x=-0.6; }
        else if(a==='wave'){ armR.sh.rotation.z=2.6; armR.el.rotation.z=Math.sin(t*6)*0.5; headG.rotation.z=0.1; }
        else if(a==='glass'){ armL.sh.rotation.x=-1.35; armR.sh.rotation.x=-1.35;
          armL.el.rotation.x=-0.1; armR.el.rotation.x=-0.1; headG.rotation.x=-0.08; }
        else { headG.rotation.y=Math.sin(t*0.4)*0.35;
          armL.sh.rotation.x=Math.sin(t*1.6)*0.04; armR.sh.rotation.x=-Math.sin(t*1.6)*0.04; }
        if(a!=='lie') root.position.y=0;
        if(phaseT>cur.dur){ root.position.y=0; pick(); }
      }
    }
    var clock=new THREE.Clock();
    function tick(){
      requestAnimationFrame(tick);
      var t=clock.getElapsedTime();
      var w=wrap.clientWidth,h=wrap.clientHeight;
      var pw=Math.max(2,Math.round(w/3.2)),ph=Math.max(2,Math.round(h/3.2));
      if(w&&h&&canvas.width!==pw){ renderer.setSize(pw,ph,false);
        camera.aspect=w/h; camera.updateProjectionMatrix(); }
      step(t);
      var R=4.35;
      camera.position.set(Math.sin(yaw)*R,1.72+pitch*2.2,Math.cos(yaw)*R-0.0);
      camera.lookAt(0,1.02,-0.4);
      renderer.render(scene,camera);
    }
    tick();
  }
})();
