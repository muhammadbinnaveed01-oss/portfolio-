import { describe, it, expect } from "vitest";
import { journeyAt, walkFrame } from "./journeyMotion";

describe("About scroll journey", () => {
  it("moves on the first pixel and reaches the last speaker before the FAQ", () => {
    expect(journeyAt(1/850,7).x).toBeGreaterThan(journeyAt(0,7).x);
    expect(journeyAt(7,7).active).toBe(6);
  });
  it("keeps camera and feet continuous across every station", () => {
    for(let i=1;i<7;i++){
      const before=journeyAt(i-.0001,7), at=journeyAt(i,7), after=journeyAt(i+.0001,7);
      for(const key of ["x","focus","z"]){
        expect(at[key]-before[key]).toBeCloseTo(after[key]-at[key],5);
      }
    }
  });
  it("keeps travel monotonic and reversible", () => {
    const path=Array.from({length:701},(_,i)=>journeyAt(i/100,7));
    expect(path.every((p,i)=>!i || (p.x>path[i-1].x && p.focus>path[i-1].focus))).toBe(true);
    expect(journeyAt(2.7,7)).toEqual(path[270]);
  });
  it("does not snap to idle or turn around on one interrupted frame", () => {
    const moving={stride:1,turn:1,phase:1};
    expect(walkFrame(moving,0,1/60).stride).toBeGreaterThan(.7);
    expect(walkFrame(moving,-.1,1/60).turn).toBeGreaterThan(0);
  });
  it("keeps reduced-motion positions still within a stop", () => {
    for(const key of ["x","focus","z"])expect(journeyAt(.6,7,true)[key]).toBe(journeyAt(0,7,true)[key]);
  });
});
