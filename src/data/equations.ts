/*
 * Equations for Edexcel A Level Chemistry (9CH0), grouped by topic.
 * Topic numbers and order follow the ChemRevise Edexcel revision guides (1–19),
 * which follow the specification's topic order.
 *
 * Notation used in `a` (answer) strings, turned into proper formatting by src/lib/format.tsx:
 *   digits straight after a letter, ) or ]  -> subscript      e.g. H2SO4, (CH3)3C
 *   ^...  -> superscript up to the next space or bracket          e.g. Fe^3+(aq), e^-, SO4^2-
 *   _x    -> subscript of a letter                                e.g. -[CH2-CH2]-_n
 *   ->    -> reaction arrow,   <=>  -> equilibrium arrow
 * Each item: id (never change it once published: progress is stored by id),
 *   q = what you're asked, a = the answer, c = conditions (optional), n = notes (optional).
 */
import type { Topic } from "./types";

export const TOPICS: Topic[] = [
{
  n: 1, title: "Atomic structure and the periodic table", year: 1,
  sections: [
    { name: "Ionisation energies", items: [
      { id: "1-ie-na", q: "First ionisation energy of sodium", a: "Na(g) -> Na^+(g) + e^-", n: "Ionisation energies are always for gaseous atoms/ions, one mole of electrons removed." },
      { id: "1-ie-o", q: "First ionisation energy of oxygen", a: "O(g) -> O^+(g) + e^-" },
      { id: "1-ie2-mg", q: "Second ionisation energy of magnesium", a: "Mg^+(g) -> Mg^2+(g) + e^-" },
      { id: "1-ie3-al", q: "Third ionisation energy of aluminium", a: "Al^2+(g) -> Al^3+(g) + e^-" }
    ]},
    { name: "Mass spectrometry", items: [
      { id: "1-ms-ionise", q: "Ionisation of a gaseous atom X by electron bombardment in a mass spectrometer", a: "X(g) + e^- -> X^+(g) + 2e^-", n: "A high-energy electron knocks out an electron from the atom." }
    ]}
  ]
},
{
  n: 2, title: "Bonding and structure", year: 1,
  sections: [
    { name: "Dative covalent bonds", items: [
      { id: "2-nh4", q: "Formation of the ammonium ion from ammonia (dative bond)", a: "NH3 + H^+ -> NH4^+", n: "The lone pair on N forms a dative bond to H^+." },
      { id: "2-h3o", q: "Formation of the oxonium (hydronium) ion from water", a: "H2O + H^+ -> H3O^+" },
      { id: "2-nh3bf3", q: "Ammonia reacting with boron trifluoride", a: "NH3 + BF3 -> H3NBF3", n: "N donates its lone pair to the electron-deficient B." },
      { id: "2-al2cl6", q: "Formation of the aluminium chloride dimer", a: "2AlCl3 -> Al2Cl6", n: "Cl lone pairs form dative bonds to Al." }
    ]}
  ]
},
{
  n: 3, title: "Redox I", year: 1,
  sections: [
    { name: "Half-equations and redox", items: [
      { id: "3-zn-half", q: "Half-equation: zinc atoms being oxidised", a: "Zn -> Zn^2+ + 2e^-" },
      { id: "3-cl2-half", q: "Half-equation: chlorine being reduced to chloride ions", a: "Cl2 + 2e^- -> 2Cl^-" },
      { id: "3-zn-cu", q: "Ionic equation: zinc displacing copper from copper(II) sulfate solution", a: "Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)" },
      { id: "3-mg-hcl", q: "Magnesium reacting with dilute hydrochloric acid", a: "Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)" },
      { id: "3-mg-h-ionic", q: "Ionic equation: magnesium reacting with any dilute acid", a: "Mg(s) + 2H^+(aq) -> Mg^2+(aq) + H2(g)" },
      { id: "3-fe-cl2", q: "Iron burning in chlorine to form iron(III) chloride", a: "2Fe(s) + 3Cl2(g) -> 2FeCl3(s)" },
      { id: "3-cu-disprop", q: "Disproportionation of copper(I) ions in aqueous solution", a: "2Cu^+(aq) -> Cu(s) + Cu^2+(aq)", n: "Cu is both oxidised (+1 to +2) and reduced (+1 to 0)." }
    ]}
  ]
},
{
  n: 4, title: "Inorganic chemistry and the periodic table", year: 1,
  sections: [
    { name: "Group 2 elements", items: [
      { id: "4-mg-o2", q: "Magnesium burning in oxygen", a: "2Mg(s) + O2(g) -> 2MgO(s)", n: "Bright white flame, white solid." },
      { id: "4-ca-cl2", q: "Calcium reacting with chlorine", a: "Ca(s) + Cl2(g) -> CaCl2(s)" },
      { id: "4-mg-water", q: "Magnesium reacting with cold water", a: "Mg(s) + 2H2O(l) -> Mg(OH)2(aq) + H2(g)", n: "Very slow. Mg(OH)2 is only sparingly soluble." },
      { id: "4-mg-steam", q: "Magnesium reacting with steam", a: "Mg(s) + H2O(g) -> MgO(s) + H2(g)", n: "Burns with a bright white flame; gives the oxide, not the hydroxide." },
      { id: "4-ca-water", q: "Calcium reacting with water", a: "Ca(s) + 2H2O(l) -> Ca(OH)2(aq) + H2(g)", n: "Fizzing; cloudy white suspension forms as Ca(OH)2 is only slightly soluble." },
      { id: "4-ba-water", q: "Barium reacting with water", a: "Ba(s) + 2H2O(l) -> Ba(OH)2(aq) + H2(g)", n: "Reactivity increases down the group." }
    ]},
    { name: "Group 2 oxides and hydroxides", items: [
      { id: "4-cao-water", q: "Calcium oxide reacting with water", a: "CaO(s) + H2O(l) -> Ca(OH)2(aq)", n: "Alkaline solution; pH about 12." },
      { id: "4-mgo-hcl", q: "Magnesium oxide reacting with hydrochloric acid", a: "MgO(s) + 2HCl(aq) -> MgCl2(aq) + H2O(l)" },
      { id: "4-caoh-hcl", q: "Calcium hydroxide reacting with hydrochloric acid", a: "Ca(OH)2(aq) + 2HCl(aq) -> CaCl2(aq) + 2H2O(l)" },
      { id: "4-mgoh-hno3", q: "Magnesium hydroxide reacting with nitric acid", a: "Mg(OH)2(s) + 2HNO3(aq) -> Mg(NO3)2(aq) + 2H2O(l)" }
    ]},
    { name: "Thermal stability of Group 1 and 2 compounds", items: [
      { id: "4-caco3", q: "Thermal decomposition of calcium carbonate", a: "CaCO3(s) -> CaO(s) + CO2(g)", n: "Group 2 carbonates become more stable down the group." },
      { id: "4-mgco3", q: "Thermal decomposition of magnesium carbonate", a: "MgCO3(s) -> MgO(s) + CO2(g)" },
      { id: "4-li2co3", q: "Thermal decomposition of lithium carbonate", a: "Li2CO3(s) -> Li2O(s) + CO2(g)", n: "The only Group 1 carbonate that decomposes at Bunsen temperatures." },
      { id: "4-mgno3", q: "Thermal decomposition of magnesium nitrate", a: "2Mg(NO3)2(s) -> 2MgO(s) + 4NO2(g) + O2(g)", n: "Brown gas (NO2) seen. Same pattern for all Group 2 nitrates." },
      { id: "4-nano3", q: "Thermal decomposition of sodium nitrate", a: "2NaNO3(s) -> 2NaNO2(s) + O2(g)", n: "Group 1 nitrates (except Li) form the nitrite and oxygen only." },
      { id: "4-lino3", q: "Thermal decomposition of lithium nitrate", a: "4LiNO3(s) -> 2Li2O(s) + 4NO2(g) + O2(g)", n: "Li behaves like Group 2 because Li^+ is small and highly polarising." }
    ]},
    { name: "Group 7: halogens", items: [
      { id: "4-cl2-br", q: "Ionic equation: chlorine water added to potassium bromide solution", a: "Cl2(aq) + 2Br^-(aq) -> 2Cl^-(aq) + Br2(aq)", n: "Solution turns orange/yellow." },
      { id: "4-cl2-i", q: "Ionic equation: chlorine water added to potassium iodide solution", a: "Cl2(aq) + 2I^-(aq) -> 2Cl^-(aq) + I2(aq)", n: "Solution turns brown." },
      { id: "4-br2-i", q: "Ionic equation: bromine water added to potassium iodide solution", a: "Br2(aq) + 2I^-(aq) -> 2Br^-(aq) + I2(aq)" },
      { id: "4-cl2-water", q: "Chlorine reacting with water", a: "Cl2(g) + H2O(l) <=> HCl(aq) + HClO(aq)", n: "Disproportionation: Cl goes from 0 to −1 and +1." },
      { id: "4-cl2-cold-naoh", q: "Chlorine reacting with cold, dilute sodium hydroxide (making bleach)", a: "Cl2 + 2NaOH -> NaCl + NaClO + H2O", n: "Disproportionation: 0 to −1 and +1." },
      { id: "4-cl2-hot-naoh", q: "Chlorine reacting with hot, concentrated sodium hydroxide", a: "3Cl2 + 6NaOH -> 5NaCl + NaClO3 + 3H2O", n: "Disproportionation: 0 to −1 and +5." },
      { id: "4-hcl-water", q: "Hydrogen chloride dissolving in water", a: "HCl(g) + H2O(l) -> H3O^+(aq) + Cl^-(aq)" },
      { id: "4-hcl-nh3", q: "Hydrogen chloride gas reacting with ammonia gas", a: "NH3(g) + HCl(g) -> NH4Cl(s)", n: "White smoke: a test for HCl (or for NH3)." }
    ]},
    { name: "Halides with concentrated sulfuric acid", items: [
      { id: "4-nacl-h2so4", q: "Solid sodium chloride with concentrated sulfuric acid", a: "NaCl(s) + H2SO4(l) -> NaHSO4(s) + HCl(g)", n: "Misty white fumes. Not a redox reaction." },
      { id: "4-nabr-h2so4", q: "Solid sodium bromide with concentrated sulfuric acid (first step)", a: "NaBr(s) + H2SO4(l) -> NaHSO4(s) + HBr(g)" },
      { id: "4-hbr-h2so4", q: "Hydrogen bromide reducing concentrated sulfuric acid", a: "2HBr + H2SO4 -> Br2 + SO2 + 2H2O", n: "Orange-brown fumes of Br2; S goes from +6 to +4." },
      { id: "4-nai-h2so4", q: "Solid sodium iodide with concentrated sulfuric acid (first step)", a: "NaI(s) + H2SO4(l) -> NaHSO4(s) + HI(g)" },
      { id: "4-hi-so2", q: "Hydrogen iodide reducing sulfuric acid to sulfur dioxide", a: "2HI + H2SO4 -> I2 + SO2 + 2H2O" },
      { id: "4-hi-s", q: "Hydrogen iodide reducing sulfuric acid to sulfur", a: "6HI + H2SO4 -> 3I2 + S + 4H2O", n: "Yellow solid; S goes from +6 to 0." },
      { id: "4-hi-h2s", q: "Hydrogen iodide reducing sulfuric acid to hydrogen sulfide", a: "8HI + H2SO4 -> 4I2 + H2S + 4H2O", n: "Bad egg smell; S goes from +6 to −2. Purple fumes / black solid of I2." }
    ]},
    { name: "Tests for ions", items: [
      { id: "4-agcl", q: "Ionic equation: silver nitrate added to a chloride solution", a: "Ag^+(aq) + Cl^-(aq) -> AgCl(s)", n: "White precipitate, dissolves in dilute NH3." },
      { id: "4-agbr", q: "Ionic equation: silver nitrate added to a bromide solution", a: "Ag^+(aq) + Br^-(aq) -> AgBr(s)", n: "Cream precipitate, dissolves in concentrated NH3 only." },
      { id: "4-agi", q: "Ionic equation: silver nitrate added to an iodide solution", a: "Ag^+(aq) + I^-(aq) -> AgI(s)", n: "Yellow precipitate, insoluble in concentrated NH3." },
      { id: "4-agcl-nh3", q: "Silver chloride dissolving in ammonia solution", a: "AgCl(s) + 2NH3(aq) -> [Ag(NH3)2]^+(aq) + Cl^-(aq)" },
      { id: "4-co3-test", q: "Ionic equation: test for carbonate ions with dilute acid", a: "CO3^2-(aq) + 2H^+(aq) -> CO2(g) + H2O(l)", n: "Fizzing; gas turns limewater cloudy." },
      { id: "4-limewater", q: "Carbon dioxide turning limewater cloudy", a: "Ca(OH)2(aq) + CO2(g) -> CaCO3(s) + H2O(l)" },
      { id: "4-so4-test", q: "Ionic equation: test for sulfate ions with barium chloride", a: "Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)", n: "White precipitate. Acidify with HCl first to remove carbonate." },
      { id: "4-nh4-test", q: "Ionic equation: test for ammonium ions with warm sodium hydroxide", a: "NH4^+(aq) + OH^-(aq) -> NH3(g) + H2O(l)", n: "Gas turns damp red litmus blue." }
    ]}
  ]
},
{
  n: 5, title: "Formulae, equations and amounts of substance", year: 1,
  sections: [
    { name: "Common reactions in calculations", items: [
      { id: "5-naoh-hcl", q: "Sodium hydroxide neutralising hydrochloric acid", a: "NaOH(aq) + HCl(aq) -> NaCl(aq) + H2O(l)" },
      { id: "5-neut-ionic", q: "Ionic equation for neutralisation", a: "H^+(aq) + OH^-(aq) -> H2O(l)" },
      { id: "5-na2co3-hcl", q: "Sodium carbonate reacting with hydrochloric acid", a: "Na2CO3(aq) + 2HCl(aq) -> 2NaCl(aq) + H2O(l) + CO2(g)" },
      { id: "5-naoh-h2so4", q: "Sodium hydroxide reacting with sulfuric acid", a: "2NaOH(aq) + H2SO4(aq) -> Na2SO4(aq) + 2H2O(l)" },
      { id: "5-ch4-comb", q: "Complete combustion of methane", a: "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)" },
      { id: "5-cuso4-hyd", q: "Heating hydrated copper(II) sulfate to remove water of crystallisation", a: "CuSO4·5H2O(s) -> CuSO4(s) + 5H2O(g)", n: "Blue crystals become a white powder." },
      { id: "5-agno3-nacl", q: "Full equation: silver nitrate solution reacting with sodium chloride solution", a: "AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)" }
    ]}
  ]
},
{
  n: 6, title: "Organic chemistry I", year: 1,
  sections: [
    { name: "Alkanes and fuels", items: [
      { id: "6-octane-comb", q: "Complete combustion of octane", a: "C8H18 + 12½O2 -> 8CO2 + 9H2O", n: "Or doubled: 2C8H18 + 25O2 -> 16CO2 + 18H2O." },
      { id: "6-octane-co", q: "Incomplete combustion of octane forming carbon monoxide", a: "C8H18 + 8½O2 -> 8CO + 9H2O" },
      { id: "6-methane-c", q: "Incomplete combustion of methane forming carbon (soot)", a: "CH4 + O2 -> C + 2H2O" },
      { id: "6-cracking", q: "Cracking decane into octane and ethene", a: "C10H22 -> C8H18 + C2H4", c: "Zeolite catalyst, about 450 °C (or high temperature for thermal cracking)", n: "Any balanced equation giving a shorter alkane plus an alkene." },
      { id: "6-reform", q: "Reforming hexane into cyclohexane", a: "C6H14 -> C6H12 + H2", c: "Platinum catalyst, heat", n: "Reforming makes branched and cyclic hydrocarbons, which burn more efficiently." },
      { id: "6-catconv", q: "Removal of carbon monoxide and nitrogen monoxide in a catalytic converter", a: "2CO + 2NO -> 2CO2 + N2", c: "Pt/Rh catalyst" }
    ]},
    { name: "Free-radical substitution of methane with chlorine", items: [
      { id: "6-fr-init", q: "Initiation step", a: "Cl2 -> 2Cl•", c: "UV light", n: "Homolytic fission." },
      { id: "6-fr-prop1", q: "First propagation step", a: "CH4 + Cl• -> CH3• + HCl" },
      { id: "6-fr-prop2", q: "Second propagation step", a: "CH3• + Cl2 -> CH3Cl + Cl•" },
      { id: "6-fr-term1", q: "Termination step forming chloromethane", a: "CH3• + Cl• -> CH3Cl" },
      { id: "6-fr-term2", q: "Termination step forming ethane", a: "CH3• + CH3• -> C2H6", n: "Explains why traces of ethane are found." },
      { id: "6-fr-further", q: "Propagation step for further substitution: chloromethane to dichloromethane (first step)", a: "CH3Cl + Cl• -> CH2Cl• + HCl" }
    ]},
    { name: "Alkenes", items: [
      { id: "6-ethene-h2", q: "Ethene reacting with hydrogen", a: "CH2=CH2 + H2 -> CH3CH3", c: "Nickel catalyst, about 150 °C" },
      { id: "6-ethene-br2", q: "Ethene reacting with bromine", a: "CH2=CH2 + Br2 -> CH2BrCH2Br", c: "Room temperature", n: "Product: 1,2-dibromoethane. Bromine water decolourises (test for C=C)." },
      { id: "6-propene-hbr", q: "Propene reacting with hydrogen bromide (major product)", a: "CH3CH=CH2 + HBr -> CH3CHBrCH3", n: "Major product 2-bromopropane via the more stable secondary carbocation." },
      { id: "6-ethene-hbr", q: "Ethene reacting with hydrogen bromide", a: "CH2=CH2 + HBr -> CH3CH2Br" },
      { id: "6-ethene-steam", q: "Hydration of ethene to ethanol", a: "CH2=CH2 + H2O -> CH3CH2OH", c: "Steam, H3PO4 catalyst, 300 °C, 60 atm" },
      { id: "6-ethene-kmno4", q: "Ethene oxidised by acidified potassium manganate(VII)", a: "CH2=CH2 + [O] + H2O -> HOCH2CH2OH", c: "Acidified KMnO4, room temperature", n: "Purple to colourless; product ethane-1,2-diol." },
      { id: "6-poly-chloro", q: "Addition polymerisation of chloroethene", a: "nCH2=CHCl -> -[CH2-CHCl]-_n", n: "Product: poly(chloroethene), PVC." },
      { id: "6-poly-propene", q: "Addition polymerisation of propene", a: "nCH2=CHCH3 -> -[CH2-CH(CH3)]-_n" }
    ]},
    { name: "Halogenoalkanes", items: [
      { id: "6-halo-naoh", q: "Bromoethane with aqueous sodium hydroxide", a: "CH3CH2Br + NaOH -> CH3CH2OH + NaBr", c: "Aqueous NaOH, heat under reflux", n: "Nucleophilic substitution; OH^- is the nucleophile." },
      { id: "6-halo-water", q: "Hydrolysis of bromoethane by water (rate experiment with AgNO3)", a: "CH3CH2Br + H2O -> CH3CH2OH + H^+ + Br^-", c: "Water in ethanol with AgNO3(aq), warm", n: "Br^- then forms a cream AgBr precipitate. Rate: iodo > bromo > chloro." },
      { id: "6-halo-koh-eth", q: "Bromoethane with ethanolic potassium hydroxide", a: "CH3CH2Br + KOH -> CH2=CH2 + KBr + H2O", c: "KOH dissolved in ethanol, heat under reflux", n: "Elimination; OH^- acts as a base." },
      { id: "6-halo-nh3", q: "Bromoethane with excess ammonia", a: "CH3CH2Br + 2NH3 -> CH3CH2NH2 + NH4Br", c: "Excess concentrated NH3 in ethanol, heat in a sealed tube", n: "Product: ethylamine. Excess NH3 limits further substitution." }
    ]},
    { name: "Alcohols", items: [
      { id: "6-eth-comb", q: "Complete combustion of ethanol", a: "C2H5OH + 3O2 -> 2CO2 + 3H2O" },
      { id: "6-alc-pcl5", q: "Ethanol reacting with phosphorus(V) chloride", a: "CH3CH2OH + PCl5 -> CH3CH2Cl + POCl3 + HCl", c: "Room temperature", n: "Steamy white fumes of HCl: a test for the –OH group." },
      { id: "6-kbr-h2so4", q: "Making hydrogen bromide in situ from potassium bromide and sulfuric acid", a: "KBr + H2SO4 -> KHSO4 + HBr", c: "50% concentrated H2SO4" },
      { id: "6-alc-hbr", q: "Ethanol reacting with hydrogen bromide", a: "CH3CH2OH + HBr -> CH3CH2Br + H2O", c: "KBr + 50% H2SO4, heat" },
      { id: "6-alc-pi3", q: "Ethanol reacting with phosphorus(III) iodide", a: "3CH3CH2OH + PI3 -> 3CH3CH2I + H3PO3", c: "Red phosphorus and iodine, heat under reflux" },
      { id: "6-alc-aldehyde", q: "Oxidation of ethanol to an aldehyde", a: "CH3CH2OH + [O] -> CH3CHO + H2O", c: "K2Cr2O7 / H2SO4, heat and distil off the aldehyde as it forms", n: "Orange to green." },
      { id: "6-alc-acid", q: "Oxidation of ethanol to a carboxylic acid", a: "CH3CH2OH + 2[O] -> CH3COOH + H2O", c: "Excess K2Cr2O7 / H2SO4, heat under reflux" },
      { id: "6-alc-ketone", q: "Oxidation of propan-2-ol", a: "CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O", c: "K2Cr2O7 / H2SO4, heat under reflux", n: "Secondary alcohol to ketone (propanone). Tertiary alcohols are not oxidised." },
      { id: "6-alc-dehyd", q: "Dehydration of ethanol", a: "CH3CH2OH -> CH2=CH2 + H2O", c: "Concentrated H3PO4 (or H2SO4), heat" }
    ]}
  ]
},
{
  n: 7, title: "Modern analytical techniques I", year: 1,
  sections: [
    { name: "Mass spectrometry of organic compounds", items: [
      { id: "7-mol-ion", q: "Formation of the molecular ion of molecule M", a: "M(g) + e^- -> M^+•(g) + 2e^-" },
      { id: "7-frag", q: "General fragmentation of a molecular ion", a: "M^+• -> X^+ + Y•", n: "Only the charged fragment X^+ is detected." },
      { id: "7-frag-propane", q: "Fragmentation of the propane molecular ion to give the peak at m/z = 29", a: "CH3CH2CH3^+• -> CH3CH2^+ + CH3•" }
    ]}
  ]
},
{
  n: 8, title: "Energetics I", year: 1,
  sections: [
    { name: "Equations for enthalpy changes", items: [
      { id: "8-hf-water", q: "Standard enthalpy change of formation of water", a: "H2(g) + ½O2(g) -> H2O(l)", n: "One mole of product from elements in their standard states." },
      { id: "8-hf-ethanol", q: "Standard enthalpy change of formation of ethanol", a: "2C(s) + 3H2(g) + ½O2(g) -> C2H5OH(l)" },
      { id: "8-hf-nacl", q: "Standard enthalpy change of formation of sodium chloride", a: "Na(s) + ½Cl2(g) -> NaCl(s)" },
      { id: "8-hc-methane", q: "Standard enthalpy change of combustion of methane", a: "CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)", n: "One mole of substance burned completely in oxygen." },
      { id: "8-hc-ethanol", q: "Standard enthalpy change of combustion of ethanol", a: "C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)" },
      { id: "8-hneut", q: "Standard enthalpy change of neutralisation (ionic)", a: "H^+(aq) + OH^-(aq) -> H2O(l)", n: "Per mole of water formed." },
      { id: "8-hat-cl", q: "Standard enthalpy change of atomisation of chlorine", a: "½Cl2(g) -> Cl(g)", n: "Per mole of gaseous atoms formed." },
      { id: "8-bond-ch", q: "Breaking all the C–H bonds in methane (used for the mean bond enthalpy)", a: "CH4(g) -> C(g) + 4H(g)" }
    ]},
    { name: "Enthalpy experiments", items: [
      { id: "8-zn-cuso4", q: "Zinc powder added to copper(II) sulfate solution (enthalpy change of reaction)", a: "Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)" },
      { id: "8-khco3", q: "Thermal decomposition of potassium hydrogencarbonate (Hess's law practical)", a: "2KHCO3(s) -> K2CO3(s) + CO2(g) + H2O(l)", n: "Found indirectly from the reactions of KHCO3 and K2CO3 with HCl." },
      { id: "8-khco3-hcl", q: "Potassium hydrogencarbonate reacting with hydrochloric acid", a: "KHCO3(s) + HCl(aq) -> KCl(aq) + H2O(l) + CO2(g)" },
      { id: "8-k2co3-hcl", q: "Potassium carbonate reacting with hydrochloric acid", a: "K2CO3(s) + 2HCl(aq) -> 2KCl(aq) + H2O(l) + CO2(g)" }
    ]}
  ]
},
{
  n: 9, title: "Kinetics I", year: 1,
  sections: [
    { name: "Rate experiments and catalysis", items: [
      { id: "9-h2o2", q: "Catalytic decomposition of hydrogen peroxide", a: "2H2O2(aq) -> 2H2O(l) + O2(g)", c: "MnO2 catalyst" },
      { id: "9-caco3-hcl", q: "Marble chips reacting with hydrochloric acid", a: "CaCO3(s) + 2HCl(aq) -> CaCl2(aq) + H2O(l) + CO2(g)" },
      { id: "9-thio-hcl", q: "Sodium thiosulfate reacting with hydrochloric acid (disappearing cross)", a: "Na2S2O3(aq) + 2HCl(aq) -> 2NaCl(aq) + SO2(g) + S(s) + H2O(l)", n: "Sulfur precipitate makes the mixture cloudy." }
    ]}
  ]
},
{
  n: 10, title: "Equilibrium I", year: 1,
  sections: [
    { name: "Industrial and lab equilibria", items: [
      { id: "10-haber", q: "Haber process", a: "N2(g) + 3H2(g) <=> 2NH3(g)", c: "Iron catalyst, about 450 °C, 200 atm", n: "ΔH negative." },
      { id: "10-contact", q: "Contact process: oxidation of sulfur dioxide", a: "2SO2(g) + O2(g) <=> 2SO3(g)", c: "V2O5 catalyst, about 450 °C, 1–2 atm" },
      { id: "10-methanol", q: "Making methanol from carbon monoxide and hydrogen", a: "CO(g) + 2H2(g) <=> CH3OH(g)" },
      { id: "10-ester", q: "Esterification: ethanoic acid and ethanol", a: "CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O", c: "Concentrated H2SO4 catalyst, heat" },
      { id: "10-no2", q: "Equilibrium between nitrogen dioxide and dinitrogen tetroxide", a: "2NO2(g) <=> N2O4(g)", n: "Brown NO2 vs colourless N2O4; forward reaction exothermic." },
      { id: "10-fescn", q: "Iron(III) ions with thiocyanate ions", a: "Fe^3+(aq) + SCN^-(aq) <=> [Fe(SCN)]^2+(aq)", n: "Blood-red complex." }
    ]}
  ]
},
{
  n: 11, title: "Equilibrium II", year: 2,
  sections: [
    { name: "Kc and Kp examples", items: [
      { id: "11-hi", q: "Hydrogen and iodine forming hydrogen iodide", a: "H2(g) + I2(g) <=> 2HI(g)", n: "Equal moles of gas on each side: Kc has no units." },
      { id: "11-pcl5", q: "Dissociation of phosphorus(V) chloride", a: "PCl5(g) <=> PCl3(g) + Cl2(g)" },
      { id: "11-n2o4", q: "Dissociation of dinitrogen tetroxide", a: "N2O4(g) <=> 2NO2(g)" },
      { id: "11-steam-ref", q: "Steam reforming of methane", a: "CH4(g) + H2O(g) <=> CO(g) + 3H2(g)" },
      { id: "11-caco3-eq", q: "Heterogeneous equilibrium: calcium carbonate in a closed container", a: "CaCO3(s) <=> CaO(s) + CO2(g)", n: "Solids are left out of Kp: Kp = p(CO2)." }
    ]}
  ]
},
{
  n: 12, title: "Acid–base equilibria", year: 2,
  sections: [
    { name: "Brønsted–Lowry acids and bases", items: [
      { id: "12-hcl-water", q: "Hydrochloric acid as a strong acid in water", a: "HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)" },
      { id: "12-ethanoic-diss", q: "Dissociation of ethanoic acid (weak acid)", a: "CH3COOH(aq) <=> CH3COO^-(aq) + H^+(aq)", n: "Ka = [CH3COO^-][H^+] / [CH3COOH]" },
      { id: "12-nh3-water", q: "Ammonia acting as a weak base in water", a: "NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)" },
      { id: "12-water", q: "Ionisation of water", a: "H2O(l) <=> H^+(aq) + OH^-(aq)", n: "Kw = [H^+][OH^-] = 1.00 × 10^-14 mol^2 dm^-6 at 298 K." },
      { id: "12-ethanoic-naoh", q: "Ethanoic acid reacting with sodium hydroxide", a: "CH3COOH(aq) + NaOH(aq) -> CH3COONa(aq) + H2O(l)" }
    ]},
    { name: "Buffers and salt hydrolysis", items: [
      { id: "12-buf-acid", q: "Ethanoate buffer: how it removes added acid", a: "CH3COO^-(aq) + H^+(aq) -> CH3COOH(aq)" },
      { id: "12-buf-alkali", q: "Ethanoate buffer: how it removes added alkali", a: "CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)" },
      { id: "12-nh4-buffer", q: "Ammonia / ammonium chloride buffer: how it removes added acid", a: "NH3(aq) + H^+(aq) -> NH4^+(aq)" },
      { id: "12-ethanoate-hyd", q: "Why sodium ethanoate solution is alkaline", a: "CH3COO^-(aq) + H2O(l) <=> CH3COOH(aq) + OH^-(aq)" },
      { id: "12-nh4-hyd", q: "Why ammonium chloride solution is acidic", a: "NH4^+(aq) <=> NH3(aq) + H^+(aq)" }
    ]}
  ]
},
{
  n: 13, title: "Energetics II", year: 2,
  sections: [
    { name: "Born–Haber cycle terms", items: [
      { id: "13-le-nacl", q: "Lattice energy of sodium chloride", a: "Na^+(g) + Cl^-(g) -> NaCl(s)", n: "Edexcel defines lattice energy as formation of the lattice from gaseous ions (exothermic)." },
      { id: "13-le-mgo", q: "Lattice energy of magnesium oxide", a: "Mg^2+(g) + O^2-(g) -> MgO(s)" },
      { id: "13-le-mgcl2", q: "Lattice energy of magnesium chloride", a: "Mg^2+(g) + 2Cl^-(g) -> MgCl2(s)" },
      { id: "13-ea1-cl", q: "First electron affinity of chlorine", a: "Cl(g) + e^- -> Cl^-(g)", n: "Exothermic." },
      { id: "13-ea2-o", q: "Second electron affinity of oxygen", a: "O^-(g) + e^- -> O^2-(g)", n: "Endothermic: adding an electron to a negative ion." },
      { id: "13-hat-mg", q: "Enthalpy change of atomisation of magnesium", a: "Mg(s) -> Mg(g)" },
      { id: "13-hat-o", q: "Enthalpy change of atomisation of oxygen", a: "½O2(g) -> O(g)" }
    ]},
    { name: "Solution and hydration", items: [
      { id: "13-hhyd-na", q: "Enthalpy change of hydration of sodium ions", a: "Na^+(g) + aq -> Na^+(aq)" },
      { id: "13-hhyd-cl", q: "Enthalpy change of hydration of chloride ions", a: "Cl^-(g) + aq -> Cl^-(aq)" },
      { id: "13-hsol-nacl", q: "Enthalpy change of solution of sodium chloride", a: "NaCl(s) + aq -> Na^+(aq) + Cl^-(aq)" }
    ]},
    { name: "Entropy and feasibility", items: [
      { id: "13-endo-feasible", q: "Solid barium hydroxide reacting with solid ammonium chloride (an endothermic but feasible reaction)", a: "Ba(OH)2·8H2O(s) + 2NH4Cl(s) -> BaCl2(s) + 2NH3(g) + 10H2O(l)", n: "Feasible because of the large increase in entropy." }
    ]}
  ]
},
{
  n: 14, title: "Redox II", year: 2,
  sections: [
    { name: "Electrode potentials and cells", items: [
      { id: "14-she", q: "Half-equation for the standard hydrogen electrode", a: "2H^+(aq) + 2e^- <=> H2(g)", c: "1.00 mol dm^-3 H^+, 100 kPa H2, 298 K, platinum electrode", n: "E⦵ = 0.00 V by definition." },
      { id: "14-daniell", q: "Overall reaction in a zinc–copper cell", a: "Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)", n: "E⦵cell = +1.10 V." },
      { id: "14-fe-i", q: "Iron(III) ions oxidising iodide ions", a: "2Fe^3+(aq) + 2I^-(aq) -> 2Fe^2+(aq) + I2(aq)" }
    ]},
    { name: "Fuel cells", items: [
      { id: "14-fc-alk-neg", q: "Hydrogen–oxygen fuel cell in alkali: negative electrode", a: "H2(g) + 2OH^-(aq) -> 2H2O(l) + 2e^-" },
      { id: "14-fc-alk-pos", q: "Hydrogen–oxygen fuel cell in alkali: positive electrode", a: "O2(g) + 2H2O(l) + 4e^- -> 4OH^-(aq)" },
      { id: "14-fc-acid-neg", q: "Hydrogen–oxygen fuel cell in acid: negative electrode", a: "H2(g) -> 2H^+(aq) + 2e^-" },
      { id: "14-fc-acid-pos", q: "Hydrogen–oxygen fuel cell in acid: positive electrode", a: "O2(g) + 4H^+(aq) + 4e^- -> 2H2O(l)" },
      { id: "14-fc-overall", q: "Overall reaction in a hydrogen–oxygen fuel cell", a: "2H2(g) + O2(g) -> 2H2O(l)" }
    ]},
    { name: "Redox titrations", items: [
      { id: "14-mno4-half", q: "Half-equation: manganate(VII) ions being reduced in acid", a: "MnO4^-(aq) + 8H^+(aq) + 5e^- -> Mn^2+(aq) + 4H2O(l)", n: "Purple to colourless." },
      { id: "14-cr2o7-half", q: "Half-equation: dichromate(VI) ions being reduced in acid", a: "Cr2O7^2-(aq) + 14H^+(aq) + 6e^- -> 2Cr^3+(aq) + 7H2O(l)", n: "Orange to green." },
      { id: "14-mno4-fe", q: "Manganate(VII) oxidising iron(II) ions", a: "MnO4^- + 5Fe^2+ + 8H^+ -> Mn^2+ + 5Fe^3+ + 4H2O", n: "Self-indicating: end point is the first permanent pale pink." },
      { id: "14-cr2o7-fe", q: "Dichromate(VI) oxidising iron(II) ions", a: "Cr2O7^2- + 6Fe^2+ + 14H^+ -> 2Cr^3+ + 6Fe^3+ + 7H2O" },
      { id: "14-mno4-ox", q: "Manganate(VII) oxidising ethanedioate (oxalate) ions", a: "2MnO4^- + 5C2O4^2- + 16H^+ -> 2Mn^2+ + 10CO2 + 8H2O", c: "Warm to about 60 °C", n: "Autocatalysed by Mn^2+." },
      { id: "14-mno4-h2o2", q: "Manganate(VII) oxidising hydrogen peroxide", a: "2MnO4^- + 5H2O2 + 6H^+ -> 2Mn^2+ + 5O2 + 8H2O" },
      { id: "14-i2-thio", q: "Iodine reacting with thiosulfate ions", a: "I2(aq) + 2S2O3^2-(aq) -> 2I^-(aq) + S4O6^2-(aq)", n: "Starch indicator added near the end point: blue-black to colourless." },
      { id: "14-io3-i", q: "Iodate(V) ions reacting with iodide ions in acid", a: "IO3^- + 5I^- + 6H^+ -> 3I2 + 3H2O" },
      { id: "14-cu-i", q: "Copper(II) ions reacting with iodide ions (copper content analysis)", a: "2Cu^2+(aq) + 4I^-(aq) -> 2CuI(s) + I2(aq)", n: "White CuI precipitate in brown solution." },
      { id: "14-clo-i", q: "Chlorate(I) (bleach) reacting with iodide ions in acid", a: "ClO^- + 2I^- + 2H^+ -> Cl^- + I2 + H2O" }
    ]}
  ]
},
{
  n: 15, title: "Transition metals", year: 2,
  sections: [
    { name: "Ligand exchange", items: [
      { id: "15-cu-cl", q: "Hexaaquacopper(II) with concentrated hydrochloric acid", a: "[Cu(H2O)6]^2+ + 4Cl^- <=> [CuCl4]^2- + 6H2O", n: "Blue to yellow(-green). Octahedral to tetrahedral; coordination number 6 to 4 (Cl^- is larger)." },
      { id: "15-co-cl", q: "Hexaaquacobalt(II) with concentrated hydrochloric acid", a: "[Co(H2O)6]^2+ + 4Cl^- <=> [CoCl4]^2- + 6H2O", n: "Pink to blue." },
      { id: "15-cu-nh3-xs", q: "Hexaaquacopper(II) with excess ammonia (overall)", a: "[Cu(H2O)6]^2+ + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 4H2O", n: "Deep blue solution." },
      { id: "15-cu-en", q: "Hexaaquacopper(II) with ethane-1,2-diamine", a: "[Cu(H2O)6]^2+ + 3en -> [Cu(en)3]^2+ + 6H2O", n: "Chelate effect: 4 particles become 7, so ΔS positive." },
      { id: "15-cu-edta", q: "Hexaaquacopper(II) with EDTA^4-", a: "[Cu(H2O)6]^2+ + EDTA^4- -> [Cu(EDTA)]^2- + 6H2O", n: "Hexadentate ligand; 2 particles become 7." }
    ]},
    { name: "Reactions with hydroxide ions", items: [
      { id: "15-cu-oh", q: "Hexaaquacopper(II) with sodium hydroxide", a: "[Cu(H2O)6]^2+ + 2OH^- -> [Cu(OH)2(H2O)4] + 2H2O", n: "Blue precipitate." },
      { id: "15-fe2-oh", q: "Hexaaquairon(II) with sodium hydroxide", a: "[Fe(H2O)6]^2+ + 2OH^- -> [Fe(OH)2(H2O)4] + 2H2O", n: "Green precipitate, turns brown on standing in air." },
      { id: "15-fe2-air", q: "Iron(II) hydroxide precipitate oxidised in air", a: "4[Fe(OH)2(H2O)4] + O2 -> 4[Fe(OH)3(H2O)3] + 2H2O", n: "Green to orange-brown." },
      { id: "15-fe3-oh", q: "Hexaaquairon(III) with sodium hydroxide", a: "[Fe(H2O)6]^3+ + 3OH^- -> [Fe(OH)3(H2O)3] + 3H2O", n: "Orange-brown precipitate." },
      { id: "15-mn-oh", q: "Hexaaquamanganese(II) with sodium hydroxide", a: "[Mn(H2O)6]^2+ + 2OH^- -> [Mn(OH)2(H2O)4] + 2H2O", n: "Pale brown precipitate, darkens in air." },
      { id: "15-co-oh", q: "Hexaaquacobalt(II) with sodium hydroxide", a: "[Co(H2O)6]^2+ + 2OH^- -> [Co(OH)2(H2O)4] + 2H2O", n: "Blue precipitate, turns pink/beige on standing." },
      { id: "15-ni-oh", q: "Hexaaquanickel(II) with sodium hydroxide", a: "[Ni(H2O)6]^2+ + 2OH^- -> [Ni(OH)2(H2O)4] + 2H2O", n: "Green precipitate." },
      { id: "15-cr-oh", q: "Hexaaquachromium(III) with a little sodium hydroxide", a: "[Cr(H2O)6]^3+ + 3OH^- -> [Cr(OH)3(H2O)3] + 3H2O", n: "Grey-green precipitate." },
      { id: "15-cr-oh-xs", q: "Chromium(III) hydroxide dissolving in excess sodium hydroxide", a: "[Cr(OH)3(H2O)3] + 3OH^- -> [Cr(OH)6]^3- + 3H2O", n: "Dark green solution: amphoteric." },
      { id: "15-cr-amph-acid", q: "Chromium(III) hydroxide acting as a base with acid", a: "[Cr(OH)3(H2O)3] + 3H^+ -> [Cr(H2O)6]^3+", n: "Amphoteric: also reacts with acid." },
      { id: "15-zn-oh", q: "Hexaaquazinc(II) with a little sodium hydroxide", a: "[Zn(H2O)6]^2+ + 2OH^- -> [Zn(OH)2(H2O)4] + 2H2O", n: "White precipitate." },
      { id: "15-zn-oh-xs", q: "Zinc hydroxide dissolving in excess sodium hydroxide", a: "[Zn(OH)2(H2O)4] + 2OH^- -> [Zn(OH)4]^2- + 4H2O", n: "Colourless solution: amphoteric." }
    ]},
    { name: "Reactions with ammonia", items: [
      { id: "15-cu-nh3-ppt", q: "Hexaaquacopper(II) with a little ammonia solution", a: "[Cu(H2O)6]^2+ + 2NH3 -> [Cu(OH)2(H2O)4] + 2NH4^+", n: "NH3 acts as a base: blue precipitate." },
      { id: "15-cu-nh3-dis", q: "Copper(II) hydroxide dissolving in excess ammonia", a: "[Cu(OH)2(H2O)4] + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 2H2O + 2OH^-", n: "Deep blue solution." },
      { id: "15-cr-nh3-xs", q: "Chromium(III) hydroxide dissolving in excess ammonia", a: "[Cr(OH)3(H2O)3] + 6NH3 -> [Cr(NH3)6]^3+ + 3H2O + 3OH^-", n: "Purple solution." },
      { id: "15-co-nh3-xs", q: "Hexaaquacobalt(II) with excess ammonia (overall)", a: "[Co(H2O)6]^2+ + 6NH3 -> [Co(NH3)6]^2+ + 6H2O", n: "Straw-coloured solution, darkens in air as it oxidises to Co(III)." },
      { id: "15-ni-nh3-xs", q: "Hexaaquanickel(II) with excess ammonia (overall)", a: "[Ni(H2O)6]^2+ + 6NH3 -> [Ni(NH3)6]^2+ + 6H2O", n: "Blue/violet solution." },
      { id: "15-zn-nh3-xs", q: "Zinc hydroxide dissolving in excess ammonia", a: "[Zn(OH)2(H2O)4] + 4NH3 -> [Zn(NH3)4]^2+ + 4H2O + 2OH^-", n: "Colourless solution." }
    ]},
    { name: "Chromium redox chemistry", items: [
      { id: "15-cr2o7-zn", q: "Zinc reducing acidified dichromate(VI) to chromium(III)", a: "Cr2O7^2- + 3Zn + 14H^+ -> 2Cr^3+ + 3Zn^2+ + 7H2O", n: "Orange to green." },
      { id: "15-cr3-zn", q: "Zinc reducing chromium(III) to chromium(II)", a: "2Cr^3+ + Zn -> 2Cr^2+ + Zn^2+", n: "Green to blue. Needs an inert atmosphere (Cr^2+ is oxidised by air)." },
      { id: "15-cr-h2o2", q: "Hydrogen peroxide oxidising chromium(III) to chromate(VI) in alkali", a: "2[Cr(OH)6]^3- + 3H2O2 -> 2CrO4^2- + 2OH^- + 8H2O", n: "Dark green to yellow." },
      { id: "15-chromate-dichromate", q: "Chromate(VI) and dichromate(VI) equilibrium", a: "2CrO4^2- + 2H^+ <=> Cr2O7^2- + H2O", n: "Yellow to orange when acid is added. Not redox: Cr stays +6." }
    ]},
    { name: "Catalysis", items: [
      { id: "15-s2o8-overall", q: "Peroxodisulfate ions oxidising iodide ions (overall)", a: "S2O8^2- + 2I^- -> 2SO4^2- + I2", n: "Slow uncatalysed: both ions are negative and repel." },
      { id: "15-s2o8-fe1", q: "Iron(II) catalysis of the S2O8^2-/I^- reaction: step 1", a: "S2O8^2- + 2Fe^2+ -> 2SO4^2- + 2Fe^3+" },
      { id: "15-s2o8-fe2", q: "Iron(II) catalysis of the S2O8^2-/I^- reaction: step 2", a: "2Fe^3+ + 2I^- -> 2Fe^2+ + I2" },
      { id: "15-v2o5-1", q: "Vanadium(V) oxide in the Contact process: step 1", a: "SO2 + V2O5 -> SO3 + V2O4" },
      { id: "15-v2o5-2", q: "Vanadium(V) oxide in the Contact process: step 2 (regenerating the catalyst)", a: "V2O4 + ½O2 -> V2O5" },
      { id: "15-fe3-acidity", q: "Why hexaaquairon(III) solutions are acidic", a: "[Fe(H2O)6]^3+ + H2O <=> [Fe(OH)(H2O)5]^2+ + H3O^+", n: "Small, highly charged Fe^3+ polarises the water ligands." }
    ]}
  ]
},
{
  n: 16, title: "Kinetics II", year: 2,
  sections: [
    { name: "Rate equations and mechanisms", items: [
      { id: "16-propanone-i2", q: "Acid-catalysed iodination of propanone", a: "CH3COCH3 + I2 -> CH3COCH2I + HI", c: "H^+ catalyst", n: "Rate = k[CH3COCH3][H^+]: zero order in I2, so I2 is not in the rate-determining step." },
      { id: "16-sn1-step1", q: "Hydrolysis of 2-bromo-2-methylpropane, step 1 (rate-determining step)", a: "(CH3)3CBr -> (CH3)3C^+ + Br^-", n: "Rate = k[(CH3)3CBr]: first order (an S_N1 mechanism)." },
      { id: "16-sn1-step2", q: "Hydrolysis of 2-bromo-2-methylpropane, step 2", a: "(CH3)3C^+ + OH^- -> (CH3)3COH" },
      { id: "16-sn2", q: "Hydrolysis of bromoethane by hydroxide ions (one step, second order)", a: "CH3CH2Br + OH^- -> CH3CH2OH + Br^-", n: "Rate = k[CH3CH2Br][OH^-] (an S_N2 mechanism)." },
      { id: "16-bromate", q: "Bromate(V) ions reacting with bromide ions in acid", a: "BrO3^- + 5Br^- + 6H^+ -> 3Br2 + 3H2O" },
      { id: "16-iodine-clock", q: "Hydrogen peroxide oxidising iodide ions in acid (iodine clock)", a: "H2O2 + 2I^- + 2H^+ -> I2 + 2H2O" }
    ]}
  ]
},
{
  n: 17, title: "Organic chemistry II", year: 2,
  sections: [
    { name: "Aldehydes and ketones", items: [
      { id: "17-ald-red", q: "Reduction of ethanal", a: "CH3CHO + 2[H] -> CH3CH2OH", c: "LiAlH4 in dry ether, then dilute acid", n: "Aldehyde to primary alcohol." },
      { id: "17-ket-red", q: "Reduction of propanone", a: "CH3COCH3 + 2[H] -> CH3CH(OH)CH3", c: "LiAlH4 in dry ether, then dilute acid", n: "Ketone to secondary alcohol." },
      { id: "17-hcn", q: "Ethanal reacting with hydrogen cyanide", a: "CH3CHO + HCN -> CH3CH(OH)CN", c: "KCN with H2SO4 (or HCN with a little KCN), room temperature", n: "Nucleophilic addition; product 2-hydroxypropanenitrile, a racemic mixture." },
      { id: "17-hcn-ket", q: "Propanone reacting with hydrogen cyanide", a: "CH3COCH3 + HCN -> (CH3)2C(OH)CN" },
      { id: "17-ald-ox", q: "Oxidation of ethanal by acidified dichromate", a: "CH3CHO + [O] -> CH3COOH", c: "K2Cr2O7 / H2SO4, heat under reflux", n: "Orange to green; ketones do not react." },
      { id: "17-fehlings", q: "Aldehyde with Fehling's or Benedict's solution", a: "RCHO + 2Cu^2+ + 5OH^- -> RCOO^- + Cu2O + 3H2O", c: "Warm", n: "Blue solution to red precipitate (Cu2O)." },
      { id: "17-tollens", q: "Aldehyde with Tollens' reagent", a: "RCHO + 2Ag^+ + H2O -> RCOOH + 2Ag + 2H^+", c: "Warm", n: "Silver mirror forms." },
      { id: "17-iodoform", q: "Iodoform test on propanone", a: "CH3COCH3 + 3I2 + 4NaOH -> CHI3 + CH3COONa + 3NaI + 3H2O", c: "Iodine in alkali (I2 / NaOH), warm", n: "Pale yellow precipitate of CHI3 (antiseptic smell): shows a CH3CO– group (or CH3CH(OH)–)." }
    ]},
    { name: "Carboxylic acids", items: [
      { id: "17-nitrile-hyd", q: "Acid hydrolysis of ethanenitrile", a: "CH3CN + 2H2O + HCl -> CH3COOH + NH4Cl", c: "Dilute HCl, heat under reflux" },
      { id: "17-acid-red", q: "Reduction of ethanoic acid", a: "CH3COOH + 4[H] -> CH3CH2OH + H2O", c: "LiAlH4 in dry ether, then dilute acid" },
      { id: "17-acid-mg", q: "Ethanoic acid reacting with magnesium", a: "2CH3COOH + Mg -> (CH3COO)2Mg + H2" },
      { id: "17-acid-na2co3", q: "Ethanoic acid reacting with sodium carbonate", a: "2CH3COOH + Na2CO3 -> 2CH3COONa + H2O + CO2" },
      { id: "17-acid-nahco3", q: "Ethanoic acid reacting with sodium hydrogencarbonate", a: "CH3COOH + NaHCO3 -> CH3COONa + H2O + CO2", n: "Effervescence: a test for carboxylic acids." },
      { id: "17-acid-pcl5", q: "Ethanoic acid reacting with phosphorus(V) chloride", a: "CH3COOH + PCl5 -> CH3COCl + POCl3 + HCl", c: "Room temperature, dry", n: "Forms ethanoyl chloride." },
      { id: "17-ester-form", q: "Ethanoic acid reacting with methanol", a: "CH3COOH + CH3OH <=> CH3COOCH3 + H2O", c: "Concentrated H2SO4 catalyst, heat under reflux", n: "Product: methyl ethanoate." }
    ]},
    { name: "Esters and acyl chlorides", items: [
      { id: "17-ester-acid-hyd", q: "Acid hydrolysis of ethyl ethanoate", a: "CH3COOCH2CH3 + H2O <=> CH3COOH + CH3CH2OH", c: "Dilute H2SO4 or HCl, heat under reflux", n: "Reversible." },
      { id: "17-ester-base-hyd", q: "Alkaline hydrolysis of ethyl ethanoate", a: "CH3COOCH2CH3 + NaOH -> CH3COONa + CH3CH2OH", c: "Aqueous NaOH, heat under reflux", n: "Goes to completion; acidify to get the free acid." },
      { id: "17-acyl-water", q: "Ethanoyl chloride reacting with water", a: "CH3COCl + H2O -> CH3COOH + HCl", n: "Vigorous; steamy fumes of HCl." },
      { id: "17-acyl-alc", q: "Ethanoyl chloride reacting with ethanol", a: "CH3COCl + CH3CH2OH -> CH3COOCH2CH3 + HCl", n: "Not reversible, unlike esterification with the acid." },
      { id: "17-acyl-nh3", q: "Ethanoyl chloride reacting with ammonia", a: "CH3COCl + 2NH3 -> CH3CONH2 + NH4Cl", n: "Product: ethanamide." },
      { id: "17-acyl-amine", q: "Ethanoyl chloride reacting with methylamine", a: "CH3COCl + 2CH3NH2 -> CH3CONHCH3 + CH3NH3^+Cl^-", n: "Product: N-methylethanamide." }
    ]},
    { name: "Polyesters", items: [
      { id: "17-polyester", q: "Forming a polyester from benzene-1,4-dicarboxylic acid and ethane-1,2-diol", a: "nHOOCC6H4COOH + nHOCH2CH2OH -> -[OCC6H4COOCH2CH2O]-_n + 2nH2O", n: "Condensation polymerisation (PET / Terylene). Strictly (2n − 1)H2O." }
    ]}
  ]
},
{
  n: 18, title: "Organic chemistry III", year: 2,
  sections: [
    { name: "Benzene and arenes", items: [
      { id: "18-benz-comb", q: "Complete combustion of benzene", a: "C6H6 + 7½O2 -> 6CO2 + 3H2O", n: "Burns with a very smoky flame (high C:H ratio)." },
      { id: "18-benz-br2", q: "Bromination of benzene", a: "C6H6 + Br2 -> C6H5Br + HBr", c: "FeBr3 (or Fe) catalyst, room temperature" },
      { id: "18-febr3", q: "Generating the electrophile for bromination of benzene", a: "Br2 + FeBr3 -> Br^+ + FeBr4^-" },
      { id: "18-febr3-regen", q: "Regenerating the FeBr3 catalyst", a: "H^+ + FeBr4^- -> FeBr3 + HBr" },
      { id: "18-nitration", q: "Nitration of benzene", a: "C6H6 + HNO3 -> C6H5NO2 + H2O", c: "Concentrated HNO3 and concentrated H2SO4, below 55 °C", n: "Higher temperatures give more than one substitution." },
      { id: "18-no2plus", q: "Generating the nitronium ion", a: "HNO3 + 2H2SO4 -> NO2^+ + H3O^+ + 2HSO4^-", n: "Also accepted: HNO3 + H2SO4 -> NO2^+ + HSO4^- + H2O." },
      { id: "18-fc-alk", q: "Friedel–Crafts alkylation of benzene with chloroethane", a: "C6H6 + CH3CH2Cl -> C6H5CH2CH3 + HCl", c: "AlCl3 catalyst, anhydrous, heat under reflux" },
      { id: "18-fc-acyl", q: "Friedel–Crafts acylation of benzene with ethanoyl chloride", a: "C6H6 + CH3COCl -> C6H5COCH3 + HCl", c: "AlCl3 catalyst, anhydrous, heat under reflux", n: "Product: phenylethanone." },
      { id: "18-fc-elec", q: "Generating the electrophile for Friedel–Crafts acylation", a: "CH3COCl + AlCl3 -> CH3CO^+ + AlCl4^-" },
      { id: "18-benz-h2", q: "Hydrogenation of benzene", a: "C6H6 + 3H2 -> C6H12", c: "Nickel catalyst, about 200 °C, high pressure" },
      { id: "18-phenol-br2", q: "Phenol reacting with bromine water", a: "C6H5OH + 3Br2 -> C6H2Br3OH + 3HBr", c: "Room temperature, no catalyst", n: "White precipitate of 2,4,6-tribromophenol. The O lone pair activates the ring." },
      { id: "18-phenol-naoh", q: "Phenol reacting with sodium hydroxide", a: "C6H5OH + NaOH -> C6H5ONa + H2O", n: "Phenol is weakly acidic; it does not react with carbonates." }
    ]},
    { name: "Amines, amides and amino acids", items: [
      { id: "18-nitrile-form", q: "Bromoethane reacting with potassium cyanide", a: "CH3CH2Br + KCN -> CH3CH2CN + KBr", c: "KCN in ethanol, heat under reflux", n: "Adds one carbon to the chain: product propanenitrile." },
      { id: "18-nitrile-red", q: "Reduction of ethanenitrile to an amine", a: "CH3CN + 4[H] -> CH3CH2NH2", c: "LiAlH4 in dry ether (or H2 with Ni catalyst)" },
      { id: "18-nitrobenz-red", q: "Reduction of nitrobenzene to phenylamine", a: "C6H5NO2 + 6[H] -> C6H5NH2 + 2H2O", c: "Tin and concentrated HCl, heat under reflux, then NaOH" },
      { id: "18-amine-water", q: "Methylamine acting as a base in water", a: "CH3NH2 + H2O <=> CH3NH3^+ + OH^-" },
      { id: "18-amine-hcl", q: "Methylamine reacting with hydrochloric acid", a: "CH3NH2 + HCl -> CH3NH3^+Cl^-", n: "Product: methylammonium chloride." },
      { id: "18-amine-cu", q: "Butylamine with aqueous copper(II) ions (excess amine)", a: "[Cu(H2O)6]^2+ + 4CH3CH2CH2CH2NH2 -> [Cu(CH3CH2CH2CH2NH2)4(H2O)2]^2+ + 4H2O", n: "Pale blue precipitate first, then a deep blue solution (like ammonia)." },
      { id: "18-nylon", q: "Forming nylon-6,6 from hexane-1,6-diamine and hexanedioyl dichloride", a: "nH2N(CH2)6NH2 + nClOC(CH2)4COCl -> -[HN(CH2)6NHCO(CH2)4CO]-_n + 2nHCl", n: "Condensation polymerisation; with the dicarboxylic acid the small molecule is H2O." },
      { id: "18-aa-acid", q: "Aminoethanoic acid (glycine) reacting with hydrochloric acid", a: "H2NCH2COOH + HCl -> ^+H3NCH2COOH Cl^-", n: "The amine group acts as a base." },
      { id: "18-aa-base", q: "Aminoethanoic acid (glycine) reacting with sodium hydroxide", a: "H2NCH2COOH + NaOH -> H2NCH2COONa + H2O", n: "The carboxylic acid group reacts." },
      { id: "18-zwitterion", q: "Formation of the zwitterion of aminoethanoic acid", a: "H2NCH2COOH -> ^+H3NCH2COO^-", n: "Exists at the isoelectric point." }
    ]},
    { name: "Grignard reagents", items: [
      { id: "18-grig-form", q: "Making a Grignard reagent from bromoethane", a: "CH3CH2Br + Mg -> CH3CH2MgBr", c: "Dry ether, reflux" },
      { id: "18-grig-co2", q: "Grignard reagent with carbon dioxide, then acid (making a carboxylic acid)", a: "CH3CH2MgBr + CO2 -> CH3CH2COOMgBr, then + H^+ -> CH3CH2COOH", c: "Dry ice in dry ether, then dilute acid", n: "Adds one carbon: propanoic acid." },
      { id: "18-grig-methanal", q: "Grignard reagent with methanal, then acid", a: "CH3CH2MgBr + HCHO -> CH3CH2CH2OMgBr, then + H^+ -> CH3CH2CH2OH", c: "Dry ether, then dilute acid", n: "Methanal gives a primary alcohol." },
      { id: "18-grig-ald", q: "Grignard reagent with ethanal, then acid", a: "CH3CH2MgBr + CH3CHO -> CH3CH2CH(CH3)OMgBr, then + H^+ -> CH3CH2CH(OH)CH3", c: "Dry ether, then dilute acid", n: "Other aldehydes give secondary alcohols (here butan-2-ol)." },
      { id: "18-grig-ket", q: "Grignard reagent with propanone, then acid", a: "CH3CH2MgBr + CH3COCH3 -> CH3CH2C(CH3)2OMgBr, then + H^+ -> CH3CH2C(CH3)2OH", c: "Dry ether, then dilute acid", n: "Ketones give tertiary alcohols (here 2-methylbutan-2-ol)." }
    ]}
  ]
},
{
  n: 19, title: "Modern analytical techniques II", year: 2,
  sections: [
    { name: "Mass spectrometry", items: [
      { id: "19-frag-ethanol", q: "Fragmentation of the ethanol molecular ion to give the peak at m/z = 31", a: "CH3CH2OH^+• -> CH2OH^+ + CH3•" },
      { id: "19-frag-propanone", q: "Fragmentation of the propanone molecular ion to give the peak at m/z = 43", a: "CH3COCH3^+• -> CH3CO^+ + CH3•" }
    ]}
  ]
}
];
