(function () {
  "use strict";

  window.AP_COURSES = [
    {
      id: "ap-biology",
      name: "AP Biology",
      short: "AP Bio",
      code: "BIO",
      group: "science",
      color: "#2f7d5b",
      tint: "#e2f1e8",
      desc: "Cells, energy, genetics, evolution, and ecosystems.",
      overview: "From membranes and enzymes to Hardy–Weinberg and food webs, this course tests how well you can connect biological ideas to data and experiments.",
      examNote: "Scientific calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Chemistry of Life & Cells", blurb: "Water, macromolecules, organelles, membranes, transport, and cell size." },
        { id: 2, title: "Cellular Energetics & Communication", blurb: "Enzymes, photosynthesis, respiration, cell signaling, and the cell cycle." },
        { id: 3, title: "Heredity & Gene Expression", blurb: "Meiosis, inheritance, DNA, protein synthesis, regulation, and biotechnology." },
        { id: 4, title: "Evolution & Ecology", blurb: "Natural selection, population genetics, communities, energy flow, and cycles." }
      ]
    },
    {
      id: "ap-chemistry",
      name: "AP Chemistry",
      short: "AP Chem",
      code: "CHEM",
      group: "science",
      color: "#6b4ea3",
      tint: "#eee8f8",
      desc: "Atomic structure, reactions, kinetics, equilibrium, and acids and bases.",
      overview: "AP Chemistry asks you to explain matter at the particle level and then back it up with calculations, graphs, and evidence.",
      examNote: "Scientific calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Atomic Structure & Bonding", blurb: "Moles, spectra, electron configuration, periodic trends, geometry, and intermolecular forces." },
        { id: 2, title: "Reactions & Stoichiometry", blurb: "Mixtures, limiting reactants, net ionic equations, acid–base reactions, and redox." },
        { id: 3, title: "Kinetics & Thermodynamics", blurb: "Rate laws, mechanisms, calorimetry, enthalpy, entropy, and Gibbs free energy." },
        { id: 4, title: "Equilibrium & Acids/Bases", blurb: "K and Q, ICE tables, Le Châtelier, buffers, titrations, and solubility." }
      ]
    },
    {
      id: "ap-environmental-science",
      name: "AP Environmental Science",
      short: "AP Enviro",
      code: "ENV",
      group: "science",
      color: "#237c7a",
      tint: "#e0f1ef",
      desc: "Ecosystems, resources, pollution, and global change through data.",
      overview: "AP Environmental Science connects ecology, earth science, and human systems. Expect to read data, do energy and population math, and explain trade-offs.",
      examNote: "Scientific calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Ecosystems & Biodiversity", blurb: "Energy flow, biogeochemical cycles, biodiversity, succession, and ecosystem services." },
        { id: 2, title: "Populations & Earth Systems", blurb: "Population growth, plate tectonics, soil, climate, oceans, and watersheds." },
        { id: 3, title: "Resources & Land Use", blurb: "Energy sources, agriculture, pest management, forestry, mining, and waste." },
        { id: 4, title: "Pollution & Global Change", blurb: "Air and water pollution, ozone, climate change, ocean acidification, and sustainability." }
      ]
    },
    {
      id: "ap-physics-1",
      name: "AP Physics 1: Algebra-Based",
      short: "AP Physics 1",
      code: "P1",
      group: "science",
      color: "#2d5fa8",
      tint: "#e3ecf9",
      desc: "Kinematics, forces, energy, momentum, rotation, oscillations, and fluids.",
      overview: "AP Physics 1 focuses on reasoning with models: motion graphs, force diagrams, energy bar charts, and momentum accounting. No calculus is required.",
      examNote: "Scientific or graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Kinematics & Forces", blurb: "Motion graphs, projectiles, Newton's laws, friction, inclines, circular motion, and gravitation." },
        { id: 2, title: "Energy & Momentum", blurb: "Work, conservation of energy, power, impulse, collisions, and center of mass." },
        { id: 3, title: "Rotation & Oscillations", blurb: "Torque, rotational dynamics, angular momentum, springs, and pendulums." },
        { id: 4, title: "Fluids", blurb: "Density, pressure, buoyancy, continuity, and Bernoulli's equation." }
      ]
    },
    {
      id: "ap-physics-2",
      name: "AP Physics 2: Algebra-Based",
      short: "AP Physics 2",
      code: "P2",
      group: "science",
      color: "#4b55b8",
      tint: "#e8eafa",
      desc: "Thermodynamics, electricity and magnetism, optics, and modern physics.",
      overview: "AP Physics 2 is the second algebra-based course. It connects heat, electric and magnetic fields, circuits, light, and the quantum world.",
      examNote: "Scientific or graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Thermodynamics", blurb: "Ideal gases, kinetic theory, heat transfer, PV diagrams, the first law, and entropy." },
        { id: 2, title: "Electricity & Circuits", blurb: "Charge, electric fields and potential, capacitors, Ohm's law, and DC circuits." },
        { id: 3, title: "Magnetism & Induction", blurb: "Magnetic forces, right-hand rules, flux, Faraday's law, Lenz's law, and EM waves." },
        { id: 4, title: "Optics & Modern Physics", blurb: "Refraction, lenses, interference, the photoelectric effect, atoms, and nuclei." }
      ]
    },
    {
      id: "ap-physics-c-mechanics",
      name: "AP Physics C: Mechanics",
      short: "Physics C: Mech",
      code: "PC:M",
      group: "science",
      color: "#c35a2a",
      tint: "#fbe8de",
      desc: "Calculus-based motion, forces, energy, momentum, rotation, and orbits.",
      overview: "This is calculus-based mechanics. You will set up derivatives and integrals, choose systems, and justify each step of a physics argument.",
      examNote: "Scientific or graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Kinematics & Newton's Laws", blurb: "Calculus-based motion, vectors, forces, friction, drag, and circular motion." },
        { id: 2, title: "Work, Energy & Momentum", blurb: "Work integrals, conservation of energy, impulse, center of mass, and collisions." },
        { id: 3, title: "Rotation", blurb: "Rotational kinematics, torque, moment of inertia, angular momentum, and rolling." },
        { id: 4, title: "Oscillations & Gravitation", blurb: "Simple harmonic motion, pendulums, gravitational fields, orbits, and Kepler's laws." }
      ]
    },
    {
      id: "ap-physics-c-em",
      name: "AP Physics C: Electricity and Magnetism",
      short: "Physics C: E&M",
      code: "PC:E",
      group: "science",
      color: "#b23a48",
      tint: "#f8e3e6",
      desc: "Calculus-based fields, circuits, induction, and electromagnetic waves.",
      overview: "This course applies calculus and vector reasoning to electric and magnetic fields. Gauss's law, Faraday's law, and circuit behavior take center stage.",
      examNote: "Scientific or graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Electrostatics & Gauss's Law", blurb: "Charge distributions, electric fields, flux, Gauss's law, potential, and conductors." },
        { id: 2, title: "Capacitors & DC Circuits", blurb: "Capacitance, dielectrics, energy, current, resistance, Kirchhoff's rules, and RC circuits." },
        { id: 3, title: "Magnetic Fields & Induction", blurb: "Magnetic forces, Biot–Savart, Ampère's law, Faraday's law, Lenz's law, and inductance." },
        { id: 4, title: "Maxwell & Electromagnetic Waves", blurb: "Maxwell's equations, displacement current, EM waves, intensity, and radiation pressure." }
      ]
    },
    {
      id: "ap-calculus-ab",
      name: "AP Calculus AB",
      short: "AP Calc AB",
      code: "AB",
      group: "math",
      color: "#17406c",
      tint: "#e2ebf4",
      desc: "Limits, derivatives, integrals, and the applications that connect them.",
      overview: "AP Calculus AB builds the big ideas of calculus: limits, derivatives as rates of change, and integrals as accumulation. You will justify answers in words, not just compute them.",
      examNote: "Graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Limits & Continuity", blurb: "Limit evaluation, asymptotes, continuity, and the Intermediate Value Theorem." },
        { id: 2, title: "Differentiation", blurb: "Derivative rules, implicit differentiation, related rates, and curve analysis." },
        { id: 3, title: "Integration & Accumulation", blurb: "Antiderivatives, Riemann sums, the Fundamental Theorem, and u-substitution." },
        { id: 4, title: "Differential Equations & Applications", blurb: "Slope fields, separable equations, exponential models, areas, and volumes." }
      ]
    },
    {
      id: "ap-calculus-bc",
      name: "AP Calculus BC",
      short: "AP Calc BC",
      code: "BC",
      group: "math",
      color: "#2c6f8f",
      tint: "#e1eff5",
      desc: "Everything in AB, plus advanced integration, polar and parametric calculus, and series.",
      overview: "AP Calculus BC covers all of Calculus AB and adds more integration techniques, parametrically and polar-defined curves, vectors, and infinite series.",
      examNote: "Graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Limits & Advanced Differentiation", blurb: "L'Hôpital's rule, parametric/polar/vector derivatives, and inverse functions." },
        { id: 2, title: "Integration Techniques", blurb: "Integration by parts, trig techniques, partial fractions, and improper integrals." },
        { id: 3, title: "Parametric, Polar & Vector Calculus", blurb: "Parametric motion, speed, arc length, polar area, and vectors." },
        { id: 4, title: "Sequences & Series", blurb: "Convergence tests, power series, Taylor polynomials, and error bounds." }
      ]
    },
    {
      id: "ap-precalculus",
      name: "AP Precalculus",
      short: "AP Precalc",
      code: "PRE",
      group: "math",
      color: "#a6751c",
      tint: "#f8eed9",
      desc: "Polynomial, exponential, logarithmic, trig, and vector functions for college math.",
      overview: "AP Precalculus focuses on function fluency and modeling: how quantities change, how functions behave, and how to represent the same idea in several ways.",
      examNote: "Graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Polynomial & Rational Functions", blurb: "End behavior, zeros, rational graphs, rates of change, and modeling." },
        { id: 2, title: "Exponential & Logarithmic Functions", blurb: "Growth and decay, log properties, inverse functions, and regression." },
        { id: 3, title: "Trigonometric & Polar Functions", blurb: "The unit circle, sinusoidal models, identities, equations, and polar graphs." },
        { id: 4, title: "Parameters, Vectors & Matrices", blurb: "Parametric functions, vectors, matrices, linear transformations, and systems." }
      ]
    },
    {
      id: "ap-statistics",
      name: "AP Statistics",
      short: "AP Stats",
      code: "STAT",
      group: "math",
      color: "#9c3f6d",
      tint: "#f7e4ed",
      desc: "Data, experimental design, probability, and inference with clear reasoning.",
      overview: "AP Statistics is less about calculation and more about communication: choosing the right method, checking conditions, and writing conclusions in context.",
      examNote: "Graphing calculator allowed · Multiple-choice and free-response sections",
      units: [
        { id: 1, title: "Exploring One-Variable Data", blurb: "Displays, summary statistics, outliers, normal distributions, and comparisons." },
        { id: 2, title: "Exploring Two-Variable Data & Collecting Data", blurb: "Scatterplots, regression, residuals, sampling, and experimental design." },
        { id: 3, title: "Probability & Random Variables", blurb: "Probability rules, conditional probability, binomial and geometric models, and sampling distributions." },
        { id: 4, title: "Inference", blurb: "Confidence intervals, significance tests, errors, power, chi-square, and regression inference." }
      ]
    }
  ];
})();
