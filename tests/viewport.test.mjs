import assert from "node:assert/strict";
import test from "node:test";
import { constrain, fit, maxScale, minScale, sheet, zoomAt } from "../src/workspace/viewport.ts";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8);

test("fit centers an A4 sheet inside either a wide or a tall area", () => {
  for (const area of [{ width: 555, height: 582 }, { width: 380, height: 322 }, { width: 240, height: 800 }]) {
    const { x, y, scale } = fit(area);
    assert.equal(x, 0);
    assert.equal(y, 0);
    const width = sheet.width * scale;
    const height = sheet.height * scale;
    close(width / height, 210 / 297);
    assert.ok(width <= area.width + 1e-8 && height <= area.height + 1e-8);
    close(Math.min(area.width - width, area.height - height), 0);
  }
});

test("zoom keeps the paper coordinate under the cursor stationary", () => {
  const start = { x: 47, y: -32, scale: 0.5 };
  const point = { x: -90, y: 78 };
  const end = zoomAt(start, 1.25, point);
  for (const axis of ["x", "y"]) {
    close((point[axis] - start[axis]) / start.scale, (point[axis] - end[axis]) / end.scale);
  }
  assert.deepEqual(zoomAt(end, start.scale, point), start);
});

test("zoom clamps at both limits, including when already at a limit", () => {
  const point = { x: 0, y: 0 };
  const view = { ...point, scale: 1 };
  assert.equal(zoomAt(view, 0, point).scale, minScale);
  const maximum = zoomAt(view, 10, point);
  assert.equal(maximum.scale, maxScale);
  assert.deepEqual(zoomAt(maximum, 50, point), maximum);
});

test("extreme drags and a smaller viewport still leave the page reachable", () => {
  const view = { x: -3000, y: 4000, scale: 1 };
  const large = constrain(view, { width: 1400, height: 900 });
  const small = { width: 390, height: 320 };
  const result = constrain(large, small);
  close(small.width / 2 + result.x + sheet.width / 2, 32);
  close(small.height / 2 - result.y + sheet.height / 2, 32);
  assert.equal(result.scale, view.scale);
  assert.deepEqual(constrain(result, small), result);
});
