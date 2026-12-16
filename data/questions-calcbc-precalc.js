(function () {
  "use strict";
  window.AP_QUESTION_BANKS = window.AP_QUESTION_BANKS || {};

  window.AP_QUESTION_BANKS["ap-calculus-bc"] = [
    {
      id: "cbc-01",
      unit: 1,
      difficulty: "Easy",
      question: "What is lim_(x → 0) sin(3x)/x?",
      choices: ["0", "1/3", "1", "3"],
      answer: 3,
      explanation: "Since sin(3x) ≈ 3x for small x, the ratio sin(3x)/x is approximately 3, so the limit is 3. Equivalently, L'Hôpital's rule gives 3 cos(3x)/1 → 3. The value 1 comes from confusing this with lim_(x → 0) sin(x)/x."
    },
    {
      id: "cbc-02",
      unit: 1,
      difficulty: "Medium",
      question: "For the polar curve r = 2 + cos θ, what is the slope dy/dx at θ = π/2?",
      choices: ["1/2", "−1/2", "−1", "2"],
      answer: 0,
      explanation: "Using x = r cos θ and y = r sin θ, dy/dx = (r' sin θ + r cos θ)/(r' cos θ − r sin θ). At θ = π/2, r = 2 and r' = −sin θ = −1, so dy/dx = (−1·1 + 2·0)/(−1·0 − 2·1) = (−1)/(−2) = 1/2. The choice −1/2 drops one of the negative signs."
    },
    {
      id: "cbc-03",
      unit: 1,
      difficulty: "Hard",
      question: "A curve is defined parametrically by x = t² + 1 and y = t³ − 3t. What is d²y/dx² at t = 2?",
      choices: ["9/4", "15/16", "3/2", "15/32"],
      answer: 3,
      explanation: "First, dy/dx = (dy/dt)/(dx/dt) = (3t² − 3)/(2t). Differentiating with respect to t gives [6t(2t) − (3t² − 3)(2)]/(4t²) = (6t² + 6)/(4t²). Dividing by dx/dt = 2t gives d²y/dx² = (6t² + 6)/(8t³) = 3(t² + 1)/(4t³). At t = 2 this is 15/32. The value 9/4 is dy/dx rather than the second derivative."
    },
    {
      id: "cbc-04",
      unit: 2,
      difficulty: "Easy",
      question: "What is ∫ from 0 to 1 of x·e^(x²) dx?",
      choices: ["(e − 1)/2", "e − 1", "e/2", "(e² − 1)/2"],
      answer: 0,
      explanation: "Let u = x², so du = 2x dx and x dx = du/2. The integral becomes (1/2)∫ from 0 to 1 of e^u du = (1/2)(e − 1). The choice e − 1 forgets the factor of 1/2 from the substitution."
    },
    {
      id: "cbc-05",
      unit: 2,
      difficulty: "Medium",
      question: "What is ∫ from 1 to 2 of 1/(x(x + 1)) dx?",
      choices: ["ln(2/3)", "ln(3/4)", "ln(4/3)", "ln(3/2)"],
      answer: 2,
      explanation: "Decompose 1/(x(x + 1)) = 1/x − 1/(x + 1). An antiderivative is ln|x| − ln|x + 1| = ln|x/(x + 1)|. Evaluating from 1 to 2 gives ln(2/3) − ln(1/2) = ln(4/3). The choice ln(2/3) is the antiderivative value at the upper limit only."
    },
    {
      id: "cbc-06",
      unit: 2,
      difficulty: "Hard",
      question: "What is ∫ from 0 to π/2 of sin³x · cos²x dx?",
      choices: ["2/15", "1/5", "2/5", "8/15"],
      answer: 0,
      explanation: "Write sin³x cos²x = sin x(1 − cos²x)cos²x. With u = cos x and du = −sin x dx, the integral becomes ∫ from 0 to 1 of (u² − u⁴) du = 1/3 − 1/5 = 2/15. The choice 1/5 comes from using only the u⁴ term and missing the u² term."
    },
    {
      id: "cbc-07",
      unit: 3,
      difficulty: "Easy",
      question: "A particle moves in the plane with position vector r(t) = (t², t³) for t ≥ 0. What is its speed at t = 1?",
      choices: ["√5", "5", "√13", "13"],
      answer: 2,
      explanation: "Velocity is v(t) = r'(t) = (2t, 3t²), so at t = 1, v(1) = (2, 3). Speed is the magnitude |v(1)| = √(2² + 3²) = √13. The value 5 is the sum of the component magnitudes, not the magnitude of the vector."
    },
    {
      id: "cbc-08",
      unit: 3,
      difficulty: "Medium",
      question: "What is the area of the region enclosed by the polar curve r = 2 sin θ for 0 ≤ θ ≤ π?",
      choices: ["π/2", "π", "2π", "4π"],
      answer: 1,
      explanation: "The area is (1/2)∫ from 0 to π of (2 sin θ)² dθ = 2∫ from 0 to π of sin²θ dθ. Since ∫ from 0 to π of sin²θ dθ = π/2, the area is 2(π/2) = π. The curve is a circle of radius 1, which confirms the result."
    },
    {
      id: "cbc-09",
      unit: 3,
      difficulty: "Medium",
      question: "What is the length of the parametric curve x = 2t, y = (2/3)t^(3/2) from t = 0 to t = 5?",
      choices: ["10", "38/3", "14", "112/3"],
      answer: 1,
      explanation: "Here dx/dt = 2 and dy/dt = t^(1/2), so the speed is √(4 + t). The arc length is ∫ from 0 to 5 of √(4 + t) dt = (2/3)(4 + t)^(3/2) evaluated from 0 to 5, which gives (2/3)(27 − 8) = 38/3. The value 10 comes from using only the horizontal distance 2·5."
    },
    {
      id: "cbc-10",
      unit: 4,
      difficulty: "Easy",
      question: "What is the sum of the infinite geometric series ∑ from n = 0 to ∞ of 3(2/5)^n?",
      choices: ["3", "5", "15/2", "15/4"],
      answer: 1,
      explanation: "This geometric series has first term a = 3 and common ratio r = 2/5, so its sum is a/(1 − r) = 3/(1 − 2/5) = 3/(3/5) = 5. The choice 15/2 uses 1 − 2/5 = 2/5 by mistake."
    },
    {
      id: "cbc-11",
      unit: 4,
      difficulty: "Hard",
      question: "What is the interval of convergence of the power series ∑ from n = 1 to ∞ of (−1)^n (x − 1)^n / (n·2^n)?",
      choices: ["[−1, 3)", "(−1, 3)", "(−1, 3]", "[−1, 3]"],
      answer: 2,
      explanation: "The ratio test gives |x − 1|/2 < 1, so the radius of convergence is 2 and the open interval is (−1, 3). At x = 3 the series is ∑ (−1)^n/n, which converges by the alternating series test. At x = −1 the series is ∑ 1/n, the divergent harmonic series. Thus the interval is (−1, 3]."
    },
    {
      id: "cbc-12",
      unit: 4,
      difficulty: "Medium",
      question: "The alternating series ∑ from n = 1 to ∞ of (−1)^(n+1)/n⁴ is approximated by the sum of its first 4 terms. By the alternating series error bound, what is the maximum possible error of this approximation?",
      choices: ["1/256", "1/1024", "1/3125", "1/625"],
      answer: 3,
      explanation: "For a decreasing alternating series whose terms tend to zero, the error from truncating after the fourth term is at most the magnitude of the next term. The next term is the n = 5 term, whose magnitude is 1/5⁴ = 1/625. The value 1/256 uses the fourth term instead of the first omitted term."
    }
  ];

  window.AP_QUESTION_BANKS["ap-precalculus"] = [
    {
      id: "pc-01",
      unit: 1,
      difficulty: "Easy",
      question: "The polynomial p(x) = −2x³(x − 1)²(x + 4) has a zero at x = 1 of multiplicity 2. Which statement describes the graph of p at x = 1?",
      choices: ["It crosses the x-axis and changes sign.", "It touches the x-axis and turns around.", "It has a vertical asymptote at x = 1.", "It has a horizontal asymptote at x = 1."],
      answer: 1,
      explanation: "A zero of even multiplicity produces a graph that touches the x-axis and turns around at that zero. A zero of odd multiplicity would cross the axis. Asymptotes apply to rational functions, not to this polynomial."
    },
    {
      id: "pc-02",
      unit: 1,
      difficulty: "Medium",
      question: "Consider the rational function r(x) = (x² − 9)/(x² − x − 6). Which statement about its graph is true?",
      choices: ["Hole at x = 3; vertical asymptote at x = −2", "Hole at x = −2; vertical asymptote at x = 3", "Vertical asymptotes at x = 3 and x = −2; no hole", "Hole at x = 3; no vertical asymptotes"],
      answer: 0,
      explanation: "Factor to get r(x) = (x − 3)(x + 3)/((x − 3)(x + 2)). The factor x − 3 cancels, so there is a hole at x = 3. The factor x + 2 remains in the denominator, so x = −2 is a vertical asymptote. Treating both factors as vertical asymptotes ignores the cancellation."
    },
    {
      id: "pc-03",
      unit: 1,
      difficulty: "Hard",
      question: "What is the solution set of the inequality x³ − 4x > 0?",
      choices: ["(−∞, −2) ∪ (0, 2)", "(−2, 0) ∪ (2, ∞)", "(−∞, −2) ∪ (2, ∞)", "(−2, 2)"],
      answer: 1,
      explanation: "Factor: x³ − 4x = x(x − 2)(x + 2), with zeros at −2, 0, and 2. Testing a point in each interval shows the product is positive on (−2, 0) and on (2, ∞). The endpoints are not included because the inequality is strict."
    },
    {
      id: "pc-04",
      unit: 2,
      difficulty: "Easy",
      question: "For x > 0, which expression is equivalent to log₂(8x³)?",
      choices: ["3 + log₂ x", "3 log₂ x", "3 + 3 log₂ x", "9 log₂ x"],
      answer: 2,
      explanation: "Use the product and power properties of logarithms: log₂(8x³) = log₂ 8 + log₂(x³) = 3 + 3 log₂ x. The choice 3 log₂ x applies the power property to the 8 as well, which is incorrect."
    },
    {
      id: "pc-05",
      unit: 2,
      difficulty: "Medium",
      question: "What is the solution of 2^(x + 1) = 8^(x − 1)?",
      choices: ["2", "1", "4", "1/2"],
      answer: 0,
      explanation: "Rewrite 8 as 2³, so the equation becomes 2^(x + 1) = 2^(3x − 3). Equating exponents gives x + 1 = 3x − 3, so x = 2. Checking: 2³ = 8 and 8¹ = 8. The value 4 comes from a sign error when solving the exponent equation."
    },
    {
      id: "pc-06",
      unit: 2,
      difficulty: "Hard",
      question: "A radioactive substance has a half-life of 8 days. Which expression gives the number of days for the amount to fall to 10% of its initial value?",
      choices: ["log₂(10)/8", "8 log₁₀ 2", "10 log₂ 8", "8 log₂ 10"],
      answer: 3,
      explanation: "After t days, the fraction remaining is (1/2)^(t/8). Setting this equal to 0.1 gives 2^(t/8) = 10, so t/8 = log₂ 10 and t = 8 log₂ 10, about 26.6 days. Dividing by 8 instead of multiplying is the error that produces log₂(10)/8."
    },
    {
      id: "pc-07",
      unit: 3,
      difficulty: "Easy",
      question: "If sin θ = 3/5 and π/2 < θ < π, what is cos θ?",
      choices: ["4/5", "3/4", "−4/5", "−3/5"],
      answer: 2,
      explanation: "Use sin²θ + cos²θ = 1: cos²θ = 1 − 9/25 = 16/25, so cos θ = ±4/5. Because θ is in Quadrant II, cosine is negative, so cos θ = −4/5. The value 4/5 ignores the quadrant sign."
    },
    {
      id: "pc-08",
      unit: 3,
      difficulty: "Medium",
      question: "What are the amplitude, period, and midline of f(θ) = −3 sin(2(θ − π/4)) + 1?",
      choices: ["Amplitude 3, period π, midline y = 1", "Amplitude −3, period π, midline y = 1", "Amplitude 3, period 4π, midline y = 1", "Amplitude 3, period π, midline y = −1"],
      answer: 0,
      explanation: "The amplitude is |−3| = 3, the period is 2π/2 = π, and the vertical shift is +1, so the midline is y = 1. Amplitude is always nonnegative, so −3 is incorrect, and the phase shift π/4 does not change the period."
    },
    {
      id: "pc-09",
      unit: 3,
      difficulty: "Hard",
      question: "How many solutions does sin(2θ) = cos θ have for 0 ≤ θ < 2π?",
      choices: ["2", "3", "4", "5"],
      answer: 2,
      explanation: "Use sin(2θ) = 2 sin θ cos θ, so the equation becomes 2 sin θ cos θ − cos θ = 0, or cos θ(2 sin θ − 1) = 0. On 0 ≤ θ < 2π, cos θ = 0 gives π/2 and 3π/2, while sin θ = 1/2 gives π/6 and 5π/6. That is 4 solutions in total; dividing by cos θ would lose the two cosine solutions."
    },
    {
      id: "pc-10",
      unit: 4,
      difficulty: "Easy",
      question: "Let u = (2, −3) and v = (4, 1). What is the dot product u · v?",
      choices: ["−5", "5", "8", "11"],
      answer: 1,
      explanation: "The dot product is u · v = (2)(4) + (−3)(1) = 8 − 3 = 5. The value 11 comes from adding 8 and 3 instead of keeping the negative sign on −3."
    },
    {
      id: "pc-11",
      unit: 4,
      difficulty: "Medium",
      question: "What is the inverse of the matrix A = [[2, 1], [5, 3]]?",
      choices: ["[[3, 1], [−5, 2]]", "[[−3, 1], [5, −2]]", "[[2, −1], [−5, 3]]", "[[3, −1], [−5, 2]]"],
      answer: 3,
      explanation: "The determinant is (2)(3) − (1)(5) = 1. For a 2 × 2 matrix, A⁻¹ = (1/det(A))[[d, −b], [−c, a]], so A⁻¹ = [[3, −1], [−5, 2]]. The choice [[2, −1], [−5, 3]] keeps the original diagonal entries instead of swapping them."
    },
    {
      id: "pc-12",
      unit: 4,
      difficulty: "Medium",
      question: "For what value of k does the system kx + 2y = 4 and 3x + y = 7 have no solution?",
      choices: ["2", "3", "12", "6"],
      answer: 3,
      explanation: "The system has no solution when the lines are parallel and distinct. The coefficient determinant is (k)(1) − (2)(3) = k − 6, which is zero when k = 6. Then the first equation becomes 6x + 2y = 4, or 3x + y = 2, which is parallel to 3x + y = 7 and has no points in common with it."
    }
  ];
})();
