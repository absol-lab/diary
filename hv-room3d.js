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

    function M(c){ return new THREE.MeshLambertMaterial({color:c}); }
    function box(w,h,d,c,x,y,z,ry){
      var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));
      m.position.set(x,y,z); if(ry)m.rotation.y=ry;
      m.castShadow=true; m.receiveShadow=true; scene.add(m); return m;
    }
    /* 部屋 */
    box(7,0.1,6,0x6e5138,0,-0.05,-0.6);                       /* 床 */
    for(var i=0;i<9;i++) box(7,0.012,0.03,0x543e2a,0,0.006,-3.2+i*0.62);
    box(7,3.4,0.1,0xcabfa8,0,1.7,-2.6);                       /* 奥壁 */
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
    var rug=new THREE.Mesh(new THREE.CircleGeometry(1.05,20),M(0x7d6a52));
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
    var torso=new THREE.Mesh(new THREE.SphereGeometry(0.265,16,12),scorched('#dcc7a4','#211c18',0.72));
    torso.scale.set(1.1,1.18,0.82); torso.position.y=0.22; torso.castShadow=true; chest.add(torso);
    var neck=new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.075,0.15,10),CREAM);
    neck.position.y=0.55; chest.add(neck);
    var headG=new THREE.Group(); headG.position.y=0.60; chest.add(headG);
    var head=new THREE.Mesh(new THREE.SphereGeometry(0.175,16,12),scorched('#4a4238','#17171c',0.8));
    var faceP=new THREE.Mesh(new THREE.PlaneGeometry(0.21,0.30),
      new THREE.MeshBasicMaterial({map:faceTex().map,transparent:true}));
    faceP.position.set(0,0.15,0.148); headG.add(faceP);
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
      hip.add(seg(0.10,0.39,scorched('#e6d6b8','#241f1c',0.5)));
      var knee=new THREE.Group(); knee.position.y=-0.45; hip.add(knee);
      knee.add(seg(0.08,0.37,shin));
      var foot=new THREE.Mesh(new THREE.SphereGeometry(0.085,10,8),shin);
      foot.scale.set(0.85,0.45,1.75); foot.position.set(0,-0.46,0.07);
      foot.castShadow=true; knee.add(foot);
      return {hip:hip,knee:knee};
    }
    var armL=arm(-1,scorched('#4a3f74','#241f38',0.5),scorched('#c23b2e','#5e1a14',0.35)), armR=arm(1,scorched('#3a3a40','#1d1d22',0.5),scorched('#e3d2b2','#2a2420',0.45));
    var legL=leg(-1,scorched('#e9dabf','#3a3026',0.25)), legR=leg(1,scorched('#2f9e86','#173f36',0.35));
    root.position.set(0.1,0,-0.35); root.rotation.y=-0.25;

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
    var clock=new THREE.Clock();
    function tick(){
      requestAnimationFrame(tick);
      var t=clock.getElapsedTime();
      var w=wrap.clientWidth,h=wrap.clientHeight;
      var pw=Math.max(2,Math.round(w/3.2)),ph=Math.max(2,Math.round(h/3.2));
      if(w&&h&&canvas.width!==pw){ renderer.setSize(pw,ph,false);
        camera.aspect=w/h; camera.updateProjectionMatrix(); }
      chest.position.y=0.26+Math.sin(t*1.6)*0.008;
      headG.rotation.y=Math.sin(t*0.4)*0.35;
      armL.sh.rotation.x=Math.sin(t*1.6)*0.04;
      armR.sh.rotation.x=-Math.sin(t*1.6)*0.04;
      var R=4.35;
      camera.position.set(Math.sin(yaw)*R,1.72+pitch*2.2,Math.cos(yaw)*R-0.0);
      camera.lookAt(0,1.02,-0.4);
      renderer.render(scene,camera);
    }
    tick();
  }
})();
