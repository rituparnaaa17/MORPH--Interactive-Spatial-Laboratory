import { labs } from "./labs.js";
import assert from "node:assert/strict";
const result = (i, a, b) => labs[i][7](a, b)[0];
assert.equal(labs.length, 8);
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
