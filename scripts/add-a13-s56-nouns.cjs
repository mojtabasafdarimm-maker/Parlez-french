// Add A1.3 Séances 5–6 nouns to public/noun-gender.js
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../public/noun-gender.js');
let content = fs.readFileSync(filePath, 'utf8');

if (content.includes('c13_toux_seche_grasse:')) {
  console.log('A1.3 Séances 5–6 nouns already present in noun-gender.js, skipping.');
  process.exit(0);
}

const newNounEntries = `    // Curriculum A1.3 Séances 5–6
    c13_toux_seche_grasse: { gender: 'f', article: 'une', bare: 'toux sèche / grasse', tip: 'la toux (silent x) is Feminine (♀ une/la toux) — so adjectives take feminine forms: sèche, grasse.' },
    c13_courbatures: { gender: 'f', isPlural: true, article: 'des', singular: 'une courbature', bare: 'courbatures', tip: 'Nouns ending in -ure (une courbature, une piqûre, une brûlure) are Feminine (♀).' },
    c13_frissons: { gender: 'm', isPlural: true, article: 'des', singular: 'un frisson', bare: 'frissons', tip: 'un frisson is Masculine (♂ un → des frissons).' },
    c13_insomnies: { gender: 'f', isPlural: true, article: 'des', singular: 'une insomnie', bare: 'insomnies', tip: 'Nouns ending in -ie (une insomnie, une pharmacie, la vie) are Feminine (♀).' },
    c13_ordonnance: { gender: 'f', article: 'une', bare: 'ordonnance', tip: 'Nouns ending in -ance (une ordonnance, la chance, la France) are 100% Feminine (♀).' },
    c13_prise_de_sang: { gender: 'f', article: 'une', bare: 'prise de sang', tip: 'une prise is Feminine (♀), while le sang (blood) is Masculine (♂).' },
    c13_piqure: { gender: 'f', article: 'une', bare: 'piqûre', tip: 'Nouns ending in -ure (une piqûre, une blessure, une brûlure) are Feminine (♀).' },
    c13_perfusion: { gender: 'f', article: 'une', bare: 'perfusion', tip: 'Nouns ending in -sion (une perfusion, la tension, une décision) are 100% Feminine (♀).' },
    c13_antidouleur: { gender: 'm', article: 'un', bare: 'antidouleur', tip: 'un antidouleur is Masculine (♂), even though la douleur (pain) on its own is Feminine (♀)!' },
    c13_pilule_gouttes: { gender: 'f', article: 'une', bare: 'pilule / des gouttes', tip: 'Both une pilule and une goutte (→ des gouttes) are Feminine (♀).' },
    c13_quantites_emballages: { gender: 'f', article: 'une', bare: 'tablette / plaquette / part / tranche', tip: 'une tablette, une plaquette, une part, une tranche are Feminine (♀); un morceau (-eau) is Masculine (♂).' },
    c13_une_livre_un_paquet: { gender: 'm', article: 'un', bare: 'paquet / une livre / une bouteille', tip: 'un paquet (-et) is Masculine (♂); une bouteille (-eille) and une livre (500g!) are Feminine (♀). Note: un livre (♂) = a book!' },
    c13_nez_qui_coule: { gender: 'm', isExpr: true, noun: 'le nez', tip: 'le nez (nose) is Masculine (♂ le/un nez).' },
    c13_nez_bouche: { gender: 'm', isExpr: true, noun: 'le nez', tip: 'le nez (nose) is Masculine (♂ le/un nez).' },
    c13_attraper_rhume_grippe: { gender: 'm', isExpr: true, noun: 'un rhume / une grippe', tip: 'un rhume and un virus are Masculine (♂), while une grippe is Feminine (♀).' },
    c13_prendre_tension: { gender: 'f', isExpr: true, noun: 'la tension', tip: 'Nouns ending in -sion (la tension, la perfusion) are 100% Feminine (♀).' },
    c13_bonne_mauvaise_humeur: { gender: 'f', isExpr: true, noun: 'une humeur', tip: 'une humeur is Feminine (♀): de bonne humeur / de mauvaise humeur.' }`;

const targetCRLF = '\r\n  };\r\n\r\n  // Fallback detector';
const targetLF = '\n  };\n\n  // Fallback detector';

if (content.includes(targetCRLF)) {
  content = content.replace(targetCRLF, ',\r\n' + newNounEntries.replace(/\n/g, '\r\n') + targetCRLF);
} else if (content.includes(targetLF)) {
  content = content.replace(targetLF, ',\n' + newNounEntries + targetLF);
} else {
  console.error('Target anchor not found in noun-gender.js');
  process.exit(1);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated noun-gender.js with A1.3 Séances 5–6 nouns!');
