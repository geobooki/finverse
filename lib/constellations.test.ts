import { describe, expect, it } from 'vitest';
import { constellations, constellationStart, constellationState } from './constellations';

describe('별자리 진행', () => {
 it('첫 완성 이후 북두칠성으로 넘어가고 삭제하면 되돌아간다', () => {
  expect(constellationState(4)).toMatchObject({index:0,progress:4});
  expect(constellationState(5)).toMatchObject({index:0,progress:5});
  expect(constellationState(6)).toMatchObject({index:1,progress:1});
  expect(constellationState(12)).toMatchObject({index:1,progress:7});
  expect(constellationState(11)).toMatchObject({index:1,progress:6});
 });
 it('실제 별자리의 서로 다른 도형과 유효한 연결을 제공한다', () => {
  expect(constellations.map(c=>c.name)).toContain('북두칠성');
  expect(constellations.length).toBeGreaterThanOrEqual(15);
  for(const c of constellations) for(const [a,b] of c.lines) { expect(a).toBeLessThan(c.stars.length); expect(b).toBeLessThan(c.stars.length); }
  expect(constellationStart(1)).toBe(5);
 });
 it('모든 별자리를 완성한 뒤에도 범위를 벗어나지 않는다', () => {
  const state=constellationState(100000);
  expect(state.index).toBe(constellations.length-1);
  expect(state.progress).toBe(constellations.at(-1)?.stars.length);
 });
});
