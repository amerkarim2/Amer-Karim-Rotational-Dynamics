# Amer Karim - Rotational Dynamics

The Thanawiya rotational mechanics chapter as a working page: the moment of inertia of the standard
shapes, the parallel axis theorem, torque, angular acceleration, angular momentum, rotational kinetic
energy, work and power, and a body rolling down a slope. Every number on the page comes from `lib.js`,
the file the test suite runs.

Built by **Amer Karim**.

- Live page: https://amerkarim114-hab.github.io/Amer-Karim-Rotational-Dynamics/
- Source: https://github.com/amerkarim114-hab/Amer-Karim-Rotational-Dynamics

## The formulas

```
point      I = m r²            disc        I = ½ m r²         hoop     I = m r²
solid sphere I = ⅖ m r²        shell       I = ⅔ m r²
rod about centre I = m L²/12   rod about end I = m L²/3
plate      I = m (a² + b²)/12  parallel axis I' = I + m d²
τ = I α        L = I ω         K = ½ I ω²      W = τ θ      P = τ ω
rolling:  a = g sin θ / (1 + k),  k = I / (m r²),  v = √(2 a L)
```

## Worked examples the tests assert

- **Moments of inertia (m = 2 kg, r = 3 m):** point **18**, disc **9**, hoop **18**, solid sphere
  **7.2**, hollow sphere **12**.
- **Rod of 6 kg and 2 m:** about its centre **2**, about its end **8**, exactly four times as much.
- **Plate 12 kg, 2 m by 4 m:** **20**.
- **Parallel axis:** a disc of I = 1 shifted 3 m with m = 2 becomes **19**.
- **Torque and friends:** τ = 4 × 3 = **12 N·m**; α = 12/4 = **3 rad/s²**; L = 4 × 5 = **20**;
  K = ½ × 4 × 25 = **50 J**; W = 6 × 2 = **12 J**; P = 6 × 5 = **30 W**.
- **A solid sphere rolling down 30°:** a = **3.5 m/s²** (g sin θ / 1.4), and the kinetic energy at the
  bottom equals the potential energy lost.
- **Order of speed down a slope:** a hoop (k = 1) is slower than a disc (k = ½), which is slower than a
  solid sphere (k = ⅖), and the tests assert both the order and the exact accelerations.

## What the tests also check

- 200 seeded shapes, masses, radii, slopes and lengths: the kinetic energy at the bottom (linear plus
  rotational) equals the potential energy lost, and the acceleration obeys the k relation.
- Refusals: a missing or zero parameter, an unknown shape, a shape that cannot roll (a rod), an angle
  outside 0 to 90 degrees, a non-number, and a non-positive moment of inertia.

This repo needed no bug fix in the library: the suite passed against the shipped code.

## Tests

```bash
npm test          # node --test, 9 groups
```

## Layout

```
index.html   the page: the shape picker, the rotational quantities, the rolling slope
lib.js       the library (browser global, or require in Node)
test/        node:test suite against lib.js
```

## Limits

- Rigid bodies, rolling without slipping, and a slope with no rolling resistance.
- The shapes are the standard textbook ones; a general body needs its I typed in.
- No angular momentum conservation problems or gyroscopes.

## License

MIT, Copyright (c) 2026 Amer Karim. See [LICENSE](LICENSE).