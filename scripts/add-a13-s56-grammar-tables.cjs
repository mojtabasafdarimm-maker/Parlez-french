// Add Pronom Y, Pronom EN + Toniques, and Santé / Se faire mal à study sections to public/grammar-tables.js
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../public/grammar-tables.js');
let content = fs.readFileSync(filePath, 'utf8');

if (content.includes('id="gt-pronom-y"')) {
  console.log('A1.3 Séances 5–6 grammar tables already present in grammar-tables.js, skipping.');
  process.exit(0);
}

const newRenderFunctions = `
  // 9. PRONOM Y REFERENCE - A1.3 Séances 5–6 & Devoir EN/Y
  function renderPronomY() {
    return \`<div class="gt-card" id="gt-pronom-y">
      <div class="gt-card-header">
        <div>
          <span class="gt-pill gt-pill-blue">PRONOM DE LIEU &amp; « À » · A1.3 S5–6</span>
          <h2 class="gt-card-title">Le Pronom Y : Lieux, Temps &amp; Impératif</h2>
        </div>
      </div>
      <p class="gt-desc">
        <strong>Y</strong> is invariable. It replaces a <strong>place</strong> introduced by any preposition (<em>à, en, dans, sur, chez, sous…</em>) <strong>EXCEPT « de »</strong> (which takes <strong>EN</strong>!), and also replaces <strong>à + thing/idea</strong> (<em>penser à, s’intéresser à</em>).
      </p>

      <div class="gt-formula-badge" style="margin-bottom:16px">
        <span>Lieu (à / en / dans / sur / chez) ➜ <strong>Y</strong></span>
        <span style="margin: 0 10px">·</span>
        <span>Impératif : <strong>Vas-y !</strong> ≠ <strong>N’y va pas !</strong></span>
      </div>

      <div class="gt-table-container">
        <table class="gt-table">
          <thead>
            <tr>
              <th>Tense / Form</th>
              <th>Affirmative</th>
              <th>Negative</th>
              <th>Audio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Présent</strong></td>
              <td>J’<strong>y</strong> vais souvent. / Nous <strong>y</strong> allons.</td>
              <td>Je n’<strong>y</strong> vais pas. / Jean n’<strong>y</strong> est pas.</td>
              <td>\${audioBtn('J’y vais souvent. Je n’y vais pas.')}</td>
            </tr>
            <tr>
              <td><strong>Passé composé</strong></td>
              <td>J’<strong>y</strong> suis déjà allé(e). / Elle <strong>y</strong> a habité.</td>
              <td>Je n’<strong>y</strong> suis pas allé(e).</td>
              <td>\${audioBtn('J’y suis déjà allé. Je n’y suis pas allé.')}</td>
            </tr>
            <tr>
              <td><strong>Passé composé (pronominal)</strong></td>
              <td>Je m’<strong>y</strong> suis perdu(e) à la gare.</td>
              <td>Je ne m’<strong>y</strong> suis pas baignée.</td>
              <td>\${audioBtn('Je m’y suis perdu. Je ne m’y suis pas baignée.')}</td>
            </tr>
            <tr>
              <td><strong>Futur proche / Modal</strong></td>
              <td>Elle va <strong>y</strong> déménager. / On doit <strong>y</strong> retourner.</td>
              <td>Je ne vais pas <strong>y</strong> aller.</td>
              <td>\${audioBtn('Elle va y déménager. Je ne vais pas y aller.')}</td>
            </tr>
            <tr>
              <td><strong>Passé récent</strong></td>
              <td>Je viens d’<strong>y</strong> aller.</td>
              <td>Je ne viens pas d’<strong>y</strong> aller.</td>
              <td>\${audioBtn('Je viens d’y aller. Je ne viens pas d’y aller.')}</td>
            </tr>
            <tr>
              <td><strong>Impératif (tu)</strong></td>
              <td><strong>Vas-y !</strong> <span class="gt-pill gt-pill-amber">+s pour liaison !</span></td>
              <td><strong>N’y va pas !</strong> (pas de -s)</td>
              <td>\${audioBtn('Vas-y ! N’y va pas !')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:16px">
        <div style="padding:14px;border-radius:14px;background:#fef2f2;border:1.5px solid #fecaca;font-size:13px;color:#991b1b">
          <strong>⚠️ Trap 1 — « de + lieu » ≠ Y :</strong><br/>
          Je reviens <em>de</em> l’École Suisse ➜ <strong>J’en reviens</strong> (NOT *j’y reviens!).
        </div>
        <div style="padding:14px;border-radius:14px;background:#fffbeb;border:1.5px solid #fde68a;font-size:13px;color:#92400e">
          <strong>⚠️ Trap 2 — « à + personne » ≠ Y :</strong><br/>
          Je téléphone <em>à Paul</em> ➜ <strong>Je lui téléphone</strong> (COI), never Y!
        </div>
      </div>
    </div>\`;
  }

  // 10. PRONOM EN + TONIQUES + FRUSTRATION IDIOMS - A1.3 Séances 5–6 & Devoir EN/Y
  function renderPronomEnToniques() {
    return \`<div class="gt-card" id="gt-pronom-en">
      <div class="gt-card-header">
        <div>
          <span class="gt-pill gt-pill-green">PRONOM EN &amp; TONIQUES · A1.3 S5–6</span>
          <h2 class="gt-card-title">Le Pronom EN, Pronoms Toniques &amp; Expressions</h2>
        </div>
      </div>
      <p class="gt-desc">
        <strong>EN</strong> replaces indefinite/partitive nouns (<em>du, de la, de l’, des, un, une</em>), quantities, <strong>de + thing</strong>, and <strong>de + place</strong>. For <strong>de + person</strong>, NEVER use EN — use <strong>de + pronom tonique</strong>!
      </p>

      <div class="gt-table-container">
        <table class="gt-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Full Phrase</th>
              <th>With EN / Tonique</th>
              <th>Rule</th>
              <th>Audio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Partitif (du / de la / des)</strong></td>
              <td>Tu prends du thé ?</td>
              <td>Oui, j’<strong>en</strong> prends.</td>
              <td>Replaces uncountable/plural</td>
              <td>\${audioBtn('Tu prends du thé ? Oui, j’en prends.')}</td>
            </tr>
            <tr>
              <td><strong>Numéral / Quantité</strong></td>
              <td>Tu as acheté des pommes ?</td>
              <td>Oui, j’<strong>en</strong> ai acheté <strong>deux kilos</strong>.</td>
              <td>Keep number/unit in affirmative!</td>
              <td>\${audioBtn('Oui, j’en ai acheté deux kilos.')}</td>
            </tr>
            <tr>
              <td><strong>Négation (un / une / des)</strong></td>
              <td>Tu as un téléphone mobile ?</td>
              <td>Non, je n’<strong>en</strong> ai pas.</td>
              <td>Drop un/une/number in negative!</td>
              <td>\${audioBtn('Non, je n’en ai pas.')}</td>
            </tr>
            <tr>
              <td><strong>de + chose</strong></td>
              <td>Il joue de la guitare. / Je m’occupe des plantes.</td>
              <td>Il <strong>en</strong> joue. / Je peux m’<strong>en</strong> occuper.</td>
              <td>Before infinitive with modal</td>
              <td>\${audioBtn('Il en joue. Je peux m’en occuper.')}</td>
            </tr>
            <tr>
              <td><strong>de + lieu</strong></td>
              <td>Je reviens de l’École Suisse.</td>
              <td>J’<strong>en</strong> reviens.</td>
              <td>Origin with « de » takes EN</td>
              <td>\${audioBtn('Je reviens de l’École Suisse. J’en reviens.')}</td>
            </tr>
            <tr>
              <td><strong>J’en suis + adjectif</strong></td>
              <td>Elle est satisfaite de son travail.</td>
              <td>Elle <strong>en</strong> est satisfaite (ravi, sûr, fier, capable, désolé, content, conscient, convaincu).</td>
              <td>Adjective + de ➜ EN</td>
              <td>\${audioBtn('Elle en est satisfaite. J’en suis ravi et fier.')}</td>
            </tr>
            <tr>
              <td><strong>de + PERSONNE ⚠️</strong></td>
              <td>J’ai besoin de mes amis.</td>
              <td>J’ai besoin <strong>d’eux</strong>. <span class="gt-pill gt-pill-amber">Tonique!</span></td>
              <td>moi · toi · lui · elle · nous · vous · eux · elles</td>
              <td>\${audioBtn('J’ai besoin de mes amis. J’ai besoin d’eux.')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;margin-top:16px">
        <div style="padding:15px;border-radius:14px;background:#fff7ed;border:1.5px solid #fdba74;font-size:13px;color:#9a3412">
          <h4 style="margin:0 0 8px 0;font-size:14.5px;color:#c2410c">😤 5 Frustration Idioms with EN</h4>
          • <strong>J’en ai marre</strong> (du boulot / de travailler) \${audioBtn('J’en ai marre du boulot !')}<br/>
          • <strong>J’en ai assez</strong> (de discuter) \${audioBtn('J’en ai assez de discuter !')}<br/>
          • <strong>Je n’en peux plus !</strong> (exhausted) \${audioBtn('Je n’en peux plus !')}<br/>
          • <strong>J’en ai ras le bol</strong> (de la pluie !) \${audioBtn('J’en ai ras le bol de la pluie !')}<br/>
          • <strong>J’en ai jusque-là</strong> (de vos disputes !) \${audioBtn('J’en ai jusque-là de vos disputes !')}
        </div>
        <div style="padding:15px;border-radius:14px;background:#fef2f2;border:1.5px solid #fecaca;font-size:13px;color:#991b1b">
          <h4 style="margin:0 0 8px 0;font-size:14.5px;color:#b91c1c">⚠️ Golden Traps (EN vs COD vs Toniques)</h4>
          • <strong>NO agreement with EN</strong> in passé composé: <em>Des pommes ? J’en ai acheté (NOT achetées!).</em><br/>
          • <strong>Taste verbs (aimer, adorer, préférer, détester)</strong> take definite articles (<em>le/la/les</em> or <em>ça</em>), NOT EN: <em>J’adore le chocolat ➜ J’adore ça.</em><br/>
          • <strong>COD vs EN:</strong> <em>le journal</em> (definite) ➜ <strong>Je le lis</strong>; <em>un magazine</em> (indefinite) ➜ <strong>J’en ai acheté un</strong>.
        </div>
      </div>
    </div>\`;
  }

  // 11. SANTÉ, CORPS & SE FAIRE MAL À - A1.3 Séances 5–6
  function renderSanteCorps() {
    return \`<div class="gt-card" id="gt-sante">
      <div class="gt-card-header">
        <div>
          <span class="gt-pill gt-pill-rose">SANTÉ &amp; CORPS · A1.3 S5–6</span>
          <h2 class="gt-card-title">Avoir mal à / Se faire mal à + Partie du Corps</h2>
        </div>
      </div>
      <p class="gt-desc">
        To describe pain or an injury in French, combine <strong>avoir mal à</strong> or reflexive <strong>se faire mal à</strong> with the contracted article matching the body part’s gender and number.
      </p>

      <div class="gt-table-container">
        <table class="gt-table">
          <thead>
            <tr>
              <th>Article</th>
              <th>Body Parts</th>
              <th>Example</th>
              <th>Audio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="gt-pill gt-pill-blue">au</span> (à + le · ♂)</td>
              <td>dos, ventre, genou, nez, bras</td>
              <td>Je me suis <strong>fait mal au genou</strong>. / J’ai mal <strong>au dos</strong>.</td>
              <td>\${audioBtn('Je me suis fait mal au genou. J’ai mal au dos.')}</td>
            </tr>
            <tr>
              <td><span class="gt-pill gt-pill-rose">à la</span> (♀)</td>
              <td>tête, gorge, jambe, bouche, main</td>
              <td>J’ai mal <strong>à la tête</strong> et <strong>à la gorge</strong>.</td>
              <td>\${audioBtn('J’ai mal à la tête et à la gorge.')}</td>
            </tr>
            <tr>
              <td><span class="gt-pill gt-pill-purple">à l’</span> (voyelle / h)</td>
              <td>épaule, oreille, estomac</td>
              <td>Elle s’est <strong>fait mal à l’épaule</strong>.</td>
              <td>\${audioBtn('Elle s’est fait mal à l’épaule.')}</td>
            </tr>
            <tr>
              <td><span class="gt-pill gt-pill-green">aux</span> (à + les · plur.)</td>
              <td>yeux, dents, bras, jambes, pieds</td>
              <td>J’ai mal <strong>aux yeux</strong> et <strong>aux dents</strong>.</td>
              <td>\${audioBtn('J’ai mal aux yeux et aux dents.')}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="margin-top:14px;padding:14px;border-radius:14px;background:#fef2f2;border:1.5px solid #fecaca;font-size:13px;color:#991b1b">
        <strong>⚠️ Key Passé Composé Rule:</strong> With <em>se faire mal</em>, always use <strong>ÊTRE</strong>, but <strong>« fait » NEVER agrees</strong>: <em>Elle s’est <strong>fait</strong> mal</em> (NOT *faite) — because <em>se</em> is indirect (COI). Also note: <em>Le médecin m’a prescrit du repos</em> (COI).
      </div>
    </div>\`;
  }
`;

