/* Human Voyager 3D — 関節のある体。部屋の中を歩き、しゃがみ、手を振り、寝転がる。 */
(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var canvas=document.createElement('canvas');
  canvas.id='hv3d'; canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated;';
  wrap.appendChild(canvas);
  var s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload=init; s.onerror=function(){ canvas.remove(); };
  document.head.appendChild(s);

  function init(){
    var pos=document.getElementById('hvPos'); if(pos) pos.style.display='none';
    var renderer=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});
    renderer.setPixelRatio(1);
    var scene=new THREE.Scene();
    var camera=new THREE.PerspectiveCamera(38,1.4,0.1,50);
    camera.position.set(0,1.55,4.6); camera.lookAt(0,0.95,0);
    scene.add(new THREE.HemisphereLight(0xfff2e0,0x4a3826,0.95));
    var key=new THREE.DirectionalLight(0xffe8c8,0.85); key.position.set(2.2,3.4,2.6); scene.add(key);
    var rim=new THREE.DirectionalLight(0xbfd4ff,0.35); rim.position.set(-2.4,2,-2); scene.add(rim);

    function mat(c){ return new THREE.MeshToonMaterial({color:c}); }
    var BLACK=mat(0x2b2b30), CREAM=mat(0xf0e4cf), BLUE=mat(0x3d4d6e), RED=mat(0xb0503f), TEAL=mat(0x4d9a84), DARK=mat(0x17181c);
    function capsule(r,len,m){ var g=new THREE.Group();
      var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.92,len,14),m); c.position.y=-len/2; g.add(c);
      var a=new THREE.Mesh(new THREE.SphereGeometry(r,14,12),m); g.add(a);
      var b=new THREE.Mesh(new THREE.SphereGeometry(r*0.92,14,12),m); b.position.y=-len; g.add(b);
      return g; }
    function ball(r,m){ return new THREE.Mesh(new THREE.SphereGeometry(r,18,14),m); }

    var root=new THREE.Group(); root.scale.set(0.74,0.74,0.74); scene.add(root);          // 位置（部屋の中）
    var hips=new THREE.Group(); hips.position.y=0.98; root.add(hips);
    var pelvis=new THREE.Mesh(new THREE.SphereGeometry(0.21,20,16),BLACK);
    pelvis.scale.set(1.05,0.78,0.82); hips.add(pelvis);
    var waist=new THREE.Mesh(new THREE.CylinderGeometry(0.145,0.165,0.16,16),CREAM);
    waist.position.y=0.17; hips.add(waist);
    var chest=new THREE.Group(); chest.position.y=0.24; hips.add(chest);
    var torso=new THREE.Mesh(new THREE.SphereGeometry(0.27,22,18),BLACK);
    torso.scale.set(1.08,1.22,0.8); torso.position.y=0.24; chest.add(torso);
    var neck=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.08,0.14,12),CREAM);
    neck.position.y=0.58; chest.add(neck);
    var headG=new THREE.Group(); headG.position.y=0.64; chest.add(headG);
    var head=new THREE.Mesh(new THREE.SphereGeometry(0.185,24,20),DARK);
    head.scale.set(0.88,1.22,0.95); head.position.y=0.17; headG.add(head);
    var face=new THREE.Mesh(new THREE.SphereGeometry(0.15,20,16),mat(0x2e3242));
    face.scale.set(0.82,1.15,0.6); face.position.set(0,0.16,0.085); headG.add(face);

    function arm(side,upperMat,foreMat){
      var sh=new THREE.Group(); sh.position.set(0.30*side,0.46,0); chest.add(sh);
      sh.add(ball(0.095,BLACK));
      sh.add(capsule(0.082,0.30,upperMat));
      var el=new THREE.Group(); el.position.y=-0.34; sh.add(el);
      el.add(ball(0.07,BLACK));
      el.add(capsule(0.075,0.28,foreMat));
      var hand=new THREE.Mesh(new THREE.ConeGeometry(0.055,0.17,12),BLACK);
      hand.position.y=-0.42; hand.rotation.x=Math.PI; el.add(hand);
      sh.rotation.z=0.14*side; el.rotation.x=-0.12;
      return {sh:sh,el:el};
    }
    function leg(side,shinMat){
      var hip=new THREE.Group(); hip.position.set(0.13*side,-0.06,0); hips.add(hip);
      hip.add(capsule(0.105,0.40,CREAM));
      var knee=new THREE.Group(); knee.position.y=-0.46; hip.add(knee);
      knee.add(ball(0.088,CREAM));
      knee.add(capsule(0.082,0.38,shinMat));
      var foot=new THREE.Mesh(new THREE.SphereGeometry(0.09,14,12),shinMat);
      foot.scale.set(0.85,0.5,1.7); foot.position.set(0,-0.47,0.07); knee.add(foot);
      return {hip:hip,knee:knee};
    }
    var armL=arm(-1,BLUE,RED), armR=arm(1,BLACK,BLACK);
    var legL=leg(-1,CREAM), legR=leg(1,TEAL);

    var shadow=new THREE.Mesh(new THREE.CircleGeometry(0.34,24),
      new THREE.MeshBasicMaterial({color:0x140c06,transparent:true,opacity:0.34}));
    shadow.rotation.x=-Math.PI/2; shadow.position.y=0.012; scene.add(shadow);

    /* 行動：場所と姿勢 */
    var SPOTS=[
      {x:-1.15,z:-0.55,face:-2.6,pose:'絵を描いてる',act:'paint'},
      {x:-0.15,z:-0.85,face:Math.PI,pose:'窓の外を見てる',act:'idle'},
      {x:1.05,z:-0.6,face:2.7,pose:'本を読んでる',act:'read'},
      {x:1.35,z:0.15,face:0.6,pose:'ベッドに寝転がってる',act:'lie'},
      {x:0.62,z:-0.25,face:2.2,pose:'観葉植物を眺めてる',act:'idle'},
      {x:-0.5,z:0.25,face:0.3,pose:'しゃがんで床を見てる',act:'crouch'},
      {x:0.1,z:0.35,face:0,pose:'手を振ってる',act:'wave'},
      {x:-0.85,z:0.1,face:-0.8,pose:'部屋をうろうろしてる',act:'idle'},
      {x:0,z:2.55,face:0,pose:'画面の前に来てる',act:'glass'}
    ];
    var cur={x:0,z:0,ry:0}, target=null, act='idle', actT=0, walkPhase=0, spotIdx=-1;
    var label=document.getElementById('hvPose');
    function nextSpot(){
      var i; do{ i=Math.floor(Math.random()*SPOTS.length); }while(i===spotIdx);
      spotIdx=i; target=SPOTS[i]; act='walk';
      if(label) label.textContent='移動中…';
    }
    nextSpot();
    var clock=new THREE.Clock(), stayUntil=0;
    function lerp(a,b,t){ return a+(b-a)*t; }
    function angLerp(a,b,t){ var d=(b-a)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return a+d*t; }

    function poseReset(dt){
      var k=Math.min(1,dt*5);
      [armL.sh,armR.sh,armL.el,armR.el,legL.hip,legR.hip,legL.knee,legR.knee,headG,chest].forEach(function(j){
        j.rotation.x=lerp(j.rotation.x,0,k); });
      armL.sh.rotation.z=lerp(armL.sh.rotation.z,-0.14,k);
      armR.sh.rotation.z=lerp(armR.sh.rotation.z,0.14,k);
      hips.position.y=lerp(hips.position.y,0.98,k);
      hips.rotation.x=lerp(hips.rotation.x,0,k);
      root.rotation.x=lerp(root.rotation.x,0,k);
    }
    function animate(){
      requestAnimationFrame(animate);
      var dt=Math.min(clock.getDelta(),0.05), t=clock.elapsedTime;
      var w=wrap.clientWidth,h=wrap.clientHeight;
      var pw=Math.max(2,Math.round(w/6)), ph=Math.max(2,Math.round(h/6));
      if(w&&h&&canvas.width!==pw){ renderer.setSize(pw,ph,false); camera.aspect=w/h; camera.updateProjectionMatrix(); }
      if(act==='walk'&&target){
        var dx=target.x-cur.x, dz=target.z-cur.z, dist=Math.hypot(dx,dz);
        var speed=0.55*dt;
        if(dist<0.04){ act=target.act; actT=0; stayUntil=t+6+Math.random()*6;
          if(label) label.textContent=target.pose; }
        else{
          cur.x+=dx/dist*Math.min(speed,dist); cur.z+=dz/dist*Math.min(speed,dist);
          cur.ry=angLerp(cur.ry,Math.atan2(dx,dz),Math.min(1,dt*6));
          walkPhase+=dt*7.2;
          var s=Math.sin(walkPhase), c=Math.cos(walkPhase);
          legL.hip.rotation.x=s*0.62; legR.hip.rotation.x=-s*0.62;
          legL.knee.rotation.x=Math.max(0,-c)*0.85+0.06;
          legR.knee.rotation.x=Math.max(0,c)*0.85+0.06;
          armL.sh.rotation.x=-s*0.5; armR.sh.rotation.x=s*0.5;
          armL.el.rotation.x=-0.35-Math.max(0,s)*0.3;
          armR.el.rotation.x=-0.35-Math.max(0,-s)*0.3;
          hips.position.y=0.98+Math.abs(Math.cos(walkPhase))*0.035;
          hips.rotation.z=s*0.05; chest.rotation.y=s*0.09;
          headG.rotation.x=0.05;
        }
      } else {
        actT+=dt; poseReset(dt);
        var br=Math.sin(t*1.7)*0.012; chest.position.y=0.24+br;
        if(act==='idle'){ headG.rotation.y=Math.sin(t*0.45)*0.4; headG.rotation.x=Math.sin(t*0.3)*0.08; }
        if(act==='paint'){ armR.sh.rotation.x=-0.85+Math.sin(t*2.6)*0.16;
          armR.el.rotation.x=-0.5+Math.cos(t*2.6)*0.22; headG.rotation.x=0.22; chest.rotation.x=0.1; }
        if(act==='read'){ armL.sh.rotation.x=-0.62; armR.sh.rotation.x=-0.62;
          armL.el.rotation.x=-1.15; armR.el.rotation.x=-1.15; headG.rotation.x=0.42; }
        if(act==='crouch'){ hips.position.y=lerp(hips.position.y,0.58,dt*4);
          legL.hip.rotation.x=-1.85; legR.hip.rotation.x=-1.7;
          legL.knee.rotation.x=2.15; legR.knee.rotation.x=2.0;
          chest.rotation.x=0.38; armR.sh.rotation.x=-0.7+Math.sin(t*1.8)*0.12; headG.rotation.x=0.3; }
        if(act==='glass'){ armL.sh.rotation.x=-1.45; armR.sh.rotation.x=-1.45;
          armL.sh.rotation.z=-0.55; armR.sh.rotation.z=0.55;
          armL.el.rotation.x=-0.25+Math.sin(t*2.2)*0.1; armR.el.rotation.x=-0.25+Math.cos(t*2.2)*0.1;
          headG.rotation.z=Math.sin(t*0.9)*0.14; headG.rotation.x=-0.08;
          chest.rotation.x=0.14; }
        if(act==='wave'){ armR.sh.rotation.z=2.55; armR.el.rotation.z=Math.sin(t*7)*0.45;
          headG.rotation.z=Math.sin(t*7)*0.06; }
        if(act==='lie'){ root.rotation.x=lerp(root.rotation.x,-Math.PI/2+0.12,dt*2.2);
          hips.position.y=lerp(hips.position.y,0.62,dt*2.2);
          legL.knee.rotation.x=0.25; armL.sh.rotation.z=-0.5; }
        if(target) cur.ry=angLerp(cur.ry,target.face,Math.min(1,dt*3));
        if(t>stayUntil) nextSpot();
      }
      root.position.set(cur.x,0,cur.z); root.rotation.y=cur.ry;
      shadow.position.x=cur.x; shadow.position.z=cur.z;
      var sc=1-Math.max(0,hips.position.y-0.98)*0.6; shadow.scale.set(sc,sc,1);
      renderer.render(scene,camera);
    }
    animate();
  }
})();
