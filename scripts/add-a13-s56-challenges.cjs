// Add A1.3 Séances 5–6 & Devoir EN/Y structures (4), purposeful chains (6 chains / 24 challenges), and topic chips (5) to public/sentence-challenge.js
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../public/sentence-challenge.js');
let content = fs.readFileSync(filePath, 'utf8');

if (content.includes('"pronom_y":')) {
  console.log('A1.3 Séances 5–6 structures & challenges already present in sentence-challenge.js, skipping.');
  process.exit(0);
}

const newStructures = {
  pronom_y: {
    id: "pronom_y",
    title: "Le Pronom Y (Lieu & « à + chose »)",
    badge: "A1.3 · Séances 5–6",
    summary: "Le pronom invariable Y remplace un complément de lieu introduit par n’importe quelle préposition (à, en, dans, sur, chez, sous…) SAUF « de » (qui prend EN !), ainsi que « à + chose / idée » (penser à, s’intéresser à). Il se place avant le verbe conjugué, ou avant l’infinitif avec un semi-auxiliaire.",
    formula: "Sujet + Y + Verbe  |  Sujet + Modal/Aller + Y + Infinitif  |  Sujet + Y + Auxiliaire + Participe Passé",
    negationFormula: "Sujet + ne + Y + Verbe + pas  |  Sujet + ne + Y + Auxiliaire + pas + Participe  |  Impératif : N’y va pas !",
    headers: ["Temps / Forme", "Affirmatif", "Négatif", "Remarque clé"],
    rows: [
      ["Présent", "J’y vais souvent. / Nous y allons.", "Je n’y vais pas. / Jean n’y est pas.", "Y précède directement le verbe conjugué."],
      ["Passé composé", "J’y suis allé(e). / Elle y a habité.", "Je n’y suis pas allé(e).", "Y se place AVANT l’auxiliaire être/avoir."],
      ["Passé composé (pronominal)", "Je m’y suis perdu(e) à la gare.", "Je ne m’y suis pas baignée.", "Ordre strict : me/te/se + Y + être."],
      ["Futur proche / Modal", "Elle va y déménager. / On doit y retourner.", "Je ne vais pas y aller.", "Y se place AVANT l’infinitif."],
      ["Passé récent", "Je viens d’y aller.", "Je ne viens pas d’y aller.", "Élision obligatoire : de + y ➜ d’y."],
      ["Impératif (tu)", "Vas-y ! (avec -s !)", "N’y va pas ! (sans -s !)", "À l’affirmatif, va prend -s devant y [vah-zee]."]
    ],
    traps: [
      "⚠️ « DE + LIEU » PREND « EN », JAMAIS « Y » ! Je reviens de l’École Suisse ➜ J’en reviens (PAS *j’y reviens !).",
      "⚠️ « À + PERSONNE » PREND « LUI / LEUR » (COI), JAMAIS « Y » ! Je téléphone à Paul ➜ Je lui téléphone.",
      "⚠️ IMPÉRATIF : « Vas-y ! » (avec trait d’union et -s) mais au négatif « N’y va pas ! » (sans -s)."
    ],
    rules: [
      "Y est strictement invariable (aucun accord en genre ni en nombre).",
      "Avec les verbes réfléchis, le pronom réfléchi (m’, t’, s’) vient TOUJOURS avant Y : Je m’y suis perdu."
    ]
  },

  pronom_en: {
    id: "pronom_en",
    title: "Le Pronom EN (Partitif, Quantité, de + chose/lieu & Expressions)",
    badge: "A1.3 · Séances 5–6",
    summary: "Le pronom invariable EN remplace un nom introduit par un article partitif (du, de la, de l’, des), un article indéfini (un, une), une quantité/un nombre, ou un complément introduit par « de + chose » ou « de + lieu ». Il s’utilise aussi avec « être + adjectif + de » et les expressions de ras-le-bol.",
    formula: "Sujet + EN + Verbe (+ nombre/quantité à l’affirmatif)  |  Sujet + Modal + EN + Infinitif",
    negationFormula: "Sujet + ne + EN + Verbe + pas  (⚠️ SUPPRIMER un/une/le nombre au négatif !)",
    headers: ["Emploi de EN", "Phrase d’origine", "Avec le pronom EN", "Règle à retenir"],
    rows: [
      ["Partitif (du / de la / des)", "Tu prends du thé ?", "Oui, j’en prends.", "Remplace du/de la/de l’/des."],
      ["Numéral / Quantité", "Tu as acheté des pommes ?", "Oui, j’en ai acheté deux kilos.", "On GARDE le nombre / la quantité à l’affirmatif."],
      ["Négation (un / une / des)", "Tu as un téléphone mobile ?", "Non, je n’en ai pas.", "On SUPPRIME un/une/le nombre au négatif."],
      ["Contenant précis", "Il faut acheter du chocolat ?", "Oui, il faut en acheter deux tablettes.", "EN avant l’infinitif + unité à la fin."],
      ["de + chose", "Mon frère joue de la guitare.", "Mon frère en joue tous les jours.", "Verbes avec « de » : parler de, jouer de, s’occuper de, se souvenir de."],
      ["de + lieu", "Je reviens de l’École Suisse.", "J’en reviens.", "Origine avec « de » = EN (pas Y !)."],
      ["J’en suis + adjectif", "Marie est satisfaite de son travail.", "Marie en est satisfaite (ravi, sûr, fier, capable, désolé, content, conscient, convaincu).", "Adjectif + de ➜ EN avant « être »."],
      ["Ras-le-bol (5 idiomes)", "J’ai marre / assez / ras le bol de…", "J’en ai marre / J’en ai assez / Je n’en peux plus / J’en ai ras le bol / J’en ai jusque-là.", "Expressions idiomatiques fixes avec EN."]
    ],
    traps: [
      "⚠️ JAMAIS D’ACCORD AU PASSÉ COMPOSÉ AVEC « EN » ! Des pommes ? J’en ai acheté (PAS *achetées !).",
      "⚠️ « DE + PERSONNE » ≠ EN ! J’ai besoin de mes amis ➜ J’ai besoin d’eux (pronom tonique, PAS *j’en ai besoin !).",
      "⚠️ VERBES DE GOÛT (aimer, adorer, préférer, détester) prennent le/la/les ou « ça », PAS EN : J’adore le chocolat ➜ J’adore ça.",
      "⚠️ NE GARDEZ PAS « un / une » AU NÉGATIF : Tu as une voiture ? — Non, je n’en ai pas (PAS *je n’en ai pas une)."
    ],
    rules: [
      "Au passé composé, EN se place devant l’auxiliaire : Il en a acheté quelques-uns.",
      "Avec pouvoir/vouloir/devoir + infinitif, EN se place devant l’infinitif : Je peux m’en occuper."
    ]
  },

  pronoms_toniques: {
    id: "pronoms_toniques",
    title: "Les Pronoms Toniques (moi, toi, lui, elle, nous, vous, eux, elles)",
    badge: "A1.3 · Séances 5–6",
    summary: "Les pronoms toniques (ou disjoints) s’emploient après TOUTES les prépositions (de + personne, chez, avec, pour, sans, à côté de…), pour insister sur le sujet (« Moi, j’adore le ski »), et dans les réponses courtes (« Moi aussi ! »).",
    formula: "Préposition (de / avec / chez / pour / sans) + [moi / toi / lui / elle / nous / vous / eux / elles]",
    negationFormula: "Sujet + ne + Verbe + pas + Préposition + Pronom Tonique  |  Moi non plus !",
    headers: ["Sujet", "Pronom Tonique", "Exemple avec préposition", "Traduction"],
    rows: [
      ["Je", "moi", "Moi aussi, j’ai mal au dos. / Viens avec moi.", "Me too, my back hurts. / Come with me."],
      ["Tu", "toi", "Je suis contente pour toi !", "I am happy for you!"],
      ["Il", "lui", "Je parle souvent de lui.", "I often talk about him."],
      ["Elle", "elle", "Je vais chez elle ce soir.", "I am going to her place tonight."],
      ["Nous", "nous", "Vous dînez avec nous ?", "Are you having dinner with us?"],
      ["Vous", "vous", "C’est un cadeau pour vous.", "It is a gift for you."],
      ["Ils", "eux", "J’ai besoin de mes amis ➜ J’ai besoin d’eux.", "I need them (masc. / mixed)."],
      ["Elles", "elles", "Je vais dîner chez elles.", "I am going to have dinner at their place (fem.)."]
    ],
    traps: [
      "⚠️ NE CONFONDEZ PAS « ILS » ET « EUX » : après une préposition (de, chez, avec, pour), « ils » devient toujours « EUX » (J’ai besoin d’eux, PAS *de ils !).",
      "⚠️ « DE + PERSONNE » ≠ EN : J’ai besoin de mes amis ➜ J’ai besoin d’eux (et NON *j’en ai besoin !)."
    ],
    rules: [
      "Pour une chose avec « de » ➜ EN (J’ai besoin de vacances ➜ J’en ai besoin).",
      "Pour une personne avec « de » ➜ de + pronom tonique (J’ai besoin de mes amis ➜ J’ai besoin d’eux)."
    ]
  },

  sante_corps: {
    id: "sante_corps",
    title: "Santé : Avoir mal à / Se faire mal à + Partie du Corps",
    badge: "A1.3 · Séances 5–6",
    summary: "Pour exprimer une douleur ou une blessure, on utilise « avoir mal à » ou le pronominal « se faire mal à » suivi de l’article contracté correspondant au genre et au nombre de la partie du corps.",
    formula: "Avoir mal / Se faire mal + [au (♂) · à la (♀) · à l’ (voyelle) · aux (pl.)] + Partie du corps",
    negationFormula: "Je n’ai pas mal au dos.  |  Je ne me suis pas fait mal au genou.",
    headers: ["Contraction", "Parties du corps", "Exemple", "Sens"],
    rows: [
      ["au (à + le · ♂)", "dos, genou, ventre, nez, bras", "Je me suis fait mal au genou.", "I hurt my knee."],
      ["à la (♀)", "tête, gorge, jambe, bouche, main", "J’ai mal à la tête et à la gorge.", "I have a headache and a sore throat."],
      ["à l’ (voyelle / h)", "épaule, oreille, estomac", "Elle s’est fait mal à l’épaule.", "She hurt her shoulder."],
      ["aux (à + les · pl.)", "yeux, dents, pieds, jambes, bras", "J’ai mal aux yeux et aux dents.", "My eyes and teeth hurt."],
      ["prescrire à qqn", "du repos, un médicament, une ordonnance", "Le médecin m’a prescrit du repos.", "The doctor prescribed me rest."]
    ],
    traps: [
      "⚠️ « FAIT » EST STRICTEMENT INVARIABLE DANS « SE FAIRE MAL » : Elle s’est fait mal (PAS *faite !) car « se » est COI (= elle a fait mal À elle-même).",
      "⚠️ NE DITES PAS *à le dos ni *à les yeux : contractez toujours en AU dos et AUX yeux !"
    ],
    rules: [
      "« se faire mal » se conjugue toujours avec ÊTRE au passé composé (je me suis fait mal, elle s’est fait mal).",
      "« prescrire quelque chose à quelqu’un » prend un pronom COI : Le médecin m’a prescrit / lui a prescrit un antidouleur."
    ]
  }
};

