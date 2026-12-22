import { hasDragged, seekLoop } from "@/components/shared/infinite-slider";

describe("infinite slider behavior", () => {
  const loop = { loopWidth: 200, duration: 1000 };

  it("wraps past either end of the loop", () => {
    expect(seekLoop({ ...loop, time: 900, deltaPx: 40 })).toBe(100);
    expect(seekLoop({ ...loop, time: 100, deltaPx: -40 })).toBe(900);
  });

  it("keeps its position until the track has a width", () => {
    expect(seekLoop({ ...loop, loopWidth: 0, time: 100, deltaPx: 40 })).toBe(
      100,
    );
  });

  it("keeps small pointer movement as a click", () => {
    expect(hasDragged(100, 105)).toBe(false);
  });

  it("treats larger pointer movement as a drag", () => {
    expect(hasDragged(100, 108)).toBe(true);
  });
});
