// Amer Karim Rotational Dynamics - the moment of inertia of the standard shapes, the torque that turns a
// body, the angular acceleration it gives, the kinetic energy it stores and the angular momentum it
// carries (no DOM)
(function (root) {
  'use strict';

  function positive(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  // the factor each shape puts in front of m r squared
  var SHAPES = {
    'حلقة رقيقة': 1,
    'قرص': 0.5,
    'اسطوانة مصمتة': 0.5,
    'كرة مصمتة': 0.4,
    'كرة مجوفة رقيقة': 2 / 3,
    'قضيب حول منتصفه': 1 / 12,
    'قضيب حول طرفه': 1 / 3
  };

  function shapeNames() {
    return Object.keys(SHAPES);
  }

  function momentOfInertia(shape, mass, radius) {
    var m = positive(mass, 'الكتلة');
    var r = positive(radius, 'نصف القطر أو الطول');
    if (!Object.prototype.hasOwnProperty.call(SHAPES, shape)) throw new Error('الشكل "' + shape + '" مش في الجدول');
    var factor = SHAPES[shape];
    return { inertia: factor * m * r * r, factor: factor, mass: m, radius: r, shape: shape };
  }

  function torque(force, radius, angleDegrees) {
    var f = positive(force, 'القوة');
    var r = positive(radius, 'ذراع القوة');
    var a = angleDegrees === undefined ? 90 : num(angleDegrees, 'الزاوية');
    var rad = a * Math.PI / 180;
    return { torque: f * r * Math.sin(rad), leverArm: r * Math.sin(rad), force: f, radius: r };
  }

  function angularAcceleration(torqueValue, inertia) {
    var t = num(torqueValue, 'العزم');
    var i = positive(inertia, 'عزم القصور الذاتي');
    return { alpha: t / i, torque: t, inertia: i };
  }

  function rotationalEnergy(inertia, omega) {
    var i = positive(inertia, 'عزم القصور الذاتي');
    var w = num(omega, 'السرعة الزاوية');
    return { energy: 0.5 * i * w * w, inertia: i, omega: w };
  }

  function angularMomentum(inertia, omega) {
    var i = positive(inertia, 'عزم القصور الذاتي');
    var w = num(omega, 'السرعة الزاوية');
    return { momentum: i * w, inertia: i, omega: w };
  }

  function fromRest(alpha, seconds) {
    var a = num(alpha, 'العجلة الزاوية');
    var t = positive(seconds, 'الزمن');
    return { omega: a * t, angle: 0.5 * a * t * t, turns: 0.5 * a * t * t / (2 * Math.PI) };
  }

  function rollingSpeed(radius, omega) {
    var r = positive(radius, 'نصف القطر');
    var w = num(omega, 'السرعة الزاوية');
    return { speed: r * w, radius: r, omega: w };
  }

  function rollingEnergy(shape, mass, radius, omega) {
    var i = momentOfInertia(shape, mass, radius);
    var e = rotationalEnergy(i.inertia, omega);
    var v = rollingSpeed(radius, omega);
    var linear = 0.5 * i.mass * v.speed * v.speed;
    return { rotational: e.energy, linear: linear, total: e.energy + linear, speed: v.speed, inertia: i.inertia };
  }

  var api = {
    shapes: SHAPES,
    shapeNames: shapeNames,
    momentOfInertia: momentOfInertia,
    torque: torque,
    angularAcceleration: angularAcceleration,
    rotationalEnergy: rotationalEnergy,
    angularMomentum: angularMomentum,
    fromRest: fromRest,
    rollingSpeed: rollingSpeed,
    rollingEnergy: rollingEnergy
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.RotationalDynamics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);