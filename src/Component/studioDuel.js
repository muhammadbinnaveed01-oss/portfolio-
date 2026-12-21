import * as T from "three";

const smooth = T.MathUtils.smoothstep;
function pulse(t,start,peak,end){
  return smooth(t,start,peak)*(1-smooth(t,peak,end));
}

// The exchange repeats on studio time. Only scroll can end the encounter.
export function duelTiming(time,fraction,final,engagement=1){
  const t=(time%5.6)/5.6;
  const finish=smooth(fraction,final?.68:.29,final?.96:.52);
  const loop=engagement*(1-smooth(finish,0,.35));
  return {
    wind:pulse(t,0,.12,.25)*loop,
    strike:pulse(t,.12,.26,.45)*loop,
    block:pulse(t,.16,.29,.51)*loop,
    counter:pulse(t,.39,.53,.7)*loop,
    recoil:pulse(t,.49,.62,.87)*loop,
    cast:pulse(finish,0,.29,.82),
    finish, fall:smooth(finish,.24,1)
  };
}

export function createDuel(scene,{group,geo,mat,place,ball}){
  const effects=group(scene);
  const lineShape=geo("duel-ray",()=>new T.CylinderGeometry(1,1,1,7));
  const ringShape=geo("duel-ring",()=>new T.TorusGeometry(1,.037,6,40));
  const rays=Array.from({length:10},()=>place(effects,new T.Mesh(lineShape,mat(0xffffff,true)),0,0,0));
  const rings=Array.from({length:3},()=>place(effects,new T.Mesh(ringShape,mat(0xffffff,true)),0,0,0));
  const orb=ball(effects,0,0,0,1,1,1,0x84ffb4,true);
  const up=new T.Vector3(0,1,0), delta=new T.Vector3();
  const emerald=0x64ffc5;
  function ray(index,a,b,r,color){
    if(r<.001)return;
    const mesh=rays[index];
    mesh.visible=true;
    mesh.material=mat(color,true);
    mesh.position.lerpVectors(a,b,.5);
    delta.subVectors(b,a);
    mesh.scale.set(r,delta.length(),r);
    mesh.quaternion.setFromUnitVectors(up,delta.normalize());
  }
  function ring(index,x,y,z,r,color,tilt=0){
    if(r<.005)return;
    const mesh=rings[index];
    mesh.visible=true;
    mesh.material=mat(color,true);
    mesh.position.set(x,y,z);
    mesh.rotation.set(tilt,0,0);
    mesh.scale.setScalar(r);
  }
  const hand=new T.Vector3(), target=new T.Vector3(), a=new T.Vector3(), b=new T.Vector3();
  return (doom,host,role,index,time,fraction,reduced,engagement=1)=>{
    effects.visible=!reduced;
    if(reduced)return;
    for(const effect of effects.children)effect.visible=false;
    const {wind,strike,block,counter,recoil,cast,finish,fall}=duelTiming(time,fraction,role==="Magneto",engagement);
    const power=counter+cast;
    const origin=index*8;
    const {root,body,limbs}=host;
    const left=limbs[0].arm, right=limbs[1].arm;
    const base=origin+root.position.x;
    const guard=doom.limbs[1].arm;
    const reaction=doom.limbs[0].arm;
    const dodge=role==="Spider-Man"||role==="Thor";
    // Pull the cloak up on the crouch and away from the floor on a parry.
    doom.cape.scale.y-=block*(dodge?.24:.09)+power*.07;
    doom.body.position.y-=dodge?.21*block:0;
    doom.body.rotation.z=.18*block-.13*power;
    doom.body.rotation.y=.32*power;
    guard.rotation.z+=1.26*power+1.03*block;
    guard.rotation.x-=.62*block;
    reaction.rotation.x-=1.13*block;
    reaction.rotation.z-=.61*power;
    root.position.x+=.14*wind+.18*recoil;
    body.rotation.z+=.11*wind-.26*recoil;
    // Resolve the last frames into the platform instead of popping a
    // full-size model out of existence at the end of its fall.
    const remaining=1-smooth(fall,.74,1);
    root.visible=remaining>.001;
    root.scale.setScalar(Math.max(.001,remaining));
    guard.localToWorld(hand.set(0,-.64,.04));
    target.set(base,1.32,1.77);
    if(!dodge)ring(0,doom.root.position.x+.53,1.36,doom.root.position.z+.15,.45*block,emerald);
    if(power>.01){
      orb.visible=true;
      orb.position.copy(hand);
      orb.scale.setScalar(.13*power);
    }

    switch(role){
      case "Iron Man":
        // Repulsor volley reflected into the reactor. Thrusters fail.
        root.rotation.x=1.46*fall;
        root.position.z-=.62*fall;
        root.position.y+=.18*strike+.21*fall;
        left.rotation.x+=1.14*strike;
        left.rotation.z-=1.12*strike;
        left.localToWorld(a.set(0,-.62,.16));
        ray(0,a,hand,.033*strike,0x86eaff);
        body.localToWorld(target.set(0,.493,.286));
        ray(1,hand,target,.042*power,emerald);
        ring(1,base,1.34,1.99,.68*cast,0xffb543);
        break;
      case "Spider-Man": {
        // A web sling, duck, then a tumbling knockback.
        left.rotation.z-=1.12*strike;
        root.position.x-=.63*strike;
        // Keep the waist on the flight arc. The rig origin is at the soles.
        const flip=-2*Math.PI*fall;
        root.rotation.z=.36*strike+flip;
        root.position.y+=.27*strike+.34*Math.sin(fall*Math.PI)+remaining*(1-Math.cos(flip));
        root.position.x+=1.28*fall+remaining*Math.sin(flip);
        limbs[1].leg.rotation.z+=.73*strike;
        left.localToWorld(a.set(0,-.61,.07));
        for(let k=0;k<3;k++){
          b.copy(hand);b.y+=(k-1)*.17;
          ray(k,a,b,.012*strike,0xeaffff);
        }
        ring(1,base-.35,1.26,1.84,.68*cast,emerald);
        break;
      }
      case "Loki":
        // Staff spell and a closing portal.
        left.rotation.z+=.6*strike;
        left.localToWorld(a.set(0,.65,.12));
        ray(0,a,hand,.025*strike,0xffce5c);
        right.rotation.z+=.54*wind;
        root.rotation.y+=Math.PI*2*fall;
        root.scale.setScalar(Math.max(.001,1-fall));
        root.position.y+=fall;
        ring(1,base,1.19,1.59,1.22*Math.sin(Math.PI*finish),emerald);
        ring(2,base,1.19,1.57,.97*Math.sin(Math.PI*finish),0xffc762);
        break;
      case "Ant-Man":
        // Shrink beneath the guard and dash. Doom traps the return jump.
        root.scale.setScalar((1-.59*strike)*(1-.96*fall));
        root.position.x-=.87*strike;
        root.position.y+=.37*Math.sin(Math.PI*strike)+.26*cast;
        left.rotation.x+=.57*strike;
        limbs[0].leg.rotation.x-=.9*strike;
        for(let k=0;k<3;k++)ring(k,base,.18+(.5*k+.7)*(1-fall),1.68,.62*Math.sin(Math.PI*finish),emerald,Math.PI/2);
        break;
      case "James Rogers":
        // Shield bash and a parry that drives him backwards onto one knee.
        left.rotation.z-=.83*strike;
        root.position.x-=.47*strike;
        body.rotation.y+=.55*strike;
        right.rotation.z+=.67*wind;
        root.position.x+=.8*fall;
        limbs[0].leg.rotation.x+=1.36*fall;
        limbs[1].leg.rotation.x-=1.09*fall;
        root.position.y-=.29*fall*fall*remaining;
        body.rotation.x+=.82*fall;
        left.localToWorld(a.set(0,-.55,.35));
        ring(1,a.x,a.y,a.z,.48*cast,0xffde83);
        break;
      case "Thor": {
        // Hammer sweep and a redirected lightning bolt.
        left.rotation.z-=.32*wind;
        left.rotation.z+=.78*strike;
        root.position.x-=.35*strike;
        root.rotation.z=-1.49*fall;
        root.position.x+=.44*fall;
        root.position.y+=.39*Math.sin(fall*Math.PI)+.53*fall;
        right.rotation.z*=1-fall;
        left.localToWorld(a.set(0,-1.032,.17));
        target.copy(a);
        const strength=strike+cast;
        for(let k=1;k<=8;k++){
          b.lerpVectors(a,hand,k/8);
          if(k<8)b.y+=.097*(k%2?1:-1);
          ray(k,target,b,.018*strength,0x98deff);
          target.copy(b);
        }
        break;
      }
      case "Magneto":
        // His orbiting metal reverses and closes around him.
        left.rotation.z-=.78*strike;
        host.orbit.position.x=.94-2.09*strike-.94*fall;
        host.orbit.rotation.z+=Math.PI*(strike-3*fall);
        host.orbit.scale.setScalar(1+1.65*cast);
        root.position.y+=.15*wind;
        root.rotation.y+=Math.PI*fall;
        root.scale.set(Math.max(.001,1-fall),1-.84*fall,Math.max(.001,1-fall));
        for(let k=0;k<2;k++)ring(k,base,1.19,1.76,(1.04-k*.17)*Math.sin(Math.PI*finish),k?emerald:0xcf8aff,time*(k?1:-1));
        break;
    }
  };
}