// Insert functions right before MAIN PAGE BUILDER
const targetBuilderCRLF = '  /* -------------------------------------------------------------\r\n     MAIN PAGE BUILDER';
const targetBuilderLF = '  /* -------------------------------------------------------------\n     MAIN PAGE BUILDER';

if (content.includes(targetBuilderCRLF)) {
  content = content.replace(targetBuilderCRLF, newRenderFunctions.replace(/\n/g, '\r\n') + '\r\n' + targetBuilderCRLF);
} else if (content.includes(targetBuilderLF)) {
  content = content.replace(targetBuilderLF, newRenderFunctions + '\n' + targetBuilderLF);
} else {
  console.error('Target builder anchor not found in grammar-tables.js');
  process.exit(1);
}

// Add nav pill buttons after Connaître vs Savoir
const oldBtn = `          <button type="button" class="chip \${activeSection === 'connaitre' ? 'active' : ''}" data-gt-section="connaitre">
            💡 Connaître vs Savoir
          </button>`;
const oldBtnCRLF = oldBtn.replace(/\n/g, '\r\n');

const newBtns = `${oldBtn}
          <button type="button" class="chip \${activeSection === 'pronom_y' ? 'active' : ''}" data-gt-section="pronom_y">
            📍 Pronom Y
          </button>
          <button type="button" class="chip \${activeSection === 'pronom_en' ? 'active' : ''}" data-gt-section="pronom_en">
            📦 Pronom EN &amp; Toniques
          </button>
          <button type="button" class="chip \${activeSection === 'sante' ? 'active' : ''}" data-gt-section="sante">
            🩺 Santé &amp; Se faire mal
          </button>`;

if (content.includes(oldBtnCRLF)) {
  content = content.replace(oldBtnCRLF, newBtns.replace(/\n/g, '\r\n'));
} else if (content.includes(oldBtn)) {
  content = content.replace(oldBtn, newBtns);
} else {
  console.error('Could not find connaitre nav button in grammar-tables.js');
  process.exit(1);
}

// Add section render calls after renderConnaitreSavoir()
const oldRender = `\${(activeSection === 'all' || activeSection === 'connaitre') ? renderConnaitreSavoir() : ''}`;
const newRender = `${oldRender}
        \${(activeSection === 'all' || activeSection === 'pronom_y') ? renderPronomY() : ''}
        \${(activeSection === 'all' || activeSection === 'pronom_en') ? renderPronomEnToniques() : ''}
        \${(activeSection === 'all' || activeSection === 'sante') ? renderSanteCorps() : ''}`;

if (content.includes(oldRender)) {
  content = content.replace(oldRender, content.includes('\r\n') ? newRender.replace(/\n/g, '\r\n') : newRender);
} else {
  console.error('Could not find renderConnaitreSavoir() call in grammar-tables.js');
  process.exit(1);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully updated grammar-tables.js with Pronom Y, Pronom EN & Toniques, and Santé sections!');
