import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";

// ─── MATH 30-1 (полный Alberta curriculum, 10 юнитов) ────────────────────────
const MATH_UNITS = [
  // ── UNIT 1: Transformations & Radical Functions (Sections 1.1 – 2.3) ──
  { group: "Unit 1: Transformations & Radical Functions", items: [
    { id: "m1_1", label: "1.1 Horizontal & Vertical Translations (Part I)", desc: "y=f(x−h)+k — mapping, domain/range shift, parameters h and k" },
    { id: "m1_2", label: "1.1 Horizontal & Vertical Translations (Part II)", desc: "Writing transformed equations, finding h and k from descriptions" },
    { id: "m1_3", label: "1.2 Reflections (Part I)", desc: "Vertical reflection −f(x) across x-axis; horizontal reflection f(−x) across y-axis" },
    { id: "m1_4", label: "1.2 Stretches (Part II)", desc: "Vertical stretch a·f(x); horizontal stretch f(bx); invariant points; mappings" },
    { id: "m1_5", label: "1.3 Combining Transformations", desc: "g(x)=a·f[b(x−h)]+k — applying a,b first then h,k; full mapping" },
    { id: "m1_6", label: "1.4 The Inverse of a Relation", desc: "Graph inverse (reflect over y=x), write x=f(y), restrict domain for f⁻¹(x)" },
    { id: "m1_7", label: "2.1 Radical Functions & Transformations", desc: "g(x)=a√[b(x−h)]+k — domain, range, transformations of f(x)=√x" },
    { id: "m1_8", label: "2.2 The Square Root of a Function", desc: "Graphing y=√f(x) from y=f(x) — invariant points, domain restrictions" },
    { id: "m1_9", label: "2.3 Solving Radical Equations", desc: "Algebraic & graphical methods — isolating radical, checking extraneous roots" },
  ]},
  // ── UNIT 2: Polynomials (Sections 3.1 – 3.4) ──
  { group: "Unit 2: Polynomials", items: [
    { id: "m2_1", label: "3.1 Characteristics of Polynomial Functions", desc: "Degree, leading coefficient, constant term, end behaviour, # of zeros" },
    { id: "m2_2", label: "3.2 Division & the Remainder Theorem", desc: "Synthetic division, Remainder Theorem: P(a) = remainder when ÷(x−a)" },
    { id: "m2_3", label: "3.3 The Factor Theorem (Part I)", desc: "Factor Theorem: (x−a) is factor iff P(a)=0; integral zero theorem; factoring" },
    { id: "m2_4", label: "3.3 The Factor Theorem (Part II)", desc: "Factoring degree 4 & 5 polynomials; real-world box volume application" },
    { id: "m2_5", label: "3.4 Equations & Graphs (Part I) — Multiplicity", desc: "Zeros, multiplicity 1/even/odd; sketching without technology" },
    { id: "m2_6", label: "3.4 Equations & Graphs (Part II) — Finding Equations", desc: "Writing polynomial equation from graph; sign analysis (positive/negative intervals)" },
  ]},
  // ── UNIT 3: Trigonometry Part A (Sections 4.1 – 5.2) ──
  { group: "Unit 3: Trigonometry Part A", items: [
    { id: "m3_1", label: "4.1 Angle Measure (Part I) — Radians & Coterminal", desc: "Standard position, radians↔degrees, coterminal angles, general form" },
    { id: "m3_2", label: "4.1 Angle Measure (Part II) — Arc Length", desc: "a = rθ — arc length problems with radius and central angle" },
    { id: "m3_3", label: "4.2 The Unit Circle", desc: "x²+y²=1, coordinates at 0°/30°/45°/60°/90° and all quadrants" },
    { id: "m3_4", label: "4.3 Trigonometric Ratios (Part I) — Finding Ratios", desc: "All 6 trig ratios (sin/cos/tan/sec/csc/cot) from point P(x,y) on terminal arm" },
    { id: "m3_5", label: "4.3 Trig Ratios (Part II) & 4.4 Trig Equations (Part I)", desc: "Finding angles from ratios; solving basic trig equations; general solution" },
    { id: "m3_6", label: "4.4 Trig Equations (Part II) — More Complex", desc: "Quadratic trig equations; factoring; sec²x, 2sin²x+sinx−1=0 type" },
    { id: "m3_7", label: "5.1 & 5.2 Graphing Sine & Cosine Functions", desc: "y=sinx, y=cosx — amplitude, period; y=a·sin(bx), y=a·cos(bx)" },
    { id: "m3_8", label: "5.2 Transformations of Sine & Cosine", desc: "y=a·sin[b(x−c)]+d — phase shift, vertical displacement, all 4 parameters" },
  ]},
  // ── UNIT 4: Trigonometry Part B (Sections 5.3 – 6.4) ──
  { group: "Unit 4: Trigonometry Part B", items: [
    { id: "m4_1", label: "5.3 The Tangent Function", desc: "Graph of y=tanx — period π, asymptotes, domain, range, transformations" },
    { id: "m4_2", label: "5.4 Graphical Solutions to Trig Equations", desc: "Solving trig equations by graphing — intersections, domain restrictions" },
    { id: "m4_3", label: "5.4 Sinusoidal Applications", desc: "Modelling real-world periodic data (tides, temperature) with sine/cosine" },
    { id: "m4_4", label: "6.1 Reciprocal, Quotient & Pythagorean Identities", desc: "sinθ/cosθ=tanθ, sin²θ+cos²θ=1, 1+tan²θ=sec²θ — NPVs, simplifying" },
    { id: "m4_5", label: "6.2 Sum, Difference & Double Angle Identities", desc: "sin(A±B), cos(A±B), sin2A, cos2A, tan2A — exact values & simplification" },
    { id: "m4_6", label: "6.3 Trigonometric Proofs", desc: "Proving identities algebraically — working one side only, strategy" },
    { id: "m4_7", label: "6.4 Identities & Equations", desc: "Using identities to solve equations; substitution to reduce complexity" },
  ]},
  // ── UNIT 5: Exponential & Logarithmic Functions (Sections 7.1 – 8.4) ──
  { group: "Unit 5: Exponential & Logarithmic Functions", items: [
    { id: "m5_1", label: "7.1 Exponential Functions", desc: "y=cˣ — domain, range, asymptote, growth vs decay, graphing" },
    { id: "m5_2", label: "7.2 Transformations of Exponential Functions", desc: "y=a·cˣ⁻ʰ+k — all transformations applied to exponential base" },
    { id: "m5_3", label: "7.3 Solving Exponential Equations", desc: "Common bases, change of base with logs, applications (half-life, finance)" },
    { id: "m5_4", label: "8.1 Understanding Logarithms", desc: "log_b(x)=y ↔ bʸ=x; evaluating logs; common log; natural log ln" },
    { id: "m5_5", label: "8.2 Transformations of Logarithmic Functions", desc: "y=a·log_b(x−h)+k — domain, range, asymptotes, graphing" },
    { id: "m5_6", label: "8.3 Laws of Logarithms", desc: "Product, quotient, power rules — expanding & condensing log expressions" },
    { id: "m5_7", label: "8.4 Logarithmic & Exponential Equations (Part I)", desc: "Solving log equations — combining logs, checking extraneous solutions" },
    { id: "m5_8", label: "8.4 Logarithmic & Exponential Equations (Part II)", desc: "Applications: compound interest, pH, Richter scale, doubling/half-life time" },
  ]},
  // ── UNIT 6: Rational Functions & Function Operations (Sections 9.1 – 10.3) ──
  { group: "Unit 6: Rational Functions & Function Operations", items: [
    { id: "m6_1", label: "9.1 Rational Functions & Transformations", desc: "y=a/(x−h)+k and y=a/(x−h)²+k — asymptotes, domain, range, graphing" },
    { id: "m6_2", label: "9.2 Analyzing Rational Functions", desc: "NPVs, vertical asymptotes vs holes (points of discontinuity), horizontal asymptotes" },
    { id: "m6_3", label: "10.1 Sums & Differences of Functions", desc: "(f+g)(x), (f−g)(x) — equation, graph, domain rule (common domain)" },
    { id: "m6_4", label: "10.2 Products & Quotients of Functions", desc: "(f·g)(x), (f/g)(x) — domain rule; exclude where g(x)=0" },
    { id: "m6_5", label: "10.3 Composite Functions", desc: "(f∘g)(x)=f(g(x)) vs (g∘f)(x) — order matters; domain of composite" },
  ]},
  // ── UNIT 7: Permutations, Combinations & Binomial Theorem (Sections 11.1 – 11.3) ──
  { group: "Unit 7: Permutations, Combinations & Binomial Theorem", items: [
    { id: "m7_1", label: "11.1 Permutations (Part I) — Fundamental Counting Principle", desc: "FCP: a×b×c... total arrangements; factorial notation n!" },
    { id: "m7_2", label: "11.1 Permutations (Part II) — nPr", desc: "nPr = n!/(n−r)! — ordered arrangements; problems with restrictions" },
    { id: "m7_3", label: "11.1 Permutations (Part III) — Repetitions & Restrictions", desc: "Arrangements with identical objects n!/a!b!; restricted positions" },
    { id: "m7_4", label: "11.2 Combinations", desc: "nCr = n!/r!(n−r)! — unordered selection; when order does NOT matter" },
    { id: "m7_5", label: "11.3 The Binomial Theorem", desc: "Pascal's triangle; (a+b)ⁿ expansion; general term tₖ₊₁ = nCk·aⁿ⁻ᵏ·bᵏ" },
  ]},
];

