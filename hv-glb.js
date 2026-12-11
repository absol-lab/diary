(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var img=wrap.querySelector('img.hv-room');
  function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.head.appendChild(s);}
  load('three.min.js',function(){load('GLTFLoader.js',function(){load('hv-scene-b64.js?v=416',function(){load('hv-human-b64.js?v=416',init);});});});
  function init(){
    var canvas=document.createElement('canvas');
    canvas.style.cssText='width:100%;height:100%;display:block;border-radius:10px;image-rendering:pixelated;touch-action:none;';
    wrap.appendChild(canvas);
    var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false});renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputEncoding=THREE.sRGBEncoding;
    var scene=new THREE.Scene(); scene.background=new THREE.Color(0x1a1410);
    scene.fog=new THREE.Fog(0x1a1410,6,14);
    var camera=new THREE.PerspectiveCamera(42,4/3,0.1,50);
    var amb=new THREE.AmbientLight(0xffffff,1.15);scene.add(amb);window.__hvLight=false;
    var sun=new THREE.PointLight(0xffd9a8,0,0,0.9); sun.position.set(-4.7,1.55,-2.6); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-0.004; sun.shadow.camera.near=0.2; sun.shadow.camera.far=20; scene.add(sun);
    
    var bin=atob(window.__HV_GLB_B64),bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    new THREE.GLTFLoader().parse(bytes.buffer,'',function(g){
      g.scene.traverse(function(o){
        if(o.isMesh){o.material.flatShading=true;o.castShadow=!/lamp/i.test(o.name);o.receiveShadow=true;
          if(o.material.map){o.material.map.magFilter=THREE.LinearFilter;o.material.map.minFilter=THREE.LinearMipmapLinearFilter;o.material.map.anisotropy=8;}}
      });
      g.scene.updateMatrixWorld(true);
      window.__hvMeshes=[];
      g.scene.traverse(function(o){if(o.isMesh&&/floor/i.test(o.name)&&o.material.map){o.material.map.wrapS=o.material.map.wrapT=THREE.RepeatWrapping;o.material.map.repeat.set(3,3);o.material.map.needsUpdate=true;}if(o.isMesh&&o.name.indexOf('lamp_shade')===0){o.material=new THREE.MeshBasicMaterial({color:0xffe2b0});}if(o.isMesh&&o.material.map){o.material.map.wrapS=o.material.map.wrapT=THREE.RepeatWrapping;o.material.map.needsUpdate=true;}if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;
        o.geometry.computeBoundingBox();
        var c=new THREE.Vector3();o.geometry.boundingBox.getCenter(c);o.localToWorld(c);
        o.userData.center=c;window.__hvMeshes.push(o);}});
      g.scene.traverse(function(o){if(o.name==='Human')o.visible=false;});
      scene.add(g.scene);
      var hb=atob(window.__HV_HUMAN_B64),hbytes=new Uint8Array(hb.length);
      for(var j=0;j<hb.length;j++)hbytes[j]=hb.charCodeAt(j);
      new THREE.GLTFLoader().parse(hbytes.buffer,'',function(hg){
        hg.scene.traverse(function(o){if(o.isMesh){o.material.flatShading=true;o.castShadow=true;o.receiveShadow=true;
          if(o.material.map){o.material.map.magFilter=THREE.LinearFilter;o.material.map.minFilter=THREE.LinearMipmapLinearFilter;o.material.map.anisotropy=8;}}});
        window.__hvHuman=hg.scene; window.__hvBones={};
        if(hg.animations&&hg.animations.length){window.__hvMixer=new THREE.AnimationMixer(hg.scene);window.__hvActs={};
          hg.animations.forEach(function(c){window.__hvActs[c.name]=window.__hvMixer.clipAction(c);});
          if(window.__hvActs.idle)window.__hvActs.idle.play();}
        hg.scene.traverse(function(o){if(o.isBone)window.__hvBones[o.name]=o;});
        hg.scene.position.set(-1.2,0,0.6);
        scene.add(hg.scene);
      });
      if(img) img.style.display='none';
      var pose=document.getElementById('hvPose'); if(pose) pose.textContent='部屋を歩いている';
    },undefined,function(e){console.warn('glb load failed',e);});
    // ---- camera 4 modes (P1) ----
    // lock: follow human, orbit around human / doll: fixed overview of whole home
    // cam: 4 fixed corner cameras, button press cycles / free: independent pan+orbit+zoom
    var yaw=0.45,pitch=0.3,R=6.5,tx=0.2,tz=0.2;            // current (rendered)
    var yawT=0.45,pitchT=0.3,Rt=4.5,txT=0.2,tzT=0.2;        // targets (lerped)
    var camPos=new THREE.Vector3(3,2.5,5),camLook=new THREE.Vector3(0.2,0.85,0.2);
    var modeState={
      lock:{yaw:0.45,pitch:0.3,Rt:4.5},
      doll:{yaw:0.45,pitch:0.85,Rt:11},
      free:{yaw:0.45,pitch:0.35,Rt:6.5,tx:0.2,tz:0.2},
      cam:{}
    };
    var RCLAMP={lock:[1.6,7],doll:[8,13],free:[1.6,10],cam:[0,0]};
    var PCLAMP={lock:[-0.1,1.1],doll:[0.5,1.2],free:[-0.1,1.1],cam:[0,0]};
    window.__hvMode='lock';
    // fixed surveillance cameras at the room's 4 corners (walls x+-5.5, z+-4.2):
    // [name, pos, look] -- inset from corner, looking diagonally across the room.
    // Walls stay visible and furniture is never hidden in this mode.
    var CAMS=[
      ['SE', new THREE.Vector3(5.0,2.6,3.7),   new THREE.Vector3(-1.0,0.7,-0.7)],
      ['SW', new THREE.Vector3(-5.0,2.6,3.7),  new THREE.Vector3(1.0,0.7,-0.7)],
      ['NW', new THREE.Vector3(-5.0,2.6,-3.7), new THREE.Vector3(1.0,0.7,0.7)],
      ['NE', new THREE.Vector3(5.0,2.6,-3.7),  new THREE.Vector3(-1.0,0.7,0.7)]
    ];
    var camIdx=0;
    var drag=null,ptrs={},pinch=null,pinchD=null,pinchM=null;
    canvas.addEventListener('pointerdown',function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};drag={x:e.clientX,y:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener('pointermove',function(e){if(!ptrs[e.pointerId])return; // ignore hover / already-lifted pointers
      ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
      var ids=Object.keys(ptrs),mode=window.__hvMode;
      if(ids.length>=2){var a=ptrs[ids[0]],b=ptrs[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(pinchD&&d>0&&mode!=='cam'){var rc=RCLAMP[mode];Rt=Math.max(rc[0],Math.min(rc[1],Rt*pinchD/d));}pinchD=d;
        var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
        if(pinchM&&mode==='free'){var pdx=mx-pinchM.x,pdy=my-pinchM.y,
            k=0.77*Rt/Math.max(200,canvas.clientHeight); // world metres per screen px at target depth
          // horizontal: content follows fingers (target moves opposite
          // screen-right). Vertical inverted per on-device feel (2026-12-11):
          // only the pdy terms flip sign, pdx terms stay as they were.
          txT+=(-Math.cos(yawT)*pdx-Math.sin(yawT)*pdy)*k;
          tzT+=(Math.sin(yawT)*pdx-Math.cos(yawT)*pdy)*k;
          txT=Math.max(-5.5,Math.min(5.5,txT));tzT=Math.max(-4.2,Math.min(4.2,tzT));}
        pinchM={x:mx,y:my};drag=null;return;} // 2 fingers: pan+zoom only, never rotate
      if(!drag||mode==='cam')return;
      var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;
      yawT-=dx*0.008;var pc=PCLAMP[mode];
      pitchT=Math.max(pc[0],Math.min(pc[1],pitchT+dy*0.006));
      drag.x=e.clientX;drag.y=e.clientY;});
    // touchmove only blocks page scroll; pinch/pan are handled once, in pointermove
    // (applying zoom here too made pinch zoom double-fire and jitter on iOS).
    canvas.addEventListener('touchmove',function(e){e.preventDefault();},{passive:false});
    function ptrEnd(e){delete ptrs[e.pointerId];pinchD=null;pinchM=null;
      var ids=Object.keys(ptrs);
      // 2->1 fingers: re-seed drag at the remaining finger's current spot so
      // 1-finger rotation continues with no jump; 0 fingers: clear.
      drag=ids.length===1?{x:ptrs[ids[0]].x,y:ptrs[ids[0]].y,moved:true}:null;}
    canvas.addEventListener('pointerup',function(e){if(drag&&drag.moved)e.stopPropagation();ptrEnd(e);},true);
    canvas.addEventListener('pointercancel',ptrEnd);
    var map=document.createElement('canvas');map.width=110;map.height=84;
    map.style.cssText='position:absolute;right:14px;top:14px;background:rgba(20,16,12,.72);border-radius:0;pointer-events:auto;z-index:5;touch-action:none;width:45px;height:35px';
    wrap.appendChild(map);
    map.addEventListener('pointerdown',function(e){e.stopPropagation();e.preventDefault();
      var r=map.getBoundingClientRect();
      // undo CSS rotation (rotate(yaw)) around centre, then map px -> world
      var px=e.clientX-(r.left+r.width/2),py=e.clientY-(r.top+r.height/2);
      var myaw=window.__hvMapYaw||0,cs=Math.cos(-myaw),sn=Math.sin(-myaw);
      var mx=(px*cs-py*sn)/map.offsetWidth*110+55,my=(px*sn+py*cs)/map.offsetHeight*84+42;
      var wx=Math.max(-5.5,Math.min(5.5,mx/110*11-5.5));
      var wz=Math.max(-4.2,Math.min(4.2,my/84*8.4-4.2));
      if(window.__hvMode!=='free')setMode('free');
      txT=wx;tzT=wz;});
    // camera buttons live below the room (index.html #hvCamBar), not overlaid on it;
    // fall back to the old overlay only if that container is missing (stale index).
    var bar=document.getElementById('hvCamBar');
    if(!bar){bar=document.createElement('div');
      bar.style.cssText='position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:6px;z-index:6';
      wrap.appendChild(bar);}
    var modeBtns={};
    function setMode(m){
      var old=window.__hvMode;
      if(old&&modeState[old]&&old!=='cam'){modeState[old].yaw=yawT;modeState[old].pitch=pitchT;modeState[old].Rt=Rt;
        if(old==='free'){modeState[old].tx=txT;modeState[old].tz=tzT;}}
      window.__hvMode=m;
      if(m!=='cam'){var st=modeState[m];yawT=st.yaw;pitchT=st.pitch;Rt=st.Rt;
        if(m==='doll'){txT=0;tzT=0;}
        if(m==='free'){txT=st.tx;tzT=st.tz;}
        if(m==='lock'&&window.__hvHuman){txT=window.__hvHuman.position.x;tzT=window.__hvHuman.position.z;}}
      Object.keys(modeBtns).forEach(function(k){
        modeBtns[k].style.background=(k===m)?'rgba(150,110,50,.85)':'rgba(20,16,12,.72)';});
      if(modeBtns.cam)modeBtns.cam.textContent=(m==='cam')?('監視カメラ '+(camIdx+1)+'/4'):'監視カメラ';
    }
    [['人物','lock'],['ドールハウス','doll'],['監視カメラ','cam'],['自由','free']].forEach(function(m){
      var b=document.createElement('button');b.textContent=m[0];
      b.style.cssText='flex:1;padding:8px 2px;font-size:12px;border-radius:8px;border:1px solid rgba(255,240,210,.35);background:rgba(20,16,12,.72);color:#f0e2c8;-webkit-touch-callout:none;user-select:none';
      b.onclick=function(e){e.stopPropagation();
        if(m[1]==='cam'&&window.__hvMode==='cam'){camIdx=(camIdx+1)%CAMS.length;setMode('cam');}
        else setMode(m[1]);};
      modeBtns[m[1]]=b;bar.appendChild(b);});
    var homeBtn=document.createElement('button');homeBtn.textContent='人物へ';
    homeBtn.style.cssText='position:absolute;left:8px;top:8px;z-index:6;padding:6px 10px;font-size:12px;border-radius:8px;border:1px solid rgba(255,240,210,.35);background:rgba(20,16,12,.72);color:#f0e2c8;-webkit-touch-callout:none;user-select:none';
    homeBtn.onclick=function(e){e.stopPropagation();setMode('lock');};
    wrap.appendChild(homeBtn);
    var lightBtn=document.createElement('button');lightBtn.textContent='照明オフ';
    lightBtn.style.cssText='flex:1;padding:8px 2px;font-size:12px;border-radius:8px;border:1px solid rgba(255,240,210,.35);background:rgba(20,16,12,.72);color:#f0e2c8;-webkit-touch-callout:none;user-select:none';
    lightBtn.onclick=function(e){e.stopPropagation();window.__hvLight=!window.__hvLight;
      if(window.__hvLight){amb.intensity=0.14;amb.color.set(0xffe0b8);sun.intensity=0.8;lightBtn.textContent='照明オン';scene.traverse(function(o){if(o.isMesh&&/lamp/i.test(o.name))o.material.emissive&&o.material.emissive.set(0xffc978);o.material.emissiveIntensity=1.2;});}
      else{amb.intensity=1.15;amb.color.set(0xffffff);sun.intensity=0;lightBtn.textContent='照明オフ';scene.traverse(function(o){if(o.isMesh&&/lamp/i.test(o.name))o.material.emissive&&o.material.emissive.set(0x000000);});}};
    bar.appendChild(lightBtn);
    setMode('lock');
    // ---- internal resolution slider (below the room) ----
    // resW = internal render width in px; height follows the room aspect.
    // Default keeps the previous look (display width / 1.15); choice is remembered.
    var resW=320;
    try{var savedRes=parseInt(localStorage.getItem('diaryStandalone.hvRes.v1'),10);
      if(savedRes>=120&&savedRes<=800)resW=savedRes;
      else if(wrap.clientWidth)resW=Math.max(120,Math.min(800,Math.round(wrap.clientWidth/1.15/10)*10));}catch(e){}
    var resSlider=document.getElementById('hvRes'),resVal=document.getElementById('hvResVal');
    function resLabel(){if(resVal)resVal.textContent=resW+'px';}
    if(resSlider){resSlider.value=resW;resLabel();
      resSlider.addEventListener('input',function(){resW=+resSlider.value;resLabel();
        try{localStorage.setItem('diaryStandalone.hvRes.v1',String(resW));}catch(e){}});
      resSlider.addEventListener('pointerdown',function(e){e.stopPropagation();});}
    function drawMap(){var c=map.getContext('2d');c.clearRect(0,0,110,84);
      var myaw=(window.__hvMode==='cam')?Math.atan2(camPos.x-camLook.x,camPos.z-camLook.z):yaw;
      window.__hvMapYaw=myaw;map.style.transform='rotate('+(myaw)+'rad)';
      function X(x){return (x+5.5)/11*110}function Y(z){return (z+4.2)/8.4*84}
      c.strokeStyle='rgba(255,240,210,.8)';c.strokeRect(1,1,108,82);
      c.fillStyle='rgba(180,150,110,.9)';
      [[0.8,2.2,0.8,1.8],[-1.6,2.2,1.2,0.6],[-5,2.2,0.5,1.4],[-5.1,-0.6,0.5,1.2],[-3.2,-3.75,3.8,0.7],[-0.6,-3.7,0.65,0.65],[-1.8,-1.4,1.7,1.1],[4.1,-3.5,1.6,0.75],[4.8,-1.6,0.42,0.7],[2.2,1.6,0.3,0.3]].forEach(function(r){
        c.fillRect(X(r[0]-r[2]/2),Y(r[1]-r[3]/2),r[2]/11*110,r[3]/8.4*84);});
      if(window.__hvHuman){var hx=X(window.__hvHuman.position.x),hy=Y(window.__hvHuman.position.z),ry=window.__hvHuman.rotation.y;
        var fx=Math.sin(ry),fz=Math.cos(ry),a=Math.atan2(fz,fx);
        c.fillStyle='rgba(255,215,94,.45)';c.beginPath();c.moveTo(hx,hy);
        c.arc(hx,hy,16,a-0.5,a+0.5);c.closePath();c.fill();
        c.fillStyle='#ffd75e';c.beginPath();c.arc(hx,hy,3.5,0,7);c.fill();}
      var cx=X(camera.position.x),cy=Y(camera.position.z);
      c.strokeStyle='rgba(140,200,255,.8)';c.beginPath();c.moveTo(cx,cy);c.lineTo(X(tx),Y(tz));c.stroke();
      c.fillStyle='#8cc8ff';c.beginPath();c.arc(cx,cy,3,0,7);c.fill();}
    // Collision rects [cx,cz,halfW,halfD] in three.js coords (z=-blender_y).
    // Single source for pathfinding, avoidance steering, push-out and goal
    // picking -- they used to be three copies and drifted from the furniture.
    // Dining = table 1.71x1.06 at (-1.8,-1.4) + chairs at z=-2.24/-0.56.
    var HV_RECTS=[[0.8,2.2,0.7,1.1],[-1.6,2.2,0.8,0.5],[-5,2.2,0.5,0.9],[-5.1,-0.6,0.5,0.8],[-3.2,-3.75,2.1,0.6],[-0.6,-3.7,0.6,0.6],[-1.8,-1.4,0.9,0.6],[-1.8,-2.24,0.3,0.3],[-1.8,-0.56,0.3,0.3],[4.1,-3.5,1.0,0.6],[4.8,-1.6,0.5,0.6]];
    window.__hvPath=function(sx,sz,gx,gz){
      function blocked(x,z){return HV_RECTS.some(function(r){return Math.abs(x-r[0])<r[2]+0.25&&Math.abs(z-r[1])<r[3]+0.25;});}
      var goalBlocked=blocked(gx,gz);
      var step=0.4,open=[{x:sx,z:sz,g:0,f:0,p:null}],seen={};
      function key(x,z){return Math.round(x/step)+','+Math.round(z/step);}
      while(open.length){open.sort(function(a,b){return a.f-b.f;});var n=open.shift();
        if(Math.hypot(n.x-gx,n.z-gz)<0.5){var path=[];while(n.p){path.unshift([n.x,n.z]);n=n.p;}
          if(!goalBlocked)path.push([gx,gz]);return path;}
        if(seen[key(n.x,n.z)])continue;seen[key(n.x,n.z)]=1;
        for(var a=0;a<8;a++){var nx=n.x+Math.cos(a*Math.PI/4)*step,nz=n.z+Math.sin(a*Math.PI/4)*step;
          if(nx<-5||nx>5||nz<-3.7||nz>3.7||blocked(nx,nz))continue;
          open.push({x:nx,z:nz,g:n.g+step,f:n.g+step+Math.hypot(nx-gx,nz-gz),p:n});}}
      return goalBlocked?[]:[[gx,gz]];};
    // Random goal must never land inside furniture (the dining table was not
    // excluded, so the final waypoint sat inside it and push-out held the
    // human walking into the table forever).
    function pickGoal(W){var tries=0;
      do{W.gx=-2.6+Math.random()*5.2;W.gz=-1.9+Math.random()*3.8;tries++;}
      while(tries<40&&((Math.abs(W.gx-0.2)<1.3&&W.gz>0.2&&W.gz<1.6)||(Math.abs(W.gx-0.2)<0.9&&Math.abs(W.gz+0.25)<0.9)||(Math.abs(W.gx-0.2)<1.1&&W.gz<-0.9)||(W.gx<-1.5&&W.gz>1.4)||
        HV_RECTS.some(function(r){return Math.abs(W.gx-r[0])<r[2]+0.35&&Math.abs(W.gz-r[1])<r[3]+0.35;})));
      W.path=window.__hvPath(W.x,W.z,W.gx,W.gz);}
    function frame(){drawMap();
      requestAnimationFrame(frame);
      var w=wrap.clientWidth,h=wrap.clientHeight; if(!w||!h)return;
      var iw=Math.max(80,Math.round(resW)),ih=Math.max(60,Math.round(iw*h/w));
      if(canvas.width!==iw||canvas.height!==ih){renderer.setSize(iw,ih,false);camera.aspect=w/h;camera.updateProjectionMatrix();
        canvas.style.imageRendering=(iw>=w)?'auto':'pixelated';}
      var mode=window.__hvMode,now=performance.now()/1000;
      if(mode==='lock'&&window.__hvHuman){txT=window.__hvHuman.position.x;tzT=window.__hvHuman.position.z;}
      if(mode==='doll'){txT=0;tzT=0;}
      // smooth current -> target (angle-aware yaw)
      var dy=((yawT-yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
      yaw+=dy*0.14;pitch+=(pitchT-pitch)*0.14;R+=(Rt-R)*0.14;
      tx+=(txT-tx)*(mode==='lock'?0.12:0.08);tz+=(tzT-tz)*(mode==='lock'?0.12:0.08);
      var desPos,desLook;
      if(mode==='cam'){desPos=CAMS[camIdx][1];desLook=CAMS[camIdx][2];}
      else{
        desPos=new THREE.Vector3(tx+Math.sin(yaw)*Math.cos(pitch)*R,0.85+Math.sin(pitch)*R,tz+Math.cos(yaw)*Math.cos(pitch)*R);
        desLook=new THREE.Vector3(tx,0.85,tz);
      }
      var lk=(mode==='cam')?0.045:0.35;
      camPos.lerp(desPos,lk);camLook.lerp(desLook,lk);
      camera.position.copy(camPos);camera.lookAt(camLook);
      if(window.__hvMeshes){
        var target=window.__hvHuman?window.__hvHuman.position.clone().add(new THREE.Vector3(0,0.9,0)):new THREE.Vector3(0.2,0.75,0.2),dir=target.clone().sub(camera.position),len=dir.length();dir.normalize();
        window.__hvMeshes.forEach(function(o){
          var rel=o.userData.center.clone().sub(camera.position),t=rel.dot(dir);
          var d=rel.sub(dir.clone().multiplyScalar(t)).length();
          var hide=false;
          if((o.name.indexOf('wall')>=0||o.name.indexOf('door_bath')===0||o.name.indexOf('window')===0||o.name.indexOf('curtain')===0||o.name.indexOf('ceiling')===0)){
            var c=o.userData.center;
            hide=(window.__hvMode==='cam')?(t>0&&t<len&&d<2.5):(Math.abs(c.z)>Math.abs(c.x))?(camera.position.z*c.z>0&&Math.abs(camera.position.z)>Math.abs(c.z)-0.5):(camera.position.x*c.x>0&&Math.abs(camera.position.x)>Math.abs(c.x)-0.5);
          }
          o.visible=!hide;
        });
      }
      if(window.__hvHuman&&window.__hvBones.thigh_l){
        var t=performance.now()/1000;
        if(!window.__hvWalk)window.__hvWalk={x:0,z:0,tx:1,tz:0.5,wait:0,last:t};
        var W=window.__hvWalk,dt=Math.min(0.05,t-W.last);W.last=t;
        if(W.path&&W.path.length){W.tx=W.path[0][0];W.tz=W.path[0][1];if(Math.hypot(W.tx-W.x,W.tz-W.z)<0.15)W.path.shift();}
        var dx=W.tx-W.x,dz=W.tz-W.z,dist=Math.hypot(dx,dz),moving=dist>0.05&&t>W.wait;
        // Stuck = trying to move but net displacement stays tiny (push-out
        // pinning against furniture). Rescue by dropping the path and
        // picking a fresh goal -- the old code only replaced tx/tz, which
        // the path waypoint overwrote again on the next frame.
        if(moving){
          if(W.ax===undefined||Math.hypot(W.x-W.ax,W.z-W.az)>0.35){W.ax=W.x;W.az=W.z;W.stuckSince=t;W.stuck=0;}
          else{W.stuck=t-(W.stuckSince===undefined?t:W.stuckSince);
            if(W.stuck>2.5){W.stuck=0;W.stuckSince=t;W.ax=W.x;W.az=W.z;W.path=null;pickGoal(W);}}
        }else{W.stuck=0;W.stuckSince=t;}
        if(dist<=0.05&&t>W.wait){W.wait=t+2+Math.random()*4;pickGoal(W);}
        if(moving){var v=1.12*dt,mx=dx/dist,mz=dz/dist;
          HV_RECTS.forEach(function(r){
            var ox=W.x-r[0],oz=W.z-r[1],d=Math.hypot(ox/r[2],oz/r[3]);
            if(d<1.6&&d>0.001){mx+=ox/Math.hypot(ox,oz)*(1.6-d)*1.4;mz+=oz/Math.hypot(ox,oz)*(1.6-d)*1.4;}});
          var ml=Math.hypot(mx,mz)||1;W.x+=mx/ml*v;W.z+=mz/ml*v;
          W.x=Math.max(-5,Math.min(5,W.x));W.z=Math.max(-3.7,Math.min(3.7,W.z));
          HV_RECTS.forEach(function(r){
            var ox=W.x-r[0],oz=W.z-r[1];
            if(Math.abs(ox)<r[2]+0.2&&Math.abs(oz)<r[3]+0.2){
              if((r[2]+0.2-Math.abs(ox))<(r[3]+0.2-Math.abs(oz)))W.x=r[0]+Math.sign(ox||1)*(r[2]+0.2);
              else W.z=r[1]+Math.sign(oz||1)*(r[3]+0.2);}});}
        var x=W.x,z=W.z,b=[W.tx,W.tz],a=[W.x,W.z];
        window.__hvPhase=(window.__hvPhase||0)+(moving?dt*3.8:0);t=window.__hvPhase;
        var stepIdx=Math.floor(t/Math.PI);
        if(moving&&stepIdx!==window.__hvStep){window.__hvStep=stepIdx;
          try{var AC=window.__hvAC||(window.__hvAC=new (window.AudioContext||window.webkitAudioContext)());
          var o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=180;
          g.gain.setValueAtTime(0.06,AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+0.07);
          o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+0.08);}catch(e){}}
        window.__hvHuman.position.set(x,0,z);
        window.__hvHuman.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
        if(window.__hvMixer&&window.__hvActs){
          var want=moving?'walk':'idle';
          if(window.__hvCur!==want&&window.__hvActs[want]){
            var prev=window.__hvActs[window.__hvCur],next=window.__hvActs[want];
            next.reset().setEffectiveWeight(1).play();
            if(prev)prev.crossFadeTo(next,0.35,false);
            window.__hvCur=want;}
          window.__hvMixer.update(dt);}
      }
      var _now=new Date(),_s=_now.getSeconds()+_now.getMilliseconds()/1000,_m=_now.getMinutes()+_s/60,_h=(_now.getHours()%12)+_m/60;
      scene.traverse(function(o){if(o.name==='clock_sec')o.rotation.z=-(_s/60)*Math.PI*2;if(o.name==='clock_min')o.rotation.z=-(_m/60)*Math.PI*2;if(o.name==='clock_hour')o.rotation.z=-(_h/12)*Math.PI*2;});
      scene.traverse(function(o){if(o.name==='fan_rotor')o.rotation.z+=0.35;if(o.name==='fan_yaw')o.rotation.y=Math.sin(performance.now()/4000)*0.6;});
      renderer.render(scene,camera);
    }
    frame();
  }
})();
