/**
 * A toy version of weak-to-strong generalization, small enough to run in the
 * browser. The world is a square split by a curved line.
 *
 * - The teacher copies the nearest of a few examples, and some of those
 *   examples carry the wrong label. It is weak: it repeats every mistake.
 * - The student never sees a true label. It sees only the teacher's answers,
 *   but it averages over neighbours, so isolated mistakes wash out.
 */
export const SIZE = 40;
export const EXAMPLES = 110;
export const LESSONS = 480;
const REACH = 0.085;

export type Rng = () => number;
export interface Example {
  x: number;
  y: number;
  label: boolean;
  wrong: boolean;
}

/** mulberry32: small, seedable, good enough for a toy. */
export function rng(seed: number): Rng {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const edge = (x: number) => 0.5 + 0.24 * Math.sin(5.2 * x + 0.5);
export const truth = (x: number, y: number) => y > edge(x);

const centre = (i: number) => (i + 0.5) / SIZE;

export function grid(answer: (x: number, y: number) => boolean): boolean[] {
  return Array.from({ length: SIZE * SIZE }, (_, i) =>
    answer(centre(i % SIZE), centre(Math.floor(i / SIZE)))
  );
}

/** Share of the square answered correctly. */
export function accuracy(cells: boolean[]): number {
  const right = cells.filter((c, i) => c === truth(centre(i % SIZE), centre(Math.floor(i / SIZE))));
  return right.length / cells.length;
}

export function makeTeacher(random: Rng, mistakes: number) {
  const examples: Example[] = Array.from({ length: EXAMPLES }, () => {
    const x = random();
    const y = random();
    const wrong = random() < mistakes;
    return { x, y, wrong, label: truth(x, y) !== wrong };
  });
  const answer = (x: number, y: number) => {
    let best = Infinity;
    let label = false;
    for (const e of examples) {
      const d = (e.x - x) ** 2 + (e.y - y) ** 2;
      if (d < best) {
        best = d;
        label = e.label;
      }
    }
    return label;
  };
  return { examples, answer };
}

export function makeStudent(teacher: (x: number, y: number) => boolean, random: Rng) {
  const votes = new Float32Array(SIZE * SIZE);
  return {
    /** Ask the teacher about `n` more random points. */
    learn(n: number) {
      for (; n > 0; n--) {
        const x = random();
        const y = random();
        const vote = teacher(x, y) ? 1 : -1;
        for (let i = 0; i < votes.length; i++) {
          const d = (centre(i % SIZE) - x) ** 2 + (centre(Math.floor(i / SIZE)) - y) ** 2;
          votes[i] += vote * Math.exp(-d / (2 * REACH * REACH));
        }
      }
    },
    cells: () => Array.from(votes, (v) => v > 0),
  };
}

export function run(seed: number, mistakes: number) {
  const random = rng(seed);
  const teacher = makeTeacher(random, mistakes);
  const student = makeStudent(teacher.answer, random);
  student.learn(LESSONS);
  return { teacher: accuracy(grid(teacher.answer)), student: accuracy(student.cells()) };
}

/** Cells packed four to a hex digit, so the page can ship its first picture. */
export function pack(cells: boolean[]): string {
  let out = '';
  for (let i = 0; i < cells.length; i += 4) {
    out += cells
      .slice(i, i + 4)
      .reduce((n, c, bit) => n | (Number(c) << bit), 0)
      .toString(16);
  }
  return out;
}

export function unpack(hex: string): boolean[] {
  return Array.from(hex).flatMap((d) =>
    [0, 1, 2, 3].map((bit) => !!((parseInt(d, 16) >> bit) & 1))
  );
}