// ─── CHEMISTRY 20 (официальный Alberta curriculum: 4 юнита) ──────────────────
const CHEM_UNITS = [
  { group: "Unit A: Chemical Bonding", items: [
    { id: "ca1", label: "A1 Atomic Structure Review", desc: "Protons, neutrons, electrons, electron configuration, orbital notation" },
    { id: "ca2", label: "A2 Periodic Trends", desc: "Atomic radius, ionization energy, electronegativity, electron affinity" },
    { id: "ca3", label: "A3 Types of Chemical Bonds", desc: "Ionic, covalent (polar/nonpolar), metallic — conditions for each" },
    { id: "ca4", label: "A4 Lewis Structures", desc: "Drawing Lewis dot structures, lone pairs, formal charge" },
    { id: "ca5", label: "A5 VSEPR Theory & Molecular Geometry", desc: "Shapes: linear, bent, trigonal planar, tetrahedral, etc." },
    { id: "ca6", label: "A6 Molecular Polarity", desc: "Polar vs nonpolar molecules, dipole moments, bond polarity vs molecular polarity" },
    { id: "ca7", label: "A7 Intermolecular Forces", desc: "London dispersion, dipole-dipole, hydrogen bonding — effect on properties" },
    { id: "ca8", label: "A8 Properties of Ionic & Molecular Compounds", desc: "Melting point, conductivity, solubility linked to bonding type" },
  ]},
  { group: "Unit B: Gases", items: [
    { id: "cb1", label: "B1 Properties of Gases & KMT", desc: "Kinetic molecular theory, pressure, temperature, volume relationships" },
    { id: "cb2", label: "B2 Boyle's Law", desc: "P₁V₁ = P₂V₂ at constant T — solving problems" },
    { id: "cb3", label: "B3 Charles's Law", desc: "V₁/T₁ = V₂/T₂ at constant P — absolute temperature" },
    { id: "cb4", label: "B4 Gay-Lussac's Law", desc: "P₁/T₁ = P₂/T₂ at constant V" },
    { id: "cb5", label: "B5 Combined Gas Law", desc: "P₁V₁/T₁ = P₂V₂/T₂ — multi-variable problems" },
    { id: "cb6", label: "B6 Ideal Gas Law", desc: "PV = nRT — finding moles, molar mass, density" },
    { id: "cb7", label: "B7 Molar Volume at STP", desc: "22.4 L/mol at STP, standard conditions" },
    { id: "cb8", label: "B8 Dalton's Law & Gas Mixtures", desc: "Partial pressures, collected over water" },
    { id: "cb9", label: "B9 Real vs Ideal Gases", desc: "Deviations from ideal — conditions, Van der Waals concept" },
  ]},
  { group: "Unit C: Matter as Solutions, Acids & Bases", items: [
    { id: "cc1", label: "C1 Solutions & Concentration", desc: "Solute, solvent, molarity (mol/L), preparing solutions" },
    { id: "cc2", label: "C2 Solubility & Factors", desc: "Temperature, pressure, like dissolves like, saturation" },
    { id: "cc3", label: "C3 Electrolytes & Conductivity", desc: "Strong/weak electrolytes, ions in solution, conductivity" },
    { id: "cc4", label: "C4 Acid-Base Definitions", desc: "Arrhenius, Brønsted-Lowry — conjugate acid-base pairs" },
    { id: "cc5", label: "C5 Properties of Acids & Bases", desc: "Physical & chemical properties, indicators, neutralization" },
    { id: "cc6", label: "C6 Strong vs Weak Acids & Bases", desc: "Degree of ionization, Ka/Kb concept (qualitative)" },
    { id: "cc7", label: "C7 pH Scale & Calculations", desc: "pH = −log[H⁺], pOH, Kw = 1×10⁻¹⁴, acid/base/neutral" },
    { id: "cc8", label: "C8 Neutralization & Titration", desc: "Net ionic equations, titration procedure, equivalence point" },
  ]},
  { group: "Unit D: Quantitative Relationships in Chemical Changes", items: [
    { id: "cd1", label: "D1 The Mole & Avogadro's Number", desc: "6.022×10²³, molar mass from periodic table, mol↔particles" },
    { id: "cd2", label: "D2 Mole-Mass-Volume Conversions", desc: "mol↔grams↔litres at STP — multi-step conversions" },
    { id: "cd3", label: "D3 Chemical Formulas & Percent Composition", desc: "Empirical vs molecular formula, % composition by mass" },
    { id: "cd4", label: "D4 Balancing Chemical Equations", desc: "Conservation of mass, balancing by inspection, types of reactions" },
    { id: "cd5", label: "D5 Mole Ratios & Stoichiometry", desc: "Using balanced equations for mole-to-mole calculations" },
    { id: "cd6", label: "D6 Mass-to-Mass Stoichiometry", desc: "Grams → mol → mol → grams — full conversion chain" },
    { id: "cd7", label: "D7 Limiting Reagents", desc: "Identifying limiting reagent, calculating theoretical yield" },
    { id: "cd8", label: "D8 Percent Yield", desc: "% yield = (actual/theoretical)×100, sources of error" },
    { id: "cd9", label: "D9 Solution Stoichiometry", desc: "Using molarity in stoichiometry — C×V = moles" },
  ]},
];

