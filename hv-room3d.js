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
    var torso=new THREE.Mesh(new THREE.SphereGeometry(0.265,16,12),new THREE.MeshLambertMaterial({map:new THREE.TextureLoader().load('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDMormL/X5pmZbLMcY/j7t/hWVLe3efmuJc/wC8a5lTZ1Ookd2TSda46y1q9hIDP5q/3X5/Wum0+9TUFPkqfMH3kxkiolFoqMkyLV7QXNvvU7ZYvmUjuKzyIpoobiFysijZIA+G3eo9q7Kx0G8usFtsS/7XWuS17TptD1aSCQtj70bAdQe/vV0p9CakepJES8Kw229GkfDANy5GNv4g1DqNxeyamZLoq106q2UG0hsYzxwT6+9VvPJEyq7hZGDZB5DD0x+NJaWt1e3YMazTSA4UDLMRngittFuZFcsbGUrhh6N/e7/nVtrj7XAHmckFvuKMYJ4zXZ2nw11PWHilvgLGIHILnMmD7etdjpHw50TSZ450ElxInQS4259SB1rKVaK2KUGzy+H7VYeH5Yri2kVbl8LIykA4waxm+9XtfxDtFuvDdySAXhAdSB0wef0rxQ8msVPmdzdxskOHSkpaSqIA1LCahqSHrigDR02yistH/tE2YvJXdUjhY4WMHPzMByeVIA9qyNYeK5nSRLJbOUAiSNDkE5647HrxU1lqt7ZXMM9kUjuIQoWYjJVRu4weMHcc/SmRxy3l08rnc7tlj6knrW3K73M3JWsh+g6P/ad4sbv5cKcu39BXrWi6Rp1hCI7WJQAOW6kn3NeSWVy1rO+xyq7sda62z154VTc5Oe3rWdVN7GtOyO/vL+1sI/mKbvQ8Vw/iy7sfEkQWE+VeW2DGCPvg9R9Kyde1d7lC1wx2jpgdPr61k21wLeSO43ksrffPQD0rOEGtSpSvodRF8PrmCKOae4WUOSxSFTx7ZNdr4Pjt9NzBFaRwtj5mC/Mfxq94V1a01XT02uhkC4YetbK2UIYsqgE1hUqSejLgoRWxaSQMMg0OetMUbBgdqDz1qOYm2pzfi6Vm0y4hj53xsCMdeK8QKMrEMCCOuRXv13Zi4cBxkF8kVj+JfCdhq6F9giuO0iDB/H1pwqW3NpQUkjxoim1q65ot3o1yYrlMqfuSDo1ZZrpUr7GEotOzGGnxHmmkU+Mc1VySnCCM7lKuvysrdQa39AtvNae4Yfu7eJpD9QDitWysbbWrRI9QUxXRX5boD5x7N/eH6046fNoWkahbzhGM4VI5VOVYbhn9M8VtUbj7r3IjT1v0OQa1keDIwB1PrTYJ50kYDlgBz6VfuBhtqfdPUZ61QiZVuMtwM/8A66SdxtG3a2qXMW2ceZwM5449alk0BXGU+UDJCk5BqK0mVY9wLAEYH9K1Ib1ERUJ6cYJ6mod+hordSHSYL7RLqO5sMjkblJ+WvT9E183sQ85QsnQrnNcAl7HKQeNg6gnpV6PUyGBj2gDgBR09656lNyNoONrM9LS43jpTvMFcRD4jeJg2CykYIx0rSt/EVu6rvfkjp71zyhJdCuSL2OhLDORUTNnis1datmGGfB9jT/t6unysvTI+lQ7lxgQ6vYQX8DQXEaurcEHtXk3iPRJdGvChy0Lcxv8A0+teuLJu5POenv7Vl69YxanYvDOAQR8vqp9aqnUcWXOlzLzPH6fF1p95bSWdzLbzDDxtg1Gh+auxM4GraHV28rW6LnnjFY2ualK5MRlbyy4/d57gdav30xGQoIC8VzusFWjSQEF2PX0r061mZpiTTN5WRwoXknvVSOXkORkkmmTTEx7M5A7ZqJT83HXHWuVKwNmkk5SNCDkqSMZ7VO90WY84P1rHEueD24pwfcpIznr16UWBs2kvdowM47ZFWbfUWDgBj6fSudSZgeTT0mO7OTTsTzHZW2pJLgAnI4IrVtzErqQVz3NcBDdFG46da0odWdVG07fUiolG5pGpY6i8lVGMcbge/vVKPX7qxbazFlzjae1Yz6mxKnPzdyTzUNxeCSLkDdn/ADzS9mrWZXtnfQ7618RpNtDSBdwB445rfgkWdSYyCGGc+leKwXEhcBPvE8Yr2HwpYXEelo1wx3OM49K4sRSVNXR10Kznucb8QrFbe7trhQAZFKvj1FcmDg16b4x8PXWqCH7PLEojJJ3sec1wmoaBqNhkyQF0H8cZ3CnTqRslcirTlzXSLd8AJchyUPzfhXOarMZF4AwDnitC+uiJDtOQOh7Yqtpdt9u86aQfu9pRPcnvXqzlZXZxbuyMUuStCEhSPXimsCjFGHzKcH60gbC4/GoJuOYgc8ZzUithAQOtRcEU5ewoBjh1zkZzUkbYB5qPHHQVLHwDg5JHTtSEgZmAzn/9VOVyVGM9ahc5YZ4/xpoPcE8etAyWSVlBYY64+lO8wsnXg1W3YyWGaktUMjoq5ycD8aNgWp2/w60D+1dQFxKn+jwnJPqfSvWLy5W3TYg4UdqoeFNNTRvD8EQXa7Luf6mqV95uo6gtlA5RSpaSRf4V/wAa8etN1ah6tCmox1Flv/OYqrLn0zU+nJvOT0PauP1q4tLe6a202KQzRdZmlOWI7c8H6V1fh2Zrm3jkcEE9frUTpcsbo2jVUro8RkaSaRLWHl5Dgj2rp4IktbZIY+iDGfU1meHrNgrXsw+d+Ez2HrWjcPgGvXrTu7Hk042VzltZQR6hIQPlf5h+PWqgwCK1NcTeqSdwSKyVNXTd4mc1aQ8HuRTh1zTQc5pykjp69aokevXj8KUn5QPao+f8KXdzx1oARm64pAcA9MjpTGbLEjmoy2c9MGgB7spwRn/69b/g6BbnXLONxlTICRnpXPDkdO9bPhq5+x6rbzk4CN1qanwsqn8Sue66zfrZ2+CcYHFchoPiGCLXLg3biOK7h8pZGPCt2z6DmoPGutJcabHPCeihWAP5VwNrdl2BZuPQ9BXnUaF7tnoVKvL7qPT4p4IYptPlAuXa4MsDxYyMkcE9frXWabaiGJeAG6tjpk15l4dureOTeMK/tXoNjqsRhUlxjHeoqQ5dC6buro80OEQKoAUDAHoKoXD5NWbh8A81nucnNdbOQp6pzbc/3qxc4NbGqnFr16tWM3Wt6PwmFTceORSg4YGoc9qeGwRWhBIxx2/CmbxjGB9aRjgVF3OTQArHn3zQBjikUEsPTpUyRk4x3oCwkYOB61bt4mZht606OHaOnNXoE8tc4G41nOdkawgTyyvJD5DsWT+IZ4NVE0oArtvEUvzsKnIHufWpjzVZ7gtcALnOQABWVK7bZdRo07Wxnhk2i5jI9cGtZLy/t4lTPUDB54rPsUmFyVkUkq3I65rpY7ZpNojV5XIxtUjI/PoKuUU9xRk+hzdy+TiqpqSY/MairAZS1cE2mQOjDNY3WujmRZYmR+hHNZGq6Xd6VOsd3EVDoHjcfddT0INdFKStYyqRe5T4NISSTjijvj9c0hOPqK1IHOxPUnHakxwBTec/Wn59KAJI1wCRVq2VQSx7dKqhgBjrVhHCoFHGepqWUiz5gBAxwOSasKwEYJ4zziswyZBAOMmo7q/AyAaylFvQ0U0tTUEwdyq9QCapxHN0e2G6fjUGlSmUzO+ccKKuWa77jeRnmrhHl0IlLm1Ox0s/bJN23BbsPvBeK3r61Ns7zB47favDyNjAIPGO9Z/heAFWJB6Y3Y4z70/Wb5xfT2kZaVS2F3N+7TPGcH8qT3LSSR//2Q==')}));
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
