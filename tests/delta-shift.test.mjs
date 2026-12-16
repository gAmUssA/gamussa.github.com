import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateNight } from "../assets/js/delta-shift/fleet.ts";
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

test("each awake Mac contributes 480 local readings in an eight-hour night", () => {
  assert.equal(estimateNight(1).fleet, "1 Mac");
  assert.equal(estimateNight(1).readings, 480);
  assert.equal(estimateNight(3).fleet, "3 Macs");
  assert.equal(estimateNight(3).readings, 1440);
  assert.equal(estimateNight(128).readings, 61440);
});

test("Telegram covers at most 32 names from a larger analytics roster", () => {
  assert.match(estimateNight(32).roster, /whole fleet/);
  assert.match(estimateNight(33).roster, /32 of these 33 Macs/);
  assert.match(estimateNight(128).roster, /32 of these 128 Macs/);
});

test("invalid counts fall outside a single analytics roster", () => {
  for (const count of [0, -1, 129, NaN, Infinity, 1.5]) {
    assert.throws(() => estimateNight(count), RangeError);
  }
});
