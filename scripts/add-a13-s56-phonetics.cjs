// Add A1.3 Séances 5–6 pronunciations to public/phonetics-dict.js
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '../public/phonetics-dict.js');
let content = fs.readFileSync(filePath, 'utf8');

if (content.includes('"avoir le nez qui coule"')) {
  console.log('A1.3 Séances 5–6 phonetics already present in phonetics-dict.js, skipping.');
  process.exit(0);
}

const newEntries = {
  "avoir le nez qui coule": "[ah-VWAHR luh NAY kee KOOL]",
  "avoir le nez bouché": "[ah-VWAHR luh NAY boo-SHAY]",
  "éternuer": "[ay-tehr-NWAY]",
  "une toux sèche / une toux grasse": "[ewn TOO SESH / ewn TOO GRAHSS]",
  "attraper un rhume / une grippe": "[ah-trah-PAY uhn REWM / ewn GREEP]",
  "être enroué(e)": "[EH-truh ahn-roo-AY]",
  "être patraque": "[EH-truh pah-TRAHK]",
  "des courbatures": "[day koor-bah-TEWR]",
  "des frissons": "[day free-SOHN]",
  "des insomnies": "[day zehn-sohm-NEE]",
  "avoir envie de vomir": "[ah-VWAHR ahn-VEE duh voh-MEER]",
  "se faire mal à + partie du corps": "[suh FEHR mahl ah]",
  "une ordonnance": "[ewn or-doh-NAHNSS]",
  "prendre la tension": "[PRAHN-druh lah tahn-SYOHN]",
  "une prise de sang": "[ewn PREEZ duh SAHN]",
  "être à jeun": "[EH-truh ah ZHUHN]",
  "une piqûre": "[ewn pee-KEWR]",
  "une perfusion": "[ewn pehr-few-ZYOHN]",
  "prescrire quelque chose à quelqu’un": "[press-KREER kel-kuh shohz ah kel-KUHN]",
  "un antidouleur": "[uhn ahn-tee-doo-LUR]",
  "une pilule / des gouttes": "[ewn pee-LEWL / day GOOT]",
  "soigner les malades / ne t’inquiète pas": "[swah-NYAY lay mah-LAHD / nuh tehn-KYET pah]",
  "remuer ciel et terre": "[ruh-mway SYEL ay TEHR]",
  "ne pas remuer le petit doigt": "[nuh pah ruh-mway luh puh-TEE DWAH]",
  "ronchonner / râler": "[rohn-shoh-NAY / rah-LAY]",
  "Ce n’est pas la fin du monde": "[suh neh pah lah FEHN dew MOHND]",
  "avoir largement le temps de + infinitif": "[ah-VWAHR lar-zhuh-MAHN luh TAHN duh]",
  "se changer les idées": "[suh shahn-ZHAY lay zee-DAY]",
  "être de bonne / mauvaise humeur": "[EH-truh duh BOHN / moh-VEZ ew-MUR]",
  "Ce que tu es drôle / belle !": "[suh kuh tew eh DROHL / BEL]",
  "en avoir marre (de)": "[ahn ah-VWAHR MAR]",
  "en avoir assez (de)": "[ahn ah-VWAHR ah-SAY]",
  "ne plus en pouvoir": "[nuh PLEW ahn poo-VWAHR]",
  "en avoir ras le bol / en avoir jusque-là": "[ahn ah-VWAHR rah luh BOHL / zhews-kuh-LAH]",
  "une tablette / une plaquette / un morceau / une part / une tranche": "[tah-BLET / plah-KET / mor-SOH / PAR / TRAHNSH]",
  "un paquet / une livre / une bouteille": "[uhn pah-KEH / ewn LEE-vruh / ewn boo-TAY]",
  "Le pronom Y (lieu & à + chose)": "[luh proh-NOHN ee]",
  "Y : négation, passé composé & impératif (Vas-y !)": "[zhuh nee swee pah zah-LAY / vah-ZEE]",
  "Le pronom EN (partitif, quantité & de + chose/lieu)": "[luh proh-NOHN ahn]",
  "J’en suis + adjectif (ravi, sûr, fier, capable…)": "[zhahn swee rah-VEE / SEWR / FYEHR]",
  "Les pronoms toniques (moi, toi, lui, elle, nous, vous, eux, elles)": "[mwah / twah / lwee / el / noo / voo / uh / el]",
  "Se faire mal à + partie du corps (au / à la / à l’ / aux)": "[zhuh muh swee FEH mahl oh / ah lah / oh]"
};

const entriesStr = Object.entries(newEntries)
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`)
  .join(',\r\n');

const targetCRLF = '\r\n  };\r\n\r\n  window.getWordPhonetic';
const targetLF = '\n  };\n\n  window.getWordPhonetic';

if (content.includes(targetCRLF)) {
  content = content.replace(targetCRLF, ',\r\n' + entriesStr + targetCRLF);
} else if (content.includes(targetLF)) {
  content = content.replace(targetLF, ',\n' + entriesStr.replace(/\r\n/g, '\n') + targetLF);
} else {
  console.error('Target anchor not found in phonetics-dict.js');
  process.exit(1);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Successfully added ${Object.keys(newEntries).length} A1.3 Séances 5–6 entries to phonetics-dict.js!`);