// ─── PHYSICS 20 (официальный Alberta curriculum: 4 юнита A-D) ────────────────
const PHYS_UNITS = [
  { group: "Unit A: Kinematics", items: [
    { id: "pa1", label: "A1 Scalars & Vectors", desc: "Distance vs displacement, speed vs velocity, vector notation" },
    { id: "pa2", label: "A2 Uniform Motion", desc: "d = v·t, position-time graphs, constant velocity" },
    { id: "pa3", label: "A3 Uniformly Accelerated Motion", desc: "v = v₀+at, d = v₀t+½at², v² = v₀²+2ad — 5 kinematic equations" },
    { id: "pa4", label: "A4 Velocity-Time Graphs", desc: "Area under curve = displacement, slope = acceleration" },
    { id: "pa5", label: "A5 Free Fall & Gravity", desc: "g = 9.81 m/s² downward, vertical motion equations" },
    { id: "pa6", label: "A6 Projectile Motion", desc: "Horizontal/vertical independence, range, max height, time of flight" },
    { id: "pa7", label: "A7 Vector Addition & Components", desc: "Resolving 2D vectors, Pythagorean theorem, trig components" },
  ]},
  { group: "Unit B: Dynamics", items: [
    { id: "pb1", label: "B1 Newton's First Law (Inertia)", desc: "Objects at rest/motion stay that way unless net force ≠ 0" },
    { id: "pb2", label: "B2 Newton's Second Law", desc: "F_net = ma — solving for force, mass, acceleration" },
    { id: "pb3", label: "B3 Newton's Third Law", desc: "Action-reaction pairs — equal magnitude, opposite direction" },
    { id: "pb4", label: "B4 Free Body Diagrams", desc: "Drawing FBDs — identifying all forces on an object" },
    { id: "pb5", label: "B5 Friction Forces", desc: "Static vs kinetic friction, f = μN, coefficients" },
    { id: "pb6", label: "B6 Forces on Inclined Planes", desc: "Resolving gravity parallel/perpendicular to slope" },
    { id: "pb7", label: "B7 Equilibrium", desc: "ΣF = 0 in all directions — static equilibrium problems" },
    { id: "pb8", label: "B8 Universal Gravitation", desc: "F = Gm₁m₂/r² — gravitational force between masses" },
    { id: "pb9", label: "B9 Gravitational Fields", desc: "g = GM/r², field strength concept, weight vs mass" },
  ]},
  { group: "Unit C: Circular Motion, Work & Energy", items: [
    { id: "pc1", label: "C1 Uniform Circular Motion", desc: "Period, frequency, speed in circular orbit: v = 2πr/T" },
    { id: "pc2", label: "C2 Centripetal Acceleration", desc: "a_c = v²/r — direction always toward center" },
    { id: "pc3", label: "C3 Centripetal Force", desc: "F_c = mv²/r — identifying what provides the centripetal force" },
    { id: "pc4", label: "C4 Satellites & Orbital Motion", desc: "Orbital speed, period, Kepler's third law: T² ∝ r³" },
    { id: "pc5", label: "C5 Work", desc: "W = F·d·cosθ — work done by a force, units (Joules)" },
    { id: "pc6", label: "C6 Power", desc: "P = W/t = F·v — watts, efficiency calculations" },
    { id: "pc7", label: "C7 Kinetic Energy", desc: "E_k = ½mv² — work-energy theorem: W_net = ΔEk" },
    { id: "pc8", label: "C8 Gravitational Potential Energy", desc: "E_p = mgh — reference height, sign conventions" },
    { id: "pc9", label: "C9 Conservation of Energy", desc: "E_total = E_k + E_p = constant (isolated system)" },
    { id: "pc10", label: "C10 Energy Transformations & Efficiency", desc: "% efficiency = (useful output/total input)×100" },
  ]},
  { group: "Unit D: Oscillatory Motion & Mechanical Waves", items: [
    { id: "pd1", label: "D1 Simple Harmonic Motion (SHM)", desc: "Restoring force, amplitude, period, frequency — springs & pendulums" },
    { id: "pd2", label: "D2 Period of a Pendulum & Spring", desc: "T = 2π√(L/g), T = 2π√(m/k) — factors affecting period" },
    { id: "pd3", label: "D3 Wave Properties", desc: "Amplitude, wavelength, frequency, period, wave speed: v = fλ" },
    { id: "pd4", label: "D4 Transverse & Longitudinal Waves", desc: "Particle motion vs wave direction — examples, sound vs light" },
    { id: "pd5", label: "D5 Superposition & Interference", desc: "Constructive & destructive interference, principle of superposition" },
    { id: "pd6", label: "D6 Standing Waves", desc: "Nodes & antinodes, harmonics, resonance conditions" },
    { id: "pd7", label: "D7 Sound & the Doppler Effect", desc: "Speed of sound, Doppler shift formula — moving source/observer" },
    { id: "pd8", label: "D8 Reflection, Refraction & Diffraction", desc: "Wave behaviour at boundaries and around obstacles" },
  ]},
];

