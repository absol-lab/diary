(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var img=wrap.querySelector('img.hv-room');
  function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.head.appendChild(s);}
  load('three.min.js',function(){load('GLTFLoader.js',function(){load('hv-scene-b64.js?v=421',function(){load('hv-human-b64.js?v=421',init);});});});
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
    var sun=new THREE.PointLight(0xffd9a8,0,0,0.9); sun.position.set(-4.7,1.55,-2.6); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-0.004; sun.shadow.camera.near=0.2; sun.shadow.camera.far=20; scene.add(sun);var bounce=new THREE.PointLight(0xffe8c8,0,0,1.2);bounce.position.set(0,0.4,0);scene.add(bounce);window.__hvBounce=bounce;
    

    // ---- planar reflectors (washstand mirror + faint window glass) ----
    // Lightweight in-file Reflector (three r128 has no Reflector module loaded):
    // 256px render targets, shadow maps are NOT re-rendered for the reflection
    // pass, reflectors never recurse into each other, and the window reflection
    // updates every 2nd frame. Reflection is skipped when the camera is behind
    // the plane or far away (stale texture, plane is front-side only).
    var hvReflecting=false;
    function makeReflector(w,h,opts){
      opts=opts||{};
      var rt=new THREE.WebGLRenderTarget(opts.rt||256,opts.rt||256,
        {minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
      var texMatrix=new THREE.Matrix4();
      var mat=new THREE.ShaderMaterial({
        uniforms:{tDiffuse:{value:rt.texture},textureMatrix:{value:texMatrix},
          uTint:{value:new THREE.Color(opts.tint||0xffffff)},
          uOpacity:{value:(opts.opacity===undefined?1:opts.opacity)}},
        vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;'+
          'void main(){vUv=textureMatrix*vec4(position,1.0);'+
          'gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader:'uniform sampler2D tDiffuse;uniform vec3 uTint;uniform float uOpacity;varying vec4 vUv;'+
          'void main(){vec3 c=texture2DProj(tDiffuse,vUv).rgb*uTint;'+
          'gl_FragColor=vec4(c,uOpacity);}',
        transparent:(opts.opacity!==undefined&&opts.opacity<1),
        depthWrite:!(opts.opacity!==undefined&&opts.opacity<1),
        side:THREE.FrontSide});
      var mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
      mesh.castShadow=false;mesh.receiveShadow=false;
      var virtualCamera=new THREE.PerspectiveCamera();
      var reflectorPlane=new THREE.Plane(),normal=new THREE.Vector3(),
          reflectorWorldPosition=new THREE.Vector3(),cameraWorldPosition=new THREE.Vector3(),
          rotationMatrix=new THREE.Matrix4(),lookAtPosition=new THREE.Vector3(),
          clipPlane=new THREE.Vector4(),view=new THREE.Vector3(),target=new THREE.Vector3(),
          q=new THREE.Vector4(),textureMatrix=new THREE.Matrix4(),
          virtualCameraProjectionMatrix=new THREE.Matrix4();
      var frameNo=0,every=opts.every||1,maxDist=opts.maxDist||12;
      mesh.onBeforeRender=function(renderer,scene,camera){
        if(hvReflecting)return;
        frameNo++;if(every>1&&(frameNo%every)!==1&&frameNo>1)return;
        reflectorWorldPosition.setFromMatrixPosition(mesh.matrixWorld);
        if(camera.position.distanceTo(reflectorWorldPosition)>maxDist)return;
        cameraWorldPosition.setFromMatrixPosition(camera.matrixWorld);
        rotationMatrix.extractRotation(mesh.matrixWorld);
        normal.set(0,0,1);normal.applyMatrix4(rotationMatrix);
        view.subVectors(reflectorWorldPosition,cameraWorldPosition);
        if(view.dot(normal)>0)return; // camera behind the mirror
        view.reflect(normal).negate();view.add(reflectorWorldPosition);
        rotationMatrix.extractRotation(camera.matrixWorld);
        lookAtPosition.set(0,0,-1);lookAtPosition.applyMatrix4(rotationMatrix);
        lookAtPosition.add(cameraWorldPosition);
        target.subVectors(reflectorWorldPosition,lookAtPosition);
        target.reflect(normal).negate();target.add(reflectorWorldPosition);
        virtualCamera.position.copy(view);
        virtualCamera.up.set(0,1,0);virtualCamera.up.applyMatrix4(rotationMatrix);
        virtualCamera.up.reflect(normal);
        virtualCamera.lookAt(target);
        virtualCamera.far=camera.far;
        virtualCamera.updateMatrixWorld();
        virtualCamera.projectionMatrix.copy(camera.projectionMatrix);
        textureMatrix.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);
        textureMatrix.multiply(virtualCamera.projectionMatrix);
        textureMatrix.multiply(virtualCamera.matrixWorldInverse);
        textureMatrix.multiply(mesh.matrixWorld);
        texMatrix.copy(textureMatrix);
        // oblique near-plane clipping at the mirror plane
        reflectorPlane.setFromNormalAndCoplanarPoint(normal,reflectorWorldPosition);
        reflectorPlane.applyMatrix4(virtualCamera.matrixWorldInverse);
        clipPlane.set(reflectorPlane.normal.x,reflectorPlane.normal.y,
          reflectorPlane.normal.z,reflectorPlane.constant);
        virtualCameraProjectionMatrix.copy(virtualCamera.projectionMatrix);
        var pm=virtualCameraProjectionMatrix.elements;
        q.x=(Math.sign(clipPlane.x)+pm[8])/pm[0];
        q.y=(Math.sign(clipPlane.y)+pm[9])/pm[5];
        q.z=-1;q.w=(1+pm[10])/pm[14];
        clipPlane.multiplyScalar(2.0/clipPlane.dot(q));
        pm[2]=clipPlane.x;pm[6]=clipPlane.y;
        pm[10]=clipPlane.z+1.0-0.003;pm[14]=clipPlane.w;
        virtualCamera.projectionMatrix.copy(virtualCameraProjectionMatrix);
        // render reflection (no shadow re-render, no reflector recursion)
        hvReflecting=true;mesh.visible=false;
        var prevTarget=renderer.getRenderTarget();
        var prevViewport=new THREE.Vector4();renderer.getViewport(prevViewport);
        var prevShadowAuto=renderer.shadowMap.autoUpdate;
        renderer.shadowMap.autoUpdate=false;
        renderer.setRenderTarget(rt);
        renderer.state.buffers.depth.setMask(true);
        if(renderer.autoClear===false)renderer.clear();
        renderer.render(scene,virtualCamera);
        renderer.setRenderTarget(prevTarget);
        renderer.setViewport(prevViewport);
        renderer.shadowMap.autoUpdate=prevShadowAuto;
        mesh.visible=true;hvReflecting=false;
      };
      return mesh;
    }
    window.__hvReflectors=[]; // {mesh,src} -- visibility follows the source mesh
    function addReflectorFor(srcMesh,normal,opts){
      srcMesh.updateWorldMatrix(true,false);
      var box=new THREE.Box3().setFromObject(srcMesh);
      var size=new THREE.Vector3(),center=new THREE.Vector3();
      box.getSize(size);box.getCenter(center);
      var n=normal.clone().normalize();
      // extents along the plane's right/up axes (axis-aligned in practice)
      var up=Math.abs(n.y)>0.9?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0);
      var right=new THREE.Vector3().crossVectors(up,n).normalize();
      up=new THREE.Vector3().crossVectors(n,right).normalize();
      var w=Math.abs(size.x*right.x)+Math.abs(size.y*right.y)+Math.abs(size.z*right.z);
      var h=Math.abs(size.x*up.x)+Math.abs(size.y*up.y)+Math.abs(size.z*up.z);
      var inset=(opts&&opts.inset!==undefined)?opts.inset:0.01;
      var mesh=makeReflector(Math.max(0.05,w-inset),Math.max(0.05,h-inset),opts);
      mesh.position.copy(center).addScaledVector(n,(opts&&opts.offset)||0.003);
      mesh.lookAt(center.clone().add(n));
      scene.add(mesh);
      window.__hvReflectors.push({mesh:mesh,src:srcMesh});
      return mesh;
    }

    var bin=atob(window.__HV_GLB_B64),bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    new THREE.GLTFLoader().parse(bytes.buffer,'',function(g){
      g.scene.traverse(function(o){
        if(o.isMesh){o.material.flatShading=true;o.castShadow=!/lamp/i.test(o.name);o.receiveShadow=true;
          if(o.name==='sky_backdrop'){o.castShadow=false;o.receiveShadow=false;o.material.fog=false;}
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
      // washstand mirror: find the flat mirror-face primitive under
      // bathroomMirror, put a real reflector on it, hide the fake face.
      (function(){
        var face=null,faceArea=0;
        g.scene.traverse(function(o){
          if(o.name.indexOf('bathroomMirror')<0)return;
          o.traverse(function(m){
            if(!m.isMesh)return;
            m.updateWorldMatrix(true,false);
            var b=new THREE.Box3().setFromObject(m),sz=new THREE.Vector3();
            b.getSize(sz);
            var dims=[sz.x,sz.y,sz.z].sort(function(a,b2){return b2-a;});
            var area=dims[0]*dims[1];
            if(dims[2]<0.01&&area>faceArea){face=m;faceArea=area;}
          });
        });
        if(face){
          var nAttr=face.geometry.attributes.normal;
          var n=new THREE.Vector3(nAttr.getX(0),nAttr.getY(0),nAttr.getZ(0));
          n.transformDirection(face.matrixWorld);
          addReflectorFor(face,n,{rt:256,opacity:1,tint:0xb8c4c6,every:1,maxDist:9,offset:0.003});
          face.material=face.material.clone();face.material.visible=false;
        }
        // window glass: faint reflection over the see-through glass
        var glass=null;
        g.scene.traverse(function(o){if(o.name==='window_glass'&&o.isMesh)glass=o;});
        if(glass){
          glass.updateWorldMatrix(true,false);
          var gb=new THREE.Box3().setFromObject(glass),gs=new THREE.Vector3(),gc=new THREE.Vector3();
          gb.getSize(gs);gb.getCenter(gc);
          var axis=(gs.x<=gs.y&&gs.x<=gs.z)?new THREE.Vector3(1,0,0):
                   (gs.y<=gs.z)?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1);
          if(axis.dot(new THREE.Vector3(0,1,0).sub(gc))<0)axis.negate(); // face the room
          var win=addReflectorFor(glass,axis,{rt:256,opacity:0.16,tint:0xdfe8ea,every:2,maxDist:12,offset:0.008,inset:0});
          win.renderOrder=2;
        }
      })();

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
        var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
        if(pinchD&&d>0&&mode!=='cam'){var rc=RCLAMP[mode],RtOld=Rt;
          Rt=Math.max(rc[0],Math.min(rc[1],Rt*pinchD/d));
          // pinch pivot = midpoint of the two fingers, not screen centre:
          // in free mode, shift the target so the ground point under the
          // midpoint stays under the fingers while zooming (T' = T+(1-s)(P-T),
          // s = Rt/RtOld, P = ray through midpoint hit on the y=0.85 plane).
          if(mode==='free'&&Rt!==RtOld){var rect=canvas.getBoundingClientRect(),
              nx=(mx-(rect.left+rect.width/2))/(rect.width/2),
              ny=-((my-(rect.top+rect.height/2))/(rect.height/2)),
              tanV=Math.tan(camera.fov*Math.PI/360),asp=rect.width/Math.max(1,rect.height),
              sy=Math.sin(yawT),cy=Math.cos(yawT),sp=Math.sin(pitchT),cp=Math.cos(pitchT),
              // ray dir = forward + right*(nx*tanV*asp) + up*(ny*tanV)
              rdx=-sy*cp+cy*nx*tanV*asp-sy*sp*ny*tanV,
              rdy=-sp+cp*ny*tanV,
              rdz=-cy*cp-sy*nx*tanV*asp-cy*sp*ny*tanV,
              camX=txT+sy*cp*RtOld,camY=0.85+sp*RtOld,camZ=tzT+cy*cp*RtOld;
            if(rdy<-0.02){var tt=(0.85-camY)/rdy;
              if(tt>0){var px=Math.max(-7,Math.min(7,camX+rdx*tt)),
                  pz=Math.max(-5.5,Math.min(5.5,camZ+rdz*tt)),s=Rt/RtOld;
                txT+=(1-s)*(px-txT);tzT+=(1-s)*(pz-tzT);
                txT=Math.max(-5.5,Math.min(5.5,txT));tzT=Math.max(-4.2,Math.min(4.2,tzT));}}}}
        pinchD=d;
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
      if(camBadge){camBadge.textContent=(camIdx+1);camBadge.style.display=(m==='cam')?'block':'none';}
    }
    // small icon buttons (no text labels); names live in title/aria-label
    var ICONS={
      lock:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/>',
      doll:'<path d="M4 11 12 4l8 7"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/>',
      cam:'<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 10.5 21 7v10l-6-3.5"/>',
      free:'<path d="M12 3v18M3 12h18"/><path d="M8.5 6.5 12 3l3.5 3.5M8.5 17.5 12 21l3.5-3.5M6.5 8.5 3 12l3.5 3.5M17.5 8.5 21 12l-3.5 3.5"/>',
      bulb:'<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.1-1 2.1h-5c0-1-.3-1.6-1-2.1A6 6 0 0 1 12 3Z"/>'};
    function iconBtn(name,label){
      var b=document.createElement('button');
      b.title=label;b.setAttribute('aria-label',label);
      b.style.cssText='position:relative;flex:none;width:42px;height:34px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid rgba(255,240,210,.35);background:rgba(20,16,12,.72);color:#f0e2c8;-webkit-touch-callout:none;user-select:none';
      b.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>';
      return b;}
    var camBadge=null;
    [['人物','lock'],['ドールハウス','doll'],['監視カメラ','cam'],['自由','free']].forEach(function(m){
      var b=iconBtn(m[1],m[0]);
      if(m[1]==='cam'){camBadge=document.createElement('span');
        camBadge.style.cssText='position:absolute;right:2px;top:1px;font-size:9px;line-height:1;color:#ffd98a;display:none;pointer-events:none';
        b.appendChild(camBadge);}
      b.onclick=function(e){e.stopPropagation();
        if(m[1]==='cam'&&window.__hvMode==='cam'){camIdx=(camIdx+1)%CAMS.length;setMode('cam');}
        else setMode(m[1]);};
      modeBtns[m[1]]=b;bar.appendChild(b);});
    var lightBtn=iconBtn('bulb','照明');
    lightBtn.setAttribute('aria-pressed','false');
    lightBtn.onclick=function(e){e.stopPropagation();window.__hvLight=!window.__hvLight;
      lightBtn.setAttribute('aria-pressed',window.__hvLight?'true':'false');
      lightBtn.style.background=window.__hvLight?'rgba(150,110,50,.85)':'rgba(20,16,12,.72)';
      lightBtn.style.color=window.__hvLight?'#ffe9b8':'#f0e2c8';
      if(window.__hvLight){amb.intensity=0.14;amb.color.set(0xffe0b8);sun.intensity=0.8;window.__hvBounce.intensity=0.35;scene.traverse(function(o){if(o.isMesh&&/lamp/i.test(o.name)&&o.material&&o.material.emissive){o.material.emissive.set(0xffc978);o.material.emissiveIntensity=1.2;}});}
      else{amb.intensity=1.15;amb.color.set(0xffffff);sun.intensity=0;window.__hvBounce.intensity=0;scene.traverse(function(o){if(o.isMesh&&/lamp/i.test(o.name)&&o.material&&o.material.emissive){o.material.emissive.set(0x000000);o.material.emissiveIntensity=1;}});}};
    bar.appendChild(lightBtn);
    setMode('free');lightBtn.onclick({stopPropagation:function(){}});
    // ---- internal resolution slider (below the room) ----
    // resW = internal render width in px; height follows the room aspect.
    // Default keeps the previous look (display width / 1.15); choice is remembered.
    var resW=320;
    try{var savedRes=280;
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
      if(window.__hvReflectors)window.__hvReflectors.forEach(function(r){r.mesh.visible=r.src.visible;});
      renderer.render(scene,camera);
    }
    frame();
  }
})();
