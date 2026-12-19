import * as T from "three";

// The rigs share joint locations so the walk and gestures scale with the costumes.
export function buildCharacter(parent, role, kit){
  const {group,box,ball,disk,geo,mat,place}=kit;
  const doom=role==="Doom", iron=role==="Iron Man", thor=role==="Thor";
  const titan=role==="Thanos", loki=role==="Loki", spider=role==="Spider-Man";
  const pixel=role==="Pixel";
  const aqua=0x54efff, purple=0x8048d8;
  const steel=0xabb7cb, gold=0xf6ac24, red=0xc30f20, forest=0x095536;
  const black=0x101426, skin=titan?0x9e6399:0xffbc8a, blue=0x123e96;
  const suit=pixel?purple:iron||spider?red:doom||loki?forest:black;
  const trim=pixel?aqua:thor||doom?steel:spider?blue:gold;

  const sides=[-1,1];
  const wide=titan?1.24:1;
  const curve=(p,points,r,color)=>{
    const key=JSON.stringify([points,r]);
    const geometry=geo(key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),14,r,6,false));
    return place(p,new T.Mesh(geometry,mat(color)),0,0,0);
  };
  if(role==="Jade Dragon")return dragon(parent,kit,curve);
  const root=group(parent), body=group(root,0,.79,0);
  const head=group(body,0,.91,0);
  const torso=group(body);
  torso.scale.x=wide;
  function taper(p,x,y,z,top,bottom,height,color){
    const geometry=geo("coat"+[top,bottom,height],()=>new T.CylinderGeometry(top,bottom,height,20));
    const part=place(p,new T.Mesh(geometry,mat(color)),x,y,z);
    part.scale.z=.64;
    return part;
  }
  const cape=doom||thor||loki?group(body,0,.58,-.17):null;
  if(cape){
    const cloth=thor?red:0x063923;
    for(let i=-4;i<=4;i++){
      const fold=ball(cape,i*.11,-.59,-.07+.02*(i%2),.137,.75,.071,cloth);
      fold.rotation.z=i*.076;
      fold.rotation.x=.16;
    }
  }
  taper(torso,0,.33,0,.407,.248,.64,suit);
  ball(torso,0,.52,0,.421,.197,.243,suit);
  taper(torso,0,.026,0,.255,doom||loki?.39:.28,doom||loki?.45:.2,suit);
  if(!spider){
    taper(torso,0,.115,0,.31,.291,.095,doom?0x663921:trim);
    box(torso,0,.115,.192,.14,.098,.045,gold,false,.015);
  }
  if(pixel){
    // A camera head with a telescoping lens and a shutter button.
    box(head,0,0,0,.89,.59,.5,purple,false,.11);
    box(head,0,.27,0,.34,.16,.38,black,false,.05);
    disk(head,.29,.31,0,.07,.09,aqua,true);
    for(const [r,z,c] of [[.253,.26,black],[.201,.32,steel],[.165,.38,black],[.11,.44,aqua]]){
      disk(head,0,0,z,r,.076,c,c===aqua).rotation.x=Math.PI/2;
    }
    box(head,-.31,.15,.26,.14,.065,.03,0xffffff,true);
    box(torso,0,.46,.24,.36,.2,.05,black,false,.024);
    for(let k=-1;k<=1;k++)box(torso,k*.098,.46,.273,.045,.11,.018,aqua,true);
  }else if(doom){
    ball(head,0,.016,-.063,.412,.44,.357,forest);
    ball(head,0,.009,.12,.328,.352,.224,0x041810);
    box(head,0,-.015,.258,.454,.505,.198,steel,false,.082);
    box(head,0,-.028,.365,.059,.172,.075,steel);
    for(let n=-2;n<=2;n++)box(head,n*.044,-.166,.36,.018,.105,.019,black);
    for(let n=-4;n<=4;n++)ball(torso,n*.067,.49+n*n*.006,.25,.036,.038,.027,gold);
  }else if(iron){
    box(head,0,0,0,.77,.7,.605,red,false,.135);
    box(head,0,0,.243,.646,.61,.18,gold,false,.096);
    box(head,0,.244,.33,.25,.155,.04,red,false,.025);
    box(head,0,-.199,.342,.303,.032,.02,black);
    ball(torso,0,.493,.237,.141,.141,.035,steel);
    ball(torso,0,.493,.26,.099,.099,.034,0xbaffff,true);
  }else{
    ball(head,0,0,0,.314,.361,.304,spider?red:skin);
    if(!spider){
      box(head,0,-.185,.12,.396,.264,.308,skin,false,.09);
      if(titan){
        for(let i=-3;i<=3;i++)box(head,i*.045,-.231,.279,.017,.111,.016,0x6d4068);
        taper(torso,0,.63,0,.44,.335,.146,gold);
      }else{
        ball(head,0,.181,-.036,.354,.276,.359,thor?steel:forest);
        box(head,0,.165,.27,.11,.25,.088,thor?steel:gold).rotation.z=.75;
      }
    }
  }
  if(spider){
    for(let j=-2;j<=2;j++){
      curve(head,[[-.244,j*.093,.146],[0,j*.101,.309-Math.abs(j)*.024],[.244,j*.093,.146]],.007,black);
      curve(head,[[j*.084,-.25,.16],[j*.1,0,.305-j*j*.017],[j*.084,.25,.16]],.007,black);
    }
    ball(torso,0,.46,.263,.046,.09,.018,black);
  }
  const limbs=sides.map(s=>{
    const eyeZ=doom?.363:iron?.34:.283;
    const eyeX=doom?.114:iron?.165:.132;
    const eyeW=doom?.094:iron?.13:spider?.098:.052;
    const eyeH=spider?.114:.037;
    if(!pixel){
      ball(head,s*eyeX,.037,eyeZ,eyeW+.019,eyeH+.016,.025,black).rotation.z=s*.24;
      ball(head,s*eyeX,.034,eyeZ+.021,eyeW,eyeH,.015,iron?0xbdfbff:0xfffafa,true).rotation.z=s*.24;
    }
    if(thor||loki||titan){
      ball(head,s*eyeX,.035,eyeZ+.039,.022,.029,.01,black);
      box(head,s*eyeX,.109,eyeZ+.015,.142,.027,.024,black).rotation.z=s*.28;
    }
    if(doom){
      box(head,s*.143,.125,.359,.207,.046,.046,0x596479,false,.012).rotation.z=s*.28;
      box(head,s*.152,-.08,.36,.078,.15,.027,0x708298,false,.015).rotation.z=-s*.51;
      for(const y of [-.17,.18])ball(head,s*.19,y,.356,.016,.016,.013,0xe5edff);
      ball(torso,s*.325,.589,.194,.096,.096,.042,gold);
    }else if(thor){
      for(let i=0;i<3;i++)ball(torso,s*(.25-i*.035),.585-i*.175,.208,.079,.079,.039,steel);
      ball(head,s*.268,-.128,-.068,.106,.258,.196,0xd99749);
      box(head,s*.31,.292,0,.081,.34,.14,steel,false,.035).rotation.z=-s*.33;
    }else if(loki){
      curve(head,[[s*.18,.25,.175],[s*.37,.56,.213],[s*.32,.828,.214],[s*.165,.84,.202]],.044,gold);
      ball(head,.286*s,-.095,-.119,.11,.303,.195,0x241828);
    }else if(spider){
      for(let j=0;j<3;j++)curve(torso,[[0,.46,.263],[s*.108,.51-j*.046,.247],[s*.168,.56-j*.12,.212]],.012,black);
    }else if(iron){
      box(head,s*.285,-.193,.307,.104,.247,.075,red,false,.03).rotation.z=-s*.5;
      for(let i=0;i<3;i++)box(torso,.183*s,.355-i*.078,.185,.14,.05,.06,gold).rotation.z=s*.29;
    }
    const arm=group(body,s*.406*wide,.55,0);
    const metal=doom?steel:thor||titan?skin:suit;
    ball(arm,0,-.063,0,.166,.191,.173,doom?steel:titan||loki?gold:metal);
    ball(arm,0,-.227,0,.122,.22,.125,metal);
    if(doom){
      for(let k=0;k<3;k++)disk(arm,0,-.15-k*.064,0,.153-k*.009,.046,0x69788d);
      for(let k=-1;k<=1;k++)box(arm,k*.061,-.661,.151,.052,.102,.051,0x77889c,false,.014);
    }
    const glove=titan&&s===1;
    if(glove){
      const bronze=0x854112;
      const elbow=group(arm,0,-.26,0);
      elbow.rotation.z=1.25;
      const fist=group(elbow,0,-.28,.08);
      fist.rotation.y=.32;
      disk(elbow,0,-.11,0,.168,.23,bronze);
      for(const y of [-.008,-.10,-.19])disk(elbow,0,y,0,.18,.05,gold);
      box(fist,0,-.05,0,.414,.36,.286,gold,false,.07);
      box(fist,0,-.065,.134,.367,.269,.045,bronze,false,.028);
      ball(fist,-.213,-.089,.039,.08,.128,.102,gold).rotation.z=-.44;
      for(let k=0;k<4;k++){
        const x=(k-1.5)*.098;
        box(fist,x,-.265,.017,.09,.155,.205,gold,false,.036);
        box(fist,x,-.261,.123,.08,.021,.012,bronze);
      }
      const gems=[[-.15,-.174,0xac42ff],[-.05,-.174,0x199dff],[.05,-.174,0xff2842],
        [.15,-.174,0xff8b00],[0,-.028,0xffed40],[-.215,-.069,0x00e974]];
      for(const [x,y,color] of gems){
        const radius=x===0?.071:.036;
        const depth=x<-.2?.127:.17;
        ball(fist,x,y,depth,radius+.012,radius+.012,.018,black);
        ball(fist,x,y,depth+.014,radius,radius,.023,color,true);
        ball(fist,x-.009,y+.009,depth+.036,.008,.008,.004,0xffffff,true);
      }
    }else{
      disk(arm,0,-.43,0,.119,.27,loki?gold:thor?black:doom?steel:suit);
      for(let j=0;j<2;j++)disk(arm,0,-.324-j*.184,0,.126,.036,trim);
      ball(arm,0,-.62,.046,.117,.143,.132,metal);
    }
    if(iron)ball(arm,0,-.62,.169,.077,.077,.024,0xabffff,true);
    if(thor&&s===-1){
      disk(arm,0,-.41,.092,.034,.78,0x713a22);
      box(arm,0,-.083,.099,.431,.256,.249,steel,false,.04);
      box(arm,0,-.083,.232,.15,.145,.017,0x74869a);
    }
    if(loki&&s===-1){
      disk(arm,0,-.235,.119,.027,1.57,gold);
      for(const side of sides)curve(arm,[[0,.499,.12],[side*.137,.697,.12],[side*.039,.906,.12]],.025,gold);
      ball(arm,0,.635,.12,.056,.1,.055,0x71eeee,true);
    }
    const leg=group(root,s*.158,.797,0);
    const boot=pixel?purple:doom?steel:titan||loki?gold:thor?black:red;
    ball(leg,0,-.19,0,.148,.26,.154,doom?steel:spider?blue:suit);
    disk(leg,0,-.526,0,.127,.348,boot);
    ball(leg,0,-.403,.071,.126,.13,.105,boot);
    box(leg,0,-.712,.053,.27,.17,.397,boot,false,.054);
    return {s,arm,leg};
  });
  const mouth=iron||doom||spider||pixel?null:box(head,0,-.126,.291,.144,.021,.014,0x492433);
  return {root,head,anchor:loki?1.02:.53,pose(time,stride,step,talking){
    const beat=Math.sin(time*2.6);
    body.position.y=.79+.012*beat+.041*Math.abs(step);
    head.rotation.y=doom?.28*(1-stride):-.18+.12*beat;
    head.rotation.x=talking?.052*Math.sin(time*5):0;
    if(mouth)mouth.scale.y=.019+(talking?.047*Math.abs(Math.sin(time*10)):0);
    if(cape)cape.rotation.x=.06+.22*stride+.035*beat;
    for(const {s,arm,leg} of limbs){
      leg.rotation.x=s*step*.61;
      arm.rotation.x=-s*step*.48;
      arm.rotation.z=s*(.24+(talking&&s===1?.78+.34*beat:.05*beat));
      if(titan&&s===1)arm.rotation.z=1.48+.09*beat;
    }
  }};
}

