
'use strict';
const $ = s=>document.querySelector(s);
const root=$('#app'), modal=$('#modal'), papers=window.papers;

// Replacement content only. Keep paper IDs, question order and answer keys stable.
const restoredQuestions={"281q33":{"text":"Two circular discs, each of radius 10 cm and mass 600 g, are joined at their centres by a 30 cm rod of mass 600 g. The axis AB is 10 cm from the centre of the left disc and 20 cm from the centre of the right disc.~{pic}~A torque of 43 × 10⁵ dyne·cm is applied between the discs. Find the angular acceleration of the assembly about AB in rad s⁻².","options":["11","27","22","100"],"image":"data:image/jpeg;base64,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","solutionScan":null,"steps":["Work in centimetres and grams. Each disc rotates about an axis parallel to a diameter. Its moment of inertia about its own diameter is ⟦mR²¦4⟧.","Apply the parallel-axis theorem to the two discs. Their contributions are 600 × (25 + 100) = 75,000 g·cm² and 600 × (25 + 400) = 255,000 g·cm².","The rod centre is 5 cm from AB. Its contribution is ⟦600 × 30²¦12⟧ + 600 × 5² = 60,000 g·cm².","Add the three contributions to obtain I = 390,000 g·cm². Therefore α = ⟦τ¦I⟧ = ⟦43 × 10⁵¦390,000⟧ ≈ 11 rad s⁻²."]},"221q23":{"text":"Let α = ⟦−1 + i√3¦2⟧, β = ⟦−1 − i√3¦2⟧ and i = √(−1). Find m if~(7 − 7α + 9β)²⁰ + (9 + 7α − 7β)²⁰ + (−7 + 9α + 7β)²⁰ + (14 + 7α + 7β)²⁰ = m¹⁰.","options":[]},"231q16":{"text":"Let α and β be the maximum and minimum values, respectively, of the following function for θ ∈ ℝ.~f(θ) = 4[sin⁴(7π/2 − θ) + sin⁴(11π + θ)] − 2[sin⁶(3π/2 − θ) + sin⁶(9π − θ)].~Find α + 2β.","options":["3","4","5","6"]},"242q23":{"text":"How many values of x in [0°, 180°] satisfy the following equation?~tan(x + 100°) = tan(x + 50°) tan x tan(x − 50°)","options":[]},"242q43":{"text":"Light incident on a metal produces photoelectrons with stopping potential 3.2 V. When the wavelength is doubled, the stopping potential falls to 0.7 V. Find the original wavelength in metres.~Use h = 6.63 × 10⁻³⁴ J·s, e = 1.6 × 10⁻¹⁹ C and c = 3 × 10⁸ m s⁻¹.","options":["2.5 × 10⁻⁷","2.2 × 10⁻⁸","2.9 × 10⁻⁸","3.1 × 10⁻⁷"]},"242q53":{"text":"Choose the increasing order of wavelengths of light absorbed by these complexes.~I. [Co(NH₃)₆]³⁺~II. [Co(H₂O)₆]³⁺~III. [Co(CN)₆]³⁻~IV. [Co(NH₃)₅(H₂O)]³⁺~V. [CoF₆]³⁻","options":["III < IV < I < II < V","III < I < II < IV < V","III < I < IV < V < II","III < I < IV < II < V"]},"242q55":{"text":"In a closed container of volume V at temperature T, the equilibrium P₂(g) + Q₂(g) ⇌ 2PQ(g) contains 2 mol each of P₂, Q₂ and PQ. One mole each of P₂ and Q₂ is added at the same temperature and volume. Find the amounts in moles of P₂, Q₂ and PQ, respectively, at the new equilibrium.","options":["1.66, 1.66, 1.66","1.21, 2.24, 1.56","2.56, 1.62, 2.24","2.67, 2.67, 2.67"]},"281q8":{"text":"Let a, b and c be unit vectors satisfying~|a − b|² + |b − c|² + |c − a|² = 9~and |2a + kb + kc| = 3.~Find the positive value of k.","options":["3","4","6","5"]},"281q10":{"text":"Let A, B and C be real 2 × 2 matrices satisfying B = (I + A)⁻¹ and A + C = I. The first row of BC is (1, −5) and the second row is (−1, 2). If CB(x₁, x₂)ᵀ = (12, −6)ᵀ, find x₁ + x₂.","options":["−2","0","4","2"]},"281q49":{"text":"A particle in simple harmonic motion with period T and amplitude A has displacement x(t) = A sin ωt. Its potential energy first reaches a maximum at t = ⟦T¦2β⟧. Find β.","options":[]},"421q8":{"text":"The following grouped data have mean 21.~{table}~Which equation has k as a root?","options":["2x² − 23x − 10 = 0","4x² − 35x + 24 = 0","2x² − 19x − 10 = 0","2x² − 35x + 98 = 0"],"table":[["Class","Frequency"],["5–10","2"],["10–15","k"],["15–20","28"],["20–25","54"],["25–30","k + 1"],["30–35","5"]]},"451q41":{"text":"Light of wavelength 331 nm produces photoelectrons with stopping potential 0.2 V. If the work function of the metal is α × 10⁻¹⁹ J, find α.~Take h = 6.62 × 10⁻³⁴ J·s, e = 1.6 × 10⁻¹⁹ C and c = 3 × 10⁸ m s⁻¹.","options":["3.68","4.68","5.68","2.68"]},"451q71":{"text":"Consider BrF₅, XeF₅⁻, BF₄⁻, ICl₄⁻, XeF₄, SF₄, NH₄⁺, ClF₃, XeF₂ and ICl₂⁻. How many of these species have an sp³d hybridised central atom?","options":[]},"461q11":{"text":"The hyperbola ⟦x²¦a²⟧ − ⟦y²¦b²⟧ = 1 passes through (6, 4√3). Its eccentricity e satisfies 15(e² + 1) = 34e. Find the length of the latus rectum of the hyperbola~⟦x²¦b²⟧ − ⟦y²¦2(a² + 1)⟧ = 1.","options":["10","20","25","30"]},"461q16":{"text":"A line L is perpendicular to both of the following lines.~L₁  ⟦x + 1¦3⟧ = ⟦y + 3¦5⟧ = ⟦z + 5¦7⟧~L₂  ⟦x − 2¦1⟧ = ⟦y − 4¦4⟧ = ⟦z − 6¦7⟧~Let θ be the acute angle between L and the line~⟦x − 8/7¦2⟧ = ⟦y − 4/7¦1⟧ = ⟦z¦2⟧.~Find tan θ.","options":["⟦3√2¦2⟧","⟦5√2¦2⟧","⟦5√2¦3⟧","⟦4√2¦3⟧"]},"461q24":{"text":"Let α > β > 0 and define~f(θ) = α tan²θ + β cot²θ~g(θ) = α sin²θ + β cos²θ.~The minimum of f for 0 < θ < π/2 equals the maximum of g for 0 < θ < π. A geometric progression has first term ⟦α¦2β⟧ and common ratio ⟦2β¦α⟧. Its first ten terms sum to ⟦m¦n⟧ in lowest terms. Find m + n.","options":[]},"462q53":{"text":"Statement I. Three of SO₂, SO₃, SF₄, SF₆ and H₂S have a central sulphur atom that does not obey the octet rule.~Statement II. Exactly one of the sets below contains only molecules with one lone pair on the central atom.~[H₂O, ClF₃, SF₄]~[NH₃, BrF₅, SF₄]~[BrF₅, ClF₃, XeF₄]~[XeF₄, ClF₃, H₂O]~Choose the correct option.","options":["Both statements are true.","Both statements are false.","Statement I is true and II is false.","Statement I is false and II is true."]},"482q60":{"text":"Statement I. In three of these pairs, both ions are coloured in aqueous solution.~[Ti⁴⁺, V²⁺], [V²⁺, Mn²⁺], [Mn²⁺, Fe³⁺], [V²⁺, Cr²⁺]~Statement II. In three of these pairs, both ions are diamagnetic.~[La³⁺, Yb²⁺], [Lu³⁺, Ce⁴⁺], [Ac³⁺, Lr³⁺]~Choose the correct option.","options":["Both statements are correct.","Both statements are incorrect.","Statement I is correct and II is incorrect.","Statement I is incorrect and II is correct."]}};
for(const pp of papers){
 if(!Array.isArray(pp?.questions))continue;
 for(const q of pp.questions){
  if(!q?.scan)continue;
  if(q.scan==='281q4')delete q.note;
  if(Object.hasOwn(restoredQuestions,q.scan)){
   Object.assign(q,restoredQuestions[q.scan]);
   delete q.scan;
   delete q.note;
  }
 }
}
// Retain the original searchable strings and render explicit fraction boundaries.
const formattedRules=new Map();
for(const [key,pretty] of Object.entries({"stat":"μ = ⟦Σfx¦Σf⟧ • σ² = ⟦Σfx²¦Σf⟧ − μ² • MD(a) = ⟦Σf∣x − a∣¦Σf⟧ • Var(aX+b) = a²Var(X).","inv":"sin⁻¹x + cos⁻¹x = ⟦π¦2⟧ • tan(A+B) = ⟦(tan A + tan B)¦(1 − tan A tan B)⟧. For tan⁻¹, return to (−⟦π¦2⟧, ⟦π¦2⟧) before comparing.","ell":"⟦x²¦a²⟧ + ⟦y²¦b²⟧ = 1, a ≥ b • c² = a² − b² • e = ⟦c¦a⟧ • latus rectum ⟦2b²¦a⟧ • sum of focal distances 2a.","hyp":"⟦x²¦a²⟧ − ⟦y²¦b²⟧ = 1 • e² = 1 + ⟦b²¦a²⟧ • latus rectum ⟦2b²¦a⟧ • asymptotes y = ±⟦bx¦a⟧ • absolute focal distance difference 2a.","rel":"On n elements there are 2^{n²} relations, of which 2^{⟦n(n+1)¦2⟧} are symmetric. Equivalence needs reflexivity, symmetry and transitivity. To complete symmetry add each missing reverse pair.","vec":"a · b = ∣a∣∣b∣cos θ • scalar projection on b = ⟦a · b¦∣b∣⟧ • ∣a × b∣ = ∣a∣∣b∣sin θ • a × (b × c) = b(a · c) − c(a · b).","line":"r = a + td • foot from P has t = ⟦(P − a) · d¦∣d∣²⟧ • image = 2 × foot − P • skew-line distance = ⟦∣(b − a) · (d × e)∣¦∣d × e∣⟧.","lin":"Point-to-line distance = ⟦∣ax₀ + by₀ + c∣¦√(a² + b²)⟧ • segment midpoint = ⟦(P + Q)¦2⟧ • perpendicular slopes multiply to −1 when finite.","quad":"For ax² + bx + c, sum = −⟦b¦a⟧, product = ⟦c¦a⟧, D = b² − 4ac. Split absolute values at sign changes and check every root in its interval.","log":"logₐb = ⟦ln b¦ln a⟧ • logₐ(bc) = logₐb + logₐc • a > 0, a ≠ 1, b > 0. An inequality reverses for 0 < a < 1.","mat":"A⁻¹ = ⟦adj A¦det A⟧ • det(kA) = kⁿ det A for n × n matrices • det(AB) = det A det B • (AB)ᵀ = BᵀAᵀ.","seq":"AP sum = ⟦n[2a + (n − 1)d]¦2⟧ • GP sum = ⟦a(1 − rⁿ)¦(1 − r)⟧ • infinite GP = ⟦a¦(1 − r)⟧ if ∣r∣ < 1 • aₙ = Sₙ − Sₙ₋₁.","count":"nPr = ⟦n!¦(n − r)!⟧ • nCr = ⟦nPr¦r!⟧ • repeat counts divide by factorials • positive splits of n into k parts = C(n − 1,k − 1) • exponent of prime p in n! = Σ⌊⟦n¦pᵏ⟧⌋, k ≥ 1.","prob":"P(A∣B) = ⟦P(A ∩ B)¦P(B)⟧ • P(A) = ΣP(A∣Bᵢ)P(Bᵢ) over a partition • E(X) = Σxp(x) • Var(X) = E(X²) − E(X)².","lim":"As x → 0, ⟦sin x¦x⟧ → 1, ⟦(1 − cos x)¦x²⟧ → ⟦1¦2⟧, ⟦ln(1 + x)¦x⟧ → 1 and ⟦(eˣ − 1)¦x⟧ → 1. Angles are in radians.","cont":"Continuity at a needs left limit = right limit = f(a). For differentiability compare both limits of ⟦(f(a+h) − f(a))¦h⟧.","diff":"(fg)′ = f′g + fg′ • (f ∘ g)′ = f′(g)g′ • (ln f)′ = ⟦f′¦f⟧ • (tan⁻¹x)′ = ⟦1¦(1 + x²)⟧ • (sin⁻¹x)′ = ⟦1¦√(1 − x²)⟧.","int":"∫u dv = uv − ∫v du • ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx • ⟦d¦dx⟧ ∫ₐˣ f(t)dt = f(x) for continuous f • ∫⟦f′¦f⟧ dx = ln∣f∣ + C.","area":"A = ∫ₐᵇ ∣f(x) − g(x)∣ dx. Split at intersections. A circular segment with angle θ in radians has area ⟦r²(θ − sin θ)¦2⟧.","de":"For y′ + Py = Q use I = exp(∫P dx), then yI = ∫QI dx + C. For y′ = f(x)g(y), integrate ⟦dy¦g(y)⟧ and check constant solutions.","kin":"Constant a gives v = u + at, s = ut + ⟦at²¦2⟧, v² = u² + 2as. Level-ground projectile range = ⟦u²sin 2θ¦g⟧, height = ⟦u²sin²θ¦(2g)⟧. Relative velocity = v₁ − v₂.","exp":"Vernier LC = 1 MSD − 1 VSD for a direct vernier • screw LC = ⟦pitch¦divisions⟧ • corrected reading = observed − zero error • for xᵃyᵇ add ∣a∣⟦Δx¦x⟧ + ∣b∣⟦Δy¦y⟧ for maximum fractional error.","circ":"aᵣ = ⟦v²¦r⟧ = ω²r • v = ωr • radial force sum = ⟦mv²¦r⟧ • minimum top speed for a taut string in a vertical circle = √(gr).","mom":"Impulse = Δp • Σp remains constant for zero external impulse • xcm = ⟦Σmx¦Σm⟧ • relative speed of separation = e × approach speed along the collision normal.","work":"W = ∫F · dr = ΔK for net force • K = ⟦mv²¦2⟧ • spring energy = ⟦kx²¦2⟧ • P = F · v • conservative force Fₓ = −⟦dU¦dx⟧.","rot":"τ = Iα • L = Iω about a fixed principal axis • K = ⟦Iω²¦2⟧ • I = Icm + Md² • disc ⟦MR²¦2⟧ • solid sphere ⟦2MR²¦5⟧ • rod through centre ⟦ML²¦12⟧ • rolling v = ωR.","grav":"F = ⟦GMm¦r²⟧ • V = −⟦GM¦r⟧ • circular speed = √(⟦GM¦r⟧) • escape speed = √(⟦2GM¦r⟧) • orbital period² = ⟦4π²r³¦(GM)⟧.","elas":"Stress = ⟦F¦A⟧ • strain = ⟦ΔL¦L⟧ • Young modulus Y = ⟦FL¦(AΔL)⟧ • elastic energy density = ⟦stress × strain¦2⟧ • fully constrained thermal stress magnitude = Yα∣ΔT∣.","fluid":"P = P₀ + ρgh • buoyancy = ρVg • Stokes drag = 6πηrv • terminal speed = ⟦2r²(ρₛ − ρ)g¦(9η)⟧ • Bernoulli P + ⟦ρv²¦2⟧ + ρgh = constant along an ideal streamline.","surf":"Drop excess pressure = ⟦2S¦r⟧ • soap bubble = ⟦4S¦r⟧ • capillary rise = ⟦2S cos θ¦(ρgr)⟧ • surface work = SΔA, counting both bubble surfaces.","temp":"Q = mcΔT • latent heat Q = mL • conduction rate = ⟦kAΔT¦L⟧ • ΔL = αLΔT • isotropic volume coefficient ≈ 3α.","gas":"PV = nRT = NkBT • vᵣₘₛ = √(⟦3RT¦M⟧) • mean translational energy = ⟦3kBT¦2⟧ • mean free path = ⟦V¦(√2 πd²N)⟧. Use kelvin.","heat":"Heat supplied Q = ΔU + work by gas • W = ∫P dV • ΔU = nCᵥΔT • Cₚ − Cᵥ = R for molar heat capacities • reversible adiabatic PVᵞ constant • isothermal W = nRT ln(⟦V₂¦V₁⟧).","shm":"a = −ω²x • v² = ω²(A² − x²) • T = 2π√(⟦m¦k⟧) • small-angle pendulum T = 2π√(⟦L¦g⟧) • E = ⟦kA²¦2⟧.","wave":"v = fλ • string speed = √(⟦T¦μ⟧) • open pipe fₙ = ⟦nv¦(2L)⟧ • one end closed fₙ = ⟦(2n − 1)v¦(4L)⟧ • beats = ∣f₁ − f₂∣ • gas speed = √(⟦γRT¦M⟧).","field":"E = ⟦kq¦r²⟧ radially • V = ⟦kq¦r⟧ • Eₓ = −⟦dV¦dx⟧ • U = ⟦kq₁q₂¦r⟧ • flux through closed surface = ⟦Qinside¦ε₀⟧ • dipole field magnitudes far away are ⟦2kp¦r³⟧ axial and ⟦kp¦r³⟧ equatorial.","cap":"C = ⟦Q¦V⟧ = ⟦εA¦d⟧ • U = ⟦CV²¦2⟧ = ⟦Q²¦(2C)⟧ • parallel capacitances add • series reciprocals add • slab effective gap = d − t + ⟦t¦K⟧.","res":"V = IR • R = ⟦ρL¦A⟧ • P = VI = I²R • I = neAvd • terminal V = ε − Ir on discharge • balanced bridge ⟦P¦Q⟧ = ⟦R¦S⟧ • potentiometer ⟦ε₁¦ε₂⟧ = ⟦l₁¦l₂⟧.","mag":"F = q(v × B) • r = ⟦mv⊥¦(∣q∣B)⟧ • straight wire B = ⟦μ₀I¦(2πr)⟧ • N-turn circular loop centre B = ⟦μ₀NI¦(2R)⟧ • long solenoid B = μ₀nI • torque = m × B.","ind":"Φ = BA cos θ • ε = −N ⟦dΦ¦dt⟧ • motional EMF Blv for perpendicular geometry • ε = −L ⟦dI¦dt⟧ • energy = ⟦LI²¦2⟧.","ac":"RMS = √⟨i²⟩ • sinusoidal Iᵣₘₛ = ⟦I₀¦√2⟧ • Xᴸ = ωL • Xᶜ = ⟦1¦(ωC)⟧ • Z² = R² + (Xᴸ − Xᶜ)² • f₀ = ⟦1¦(2π√(LC))⟧.","em":"v = ⟦1¦√(με)⟧ • ⟦E₀¦B₀⟧ = v • intensity in vacuum = ⟦ε₀cE₀²¦2⟧ • direction follows E × B • c = fλ in vacuum.","lens":"n₁sin i = n₂sin r • thin lens ⟦1¦f⟧ = ⟦1¦v⟧ − ⟦1¦u⟧ • m = ⟦v¦u⟧ • P = ⟦1¦f⟧ in metres • sin C = ⟦n₂¦n₁⟧ for n₁ > n₂ • prism n = ⟦sin(½(A + δmin))¦sin(½A)⟧.","ydse":"Fringe width β = ⟦λD¦d⟧ • bright path difference nλ • dark (n+½)λ • Malus I = I₀cos²θ • Brewster tan i = ⟦n₂¦n₁⟧.","diffr":"Minima at a sin θ = mλ for nonzero integer m. Central width ≈ ⟦2Dλ¦a⟧ for small angles.","photo":"E = hf = ⟦hc¦λ⟧ • photons per second = ⟦Pλ¦(hc)⟧ • Kmax = hf − φ = eVₛ • λ = ⟦h¦p⟧ = ⟦h¦√(2m∣q∣V)⟧ for acceleration from rest.","bohr":"Eₙ = −⟦13.6 Z²¦n²⟧ eV • rₙ = ⟦a₀n²¦Z⟧ • ⟦1¦λ⟧ = RZ²(⟦1¦nf²⟧ − ⟦1¦ni²⟧) for emission. Lyman ends at 1, Balmer at 2.","nuc":"R = R₀A^{⟦1¦3⟧} • binding energy = Δmc² • 1 u ≈ 931.5 MeV c⁻² • N = N₀e^{−λt} • half-life = ⟦ln 2¦λ⟧. Isobars share mass number.","logic":"Forward ideal diode conducts, reverse ideal diode blocks before breakdown. Zener regulator Iₛ = ⟦(Vin − Vz)¦Rₛ⟧ = Iz + IL. NAND = NOT(A AND B), NOR = NOT(A OR B).","mole":"n = ⟦mass¦molar mass⟧ = ⟦N¦NA⟧ • c = ⟦n¦V⟧ in litres • mass % = 100 × ⟦solute mass¦solution mass⟧ • minimum ⟦n¦coefficient⟧ identifies the limiting reactant.","atom":"E = ⟦hc¦λ⟧ • ⟦1¦λ⟧ = RZ²(⟦1¦nf²⟧ − ⟦1¦ni²⟧) for emission • shell holds 2n² electrons • subshell holds 2(2ℓ+1) • total nodes n − 1, radial nodes n − ℓ − 1.","bond":"Formal charge = V − nonbonding electrons − ⟦bonding electrons¦2⟧ • bond order = ⟦(Nb − Na)¦2⟧ • steric number = σ bonds + lone pairs • any unpaired electron gives paramagnetism.","thermo":"ΔU = q + w, with work on the system positive • w = −PextΔV • ΔH = ΔU + ΔngRT for ideal gas reactions at fixed T • ΔG = ΔH − TΔS • ΔG° = −RT ln K • ln K = −⟦ΔH°¦(RT)⟧ + ⟦ΔS°¦R⟧.","ionic":"pH = −log[H⁺] • pH + pOH = 14 at 25 °C • buffer pH = pKa + log(⟦[A⁻]¦[HA]⟧) • for AₘBₙ in pure water Ksp = (ms)ᵐ(ns)ⁿ.","sol":"pᵢ = xᵢpᵢ° • yᵢ = ⟦pᵢ¦P⟧ • Henry p = KHx • ΔTb = iKbm • ΔTf = iKfm • π = icRT. Use molality for boiling and freezing point changes.","rate":"Rate = −(⟦1¦a⟧)⟦Δ[A]¦Δt⟧ • first order kt = ln(⟦[A]₀¦[A]⟧), t½ = ⟦ln 2¦k⟧ • zero order [A] = [A]₀ − kt • ln(⟦k₂¦k₁⟧) = ⟦Ea¦R⟧ (⟦1¦T₁⟧ − ⟦1¦T₂⟧).","cell":"E°cell = E°cathode − E°anode • at 298 K, E = E° − (⟦0.05916¦n⟧)log Q • ΔG° = −nFE° • mass = ⟦MIt¦(nF)⟧ • Λₘ = ⟦1000κ¦c⟧ for κ in S cm⁻¹ and c in mol L⁻¹ • strong electrolytes Λₘ ≈ Λ°ₘ − A√c.","iso":"Maximum configurations for n independent stereocentres = 2ⁿ before symmetry corrections. A meso structure is achiral. A C=C bond shows E and Z isomerism only if each carbon has two different substituents.","hydro":"Degree of unsaturation = ⟦(2C + 2 + N − H − X)¦2⟧ • HBr with peroxide favours radical anti-Markovnikov addition • cold dilute alkaline permanganate gives vicinal diols • radical bromination favours stabilised radicals.","arom":"For electrophilic substitution –OH and –NH₂ activate ortho and para sites, –NO₂ deactivates and directs meta. Halogens deactivate but direct ortho and para. Ortho and para nitro groups favour nucleophilic substitution on aryl halides.","amine":"Only primary amines give the carbylamine test. Hinsberg gives alkali-soluble sulphonamides for primary amines and insoluble sulphonamides for secondary amines. Aromatic diazotisation uses NaNO₂ and HCl at 0–5 °C.","ana":"Mass of C = ⟦12m(CO₂)¦44⟧ • mass of H = ⟦2m(H₂O)¦18⟧ • sulphur = ⟦32m(BaSO₄)¦233⟧ • halogen = ⟦Mₓm(AgX)¦M(AgX)⟧. Divide by sample mass and multiply by 100 for percent."})){
 const original=window.formulas[key]?.formula;
 if(!original)continue;
 formattedRules.set(original,pretty);
 formattedRules.set(original.replaceAll(' • ','~'),pretty.replaceAll(' • ','~'));
}
if(document.head?.appendChild){
 const layout=document.createElement('style');
 layout.textContent='.stem,.formula,.option>span,.revrow,.qbody{min-width:0;overflow-wrap:anywhere}.formula .fr,.stem .fr{max-width:calc(100% - .4em)}.fr>span{min-width:0;white-space:normal}.stem img.scan{max-width:100%;height:auto;object-fit:contain}.stem table{max-width:100%}';
 document.head.appendChild(layout);
}
// Keep an invalid or duplicate addition from corrupting existing attempts.
const ids=new Set();
const packErrors=[];
function validPaper(pp){
 if(!pp || !/^[a-z0-9_-]+$/i.test(pp.id||'') || ids.has(pp.id) || !pp.title || !pp.subtitle ||
    !Number.isFinite(pp.minutes) || pp.minutes<=0 || !Array.isArray(pp.questions) || !pp.questions.length) return false;
 return pp.questions.every(q=>{
  if(!q?.text || !q.subject || !q.chapter || !q.concept || !Array.isArray(q.steps) || !q.steps.length ||
    !Array.isArray(q.options) || ![0,4].includes(q.options.length) || !Array.isArray(q.answer))return false;
  return q.dropped || (q.answer.length && q.answer.every(x=>q.options.length ? /^[ABCD]$/.test(x) : /^-?\d+$/.test(x)));
 });
}
for(let n=0;n<papers.length;n++){
 const pp=papers[n];
 if(!validPaper(pp)){packErrors.push(pp?.title||'Unnamed paper');papers.splice(n--,1)}
 else {ids.add(pp.id);pp.questions.forEach(q=>q.answer=q.answer.map(String))}
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 moon:'M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 pause:'M8 5v14M16 5v14',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8h.1',
 x:'M6 6l12 12M6 18 18 6',down:'M6 9l6 6 6-6',chev:'M9 6l6 6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',
 full:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',
 file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',
 flag:'M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0',
 disk:'M3 4h15l3 3v14H3zM8 4v6h8V4M8 21v-6h8v6',
 dl:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 up:'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
 check:'M4 12l5 5L20 6',bin:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15',
 play:'M7 4l13 8-13 8z'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?3:1.8}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
