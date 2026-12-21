import * as T from "three";

// The rigs share joint locations so the walk and gestures scale with the costumes.
export function buildCharacter(parent, role, kit){
  const {group,box,ball,disk,geo,mat,place}=kit;
  const doom=role==="Doom", iron=role==="Iron Man", thor=role==="Thor";
  const loki=role==="Loki", spider=role==="Spider-Man";
  const ant=role==="Ant-Man", shield=role==="James Rogers", magnet=role==="Magneto";
  const purple=0x8048d8;
  const steel=0xabb7cb, gold=0xf6ac24, red=0xc30f20, forest=0x095536;
  const black=0x101426, skin=0xffbc8a, blue=0x123e96;
  const suit=shield?blue:magnet||iron||spider?red:doom||loki?forest:black;
  const trim=magnet?purple:shield?red:ant?steel:thor||doom?steel:spider?blue:gold;

  const sides=[-1,1];

  const curve=(p,points,r,color)=>{
    const key=JSON.stringify([points,r]);
    const geometry=geo(key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),14,r,6,false));
    return place(p,new T.Mesh(geometry,mat(color)),0,0,0);
  };
  const root=group(parent), body=group(root,0,.79,0);
  const head=group(body,0,.91,0);
  const torso=group(body);

  function taper(p,x,y,z,top,bottom,height,color){
    const geometry=geo("coat"+[top,bottom,height],()=>new T.CylinderGeometry(top,bottom,height,20));
    const part=place(p,new T.Mesh(geometry,mat(color)),x,y,z);
    part.scale.z=.64;
    return part;
  }
  const cape=doom||thor||loki||magnet?group(body,0,.58,-.17):null;
  if(cape){
    const cloth=magnet?purple:thor?red:0x063923;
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
  const orbit=magnet?group(body,.94,.29,.22):null;
  function star(p,y,z,r){
    const shape=new T.Shape();
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5, d=i%2?r*.45:r;
      shape[i?"lineTo":"moveTo"](Math.sin(a)*d,Math.cos(a)*d);
    }
    place(p,new T.Mesh(geo("star"+r,()=>new T.ShapeGeometry(shape)),mat(0xffffff,true)),0,y,z);
  }
  if(ant){
    ball(head,0,0,0,.344,.37,.32,steel);
    ball(head,0,-.123,.236,.151,.15,.13,0x495464);
    for(let k=-1;k<=1;k++)box(head,k*.047,-.146,.365,.023,.082,.01,black);
    for(const s of sides){
      ball(head,s*.325,0,0,.067,.128,.12,0x596476);
      curve(head,[[s*.34,0,0],[s*.38,.39,-.04]],.012,steel);
      ball(head,s*.38,.39,-.04,.026,.026,.026,red);
      curve(head,[[s*.09,.14,.28],[s*.13,.31,.14],[s*.12,.35,0]],.018,red);
      ball(torso,s*.162,.5,.15,.194,.155,.119,red);
      box(torso,s*.111,.33,.208,.055,.28,.046,steel).rotation.z=-s*.68;
    }
  }else if(shield){
    ball(head,0,0,0,.316,.354,.301,skin);
    ball(head,0,.202,-.061,.345,.228,.327,0x8b3916);
    for(let i=-2;i<=2;i++)ball(head,i*.103,.31,.118,.099,.155,.136,0xad501b).rotation.z=-.53;
    for(const s of sides){
      box(torso,s*.219,.43,.208,.047,.429,.045,red).rotation.z=-s*.26;
      ball(head,s*.133,.111,.287,.081,.018,.022,0x612715).rotation.z=s*.2;
    }
    star(torso,.495,.268,.119);
  }else if(magnet){
    ball(head,0,0,0,.349,.394,.31,red);
    ball(head,0,-.084,.161,.241,.271,.157,skin);
    for(const s of sides){
      curve(head,[[0,.07,.328],[s*.168,.158,.284],[s*.236,.07,.207],[s*.233,-.26,.19]],.035,purple);
      box(head,s*.273,-.124,.128,.092,.323,.124,red,false,.03);
    }
    taper(torso,0,.618,0,.3,.487,.178,purple);
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3;
      box(orbit,.251*Math.cos(a),.251*Math.sin(a),0,.057,.123,.065,steel,false,.012).rotation.z=a;
    }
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
      {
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
    {
      ball(head,s*eyeX,.037,eyeZ,eyeW+.019,eyeH+.016,.025,black).rotation.z=s*.24;
      ball(head,s*eyeX,.034,eyeZ+.021,eyeW,eyeH,.015,ant?0xff2525:iron?0xbdfbff:0xfffafa,true).rotation.z=s*.24;
    }
    if(thor||loki||magnet||shield){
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
    const arm=group(body,s*.406,.55,0);
    const metal=doom?steel:thor||shield?skin:suit;
    ball(arm,0,-.063,0,.166,.191,.173,doom?steel:ant?red:magnet?purple:loki?gold:metal);
    ball(arm,0,-.227,0,.122,.22,.125,metal);
    if(doom){
      for(let k=0;k<3;k++)disk(arm,0,-.15-k*.064,0,.153-k*.009,.046,0x69788d);
      for(let k=-1;k<=1;k++)box(arm,k*.061,-.661,.151,.052,.102,.051,0x77889c,false,.014);
    }
    if(shield&&s===-1){
      const disc=group(arm,0,-.556,.224);
      for(const [i,c] of [red,steel,red,blue].entries())
        disk(disc,0,0,i*.026,.396-i*.074,.045,c).rotation.x=Math.PI/2;
      star(disc,0,.109,.137);
    }
    {
      disk(arm,0,-.43,0,.119,.27,loki?gold:thor?black:doom?steel:suit);
      for(let j=0;j<2;j++)disk(arm,0,-.324-j*.184,0,.126,.036,trim);
      ball(arm,0,-.62,.046,.117,.143,.132,metal);
    }
    if(doom){
      for(let k=0;k<3;k++)ball(arm,(k-1)*.052,-.454,.118,.016,.027,.012,0x57ffad,true);
      box(head,s*.113,.034,.405,.106,.018,.009,0x89ffb3,true).rotation.z=s*.24;
    }
    if(iron||ant)for(let k=0;k<3;k++)box(arm,0,-.367-k*.056,.116,.115,.018,.017,iron?gold:red);
    if(thor)for(let k=0;k<3;k++)box(arm,0,-.39-k*.056,.116,.125,.015,.015,steel);
    if(iron)ball(arm,0,-.62,.169,.077,.077,.024,0xabffff,true);
    if(thor&&s===-1){
      disk(arm,0,-.782,.092,.034,.48,0x713a22);
      box(arm,0,-1.032,.099,.431,.256,.249,steel,false,.04);
      box(arm,0,-1.032,.232,.15,.145,.017,0x74869a);
    }
    if(loki&&s===-1){
      disk(arm,0,-.235,.119,.027,1.57,gold);
      for(const side of sides)curve(arm,[[0,.499,.12],[side*.137,.697,.12],[side*.039,.906,.12]],.025,gold);
      ball(arm,0,.635,.12,.056,.1,.055,0x71eeee,true);
    }
    const leg=group(root,s*.158,.797,0);
    const boot=magnet?purple:ant?black:doom?steel:loki?gold:thor?black:red;
    ball(leg,0,-.19,0,.148,.26,.154,doom?steel:spider?blue:suit);
    disk(leg,0,-.526,0,.127,.348,boot);
    ball(leg,0,-.403,.071,.126,.13,.105,boot);
    box(leg,0,-.712,.053,.27,.17,.397,boot,false,.054);
    return {s,arm,leg};
  });
  const mouth=iron||doom||spider||ant?null:box(head,0,-.126,.291,.144,.021,.014,0x492433);
  return {root,head,body,limbs,orbit,cape,anchor:loki?1.02:.53,pose(time,stride,step,talking,attack=0){
    // Restore the local joints before layering a duel over the base pose.
    body.rotation.set(0,0,0);
    head.rotation.z=0;
    for(const {leg} of limbs)leg.rotation.z=0;
    const beat=Math.sin(time*2.6);
    if(orbit){
      orbit.position.x=.94;
      orbit.scale.setScalar(1);
      orbit.rotation.z=time*1.4;
    }
    if(magnet||iron)root.position.y=.22+.078*beat;
    if(spider)body.rotation.x=.28+.09*beat;
    if(ant)body.rotation.y=.26*beat;
    if(shield)body.rotation.y=-.32;
    if(loki)head.rotation.z=.09*beat;
    body.position.y=.79+.012*beat+.041*Math.abs(step);
    head.rotation.y=doom?.28*(1-stride):-.18+.12*beat;
    head.rotation.x=Number(talking)*.052*Math.sin(time*5);
    if(mouth)mouth.scale.y=.019+Number(talking)*.047*Math.abs(Math.sin(time*10));
    if(cape){
      cape.scale.y=1;
      cape.rotation.x=.06+.22*stride+.035*beat;
    }
    for(const {s,arm,leg} of limbs){
      leg.rotation.x=s*step*.5;
      if(doom)leg.position.y=.797+.055*Math.max(0,s*step);
      arm.rotation.x=-s*step*.48*(doom&&s===1?1-attack:1);
      arm.rotation.z=s*(.24+(s===1?Number(talking)*(.78+.29*beat)+.05*beat:.05*beat));
      if(iron){arm.rotation.x=s===-1?-1.37:.28;arm.rotation.z=s*.5}
      if(spider){leg.rotation.z=s*.51;arm.rotation.z=s*(1.05+.18*beat);arm.rotation.x=-.71}
      if(loki)arm.rotation.z=s===-1?-.17:1.31+.16*beat;
      if(ant){arm.rotation.x=-.86+s*.46*beat;leg.rotation.x=s*.37}
      if(shield&&s===-1){arm.rotation.z=-.22;arm.rotation.x=-.78}
      if(thor&&s===-1){arm.rotation.z=-1.95+.13*beat;arm.rotation.x=-.42}
      if(magnet)arm.rotation.z=s*(1.12+.09*beat);
      if(doom&&s===1)arm.rotation.z+=attack*1.35;
    }
  }};
}