// ─── ENGLISH (Murphy — 144 юнита) ────────────────────────────────────────────
const ENG_UNITS = [
  { group: "📅 Present and Past", items: [
    { id: "e1_1", label: "Unit 1: Present continuous (I am doing)" },
    { id: "e1_2", label: "Unit 2: Present simple (I do)" },
    { id: "e1_3", label: "Unit 3: Present continuous vs simple 1" },
    { id: "e1_4", label: "Unit 4: Present continuous vs simple 2" },
    { id: "e1_5", label: "Unit 5: Past simple (I did)" },
    { id: "e1_6", label: "Unit 6: Past continuous (I was doing)" },
  ]},
  { group: "⏳ Present Perfect and Past", items: [
    { id: "e2_1", label: "Unit 7: Present perfect 1" },
    { id: "e2_2", label: "Unit 8: Present perfect 2" },
    { id: "e2_3", label: "Unit 9: Present perfect continuous" },
    { id: "e2_4", label: "Unit 10: Perfect continuous vs simple" },
    { id: "e2_5", label: "Unit 11: How long have you (been)...?" },
    { id: "e2_6", label: "Unit 12: For and since / When...? How long...?" },
    { id: "e2_7", label: "Unit 13: Present perfect and past 1" },
    { id: "e2_8", label: "Unit 14: Present perfect and past 2" },
    { id: "e2_9", label: "Unit 15: Past perfect (I had done)" },
    { id: "e2_10", label: "Unit 16: Past perfect continuous" },
    { id: "e2_11", label: "Unit 17: Have got and have" },
    { id: "e2_12", label: "Unit 18: Used to (do)" },
  ]},
  { group: "🔮 Future", items: [
    { id: "e3_1", label: "Unit 19: Present tenses for future" },
    { id: "e3_2", label: "Unit 20: I'm going to (do)" },
    { id: "e3_3", label: "Unit 21: Will and shall 1" },
    { id: "e3_4", label: "Unit 22: Will and shall 2" },
    { id: "e3_5", label: "Unit 23: I'm doing / going to / will" },
    { id: "e3_6", label: "Unit 24: Future continuous and perfect" },
    { id: "e3_7", label: "Unit 25: When I do / When I've done" },
  ]},
  { group: "🔑 Modals", items: [
    { id: "e4_1", label: "Unit 26: Can, could and (be) able to" },
    { id: "e4_2", label: "Unit 27: Could (do) and could have (done)" },
    { id: "e4_3", label: "Unit 28: Must and can't" },
    { id: "e4_4", label: "Unit 29: May and might 1" },
    { id: "e4_5", label: "Unit 30: May and might 2" },
    { id: "e4_6", label: "Unit 31: Have to and must" },
    { id: "e4_7", label: "Unit 32: Must, mustn't, needn't" },
    { id: "e4_8", label: "Unit 33: Should 1" },
    { id: "e4_9", label: "Unit 34: Should 2" },
    { id: "e4_10", label: "Unit 35: I'd better / It's time..." },
    { id: "e4_11", label: "Unit 36: Would" },
    { id: "e4_12", label: "Unit 37: Can/Could/Would you...? (Requests)" },
  ]},
  { group: "↩️ If and Wish", items: [
    { id: "e5_1", label: "Unit 38: If I do... / If I did..." },
    { id: "e5_2", label: "Unit 39: If I knew... / I wish I knew..." },
    { id: "e5_3", label: "Unit 40: If I had known... / I wish I had known..." },
    { id: "e5_4", label: "Unit 41: Wish" },
  ]},
  { group: "🔄 Passive", items: [
    { id: "e6_1", label: "Unit 42: Passive 1 (is done / was done)" },
    { id: "e6_2", label: "Unit 43: Passive 2 (be/been/being done)" },
    { id: "e6_3", label: "Unit 44: Passive 3" },
    { id: "e6_4", label: "Unit 45: It is said that... / He is said to..." },
    { id: "e6_5", label: "Unit 46: Have something done" },
  ]},
  { group: "🗣️ Reported Speech", items: [
    { id: "e7_1", label: "Unit 47: Reported speech 1" },
    { id: "e7_2", label: "Unit 48: Reported speech 2" },
  ]},
  { group: "❓ Questions and Auxiliary Verbs", items: [
    { id: "e8_1", label: "Unit 49: Questions 1" },
    { id: "e8_2", label: "Unit 50: Questions 2 (indirect)" },
    { id: "e8_3", label: "Unit 51: Auxiliary verbs / I think so" },
    { id: "e8_4", label: "Unit 52: Question tags" },
  ]},
  { group: "🎯 -ing and To...", items: [
    { id: "e9_1", label: "Unit 53: Verb + -ing (enjoy doing)" },
    { id: "e9_2", label: "Unit 54: Verb + to... (decide to do)" },
    { id: "e9_3", label: "Unit 55: Verb + object + to..." },
    { id: "e9_4", label: "Unit 56: Verb + -ing or to... 1" },
    { id: "e9_5", label: "Unit 57: Verb + -ing or to... 2" },
    { id: "e9_6", label: "Unit 58: Verb + -ing or to... 3" },
    { id: "e9_7", label: "Unit 59: Prefer and would rather" },
    { id: "e9_8", label: "Unit 60: Preposition + -ing" },
    { id: "e9_9", label: "Unit 61: Be/get used to..." },
    { id: "e9_10", label: "Unit 62: Verb + preposition + -ing" },
    { id: "e9_11", label: "Unit 63: Expressions + -ing" },
    { id: "e9_12", label: "Unit 64: To... / for... / so that... (Purpose)" },
    { id: "e9_13", label: "Unit 65: Adjective + to..." },
    { id: "e9_14", label: "Unit 66: Afraid to do vs afraid of doing" },
    { id: "e9_15", label: "Unit 67: See somebody doing/do" },
    { id: "e9_16", label: "Unit 68: -ing clauses" },
  ]},
  { group: "📦 Articles and Nouns", items: [
    { id: "e10_1", label: "Unit 69: Countable and uncountable 1" },
    { id: "e10_2", label: "Unit 70: Countable and uncountable 2" },
    { id: "e10_3", label: "Unit 71: A/an and some" },
    { id: "e10_4", label: "Unit 72: A/an and the" },
    { id: "e10_5", label: "Unit 73: The 1" },
    { id: "e10_6", label: "Unit 74: The 2 (school / the school)" },
    { id: "e10_7", label: "Unit 75: The 3 (children / the children)" },
    { id: "e10_8", label: "Unit 76: The 4 (giraffe / telephone)" },
    { id: "e10_9", label: "Unit 77: Names without the 1" },
    { id: "e10_10", label: "Unit 78: Names without the 2" },
    { id: "e10_11", label: "Unit 79: Singular and plural" },
    { id: "e10_12", label: "Unit 80: Noun + noun" },
    { id: "e10_13", label: "Unit 81: Noun's / Noun + of..." },
  ]},
  { group: "👥 Pronouns and Determiners", items: [
    { id: "e11_1", label: "Unit 82: Myself/yourself/themselves" },
    { id: "e11_2", label: "Unit 83: A friend of mine / My own" },
    { id: "e11_3", label: "Unit 84: There... and it..." },
    { id: "e11_4", label: "Unit 85: Some and any" },
    { id: "e11_5", label: "Unit 86: No/none/any / Nothing/nobody" },
    { id: "e11_6", label: "Unit 87: Much, many, little, few, a lot" },
    { id: "e11_7", label: "Unit 88: All / most / no / none of" },
    { id: "e11_8", label: "Unit 89: Both / neither / either" },
    { id: "e11_9", label: "Unit 90: All, every and each" },
    { id: "e11_10", label: "Unit 91: Everyone/everybody/everything" },
  ]},
  { group: "🗺️ Relative Clauses", items: [
    { id: "e12_1", label: "Unit 92: who/that/which" },
    { id: "e12_2", label: "Unit 93: Clauses with or without who/that/which" },
    { id: "e12_3", label: "Unit 94: whose/whom/where" },
    { id: "e12_4", label: "Unit 95: Extra information clauses 1" },
    { id: "e12_5", label: "Unit 96: Extra information clauses 2" },
    { id: "e12_6", label: "Unit 97: -ing and -ed clauses" },
  ]},
  { group: "🎨 Adjectives and Adverbs", items: [
    { id: "e13_1", label: "Unit 98: Adjectives ending in -ing/-ed" },
    { id: "e13_2", label: "Unit 99: Order of adjectives" },
    { id: "e13_3", label: "Unit 100: Adjectives and adverbs 1" },
    { id: "e13_4", label: "Unit 101: Adjectives and adverbs 2" },
    { id: "e13_5", label: "Unit 102: So and such" },
    { id: "e13_6", label: "Unit 103: Enough and too" },
    { id: "e13_7", label: "Unit 104: Comparison 1" },
    { id: "e13_8", label: "Unit 105: Comparison 2 (as...as)" },
    { id: "e13_9", label: "Unit 106: Comparison 3 (superlatives)" },
    { id: "e13_10", label: "Unit 107: Superlatives" },
    { id: "e13_11", label: "Unit 108: Word order 1" },
    { id: "e13_12", label: "Unit 109: Word order 2 (adverbs)" },
    { id: "e13_13", label: "Unit 110: Still, yet, already" },
    { id: "e13_14", label: "Unit 111: Even" },
  ]},
  { group: "🧱 Conjunctions and Prepositions", items: [
    { id: "e14_1", label: "Unit 112: Although / despite / in spite of" },
    { id: "e14_2", label: "Unit 113: In case" },
    { id: "e14_3", label: "Unit 114: Unless / As long as / Provided" },
    { id: "e14_4", label: "Unit 115: As (time & reason)" },
    { id: "e14_5", label: "Unit 116: Like and as" },
    { id: "e14_6", label: "Unit 117: Like / As if" },
    { id: "e14_7", label: "Unit 118: During, for and while" },
    { id: "e14_8", label: "Unit 119: By and until" },
  ]},
  { group: "📍 Prepositions", items: [
    { id: "e15_1", label: "Unit 120: At/on/in (time)" },
    { id: "e15_2", label: "Unit 121: On time / in time / at the end" },
    { id: "e15_3", label: "Unit 122: In/at/on (position) 1" },
    { id: "e15_4", label: "Unit 123: In/at/on (position) 2" },
    { id: "e15_5", label: "Unit 124: In/at/on (position) 3" },
    { id: "e15_6", label: "Unit 125: To/at/in/into" },
    { id: "e15_7", label: "Unit 126: On/in/at (other uses)" },
    { id: "e15_8", label: "Unit 127: By" },
    { id: "e15_9", label: "Unit 128: Noun + preposition" },
    { id: "e15_10", label: "Unit 129: Adjective + preposition 1" },
    { id: "e15_11", label: "Unit 130: Adjective + preposition 2" },
    { id: "e15_12", label: "Unit 131: Verb + preposition 1" },
    { id: "e15_13", label: "Unit 132: Verb + preposition 2" },
    { id: "e15_14", label: "Unit 133: Verb + preposition 3" },
    { id: "e15_15", label: "Unit 134: Verb + preposition 4" },
    { id: "e15_16", label: "Unit 135: Verb + preposition 5" },
    { id: "e15_17", label: "Unit 136: Phrasal verbs 1: Introduction" },
  ]},
  { group: "🏃 Phrasal Verbs", items: [
    { id: "e16_1", label: "Unit 137: Phrasal verbs 2: in/out" },
    { id: "e16_2", label: "Unit 138: Phrasal verbs 3: out" },
    { id: "e16_3", label: "Unit 139: Phrasal verbs 4: on/off (1)" },
    { id: "e16_4", label: "Unit 140: Phrasal verbs 5: on/off (2)" },
    { id: "e16_5", label: "Unit 141: Phrasal verbs 6: up/down" },
    { id: "e16_6", label: "Unit 142: Phrasal verbs 7: up (1)" },
    { id: "e16_7", label: "Unit 143: Phrasal verbs 8: up (2)" },
    { id: "e16_8", label: "Unit 144: Phrasal verbs 9: away/back" },
  ]},
];

const ALL_ENG  = ENG_UNITS.flatMap(g => g.items);
const ALL_MATH = MATH_UNITS.flatMap(g => g.items);
const ALL_CHEM = CHEM_UNITS.flatMap(g => g.items);
const ALL_PHYS = PHYS_UNITS.flatMap(g => g.items);

const COLORS = { math:"#3b82f6", chem:"#10b981", phys:"#f97316", eng:"#a78bfa" };
const DET_SKILLS = ["overall","literacy","conversation","production","comprehension"];
const DET_LABELS = { overall:"Overall", literacy:"Literacy", conversation:"Conversation", production:"Production", comprehension:"Comprehension" };
const DET_COLORS = { overall:"#a78bfa", literacy:"#f472b6", conversation:"#38bdf8", production:"#fb923c", comprehension:"#34d399" };

