import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const R = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the moment of inertia of the standard shapes", () => {
  close(R.momentOfInertia("حلقة رقيقة", 2, 0.5).inertia, 0.5);
  close(R.momentOfInertia("قرص", 2, 0.5).inertia, 0.25);
  close(R.momentOfInertia("كرة مصمتة", 2, 0.5).inertia, 0.2);
  close(R.momentOfInertia("قضيب حول طرفه", 3, 2).inertia, 4);
  close(R.momentOfInertia("قضيب حول منتصفه", 3, 2).inertia, 1);
  assert.ok(R.shapeNames().length >= 7);
});

test("the same shape twice the radius is four times as hard to turn", () => {
  const a = R.momentOfInertia("قرص", 2, 0.5).inertia;
  const b = R.momentOfInertia("قرص", 2, 1).inertia;
  close(b / a, 4);
  close(R.momentOfInertia("قرص", 4, 0.5).inertia / a, 2);
});

test("the torque depends on the angle the force makes", () => {
  close(R.torque(10, 0.5).torque, 5);
  close(R.torque(10, 0.5, 90).torque, 5);
  close(R.torque(10, 0.5, 30).torque, 2.5);
  close(R.torque(10, 0.5, 0).torque, 0);
  close(R.torque(10, 0.5, 30).leverArm, 0.25);
});

test("the angular acceleration from torque and inertia", () => {
  close(R.angularAcceleration(5, 0.25).alpha, 20);
  close(R.angularAcceleration(2, 4).alpha, 0.5);
});

test("the energy and the angular momentum", () => {
  close(R.rotationalEnergy(0.25, 4).energy, 2);
  close(R.rotationalEnergy(2, 3).energy, 9);
  close(R.angularMomentum(0.25, 4).momentum, 1);
});

test("a wheel starting from rest", () => {
  const r = R.fromRest(2, 3);
  close(r.omega, 6);
  close(r.angle, 9);
  close(r.turns, 9 / (2 * Math.PI));
});

test("rolling: both kinds of energy, and the speed", () => {
  const r = R.rollingEnergy("قرص", 2, 0.5, 4);
  close(r.speed, 2);
  close(r.inertia, 0.25);
  close(r.rotational, 2);
  close(r.linear, 4);
  close(r.total, 6);
  close(R.rollingSpeed(0.5, 4).speed, 2);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => R.momentOfInertia("مكعب", 2, 0.5), /مش في الجدول/);
  assert.throws(() => R.momentOfInertia("قرص", 0, 0.5), /أكبر من صفر/);
  assert.throws(() => R.momentOfInertia("قرص", 2, -1), /أكبر من صفر/);
  assert.throws(() => R.torque(0, 0.5), /أكبر من صفر/);
  assert.throws(() => R.angularAcceleration(5, 0), /أكبر من صفر/);
  assert.throws(() => R.fromRest(2, 0), /أكبر من صفر/);
  assert.throws(() => R.rotationalEnergy(1, "abc"), /لازم يكون رقم/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, Object: Object, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.RotationalDynamics.momentOfInertia, "function");
  close(box.RotationalDynamics.momentOfInertia("قرص", 2, 0.5).inertia, 0.25);
  close(box.RotationalDynamics.torque(10, 0.5).torque, 5);
});