const brand=`<div class="brand"><span class="logo"><svg viewBox="0 0 30 30" fill="white"><path d="M4 6h23l-3 5H1zm7 7h7l-6 12H5zm9 0h5l-6 12h-5z"/></svg></span><span>Testroom</span></div>`;
const btn=(act,label,cls='',title='')=>`<button type="button" data-act="${act}" class="${cls}" ${title?`title="${title}" aria-label="${title}"`:''}>${label}</button>`;
const header=()=>`<header><div class="nav">${brand}<span class="sep"></span><b>JEE Main</b><div class="grow"></div>${btn('help',icon('info')+'<span class="hide-xs">Instructions</span>','plain','Instructions')}${btn('theme',themeIcon(),'plain','Switch colour theme')}${btn('account',icon('user')+(user?'Account':'Sign in'),'blue')}</div></header>`;
const pad=x=>String(x).padStart(2,'0');
const clock=ms=>{let t=Math.max(0,Math.ceil(ms/1000));return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(pad).join(':')};
const elapsed=ms=>clock(ms).replace(/^00:/,'');
const date=ts=>new Date(ts).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const statuses={unseen:'Not visited',blank:'Not answered',answered:'Answered',mark:'Marked for review',both:'Answered & marked for review'};
let storeKey='testroom:v1:';
const get=(key,alt=null)=>{try{return JSON.parse(localStorage.getItem(storeKey+key))??alt}catch{return alt}};
let warning=false,noticeTimeout;
function toast(msg,sticky=false){
 clearTimeout(noticeTimeout);const el=$('#toast');el.textContent=msg;el.hidden=false;
 if(!sticky)noticeTimeout=setTimeout(()=>el.hidden=true,4200);
}
function put(key,value){
 try{localStorage.setItem(storeKey+key,JSON.stringify(value));return true}
 catch{warning=true;toast('Storage unavailable or full. Keep this tab open and export your results.',true);return false}
}
const activeKey=p=>'draft:'+p.id;
const resultKey=id=>'score:'+id;
let memory={}, historyList=[], p, run, viewState='', zoom=1, limit=get('limit',144), filter='all', subjectFilter='All';
function readHistory(){
 const map={...memory};
 try{for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);
  if(k?.startsWith(storeKey+'score:')){const item=get(k.slice(storeKey.length));if(item)map[item.id]=item}
 }}catch{warning=true}
 historyList=Object.values(map).filter(r=>!String(r.paper).startsWith('own-')).sort((a,b)=>b.finished-a.finished);
}
function show(title,body,foot='',wide=false){
 modal.style.width=wide?'min(850px,95vw)':'';
 modal.innerHTML=`<div class="dhead between"><h2>${title}</h2>${btn('close',icon('x'),'plain','Close')}</div><div class="dbody">${body}</div>${foot?`<div class="dfoot row">${foot}</div>`:''}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function legend(items){
 return `<div class="legend">${Object.entries(statuses).map(([k,v])=>`<div class="row"><span class="shape ${k}">${items?items.filter(r=>state(r)===k).length:''}</span>${v}</div>`).join('')}</div>`;
}
function instructions(idx){
 const paper=idx==null?(viewState==='exam'?p:null):papers[idx];
 show(paper?esc(paper.title+' · '+paper.subtitle):'Instructions',`
 ${paper?`<p><b>${paper.minutes} min · ${paper.questions.length} questions · ${paper.questions.length*4} marks</b></p>`:''}
 <p>Each subject has Section A (single choice) and Section B (numerical). Choose one option or enter an integer. Use the palette to move between questions.</p>
 <p><b>+4</b> for correct, <b>−1</b> for incorrect, <b>0</b> for unanswered. Dropped questions earn everyone +4.</p>
 ${legend()}
 <p><b>Save &amp; Next</b> records your answer. <b>Mark for Review &amp; Next</b> saves any selected answer and flags the question. Answered flags count towards your score.</p>
 <p>Leaving without saving discards the current edit. <b>Clear Response</b> removes an answer immediately. Save again to remove a flag.</p>
 <p>The clock continues across reloads and closed tabs. <b>Pause</b> freezes it and hides the paper. At zero, only saved answers are submitted. Keep one tab open per paper.</p>
 <p class="small">English practice edition · Guest results and paused papers stay in this browser. Signed-in results sync when connected.</p>`,idx!=null?btn('close','Cancel')+btn('start:'+idx,'Begin exam '+icon('arrow'),'primary'):btn('close','Got it','primary'));
}
// Parametric wireframe on the paper cover. No external assets or animation.
function drawCover(cv){
 const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 const d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;
 const ctx=cv.getContext('2d');ctx.scale(d,d);
 ctx.fillStyle='#d3eaff55';
 for(let i=8;i<w;i+=21)for(let j=9;j<h;j+=21)ctx.fillRect(i,j,1.25,1.25);
 const s=Math.min(w/410,h/261),tau=Math.PI*2;
 ctx.translate(.535*w,.495*h);ctx.scale(s,s);ctx.rotate(-.43);
 function point(u,v){
 const r=111+47*Math.cos(v),x=r*Math.cos(u),y=r*Math.sin(u),z=47*Math.sin(v);
 return [x,y*.50-z*.866,y*.866+z*.50]}
 const faces=[];
 for(let i=0;i<56;i++)for(let j=0;j<23;j++){
  const pts=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>point(a*tau/56,b*tau/23));
  faces.push([pts.reduce((t,x)=>t+x[2],0)/4,pts])
 }
 faces.sort((a,b)=>a[0]-b[0]);
 ctx.lineWidth=.8;
 faces.forEach(([z,pts])=>{
  ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();
  ctx.fillStyle=`rgb(${50+z*.14},${87+z*.2},${208+z*.22})`;ctx.fill();
  ctx.strokeStyle='rgba(207,239,255,'+(.66+z*.002)+')';ctx.stroke()
 });
 ctx.lineWidth=1.2;ctx.strokeStyle='#c6ecff';
 for(const [x,y] of [[-162,-103],[171,-27],[147,109],[-205,29]]){
 ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke()}
}
const observer=typeof ResizeObserver==='function'?new ResizeObserver(entries=>entries.forEach(e=>drawCover(e.target))):{observe:drawCover,disconnect(){}};

let tab='papers',rev='wrong',revSub='All',search='',revisionRows=[],revisionPage=0;
function home(){
 observer.disconnect();viewState='home';modal.close();run=null;readHistory();
 const cards=papers.map((pp,i)=>({pp,i})).sort((a,b)=>a.pp.id.localeCompare(b.pp.id)).map(({pp,i})=>{
 const dr=get(activeKey(pp)),n=pp.questions.length,attempts=historyList.filter(r=>r.paper===pp.id);
 const month=pp.id==='jee-2026-01-21-s2'?'January 2026':pp.id==='jee-2026-04-02-s1'?'April 2026':'';
 return `${month?'<h2 style="grid-column:1/-1;margin:8px 0 0">'+month+'</h2>':''}<article class="panel paper">
 <div class="between"><span class="pill">${esc(pp.subtitle)}</span><small>${dr?(dr.paused?'Paused':'In progress'):attempts.length?`${attempts.length} submitted`:'Unattempted'}</small></div>
 <h2>${esc(pp.title)}</h2>
 <div class="small">${n} questions · ${pp.minutes} min · ${n*4} marks</div>
 <div class="between bottom">${dr?btn('resume:'+i,icon('play')+'Resume','primary')+btn('reset:'+i,'Restart','plain'):btn('intro:'+i,(attempts.length?'Reattempt':'Start exam')+' '+icon('arrow'),'primary')+btn('overview:'+i,'Details','plain')}
 </div>${dr?`<small>${dr.items.filter(x=>x.saved).length} saved · ${clock(pp.minutes*60000-dr.used)} at last save</small>`:attempts.length?`<small>Latest score · ${score(pp,attempts[0]).total} / ${4*n}</small>`:''}</article>`;
 }).join('');
 const count=papers.reduce((n,pp)=>n+pp.questions.length,0);
 const tabs=[['papers','Papers','grid'],['history','History','history'],['revision','Revision','target']];
 root.innerHTML=header()+`<main class="page library"><div class="between wrap">
 <nav class="tabs">${tabs.map(([k,label,path])=>btn('tab:'+k,icon(path)+label,tab===k?'active':'')).join('')}</nav>
 <div class="disk small">${icon('disk')}<span id="cloudState">${warning?'Storage unavailable':esc(cloudState)}</span></div></div>
 ${packErrors.length?'<p class="bad">Check your paper data or duplicate IDs for '+esc(packErrors.join(', '))+'</p>':''}
 ${tab==='papers'?`<article class="hero"><canvas aria-hidden="true"></canvas><div class="label">JEE Main · Paper 1</div><h2>Practice papers</h2>
 <div class="meta"><span>${icon('file')}${papers.length} papers</span><span>${icon('list')}${count} questions</span><span>${icon('check')}${historyList.length} completed attempts</span></div></article>
 <div class="shelf">${cards}</div>`:tab==='history'?`<div class="between history wrap"><h1>Attempt history</h1>${historyList.length?btn('export',icon('dl')+'Export backup','plain blue'):''}</div>
 <section class="panel">${historyList.map(r=>{
 const pp=papers.find(x=>x.id===r.paper),s=pp?score(pp,r):null;
 return `<div class="histrow"><div><b>${esc(r.title)}</b><small>${date(r.finished)}</small></div><div><b>${s?s.total:r.total} / ${4*r.items.length}</b><small>Score</small></div><div class="hide-sm"><b>${clock(r.used)}</b><small>Time taken</small></div>${pp?btn('report:'+esc(r.id),'Review '+icon('chev'),'blue'):'Paper unavailable'}</div>`;
 }).join('')||`<div class="empty"><div class="tile">${icon('history')}</div><div><h3>No attempts yet</h3><p class="sub">Submit a paper to see your scores, topic analysis and solutions here.</p></div></div>`}</section>`:
 `<div class="between history wrap"><h1>Revision</h1><select aria-label="Revision subject" id="revSub">${['All',...new Set([...Object.values(window.formulas).map(x=>x.subject),...papers.flatMap(subjects)])].map(s=>`<option ${s===revSub?'selected':''} value="${esc(s)}">${s==='All'?'All subjects':esc(s)}</option>`).join('')}</select></div>
 <input id="find" type="search" value="${esc(search)}" placeholder="Search chapters, concepts or formulas" aria-label="Search revision">
 <div id="revision"></div>`}
 <div class="between foot"><span>${user?'Paused papers stay on this device.':'Guest results stay in this browser.'}</span><div class="row">${btn('import',icon('up')+'Restore backup','plain')}${btn('about','Paper notes','plain')}</div></div></main>`;
 if(tab==='revision')revision();
 document.querySelectorAll('canvas').forEach(c=>observer.observe(c));scrollTo(0,0)
}
function revision(){
 const all=[],book=window.formulas;
 const matches=(q,f)=> (revSub==='All'||q.subject===revSub)&&[q.subject,q.chapter,q.concept,f?.chapter,f?.concept,f?.formula].join(' ').toLowerCase().includes(search.trim().toLowerCase());
 for(const r of historyList){
 const pp=papers.find(x=>x.id===r.paper);if(!pp)continue;
 for(const x of score(pp,r).rows)if(!x.q.dropped&&matches(x.q,book[x.q.topic]))all.push({...x,r});
 }
 const errors=all.filter(x=>x.status==='wrong'),groups=new Map();
 for(const x of errors){
 const key=x.q.subject+' / '+x.q.concept;
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push(x)
 }
 const categories={wrong:['Errors',errors],concepts:['Mistaken concepts',[...groups.values()].sort((a,b)=>b.length-a.length)],formula:['Formulas',Object.values(book).filter(f=>matches(f,f))],slow:['Slow',all.filter(x=>x.slow)],skip:['Skipped',all.filter(x=>x.status==='skipped')],flags:['Flagged',all.filter(x=>x.flag)]};
 const controls=Object.entries(categories).map(([k,[label,list]])=>btn('rev:'+k,label+' · '+list.length,k===rev?'primary':'')).join('');
 const entry=x=>`<div class="between wrap revrow"><div class="grow"><b>${esc(x.q.concept)}</b><div class="small">${esc(x.q.subject)} · ${esc(x.q.chapter)} · Q${x.i+1}</div><div class="small">${esc(x.r.title)} · ${date(x.r.finished)}</div></div><span class="small">${elapsed(x.ms)} · ${esc(x.saved||'Blank')}</span>${btn('study:'+x.r.id+','+x.i,'Review '+icon('chev'),'blue')}</div>`;
 const list=categories[rev][1],size=30,pages=Math.ceil(list.length/size);
 revisionPage=Math.max(0,Math.min(revisionPage,pages-1));
 const html=list.slice(revisionPage*size,(revisionPage+1)*size).map(x=>{
 if(rev==='formula')return `<div class="revrow"><div class="small">${esc(x.subject)} · ${esc(x.chapter)}</div><h3>${esc(x.concept)}</h3><div class="formula">${format(x.formula.replaceAll(' • ','~'))}</div></div>`;
 if(rev==='concepts'){
 const q=x[0].q;
 return `<details><summary><div class="grow"><b>${esc(q.concept)}</b><div class="small">${esc(q.subject)} · ${esc(q.chapter)}</div></div><span class="pill bad">${x.length} wrong</span>${icon('down')}</summary><div class="work">${format(book[q.topic]?.formula||q.steps[0])}</div>${x.map(entry).join('')}</details>`;
 }
 return entry(x);
 }).join('');
 $('#revision').innerHTML=`<div class="filters">${controls}</div><p class="small help">${rev==='formula'?'Key formulas and rules for the included topics.':rev==='concepts'?'Ranked by wrong answers across all attempts. Expand a concept to see its rule and review each error.':rev==='slow'?`Over ${elapsed(limit*1000)} on a question. Change the threshold in an attempt report.`:'All completed attempts, newest first. Dropped questions are excluded.'}</p>
 <section class="panel">${html||`<div class="empty">${!historyList.length&&rev!=='formula'?'Submit a paper to build this list. You can browse Formulas now.':'No matches for this filter.'}</div>`}</section>
 ${pages>1?`<div class="between foot">${revisionPage?btn('revpage:-1','Previous'):''}<small>Page ${revisionPage+1} of ${pages}</small>${revisionPage+1<pages?btn('revpage:1','Next'):''}</div>`:''}`;
}

const packs=new Map(),pendingPacks=new Set(),correctedPacks=new Set(["212","221","222","231","241","242","281","282","421","422","441","442","451","452","461","462","482"]);
window.testroomFixes=Object.create(null);
function packReady(code){return !!window.scans[code+'q1']&&!pendingPacks.has(String(code))}
function loadPack(code){
 code=String(code);
 if(packs.has(code))return packs.get(code);
 pendingPacks.add(code);
 function script(file){
  return new Promise((resolve,reject)=>{
   const tag=document.createElement('script');
   tag.src=file;
   tag.onload=()=>resolve();
   tag.onerror=()=>reject(new Error('Missing '+file));
   document.head.appendChild(tag);
  });
 }
 const fixes=correctedPacks.has(code)?script('fixed'+code+'.js').then(()=>window.testroomFixes[code],()=>null):Promise.resolve({});
 const task=Promise.all([script('scans'+code+'.js'),fixes]).then(([,images])=>{
  if(!window.scans[code+'q1'])throw new Error('Incomplete paper');
  if(images)Object.assign(window.scans,images);
  else toast('Could not load corrected scans. Showing originals. Refresh to retry.');
 }).finally(()=>pendingPacks.delete(code));
 packs.set(code,task);
 task.catch(()=>packs.delete(code));
 return task
}
let waiting=0;
async function launch(i,resume=false){
 const pp=papers[i],code=pp.code;
 if(!code||packReady(code))return start(i,resume);
 const token=++waiting;
 show('Loading paper','Downloading questions and diagrams…',btn('close','Cancel'));
 try{await loadPack(code);if(token===waiting&&modal.open)start(i,resume)}
 catch{if(token===waiting&&modal.open)show('Paper unavailable',`Check your connection and confirm that scans${code}.js is in the same folder as index.html.`,btn((resume?'resume:':'start:')+i,'Retry','primary'))}
}
function scan(id){
 const code=id.slice(0,3);
 return `<img loading="lazy" data-scan="${id}" class="scan" alt="${id[3]==='q'?'Question':'Worked solution'} ${id.slice(4)}">`;
}
function fillScans(){
 const images=[...document.querySelectorAll('img[data-scan]:not([src])')];
 if(!images.length)return;
 const code=images[0].dataset.scan.slice(0,3);
 const apply=()=>images.forEach(img=>{const src=window.scans[img.dataset.scan];if(src)img.src=src});
 if(packReady(code))apply();
 else loadPack(code).then(apply,()=>toast('Paper images unavailable. Reopen the report when connected.'));
}

const subjects=pp=>[...new Set(pp.questions.map(q=>q.subject))];
const indices=sub=>p.questions.map((q,i)=>q.subject===sub?i:-1).filter(i=>i>=0);
const isMC=q=>q.options.length>0;
const current=()=>p.questions[run.index];
const item=()=>run.items[run.index];
const state=r=>r.flag?(r.saved?'both':'mark'):r.saved?'answered':r.visited?'blank':'unseen';
function format(str){
 return esc(formattedRules.get(str)??str).replace(/⟦([^⟦⟧¦]+)¦([^⟦⟧¦]+)⟧/g,'<span class="fr"><span>$1</span><span>$2</span></span>').replace(/~+/g,'<br>').replace(/\[([^[\];]+);([^[\];]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>');
}
function picture(url,desc){
 if(!/^(data:image\/(png|jpeg|webp);base64,|[a-z0-9_-]+\/|\.\/)/i.test(url))return '';
 return `<img src="${esc(url)}" alt="${esc(desc)}">`
}
function stem(q){
 if(q.scan)return `<div class="stem">${scan(q.scan)}${q.note?`<div class="note">${format(q.note)}</div>`:''}</div>`;
 let t=format(q.text);
 if(q.table)t=t.replace('{table}',`<table>${q.table.map(row=>'<tr>'+row.map((v,j)=>j?`<td>${esc(v)}</td>`:`<th>${esc(v)}</th>`).join('')+'</tr>').join('')}</table>`);
 if(q.matrix)t=t.replace('{matrix}',`<span class="matrix">${q.matrix.flat().map(v=>`<span>${esc(v)}</span>`).join('')}</span>`);
 if(q.image)t=t.replace('{pic}',picture(q.image,'Question diagram'));
 return `<div class="stem">${t}</div>`;
}
function choices(q,value,review=false){
 if(!isMC(q)){
 if(review)return '';
 return `<div class="num"><label for="number"><b>Numerical answer</b></label><input id="number" autocomplete="off" type="text" inputmode="numeric" value="${esc(value)}" placeholder="Enter an integer" maxlength="14"><div class="keys">${[1,2,3,4,5,6,7,8,9,'±',0,'⌫'].map(x=>btn('key:'+x,x)).join('')}</div><p class="small sub">Round to the nearest integer.</p></div>`;
 }
 return `<div class="options ${q.scan&&!q.options[0]?'compact':''} ${review?'static':''}">${q.options.map((opt,i)=>{
 const key='ABCD'[i],chosen=value===key,good=q.answer.includes(key);
 const cls=review?(good?'correct':chosen&&!q.dropped?'incorrect':''):chosen?'chosen':'';
 const tag=review?'div':'label';
 return `<${tag} class="option ${cls}">${review?'':`<input type="radio" name="answer" value="${key}" ${chosen?'checked':''}>`}<span class="letter">${key}</span><span>${q.optionImages?.[i]?picture(q.optionImages[i],'Structure '+key):format(opt)}</span>${review&&chosen?'<small>Your choice</small>':''}${review&&good?'<b class="ok">'+icon('check')+'</b>':''}</${tag}>`
 }).join('')}</div>`;
}
function palette(){
 const sub=current().subject,ids=indices(sub);
 return `<div class="sidehead between"><h3>Question palette</h3><small>${ids.filter(i=>run.items[i].saved).length} / ${ids.length} saved</small></div>${legend(ids.map(i=>run.items[i]))}`+
 [true,false].map(isA=>{
 const list=ids.filter(i=>isMC(p.questions[i])===isA);
 if(!list.length)return '';
 return `<div class="group">${btn('go:'+list[0],'Section '+(isA?'A':'B'),'plain')}<span>${isA?'MCQ':'Numerical'}</span></div><div class="palette">${list.map(i=>{
 const k=state(run.items[i]);return btn('go:'+i,i+1,'shape '+k+(i===run.index?' current':''),`Q${i+1} · ${statuses[k]}`)}).join('')}</div>`;
 }).join('');
}
function start(idx,resume=false){
 p=papers[idx];const draft=get(activeKey(p));
 if(!resume&&draft)return start(idx,true);
 if(resume&&draft?.paused){draft.paused=false;draft.last=Date.now()}
 run=resume?draft:null;
 if(!run)run={paper:p.id,id:Date.now()+'-'+Math.random().toString(36).slice(2),title:p.title+' · '+p.subtitle,index:0,items:p.questions.map(()=>({saved:'',flag:false,visited:false,ms:0})),draft:'',paused:false,used:0,last:Date.now()};
 if(run.items.length!==p.questions.length){toast('Paper changed. Restart this attempt using the original paper ID.');return}
 observer.disconnect();modal.close();viewState='exam';item().visited=true;
 if(run.paused){pausedView();return}
 if(tick()){saveRun();exam()}
}
function saveRun(){
 put(activeKey(p),run);
}
const left=()=>p.minutes*60000-run.used;
// Account for elapsed wall time, including background throttling and reloads.
function tick(){
 if(viewState!=='exam'||run.paused)return false;
 const now=Date.now(),delta=Math.min(left(),Math.max(0,now-run.last));
 run.used+=delta;item().ms+=delta;run.last=now;
 if(left()<=0){finish(true);return false}
 const t=$('#timer');if(t){t.textContent=clock(left());t.classList.toggle('bad',left()<=300000)}
 return true
}
function exam(){
 viewState='exam';modal.close();
 const q=current(),idx=run.index;
 root.innerHTML=`<div class="exam"><header><div class="nav">${brand}<span class="sep"></span><b class="hide-sm">JEE Main <span class="small hide-md"> / ${esc(run.title)}</span></b><div class="grow"></div>
 <div class="clock row">${icon('clock')}<span class="timer" id="timer">${clock(left())}</span></div>
 ${btn('pause',icon('pause')+'Pause')}${btn('full',icon('full'),'plain hide-sm','Toggle full screen')}${btn('help',icon('info'),'plain','Instructions')}</div></header>
 <div class="tools"><div class="tabs">${subjects(p).map((s,i)=>btn('sub:'+i,esc(s),q.subject===s?'active':'')).join('')}</div>
 <div class="grow"></div>${btn('zoom','A'+(zoom===1?'＋':'−'),'plain hide-xs','Change question text size')}${btn('all',icon('file')+'<span class="hide-md">Question paper</span>','plain hide-sm','Question paper')}
 ${btn('palette',icon('grid')+'<span>Grid</span>','mobile plain blue','Question palette')}</div>
 <div class="desk"><main class="panel question">
 <div class="qhead between"><div class="row"><h2>Question ${idx+1}</h2><span class="pill">${isMC(q)?'A · MCQ':'B · Numerical'}</span></div>
 <div class="row"><span class="pill ok">+4</span><span class="pill bad">−1</span>${btn('submit','Submit','mobile plain blue')}</div></div>
 <div class="qbody" style="--zoom:${zoom}">${stem(q)}${choices(q,run.draft)}
 <div class="small sub" id="saved"></div></div>
 <div class="qfoot border">${btn('previous',icon('back')+'Previous')}${btn('clear','Clear Response','plain')}<div class="grow"></div>
 ${btn('mark',icon('flag')+'Mark for Review &amp; Next','review')}${btn('next','Save &amp; Next '+icon('arrow'),'primary')}</div></main>
 <aside class="panel side"><div class="scroll">${palette()}</div><div class="submit border">${btn('submit','Submit exam','primary')}</div></aside></div></div>`;
 $('[data-act="previous"]').disabled=idx===0;
 fillScans();updateDraft();if($('.current'))$('.current').scrollIntoView({block:'nearest'});
}
function updateDraft(){
 const dirty=run.draft!==item().saved;
 $('#saved').textContent=dirty?'Unsaved change · Save or mark for review to keep it.':item().flag?(item().saved?'Saved and marked for review':'Marked for review'):item().saved?'Response saved':'';
 document.querySelectorAll('.option input').forEach(el=>el.parentElement.classList.toggle('chosen',el.checked));
 saveRun();
}
function go(i,saving=false,mark=false){
 if(!tick()||i<0||i>=p.questions.length)return;
 if(saving){
 if(run.draft==='-'){toast('Enter an integer or clear the response.');return}
 item().saved=run.draft;item().flag=mark;
 }else if(i===run.index){modal.close();return}
 run.index=i;item().visited=true;run.draft=item().saved;saveRun();exam();
}
function pausedView(){
 viewState='paused';modal.close();
 root.innerHTML=`<main class="paused"><div class="panel"><div class="row" style="justify-content:center">${brand}</div><div class="timer">${clock(left())}</div><h2>Exam paused</h2><p class="sub">${esc(run.title)} · Question ${run.index+1}</p><div class="actions">${btn('continue',icon('play')+'Resume exam','primary')}${btn('home','Back to papers','plain')}</div></div></main>`;
}
function confirmSubmit(){
 const counts=subjects(p).map(s=>{
 const a=indices(s).map(i=>run.items[i]),saved=a.filter(r=>r.saved).length;
 return `<tr><th>${esc(s)}</th><td>${saved}</td><td>${a.length-saved}</td><td>${a.filter(r=>r.flag).length}</td></tr>`
 }).join('');
 const dirty=run.draft!==item().saved;
 show('Submit exam?',`<p>Only saved responses are graded. Flags may include saved and unanswered questions.</p>
 <div style="overflow:auto;margin:16px 0"><table style="width:100%;font-size:14px"><tr><th>Subject</th><th>Saved</th><th>Blank</th><th>Flagged</th></tr>${counts}</table></div>
 ${dirty?'<p class="bad"><b>Question '+(run.index+1)+' has an unsaved change.</b> Return to save it, or submit without the change.</p>':''}<p>Submission ends this attempt. You can review every solution afterwards.</p>`,btn('close','Return to exam')+btn('finish',dirty?'Submit saved only':'Confirm submission','primary'));
}
function finish(auto){
 modal.close();run.finished=Date.now();run.auto=auto;run.total=score(p,run).total;
 memory[run.id]=run;
 if(put(resultKey(run.id),run)){try{localStorage.removeItem(storeKey+activeKey(p))}catch{}}
 readHistory();openReport(run);syncResults()
}


function score(pp,r){
 const rows=pp.questions.map((q,i)=>{
 const a=r.items[i],ok=isMC(q)?q.answer.includes(a.saved):q.anyNonNegative?(/^-?\d+$/.test(a.saved)&&Number(a.saved)>=0):q.answer.some(x=>Number(x)===Number(a.saved));
 const status=q.dropped?'bonus':!a.saved?'skipped':ok?'correct':'wrong';
 return {...a,i,q,status,marks:({correct:4,wrong:-1,skipped:0,bonus:4})[status],slow:!q.dropped&&a.ms>limit*1000}
 });
 const sum=arr=>arr.reduce((n,x)=>n+x.marks,0);
 const bySubject=subjects(pp).map(s=>{
 const items=rows.filter(x=>x.q.subject===s);
 return {s,items,net:sum(items),time:items.reduce((n,x)=>n+x.ms,0),positive:items.reduce((n,x)=>n+Math.max(x.marks,0),0)}
 });
 const count=k=>rows.filter(x=>x.status===k).length;
 return {rows,bySubject,total:sum(rows),correct:count('correct'),wrong:count('wrong'),skipped:count('skipped'),bonus:count('bonus')}
}
const colors=['#315bd9','#119878','#e99733','#8155c5'];
function openReport(r){
 viewState='report';run=r;p=papers.find(pp=>pp.id===run.paper);filter='all';subjectFilter='All';report();scrollTo(0,0);
}
// Score and review use the same record, including time accumulated across revisits.
function report(){
 const s=score(p,run),negative=s.bySubject.some(x=>x.net<0);
 const weight=x=>negative?x.positive:x.net;
 const total=s.bySubject.reduce((n,x)=>n+weight(x),0);
 let t=0;const slices=s.bySubject.map((x,i)=>{
 const start=t;t+=total?100*weight(x)/total:0;return colors[i%4]+' '+start+'% '+t+'%'
 }).join(',');
 const topics=new Map();
 for(const x of s.rows){
 if(x.status==='bonus')continue;
 const key=x.q.subject+' / '+x.q.chapter;
 if(!topics.has(key))topics.set(key,{sub:x.q.subject,name:x.q.chapter,rows:[],points:0});
 const d=topics.get(key);d.rows.push(x);d.points+=x.status==='wrong'?5:x.status==='skipped'?2:x.slow?1:0;
 }
 const focus=[...topics.values()].filter(d=>d.points).sort((a,b)=>b.points-a.points||a.rows.length-b.rows.length);
 const attempted=s.correct+s.wrong;
 root.innerHTML=header()+`<main class="page">
 <div class="between wrap">${btn('tab:'+tab,icon('back')+(tab==='revision'?'Revision':tab==='history'?'Attempt history':'All papers'),'plain blue')+(tab==='revision'?'':btn('tab:revision','Revision','plain blue'))}${btn('export',icon('dl')+'Export backup','plain')}</div>
 <h1 style="margin-top:16px">Attempt report</h1><p>${esc(run.title)} · ${date(run.finished)} · ${run.auto?'Time expired':'Submitted'} · ${clock(run.used)} used</p>
 <div class="summary"><section class="panel"><h2>Subject scores</h2>
 <div class="row breakdown"><div class="ring" role="img" aria-label="Overall score ${s.total} out of ${s.rows.length*4}" style="background:${total?`conic-gradient(${slices})`:'#dfe5f0'}"><div class="hole"><b>${s.total}</b><small>out of ${s.rows.length*4}</small></div></div>
 <div class="grow">${s.bySubject.map((x,i)=>`<div class="between"><div><b><span class="dot" style="background:${colors[i%4]}"></span>${esc(x.s)}</b><small style="display:block;margin-left:18px">${clock(x.time)}</small></div><b>${x.net}<small> / ${x.items.length*4}</small></b></div>`).join('')}</div></div>
 ${negative?'<p class="small">Slices show positive marks before penalties. Scores include deductions.</p>':''}
 <div class="stat border"><div><b class="ok">${s.correct}</b>Correct</div><div><b class="bad">${s.wrong}</b>Wrong</div><div><b>${s.skipped}</b>Skipped</div></div>
 <p class="small sub">${attempted?Math.round(100*s.correct/attempted)+'% accuracy':'No graded answers'}${s.bonus?' · '+s.bonus+' dropped (+'+(4*s.bonus)+' included)':''}</p></section>
 <section class="panel"><h2>Where to focus</h2><p class="small sub">${s.wrong?'Priorities reflect wrong answers, skipped questions and time spent.':s.skipped?'Start with these unanswered topics.':'Review the questions that took longest.'}</p>
 ${focus.slice(0,3).map(d=>{
 const issues=d.rows.filter(x=>x.status!=='correct'||x.slow).sort((a,b)=>['wrong','skipped','correct'].indexOf(a.status)-['wrong','skipped','correct'].indexOf(b.status)),x=issues[0];
 return btn('focus:'+x.i,`<div class="grow"><b>${esc(d.name)}</b><div class="small">${esc(d.sub)} · ${esc(x.q.concept)}</div></div><span class="pill ${x.status==='wrong'?'bad':''}">Q${x.i+1} · ${x.status==='correct'?'slow':x.status}</span>${icon('chev')}`,'topic between')}).join('')||'<p class="ok sub">All graded questions correct and within your time target.</p>'}
 <p class="small sub">Based on this attempt only. Skips indicate topics to check, not necessarily weaknesses.</p></section></div>
 <div class="between wrap"><h2>Question review</h2><div class="row wrap"><select aria-label="Subject" id="subject">${['All',...subjects(p)].map(x=>`<option value="${esc(x)}" ${x===subjectFilter?'selected':''}>${x==='All'?'All subjects':esc(x)}</option>`).join('')}</select>
 <label class="small">Slow over <select id="limit">${[60,90,120,144,180,240,300].map(n=>`<option value="${n}" ${n===limit?'selected':''}>${elapsed(n*1000)}</option>`).join('')}</select></label></div></div>
 <div id="review"></div></main>`;
 reviews();
}
function reviews(){
 const rows=score(p,run).rows.filter(x=>subjectFilter==='All'||x.q.subject===subjectFilter);
 const matches=(x,f)=>f==='all'||(f==='slow'?x.slow:f==='marked'?x.flag:x.status===f);
 const data=rows.filter(x=>matches(x,filter));
 $('#review').innerHTML=`<div class="filters">${Object.entries({all:'All',wrong:'Wrong',skipped:'Skipped',slow:'Slow',correct:'Correct',marked:'Flagged',bonus:'Dropped'}).map(([k,v])=>btn('filter:'+k,v+' · '+rows.filter(x=>matches(x,k)).length,k===filter?'primary':'')).join('')}</div>
 <section class="panel">${data.map(x=>`<details id="r${x.i}"><summary><b>Q${x.i+1}</b><div class="grow"><b>${esc(x.q.concept)}</b><div class="small">${esc(x.q.subject)} · ${esc(x.q.chapter)}</div></div>${x.flag?icon('flag'):''}<span class="small ${x.slow?'bad':''}">${x.slow?'Slow · ':''}${elapsed(x.ms)}</span><span class="pill ${x.status==='correct'?'ok':x.status==='wrong'?'bad':''}">${({wrong:'Wrong −1',skipped:'Skipped',bonus:'Dropped +4',correct:'Correct +4'})[x.status]}</span>${icon('down')}</summary><div class="work">${stem(x.q)}${choices(x.q,x.saved,true)}
 <div class="row wrap response"><span>Your answer <b>${esc(x.saved||'—')}</b></span><span>${x.q.dropped?'Full credit for everyone':'Accepted <b>'+esc(x.q.anyNonNegative?'Any non-negative integer':x.q.answer.join(' or '))+'</b>'}</span></div>
 <h3>${esc(x.q.concept)}</h3>
 ${window.formulas[x.q.topic]&&!x.q.steps.includes(window.formulas[x.q.topic].formula)?`<p class="formula">${format(window.formulas[x.q.topic].formula)}</p>`:''}
 <ol>${x.q.steps.map(st=>`<li>${format(st)}</li>`).join('')}</ol>
 ${x.q.solutionScan?scan(x.q.solutionScan):''}
 ${x.slow?`<p class="small">You spent ${elapsed(x.ms)} here. Try solving again within ${elapsed(limit*1000)}, starting with step 1.</p>`:''}
 </div></details>`).join('')||'<div class="empty">No questions match this filter.</div>'}</section>`;fillScans()
}
function exportHistory(){
 readHistory();
 const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,attempts:historyList})],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='testroom-results.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
$('#upload').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
 const json=JSON.parse(await f.text());
 if(json.version!==1||!Array.isArray(json.attempts))throw Error();
 let n=0;
 for(const raw of json.attempts){
 const r=cleanAttempt(raw);if(!r)continue;
 if(!get(resultKey(r.id))&&put(resultKey(r.id),r))n++;
 }
 home();syncResults();toast(n+' new attempts restored. Existing or unmatched attempts skipped.')
 }catch{toast('Choose a valid Testroom results backup.')}
 e.target.value='';
};


document.addEventListener('input',e=>{
 if(e.target.id==='find'){search=e.target.value;revisionPage=0;revision();return}
 if(viewState!=='exam')return;
 if(e.target.name==='answer'){run.draft=e.target.value;updateDraft()}
 if(e.target.id==='number'){
 const f=e.target;f.value=f.value.replace(/[^\d-]/g,'').replace(/(?!^)-/g,'').slice(0,14);
 run.draft=f.value;updateDraft()
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='revSub'){revSub=e.target.value;revisionPage=0;revision();return}
 if(e.target.id==='limit'){limit=+e.target.value;put('limit',limit);report()}
 if(e.target.id==='subject'){subjectFilter=e.target.value;reviews()}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const [cmd,a]=el.dataset.act.split(':'),i=Number(a);
 if(viewState==='exam'&&!tick())return;
switch(cmd){
 case 'tab':tab=a;home();break;
 case 'rev':rev=a;revisionPage=0;revision();break;
 case 'revpage':revisionPage+=i;revision();scrollTo(0,0);break;
 case 'study':{
 const [id,index]=a.split(','),r=historyList.find(r=>r.id===id);
 if(r){openReport(r);const el=$('#r'+index);el.open=true;el.scrollIntoView({block:'start'})}break}
 case 'theme':changeTheme();break;
 case 'account':account();break;
 case 'signin':case 'signup':authDialog(cmd);break;
 case 'resetpw':authDialog('reset');break;
 case 'logout':client.auth.signOut({scope:'local'}).then(({error})=>{if(error)toast(error.message);else modal.close()}).catch(()=>toast('Sign-out failed. Check your connection.'));break;
 case 'google':client.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirect()}}).then(({error})=>{if(error)authMessage(error.message)}).catch(()=>authMessage('Google sign-in failed.'));break;
 case 'copyguest':if(user){for(const r of guests()){memory[r.id]=r;put(resultKey(r.id),r)}home();syncResults()}break;
 case 'sync':modal.close();syncResults();break;

 case 'home':tab='papers';home();break;
 case 'close':waiting++;modal.close();break;
 case 'help':instructions();break;
 case 'intro':instructions(i);break;
 case 'start':launch(i);break;
 case 'resume':launch(i,true);break;
 case 'reset':show('Restart paper?','This discards the current attempt. Completed scores are kept.',btn('close','Cancel')+btn('discard:'+i,'Discard and restart','primary'));break;
 case 'discard':localStorage.removeItem(storeKey+activeKey(papers[i]));instructions(i);break;
 case 'overview':{
 const pp=papers[i];
 show(esc(pp.title+' · '+pp.subtitle),`<p>${pp.minutes} minutes · English · ${pp.questions.length*4} marks</p><br><table style="width:100%"><tr><th>Subject</th><th>MCQ</th><th>Numerical</th></tr>${subjects(pp).map(s=>{const qs=pp.questions.filter(q=>q.subject===s);return `<tr><td>${esc(s)}</td><td>${qs.filter(isMC).length}</td><td>${qs.filter(q=>!isMC(q)).length}</td></tr>`}).join('')}</table><br><p>+4 correct · −1 incorrect · 0 unanswered</p>`,btn('intro:'+i,'Read instructions','primary'));break}
 case 'about':show('Paper notes',`<p>Independent English practice edition. The 23 January Shift 2 paper is typeset. The other January shifts and all nine April shifts use question and solution extracts from the supplied eSaral PDFs. Some lines are clipped in the source, and some explanations are brief.</p><p>24 January Shift 2 Q64 has restored choices and 28 January Shift 2 Q67 is reconstructed. Scores use practice keys with corrections for dropped and multi-answer items. See README.md for January details.</p><p>April scoring follows the NTA final key with one practice exception. On 2 April Shift 2, Q50 accepts both the value implied by the printed question and the NTA answer. Scoring notes appear after submission.</p><p>Sign in to sync submitted attempts. Export backups from History. Paused attempts stay in this browser.</p>`,btn('close','Done','primary'));break;
 case 'pause':run.paused=true;saveRun();pausedView();break;
 case 'continue':run.last=Date.now();run.paused=false;saveRun();exam();break;
 case 'go':go(i);break;
 case 'sub':go(indices(subjects(p)[i])[0]);break;
 case 'previous':go(run.index-1);break;
 case 'clear':item().saved='';run.draft='';saveRun();exam();break;
 case 'next':case 'mark':{
 const last=run.index===p.questions.length-1;
 go(last?run.index:run.index+1,true,cmd==='mark');
 if(last&&viewState==='exam'&&run.draft!=='-')confirmSubmit();
 break}
 case 'key':{
 let v=run.draft;
 if(a==='⌫')v=v.slice(0,-1);
 else if(a==='±')v=v.startsWith('-')?v.slice(1):'-'+v;
 else v+=a;
 $('#number').value=run.draft=v.slice(0,14);updateDraft();break}
 case 'palette':show('Navigate',`<div class="modalpal">${palette()}</div>`,btn('all','Question paper')+btn('submit','Submit exam','primary'));break;
 case 'all':show('Question paper',p.questions.map((q,j)=>`<section>${btn('go:'+j,'Q'+(j+1)+' · '+esc(q.subject),'plain blue')}${stem(q)}${choices({...q,answer:[]},'',true)}</section><hr>`).join(''),btn('close','Back to exam','primary'),true);fillScans();break;
 case 'zoom':zoom=zoom===1?1.25:1;$('.qbody').style.setProperty('--zoom',zoom);el.textContent=zoom===1?'A＋':'A−';break;
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>toast('Full screen is unavailable.'));break;
 case 'submit':confirmSubmit();break;
 case 'finish':finish(false);break;
 case 'report':{const record=historyList.find(r=>r.id===a);if(record)openReport(record);break}
 case 'filter':filter=a;reviews();break;
 case 'focus':filter='all';subjectFilter='All';$('#subject').value='All';reviews();$('#r'+i).open=true;$('#r'+i).scrollIntoView({block:'start'});break;
 case 'export':exportHistory();break;
 case 'import':$('#upload').click();break;
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)home()});
window.addEventListener('pagehide',()=>{if(tick())saveRun()});
document.addEventListener('visibilitychange',()=>{if(tick())saveRun()});
window.addEventListener('storage',e=>{
 if((viewState==='exam'||viewState==='paused')&&e.key===storeKey+activeKey(p)){
 home();toast('Attempt changed in another tab. Continue there or resume here.')
 }else if(viewState==='home'&&!modal.open&&e.key?.startsWith(storeKey)){home()}
});
setInterval(()=>{if(tick()&&Date.now()-(run.sync||0)>5000){run.sync=Date.now();saveRun()}},250);

// Finished attempts are append-only. Guest attempts keep the original v1 keys.
// Use an explicit copy action so a shared browser cannot silently attach a guest's data.
const cfg=window.TESTROOM_CONFIG||{};
let user=null,client=null,cloudState='Guest · saved on this device',syncJob=null,accountEpoch=0;
const guestKey='testroom:v1:';
const cloudReady=/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url||'')&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(cfg.publishableKey||'');
const redirect=()=>location.origin+location.pathname;
function cloudStatus(message){
 cloudState=message;
 for(const el of document.querySelectorAll('#cloudState,#accountStatus'))el.textContent=message;
}
function cleanAttempt(r){
 const pp=papers.find(pp=>pp.id===r?.paper);
 if(!pp||!Array.isArray(r.items)||r.items.length!==pp.questions.length||!Number.isFinite(r.finished)||!Number.isFinite(r.used)||
   !/^\d+-[a-z0-9]+$/.test(r.id)||!r.items.every(x=>x&&Number.isFinite(x.ms)&&x.ms>=0&&typeof x.saved==='string'&&/^(?:[ABCD]|-?\d{1,14})?$/.test(x.saved)))return null;
 const safe={paper:pp.id,id:r.id,title:pp.title+' · '+pp.subtitle,finished:r.finished,used:r.used,auto:!!r.auto,
 items:r.items.map(x=>({ms:x.ms,saved:x.saved,visited:!!x.visited,flag:!!x.flag}))};
 safe.total=score(pp,safe).total;
 return safe;
}
function guests(){
 const rows=[];
 try{for(let i=0;i<localStorage.length;i++){
 const key=localStorage.key(i);if(!key?.startsWith(guestKey+'score:'))continue;
 const r=cleanAttempt(JSON.parse(localStorage.getItem(key)));if(r&&!get(resultKey(r.id)))rows.push(r);
 }}catch{}
 return rows;
}
function account(){
 if(!cloudReady||!client){
 show('Account setup',cloudReady?'Sign-in could not load. Check your connection and reload.':'<p>Guest mode is active. To enable email accounts and cross-device results, connect a Supabase project using the included setup guide.</p><p>Existing guest scores stay here until you choose to copy them into an account.</p>',btn('close','Continue as guest','primary'));return
 }
 if(user){
 const n=guests().length;
 show('Your account',`<h3>${esc(user.email)}</h3><p id="accountStatus">${esc(cloudState)}</p><p>Completed attempts sync to this account. Paused papers stay on this device.</p>
 ${n?`<p>Only copy guest results if they are yours. This leaves the originals on this device.</p><br>${btn('copyguest','Copy '+n+' guest result'+(n===1?'':'s')+' to account')}`:''}
 <p class="small sub">This browser keeps a local cache. Use a personal device.</p>`,btn('logout','Sign out')+btn('sync','Sync now','primary'));return
 }
 authDialog('signin')
}
function authDialog(mode){
 const recovery=mode==='newpass',reset=mode==='reset',signup=mode==='signup';
 const name=recovery?'Choose new password':reset?'Reset password':signup?'Create account':'Sign in';
 show(name,`<form id="accountForm" data-mode="${mode}">
 ${recovery?'':'<label>Email<input type="email" autocomplete="email" name="email" required></label>'}
 ${reset?'':`<label>Password<input type="password" autocomplete="${signup||recovery?'new-password':'current-password'}" name="password" minlength="8" placeholder="At least 8 characters" required></label>`}
 <button class="primary" type="submit">${name}</button>
 ${cfg.google&&!reset&&!recovery?btn('google','Continue with Google'):''}
 <div role="status" id="authMessage"></div></form>`,
 recovery?'':signup||reset?btn('signin','Back to sign in','plain'):btn('resetpw','Forgot password?','plain')+btn('signup','Create account','blue'));
}
function authMessage(msg){const el=$('#authMessage');if(el)el.textContent=msg;else toast(msg)}
document.addEventListener('submit',async e=>{
 const f=e.target;if(f.id!=='accountForm')return;
 e.preventDefault();
 const mode=f.dataset.mode,email=f.elements.email?.value.trim(),password=f.elements.password?.value;
 const send=f.querySelector('[type=submit]');send.disabled=true;authMessage('Please wait…');
 try{
 const {data,error}=await (mode==='signup'?client.auth.signUp({email,password,options:{emailRedirectTo:redirect()}}):
 mode==='reset'?client.auth.resetPasswordForEmail(email,{redirectTo:redirect()}):
 mode==='newpass'?client.auth.updateUser({password}):client.auth.signInWithPassword({email,password}));
 if(error)throw error;
 if(mode==='reset'||(mode==='signup'&&!data.session)){authMessage('Check your email for the link, including your spam folder.');return}
 modal.close();if(mode==='newpass')toast('Password updated.')
 }catch(err){authMessage(err.message||'Sign-in failed. Please retry.')}
 finally{send.disabled=false}
});
async function syncResults(){
 if(!user||!client)return;
 if(syncJob){syncJob.again=true;return syncJob.promise}
 const id=user.id,epoch=accountEpoch,job={again:false};syncJob=job;
 job.promise=(async()=>{
 try{
 cloudStatus('Syncing results…');
 const known=new Set();
 for(let start=0;;start+=100){
 const {data,error}=await client.from('testroom_attempts').select('attempt_id,payload').eq('user_id',id).order('attempt_id').range(start,start+99);
 if(epoch!==accountEpoch)return;
 if(error)throw error;
 for(const row of data){
 const r=cleanAttempt(row.payload);
 if(!r||r.id!==row.attempt_id)continue;
 known.add(r.id);memory[r.id]=r;if(!get(resultKey(r.id)))put(resultKey(r.id),r);
 }
 if(data.length<100)break;
 }
 readHistory();
 const pending=historyList.filter(r=>!known.has(r.id)).map(cleanAttempt).filter(Boolean);
 for(let k=0;k<pending.length;k+=50){
 if(epoch!==accountEpoch)return;
 const rows=pending.slice(k,k+50).map(r=>({user_id:id,attempt_id:r.id,payload:r}));
 const {error}=await client.from('testroom_attempts').upsert(rows,{onConflict:'user_id,attempt_id',ignoreDuplicates:true});
 if(error)throw error
 }
 if(epoch!==accountEpoch)return;
 cloudStatus('Synced · '+historyList.length+' results');
 if(viewState==='home'&&!modal.open)home();
 }catch(err){
 if(epoch===accountEpoch){cloudStatus('Sync failed · retry in Account');toast('Results are local only. Check your connection and database setup.')}
 }finally{
 if(syncJob===job){syncJob=null;if(job.again)syncResults()}
 }
 })();
 return job.promise
}
function changeUser(event,session){
 const next=session?.user||null;
 if(user?.id!==next?.id||!viewState){
 if(run&&viewState==='exam'&&tick()){run.paused=true;saveRun()}
 accountEpoch++;waiting++;tab='papers';rev='wrong';search='';revSub='All';revisionPage=0;syncJob=null;user=next;
 storeKey=user?guestKey+'account:'+user.id+':':guestKey;
 memory={};historyList=[];limit=get('limit',144);cloudStatus(user?'Syncing results…':'Guest · saved on this device');home();
 if(user)syncResults()
 }
 if(event==='PASSWORD_RECOVERY')authDialog('newpass')
}
function boot(){
 document.documentElement.className=getTheme();
 if(!cloudReady){home();return}
 root.innerHTML='<main class="page"><h2>Opening Testroom…</h2></main>';
 const loader=document.createElement('script');
 loader.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
 loader.onerror=()=>{home();toast('Sign-in unavailable. You are in guest mode.')};
 loader.onload=()=>{
 try{
 client=window.supabase.createClient(cfg.url,cfg.publishableKey);
 client.auth.onAuthStateChange((event,session)=>setTimeout(()=>changeUser(event,session),0))
 }catch{loader.onerror()}
 };
 document.head.appendChild(loader);
 setTimeout(()=>{if(!viewState){home();toast('Sign-in is taking longer than expected. Guest mode enabled.')}},9000)
}
window.addEventListener('online',()=>{if(user)syncResults()});
function getTheme(){try{return localStorage.getItem('testroom-theme')==='light'?'light':'dark'}catch{return 'dark'}}
function changeTheme(){
 const next=document.documentElement.className==='dark'?'light':'dark';
 document.documentElement.className=next;
 try{localStorage.setItem('testroom-theme',next)}catch{}
 document.querySelectorAll('[data-act="theme"]').forEach(el=>el.innerHTML=themeIcon())
}
function themeIcon(){return icon(document.documentElement.className==='dark'?'sun':'moon')}


boot();