async function load(key) {
  try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : null; } catch { return null; }
}
async function save(key, val) {
  try { await window.storage.set(key, JSON.stringify(val)); } catch {}
}
function fmtTime(m) {
  if (!m||m<1) return "0 min";
  if (m<60) return `${m} min`;
  const h=Math.floor(m/60),mn=m%60;
  return mn===0?`${h}h`:`${h}h ${mn}m`;
}
function fmtDate(iso) {
  if(!iso) return "";
  const d=new Date(iso+"T00:00:00");
  return d.toLocaleDateString("en-CA",{month:"short",day:"numeric"});
}
function daysSince(iso) {
  if(!iso) return null;
  return Math.floor((Date.now()-new Date(iso+"T00:00:00").getTime())/86400000);
}

export default function StudyTracker() {
  const [activeTab, setActiveTab]     = useState(0);
  const [checked, setChecked]         = useState({});
  // timeLogs: { math: [{date:"2025-01-01", mins:30}, ...], chem: [...], ... }
  const [timeLogs, setTimeLogs]       = useState({math:[],chem:[],phys:[],eng_input:[],eng_output:[]});
  const [lastStudied, setLastStudied] = useState({math:null,chem:null,phys:null,eng:null});
  const [errors, setErrors]           = useState([]);
  const [detScores, setDetScores]     = useState([]);
  const [timeInputs, setTimeInputs]   = useState({math:"",chem:"",phys:"",eng_input:"",eng_output:""});
  const [errForm, setErrForm]         = useState({subject:"Math",problem:"",mistake:""});
  const [detForm, setDetForm]         = useState({date:"",overall:"",literacy:"",conversation:"",production:"",comprehension:""});
  const [collapsed, setCollapsed]     = useState({});
  const [loaded, setLoaded]           = useState(false);
  const [detView, setDetView]         = useState("overall");
  const [undoStack, setUndoStack]     = useState([]);
  const [undoFlash, setUndoFlash]     = useState(false);

  // weekly goals in minutes (editable via small inputs)
  const [weeklyGoals, setWeeklyGoals] = useState({math:300,chem:300,phys:300,eng:300});
  const [editingGoals, setEditingGoals] = useState(false);

  // ── refs for snapshot ──
  const checkedRef     = useRef(checked);
  const timeLogsRef    = useRef(timeLogs);
  const lastStudiedRef = useRef(lastStudied);
  const errorsRef      = useRef(errors);
  const detScoresRef   = useRef(detScores);
  useEffect(()=>{checkedRef.current=checked;},[checked]);
  useEffect(()=>{timeLogsRef.current=timeLogs;},[timeLogs]);
  useEffect(()=>{lastStudiedRef.current=lastStudied;},[lastStudied]);
  useEffect(()=>{errorsRef.current=errors;},[errors]);
  useEffect(()=>{detScoresRef.current=detScores;},[detScores]);

  const snapshot = () => {
    const snap = {
      checked:     JSON.parse(JSON.stringify(checkedRef.current)),
      timeLogs:    JSON.parse(JSON.stringify(timeLogsRef.current)),
      lastStudied: JSON.parse(JSON.stringify(lastStudiedRef.current)),
      errors:      JSON.parse(JSON.stringify(errorsRef.current)),
      detScores:   JSON.parse(JSON.stringify(detScoresRef.current)),
    };
    setUndoStack(prev => [snap, ...prev].slice(0, 5));
  };

  const undo = () => {
    setUndoStack(prev => {
      if (prev.length === 0) return prev;
      const [snap, ...rest] = prev;
      setChecked(snap.checked);
      setTimeLogs(snap.timeLogs);
      setLastStudied(snap.lastStudied);
      setErrors(snap.errors);
      setDetScores(snap.detScores);
      setUndoFlash(true);
      setTimeout(() => setUndoFlash(false), 700);
      return rest;
    });
  };

  // ── helpers: sum minutes from log ──
  const today = () => new Date().toISOString().slice(0,10);
  const sevenDaysAgo = () => {
    const d = new Date(); d.setDate(d.getDate()-6);
    return d.toISOString().slice(0,10);
  };
  const sumLog = (log) => (log||[]).reduce((a,e)=>a+e.mins,0);
  const sumLog7 = (log) => {
    const cutoff = sevenDaysAgo();
    return (log||[]).filter(e=>e.date>=cutoff).reduce((a,e)=>a+e.mins,0);
  };
  // subject-level totals (eng = input + output combined)
  const totalMins  = key => key==="eng" ? sumLog(timeLogs.eng_input)+sumLog(timeLogs.eng_output) : sumLog(timeLogs[key]);
  const total7Mins = key => key==="eng" ? sumLog7(timeLogs.eng_input)+sumLog7(timeLogs.eng_output) : sumLog7(timeLogs[key]);

  useEffect(() => {
    (async () => {
      const c  = await load("tracker_checked");
      const tl = await load("tracker_timelogs");
      const e  = await load("tracker_errors");
      const d  = await load("tracker_det2");
      const ls = await load("tracker_last");
      const wg = await load("tracker_weeklygoals");
      const initCol={};
      [...MATH_UNITS,...CHEM_UNITS,...PHYS_UNITS,...ENG_UNITS].forEach(g=>{initCol[g.group]=true;});
      if(c)  setChecked(c);
      if(tl) setTimeLogs(tl);
      if(e)  setErrors(e);
      if(d)  setDetScores(d);
      if(ls) setLastStudied(ls);
      if(wg) setWeeklyGoals(wg);
      setCollapsed(initCol); setLoaded(true);
    })();
  }, []);

  useEffect(()=>{if(loaded)save("tracker_checked",checked);},[checked,loaded]);
  useEffect(()=>{if(loaded)save("tracker_timelogs",timeLogs);},[timeLogs,loaded]);
  useEffect(()=>{if(loaded)save("tracker_errors",errors);},[errors,loaded]);
  useEffect(()=>{if(loaded)save("tracker_det2",detScores);},[detScores,loaded]);
  useEffect(()=>{if(loaded)save("tracker_last",lastStudied);},[lastStudied,loaded]);
  useEffect(()=>{if(loaded)save("tracker_weeklygoals",weeklyGoals);},[weeklyGoals,loaded]);

  const toggleCheck = id => { snapshot(); setChecked(p=>({...p,[id]:!p[id]})); };

  const addMinutes = key => {
    const v=parseInt(timeInputs[key]); if(!v||v<=0) return;
    snapshot();
    setTimeLogs(p=>({...p,[key]:[...(p[key]||[]),{date:today(),mins:v}]}));
    setTimeInputs(p=>({...p,[key]:""}));
    const s=key==="eng_input"||key==="eng_output"?"eng":key;
    setLastStudied(p=>({...p,[s]:today()}));
  };

  const resetLog = key => {
    snapshot();
    if(key==="eng") {
      setTimeLogs(p=>({...p,eng_input:[],eng_output:[]}));
      setLastStudied(p=>({...p,eng:null}));
    } else {
      setTimeLogs(p=>({...p,[key]:[]}));
      setLastStudied(p=>({...p,[key]:null}));
    }
  };

  const logError = () => {
    if(!errForm.problem.trim()) return;
    snapshot();
    setErrors(p=>[...p,{...errForm,id:Date.now()}]);
    setErrForm(p=>({...p,problem:"",mistake:""}));
  };

  const addDetScore = () => {
    if(!detForm.date) return;
    const entry={date:detForm.date}; let any=false;
    DET_SKILLS.forEach(s=>{const v=parseInt(detForm[s]);if(v>=10&&v<=160){entry[s]=v;any=true;}});
    if(!any) return;
    snapshot();
    setDetScores(p=>[...p,entry].sort((a,b)=>a.date.localeCompare(b.date)));
    setDetForm({date:"",overall:"",literacy:"",conversation:"",production:"",comprehension:""});
  };

  const getProgress = items => {
    const done=items.filter(i=>checked[i.id]).length;
    return items.length===0?0:Math.round((done/items.length)*100);
  };

  const engTotal   = totalMins("eng");
  const engTotal7  = total7Mins("eng");
  const engInput7  = sumLog7(timeLogs.eng_input);
  const engOutput7 = sumLog7(timeLogs.eng_output);
  const mathPct=getProgress(ALL_MATH), chemPct=getProgress(ALL_CHEM),
        physPct=getProgress(ALL_PHYS), engPct=getProgress(ALL_ENG);

  if(!loaded) return <div style={{background:"#0a0f1e",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#a78bfa",fontFamily:"monospace",fontSize:18}}>Loading...</div>;

  const LastBadge = ({subj}) => {
    const ds=daysSince(lastStudied[subj]);
    if(ds===null) return <span style={{fontSize:"0.65rem",color:"#1e293b"}}>never</span>;
    const col=ds===0?"#10b981":ds<=2?"#eab308":"#ef4444";
    return <span style={{fontSize:"0.65rem",color:col,background:col+"20",padding:"1px 6px",borderRadius:4}}>{ds===0?"today":ds===1?"yesterday":`${ds}d ago`}</span>;
  };

  const renderUnits = (unitGroups, color) =>
    unitGroups.map(group => {
      const isCol=collapsed[group.group];
      return (
        <div key={group.group} style={{background:"#0d1526",border:"1px solid #1e293b",borderRadius:10,marginBottom:10,overflow:"hidden"}}>
          <div style={{background:"#060d1a",color:"#64748b",fontSize:"0.72rem",letterSpacing:"0.07em",textTransform:"uppercase",padding:"9px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",cursor:"pointer"}}
            onClick={()=>setCollapsed(p=>({...p,[group.group]:!p[group.group]}))}>
            <span>{group.group}</span>
            <div style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{color}}>{group.items.filter(i=>checked[i.id]).length}/{group.items.length}</span>
              <span style={{color:"#334155"}}>{isCol?"▼":"▲"}</span>
            </div>
          </div>
          {!isCol && group.items.map((item,idx)=>(
            <div key={item.id} onClick={()=>toggleCheck(item.id)}
              style={{display:"flex",alignItems:"flex-start",gap:12,padding:"9px 14px",borderBottom:idx<group.items.length-1?"1px solid #060d1a":"none",background:checked[item.id]?"#060e1a":"transparent",cursor:"pointer"}}>
              <input type="checkbox" checked={!!checked[item.id]} onChange={()=>{}} style={{marginTop:3,accentColor:color,width:14,height:14,cursor:"pointer",flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontSize:"0.82rem",color:checked[item.id]?"#334155":"#cbd5e1",textDecoration:checked[item.id]?"line-through":"none",fontWeight:500}}>{item.label}</div>
                {item.desc&&<div style={{fontSize:"0.69rem",color:"#1e3a50",marginTop:2}}>{item.desc}</div>}
              </div>
            </div>
          ))}
        </div>
      );
    });

  return (
    <div style={{background:"#0a0f1e",minHeight:"100vh",fontFamily:"'DM Mono','Fira Code','Courier New',monospace",color:"#e2e8f0",padding:"22px 16px"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@400;600;700&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0a0f1e}::-webkit-scrollbar-thumb{background:#1e293b;border-radius:3px}
        .inp{background:#0f1929;border:1px solid #1e293b;color:#e2e8f0;padding:7px 9px;border-radius:6px;font-family:inherit;font-size:0.82rem}
        .inp:focus{outline:none;border-color:#334155}
        .btn{padding:7px 13px;border-radius:6px;border:none;cursor:pointer;font-family:inherit;font-size:0.79rem;font-weight:600;letter-spacing:0.02em;transition:opacity 0.15s}
        .btn:hover{opacity:0.82}
        .tab{background:none;border:1px solid #1e293b;color:#475569;padding:7px 14px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:0.75rem;font-weight:500;letter-spacing:0.04em;transition:all 0.15s}
        .tab:hover{color:#94a3b8;border-color:#334155}
        .tab.on{color:#fff}
        .card{background:#0d1526;border:1px solid #1e293b;border-radius:10px;padding:16px;margin-bottom:14px}
        .seg{height:5px;border-radius:3px;transition:width 0.4s}
        .dsk{background:none;border:none;cursor:pointer;font-family:inherit;font-size:0.71rem;padding:4px 9px;border-radius:4px;transition:all 0.15s;color:#475569}
        .goal-inp{background:#060d1a;border:1px solid #334155;color:#e2e8f0;border-radius:4px;padding:2px 6px;width:54px;font-family:inherit;font-size:0.72rem;text-align:center}
      `}</style>

      {/* HEADER */}
      <div style={{textAlign:"center",marginBottom:22}}>
        <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(1.1rem,4vw,1.65rem)",fontWeight:700,letterSpacing:"-0.02em",color:"#fff"}}>
          🇨🇦 ALBERTA ACADEMIC COCKPIT
        </div>
        <div style={{color:"#334155",fontSize:"0.67rem",letterSpacing:"0.14em",marginTop:3}}>SAIT PLACEMENT PREP · MURPHY B2+ · DET TARGET 115+</div>
      </div>

      {/* SUMMARY CARDS */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(185px,1fr))",gap:10,marginBottom:14}}>
        {[
          {key:"math",label:"Math 30-1",   pct:mathPct,total:ALL_MATH.length},
          {key:"chem",label:"Chemistry 20", pct:chemPct,total:ALL_CHEM.length},
          {key:"phys",label:"Physics 20",   pct:physPct,total:ALL_PHYS.length},
          {key:"eng", label:"English",      pct:engPct, total:ALL_ENG.length},
        ].map(({key,label,pct,total})=>{
          const allTime = totalMins(key);
          const week7   = total7Mins(key);
          const goal    = weeklyGoals[key]||300;
          const goalPct = Math.min(100,Math.round((week7/goal)*100));
          const doneTopics = (key==="math"?ALL_MATH:key==="chem"?ALL_CHEM:key==="phys"?ALL_PHYS:ALL_ENG).filter(i=>checked[i.id]).length;
          return (
            <div key={key} className="card" style={{borderLeft:`3px solid ${COLORS[key]}`,padding:"12px 14px"}}>
              <div style={{fontSize:"0.66rem",color:"#475569",letterSpacing:"0.08em",marginBottom:5}}>{label.toUpperCase()}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:6}}>
                <span style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"1.35rem",fontWeight:700,color:COLORS[key]}}>{pct}%</span>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:"0.7rem",color:"#475569"}}>{fmtTime(allTime)}</div>
                  <LastBadge subj={key}/>
                </div>
              </div>
              {/* mastery bar */}
              <div style={{background:"#1e293b",borderRadius:3,height:3,overflow:"hidden",marginBottom:8}}>
                <div className="seg" style={{width:`${pct}%`,background:COLORS[key]}}/>
              </div>
              {/* 7-day progress */}
              <div style={{fontSize:"0.62rem",marginBottom:3,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{color:"#475569"}}>7d: <span style={{color:goalPct>=100?"#10b981":COLORS[key],fontWeight:600}}>{fmtTime(week7)}</span></span>
                <span style={{color:"#334155"}}>goal {fmtTime(goal)}</span>
              </div>
              <div style={{background:"#1e293b",borderRadius:3,height:5,overflow:"hidden"}}>
                <div style={{width:`${goalPct}%`,height:"100%",background:goalPct>=100?"#10b981":COLORS[key],borderRadius:3,transition:"width 0.4s"}}/>
              </div>
              <div style={{fontSize:"0.6rem",color:"#334155",marginTop:5}}>{doneTopics}/{total} topics</div>
            </div>
          );
        })}
      </div>

      {/* WEEKLY GOALS EDITOR */}
      <div className="card" style={{padding:"10px 14px",marginBottom:14,borderLeft:"3px solid #1e293b"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
          <span style={{fontSize:"0.67rem",color:"#475569",letterSpacing:"0.08em"}}>📅 WEEKLY GOALS</span>
          <button className="btn" onClick={()=>setEditingGoals(g=>!g)}
            style={{background:"transparent",border:"1px solid #1e293b",color:"#475569",fontSize:"0.67rem",padding:"3px 9px"}}>
            {editingGoals?"✓ Done":"Edit"}
          </button>
        </div>
        {editingGoals&&(
          <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:10,alignItems:"center"}}>
            {[
              {k:"math",label:"Math"},
              {k:"chem",label:"Chem"},
              {k:"phys",label:"Phys"},
              {k:"eng", label:"Eng"},
            ].map(({k,label})=>(
              <div key={k} style={{display:"flex",alignItems:"center",gap:5}}>
                <span style={{fontSize:"0.68rem",color:COLORS[k]}}>{label}</span>
                <input className="goal-inp" type="number" min="30" step="30"
                  value={weeklyGoals[k]||300}
                  onChange={e=>setWeeklyGoals(p=>({...p,[k]:parseInt(e.target.value)||300}))}/>
                <span style={{fontSize:"0.63rem",color:"#334155"}}>min</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* TABS */}
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16,alignItems:"center"}}>
        {["Math 30-1","Chemistry 20","Physics 20","English (Murphy)"].map((t,i)=>(
          <button key={t} className={`tab ${activeTab===i?"on":""}`}
            style={{color:activeTab===i?COLORS[Object.keys(COLORS)[i]]:undefined,borderColor:activeTab===i?COLORS[Object.keys(COLORS)[i]]:undefined}}
            onClick={()=>setActiveTab(i)}>{t}</button>
        ))}
        <button className={`tab ${activeTab===4?"on":""}`}
          style={{color:activeTab===4?"#ef4444":undefined,borderColor:activeTab===4?"#ef4444":undefined}}
          onClick={()=>setActiveTab(4)}>Error Log</button>
        <div style={{marginLeft:"auto"}}>
          <button onClick={undo} className="btn" style={{
            background: undoFlash?"#0a2a1a": undoStack.length>0?"#0d1f30":"#0a0f1e",
            color: undoStack.length>0?"#38bdf8":"#334155",
            border:`1px solid ${undoStack.length>0?"#38bdf850":"#1e293b"}`,
            fontSize:"0.71rem", cursor: undoStack.length>0?"pointer":"default",
          }}>
            ↩ Undo{undoStack.length>0&&<span style={{marginLeft:5,background:"#38bdf825",color:"#38bdf8",borderRadius:3,padding:"1px 5px",fontSize:"0.63rem"}}>{undoStack.length}</span>}
          </button>
        </div>
      </div>

      {/* ── MATH / CHEM / PHYS ── */}
      {activeTab<3&&(()=>{
        const keys=["math","chem","phys"];
        const key=keys[activeTab], color=COLORS[key];
        const units=[MATH_UNITS,CHEM_UNITS,PHYS_UNITS][activeTab];
        const allIt=units.flatMap(g=>g.items), pct=getProgress(allIt);
        const allTime=totalMins(key), week7=total7Mins(key);
        return (
          <div>
            <div className="card" style={{borderTop:`2px solid ${color}`}}>
              <div style={{fontSize:"0.67rem",color:"#475569",letterSpacing:"0.1em",marginBottom:10}}>⏱ LOG STUDY TIME</div>
              <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
                <input className="inp" type="number" min="1" placeholder="minutes" value={timeInputs[key]}
                  onChange={e=>setTimeInputs(p=>({...p,[key]:e.target.value}))} style={{width:100}}/>
                <button className="btn" style={{background:color,color:"#fff"}} onClick={()=>addMinutes(key)}>+ Add</button>
                <span style={{fontSize:"0.77rem",color:"#475569"}}>
                  All-time: <strong style={{color}}>{fmtTime(allTime)}</strong>
                </span>
                <span style={{fontSize:"0.72rem",color:"#475569"}}>
                  · 7d: <strong style={{color:week7>=(weeklyGoals[key]||300)?"#10b981":color}}>{fmtTime(week7)}</strong>
                </span>
                <LastBadge subj={key}/>
                <button className="btn" style={{background:"transparent",border:"1px solid #1e293b",color:"#ef4444",marginLeft:"auto",fontSize:"0.71rem"}} onClick={()=>resetLog(key)}>Reset all</button>
              </div>
            </div>
            <div className="card" style={{padding:"11px 14px"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:"0.74rem",color:"#475569"}}>
                <span>MASTERY PROGRESS</span>
                <span style={{color}}>{pct}% · {allIt.filter(i=>checked[i.id]).length}/{allIt.length} topics</span>
              </div>
              <div style={{background:"#1e293b",borderRadius:4,height:7,overflow:"hidden"}}>
                <div className="seg" style={{width:`${pct}%`,background:color,height:"100%"}}/>
              </div>
            </div>
            {renderUnits(units,color)}
          </div>
        );
      })()}

      {/* ── ENGLISH ── */}
      {activeTab===3&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
            {[
              {key:"eng_input", label:"INPUT  (Reading / Listening)",color:"#a78bfa"},
              {key:"eng_output",label:"OUTPUT (Speaking / Writing)", color:"#f472b6"},
            ].map(({key,label,color})=>(
              <div key={key} className="card" style={{borderTop:`2px solid ${color}`,padding:"12px 14px"}}>
                <div style={{fontSize:"0.66rem",color:"#475569",letterSpacing:"0.07em",marginBottom:8}}>{label}</div>
                <div style={{display:"flex",gap:7,alignItems:"center",flexWrap:"wrap"}}>
                  <input className="inp" type="number" min="1" placeholder="min" value={timeInputs[key]}
                    onChange={e=>setTimeInputs(p=>({...p,[key]:e.target.value}))} style={{width:72}}/>
                  <button className="btn" style={{background:color,color:"#fff"}} onClick={()=>addMinutes(key)}>+ Add</button>
                  <strong style={{fontSize:"0.77rem",color}}>{fmtTime(sumLog(timeLogs[key]))}</strong>
                  <button className="btn" style={{background:"transparent",border:"1px solid #1e293b",color:"#ef4444",fontSize:"0.69rem",marginLeft:"auto"}} onClick={()=>resetLog("eng")}>Reset</button>
                </div>
              </div>
            ))}
          </div>
          <div className="card" style={{padding:"11px 14px",marginBottom:14}}>
            <div style={{fontSize:"0.67rem",color:"#475569",letterSpacing:"0.1em",marginBottom:7}}>TIME SPLIT · <LastBadge subj="eng"/></div>
            <div style={{height:12,background:"#1e293b",borderRadius:4,overflow:"hidden",display:"flex",marginBottom:7}}>
              {engTotal>0&&<>
                <div style={{width:`${(sumLog(timeLogs.eng_input)/engTotal)*100}%`,background:"#a78bfa",transition:"width 0.4s"}}/>
                <div style={{width:`${(sumLog(timeLogs.eng_output)/engTotal)*100}%`,background:"#f472b6",transition:"width 0.4s"}}/>
              </>}
            </div>
            <div style={{display:"flex",gap:14,fontSize:"0.73rem",flexWrap:"wrap"}}>
              <span><span style={{color:"#a78bfa"}}>■</span> Input {fmtTime(sumLog(timeLogs.eng_input))}{engTotal>0?` (${Math.round((sumLog(timeLogs.eng_input)/engTotal)*100)}%)`:""}</span>
              <span><span style={{color:"#f472b6"}}>■</span> Output {fmtTime(sumLog(timeLogs.eng_output))}{engTotal>0?` (${Math.round((sumLog(timeLogs.eng_output)/engTotal)*100)}%)`:""}</span>
              <span style={{color:"#334155"}}>· 7d: {fmtTime(engTotal7)}</span>
            </div>
          </div>

          {/* DET */}
          <div className="card" style={{borderTop:"2px solid #a78bfa",marginBottom:14}}>
            <div style={{fontSize:"0.67rem",color:"#64748b",letterSpacing:"0.1em",marginBottom:10}}>📊 DET SCORE TRACKER · Goal: <span style={{color:"#f97316"}}>115+</span></div>
            <div style={{background:"#060d1a",borderRadius:8,padding:"12px 14px",marginBottom:12}}>
              <div style={{fontSize:"0.66rem",color:"#334155",marginBottom:8,letterSpacing:"0.07em"}}>ADD ENTRY</div>
              <div style={{display:"flex",gap:7,flexWrap:"wrap",alignItems:"flex-end"}}>
                <div><div style={{fontSize:"0.63rem",color:"#334155",marginBottom:3}}>Date</div>
                  <input className="inp" type="date" value={detForm.date} onChange={e=>setDetForm(p=>({...p,date:e.target.value}))} style={{width:128}}/></div>
                {DET_SKILLS.map(s=>(
                  <div key={s}><div style={{fontSize:"0.63rem",color:DET_COLORS[s],marginBottom:3}}>{DET_LABELS[s]}</div>
                    <input className="inp" type="number" min="10" max="160" placeholder="—"
                      value={detForm[s]} onChange={e=>setDetForm(p=>({...p,[s]:e.target.value}))} style={{width:66}}/></div>
                ))}
                <button className="btn" style={{background:"#a78bfa",color:"#fff",alignSelf:"flex-end"}} onClick={addDetScore}>Log</button>
              </div>
            </div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
              {DET_SKILLS.map(s=>(
                <button key={s} className={`dsk ${detView===s?"on":""}`}
                  style={{background:detView===s?DET_COLORS[s]+"28":"transparent",color:detView===s?DET_COLORS[s]:"#475569",border:`1px solid ${detView===s?DET_COLORS[s]+"60":"#1e293b"}`}}
                  onClick={()=>setDetView(s)}>{DET_LABELS[s]}</button>
              ))}
              <button className={`dsk ${detView==="all"?"on":""}`}
                style={{background:detView==="all"?"#ffffff18":"transparent",color:detView==="all"?"#fff":"#475569",border:`1px solid ${detView==="all"?"#ffffff40":"#1e293b"}`}}
                onClick={()=>setDetView("all")}>All</button>
            </div>
            {detScores.length>=1?(
              <ResponsiveContainer width="100%" height={190}>
                <LineChart data={detScores} margin={{top:8,right:50,left:0,bottom:0}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                  <XAxis dataKey="date" tick={{fill:"#334155",fontSize:10}} tickFormatter={fmtDate}/>
                  <YAxis domain={[50,160]} tick={{fill:"#334155",fontSize:10}}/>
                  <Tooltip contentStyle={{background:"#0d1526",border:"1px solid #1e293b",color:"#e2e8f0",borderRadius:6,fontFamily:"inherit",fontSize:11}} labelFormatter={fmtDate}/>
                  <ReferenceLine y={115} stroke="#f97316" strokeDasharray="5 5" label={{value:"115",fill:"#f97316",fontSize:10,position:"right"}}/>
                  {detView==="all"
                    ?DET_SKILLS.map(s=><Line key={s} type="monotone" dataKey={s} stroke={DET_COLORS[s]} strokeWidth={1.5} dot={{r:3,fill:DET_COLORS[s]}} connectNulls name={DET_LABELS[s]}/>)
                    :<Line type="monotone" dataKey={detView} stroke={DET_COLORS[detView]} strokeWidth={2} dot={{r:4,fill:DET_COLORS[detView]}} activeDot={{r:6}} connectNulls name={DET_LABELS[detView]}/>
                  }
                </LineChart>
              </ResponsiveContainer>
            ):(
              <div style={{height:90,display:"flex",alignItems:"center",justifyContent:"center",color:"#1e293b",fontSize:"0.79rem",border:"1px dashed #1e293b",borderRadius:6}}>Add your first DET score above</div>
            )}
            {detScores.length>0&&(
              <div style={{marginTop:10,display:"flex",flexWrap:"wrap",gap:7}}>
                {detScores.map((s,i)=>(
                  <div key={i} style={{background:"#060d1a",border:`1px solid ${s.overall>=115?"#a78bfa40":"#1e293b"}`,borderRadius:6,padding:"5px 10px",fontSize:"0.71rem"}}>
                    <div style={{color:"#475569",marginBottom:3}}>{fmtDate(s.date)}</div>
                    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                      {DET_SKILLS.filter(sk=>s[sk]!=null).map(sk=>(
                        <span key={sk}><span style={{color:DET_COLORS[sk]}}>{DET_LABELS[sk][0]}</span><span style={{color:s[sk]>=115?"#a78bfa":"#94a3b8",fontWeight:700}}>{s[sk]}</span></span>
                      ))}
                      {s.overall>=115&&<span style={{color:"#10b981",fontSize:"0.62rem"}}>✓</span>}
                    </div>
                    <button onClick={()=>{snapshot();setDetScores(p=>p.filter((_,j)=>j!==i))}} style={{background:"none",border:"none",color:"#1e293b",cursor:"pointer",fontSize:"0.68rem",padding:0,marginTop:2}}>remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card" style={{padding:"11px 14px",marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:"0.73rem",color:"#475569"}}>
              <span>MURPHY GRAMMAR</span>
              <span style={{color:"#a78bfa"}}>{engPct}% · {ALL_ENG.filter(i=>checked[i.id]).length}/{ALL_ENG.length} units</span>
            </div>
            <div style={{background:"#1e293b",borderRadius:4,height:7,overflow:"hidden"}}>
              <div className="seg" style={{width:`${engPct}%`,background:"linear-gradient(90deg,#a78bfa,#f472b6)",height:"100%"}}/>
            </div>
          </div>
          {renderUnits(ENG_UNITS,"#a78bfa")}
        </div>
      )}

      {/* ── ERROR LOG ── */}
      {activeTab===4&&(
        <div>
          <div className="card" style={{borderTop:"2px solid #ef4444"}}>
            <div style={{fontSize:"0.67rem",color:"#64748b",letterSpacing:"0.1em",marginBottom:11}}>🎯 LOG FRICTION POINT</div>
            <div style={{display:"grid",gridTemplateColumns:"110px 1fr 1fr auto",gap:8,alignItems:"end"}}>
              <div><div style={{fontSize:"0.63rem",color:"#334155",marginBottom:3}}>Domain</div>
                <select className="inp" value={errForm.subject} onChange={e=>setErrForm(p=>({...p,subject:e.target.value}))} style={{width:"100%"}}>
                  <option>Math</option><option>Chem</option><option>Phys</option><option>English</option>
                </select></div>
              <div><div style={{fontSize:"0.63rem",color:"#334155",marginBottom:3}}>Problem / Context</div>
                <input className="inp" type="text" placeholder="e.g. Double-angle substitution" value={errForm.problem}
                  onChange={e=>setErrForm(p=>({...p,problem:e.target.value}))} style={{width:"100%"}}/></div>
              <div><div style={{fontSize:"0.63rem",color:"#334155",marginBottom:3}}>Root Cause</div>
                <input className="inp" type="text" placeholder="e.g. Forgot to flip sign" value={errForm.mistake}
                  onChange={e=>setErrForm(p=>({...p,mistake:e.target.value}))} style={{width:"100%"}}/></div>
              <button className="btn" style={{background:"#ef4444",color:"#fff",height:34}} onClick={logError}>Log</button>
            </div>
          </div>
          {errors.length===0
            ?<div style={{color:"#1e293b",textAlign:"center",padding:"38px 0",fontSize:"0.84rem"}}>No errors logged — stay sharp.</div>
            :<div style={{background:"#0d1526",border:"1px solid #1e293b",borderRadius:10,overflow:"hidden"}}>
              <div style={{background:"#060d1a",color:"#64748b",fontSize:"0.71rem",letterSpacing:"0.08em",padding:"8px 14px"}}>{errors.length} friction point{errors.length!==1?"s":""}</div>
              {errors.map((e,i)=>{
                const c=e.subject==="Math"?COLORS.math:e.subject==="Chem"?COLORS.chem:e.subject==="English"?COLORS.eng:COLORS.phys;
                return (
                  <div key={e.id} style={{display:"flex",gap:12,padding:"10px 14px",borderBottom:i<errors.length-1?"1px solid #060d1a":"none",alignItems:"flex-start"}}>
                    <span style={{color:c,fontWeight:700,fontSize:"0.69rem",minWidth:46,paddingTop:2}}>{e.subject.slice(0,4).toUpperCase()}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:"0.82rem",color:"#e2e8f0"}}>{e.problem}</div>
                      {e.mistake&&<div style={{fontSize:"0.72rem",color:"#475569",marginTop:2}}>↳ {e.mistake}</div>}
                    </div>
                    <button onClick={()=>{snapshot();setErrors(p=>p.filter(x=>x.id!==e.id))}} style={{background:"none",border:"none",color:"#334155",cursor:"pointer",fontSize:"0.79rem"}}>✕</button>
                  </div>
                );
              })}
            </div>
          }
        </div>
      )}

      <div style={{textAlign:"center",color:"#0d1a2a",fontSize:"0.61rem",letterSpacing:"0.1em",marginTop:28}}>
        ALBERTA ACADEMIC COCKPIT v4.2 · PERSISTENT STORAGE
      </div>
    </div>
  );
}
