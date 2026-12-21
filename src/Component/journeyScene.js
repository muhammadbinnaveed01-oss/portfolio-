import { buildCharacter } from "./studioCharacters";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const palette = [0x70ffc6,0xe4be72,0x91ff95,0xff9574,0x67d9ee,0xffdb91,0xcb9cff,0x68e1ad];
const ink = 0x071718, violet = 0x376053, pearl = 0xeee5ff;
const roadZ = x => 1.84 + .46 * Math.sin(x * Math.PI / 4);

export function mountRoom(canvas, stops, bubble, onMessage) {
  const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  const scene = new T.Scene();
  scene.background = new T.Color(0x061815);
  scene.fog = new T.Fog(0x12322d,11,20);
  const camera = new T.PerspectiveCamera(39,1,.1,32);
  const materials = new Map(), shapes = new Map(), textures = [], batches = [];
  function mat(color,lit=false){
    const key = color + ":" + lit;
    if(!materials.has(key)) materials.set(key,lit ? new T.MeshBasicMaterial({color}) :
      new T.MeshStandardMaterial({color,roughness:.64,metalness:.12}));
    return materials.get(key);
  }
  function geo(key,create){
    if(!shapes.has(key)) shapes.set(key,create());
    return shapes.get(key);
  }
  function place(parent,object,x,y,z){
    parent.add(object);
    object.position.set(x,y,z);
    return object;
  }
  function group(parent,x=0,y=0,z=0){return place(parent,new T.Group(),x,y,z)}
  function box(parent,x,y,z,w,h,d,color,lit=false,r=0){
    const geometry = r ? geo([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r)) :
      geo("cube",()=>new T.BoxGeometry());
    const mesh=place(parent,new T.Mesh(geometry,mat(color,lit)),x,y,z);
    if(!r)mesh.scale.set(w,h,d);
    return mesh;
  }
  function ball(parent,x,y,z,w,h,d,color,lit=false){
    const mesh=place(parent,new T.Mesh(geo("ball",()=>new T.SphereGeometry(1,20,12)),mat(color,lit)),x,y,z);
    mesh.scale.set(w,h,d);
    return mesh;
  }
  function disk(parent,x,y,z,r,h,color,lit=false){
    const mesh=place(parent,new T.Mesh(geo("disc",()=>new T.CylinderGeometry(1,1,1,32)),mat(color,lit)),x,y,z);
    mesh.scale.set(r,h,r);
    return mesh;
  }
  // Painted textures keep the skyline and terminal lettering to one draw each.
  function print(parent,x,y,z,w,h,paint){
    const sheet=document.createElement("canvas");
    sheet.width=768;sheet.height=Math.round(768*h/w);
    paint(sheet.getContext("2d"),sheet.width,sheet.height);
    const map=new T.CanvasTexture(sheet);
    map.colorSpace=T.SRGBColorSpace;
    textures.push(map);
    const material=new T.MeshBasicMaterial({map});
    materials.set(map,material);
    const panel=place(parent,new T.Mesh(geo("plane",()=>new T.PlaneGeometry()),material),x,y,z);
    panel.scale.set(w,h,1);
    return panel;
  }
  scene.add(new T.HemisphereLight(0xfff8ff,0xa896ff,1.8));
  place(scene,new T.DirectionalLight(0xffecd7,2.1),4,9,5);
  place(scene,new T.DirectionalLight(0x53ffab,2.8),-4,3,-4);
  const glow=place(scene,new T.PointLight(0x55ddff,.42,3),0,1,0);
  // Batch fixed furniture by material so a row of road markings draws in one call.
  function batchRoom(room,model){
    const parts=new Map();
    room.updateMatrixWorld(true);
    const inverse=room.matrixWorld.clone().invert();
    room.traverse(mesh=>{
      if (!mesh.isMesh || mesh.parent===model) return;
      const key=mesh.geometry.id+"-"+mesh.material.id;
      if(!parts.has(key))parts.set(key,[]);
      parts.get(key).push(mesh);
    });
    for (const meshes of parts.values()){
      if(meshes.length<2) continue;
      const first=meshes[0];
      const batch=new T.InstancedMesh(first.geometry,first.material,meshes.length);
      meshes.forEach((mesh,index)=>{
        batch.setMatrixAt(index,new T.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld));
        mesh.removeFromParent();
      });
      room.add(batch);
      batches.push(batch);
    }
  }
  const kit={group,box,ball,disk,geo,mat,place};
  const roles=stops.map(([role])=>role);
  const labels=stops.map(([,label])=>label);
  const rooms=labels.map((name,i)=>{
    const room=group(scene,i*8);
    const accent=palette[i];
    const hex="#"+accent.toString(16).padStart(6,"0");
    box(room,0,-.17,0,8,.32,12,0x182e30);
    box(room,0,4,-3.25,8,8.2,.3,0x102625);
    box(room,0,5.32,-2.92,8,.16,.55,ink);
    box(room,0,5.22,-2.68,6.8,.035,.035,accent,true);
    // Finish the exposed ends of the studio with illuminated, recessed shelves.
    if(i===0 || i===labels.length-1){
      const side=i===0?-1:1;
      box(room,side*4.05,2.6,1.25,.14,5.2,8.9,0x0e2421);
      for(let row=0;row<4;row++){
        box(room,side*3.78,.65+row,-.64,.5,.08,3.85,violet);
        box(room,side*3.53,.63+row,-.64,.025,.04,3.85,accent,true);
        for(let k=0;k<10;k++){
          const height=.36+((row+k*3)%5)*.085;
          box(room,side*3.77,.7+row+height/2,-2.14+k*.25,.34,height,.2,palette[(k+row)%8]);
        }
      }
    }
    box(room,0,.18,-3,8,.3,.16,ink);
    box(room,0,.33,-2.9,8,.035,.025,accent,true);
    for(let j=-4;j<4;j++) box(room,j,0,0,.012,.008,11,0x26213d);
    for(let j=-2;j<6;j++) box(room,0,0,j,8,.008,.012,0x26213d);
    for(const side of [-1,1]){
      box(room,3.9*side,2.6,-2.81,.2,5.2,.64,ink);
      box(room,3.9*side,2.8,-2.47,.045,3.9,.03,accent,true);
    }
    box(room,-1.74,2.91,-3,3.86,3.85,.22,ink);
    print(room,-1.74,2.91,-2.87,3.6,3.56,(c,w,h)=>{
      const sky=c.createLinearGradient(0,0,0,h);
      sky.addColorStop(0,"#020f15");sky.addColorStop(.63,"#166450");sky.addColorStop(1,hex);
      c.fillStyle=sky;c.fillRect(0,0,w,h);
      c.fillStyle="#fff0ce";c.beginPath();c.arc(210+i*38,240,93,0,7);c.fill();
      c.fillStyle="#031914";c.beginPath();c.arc(218+i*38,234,88,0,7);c.fill();
      for(let k=0;k<86;k++) c.fillRect(k*167%w,k*k*51%375,3,3);
      for(let j=0;j<2;j++)for(let k=0;k<14;k++){
        const top=395+j*130+Math.sin(k*7.8+i+j)*116;
        c.fillStyle=j?"#04201f":"#104037";c.fillRect(k*60,top,57,h);
        c.fillStyle="#ffddac";
        for(let row=0;row<12;row++)if((row+k)%3)c.fillRect(k*60+12,top+row*26+13,15,6);
      }
    });
    box(room,-1.36,2.9,-2.82,.06,3.7,.06,ink);
    box(room,-1.76,1.12,-2.76,3.85,.1,.34,violet);
    print(room,1.84,3.42,-3.07,3.26,1.08,(c,w,h)=>{
      c.fillStyle="#081816";c.fillRect(0,0,w,h);
      c.fillStyle=hex;c.fillRect(0,0,10,h);
      c.font="bold 40px sans-serif";c.fillText("0"+(i+1)+"   /   0"+labels.length,48,76);
      c.fillStyle="white";c.font="bold 88px sans-serif";c.fillText(name,44,192,w-78);
    });
    // Each desk has a different working display and matching objects.
    const desk=group(room,-.38,0,-1.17);
    box(desk,0,.97,0,4.45,.18,1.52,0x417363,false,.07);
    box(desk,0,.89,.75,4.2,.035,.035,accent,true);
    for(const side of [-1,1])box(desk,side*1.91,.45,0,.21,.9,1.2,ink);
    box(desk,0,1.3,-.35,.18,.56,.19,ink);
    box(desk,0,1.99,-.32,2.54,1.41,.18,ink,false,.09);
    print(desk,0,2,-.22,2.36,1.23,(c,w,h)=>{
      c.fillStyle="#0d122b";c.fillRect(0,0,w,h);
      c.fillStyle=hex;c.font="bold 42px monospace";
      c.fillText(name,40,68);
      for(let k=0;k<7;k++){
        c.fillStyle=[hex,"#ab8ef4","#ffc397"][k%3];
        c.fillRect(42+(k%3)*32,105+k*38,86+((k+i)*73)%235,13);
      }
      if(i===0){
        c.font="bold 126px monospace";c.fillStyle=hex;c.fillText("</>",480,260);
      }else for(let k=0;k<5;k++){
        c.fillStyle=k%2?hex:"#8263ef";c.fillRect(480+k*49,340,36,-60-(k*39+i*55)%212);
      }
    });
    box(desk,.03,1.1,.35,1.36,.07,.45,ink);
    for(let k=0;k<3;k++)box(desk,0,1.14,.23+.11*k,1.18,.01,.033,pearl);
    disk(desk,1.55,1.26,.24,.16,.39,accent);
    disk(desk,1.55,1.46,.24,.134,.01,ink);
    for(let j=0;j<3;j++)box(desk,-1.71,1.12+.13*j,.04,.69,.12,.56,[accent,violet,pearl][j]).rotation.y=j*.15;
    const plant=group(room,-3.16,0,-.58);
    disk(plant,0,.36,0,.4,.72,0xc799ff);
    for(let k=-2;k<=2;k++)ball(plant,k*.16,1.18,0,.145,.77-Math.abs(k)*.08,.18,k%2?0x29cca9:0x85edbf).rotation.z=-k*.43;
    const stand=group(room,2.6,0,-1.14);
    box(stand,0,.61,0,1.43,1.22,1.28,0x554682,false,.07);
    box(stand,0,1.25,0,1.52,.09,1.35,accent,true);
    for(let j=0;j<3;j++)box(stand,0,.28+j*.34,.65,.82,.045,.05,ink);
    const model=group(stand,0,1.89,0);
    if(i===1||i===2){
      disk(model,0,0,0,.41,.43,ink);
      box(model,0,.24,0,1.01,.09,1.01,ink).rotation.y=.6;
      box(model,.54,0,.22,.06,.52,.06,accent,true);
    }else if(i===3){
      box(model,0,0,0,1,1,1,0xffad78);
      box(model,0,0,0,.23,1.02,1.02,accent);
    }else if(i===4||i===6){
      disk(model,0,-.46,0,.43,.16,ink);
      disk(model,0,-.18,0,.12,.46,accent);
      ball(model,0,.27,0,.43,.48,.43,0xffc54d);
      for(const side of [-1,1])disk(model,side*.43,.35,0,.11,.31,0xffc54d);
    }else{
      for(let j=-1;j<=1;j++)box(model,0,j*.27,0,.84,.16,.84,j?accent:pearl,true,.05);
    }
    // Painted road, reflective edge strips and a lit stop under each station.
    for(let k=0;k<16;k++){
      const x=k*.5-4, z=roadZ(x), next=roadZ(x+.5);
      const strip=group(room,x+.25,.027,(z+next)/2);
      strip.rotation.y=-Math.atan2(next-z,.5);
      const len=Math.hypot(.5,next-z);
      box(strip,0,0,0,len+.08,.045,1.4,0x181932);
      for(const side of [-1,1])box(strip,0,.03,.65*side,len+.06,.014,.04,accent,true);
      if(k%2===0)box(strip,0,.035,0,.31,.015,.046,pearl,true);
    }
    disk(room,0,.078,roadZ(0),.78,.04,accent,true);
    disk(room,0,.103,roadZ(0),.72,.02,ink);
    batchRoom(room,model);
    const host=buildCharacter(room,roles[i],kit);
    const hostX=roles[i]==="Magneto"?.7:.96;
    host.root.position.set(hostX,.095,1.66);
    host.root.rotation.y=-.32;
    disk(room,hostX,.076,1.66,.51,.04,accent,true);
    return {room,model,host};
  });
  const traveller=buildCharacter(scene,"Doom",kit);
  // The beam and fragments share geometry and use scroll time for reversible encounters.
  const beam=ball(scene,0,0,0,1,1,1,0xbaffcb,true);
  const burst=group(scene);
  const shards=Array.from({length:18},(_,k)=>
    box(burst,0,0,0,.034,.124,.036,k%3?0x59ffac:0xffda87,true));
  const shadow=ball(scene,0,.12,0,.46,.012,.29,0x0c0922);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let target=0,progress=0,frame,visible=false,previous=0,lastStop=-1,width=0;
  const anchor=new T.Vector3();
  function paint(time){
    frame=null;
    if(!visible||document.hidden)return;
    if(!reduced.matches && target===progress && target<labels.length && time-previous<32) return schedule();
    previous=time;
    const difference=target-progress;
    progress=target;
    const stop=Math.min(labels.length-1,Math.floor(progress));
    const fraction=progress-stop;
    const last=stop===labels.length-1;
    const crossing=last?0:Math.max(0,(fraction-.45)/.55);
    const active=stop+Number(crossing>=.5);
    if(active!==lastStop){onMessage(active);lastStop=active}
    // Approach from the very first pixel, then pass in front of the guide.
    const position=reduced.matches?active:stop+crossing;
    const approach=reduced.matches?0:Math.min(1,fraction/.45)*(1-crossing);
    const attack=reduced.matches?0:Math.max(0,1-Math.abs(fraction-.32)/.16);
    const hit=reduced.matches?0:T.MathUtils.smoothstep(fraction,.32,.48);
    const exit=last&&!reduced.matches?Math.max(0,(fraction-.45)/.55):0;
    const x=position*8-1.28+.69*approach+exit*1.47;
    const z=roadZ(x)+.45*Math.sin(Math.PI*crossing);
    const stride=!reduced.matches && (fraction<.45||crossing>0||exit>0)?Math.min(1,Math.abs(difference)*100):0;
    const phase=reduced.matches?0:time*.001;
    const step=Math.sin(x*4.3)*stride;
    traveller.root.position.set(x,.094,z);
    traveller.root.rotation.y=.35+Math.sign(difference)*stride*1.02;
    traveller.pose(phase,stride,step,false,attack);
    const enemyX=stop*8+rooms[stop].host.root.position.x;
    beam.visible=attack>0;
    beam.position.set((x+enemyX+.42)/2,1.36,(z+1.66)/2);
    beam.rotation.y=Math.atan2(z-1.66,enemyX-x-.42);
    beam.scale.set(Math.hypot(enemyX-x-.42,z-1.66)/2,.058*attack,.058*attack);
    burst.position.set(enemyX,1.15,1.66);
    burst.visible=hit>0&&hit<1;
    if(burst.visible)shards.forEach((piece,k)=>{
      const angle=k*2.4, radius=(.51+k%4*.16)*hit;
      piece.position.set(Math.cos(angle)*radius,Math.sin(angle)*radius,(k%5)*hit*.15);
      piece.rotation.z=angle+1.57;
      piece.scale.set(.034,.124,.036).multiplyScalar(Math.sin(hit*Math.PI));
    });
    shadow.position.set(x,.12,z);
    glow.position.set(x,.72,z+.36);
    rooms.forEach(({room,model,host},i)=>{
      room.visible=Math.abs(position-i)<1.35;
      if(!room.visible)return;
      model.rotation.y=phase*.55;
      const defeat=reduced.matches?0:i<stop?1:i===stop?hit:0;
      host.pose(reduced.matches?0:phase+i,0,0,i===active);
      host.root.visible=defeat<1;
      host.root.scale.setScalar(Math.max(.001,1-defeat));
      host.root.rotation.z=-defeat*.85;
    });
    const focus=position*8+.16*approach+exit*.69;
    camera.position.set(focus+.54,4.45,8.1);
    camera.lookAt(focus+.08,1.59,.1);
    renderer.render(scene,camera);
    const speaker=rooms[active].host;
    anchor.set(active*8+speaker.root.position.x,1.85+speaker.anchor,1.66).project(camera);
    bubble.style.setProperty("--speaker-x", (1+anchor.x)*width/2+"px");
    bubble.style.setProperty("--speaker-y", (50-anchor.y*50)+"%");
    if(!reduced.matches && progress<labels.length) schedule();
  }
  function schedule(){
    if(visible&&!document.hidden)frame??=requestAnimationFrame(paint);
  }
  const resize=new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=canvas;
    if(!w||!h)return;
    width=w;
    camera.aspect=w/h;
    camera.fov=Math.min(69,Math.max(47,40/camera.aspect));
    const lift = w/h<1.12 ? -.15 : -.103;
    camera.setViewOffset(w,h,0,h*lift,w,h);
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    schedule();
  });
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
  resize.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener("visibilitychange",schedule);
  reduced.addEventListener("change",schedule);
  return {
    seek(value){if(target!==value){target=value;schedule()}},
    dispose(){
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange",schedule);
      reduced.removeEventListener("change",schedule);
      for(const asset of [...batches,...materials.values(), ...shapes.values(), ...textures])asset.dispose();
      renderer.dispose();
    }
  };
}
