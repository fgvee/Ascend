(function () {
  "use strict";
  window.AP_QUESTION_BANKS = window.AP_QUESTION_BANKS || {};

  window.AP_QUESTION_BANKS["ap-biology"] = [
    {
      id: "bio-01",
      unit: 1,
      difficulty: "Easy",
      question: "Which property of water best explains why ice floats on liquid water?",
      choices: [
        "Water has a high specific heat capacity because of its many hydrogen bonds.",
        "In ice, water molecules form an open hydrogen-bonded lattice that is less dense than liquid water.",
        "Water molecules in ice have more kinetic energy than water molecules in the liquid state.",
        "Ice has a higher heat of vaporization than liquid water, so it stays at the surface."
      ],
      answer: 1,
      explanation: "In ice, hydrogen bonds lock water molecules into an open lattice with more space between molecules, so ice is less dense than liquid water and floats. High specific heat (A) explains water's resistance to temperature change, not floating, and molecules in ice have less, not more, kinetic energy (C)."
    },
    {
      id: "bio-02",
      unit: 1,
      difficulty: "Medium",
      question: "A plant cell has a solute potential of −0.6 MPa and a pressure potential of 0.3 MPa. It is placed in pure water at atmospheric pressure (water potential = 0 MPa). Assuming the cell wall stays intact, which statement best describes the cell's initial water potential and the direction of net water movement?",
      choices: [
        "The cell's water potential is −0.3 MPa, so water moves into the cell.",
        "The cell's water potential is −0.9 MPa, so water moves into the cell.",
        "The cell's water potential is −0.3 MPa, so water moves out of the cell.",
        "The cell's water potential is 0 MPa, so there is no net movement of water."
      ],
      answer: 0,
      explanation: "Water potential is Ψ = Ψs + Ψp = −0.6 MPa + 0.3 MPa = −0.3 MPa. Water moves from higher water potential (pure water, 0 MPa) to lower water potential (−0.3 MPa), so net water movement is into the cell. Choosing −0.9 MPa adds the pressure potential with the wrong sign."
    },
    {
      id: "bio-03",
      unit: 1,
      difficulty: "Easy",
      question: "A cell that secretes large amounts of digestive enzyme would be expected to contain especially abundant quantities of which combination of structures?",
      choices: [
        "Lysosomes, smooth endoplasmic reticulum, and peroxisomes",
        "Chloroplasts, central vacuole, and cell wall",
        "Rough endoplasmic reticulum, Golgi apparatus, and transport vesicles",
        "Nucleolus, centrioles, and contractile vacuoles"
      ],
      answer: 2,
      explanation: "Secretory proteins are made on ribosomes bound to the rough ER, processed and packaged in the Golgi apparatus, and carried to the plasma membrane in transport vesicles. Lysosomes break down material rather than export newly made proteins, and chloroplasts are not part of the secretory pathway."
    },
    {
      id: "bio-04",
      unit: 2,
      difficulty: "Easy",
      question: "A competitive inhibitor is added to an enzyme-catalyzed reaction. Which change is most likely to restore the reaction rate toward its uninhibited value?",
      choices: [
        "Decreasing the enzyme concentration",
        "Adding a noncompetitive inhibitor as well",
        "Increasing the substrate concentration",
        "Removing a cofactor that the enzyme requires"
      ],
      answer: 2,
      explanation: "A competitive inhibitor binds to the active site, so raising the substrate concentration makes substrate molecules more likely to occupy the active site first. Lowering enzyme concentration or removing an essential cofactor would slow the reaction further, and adding a noncompetitive inhibitor would also reduce activity."
    },
    {
      id: "bio-05",
      unit: 2,
      difficulty: "Hard",
      question: "A plant cell is illuminated, but a drug completely blocks the Calvin cycle. Which outcome is most likely in the short term?",
      choices: [
        "Oxygen production stops immediately because the light-dependent reactions require CO₂ directly.",
        "Glucose synthesis increases because ATP and NADPH are no longer being used.",
        "The cell switches to lactic acid fermentation, which fully replaces the Calvin cycle.",
        "ATP and NADPH accumulate, and oxygen production slows as ADP and NADP⁺ become scarce."
      ],
      answer: 3,
      explanation: "The Calvin cycle uses ATP and NADPH and regenerates ADP and NADP⁺, which the light-dependent reactions need as inputs. If the cycle stops, those carriers stay in their charged forms, so the light reactions slow and O₂ release decreases. CO₂ is used in the Calvin cycle, not directly in the light reactions, and plants do not use lactic acid fermentation to replace the Calvin cycle."
    },
    {
      id: "bio-06",
      unit: 2,
      difficulty: "Medium",
      question: "In a signal transduction pathway, one hormone molecule activates a receptor, which activates many G proteins, and each G protein activates adenylyl cyclase to make many cAMP molecules. What is the main advantage of this multistep design?",
      choices: [
        "It prevents the response from being turned off once the hormone is removed.",
        "It amplifies the signal, so a small amount of hormone can produce a large, rapid cellular response.",
        "It ensures that the hormone enters the cell and binds directly to DNA.",
        "It makes the response identical in every cell type, regardless of the receptors present."
      ],
      answer: 1,
      explanation: "Each step multiplies the number of active molecules, so a low hormone concentration can produce a large response quickly. The pathway does not make the response permanent; signaling pathways have mechanisms to shut off, and this hormone binds a receptor rather than entering the cell to bind DNA."
    },
    {
      id: "bio-07",
      unit: 3,
      difficulty: "Medium",
      question: "In a dihybrid cross AaBb × AaBb, the two genes assort independently. What fraction of the offspring are expected to be heterozygous at both loci (AaBb)?",
      choices: [
        "1/16",
        "1/8",
        "1/4",
        "1/2"
      ],
      answer: 2,
      explanation: "For each gene, Aa × Aa gives Aa with probability 1/2. Because the genes assort independently, the probability of being Aa at both loci is (1/2)(1/2) = 1/4. 1/16 would be the chance of a fully homozygous genotype such as AABB, and 1/2 is the chance of heterozygosity at just one locus."
    },
    {
      id: "bio-08",
      unit: 3,
      difficulty: "Medium",
      question: "A single-base substitution occurs in the promoter of a gene, outside the coding sequence. Which effect is most likely?",
      choices: [
        "The amount of mRNA transcribed from the gene may change because transcription factor binding can be affected.",
        "The amino acid sequence of the protein will always change at the site of the mutation.",
        "DNA polymerase will no longer be able to replicate the gene during S phase.",
        "The mRNA will be translated into protein at a faster rate because promoters are part of codons."
      ],
      answer: 0,
      explanation: "Promoters are regulatory DNA sequences where transcription factors and RNA polymerase assemble, so a change there can alter the transcription rate without changing the protein's coding sequence. Promoters are not translated into codons, and a promoter mutation does not by itself change the amino acid sequence or stop DNA replication."
    },
    {
      id: "bio-09",
      unit: 3,
      difficulty: "Hard",
      question: "A student transforms bacteria with a plasmid that carries an ampicillin-resistance gene and a functional lacZ gene. The student plates the bacteria on agar containing ampicillin and X-gal. Most colonies are blue, but a few are white. What is the best explanation for the white colonies?",
      choices: [
        "They lack the plasmid and survive because ampicillin breaks down on the plate.",
        "They carry the plasmid, but the ampicillin-resistance gene is disrupted, so they survive only without antibiotic.",
        "They have lost the ability to take up X-gal, so the colonies stay colorless even with an intact lacZ gene.",
        "They carry the plasmid, but their lacZ gene is disrupted, so they cannot cleave X-gal."
      ],
      answer: 3,
      explanation: "Growth on ampicillin shows that the cells contain a plasmid with a working ampicillin-resistance gene. White colonies indicate that lacZ is no longer functional, so the cells cannot cleave X-gal to form the blue product; this is typical when DNA is inserted into the lacZ gene. Cells without the plasmid would not grow on ampicillin."
    },
    {
      id: "bio-10",
      unit: 4,
      difficulty: "Easy",
      question: "A population of insects is sprayed with an insecticide year after year. Eventually, most insects in the population are resistant. Which statement best explains this change?",
      choices: [
        "The insecticide caused individual insects to mutate so that they could resist it.",
        "Insects with inherited resistance survived and reproduced more often, increasing resistance alleles in the population.",
        "The insects learned to avoid the insecticide and passed that learned behavior to their offspring.",
        "The insecticide was used so long that it became less toxic to every insect in the population."
      ],
      answer: 1,
      explanation: "Resistance alleles already exist in the population because of random mutation. The insecticide selects for insects that carry those alleles, so they survive and leave more offspring, raising the alleles' frequency over generations. Individual insects do not develop resistance on demand, and learned avoidance is not inherited in this way."
    },
    {
      id: "bio-11",
      unit: 4,
      difficulty: "Hard",
      question: "In a population at Hardy–Weinberg equilibrium, 16% of individuals express a recessive phenotype. What percentage of individuals are expected to be heterozygous?",
      choices: [
        "16%",
        "24%",
        "36%",
        "48%"
      ],
      answer: 3,
      explanation: "The recessive phenotype frequency is q² = 0.16, so q = 0.4 and p = 1 − 0.4 = 0.6. The heterozygous frequency is 2pq = 2(0.6)(0.4) = 0.48, or 48%. 36% is p², the expected frequency of homozygous dominant individuals."
    },
    {
      id: "bio-12",
      unit: 4,
      difficulty: "Medium",
      question: "In a terrestrial food chain, producers contain 50,000 kJ of energy. If 10% of the energy at each trophic level is transferred to the next level, how much energy is available to tertiary consumers?",
      choices: [
        "50 kJ",
        "500 kJ",
        "5,000 kJ",
        "50,000 kJ"
      ],
      answer: 0,
      explanation: "Energy passes from producers to primary consumers (5,000 kJ), to secondary consumers (500 kJ), and then to tertiary consumers (50 kJ). Each step keeps only 10% of the previous level, so most energy is lost as heat and used for metabolism."
    }
  ];

  window.AP_QUESTION_BANKS["ap-chemistry"] = [
    {
      id: "chem-01",
      unit: 1,
      difficulty: "Easy",
      question: "How many moles of oxygen atoms are in 0.50 mol of Al₂(SO₄)₃?",
      choices: [
        "1.5 mol",
        "2.0 mol",
        "4.5 mol",
        "6.0 mol"
      ],
      answer: 3,
      explanation: "Each formula unit contains 12 oxygen atoms (4 per sulfate group × 3 sulfate groups), so 0.50 mol of the compound contains 0.50 × 12 = 6.0 mol of O atoms. Answering 2.0 mol counts only the four oxygen atoms in one sulfate group and ignores the three sulfate groups."
    },
    {
      id: "chem-02",
      unit: 1,
      difficulty: "Medium",
      question: "Four species each have 10 electrons: Mg²⁺, F⁻, Ne, and Na⁺. Which species has the largest atomic or ionic radius?",
      choices: [
        "Mg²⁺",
        "F⁻",
        "Ne",
        "Na⁺"
      ],
      answer: 1,
      explanation: "For isoelectronic species, radius decreases as nuclear charge increases because the same number of electrons is pulled inward more strongly. F⁻ has the smallest nuclear charge (Z = 9), so its electrons are held least tightly and it has the largest radius; Mg²⁺ has Z = 12 and is the smallest."
    },
    {
      id: "chem-03",
      unit: 1,
      difficulty: "Medium",
      question: "The normal boiling points of the group 16 hydrides are H₂O 100 °C, H₂S −60 °C, H₂Se −41 °C, and H₂Te −2 °C. Which statement best explains why water's boiling point is so much higher than the others?",
      choices: [
        "Each water molecule can form an extensive hydrogen-bonded network, while the other hydrides rely mainly on weaker dipole–dipole and dispersion forces.",
        "Water has much stronger London dispersion forces than the other hydrides because its molecules are so small.",
        "Water has a linear geometry that maximizes its dipole moment and allows tighter packing than the other hydrides.",
        "The covalent O–H bonds are much stronger than the S–H, Se–H, and Te–H bonds, so water needs more energy to boil."
      ],
      answer: 0,
      explanation: "Water has two O–H bonds and two lone pairs, so each molecule can form up to four hydrogen bonds, creating a strong, extensive network. The other hydrides are not hydrogen-bonded to the same extent; their boiling points rise down the group as London dispersion forces increase, but stay far below water's. Boiling point depends on intermolecular forces, not on the strength of covalent bonds, and water is bent, not linear."
    },
    {
      id: "chem-04",
      unit: 2,
      difficulty: "Medium",
      question: "For the reaction N₂(g) + 3 H₂(g) → 2 NH₃(g), 2.0 mol N₂ is mixed with 5.0 mol H₂. Which reactant is limiting, and how many moles of NH₃ can form?",
      choices: [
        "N₂; 4.0 mol NH₃",
        "H₂; 3.3 mol NH₃",
        "H₂; 5.0 mol NH₃",
        "N₂; 5.0 mol NH₃"
      ],
      answer: 1,
      explanation: "2.0 mol N₂ would require 6.0 mol H₂, but only 5.0 mol H₂ is present, so H₂ is limiting. The stoichiometric ratio is 2 mol NH₃ per 3 mol H₂, giving 5.0 × (2/3) = 3.3 mol NH₃; using all of the N₂ would incorrectly give 4.0 mol."
    },
    {
      id: "chem-05",
      unit: 2,
      difficulty: "Easy",
      question: "Which equation is the correct net ionic equation for the reaction between aqueous silver nitrate, AgNO₃, and aqueous sodium chloride, NaCl?",
      choices: [
        "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
        "Ag⁺(aq) + Na⁺(aq) → AgNa(s)",
        "AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)",
        "Na⁺(aq) + NO₃⁻(aq) → NaNO₃(s)"
      ],
      answer: 0,
      explanation: "Silver chloride is insoluble and precipitates, while Na⁺ and NO₃⁻ remain dissolved as spectator ions and are omitted from the net ionic equation. The equation in (C) is the complete molecular equation, not the net ionic equation, and sodium nitrate is soluble, so (D) is incorrect."
    },
    {
      id: "chem-06",
      unit: 2,
      difficulty: "Medium",
      question: "A 25.0 mL sample of HCl solution is titrated with 0.100 M NaOH. The equivalence point is reached after 20.0 mL of NaOH is added. What is the molarity of the HCl solution?",
      choices: [
        "0.0400 M",
        "0.0500 M",
        "0.0800 M",
        "0.125 M"
      ],
      answer: 2,
      explanation: "Moles of NaOH = (0.100 mol/L)(0.0200 L) = 0.00200 mol. HCl reacts with NaOH in a 1:1 ratio, so 0.00200 mol HCl was in 0.0250 L, giving [HCl] = 0.00200/0.0250 = 0.0800 M. Using the volumes in the wrong ratio gives 0.125 M."
    },
    {
      id: "chem-07",
      unit: 3,
      difficulty: "Hard",
      question: "For the reaction A + B → products, the initial rate was measured at three sets of concentrations. Experiment 1: [A] = 0.10 M, [B] = 0.10 M, rate = 2.0 × 10⁻⁴ M/s; Experiment 2: [A] = 0.20 M, [B] = 0.10 M, rate = 8.0 × 10⁻⁴ M/s; Experiment 3: [A] = 0.10 M, [B] = 0.20 M, rate = 4.0 × 10⁻⁴ M/s. What is the value of the rate constant k?",
      choices: [
        "0.020 M⁻² s⁻¹",
        "0.20 M⁻² s⁻¹",
        "2.0 M⁻² s⁻¹",
        "20 M⁻² s⁻¹"
      ],
      answer: 1,
      explanation: "Doubling [A] at constant [B] quadruples the rate, so the reaction is second order in A; doubling [B] at constant [A] doubles the rate, so it is first order in B. Thus rate = k[A]²[B], and k = (2.0 × 10⁻⁴)/(0.10² × 0.10) = 0.20 M⁻² s⁻¹."
    },
    {
      id: "chem-08",
      unit: 3,
      difficulty: "Medium",
      question: "Use the bond enthalpies H–H = 436 kJ/mol, Cl–Cl = 243 kJ/mol, and H–Cl = 431 kJ/mol to estimate ΔH for H₂(g) + Cl₂(g) → 2 HCl(g).",
      choices: [
        "−248 kJ",
        "+248 kJ",
        "−183 kJ",
        "−862 kJ"
      ],
      answer: 2,
      explanation: "Bonds broken: 436 + 243 = 679 kJ. Bonds formed: 2 × 431 = 862 kJ. ΔH = energy absorbed − energy released = 679 − 862 = −183 kJ, so the reaction is exothermic. −862 kJ counts only the bonds formed, and −248 kJ forgets to double the H–Cl bond."
    },
    {
      id: "chem-09",
      unit: 3,
      difficulty: "Hard",
      question: "For a particular reaction, ΔH° = +25 kJ/mol and ΔS° = +100 J/(mol·K). Assuming these values are nearly constant with temperature, at what temperatures is the reaction spontaneous under standard conditions?",
      choices: [
        "Above 250 K",
        "Below 250 K",
        "At all temperatures",
        "At no temperature"
      ],
      answer: 0,
      explanation: "Use ΔG° = ΔH° − TΔS°. Convert ΔS° to 0.100 kJ/(mol·K) and set ΔG° < 0: 25 − 0.100T < 0, so T > 250 K. The positive ΔH resists spontaneity, while the positive ΔS drives it only once TΔS is large enough to outweigh ΔH."
    },
    {
      id: "chem-10",
      unit: 4,
      difficulty: "Easy",
      question: "For the equilibrium 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), ΔH° = −198 kJ/mol. Which change will shift the equilibrium toward more SO₃?",
      choices: [
        "Increasing the temperature",
        "Decreasing the pressure by expanding the container",
        "Adding a catalyst",
        "Adding O₂ while keeping the temperature constant"
      ],
      answer: 3,
      explanation: "Adding O₂ increases a reactant concentration, so the system shifts to the right to consume some of it and form more SO₃. The forward reaction is exothermic (so heating shifts it left) and reduces the number of gas molecules (so lowering pressure shifts it left); a catalyst speeds both directions equally and does not change the equilibrium position."
    },
    {
      id: "chem-11",
      unit: 4,
      difficulty: "Hard",
      question: "At a certain temperature, Kc = 4.0 for N₂O₄(g) ⇌ 2 NO₂(g). If 1.00 mol of N₂O₄ is placed in a 1.00 L container and allowed to reach equilibrium, what is [NO₂] at equilibrium?",
      choices: [
        "0.62 M",
        "1.00 M",
        "1.24 M",
        "2.00 M"
      ],
      answer: 2,
      explanation: "Let [NO₂] = x at equilibrium; then [N₂O₄] = 1.00 − x/2. Substitute into Kc = [NO₂]²/[N₂O₄]: x²/(1.00 − x/2) = 4.0, which rearranges to x² + 2x − 4 = 0. The positive root is x = (−2 + √20)/2 ≈ 1.24 M, so [NO₂] ≈ 1.24 M; 2.00 M would be the result if all N₂O₄ dissociated."
    },
    {
      id: "chem-12",
      unit: 4,
      difficulty: "Easy",
      question: "A buffer contains 0.10 M acetic acid (CH₃COOH) and 0.20 M sodium acetate (CH₃COO⁻). If the pKa of acetic acid is 4.76, what is the pH of the buffer?",
      choices: [
        "4.16",
        "4.46",
        "4.76",
        "5.06"
      ],
      answer: 3,
      explanation: "Use the Henderson–Hasselbalch equation: pH = pKa + log([A⁻]/[HA]) = 4.76 + log(0.20/0.10) = 4.76 + 0.30 = 5.06. Using the inverse ratio gives 4.46, and 4.76 would be correct only if the two concentrations were equal."
    }
  ];
})();
