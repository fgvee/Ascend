(function () {
  "use strict";
  window.AP_QUESTION_BANKS = window.AP_QUESTION_BANKS || {};

  window.AP_QUESTION_BANKS["ap-physics-2"] = [
    {
      id: "p2-01",
      unit: 1,
      difficulty: "Easy",
      question: "A rigid, sealed container holds an ideal gas at 300 K and pressure P. If the gas is heated to 600 K, what is the new pressure?",
      choices: ["P/2", "P", "2P", "4P"],
      answer: 2,
      explanation: "At constant volume and amount of gas, the ideal gas law gives P ∝ T, with T in kelvin. Doubling the absolute temperature from 300 K to 600 K doubles the pressure to 2P. The 4P choice would result from incorrectly assuming P ∝ T²."
    },
    {
      id: "p2-02",
      unit: 1,
      difficulty: "Medium",
      question: "A gas absorbs 500 J of heat while it does 200 J of work on its surroundings. What is the change in the gas's internal energy?",
      choices: ["+700 J", "−300 J", "+300 J", "−700 J"],
      answer: 2,
      explanation: "The first law gives ΔU = Q − W_by = 500 J − 200 J = +300 J. The +700 J choice incorrectly adds the work done by the gas instead of subtracting it. If work were done on the gas, then ΔU would be +700 J."
    },
    {
      id: "p2-03",
      unit: 1,
      difficulty: "Hard",
      question: "An ideal gas expands isothermally at 400 K and absorbs 1200 J of heat in a reversible process. What is the change in entropy of the gas?",
      choices: ["0 J/K", "3.0 J/K", "0.33 J/K", "4.8 × 10⁵ J/K"],
      answer: 1,
      explanation: "For a reversible isothermal process, ΔS = Q/T = 1200 J / 400 K = 3.0 J/K. Entropy changes even though the temperature is constant, so 0 J/K is wrong. The 4.8 × 10⁵ J/K choice comes from multiplying Q by T instead of dividing."
    },
    {
      id: "p2-04",
      unit: 2,
      difficulty: "Easy",
      question: "Two small spheres carry charges of +2.0 μC and +3.0 μC and are separated by 0.10 m. Using k = 9.0 × 10⁹ N·m²/C², what is the magnitude of the electric force between them?",
      choices: ["0.54 N", "5.4 N", "54 N", "1.35 N"],
      answer: 1,
      explanation: "Coulomb's law gives F = k|q1q2|/r² = (9.0 × 10⁹)(2.0 × 10⁻⁶)(3.0 × 10⁻⁶)/(0.10)² = 5.4 N. Forgetting to square the 0.10 m distance in the denominator gives 0.54 N. The 54 N choice comes from a decimal-place error."
    },
    {
      id: "p2-05",
      unit: 2,
      difficulty: "Medium",
      question: "A 6.0 Ω resistor and a 3.0 Ω resistor are connected in parallel across an ideal 12 V battery. What is the total current drawn from the battery?",
      choices: ["1.3 A", "2.0 A", "4.0 A", "6.0 A"],
      answer: 3,
      explanation: "The parallel equivalent resistance is (1/6.0 + 1/3.0)⁻¹ = 2.0 Ω, so the total current is I = V/R_eq = 12 V / 2.0 Ω = 6.0 A. Equivalently, the branches carry 12/6.0 = 2.0 A and 12/3.0 = 4.0 A, which add to 6.0 A. The 1.3 A choice treats the resistors as if they were in series (R_eq = 9.0 Ω)."
    },
    {
      id: "p2-06",
      unit: 2,
      difficulty: "Hard",
      question: "A 6.0 μF capacitor is charged to 20 V, disconnected from the battery, and then connected in parallel with an uncharged 3.0 μF capacitor, with like plates connected together. What is the final voltage across the combination?",
      choices: ["6.7 V", "20 V", "30 V", "13.3 V"],
      answer: 3,
      explanation: "The initial charge is Q = CΔV = (6.0 μF)(20 V) = 120 μC. With the battery disconnected, total charge is conserved; the final equivalent capacitance is 6.0 μF + 3.0 μF = 9.0 μF, so ΔV_f = 120 μC / 9.0 μF = 13.3 V. The 20 V choice incorrectly assumes the voltage stays the same while the charge spreads over more capacitance."
    },
    {
      id: "p2-07",
      unit: 3,
      difficulty: "Easy",
      question: "A proton moves horizontally to the right into a uniform magnetic field that points into the page. At the instant it enters the field, in what direction is the magnetic force on the proton?",
      choices: ["Toward the top of the page", "Toward the bottom of the page", "Into the page", "Out of the page"],
      answer: 0,
      explanation: "The magnetic force is F = qv × B. With v to the right and B into the page, the right-hand rule for a positive charge gives a force toward the top of the page. The force is perpendicular to both v and B, so it cannot point into or out of the page, and a negative charge would be deflected toward the bottom."
    },
    {
      id: "p2-08",
      unit: 3,
      difficulty: "Medium",
      question: "A circular loop with area 0.020 m² lies in a uniform 0.50 T magnetic field directed perpendicular to the plane of the loop. The field is reduced uniformly to zero in 0.10 s. What is the magnitude of the average induced emf in the loop?",
      choices: ["0.10 V", "0.010 V", "1.0 V", "10 V"],
      answer: 0,
      explanation: "Faraday's law gives |ε_avg| = |ΔΦ_B|/Δt = [(0.50 T)(0.020 m²)]/0.10 s = 0.10 V. The 0.010 V choice is numerically the change in flux, not the emf. The emf is larger because the change happens in only 0.10 s."
    },
    {
      id: "p2-09",
      unit: 3,
      difficulty: "Hard",
      question: "A conducting loop lies flat on a table. A bar magnet is held vertically above the loop with its north pole pointing down. The magnet is lowered toward the loop. As seen from above, what is the direction of the induced current in the loop?",
      choices: ["Clockwise", "Counterclockwise", "There is no induced current because the loop is not connected to a circuit", "The current alternates direction as the magnet moves down"],
      answer: 1,
      explanation: "The downward magnetic flux through the loop increases as the north pole approaches. By Lenz's law, the induced current must create an upward magnetic field inside the loop to oppose that increase. Seen from above, an upward field requires a counterclockwise current by the right-hand rule. An induced current appears in a closed loop even without a battery or external circuit."
    },
    {
      id: "p2-10",
      unit: 4,
      difficulty: "Medium",
      question: "Light travels from air (n = 1.00) into a glass block (n = 1.50) and strikes the surface at an angle of incidence of 30.0°. What is the angle of refraction in the glass?",
      choices: ["19.5°", "22.1°", "30.0°", "48.6°"],
      answer: 0,
      explanation: "Snell's law gives sin θ₂ = (n₁/n₂) sin θ₁ = (1.00/1.50) sin 30.0° = 0.333, so θ₂ = 19.5°. The 48.6° choice comes from multiplying by 1.50 instead of dividing, while 30.0° incorrectly assumes the ray does not bend. Light entering a denser medium bends toward the normal, so the angle must be less than 30.0°."
    },
    {
      id: "p2-11",
      unit: 4,
      difficulty: "Medium",
      question: "A metal surface has a work function of 2.0 eV. Light with photons of energy 5.0 eV strikes the surface. What is the maximum kinetic energy of the emitted photoelectrons?",
      choices: ["0 eV", "2.0 eV", "3.0 eV", "7.0 eV"],
      answer: 2,
      explanation: "The photoelectric equation gives K_max = E_photon − φ = 5.0 eV − 2.0 eV = 3.0 eV. The 7.0 eV choice incorrectly adds the work function to the photon energy. The 2.0 eV choice is the work function itself, which is the minimum energy needed to remove an electron, not its maximum kinetic energy."
    },
    {
      id: "p2-12",
      unit: 4,
      difficulty: "Easy",
      question: "A radioactive sample has a half-life of 8 days. What fraction of the original sample remains after 24 days?",
      choices: ["1/2", "1/4", "1/16", "1/8"],
      answer: 3,
      explanation: "24 days is 24/8 = 3 half-lives, so the remaining fraction is (1/2)³ = 1/8. The 1/4 choice would be correct after only 2 half-lives (16 days), and 1/2 would be correct after 8 days."
    }
  ];

  window.AP_QUESTION_BANKS["ap-physics-c-mechanics"] = [
    {
      id: "pcm-01",
      unit: 1,
      difficulty: "Easy",
      question: "A particle moves along the x-axis so that its position is x(t) = 3t² − 2t + 1, where x is in meters and t is in seconds. What is the instantaneous velocity at t = 2.0 s?",
      choices: ["4.0 m/s", "9.0 m/s", "10 m/s", "14 m/s"],
      answer: 2,
      explanation: "Velocity is the derivative of position: v(t) = dx/dt = 6t − 2. At t = 2.0 s, v = 6(2.0) − 2 = 10 m/s. The 4.0 m/s choice is the average velocity between t = 0 and t = 2.0 s, and 9.0 m/s is the position x(2.0), not the velocity."
    },
    {
      id: "pcm-02",
      unit: 1,
      difficulty: "Medium",
      question: "A block slides across a rough horizontal floor with initial speed v₀. The coefficient of kinetic friction between the block and the floor is μ_k. How far does the block travel before coming to rest?",
      choices: ["v₀²/(2μ_k g)", "v₀²/(μ_k g)", "v₀/(2μ_k g)", "μ_k v₀²/(2g)"],
      answer: 0,
      explanation: "The friction force has magnitude μ_k m g and does work −μ_k m g d. The work-energy theorem gives −μ_k m g d = 0 − ½m v₀², so d = v₀²/(2μ_k g), independent of mass. The v₀²/(μ_k g) choice is off by a factor of 2 because it does not include the ½ from kinetic energy."
    },
    {
      id: "pcm-03",
      unit: 1,
      difficulty: "Hard",
      question: "A particle moves in a circle of radius R with speed v(t) = kt, where k is a positive constant with units of m/s². What is the magnitude of the particle's total acceleration at time t?",
      choices: ["k", "k²t²/R", "k + k²t²/R", "k√(1 + k²t⁴/R²)"],
      answer: 3,
      explanation: "The tangential acceleration is a_t = dv/dt = k, and the centripetal acceleration is a_c = v²/R = k²t²/R. These components are perpendicular, so the total magnitude is √(k² + (k²t²/R)²) = k√(1 + k²t⁴/R²). Adding the magnitudes in the third choice ignores that the tangential and centripetal directions are perpendicular."
    },
    {
      id: "pcm-04",
      unit: 2,
      difficulty: "Medium",
      question: "A force F(x) = (4.0x + 2.0) N acts on an object as it moves along the x-axis from x = 0 to x = 3.0 m. What is the work done by this force?",
      choices: ["12 J", "24 J", "36 J", "42 J"],
      answer: 1,
      explanation: "For a variable force along the direction of motion, W = ∫F(x) dx = ∫₀³ (4.0x + 2.0) dx = [2.0x² + 2.0x]₀³ = 18 J + 6 J = 24 J. The 42 J choice comes from multiplying F(3.0) = 14 N by the 3.0 m distance as if the force were constant."
    },
    {
      id: "pcm-05",
      unit: 2,
      difficulty: "Easy",
      question: "A 0.20 kg ball moving horizontally at 10 m/s strikes a wall and rebounds horizontally at 8.0 m/s. What is the magnitude of the impulse delivered to the ball by the wall?",
      choices: ["0.40 N·s", "1.6 N·s", "2.0 N·s", "3.6 N·s"],
      answer: 3,
      explanation: "Taking the direction away from the wall as positive, the ball's velocity changes from −10 m/s to +8.0 m/s. The impulse magnitude is |Δp| = m|v_f − v_i| = (0.20 kg)(8.0 − (−10)) m/s = 3.6 N·s. The 0.40 N·s choice comes from subtracting the speeds (10 − 8.0) and ignoring the reversal of direction."
    },
    {
      id: "pcm-06",
      unit: 2,
      difficulty: "Hard",
      question: "A particle of mass m is attached to an ideal spring of spring constant k and oscillates on a frictionless horizontal surface with amplitude A. What is the average power delivered by the spring force during the first quarter of a cycle, as the particle moves from x = A to x = 0?",
      choices: ["½kA²", "(kA²/π)√(k/m)", "(2kA²/π)√(k/m)", "kA²√(k/m)"],
      answer: 1,
      explanation: "The spring does work W = ½kA² as the potential energy falls from ½kA² to zero. The time for this quarter cycle is T/4 = (π/2)√(m/k), so P_avg = W/t = (½kA²)/[(π/2)√(m/k)] = (kA²/π)√(k/m). The first choice is the work done, not the power; dividing by the time is required."
    },
    {
      id: "pcm-07",
      unit: 3,
      difficulty: "Easy",
      question: "A wheel starts from rest and has a constant angular acceleration of 2.0 rad/s². Through what angle does it turn in the first 3.0 s?",
      choices: ["3.0 rad", "6.0 rad", "9.0 rad", "18 rad"],
      answer: 2,
      explanation: "With ω₀ = 0, the rotational kinematics equation gives Δθ = ω₀t + ½αt² = ½(2.0 rad/s²)(3.0 s)² = 9.0 rad. The 18 rad choice comes from leaving out the factor of ½ in the equation."
    },
    {
      id: "pcm-08",
      unit: 3,
      difficulty: "Medium",
      question: "A solid cylinder of mass M and radius R has moment of inertia ½MR² about its central axis. What is its moment of inertia about an axis parallel to the central axis and tangent to the cylinder's curved surface?",
      choices: ["(3/2)MR²", "½MR²", "MR²", "2MR²"],
      answer: 0,
      explanation: "The parallel-axis theorem gives I = I_cm + Md², where d = R is the distance from the central axis to the tangent axis. Thus I = ½MR² + MR² = (3/2)MR². The MR² choice includes only the Md² term and forgets the moment of inertia about the center of mass."
    },
    {
      id: "pcm-09",
      unit: 3,
      difficulty: "Medium",
      question: "A child of mass m stands at rest at the rim of a stationary merry-go-round disk of mass 4m and radius R. The disk can rotate freely about its frictionless central axis. The child jumps off tangentially with speed v relative to the ground. What is the angular speed of the disk immediately after the jump?",
      choices: ["v/R", "v/(2R)", "v/(4R)", "2v/R"],
      answer: 1,
      explanation: "The disk's moment of inertia is I_disk = ½(4m)R² = 2mR². With the child initially at rest, total angular momentum about the center is zero; after the jump, 0 = mvR − I_diskω (taking the disk's rotation opposite the child's motion), so ω = mvR/(2mR²) = v/(2R). Treating the disk's moment of inertia as 4mR² instead of ½(4m)R² gives v/(4R)."
    },
    {
      id: "pcm-10",
      unit: 4,
      difficulty: "Easy",
      question: "A mass on an ideal spring has period T. If the mass is replaced by a block with four times the mass, while the spring stays the same, what is the new period?",
      choices: ["T/2", "T", "2T", "4T"],
      answer: 2,
      explanation: "For a mass-spring oscillator, T = 2π√(m/k), so the period is proportional to √m. Replacing m with 4m multiplies the period by √4 = 2, giving 2T. The 4T choice incorrectly assumes T is proportional to m rather than √m."
    },
    {
      id: "pcm-11",
      unit: 4,
      difficulty: "Medium",
      question: "A satellite moves in a circular orbit of radius r around Earth with orbital speed v. If the satellite is moved to a circular orbit of radius 4r, what is its new orbital speed?",
      choices: ["v/2", "v/4", "v", "2v"],
      answer: 0,
      explanation: "For a circular orbit, gravitational force supplies the centripetal acceleration: GMm/r² = mv²/r, so v = √(GM/r) and v ∝ 1/√r. Increasing the radius by a factor of 4 divides the speed by √4 = 2, giving v/2. The v/4 choice would be correct if speed were proportional to 1/r instead of 1/√r."
    },
    {
      id: "pcm-12",
      unit: 4,
      difficulty: "Hard",
      question: "A uniform thin rod of length L is pivoted about a frictionless horizontal axis through one end. The rod makes small oscillations about the vertical. What is the period of these oscillations?",
      choices: ["2π√(L/g)", "2π√(3L/(2g))", "2π√(L/(3g))", "2π√(2L/(3g))"],
      answer: 3,
      explanation: "This is a physical pendulum with I = (1/3)mL² about the pivot and center-of-mass distance d = L/2 from the pivot. Its period is T = 2π√(I/(mgd)) = 2π√[((1/3)mL²)/(mg(L/2))] = 2π√(2L/(3g)). Using d = L instead of L/2 gives 2π√(L/(3g)), and treating the rod as a simple pendulum of length L gives 2π√(L/g)."
    }
  ];
})();
