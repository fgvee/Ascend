(function () {
  "use strict";
  window.AP_QUESTION_BANKS = window.AP_QUESTION_BANKS || {};

  window.AP_QUESTION_BANKS["ap-physics-c-em"] = [
    {
      id: "pce-01",
      unit: 1,
      difficulty: "Easy",
      question: "A conducting sphere of radius R carries a net charge +Q and is isolated from other charges. At a point outside the sphere at distance r > R from its center, what is the magnitude of the electric field?",
      choices: ["0", "kQ/r²", "kQ/R²", "kQr/R³"],
      answer: 1,
      explanation: "A spherically symmetric charge distribution produces the same external field as a point charge Q at its center, so E = kQ/r². The field is zero inside the conductor, not outside, and kQ/R² is only the field at the surface."
    },
    {
      id: "pce-02",
      unit: 1,
      difficulty: "Hard",
      question: "A solid insulating sphere of radius R has a uniform volume charge density ρ. Which expression gives the magnitude of the electric field at a point inside the sphere at distance r < R from its center? (ε₀ is the permittivity of free space.)",
      choices: ["ρR/(3ε₀)", "ρr²/(3ε₀R)", "ρr/(3ε₀)", "ρ/(3ε₀r)"],
      answer: 2,
      explanation: "A Gaussian sphere of radius r encloses charge ρ(4/3)πr³. Gauss's law gives E(4πr²) = ρ(4/3)πr³/ε₀, so E = ρr/(3ε₀). The field grows linearly with r inside a uniform sphere; ρR/(3ε₀) is the field at the surface, not at an interior point."
    },
    {
      id: "pce-03",
      unit: 1,
      difficulty: "Medium",
      question: "Two large parallel conducting plates of area A are separated by distance d. The left plate carries charge +Q and the right plate carries charge −Q, each spread uniformly over its inner surface. Ignoring edge effects, which statement gives the electric field between the plates and the potential difference V between them?",
      choices: [
        "E = Q/(ε₀A) pointing left to right; V = Qd/(ε₀A)",
        "E = Q/(2ε₀A) pointing left to right; V = Qd/(2ε₀A)",
        "E = Q/(ε₀A) pointing right to left; V = Qd/(ε₀A)",
        "E = 0 between the plates; V = 0"
      ],
      answer: 0,
      explanation: "Between oppositely charged plates the fields add: each plate contributes Q/(2ε₀A), so E = Q/(ε₀A) from the positive plate toward the negative plate, left to right. Then V = Ed = Qd/(ε₀A). Using the single-plate field Q/(2ε₀A) gives the factor-of-two error in the second choice."
    },
    {
      id: "pce-04",
      unit: 2,
      difficulty: "Easy",
      question: "A parallel-plate capacitor has capacitance C₀ when the gap is filled with air. A dielectric with dielectric constant κ is inserted so that it completely fills the gap, while the plates stay connected to a battery of voltage V. What are the new capacitance C and the energy U stored in the capacitor?",
      choices: [
        "C = κC₀ and U = (1/2)C₀V²/κ",
        "C = C₀/κ and U = (1/2)κC₀V²",
        "C = κC₀ and U = κC₀V²",
        "C = κC₀ and U = (1/2)κC₀V²"
      ],
      answer: 3,
      explanation: "Filling the gap multiplies the capacitance by κ: C = κC₀. Because the battery keeps V fixed, U = (1/2)CV² = (1/2)κC₀V². Dividing by κ would be correct only if the capacitor were isolated with fixed charge, and the third choice is missing the factor 1/2."
    },
    {
      id: "pce-05",
      unit: 2,
      difficulty: "Medium",
      question: "A capacitor of capacitance C is initially uncharged. At t = 0 it is connected in series with a resistor R and a battery of emf ε. Which expression gives the charge q(t) on the capacitor for t ≥ 0?",
      choices: [
        "q(t) = Cε e^(−t/(RC))",
        "q(t) = Cε(1 − e^(−t/(RC)))",
        "q(t) = (ε/R)(1 − e^(−t/(RC)))",
        "q(t) = Cε(1 − e^(−t/(2RC)))"
      ],
      answer: 1,
      explanation: "Charging follows q(t) = Cε(1 − e^(−t/τ)) with time constant τ = RC, starting at 0 and approaching Cε. The first choice starts at Cε and decays, which is backwards for a charging capacitor, and the third has units of current rather than charge."
    },
    {
      id: "pce-06",
      unit: 2,
      difficulty: "Hard",
      question: "A 12 V ideal battery is connected in series with resistor R₁ = 2 Ω, followed by a parallel combination of R₂ = 6 Ω and R₃ = 3 Ω. What is the current through R₂?",
      choices: ["0.5 A", "1.5 A", "1.0 A", "2.0 A"],
      answer: 2,
      explanation: "The parallel pair has equivalent resistance (6 × 3)/(6 + 3) = 2 Ω, so the total resistance is 2 + 2 = 4 Ω and the battery current is 12/4 = 3 A. The voltage across the parallel pair is (3 A)(2 Ω) = 6 V, so the current through R₂ is 6/6 = 1.0 A. The 2.0 A choice is the current through R₃, not R₂."
    },
    {
      id: "pce-07",
      unit: 3,
      difficulty: "Easy",
      question: "An electron moves to the right with velocity v when it enters a uniform magnetic field directed into the page. At that instant, in which direction is the magnetic force on the electron?",
      choices: ["Toward the bottom of the page", "Toward the top of the page", "Out of the page", "Into the page"],
      answer: 0,
      explanation: "For a positive charge, v × B points upward when v is to the right and B is into the page. Because the electron has negative charge, the force is opposite that cross product, so it points toward the bottom of the page. The magnetic force is perpendicular to both v and B, so it cannot point into or out of the page here."
    },
    {
      id: "pce-08",
      unit: 3,
      difficulty: "Easy",
      question: "An infinitely long, straight wire carries a steady current I. Which expression gives the magnitude of the magnetic field at a perpendicular distance r from the wire?",
      choices: ["μ₀I/(2πr²)", "μ₀I/(4πr)", "μ₀I/(2r)", "μ₀I/(2πr)"],
      answer: 3,
      explanation: "A circular Amperian loop of radius r around the wire gives B(2πr) = μ₀I, so B = μ₀I/(2πr). The 4πr denominator is the shape of the Biot-Savart field of a short current element, not that of an infinite straight wire."
    },
    {
      id: "pce-09",
      unit: 3,
      difficulty: "Hard",
      question: "A conducting rod of length L slides to the right at constant speed v along frictionless, horizontal parallel rails in a uniform magnetic field B directed out of the page. A resistor R connects the left ends of the rails. What is the direction of the induced current through the resistor and the magnitude of the external force needed to keep the rod moving at constant speed?",
      choices: [
        "From top to bottom through the resistor; F = B²L²v/R",
        "From bottom to top through the resistor; F = B²L²v/R",
        "From bottom to top through the resistor; F = BLv/R",
        "From top to bottom through the resistor; F = BLv/R"
      ],
      answer: 1,
      explanation: "The flux out of the page increases as the loop area grows, so Lenz's law gives an induced field into the page and a clockwise current. That current flows from bottom to top through the resistor on the left. The magnetic force on the rod is B²L²v/R to the left, so the external force must have that same magnitude to the right; BLv/R is the induced current, not the force."
    },
    {
      id: "pce-10",
      unit: 4,
      difficulty: "Medium",
      question: "A plane electromagnetic wave in vacuum travels in the +x-direction. At a certain instant its electric field has magnitude E and points in the +y-direction. What are the direction and magnitude of the magnetic field at that instant?",
      choices: ["+z-direction; B = E/c", "−z-direction; B = E/c", "+z-direction; B = cE", "−z-direction; B = E/c²"],
      answer: 0,
      explanation: "For an electromagnetic wave, E × B points in the direction of propagation (+x here), and B = E/c in SI units. With E along +y, B must be along +z because (+y) × (+z) = +x. The −z choice would make the wave travel in the −x-direction."
    },
    {
      id: "pce-11",
      unit: 4,
      difficulty: "Medium",
      question: "A laser beam with average power P is focused uniformly onto a circular spot of radius r. The beam strikes a flat target at normal incidence and is completely absorbed. What average force does the beam exert on the target?",
      choices: ["P/(πr²c)", "2P/c", "P/c", "Pc"],
      answer: 2,
      explanation: "The beam delivers momentum at rate P/c, and complete absorption gives a radiation force F = P/c regardless of the spot size. The 2P/c choice applies when the beam is completely reflected back on itself. The first choice is the radiation pressure (force per area), not the force."
    },
    {
      id: "pce-12",
      unit: 4,
      difficulty: "Medium",
      question: "A parallel-plate capacitor has circular plates of radius R and is being charged. At an instant when the electric field between the plates is increasing at rate dE/dt, what is the magnitude of the displacement current through the gap? (ε₀ and μ₀ are the permittivity and permeability of free space, respectively.)",
      choices: ["ε₀πR²(dE/dt)²", "ε₀E/(πR²)", "μ₀ε₀πR² dE/dt", "ε₀πR² dE/dt"],
      answer: 3,
      explanation: "Displacement current is I_d = ε₀ dΦ_E/dt, and the electric flux is Φ_E = EπR², so I_d = ε₀πR² dE/dt. This equals the conduction current charging the capacitor; the extra μ₀ factor in the third choice does not belong in this expression."
    }
  ];

  window.AP_QUESTION_BANKS["ap-calculus-ab"] = [
    {
      id: "cab-01",
      unit: 1,
      difficulty: "Easy",
      question: "What is lim (x→2) of (x² − 4)/(x − 2)?",
      choices: ["0", "2", "4", "Does not exist"],
      answer: 2,
      explanation: "Factor the numerator as (x − 2)(x + 2) and cancel the common factor x − 2 for x ≠ 2. The limit becomes lim (x→2) of (x + 2) = 4. The 0 choice comes from treating the 0/0 form as if it had value zero."
    },
    {
      id: "cab-02",
      unit: 1,
      difficulty: "Easy",
      question: "What is lim (x→∞) of (3x² + 2x)/(x² − 5)?",
      choices: ["3", "2", "0", "Does not exist"],
      answer: 0,
      explanation: "Divide the numerator and denominator by x² to get (3 + 2/x)/(1 − 5/x²). As x→∞, the terms 2/x and 5/x² go to 0, so the limit is 3/1 = 3. The limit is finite because the numerator and denominator have the same degree."
    },
    {
      id: "cab-03",
      unit: 1,
      difficulty: "Hard",
      question: "Let f(x) = (x² − 1)/(x² − 3x + 2) for x ≠ 1 and x ≠ 2. Which statement about the graph of f is correct?",
      choices: [
        "A vertical asymptote at x = 1 and a horizontal asymptote at y = 1",
        "A removable discontinuity at x = 1 and a vertical asymptote at x = 2",
        "A vertical asymptote at x = 2 only, with no removable discontinuity",
        "A removable discontinuity at x = 2 and a vertical asymptote at x = 1"
      ],
      answer: 1,
      explanation: "Factor to get f(x) = (x − 1)(x + 1)/((x − 1)(x − 2)). For x ≠ 1, this equals (x + 1)/(x − 2), so at x = 1 there is a hole at (1, −2). The factor x − 2 remains in the denominator while the numerator approaches 3, so x = 2 is a vertical asymptote."
    },
    {
      id: "cab-04",
      unit: 2,
      difficulty: "Easy",
      question: "If f(x) = x³e^x, what is f′(x)?",
      choices: ["3x²e^x", "x²e^x(3x + 1)", "x³e^x", "x²e^x(x + 3)"],
      answer: 3,
      explanation: "Use the product rule: f′(x) = (3x²)(e^x) + (x³)(e^x). Factoring x²e^x gives f′(x) = x²e^x(x + 3). The first choice differentiates only the power and forgets the second term from the product rule."
    },
    {
      id: "cab-05",
      unit: 2,
      difficulty: "Medium",
      question: "A spherical balloon is being inflated so that its volume increases at a constant rate of 12π cm³/s. At the instant when its radius is 3 cm, how fast is the radius increasing?",
      choices: ["1/3 cm/s", "4π/3 cm/s", "1/9 cm/s", "4/3 cm/s"],
      answer: 0,
      explanation: "For a sphere, V = (4/3)πr³, so differentiating with respect to time gives dV/dt = 4πr² dr/dt. Substituting 12π = 4π(3²) dr/dt gives 12π = 36π dr/dt, so dr/dt = 1/3 cm/s. The result has units of cm/s because dV/dt (cm³/s) is divided by an area (cm²)."
    },
    {
      id: "cab-06",
      unit: 2,
      difficulty: "Hard",
      question: "The function f is differentiable on (−∞, ∞) with f′(x) = x²(x − 3). Which statement is true?",
      choices: [
        "f has a local maximum at x = 3.",
        "f has a local minimum at x = 0.",
        "f has a local minimum at x = 3 and no local extremum at x = 0.",
        "f has a local maximum at x = 0 and a local minimum at x = 3."
      ],
      answer: 2,
      explanation: "The factor x² is never negative, so the sign of f′ is the sign of x − 3: negative for x < 3 (except at 0) and positive for x > 3. Thus f changes from decreasing to increasing at x = 3, giving a local minimum there. At x = 0, f′(0) = 0, but f′ does not change sign, so there is no local extremum at x = 0."
    },
    {
      id: "cab-07",
      unit: 3,
      difficulty: "Easy",
      question: "What is the value of ∫ from 0 to 2 of (3x² + 1) dx?",
      choices: ["8", "10", "12", "6"],
      answer: 1,
      explanation: "An antiderivative of 3x² + 1 is x³ + x. Evaluating from 0 to 2 gives (2³ + 2) − (0³ + 0) = 10. The 8 choice comes from using only x³ and forgetting to integrate the constant term 1."
    },
    {
      id: "cab-08",
      unit: 3,
      difficulty: "Medium",
      question: "If F(x) = ∫ from 1 to x of √(t³ + 1) dt, what is F′(2)?",
      choices: ["√2", "9", "3/2", "3"],
      answer: 3,
      explanation: "By the Fundamental Theorem of Calculus, F′(x) = √(x³ + 1) because the lower limit is a constant. Thus F′(2) = √(2³ + 1) = √9 = 3. The 9 choice is the value inside the square root before taking the square root."
    },
    {
      id: "cab-09",
      unit: 3,
      difficulty: "Medium",
      question: "What is ∫ x cos(x²) dx?",
      choices: ["2 sin(x²) + C", "−1/2 sin(x²) + C", "1/2 sin(x²) + C", "1/2 cos(x²) + C"],
      answer: 2,
      explanation: "Let u = x², so du = 2x dx and x dx = (1/2)du. The integral becomes (1/2)∫ cos(u) du = (1/2)sin(u) + C = (1/2)sin(x²) + C. Differentiating the last choice gives −x sin(x²), which is not the original integrand."
    },
    {
      id: "cab-10",
      unit: 4,
      difficulty: "Medium",
      question: "Which differential equation has y = 5e^(−2x) as the particular solution satisfying y(0) = 5?",
      choices: ["dy/dx = −2y", "dy/dx = 5y", "dy/dx = −2xy", "dy/dx = −10y"],
      answer: 0,
      explanation: "Differentiating y = 5e^(−2x) gives dy/dx = −10e^(−2x) = −2(5e^(−2x)) = −2y, and y(0) = 5 holds. The equation dy/dx = −10y would give y = 5e^(−10x), and dy/dx = −2xy would give a solution involving e^(−x²)."
    },
    {
      id: "cab-11",
      unit: 4,
      difficulty: "Hard",
      question: "The region bounded by y = x² and y = 4 is rotated about the x-axis. Which integral gives the volume of the solid generated?",
      choices: [
        "π ∫ from −2 to 2 of (4 − x²)² dx",
        "π ∫ from −2 to 2 of (16 − x⁴) dx",
        "π ∫ from 0 to 4 of (4 − √y)² dy",
        "2π ∫ from 0 to 2 of x(4 − x²) dx"
      ],
      answer: 1,
      explanation: "A vertical slice at position x gives a washer with outer radius 4 and inner radius x², for −2 ≤ x ≤ 2. Its area is π(4² − (x²)²) = π(16 − x⁴), so V = π ∫ from −2 to 2 of (16 − x⁴) dx. Squaring the difference of the radii, as in the first choice, is not the same as subtracting the squares; the last choice is the shell setup for rotation about the y-axis."
    },
    {
      id: "cab-12",
      unit: 4,
      difficulty: "Medium",
      question: "If dy/dx = 2xy and y(0) = 3, what is y(1)?",
      choices: ["3e²", "3e^(1/2)", "3 + e", "3e"],
      answer: 3,
      explanation: "Separate variables to get (1/y)dy = 2x dx, then integrate: ln|y| = x² + C. Using y(0) = 3 gives C = ln 3, so y = 3e^(x²). At x = 1, y(1) = 3e. The 3e² choice results from integrating 2x as 2x instead of x², which would give y = 3e^(2x)."
    }
  ];
})();