function dragon(parent,kit,curve){
  const {group,ball,place,geo,mat,batchRoom}=kit;
  const root=group(parent), coil=group(root), head=group(root,-.22,1.88,.11);
  const jade=0x08744d, mint=0x46ba72, gold=0xffb738, flame=0xeb501a, ivory=0xffedbc;
  const cone=geo("dragonSpine",()=>new T.ConeGeometry(1,1,9));
  function spike(p,x,y,z,r,h,color,angle){
    const mesh=place(p,new T.Mesh(cone,mat(color)),x,y,z);
    mesh.scale.set(r,h,r);
    mesh.rotation.z=angle;
    return mesh;
  }
  // Arc-length sampling keeps scales evenly spaced around the bends.
  const path=new T.CatmullRomCurve3([
    [-.2,1.88,.1],[.24,1.74,-.09],[.43,1.41,-.15],[.13,1.19,0],
    [-.39,1.22,.1],[-.53,.96,.17],[-.27,.73,.21],[.33,.82,.09],
    [.49,.56,-.04],[.25,.32,0],[-.16,.35,.13],[-.32,.21,.15],[-.2,.13,.21]
  ].map(v=>new T.Vector3(...v)));
  for(let i=0;i<=64;i++){
    const t=i/64, r=.18*(1-.93*t**3);
    const v=path.getPointAt(t), d=path.getTangentAt(t);
    const ring=group(coil,v.x,v.y,v.z);
    ring.rotation.z=Math.atan2(d.y,d.x);
    ball(ring,0,0,0,Math.max(.079,r*.71),r,r,i%2?jade:0x0a8956);
    ball(ring,0,-r*.46,r*.71,.05,r*.51,r*.24,i%2?gold:0xffd270);
    if(i%2===0){
      spike(ring,.02,r*1.18,0,r*.36,r,flame,-.52);
      for(const k of [0,1])ball(ring,k*.056,r*(.18+k*.36),r*(.97-k*.16),.048,r*.24,.017,mint);
    }
  }
  batchRoom(coil);
  const face=group(head), jaw=group(head,0,-.104,.15);
  ball(face,0,0,0,.31,.25,.28,jade);
  ball(face,0,-.017,.27,.205,.117,.235,mint);
  ball(jaw,0,-.027,.148,.161,.058,.19,gold);
  ball(jaw,0,.013,.15,.15,.034,.18,0x8c2033);
  const whiskers=[];
  for(const s of [-1,1]){
    for(let j=0;j<4;j++){
      spike(face,s*(.33-j*.023),.147-j*.111,-.04,.103,.366,j%2?flame:gold,-s*(1.04+j*.32));
    }
    curve(face,[[s*.14,.13,0],[s*.24,.31,-.07],[s*.22,.47,-.18],[s*.34,.56,-.21]],.031,gold);
    curve(face,[[s*.24,.31,-.07],[s*.36,.36,-.12],[s*.43,.46,-.15]],.023,gold);
    ball(face,s*.184,.06,.207,.089,.077,.045,0x092735);
    ball(face,s*.184,.06,.239,.064,.057,.027,0xffdb45,true);
    ball(face,s*.177,.059,.264,.018,.05,.011,0x15102a);
    ball(face,s*.196,.137,.224,.143,.036,.052,gold).rotation.z=s*.39;
    ball(face,s*.088,.037,.466,.033,.022,.018,0x12332c);
    spike(face,s*.119,-.123,.393,.026,.096,ivory,Math.PI);
    spike(jaw,s*.057,-.129,.19,.065,.254,flame,Math.PI+s*.15);
    const whisker=group(head,s*.134,-.032,.425);
    curve(whisker,[[0,0,0],[s*.21,.044,.057],[s*.37,-.095,.025],[s*.49,-.066,-.055]],.014,ivory);
    whiskers.push(whisker);
    const paw=group(coil,s*.25,1.28,.11);
    curve(paw,[[0,0,0],[s*.09,-.12,.138],[s*.006,-.18,.21]],.048,jade);
    for(let j=-1;j<=1;j++)spike(paw,j*.046,-.208,.218,.024,.105,ivory,Math.PI+j*.39);
  }
  batchRoom(face);
  return {root,head,anchor:.68,pose(time,stride,step,talking){
    const wave=Math.sin(time*2);
    root.position.y=.13+.04*wave;
    coil.rotation.y=.09*wave;
    head.rotation.y=-.39+.11*Math.sin(time*1.7);
    head.rotation.x=.09+.055*wave;
    jaw.rotation.x=.07+(talking?.29*Math.abs(Math.sin(time*6)):0);
    whiskers.forEach((w,i)=>{w.rotation.z=.16*Math.sin(time*3+i);});
  }};
}
