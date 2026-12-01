// Bump version to v38 + register A1.3 Séances 5–6 deck & Santé topicEmoji in public/app.js, index.html, sw.js
const fs = require('fs');
const path = require('path');

// 1. Update public/index.html (?v=37 -> ?v=38)
const indexPath = path.resolve(__dirname, '../public/index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');
indexHtml = indexHtml.replace(/\?v=37/g, '?v=38');
fs.writeFileSync(indexPath, indexHtml, 'utf8');

// 2. Update public/sw.js (v37 -> v38)
const swPath = path.resolve(__dirname, '../public/sw.js');
let swJs = fs.readFileSync(swPath, 'utf8');
swJs = swJs.replace(
  /const CACHE = '[^']+';/,
  "const CACHE = 'parlez-v38-a13-s56-sante-en-y';"
);
swJs = swJs.replace(/\?v=37/g, '?v=38');
fs.writeFileSync(swPath, swJs, 'utf8');

// 3. Update public/app.js (topicEmoji, distinctLessons, lessonDescriptions, sw.js?v=38)
const appPath = path.resolve(__dirname, '../public/app.js');
let appJs = fs.readFileSync(appPath, 'utf8');

// Add Santé to topicEmoji if not present
if (!appJs.includes("'Santé':'🩺'")) {
  appJs = appJs.replace(
    "'Speaking':'💬'};",
    "'Santé':'🩺','Speaking':'💬'};"
  );
}

// Add 'A1.3 · Séances 5–6' to distinctLessons if not present
if (!appJs.includes("'A1.3 · Séances 5–6'")) {
  const nl = appJs.includes('\r\n') ? '\r\n' : '\n';
  appJs = appJs.replace(
    `'A1.3 · Séances 3–4'${nl}  ];`,
    `'A1.3 · Séances 3–4',${nl}    'A1.3 · Séances 5–6'${nl}  ];`
  );
  appJs = appJs.replace(
    `'A1.3 · Séances 3–4':{title:'Pronoms COD & COI, Accord Passé, Pharmacie & Loisirs',desc:'Pronoms directs et indirects (le/la/les, lui/leur), accord passé composé avec avoir, connaître vs savoir, armoire à pharmacie, salle de sport & parc de loisirs.',icon:'🎯'}${nl}  };`,
    `'A1.3 · Séances 3–4':{title:'Pronoms COD & COI, Accord Passé, Pharmacie & Loisirs',desc:'Pronoms directs et indirects (le/la/les, lui/leur), accord passé composé avec avoir, connaître vs savoir, armoire à pharmacie, salle de sport & parc de loisirs.',icon:'🎯'},${nl}    'A1.3 · Séances 5–6':{title:'Santé, Symptômes, Pronoms Y & EN, Toniques & Expressions',desc:'Symptômes, médecin, ordonnance, médicaments, se faire mal à, pronom Y (lieu & à), pronom EN (quantité, partitif & de), pronoms toniques, humeurs & expressions familières.',icon:'🩺'}${nl}  };`
  );
}

// Bump sw.js registration to v38
appJs = appJs.replace(/sw\.js\?v=\d+/, 'sw.js?v=38');

fs.writeFileSync(appPath, appJs, 'utf8');
console.log('Successfully updated app.js, index.html, and sw.js to v38!');
