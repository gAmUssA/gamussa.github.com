import assert from "node:assert/strict";
import { test } from "node:test";
import { forecast } from "../assets/js/delta-shift/forecast.ts";

test("Discovery reaches reserve after 40 minutes, not when its disk is full", () => {
  const example = forecast(9, 12);
  assert.equal(example.duration, "40 min");
  assert.equal(example.hourEnd, 9);
  assert.equal(example.crossing, 2 / 3);
});

test("the projection covers one hour even for a long-running job", () => {
  assert.equal(forecast(2, 12).duration, "3 hr");
  assert.equal(forecast(4, 12).duration, "1 hr 30 min");
  assert.equal(forecast(4, 12).crossing, null);
  assert.equal(forecast(6, 12).crossing, 1);
  assert.equal(forecast(18, 0).hourEnd, 0);
  assert.equal(forecast(18, 0).duration, "1 hr");
  assert.equal(forecast(7, 12).duration, "51 min");
});

test("no consumption gives no deadline, unless already at reserve", () => {
  assert.equal(forecast(0, 12).duration, "Steady");
  assert.equal(forecast(0, 12).crossing, null);
  for (const rate of [0, 18]) {
    assert.equal(forecast(rate, 18).duration, "Now");
    assert.equal(forecast(rate, 18).crossing, 0);
  }
});

test("outside the illustrated slider ranges fails explicitly", () => {
  for (const value of [-1, 19, NaN, Infinity, 12.5]) {
    assert.throws(() => forecast(value, 12), RangeError);
    assert.throws(() => forecast(9, value), RangeError);
  }
});
