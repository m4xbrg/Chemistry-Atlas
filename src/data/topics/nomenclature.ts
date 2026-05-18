import type { Topic } from "./types";

export const topic: Topic = {
  slug: "nomenclature",
  course: "gc1",
  title: "Naming Compounds & Formulas",
  tagline:
    "Chemical names look like a code — but it's a code with a key, and once you have the key you can read and write any of them.",
  icon: "tag",
  accent: "violet",
  difficulty: "Beginner",
  estMinutes: 25,
  bigIdea:
    "Chemical names are a strict, decodable language: the name tells you the formula and the formula tells you the name, with almost no memorization once you know the rules.",
  overview:
    "Nomenclature is the grammar of chemistry. Instead of memorizing thousands of compounds, you learn a handful of rules that let you translate freely between a name and a formula in either direction. This module builds that toolkit: binary ionic compounds and the criss-cross trick, transition metals that need Roman numerals, polyatomic ions and the -ate/-ite oxygen pattern, the Greek-prefix system for molecular compounds, and finally how acids are named from the ions they contain. Get these five systems and you can decode the labels on almost every bottle in a stockroom.",
  sections: [
    {
      heading: "Binary Ionic Compounds: Metal + Nonmetal",
      intuition:
        "Think of an ionic name like a first-and-last-name convention. The metal keeps its ordinary name unchanged, exactly as written on the periodic table — that's the 'first name' and it never gets altered. The nonmetal then takes its surname but always wears the same family suffix: -ide. So sodium plus chlorine becomes 'sodium chloride,' magnesium plus oxygen becomes 'magnesium oxide.' Writing the formula is just a balancing act: positive and negative charges must cancel exactly, like settling a debt so neither side owes anything. The fastest bookkeeping trick is the criss-cross — each ion's charge becomes the other ion's subscript.",
      formal:
        "A binary ionic compound contains a metal cation and a nonmetal anion. Naming: write the metal's element name unchanged, then the nonmetal's root with the suffix -ide (chlorine → chloride, oxygen → oxide, sulfur → sulfide, nitrogen → nitride). Formulas must be electrically neutral: the total positive charge equals the total negative charge. Main-group ion charges are predictable from group number — group 1 forms 1+, group 2 forms 2+, aluminum 3+; group 17 forms 1-, group 16 forms 2-, group 15 forms 3-. The criss-cross method drops each ion's charge magnitude as the subscript on the other ion, then you reduce subscripts to the smallest whole-number ratio.",
      keyEquation: "total (+) charge = total (-) charge   (net charge = 0)",
      workedExample: {
        prompt:
          "Name to formula: write the formula for aluminum oxide. Then formula to name: name CaBr₂.",
        solution:
          "Name to formula. Aluminum is group 13 → Al³⁺. Oxide is O²⁻. Criss-cross: the 3 from Al³⁺ becomes the subscript on O, and the 2 from O²⁻ becomes the subscript on Al.\n\nThat gives Al₂O₃. Check charge: 2 × (3+) = 6+, and 3 × (2−) = 6−. They cancel → formula is Al₂O₃.\n\nFormula to name. CaBr₂: calcium is a group 2 metal, so it keeps its name 'calcium' (fixed 2+ charge, no Roman numeral needed). Bromine becomes 'bromide.'\n\nThe name is calcium bromide. The subscript 2 is not spoken — it is implied by the balanced charges.",
      },
      goDeeper: {
        heading: "Why we don't write the charges in the final formula",
        body:
          "A neutral formula unit has no leftover charge, so we never decorate the finished formula with + or − signs — Al₂O₃, not Al₂³⁺O₃²⁻. The subscripts already encode exactly the ratio that makes charge cancel, which is why you must always reduce to lowest terms: a criss-cross of Mg²⁺ and O²⁻ gives Mg₂O₂, but the true empirical formula is MgO. Ionic 'formulas' are formula units (smallest whole-number ratios in the lattice), not molecules — there is no discrete 'MgO molecule' floating around, just an extended 1:1 lattice.",
      },
      checkpoint: {
        question: "What is the correct formula for magnesium nitride?",
        options: ["MgN", "Mg₂N₃", "Mg₃N₂", "Mg₂N"],
        correctIndex: 2,
        explanation:
          "Magnesium is group 2 → Mg²⁺; nitrogen is group 15 → N³⁻. Criss-cross: the 3 from N³⁻ becomes magnesium's subscript and the 2 from Mg²⁺ becomes nitrogen's → Mg₃N₂. Check: 3 × (2+) = 6+ balances 2 × (3−) = 6−.",
      },
    },
    {
      heading: "Cations with Variable Charge: Roman Numerals",
      intuition:
        "Main-group metals are reliable — sodium is always 1+, calcium always 2+ — so their name alone is enough. Transition metals are shape-shifters: iron can show up as 2+ in one compound and 3+ in another, and 'iron chloride' would be genuinely ambiguous, like saying 'I'll meet you at the bank' without saying which branch. The fix is to state the charge out loud inside the name using a Roman numeral in parentheses: iron(II) means the 2+ form, iron(III) means the 3+ form. The Roman numeral is the cation's charge, full stop.",
      formal:
        "Most transition metals (and a few post-transition metals like tin and lead) form cations of more than one possible charge. For these, the cation charge is written as a Roman numeral in parentheses immediately after the metal name, with no space: iron(II) = Fe²⁺, iron(III) = Fe³⁺, copper(I) = Cu⁺, copper(II) = Cu²⁺, tin(IV) = Sn⁴⁺. When going from a formula to a name, deduce the metal's charge by working backward from the anion: the cation charge is whatever value makes the whole formula unit neutral. Metals with only one common charge (group 1, group 2, aluminum, zinc, silver) do not take a Roman numeral.",
      workedExample: {
        prompt:
          "Name to formula: iron(III) oxide. Then formula to name: CuCl.",
        solution:
          "Name to formula. Iron(III) is explicitly Fe³⁺. Oxide is O²⁻. Criss-cross the magnitudes: 3 onto O, 2 onto Fe → Fe₂O₃.\n\nCheck: 2 × (3+) = 6+ balances 3 × (2−) = 6−. Formula is Fe₂O₃ (this is rust).\n\nFormula to name. CuCl: chloride is fixed at Cl⁻. There is one Cl⁻ contributing 1−, so the single copper must be 1+ to make the unit neutral.\n\nCopper is a variable-charge transition metal, so its charge must be stated: the name is copper(I) chloride.",
      },
      goDeeper: {
        heading: "The older -ous / -ic system",
        body:
          "An older naming scheme used Latin roots with -ous for the lower charge and -ic for the higher: ferrous = Fe²⁺, ferric = Fe³⁺, cuprous = Cu⁺, cupric = Cu²⁺, stannous = Sn²⁺, stannic = Sn⁴⁺. You will still see 'stannous fluoride' on toothpaste tubes. Modern IUPAC nomenclature prefers Roman numerals because -ous/-ic only distinguishes two charges and never states the actual number — you have to already know both options to decode it, which defeats the purpose of a self-explaining name.",
      },
      checkpoint: {
        question: "In the compound Cr₂O₃, what is the charge on each chromium ion?",
        options: ["1+", "2+", "3+", "6+"],
        correctIndex: 2,
        explanation:
          "Oxide is O²⁻, and three of them give a total of 6−. Two chromium ions must together supply 6+, so each Cr is 3+. The compound is named chromium(III) oxide.",
      },
    },
    {
      heading: "Polyatomic Ions and the -ate / -ite Pattern",
      intuition:
        "Some ions are not single atoms but tight little teams of atoms that travel together and carry one shared charge — sulfate (SO₄²⁻) moves as a unit, the way a bonded pair of dancers crosses the floor as one. You do have to memorize the common teams (there's no shortcut for that core list), but the oxygen-containing ones come in tidy families that cut the memorization in half. Within a family, the -ate ion is the 'standard' member and the -ite ion is the same thing with one fewer oxygen — sulfate SO₄²⁻ versus sulfite SO₃²⁻, nitrate NO₃⁻ versus nitrite NO₂⁻. Same charge, one oxygen lighter for -ite. When you need more than one polyatomic ion in a formula, you wrap it in parentheses before adding the subscript, the way you'd bracket a phrase before pluralizing it.",
      formal:
        "A polyatomic ion is a covalently bonded group of atoms carrying a net charge that behaves as a single ionic unit. The core list to memorize includes ammonium (NH₄⁺), hydroxide (OH⁻), nitrate (NO₃⁻), nitrite (NO₂⁻), sulfate (SO₄²⁻), sulfite (SO₃²⁻), carbonate (CO₃²⁻), phosphate (PO₄³⁻), and acetate (C₂H₃O₂⁻ / CH₃COO⁻). The oxyanion pattern: for a related pair, the -ate ion has more oxygen atoms and the -ite ion has one fewer oxygen, while the charge stays the same. In formulas, treat the polyatomic ion as an indivisible package and balance charge exactly as with monatomic ions; if more than one of that ion is needed, enclose it in parentheses and place the subscript outside, e.g. (NO₃)₂.",
      workedExample: {
        prompt:
          "Name to formula: calcium nitrate. Then formula to name: (NH₄)₂SO₄.",
        solution:
          "Name to formula. Calcium is Ca²⁺ (group 2). Nitrate is the polyatomic ion NO₃⁻ (1−). To balance one 2+ we need two 1− nitrates.\n\nWrap the polyatomic ion in parentheses and put the subscript outside: Ca(NO₃)₂. The parentheses make clear there are two whole nitrate units, i.e. two N and six O.\n\nFormula to name. (NH₄)₂SO₄: NH₄⁺ is ammonium and SO₄²⁻ is sulfate. Two ammonium ions give 2+ total, balancing one sulfate's 2−.\n\nFor ionic compounds we name the ions without prefixes — the name is ammonium sulfate (not 'diammonium').",
      },
      goDeeper: {
        heading: "The full per- / -ate / -ite / hypo- ladder",
        body:
          "Chlorine's oxyanions show the complete four-rung system, all with charge 1−: perchlorate ClO₄⁻ (one more O than -ate), chlorate ClO₃⁻ (the -ate reference), chlorite ClO₂⁻ (one fewer O), and hypochlorite ClO⁻ (one fewer still). The prefix per- means 'one extra oxygen above -ate,' and hypo- means 'one fewer oxygen below -ite.' Bromine and iodine follow the same ladder (perbromate, bromate, bromite, hypobromite). In GC1 you mostly need the -ate/-ite middle rungs, but recognizing the full ladder explains names like 'sodium hypochlorite' — household bleach.",
      },
      checkpoint: {
        question: "Sulfate is SO₄²⁻. Based on the oxyanion pattern, what is sulfite?",
        options: ["SO₄⁻", "SO₃²⁻", "SO₃⁻", "S²⁻"],
        correctIndex: 1,
        explanation:
          "The -ite ion has one fewer oxygen than the -ate ion but the same charge. Sulfate SO₄²⁻ loses one O and keeps its 2− charge, giving sulfite SO₃²⁻.",
      },
    },
    {
      heading: "Binary Molecular Compounds: Greek Prefixes",
      intuition:
        "Ionic naming never needs to count atoms — the charges fix the ratio for you. But when two nonmetals bond, there are no ions to balance, and the same two elements can combine in many ratios: carbon and oxygen give both CO and CO₂, nitrogen and oxygen give a whole zoo (NO, NO₂, N₂O, N₂O₄). So molecular names must state the count explicitly, using Greek prefixes as numeric adjectives: mono = 1, di = 2, tri = 3, tetra = 4, penta = 5, hexa = 6. 'Carbon dioxide' literally reads as 'one carbon, two oxygens.' One quirk of the grammar: the prefix mono- is dropped on the first element only, so CO is carbon monoxide, never 'monocarbon monoxide.'",
      formal:
        "A binary molecular (covalent) compound consists of two nonmetals. Name the first element with its full element name, the second with its root plus -ide, and prefix each with a Greek numeral prefix giving the subscript: mono- (1), di- (2), tri- (3), tetra- (4), penta- (5), hexa- (6), hepta- (7), octa- (8). The prefix mono- is omitted on the first element (CO = carbon monoxide, not monocarbon monoxide) but kept on the second when the count is 1. Prefixes are never reduced — N₂O₄ is dinitrogen tetroxide, not 'nitrogen dioxide.' (Vowel elision is conventional: 'mono-oxide' becomes monoxide, 'tetra-oxide' becomes tetroxide.)",
      workedExample: {
        prompt:
          "Name to formula: dinitrogen tetroxide. Then formula to name: P₂O₅ and CO.",
        solution:
          "Name to formula. 'Di-' on nitrogen means 2 N; 'tetr(a)-' on oxide means 4 O.\n\nReading the prefixes straight off gives N₂O₄. Note we do not reduce it to NO₂ — molecular prefixes report the actual molecular formula.\n\nFormula to name. P₂O₅: 2 phosphorus → 'diphosphorus'; 5 oxygen → 'pentoxide.'\n\nThat is diphosphorus pentoxide. For CO: 1 carbon, but mono- is dropped on the first element → just 'carbon'; 1 oxygen keeps mono- on the second element → 'monoxide.' The name is carbon monoxide.",
      },
      goDeeper: {
        heading: "How to tell which naming system to use",
        body:
          "The decision rule is the bond type, read off the periodic table. Metal + nonmetal → ionic: no prefixes, use Roman numerals if the metal is variable-charge. Nonmetal + nonmetal → molecular: use Greek prefixes, never Roman numerals. This is why FeCl₃ is iron(III) chloride (a metal, so ionic, Roman numeral) while CCl₄ is carbon tetrachloride (two nonmetals, so molecular, prefix). Hydrogen is the usual edge case — treated as a nonmetal here, and acids (next section) get their own naming convention layered on top.",
      },
      checkpoint: {
        question: "What is the correct name for the molecular compound SF₆?",
        options: [
          "Sulfur fluoride",
          "Sulfur(VI) fluoride",
          "Sulfur hexafluoride",
          "Monosulfur hexafluoride",
        ],
        correctIndex: 2,
        explanation:
          "Two nonmetals → molecular naming with Greek prefixes, no Roman numerals. One sulfur (mono- dropped on the first element) and six fluorines (hexa-) gives sulfur hexafluoride.",
      },
    },
    {
      heading: "Naming Acids",
      intuition:
        "An acid is, for our purposes, a compound that starts with hydrogen and releases H⁺ in water. Its name is decided entirely by what is sitting next to the hydrogen — the anion — so acid naming is really just a translation rule applied to ions you already know. Two cases. If the anion is a simple -ide (like chloride), the acid wears a matching outfit: the prefix hydro- and the suffix -ic, so HCl becomes hydrochloric acid. If the anion is an oxyanion (contains oxygen, ends in -ate or -ite), there is no hydro-; instead the suffix swaps: -ate becomes -ic and -ite becomes -ous. A handy mnemonic: 'I ATE something ICky' (-ate → -ic) and 'sprITE is delightfOUS' (-ite → -ous).",
      formal:
        "Acids are named from their anion. (1) Binary acids (H⁺ + a monatomic -ide anion): name as hydro(root)ic acid — HCl = hydrochloric acid, HBr = hydrobromic acid, H₂S = hydrosulfuric acid. (2) Oxyacids (H⁺ + an oxyanion): drop any hydro-; convert the anion suffix — -ate → -ic acid, -ite → -ous acid — keeping the same element root. So sulfate (SO₄²⁻) → sulfuric acid (H₂SO₄); sulfite (SO₃²⁻) → sulfurous acid (H₂SO₃); nitrate (NO₃⁻) → nitric acid (HNO₃); nitrite (NO₂⁻) → nitrous acid (HNO₂); carbonate (CO₃²⁻) → carbonic acid (H₂CO₃); phosphate (PO₄³⁻) → phosphoric acid (H₃PO₄). The number of hydrogens equals the anion charge so the acid is neutral.",
      keyEquation:
        "-ide → hydro__ic acid    |    -ate → __ic acid    |    -ite → __ous acid",
      workedExample: {
        prompt:
          "Name to formula: nitrous acid. Then formula to name: H₂SO₄ and HCl(aq).",
        solution:
          "Name to formula. The '-ous' suffix points back to an '-ite' oxyanion. The matching ion to 'nitr-ous' is nitrite, NO₂⁻ (1−).\n\nOne nitrite needs one H⁺ to be neutral, so the formula is HNO₂.\n\nFormula to name. H₂SO₄ contains the sulfate ion SO₄²⁻. Sulfate is an oxyanion ending in -ate, and -ate → -ic with no hydro-, so it is sulfuric acid.\n\nHCl(aq): the anion is chloride, a monatomic -ide ion → use hydro- and -ic: hydrochloric acid. (As the pure gas, HCl is hydrogen chloride — the 'acid' name applies to the aqueous solution.)",
      },
      goDeeper: {
        heading: "Common names the rules don't generate",
        body:
          "A few everyday compounds keep historical names that the systematic rules would never produce, and you simply memorize these as exceptions. Water is H₂O (the systematic 'dihydrogen monoxide' is technically correct but never used). Ammonia is NH₃ (not 'nitrogen trihydride'). Methane is CH₄. These survive because they predate modern nomenclature and are too entrenched to displace. They are the irregular verbs of chemistry's language — rare, but you have to know them on sight.",
      },
      checkpoint: {
        question: "The oxyanion phosphate is PO₄³⁻. What is the name of the acid H₃PO₄?",
        options: [
          "Hydrophosphoric acid",
          "Phosphorous acid",
          "Phosphoric acid",
          "Phosphate acid",
        ],
        correctIndex: 2,
        explanation:
          "Phosphate is an oxyanion ending in -ate. Oxyacids take no hydro- prefix, and -ate converts to -ic, giving phosphoric acid. Three H⁺ balance the 3− charge of phosphate.",
      },
    },
  ],
  keyTerms: [
    {
      term: "Binary ionic compound",
      definition:
        "A compound of a metal cation and a single nonmetal anion; the nonmetal takes the -ide suffix.",
    },
    {
      term: "Criss-cross method",
      definition:
        "Using each ion's charge magnitude as the other ion's subscript, then reducing to the smallest whole-number ratio.",
    },
    {
      term: "Roman numeral (in a name)",
      definition:
        "A parenthesized numeral stating the charge of a variable-charge metal cation, e.g. iron(III) = Fe³⁺.",
    },
    {
      term: "Polyatomic ion",
      definition:
        "A covalently bonded group of atoms carrying a net charge that behaves as a single ionic unit, e.g. SO₄²⁻.",
    },
    {
      term: "Oxyanion",
      definition:
        "A polyatomic anion containing oxygen; related ions differ by one oxygen as -ate (more O) versus -ite (fewer O).",
    },
    {
      term: "Binary molecular compound",
      definition:
        "A compound of two nonmetals, named with Greek prefixes that state each element's atom count.",
    },
    {
      term: "Greek prefix",
      definition:
        "A numeric prefix (mono, di, tri, tetra…) giving a subscript in a molecular name; mono- is dropped on the first element.",
    },
    {
      term: "Oxyacid",
      definition:
        "An acid derived from an oxyanion; -ate becomes -ic acid and -ite becomes -ous acid, with no hydro- prefix.",
    },
  ],
  quiz: [
    {
      question: "What is the correct formula for aluminum sulfide?",
      options: ["AlS", "Al₂S₃", "Al₃S₂", "AlS₃"],
      correctIndex: 1,
      explanation:
        "Aluminum is Al³⁺ and sulfide is S²⁻. Criss-cross the magnitudes: 2 onto Al, 3 onto S → Al₂S₃. Check: 2 × (3+) = 6+ balances 3 × (2−) = 6−.",
    },
    {
      question: "In FeBr₃, what is the name of the compound?",
      options: [
        "Iron bromide",
        "Iron(II) bromide",
        "Iron(III) bromide",
        "Iron tribromide",
      ],
      correctIndex: 2,
      explanation:
        "Bromide is Br⁻; three of them give 3−, so iron must be 3+ to make the unit neutral. Iron is a variable-charge metal, so its charge is stated as a Roman numeral: iron(III) bromide. Prefixes are never used for ionic compounds.",
    },
    {
      question: "Which formula correctly represents calcium phosphate?",
      options: ["CaPO₄", "Ca₂(PO₄)₃", "Ca₃(PO₄)₂", "Ca(PO₄)₂"],
      correctIndex: 2,
      explanation:
        "Calcium is Ca²⁺ and phosphate is PO₄³⁻. To balance, the lowest common multiple of 2 and 3 is 6: three Ca²⁺ (6+) and two PO₄³⁻ (6−) → Ca₃(PO₄)₂. The parentheses show two whole phosphate units.",
    },
    {
      question: "Nitrate is NO₃⁻. What is the formula and charge of nitrite?",
      options: ["NO₂⁻", "NO₃²⁻", "NO₂²⁻", "NO⁻"],
      correctIndex: 0,
      explanation:
        "The -ite ion has one fewer oxygen than the -ate ion but the same charge. Nitrate NO₃⁻ loses one O and keeps its 1− charge → nitrite NO₂⁻.",
    },
    {
      question: "What is the correct name for N₂O₄?",
      options: [
        "Nitrogen oxide",
        "Nitrogen dioxide",
        "Dinitrogen tetroxide",
        "Dinitrogen tetraoxide",
      ],
      correctIndex: 2,
      explanation:
        "Two nonmetals → molecular naming with Greek prefixes, and prefixes are never reduced. Two N (di-) and four O (tetra-, elided to tetr- before the vowel) give dinitrogen tetroxide.",
    },
    {
      question: "Which is the correct formula for diphosphorus pentoxide?",
      options: ["P₂O₅", "PO₅", "P₅O₂", "P₂O₄"],
      correctIndex: 0,
      explanation:
        "In molecular naming the prefixes are read straight off as subscripts: di- = 2 phosphorus, pent- = 5 oxygen → P₂O₅. No charge balancing is involved for covalent compounds.",
    },
    {
      question: "HBr dissolved in water is named:",
      options: [
        "Hydrogen bromide",
        "Bromic acid",
        "Hydrobromic acid",
        "Bromous acid",
      ],
      correctIndex: 2,
      explanation:
        "Bromide is a monatomic -ide anion, so the binary-acid rule applies: prefix hydro- and suffix -ic → hydrobromic acid. ('Hydrogen bromide' is the pure gas; the acid name applies to the aqueous solution.)",
    },
    {
      question:
        "The acid H₂SO₃ comes from the sulfite ion (SO₃²⁻). Its name is:",
      options: [
        "Sulfuric acid",
        "Sulfurous acid",
        "Hydrosulfuric acid",
        "Hyposulfurous acid",
      ],
      correctIndex: 1,
      explanation:
        "Sulfite is an oxyanion ending in -ite. Oxyacids take no hydro- prefix, and -ite converts to -ous, giving sulfurous acid. (Compare sulfate → sulfuric acid, H₂SO₄.)",
    },
  ],
};
