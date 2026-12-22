import { describe, it, expect } from 'vitest';
import { pack, run, unpack } from '../src/utils/weak-to-strong';

describe('weak-to-strong demo', () => {
  // The home page says the student "usually ends up better". Keep that true.
  it('has a student that usually beats its teacher at the default setting', () => {
    const runs = Array.from({ length: 40 }, (_, seed) => run(seed, 0.2));
    const wins = runs.filter((r) => r.student > r.teacher).length;
    expect(wins / runs.length).toBeGreaterThan(0.9);
  });

  it('packs and unpacks cells', () => {
    const cells = [true, false, false, true, false, true, true, true];
    expect(unpack(pack(cells))).toEqual(cells);
  });
});
