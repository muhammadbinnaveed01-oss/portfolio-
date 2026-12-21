import { describe, expect, it } from "vitest";
import { duelTiming } from "./studioDuel";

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
