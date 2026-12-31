(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var img=wrap.querySelector('img.hv-room');
  function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=cb;document.head.appendChild(s);}
  // Room/human are fetched in parallel from <head> (window.__hvPreload)
  // and decoded natively; executing them as scripts is only a fallback.
  // Scene renders as soon as it is ready; the
  // human joins when its download/parse finishes.
  var sceneBuf=null,pending=2;
  function ready(){if(--pending===0)init();}
  function b64Fallback(src,key){
    return new Promise(function(res,rej){
      load(src,function(){
        try{var bin=atob(window[key]),bytes=new Uint8Array(bin.length);
          for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
          res(bytes.buffer);}catch(e){rej(e);}
      });
    });
  }
  var av=window.__hvAssetV||'450';
  var pre=window.__hvPreload||{};
  var sceneP=(pre.scene||Promise.reject(new Error('no preload')))
    .catch(function(){return b64Fallback('hv-scene-b64.js?v='+av,'__HV_GLB_B64');});
  var humanP=(pre.human||Promise.reject(new Error('no preload')))
    .catch(function(){return b64Fallback('hv-human-b64.js?v='+av,'__HV_HUMAN_B64');});
  sceneP.then(function(buf){sceneBuf=buf;ready();})
        .catch(function(e){console.warn('scene load failed',e);});
  load('three.min.js?v=1',function(){load('GLTFLoader.js?v=1',ready);});
  function init(){
    var canvas=document.createElement('canvas');
    canvas.style.cssText='width:100%;height:100%;display:block;border-radius:10px;image-rendering:pixelated;touch-action:none;';
    wrap.appendChild(canvas);
    var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false});renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
    renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
    var scene=new THREE.Scene(); scene.background=new THREE.Color(0x1a1410);
    scene.fog=new THREE.Fog(0x201812,12,26);
    var camera=new THREE.PerspectiveCamera(42,4/3,0.1,50);
    var amb=new THREE.AmbientLight(0xffffff,1.15);scene.add(amb);window.__hvLight=false;
    var sun=new THREE.PointLight(0xffd9a8,0,9,1.6); sun.position.set(-4.7,1.70,-2.6); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.bias=-0.003; sun.shadow.normalBias=0.02; sun.shadow.radius=4; sun.shadow.camera.near=0.2; sun.shadow.camera.far=20; scene.add(sun);var bounce=new THREE.PointLight(0xffe8c8,0,9,2.0);bounce.position.set(0,0.35,0);scene.add(bounce);window.__hvBounce=bounce;
    // extra bounce approximations: warm floor bounce under dining,
    // cool wall bounce by the window (tinted by what they bounce off)
    var bounceD=new THREE.PointLight(0xffdfae,0,7,2.0);bounceD.position.set(-1.8,0.3,-1.4);scene.add(bounceD);
    var bounceW=new THREE.PointLight(0xcfe0ee,0,7,2.0);bounceW.position.set(1.2,1.2,-3.4);scene.add(bounceW);
    window.__hvBounces=[bounce,bounceD,bounceW];
    // Pendant bulbs get real point lights (no shadow: perf), so the
    // dining table / living centre are actually lit from above.
    var pendD=new THREE.PointLight(0xffd2a0,0,7,1.8);pendD.position.set(-1.8,1.96,-1.4);scene.add(pendD);
    var pendL=new THREE.PointLight(0xffd2a0,0,7,1.8);pendL.position.set(-0.4,1.96,2.2);scene.add(pendL);
    [pendD,pendL].forEach(function(pl){pl.castShadow=true;pl.shadow.mapSize.set(512,512);
      pl.shadow.bias=-0.003;pl.shadow.normalBias=0.02;pl.shadow.radius=4;
      pl.shadow.camera.near=0.1;pl.shadow.camera.far=12;});
    window.__hvPendants=[pendD,pendL];
    // 2F ceiling light (empty same-layout floor): without it the slab
    // top and 2F walls render near-black from above.
    var light2=new THREE.PointLight(0xffe2b8,0,13,1.5);light2.position.set(0,5.1,0);scene.add(light2);
    window.__hvLight2=light2;
    // Hemisphere fill (cool sky / warm floor) replaces part of the flat
    // orange ambient; window light comes through the north window and
    // follows the sky phase (day cool, dusk orange, night faint blue).
    var hemi=new THREE.HemisphereLight(0xcfe0ee,0x8a6a4a,0);scene.add(hemi);window.__hvHemi=hemi;
    var winLight=new THREE.DirectionalLight(0xdceaf5,0);
    winLight.position.set(1.2,2.3,-3.85);winLight.target.position.set(0.2,0.4,1.5);
    winLight.castShadow=true;winLight.shadow.mapSize.set(1024,1024);
    winLight.shadow.bias=-0.002;winLight.shadow.normalBias=0.03;winLight.shadow.radius=3;
    winLight.shadow.camera.left=-6;winLight.shadow.camera.right=6;
    winLight.shadow.camera.top=6;winLight.shadow.camera.bottom=-6;
    winLight.shadow.camera.near=0.5;winLight.shadow.camera.far=15;
    scene.add(winLight);scene.add(winLight.target);window.__hvWinLight=winLight;
    window.__hvApplyWindowLight=function(){
      var w=window.__hvSkyWeights||[1,0,0];
      if(!window.__hvLight){winLight.intensity=0;hemi.intensity=0;return;}
      winLight.intensity=0.30*w[0]+0.26*w[1]+0.04*w[2];
      winLight.color.setRGB(0.86*w[0]+1.0*w[1]+0.45*w[2],
                            0.92*w[0]+0.62*w[1]+0.55*w[2],
                            0.96*w[0]+0.38*w[1]+0.85*w[2]);
      hemi.intensity=0.22*w[0]+0.18*w[1]+0.14*w[2];
    };
    // ---- sky backdrop: day/dusk/night crossfade by device clock ----
    // Three stacked backdrop planes (day front, dusk, night back) share
    // one painting graded per phase; weights follow keyframes over the
    // day (dusk texture doubles as dawn). window.__hvSkyHour overrides
    // the clock for verification.
    window.__hvSkyPlanes=null;
    var SKY_KEYS=[[0,0,0,1],[5.5,0,0,1],[6.75,0,1,0],[8,1,0,0],
      [16.25,1,0,0],[17.5,0,1,0],[18.75,0,0,1],[24,0,0,1]];
    window.__hvSkyUpdate=function(){
      var P=window.__hvSkyPlanes; if(!P)return;
      var now=new Date();
      var h=(window.__hvSkyHour!==undefined)?window.__hvSkyHour
        :(now.getHours()+now.getMinutes()/60+now.getSeconds()/3600);
      var w=[0,0,1];
      for(var i=0;i<SKY_KEYS.length-1;i++){
        var a=SKY_KEYS[i],b=SKY_KEYS[i+1];
        if(h>=a[0]&&h<=b[0]){
          var t=(h-a[0])/Math.max(0.001,b[0]-a[0]);
          t=t*t*(3-2*t); // smoothstep
          w=[a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t];
          break;
        }
      }
      P.night.material.opacity=1;
      var dn=w[1]+w[2];
      P.dusk.material.opacity=dn>0.001?w[1]/dn:0;
      P.day.material.opacity=w[0];
      window.__hvSkyWeights=w;
      window.__hvSkyPhase=(w[0]>=w[1]&&w[0]>=w[2])?'day':(w[1]>=w[2]?'dusk':'night');
      if(window.__hvApplyWindowLight)window.__hvApplyWindowLight();
    };
    

    // ---- planar reflectors (washstand mirror + faint window glass) ----
    // Lightweight in-file Reflector (three r128 has no Reflector module loaded):
    // 256px render targets, shadow maps are NOT re-rendered for the reflection
    // pass, reflectors never recurse into each other, and the window reflection
    // updates every 2nd frame. Reflection is skipped when the camera is behind
    // the plane or far away (stale texture, plane is front-side only).
    // World bbox that understands int16-quantised positions.
    // Box3.setFromObject reads raw attribute values, so for this
    // GLB it returns boxes ~32767x too large. Reflector planes
    // sized from that box became enormous dark sheets covering
    // whole walls -- the "black wall" bug (2026-12-12). The GPU
    // normalises the attribute; CPU code must divide likewise.
    function hvWorldBox(o){
      o.updateWorldMatrix(true,false);
      var box=new THREE.Box3();
      var pos=o.geometry&&o.geometry.attributes.position;
      if(!pos)return box;
      var div=1;
      if(pos.normalized)div=(pos.array instanceof Int16Array)?32767:
        (pos.array instanceof Int8Array)?127:
        (pos.array instanceof Uint16Array)?65535:255;
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      var bb=o.geometry.boundingBox,v=new THREE.Vector3();
      for(var i=0;i<8;i++){
        v.set((i&1?bb.max.x:bb.min.x)/div,(i&2?bb.max.y:bb.min.y)/div,
              (i&4?bb.max.z:bb.min.z)/div);
        v.applyMatrix4(o.matrixWorld);box.expandByPoint(v);
      }
      return box;
    }
    window.__hvWorldBox=hvWorldBox;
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
      var box=hvWorldBox(srcMesh);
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

    // Lamp glow: shade/bulb/filament swap to unlit bright material when
    // lighting is on (emissive alone looked dull). Called on toggle AND
    // after the GLB loads, because the default-on toggle fires before
    // the async GLB parse finishes.
    window.__hvApplyLampGlow=function(){
      scene.traverse(function(o){
        if(!o.isMesh||!o.material)return;
        var mn=o.material.name||'';
        var glow=/^lamp($|\.|_bulb|_filament)/.test(mn)||o.name.indexOf('lamp_shade')===0||o.name.indexOf('lamp_pendant')===0&&o.name.indexOf('neck')<0||o.name.indexOf('lamp_filament')===0;
        if(!glow&&!o.userData.__lampOrig)return;
        if(window.__hvLight){
          if(!o.userData.__lampOrig)o.userData.__lampOrig=o.material;
          if(!o.userData.__lampGlow){
            var fil=/filament/.test(mn)||/filament/.test(o.name);
            var shell=o.name==='lamp_shade_shell';
            o.userData.__lampGlow=new THREE.MeshBasicMaterial({color:fil?0xffcf87:0xffeec9,fog:false,transparent:shell,opacity:shell?0.85:1,depthWrite:true,side:shell?THREE.DoubleSide:THREE.FrontSide});
          }
          o.material=o.userData.__lampGlow;
        }else if(o.userData.__lampOrig){
          o.material=o.userData.__lampOrig;
        }
      });
      // Halo sprites: a 9cm bulb at 280px is a pale dot even unlit-bright;
      // the additive radial glow is what reads as "lit" (pendants + floor
      // lamp bulb). Created once, after the GLB is in the scene.
      if(!window.__hvLampHalos){
        var bulbs=[];
        scene.traverse(function(o){
          if(o.isMesh&&((o.name.indexOf('lamp_pendant')===0&&o.name.indexOf('neck')<0)||o.name==='lamp_shade'))bulbs.push(o);});
        if(bulbs.length){
          var cv=document.createElement('canvas');cv.width=cv.height=128;
          var ctx=cv.getContext('2d');
          var gr=ctx.createRadialGradient(64,64,2,64,64,64);
          gr.addColorStop(0,'rgba(255,240,200,0.95)');
          gr.addColorStop(0.25,'rgba(255,214,140,0.55)');
          gr.addColorStop(0.6,'rgba(255,190,110,0.18)');
          gr.addColorStop(1,'rgba(255,180,100,0)');
          ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);
          var tex=new THREE.CanvasTexture(cv);
          window.__hvLampHalos=bulbs.map(function(o){
            var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0.65,fog:false}));
            var p=new THREE.Vector3();o.getWorldPosition(p);sp.position.copy(p);
            var s=o.name==='lamp_shade'?0.55:0.62;sp.scale.set(s,s,1);
            sp.renderOrder=20;scene.add(sp);return sp;});
        }
      }
      if(window.__hvLampHalos)window.__hvLampHalos.forEach(function(sp){sp.visible=!!window.__hvLight;});
    };
    new THREE.GLTFLoader().parse(sceneBuf,'',function(g){
      g.scene.traverse(function(o){
        if(o.isMesh){o.material.flatShading=true;o.castShadow=!/lamp/i.test(o.name);o.receiveShadow=true;
          if(o.name.indexOf('sky_backdrop')===0){o.castShadow=false;o.receiveShadow=false;o.material.fog=false;}
          if(o.material.map){o.material.map.magFilter=THREE.LinearFilter;o.material.map.minFilter=THREE.LinearMipmapLinearFilter;o.material.map.anisotropy=8;}}
      });
      g.scene.updateMatrixWorld(true);
      window.__hvMeshes=[];
      g.scene.traverse(function(o){if(o.isMesh&&/floor/i.test(o.name)&&o.material.map){o.material.map.wrapS=o.material.map.wrapT=THREE.RepeatWrapping;/* floor UV already baked to real scale; no extra repeat (read as black) */o.material.map.needsUpdate=true;}if(o.isMesh&&o.name.indexOf('lamp_shade')===0){o.material=new THREE.MeshBasicMaterial({color:0xffe2b0});}if(o.isMesh&&o.material.map){o.material.map.wrapS=o.material.map.wrapT=THREE.RepeatWrapping;o.material.map.needsUpdate=true;}if(o.isMesh){o.material=o.material.clone();
        o.userData.box=hvWorldBox(o);
        o.userData.size=o.userData.box.getSize(new THREE.Vector3());
        o.userData.center=o.userData.box.getCenter(new THREE.Vector3());
        o.userData.radius=0.5*o.userData.size.length();
        window.__hvMeshes.push(o);}});
      g.scene.traverse(function(o){if(o.name==='Human')o.visible=false;});
      scene.add(g.scene);
      window.__hvApplyLampGlow();
      // collect the 3 sky planes (materials already cloned above)
      window.__hvSkyPlanes={};
      g.scene.traverse(function(o){
        if(o.isMesh&&o.name.indexOf('sky_backdrop')===0){
          o.material.transparent=true;o.material.depthWrite=false;
          o.material.fog=false;o.castShadow=false;o.receiveShadow=false;
          o.renderOrder=-1;
          window.__hvSkyPlanes[o.name==='sky_backdrop'?'day':o.name.slice(13)]=o;
        }});
      if(window.__hvSkyPlanes.day&&window.__hvSkyPlanes.dusk&&window.__hvSkyPlanes.night)
        window.__hvSkyUpdate();
      else window.__hvSkyPlanes=null;
      // Ceiling (2F slab/fascia): SIMPLE opacity fade only.
      // Rebuilt 2026-12-12: the per-fragment shader fade is gone.
      // Slab meshes get their own cloned material (clone happened
      // above for every mesh) and only their opacity changes.
      // The 1F floor is forced opaque and never touched here.
      window.__hvCeilMeshes=[];
      window.__hvCeilStrength=0;
      g.scene.traverse(function(o){
        if(!o.isMesh)return;
        // Architecture never goes black (2026-12-12 root fix):
        // walls are closed boxes sharing the 'wallpaper' material.
        // DoubleSide rendered interior back-faces, every wall both
        // cast and received point-light shadows (large flat walls
        // fell entirely into shadow), and lighting-on ambient was
        // 0.06 -- together the unlit-side walls read as pure black,
        // indistinguishable from the transparency bug. Materials
        // were already cloned per mesh above, so these settings
        // cannot leak into furniture sharing a texture.
        var mn2=(o.material&&o.material.name)||'';
        var isWall=mn2==='wallpaper'||/^(wall_|wall2_(bath|toilet)|bath_wall|toilet_wall)/.test(o.name);
        if(isWall){
          o.castShadow=false;o.receiveShadow=false;
          o.material.side=THREE.FrontSide;
          o.material.transparent=false;o.material.opacity=1;
          o.material.depthWrite=true;o.material.flatShading=false;
          if(o.material.map){o.material.emissiveMap=o.material.map;
            o.material.emissive=new THREE.Color(0xffffff);
            o.material.emissiveIntensity=0.20;}
          o.material.needsUpdate=true;
        }
        if(o.name==='floor'){o.castShadow=false;o.material.side=THREE.FrontSide;o.material.transparent=false;o.material.opacity=1;o.material.depthWrite=true;o.visible=true;return;}
        if(o.name.indexOf('wall2_slab')!==0&&o.name.indexOf('wall2_fascia')!==0)return;
        o.receiveShadow=false;o.material.side=THREE.FrontSide;o.material.flatShading=false;
        if(o.material.map){o.material.emissiveMap=o.material.map;
          o.material.emissive=new THREE.Color(0xffffff);
          o.material.emissiveIntensity=0.10;o.material.needsUpdate=true;}
        o.material=o.material.clone();
        o.material.transparent=true;
        o.material.opacity=1;
        o.material.depthWrite=true;
        o.castShadow=false;
        window.__hvCeilMeshes.push(o);
      });
      // washstand mirror: find the flat mirror-face primitive under
      // bathroomMirror, put a real reflector on it, hide the fake face.
      (function(){
        var face=null,faceArea=0;
        g.scene.traverse(function(o){
          if(o.name.indexOf('bathroomMirror')<0)return;
          o.traverse(function(m){
            if(!m.isMesh)return;
            m.updateWorldMatrix(true,false);
            var b=hvWorldBox(m),sz=new THREE.Vector3();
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
          addReflectorFor(face,n,{rt:256,opacity:1,tint:0xb8c4c6,every:3,maxDist:9,offset:0.003});
          face.material=face.material.clone();face.material.visible=false;
        }
        // window glass: faint reflection over the see-through glass
        var glass=null;
        g.scene.traverse(function(o){if(o.name==='window_glass'&&o.isMesh)glass=o;});
        if(glass){
          glass.updateWorldMatrix(true,false);
          var gb=hvWorldBox(glass),gs=new THREE.Vector3(),gc=new THREE.Vector3();
          gb.getSize(gs);gb.getCenter(gc);
          var axis=(gs.x<=gs.y&&gs.x<=gs.z)?new THREE.Vector3(1,0,0):
                   (gs.y<=gs.z)?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1);
          if(axis.dot(new THREE.Vector3(0,1,0).sub(gc))<0)axis.negate(); // face the room
          var win=addReflectorFor(glass,axis,{rt:256,opacity:0.16,tint:0xdfe8ea,every:4,maxDist:12,offset:0.008,inset:0});
          win.renderOrder=2;
        }
        // every other flat glass pane (microwave/oven doors, clock...)
        // gets its own faint planar reflector, facing the room centre
        var panes=[];
        g.scene.traverse(function(o){
          if(!o.isMesh||o.name==='window_glass')return;
          var mn=(o.material&&o.material.name)||'';
          if(!/^glass(\.|$)/.test(mn))return;
          o.updateWorldMatrix(true,false);
          var b=hvWorldBox(o),sz=new THREE.Vector3(),ct=new THREE.Vector3();
          b.getSize(sz);b.getCenter(ct);
          var dims=[sz.x,sz.y,sz.z].sort(function(a,b2){return b2-a;});
          if(dims[2]<0.04&&dims[0]*dims[1]>0.02)panes.push({o:o,sz:sz,ct:ct,area:dims[0]*dims[1]});
        });
        panes.sort(function(a,b){return b.area-a.area;});
        window.__hvGlassPanes=panes.slice(0,6).map(function(pn){
          var ax=(pn.sz.x<=pn.sz.y&&pn.sz.x<=pn.sz.z)?new THREE.Vector3(1,0,0):
                 (pn.sz.y<=pn.sz.z)?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1);
          if(ax.dot(new THREE.Vector3(0,1.2,0).sub(pn.ct))<0)ax.negate();
          var r=addReflectorFor(pn.o,ax,{rt:128,opacity:0.38,tint:0xaebfc4,every:6,maxDist:8,offset:0.004});
          r.renderOrder=2;return pn.o.name;});
        // curved/small reflective things (kettle, pot, sink, handles,
        // fridge, brass) reflect via a room cube-map env, refreshed
        // periodically in the frame loop
        var cubeRT=new THREE.WebGLCubeRenderTarget(128,
          {generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
        var cubeCam=new THREE.CubeCamera(0.1,20,cubeRT);
        cubeCam.position.set(0,1.4,0);scene.add(cubeCam);
        window.__hvCubeCam=cubeCam;window.__hvEnvDirty=true;
        g.scene.traverse(function(o){
          if(!o.isMesh||!o.material||!o.material.isMeshStandardMaterial)return;
          var mn=o.material.name||'';
          if(!/metal|steel|glass|chrome|brass/i.test(mn))return;
          o.material.envMap=cubeRT.texture;
          if(/glass/i.test(mn)){o.material.metalness=0.85;o.material.roughness=0.12;o.material.envMapIntensity=0.9;}
          else{o.material.metalness=0.75;o.material.roughness=0.35;o.material.envMapIntensity=0.7;}
          o.material.needsUpdate=true;
        });
      })();

      humanP.then(function(hbuf){new THREE.GLTFLoader().parse(hbuf,'',function(hg){
        hg.scene.traverse(function(o){if(o.isMesh){o.material.flatShading=true;o.castShadow=true;o.receiveShadow=true;
          if(o.material.map){o.material.map.magFilter=THREE.LinearFilter;o.material.map.minFilter=THREE.LinearMipmapLinearFilter;o.material.map.anisotropy=8;}}});
        window.__hvHuman=hg.scene; window.__hvBones={};
        if(hg.animations&&hg.animations.length){window.__hvMixer=new THREE.AnimationMixer(hg.scene);window.__hvActs={};
          hg.animations.forEach(function(c){window.__hvActs[c.name]=window.__hvMixer.clipAction(c);});
          if(window.__hvActs.idle)window.__hvActs.idle.play();}
        hg.scene.traverse(function(o){if(o.isBone)window.__hvBones[o.name]=o;});
        hg.scene.position.set(-1.2,0,0.6);
        scene.add(hg.scene);
      });}).catch(function(e){console.warn('human load failed',e);});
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
      doll:{yaw:0.45,pitch:0.75,Rt:15},
      free:{yaw:0.45,pitch:0.35,Rt:6.5,tx:0.2,tz:0.2},
      cam:{}
    };
    var RCLAMP={lock:[1.6,7],doll:[8,17],free:[1.6,10],cam:[0,0]};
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
    canvas.addEventListener('pointerdown',function(e){if(e.isPrimary){ptrs={};pinchD=null;pinchM=null;}ptrs[e.pointerId]={x:e.clientX,y:e.clientY};if(Object.keys(ptrs).length===1)drag={x:e.clientX,y:e.clientY,moved:false};try{canvas.setPointerCapture(e.pointerId);}catch(err){}});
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
    canvas.addEventListener('lostpointercapture',ptrEnd);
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
      if(window.__hvLight){amb.intensity=0.34;amb.color.set(0xf2e4cc);sun.intensity=0.70;window.__hvBounces[0].intensity=0.14;window.__hvBounces[1].intensity=0.10;window.__hvBounces[2].intensity=0.07;window.__hvPendants[0].intensity=0.55;window.__hvPendants[1].intensity=0.50;window.__hvLight2.intensity=0.60;window.__hvApplyWindowLight();window.__hvApplyLampGlow();}
      else{amb.intensity=1.15;amb.color.set(0xffffff);sun.intensity=0;window.__hvBounces.forEach(function(b){b.intensity=0;});window.__hvPendants[0].intensity=0;window.__hvPendants[1].intensity=0;window.__hvLight2.intensity=0;window.__hvApplyWindowLight();window.__hvEnvDirty=true;window.__hvApplyLampGlow();}};
    bar.appendChild(lightBtn);

    // ---- BGM: Twin Peaks soundtrack via official YouTube (Warner/Rhino Topic) ----
    // No audio is copied into the app; playback is YouTube's own player (visible,
    // per YouTube terms). Track IDs verified as label-provided Topic uploads:
    // Twin Peaks Theme / Laura Palmer's Theme / Love Theme / The Bookhouse Boys
    // (Warner 1990), Best Friends (Warner 1992), Half Heart (Rhino 2007),
    // The Fireman (Rhino 2017).
    // Premium: embed from www.youtube.com (NOT youtube-nocookie) so the
    // signed-in Premium account's cookies can reach the player and ads are
    // suppressed. This still needs third-party cookies: if ads appear, turn
    // off Safari "Prevent Cross-Site Tracking" and sign in to YouTube again
    // (the fix that worked on this device 2026-12-03).
    // No launch autoplay: starting the YouTube player (even muted, then
    // unmuting on first tap) takes the iOS audio session and stops Apple
    // Music. BGM starts ONLY when the user taps the BGM button.
    var BGM_IDS=['Z30zg9a5M5k','woUt7wPe8Ow','JwHwyejd-vk','rQrVeoiebWs','DZ4S0UPavSk','DkxIywVRykM','ot-6xlS803E'];
    var BGM_ORIGIN='https://www.youtube.com';
    var bgmBtn=document.createElement('button');
    bgmBtn.title='BGM Twin Peaks';bgmBtn.setAttribute('aria-label','BGM Twin Peaks サントラ');
    bgmBtn.setAttribute('aria-pressed','false');
    bgmBtn.style.cssText='position:relative;flex:none;width:42px;height:34px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid rgba(255,240,210,.35);background:rgba(20,16,12,.72);color:#f0e2c8;-webkit-touch-callout:none;user-select:none';
    bgmBtn.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
    var bgmPanel=null,bgmFrame=null,bgmOn=false,bgmUnlocked=false;
    function bgmCmd(func,args){try{if(bgmFrame&&bgmFrame.contentWindow)
      bgmFrame.contentWindow.postMessage(JSON.stringify({event:'command',func:func,args:args||[]}),BGM_ORIGIN);}catch(e){}}
    function bgmPlayAudible(){bgmCmd('unMute');bgmCmd('setVolume',[35]);bgmCmd('playVideo');}
    function bgmEnsurePanel(){
      if(bgmPanel)return;
      bgmPanel=document.createElement('div');
      bgmPanel.style.cssText='margin-top:8px;border-radius:10px;overflow:hidden;background:#0d0a08;border:1px solid rgba(255,240,210,.25)';
      var cap=document.createElement('div');
      cap.style.cssText='padding:6px 10px;font-size:11px;line-height:1.5;letter-spacing:.04em;color:#c9b18a';
      cap.textContent='BGM — Twin Peaks サントラ（YouTube公式音源／Premiumで再生）　';
      var open=document.createElement('a');
      open.href='https://www.youtube.com/watch?v='+BGM_IDS[0];
      open.target='_blank';open.rel='noopener';
      open.textContent='YouTubeで開く';
      open.style.cssText='color:#ffd98a;text-decoration:underline';
      cap.appendChild(open);
      bgmFrame=document.createElement('iframe');
      bgmFrame.title='Twin Peaks soundtrack BGM (YouTube)';
      bgmFrame.setAttribute('allow','autoplay; encrypted-media; picture-in-picture');
      bgmFrame.setAttribute('allowfullscreen','');
      bgmFrame.style.cssText='display:block;width:100%;height:200px;border:0';
      bgmFrame.onload=function(){if(bgmOn&&bgmUnlocked){setTimeout(bgmPlayAudible,600);}};
      bgmPanel.appendChild(cap);bgmPanel.appendChild(bgmFrame);
      bar.parentNode.insertBefore(bgmPanel,bar.nextSibling);}
    function bgmSet(on,auto){
      bgmOn=on;
      bgmBtn.setAttribute('aria-pressed',on?'true':'false');
      bgmBtn.style.background=on?'rgba(150,110,50,.85)':'rgba(20,16,12,.72)';
      bgmBtn.style.color=on?'#ffe9b8':'#f0e2c8';
      try{localStorage.setItem('hvBgm',on?'on':'off');}catch(e){}
      if(on){
        bgmEnsurePanel();
        bgmPanel.style.display='block';
        if(!bgmFrame.src){
          // muted autoplay is the only autoplay iOS allows without a tap
          bgmFrame.src=BGM_ORIGIN+'/embed/'+BGM_IDS[0]+
            '?autoplay=1&mute=1&loop=1&playlist='+BGM_IDS.join(',')+
            '&rel=0&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin);
        }else if(bgmUnlocked)bgmPlayAudible();
        window.__hvBgm=auto?'auto':'on';
      }else{
        bgmCmd('pauseVideo');
        if(bgmPanel)bgmPanel.style.display='none';
        window.__hvBgm='off';}}
    bgmBtn.onclick=function(e){e.stopPropagation();
      // tapping the button is itself the unlocking gesture
      if(!bgmOn)bgmUnlocked=true,window.__hvBgmUnlocked=true;
      bgmSet(!bgmOn,false);
      if(bgmOn)setTimeout(bgmPlayAudible,700);};
    bar.appendChild(bgmBtn);
    // Never autoplay at launch (would stop Apple Music). Button tap only.
    window.__hvBgmUnlocked=false;window.__hvBgm='off';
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
    var HV_RECTS=[[0.8,2.2,0.7,1.1],[-1.6,2.2,0.8,0.5],[-5,2.2,0.5,0.9],[-5.1,-0.6,0.5,0.8],[-3.2,-3.75,2.1,0.6],[-0.6,-3.7,0.6,0.6],[-1.8,-1.4,0.9,0.6],[-1.8,-2.24,0.3,0.3],[-1.8,-0.56,0.3,0.3],[4.1,-3.5,1.0,0.6],[4.8,-1.6,0.5,0.6],[4.98,1.22,0.45,1.85]];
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
    // ry = facing (sofa->TV west, dining chair->table north) minus PI/4:
// the sit mocap subject sits turned ~45deg (hip axis -135deg vs walk
// -180deg in the BVH), so without the offset he sits askew.
    var HV_SEATS=[{ax:-0.05,az:2.2,sx:0.55,sz:2.2,ry:-Math.PI/2-Math.PI/4},{ax:-1.8,az:0.05,sx:-1.8,sz:-0.56,ry:Math.PI-Math.PI/4}];
    function pickGoal(W){var tries=0;
      do{W.gx=-2.6+Math.random()*5.2;W.gz=-1.9+Math.random()*3.8;tries++;}
      while(tries<40&&((Math.abs(W.gx-0.2)<1.3&&W.gz>0.2&&W.gz<1.6)||(Math.abs(W.gx-0.2)<0.9&&Math.abs(W.gz+0.25)<0.9)||(Math.abs(W.gx-0.2)<1.1&&W.gz<-0.9)||(W.gx<-1.5&&W.gz>1.4)||
        HV_RECTS.some(function(r){return Math.abs(W.gx-r[0])<r[2]+0.35&&Math.abs(W.gz-r[1])<r[3]+0.35;})));
      W.path=window.__hvPath(W.x,W.z,W.gx,W.gz);}
    // Two-bone IK for holding the book: additive Euler tweaks on these
    // bones swing the arms down/out (mirrored local axes, measured), so
    // aim the hand at its target in world space instead. Elbows pole
    // down-and-outward. w blends from the animated pose (book opening).
    function hvSolveArm(upper,lower,hand,target,w,outward){
      if(!upper||!lower||!hand||w<=0.01)return;
      function applyDelta(bone,fromDir,toDir){
        var qd=new THREE.Quaternion().setFromUnitVectors(fromDir,toDir);
        var pq=bone.parent.getWorldQuaternion(new THREE.Quaternion());
        var full=pq.clone().invert().multiply(qd).multiply(pq).multiply(bone.quaternion);
        bone.quaternion.slerp(full,w);
        bone.updateWorldMatrix(true,true);
      }
      var S=upper.getWorldPosition(new THREE.Vector3());
      var E=lower.getWorldPosition(new THREE.Vector3());
      var H=hand.getWorldPosition(new THREE.Vector3());
      var L1=S.distanceTo(E),L2=E.distanceTo(H);
      var toT=target.clone().sub(S);
      var d=Math.min(toT.length(),(L1+L2)*0.995);
      if(d<0.01)return;
      var dir=toT.normalize();
      var a=(L1*L1-L2*L2+d*d)/(2*d);
      var h=Math.sqrt(Math.max(0,L1*L1-a*a));
      var pole=new THREE.Vector3(outward.x,-1.15,outward.z);
      pole.addScaledVector(dir,-pole.dot(dir));
      if(pole.lengthSq()<0.0001)pole.set(0,-1,0);
      pole.normalize();
      var Ep=S.clone().addScaledVector(dir,a).addScaledVector(pole,h);
      applyDelta(upper,E.clone().sub(S).normalize(),Ep.clone().sub(S).normalize());
      E=lower.getWorldPosition(new THREE.Vector3());
      H=hand.getWorldPosition(new THREE.Vector3());
      var want=target.clone().sub(E);
      if(want.lengthSq()>0.0001)
        applyDelta(lower,H.clone().sub(E).normalize(),want.normalize());
    }
    // ---- P3 life simulation: purposeful activities by time of day ----
    // ry: facing vector is (sin ry, cos ry); north(window/kitchen) = PI,
    // west(TV/bookshelf) = -PI/2, south(easel) = 0.
    var HV_ACTS=[
      {id:'tv',label:'テレビを見ている',seat:0,dur:[25,50],tv:true,w:{morning:1,day:2,evening:6,night:4}},
      {id:'read',label:'本を読んでいる',seat:0,dur:[25,45],prop:'book',gesture:'read',w:{morning:2,day:4,evening:4,night:2}},
      {id:'eat',label:'食卓で食事をしている',seat:1,dur:[20,35],prop:'mug',w:{morning:6,day:3,evening:6,night:0.5}},
      {id:'kitchen',label:'キッチンで料理をしている',ax:-3.0,az:-2.75,ry:Math.PI,dur:[18,30],gesture:'stir',w:{morning:6,day:4,evening:6,night:0.5}},
      {id:'fridge',label:'冷蔵庫を開けている',ax:-0.6,az:-2.8,ry:Math.PI,dur:[6,10],gesture:'reach',w:{morning:3,day:3,evening:3,night:1}},
      {id:'window',label:'窓の外を見ている',ax:1.2,az:-3.3,ry:Math.PI,dur:[12,25],gesture:'gaze',w:{morning:4,day:3,evening:4,night:2}},
      {id:'bookshelf',label:'本棚で本を探している',ax:-4.3,az:-0.6,ry:-Math.PI/2,dur:[10,18],gesture:'reach',w:{morning:1,day:4,evening:3,night:0.5}},
      {id:'paint',label:'イーゼルで絵を描いている',ax:3.35,az:2.7,ry:0,dur:[25,45],prop:'brush',gesture:'paint',w:{morning:2,day:6,evening:3,night:0.5}},
      {id:'stretch',label:'ストレッチをしている',ax:-0.4,az:0.4,ry:Math.PI/3,dur:[10,16],gesture:'stretch',w:{morning:6,day:2,evening:1,night:0}}
    ];
    function hvPeriod(){var h=(window.__hvSkyHour!==undefined)?window.__hvSkyHour
        :(new Date().getHours()+new Date().getMinutes()/60);
      return h<5?'night':h<10?'morning':h<17?'day':h<22?'evening':'night';}
    var HV_PROP_PLACES={
      book:[{x:-1.72,z:2.55,y:0.52,ax:-0.45,az:2.2},{x:0.85,z:0.72,y:0.68,ax:0.85,az:0.15},{x:2.95,z:0.35,y:0.96,ax:2.35,az:0.35}],
      brush:[{x:2.72,z:3.30,y:0.42,ax:2.72,az:2.75},{x:3.95,z:3.05,y:0.32,ax:3.95,az:2.55}]};
    if(!window.__hvPropPlace)window.__hvPropPlace={book:0,brush:0};
    if(!window.__hvCarrying)window.__hvCarrying=null;
    function goMain(W,t){
      var act=W.act;W.phase='main';
      if(act.seat!==undefined){var st=HV_SEATS[act.seat];W.seat=st;W.sitState='go';
        W.actState='go';W.gx=st.ax;W.gz=st.az;W.path=window.__hvPath(W.x,W.z,st.ax,st.az);}
      else{W.actState='go';W.gx=act.ax;W.gz=act.az;W.path=window.__hvPath(W.x,W.z,act.ax,act.az);}}
    function goReturn(W,t){
      var k=window.__hvCarrying;
      if(!k){W.act=null;W.actState=null;W.phase=null;W.wait=t+1;pickActivity(W,t);return;}
      var places=HV_PROP_PLACES[k],idx=Math.floor(Math.random()*places.length);
      window.__hvPropPlace[k]=idx;var pl=places[idx];
      W.phase='return';W.actState='go';W.sitState=null;
      W.gx=pl.ax;W.gz=pl.az;W.path=window.__hvPath(W.x,W.z,pl.ax,pl.az);
      var pose=document.getElementById('hvPose');if(pose)pose.textContent=(k==='book'?'本を置きに戻っている':'筆を置きに戻っている');}
    function pickActivity(W,t){
      if(Math.random()<0.15){W.act=null;W.actState=null;pickGoal(W);return;}
      var per=hvPeriod(),pool=HV_ACTS.filter(function(a){
        return a.seat===undefined||(window.__hvActs&&window.__hvActs.sit);});
      var tot=0;pool.forEach(function(a){tot+=a.w[per]*(W.lastAct===a.id?0.15:1);});
      var r=Math.random()*tot,act=pool[0];
      for(var i=0;i<pool.length;i++){r-=pool[i].w[per]*(W.lastAct===pool[i].id?0.15:1);
        if(r<=0){act=pool[i];break;}}
      W.act=act;W.lastAct=act.id;
      W.actDur=act.dur[0]+Math.random()*(act.dur[1]-act.dur[0]);
      if(act.prop==='book'||act.prop==='brush'){
        // fetch it from where it actually lies; never conjure from nowhere
        var pl=HV_PROP_PLACES[act.prop][window.__hvPropPlace[act.prop]];
        W.phase='fetch';W.actState='go';W.sitState=null;
        W.gx=pl.ax;W.gz=pl.az;W.path=window.__hvPath(W.x,W.z,pl.ax,pl.az);
      }else goMain(W,t);
      window.__hvLife={activity:act.id,label:act.label,period:per};
      var pose=document.getElementById('hvPose');if(pose)pose.textContent=act.label;
    }
    // ===== O章 物理演算・環境シミュレーション (v4.31) =====
    // Shared environment state: every phenomenon reads/writes this one
    // object (wind is a common parameter, not per-effect animation).
    // Simplified physics (not a full engine): rigid bodies with gravity,
    // friction, restitution and AABB/support collision; particle water
    // and steam; vertex-displaced curtain/plant cloth. Distinguished
    // from full simulation in the report to 本人.
    var ENV=window.__hvEnv={
      wind:new THREE.Vector3(), windBase:new THREE.Vector3(0,0,0.12),
      fan:{level:2,omega:0,yaw:0,pos:new THREE.Vector3(2.2,0.68,1.6),dir:new THREE.Vector3(0,0,1)},
      windowOpen:0.35, ac:0.4,
      temp:24.5,humidity:0.52,
      kettle:{temp:32,heating:false},pot:{temp:30,heating:false},
      sink:{level:0.02,faucet:0},bath:{level:0.0,temp:20,filling:false},
      time:0};
    window.__hvFanSet=function(l){ENV.fan.level=Math.max(0,Math.min(3,l|0));};
    // O章統合第1便 (v4.32): EnvWorld/布/日だまり/衝突音/結露/永続化
    var HVINT=null;
    try{
      HVINT=window.HVIntegrationO1.create({
        O2:window.HVPhysicsO2,O3:window.HVPhysicsO3,O4:window.HVPhysicsO4,
        storage:window.localStorage,
        onEvent:function(type,detail){window.__hvEnvEvents=window.__hvEnvEvents||[];
          window.__hvEnvEvents.push({type:type,detail:detail});}
      });
      HVINT.attachEnv(ENV);
      window.__hvInt=HVINT;
    }catch(e){HVINT=null;} // 物理が死んでも部屋は動く
    // wind field at a point: base breeze through window + fan jet cone
    // (decays with distance, spreads) + AC downdraft near south wall.
    function windAt(p,out){
      out.copy(ENV.windBase).multiplyScalar(ENV.windowOpen);
      var f=ENV.fan;
      if(f.omega>0.5){
        var dx=p.x-f.pos.x,dy=p.y-f.pos.y,dz=p.z-f.pos.z;
        var along=dx*f.dir.x+dy*f.dir.y+dz*f.dir.z;
        if(along>0&&along<6){
          var px=dx-f.dir.x*along,py=dy-f.dir.y*along,pz=dz-f.dir.z*along;
          var rad=0.22+along*0.16, d2=(px*px+py*py+pz*pz)/(rad*rad);
          if(d2<2.5){
            var s=(f.omega/38)*2.6*Math.exp(-d2*1.1)/(1+along*0.55);
            out.x+=f.dir.x*s;out.y+=f.dir.y*s+Math.sin(ENV.time*7+p.x*3)*0.03*s;
            out.z+=f.dir.z*s;
          }
        }
      }
      if(ENV.ac>0&&p.z>2.8&&p.x<-3.5){out.y-=ENV.ac*0.25;out.z-=ENV.ac*0.18;}
      return out;
    }
    window.__hvWindAt=function(x,y,z){var v=windAt(new THREE.Vector3(x,y,z),new THREE.Vector3());return [v.x,v.y,v.z];};
    var PHYS=null;
    function physInit(){
      if(PHYS||!window.__hvMeshes)return;
      var byName={};
      scene.traverse(function(o){if(o.name&&!byName[o.name])byName[o.name]=o;});
      // soft round sprite texture for steam/dust
      var cv=document.createElement('canvas');cv.width=cv.height=64;
      var cx=cv.getContext('2d'),gr=cx.createRadialGradient(32,32,2,32,32,32);
      gr.addColorStop(0,'rgba(255,255,255,0.85)');gr.addColorStop(0.55,'rgba(255,255,255,0.32)');
      gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,64,64);
      var softTex=new THREE.CanvasTexture(cv);
      // --- rigid bodies: ball (floor), wooden block (coffee table),
      //     cup (dining table). Support surfaces = tabletops + floor.
      var supports=[
        {x:-1.6,z:2.2,hw:0.62,hd:0.32,y:0.46},   // coffee table top
        {x:-1.8,z:-1.4,hw:0.85,hd:0.53,y:0.786}, // dining cloth top (flat on tabletop 0.777)
        {x:0.85,z:0.72,hw:0.28,hd:0.28,y:0.66},  // side table
        {x:-3.2,z:-3.75,hw:2.0,hd:0.34,y:1.01}]; // kitchen counter
      function body(mesh,r,mass,rest,fric){
        scene.add(mesh);
        return {m:mesh,r:r,mass:mass,rest:rest,fric:fric,
          v:new THREE.Vector3(),av:new THREE.Vector3(),sleep:false};}
      var ball=new THREE.Mesh(new THREE.SphereGeometry(0.11,18,14),
        new THREE.MeshStandardMaterial({color:0xb8452e,roughness:0.55}));
      ball.castShadow=true;ball.position.set(0.3,0.11,0.9);
      var block=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.05,0.11),
        new THREE.MeshStandardMaterial({color:0x9a6a3c,roughness:0.8}));
      block.castShadow=true;block.position.set(-1.85,0.49,2.15);block.rotation.y=0.4;
      var cup=new THREE.Mesh(new THREE.CylinderGeometry(0.042,0.036,0.095,14),
        new THREE.MeshStandardMaterial({color:0xe4ddcc,roughness:0.4}));
      cup.castShadow=true;cup.position.set(-1.45,0.91,-1.15);
      var bodies=[body(ball,0.11,0.25,0.55,0.35),body(block,0.055,0.4,0.15,0.7),
                  body(cup,0.05,0.2,0.1,0.65)];
      window.__hvBodies=bodies;
      // newspaper: light sheet the wind can slide/flutter on the dining table
      var paper=byName['newspaper']||null,paperHome=null;
      if(paper){paperHome=paper.position.clone();}
      // --- curtain + plant cloth: clone geometry, displace vertices ---
      var cloths=[];
      ['curtain_l','curtain_r','potted_plant_02_leaves'].forEach(function(nm){
        var o=byName[nm];if(!o||!o.isMesh)return;
        o.geometry=o.geometry.clone();
        var pos=o.geometry.attributes.position,base=new Float32Array(pos.array);
        o.updateWorldMatrix(true,false);
        var bb=hvWorldBox(o);
        cloths.push({o:o,base:base,minY:bb.min.y,maxY:bb.max.y,
          amp:nm.indexOf('curtain')===0?0.16:0.05,phase:Math.random()*6});
      });
      var swayPlants=['shelf_plant','bench_plant','divider_plant'].map(function(nm){
        return byName[nm];}).filter(Boolean);
      swayPlants.forEach(function(o){o.userData.__rz=o.rotation.z;});
      // --- steam particle pool (kettle / pot / bath / mug) ---
      var steam=[];
      for(var i=0;i<90;i++){
        var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,
          transparent:true,opacity:0,depthWrite:false,color:0xf4f6f8}));
        sp.visible=false;scene.add(sp);
        steam.push({sp:sp,life:0,max:1,v:new THREE.Vector3()});}
      // --- water particle pool (faucet stream + splash + drips) ---
      var WN=260,wPos=new Float32Array(WN*3),wVel=[];
      for(var j=0;j<WN;j++){wPos[j*3+1]=-10;wVel.push(new THREE.Vector3());}
      var wGeo=new THREE.BufferGeometry();
      wGeo.setAttribute('position',new THREE.BufferAttribute(wPos,3));
      var waterPts=new THREE.Points(wGeo,new THREE.PointsMaterial({
        color:0x9fd4e8,size:0.016,transparent:true,opacity:0.85,depthWrite:false}));
      waterPts.frustumCulled=false;scene.add(waterPts);
      // sink + bath water surfaces (level rises/drains, gentle ripple)
      function waterSurf(w,d,color){
        var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d,12,8),
          new THREE.MeshStandardMaterial({color:color,transparent:true,
            opacity:0.72,roughness:0.15,metalness:0.1}));
        m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m;}
      var sinkSurf=waterSurf(0.52,0.36,0x7fb8cc);
      sinkSurf.position.set(-3.35,0.86,-3.72);
      var bathSurf=waterSurf(1.35,0.58,0x86c2d4);
      bathSurf.position.set(4.1,0.18,-3.5);
      // dust motes drifting in the window light
      var DN=70,dPos=new Float32Array(DN*3);
      for(var k=0;k<DN;k++){dPos[k*3]=0.2+Math.random()*2;dPos[k*3+1]=0.4+Math.random()*2;
        dPos[k*3+2]=-3.6+Math.random()*2.4;}
      var dGeo=new THREE.BufferGeometry();
      dGeo.setAttribute('position',new THREE.BufferAttribute(dPos,3));
      var dust=new THREE.Points(dGeo,new THREE.PointsMaterial({map:softTex,
        color:0xfff2d8,size:0.02,transparent:true,opacity:0.35,depthWrite:false}));
      dust.frustumCulled=false;scene.add(dust);
      PHYS={byName:byName,bodies:bodies,supports:supports,cloths:cloths,
        swayPlants:swayPlants,steam:steam,steamAcc:0,
        wPos:wPos,wVel:wVel,wGeo:wGeo,waterPts:waterPts,wHead:0,
        sinkSurf:sinkSurf,bathSurf:bathSurf,dust:dust,dPos:dPos,dGeo:dGeo,
        paper:paper,paperHome:paperHome,paperV:new THREE.Vector3(),
        fanYaw:byName['fan_yaw'],fanRotor:byName['fan_rotor'],
        kettle:byName['vintage_electric_kettle'],pot:byName['brass_pot_01'],
        cycle:0};
      window.__hvPhys=PHYS;
      // 日だまり (O4 windowSunPatch) 床メッシュ
      var sunPatchMesh=new THREE.Mesh(new THREE.BufferGeometry(),
        new THREE.MeshBasicMaterial({color:0xffe6b8,transparent:true,opacity:0,
          blending:THREE.AdditiveBlending,depthWrite:false}));
      sunPatchMesh.rotation.x=-Math.PI/2;sunPatchMesh.position.y=0.012;
      sunPatchMesh.renderOrder=1;sunPatchMesh.visible=false;scene.add(sunPatchMesh);
      PHYS.sunPatchMesh=sunPatchMesh;
      if(HVINT){
        // window_glass は wall2 と材質共有のため clone して結露が波及しないように
        var wg=byName['window_glass'];
        if(wg&&wg.material&&wg.material.clone)wg.material=wg.material.clone();
        ['curtain_l','curtain_r'].forEach(function(nm){
          var o=byName[nm];if(!o||!o.isMesh)return;
          o.updateWorldMatrix(true,false);
          var wp=new THREE.Vector3();o.getWorldPosition(wp);
          try{HVINT.attachCurtain(o,{worldPos:[wp.x,wp.y,wp.z]});}catch(e){}
        });
        PHYS.cloths=PHYS.cloths.filter(function(c){
          return c.o.name.indexOf('curtain')!==0;});
        try{HVINT.restore(PHYS.bodies);}catch(e){}
        document.addEventListener('visibilitychange',function(){
          if(document.hidden)try{HVINT.save(PHYS.bodies);}catch(e){}});
      }
    }
    window.__hvPhysStep=function(dt){physStep(dt);};
    var _wv=new THREE.Vector3(),_wv2=new THREE.Vector3();
    function emitSteam(x,y,z,rate,dt,spread){
      PHYS.steamAcc+=rate*dt;
      while(PHYS.steamAcc>=1){PHYS.steamAcc-=1;
        for(var i=0;i<PHYS.steam.length;i++){var s=PHYS.steam[i];
          if(s.life>0)continue;
          s.life=s.max=1.6+Math.random()*1.6;
          s.sp.position.set(x+(Math.random()-0.5)*spread,y,z+(Math.random()-0.5)*spread);
          s.v.set((Math.random()-0.5)*0.05,0.16+Math.random()*0.12,(Math.random()-0.5)*0.05);
          s.sp.visible=true;break;}}
    }
    function emitWater(x,y,z,vx,vy,vz){
      var i=PHYS.wHead;PHYS.wHead=(PHYS.wHead+1)%PHYS.wVel.length;
      PHYS.wPos[i*3]=x;PHYS.wPos[i*3+1]=y;PHYS.wPos[i*3+2]=z;
      PHYS.wVel[i].set(vx,vy,vz);
    }
    function physStep(dt){
      if(dt>0.034){var n=Math.min(15,Math.ceil(dt/0.0167));
        for(var si=0;si<n;si++)physStep(dt/n);return;}
      if(!PHYS){physInit();if(!PHYS)return;}
      dt=Math.min(dt,0.05);ENV.time+=dt;var t=ENV.time;
      var act=(window.__hvLife&&(!window.__hvWalk||window.__hvWalk.actState==='doing'))
        ?window.__hvLife.activity:null;
      // ---- fan: spin-up / spin-down inertia + oscillation ----
      var fan=ENV.fan,target=[0,14,24,38][fan.level];
      fan.omega+=(target-fan.omega)*Math.min(1,dt*(target>fan.omega?0.55:0.28));
      if(fan.omega>1)fan.yaw=Math.sin(t*0.55)*0.62;
      fan.dir.set(Math.sin(fan.yaw),0.02,Math.cos(fan.yaw)).normalize();
      if(PHYS.fanYaw)PHYS.fanYaw.rotation.y=fan.yaw;
      if(PHYS.fanRotor)PHYS.fanRotor.rotation.z+=fan.omega*dt;
      // fan level follows life: stronger when warm / painting, off at night sometimes
      PHYS.cycle+=dt;
      if(PHYS.cycle>45){PHYS.cycle=0;
        var per=(window.__hvLife&&window.__hvLife.period)||'day';
        fan.level=per==='night'?(Math.random()<0.5?0:1):(1+Math.floor(Math.random()*3));}
      // window opens wider while he gazes out / morning airing
      var winT=(act==='window')?1:(0.3+0.25*Math.sin(t*0.01));
      ENV.windowOpen+=(winT-ENV.windowOpen)*Math.min(1,dt*0.25);
      windAt(new THREE.Vector3(0,1.2,0),ENV.wind);
      // ---- rigid bodies: gravity, wind drag, support/floor/wall/human ----
      var human=window.__hvHuman;
      PHYS.bodies.forEach(function(b){
        var p=b.m.position;
        windAt(p,_wv);
        var dragK=(b.r>0.09?0.55:0.18)/b.mass*0.06;
        b.v.x+=(_wv.x-b.v.x)*dragK*dt*8;
        b.v.z+=(_wv.z-b.v.z)*dragK*dt*8;
        b.v.y-=9.8*dt;
        var prevY=p.y;
        p.addScaledVector(b.v,dt);
        // support surface under body
        var floorY=b.r;
        PHYS.supports.forEach(function(s){
          if(Math.abs(p.x-s.x)<s.hw&&Math.abs(p.z-s.z)<s.hd&&prevY>=s.y+b.r-0.02)
            floorY=Math.max(floorY,s.y+b.r);});
        if(p.y<floorY){p.y=floorY;
          if(b.v.y<-0.4){var _impV=Math.abs(b.v.y);b.v.y=-b.v.y*b.rest;
            if(HVINT)try{HVINT.onImpact(PHYS.bodies.indexOf(b),_impV,'wood',
              {massKg:b.mass,audioCtx:window.__hvAC||null,
               listener:{x:camera.position.x,y:camera.position.y,z:camera.position.z},
               source:{x:p.x,y:p.y,z:p.z}});}catch(e){}
          }else b.v.y=0;
          var fr=Math.max(0,1-b.fric*dt*3.2);
          b.v.x*=fr;b.v.z*=fr;
          // rolling rotation for the ball
          if(b.r>0.09){b.m.rotation.x+=b.v.z*dt/b.r;b.m.rotation.z-=b.v.x*dt/b.r;}
        }
        // walls
        if(p.x<-5.35+b.r){p.x=-5.35+b.r;b.v.x=Math.abs(b.v.x)*b.rest;}
        if(p.x>5.35-b.r){p.x=5.35-b.r;b.v.x=-Math.abs(b.v.x)*b.rest;}
        if(p.z<-4.0+b.r){p.z=-4.0+b.r;b.v.z=Math.abs(b.v.z)*b.rest;}
        if(p.z>4.0-b.r){p.z=4.0-b.r;b.v.z=-Math.abs(b.v.z)*b.rest;}
        // furniture AABB push-out (floor bodies only)
        if(p.y<0.6)HV_RECTS.forEach(function(r){
          var ox=p.x-r[0],oz=p.z-r[1];
          if(Math.abs(ox)<r[2]+b.r&&Math.abs(oz)<r[3]+b.r){
            if((r[2]+b.r-Math.abs(ox))<(r[3]+b.r-Math.abs(oz))){
              p.x=r[0]+Math.sign(ox||1)*(r[2]+b.r);b.v.x*=-b.rest;}
            else{p.z=r[1]+Math.sign(oz||1)*(r[3]+b.r);b.v.z*=-b.rest;}}});
        // human kicks / nudges floor bodies
        if(human&&p.y<0.6){
          var hx=p.x-human.position.x,hz=p.z-human.position.z,hd=Math.hypot(hx,hz);
          if(hd<0.34+b.r&&hd>0.001){
            var push=(0.34+b.r-hd)*6;
            b.v.x+=hx/hd*push*dt*8;b.v.z+=hz/hd*push*dt*8;
            if(b.r>0.09)b.v.y+=push*dt*1.2;}}
        b.sleep=(b.v.lengthSq()<0.0004&&p.y<=floorY+0.001);
      });
      // body-body collision (sphere approx)
      for(var bi=0;bi<PHYS.bodies.length;bi++)for(var bj=bi+1;bj<PHYS.bodies.length;bj++){
        var A=PHYS.bodies[bi],B=PHYS.bodies[bj];
        _wv.subVectors(B.m.position,A.m.position);
        var dd=_wv.length(),min=A.r+B.r;
        if(dd>0.001&&dd<min){_wv.multiplyScalar(1/dd);
          var rel=_wv2.subVectors(B.v,A.v).dot(_wv);
          if(rel<0){var imp=-(1+0.4)*rel/(1/A.mass+1/B.mass);
            A.v.addScaledVector(_wv,-imp/A.mass);
            B.v.addScaledVector(_wv,imp/B.mass);}
          A.m.position.addScaledVector(_wv,-(min-dd)/2);
          B.m.position.addScaledVector(_wv,(min-dd)/2);}}
      // newspaper slides / flutters under wind, friction holds it mostly
      if(PHYS.paper&&PHYS.paperHome){
        var pp=PHYS.paper.position;windAt(pp,_wv);
        PHYS.paperV.x+=(_wv.x*0.9-PHYS.paperV.x)*dt*1.5;
        PHYS.paperV.z+=(_wv.z*0.9-PHYS.paperV.z)*dt*1.5;
        var sp=Math.hypot(PHYS.paperV.x,PHYS.paperV.z);
        if(sp>0.55){pp.x+=PHYS.paperV.x*dt*0.25;pp.z+=PHYS.paperV.z*dt*0.25;
          pp.x=Math.max(-2.55,Math.min(-1.05,pp.x));
          pp.z=Math.max(-1.85,Math.min(-0.95,pp.z));}
        PHYS.paper.rotation.z=Math.sin(t*6.3)*0.05*Math.min(1,sp);
        PHYS.paper.rotation.x=Math.sin(t*5.1+1)*0.04*Math.min(1,sp);
      }
      // ---- curtain / plant cloth vertex displacement ----
      PHYS.cloths.forEach(function(c){
        var pos=c.o.geometry.attributes.position,arr=pos.array,base=c.base;
        c.o.updateWorldMatrix(true,false);
        var wp=new THREE.Vector3();c.o.getWorldPosition(wp);
        windAt(wp,_wv);
        var wmag=Math.min(1.6,_wv.length());
        for(var i=0;i<pos.count;i++){
          var bx=base[i*3],by=base[i*3+1],bz=base[i*3+2];
          _wv2.set(bx,by,bz).applyMatrix4(c.o.matrixWorld);
          var hFrac=1-Math.max(0,Math.min(1,(_wv2.y-c.minY)/Math.max(0.01,c.maxY-c.minY)));
          var sway=Math.sin(t*2.4+c.phase+_wv2.x*4+_wv2.y*2)*0.35+0.65;
          var amp=c.amp*hFrac*hFrac*wmag*sway;
          // displace in world +z (into room) / wind dir, back to local approx
          arr[i*3]=bx+_wv.x*amp*0.4;
          arr[i*3+1]=by+Math.sin(t*3.1+c.phase+bx*6)*amp*0.12;
          arr[i*3+2]=bz+amp*(0.6+_wv.z*0.4);
        }
        pos.needsUpdate=true;
      });
      PHYS.swayPlants.forEach(function(o,i){
        var wp=new THREE.Vector3();o.getWorldPosition(wp);windAt(wp,_wv);
        o.rotation.z=(o.userData.__rz||0)+
          Math.sin(t*2.2+i*1.7)*0.03*Math.min(1.5,_wv.length()+0.25);});
      // ---- heat / steam: kettle & pot heat while cooking, cool after ----
      var cooking=(act==='kitchen');
      [['kettle',-1.58,-3.56],['pot',-1.23,-3.84]].forEach(function(cfg){
        var s=ENV[cfg[0]];
        s.heating=cooking;
        if(s.temp>55)emitSteam(cfg[1],1.22,cfg[2],(s.temp-55)/45*14,dt,0.09);
      });
      if(act==='eat'&&window.__hvProps&&window.__hvProps.mug)
        emitSteam(window.__hvProps.mug.position.x,0.95,
          window.__hvProps.mug.position.z,3.5,dt,0.05);
      // bath fills slowly in the evening, steams, then drains
      var per2=(window.__hvLife&&window.__hvLife.period)||'day';
      ENV.bath.filling=(per2==='evening');
      ENV.bath.level=Math.max(0,Math.min(1,ENV.bath.level+
        (ENV.bath.filling?dt*0.008:-dt*0.004)));
      ENV.bath.temp+=(((ENV.bath.level>0.1)?41:24)-ENV.bath.temp)*Math.min(1,dt*0.02);
      PHYS.bathSurf.visible=ENV.bath.level>0.03;
      if(PHYS.bathSurf.visible){
        PHYS.bathSurf.position.y=0.16+ENV.bath.level*0.3;
        var bp=PHYS.bathSurf.geometry.attributes.position;
        for(var i2=0;i2<bp.count;i2++)
          bp.setZ(i2,Math.sin(t*2.6+bp.getX(i2)*7+bp.getY(i2)*5)*0.004);
        bp.needsUpdate=true;
        if(ENV.bath.temp>36)emitSteam(4.1,PHYS.bathSurf.position.y+0.05,-3.5,7,dt,0.9);
      }
      // steam particles: rise, expand, drift with wind, fade
      PHYS.steam.forEach(function(s){
        if(s.life<=0)return;s.life-=dt;
        if(s.life<=0){s.sp.visible=false;s.sp.material.opacity=0;return;}
        windAt(s.sp.position,_wv);
        s.v.x+=(_wv.x*0.75-s.v.x)*dt*1.4;
        s.v.z+=(_wv.z*0.75-s.v.z)*dt*1.4;
        s.v.y+=dt*0.05;
        s.sp.position.addScaledVector(s.v,dt);
        var age=1-s.life/s.max,sc=0.10+age*0.42;
        s.sp.scale.set(sc,sc,1);
        s.sp.material.opacity=0.34*Math.sin(Math.PI*Math.min(1,age));
      });
      // ---- faucet water: runs while cooking / fridge, sink level ----
      var faucetT=(act==='kitchen')?1:0;
      ENV.sink.faucet+=(faucetT-ENV.sink.faucet)*Math.min(1,dt*3);
      if(ENV.sink.faucet>0.05){
        var n=Math.round(ENV.sink.faucet*dt*220);
        for(var wi=0;wi<n;wi++)
          emitWater(-3.35+(Math.random()-0.5)*0.02,1.18,-3.86,
            (Math.random()-0.5)*0.05,-0.6,0.28+Math.random()*0.06);
        ENV.sink.level=Math.min(1,ENV.sink.level+dt*0.05*ENV.sink.faucet);
      }else ENV.sink.level=Math.max(0.02,ENV.sink.level-dt*0.03);
      PHYS.sinkSurf.visible=ENV.sink.level>0.04;
      if(PHYS.sinkSurf.visible)PHYS.sinkSurf.position.y=0.84+ENV.sink.level*0.07;
      // water particles: gravity, splash on sink surface
      var surfY=PHYS.sinkSurf.visible?PHYS.sinkSurf.position.y:0.85;
      for(var wj=0;wj<PHYS.wVel.length;wj++){
        if(PHYS.wPos[wj*3+1]<-5)continue;
        PHYS.wVel[wj].y-=9.8*dt;
        PHYS.wPos[wj*3]+=PHYS.wVel[wj].x*dt;
        PHYS.wPos[wj*3+1]+=PHYS.wVel[wj].y*dt;
        PHYS.wPos[wj*3+2]+=PHYS.wVel[wj].z*dt;
        if(PHYS.wPos[wj*3+1]<surfY&&PHYS.wVel[wj].y<0){
          if(Math.random()<0.25){ // splash droplet bounces up
            PHYS.wPos[wj*3+1]=surfY;
            PHYS.wVel[wj].set((Math.random()-0.5)*0.5,0.5+Math.random()*0.6,
              (Math.random()-0.5)*0.5);
          }else PHYS.wPos[wj*3+1]=-10;
        }
      }
      PHYS.wGeo.attributes.position.needsUpdate=true;
      // dust motes drift with the wind field
      for(var di=0;di<PHYS.dPos.length/3;di++){
        _wv2.set(PHYS.dPos[di*3],PHYS.dPos[di*3+1],PHYS.dPos[di*3+2]);
        windAt(_wv2,_wv);
        PHYS.dPos[di*3]+=(_wv.x*0.35+Math.sin(t+di)*0.008)*dt;
        PHYS.dPos[di*3+1]+=(Math.sin(t*0.7+di*2.1)*0.012-0.004)*dt;
        PHYS.dPos[di*3+2]+=(_wv.z*0.35)*dt;
        if(PHYS.dPos[di*3+1]<0.15||PHYS.dPos[di*3]>3.4||PHYS.dPos[di*3+2]>-0.6){
          PHYS.dPos[di*3]=0.2+Math.random()*1.8;
          PHYS.dPos[di*3+1]=0.6+Math.random()*1.9;
          PHYS.dPos[di*3+2]=-3.7+Math.random()*0.8;}
      }
      PHYS.dGeo.attributes.position.needsUpdate=true;
      // O章統合第1便: EnvWorld が temp/humidity/kettle温度を所有
      if(HVINT)try{HVINT.step(dt,{
        activity:(window.__hvLife&&window.__hvLife.activity)||null,
        bodies:PHYS.bodies,
        windAt:function(x,y,z){return window.__hvWindAt(x,y,z);},
        glassMesh:PHYS.byName['window_glass']||null,
        reflector:(window.__hvReflectors||[]).filter(function(r){
          return r.src&&r.src.name==='window_glass';})[0]||null,
        swayPlants:PHYS.swayPlants,
        onSunPatch:function(p){window.__hvSunPatch=p;
          var m=PHYS.sunPatchMesh;if(!m)return;
          if(!p||!p.visible||!p.polygon||p.polygon.length<3){m.visible=false;return;}
          m.visible=true;
          var pts=p.polygon.map(function(q){return new THREE.Vector2(q.x,-q.z);});
          m.geometry.dispose();
          m.geometry=new THREE.ShapeGeometry(new THREE.Shape(pts));
          m.material.opacity=(p.opacity||0)*(window.__hvLight?1:0.55);
          if(window.__hvWinLight&&p.lightPos&&p.lightTarget){
            window.__hvWinLight.position.set(p.lightPos.x,p.lightPos.y,p.lightPos.z);
            window.__hvWinLight.target.position.set(p.lightTarget.x,p.lightTarget.y,p.lightTarget.z);
          }
        }
      });}catch(e){}
    }
    var lastFrameMs=0,frameCount=0;
    function frame(){drawMap();frameCount++;
      var nowMs=performance.now(),dtF=lastFrameMs?Math.min(0.1,(nowMs-lastFrameMs)/1000):1/60;lastFrameMs=nowMs;
      if(window.__hvLight&&(frameCount%3)===1)renderer.shadowMap.needsUpdate=true;
      if(window.__hvCubeCam&&(window.__hvEnvDirty||frameCount%180===2)){window.__hvEnvDirty=false;window.__hvCubeCam.update(renderer,scene);}
      requestAnimationFrame(frame);
      var w=wrap.clientWidth,h=wrap.clientHeight; if(!w||!h)return;
      var iw=Math.max(80,Math.round(resW)),ih=Math.max(60,Math.round(iw*h/w));
      if(canvas.width!==iw||canvas.height!==ih){renderer.setSize(iw,ih,false);camera.aspect=w/h;camera.updateProjectionMatrix();
        canvas.style.imageRendering=(iw>=w)?'auto':'pixelated';}
      var mode=window.__hvMode,now=performance.now()/1000;
      if(mode==='lock'&&window.__hvHuman){txT=window.__hvHuman.position.x;tzT=window.__hvHuman.position.z;}
      if(mode==='doll'){txT=0;tzT=0;}
      // smooth current -> target (angle-aware yaw), TIME-based not per-frame:
      // per-frame factors made rotation crawl/jump whenever fps dropped
      // (heavy shadow+reflection renders), reading as "cannot rotate".
      var kYaw=1-Math.exp(-dtF*9),kT=1-Math.exp(-dtF*(mode==='lock'?7.7:5));
      var dy=((yawT-yaw+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
      yaw+=dy*kYaw;pitch+=(pitchT-pitch)*kYaw;R+=(Rt-R)*kYaw;
      tx+=(txT-tx)*kT;tz+=(tzT-tz)*kT;
      var desPos,desLook;
      if(mode==='cam'){desPos=CAMS[camIdx][1];desLook=CAMS[camIdx][2];}
      else{
        var baseY=(mode==='doll')?1.7:0.85;  // dollhouse frames both floors
        desPos=new THREE.Vector3(tx+Math.sin(yaw)*Math.cos(pitch)*R,baseY+Math.sin(pitch)*R,tz+Math.cos(yaw)*Math.cos(pitch)*R);
        desLook=new THREE.Vector3(tx,baseY,tz);
      }
      var lk=1-Math.exp(-dtF*((mode==='cam')?2.8:26));
      camPos.lerp(desPos,lk);camLook.lerp(desLook,lk);
      camera.position.copy(camPos);camera.lookAt(camLook);window.__hvCamPos=camera.position;
      if(window.__hvCeilMeshes){
        var ceilT=(mode==='cam')?0:Math.max(0,Math.min(1,(camera.position.y-3.05)/1.5));
        ceilT=ceilT*ceilT*(3-2*ceilT);
        var ck=1-Math.exp(-dtF*5);
        window.__hvCeilStrength+=(ceilT-window.__hvCeilStrength)*ck;
        var ceilOp=1-0.92*window.__hvCeilStrength;
        for(var ci=0;ci<window.__hvCeilMeshes.length;ci++){
          var cm=window.__hvCeilMeshes[ci];
          cm.material.opacity=ceilOp;
          cm.material.depthWrite=ceilOp>0.98;
          cm.visible=true;
        }
      }
      if(window.__hvMeshes){
        // Transparency, rebuilt from scratch (2026-12-12).
        // ONE simple rule: an OUTER wall hides only while the
        // camera is OUTSIDE the room on that wall's own side.
        // Camera inside the room -> nothing hides, ever.
        // Floor, furniture, fixtures, interior partitions,
        // curtains, clock, art: never hide, in any mode.
        var cp=camera.position, hideSide=null;
        if(mode!=='cam'){
          if(cp.z>4.15)hideSide='s';
          else if(cp.z<-4.15)hideSide='n';
          else if(cp.x>5.5)hideSide='e';
          else if(cp.x<-5.5)hideSide='w';
          // diagonal outside corner: hide both outer walls
          var hideS=cp.z>4.15,hideN=cp.z<-4.15,hideE=cp.x>5.5,hideW=cp.x<-5.5;
        }
        window.__hvMeshes.forEach(function(o){
          var hide=false,n=o.name;
          if(mode!=='cam'){
            if(hideS&&(n==='wall_s'||n==='wall2_s'))hide=true;
            else if(hideN&&/^(wall_nl|wall_nr|wall_nb|wall_nt|wall2_nl|wall2_nr|wall2_nb|wall2_nt)$/.test(n))hide=true;
            else if(hideE&&(n==='wall_e'||n==='wall2_e'))hide=true;
            else if(hideW&&(n==='wall_w'||n==='wall2_w'))hide=true;
          }
          o.userData.__faded=hide;
          o.visible=!hide;
        });
      }
      if(window.__hvHuman&&window.__hvBones.thigh_l){
        var t=performance.now()/1000;
        if(!window.__hvWalk)window.__hvWalk={x:0,z:0,tx:1,tz:0.5,wait:0,last:t};
        var W=window.__hvWalk,dt=Math.min(0.05,t-W.last);W.last=t;
        if(W.path&&W.path.length){W.tx=W.path[0][0];W.tz=W.path[0][1];if(Math.hypot(W.tx-W.x,W.tz-W.z)<0.15)W.path.shift();}
        var dx=W.tx-W.x,dz=W.tz-W.z,dist=Math.hypot(dx,dz),moving=dist>0.05&&t>W.wait&&W.sitState!=='sitting'&&W.sitState!=='seated'&&W.sitState!=='standing';
        if(W.sitState==='sitting'){var k=Math.min(1,(t-W.sitT)/1.67);W.x=W.fromX+(W.seat.sx-W.fromX)*k;W.z=W.fromZ+(W.seat.sz-W.fromZ)*k;
          if(k>=1){W.sitState='seated';W.actState='doing';W.sitUntil=t+(W.actDur||8+Math.random()*14);}}
        else if(W.sitState==='seated'&&t>W.sitUntil){W.sitState='standing';W.sitT=t;W.fromX=W.x;W.fromZ=W.z;}
        else if(W.sitState==='standing'){var k2=Math.min(1,(t-W.sitT)/1.67);W.x=W.fromX+(W.seat.ax-W.fromX)*k2;W.z=W.fromZ+(W.seat.az-W.fromZ)*k2;
          if(k2>=1){W.sitState=null;if(window.__hvCarrying)goReturn(W,t);else{W.act=null;W.actState=null;W.wait=t+1;pickActivity(W,t);}}}
        // Stuck = trying to move but net displacement stays tiny (push-out
        // pinning against furniture). Rescue by dropping the path and
        // picking a fresh goal -- the old code only replaced tx/tz, which
        // the path waypoint overwrote again on the next frame.
        if(moving){
          if(W.ax===undefined||Math.hypot(W.x-W.ax,W.z-W.az)>0.35){W.ax=W.x;W.az=W.z;W.stuckSince=t;W.stuck=0;}
          else{W.stuck=t-(W.stuckSince===undefined?t:W.stuckSince);
            if(W.stuck>2.5){W.stuck=0;W.stuckSince=t;W.ax=W.x;W.az=W.z;W.path=null;W.sitState=null;window.__hvCarrying=null;W.phase=null;W.act=null;W.actState=null;pickGoal(W);}}
        }else{W.stuck=0;W.stuckSince=t;}
        if(W.sitState==='go'&&dist<=0.08&&t>W.wait){W.sitState='sitting';W.sitT=t;W.fromX=W.x;W.fromZ=W.z;}
        else if(W.actState==='doing'&&!W.sitState&&t>W.actUntil){
          if(window.__hvCarrying)goReturn(W,t);
          else{W.act=null;W.actState=null;W.wait=t+1+Math.random()*2;pickActivity(W,t);}}
        else if(dist<=0.05&&t>W.wait&&!W.sitState){
          if(W.phase==='fetch'&&W.act){window.__hvCarrying=W.act.prop;W.wait=t+0.6;goMain(W,t);}
          else if(W.phase==='return'){window.__hvCarrying=null;W.phase=null;W.act=null;W.actState=null;W.wait=t+1+Math.random()*2;pickActivity(W,t);}
          else if(W.actState==='go'&&W.act){W.actState='doing';W.actUntil=t+W.actDur;W.wait=W.actUntil;}
          else{W.wait=t+1.5+Math.random()*3;pickActivity(W,t);}}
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
          // footstep samples: Kenney impact-sounds footstep_wood_000-004 (CC0, ~/workspace/sound-samples/footsteps/), mp3 for iOS Safari
          try{var AC=window.__hvAC||(window.__hvAC=new (window.AudioContext||window.webkitAudioContext)());
          if(AC.state==='suspended')AC.resume();
          if(!window.__hvStepBufs){window.__hvStepBufs=[];
            ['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zEAJ/vxP4NlgAhDBf/iPBPYgGAMQPU//NQbaBaIJ8LAgJ//icAxOPZOBaOGqx3///i5xC4sYuAokTDEgsgtf//+JQEFBwFchg4BBMcahBcUH////+RMvjLjvFkFoviUBZBUHMFyDsIOWP////////8nBKY43ABAYEAiDA//7UsSZg8RQHuYP4SAAdYLcwfSEUAQQAAALwhY+VW/88OTBSxx/zlIFG9b/wMmuA16hfAzIAL5AYUgv4GLIBZKIaAuG/wEAwAgokgfqDff/DVpNFMQFFJCyv/yHjlCghZUhwhN//kNJ0jiGjmlUxJkc3//8yPkNIcRY3MiLEWRV///5AiZJ04TJFSdmJATI2KJNEW/////NjImiLUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxNeACjAw5BXzAAJqQiIDOzAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEv4ARvaEfmZoAAAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==',
          'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAJygAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqq/v7+/v7+/v7/V1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJARyAAAAAAAACcp7giBYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAApIcy5VtYABdJVzPzT2wgAHA1M3CpkbpUHncR8mwd9NG5JBkQIySXKUJELsYYuxdjOGuATh7J7kDQ0Z/sQNDQkEwd5ubvv//YxjEDhubnwffxACAJg+D/5cP8H/+D/8HwfADM6M7d9dtiO/G44GAAAAOyJZmArjz2vBRlazuylpe3GqYcgGyBLC8XL14+AWQoQNpPZtBk2DyIIaY71cfyqlzN7Lo4lqdyt4Pr///GhYtiua/////GMXgWjf0vHKkAy/E9Dqv7xM1Qn/+1LEBYNLpFkYPeeAAVwPIcHtIHgsxwhOTDoDFMHwD8GAEmAGAAYAIEibCKIVAQW4IwARkBASBGIgDl8DBEdITATSTZJG5WxGaKzPIz+1ZrfdZ6gJrWDhs0RNm3RadDbfF/bu/6alGbgA4fSvCBr5iomIIC4fUGDrBh04RcEJlJ8wQsCBBwkFJJ1CIY7XQhOd6BW+jcMRaV1BKH4fhEwlDx1DmGsg185Wazdp9fazRR5o6fsrMeWTz1bmf6a1VTq4hPN1IAkybQmiYic5YFA1Ef/7UsQJA4vQbwQPbSPBPggfzewYaJ4KmLhToJuGBggCDmQGFnJ0BeYmAGEC6NyNDX6yxnRiUefoS0FRK1JEhsoS9ClEmxafS25fWdWUG1h10uKrrchyHtvK7e997m9f936SUcfbx0psLL3meaF0YIIBpGhOtkjd3EgB8YEZGAkp6FkgMJK4gAhcAIkSOAREjMogJQieFTsKekDLVVH0NhyegHJvstKnrFes9/Q3//7v6wBO30AOjD3i+4yGsJaMCwAszgyjSKTCjAQBVWaauqdd//tSxBADjO0i7C/oo4GDp90B8xXw9huDdHDaa/sFS2uAIO5AMKQKHBdxxiGZA44sJlFGZhC6lOrING2oxToqioxSmMcrq9uIui5MphTmbI/D3xJv///8VG/h//0H6DAiphvofWYGqCRGAjgJJgCwBMAgANIxMOAG9et0Irclr8UEatFE0YMRUbhqjnk1GJYzeUvoNVJCVkEy61AuukeI3TugfYjh6O5B8N0NmsD8KFf5n5fl////1X/+Fv/6FT80AcUw94JvMBfALwcAiIrOY4//+1LECYPLgT7oD5hRgUETnQH8JBAkYtRRDN3JZC78rtym5EpSTMPIEBaCgdAIgmamNJibJtzwxaa9h91KcSUmXpusXaYIgIKAkEenpms3+UTwz///////+v/8K//oP0AA4DA9wYg5oB4QqAvy68WCQIgAwGRGKz6BGq0jHRNFI0qHzgQUIxkhi9vOwGhWjPQctI4lNZlD/TU0bEUv2oNkMpQSSy4Hf3f///1///uVPxqBSRABYgIDFpofii/XHgRnoMIe2KdRJhpoVPBVJImpDv/7UsQRA8gwkugPpEnAmYZdAfwgCB3EyXxghirmvVyiy0dUTzUMv4YUgkkVd9H///+3//6D8eADYwNcBhBp2dOnJQkMA8cgfquzX/Ek+f9Yi///+j////b//9A/DgAxMA2AThog4hIx4jcRWlFlb58QGaj2/5X///6P///9v//0H5BAE4cDCgC0sbbyw8FVkR4Su//////R////t//+ij8WgDomBlCc7zhAiFLQbQm0EQcJmXf////+j////b//9B+MgEQEALoHY0Qk2WBKhUzk//tSxDsDxKQa6A+9gEB5gt0B96QA//////o////2///RPxWAhDAdQEcXBBJxUEgQEJVRth+AyW/////+j////b//9B+MAAAJAw6K7uBHz7vLEHyFP/////0f///7f//oP6qGfTE/iHwxkQNuMJUB+jArgQ8wT0DHMCPAhTAGQEAFAOAMAFhIAdTXfujsSy9bTo8BpAAgYAEzyYVD8Tj3h8SDAGf/eTrxACAJh9QIAgD/9X//1///u/rN2wAVqw13LLTceA2MQgSS5T175hkAgGH/+1LEdwPEJBroD+EgAHMCXQH3pAAOC/hj22YGYBKPCCCoHVigb16g9qgNiLA3ioDNCPUybiqAyxADJFgBlH38DUnQMmJDYwsjAFC/26wFBYGcKAYwQFvBbDoO3/hdQBkxoGJChZsMSEVE7///gYgIBggQW8A23E5kwAMDBsOGC////AGABthaC5wLQAxgAEHC4MaYucQH/////EAwBggN2CfDccgUoAMDCw8QeJ0J0g4NtAsg/////////xBgYnGTMAAAAAgCAACAkGO32n/81f/7UsS2A8REHugP4SAAc4LdAfYEUEcyKylq/5qUhnzXO/4AkwCs14EVAELA2PUp+BmSF8guCFn9fiOgt+AJAGyhc7/40SGiEoWdD9gxV/+J2kcHpCOQ1aIK//5NHxSIpIQWEFiAkFH1//+OSKBD4Ryhmi+TQywhYckXL///5VMSGiEo5Qsogyzgs4ckXKLlMj/////46SBC5hcyTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxPSACyg85hXzAAMTQiEDPUAAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+1LEw4ASlaEWmamAAAAANIOAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==',
          'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAJygAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqq/v7+/v7+/v7/V1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJARsAAAAAAAACcrj73IXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAjkMzI1sQABoZUr9zbAAwOMzGxEaG0SB1lwdtTHFNBoAwqVWN941Dl2X38MNgAAAAAAACBoIAgCAIAmH9YIAgCAIAmD+JwQqBAEz/d/u5c/pBB2Z93LgByNOSyW23bfbCgAAAB6cEIplhugNo04jEAtuAJAi8g0CNEU5L9zLfQZDY4gxDkvaKQKkorUjoDWF4hLUpJbU9SH9w6Mk1XfRJmaHrKTcMWCcuqzY5WNXvM9b+UsLntdNAqC3//IWNW1A/ADDiEXMV1Hwx3/+1LEBYMLSJsqXeWACU8LZEncJHAwFjB5BCMCcBQIASY4mpHWHr/L7LTEQABgGgNBgMTCxIAkCIJGbiwd48jaTSonFxnRtOdlq8IO42XW7nm6tU664psNvdvbN8HqvtpUQ3t+wHp82yPU42ZkwcOwiKsfKy1WFLqFvzElKBUbVocD3tJUhKCELTM1R1EZVQqBrE3re5NxlVfpDWBssJkgkpriwiGCgMsUy0ZCVKAkErP+z/y3t//pEM+wLQ1Fcg4FMsOG1AS2jd1goIBRljCORf/7UsQMggvYexQu6MXBUItimdwYeMcxhlBAdJsBzYBFEQlZsCx9SpoLWYS++6SI5CAGAQAA0TikktSMN/I39iHdLyxHgsRC1ghW5WA3ddIB+nf+n9Dmu//+vkQk9VwD3gxJQQznDgwLAFfkXkO4lBjOmvS5urUTTY9yQHM5ijlR93aKtKgqWs3PJyU4clWyUc4eJRlE84617b+dbfd081povXof27no+eAbQN+jV9RKjrMBZJRxD2aYEgdKnS1upTYVI1BL6lzU1XVgiH5+iISx//tSxBEDDHD9BC9wYcGMJ1/B9I04ChTEhkyXUkIY5y6RyyL4j+M45dB3JzYK33pFalb5n7K9U9yzKrSYmI6qakuMYNNggd5gVW8OD0VpJA24ZY7fn/kjQGACAwGIDeIggss63CHHvtT76LEBEJjJ0yCRAaVHbZmZQ4nbGzVWjAihBHLJYPEUwqqIJaQDEND0BgqyBeqo2BeTOhiemvTOo3NWvr04f3v38+ch+fPhGfednfIsKsUfYXkaNsMAETAeQBY8K4tKhYXbXWx6xefCRwr/+1LEC4OLkK72D+jBgTuMHs38pBB55VLq8KDERgGeHQMXDJx4XYo8tSW+NYFndsvVQc3vd9O80jmRLQX5hnjNrevhV0QtI34bLYq+e0AU9JR2g8LiJ2Is8WkRJGbXAAEmAwgLx3oJ6tARWcqNCYqJSkzwWPgKZpoqZRWhVZ6JqNTIYbLVmvHPL6hAQLDwqCoBLBsNBUAuOvNLKuRfKu/I5L1/3CXz38791T6sAGkwLEAVBtxYIGGy5+0DDDXfrSbWogK5aCJFHes9rZcBj1pIiP/7UsQTg8a8KuoP4SAAggNdQfSYSJkqeEz1IlQoHf//////0H1mAP5gFIBkW2kYngWAcA6aRROg0//////6P//////9Cj6tgGMwGgAqQdlgQaKIw2xXFnxAZ/////+j///////QfWYAsmBlAEZSF2yeZCEbWaPCV3/////6P//////9FT6vAIQoBnVwwoIOBaC6E2pECEzLv/////R///////oPrAAOgwBYWM7odbWBKhUzk//////o///////0KkxBTUWqqqo+sAC0MCBARUco//tSxEYDw/wa6g+kYoB6At1B/CQADIExUCAhKqTYNAyW/////+j///////QfVoAFmBdgBq/m8DOr7vLEHyFP/////0f//////6I/P4ZvMSuIGDF/gyowioHiMCiBDzBOwMMwIsB/MAXAPAMA2BQASDgBlPumrxvCkpH1CPKBQxyMVt+e+aNguaB8oICfid9dPwfBAEAQBAEwfP////t//+j/aAwjIPEweUKDgMB8MTgTbu5yuYYAGQNAE79zpgXAmGCUA06j6gPnTA2I9BTHVqH/+1LEhIPD6BrqD5kiQG+CXUH0pEBzAcNyBs2NC6+AE/AkAASJAKP/0LgbBEBlAwmAGUIAZIl/+AoUAOFiRBbADNkwMWD//w98GywMGHAaDgDCBbRO///4GOEAYQAHGCAgN8C0wAIWIPIp///4GHBgBAw38uhjcOXACEBthqDZgGwZ////+HSClxXBHgAQcLmx7C4cLCw6cNUENFxgDAAuA/////////xoCCgYAEAKAggAAABREYTvtI/85FsyKylq/5t0AFB4Xf8AlQG1yLYHvP/7UsTBA8QkGuoPpSJAdoLdQfYEUAXRFAfgEoAQMAYIqlKq8RyFoINhRHQ0v/DIIckFownIhwhMtf/hb8KRFwi1COQ1aJ1//46Qy6KSFlEeMcIWEpf//mJYEdCzRZJOENFaigSaN////FmjHCyiSJoZYUEQ0nR1Dki5SCokN/////FakCIMStVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxP+ACxRK6BX0gAMfwiEDPUAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEzQAShaEYuamAAAAANIOAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==',
          'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAALAAAJygAqKioqKioqKio/Pz8/Pz8/Pz9VVVVVVVVVVVVqampqampqamp/f39/f39/f3+VlZWVlZWVlZWqqqqqqqqqqqq/v7+/v7+/v7/V1dXV1dXV1dXq6urq6urq6ur///////////8AAAAATGF2YzYyLjI4AAAAAAAAAAAAAAAAJAULAAAAAAAACcrpl459AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7UMQAAAnAZS41tIARjZSpdzrwAAINRNQuZG6VB5nAfJrHeTRuCMAkCAUTAAAAYATAXYxBrj+Sx6hACAIBgkxcUCgkQIECBBCf/z+c0CBAgYBAMcTg4CAIAh8HAQOfgQMcEAAQU2UrPt/98MBQAAADy89zA8VTZBDAEI4jD0BAIYXAulc6NlYfSPz+KJstbLbPNhu9twMI/i/Rdag0syOSNLjCzR9b/op5BZFTWExa38/9heQYMVrtjfxv///NZci/9ZJo0wozuNNDY25HMFn/+1LEBINLbGUUHeeAAVoNIcX8sKgEUwlgxTBmBBMGIGkwWAF0FDANAcEgFEBBeQQgDAYBUHAoGA+AEleiGCnDFPkaanSTennNOxmWTbXb6dwovhPaxWrxcz9YXCpAtE9x2VTGbtQxRDCwjSo1LUzWMUBAiDBKgD0FAhxgNwCOaIw8yUFmAOrEIwRGSI3jlzMe5QZPMvUwaWWyULUJEuPTFUU3Wu8xhhrXa5HDH9bMrXRdwIwqNcNXBVilr+PdOjBLg48zDDCyDTMHUGo0EExqA//7UsQJg8wYWwQPaMPBVQtewf0kOBQcLki4ymIqcHg6lphiZlkpxFYCcmDBjwZsLfJEspfRy35osAkgkFQY4SadaOy2mg6eCgTIEgXAIKhcNKbsLCJD0Crkiq+y8y/Vb+n/oNryBvDDQScA3zE+541BMWBBAUvE6TLVgC0y1mEgQHByPyTrNmGsNpUNDIZCoabVUa6JZEk3n3/qhYRKPJURgUqmLIesAuJLDSmRFKl53nfPVeWf+mk+9YGkMdJEzzD4gCEwSsAAMBqABwMAxEwB//tSxAyDzFEy6g+YsYFzJd1B8x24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'].forEach(function(b64){var bin=atob(b64),buf=new ArrayBuffer(bin.length),u8=new Uint8Array(buf);
              for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
              AC.decodeAudioData(buf,function(ab){window.__hvStepBufs.push(ab);},function(){});});}
          var bufs=window.__hvStepBufs;
          if(bufs.length){var src=AC.createBufferSource(),g=AC.createGain();
            src.buffer=bufs[Math.floor(Math.random()*bufs.length)];
            src.playbackRate.value=0.94+Math.random()*0.12;
            g.gain.value=0.22;src.connect(g);g.connect(AC.destination);src.start();}}catch(e){}}
        window.__hvHuman.position.set(x,0,z);
        window.__hvHuman.rotation.y=(W.sitState==='sitting'||W.sitState==='seated'||W.sitState==='standing')?W.seat.ry:(W.actState==='doing'&&W.act&&W.act.ry!==undefined)?W.act.ry:Math.atan2(b[0]-a[0],b[1]-a[1]);
        if(window.__hvMixer&&window.__hvActs){
          var want=W.sitState==='sitting'?'sit':W.sitState==='seated'?'sit_idle':W.sitState==='standing'?'stand':moving?'walk':'idle';
          if((want==='sit'||want==='stand')&&window.__hvActs[want]){window.__hvActs[want].setLoop(THREE.LoopOnce);window.__hvActs[want].clampWhenFinished=true;}
          if(window.__hvCur!==want&&window.__hvActs[want]){
            var prev=window.__hvActs[window.__hvCur],next=window.__hvActs[want];
            next.reset().setEffectiveWeight(1).play();
            if(prev)prev.crossFadeTo(next,0.35,false);
            window.__hvCur=want;}
          window.__hvMixer.update(dt);
          // A-02: breathing + slow weight shift while idle (subtle, non-repetitive periods)
          if(want==='idle'&&window.__hvBones.spine_03){var bt=performance.now()/1000,BB=window.__hvBones;
            var br=Math.sin(bt*1.35)*0.5+Math.sin(bt*0.53)*0.5; // ~4.6s breath, varied depth
            BB.spine_03.rotation.x+=br*0.012;
            if(BB.clavicle_l)BB.clavicle_l.rotation.z+=br*0.008;
            if(BB.clavicle_r)BB.clavicle_r.rotation.z-=br*0.008;
            var ws=Math.sin(bt*0.21)+Math.sin(bt*0.083)*0.6; // weight shift, ~30-75s cycle
            if(BB.pelvis){BB.pelvis.position.x+=ws*0.012;BB.pelvis.rotation.z+=ws*0.02;}
            if(BB.head)BB.head.rotation.y+=Math.sin(bt*0.17)*0.05;}
          // P3: gesture overlay + props + TV screen while doing an activity
          var doing=(W.actState==='doing'&&W.act),tt=performance.now()/1000,B=window.__hvBones;
          // Reading state machine: the book opens only once he is seated
          // and doing 'read', and closes again before he stands up, so the
          // fetch/return trips always carry the closed book. While open,
          // a page turns every few seconds (flipP 0..1 over 1.15s).
          var BA=window.__hvBookAnim||(window.__hvBookAnim={open:0,flipStart:-99,nextFlip:0,flips:0,pageIdx:0,landed:true});
          var reading=!!(doing&&W.act.id==='read'&&W.sitState==='seated');
          BA.open=Math.max(0,Math.min(1,BA.open+(reading?dt/0.9:-dt/0.7)));
          if(!reading)BA.nextFlip=Math.max(BA.nextFlip,tt+3.5);
          if(reading&&BA.open>0.95&&tt>=BA.nextFlip&&tt-BA.flipStart>1.15){
            BA.flipStart=tt;BA.flips++;BA.landed=false;
            BA.nextFlip=tt+1.15+4.5+Math.random()*2.5;}
          var flipP=0;
          if(tt-BA.flipStart<1.15)flipP=Math.max(0,(tt-BA.flipStart)/1.15);
          else if(!BA.landed){BA.landed=true;BA.pageIdx++;
            if(window.__hvSetBookPages)window.__hvSetBookPages(BA.pageIdx);}
          window.__hvBookState={open:BA.open,flipP:flipP,reading:reading,flips:BA.flips};
          if(doing&&B.upperarm_r){var g=W.act.gesture;
            if(g==='stir'){B.upperarm_r.rotation.x+=-0.7+Math.sin(tt*2.2)*0.15;B.upperarm_r.rotation.z+=Math.cos(tt*2.2)*0.15;}
            else if(g==='paint'){B.upperarm_r.rotation.x+=-0.8+Math.sin(tt*1.7)*0.25;B.upperarm_r.rotation.z+=Math.sin(tt*0.9)*0.1;}
            else if(g==='reach'){B.upperarm_r.rotation.x+=-1.0+Math.sin(tt*0.9)*0.2;}
            else if(g==='read'){
              // Both hands hold the open book at its bottom corners (IK
              // to the book's own corners, one frame behind the book),
              // head down at the pages, eyes scanning. The right hand
              // leaves its corner and follows the leaf while it turns.
              // Everything scales with the open amount so arms and book
              // move together as it opens/closes.
              var ea=BA.open*BA.open*(3-2*BA.open);
              var lift=Math.sin(Math.min(1,flipP)*Math.PI);
              if(B.head){B.head.rotation.x+=0.38*ea;
                B.head.rotation.y+=Math.sin(tt*0.45)*0.07*ea;}
              var bkP=window.__hvProps&&window.__hvProps.book;
              if(bkP&&ea>0.01){
                window.__hvHuman.updateMatrixWorld(true);
                bkP.updateMatrixWorld(true);
                var ryH=window.__hvHuman.rotation.y;
                var leftVec=new THREE.Vector3(Math.cos(ryH),0,-Math.sin(ryH));
                var tL=bkP.localToWorld(new THREE.Vector3(0.155,-0.02,-0.13));
                var cornerR=new THREE.Vector3(-0.155,-0.02,-0.13);
                if(lift>0&&window.__hvBookParts){
                  var th=window.__hvBookParts.flipPivot.rotation.z;
                  var px=-0.16,py=0.016;
                  cornerR.lerp(new THREE.Vector3(
                    px*Math.cos(th)-py*Math.sin(th),
                    px*Math.sin(th)+py*Math.cos(th),-0.13),lift);
                }
                var tR=bkP.localToWorld(cornerR);
                hvSolveArm(B.upperarm_l,B.lowerarm_l,B.hand_l,tL,ea,leftVec);
                hvSolveArm(B.upperarm_r,B.lowerarm_r,B.hand_r,tR,ea,leftVec.clone().negate());
              }}
            else if(g==='stretch'){var sw=Math.sin(tt*0.8)*0.5;B.upperarm_r.rotation.z+=-2.4+sw;B.upperarm_l.rotation.z+=2.4-sw;}
            else if(g==='gaze'){if(B.head)B.head.rotation.y+=Math.sin(tt*0.4)*0.25;}
            if(W.act.id==='tv'&&B.head)B.head.rotation.y+=Math.sin(tt*0.3)*0.12;}
          if(!window.__hvProps){window.__hvProps={};
            var bk=new THREE.Group();bk.rotation.order='YXZ';
            var cv2=document.createElement('canvas');cv2.width=128;cv2.height=176;
            var cx2=cv2.getContext('2d');cx2.fillStyle='#e8e0cc';cx2.fillRect(0,0,128,176);
            cx2.fillStyle='#222';cx2.font='bold 26px serif';cx2.fillText('PICASSO',8,42);
            cx2.fillStyle='#8a3324';cx2.beginPath();cx2.arc(64,108,38,0,7);cx2.fill();
            cx2.fillStyle='#e8e0cc';cx2.beginPath();cx2.arc(50,96,10,0,7);cx2.arc(80,96,10,0,7);cx2.fill();
            var bkClosed=new THREE.Group();
            var cover=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.035,0.32),
              new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv2),roughness:0.8}));
            var pages=new THREE.Mesh(new THREE.BoxGeometry(0.23,0.04,0.31),new THREE.MeshStandardMaterial({color:0xf2ead8,roughness:0.9}));
            bkClosed.add(pages);bkClosed.add(cover);bk.add(bkClosed);
            // Open book: two cover boards + page stacks hinged at the spine,
            // printed top pages, and a separate flipping leaf (segmented so
            // it can bend mid-turn). Local frame: spine along Z, pages face
            // +Y, text top toward +Z (away from the reader), reader's right
            // page extends toward -X once the group is yawed to his facing.
            var PW=0.17,PH=0.31;
            function pageTexture(variant){
              var c=document.createElement('canvas');c.width=256;c.height=384;
              var x=c.getContext('2d');
              x.fillStyle='#f4ecd9';x.fillRect(0,0,256,384);
              x.fillStyle='rgba(120,90,50,0.18)';x.fillRect(0,0,10,384);
              var seed=variant*37+11;
              function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
              function textLines(y0,y1){
                x.font='15px serif';x.fillStyle='rgba(42,36,30,0.88)';
                var chars='あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほ色形光影線面空海山川人手目心時';
                for(var y=y0;y<y1;y+=24){
                  var line='',n=11+Math.floor(rnd()*3);
                  for(var i=0;i<n;i++)line+=chars[Math.floor(rnd()*chars.length)];
                  if(rnd()<0.18)line=line.slice(0,6);
                  x.fillText(line,26,y);}}
              if(variant%3===2){ // art plate page
                var gr=x.createLinearGradient(0,40,0,260);
                gr.addColorStop(0,'#c8b490');gr.addColorStop(1,'#7a5c3e');
                x.fillStyle=gr;x.fillRect(28,36,200,224);
                x.fillStyle='#8a3324';x.beginPath();x.arc(128,140,62,0,7);x.fill();
                x.fillStyle='#e8e0cc';x.beginPath();x.arc(104,118,16,0,7);x.arc(152,118,16,0,7);x.fill();
                x.fillStyle='#2e2a24';x.fillRect(28,36,200,6);x.fillRect(28,254,200,6);
                x.font='13px serif';x.fillStyle='rgba(42,36,30,0.85)';
                x.fillText('図版 '+(variant+1)+'　油彩・カンヴァス',52,288);
                textLines(322,368);
              }else{
                if(variant%3===0){x.font='bold 23px serif';x.fillStyle='#2e2a24';
                  x.fillText('絵画について',26,52);
                  x.fillStyle='#8a3324';x.fillRect(26,64,72,3);
                  textLines(102,368);}
                else textLines(52,368);
              }
              x.font='12px serif';x.fillStyle='rgba(42,36,30,0.6)';
              x.fillText(String(variant+12),122,374);
              var tex=new THREE.CanvasTexture(c);
              tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;
              return tex;
            }
            var pagePool=[],pagePoolM=[];
            for(var pvi=0;pvi<6;pvi++){var pt=pageTexture(pvi);pagePool.push(pt);
              var pm=pt.clone();pm.wrapS=THREE.RepeatWrapping;pm.repeat.x=-1;pm.needsUpdate=true;pagePoolM.push(pm);}
            var matPageL=new THREE.MeshStandardMaterial({roughness:0.92});
            var matPageR=new THREE.MeshStandardMaterial({roughness:0.92});
            var matFlipF=new THREE.MeshStandardMaterial({roughness:0.92});
            var matFlipB=new THREE.MeshStandardMaterial({roughness:0.92,side:THREE.BackSide});
            // Page assignment keeps continuity across a turn: before the
            // flip left=2i, leaf front=2i+1, leaf back=2i+2, right under
            // the leaf=2i+3; advancing i makes the landed leaf exactly the
            // new left page and the revealed right page the new leaf front.
            window.__hvSetBookPages=function(idx){
              matPageL.map=pagePool[(idx*2)%6];
              matFlipF.map=pagePool[(idx*2+1)%6];
              matFlipB.map=pagePoolM[(idx*2+2)%6];
              matPageR.map=pagePool[(idx*2+3)%6];
              [matPageL,matPageR,matFlipF,matFlipB].forEach(function(m){m.needsUpdate=true;});
            };
            window.__hvSetBookPages(window.__hvBookAnim?window.__hvBookAnim.pageIdx:0);
            var coverMat=new THREE.MeshStandardMaterial({color:0x6e2f26,roughness:0.72});
            var stackMat=new THREE.MeshStandardMaterial({color:0xe9dfc8,roughness:0.95});
            var pageGeo=new THREE.PlaneGeometry(PW,PH);pageGeo.rotateX(-Math.PI/2);
            function bookSide(sign,mat){
              var piv=new THREE.Group();
              var cov=new THREE.Mesh(new THREE.BoxGeometry(PW+0.014,0.006,PH+0.014),coverMat);
              cov.position.set(sign*(PW/2),-0.015,0);cov.castShadow=true;piv.add(cov);
              var stk=new THREE.Mesh(new THREE.BoxGeometry(PW-0.004,0.015,PH-0.006),stackMat);
              stk.position.set(sign*(PW/2),-0.006,0);piv.add(stk);
              var pg=new THREE.Mesh(pageGeo,mat);
              pg.position.set(sign*(PW/2),0.0025,0);pg.rotation.y=Math.PI;piv.add(pg);
              return piv;
            }
            var bkOpen=new THREE.Group();bkOpen.visible=false;
            var spine=new THREE.Mesh(new THREE.BoxGeometry(0.032,0.012,PH+0.014),coverMat);
            spine.position.set(0,-0.016,0);bkOpen.add(spine);
            var leftPivot=bookSide(1,matPageL),rightPivot=bookSide(-1,matPageR);
            bkOpen.add(leftPivot);bkOpen.add(rightPivot);
            var flipGeo=new THREE.PlaneGeometry(PW,PH,14,1);flipGeo.rotateX(-Math.PI/2);
            var flipBase=new Float32Array(flipGeo.attributes.position.array);
            var flipPivot=new THREE.Group();flipPivot.position.y=0.006;
            var flipFront=new THREE.Mesh(flipGeo,matFlipF);
            flipFront.position.set(-PW/2,0,0);flipFront.rotation.y=Math.PI;
            var flipBack=new THREE.Mesh(flipGeo,matFlipB);
            flipBack.position.set(-PW/2,0,0);flipBack.rotation.y=Math.PI;
            flipPivot.add(flipFront);flipPivot.add(flipBack);bkOpen.add(flipPivot);
            bk.add(bkOpen);
            window.__hvBookParts={closed:bkClosed,open:bkOpen,leftPivot:leftPivot,
              rightPivot:rightPivot,flipPivot:flipPivot,flipGeo:flipGeo,flipBase:flipBase,pw:PW};
            scene.add(bk);window.__hvProps.book=bk;
            var br=new THREE.Group();
            var handle=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.010,0.30,8),
              new THREE.MeshStandardMaterial({color:0x8a5a30,roughness:0.7}));
            var ferrule=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.035,8),
              new THREE.MeshStandardMaterial({color:0xb8b8bc,metalness:0.8,roughness:0.3}));
            ferrule.position.y=0.165;
            var bristle=new THREE.Mesh(new THREE.ConeGeometry(0.010,0.045,8),
              new THREE.MeshStandardMaterial({color:0x3a2a1c,roughness:0.9}));
            bristle.position.y=0.205;
            br.add(handle);br.add(ferrule);br.add(bristle);scene.add(br);window.__hvProps.brush=br;
            var mg=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.04,0.1,12),new THREE.MeshStandardMaterial({color:0xd8d2c4,roughness:0.5}));
            mg.visible=false;scene.add(mg);window.__hvProps.mug=mg;
            var tvM=(window.__hvMeshes||[]).filter(function(o){return o.name==='television_02';})[0];
            if(tvM){var c=tvM.userData.center;
              // Real moving programme on a canvas texture (news / weather /
              // nature / sport / cooking rotating), PS2-lowres 256x144.
              var tcv=document.createElement('canvas');tcv.width=256;tcv.height=144;
              var tx2=tcv.getContext('2d');
              var ttex=new THREE.CanvasTexture(tcv);
              ttex.magFilter=THREE.NearestFilter;ttex.minFilter=THREE.LinearFilter;
              var scr=new THREE.Mesh(new THREE.PlaneGeometry(0.95,0.6),
                new THREE.MeshBasicMaterial({map:ttex}));
              scr.position.set(c.x+0.30,c.y+0.05,c.z);scr.rotation.y=Math.PI/2;scr.visible=false;
              scene.add(scr);window.__hvProps.tv=scr;
              var tglow=new THREE.PointLight(0x9fc4e8,0,3.2,2);
              tglow.position.set(c.x+0.55,c.y+0.05,c.z);scene.add(tglow);
              window.__hvTv={cv:tcv,x:tx2,tex:ttex,glow:tglow,last:0,chan:-1};
              window.__hvTvDraw=function(tt){
                var T=window.__hvTv,x=T.x,W=256,H=144;
                var chan=Math.floor(tt/9)%5,ph=tt%9;
                function sky(a,b){var gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(1,b);x.fillStyle=gr;x.fillRect(0,0,W,H);}
                function ticker(txt){x.fillStyle='rgba(10,16,40,0.92)';x.fillRect(0,122,W,22);
                  x.fillStyle='#fff';x.font='bold 13px sans-serif';
                  var off=256-((tt*55)%(txt.length*13+280));x.fillText(txt,off,138);
                  x.fillStyle='#d33';x.fillRect(0,122,44,22);x.fillStyle='#fff';x.font='bold 11px sans-serif';x.fillText('NEWS',5,137);}
                if(chan===0){ // news studio + anchor
                  sky('#1c3d6e','#0d1d38');x.fillStyle='#2c5a96';x.fillRect(0,86,W,58);
                  x.fillStyle='#7fb2e0';for(var i=0;i<6;i++)x.fillRect(12+i*42,14+((i*17)%20),30,4);
                  x.fillStyle='#0a1428';x.beginPath();x.arc(178,52,17,0,7);x.fill();
                  x.fillStyle='#e8b98f';x.beginPath();x.arc(178,50,13,0,7);x.fill();
                  x.fillStyle='#14243e';x.fillRect(150,66,56,34);x.fillStyle='#fff';x.fillRect(172,66,12,20);
                  x.fillStyle='#b03030';x.fillRect(176,68,4,16);
                  x.fillStyle='#fff';x.font='bold 15px sans-serif';x.fillText('夕方のニュース',12,34);
                  x.font='11px sans-serif';x.fillText('取手  晴れ  18℃',12,54);
                  ticker('速報　仮想世界の物理演算が進展　／　ピカソのモデリングは本人の目待ち　／　今夜は冷え込みます');
                }else if(chan===1){ // weather
                  sky('#8fc7e8','#e8f4f8');
                  x.fillStyle='#f7c948';x.beginPath();x.arc(205+Math.sin(tt)*3,36,20,0,7);x.fill();
                  x.fillStyle='rgba(255,255,255,0.95)';
                  [[60,40],[95,34],[150,58]].forEach(function(p,ci){
                    var cx=((p[0]+tt*(6+ci*3))%300)-22;
                    x.beginPath();x.arc(cx,p[1],17,0,7);x.arc(cx+18,p[1]+3,13,0,7);x.arc(cx-18,p[1]+4,12,0,7);x.fill();});
                  x.fillStyle='#5d8a4a';x.beginPath();x.moveTo(0,144);x.lineTo(0,108);
                  for(var i2=0;i2<=8;i2++)x.lineTo(i2*32,104-Math.sin(i2*1.3)*14);
                  x.lineTo(256,144);x.fill();
                  x.fillStyle='#123';x.font='bold 16px sans-serif';x.fillText('明日の天気',12,26);
                  x.font='bold 22px sans-serif';x.fillText('晴れ  19℃',12,56);
                  ticker('週間予報　木曜は雨　／　洗濯物は明日まで　／　窓の結露に注意');
                }else if(chan===2){ // nature documentary, river moving
                  sky('#bfe0ee','#eef6e8');
                  x.fillStyle='#6d8a9e';x.beginPath();x.moveTo(0,96);x.lineTo(60,34);x.lineTo(120,96);x.fill();
                  x.fillStyle='#59788c';x.beginPath();x.moveTo(80,96);x.lineTo(160,22);x.lineTo(240,96);x.fill();
                  x.fillStyle='#fff';x.beginPath();x.moveTo(146,36);x.lineTo(160,22);x.lineTo(174,36);x.lineTo(164,40);x.lineTo(156,40);x.fill();
                  x.fillStyle='#4a7a44';x.fillRect(0,96,W,48);
                  x.strokeStyle='#7fc4dd';x.lineWidth=13;x.beginPath();
                  x.moveTo(128,96);x.bezierCurveTo(100+Math.sin(tt*2)*8,112,160,124,120,144);x.stroke();
                  x.fillStyle='#2e5a34';for(var i3=0;i3<9;i3++){var px=(i3*31+((tt*9)%31));x.beginPath();x.moveTo(px,112);x.lineTo(px+7,88);x.lineTo(px+14,112);x.fill();}
                  x.fillStyle='rgba(0,0,0,0.55)';x.fillRect(0,0,W,20);
                  x.fillStyle='#fff';x.font='12px sans-serif';x.fillText('自然ドキュメンタリー「川と山」',10,14);
                }else if(chan===3){ // sport
                  sky('#79b5d9','#cfe8f2');x.fillStyle='#3f8a3f';x.fillRect(0,74,W,70);
                  x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(128,112,26,0,7);x.stroke();
                  x.beginPath();x.moveTo(128,74);x.lineTo(128,144);x.stroke();
                  for(var i4=0;i4<6;i4++){var px2=30+i4*40+Math.sin(tt*2.1+i4)*14,py2=96+((i4*23)%34);
                    x.fillStyle=i4%2?'#d33':'#2456c8';x.fillRect(px2-4,py2-12,8,13);
                    x.fillStyle='#e8b98f';x.beginPath();x.arc(px2,py2-16,4.5,0,7);x.fill();}
                  var bx2=128+Math.sin(tt*1.7)*86,by2=112+Math.cos(tt*2.3)*16;
                  x.fillStyle='#fff';x.beginPath();x.arc(bx2,by2,5,0,7);x.fill();
                  x.fillStyle='rgba(0,0,0,0.6)';x.fillRect(8,8,92,24);
                  x.fillStyle='#fff';x.font='bold 14px sans-serif';
                  x.fillText('2 - 1   '+Math.floor(60+ph*3)+'\'',16,25);
                  ticker('後半　同点ゴールでスタジアム沸く　／　次の試合は日曜日');
                }else{ // cooking
                  sky('#f2e2c4','#e2c49a');x.fillStyle='#8a5a34';x.fillRect(0,104,W,40);
                  x.fillStyle='#3a3a3e';x.beginPath();x.arc(128,104,42,0,3.15);x.fill();
                  x.fillStyle='#c8552e';x.beginPath();x.ellipse(128,102,38,9,0,0,7);x.fill();
                  x.strokeStyle='rgba(255,255,255,0.85)';x.lineWidth=3;
                  for(var i5=0;i5<3;i5++){x.beginPath();
                    var sx=104+i5*24;x.moveTo(sx,94);
                    x.bezierCurveTo(sx+Math.sin(tt*3+i5)*7,78,sx-Math.sin(tt*3+i5)*7,64,sx,48);x.stroke();}
                  x.fillStyle='#5a3418';x.font='bold 15px sans-serif';x.fillText('今日の料理',12,28);
                  x.font='12px sans-serif';x.fillText('トマト煮込み　弱火で20分',12,48);
                  ticker('材料　トマト・玉ねぎ・にんにく　／　塩は最後に');
                }
                // scanlines + vignette (CRT / PS2 feel)
                x.fillStyle='rgba(0,0,0,0.16)';
                for(var sy=0;sy<H;sy+=3)x.fillRect(0,sy,W,1);
                T.tex.needsUpdate=true;
                window.__hvTvChan=chan;
              };}}
          var P=window.__hvProps,ry2=window.__hvHuman.rotation.y;
          var fx2=Math.sin(ry2),fz2=Math.cos(ry2),seated=(W.sitState==='seated');
          ['book','brush','mug'].forEach(function(k){var pr=P[k];if(!pr)return;
            if(k==='mug'){pr.visible=!!(doing&&W.act.prop===k);
              if(pr.visible)pr.position.set(W.x+fx2*0.34,seated?0.78:1.05,W.z+fz2*0.34);
              return;}
            if(k==='book'){
              pr.visible=true; // it always exists somewhere in the room
              var BP=window.__hvBookParts,amt=BA.open,ea2=amt*amt*(3-2*amt);
              if(window.__hvCarrying==='book'){
                // Closed: carried in front. Open: raised and tilted up
                // toward his face, bottom corners at his hands.
                var fwd=0.34-0.05*ea2,baseY=seated?0.78:1.02;
                var by=baseY+(0.97-baseY)*ea2+Math.sin(tt*1.35)*0.004*ea2;
                pr.position.set(W.x+fx2*fwd,by,W.z+fz2*fwd);
                pr.rotation.set(-0.5-0.30*ea2,ry2,Math.sin(tt*0.5)*0.02*ea2);
              }else{
                var pl2=HV_PROP_PLACES.book[window.__hvPropPlace.book];
                pr.position.set(pl2.x,pl2.y,pl2.z);
                pr.rotation.set(0,0.3,0);
              }
              if(BP){
                var openVis=amt>0.03;
                BP.open.visible=openVis;BP.closed.visible=!openVis;
                if(openVis){
                  // Covers unfold from nearly shut to a shallow V; the
                  // leaf swings from the right fold over the spine to the
                  // left fold, bowing as it turns.
                  var fold=0.85+(0.10-0.85)*ea2;
                  BP.leftPivot.rotation.z=fold;
                  BP.rightPivot.rotation.z=-fold;
                  var fe=flipP<0.5?2*flipP*flipP:1-Math.pow(-2*flipP+2,2)/2;
                  BP.flipPivot.rotation.z=-(fold+(Math.PI-2*fold)*fe);
                  var pos=BP.flipGeo.attributes.position;
                  var curl=Math.sin(flipP*Math.PI)*0.06;
                  for(var vi=0;vi<pos.count;vi++){
                    var u=BP.flipBase[vi*3]/BP.pw+0.5;
                    pos.setY(vi,curl*u*u);}
                  pos.needsUpdate=true;
                  BP.flipGeo.computeVertexNormals();
                }
              }
              return;
            }
            pr.visible=true;  // it always exists somewhere in the room
            if(window.__hvCarrying===k){
              pr.position.set(W.x+fx2*0.34,seated?0.78:1.02,W.z+fz2*0.34);
              pr.rotation.set(1.1,ry2,0.4);
            }else{
              var pl=HV_PROP_PLACES[k][window.__hvPropPlace[k]];
              pr.position.set(pl.x,pl.y,pl.z);
              pr.rotation.set(1.35,0.8,0);
            }});
          if(P.tv){var _hr=new Date().getHours();
            var tvOn=!!(doing&&W.act.tv)||(_hr>=18&&_hr<23);
            P.tv.visible=tvOn;window.__hvTvOn=tvOn;
            if(tvOn&&window.__hvTvDraw&&tt-window.__hvTv.last>0.083){
              window.__hvTv.last=tt;window.__hvTvDraw(tt);
              window.__hvTv.glow.intensity=0.55+Math.sin(tt*7.3)*0.08+Math.sin(tt*2.1)*0.06;}
            if(!tvOn&&window.__hvTv)window.__hvTv.glow.intensity=0;}}
      }
      var _now=new Date(),_s=_now.getSeconds()+_now.getMilliseconds()/1000,_m=_now.getMinutes()+_s/60,_h=(_now.getHours()%12)+_m/60;
      if(window.__hvSkyPlanes&&window.__hvSkyMin!==_now.getMinutes()){window.__hvSkyMin=_now.getMinutes();window.__hvSkyUpdate();}
      scene.traverse(function(o){if(o.name==='clock_sec')o.rotation.z=-(_s/60)*Math.PI*2;if(o.name==='clock_min')o.rotation.z=-(_m/60)*Math.PI*2;if(o.name==='clock_hour')o.rotation.z=-(_h/12)*Math.PI*2;});
      physStep(dtF);
      if(window.__hvReflectors)window.__hvReflectors.forEach(function(r){r.mesh.visible=r.src.visible&&!r.src.userData.__faded;});
      renderer.render(scene,camera);
    }
    frame();
  }
})();
