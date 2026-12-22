// Key relations per topic, shown as the hint on a problem. HTML with sub and sup only.
const s = (a, b) => a + '<sub>' + b + '</sub>';
module.exports = {
  beams: [
    'Bending stress: σ = M·c / I',
    'Rectangle: I = b·h³ / 12 &nbsp; Solid round: I = π·d⁴ / 64',
    'Cantilever, end load: δ = F·L³ / (3·E·I), ' + s('M', 'max') + ' = F·L',
    'Simply supported, center load: δ = F·L³ / (48·E·I), ' + s('M', 'max') + ' = F·L / 4',
    'Torsion: τ = T·r / J, J = π·d⁴ / 32',
    'Buckling: ' + s('P', 'cr') + ' = π²·E·I / (K·L)²',
    'Thin wall vessel: hoop σ = p·r / t, axial σ = p·r / (2·t)'
  ],
  statics: [
    'At rest: ΣF = 0 and ΣM = 0',
    'Friction: F ≤ μ·N',
    'Motion: ΣF = m·a, torque = I·α',
    'Spring: F = k·x &nbsp; Natural frequency: ' + s('ω', 'n') + ' = √(k / m)',
    'Energy without losses: ½·m·v² + m·g·h stays constant',
    'A pushed box tips before it slides when μ > b / (2·h)'
  ],
  materials: [
    'σ = F / A &nbsp; ε = ΔL / L &nbsp; σ = E·ε in the elastic range',
    'Factor of safety = strength / working stress',
    'Thermal growth: ΔL = α·L·ΔT',
    'Stress concentration: ' + s('σ', 'max') + ' = ' + s('K', 't') + '·' + s('σ', 'nominal') + ', with ' + s('K', 't') + ' ≈ 3 at a round hole',
    'Fatigue: steel has an endurance limit near half of UTS, aluminum has none',
    'Toughness = area under the stress-strain curve'
  ],
  thermal: [
    'ΔT = Q × R, like Ohm’s law for heat',
    'Conduction: R = L / (k·A) &nbsp; Convection: R = 1 / (h·A)',
    'Radiation: q = ε·σ·A·(T⁴ − ' + s('T', '∞') + '⁴)',
    'Lumped cooling: T(t) = ' + s('T', '∞') + ' + (' + s('T', '0') + ' − ' + s('T', '∞') + ')·e<sup>−t/τ</sup>, τ = m·c / (h·A)',
    'Continuity: Q = v·A &nbsp; Bernoulli: p + ½·ρ·v² + ρ·g·h = constant',
    'Reynolds number: Re = ρ·v·D / μ, laminar in a pipe below about 2300'
  ],
  tolerances: [
    'Worst case: ' + s('T', 'gap') + ' = Σ |' + s('t', 'i') + '|',
    'RSS: ' + s('T', 'gap') + ' = √(Σ ' + s('t', 'i') + '²)',
    'A round position zone holds 57% more area than the square ± zone inside it',
    'Bonus tolerance = how far the feature size departs from MMC',
    'Datums 3-2-1: primary stops 3 degrees of freedom, secondary 2, tertiary 1'
  ],
  manufacturing: [
    'Cost per part = tooling cost / volume + material + cycle time × machine rate',
    'Injection molding: draft 1° to 2° per side, ribs 50 to 60% of the wall, even wall thickness',
    'Sheet metal: inside bend radius of at least one thickness',
    'Machining: few setups, standard tool radii in corners, no deep narrow pockets',
    'Volume picks the process: print or machine a few, mold, cast or stamp many'
  ],
  quality: [
    'Cp = (USL − LSL) / (6σ)',
    'Cpk = min(USL − μ, μ − LSL) / (3σ), with 1.33 as a common minimum',
    'Rolled throughput yield = ' + s('Y', '1') + ' × ' + s('Y', '2') + ' × … × ' + s('Y', 'n'),
    'Control limits = process mean ± 3σ. They are not the spec limits',
    'FMEA: RPN = severity × occurrence × detection',
    'Gauge R&amp;R under 10% of the tolerance is good, over 30% is not usable'
  ],
  equipment: [
    'Takt time = available time / customer demand',
    'OEE = Availability × Performance × Quality',
    'Availability = MTBF / (MTBF + MTTR)',
    'Line output is set by the slowest station',
    'Pneumatic cylinder: F = P × A',
    'Ball screw: F = 2π·η·T / lead'
  ],
  controls: [
    'PID: u = ' + s('K', 'p') + '·e + ' + s('K', 'i') + '·∫e dt + ' + s('K', 'd') + '·de/dt',
    'Second order: G(s) = ' + s('ω', 'n') + '² / (s² + 2ζ' + s('ω', 'n') + 's + ' + s('ω', 'n') + '²)',
    'Overshoot = e<sup>−πζ/√(1−ζ²)</sup> &nbsp; Settling time ≈ 4 / (ζ' + s('ω', 'n') + ')',
    'Stable when every closed loop pole sits in the left half plane',
    'Phase margin of 45° to 60° is a common target',
    'Sample at least 10 times faster than the closed loop bandwidth'
  ],
  circuits: [
    'Ohm’s law: V = I·R &nbsp; Power: P = V·I = I²·R',
    'Divider: ' + s('V', 'out') + ' = ' + s('V', 'in') + '·' + s('R', '2') + ' / (' + s('R', '1') + ' + ' + s('R', '2') + ')',
    'RC: τ = R·C, cutoff ' + s('f', 'c') + ' = 1 / (2π·R·C)',
    'Capacitor: I = C·dV/dt &nbsp; Inductor: V = L·dI/dt',
    'Op amp gain: inverting −' + s('R', 'f') + ' / ' + s('R', 'in') + ', non-inverting 1 + ' + s('R', 'f') + ' / ' + s('R', 'g'),
    'Buck: ' + s('V', 'out') + ' = duty × ' + s('V', 'in') + ' &nbsp; LDO loss = (' + s('V', 'in') + ' − ' + s('V', 'out') + ') × I',
    'Timing: clock period ≥ ' + s('t', 'clk to q') + ' + ' + s('t', 'logic') + ' + ' + s('t', 'setup')
  ],
  robotics: [
    'Two link arm: x = ' + s('L', '1') + '·cos ' + s('θ', '1') + ' + ' + s('L', '2') + '·cos(' + s('θ', '1') + ' + ' + s('θ', '2') + ')',
    'Inverse: cos ' + s('θ', '2') + ' = (x² + y² − ' + s('L', '1') + '² − ' + s('L', '2') + '²) / (2·' + s('L', '1') + '·' + s('L', '2') + ')',
    'Static joint torques: τ = Jᵀ·F &nbsp; Holding torque = m·g·r',
    'Gear ratio N: torque × N, speed ÷ N, reflected inertia ÷ N²',
    'DC motor: torque = ' + s('K', 't') + '·I, peak power at half the no-load speed',
    'Belt axis: travel per motor turn = pulley teeth × belt pitch'
  ],
  digital: [
    'Setup: clock period ≥ ' + s('t', 'clk to q') + ' + ' + s('t', 'logic') + ' + ' + s('t', 'setup') + ' &nbsp; Hold: ' + s('t', 'clk to q') + ' + ' + s('t', 'logic, min') + ' ≥ ' + s('t', 'hold'),
    'N flip-flops hold up to 2<sup>N</sup> states. One-hot uses one flip-flop per state',
    'Moore output depends on the state only. Mealy output depends on the state and the input',
    'Crossing clock domains: two flip-flops in series for one bit, a FIFO or handshake for a bus',
    'ADC step = ' + s('V', 'ref') + ' / 2<sup>N</sup> &nbsp; Sample faster than twice the highest signal frequency',
    'I²C pull-up: rise time ≈ 0.85·R·' + s('C', 'bus') + ' &nbsp; Dynamic power: P = α·C·V²·f',
    'Debounce a button for 5 to 20 ms in hardware (RC and Schmitt trigger) or in firmware'
  ],
  design: [
    'Factor of safety = strength / working stress',
    'Bolt torque: T ≈ K·d·F with K ≈ 0.2, preload near 75% of proof load',
    'Exact constraint: stop each of the 6 degrees of freedom once',
    'Bending stiffness follows E·I, so thickness counts cubed',
    'Start from requirements: loads, environment, life, cost and volume'
  ]
};
