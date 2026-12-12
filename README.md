# Amer Karim — Rotational Dynamics

The rotational-mechanics chapter as a working page: the moment of inertia of the standard shapes, the torque a
force gives at any angle, the angular acceleration that follows, the energy and angular momentum of a spinning
body, and a body rolling without slipping.

Live page: <https://amerkarim2.github.io/Amer-Karim-Rotational-Dynamics/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The moment of inertia** of seven standard shapes (thin ring, disc, solid sphere, thin hollow sphere, rod about
  its middle, rod about its end), each written as its factor times m r², so the factor is visible rather than
  hidden in a number.
- **The torque** F r sin θ with the lever arm r sin θ beside it, so the reason a force at 30° gives half the torque
  of the same force at 90° is on the page.
- **The angular acceleration** α = τ/I, and from rest the angular speed, the angle turned, the number of turns, the
  rotational kinetic energy and the angular momentum.
- **A rolling body**: v = ωr, the rotational and translational energies kept apart with the total and the share
  the rotation takes, which is what makes a ring roll down a slope more slowly than a disc.
- Refusals: a shape that is not in the table, a zero or negative mass, radius or time, a zero inertia where a
  division is needed, and text where a number belongs.

## Worked cases

- A thin ring of 2 kg at 0.5 m has I = 0.5 kg m²; a disc of the same mass and radius has 0.25, and a solid sphere
  0.2, which is the ranking questions ask for.
- A force of 10 N at 0.5 m gives 5 N m at 90°, 2.5 N m at 30° and nothing at 0°.
- A disc of 2 kg and 0.5 m spinning at 4 rad/s rolls at 2 m/s with 2 J of rotation and 4 J of translation.

## What it does not do

No moment of inertia about a shifted axis (the parallel-axis theorem is not applied for you), no angular
momentum conservation in collisions, no friction or slipping, and no torques that change with time.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks six shapes' inertias, that
doubling the radius quadruples the inertia and doubling the mass doubles it, four torques at different angles
with the lever arm, two angular accelerations, the energy and angular momentum, a wheel from rest, a rolling disc
with both energies and their sum, every refusal, and that the file defines its global in a bare context with no
module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/rotation.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.