const newChallenges = [
  // =========================================================
  // CHAIN 1: PRONOM Y ACROSS ALL TENSES (5 steps)
  // =========================================================
  {
    id: "s56_y_present_londres",
    topic: "pronom_y",
    structureId: "pronom_y",
    topicLabel: "Pronom Y · Présent (Lieu)",
    scene: "s56-gram-pronom-y",
    english: "Do you often go to London? — Yes, we go there every summer.",
    targetWords: ["Oui,", "nous", "y", "allons", "chaque", "été"],
    fullSentence: "Oui, nous y allons chaque été.",
    distractors: [
      { word: "en", trap: "en_vs_y", tip: "Pronoun Trap: « aller à Londres » uses « à + place » → replace with Y, not EN!" },
      { word: "allons y", trap: "word_order", tip: "Word Order: Outside the affirmative imperative, Y always goes BEFORE the verb (« nous y allons »)." }
    ],
    purpose: "📍 Pronoun Y (Present) · Replacing « à + city » before the verb",
    purposeNote: "Starting the Pronom Y Chain (from devoir EN & Y): « à Londres » is a place introduced by « à », so it becomes Y right before the verb « allons ».",
    rule: "Y replaces a place introduced by à, en, dans, sur, or chez, and sits directly before the conjugated verb.",
    nextPreview: "Next card: Put Pronom Y into the NEGATIVE (« ne ... pas »)!",
    chain: "pronom_y_tenses",
    chainTitle: "📍 Pronom Y Mastery: Présent → Négatif → Futur Proche → Passé Composé Pronominal → Impératif",
    chainStep: 1,
    chainTotal: 5,
    chainType: "tense_shift"
  },
  {
    id: "s56_y_negatif_grandmere",
    topic: "pronom_y",
    structureId: "pronom_y",
    topicLabel: "Pronom Y · Négation",
    scene: "s56-gram-y-tenses",
    english: "Do you go to your grandmother’s often? — No, I don’t go there very often.",
    targetWords: ["Non,", "je", "n’y", "vais", "pas", "très", "souvent"],
    fullSentence: "Non, je n’y vais pas très souvent.",
    distractors: [
      { word: "ne vais y", trap: "negation_order", tip: "Negation Order: « ne » and « pas » wrap BOTH the pronoun Y and the verb: « je n’y vais pas »!" },
      { word: "n’en", trap: "en_vs_y", tip: "Pronoun Trap: « chez ta grand-mère » is a place (chez), so it requires Y (« n’y »), never EN!" }
    ],
    purpose: "🚫 Pronoun Y Negation · Wrapping « n’y + verb + pas »",
    purposeNote: "Building on Step 1: In negation, « ne » contracts to « n’ » right before « y », and « pas » closes after the verb (« je n’y vais pas »).",
    rule: "Negation wraps the pronoun + verb unit together: Sujet + n’y + verbe + pas.",
    nextPreview: "Next card: Where does Y go with Futur Proche / semi-auxiliaries (« aller + infinitif »)?",
    chain: "pronom_y_tenses",
    chainTitle: "📍 Pronom Y Mastery: Présent → Négatif → Futur Proche → Passé Composé Pronominal → Impératif",
    chainStep: 2,
    chainTotal: 5,
    chainType: "tense_shift"
  },
  {
    id: "s56_y_futur_proche_quebec",
    topic: "pronom_y",
    structureId: "pronom_y",
    topicLabel: "Pronom Y · Futur Proche",
    scene: "s56-gram-pronom-y",
    english: "Is Mona going to move to Quebec? — Yes, she is going to move there after Christmas.",
    targetWords: ["Oui,", "elle", "va", "y", "déménager", "après", "Noël"],
    fullSentence: "Oui, elle va y déménager après Noël.",
    distractors: [
      { word: "y va", trap: "semi_aux_order", tip: "Semi-Auxiliary Trap: With aller/vouloir/devoir/pouvoir + infinitive, Y sits RIGHT BEFORE the infinitive (« elle va y déménager »)!" },
      { word: "en", trap: "en_vs_y", tip: "Pronoun Trap: « déménager à Québec » uses « à + place » → Y!" }
    ],
    purpose: "⏭️ Futur Proche Placement · Y jumps before the infinitive",
    purposeNote: "From your devoir PPTX Slide 3: Whenever there is an infinitive (aller/vouloir/devoir + inf.), Y moves right in front of the infinitive (« va y déménager »).",
    rule: "With semi-auxiliaries (aller, vouloir, pouvoir, devoir + infinitive), place Y directly before the infinitive.",
    nextPreview: "Next card: The trickiest form — Y with a REFLEXIVE verb in Passé Composé!",
    chain: "pronom_y_tenses",
    chainTitle: "📍 Pronom Y Mastery: Présent → Négatif → Futur Proche → Passé Composé Pronominal → Impératif",
    chainStep: 3,
    chainTotal: 5,
    chainType: "tense_shift"
  },
  {
    id: "s56_y_pc_pronominal_gare",
    topic: "pronom_y",
    structureId: "pronom_y",
    topicLabel: "Pronom Y · Passé Composé Pronominal",
    scene: "s56-gram-y-tenses",
    english: "Did you get lost at the train station? — Yes, I got lost there and I missed my train!",
    targetWords: ["Oui,", "je", "m’y", "suis", "perdu", "et", "j’ai", "raté", "mon", "train"],
    fullSentence: "Oui, je m’y suis perdu et j’ai raté mon train.",
    distractors: [
      { word: "y me", trap: "double_pronoun_order", tip: "Pronoun Order: The reflexive pronoun (m’/t’/s’) ALWAYS comes BEFORE Y → « je m’y suis perdu »!" },
      { word: "m’en", trap: "en_vs_y", tip: "Pronoun Trap: « à la gare » is a place introduced by « à » → use Y (« m’y »), not EN!" }
    ],
    purpose: "🎯 Reflexive + Y in Passé Composé · Mastering « je m’y suis… »",
    purposeNote: "From devoir PPTX Slide 3: Both the reflexive pronoun « m’ » and « y » sit BEFORE auxiliary « suis », in the strict order: m’ + y + suis!",
    rule: "In compound tenses with reflexive verbs, place reflexive + Y before être: « je m’y suis perdu », « je ne m’y suis pas baignée ».",
    nextPreview: "Final Step: The famous imperative trap — « Vas-y ! » vs « N’y va pas ! »!",
    chain: "pronom_y_tenses",
    chainTitle: "📍 Pronom Y Mastery: Présent → Négatif → Futur Proche → Passé Composé Pronominal → Impératif",
    chainStep: 4,
    chainTotal: 5,
    chainType: "tense_shift"
  },
  {
    id: "s56_y_imperatif_vasy",
    topic: "pronom_y",
    structureId: "pronom_y",
    topicLabel: "Pronom Y · Impératif (Vas-y !)",
    scene: "s56-gram-y-tenses",
    english: "Go there now, but don’t go there alone!",
    targetWords: ["Vas-y", "maintenant", "mais", "n’y", "va", "pas", "seul"],
    fullSentence: "Vas-y maintenant mais n’y va pas seul.",
    distractors: [
      { word: "Va-y", trap: "imperative_s_liaison", tip: "Liaison Trap: Before Y at the affirmative imperative, « va » MUST take a -s for pronunciation: « Vas-y ! » [vah-zee]!" },
      { word: "n’y vas", trap: "imperative_neg_no_s", tip: "Negative Imperative Trap: In « N’y va pas », Y is BEFORE « va », so « va » drops the -s!" }
    ],
    purpose: "⚡ Imperative Contrast · « Vas-y ! » (+s) vs « N’y va pas ! » (no -s)",
    purposeNote: "Final step of the Pronom Y chain! Notice the -s appears ONLY when « y » follows « va » directly (« Vas-y ! »), and disappears in the negative (« N’y va pas ! »).",
    rule: "Affirmative imperative with Y adds -s to « va » and -er verbs (« Vas-y ! »). Negative imperative keeps normal form (« N’y va pas ! »).",
    nextPreview: "Chain Complete! You now master Pronom Y across every A1.3 tense.",
    chain: "pronom_y_tenses",
    chainTitle: "📍 Pronom Y Mastery: Présent → Négatif → Futur Proche → Passé Composé Pronominal → Impératif",
    chainStep: 5,
    chainTotal: 5,
    chainType: "tense_shift"
  },

  // =========================================================
  // CHAIN 2: PRONOM EN — PARTITIF, NUMBERS, NEGATION, CONTAINERS & MODALS (5 steps)
  // =========================================================
  {
    id: "s56_en_partitif_the",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Partitif",
    scene: "s56-gram-pronom-en",
    english: "Do you have (drink) tea? — Yes, I drink some every morning.",
    targetWords: ["Oui,", "j’en", "prends", "tous", "les", "matins"],
    fullSentence: "Oui, j’en prends tous les matins.",
    distractors: [
      { word: "je le", trap: "cod_vs_en", tip: "Partitive Trap: « du thé » is a partitive (some tea), NOT definite « le thé » — replace with EN (« j’en prends »)!" },
      { word: "j’y", trap: "en_vs_y", tip: "Pronoun Trap: Y is for places/à. For partitives (du, de la, des), always use EN!" }
    ],
    purpose: "📦 Partitive EN · Replacing « du / de la / des »",
    purposeNote: "Starting the Pronom EN Chain (from devoir PPTX Slide 5): « du thé » has a partitive article → replaced cleanly by « en » right before « prends ».",
    rule: "EN replaces nouns introduced by partitive articles (du, de la, de l’, des) and sits before the verb.",
    nextPreview: "Next card: What happens when there is a NUMBER or weight (« deux kilos ») in Passé Composé?",
    chain: "pronom_en_quantities",
    chainTitle: "📦 Pronom EN Core: Partitif → Numéral (+PC) → Négation → Emballages → Modal + Pronominal",
    chainStep: 1,
    chainTotal: 5,
    chainType: "progression"
  },
  {
    id: "s56_en_quantite_pommes",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Quantité & Passé Composé",
    scene: "s56-pack-pound-bottle",
    english: "Did you buy apples? — Yes, I bought two kilos (of them).",
    targetWords: ["Oui,", "j’en", "ai", "acheté", "deux", "kilos"],
    fullSentence: "Oui, j’en ai acheté deux kilos.",
    distractors: [
      { word: "achetées", trap: "en_no_agreement", tip: "Golden Accord Trap: The past participle NEVER agrees with EN! Always write « j’en ai acheté » (NOT *achetées)!" },
      { word: "je les", trap: "cod_vs_en", tip: "Indefinite Quantity Trap: « des pommes » + quantity « deux kilos » requires EN, not « les »!" }
    ],
    purpose: "🔢 Keeping the Quantity + NO Agreement with EN in Passé Composé",
    purposeNote: "From devoir PPTX Slide 7: In the affirmative, KEEP the number/unit at the end (« deux kilos »), and NEVER add feminine/plural agreement after EN!",
    rule: "With EN, repeat the number or quantity at the end in affirmative sentences, and NEVER agree the past participle.",
    nextPreview: "Next card: Flip to the NEGATIVE — watch what happens to « un / une »!",
    chain: "pronom_en_quantities",
    chainTitle: "📦 Pronom EN Core: Partitif → Numéral (+PC) → Négation → Emballages → Modal + Pronominal",
    chainStep: 2,
    chainTotal: 5,
    chainType: "progression"
  },
  {
    id: "s56_en_negation_telephone",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Négation (Sans « un »)",
    scene: "s56-gram-pronom-en",
    english: "Do you have a mobile phone? — No, I don’t have one.",
    targetWords: ["Non,", "je", "n’en", "ai", "pas"],
    fullSentence: "Non, je n’en ai pas.",
    distractors: [
      { word: "pas un", trap: "neg_drop_number", tip: "Negation Trap: Unlike affirmative (« j’en ai un »), in NEGATIVE sentences you MUST DROP « un / une » → « Non, je n’en ai pas »!" },
      { word: "ne l’ai", trap: "cod_vs_en", tip: "Indefinite Trap: « un téléphone » is indefinite (un), so use EN (« je n’en ai pas »), not « le »!" }
    ],
    purpose: "🚫 Negative EN · Dropping « un / une » completely",
    purposeNote: "Direct contrast with Step 2 (devoir PPTX Slide 5): Affirmative keeps « un » (« Oui, j’en ai un »), but NEGATIVE drops it completely: « Non, je n’en ai pas »!",
    rule: "In negative sentences with EN, drop « un / une » and numbers: « Non, je n’en ai pas ».",
    nextPreview: "Next card: Precise containers (« deux tablettes ») with « il faut + infinitif »!",
    chain: "pronom_en_quantities",
    chainTitle: "📦 Pronom EN Core: Partitif → Numéral (+PC) → Négation → Emballages → Modal + Pronominal",
    chainStep: 3,
    chainTotal: 5,
    chainType: "progression"
  },
  {
    id: "s56_en_tablettes_chocolat",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Contenants & Infinitif",
    scene: "s56-food-portions",
    english: "Do we need to buy chocolate? — Yes, we need to buy two bars of it.",
    targetWords: ["Oui,", "il", "faut", "en", "acheter", "deux", "tablettes"],
    fullSentence: "Oui, il faut en acheter deux tablettes.",
    distractors: [
      { word: "en faut", trap: "semi_aux_order", tip: "Infinitive Trap: With « il faut + infinitif », EN goes right BEFORE the infinitive (« il faut en acheter »)!" },
      { word: "les", trap: "cod_vs_en", tip: "Partitive Trap: « du chocolat » + unit « deux tablettes » requires EN, not « les »!" }
    ],
    purpose: "🍫 Containers & Infinitive · « il faut en acheter deux tablettes »",
    purposeNote: "From devoir PPTX Slide 6: EN sits directly before the infinitive « acheter », and the container (« deux tablettes ») stays at the end.",
    rule: "With il faut / vouloir / pouvoir / devoir + infinitive, place EN right before the infinitive and keep the unit at the end.",
    nextPreview: "Final Step: Combine a modal verb + reflexive verb + EN (« je peux m’en occuper »)!",
    chain: "pronom_en_quantities",
    chainTitle: "📦 Pronom EN Core: Partitif → Numéral (+PC) → Négation → Emballages → Modal + Pronominal",
    chainStep: 4,
    chainTotal: 5,
    chainType: "progression"
  },
  {
    id: "s56_en_modal_occuper",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Modal + Pronominal",
    scene: "s56-gram-pronom-en",
    english: "Can you take care of the plants? — Yes, I can take care of them.",
    targetWords: ["Oui,", "je", "peux", "m’en", "occuper"],
    fullSentence: "Oui, je peux m’en occuper.",
    distractors: [
      { word: "en m’occuper", trap: "double_pronoun_order", tip: "Pronoun Order: The reflexive pronoun (m’/t’/s’) ALWAYS precedes EN → « m’en occuper »!" },
      { word: "m’en peux", trap: "semi_aux_order", tip: "Modal Placement: Both pronouns attach to the infinitive « occuper », NOT before « peux »!" }
    ],
    purpose: "🎯 Master Combo · Modal + Reflexive + EN (« je peux m’en occuper »)",
    purposeNote: "Directly from devoir PPTX Slide 7! « s’occuper DE + chose » → reflexive « m’ » + « en » right before the infinitive « occuper ».",
    rule: "With modal + reflexive verb taking « de », put « m’en / t’en / s’en » directly before the infinitive.",
    nextPreview: "Chain Complete! You nailed partitives, numbers, negation, containers, and reflexive modals with EN.",
    chain: "pronom_en_quantities",
    chainTitle: "📦 Pronom EN Core: Partitif → Numéral (+PC) → Négation → Emballages → Modal + Pronominal",
    chainStep: 5,
    chainTotal: 5,
    chainType: "progression"
  },

  // =========================================================
  // CHAIN 3: PRONOM EN — VERBS WITH DE, ADJECTIVES & FRUSTRATION IDIOMS (4 steps)
  // =========================================================
  {
    id: "s56_en_jouer_guitare",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Verbe + de + chose",
    scene: "s56-gram-pronom-en",
    english: "My brother plays the guitar every day → My brother plays it every day.",
    targetWords: ["Mon", "frère", "en", "joue", "tous", "les", "jours"],
    fullSentence: "Mon frère en joue tous les jours.",
    distractors: [
      { word: "la", trap: "cod_vs_en", tip: "Preposition Trap: Instruments use « jouer DE la guitare » → « de + thing » ALWAYS takes EN (« en joue »), never « la »!" },
      { word: "y", trap: "en_vs_y", tip: "Pronoun Trap: « jouer à » (sports) takes Y, but « jouer de » (instruments) takes EN!" }
    ],
    purpose: "🎸 Verbs with « de + thing » · « jouer de la guitare » → « en joue »",
    purposeNote: "From PDF p.29 & devoir PPTX Slide 9: Musical instruments take « jouer DE », so replacing « de la guitare » uses EN!",
    rule: "Any verb constructed with « de + thing » (jouer de, parler de, rêver de, discuter de) replaces it with EN.",
    nextPreview: "Next card: Negative reflexive « se souvenir de » with EN!",
    chain: "pronom_en_verbs_adj",
    chainTitle: "✨ Pronom EN Avancé: Verbe + de → Se souvenir de → J’en suis + adj → Ras-le-bol",
    chainStep: 1,
    chainTotal: 4,
    chainType: "progression"
  },
  {
    id: "s56_en_souvenir_film",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Se souvenir de",
    scene: "s56-gram-pronom-en",
    english: "I no longer remember this movie → I don’t remember it anymore.",
    targetWords: ["Je", "ne", "m’en", "souviens", "plus"],
    fullSentence: "Je ne m’en souviens plus.",
    distractors: [
      { word: "me le", trap: "cod_vs_en", tip: "Verb Preposition Trap: It is « se souvenir DE quelque chose » → always « m’en souviens », never « le »!" },
      { word: "m’y", trap: "en_vs_y", tip: "Pronoun Trap: « se souvenir de » takes « de » → EN (« m’en »), not Y!" }
    ],
    purpose: "🧠 Reflexive + « de » + Negation · « Je ne m’en souviens plus »",
    purposeNote: "Directly from devoir PPTX Slide 9 (#10)! Notice « ne ... plus » wraps « m’en souviens ».",
    rule: "« se souvenir de + chose » becomes « s’en souvenir » → negative: « Je ne m’en souviens plus ».",
    nextPreview: "Next card: Adjectives followed by « de » → « Marie en est satisfaite »!",
    chain: "pronom_en_verbs_adj",
    chainTitle: "✨ Pronom EN Avancé: Verbe + de → Se souvenir de → J’en suis + adj → Ras-le-bol",
    chainStep: 2,
    chainTotal: 4,
    chainType: "progression"
  },
  {
    id: "s56_en_etre_satisfaite",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Être + adjectif",
    scene: "s56-gram-en-adj",
    english: "Marie is satisfied with her new job → Marie is very satisfied with it.",
    targetWords: ["Marie", "en", "est", "très", "satisfaite"],
    fullSentence: "Marie en est très satisfaite.",
    distractors: [
      { word: "y", trap: "en_vs_y", tip: "Adjective Preposition Trap: « être satisfait(e) DE » takes « de » → EN (« en est satisfaite »), not Y!" },
      { word: "satisfait", trap: "gender_accord", tip: "Agreement Trap: Marie is feminine → « satisfaite » (+e)!" }
    ],
    purpose: "🌟 Être + Adjectif + de · « en est satisfaite / ravi / sûr / fier »",
    purposeNote: "From PDF p.27 & devoir PPTX Slide 8 (#4): Adjectives taking « de » (ravi, sûr, fier, capable, content, désolé, satisfait) all use « en + être »!",
    rule: "Use « en + être + adjectif » (with gender/number agreement on the adjective) for adjectives taking « de ».",
    nextPreview: "Final Step: Use EN in the authentic French frustration idioms from Séance 6!",
    chain: "pronom_en_verbs_adj",
    chainTitle: "✨ Pronom EN Avancé: Verbe + de → Se souvenir de → J’en suis + adj → Ras-le-bol",
    chainStep: 3,
    chainTotal: 4,
    chainType: "progression"
  },
  {
    id: "s56_en_idiome_marre_peux_plus",
    topic: "pronom_en",
    structureId: "pronom_en",
    topicLabel: "Pronom EN · Idiomes de Ras-le-bol",
    scene: "s56-fed-up-marre",
    english: "I am fed up with it and I can’t take it anymore!",
    targetWords: ["J’en", "ai", "marre", "et", "je", "n’en", "peux", "plus"],
    fullSentence: "J’en ai marre et je n’en peux plus.",
    distractors: [
      { word: "J’ai", trap: "missing_en_idiom", tip: "Idiom Trap: In French, « en » is mandatory in « J’en ai marre » and « Je n’en peux plus »!" },
      { word: "n’y", trap: "en_vs_y", tip: "Pronoun Trap: All 5 frustration idioms (marre, assez, ras le bol, jusque-là, ne plus en pouvoir) use EN, never Y!" }
    ],
    purpose: "😤 Authentic Spoken Idioms · « J’en ai marre » + « Je n’en peux plus »",
    purposeNote: "From Séance 6 (PDF p.31–33): Master the natural French way to vent frustration using the fixed pronoun EN.",
    rule: "Fixed frustration idioms with EN: « J’en ai marre / assez / ras le bol / jusque-là » and « Je n’en peux plus ».",
    nextPreview: "Chain Complete! You can now use EN across verbs, adjectives, and real French idioms.",
    chain: "pronom_en_verbs_adj",
    chainTitle: "✨ Pronom EN Avancé: Verbe + de → Se souvenir de → J’en suis + adj → Ras-le-bol",
    chainStep: 4,
    chainTotal: 4,
    chainType: "progression"
  },

  // =========================================================
  // CHAIN 4: EN vs Y vs TONIQUE SHOWDOWN (4 steps, contrast!)
  // =========================================================
  {
    id: "s56_showdown_aller_maroc_y",
    topic: "en_vs_y",
    structureId: "pronom_y",
    topicLabel: "Showdown · Aller à (Y)",
    scene: "s56-gram-pronom-y",
    english: "Did you go to Morocco? — Yes, I went there last year.",
    targetWords: ["Oui,", "j’y", "suis", "allé", "l’année", "dernière"],
    fullSentence: "Oui, j’y suis allé l’année dernière.",
    distractors: [
      { word: "j’en", trap: "en_vs_y", tip: "Direction Trap: « aller AU Maroc » (destination = à/au) takes Y (« j’y suis allé »), NOT EN!" },
      { word: "j’y ai", trap: "aux_etre_vs_avoir", tip: "Auxiliary Trap: « aller » is a Maison d’Être verb → « je suis allé », never « j’ai allé »!" }
    ],
    purpose: "⚖️ Showdown 1/4 · Destination (aller AU Maroc) → Y",
    purposeNote: "Starting the ultimate A1.3 Showdown! Going TO a place (« au Maroc ») uses Y. Watch what flips in Card 2 when coming FROM a place!",
    rule: "Destination / location (à, au, en, dans, chez) → always Y.",
    nextPreview: "Contrast Card 2: Coming FROM a place (« revenir DE l’École Suisse ») flips Y to EN!",
    chain: "en_vs_y_showdown",
    chainTitle: "⚖️ Grand Showdown: Y (à + lieu) vs EN (de + lieu / chose) vs Tonique (de + personne)",
    chainStep: 1,
    chainTotal: 4,
    chainType: "contrast"
  },
  {
    id: "s56_showdown_revenir_de_en",
    topic: "en_vs_y",
    structureId: "pronom_en",
    topicLabel: "Showdown · Revenir de (EN!)",
    scene: "s56-gram-pronom-en",
    english: "Are you coming back from the Swiss School? — Yes, I am coming back from there right now.",
    targetWords: ["Oui,", "j’en", "reviens", "juste", "maintenant"],
    fullSentence: "Oui, j’en reviens juste maintenant.",
    distractors: [
      { word: "j’y", trap: "de_lieu_takes_en", tip: "Classic Exam Trap: Even though it’s a PLACE, the preposition is DE (« revenir DE ») → MUST use EN (« j’en reviens »)!" },
      { word: "je la", trap: "cod_vs_en", tip: "Preposition Trap: « revenir DE » is indirect with « de » → EN!" }
    ],
    purpose: "⚖️ Showdown 2/4 · Origin (« de + lieu ») flips to EN!",
    purposeNote: "Direct Contrast with Card 1 (PDF p.29): « Aller à » = Y, but « Revenir DE » = EN! The preposition « de » ALWAYS wins over place!",
    rule: "« de + place » (revenir de, sortir de, partir de) ALWAYS uses EN, never Y.",
    nextPreview: "Contrast Card 3: « avoir besoin DE + thing » → EN! Then Card 4 will flip it for a PERSON!",
    chain: "en_vs_y_showdown",
    chainTitle: "⚖️ Grand Showdown: Y (à + lieu) vs EN (de + lieu / chose) vs Tonique (de + personne)",
    chainStep: 2,
    chainTotal: 4,
    chainType: "contrast"
  },
  {
    id: "s56_showdown_besoin_chose_en",
    topic: "en_vs_y",
    structureId: "pronom_en",
    topicLabel: "Showdown · de + chose (EN)",
    scene: "s56-gram-pronom-en",
    english: "Do you need a vacation? — Yes, I really need it.",
    targetWords: ["Oui,", "j’en", "ai", "vraiment", "besoin"],
    fullSentence: "Oui, j’en ai vraiment besoin.",
    distractors: [
      { word: "j’y", trap: "en_vs_y", tip: "Preposition Trap: « avoir besoin DE » uses « de » → EN (« j’en ai besoin »), not Y!" },
      { word: "d’elles", trap: "thing_vs_person", tip: "Thing vs Person Trap: « des vacances » is a THING, so use EN (« j’en ai besoin »)!" }
    ],
    purpose: "⚖️ Showdown 3/4 · « avoir besoin DE + thing » → EN",
    purposeNote: "Setup for the final twist: « vacances » is a THING, so « de + vacances » becomes EN (« j’en ai besoin »). Now watch what happens with PEOPLE in Card 4!",
    rule: "For « de + thing / concept » (avoir besoin de vacances), replace with EN.",
    nextPreview: "Final Twist (Card 4): Replace « de mes amis » (PEOPLE!) — EN is forbidden!",
    chain: "en_vs_y_showdown",
    chainTitle: "⚖️ Grand Showdown: Y (à + lieu) vs EN (de + lieu / chose) vs Tonique (de + personne)",
    chainStep: 3,
    chainTotal: 4,
    chainType: "contrast"
  },
  {
    id: "s56_showdown_besoin_personne_tonique",
    topic: "en_vs_y",
    structureId: "pronoms_toniques",
    topicLabel: "Showdown · de + personne (Tonique!)",
    scene: "s56-gram-toniques",
    english: "Do you need your friends? — Yes, I really need them.",
    targetWords: ["Oui,", "j’ai", "vraiment", "besoin", "d’eux"],
    fullSentence: "Oui, j’ai vraiment besoin d’eux.",
    distractors: [
      { word: "j’en", trap: "en_for_person", tip: "Golden Trap (PDF p.29): NEVER use EN for « de + person »! Use « de + pronom tonique » → « besoin d’eux »!" },
      { word: "d’ils", trap: "subject_vs_tonique", tip: "Pronoun Form Trap: After a preposition, « ils » MUST become the stressed pronoun « eux » → « d’eux »!" }
    ],
    purpose: "⚖️ Showdown 4/4 · « de + PERSON » → « de + Pronom Tonique »!",
    purposeNote: "Direct Contrast with Card 3 (PDF p.29): « besoin de vacances » (thing) → « j’en ai besoin », BUT « besoin de mes amis » (people) → « j’ai besoin d’eux »!",
    rule: "For « de + person », NEVER use EN — keep « de » + stressed pronoun (moi, toi, lui, elle, nous, vous, eux, elles).",
    nextPreview: "Showdown Mastered! You can now separate Y, EN, and Stressed Pronouns with zero hesitation.",
    chain: "en_vs_y_showdown",
    chainTitle: "⚖️ Grand Showdown: Y (à + lieu) vs EN (de + lieu / chose) vs Tonique (de + personne)",
    chainStep: 4,
    chainTotal: 4,
    chainType: "contrast"
  },

  // =========================================================
  // CHAIN 5: PRONOMS TONIQUES (3 steps)
  // =========================================================
  {
    id: "s56_tonique_de_lui",
    topic: "pronoms_toniques",
    structureId: "pronoms_toniques",
    topicLabel: "Pronoms Toniques · de + lui",
    scene: "s56-gram-toniques",
    english: "I often talk about him.",
    targetWords: ["Je", "parle", "souvent", "de", "lui"],
    fullSentence: "Je parle souvent de lui.",
    distractors: [
      { word: "d’il", trap: "subject_vs_tonique", tip: "Stressed Pronoun Trap: After any preposition (« de »), « il » becomes « lui » (« de lui »)!" },
      { word: "en parle", trap: "en_for_person", tip: "Person Trap: For a person (« parler de Paul »), use « de lui », not « en »!" }
    ],
    purpose: "👤 Stressed Pronoun (masc. sing.) · « il » → « lui » after prepositions",
    purposeNote: "Starting the Pronoms Toniques Chain: Remember that masculine singular « il » transforms into « lui » after prepositions (de lui, avec lui, chez lui).",
    rule: "After prepositions (de, avec, chez, pour, sans), subject « il » becomes stressed pronoun « lui ».",
    nextPreview: "Next card: Feminine plural « chez elles »!",
    chain: "pronoms_toniques_chain",
    chainTitle: "👤 Pronoms Toniques: de lui → chez elles → Moi aussi (Emphase)",
    chainStep: 1,
    chainTotal: 3,
    chainType: "progression"
  },
  {
    id: "s56_tonique_chez_elles",
    topic: "pronoms_toniques",
    structureId: "pronoms_toniques",
    topicLabel: "Pronoms Toniques · chez elles",
    scene: "s56-gram-toniques",
    english: "I am going to have dinner at their place (feminine) tonight.",
    targetWords: ["Je", "vais", "dîner", "chez", "elles", "ce", "soir"],
    fullSentence: "Je vais dîner chez elles ce soir.",
    distractors: [
      { word: "chez eux", trap: "gender_accord", tip: "Gender Trap: The prompt specifies feminine plural (« elles ») → « chez elles » (not « eux »)!" },
      { word: "chez leur", trap: "coi_vs_tonique", tip: "Pronoun Type Trap: « leur » is COI/possessive; after « chez », use a stressed pronoun (« chez elles »)!" }
    ],
    purpose: "🏠 Stressed Pronoun after « chez » · « chez elles » (fem. pl.)",
    purposeNote: "Building on Step 1: « chez » always requires a stressed pronoun (chez moi, chez toi, chez lui, chez elle, chez nous, chez vous, chez eux, chez elles).",
    rule: "Always follow « chez » with a stressed pronoun: chez moi / lui / elle / eux / elles.",
    nextPreview: "Final Step: Emphatic « Moi aussi » from the Forum Santé reading (PDF p.6)!",
    chain: "pronoms_toniques_chain",
    chainTitle: "👤 Pronoms Toniques: de lui → chez elles → Moi aussi (Emphase)",
    chainStep: 2,
    chainTotal: 3,
    chainType: "progression"
  },
  {
    id: "s56_tonique_moi_aussi_dos",
    topic: "pronoms_toniques",
    structureId: "pronoms_toniques",
    topicLabel: "Pronoms Toniques · Emphase",
    scene: "s56-gram-toniques",
    english: "Me too, I had back pain last year.",
    targetWords: ["Moi", "aussi,", "j’ai", "eu", "mal", "au", "dos"],
    fullSentence: "Moi aussi, j’ai eu mal au dos.",
    distractors: [
      { word: "Je aussi,", trap: "subject_vs_tonique", tip: "Emphasis Trap: You can NEVER say *Je aussi! Always use the stressed pronoun: « Moi aussi »!" },
      { word: "à le", trap: "article_contraction", tip: "Contraction Trap: « à + le » ALWAYS contracts to « au » → « mal au dos »!" }
    ],
    purpose: "💬 Emphasis · « Moi aussi, j’ai eu mal au dos » (Forum Santé)",
    purposeNote: "Directly from the Forum Santé dialogue (PDF p.6)! Stressed pronouns stand alone for emphasis (« Moi aussi », « Moi, j’adore le ski »).",
    rule: "Use stressed pronouns (moi, toi, lui, elle, nous, vous, eux, elles) before « aussi / non plus » or for emphasis before a subject.",
    nextPreview: "Chain Complete! Stressed pronouns unlocked.",
    chain: "pronoms_toniques_chain",
    chainTitle: "👤 Pronoms Toniques: de lui → chez elles → Moi aussi (Emphase)",
    chainStep: 3,
    chainTotal: 3,
    chainType: "progression"
  },

  // =========================================================
  // CHAIN 6: SANTÉ & SE FAIRE MAL À (3 steps)
  // =========================================================
  {
    id: "s56_sante_fait_mal_genou",
    topic: "sante_corps",
    structureId: "sante_corps",
    topicLabel: "Santé · Se faire mal au (♂)",
    scene: "s56-hurt-knee",
    english: "She hurt her knee while playing sports.",
    targetWords: ["Elle", "s’est", "fait", "mal", "au", "genou"],
    fullSentence: "Elle s’est fait mal au genou.",
    distractors: [
      { word: "faite", trap: "se_faire_invariable", tip: "Golden Accord Trap: In « se faire mal », « fait » is ALWAYS invariable — write « Elle s’est fait mal » (NEVER *faite)!" },
      { word: "s’a", trap: "reflexive_uses_etre", tip: "Auxiliary Trap: Reflexive verbs ALWAYS take ÊTRE in Passé Composé → « Elle s’est fait mal »!" }
    ],
    purpose: "🩹 Reflexive Injury · « Elle s’est fait mal au genou » (invariable fait!)",
    purposeNote: "Starting the Santé Chain (PDF p.13): Even though the subject is feminine (« Elle »), « fait » stays invariable because « se » is indirect (COI), and « à + le genou » contracts to « au genou »!",
    rule: "« se faire mal à » uses ÊTRE in Passé Composé, keeps « fait » strictly invariable, and contracts « à + le » → « au ».",
    nextPreview: "Next card: Combine feminine « à la » and plural « aux » in one natural sentence!",
    chain: "sante_corps_chain",
    chainTitle: "🩺 Santé & Corps: Se faire mal au (invariable) → Avoir mal à la / aux → Prescrire à qqn",
    chainStep: 1,
    chainTotal: 3,
    chainType: "progression"
  },
  {
    id: "s56_sante_mal_tete_yeux",
    topic: "sante_corps",
    structureId: "sante_corps",
    topicLabel: "Santé · Avoir mal à la / aux",
    scene: "s56-insomnia-night",
    english: "I have a headache and my eyes hurt.",
    targetWords: ["J’ai", "mal", "à", "la", "tête", "et", "aux", "yeux"],
    fullSentence: "J’ai mal à la tête et aux yeux.",
    distractors: [
      { word: "à les", trap: "article_contraction", tip: "Contraction Trap: « à + les » ALWAYS contracts to « aux » → « mal aux yeux »!" },
      { word: "au", trap: "gender_accord", tip: "Gender Trap: « la tête » is feminine → « à la tête » (not « au »)!" }
    ],
    purpose: "🤕 Feminine & Plural Contractions · « à la tête » + « aux yeux »",
    purposeNote: "Directly from Sophie’s post in Forum Santé (PDF p.6): match every body part’s gender/number — « à la tête » (♀) and « aux yeux » (plur.).",
    rule: "Use « au » (♂), « à la » (♀), « à l’ » (vowel), and « aux » (plural) after « avoir mal » or « se faire mal ».",
    nextPreview: "Final Step: At the doctor’s — « prescrire quelque chose à quelqu’un » with COI!",
    chain: "sante_corps_chain",
    chainTitle: "🩺 Santé & Corps: Se faire mal au (invariable) → Avoir mal à la / aux → Prescrire à qqn",
    chainStep: 2,
    chainTotal: 3,
    chainType: "progression"
  },
  {
    id: "s56_sante_medecin_prescrit",
    topic: "sante_corps",
    structureId: "sante_corps",
    topicLabel: "Santé · Prescrire à qqn",
    scene: "s56-prescribe-rest",
    english: "The doctor prescribed me rest and a painkiller.",
    targetWords: ["Le", "médecin", "m’a", "prescrit", "du", "repos", "et", "un", "antidouleur"],
    fullSentence: "Le médecin m’a prescrit du repos et un antidouleur.",
    distractors: [
      { word: "prescri", trap: "past_participle_spelling", tip: "Participle Spelling: Like « écrit » (écrire), « prescrire » ends with a silent -t: « prescrit »!" },
      { word: "de repos", trap: "partitive_article", tip: "Partitive Trap: Affirmative needs the partitive « du repos » (some rest), not bare « de repos »!" }
    ],
    purpose: "👨‍⚕️ At the Doctor’s · « prescrire + partitif » with COI « m’a prescrit »",
    purposeNote: "From PDF p.12: « prescrire quelque chose à quelqu’un » conjugates like « écrire » (participle: « prescrit ») and takes a COI pronoun (« m’a prescrit »).",
    rule: "« prescrire quelque chose à quelqu’un » → Passé composé with avoir + participle « prescrit ».",
    nextPreview: "Chain Complete! You can now describe symptoms, injuries, and doctor visits accurately.",
    chain: "sante_corps_chain",
    chainTitle: "🩺 Santé & Corps: Se faire mal au (invariable) → Avoir mal à la / aux → Prescrire à qqn",
    chainStep: 3,
    chainTotal: 3,
    chainType: "progression"
  }
];

