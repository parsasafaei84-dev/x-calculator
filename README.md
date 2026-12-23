# X Calculator

A Windows desktop scientific calculator with a brushed-metal / vintage LCD visual style.

## Features
- Basic arithmetic, parentheses, percentages and keyboard input
- Trigonometric and inverse trigonometric functions, hyperbolic functions
- Logarithms, powers, roots, factorial, absolute value
- DEG / RAD angle modes
- Configurable math.js precision: 16, 32, 50 or 64 decimal digits
- Complex-number support through the math.js engine
- Constants pi, e and i
- Ans, memory controls and calculation history
- Windows x64 installer with desktop and Start Menu shortcuts

Precision is configurable up to 64 digits. Results depend on the numerical algorithms used by math.js; this is not arbitrary-precision symbolic mathematics.

## Build locally
Requires Node.js 20+.
```bash
npm install
npm start
```

Create the Windows installer:
```bash
npm run dist
```
The installer is written to `dist-installers/`.

## Security
The Electron window uses context isolation, disables Node integration, and enables sandboxing.