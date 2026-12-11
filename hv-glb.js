(function(){
  var wrap=document.getElementById('hvRoomTap'); if(!wrap) return;
  var img=wrap.querySelector('img.hv-room');
  function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.head.appendChild(s);}
  load('three.min.js',function(){load('GLTFLoader.js',function(){load('hv-scene-b64.js?v=328',function(){load('hv-human-b64.js?v=328',init);});});});
  function init(){
    var canvas=document.createElement('canvas');
    canvas.style.cssText='width:100%;height:100%;display:block;border-radius:10px;image-rendering:pixelated;touch-action:none;';
    wrap.appendChild(canvas);
    var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true});
    renderer.outputEncoding=THREE.sRGBEncoding;
    var scene=new THREE.Scene(); scene.background=new THREE.Color(0x1a1410);
    scene.fog=new THREE.Fog(0x1a1410,6,14);
    var camera=new THREE.PerspectiveCamera(42,4/3,0.1,50);
    scene.add(new THREE.AmbientLight(0xffe0b8,0.55));
    var sun=new THREE.DirectionalLight(0xffb36b,0.9); sun.position.set(3,4,2); scene.add(sun);
    var tv=new THREE.PointLight(0x9fc4ff,0.7,5); tv.position.set(0.2,1,-1); scene.add(tv);
    var bin=atob(window.__HV_GLB_B64),bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    new THREE.GLTFLoader().parse(bytes.buffer,'',function(g){
      g.scene.traverse(function(o){
        if(o.isMesh){o.material.flatShading=true;
          if(o.material.map){o.material.map.magFilter=THREE.NearestFilter;o.material.map.minFilter=THREE.NearestFilter;}}
      });
      g.scene.updateMatrixWorld(true);
      window.__hvMeshes=[];
      g.scene.traverse(function(o){if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;
        o.geometry.computeBoundingBox();
        var c=new THREE.Vector3();o.geometry.boundingBox.getCenter(c);o.localToWorld(c);
        o.userData.center=c;window.__hvMeshes.push(o);}});
      g.scene.traverse(function(o){if(o.name==='Human')o.visible=false;});
      scene.add(g.scene);
      var hb=atob(window.__HV_HUMAN_B64),hbytes=new Uint8Array(hb.length);
      for(var j=0;j<hb.length;j++)hbytes[j]=hb.charCodeAt(j);
      new THREE.GLTFLoader().parse(hbytes.buffer,'',function(hg){
        hg.scene.traverse(function(o){if(o.isMesh){o.material.flatShading=true;
          if(o.material.map){o.material.map.magFilter=THREE.NearestFilter;o.material.map.minFilter=THREE.NearestFilter;}}});
        window.__hvHuman=hg.scene; window.__hvBones={};
        hg.scene.traverse(function(o){if(o.isBone)window.__hvBones[o.name]=o;});
        hg.scene.position.set(-1.2,0,0.6);
        scene.add(hg.scene);
      });
      if(img) img.style.display='none';
      var pose=document.getElementById('hvPose'); if(pose) pose.textContent='部屋を歩いている';
    },undefined,function(e){console.warn('glb load failed',e);});
    var yaw=0.45,pitch=0.3,R=3.8,drag=null;
    canvas.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,moved:false};canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener('pointermove',function(e){if(!drag)return;
      var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;
      yaw-=dx*0.008; pitch=Math.max(-0.1,Math.min(1.1,pitch+dy*0.006));
      drag.x=e.clientX;drag.y=e.clientY;});
    canvas.addEventListener('pointerup',function(e){if(drag&&drag.moved)e.stopPropagation();drag=null;},true);
    function frame(){
      requestAnimationFrame(frame);
      var w=wrap.clientWidth,h=wrap.clientHeight; if(!w||!h)return;
      var iw=Math.max(160,w*2),ih=Math.max(120,h*2);
      if(canvas.width!==iw||canvas.height!==ih){renderer.setSize(iw,ih,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
      camera.position.set(0.2+Math.sin(yaw)*Math.cos(pitch)*R,0.8+Math.sin(pitch)*R,0.2+Math.cos(yaw)*Math.cos(pitch)*R);
      camera.lookAt(0.2,0.75,0.2);
      if(window.__hvMeshes){
        var target=new THREE.Vector3(0.2,0.75,0.2),dir=target.clone().sub(camera.position),len=dir.length();dir.normalize();
        window.__hvMeshes.forEach(function(o){
          var rel=o.userData.center.clone().sub(camera.position),t=rel.dot(dir);
          var d=rel.sub(dir.clone().multiplyScalar(t)).length();
          var hide=(t>0.3&&t<len-0.55&&d<0.75);
          if(o.name.indexOf('wall_')===0){
            var c=o.userData.center;
            hide=(Math.abs(c.z)>Math.abs(c.x))?(camera.position.z*c.z>0&&Math.abs(camera.position.z)>Math.abs(c.z)-0.1):(camera.position.x*c.x>0&&Math.abs(camera.position.x)>Math.abs(c.x)-0.1);
          }
          o.material.opacity=hide?0.12:1; o.material.depthWrite=!hide;
        });
      }
      if(window.__hvHuman&&window.__hvBones.thigh_l){
        var t=performance.now()/1000,sp=0.45;
        var spots=[[-1.2,0.6],[1.4,0.6],[1.4,-0.9],[-1.2,-0.9]];
        var per=14,tt=(t%per)/per*4,seg=Math.floor(tt),fr=tt-seg;
        var a=spots[seg],b=spots[(seg+1)%4];
        var x=a[0]+(b[0]-a[0])*fr,z=a[1]+(b[1]-a[1])*fr;
        window.__hvHuman.position.set(x,Math.abs(Math.sin(t*5.2))*0.03,z);
        window.__hvHuman.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
        var sw=Math.sin(t*5.2)*0.55,B=window.__hvBones;
        function rot(bone,ang){if(!bone)return;
          var q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),ang);
          bone.quaternion.copy(bone.userData.restQ||(bone.userData.restQ=bone.quaternion.clone())).multiply(q);}
        rot(B.thigh_l,sw);rot(B.thigh_r,-sw);
        rot(B.calf_l,Math.max(0,-Math.sin(t*5.2))*0.7);rot(B.calf_r,Math.max(0,Math.sin(t*5.2))*0.7);
        rot(B.upperarm_l,-sw*0.6);rot(B.upperarm_r,sw*0.6);
      }
      renderer.render(scene,camera);
    }
    frame();
  }
})();