const newTopicChips = [
  { id: "pronom_y", label: "📍 Pronom Y (Lieu & Temps)" },
  { id: "pronom_en", label: "📦 Pronom EN (Quantité, de & Idiomes)" },
  { id: "en_vs_y", label: "⚖️ Showdown : EN vs Y vs Tonique" },
  { id: "pronoms_toniques", label: "👤 Pronoms Toniques (moi, lui, eux…)" },
  { id: "sante_corps", label: "🩺 Santé & Se faire mal à" }
];

const nl = content.includes('\r\n') ? '\r\n' : '\n';

// 1. Insert new GRAMMAR_STRUCTURES before end of GRAMMAR_STRUCTURES
const structAnchor = `    ]${nl}  }${nl}};${nl}${nl}  const CHALLENGES = [`;
if (!content.includes(structAnchor)) {
  console.error('Could not find GRAMMAR_STRUCTURES anchor in sentence-challenge.js');
  process.exit(1);
}
const structJson = Object.entries(newStructures)
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v, null, 2).replace(/\n/g, '\n  ')}`)
  .join(',\n')
  .replace(/\n/g, nl);

content = content.replace(
  structAnchor,
  `    ]${nl}  },${nl}${structJson}${nl}};${nl}${nl}  const CHALLENGES = [`
);

// 2. Insert new CHALLENGES before end of CHALLENGES
const chalAnchor = `${nl}];${nl}${nl}  const TOPIC_CHIPS = [`;
if (!content.includes(chalAnchor)) {
  console.error('Could not find CHALLENGES anchor in sentence-challenge.js');
  process.exit(1);
}
const chalJson = newChallenges
  .map(c => '  ' + JSON.stringify(c, null, 2).replace(/\n/g, '\n  '))
  .join(',\n')
  .replace(/\n/g, nl);

content = content.replace(
  chalAnchor,
  `,${nl}${chalJson}${nl}];${nl}${nl}  const TOPIC_CHIPS = [`
);

// 3. Insert new TOPIC_CHIPS before end of TOPIC_CHIPS
const chipAnchor = `    "label": "🍎 Avoir Participles & Accord"${nl}  }${nl}];`;
if (!content.includes(chipAnchor)) {
  console.error('Could not find TOPIC_CHIPS anchor in sentence-challenge.js');
  process.exit(1);
}
const chipJson = newTopicChips
  .map(c => '  ' + JSON.stringify(c, null, 2).replace(/\n/g, '\n  '))
  .join(',\n')
  .replace(/\n/g, nl);

content = content.replace(
  chipAnchor,
  `    "label": "🍎 Avoir Participles & Accord"${nl}  },${nl}${chipJson}${nl}];`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Successfully added ${Object.keys(newStructures).length} structures, ${newChallenges.length} challenges, and ${newTopicChips.length} topic chips to sentence-challenge.js!`);
