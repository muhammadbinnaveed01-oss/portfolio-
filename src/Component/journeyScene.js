import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const palette = [0x80faff,0xffad69,0x78ddfe,0xff84bc,0xffce61,0x62ffd0,0xff9583,0xc6a2ff];
const ink = 0x16142f, violet = 0x7865bb, pearl = 0xeee5ff;
const roadZ = x => 1.84 + .46 * Math.sin(x * Math.PI / 4);

export function mountRoom(canvas, labels, bubble, onMessage) {
  const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  const scene = new T.Scene();
  scene.background = new T.Color(0x302955);
  scene.fog = new T.Fog(0x483374,11,20);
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
  place(scene,new T.DirectionalLight(0xb987ff,2.8),-4,3,-4);
  const glow=place(scene,new T.PointLight(0x55ddff,4,4),0,1,0);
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
  let monitor, portraitTime;
  const photo = new Image();
  photo.src="/portrait-320.webp";
  const rooms=labels.map((name,i)=>{
    const room=group(scene,i*8);
    const accent=palette[i];
    const hex="#"+accent.toString(16).padStart(6,"0");
    box(room,0,-.17,0,8,.32,12,0x403761);
    box(room,0,4,-3.25,8,8.2,.3,0x32295a);
    box(room,0,5.32,-2.92,8,.16,.55,ink);
    box(room,0,5.22,-2.68,6.8,.035,.035,accent,true);
    // Finish the exposed ends of the studio with illuminated, recessed shelves.
    if(i===0 || i===labels.length-1){
      const side=i===0?-1:1;
      box(room,side*4.05,2.6,1.25,.14,5.2,8.9,0x241d45);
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
      sky.addColorStop(0,"#18174d");sky.addColorStop(.63,"#9863dc");sky.addColorStop(1,hex);
      c.fillStyle=sky;c.fillRect(0,0,w,h);
      c.fillStyle="#fff0ce";c.beginPath();c.arc(210+i*38,240,93,0,7);c.fill();
      for(let k=0;k<86;k++) c.fillRect(k*167%w,k*k*51%375,3,3);
      for(let j=0;j<2;j++)for(let k=0;k<14;k++){
        const top=395+j*130+Math.sin(k*7.8+i+j)*116;
        c.fillStyle=j?"#201a48":"#5d4794";c.fillRect(k*60,top,57,h);
        c.fillStyle="#ffddac";
        for(let row=0;row<12;row++)if((row+k)%3)c.fillRect(k*60+12,top+row*26+13,15,6);
      }
    });
    box(room,-1.36,2.9,-2.82,.06,3.7,.06,ink);
    box(room,-1.76,1.12,-2.76,3.85,.1,.34,violet);
    print(room,1.84,3.42,-3.07,3.26,1.08,(c,w,h)=>{
      c.fillStyle="#1a1335";c.fillRect(0,0,w,h);
      c.fillStyle=hex;c.fillRect(0,0,10,h);
      c.font="bold 40px sans-serif";c.fillText("0"+(i+1)+"   /   0"+labels.length,48,76);
      c.fillStyle="white";c.font="bold 88px sans-serif";c.fillText(name,44,192,w-78);
    });
    // Each desk has a different working display and matching objects.
    const desk=group(room,-.38,0,-1.17);
    box(desk,0,.97,0,4.45,.18,1.52,0xad8bd0,false,.07);
    box(desk,0,.89,.75,4.2,.035,.035,accent,true);
    for(const side of [-1,1])box(desk,side*1.91,.45,0,.21,.9,1.2,ink);
    box(desk,0,1.3,-.35,.18,.56,.19,ink);
    box(desk,0,1.99,-.32,2.54,1.41,.18,ink,false,.09);
    const display=print(desk,0,2,-.22,2.36,1.23,(c,w,h)=>{
      c.fillStyle="#0d122b";c.fillRect(0,0,w,h);
      c.fillStyle=hex;c.font="bold 42px monospace";
      c.fillText(["~/naveed","index.html","BSCS","print.quote","MERN","iqx.world","FamilyCon","Search"][i],40,68);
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
    if(i===0)monitor=display.material.map;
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
    const guide=group(room,1.18,1.34,1.45);
    const casing=i%2 ? .33 : .12;
    box(guide,0,0,0,.95,.76,.72,accent,false,casing);
    box(guide,0,0,.28,.78,.53,.23,ink,false,.105);
    disk(guide,0,-.48,0,.26,.2,ink);
    disk(guide,0,-.6,0,.18,.065,accent,true);
    const fins=[-1,1].map(side=>{
      ball(guide,side*.16,.03,.406,.045,.083,.022,accent,true);
      const fin=group(guide,side*.46,-.06,0);
      box(fin,0,-.08,0,.16,.41,.29,pearl,false,.07);
      return fin;
    });
    if(i%3===1){
      box(guide,0,.42,0,1,.09,.89,ink).rotation.y=.42;
      disk(guide,0,.36,0,.29,.11,ink);
    }else{
      disk(guide,0,.43,0,.028,.18,ink);
      ball(guide,0,.55,0,.08,.08,.08,accent,true);
    }
    const mouth=box(guide,0,-.111,.405,.15,.025,.025,accent,true);
    const marker=disk(room,1.18,.092,1.45,.38,.02,accent,true);
    return {room,model,guide,fins,mouth,marker};
  });
  const robot=group(scene);
  const shell=group(robot,0,.73,0);
  box(shell,0,0,0,.68,.6,.55,pearl,false,.16);
  box(shell,0,0,.275,.38,.23,.05,ink,false,.035);
  box(shell,0,0,.31,.21,.056,.02,0x6effff,true);
  const head=group(shell,0,.65,0);
  const lips=box(head,0,-.134,.45,.124,.025,.018,0x62ffff,true);
  box(head,0,0,0,1.06,.77,.82,pearl,false,.24);
  box(head,0,0,.29,.91,.59,.31,0x0c1331,false,.15);
  disk(head,0,.47,0,.028,.2,ink);
  ball(head,0,.61,0,.076,.076,.076,0x76ffff,true);
  const limbs=[-1,1].map(side=>{
    const eye=ball(head,side*.19,.025,.45,.047,.109,.033,0x62ffff,true);
    ball(head,side*.535,0,0,.08,.17,.17,violet);
    const arm=group(shell,side*.414,.17,0);
    ball(arm,0,-.21,0,.13,.295,.145,pearl);
    const leg=group(robot,side*.195,.49,0);
    disk(leg,0,-.135,0,.089,.28,ink);
    box(leg,0,-.27,.04,.31,.21,.42,pearl,false,.085);
    return {eye,arm,leg,side};
  });
  const shadow=ball(scene,0,.12,0,.51,.012,.29,0x0c0922);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let target=0, progress=0, frame, visible=false, previous=0, lastBeat=-1, width=0;
  const anchor=new T.Vector3();
  function revealPhoto(time){
    if(!photo.naturalWidth || portraitTime===-1)return;
    portraitTime ??= time;
    const t = reduced.matches?1:Math.min(1,(time-portraitTime)/2600);
    const ctx=monitor.image.getContext("2d");
    ctx.fillStyle="#0d122b";
    ctx.fillRect(388,0,380,400);
    for(let row=0;row<20;row++)for(let col=0;col<16;col++){
      const delay=((row*17+col*37)%59)/128;
      const rise=1-Math.min(1,Math.max(0,(t-delay)*2))**2;
      ctx.drawImage(photo,col*20,row*16,20,16,389+col*23+rise*Math.sin(row+col)*28,
        20+row*18.4+rise*(380-row*18.4),23.5,19);
    }
    monitor.needsUpdate=true;
    if(t===1)portraitTime=-1;
  }
  function paint(time){
    frame=null;
    if(!visible||document.hidden)return;
    if(!reduced.matches && target===progress && time-previous<32) return schedule();
    const dt=Math.min(60,time-previous);
    previous=time;
    // Reserve the first half of each stop for dialogue. Traverse the full
    // remaining road at a bounded speed even when a wheel event skips ahead.
    const difference=target-progress;
    const speed=dt/(progress%1<.5?720:3200);
    if(reduced.matches || Math.abs(difference)<=speed) progress=target;
    else progress+=Math.sign(difference)*speed;
    const stop=Math.floor(progress), fraction=progress-stop;
    const walking=fraction>.5 && stop<labels.length-1;
    const speaking=fraction>=.25 && !walking;
    const beat=stop*2+(walking?2:speaking?1:0);
    if(beat!==lastBeat){onMessage(beat);lastBeat=beat}
    const position=stop+(walking&&!reduced.matches?(fraction-.5)*2:0);
    if(position<=1)revealPhoto(time);
    const x=position*8-.65, z=roadZ(x);
    const stride=walking&&!reduced.matches?Math.min(1,Math.abs(difference)*42):0;
    const phase=reduced.matches?0:time*.001;
    const step=Math.sin(x*5.1)*stride;
    robot.position.set(x,.02+Math.abs(step)*.067,z);
    robot.rotation.y=.17+Math.sign(difference)*stride*1.04;
    shadow.position.set(x,.12,z);
    glow.position.set(x,.82,z+.56);
    shell.position.y=.73+.018*Math.sin(phase*2.4);
    head.rotation.y=(speaking?.49:.05)+Math.sin(phase*1.4)*.13;
    lips.scale.y=.024+(speaking?0:.051*Math.abs(Math.sin(phase*11)));
    for(const {eye,leg,arm,side} of limbs){
      eye.scale.y=phase%4>3.85?.017:.109;
      leg.rotation.x=side*step*.71;
      arm.rotation.x=-side*step*.61;
      arm.rotation.z=side*(.23+(side===1&&phase%7>5&&!stride?1.92+.28*Math.sin(phase*11):0));
    }
    rooms.forEach(({room,model,guide,fins,mouth,marker},i)=>{
      room.visible=Math.abs(position-i)<1.3;
      if(!room.visible)return;
      model.rotation.y=phase*.55;
      const talking=speaking && i===Math.round(position);
      guide.position.y=1.16+.095*Math.sin(phase*2.8+i)+(talking?.16:0);
      guide.rotation.y=talking?-.17:-.64;
      guide.rotation.z=.065*Math.sin(phase*2.5);
      fins[0].rotation.z=talking?-1.9+.35*Math.sin(phase*8):-.42;
      fins[1].rotation.z=.42+.16*Math.cos(phase*4);
      mouth.scale.y=.028+(talking?.06*Math.abs(Math.sin(phase*10)):0);
      marker.scale.x=marker.scale.z=talking?.46:.31;
    });
    camera.position.set(x+1.42,5.18,8.75);
    camera.lookAt(x+.96,1.69,.1);
    renderer.render(scene,camera);
    // Project the speaker's head into the overlay so the tail tracks its motion.
    const speaker=speaking?rooms[stop].guide:head;
    anchor.set(0,.69,0).applyMatrix4(speaker.matrixWorld).project(camera);
    bubble.style.setProperty("--speaker-x", (1+anchor.x)*width/2+"px");
    bubble.style.setProperty("--speaker-y", (50-anchor.y*50)+"%");
    if(!reduced.matches) schedule();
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
    const lift = w/h<1.12 ? -.12 : -.085;
    camera.setViewOffset(w,h,0,h*lift,w,h);
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    schedule();
  });
  const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
  resize.observe(canvas);
  visibility.observe(canvas);
  document.addEventListener("visibilitychange",schedule);
  photo.onload=schedule;
  reduced.addEventListener("change",schedule);
  return {
    seek(value){target=value;schedule()},
    dispose(){
      photo.onload=null;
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
