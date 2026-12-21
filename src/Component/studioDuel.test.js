import { describe, expect, it } from "vitest";
import { createDuel, duelTiming } from "./studioDuel";

describe("About duels",()=>{
  it("keeps the exchange alive without defeating a guide while reading",()=>{
    const attack=duelTiming(5.6*.26,.15,false);
    expect(attack.strike).toBeCloseTo(1);
    expect(attack.block).toBeGreaterThan(.7);
    expect(duelTiming(5.6*.53,.15,false).counter).toBeCloseTo(1);
    expect(duelTiming(5.6*100,.15,false).fall).toBe(0);
  });
  it("reverses the finish with scroll and reserves time for the final portrait",()=>{
    expect(duelTiming(1,.52,false).fall).toBe(1);
    expect(duelTiming(2,.52,true).fall).toBe(0);
    expect(duelTiming(3,.98,true).fall).toBe(1);
    expect(duelTiming(4,.12,true).fall).toBe(0);
  });
});

import * as T from "three";
import { studioKit } from "./journeyScene";
import { buildCharacter } from "./studioCharacters";


const roles=["Iron Man","Spider-Man","Loki","Ant-Man","James Rogers","Thor","Magneto"];
describe("studio rigs",()=>{
  it.each(roles)("%s restores its joints after a finish and stays above the floor",role=>{
    const kit=studioKit(), scene=new T.Scene();
    const host=buildCharacter(scene,role,kit), doom=buildCharacter(scene,"Doom",kit);
    const duel=createDuel(scene,kit);
    const bounds=new T.Box3();
    function render(t,fraction){
      doom.root.position.set(-1,.094,1.84);
      doom.pose(t,0,0,false);
      host.root.position.set(.96,.095,1.66);
      host.root.rotation.set(0,-.32,0);
      host.root.scale.setScalar(1);
      host.pose(t,0,0,true);
      duel(doom,host,role,0,t,fraction,false);
      scene.updateMatrixWorld();
      bounds.setFromObject(host.root);
      return Math.min(bounds.min.y,bounds.setFromObject(doom.root).min.y);
    }
    render(0,0);
    const baseline=[];
    host.root.traverse(part=>baseline.push(part.matrixWorld.toArray()));
    let lowest=Infinity;
    for(let i=0;i<=60;i++){
      lowest=Math.min(lowest,render(i/60*5.6,0));
      lowest=Math.min(lowest,render(1.5,(role==="Magneto"?.68:.29)+i/60*.29));
    }
    expect(lowest).toBeGreaterThan(0);
    render(0,0);
    host.root.traverse(part=>expect(part.matrixWorld.toArray()).toEqual(baseline.shift()));
  });
});
