import * as T from "three";

// The rigs share joint locations so the walk and gestures scale with the costumes.
export function buildCharacter(parent, role, kit){
  const {group,box,ball,disk,geo,mat,place}=kit;
  const doom=role==="Doom", iron=role==="Iron Man", thor=role==="Thor";
  const titan=role==="Thanos", loki=role==="Loki", spider=role==="Spider-Man";
  const steel=0xabb7cb, gold=0xf6ac24, red=0xc30f20, forest=0x095536;
  const black=0x101426, skin=titan?0x9e6399:0xffbc8a, blue=0x123e96;
  const suit=iron||spider?red:doom||loki?forest:black;
  const trim=thor||doom?steel:spider?blue:gold;
  const root=group(parent), body=group(root,0,.79,0);
  const head=group(body,0,.91,0);
  const sides=[-1,1];
  const wide=titan?1.24:1;
  const torso=group(body);
  torso.scale.x=wide;
  const curve=(p,points,r,color)=>{
    const key=JSON.stringify([points,r]);
    const geometry=geo(key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),14,r,6,false));
    return place(p,new T.Mesh(geometry,mat(color)),0,0,0);
  };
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
  if(doom){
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
    ball(head,s*eyeX,.037,eyeZ,eyeW+.019,eyeH+.016,.025,black).rotation.z=s*.24;
    ball(head,s*eyeX,.034,eyeZ+.021,eyeW,eyeH,.015,iron?0xbdfbff:0xfffafa,true).rotation.z=s*.24;
    if(thor||loki||titan){
      ball(head,s*eyeX,.035,eyeZ+.039,.022,.029,.01,black);
      box(head,s*eyeX,.109,eyeZ+.015,.142,.027,.024,black).rotation.z=s*.28;
    }
    if(doom){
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
    const glove=titan&&s===1;
    disk(arm,0,-.43,0,glove?.158:.119,.27,glove||loki?gold:thor?black:doom?steel:suit);
    for(let j=0;j<2;j++)disk(arm,0,-.324-j*.184,0,.126,.036,trim);
    ball(arm,0,-.62,.046,glove?.174:.117,.143,.132,glove?gold:metal);
    if(glove) [0xeb223c,0x00cc77,0x498aff,0xc545ef,0xff742b].forEach((c,j)=>
      ball(arm,(j%3-1)*.081,-.575-Math.floor(j/3)*.083,.167,.036,.036,.033,c,true));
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
    const boot=doom?steel:titan||loki?gold:thor?black:red;
    ball(leg,0,-.19,0,.148,.26,.154,doom?steel:spider?blue:suit);
    disk(leg,0,-.526,0,.127,.348,boot);
    ball(leg,0,-.403,.071,.126,.13,.105,boot);
    box(leg,0,-.712,.053,.27,.17,.397,boot,false,.054);
    return {s,arm,leg};
  });
  const mouth=iron||doom||spider?null:box(head,0,-.126,.291,.144,.021,.014,0x492433);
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
    }
  }};
}
