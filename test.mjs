import { labs } from "./labs.js";
import assert from "node:assert/strict";
const result = (i, a, b) => labs[i][7](a, b)[0];
assert.equal(labs.length, 12);
for (const lab of labs.slice(1)) {
  for (const x of lab[5].slice(1, 4))
    for (const y of lab[6].slice(1, 4)) {
      const n = lab[7](x, y)[0];
      assert.ok(Number.isFinite(n) && n >= 0, lab[0]);
    }
}
assert.equal(result(1, 12, 10), 4 * result(1, 6, 10));
assert.equal(result(2, 343, 50), 1);
assert.equal(result(3, 30, 15), 30);
assert.equal(result(4, 40, 20), 2);
assert.ok(result(5, 90, 1.62) > result(5, 90, 9.81));
assert.equal(result(6, 32, 50), 2 * result(6, 64, 50));
assert.ok(result(7, 80000, 1) < result(7, 140000, 1));
assert.equal(result(7, 85000, 1), result(7, 85000, 12));
console.log("All numerical checks passed.");
import { stories } from "./stories.js";
import { layers } from "./layers.js";
assert.equal(stories.length, labs.length);
assert.equal(result(8, 800, 20), 160);
assert.equal(result(9, 120, 60), 6);
assert.equal(result(10, 60, 50), 300);
assert.equal(result(11, 8, 150), 2 * result(11, 2, 150));
const check = (...args) => {
  for (const x of args)
    if (typeof x === "number") assert.ok(Number.isFinite(x));
};
const context = new Proxy(
  {
    createLinearGradient: (...args) => {
      check(...args);
      return { addColorStop: check };
    },
    createRadialGradient: (...args) => {
      check(...args);
      return { addColorStop: check };
    },
  },
  { get: (obj, k) => obj[k] ?? check },
);
for (let i = 1; i < labs.length; i++) {
  const steps = stories[i];
  assert.equal(steps.length, 5);
  for (const j of [1, 4])
    for (let n = 0; n < 2; n++) {
      const value = steps[4][j + n],
        bounds = labs[i][5 + n];
      assert.ok(value >= bounds[1] && value <= bounds[2]);
    }
  for (let part = -1; part < 4; part++)
    for (let d of [0, 0.5, 1])
      for (let time of [0, 0.25, 2, 13]) {
        layers(
          { width: 1056, height: 660, getContext: () => context },
          i,
          time,
          d,
          part,
        );
      }
}
console.log("All tour layers and preset ranges passed.");
