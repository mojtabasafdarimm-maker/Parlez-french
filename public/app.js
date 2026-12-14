/* Parlez · A visual concept-to-French learning app. No servers, no AI API, no external images. */
'use strict';
const STORE='parlez-v3-state', LEGACY_STORE='parlez-v2-state';
const $=s=>document.querySelector(s);
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',vocab:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 8h10M7 12h7"/>',review:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h4"/>',grammar:'<path d="M3 5h7a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H3zM21 5h-3a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h3z"/>',speak:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',library:'<path d="M4 4h16v16H4zM9 4v16M13 9h4M13 13h4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m19.4 15 1 1.7-2 2-1.7-1a8 8 0 0 1-2 .8l-.5 2.2H9.8l-.5-2.2a8 8 0 0 1-2-.8l-1.7 1-2-2 1-1.7a8 8 0 0 1-.8-2L1.5 12l2.3-.5a8 8 0 0 1 .8-2L3.6 7.8l2-2 1.7 1a8 8 0 0 1 2-.8l.5-2.2h4.4l.5 2.2a8 8 0 0 1 2 .8l1.7-1 2 2-1 1.7a8 8 0 0 1 .8 2l2.3.5-2.3.5a8 8 0 0 1-.8 2z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',sound:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a5 5 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/>',sounds:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a5 5 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/>',edit:'<path d="M12 20h9M16 4l4 4L9 19l-5 1 1-5z"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="M5 5 19 19M19 5 5 19"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',fire:'<path d="M12 22c5 0 8-4 8-8 0-4-3-7-5-9 0 4-2 5-3 6 0-4-2-6-4-8-1 4-4 7-4 11 0 4 3 8 8 8z"/>',brain:'<path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-1 7 5 5 0 0 0 8 5M12 5a4 4 0 0 1 7 2 4 4 0 0 1 1 7 5 5 0 0 1-8 5zM12 5v14"/>',download:'<path d="M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3"/>',upload:'<path d="M12 17V4m-5 5 5-5 5 5M4 18v3h16v-3"/>',trash:'<path d="M4 7h16M10 11v7m4-7v7M6 7l1 14h10l1-14M9 7V4h6v3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',spark:'<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',left:'<path d="m14 5-7 7 7 7"/>',book:'<path d="M4 3h13a3 3 0 0 1 3 3v15H7a3 3 0 0 1-3-3zM4 18a3 3 0 0 1 3-3h13"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',dots:'<circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/>'};
function icon(name,cl='icon'){return `<svg class="${cl}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.spark}</svg>`;}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function textNormalized(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();}
function toast(message){const e=$('#toast');e.textContent=message;e.classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.classList.remove('visible'),3100);}
function todayKey(t=Date.now()){const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function isoAfter(days){return Date.now()+days*86400000;}
function C(id,kind,topic,scene,english,french,pron,example='',mnemonic='',grammar=''){return {id,kind,topic,scene,englishPrompt:english,frenchAnswer:french,pronunciation:pron,frenchExample:example,mnemonic,grammarNote:grammar,lesson:'A1.2 · Séances 5–6',tags:[],reviews:0,interval:0,ease:2.5,dueAt:0,lastReviewed:0,mastered:false,customImage:null};}
const starter=[
 C('a1','action','Daily routine','wake','Wake up','Je me réveille.','zhuh muh ray-VEHY','Je me réveille à sept heures.','Reveille = the wake-up bugle call.','Reflexive: je + me + réveille.'),
 C('a2','action','Daily routine','rise','Get out of bed','Je me lève.','zhuh muh LEHV','Je me lève tôt.','A LEVER lifting you up.','Se lever → je me lève.'),
 C('a3','action','Daily routine','brush','Brush your teeth','Je me brosse les dents.','zhuh muh BROSS lay dahn','Je me brosse les dents le matin.','برس reminds you of brosse; dentist → dents.','Use les dents, not mes dents.'),
 C('a4','action','Daily routine','shower','Take a shower','Je me douche.','zhuh muh DOOSH','Je me douche tous les jours.','Douche sounds like shower/douche.','Reflexive: se doucher.'),
 C('a5','action','Daily routine','dress','Get dressed','Je m’habille.','zhuh mah-BEEY','Je m’habille après la douche.','','m’ before a vowel (habille).'),
 C('a6','action','Daily routine','hair','Do your hair','Je me coiffe.','zhuh muh KWAHF','Je me coiffe avant de sortir.','Think coiffure, a hairstyle.','Se coiffer is reflexive.'),
 C('a7','action','Daily routine','walk','Go for a walk','Je me promène.','zhuh muh proh-MEN','Je me promène dans le parc.','A promenade is a leisurely walk.','se promener → je me promène.'),
 C('a8','action','Daily routine','bedtime','Go to bed','Je me couche.','zhuh muh KOOSH','Je me couche à vingt-trois heures.','COUCH → coucher.','Going to bed is different from falling asleep.'),
 C('a9','action','Daily routine','sleep','Fall asleep','Je m’endors.','zhuh mahn-DOR','Je m’endors vers minuit.','','s’endormir = to fall asleep, dormir = to sleep.'),
 C('a10','sentence','Daily routine','breakfast','Have breakfast','Je prends mon petit-déjeuner.','zhuh prahn mohn puh-TEE day-zhuh-NAY','Je prends mon petit-déjeuner à huit heures.','','Prendre + petit-déjeuner.'),
 C('a11','action','Daily routine','makebed','Make your bed','Je fais mon lit.','zhuh feh mohn lee','Je fais mon lit le matin.','Lit = bed.','Faire son lit.'),
 C('a12','action','Daily routine','dishes','Wash the dishes','Je fais la vaisselle.','zhuh feh lah veh-SEL','Après le dîner, je fais la vaisselle.','','Faire la vaisselle.'),
 C('a13','sentence','Daily routine','plants','Take care of your plants','Je m’occupe de mes plantes.','zhuh moh-KEWP duh may plahnt','Je m’occupe de mes plantes vertes.','OCCUPIED taking care of everything.','S’occuper de + noun.'),
 C('a14','action','Daily routine','work','Start working','Je commence à travailler.','zhuh koh-MAHNS ah trah-vah-YAY','Je commence à travailler à neuf heures.','','Commencer à + infinitive.'),
 C('a15','action','Daily routine','coffee','Take a coffee break','Je fais une pause café.','zhuh feh ewn pohz kah-FAY','À dix heures, je fais une pause café.','','Pause café = coffee break.'),
 C('a16','action','Daily routine','bike','Ride a bicycle','Je fais du vélo.','zhuh feh dew vay-LOH','Le week-end, je fais du vélo.','','Faire du + activity.'),
 C('b1','vocab','Clothing','hat','Winter hat / beanie','un bonnet','uhn boh-NEH','Je mets un bonnet en hiver.','Imagine a bonnet warming your head.','Masculine noun: un.'),
 C('b2','vocab','Clothing','scarf','Scarf','une écharpe','ewn ay-SHARP','Je porte une écharpe.','','Feminine noun: une.'),
 C('b3','vocab','Clothing','dressobj','Dress','une robe','ewn rob','Elle porte une robe rouge.','','Feminine: une robe.'),
 C('b4','vocab','Clothing','shoes','Sneakers / trainers','des baskets','day bas-KET','Je porte des baskets pour le sport.','','Usually used in plural: des.'),
 C('b5','vocab','Clothing','shirt','Shirt','une chemise','ewn shuh-MEEZ','Il met une chemise blanche.','','une chemise.'),
 C('b6','vocab','Clothing','pants','Trousers / pants','un pantalon','uhn pahn-tah-LOHN','Je porte un pantalon noir.','','Un pantalon: singular in French.'),
 C('b7','vocab','Clothing','skirt','Skirt','une jupe','ewn zhoop','Elle porte une jupe.','','une jupe.'),
 C('b8','vocab','Clothing','socks','Socks','des chaussettes','day shoh-SET','Je mets des chaussettes.','','des = plural article.'),
 C('b9','vocab','Clothing','gloves','Mittens','des moufles','day MOOFL','Je mets des moufles pour le ski.','','des moufles = mittens; des gants = gloves.'),
 C('b10','sentence','Clothing','red-dress','Wearing a red dress','Elle porte une robe rouge.','el port ewn rob roozh','Elle porte une belle robe rouge.','','Colour adjectives normally go after the noun.'),
 C('b11','grammar','Clothing','mexican-film','Describe a good Mexican film','C’est un bon film mexicain.','seh uhn bohn feelm mek-see-KAHN','Nous regardons un bon film mexicain.','','Bon before noun; mexicain after noun.'),
 C('w1','sentence','Weather','rain','Rainy weather','Il pleut.','eel PLUH','Aujourd’hui, il pleut.','Picture loud plop-plop raindrops.','Il + weather verb.'),
 C('w2','sentence','Weather','snow','Snowing','Il neige.','eel NEZH','En hiver, il neige.','','Il + weather verb.'),
 C('w3','sentence','Weather','cold','Cold weather','Il fait froid.','eel feh FRWAH','Il fait froid au Canada en hiver.','Imagine a FRIDGE full of snow.','Il fait + adjective.'),
 C('w4','sentence','Weather','hot','Hot weather','Il fait chaud.','eel feh SHOH','En été, il fait chaud.','','Il fait + adjective.'),
 C('w5','sentence','Weather','sun','Sunny weather','Il y a du soleil.','eel yah dew soh-LAY','Aujourd’hui, il y a du soleil.','','Il y a + noun.'),
 C('w6','sentence','Weather','wind','Windy weather','Il y a du vent.','eel yah dew VAHN','Il y a du vent ce soir.','','Il y a + noun.'),
 C('w7','sentence','Weather','clouds','Cloudy weather','Il y a des nuages.','eel yah day new-AHZH','Il y a des nuages aujourd’hui.','','Il y a + des + plural.'),
 C('o1','sentence','Objects','write','What is a pen used for?','Ça sert à écrire.','sah sehr ah ay-KREER','Un stylo, ça sert à écrire.','','Ça sert à + infinitive = used for.'),
 C('o2','sentence','Objects','pen','Describe a metal pen','Il est en métal.','eel eh ahn may-TAL','Mon stylo est en métal.','','en + material.'),
 C('o3','sentence','Objects','notes','Using a pen to take notes','On l’utilise pour prendre des notes.','ohn lew-tee-LEEZ poor prahndr day not','On utilise un stylo pour prendre des notes.','','On l’utilise pour + infinitive.'),
 C('g1','grammar','Grammar','eat-before','About to eat','Je vais manger.','zhuh veh mahn-ZHAY','Je vais manger dans dix minutes.','','Futur proche = aller + infinitive. Timeline: next.'),
 C('g2','grammar','Grammar','eat-now','Eating right now','Je suis en train de manger.','zhuh swee ahn trahn duh mahn-ZHAY','Je suis en train de manger maintenant.','','Présent continu = être en train de + infinitive. Timeline: now.'),
 C('g3','grammar','Grammar','eat-after','Just finished eating','Je viens de manger.','zhuh vyehn duh mahn-ZHAY','Je viens de manger un sandwich.','','Passé récent = venir de + infinitive. Timeline: just before.'),
 C('g4','grammar','Grammar','work-future','Going to work','Je vais travailler.','zhuh veh trah-vah-YAY','Demain, je vais travailler.','','Je vais + infinitive.'),
 C('g5','grammar','Grammar','no-walk','Not going for a walk','Je ne me promène pas.','zhuh nuh muh proh-MEN pah','Aujourd’hui, je ne me promène pas.','','ne + me + verb + pas.'),
 C('g6','grammar','Grammar','bedtime-future','Planning to go to bed','Je vais me coucher.','zhuh veh muh koo-SHAY','Ce soir, je vais me coucher tôt.','','Reflexive pronoun before infinitive.'),
 C('g7','grammar','Grammar','project','Participating in a project','Il veut participer au projet.','eel vuh par-tee-see-PAY oh proh-ZHEH','Il veut participer au projet.','','participer à + le → au.'),
 C('t1','sentence','Time','clock-215','Clock showing quarter past two','Il est deux heures et quart.','eel eh duh zuhr ay KAR','Il est deux heures et quart.','','et quart = :15.'),
 C('t2','sentence','Time','clock-230','Clock showing half past two','Il est deux heures et demie.','eel eh duh zuhr ay duh-MEE','Il est deux heures et demie.','','et demie = :30.'),
 C('t3','sentence','Time','clock-245','Clock showing quarter to three','Il est trois heures moins le quart.','eel eh trwa zuhr mwahn luh KAR','Il est trois heures moins le quart.','','moins le quart = quarter to.'),
 C('s1','speaking','Speaking','morning','Describe your morning routine','Le matin, je me réveille, puis je prends mon petit-déjeuner.','luh mah-TAHN, zhuh muh ray-VEHY, pwee zhuh prahn mohn puh-TEE day-zhuh-NAY','Je me réveille à sept heures et demie.','','Say one or two natural sentences.'),
 C('s2','speaking','Speaking','sport','Explain what you wear for sport','Je porte un short et des baskets.','zhuh port uhn short ay day bas-KET','Je porte un short pour faire du sport.','','porter + clothing.'),
 C('s3','speaking','Speaking','cinema','Tell a friend your evening plan','Je vais aller au cinéma ce soir.','zhuh veh ah-LAY oh see-nay-MAH suh swahr','Ce soir, je vais regarder un film.','','Futur proche + infinitive.'),
];
const vocabularyContent={
  "a1": {
    "englishPrompt": "I wake up.",
    "frenchExample": "Je me réveille à sept heures.",
    "exampleEnglish": "I wake up at seven."
  },
  "a2": {
    "englishPrompt": "I get out of bed.",
    "frenchExample": "Je me lève le matin.",
    "exampleEnglish": "I get up in the morning."
  },
  "a3": {
    "englishPrompt": "I brush my teeth.",
    "frenchExample": "Je me brosse les dents le matin.",
    "exampleEnglish": "I brush my teeth in the morning."
  },
  "a4": {
    "englishPrompt": "I take a shower.",
    "frenchExample": "Je me douche le matin.",
    "exampleEnglish": "I take a shower in the morning."
  },
  "a5": {
    "englishPrompt": "I get dressed.",
    "frenchExample": "Je m’habille le matin.",
    "exampleEnglish": "I get dressed in the morning."
  },
  "a6": {
    "englishPrompt": "I do my hair.",
    "frenchExample": "Je me coiffe le matin.",
    "exampleEnglish": "I do my hair in the morning."
  },
  "a7": {
    "englishPrompt": "I go for a walk.",
    "frenchExample": "Je me promène dans le parc.",
    "exampleEnglish": "I go for a walk in the park."
  },
  "a8": {
    "englishPrompt": "I go to bed.",
    "frenchExample": "Je me couche à dix heures.",
    "exampleEnglish": "I go to bed at ten."
  },
  "a9": {
    "englishPrompt": "I fall asleep.",
    "frenchExample": "Je m’endors à dix heures.",
    "exampleEnglish": "I fall asleep at ten."
  },
  "a10": {
    "englishPrompt": "I have breakfast.",
    "frenchExample": "Je prends mon petit-déjeuner à huit heures.",
    "exampleEnglish": "I have breakfast at eight."
  },
  "a11": {
    "englishPrompt": "I make my bed.",
    "frenchExample": "Je fais mon lit le matin.",
    "exampleEnglish": "I make my bed in the morning."
  },
  "a12": {
    "englishPrompt": "I wash the dishes.",
    "frenchExample": "Je fais la vaisselle le soir.",
    "exampleEnglish": "I wash the dishes in the evening."
  },
  "a13": {
    "englishPrompt": "I take care of my plants.",
    "frenchExample": "Je m’occupe de mes plantes.",
    "exampleEnglish": "I take care of my plants."
  },
  "a14": {
    "englishPrompt": "I start working.",
    "frenchExample": "Je commence à travailler à neuf heures.",
    "exampleEnglish": "I start working at nine."
  },
  "a15": {
    "englishPrompt": "I take a coffee break.",
    "frenchExample": "Je fais une pause café à dix heures.",
    "exampleEnglish": "I take a coffee break at ten."
  },
  "a16": {
    "englishPrompt": "I ride a bike.",
    "frenchExample": "Je fais du vélo le matin.",
    "exampleEnglish": "I ride a bike in the morning."
  },
  "b1": {
    "englishPrompt": "a winter hat / beanie",
    "frenchExample": "Je porte un bonnet.",
    "exampleEnglish": "I wear a winter hat."
  },
  "b2": {
    "englishPrompt": "a scarf",
    "frenchExample": "Je porte une écharpe.",
    "exampleEnglish": "I wear a scarf."
  },
  "b3": {
    "englishPrompt": "a dress",
    "frenchExample": "Elle porte une robe rouge.",
    "exampleEnglish": "She wears a red dress."
  },
  "b4": {
    "englishPrompt": "sneakers / trainers",
    "frenchExample": "Je porte des baskets.",
    "exampleEnglish": "I wear sneakers."
  },
  "b5": {
    "englishPrompt": "a shirt",
    "frenchExample": "Il porte une chemise.",
    "exampleEnglish": "He wears a shirt."
  },
  "b6": {
    "englishPrompt": "trousers / pants",
    "frenchExample": "Je porte un pantalon noir.",
    "exampleEnglish": "I wear black trousers."
  },
  "b7": {
    "englishPrompt": "a skirt",
    "frenchExample": "Elle porte une jupe.",
    "exampleEnglish": "She wears a skirt."
  },
  "b8": {
    "englishPrompt": "socks",
    "frenchExample": "Je porte des chaussettes.",
    "exampleEnglish": "I wear socks."
  },
  "b9": {
    "englishPrompt": "mittens",
    "frenchExample": "Je porte des moufles.",
    "exampleEnglish": "I wear mittens."
  },
  "b10": {
    "englishPrompt": "She wears a red dress.",
    "frenchExample": "Elle porte une robe rouge.",
    "exampleEnglish": "She wears a red dress."
  },
  "b11": {
    "englishPrompt": "It is a good Mexican film.",
    "frenchExample": "Je regarde un bon film mexicain.",
    "exampleEnglish": "I watch a good Mexican film."
  },
  "w1": {
    "englishPrompt": "It is raining.",
    "frenchExample": "Aujourd’hui, il pleut.",
    "exampleEnglish": "Today, it is raining."
  },
  "w2": {
    "englishPrompt": "It is snowing.",
    "frenchExample": "Aujourd’hui, il neige.",
    "exampleEnglish": "Today, it is snowing."
  },
  "w3": {
    "englishPrompt": "It is cold.",
    "frenchExample": "Il fait froid en hiver.",
    "exampleEnglish": "It is cold in winter."
  },
  "w4": {
    "englishPrompt": "It is hot.",
    "frenchExample": "Il fait chaud en été.",
    "exampleEnglish": "It is hot in summer."
  },
  "w5": {
    "englishPrompt": "It is sunny.",
    "frenchExample": "Aujourd’hui, il y a du soleil.",
    "exampleEnglish": "Today, it is sunny."
  },
  "w6": {
    "englishPrompt": "It is windy.",
    "frenchExample": "Il y a du vent ce soir.",
    "exampleEnglish": "It is windy this evening."
  },
  "w7": {
    "englishPrompt": "There are clouds.",
    "frenchExample": "Il y a des nuages aujourd’hui.",
    "exampleEnglish": "There are clouds today."
  },
  "o1": {
    "englishPrompt": "It is used for writing.",
    "frenchExample": "Un stylo, ça sert à écrire.",
    "exampleEnglish": "A pen is used for writing."
  },
  "o2": {
    "englishPrompt": "It is made of metal.",
    "frenchExample": "Mon stylo est en métal.",
    "exampleEnglish": "My pen is made of metal."
  },
  "o3": {
    "englishPrompt": "We use it to take notes.",
    "frenchExample": "On utilise un stylo pour prendre des notes.",
    "exampleEnglish": "We use a pen to take notes."
  },
  "g1": {
    "englishPrompt": "I am going to eat.",
    "frenchExample": "Je vais manger à midi.",
    "exampleEnglish": "I am going to eat at noon."
  },
  "g2": {
    "englishPrompt": "I am eating right now.",
    "frenchExample": "Je suis en train de manger.",
    "exampleEnglish": "I am eating right now."
  },
  "g3": {
    "englishPrompt": "I have just eaten.",
    "frenchExample": "Je viens de manger un sandwich.",
    "exampleEnglish": "I have just eaten a sandwich."
  },
  "g4": {
    "englishPrompt": "I am going to work.",
    "frenchExample": "Demain, je vais travailler.",
    "exampleEnglish": "Tomorrow, I am going to work."
  },
  "g5": {
    "englishPrompt": "I do not go for a walk.",
    "frenchExample": "Aujourd’hui, je ne me promène pas.",
    "exampleEnglish": "Today, I am not going for a walk."
  },
  "g6": {
    "englishPrompt": "I am going to go to bed.",
    "frenchExample": "Je vais me coucher à dix heures.",
    "exampleEnglish": "I am going to go to bed at ten."
  },
  "g7": {
    "englishPrompt": "He wants to participate in the project.",
    "frenchExample": "Il veut participer au projet.",
    "exampleEnglish": "He wants to participate in the project."
  },
  "t1": {
    "englishPrompt": "It is quarter past two.",
    "frenchExample": "Il est deux heures et quart.",
    "exampleEnglish": "It is quarter past two."
  },
  "t2": {
    "englishPrompt": "It is half past two.",
    "frenchExample": "Il est deux heures et demie.",
    "exampleEnglish": "It is half past two."
  },
  "t3": {
    "englishPrompt": "It is quarter to three.",
    "frenchExample": "Il est trois heures moins le quart.",
    "exampleEnglish": "It is quarter to three."
  },
  "s1": {
    "englishPrompt": "In the morning, I wake up, then I have breakfast.",
    "frenchExample": "Je me réveille à sept heures.",
    "exampleEnglish": "I wake up at seven."
  },
  "s2": {
    "englishPrompt": "I wear shorts and sneakers.",
    "frenchExample": "Je porte un short et des baskets.",
    "exampleEnglish": "I wear shorts and sneakers."
  },
  "s3": {
    "englishPrompt": "I am going to go to the cinema this evening.",
    "frenchExample": "Ce soir, je vais aller au cinéma.",
    "exampleEnglish": "This evening, I am going to go to the cinema."
  }
};
const originalStarterContent=Object.fromEntries(starter.map(c=>[c.id,{...c}]));
for(const c of starter)Object.assign(c,vocabularyContent[c.id]);

// SVG scenes are authored as individual physical situations, NOT language-based hints.
const person=(x=226,y=127,opts={})=>{let {shirt='#817cc7',pants='#586a97',arm='down',pose='stand',hair='#3d3556',skin='#ebbca3'}=opts;let head=`<ellipse cx="${x}" cy="${y}" rx="22" ry="25" fill="${skin}"/><path d="M${x-22} ${y-4}q-2-35 22-32 23-1 22 32-10-17-23-18-12 4-21 18" fill="${hair}"/><circle cx="${x-8}" cy="${y+2}" r="1.8" fill="#514655"/><circle cx="${x+8}" cy="${y+2}" r="1.8" fill="#514655"/>`;if(pose==='sit'){return `<g>${head}<path d="M${x-28} ${y+28}q28-13 56 0l14 65h-72z" fill="${shirt}"/><path d="M${x-3} ${y+91}h80" stroke="${pants}" stroke-width="23" stroke-linecap="round"/><path d="M${x+70} ${y+91}v45" stroke="${pants}" stroke-width="20" stroke-linecap="round"/></g>`}return `<g>${head}<path d="M${x-25} ${y+31}q25-10 50 0l12 82h-74z" fill="${shirt}"/><path d="M${x-17} ${y+111}l-9 57M${x+17} ${y+111}l12 57" stroke="${pants}" stroke-width="19" stroke-linecap="round"/><path d="M${x-28} ${y+47}l${arm==='up'?'-22 -40':'-20 64'}M${x+28} ${y+47}l${arm==='up'?'20 -34':'24 64'}" stroke="${skin}" stroke-width="14" stroke-linecap="round" fill="none"/></g>`;};
const sky=(color='#f4efff')=>`<rect width="520" height="340" rx="25" fill="${color}"/><ellipse cx="260" cy="292" rx="206" ry="21" fill="#292744" opacity=".055"/>`;
const sun=(cx,cy,r=35)=>`<g stroke="#f2bf54" stroke-width="6" stroke-linecap="round">${Array.from({length:10},(_,i)=>{let a=i*Math.PI/5;return `<line x1="${cx+Math.cos(a)*(r+9)}" y1="${cy+Math.sin(a)*(r+9)}" x2="${cx+Math.cos(a)*(r+23)}" y2="${cy+Math.sin(a)*(r+23)}"/>`}).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffd67d"/>`;
const cloud=(cx,cy,s=1)=>`<g transform="translate(${cx},${cy}) scale(${s})" fill="#fff"><ellipse cx="-36" cy="9" rx="37" ry="23"/><ellipse cx="2" cy="-5" rx="38" ry="36"/><ellipse cx="39" cy="13" rx="34" ry="23"/><rect x="-63" y="6" width="117" height="28" rx="14"/></g>`;
const bed=()=>`<rect x="88" y="196" width="332" height="101" rx="13" fill="#d8d2fa"/><rect x="94" y="184" width="322" height="57" rx="17" fill="#7772c9"/><rect x="96" y="178" width="114" height="40" rx="16" fill="#fffcf8"/><rect x="85" y="284" width="16" height="33" rx="4" fill="#a19ccc"/><rect x="406" y="284" width="16" height="33" rx="4" fill="#a19ccc"/>`;
const alarm=()=>`<circle cx="392" cy="120" r="28" fill="#ffcb80" stroke="#d99269" stroke-width="4"/><path d="M392 104v17l12 7" stroke="#8e6a5e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="m369 92-11-11m58 11 11-11" stroke="#d99269" stroke-width="5" stroke-linecap="round"/>`;
const plant=()=>`<path d="M62 248h57l-8 48H70z" fill="#dd9e84"/><path d="M92 244v-120" stroke="#629c81" stroke-width="7"/><ellipse cx="72" cy="160" rx="14" ry="34" transform="rotate(-40 72 160)" fill="#83b7a2"/><ellipse cx="116" cy="152" rx="14" ry="33" transform="rotate(40 116 152)" fill="#69a58a"/><ellipse cx="69" cy="211" rx="14" ry="30" transform="rotate(-53 69 211)" fill="#92c3a3"/><ellipse cx="119" cy="200" rx="14" ry="30" transform="rotate(50 119 200)" fill="#83b7a2"/>`;
const clock=(h,m)=>{let a=(h+m/60)*Math.PI/6,b=m*Math.PI/30;return `<circle cx="260" cy="168" r="112" fill="#fff" stroke="#c8c5db" stroke-width="9"/><circle cx="260" cy="168" r="100" fill="#f9f8fb"/>${Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return `<circle cx="${260+Math.sin(t)*88}" cy="${168-Math.cos(t)*88}" r="3.5" fill="#a5a3c4"/>`}).join('')}<line x1="260" y1="168" x2="${260+Math.sin(a)*68}" y2="${168-Math.cos(a)*68}" stroke="#65629f" stroke-width="9" stroke-linecap="round"/><line x1="260" y1="168" x2="${260+Math.sin(b)*86}" y2="${168-Math.cos(b)*86}" stroke="#e6a86d" stroke-width="6" stroke-linecap="round"/><circle cx="260" cy="168" r="9" fill="#65629f"/>`};
const clothes=(item)=>{const map={hat:`<path d="M164 212q0-110 96-110t96 110z" fill="#9d88cc"/><path d="M136 209h248q0 46-52 46H188q-52 0-52-46" fill="#7770bc"/><circle cx="260" cy="91" r="20" fill="#f6c2b3"/>`,scarf:`<path d="M194 88q-55 44-23 119 12 27 46 11l100-13q51-12 36-64-13-41-55-45l-60 8" stroke="#a28acb" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M215 207l-22 103 52 8 28-101" fill="#8677c5"/><path d="M192 304l55 10" stroke="#7164b2" stroke-width="5"/>`,dressobj:`<path d="M240 81h40l12 52-17 28 67 121q-82 26-166 0l69-121-18-28z" fill="#db7594"/><path d="M239 86l-25 24-41 36 24 31 42-23M281 86l25 24 43 36-24 31-45-23" fill="#eaa4ba"/><path d="M239 163h42" stroke="#f5cbd7" stroke-width="8"/>`,shoes:`<g transform="translate(36 0)"><path d="M102 195l-12 64q46 35 140 6l12-23-51-10-40-54" fill="#7c86c4"/><path d="M90 260q72 23 152-17" stroke="#fff" stroke-width="10" fill="none"/><path d="M261 177l-8 68q46 38 141 6l12-21-55-12-39-56" fill="#c68fa9"/><path d="M253 243q70 28 153-13" stroke="#fff" stroke-width="10" fill="none"/></g>`,shirt:`<path d="M218 79h84l54 44-33 51-24-20v136h-78V154l-23 20-33-51z" fill="#7b9ec8"/><path d="M218 82l42 45 42-45" fill="none" stroke="#e6edf3" stroke-width="8"/>`,pants:`<path d="M183 67h154l-10 231-61-3-13-147-10 147-61 3z" fill="#6674a4"/><path d="M183 105h154" stroke="#9fb1c8" stroke-width="5"/>`,skirt:`<path d="M220 115h80l59 159q-99 34-198 0z" fill="#e9b66a"/><path d="M220 120h80" stroke="#e2a04f" stroke-width="12"/>`,socks:`<path d="M145 68v134q0 23-43 39-25 10-17 33 7 20 34 19l69-8q28-5 28-32V68z" fill="#af9bd4"/><path d="M310 69v135q0 21 43 38 26 10 16 32-7 18-34 18l-72-9q-27-5-27-30V69z" fill="#8ec3b6"/><path d="M145 118h71M236 118h74" stroke="#fff" stroke-width="8"/>`,gloves:`<path d="M192 272l-43-7-36-95q-7-27 9-33 12-5 23 13l-25-75q-7-22 7-26 15-4 22 16l32 78 2-80q0-26 18-24 16 2 16 23l-2 103 15-47q8-23 22-16 12 6 6 24l-25 115q-9 42-41 31z" fill="#c69c86" transform="translate(15 0)"/><path d="M147 270l53-9 11 41-58 8z" fill="#8976b9"/>`};return map[item]||map.hat};
function timeline(stage){const i={before:0,now:1,after:2,future:2,past:0}[stage]??1;return `<g transform="translate(168 296)"><path d="M0 0h184" stroke="#cecadd" stroke-width="6" stroke-linecap="round"/>${[0,92,184].map((x,j)=>`<circle cx="${x}" cy="0" r="${i===j?13:8}" fill="${i===j?'#6864b4':'#cfcddb'}" stroke="#fff" stroke-width="3"/>`).join('')}<path d="m189-7 11 7-11 7" fill="none" stroke="#cecadd" stroke-width="4" stroke-linejoin="round"/></g>`;}
function sceneSVG(scene){let s=sky(),m='',palette={floor:'#e1dced'};const floor=`<path d="M65 300h391" stroke="#e4deed" stroke-width="8" stroke-linecap="round"/>`;
 switch(scene){
 case 'wake':s=sky('#f5f1ff');m=bed()+`<ellipse cx="230" cy="192" rx="27" ry="29" fill="#e5b597"/><path d="M203 190q0-27 28-27 20 0 24 20" fill="#41364e"/><path d="m218 191 6 2m14-2 7 2" stroke="#68515b" stroke-width="3"/>`+alarm()+`<path d="m306 99 12-23m17 21 18-8" stroke="#e8a874" stroke-width="5"/>`;break;
 case 'rise':m=bed()+person(285,113,{pose:'sit'})+`<path d="m350 111 13-24" stroke="#e8ad83" stroke-width="6"/>`;break;
 case 'brush':
    s=sky('#f2f9fb');
    m=`
      <rect x="59" y="43" width="401" height="259" rx="35" fill="#e8f3f7"/>
      <path d="M166 297q12-74 79-86 80-8 109 86Z" fill="#a0c5b6"/>
      <path d="M185 143q-9-80 76-87 79-4 77 90v19h-151z" fill="#453a5e"/>
      <ellipse cx="263" cy="150" rx="66" ry="80" fill="#eebfa7"/>
      <path d="M193 126Q197 47 274 65q54 7 57 64-27-12-46-32-30 29-92 29Z" fill="#453a5e"/>
      <circle cx="240" cy="155" r="4" fill="#544353"/><circle cx="285" cy="155" r="4" fill="#544353"/>
      <path d="M244 189q19 13 39 0" stroke="#b27378" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="234" y="183" width="56" height="16" rx="6" fill="#fff"/>
      ${Array.from({length:4},(_,i)=>`<path d="M${247+i*10} 185v12" stroke="#ead9d8" stroke-width="2"/>`).join('')}
      <!-- A toothbrush brushing the visible teeth -->
      <path d="M344 252q-36-18-55-42l-23-20" stroke="#edb99e" stroke-width="19" fill="none" stroke-linecap="round"/>
      <g transform="rotate(-18 262 190)">
        <rect x="251" y="184" width="113" height="11" rx="5" fill="#69aac2"/>
        <rect x="244" y="177" width="30" height="19" rx="4" fill="#d7eaf7" stroke="#69aac2" stroke-width="2"/>
        ${Array.from({length:7},(_,i)=>`<path d="M${247+i*3.4} 177v-10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}
      </g>
      <circle cx="288" cy="185" r="7" fill="#fff" opacity=".9"/><circle cx="297" cy="174" r="5" fill="#fff" opacity=".82"/>
    `;
    break;
 case 'shower':m=`<path d="M135 301V90q0-32 34-32h158" stroke="#a4a7b8" stroke-width="13" fill="none"/><path d="M327 58v22" stroke="#a4a7b8" stroke-width="9"/><rect x="280" y="80" width="95" height="12" rx="6" fill="#a4a7b8"/>`+person(253,140,{shirt:'#c2d6e3',pants:'#8ac6ca'})+Array.from({length:16},(_,i)=>`<path d="M${291+(i%8)*10} ${96+Math.floor(i/8)*40}l-5 18" stroke="#83b6d7" stroke-width="3"/>`).join('');break;
 case 'dress':m=`<rect x="75" y="80" width="120" height="195" rx="11" fill="#efe4d5"/><path d="M115 107h46m-23 0v27" stroke="#a68e89" stroke-width="6"/>`+person(306,96,{shirt:'#dea6a9'})+`<path d="M260 189q46-34 92 2l22 90h-135z" fill="#d7abca" opacity=".85"/>`;break;
 case 'hair':
    s=sky('#f8f3fc');
    m=`
      <!-- Clear close-up: person brushing their own hair; no empty mirror -->
      <rect x="62" y="36" width="400" height="264" rx="38" fill="#eee8fa"/>
      <ellipse cx="260" cy="313" rx="172" ry="17" fill="#dcd4ec"/>
      <path d="M178 294 Q177 228 223 204 Q260 190 312 209 Q349 233 352 294Z" fill="#bba6d9"/>
      <path d="M190 223 Q165 173 183 99 Q194 53 250 49 Q326 46 345 109 Q353 163 351 234 Q328 241 312 225 L310 180 L209 180 L212 226Z" fill="#453a5e"/>
      <ellipse cx="264" cy="143" rx="65" ry="78" fill="#edb99e"/>
      <path d="M198 137 Q182 60 260 58 Q329 56 332 135 Q309 126 294 96 Q261 130 201 119Z" fill="#453a5e"/>
      <path d="M207 125 Q190 179 204 231" fill="none" stroke="#453a5e" stroke-width="30" stroke-linecap="round"/>
      <path d="M327 124 Q343 172 333 239" fill="none" stroke="#453a5e" stroke-width="29" stroke-linecap="round"/>
      <path d="M224 155 Q236 147 247 155M280 155 Q291 147 302 155" stroke="#5d4351" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M263 164l-4 20 9 1" stroke="#d49a86" stroke-width="3" stroke-linejoin="round" fill="none"/>
      <path d="M244 200q20 13 39 0" stroke="#ad6e79" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Right arm visibly holding a hair comb against the side of the head -->
      <path d="M343 234 Q373 208 390 170 Q397 147 387 122" fill="none" stroke="#edb99e" stroke-width="21" stroke-linecap="round"/>
      <path d="M383 138l-15-26" stroke="#edb99e" stroke-width="17" stroke-linecap="round"/>
      <g transform="rotate(-26 355 113)">
        <rect x="308" y="94" width="104" height="17" rx="7" fill="#8570b7" stroke="#63519d" stroke-width="2"/>
        ${Array.from({length:13},(_,i)=>`<path d="M${315+i*6.5} 111v23" stroke="#7462a9" stroke-width="4" stroke-linecap="round"/>`).join('')}
      </g>
      <path d="M314 144q18 18 22 43M318 152q19 19 16 48" stroke="#77678e" stroke-width="3" fill="none" opacity=".75"/>
      <path d="M377 68l11-19M405 82l19-8" stroke="#b8a3db" stroke-width="5" stroke-linecap="round"/>
    `;
    break;
 case 'walk':m=`<path d="M40 300q110-60 225-11 120-49 215 11" stroke="#cdd9b9" stroke-width="22" fill="none"/>`+`<path d="M105 241V103" stroke="#a9aa89" stroke-width="15"/><circle cx="107" cy="103" r="55" fill="#a5c8a3"/><path d="M419 241V124" stroke="#a9aa89" stroke-width="15"/><circle cx="418" cy="114" r="46" fill="#c3d6b5"/>`+person(269,82,{shirt:'#e0a4aa',arm:'up'});break;
 case 'bedtime':m=`<rect x="95" y="86" width="87" height="114" rx="10" fill="#ddd9ee"/>`+bed()+`<path d="M179 176h179q24 0 24 20v47H172z" fill="#aa9bd4"/><ellipse cx="159" cy="191" rx="23" ry="23" fill="#f2c5a5"/><path d="M137 187q8-32 40-9" stroke="#46374c" stroke-width="14" fill="none"/>`+`<path d="M404 74q-36 12-27 55 27 14 48-9-21 1-21-46" fill="#f6db9c"/>`;break;
 case 'sleep':m=bed()+`<ellipse cx="175" cy="195" rx="27" ry="23" fill="#f0bea2"/><path d="M149 185q26-36 54 1" fill="#45384d"/><path d="m162 196 8 2m10-2 7 2" stroke="#665465" stroke-width="3"/>`+`<path d="M237 181q90-55 136 34l4 27H205z" fill="#958ccc"/>`+`<path d="m363 91 27-25m-15 42 25-13" stroke="#edb57b" stroke-width="6"/>`;break;
 case 'breakfast':m=`<ellipse cx="260" cy="270" rx="182" ry="42" fill="#d9b9a2"/><ellipse cx="260" cy="252" rx="182" ry="34" fill="#f4dcc1"/><ellipse cx="249" cy="232" rx="73" ry="28" fill="#fff" stroke="#d7c7c8" stroke-width="7"/><path d="M221 224q28-37 58 0z" fill="#e5b86f"/><rect x="333" y="180" width="59" height="64" rx="6" fill="#fff" stroke="#c4c8d7" stroke-width="6"/><path d="M394 193q24-4 23 17 0 22-25 20" stroke="#c4c8d7" fill="none" stroke-width="6"/><path d="M346 164q-8-13 2-27m16 27q-8-13 2-27" stroke="#b9b1a8" stroke-width="4"/>`;break;
 case 'makebed':m=bed()+`<path d="M170 194q112-30 188 3v52H170z" fill="#c7bfdc"/>`+person(422,105,{shirt:'#8fbfb3'})+`<path d="M390 180l-70 15" stroke="#edc3aa" stroke-width="13" stroke-linecap="round"/>`;break;
 case 'dishes':m=`<rect x="74" y="223" width="376" height="73" rx="13" fill="#d0cbd9"/><ellipse cx="160" cy="223" rx="86" ry="20" fill="#edf8fa"/><path d="M120 190q36 40 81 0" stroke="#7c9fbc" stroke-width="10" fill="none"/>`+person(332,79,{shirt:'#b3a5cb'})+`<path d="M300 174L225 210" stroke="#edc3aa" stroke-width="15" stroke-linecap="round"/>`+Array.from({length:5},(_,i)=>`<circle cx="${176+i*13}" cy="${170-i*10}" r="${i%2?6:9}" fill="#d6f3f4"/>`).join('');break;
 case 'plants':m=plant()+person(312,85,{shirt:'#d9a8ab'})+`<path d="M280 191L121 208" stroke="#edc3aa" stroke-width="13" stroke-linecap="round"/><path d="M118 201l-21-19m7 31-20-7" stroke="#82b7cb" stroke-width="5"/>`;break;
 case 'work':m=`<rect x="132" y="186" width="270" height="107" rx="10" fill="#e5d6ca"/><rect x="215" y="105" width="142" height="108" rx="9" fill="#8991c3"/><rect x="229" y="119" width="114" height="77" rx="4" fill="#f9faff"/><path d="M238 142h96m-96 18h68" stroke="#c0bfdf" stroke-width="8"/>`+`<circle cx="134" cy="127" r="27" fill="#ecc1a8"/><path d="M111 119q-3-31 27-27 18 0 20 23" fill="#493d55"/><path d="M134 154v32" stroke="#9db5bd" stroke-width="32"/>`;break;
 case 'coffee':m=`<rect x="139" y="143" width="184" height="127" rx="21" fill="#fff" stroke="#b7b6ca" stroke-width="8"/><path d="M322 175q72-12 72 32-4 50-72 30" fill="none" stroke="#b7b6ca" stroke-width="14"/><ellipse cx="230" cy="152" rx="85" ry="19" fill="#9d735b"/><path d="M187 128q-15-24 1-52m41 52q-15-24 1-52m41 52q-15-24 1-52" stroke="#b5a6a3" stroke-width="6" fill="none" stroke-linecap="round"/>`;break;
 case 'bike':m=`<circle cx="150" cy="249" r="58" fill="none" stroke="#718ab7" stroke-width="10"/><circle cx="376" cy="249" r="58" fill="none" stroke="#718ab7" stroke-width="10"/><path d="m150 249 71-85 70 85h-141l70-85h102l54 85" fill="none" stroke="#b383bc" stroke-width="9" stroke-linejoin="round"/><path d="M218 166l-6-23h-27" stroke="#6b769c" stroke-width="9"/>`+`<circle cx="244" cy="83" r="23" fill="#ebb9a3"/><path d="M241 108l28 55 50 16" stroke="#e3a9a8" stroke-width="20" fill="none"/><path d="M265 165l-24 49-56 10" stroke="#6b76aa" stroke-width="18" fill="none"/>`;break;
 case 'hat':case 'scarf':case 'dressobj':case 'shoes':case 'shirt':case 'pants':case 'skirt':case 'socks':m=clothes(scene);break;
 case 'gloves':
    s=sky('#f6f2fb');
    m=`
      <!-- Pair of mittens with rounded, joined-finger tips, not gloves -->
      <g transform="translate(45 6) rotate(-13 167 176)">
        <path d="M131 275L105 206Q82 170 98 125Q113 86 148 91Q185 89 198 126Q212 166 187 217L173 278Z" fill="#9b83cb" stroke="#7c66ae" stroke-width="6"/>
        <path d="M116 184Q89 155 73 164Q57 177 81 211L116 229" fill="#9b83cb" stroke="#7c66ae" stroke-width="6"/>
        <rect x="126" y="264" width="56" height="31" rx="7" fill="#6f61af"/>
        <path d="M140 265v26M153 267v26" stroke="#b5a6df" stroke-width="5"/>
      </g>
      <g transform="translate(45 3) rotate(15 331 174)">
        <path d="M306 276L280 205Q257 169 273 124Q287 88 324 91Q361 91 376 128Q389 169 365 218L349 277Z" fill="#83bdb3" stroke="#639d94" stroke-width="6"/>
        <path d="M362 183Q394 151 407 171Q417 191 387 218L362 225" fill="#83bdb3" stroke="#639d94" stroke-width="6"/>
        <rect x="301" y="263" width="56" height="31" rx="7" fill="#55998f"/>
        <path d="M314 265v26M327 267v26" stroke="#b6ded4" stroke-width="5"/>
      </g>
    `;
    break;
 case 'red-dress':m=person(260,93,{shirt:'#df8095',pants:'#d6809f'})+`<path d="M230 214h60l63 73H171z" fill="#d76e87"/>`;break;
 case 'rain':m=cloud(250,94,1.2)+Array.from({length:21},(_,i)=>`<path d="M${100+(i%7)*53+((Math.floor(i/7)%2)*13)} ${167+Math.floor(i/7)*45}l-11 24" stroke="#81aed8" stroke-width="7" stroke-linecap="round"/>`).join('');break;
 case 'snow':m=cloud(244,90,1.25)+Array.from({length:20},(_,i)=>{let x=96+(i%7)*54,y=163+Math.floor(i/7)*43;return `<g stroke="#98badd" stroke-width="4"><path d="M${x-9} ${y}h18m-9-9v18m-7-7 14 14m-14 0 14-14"/></g>`}).join('');break;
 case 'sun':m=sun(260,158,75);break;
 case 'wind':m=`${cloud(173,92,0.8)}<path d="M80 170h265q59 0 48-41-6-20-28-12m-285 99h321q42 0 32 29-7 19-22 18M140 262h176" stroke="#8bb8c7" stroke-width="13" fill="none" stroke-linecap="round"/>`+Array.from({length:5},(_,i)=>`<path d="M${140+i*62} 287q10-16 28-10" fill="none" stroke="#b9aa80" stroke-width="5"/>`).join('');break;
 case 'clouds':m=cloud(178,141,1)+cloud(339,110,.73)+cloud(364,216,.76);break;
 case 'cold':m=`${cloud(392,60,.62)}${person(247,80,{shirt:'#8db0ce'})}<path d="M217 152q28 33 58 0" stroke="#f2e8ee" stroke-width="15" fill="none"/><path d="m177 133-12 19m1-32-13 18m222 3-12 19" stroke="#8ab7da" stroke-width="7" stroke-linecap="round"/><path d="M225 112q21 17 41 0" stroke="#f5f5fb" stroke-width="11" fill="none"/>`;break;
 case 'hot':m=sun(411,86,36)+person(225,92,{shirt:'#efa38c'})+`<path d="M277 119q57-17 53 31-17 33-45 19" stroke="#e7bd9d" stroke-width="14" fill="none"/><path d="M330 149l29-35" stroke="#b59fc6" stroke-width="7"/><path d="m196 126 8 22" stroke="#80b7ca" stroke-width="7" stroke-linecap="round"/>`;break;
 case 'write':m=`<rect x="84" y="89" width="355" height="213" rx="11" fill="#fff" stroke="#dbd7de" stroke-width="6" transform="rotate(-4 260 195)"/><path d="M130 135h177M130 164h194M130 193h139M130 220h163" stroke="#ccd1e5" stroke-width="6" stroke-linecap="round"/><path d="M331 101 217 239" stroke="#6b7fb1" stroke-width="17" stroke-linecap="round"/><path d="M217 239l-13 16 5-28" fill="#47476c"/><path d="M327 106l13-15" stroke="#ced5e4" stroke-width="20" stroke-linecap="round"/>`;break;
 case 'pen':
    s=sky('#f8f8fb');
    m=`
      <!-- Shiny metallic pen, prominent reflective steel material -->
      <g transform="rotate(-31 270 169)">
        <rect x="102" y="145" width="297" height="53" rx="17" fill="#93a6b9" stroke="#667f9a" stroke-width="7"/>
        <path d="M110 157h277" stroke="#f5faff" stroke-width="10" stroke-linecap="round" opacity=".93"/>
        <path d="M110 185h276" stroke="#516985" stroke-width="7" opacity=".55"/>
        <rect x="316" y="147" width="19" height="50" fill="#d9e3e9" stroke="#849aa8" stroke-width="3"/>
        <path d="M399 152l52 19-52 21Z" fill="#d1dce6" stroke="#72889e" stroke-width="5"/>
        <path d="M451 166l13 5-13 5Z" fill="#51546b"/>
        <path d="M175 143v-20q0-13 17-13h126" stroke="#f4f4f8" stroke-width="8" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M391 52l8-20m13 31 20-13" stroke="#b9b4dc" stroke-width="5" stroke-linecap="round"/>
    `;
    break;
 case 'notes':
    s=sky('#faf7f2');
    m=`
      <!-- Clearly a notes list rather than a lone pen -->
      <g transform="rotate(-5 260 167)">
        <rect x="114" y="46" width="303" height="255" rx="19" fill="#fffefc" stroke="#d3ccde" stroke-width="7"/>
        <rect x="114" y="47" width="36" height="253" rx="9" fill="#e8e3f4"/>
        ${[98,145,192,239].map((y,i)=>`<g><circle cx="179" cy="${y}" r="7" fill="#8b83b9"/><path d="M204 ${y}h${i===2?99:145}" stroke="#c8c4d7" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
        <path d="M204 114h95m-95 47h109m-109 47h128m-128 46h104" stroke="#e5e1eb" stroke-width="6" stroke-linecap="round"/>
      </g>
      <path d="M394 92l-92 143" stroke="#5e83ad" stroke-width="19" stroke-linecap="round"/>
      <path d="M297 238l-8 25 23-17" fill="#3c4457"/>
      <path d="M393 86l9-14" stroke="#dae3ed" stroke-width="20" stroke-linecap="round"/>
    `;
    break;
 case 'eat-before':case 'eat-now':case 'eat-after':m=`<rect x="93" y="220" width="342" height="59" rx="12" fill="#dcc2b8"/>`+person(250,82,{shirt:'#8daaba'})+`<ellipse cx="270" cy="217" rx="80" ry="22" fill="#fff" stroke="#d0bdc0" stroke-width="5"/>`+((scene==='eat-before')?`<path d="M240 207h60" stroke="#d2a86b" stroke-width="13"/>`:scene==='eat-now'?`<path d="M246 205h32" stroke="#d2a86b" stroke-width="9"/><path d="M276 171l-23 19" stroke="#e9bea9" stroke-width="12"/>`:`<circle cx="260" cy="216" r="8" fill="#d3b3a2"/><path d="M234 212h54" stroke="#d9d0c9" stroke-width="3"/>`)+timeline(scene==='eat-before'?'future':scene==='eat-now'?'now':'past');break;
 case 'work-future':m=`<rect x="70" y="109" width="126" height="152" rx="10" fill="#e2e2f1"/><rect x="90" y="132" width="88" height="46" rx="4" fill="#b9cddd"/><path d="M110 199h46" stroke="#a3a0c2" stroke-width="8"/>`+person(324,84,{shirt:'#9eb7c0'})+timeline('future');break;
 case 'no-walk':m=`<path d="M70 285q150-49 370 0" stroke="#d4dcbf" stroke-width="28" fill="none"/>`+person(244,81,{shirt:'#b0a9d0'})+`<circle cx="376" cy="119" r="44" fill="#fff" stroke="#db829a" stroke-width="9"/><path d="m347 89 59 59" stroke="#db829a" stroke-width="10"/>`;break;
 case 'bedtime-future':m=bed()+`<path d="M344 97l44-34 18 20" stroke="#b7a5d4" stroke-width="9" fill="none"/>`+person(285,80,{shirt:'#a1b6cb'})+timeline('future');break;
 case 'project':m=`<rect x="114" y="82" width="298" height="169" rx="12" fill="#fff" stroke="#c9cbde" stroke-width="6"/><path d="M149 117h131M149 146h205M149 174h178" stroke="#cbc8e4" stroke-width="9" stroke-linecap="round"/><circle cx="208" cy="268" r="20" fill="#e5b59e"/><circle cx="284" cy="268" r="20" fill="#e5b59e"/><circle cx="358" cy="268" r="20" fill="#e5b59e"/><path d="M180 300q28-26 56 0m20 0q28-26 56 0m19 0q28-26 56 0" stroke="#9291bc" stroke-width="18"/>`;break;
 case 'clock-215':m=clock(2,15);break;
 case 'clock-230':m=clock(2,30);break;
 case 'clock-245':m=clock(2,45);break;
 case 'morning':m=bed()+alarm()+sun(107,87,27)+`<ellipse cx="239" cy="188" rx="23" ry="24" fill="#e5b597"/><path d="M215 188q0-25 23-25 20 0 25 21" fill="#45374d"/>`;break;
 case 'sport':m=person(249,77,{shirt:'#b3a0d6',pants:'#7f88b7',arm:'up'})+`<path d="M230 194l-20 33M269 194l29 31" stroke="#59699d" stroke-width="18" stroke-linecap="round"/><path d="M90 269h50M386 269h47" stroke="#a9bdb7" stroke-width="9"/>`;break;
 case 'mexican-film':
    s=sky('#f8f5ff');
    m=`
      <rect x="121" y="48" width="289" height="213" rx="18" fill="#57577c"/>
      <rect x="134" y="61" width="263" height="186" rx="9" fill="#e9e7f4"/>
      <path d="M184 115v80h40v-80Z" fill="#27916a"/>
      <path d="M224 115v80h40v-80Z" fill="#fff"/>
      <path d="M264 115v80h40v-80Z" fill="#d45e61"/>
      <circle cx="243" cy="155" r="9" fill="#8d8b7d"/>
      <g transform="translate(320 165)">
        <circle cx="0" cy="0" r="49" fill="#fff1ce"/>
        <path d="M-20 18v-29h13l12-23q7-13 15-5 3 4-3 23h17q19 0 12 19l-7 26q-3 10-14 10H-7v-11Z" fill="#8fbb9f" stroke="#588d76" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <path d="M145 279h241" stroke="#c4b8d6" stroke-width="14" stroke-linecap="round"/>
    `;
    break;
 case 'cinema':m=`<rect x="94" y="82" width="326" height="165" rx="13" fill="#626492"/><rect x="110" y="99" width="294" height="133" rx="7" fill="#d9d6ef"/><circle cx="256" cy="166" r="44" fill="#9290c7"/><path d="M246 145v42l37-21z" fill="#fff"/>`+`<path d="M128 289h258" stroke="#c0a8b3" stroke-width="27" stroke-linecap="round"/>`;break;
 default:m=sun(240,152,50);break;
 }
 m=window.ParlezIllustrations?.scene(scene)||m;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340" role="img" aria-label="Illustration of a visual learning concept" focusable="false">${s}${m}</svg>`;
}
function visual(c){
  if(c.customImage?.startsWith('data:image/'))return `<img src="${esc(c.customImage)}" alt="Custom flashcard visual" />`;
  return DailyReview.photo(c) || sceneSVG(c.scene||'sun');
}

const PROFILE_COLORS=['#706bbc','#4d977f','#b67b55','#a66a95','#607fa9','#8d7e5a'];
function makeProfile(name='My profile'){
  return {id:'profile-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),name,color:PROFILE_COLORS[0],createdAt:Date.now(),history:[],grammarHistory:[],genderHistory:[],speakingHistory:[],extraNewToday:{},progress:{},grammarProgress:{},prefs:{frontMode:'visual',dailyNew:10,targetRetention:0.90}};
}
function initial(){
  const profile=makeProfile();
  return {version:3,cards:starter.map(c=>({...c,tags:[...c.tags]})),deletedCardIds:[],profiles:[profile],activeProfileId:profile.id,createdAt:Date.now()};
}
function migrateProfileToFsrs(p){
  if(!p||typeof p.progress!=='object')return p;
  const firstSeenByCard={};
  if(Array.isArray(p.history)){
    for(const h of p.history){
      if(h&&h.id&&h.time&&(!firstSeenByCard[h.id]||h.time<firstSeenByCard[h.id]))firstSeenByCard[h.id]=h.time;
    }
  }
  for(const [cid,cp] of Object.entries(p.progress)){
    if(!cp||typeof cp!=='object')continue;
    if(cp.reviews>0){
      if(cp.difficulty===undefined){
        const e=cp.ease||2.5;
        cp.difficulty=Math.max(1.0,Math.min(10.0,+(5.0-(e-2.5)*4.0).toFixed(2)));
      }
      if(cp.stability===undefined){
        cp.stability=Math.max(0.4,+(cp.interval||1.0).toFixed(2));
      }
      if(cp.learningStep===undefined){
        cp.learningStep=cp.interval>0?2:1;
      }
      if(!cp.firstReviewedDay){
        const ts=firstSeenByCard[cid]||cp.lastReviewed;
        if(ts)cp.firstReviewedDay=todayKey(ts);
      }
    }
  }
  p.fsrsMigrated=true;
  return p;
}
function migrate(old){
  if(old?.version===3 && Array.isArray(old.cards) && Array.isArray(old.profiles) && old.profiles.length){
    old.deletedCardIds=Array.isArray(old.deletedCardIds)?old.deletedCardIds:[];
    if(old.deletedCardIds.length){
      const delSet=new Set(old.deletedCardIds);
      old.cards=old.cards.filter(c=>c&&!delSet.has(c.id));
    }
    old.profiles=old.profiles.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string').map((p,i)=>migrateProfileToFsrs({
      ...p,name:p.name.slice(0,30),color:p.color||PROFILE_COLORS[i%PROFILE_COLORS.length],
      history:Array.isArray(p.history)?p.history:[],
      grammarHistory:Array.isArray(p.grammarHistory)?p.grammarHistory:[],
      genderHistory:Array.isArray(p.genderHistory)?p.genderHistory:[],
      speakingHistory:Array.isArray(p.speakingHistory)?p.speakingHistory:[],
      extraNewToday:p.extraNewToday && typeof p.extraNewToday==='object'?p.extraNewToday:{},
      progress:p.progress && typeof p.progress==='object' && !Array.isArray(p.progress)?p.progress:{},
      grammarProgress:p.grammarProgress && typeof p.grammarProgress==='object' && !Array.isArray(p.grammarProgress)?p.grammarProgress:{},
      prefs:{frontMode:'visual',dailyNew:10,targetRetention:0.90,...p.prefs}
    }));
    if(!old.profiles.length)return initial();
    if(!old.profiles.some(p=>p.id===old.activeProfileId))old.activeProfileId=old.profiles[0].id;
    return old;
  }
  if(old?.version===2 && Array.isArray(old.cards)){
    const p=makeProfile();
    p.history=Array.isArray(old.history)?old.history:[];
    p.grammarHistory=Array.isArray(old.grammarHistory)?old.grammarHistory:[];
    p.speakingHistory=Array.isArray(old.speakingHistory)?old.speakingHistory:[];
    p.prefs={...p.prefs,...(old.prefs||{})};
    for(const c of old.cards){
      if(typeof c.id!=='string')continue;
      const progress={};
      for(const key of ['interval','dueAt','reviews','ease','lastReviewed'])if(c[key]!==undefined)progress[key]=c[key];
      if(Object.keys(progress).length)p.progress[c.id]=progress;
    }
    migrateProfileToFsrs(p);
    return {version:3,cards:old.cards,profiles:[p],activeProfileId:p.id,createdAt:old.createdAt||Date.now()};
  }
  return initial();
}
function validStudyData(data) {
  if (![2,3].includes(data?.version) || !Array.isArray(data.cards)) return false;
  if (!data.cards.every(c => typeof c?.id === 'string' && typeof c.frenchAnswer === 'string')) return false;
  if (data.version === 2) return true;
  return Array.isArray(data.profiles) && data.profiles.length > 0 &&
    data.profiles.every(p => typeof p?.id === 'string' && typeof p.name === 'string');
}
let state;
let savedState;
try {
  savedState = localStorage.getItem(STORE);
  const raw = savedState ?? localStorage.getItem(LEGACY_STORE);
  if (raw === null) {
    state = initial();
  } else {
    const data = JSON.parse(raw);
    if (!validStudyData(data)) {
      throw new Error('Unrecognized study data');
    }
    state = migrate(data);
  }
} catch (error) {
  $('#app').innerHTML = '<main class="main"><h2>Your study data could not be opened</h2><p>Close and reopen Parlez on this device. Keep the app installed and retain its site data for recovery.</p></main>';
  throw error;
}
function upgradeStarterIllustrations(){
  const movie=state.cards.find(c=>c.id==='b11');
  if(movie && movie.scene==='cinema' && !movie.customImage)movie.scene='mexican-film';
}
function upgradeVocabularyContent(){
  for(const c of state.cards){
    const old=originalStarterContent[c.id],updated=vocabularyContent[c.id];
    if(old&&updated&&c.frenchAnswer===old.frenchAnswer){
      const sameExample=c.frenchExample===old.frenchExample||c.frenchExample===updated.frenchExample;
      if(c.englishPrompt===old.englishPrompt)c.englishPrompt=updated.englishPrompt;
      if(sameExample){c.frenchExample=updated.frenchExample;if(!c.exampleEnglish)c.exampleEnglish=updated.exampleEnglish;}
    }
    if(c.frenchExample && (!c.examplePhonetic || !c.examplePhonetic.startsWith('['))){
      if(window.ParlezPhonetics?.[c.frenchExample]){
        c.examplePhonetic = window.ParlezPhonetics[c.frenchExample];
      }
    }
    if(!c.pronunciation && window.ParlezPhonetics?.[c.frenchAnswer]){
      c.pronunciation = window.ParlezPhonetics[c.frenchAnswer];
    }
  }
}
function cardPhonetic(c){
  if(!c) return { word: '', example: '' };
  if(window.getCardPhonetic) return window.getCardPhonetic(c);
  const rawWord = c.pronunciation || c.wordPhonetic || c.phonetic || (window.ParlezPhonetics && window.ParlezPhonetics[c.frenchAnswer]) || '';
  const word = rawWord ? (rawWord.startsWith('[') ? rawWord : `[${rawWord}]`) : '';
  const rawEx = c.examplePhonetic || (window.ParlezPhonetics && window.ParlezPhonetics[c.frenchExample]) || '';
  const example = rawEx ? (rawEx.startsWith('[') ? rawEx : `[${rawEx}]`) : '';
  return { word, example };
}
function renderPronunciationDecoder(c){
  if(!c||!window.ParlezSounds)return '';
  const decWord=window.ParlezSounds.annotateFrench(c.frenchAnswer);
  const decEx=c.frenchExample?window.ParlezSounds.annotateFrench(c.frenchExample):'';
  const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;
  return `<details class="pron-decoder-accordion"><summary class="decoder-summary"><span>🔍 Pronunciation & Sound Breakdown</span><span class="small muted">vowels · liaisons · silent letters</span></summary><div class="decoder-content"><div class="decoder-sentence-row"><span class="small muted" style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px">Word breakdown:</span><span lang="fr">${decWord}</span><button class="btn btn-secondary btn-sm slow-btn" type="button" data-say-slow="${esc(c.frenchAnswer)}" style="margin-left:8px;padding:3px 8px;font-size:12px">🐢 Slow (0.6x)</button></div>${decEx?`<div class="decoder-sentence-row" style="margin-top:10px"><span class="small muted" style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.5px">Example sentence breakdown:</span><span lang="fr">${decEx}</span><button class="btn btn-secondary btn-sm slow-btn" type="button" data-say-slow="${esc(c.frenchExample)}" style="margin-left:8px;padding:3px 8px;font-size:12px">🐢 Slow sentence</button></div>`:''}${gInfo&&gInfo.tip?`<div style="margin-top:8px;padding:7px 10px;border-radius:9px;font-size:12px;background:${gInfo.gender==='f'?'#fff1f2':'#eff6ff'};color:${gInfo.gender==='f'?'#9f1239':'#1e40af'}"><b>${esc(gInfo.shortPill)} :</b> ${esc(gInfo.tip)}</div>`:''}<div class="decoder-legend"><span><span class="v-mark v-ou">ou</span> food</span><span><span class="v-mark v-u">u</span> whistle</span><span><span class="v-mark v-oi">oi</span> wash</span><span><span class="v-mark v-on">on</span>/<span class="v-mark v-an">an</span>/<span class="v-mark v-in">in</span> nasals</span><span><span class="silent-char">dim</span> silent</span><span><span class="liaison-badge">‿[z]</span> liaison</span></div></div></details>`;
}
function mergeCurriculumCards(){
  const delSet=new Set(Array.isArray(state.deletedCardIds)?state.deletedCardIds:[]);
  if(delSet.size){
    state.cards=state.cards.filter(c=>c&&!delSet.has(c.id));
  }
  if(typeof window.ParlezCurriculumCards==='object'&&window.ParlezCurriculumCards){
    const list=window.ParlezCurriculumCards.all||Object.values(window.ParlezCurriculumCards).flat();
    for(const c of list){
      if(delSet.has(c.id))continue;
      const existing=state.cards.find(x=>x.id===c.id);
      if(!existing){
        state.cards.push({...c,tags:[...(c.tags||[])]});
      } else {
        if(!existing.examplePhonetic && c.examplePhonetic) existing.examplePhonetic = c.examplePhonetic;
        if(!existing.customImage && c.scene && existing.scene !== c.scene) existing.scene = c.scene;
        if(c.structureId) existing.structureId = c.structureId;
      }
    }
  }
}
upgradeVocabularyContent();
upgradeStarterIllustrations();
mergeCurriculumCards();
function activeProfile(){return state.profiles.find(p=>p.id===state.activeProfileId)||state.profiles[0];}
function initProgressRecord(cp){
  if(cp.ease===undefined) cp.ease=2.5;
  if(cp.interval===undefined) cp.interval=0;
  if(cp.reviews===undefined) cp.reviews=0;
  if(cp.reps===undefined) cp.reps=0;
  if(cp.dueAt===undefined) cp.dueAt=0;
  if(cp.lastReviewed===undefined) cp.lastReviewed=0;
  if(cp.stability===undefined) cp.stability=0;
  if(cp.difficulty===undefined) cp.difficulty=4.9;
  if(cp.learningStep===undefined) cp.learningStep=cp.reviews>0?(cp.interval>0?2:1):0;
  return cp;
}
function progressFor(c){return activeProfile().progress[c.id]||{};}
function ensureProgress(c){
  const p=activeProfile();
  if(!p.progress[c.id]) p.progress[c.id]={};
  return initProgressRecord(p.progress[c.id]);
}
function grammarProgressFor(id){
  const p=activeProfile();
  return (p.grammarProgress&&p.grammarProgress[id])||{};
}
function ensureGrammarProgress(id){
  const p=activeProfile();
  if(!p.grammarProgress) p.grammarProgress={};
  if(!p.grammarProgress[id]) p.grammarProgress[id]={};
  return initProgressRecord(p.grammarProgress[id]);
}

/* Scientific FSRS (Free Spaced Repetition Scheduler) + 2-Step Learning Engine */
function fsrsRetrievability(elapsedDays, stability) {
  if (!stability || stability <= 0 || elapsedDays <= 0) return 1.0;
  const r = Math.pow(1 + (19 / 81) * (elapsedDays / stability), -0.5);
  return Math.max(0.05, Math.min(1.0, r));
}

function fsrsIntervalFromStability(stability, targetRetention = 0.90) {
  const r = Math.max(0.75, Math.min(0.97, Number(targetRetention) || 0.90));
  const factor = (81 / 19) * (Math.pow(r, -2) - 1);
  return Math.max(1, Math.round(stability * factor));
}

function retrievabilityFromProgress(p) {
  if (!p || !p.lastReviewed || !p.reviews) return null;
  if (p.interval === 0) return 85;
  const elapsed = Math.max(0, (Date.now() - p.lastReviewed) / 86400000);
  const stab = p.stability || Math.max(0.5, p.interval || 1);
  return Math.round(fsrsRetrievability(elapsed, stab) * 100);
}

function cardRetrievabilityPct(c) {
  return retrievabilityFromProgress(progressFor(c));
}

function calcNextSchedule(c, level) {
  return calcNextScheduleForProgress(initProgressRecord({...progressFor(c)}), level);
}

function calcNextGrammarSchedule(id, level) {
  return calcNextScheduleForProgress(initProgressRecord({...grammarProgressFor(id)}), level);
}

function calcNextScheduleForProgress(p, level) {
  const now = Date.now();
  const targetRetention = Number(activeProfile()?.prefs?.targetRetention) || 0.90;
  const prevInterval = p.interval || 0;
  const prevStability = p.stability || (prevInterval > 0 ? prevInterval : 0);
  const prevDiff = p.difficulty || 4.9;
  const reps = p.reps || 0;
  const isNew = !p.lastReviewed || p.reviews === 0;
  const step = isNew ? 0 : (p.learningStep ?? (prevInterval > 0 ? 2 : 1));

  let interval = 0;
  let nextStability = prevStability;
  let nextDiff = prevDiff;
  let nextReps = reps;
  let nextStep = step;
  let dueAt = now;
  let label = '';
  let requeue = null; // 'soon' (3 cards later) | 'end' (end of session confirmation) | null

  if (isNew || step === 0) {
    // Step 1/2: First exposure of a brand-new or reset card
    switch (level) {
      case 'again':
        interval = 0;
        nextStability = 0.4;
        nextDiff = 7.2;
        nextReps = 0;
        nextStep = 0;
        dueAt = now + 5 * 60 * 1000;
        label = '< 10 min';
        requeue = 'soon';
        break;
      case 'hard':
        interval = 0;
        nextStability = 0.9;
        nextDiff = 6.2;
        nextReps = 0;
        nextStep = 1;
        dueAt = now + 10 * 60 * 1000;
        label = '10 min';
        requeue = 'end';
        break;
      case 'good':
        // 2-step learning: tests once more at end of session (10m) before graduating to 1 day
        interval = 0;
        nextStability = 1.4;
        nextDiff = 4.9;
        nextReps = 0;
        nextStep = 1;
        dueAt = now + 10 * 60 * 1000;
        label = '10m → 1 day';
        requeue = 'end';
        break;
      case 'easy':
        // Easy skips confirmation step and graduates immediately to 4 days
        nextStability = 4.0;
        nextDiff = 3.2;
        interval = Math.max(4, fsrsIntervalFromStability(nextStability, targetRetention));
        nextReps = 1;
        nextStep = 2;
        dueAt = now + interval * 86400000;
        label = `${interval} days`;
        requeue = null;
        break;
    }
  } else if (step === 1 && prevInterval === 0) {
    // Step 2/2: Confirmation pass in session (or relearning pass after a lapse)
    switch (level) {
      case 'again':
        interval = 0;
        nextStability = Math.max(0.4, +(prevStability * 0.55).toFixed(2));
        nextDiff = Math.min(10.0, +(prevDiff + 0.8).toFixed(2));
        nextReps = 0;
        nextStep = 0;
        dueAt = now + 5 * 60 * 1000;
        label = '< 10 min';
        requeue = 'soon';
        break;
      case 'hard':
        interval = 0;
        nextStability = Math.max(0.8, prevStability);
        nextDiff = Math.min(10.0, +(prevDiff + 0.35).toFixed(2));
        nextReps = 0;
        nextStep = 1;
        dueAt = now + 10 * 60 * 1000;
        label = '10 min';
        requeue = 'end';
        break;
      case 'good':
        nextStability = Math.max(1.2, prevStability || 1.2);
        nextDiff = Math.max(1.0, Math.min(10.0, prevDiff));
        interval = (p.lapses > 0 && prevStability >= 1.8)
          ? Math.max(1, fsrsIntervalFromStability(nextStability, targetRetention))
          : 1;
        nextReps = 1;
        nextStep = 2;
        dueAt = now + interval * 86400000;
        label = interval === 1 ? '1 day' : `${interval} days`;
        requeue = null;
        break;
      case 'easy':
        nextStability = Math.max(3.5, +((prevStability || 1.5) * 2.4).toFixed(2));
        nextDiff = Math.max(1.0, +(prevDiff - 0.5).toFixed(2));
        interval = Math.max(3, fsrsIntervalFromStability(nextStability, targetRetention));
        nextReps = 1;
        nextStep = 2;
        dueAt = now + interval * 86400000;
        label = `${interval} days`;
        requeue = null;
        break;
    }
  } else {
    // Graduated Long-Term FSRS Review (accounts for real elapsed time & forgetting curve)
    const realElapsed = Math.max(0.1, (now - (p.lastReviewed || now)) / 86400000);
    const effectiveElapsed = Math.max(realElapsed, prevInterval * 0.5);
    const S = Math.max(0.8, prevStability || prevInterval || 1);
    const R = fsrsRetrievability(effectiveElapsed, S);
    const gNum = level === 'again' ? 1 : level === 'hard' ? 2 : level === 'good' ? 3 : 4;
    // FSRS Difficulty update with mean reversion toward D0(3)=4.9
    nextDiff = Math.max(1.0, Math.min(10.0, +(0.15 * 4.9 + 0.85 * (prevDiff - 0.9 * (gNum - 3))).toFixed(2)));

    if (level === 'again') {
      // FSRS post-lapse stability formula
      nextStability = Math.max(0.8, Math.min(S, +(0.35 * Math.pow(nextDiff, -0.3) * Math.pow(S + 1, 0.2) * Math.exp(0.2 * (1 - R))).toFixed(2)));
      interval = 0;
      nextReps = 0;
      nextStep = 1;
      dueAt = now + 10 * 60 * 1000;
      label = '< 10 min';
      requeue = 'soon';
    } else {
      const h = level === 'hard' ? 0.45 : (level === 'easy' ? 1.38 : 1.0);
      const inc = Math.exp(1.85) * (11 - nextDiff) * Math.pow(S, -0.18) * (Math.exp(0.95 * (1 - R)) - 1) * h;
      nextStability = Math.max(S + (level === 'hard' ? 0.3 : 1.0), +(S * (1 + inc)).toFixed(2));
      const rawIv = fsrsIntervalFromStability(nextStability, targetRetention);
      if (level === 'hard') {
        interval = Math.max(prevInterval + 1, Math.min(rawIv, Math.round(prevInterval * 1.35) || 2));
      } else if (level === 'good') {
        interval = Math.max(prevInterval + 1, rawIv);
      } else {
        interval = Math.max(prevInterval + 2, rawIv);
      }
      nextReps = reps + 1;
      nextStep = 2;
      dueAt = now + interval * 86400000;
      label = interval === 1 ? '1 day' : `${interval} days`;
      requeue = null;
    }
  }

  // Mirror Difficulty into legacy ease (1.30 - 3.00) for full compatibility
  const nextEase = (isNew && level === 'easy')
    ? 2.65
    : Math.max(1.3, Math.min(3.0, +(2.8 - (nextDiff - 3.0) * 0.18).toFixed(2)));

  return {
    interval,
    ease: nextEase,
    stability: nextStability,
    difficulty: nextDiff,
    reps: nextReps,
    learningStep: nextStep,
    dueAt,
    label,
    requeue
  };
}

function isTrickyProgress(p) {
  if (!p) return false;
  if ((p.lapses || 0) >= 1) return true;
  if ((p.genderMisses || 0) >= 1) return true;
  if (p.reviews > 0 && (p.difficulty || 0) >= 6.5) return true;
  if (p.reviews >= 2 && p.ease && p.ease <= 2.2) return true;
  return false;
}

function isTrickyCard(c) {
  if (!c) return false;
  return isTrickyProgress(progressFor(c));
}

function trickyCards() {
  return state.cards.filter(c => c.kind !== 'speaking' && isTrickyCard(c));
}

function isGrammarReviewId(id) {
  return typeof id === 'string' && id.startsWith('gflash:');
}

function rawGrammarId(id) {
  return isGrammarReviewId(id) ? id.slice(7) : id;
}

function allGrammarChallenges() {
  return (window.ParlezChallenge && typeof window.ParlezChallenge.getChallenges === 'function')
    ? window.ParlezChallenge.getChallenges()
    : [];
}

function isTrickyGrammarId(id) {
  return isTrickyProgress(grammarProgressFor(rawGrammarId(id)));
}

function trickyGrammarChallenges() {
  return allGrammarChallenges().filter(ch => isTrickyGrammarId(ch.id));
}

function newCardsIntroducedToday(profile = activeProfile()) {
  if (!profile) return 0;
  const tk = todayKey();
  const vocabNew = profile.progress
    ? Object.values(profile.progress).filter(cp => cp && cp.reviews > 0 && cp.firstReviewedDay === tk).length
    : 0;
  const grammarNew = profile.grammarProgress
    ? Object.values(profile.grammarProgress).filter(cp => cp && cp.reviews > 0 && cp.firstReviewedDay === tk).length
    : 0;
  return vocabNew + grammarNew;
}

function dailyNewCap(profile = activeProfile()) {
  const base = Number(profile?.prefs?.dailyNew);
  const limit = Number.isFinite(base) && base > 0 ? base : 10;
  const extra = Number(profile?.extraNewToday?.[todayKey()]) || 0;
  return limit + extra;
}

function remainingDailyNewAllowance(profile = activeProfile()) {
  return Math.max(0, dailyNewCap(profile) - newCardsIntroducedToday(profile));
}

function memoryStatusFromProgress(p, isTricky = false) {
  const now = Date.now();
  if (!p || !p.lastReviewed || p.reviews === 0) {
    return { state: 'new', label: '🌱 New card', badgeClass: 'badge-new', isDue: true };
  }
  if (p.interval === 0) {
    const stepLabel = (p.learningStep === 1) ? '🔄 Confirming (2/2)' : '🔄 In learning';
    return { state: 'learning', label: stepLabel, badgeClass: 'badge-learning', isDue: true };
  }
  if (!p.dueAt || p.dueAt <= now) {
    return { state: 'due', label: isTricky ? '⚡ Tricky · Due' : '🧠 Due for review', badgeClass: 'badge-due', isDue: true };
  }
  const days = Math.max(1, Math.ceil((p.dueAt - now) / 86400000));
  if (p.interval >= 21) {
    return { state: 'mastered', label: `⭐ Mastered · due in ${days}d`, badgeClass: 'badge-mastered', isDue: false };
  }
  return { state: 'scheduled', label: `⏳ Due in ${days}d`, badgeClass: 'badge-scheduled', isDue: false };
}

function cardMemoryStatus(c) {
  return memoryStatusFromProgress(progressFor(c), isTrickyCard(c));
}

function grammarCardMemoryStatus(id) {
  const raw = rawGrammarId(id);
  return memoryStatusFromProgress(grammarProgressFor(raw), isTrickyGrammarId(raw));
}

function previewGrammarSchedule(id) {
  const raw = rawGrammarId(id);
  return {
    again: calcNextGrammarSchedule(raw, 'again'),
    hard: calcNextGrammarSchedule(raw, 'hard'),
    good: calcNextGrammarSchedule(raw, 'good'),
    easy: calcNextGrammarSchedule(raw, 'easy')
  };
}

function dueReviewCards(){
  const now = Date.now();
  return state.cards.filter(c => {
    const p = progressFor(c);
    return p.lastReviewed && p.reviews > 0 && p.interval > 0 && p.dueAt <= now;
  });
}
function newCards(){
  return state.cards.filter(c => {
    const p = progressFor(c);
    return !p.lastReviewed || p.reviews === 0;
  });
}
function learningCards(){
  return state.cards.filter(c => {
    const p = progressFor(c);
    return p.reviews > 0 && p.interval === 0;
  });
}
function scheduledCards(){
  const now = Date.now();
  return state.cards.filter(c => {
    const p = progressFor(c);
    return p.lastReviewed && p.dueAt > now;
  });
}

function dueGrammarChallenges(){
  const now = Date.now();
  return allGrammarChallenges().filter(ch => {
    const p = grammarProgressFor(ch.id);
    return p.lastReviewed && p.reviews > 0 && p.interval > 0 && p.dueAt <= now;
  });
}
function learningGrammarChallenges(){
  return allGrammarChallenges().filter(ch => {
    const p = grammarProgressFor(ch.id);
    return p.reviews > 0 && p.interval === 0;
  });
}
function newGrammarChallenges(){
  return allGrammarChallenges().filter(ch => {
    const p = grammarProgressFor(ch.id);
    return !p.lastReviewed || p.reviews === 0;
  });
}

function applyGrammarProgressRating(id, level) {
  const raw = rawGrammarId(id);
  const p = ensureGrammarProgress(raw);
  const now = Date.now();
  const wasNew = !p.lastReviewed || p.reviews === 0;
  const next = calcNextGrammarSchedule(raw, level);

  if (wasNew && !p.firstReviewedDay) {
    p.firstReviewedDay = todayKey(now);
  }
  p.reviews = (p.reviews || 0) + 1;
  p.lastReviewed = now;
  p.interval = next.interval;
  p.ease = next.ease;
  p.stability = next.stability;
  p.difficulty = next.difficulty;
  p.reps = next.reps;
  p.learningStep = next.learningStep;
  p.dueAt = next.dueAt;
  if (level === 'again') {
    p.lapses = (p.lapses || 0) + 1;
  }

  activeProfile().history.push({
    id: 'gflash:' + raw,
    kind: 'grammar-flashcard',
    time: now,
    level,
    interval: next.interval,
    stability: next.stability,
    difficulty: next.difficulty
  });
  persist();
  return next;
}

function recordGrammarMistakeInReview(challenge, trapTips) {
  if (!reviewSession || !challenge) return;
  if (!Array.isArray(reviewSession.grammarMistakes)) reviewSession.grammarMistakes = [];
  if (!reviewSession.grammarMistakes.some(m => m.card.id === challenge.id)) {
    reviewSession.grammarMistakes.push({ card: challenge, trapTips: trapTips || [] });
  }
}

function rateGrammarInReview(id, level) {
  if (!reviewSession) return;
  const raw = rawGrammarId(id);
  const fullId = 'gflash:' + raw;
  if (reviewSession.ids[reviewSession.index] !== fullId) return;
  const next = applyGrammarProgressRating(raw, level);
  reviewSession.grammarDone = (reviewSession.grammarDone || 0) + 1;
  updateReviewQueue(reviewSession, fullId, level, next.requeue);
  reviewSession.index++;
  reviewSession.revealed = false;
  revealed = false;
  promptPeeked = false;
  const nextItemId = reviewSession.ids[reviewSession.index];
  if (isGrammarReviewId(nextItemId) && window.ParlezChallenge?.prepareEmbeddedForId) {
    window.ParlezChallenge.prepareEmbeddedForId(rawGrammarId(nextItemId));
  } else if (window.ParlezChallenge?.resetEmbeddedState) {
    window.ParlezChallenge.resetEmbeddedState();
  }
  persist();
  render();
}

window.ParlezFSRS = {
  ensureGrammarProgress,
  grammarProgressFor,
  calcNextGrammarSchedule,
  grammarCardMemoryStatus,
  previewGrammarSchedule,
  applyGrammarProgressRating,
  rateGrammarInReview,
  recordGrammarMistakeInReview,
  remainingDailyNewAllowance,
  dailyNewCap,
  newCardsIntroducedToday,
  retrievabilityFromProgress
};

function buildSrsSessionQueue(candidateCards, options = {}) {
  const { mode = 'srs', dailyNewLimit = null, ignoreDailyCap = false } = options;
  const now = Date.now();

  if (mode === 'all') {
    return candidateCards.slice().sort((a, b) => {
      const pa = progressFor(a), pb = progressFor(b);
      const scoreA = (!pa.lastReviewed || pa.reviews === 0) ? 1 : (pa.dueAt <= now ? 0 : 2);
      const scoreB = (!pb.lastReviewed || pb.reviews === 0) ? 1 : (pb.dueAt <= now ? 0 : 2);
      if (scoreA !== scoreB) return scoreA - scoreB;
      return (pa.dueAt || 0) - (pb.dueAt || 0);
    }).map(c => c.id);
  }

  // SRS / FSRS mode:
  // 1. Due reviews (sorted by lowest retrievability / most overdue first)
  const dueReviews = candidateCards.filter(c => {
    const p = progressFor(c);
    return p.lastReviewed && p.reviews > 0 && p.interval > 0 && p.dueAt <= now;
  }).sort((a, b) => {
    const ra = cardRetrievabilityPct(a) ?? 90;
    const rb = cardRetrievabilityPct(b) ?? 90;
    if (ra !== rb) return ra - rb;
    return (progressFor(a).dueAt || 0) - (progressFor(b).dueAt || 0);
  });

  // 2. Learning cards (step 1 confirmation or lapsed)
  const learning = candidateCards.filter(c => {
    const p = progressFor(c);
    return p.reviews > 0 && p.interval === 0;
  });

  // 3. New cards (capped by true daily new allowance across the day)
  const newUnseen = candidateCards.filter(c => {
    const p = progressFor(c);
    return !p.lastReviewed || p.reviews === 0;
  });

  const allowance = ignoreDailyCap
    ? (dailyNewLimit ?? dailyNewCap())
    : (dailyNewLimit !== null ? Math.min(dailyNewLimit, remainingDailyNewAllowance()) : remainingDailyNewAllowance());
  const selectedNew = newUnseen.slice(0, Math.max(0, allowance));
  const queue = [...learning, ...dueReviews, ...selectedNew];

  return queue.map(c => c.id);
}

function applyCardRating(session, c, level) {
  if (!c || !session) return;
  const p = ensureProgress(c);
  const now = Date.now();
  const wasNew = !p.lastReviewed || p.reviews === 0;
  const next = calcNextSchedule(c, level);

  if (wasNew && !p.firstReviewedDay) {
    p.firstReviewedDay = todayKey(now);
  }
  p.reviews = (p.reviews || 0) + 1;
  p.lastReviewed = now;
  p.interval = next.interval;
  p.ease = next.ease;
  p.stability = next.stability;
  p.difficulty = next.difficulty;
  p.reps = next.reps;
  p.learningStep = next.learningStep;
  p.dueAt = next.dueAt;
  if (level === 'again') {
    p.lapses = (p.lapses || 0) + 1;
  }

  activeProfile().history.push({
    id: c.id,
    kind: 'vocab',
    time: now,
    level,
    interval: next.interval,
    stability: next.stability,
    difficulty: next.difficulty
  });
  if (session === reviewSession) {
    session.vocabDone = (session.vocabDone || 0) + 1;
  }
  updateReviewQueue(session, c.id, level, next.requeue);

  session.index++;
  session.revealed = false;
  revealed = false;
  promptPeeked = false;
  if (session === reviewSession) {
    const nextId = session.ids[session.index];
    if (isGrammarReviewId(nextId) && window.ParlezChallenge?.prepareEmbeddedForId) {
      window.ParlezChallenge.prepareEmbeddedForId(rawGrammarId(nextId));
    } else if (window.ParlezChallenge?.resetEmbeddedState) {
      window.ParlezChallenge.resetEmbeddedState();
    }
  }
  persist();
  render();
}
function updateReviewQueue(session, id, level, requeue) {
  session.done++;
  if (requeue === 'soon') session.again++;
  const missed = session.grammarMistakes?.some(m => 'gflash:' + m.card.id === id);
  if (session.round && !DailyReview.track(session.round, id, level, missed)) return;
  if (requeue === 'soon') {
    session.ids.splice(session.index + 4, 0, id);
  } else if (requeue === 'end' && !session.ids.includes(id, session.index + 1)) {
    session.ids.push(id);
  }
}

function persist(){
  try {
    if (localStorage.getItem(STORE) !== savedState) {
      toast('Progress changed in another window. Reopen Parlez before studying.');
      return false;
    }
    const data = JSON.stringify(state);
    if (data !== savedState) localStorage.setItem(STORE, data);
    savedState = data;
    return true;
  } catch(e) {
    toast('Could not save. Export a backup, then free up storage.');
    return false;
  }
}
persist();
let view='home',reviewSession=null,revealed=false,promptPeeked=false,libSearch='',libTopic='All',libType='All',modalOpen=false,editId=null,editImage=null,editScene='wake',gramTab='All',grammarInput='',grammarFeedback='',grammarAt=0,speakAt=0,speakShown=false,speakHint=false,speakResponse='',speakResult='';
let vocabSession=null,vocabLessonFilter='All',vocabTopicFilter='All',vocabGenderFilter='All',vocabSearch='';
let grammarSubView='challenge',grammarTopicFilter='All',grammarSession=null;
let drillGroupFilter='all',drillVerbId='parler',drillPronounKey='je',drillRevealed=false;
function todayHistory(){return activeProfile().history.filter(e=>todayKey(e.time)===todayKey());}
function lastStreak(){const dates=new Set(activeProfile().history.map(e=>todayKey(e.time)));let streak=0;let d=new Date();if(!dates.has(todayKey(d)))d.setDate(d.getDate()-1);while(dates.has(todayKey(d))){streak++;d.setDate(d.getDate()-1);}return streak;}
function dueCards(){return state.cards.filter(c=>{const p=progressFor(c);return !p.dueAt||p.dueAt<=Date.now();});}
function mastered(){return state.cards.filter(c=>progressFor(c).interval>=21).length;}
function btn(text,cls='btn-primary',event='',other=''){return `<button class="btn ${cls}" ${event} ${other}>${text}</button>`;}
function navItem(name,title){return `<button class="nav-btn ${view===name?'active':''}" data-view="${name}" aria-label="${title}">${icon(name)}${title}</button>`;}
function navbar(){
 let date=new Date().toLocaleDateString('en-CA',{weekday:'long',month:'long',day:'numeric'}),p=activeProfile();
 return `<div class="topbar"><div class="mobile-logo"><span class="logo-mark">P</span> Parlez</div><div class="date">${esc(date)}</div><div class="top-actions"><button class="round-btn" data-view="settings" aria-label="Settings">${icon('settings')}</button><button class="profile-switch" type="button" data-action="open-profiles" aria-label="Switch or add a study profile" title="Switch profile"><span class="profile-bubble" style="background:${esc(p.color)}">${esc(p.name.charAt(0).toUpperCase())}</span><span class="profile-title">${esc(p.name)}</span><span class="profile-down">⌄</span></button></div></div>`;
}
function shell(content){const sideTabs=['home','vocab','grammar','sounds','review','library'];let sideNames=['Home','Vocab','Grammar','Sounds','Review','Library'];const bottomTabs=['home','vocab','grammar','sounds','review'];let bottomNames=['Home','Vocab','Grammar','Sounds','Review'];return `<div class="app-shell"><aside class="side"><div class="logo"><span class="logo-mark">P</span> Parlez</div><nav class="side-nav">${sideTabs.map((t,i)=>navItem(t,sideNames[i])).join('')}</nav><div class="side-bottom"><span class="eyebrow">Your learning method</span><p style="font-size:15px;font-weight:700;line-height:1.5;margin:10px 0 5px">See it. Think it.<br/>Say it in French.</p><p class="small muted" style="margin:0">Direct visual recall without translation.</p></div></aside><main class="main">${navbar()}${content}</main></div><nav class="bottom-nav">${bottomTabs.map((t,i)=>`<button data-view="${t}" class="${view===t?'active':''}" aria-label="${bottomNames[i]}">${icon(t)}${bottomNames[i]}</button>`).join('')}</nav>`;}
function heroArt(){return `<svg viewBox="0 0 320 255" xmlns="http://www.w3.org/2000/svg"><g transform="translate(4 5) rotate(-10 120 115)"><rect x="36" y="35" width="192" height="202" rx="24" fill="#fff"/><rect x="52" y="52" width="160" height="123" rx="16" fill="#e8e5fb"/>${sun(132,107,32).replace('cx="132"','cx="132"')}<path d="M70 203h127" stroke="#e2dfec" stroke-width="11" stroke-linecap="round"/></g><g transform="translate(96 12) rotate(12 120 110)"><rect x="45" y="30" width="186" height="203" rx="24" fill="#fff" stroke="#e3dff2" stroke-width="3"/><rect x="61" y="46" width="154" height="120" rx="15" fill="#f5eff8"/><path d="M101 135q32-45 70 0" stroke="#b7a1d4" stroke-width="24" fill="none"/><circle cx="137" cy="87" r="28" fill="#f1bda8"/><path d="M110 85q-3-34 29-30 22 0 24 28" fill="#51455a"/><path d="M92 193h94" stroke="#d8d3e7" stroke-width="9" stroke-linecap="round"/><path d="M92 212h57" stroke="#e9e6f1" stroke-width="8" stroke-linecap="round"/></g><circle cx="289" cy="29" r="14" fill="#ffd78a"/><circle cx="29" cy="207" r="9" fill="#aac5bd"/></svg>`;}
function stat(num,label,ic){return `<div class="stat"><div class="stat-icon">${icon(ic)}</div><div><div class="big-count">${num}</div><div class="stat-label">${label}</div></div></div>`;}
const topicEmoji={'Greetings':'👋','Identity':'🪪','Hobbies':'🎨','Daily life':'☕','Daily routine':'☀️','Clothing':'🧣','Weather':'🌦️','Objects':'✍️','Animals':'🐾','Family':'👨‍👩‍👧','Professions':'💼','Numbers':'🔢','Questions':'❓','City':'🏛️','Food & Dining':'🍽️','Logement':'🏠','Prépositions':'📍','Passé composé':'⏮️','Grammar':'📖','Time':'🕒','Santé':'🩺','Speaking':'💬'};
function homePage(){
  const dueVocab = dueReviewCards().length + learningCards().length;
  const dueGrammar = dueGrammarChallenges().length + learningGrammarChallenges().length;
  const totalDue = dueVocab + dueGrammar;
  const totalNewPool = newCards().length + newGrammarChallenges().length;
  const newAllowance = remainingDailyNewAllowance();
  const newReady = Math.min(totalNewPool, newAllowance);
  const waitingCount = totalDue + newReady;
  const done = todayHistory().length;
  const trickyTotal = trickyCards().length + trickyGrammarChallenges().length;

  const totalVocab = state.cards.length;
  const learnedVocab = state.cards.filter(c=>progressFor(c).interval>=1).length;
  const grammarList = allGrammarChallenges();
  const totalGrammar = grammarList.length;
  const learnedGrammar = grammarList.filter(ch=>grammarProgressFor(ch.id).interval>=1).length;
  const overallTotal = totalVocab + totalGrammar;
  const overallLearned = learnedVocab + learnedGrammar;
  const overallPct = overallTotal ? Math.round(100 * overallLearned / overallTotal) : 0;

  let headline = 'Today’s Review';
  let summaryLine = '';
  if (totalDue > 0) {
    const parts = [];
    if (dueVocab) parts.push(`${dueVocab} vocab`);
    if (dueGrammar) parts.push(`${dueGrammar} grammar`);
    summaryLine = `<strong>${totalDue} due now</strong> (${parts.join(' · ')})${newReady ? ` · +${newReady} new ready` : ''}`;
  } else if (newReady > 0) {
    summaryLine = `<strong>${newReady} new cards ready</strong> across vocab &amp; grammar`;
  } else {
    headline = 'All Caught Up';
    summaryLine = `Today’s ${newCardsIntroducedToday()}/${dailyNewCap()} new cards and all due reviews are complete.`;
  }

  const canUnlockMore = totalNewPool > 0 && newAllowance === 0;
  let primaryCta = '';
  if (waitingCount > 0) {
    primaryCta = btn(`Start Today’s Review ${icon('arrow')}`, 'btn-primary btn-lg', 'data-action="start-review"');
  } else if (canUnlockMore) {
    primaryCta = btn(`Learn +5 New Cards ${icon('plus')}`, 'btn-primary btn-lg', 'data-action="unlock-more-new"');
  } else {
    primaryCta = btn(`Practice All Cards ${icon('arrow')}`, 'btn-secondary btn-lg', 'data-action="practice-all-start"');
  }

  const byTopic=Object.entries(topicEmoji).map(([t,emoji])=>{
    const cs=state.cards.filter(c=>c.topic===t);
    const remembered=cs.filter(c=>progressFor(c).interval>=7).length;
    return cs.length?`<div class="topic-row"><div class="topic-icon">${emoji}</div><div style="flex:1"><div style="display:flex;justify-content:space-between"><span class="topic-name">${esc(t)}</span><span class="small muted">${remembered}/${cs.length}</span></div><div class="progress-track"><div class="progress-fill" style="width:${100*remembered/cs.length}%"></div></div></div></div>`:'';
  }).join('');

  return `
    <section class="hero home-minimal-hero">
      <div>
        <div class="eyebrow">BONJOUR, ${esc(activeProfile().name.toUpperCase())}</div>
        <h1>${headline}</h1>
        <p class="home-summary-line">${summaryLine}</p>
        ${waitingCount ? DailyReview.durationPicker() : ''}
        <div class="home-primary-cta">
          ${primaryCta}
        </div>
        ${totalDue > 0 && newReady > 0 ? `<div class="home-secondary-hint"><button type="button" class="link small" data-action="start-due-only">Review only the ${totalDue} due items →</button></div>` : ''}
      </div>
      <div class="hero-illustration">${heroArt()}</div>
    </section>

    <div class="stats home-stats-compact">
      ${stat(waitingCount,'Ready today','clock')}
      ${stat(done,'Done today','check')}
      ${stat(lastStreak()+'d','Streak','fire')}
    </div>

    ${DailyReview.statsLine()}
    <div class="home-dropdowns">
      <details class="home-dropdown">
        <summary class="home-dropdown-summary">
          <span>📊 Progress</span>
          <span class="small muted">${overallLearned}/${overallTotal} learned (${overallPct}%) ⌄</span>
        </summary>
        <div class="home-dropdown-body">
          <div class="home-mastery-pills">
            <span class="mini-step">Vocab: ${learnedVocab}/${totalVocab}</span>
            <span class="mini-step">Grammar: ${learnedGrammar}/${totalGrammar}</span>
            ${trickyTotal ? `<span class="mini-step">⚡ ${trickyTotal} tricky</span>` : ''}
          </div>
          ${byTopic}
        </div>
      </details>

      <details class="home-dropdown">
        <summary class="home-dropdown-summary">
          <span>🧭 More Tools</span>
          <span class="small muted">Library · Settings ⌄</span>
        </summary>
        <div class="home-dropdown-body home-tools-list">
          <button type="button" class="home-tool-row" data-view="library">
            <span>${icon('library')} Card Library &amp; Custom Cards</span>
            <span class="small muted">${totalVocab} cards →</span>
          </button>
          <button type="button" class="home-tool-row" data-view="speak">
            <span>${icon('speak')} Speaking Scenarios</span>
            <span class="small muted">Practice aloud →</span>
          </button>
          <button type="button" class="home-tool-row" data-view="sounds">
            <span>${icon('sound')} Sounds Lab</span>
            <span class="small muted">Pronunciation →</span>
          </button>
          <button type="button" class="home-tool-row" data-view="settings">
            <span>${icon('settings')} Settings &amp; Backups</span>
            <span class="small muted">FSRS · Profiles →</span>
          </button>
        </div>
      </details>
    </div>`;
}
function buildGrammarSrsIds(options = {}) {
  const { mode = 'srs', dueOnly = false, newLimit = null, ignoreDailyCap = false } = options;
  const all = allGrammarChallenges();
  const now = Date.now();

  if (mode === 'all') {
    return all.slice().sort((a, b) => {
      const pa = grammarProgressFor(a.id), pb = grammarProgressFor(b.id);
      const scoreA = (!pa.lastReviewed || pa.reviews === 0) ? 1 : (pa.dueAt <= now ? 0 : 2);
      const scoreB = (!pb.lastReviewed || pb.reviews === 0) ? 1 : (pb.dueAt <= now ? 0 : 2);
      if (scoreA !== scoreB) return scoreA - scoreB;
      return (pa.dueAt || 0) - (pb.dueAt || 0);
    }).map(ch => 'gflash:' + ch.id);
  }

  const due = all.filter(ch => {
    const p = grammarProgressFor(ch.id);
    return p.lastReviewed && p.reviews > 0 && p.interval > 0 && p.dueAt <= now;
  }).sort((a, b) => {
    const ra = retrievabilityFromProgress(grammarProgressFor(a.id)) ?? 90;
    const rb = retrievabilityFromProgress(grammarProgressFor(b.id)) ?? 90;
    if (ra !== rb) return ra - rb;
    return (grammarProgressFor(a.id).dueAt || 0) - (grammarProgressFor(b.id).dueAt || 0);
  });

  const learning = all.filter(ch => {
    const p = grammarProgressFor(ch.id);
    return p.reviews > 0 && p.interval === 0;
  });

  if (dueOnly) {
    return [...learning, ...due].map(ch => 'gflash:' + ch.id);
  }

  const unseen = all.filter(ch => {
    const p = grammarProgressFor(ch.id);
    return !p.lastReviewed || p.reviews === 0;
  });
  const allowance = newLimit !== null
    ? newLimit
    : (ignoreDailyCap ? dailyNewCap() : remainingDailyNewAllowance());
  const selectedNew = unseen.slice(0, Math.max(0, allowance));
  return [...learning, ...due, ...selectedNew].map(ch => 'gflash:' + ch.id);
}

function getReviewPool(filter, mode = 'srs'){
  let pool = state.cards;
  if(filter==='Tricky words'||filter==='⚡ Tricky words'){
    const trickyV = trickyCards().map(c => c.id);
    const trickyG = trickyGrammarChallenges().map(ch => 'gflash:' + ch.id);
    return [...trickyV, ...trickyG];
  }
  if(filter==='Due only'){
    const vocabDueOnly = [
      ...learningCards().map(c => c.id),
      ...dueReviewCards().sort((a, b) => (cardRetrievabilityPct(a) ?? 90) - (cardRetrievabilityPct(b) ?? 90)).map(c => c.id)
    ];
    const grammarDueOnly = buildGrammarSrsIds({ dueOnly: true });
    return [...vocabDueOnly, ...grammarDueOnly];
  }
  if(filter==='Vocab only'){
    return buildSrsSessionQueue(pool, { mode: 'srs' });
  }
  if(filter==='Grammar only'){
    return buildGrammarSrsIds({ mode: 'srs' });
  }
  if(filter==='All cards'){
    return [
      ...buildSrsSessionQueue(pool, { mode: 'all' }),
      ...buildGrammarSrsIds({ mode: 'all' })
    ];
  }
  if(filter!=='Due now'&&filter!==''){
    pool = pool.filter(c=>c.topic===filter);
    return buildSrsSessionQueue(pool, { mode: 'srs', ignoreDailyCap: true });
  }

  // Unified Today's Review ('Due now'):
  // 1. All learning + due cards from BOTH Vocab and Grammar Flashcards
  const dueVocabIds = buildSrsSessionQueue(pool, { mode: 'srs', dailyNewLimit: 0 });
  const dueGrammarIds = buildGrammarSrsIds({ dueOnly: true });

  // 2. Remaining daily new allowance split gracefully between unseen Vocab and unseen Grammar
  const allowance = remainingDailyNewAllowance();
  let newVocabLimit = 0;
  let newGrammarLimit = 0;
  if (allowance > 0) {
    const unseenVocabCount = pool.filter(c => { const p = progressFor(c); return !p.lastReviewed || p.reviews === 0; }).length;
    const unseenGrammarCount = newGrammarChallenges().length;
    if (unseenGrammarCount > 0 && unseenVocabCount > 0) {
      newGrammarLimit = Math.min(unseenGrammarCount, Math.min(3, Math.max(1, Math.floor(allowance * 0.3))));
      newVocabLimit = Math.min(unseenVocabCount, allowance - newGrammarLimit);
      if (newVocabLimit + newGrammarLimit < allowance) {
        const extraG = Math.min(unseenGrammarCount - newGrammarLimit, allowance - newVocabLimit - newGrammarLimit);
        newGrammarLimit += Math.max(0, extraG);
      }
    } else if (unseenVocabCount > 0) {
      newVocabLimit = Math.min(unseenVocabCount, allowance);
    } else {
      newGrammarLimit = Math.min(unseenGrammarCount, allowance);
    }
  }

  const newVocabIds = newVocabLimit > 0
    ? pool.filter(c => { const p = progressFor(c); return !p.lastReviewed || p.reviews === 0; }).slice(0, newVocabLimit).map(c => c.id)
    : [];
  const newGrammarIds = newGrammarLimit > 0
    ? newGrammarChallenges().slice(0, newGrammarLimit).map(ch => 'gflash:' + ch.id)
    : [];

  return [...dueVocabIds, ...dueGrammarIds, ...newVocabIds, ...newGrammarIds];
}
let reviewFilter='Due now';
function initReview(mode = 'srs'){
  const poolIds = getReviewPool(reviewFilter, mode);
  const round = reviewFilter === 'Due now' && poolIds.length ? DailyReview.plan(poolIds) : null;
  revealed = false;
  promptPeeked = false;
  reviewSession = {
    round,
    ids: round ? [...round.cards] : poolIds,
    index: 0,
    done: 0,
    vocabDone: 0,
    grammarDone: 0,
    again: 0,
    good: 0,
    revealed: false,
    grammarMistakes: []
  };
  const firstId = reviewSession.ids[0];
  if (isGrammarReviewId(firstId) && window.ParlezChallenge?.prepareEmbeddedForId) {
    window.ParlezChallenge.prepareEmbeddedForId(rawGrammarId(firstId));
  } else if (window.ParlezChallenge?.resetEmbeddedState) {
    window.ParlezChallenge.resetEmbeddedState();
  }
}
function renderFrontPromptArea(c){
  const fm=(activeProfile().prefs&&activeProfile().prefs.frontMode)||'visual';
  if(fm==='english')return '';
  if(fm==='mixed'||promptPeeked){
    return `<div class="front-english-banner" role="status"><span class="front-english-label">Say in French:</span> <strong>${esc(c.englishPrompt)}</strong></div>`;
  }
  return `<div class="front-peek-row"><button class="btn-peek-prompt" type="button" data-action="peek-prompt" aria-label="Show English prompt">💡 Show English prompt</button></div>`;
}
function currentReviewCard(){
  if(!reviewSession||!reviewSession.ids.length)return null;
  const id=reviewSession.ids[reviewSession.index];
  if(isGrammarReviewId(id))return null;
  return state.cards.find(c=>c.id===id)||null;
}
function simpleReviewPage(){
  if(!reviewSession)initReview();
  const all=reviewSession.ids.length;
  const currentId=reviewSession.ids[reviewSession.index];
  const isGrammar=isGrammarReviewId(currentId);
  const c=isGrammar?null:currentReviewCard();
  const gCard=isGrammar&&window.ParlezChallenge?.getById?window.ParlezChallenge.getById(rawGrammarId(currentId)):null;

  const filterChoices=[
    {val:'Due now',label:'Today’s Review'},
    {val:'Due only',label:'Due Only (Vocab + Grammar)'},
    {val:'Vocab only',label:'Vocab Only'},
    {val:'Grammar only',label:'Grammar Only'},
    {val:'⚡ Tricky words',label:'⚡ Tricky Words'},
    {val:'All cards',label:'All Cards'},
    ...Object.keys(topicEmoji).map(t=>({val:t,label:t}))
  ];
  const header=`<div class="review-top"><div><div class="eyebrow">TODAY’S SITTING · VOCAB &amp; GRAMMAR</div><h2>Daily Review</h2></div><select class="select select-sm" id="review-filter" aria-label="Choose review filter">${filterChoices.map(o=>`<option value="${esc(o.val)}" ${o.val===reviewFilter?'selected':''}>${esc(o.label)}</option>`).join('')}</select></div>`;

  if (reviewSession.round && reviewSession.index >= all) {
    return DailyReview.finish(reviewSession);
  }
  if((!c && !gCard)||reviewSession.index>=all){
    const canUnlockMore = (newCards().length + newGrammarChallenges().length) > 0 && remainingDailyNewAllowance() === 0;
    const gMistakes = reviewSession.grammarMistakes || [];
    const mixNote = (reviewSession.vocabDone || reviewSession.grammarDone)
      ? ` (${reviewSession.vocabDone || 0} vocab · ${reviewSession.grammarDone || 0} grammar)`
      : '';
    return `<div class="review-layout">${header}<div class="empty"><div class="empty-emoji">✨</div><h2>${all?'Session complete!':'Daily queue complete!'}</h2><p class="subline">${all?`You reviewed ${reviewSession.done} cards${mixNote} (${newCardsIntroducedToday()}/${dailyNewCap()} daily new introduced today). ${reviewSession.again?`${reviewSession.again} were re-tested until memorized.`:'All remembered!'}`:`All due reviews and today’s ${dailyNewCap()} daily new cards are complete.`}</p>${gMistakes.length?`<div style="background:#fffbeb;border:1.5px solid #fde68a;border-radius:14px;padding:14px;margin:0 auto 18px;max-width:460px;text-align:left"><div style="font-size:13px;font-weight:800;color:#92400e;margin-bottom:8px">⚠️ ${gMistakes.length} Grammar ${gMistakes.length===1?'Trap':'Traps'} to Lock In:</div><button type="button" class="btn btn-primary btn-block" data-action="practice-missed-grammar">🎯 Practice Missed Grammar Rules (${gMistakes.length})</button></div>`:''}<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${canUnlockMore?`<button class="btn btn-primary" data-action="unlock-more-new">🌱 Learn +5 New Cards Today</button>`:''}<button class="btn ${canUnlockMore?'btn-secondary':'btn-primary'}" data-action="practice-all">Practice all cards ${icon('arrow')}</button><button class="btn btn-white" data-view="home">Back home</button></div></div></div>`;
  }

  if (isGrammar && gCard && window.ParlezChallenge?.renderEmbeddedCard) {
    return `<div class="review-layout">
      ${header}
      <div class="small muted mb">Card ${reviewSession.index+1} of ${all} · Grammar Flashcard</div>
      <div class="review-progress"><div style="width:${100*reviewSession.index/Math.max(all,1)}%"></div></div>
      ${window.ParlezChallenge.renderEmbeddedCard(gCard, { mode: 'unified', index: reviewSession.index, total: all })}
      ${reviewSession.round ? '<div class="round-footer"><button class="btn btn-white" data-round="wrap">Finish this round</button></div>' : ''}
    </div>`;
  }

  if (reviewSession.round) return DailyReview.card(reviewSession, c, header);
  const picture=activeProfile().prefs.frontMode==='english'?`<div class="english-front">${esc(c.englishPrompt)}</div>`:visual(c);
  const phon=cardPhonetic(c);
  const mem=cardMemoryStatus(c);
  const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;
  const sched={again:calcNextSchedule(c,'again'),hard:calcNextSchedule(c,'hard'),good:calcNextSchedule(c,'good'),easy:calcNextSchedule(c,'easy')};

  const prompt=`<div class="review-card">
    <div class="review-scene">
      ${picture}
      <span class="corner">${esc(c.topic)}</span>
      ${window.ParlezGender?window.ParlezGender.frontPromptBadge(c):''}
      <span class="mem-badge card-corner-mem ${mem.badgeClass}">${mem.label}</span>
      <button class="round-btn quiet-dots-btn card-corner-dots" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      <button class="round-btn quiet-delete-btn card-corner-delete" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
    </div>
    ${renderFrontPromptArea(c)}
    <div class="simple-review-actions">
      <button class="btn btn-primary btn-lg" data-action="reveal">Reveal French ${icon('eye')}</button>
    </div>
  </div>`;

  const answer=`<div class="review-card quiet-card revealed ${gInfo?gInfo.cardClass:''}">
    <div class="quiet-card-top">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="small muted">Card ${reviewSession.index+1} of ${all} · ${esc(c.topic)}</span>
        <span class="mem-badge ${mem.badgeClass}">${mem.label}</span>
        ${gInfo?`<span class="gender-pill ${gInfo.pillClass}">${esc(gInfo.pillLabel)}</span>`:''}
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <button class="round-btn quiet-delete-btn" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
        <button class="round-btn quiet-dots-btn" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      </div>
    </div>

    <div class="answer quiet-answer-section">
      <h2 class="quiet-french-word">${window.ParlezGender?window.ParlezGender.formatAnswerHTML(c):esc(c.frenchAnswer)}</h2>
      ${phon.word?`<p class="word-phonetic">${esc(phon.word)}</p>`:''}
      <div class="quiet-english-meaning">${esc(c.englishPrompt)}</div>
      <div class="quiet-audio-row">
        <button class="btn btn-secondary btn-sm" type="button" data-action="speak-french" aria-label="Listen to French answer">${icon('sound')} Listen</button>
      </div>
    </div>

    ${c.frenchExample?`<div class="quiet-example-section">
      <div class="quiet-example-french-row">
        <p class="quiet-example-french" lang="fr">${window.ParlezGender?window.ParlezGender.highlightInlineArticles(c.frenchExample,gInfo):esc(c.frenchExample)}</p>
        <button class="round-btn btn-sm quiet-listen-sub" type="button" data-action="say-example" data-say="${esc(c.frenchExample)}" title="Listen to example sentence" aria-label="Listen to example">${icon('sound')}</button>
      </div>
      ${phon.example?`<p class="example-phonetic">${esc(phon.example)}</p>`:''}
      ${c.exampleEnglish?`<p class="quiet-example-meaning">${esc(c.exampleEnglish)}</p>`:''}
    </div>`:''}

    ${renderPronunciationDecoder(c)}

    <div class="rating-row">${[['Again',sched.again.label,'again'],['Hard',sched.hard.label,'hard'],['Good',sched.good.label,'good'],['Easy',sched.easy.label,'easy']].map(([label,sub,rate])=>`<button data-rate="${rate}" class="btn ${rate==='good'?'btn-primary':'btn-white'}">${label}<span>${sub}</span></button>`).join('')}</div>
  </div>`;

  return `<div class="review-layout">
    ${header}
    <div class="small muted mb">Card ${reviewSession.index+1} of ${all}</div>
    <div class="review-progress"><div style="width:${100*reviewSession.index/Math.max(all,1)}%"></div></div>
    ${revealed?answer:prompt}
  </div>`;
}
const reviewPage=simpleReviewPage;
function rateCard(level){const c=currentReviewCard();if(!c)return;applyCardRating(reviewSession,c,level);}
function getVocabPool(){
  let pool=state.cards.filter(c=>c.kind!=='speaking');
  if(vocabLessonFilter!=='All')pool=pool.filter(c=>c.lesson===vocabLessonFilter);
  if(vocabTopicFilter!=='All')pool=pool.filter(c=>c.topic===vocabTopicFilter);
  if(vocabGenderFilter==='tricky'){
    pool=pool.filter(c=>isTrickyCard(c));
  } else if(vocabGenderFilter==='m'||vocabGenderFilter==='f'){
    pool=pool.filter(c=>{
      const g=window.ParlezGender?window.ParlezGender.getCardGender(c):null;
      return g&&(g.gender===vocabGenderFilter||g.gender==='mf');
    });
  }
  if(vocabSearch){
    const q=textNormalized(vocabSearch);
    pool=pool.filter(c=>textNormalized(c.frenchAnswer).includes(q)||textNormalized(c.englishPrompt).includes(q)||textNormalized(c.topic).includes(q));
  }
  return pool;
}
function initVocabSession(ids, mode = 'srs', ignoreDailyCap = false){
  const pool = getVocabPool();
  const isSpecificFilter = ignoreDailyCap || vocabLessonFilter !== 'All' || vocabTopicFilter !== 'All' || vocabGenderFilter === 'tricky' || !!vocabSearch;
  const queue = ids && ids.length ? ids : buildSrsSessionQueue(pool, { mode, ignoreDailyCap: isSpecificFilter });
  promptPeeked = false;
  vocabSession={ids:queue,index:0,done:0,again:0,revealed:false,mode:mode};
}
function currentVocabCard(){
  if(!vocabSession||!vocabSession.ids.length)return null;
  const id=vocabSession.ids[vocabSession.index];
  return state.cards.find(c=>c.id===id)||null;
}
function rateVocabCard(level){
  const c=currentVocabCard();if(!c)return;
  applyCardRating(vocabSession,c,level);
}
function vocabCardSessionView(){
  const c=currentVocabCard(),all=vocabSession.ids.length;
  if(!c||vocabSession.index>=all){
    return `<div class="review-layout">
      <div class="review-top">
        <div><div class="eyebrow">VOCABULARY PRACTICE</div><h2>${all?'Session Complete!':'Deck Caught Up ✨'}</h2></div>
        <button class="btn btn-secondary btn-sm" data-action="exit-vocab-session">Back to Decks</button>
      </div>
      <div class="empty">
        <div class="empty-emoji">${all?'🎉':'✨'}</div>
        <h2>${all?'Bravo !':'All Caught Up!'}</h2>
        <p class="subline">${all?`You completed ${vocabSession.done} vocabulary flashcards. ${vocabSession.again?`${vocabSession.again} were re-tested until memorized.`:'All cards scheduled for future review.'}`:'All cards in this deck have been learned and are scheduled for future review. You can study them again or choose another deck.'}</p>
        <button class="btn btn-primary" data-action="restart-vocab-session">Study Due & New ${icon('arrow')}</button>
        <button class="btn btn-secondary" data-action="restart-vocab-session-all">Review All Cards in Deck</button>
        <button class="btn btn-white" data-action="exit-vocab-session">All Decks</button>
      </div>
    </div>`;
  }
  const picture=activeProfile().prefs.frontMode==='english'?`<div class="english-front">${esc(c.englishPrompt)}</div>`:visual(c);
  const phon=cardPhonetic(c);
  const mem=cardMemoryStatus(c);
  const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;
  const sched={again:calcNextSchedule(c,'again'),hard:calcNextSchedule(c,'hard'),good:calcNextSchedule(c,'good'),easy:calcNextSchedule(c,'easy')};

  const prompt=`<div class="review-card">
    <div class="review-scene">
      ${picture}
      <span class="corner">${esc(c.topic||'Vocab')}</span>
      ${window.ParlezGender?window.ParlezGender.frontPromptBadge(c):''}
      <span class="mem-badge card-corner-mem ${mem.badgeClass}">${mem.label}</span>
      <button class="round-btn quiet-dots-btn card-corner-dots" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      <button class="round-btn quiet-delete-btn card-corner-delete" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
    </div>
    ${renderFrontPromptArea(c)}
    <div class="simple-review-actions">
      <button class="btn btn-primary btn-lg" data-action="vocab-reveal">Reveal French ${icon('eye')}</button>
    </div>
  </div>`;

  const answer=`<div class="review-card quiet-card revealed ${gInfo?gInfo.cardClass:''}">
    <div class="quiet-card-top">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="small muted">Card ${vocabSession.index+1} of ${all} · ${esc(c.topic||'Vocab')}</span>
        <span class="mem-badge ${mem.badgeClass}">${mem.label}</span>
        ${gInfo?`<span class="gender-pill ${gInfo.pillClass}">${esc(gInfo.pillLabel)}</span>`:''}
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <button class="round-btn quiet-delete-btn" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
        <button class="round-btn quiet-dots-btn" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      </div>
    </div>

    <div class="answer quiet-answer-section">
      <h2 class="quiet-french-word">${window.ParlezGender?window.ParlezGender.formatAnswerHTML(c):esc(c.frenchAnswer)}</h2>
      ${phon.word?`<p class="word-phonetic">${esc(phon.word)}</p>`:''}
      <div class="quiet-english-meaning">${esc(c.englishPrompt)}</div>
      <div class="quiet-audio-row">
        <button class="btn btn-secondary btn-sm" type="button" data-action="say-vocab-answer" aria-label="Listen to French answer">${icon('sound')} Listen</button>
      </div>
    </div>

    ${c.frenchExample?`<div class="quiet-example-section">
      <div class="quiet-example-french-row">
        <p class="quiet-example-french" lang="fr">${window.ParlezGender?window.ParlezGender.highlightInlineArticles(c.frenchExample,gInfo):esc(c.frenchExample)}</p>
        <button class="round-btn btn-sm quiet-listen-sub" type="button" data-action="say-example" data-say="${esc(c.frenchExample)}" title="Listen to example sentence" aria-label="Listen to example">${icon('sound')}</button>
      </div>
      ${phon.example?`<p class="example-phonetic">${esc(phon.example)}</p>`:''}
      ${c.exampleEnglish?`<p class="quiet-example-meaning">${esc(c.exampleEnglish)}</p>`:''}
    </div>`:''}

    ${renderPronunciationDecoder(c)}

    <div class="rating-row">${[['Again',sched.again.label,'again'],['Hard',sched.hard.label,'hard'],['Good',sched.good.label,'good'],['Easy',sched.easy.label,'easy']].map(([label,sub,rate])=>`<button data-vocab-rate="${rate}" class="btn ${rate==='good'?'btn-primary':'btn-white'}">${label}<span>${sub}</span></button>`).join('')}</div>
  </div>`;

  return `<div class="review-layout">
    <div class="review-top">
      <div><div class="eyebrow">${esc(c.lesson||'A1.1 FLASHCARDS')}</div><h2>${esc(c.topic||'Vocabulary')}</h2></div>
      <button class="btn btn-white btn-sm" data-action="exit-vocab-session">Exit Deck ✕</button>
    </div>
    <div class="small muted mb">Card ${vocabSession.index+1} of ${all}</div>
    <div class="review-progress"><div style="width:${100*vocabSession.index/Math.max(all,1)}%"></div></div>
    ${vocabSession.revealed?answer:prompt}
  </div>`;
}
function vocabCatalogView(){
  const allCards=state.cards.filter(c=>c.kind!=='speaking');
  const distinctLessons=[
    'A1.1 · Séances 1–2',
    'A1.1 · Séances 3–4',
    'A1.1 · Séances 5–6',
    'A1.1 · Séances 7–8',
    'A1.1 · Séances 9–10',
    'A1.2 · Séances 1–2',
    'A1.2 · Séances 3–4',
    'A1.2 · Séances 5–6',
    'A1.2 · Séances 7–8',
    'A1.2 · Séances 9–10',
    'A1.2 · Marché & Resto',
    'A1.3 · Séances 1–2',
    'A1.3 · Séances 3–4',
    'A1.3 · Séances 5–6',
    Seances910.lesson
  ];
  const distinctTopics=['All',...new Set(allCards.map(c=>c.topic).filter(Boolean))];
  const pool=getVocabPool();
  const lessonDescriptions={
    [Seances910.lesson]:{title:'A1.3 · Séances 9–10 · Voyages et vacances',desc:'Aéroport, bagages, hébergement, visites et cartes postales.',icon:'✈️'},
    'A1.1 · Séances 1–2':{title:'Greetings, Politeness & Identity',desc:'Bonjour, bonsoir, enchanté, alphabet, spelling, politeness & questions.',icon:'👋'},
    'A1.1 · Séances 3–4':{title:'Tastes, Leisure & Hobbies',desc:'Aimer, détester, adorer, musique, lecture, sport, échecs, guitare & expressions.',icon:'🎨'},
    'A1.1 · Séances 5–6':{title:'Contact, Numbers & Living',desc:'Arobase (@), point, tiret, numéros de téléphone, soixante-dix, quatre-vingts, cent.',icon:'🔢'},
    'A1.1 · Séances 7–8':{title:'Questions & City Places',desc:'Qui, qu’est-ce que, où, quand, comment, combien, bibliothèque, quartier, mairie.',icon:'❓'},
    'A1.1 · Séances 9–10':{title:'Everyday Talk, Family & Professions',desc:'Quoi de neuf, train-train, parents, enfants, enseignant, médecin, avocat, architecte.',icon:'👨‍👩‍👧'},
    'A1.2 · Séances 1–2':{title:'Verbes en -ir & Sentiments',desc:'Finir, choisir, rougir, réfléchir, sortir, dormir, partir, se sentir bien & fatigué.',icon:'✨'},
    'A1.2 · Séances 3–4':{title:'Transports, Déplacements & Itinéraire',desc:'Bus, métro, tramway, vélo, monter, descendre, tourner à gauche/droite, tout droit.',icon:'🚇'},
    'A1.2 · Séances 5–6':{title:'Vêtements, Style & Les Trois Temps',desc:'Chemise, pantalon, robe, manteau, moufles, en train de, venir de, aller + inf.',icon:'🧣'},
    'A1.2 · Séances 7–8':{title:'Vie quotidienne, Corvées & Invitations',desc:'Se réveiller, se lever, faire les courses, la vaisselle, la lessive, ça te dit de... ?',icon:'☕'},
    'A1.2 · Séances 9–10':{title:'Logement, Vide-grenier, Prépositions & Passé Composé',desc:'Déménager, emménager, louer un T2, meubles, électroménager, sur/sous/devant/derrière & passé composé (avoir).',icon:'🏠'},
    'A1.2 · Marché & Resto':{title:'Au Marché & Au Restaurant',desc:'Qu’est-ce qu’il vous faudra, tomates, laitue, oignons, l’addition s’il vous plaît.',icon:'🥖'},
    'A1.3 · Séances 1–2':{title:'Voisinage, Règlements, Pannes, Maison d’Être & Se faire',desc:'Parties communes, ascenseur, plombier, serrurier, obligation/interdiction, Maison d’Être, pronominaux (se...) & se faire + infinitif.',icon:'🏢'},
    'A1.3 · Séances 3–4':{title:'Pronoms COD & COI, Accord Passé, Pharmacie & Loisirs',desc:'Pronoms directs et indirects (le/la/les, lui/leur), accord passé composé avec avoir, connaître vs savoir, armoire à pharmacie, salle de sport & parc de loisirs.',icon:'🎯'},
    'A1.3 · Séances 5–6':{title:'Santé, Symptômes, Pronoms Y & EN, Toniques & Expressions',desc:'Symptômes, médecin, ordonnance, médicaments, se faire mal à, pronom Y (lieu & à), pronom EN (quantité, partitif & de), pronoms toniques, humeurs & expressions familières.',icon:'🩺'}
  };
  const now = Date.now();
  const deckCardsHtml=distinctLessons.map(lessonKey=>{
    const cardsInLesson=allCards.filter(c=>c.lesson===lessonKey);
    const meta=lessonDescriptions[lessonKey]||{title:lessonKey,desc:'Classroom curriculum deck.',icon:'📖'};
    const remembered=cardsInLesson.filter(c=>progressFor(c).interval>=7).length;
    const pct=cardsInLesson.length?Math.round(100*remembered/cardsInLesson.length):0;
    const dueCount = cardsInLesson.filter(c => {
      const p = progressFor(c);
      return p.lastReviewed && p.reviews > 0 && p.interval > 0 && p.dueAt <= now;
    }).length;
    const learnCount = cardsInLesson.filter(c => {
      const p = progressFor(c);
      return p.reviews > 0 && p.interval === 0;
    }).length;
    const newCount = cardsInLesson.filter(c => {
      const p = progressFor(c);
      return !p.lastReviewed || p.reviews === 0;
    }).length;

    let srsPill = '';
    if (dueCount > 0) {
      srsPill = `<span class="mem-pill pill-due">🧠 ${dueCount} due</span>`;
    } else if (learnCount > 0) {
      srsPill = `<span class="mem-pill pill-new">🔄 ${learnCount} learning</span>`;
    } else if (newCount > 0) {
      srsPill = `<span class="mem-pill pill-new">🌱 ${newCount} new</span>`;
    } else {
      srsPill = `<span class="mem-pill pill-caughtup">✨ Caught up</span>`;
    }

    const actionText = (dueCount > 0 || learnCount > 0 || newCount > 0)
      ? `Study (${dueCount + learnCount + Math.min(newCount, 10)}) ${icon('arrow')}`
      : `Practice Deck ${icon('arrow')}`;

    return `<div class="panel vocab-deck-card">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
        <div style="font-size:32px">${meta.icon}</div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end">
          ${srsPill}
          <span class="meta">${cardsInLesson.length} cards</span>
        </div>
      </div>
      <h3 style="margin:12px 0 6px">${esc(meta.title)}</h3>
      <p class="small muted" style="margin:0 0 14px;line-height:1.5">${esc(meta.desc)}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span class="small muted" style="font-size:11px">Mastery: ${pct}%</span>
        <span class="small muted" style="font-size:11px">${remembered}/${cardsInLesson.length} learned</span>
      </div>
      <div class="progress-track" style="margin-bottom:16px"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-primary" style="flex:1" data-start-deck="${esc(lessonKey)}">${actionText}</button>
        <button class="btn btn-white btn-sm" data-filter-deck="${esc(lessonKey)}">Browse</button>
      </div>
      ${lessonKey===Seances910.lesson ? '<button class="btn btn-secondary btn-block" style="margin-top:8px" data-gt-section="s910" data-grammar-nav="study">Grammar &amp; writing</button>' : ''}
    </div>`;
  }).join('');
  return `<div>
    <div class="eyebrow">VOCABULARY FLASHCARDS · CLASS & ÉDITO</div>
    <h1>See it. Say it.</h1>
    <p class="header-desc">Direct visual recall without intermediate translation. Choose a classroom session or search for specific words.</p>
    <div class="library-toolbar">
      <div class="search-box">
        ${icon('search')}
        <input type="search" id="vocab-search-input" class="input" placeholder="Search vocabulary in French or English..." value="${esc(vocabSearch)}"/>
      </div>
      <select id="vocab-lesson-select" class="select" aria-label="Filter by lesson">
        <option value="All" ${vocabLessonFilter==='All'?'selected':''}>All Sessions (${allCards.length} cards)</option>
        ${distinctLessons.map(l=>`<option value="${esc(l)}" ${vocabLessonFilter===l?'selected':''}>${esc(l)}</option>`).join('')}
      </select>
      <select id="vocab-topic-select" class="select" aria-label="Filter by topic">
        ${distinctTopics.map(t=>`<option value="${esc(t)}" ${vocabTopicFilter===t?'selected':''}>${esc(t)}</option>`).join('')}
      </select>
      ${(vocabLessonFilter!=='All'||vocabTopicFilter!=='All'||vocabGenderFilter!=='All'||vocabSearch)?`<button class="btn btn-white btn-sm" data-action="reset-vocab-filter">Clear filters</button>`:''}
    </div>
    <div class="gender-filter-bar" role="group" aria-label="Filter by noun gender">
      <button type="button" class="gender-filter-btn ${vocabGenderFilter==='All'?'active':''}" data-gender-filter="All">All Words</button>
      <button type="button" class="gender-filter-btn gf-btn-m ${vocabGenderFilter==='m'?'active':''}" data-gender-filter="m">♂ Masculin (un / le)</button>
      <button type="button" class="gender-filter-btn gf-btn-f ${vocabGenderFilter==='f'?'active':''}" data-gender-filter="f">♀ Féminin (une / la)</button>
      <button type="button" class="gender-filter-btn ${vocabGenderFilter==='tricky'?'active':''}" data-gender-filter="tricky">⚡ Tricky Words (${trickyCards().length})</button>
      <button type="button" class="gender-filter-btn gf-btn-reflex ${vocabGenderFilter==='reflex'?'active':''}" data-gender-filter="reflex">🎨 Gender Reflex Quiz (un/le vs une/la)</button>
    </div>
    ${vocabGenderFilter==='reflex'&&window.ParlezGender?window.ParlezGender.renderReflexView():(vocabLessonFilter==='All'&&vocabTopicFilter==='All'&&vocabGenderFilter==='All'&&!vocabSearch)?`
      <div class="section-head" style="margin-top:10px">
        <h2>Classroom Curriculum Decks</h2>
        <button class="btn btn-secondary btn-sm" data-action="study-all-vocab">Study All (${allCards.length}) ${icon('arrow')}</button>
      </div>
      <div class="vocab-deck-grid">${deckCardsHtml}</div>
    `:`
      <div class="section-head" style="margin-top:10px">
        <h2>${pool.length} Cards Found</h2>
        <button class="btn btn-primary btn-sm" data-action="study-filtered-vocab">Study These ${pool.length} Cards ${icon('arrow')}</button>
      </div>
      <div class="library-grid">
        ${pool.map(c=>{const p=cardPhonetic(c);const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;return `<div class="lib-card hover-card">
          <div class="lib-scene">${visual(c)}</div>
          <div class="lib-content">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
              <span class="meta" style="margin:0">${esc(c.lesson||c.topic)}</span>
              ${gInfo?`<span class="gender-pill ${gInfo.pillClass}">${esc(gInfo.shortPill)}</span>`:''}
            </div>
            <h3>${window.ParlezGender?window.ParlezGender.formatAnswerHTML(c):esc(c.frenchAnswer)}</h3>
            ${p.word?`<p class="word-phonetic" style="margin:2px 0 6px;font-size:12.5px">${esc(p.word)}</p>`:''}
            <p>${esc(c.englishPrompt)}</p>
            ${c.frenchExample?`<div class="vocab-example"><p lang="fr">${esc(c.frenchExample)}</p>${p.example?`<p class="example-phonetic">${esc(p.example)}</p>`:''}${c.exampleEnglish?`<p class="example-meaning">${esc(c.exampleEnglish)}</p>`:''}</div>`:''}
            <div class="lib-footer">
              <button class="btn btn-secondary btn-sm" data-say-card="${esc(c.frenchAnswer)}">${icon('sound')} Listen</button>
              <button class="btn btn-white btn-sm" data-practice="${esc(c.id)}">Flashcard ${icon('arrow')}</button>
              <button class="round-btn quiet-delete-btn" type="button" style="margin-left:auto" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
            </div>
          </div>
        </div>`;}).join('')}
      </div>
    `}
  </div>`;
}
function vocabPage(){return vocabSession?vocabCardSessionView():vocabCatalogView();}
const grammarExercises=[
{group:'Futur proche',title:'An action about to happen',scene:'eat-before',prompt:'I am going to eat.',fill:'Je ___ manger.',answer:'vais',explain:'aller (present) + infinitive → Je vais manger.'},
{group:'Futur proche',title:'Going to work tomorrow',scene:'work-future',prompt:'Tomorrow I am going to work.',fill:'Demain, je ___ travailler.',answer:'vais',explain:'Future plan: je vais + infinitive.'},
{group:'Passé récent',title:'Just finished eating',scene:'eat-after',prompt:'I just ate.',fill:'Je ___ de manger.',answer:'viens',explain:'venir (present) + de + infinitive → Je viens de manger.'},
{group:'Présent continu',title:'Eating right now',scene:'eat-now',prompt:'I am eating right now.',fill:'Je ___ en train de manger.',answer:'suis',explain:'être (present) + en train de + infinitive.'},
{group:'Reflexive verbs',title:'Getting up in the morning',scene:'rise',prompt:'I get up.',fill:'Je ___ lève.',answer:'me',explain:'Use me before a reflexive verb with je.'},
{group:'Reflexive verbs',title:'Get dressed',scene:'dress',prompt:'I get dressed.',fill:'Je ___habille.',answer:"m’",explain:'Before a vowel: me → m’ (Je m’habille).'},
{group:'Negation',title:'Not going for a walk',scene:'no-walk',prompt:'I do not go for a walk.',fill:'Je ne me promène ___.',answer:'pas',explain:'ne + reflexive pronoun + verb + pas.'},
{group:'Adjectives',title:'Red party dress',scene:'red-dress',prompt:'She wears a beautiful red dress.',fill:'Elle porte une ___ robe rouge.',answer:'belle',explain:'Belle goes before the noun, rouge follows it.'},
{group:'Time',title:'Read the clock',scene:'clock-215',prompt:'Quarter past two.',fill:'Il est deux heures et ___.',answer:'quart',explain:'et quart = fifteen past the hour.'},
{group:'Weather',title:'Rainy weather',scene:'rain',prompt:'It is raining.',fill:'Il ___.',answer:'pleut',explain:'Weather verb: il pleut. Do not use il fait pleut.'},
{group:'Weather',title:'Sunny weather',scene:'sun',prompt:'It is sunny.',fill:'Il y a du ___.',answer:'soleil',explain:'Il y a + du + singular noun.'},
{group:'Functions',title:'Writing with a pen',scene:'write',prompt:'It is used for writing.',fill:'Ça sert ___ écrire.',answer:'à',explain:'Ça sert à + infinitive.'}
];
function getGrammarPool(){
  let pool=state.cards.filter(c=>c.kind==='grammar');
  if(grammarTopicFilter!=='All')pool=pool.filter(c=>c.topic===grammarTopicFilter);
  return pool;
}
function initGrammarSession(ids, mode = 'srs'){
  const pool = getGrammarPool();
  const queue = ids && ids.length ? ids : buildSrsSessionQueue(pool, { mode });
  promptPeeked = false;
  grammarSession={
    ids:queue,
    index:0,
    done:0,
    again:0,
    revealed:false,
    mode:mode
  };
}
function currentGrammarCard(){
  if(!grammarSession||!grammarSession.ids.length)return null;
  const id=grammarSession.ids[grammarSession.index];
  return state.cards.find(c=>c.id===id)||null;
}
function rateGrammarCard(level){
  const c=currentGrammarCard();if(!c)return;
  applyCardRating(grammarSession,c,level);
}
function grammarCardSessionView(){
  const c=currentGrammarCard(),all=grammarSession.ids.length;
  if(!c||grammarSession.index>=all){
    return `<div class="review-layout">
      <div class="review-top">
        <div><div class="eyebrow">GRAMMAR FLASHCARDS</div><h2>${all?'Session Complete!':'Rules Caught Up ✨'}</h2></div>
        <button class="btn btn-secondary btn-sm" data-action="exit-grammar-session">All Grammar Rules</button>
      </div>
      <div class="empty">
        <div class="empty-emoji">${all?'🎉':'✨'}</div>
        <h2>${all?'Bravo !':'All Caught Up!'}</h2>
        <p class="subline">${all?`You completed ${grammarSession.done} grammar rule flashcards. ${grammarSession.again?`${grammarSession.again} were re-tested until memorized.`:'All cards scheduled for future review.'}`:'All cards in this topic are scheduled for future review. You can review them again or choose another topic.'}</p>
        <button class="btn btn-primary" data-action="restart-grammar-session">Review Due & New ${icon('arrow')}</button>
        <button class="btn btn-secondary" data-action="restart-grammar-session-all">Review All Rules</button>
        <button class="btn btn-white" data-action="exit-grammar-session">Back to Rules</button>
      </div>
    </div>`;
  }
  const picture=activeProfile().prefs.frontMode==='english'?`<div class="english-front">${esc(c.englishPrompt)}</div>`:visual(c);
  const phon=cardPhonetic(c);
  const mem=cardMemoryStatus(c);
  const sched={again:calcNextSchedule(c,'again'),hard:calcNextSchedule(c,'hard'),good:calcNextSchedule(c,'good'),easy:calcNextSchedule(c,'easy')};

  const prompt=`<div class="review-card">
    <div class="review-scene">
      ${picture}
      <span class="corner">${esc(c.topic||'Grammar')}</span>
      <span class="mem-badge card-corner-mem ${mem.badgeClass}">${mem.label}</span>
      <button class="round-btn quiet-dots-btn card-corner-dots" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      <button class="round-btn quiet-delete-btn card-corner-delete" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
    </div>
    ${renderFrontPromptArea(c)}
    <div class="simple-review-actions">
      <button class="btn btn-primary btn-lg" data-action="grammar-reveal">Reveal Rule ${icon('eye')}</button>
    </div>
  </div>`;

  const answer=`<div class="review-card quiet-card revealed">
    <div class="quiet-card-top">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="small muted">Rule ${grammarSession.index+1} of ${all} · ${esc(c.topic||'Grammar')}</span>
        <span class="mem-badge ${mem.badgeClass}">${mem.label}</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <button class="round-btn quiet-delete-btn" type="button" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button>
        <button class="round-btn quiet-dots-btn" type="button" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details" title="More details">${icon('dots')}</button>
      </div>
    </div>

    <div class="answer quiet-answer-section">
      <div class="eyebrow" style="font-size:11px;letter-spacing:1px;margin-bottom:4px">RÈGLE DE GRAMMAIRE</div>
      <h2 class="quiet-french-word">${esc(c.frenchAnswer)}</h2>
      ${phon.word?`<p class="word-phonetic">${esc(phon.word)}</p>`:''}
      <div class="quiet-english-meaning">${esc(c.englishPrompt)}</div>
      <div class="quiet-audio-row">
        <button class="btn btn-secondary btn-sm" type="button" data-action="say-grammar-answer" aria-label="Listen to French answer">${icon('sound')} Listen</button>
        ${(()=>{
          const sKey = c.structureId || (window.ParlezCardStructureMap && window.ParlezCardStructureMap[c.id]);
          return sKey ? `<button type="button" class="btn btn-white btn-sm" onclick="window.openGrammarStructureModal('${esc(sKey)}')" style="font-size:12px;font-weight:700;padding:5px 10px;border-radius:10px;display:inline-flex;align-items:center;gap:5px;box-shadow:0 1px 3px rgba(0,0,0,0.05);">📊 View Detailed Table &amp; Traps</button>` : '';
        })()}
      </div>
    </div>

    ${c.frenchExample?`<div class="quiet-example-section">
      <div class="quiet-example-french-row">
        <p class="quiet-example-french" lang="fr">${esc(c.frenchExample)}</p>
        <button class="round-btn btn-sm quiet-listen-sub" type="button" data-action="say-example" data-say="${esc(c.frenchExample)}" title="Listen to example sentence" aria-label="Listen to example">${icon('sound')}</button>
      </div>
      ${phon.example?`<p class="example-phonetic">${esc(phon.example)}</p>`:''}
      ${c.exampleEnglish?`<p class="quiet-example-meaning">${esc(c.exampleEnglish)}</p>`:''}
    </div>`:''}

    ${renderPronunciationDecoder(c)}

    <div class="rating-row">${[['Again',sched.again.label,'again'],['Hard',sched.hard.label,'hard'],['Good',sched.good.label,'good'],['Easy',sched.easy.label,'easy']].map(([label,sub,rate])=>`<button data-grammar-rate="${rate}" class="btn ${rate==='good'?'btn-primary':'btn-white'}">${label}<span>${sub}</span></button>`).join('')}</div>
  </div>`;

  return `<div class="review-layout">
    <div class="review-top">
      <div><div class="eyebrow">${esc(c.lesson||'GRAMMAR RULE')}</div><h2>${esc(c.topic||'Grammar')}</h2></div>
      <button class="btn btn-white btn-sm" data-action="exit-grammar-session">Exit Deck ✕</button>
    </div>
    <div class="small muted mb">Rule ${grammarSession.index+1} of ${all}</div>
    <div class="review-progress"><div style="width:${100*grammarSession.index/Math.max(all,1)}%"></div></div>
    ${grammarSession.revealed?answer:prompt}
  </div>`;
}
function grammarFlashcardsView(){
  const allGrammar=state.cards.filter(c=>c.kind==='grammar');
  const distinctTopics=['All',...new Set(allGrammar.map(c=>c.topic).filter(Boolean))];
  const pool=getGrammarPool();
  return `<div>
    <div class="library-toolbar" style="margin-top:10px">
      <div class="tabline" style="margin:0;flex-wrap:wrap">
        ${distinctTopics.map(t=>`<button class="chip ${grammarTopicFilter===t?'active':''}" data-grammar-topic="${esc(t)}">${esc(t)}</button>`).join('')}
      </div>
      <button class="btn btn-primary btn-sm" data-action="study-grammar-pool">Study ${pool.length} Cards ${icon('arrow')}</button>
    </div>
    <div class="library-grid" style="margin-top:16px">
      ${pool.map(c=>`<div class="lib-card hover-card">
        <div class="lib-scene">${visual(c)}</div>
        <div class="lib-content">
          <span class="meta">${esc(c.topic)}</span>
          <h3>${esc(c.frenchAnswer)}</h3>
          <p>${esc(c.englishPrompt)}</p>
          ${c.frenchExample?`<div class="vocab-example"><p lang="fr">${esc(c.frenchExample)}</p>${(c.examplePhonetic||window.ParlezPhonetics?.[c.frenchExample])?`<p class="example-phonetic">${esc(c.examplePhonetic||window.ParlezPhonetics[c.frenchExample])}</p>`:''}${c.exampleEnglish?`<p class="example-meaning">${esc(c.exampleEnglish)}</p>`:''}</div>`:''}
          ${c.grammarNote?`<div class="vocab-note" style="margin-top:8px"><small>${esc(c.grammarNote)}</small></div>`:''}
          <div class="lib-footer">
            <button class="btn btn-secondary btn-sm" data-say-card="${esc(c.frenchExample||c.frenchAnswer)}">${icon('sound')} Listen</button>
            ${(()=>{
              const sKey = c.structureId || (window.ParlezCardStructureMap && window.ParlezCardStructureMap[c.id]);
              return sKey ? `<button type="button" class="btn btn-white btn-sm" onclick="window.openGrammarStructureModal('${esc(sKey)}')" style="font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:8px;">📊 Table</button>` : '';
            })()}
            <button class="btn btn-white btn-sm" data-practice="${esc(c.id)}">Flashcard ${icon('arrow')}</button>
          </div>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}
function getDrillVerbs(){
  const all = window.ParlezVerbConjugations?.verbs || [];
  if(drillGroupFilter === 'all') return all;
  return all.filter(v => v.groupCode === drillGroupFilter);
}

function getCurrentDrillVerb(){
  const list = getDrillVerbs();
  if(!list.length) return (window.ParlezVerbConjugations?.verbs || [])[0];
  return list.find(v => v.id === drillVerbId) || list[0];
}

function getActiveDrillPronounKey(verb){
  if(drillPronounKey === 'random') return 'je';
  return drillPronounKey;
}

function conjugationDrillPage(){
  const allVerbs = window.ParlezVerbConjugations?.verbs || [];
  const groups = [
    { code: 'all', name: `All (${allVerbs.length})` },
    { code: '1', name: '1er (-er)' },
    { code: '2', name: '2e (-ir)' },
    { code: '3', name: '3e (irrég.)' }
  ];
  const pronouns = window.ParlezVerbConjugations?.pronouns || [
    { key: 'je', label: 'Je / J’' },
    { key: 'tu', label: 'Tu' },
    { key: 'il', label: 'Il / Elle / On' },
    { key: 'nous', label: 'Nous' },
    { key: 'vous', label: 'Vous' },
    { key: 'ils', label: 'Ils / Elles' }
  ];

  const filteredVerbs = getDrillVerbs();
  const verb = getCurrentDrillVerb();
  if(!verb) return '<div class="empty"><h3>Verb database loading...</h3></div>';

  drillVerbId = verb.id;
  const activePronoun = getActiveDrillPronounKey(verb);
  const sentenceData = verb.sentences?.[activePronoun] || verb.sentences?.je || {
    pronoun: 'Je',
    sentence: verb.infinitive,
    blank: 'Je _____ ...',
    english: verb.english
  };
  const conjugatedForm = verb.conjugation?.[activePronoun] || '';

  const blankSentence = sentenceData.blank;
  const revealedSentence = sentenceData.blank.replace('_____', `<strong class="drill-highlight">${esc(conjugatedForm)}</strong>`);

  const pronounRowData = [
    { key: 'je', pronoun: (verb.infinitive.match(/^[aeiouh]/i) ? "j’" : "je"), form: verb.conjugation.je },
    { key: 'tu', pronoun: "tu", form: verb.conjugation.tu },
    { key: 'il', pronoun: "il / elle / on", form: verb.conjugation.il },
    { key: 'nous', pronoun: "nous", form: verb.conjugation.nous },
    { key: 'vous', pronoun: "vous", form: verb.conjugation.vous },
    { key: 'ils', pronoun: "ils / elles", form: verb.conjugation.ils }
  ];

  return `<div class="drill-page">
    <div class="drill-controls-panel">
      <div class="tabline" style="margin:0 0 6px;flex-wrap:wrap;gap:5px">
        ${groups.map(g => `<button class="chip ${drillGroupFilter === g.code ? 'active' : ''}" data-drill-group="${esc(g.code)}">${esc(g.name)}</button>`).join('')}
      </div>

      <div class="drill-selector-row">
        <div class="field drill-field-verb">
          <label for="drill-verb-select" class="small muted" style="margin-bottom:2px">Verb (${filteredVerbs.length})</label>
          <div style="display:flex;gap:4px;align-items:center">
            <select id="drill-verb-select" class="select" aria-label="Select verb" style="flex:1;min-width:0">
              ${filteredVerbs.map(v => `<option value="${esc(v.id)}" ${v.id === verb.id ? 'selected' : ''}>${esc(v.infinitive)} · ${esc(v.english)}</option>`).join('')}
            </select>
            <button class="round-btn btn-sm" data-action="drill-random-verb" title="Pick random verb" aria-label="Random verb" style="width:38px;height:38px;flex-shrink:0">
              🎲
            </button>
          </div>
        </div>

        <div class="field drill-field-pronoun">
          <label for="drill-pronoun-select" class="small muted" style="margin-bottom:2px">Pronoun</label>
          <select id="drill-pronoun-select" class="select" aria-label="Select pronoun" style="min-width:0">
            ${pronouns.map(p => `<option value="${esc(p.key)}" ${drillPronounKey === p.key ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="review-card drill-card ${drillRevealed ? 'revealed' : ''}" style="margin-top:10px">
      <div class="drill-card-header">
        <span class="badge" style="background:#efeafb;color:var(--primary);font-weight:700">${esc(verb.group)}</span>
        <span class="mini-step">${esc(verb.english)}</span>
        <span class="corner" style="position:static;margin-left:auto">${esc(sentenceData.pronoun)}</span>
      </div>

      <div class="review-scene prompt-scene" style="margin-top:8px">
        ${sceneSVG(verb.scene)}
        <span class="corner">${esc(verb.infinitive)}</span>
      </div>

      <div class="drill-sentence-box ${drillRevealed ? 'revealed' : ''}">
        <div class="drill-verb-infinitive-pill">
          Infinitive: <strong>${esc(verb.infinitive)}</strong>
        </div>
        <p class="drill-sentence" lang="fr">
          ${drillRevealed ? revealedSentence : esc(blankSentence)}
        </p>
        ${drillRevealed && (sentenceData.phonetic || window.ParlezPhonetics?.[sentenceData.sentence]) ? `<p class="drill-sentence-phonetic">${esc(sentenceData.phonetic || window.ParlezPhonetics[sentenceData.sentence])}</p>` : ''}
        <p class="drill-sentence-english">
          ${esc(sentenceData.english)}
        </p>
      </div>

      ${!drillRevealed ? `
        <div style="text-align:center;margin:12px 0 16px">
          <p class="small muted" style="margin:0 0 14px">
            🗣️ <strong>Say the sentence out loud</strong> with the correct verb form before revealing!
          </p>
          <button class="btn btn-primary btn-lg" style="width:100%" data-action="drill-reveal">
            ${icon('eye')} Reveal Answer & Structure
          </button>
        </div>
      ` : `
        <div class="drill-audio-actions">
          <button class="btn btn-secondary btn-sm" data-action="drill-listen-sentence">
            ${icon('sound')} Listen to sentence
          </button>
          <button class="btn btn-white btn-sm" data-action="drill-listen-verb">
            ${icon('sound')} Verb only (<strong>${esc(conjugatedForm)}</strong>)
          </button>
        </div>

        <div class="drill-paradigm-card">
          <div class="drill-paradigm-header">
            <div>
              <span class="eyebrow" style="margin:0">CONJUGATION STRUCTURE · PRÉSENT</span>
              <div style="font-weight:700;font-size:16px;color:var(--text);margin-top:2px">
                ${esc(verb.infinitive)} <span class="muted small font-normal">(${esc(verb.group)})</span>
              </div>
            </div>
            <span class="meta">${esc(verb.english)}</span>
          </div>

          <div class="drill-paradigm-grid">
            ${pronounRowData.map(row => {
              const isTarget = activePronoun === row.key;
              return `<div class="drill-paradigm-row ${isTarget ? 'active-target-row' : ''}">
                <span class="drill-pronoun">${esc(row.pronoun)}</span>
                <span class="drill-verb-form">
                  <strong>${esc(row.form)}</strong>
                </span>
                <button class="round-btn btn-sm" data-say-drill="${esc(row.pronoun)} ${esc(row.form)}" title="Pronounce ${esc(row.pronoun)} ${esc(row.form)}" aria-label="Listen">
                  ${icon('sound')}
                </button>
              </div>`;
            }).join('')}
          </div>

          ${verb.rule ? `<div class="drill-rule-footer">
            <small>💡 <strong>Structure rule:</strong> ${esc(verb.rule)}</small>
          </div>` : ''}
        </div>

        <div class="drill-action-row">
          <button class="btn btn-primary" data-action="drill-next-pronoun">
            Next Pronoun ${icon('arrow')}
          </button>
          <button class="btn btn-secondary" data-action="drill-next-verb">
            Next Verb ${icon('arrow')}
          </button>
          <button class="btn btn-white" data-action="drill-retry">
            Hide Answer
          </button>
        </div>
      `}
    </div>
  </div>`;
}

function grammarPage(){
  return `<div>
    ${grammarSession?'':`<div class="tabline" style="margin-bottom:12px;flex-wrap:wrap;gap:6px">
      <button class="chip ${grammarSubView==='challenge'?'active':''}" data-grammar-subview="challenge">🗂️ Grammar Flashcards</button>
      <button class="chip ${grammarSubView==='study'?'active':''}" data-grammar-subview="study">📚 Grammar Tables &amp; Rules</button>
      <button class="chip ${grammarSubView==='drills'?'active':''}" data-grammar-subview="drills">🧩 Verb Drills</button>
      <button class="chip ${grammarSubView==='game'?'active':''}" data-grammar-subview="game">🎮 Verb Game</button>
      <button class="chip ${grammarSubView==='cards'?'active':''}" data-grammar-subview="cards">📖 Rule Cards</button>
    </div>`}
    ${grammarSubView==='study'&&window.ParlezGrammarTables?window.ParlezGrammarTables.page():(grammarSubView==='challenge'&&window.ParlezChallenge?window.ParlezChallenge.page():(grammarSubView==='game'?window.ParlezGrammarGame.page():(grammarSubView==='drills'?conjugationDrillPage():(grammarSession?grammarCardSessionView():grammarFlashcardsView()))))}
  </div>`;
}
function grammarPracticePage(){let groups=['All',...new Set(grammarExercises.map(g=>g.group))],filtered=grammarExercises.filter(g=>gramTab==='All'||g.group===gramTab);return `<div><div class="eyebrow">LEARN BY DOING</div><h2>Other practice</h2><div class="tabline">${groups.map(t=>`<button class="chip ${t===gramTab?'active':''}" data-gramtab="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="exercise">${filtered.map((g,i)=>`<div class="exercise-card"><div class="review-scene">${sceneSVG(g.scene)}<span class="corner">${esc(g.group)}</span></div><h3 style="margin:17px 0 5px">${esc(g.title)}</h3><div class="small muted" style="margin-bottom:8px">${esc(g.prompt)}</div><p style="font-weight:600">${esc(g.fill)}</p><div class="field"><label for="gr-${grammarExercises.indexOf(g)}">Fill the blank</label><input class="input" id="gr-${grammarExercises.indexOf(g)}" data-grammar-input="${grammarExercises.indexOf(g)}" placeholder="Type the missing word" autocomplete="off"/></div><button class="btn btn-secondary" data-check-grammar="${grammarExercises.indexOf(g)}">Check answer</button><div id="res-${grammarExercises.indexOf(g)}"></div></div>`).join('')}</div></div>`;}
const speakExercises=[
{scene:'morning',title:'Morning routine',optional:'Describe two things you do in the morning.',suggested:'Le matin, je me réveille à sept heures. Ensuite, je prends mon petit-déjeuner.',tip:'Use sequence words: ensuite, puis, après.'},
{scene:'sport',title:'Getting ready for sport',optional:'What are you wearing to exercise?',suggested:'Je porte un tee-shirt, un short et des baskets.',tip:'Use porter + clothes.'},
{scene:'rain',title:'Describe the weather',optional:'Look outside. What is the weather like?',suggested:'Aujourd’hui, il pleut et il y a des nuages.',tip:'Mix il pleut with il y a + noun.'},
{scene:'cold',title:'Cold morning',optional:'What is the weather and what will you wear?',suggested:'Il fait froid. Je vais mettre un bonnet et une écharpe.',tip:'Use il fait and je vais + infinitive.'},
{scene:'cinema',title:'Evening plans',optional:'Tell a friend what you are going to do tonight.',suggested:'Ce soir, je vais aller au cinéma avec mes amis.',tip:'Future proche: je vais + infinitive.'},
{scene:'plants',title:'Your responsibilities',optional:'Talk about taking care of plants.',suggested:'Je m’occupe de mes plantes le week-end.',tip:'S’occuper de quelque chose.'},
{scene:'clock-230',title:'Tell the time',optional:'Say the time shown on the clock.',suggested:'Il est deux heures et demie.',tip:'et demie = half past.'},
{scene:'eat-after',title:'Something that just happened',optional:'Say that you have just eaten.',suggested:'Je viens de manger.',tip:'Passé récent: je viens de + infinitive.'}
];
function speakPage(){const g=speakExercises[speakAt % speakExercises.length];return `<div class="speaking-box"><div class="eyebrow">PRACTICE YOUR VOICE</div><h1>Real-life moments.</h1><p class="header-desc">Imagine yourself in the scene. Say a response out loud, then optionally type it. You're not being automatically graded.</p><div class="review-top"><span class="small muted">Scene ${speakAt+1} / ${speakExercises.length}</span><span class="mini-step">SPEAK FIRST</span></div><div class="review-card"><div class="review-scene prompt-scene">${sceneSVG(g.scene)}<span class="corner">${esc(g.title)}</span></div><div class="field"><label for="speaking-answer">Draft your answer (optional)</label><textarea id="speaking-answer" class="textarea" rows="3" placeholder="Try saying it aloud first...">${esc(speakResponse)}</textarea></div><p class="small muted">${esc(g.optional)}</p>${!speakShown?`<div class="tabline"><button class="btn btn-primary" data-action="speak-reveal">Show example answer ${icon('eye')}</button></div>`:`<div class="answer"><div class="eyebrow">ONE NATURAL RESPONSE</div><h2 style="font-size:22px">${esc(g.suggested)}</h2><p class="mini">${esc(g.tip)}</p><button class="btn btn-secondary" data-action="speech-example">${icon('sound')} Listen to example</button></div><div class="rating-row" style="grid-template-columns:1fr 1fr"><button class="btn btn-white" data-action="speak-retry">Practice again</button><button class="btn btn-primary" data-action="speak-done">I said it ${icon('check')}</button></div>`}</div><div class="notice">${icon('info')} This mode offers model answers for self-practice. It does not pretend to recognize or assess your pronunciation. You can request more complex speaking feedback later.</div></div>`;}
function libCards(){return state.cards.filter(c=>(libTopic==='All'||c.topic===libTopic)&&(libType==='All'||c.kind===libType)&&[c.frenchAnswer,c.englishPrompt,c.topic,c.frenchExample].some(v=>textNormalized(v).includes(textNormalized(libSearch))));}
function libraryPage(){const cs=libCards();return `<div><div class="eyebrow">YOUR LEARNING LIBRARY</div><h1>Every idea has a picture.</h1><p class="header-desc">Browse your visual cards, change the illustrations, and add your own daily-life scenes. All edits are saved locally.</p><div class="library-toolbar"><div class="search-box">${icon('search')}<input class="input" placeholder="Find a concept or French expression..." id="lib-search" value="${esc(libSearch)}"/></div><select id="lib-topic" class="select" aria-label="Filter by topic"><option>All</option>${[...new Set(state.cards.map(c=>c.topic))].map(t=>`<option ${libTopic===t?'selected':''}>${esc(t)}</option>`).join('')}</select><select id="lib-type" class="select" aria-label="Filter by card type">${['All','vocab','action','sentence','grammar','speaking'].map(t=>`<option ${libType===t?'selected':''}>${esc(t)}</option>`).join('')}</select><button class="btn btn-primary" data-action="add-card">${icon('plus')} Add card</button></div><p class="small muted">${cs.length} cards · Pictures are the default prompt</p><div class="library-grid">${cs.map(c=>{const p=cardPhonetic(c);const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;return `<div class="lib-card hover-card"><div class="lib-scene">${visual(c)}</div><div class="lib-content"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px"><span class="meta" style="margin:0">${esc(c.topic)}</span>${gInfo?`<span class="gender-pill ${gInfo.pillClass}">${esc(gInfo.shortPill)}</span>`:''}</div><h3>${window.ParlezGender?window.ParlezGender.formatAnswerHTML(c):esc(c.frenchAnswer)}</h3>${p.word?`<p class="word-phonetic" style="margin:2px 0 6px;font-size:12.5px">${esc(p.word)}</p>`:''}<p>${esc(c.englishPrompt)}</p>${c.frenchExample?`<div class="vocab-example"><p lang="fr">${esc(c.frenchExample)}</p>${p.example?`<p class="example-phonetic">${esc(p.example)}</p>`:''}${c.exampleEnglish?`<p class="example-meaning">${esc(c.exampleEnglish)}</p>`:''}</div>`:''}<div class="lib-footer"><button class="btn btn-secondary" data-edit="${esc(c.id)}">${icon('edit')} Edit</button><button class="btn btn-white" data-practice="${esc(c.id)}">Practice ${icon('arrow')}</button><button class="round-btn quiet-delete-btn" type="button" style="margin-left:auto" data-action="delete-card" data-card-id="${esc(c.id)}" aria-label="Remove card from deck" title="Remove card from deck">${icon('trash')}</button></div></div></div>`;}).join('')}</div>${cs.length?'':`<div class="empty"><h3>No matching cards</h3><p>Adjust filters or add a new card.</p></div>`}</div>`;}
function settingsPage(){const p=activeProfile();const dn=Number(p.prefs?.dailyNew)||10;const tr=Number(p.prefs?.targetRetention)||0.90;const delCount=(state.deletedCardIds||[]).length;return `<div><div class="eyebrow">YOUR APP, YOUR RULES</div><h1>Settings & backups.</h1><p class="header-desc">Visual French practice works offline after installation. Each learner has independent progress saved on this device only; there is no cross-device synchronization.</p><div class="settings-grid"><div class="panel"><h3>Study profiles</h3><p>Each learner has separate reviews, streaks, grammar and speaking history. Everyone shares one vocabulary library.</p><p class="mini-step">Studying as: ${esc(p.name)}</p><div style="margin-top:17px"><button class="btn btn-primary" data-action="open-profiles">${icon("plus")} Manage profiles</button></div></div><div class="panel"><h3>Flashcard front & FSRS Memory</h3><p>Choose what appears before you reveal French, how many new cards to introduce per day, and your FSRS recall target.</p><div class="field"><label for="front-mode">Card prompt mode</label><select id="front-mode" class="select"><option value="visual" ${p.prefs.frontMode==='visual'?'selected':''}>Picture only (recommended)</option><option value="english" ${p.prefs.frontMode==='english'?'selected':''}>English prompt</option><option value="mixed" ${p.prefs.frontMode==='mixed'?'selected':''}>Picture + English</option></select></div><div class="field" style="margin-top:10px"><label for="daily-new-select">Daily new cards limit (${newCardsIntroducedToday()}/${dailyNewCap()} used today)</label><select id="daily-new-select" class="select">${[5,8,10,15,20,30].map(n=>`<option value="${n}" ${dn===n?'selected':''}>${n} new cards / day${n===10?' (recommended)':''}</option>`).join('')}</select></div><div class="field" style="margin-top:10px"><label for="target-retention-select">FSRS target retention</label><select id="target-retention-select" class="select"><option value="0.85" ${Math.abs(tr-0.85)<0.02?'selected':''}>85% recall · Relaxed (fewer reviews)</option><option value="0.90" ${Math.abs(tr-0.90)<0.02?'selected':''}>90% recall · Optimal (recommended)</option><option value="0.95" ${Math.abs(tr-0.95)<0.02?'selected':''}>95% recall · Intensive (shorter gaps)</option></select></div></div><div class="panel"><h3>Backup your progress</h3><p>Download a complete backup of your shared cards, uploaded pictures and every learner profile with its own study history. Importing a backup replaces all existing local profiles on that device.</p><button class="btn btn-primary" data-action="export-json">${icon('download')} Export backup</button> <button class="btn btn-white" data-action="import-json">${icon('upload')} Import backup</button><input id="import-input" type="file" accept="application/json,.json" hidden/></div><div class="panel"><h3>Pronunciation & Sound</h3><p>Parlez uses your device’s built-in French speech synthesizer. Audio works offline.</p><div style="margin:12px 0;padding:10px 12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-size:13px"><div><b>Voice engine:</b> <span>${esc(window.ParlezAudio?window.ParlezAudio.getStatus().voiceName:'System French')}</span></div><div style="margin-top:4px;color:#64748b;font-size:12px">French voices detected: <b>${window.ParlezAudio?window.ParlezAudio.getStatus().frenchVoicesCount:0}</b></div></div><button class="btn btn-primary" type="button" data-action="test-sound">${icon('sound')} Test French Audio</button><div class="small muted" style="margin-top:10px;line-height:1.4"><b>iPhone users:</b> If sound is silent, your phone’s physical <b>Silent / Ring switch</b> on the side (or Action button / Silent Mode) must be turned <b>OFF</b> (ring mode). Also check media volume.</div></div><div class="panel"><h3>Add to your iPhone & Updates</h3><p>Open in Safari → Share → Add to Home Screen. Tap below anytime to pull the latest illustrations and app features while keeping all your study progress safe.</p><button class="btn btn-secondary" type="button" data-action="force-app-update">🔄 Update App (Keep Progress)</button></div><div class="panel"><h3>Data controls</h3><p><b>${state.cards.length}</b> cards · <b>${p.history.length}</b> reviews · <b>${p.speakingHistory.length}</b> speaking attempts.${delCount?` · <b>${delCount}</b> removed`:''}</p><button class="btn btn-white" data-action="export-csv">${icon('download')} Export cards CSV</button>${delCount?` <button class="btn btn-white" style="margin-top:8px" data-action="restore-deleted-cards">↩️ Restore ${delCount} removed ${delCount===1?'card':'cards'}</button>`:''} <button class="btn btn-danger" style="margin-top:12px" data-action="reset-data">${icon('trash')} Reset entire app</button></div></div><div class="notice">${icon('info')} Important: all profiles are stored only in this browser. Different phones do not synchronize. Clearing Safari data removes all local profiles and your edited cards. Export a full JSON backup regularly.</div></div>`;}
function cardModal(c){modalOpen=true;editId=c?.id||null;editScene=c?.scene||'wake';editImage=c?.customImage||null;const sceneKeys=['wake','rise','brush','shower','dress','hair','walk','bedtime','sleep','breakfast','makebed','dishes','plants','work','coffee','bike','hat','scarf','dressobj','shoes','shirt','pants','skirt','socks','gloves','red-dress','rain','snow','sun','wind','clouds','cold','hot','write','eat-before','eat-now','eat-after','clock-215','clock-230','clock-245','sport','cinema','mexican-film'];const fields=[['frenchAnswer','French word or expression','e.g. une écharpe'],['englishPrompt','English meaning','e.g. a scarf'],['frenchExample','Simple example in French','e.g. Je porte une écharpe.'],['exampleEnglish','Example in English','e.g. I wear a scarf.']];const f=(key,title,placeholder)=>`<div class="field"><label for="ed-${key}">${title}</label><input class="input" id="ed-${key}" value="${esc(c?.[key]||'')}" placeholder="${esc(placeholder)}" ${key==='frenchAnswer'?'required':''}/></div>`;const html=`<div class="modal-backdrop" id="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="${c?'Edit':'Add'} card"><div class="modal-header"><h2>${c?'Edit your card':'Create a new card'}</h2><button class="round-btn" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button></div><div class="field-row"><div class="field"><label for="ed-topic">Topic</label><input class="input" id="ed-topic" value="${esc(c?.topic||'My own cards')}"/></div><div class="field"><label for="ed-kind">Card type</label><select class="select" id="ed-kind">${['vocab','action','sentence','grammar','speaking'].map(t=>`<option ${c?.kind===t?'selected':''}>${t}</option>`).join('')}</select></div></div><div class="field"><label>Choose a picture for the FRONT</label><div class="image-chooser">${sceneKeys.map(key=>`<button class="${editScene===key?'selected':''}" data-choose-scene="${key}" title="${key}">${sceneSVG(key)}<span>${key.replace(/-/g,' ')}</span></button>`).join('')}</div><small style="margin-top:5px">Pick an illustration or upload a photo below.</small></div><div class="field"><label for="own-image">Upload your own image (optional)</label><input id="own-image" type="file" accept="image/*" class="input"/><small>Images are compressed on your device to fit local storage. A custom image replaces the illustration.</small></div><div id="uploaded-preview">${editImage?`<img alt="User image" src="${esc(editImage)}" style="max-height:110px;max-width:160px;border-radius:10px"/> <button class="btn btn-white" data-action="clear-upload">Remove image</button>`:''}</div>${fields.map(x=>f(...x)).join('')}<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px">${c?`<button class="btn btn-danger" data-action="delete-card" data-card-id="${esc(c.id)}">${icon('trash')} Delete</button>`:'<span></span>'}<div style="display:flex;gap:9px"><button class="btn btn-white" data-action="close-modal">Cancel</button><button class="btn btn-primary" data-action="save-card">${icon('check')} Save card</button></div></div></div></div>`;document.body.insertAdjacentHTML('beforeend',html);}
function modalClose(){document.querySelector('#modal-backdrop')?.remove();modalOpen=false;}
function cardDetailsModal(c){
  if(!c)return;
  modalClose();
  modalOpen=true;
  const phon=cardPhonetic(c);
  const p=progressFor(c);
  const mem=cardMemoryStatus(c);
  const now=Date.now();
  let dueText='Not yet studied';
  if(p.lastReviewed && p.reviews > 0){
    if(p.interval === 0) dueText = 'In learning (< 10 min)';
    else if(!p.dueAt || p.dueAt <= now) dueText = 'Due right now';
    else {
      const d = Math.max(1, Math.ceil((p.dueAt - now)/86400000));
      const dateStr = new Date(p.dueAt).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
      dueText = `In ${d} ${d===1?'day':'days'} (${dateStr})`;
    }
  }

  const html=`<div class="modal-backdrop" id="modal-backdrop">
    <div class="modal card-details-modal" role="dialog" aria-modal="true" aria-label="Card Details: ${esc(c.frenchAnswer)}">
      <div class="modal-header">
        <div>
          <div class="eyebrow">${esc(c.topic||'VOCABULARY')}${c.lesson?` · ${esc(c.lesson)}`:''}</div>
          <h2 style="margin-top:4px">${esc(c.frenchAnswer)}</h2>
        </div>
        <button class="round-btn" type="button" data-action="close-modal" aria-label="Close details">${icon('close')}</button>
      </div>

      <div class="card-details-scene">
        ${visual(c)}
      </div>

      <div class="card-details-content">
        <div class="card-details-box" style="background:#f8f7fd;border:1px solid #e7e2f5">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="small muted" style="font-weight:700;color:var(--purple,#5d4ea8)">FSRS Memory Model · Scientific Spaced Repetition (SM-2)</span>
            <span class="mem-badge ${mem.badgeClass}">${mem.label}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;font-size:12.5px">
            <div><span class="muted">Interval:</span> <b>${p.interval ? (p.interval === 1 ? '1 day' : p.interval + ' days') : (p.reviews ? '< 10 min' : '0 days (New)')}</b></div>
            <div><span class="muted">Stability (S):</span> <b>${p.stability ? p.stability + ' days' : (p.interval ? p.interval + ' days' : '—')}</b></div>
            <div><span class="muted">Retrievability (R):</span> <b>${cardRetrievabilityPct(c)!==null ? cardRetrievabilityPct(c)+'%' : '—'}</b></div>
            <div><span class="muted">Difficulty (D):</span> <b>${p.difficulty ? Number(p.difficulty).toFixed(1)+' / 10' : '4.9 / 10'}</b></div>
            <div><span class="muted">Ease Factor:</span> <b>${Math.round((p.ease||2.5)*100)}%</b></div>
            <div><span class="muted">Reviews / Lapses:</span> <b>${p.reviews||0} · ${p.lapses||0} lapses</b></div>
            <div style="grid-column:1 / -1"><span class="muted">Next Review:</span> <b>${dueText}</b></div>
          </div>
        </div>

        <div class="card-details-row">
          <div style="flex:1">
            <span class="small muted">English meaning</span>
            <div style="font-size:16px;font-weight:600;color:var(--text,#2d263b);margin-top:2px">${esc(c.englishPrompt)}</div>
            ${phon.word?`<p class="word-phonetic" style="margin:6px 0 0">${esc(phon.word)}</p>`:''}
          </div>
          <button class="btn btn-secondary btn-sm" type="button" data-action="say-card-details" data-say="${esc(c.frenchAnswer)}" aria-label="Listen to word">${icon('sound')} Listen</button>
        </div>

        ${c.frenchExample?`<div class="card-details-box">
          <span class="small muted">Example sentence</span>
          <div class="card-details-example-fr" lang="fr">
            <span>${esc(c.frenchExample)}</span>
            <button class="round-btn btn-sm" type="button" data-action="say-card-details" data-say="${esc(c.frenchExample)}" aria-label="Listen to example">${icon('sound')}</button>
          </div>
          ${phon.example?`<p class="example-phonetic" style="margin:4px 0 0">${esc(phon.example)}</p>`:''}
          ${c.exampleEnglish?`<p class="small muted" style="margin:4px 0 0">${esc(c.exampleEnglish)}</p>`:''}
        </div>`:''}

        ${(()=>{const gInfo=window.ParlezGender?window.ParlezGender.getCardGender(c):null;return gInfo?`<div class="card-details-box gender-details-box ${gInfo.pillClass}" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="small" style="font-weight:700">Visual Noun Gender Cue</span><span class="gender-pill ${gInfo.pillClass}">${esc(gInfo.pillLabel)}</span></div>${gInfo.tip?`<p style="margin:6px 0 0;font-size:13.5px;line-height:1.5">${esc(gInfo.tip)}</p>`:''}</div>`:'';})()}
        ${(()=>{
          const structKey = c.structureId || (window.ParlezCardStructureMap && window.ParlezCardStructureMap[c.id]);
          return (c.grammarNote || structKey) ? `<div class="card-details-box note-box" style="position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="small muted" style="font-weight:700;color:var(--purple-dark,#515097)">Grammar &amp; Usage Note</span>
            ${structKey ? `<button type="button" class="btn btn-secondary btn-sm" onclick="window.openGrammarStructureModal('${esc(structKey)}')" style="font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:8px;">📊 Structure Table &amp; Rules</button>` : ''}
          </div>
          ${c.grammarNote ? `<p style="margin:6px 0 0;font-size:13.5px;line-height:1.5">${esc(c.grammarNote)}</p>` : ''}
        </div>` : '';
        })()}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;gap:8px;flex-wrap:wrap">
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn btn-white btn-sm" type="button" data-edit="${esc(c.id)}">${icon('edit')} Edit card</button>
          <button class="btn btn-white btn-sm" type="button" style="color:#b91c1c;border-color:#fecaca" data-action="delete-card" data-card-id="${esc(c.id)}">${icon('trash')} Remove</button>
        </div>
        <button class="btn btn-primary btn-sm" type="button" data-action="close-modal">Got it</button>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend',html);
}
function profileModal(){
 modalClose();
 const html=`<div class="modal-backdrop" id="modal-backdrop">
 <div class="modal profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-dialog-title">
   <div class="modal-header">
     <div><div class="eyebrow">PERSONAL STUDY SPACES</div><h2 id="profile-dialog-title" style="margin-top:8px">Who's studying today?</h2></div>
     <button class="round-btn" type="button" data-action="close-modal" aria-label="Close profiles">${icon('close')}</button>
   </div>
   <p class="small muted" style="line-height:1.65">Each profile has independent progress, review schedules and practice history. The vocabulary cards are shared.</p>
   <div class="profile-list">${state.profiles.map(p=>`<div class="profile-row ${p.id===state.activeProfileId?'current':''}">
     <span class="profile-bubble large" style="background:${esc(p.color)}">${esc(p.name.charAt(0).toUpperCase())}</span>
     <div class="profile-row-main"><label for="profile-name-${esc(p.id)}" class="small muted">Profile name${p.id===state.activeProfileId?' · Current':''}</label><input id="profile-name-${esc(p.id)}" class="input" maxlength="30" data-profile-name="${esc(p.id)}" value="${esc(p.name)}"/></div>
     <div class="profile-row-actions">
       <button class="btn btn-white" type="button" data-action="rename-profile" data-profile-id="${esc(p.id)}">Save name</button>
       ${p.id===state.activeProfileId?'<span class="mini-step">Active</span>':`<button class="btn btn-primary" type="button" data-action="switch-profile" data-profile-id="${esc(p.id)}">Study as ${esc(p.name)}</button>`}
       ${state.profiles.length>1?`<button class="btn btn-danger profile-remove" type="button" data-action="delete-profile" data-profile-id="${esc(p.id)}" aria-label="Delete ${esc(p.name)} profile">Delete</button>`:''}
     </div>
   </div>`).join('')}</div>
   <div class="profile-add">
      <label for="new-profile-name">Add another learner</label>
      <div class="profile-add-controls"><input id="new-profile-name" class="input" maxlength="30" placeholder="Name" autocomplete="off"/>
      <button class="btn btn-primary" type="button" data-action="create-profile">${icon('plus')} Create profile</button></div>
   </div>
   <div class="notice profile-notice">${icon('info')} These are local profiles, not online accounts. If you study on separate phones, your progress won't sync automatically. You can export and import a full backup manually.</div>
 </div></div>`;
 document.body.insertAdjacentHTML('beforeend',html);
 $('#new-profile-name')?.focus();
}
function profileNameAvailable(name,exceptId=null){
 return !!name && name.length<=30 && !state.profiles.some(p=>p.id!==exceptId&&p.name.toLocaleLowerCase()===name.toLocaleLowerCase());
}
function switchProfile(id){
 if(!state.profiles.some(p=>p.id===id))return;
 state.activeProfileId=id;
 if(!persist())return;
 reviewSession=null;revealed=false;promptPeeked=false;speakShown=false;speakHint=false;speakResponse='';
 modalClose();navigate('home');
 toast('Switched to '+activeProfile().name+'. Review progress is separate.');
}
function saveCard(){const french=$('#ed-frenchAnswer')?.value?.trim();if(!french){toast('Please add a French answer.');$('#ed-frenchAnswer')?.focus();return;}let c=state.cards.find(c=>c.id===editId);if(!c){c=C('own-'+Date.now()+'-'+Math.random().toString(16).slice(2),'vocab','My own cards','wake','','','');state.cards.push(c);}['englishPrompt','frenchAnswer','frenchExample','exampleEnglish'].forEach(k=>c[k]=$('#ed-'+k).value.trim());c.kind=$('#ed-kind').value;c.topic=$('#ed-topic').value.trim()||'My own cards';c.scene=editScene;c.customImage=editImage;if(persist()){modalClose();render();toast('Card saved.');}}
function uploadImage(file){if(!file)return;if(!file.type.startsWith('image/')){toast('Choose a picture file.');return;}if(file.size>10*1024*1024){toast('Choose an image under 10 MB.');return;}const r=new FileReader();r.onload=()=>{const image=new Image();image.onload=()=>{let max=500,scale=Math.min(1,max/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',.72);if(data.length>260000){toast('Image remains too large. Choose a smaller picture.');return;}editImage=data;$('#uploaded-preview').innerHTML=`<img alt="Uploaded card image" src="${data}" style="max-height:110px;max-width:160px;border-radius:10px"/> <button class="btn btn-white" data-action="clear-upload">Remove image</button>`;};image.onerror=()=>toast('Could not read that image.');image.src=r.result;};r.readAsDataURL(file);}
function exportData(type){let text,filename,mime;if(type==='json'){text=JSON.stringify(state,null,2);filename='parlez-all-profiles-'+todayKey()+'.json';mime='application/json';}else{const keys=['kind','topic','frenchAnswer','englishPrompt','frenchExample','exampleEnglish'];text=[keys.join(','),...state.cards.map(c=>keys.map(k=>'"'+String(c[k]||'').replace(/"/g,'""')+'"').join(','))].join('\r\n');filename='parlez-cards-'+todayKey()+'.csv';mime='text/csv;charset=utf-8';}const blob=new Blob([text],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Backup downloaded.');}
function importData(file){
 if(!file)return;
 file.text().then(t=>{
  let d;
  try{d=JSON.parse(t);}catch{toast('That file is not valid JSON.');return;}
  if(!validStudyData(d)){
   toast('This is not a compatible Parlez backup.');return;
  }
  if(!confirm('Replace the shared cards and ALL profiles with this backup? Export a backup of your existing data first.'))return;
  const previous=state;
  state=migrate(d);
  if(!persist()){state=previous;return;}
  reviewSession=null;render();toast('All profiles and cards restored.');
 }).catch(()=>toast('Could not read this backup.'));
}
// Robust mobile-first French audio engine for iOS Safari (PWA) & Android/Desktop
const ParlezAudio = (function() {
  let audioCtx = null;
  const activeUtterances = new Set();
  let cachedVoices = [];
  let userUnlocked = false;

  function unlock() {
    if (!userUnlocked) {
      userUnlocked = true;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          if (!audioCtx) audioCtx = new AudioCtx();
          if (audioCtx.state === 'suspended') {
            audioCtx.resume();
          }
          const buffer = audioCtx.createBuffer(1, 1, 22050);
          const source = audioCtx.createBufferSource();
          source.buffer = buffer;
          source.connect(audioCtx.destination);
          source.start(0);
        }
      } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (_) {}
    }
  }

  if (typeof window !== 'undefined') {
    ['pointerdown', 'touchstart', 'click'].forEach(evt => {
      window.addEventListener(evt, unlock, { capture: true, once: false, passive: true });
    });
  }

  function getVoices() {
    if (!('speechSynthesis' in window)) return [];
    if (cachedVoices.length) return cachedVoices;
    try {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    } catch (_) {
      cachedVoices = [];
    }
    return cachedVoices;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.onvoiceschanged = () => {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      };
    } catch (_) {}
  }

  function getBestVoice() {
    const voices = getVoices();
    if (!voices || !voices.length) return null;
    const localFrFR = voices.find(v => v.lang === 'fr-FR' && v.localService);
    if (localFrFR) return localFrFR;
    const localAnyFr = voices.find(v => v.lang.toLowerCase().startsWith('fr') && v.localService);
    if (localAnyFr) return localAnyFr;
    const defaultFr = voices.find(v => v.lang.toLowerCase().startsWith('fr') && v.default);
    if (defaultFr) return defaultFr;
    const standardFr = voices.find(v => v.lang === 'fr-FR' && !/siri/i.test(v.name));
    if (standardFr) return standardFr;
    const anyFr = voices.find(v => v.lang.toLowerCase().startsWith('fr') && !/siri/i.test(v.name));
    if (anyFr) return anyFr;
    return null;
  }

  function speak(text, rate = 0.83, triggerEl = null) {
    if (!text || typeof text !== 'string') return;
    unlock();

    if (!('speechSynthesis' in window)) {
      if (typeof toast === 'function') toast('Speech playback is not supported in this browser.');
      return;
    }

    const cleanText = text
      .replace(/‿\[[a-z]\]/gi, '')
      .replace(/\[[^\]]+\]/g, '')
      .replace(/[«»]/g, '')
      .trim();

    if (!cleanText) return;

    if (triggerEl && triggerEl.classList) {
      triggerEl.classList.add('audio-playing');
    }

    function doSpeak() {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const u = new SpeechSynthesisUtterance(cleanText);
        u.lang = 'fr-FR';
        u.rate = Math.max(0.4, Math.min(1.2, Number(rate) || 0.83));
        u.pitch = 1.0;

        const bestVoice = getBestVoice();
        if (bestVoice) {
          u.voice = bestVoice;
        }

        activeUtterances.add(u);

        const cleanup = () => {
          activeUtterances.delete(u);
          if (triggerEl && triggerEl.classList) {
            triggerEl.classList.remove('audio-playing');
          }
        };

        u.onend = cleanup;
        u.onerror = (e) => {
          cleanup();
          if (e && e.error && e.error !== 'interrupted' && e.error !== 'canceled') {
            console.warn('SpeechSynthesis error:', e.error);
            if (e.error === 'not-allowed') {
              if (typeof toast === 'function') toast('Audio blocked. Tap anywhere on screen to enable sound.');
            } else if (e.error === 'voice-unavailable' || e.error === 'language-unavailable') {
              if (typeof toast === 'function') toast('French voice not installed on device.');
            }
          }
        };

        window.speechSynthesis.speak(u);

        setTimeout(() => {
          if (activeUtterances.has(u) && !window.speechSynthesis.speaking) {
            cleanup();
          }
        }, 6000);
      } catch (err) {
        console.error('Audio speak error:', err);
        if (triggerEl && triggerEl.classList) triggerEl.classList.remove('audio-playing');
      }
    }

    if (window.speechSynthesis.speaking) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
      setTimeout(doSpeak, 60);
    } else {
      doSpeak();
    }
  }

  function getStatus() {
    const supported = 'speechSynthesis' in window;
    const voices = getVoices();
    const best = getBestVoice();
    const frCount = voices.filter(v => v.lang.toLowerCase().startsWith('fr')).length;
    return {
      supported,
      voiceName: best ? best.name : (frCount > 0 ? 'System French Engine' : 'Browser Default French'),
      voiceLang: best ? best.lang : 'fr-FR',
      isLocal: best ? !!best.localService : false,
      totalVoices: voices.length,
      frenchVoicesCount: frCount
    };
  }

  function getActiveCount() {
    return activeUtterances.size;
  }

  return {
    speak,
    unlock,
    getStatus,
    getBestVoice,
    getActiveCount
  };
})();

function say(text, rate = 0.83, triggerEl = null) {
  ParlezAudio.speak(text, rate, triggerEl);
}
window.say = say;
window.ParlezAudio = ParlezAudio; window.sceneSVG = sceneSVG;
function page(){switch(view){case 'vocab':return vocabPage();case 'review':return reviewPage();case 'grammar':return grammarPage();case 'sounds':return window.ParlezSounds?window.ParlezSounds.page():'<div>Loading Sounds Lab...</div>';case 'speak':return speakPage();case 'library':return libraryPage();case 'settings':return settingsPage();default:return homePage();}}
function render(){
  StoryReader.stop();
  DailyReview.stopAudio();
  document.querySelector('#modal-backdrop')?.remove();
  modalOpen=false;
  $('#app').innerHTML=shell(page());
  if(view==='review' && reviewSession?.round) scrollTo(0,0);
  if(view==='library'&&libSearch){
    const i=$('#lib-search');
    if(i)i.setSelectionRange(i.value.length,i.value.length);
  }
}
function navigate(to){view=to;window.location.hash=to;reviewSession=null;vocabSession=null;promptPeeked=false;speakShown=false;speakHint=false;speakResponse='';render();scrollTo({top:0,behavior:'instant'});}
function startPracticeCard(id){view='review';reviewSession={ids:[id],index:0,done:0,again:0};reviewFilter='All cards';revealed=false;promptPeeked=false;window.location.hash='review';render();scrollTo(0,0);}

window.openGrammarStructureModal = function(structureKey) {
  if (!structureKey) return;
  const struct = (window.ParlezGrammarStructures && window.ParlezGrammarStructures[structureKey]) || (window.ParlezChallenge && window.ParlezChallenge.getStructures && window.ParlezChallenge.getStructures()[structureKey]);
  if (!struct) return;
  document.querySelector('.gflash-modal-backdrop')?.remove();
  const esc = s => (s === undefined || s === null ? '' : String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
  const modalHtml = `
    <div class="gflash-modal-backdrop" data-gflash-backdrop-close="true" style="position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 14px; backdrop-filter: blur(4px); animation: fadeIn 0.15s ease;">
      <div class="gflash-modal-dialog" style="background: #ffffff; border-radius: 20px; max-width: 640px; width: 100%; max-height: 88vh; overflow-y: auto; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); border: 1.5px solid #e2e8f0; display: flex; flex-direction: column;">
        <div style="padding: 16px 20px; border-bottom: 1.5px solid #f1f5f9; display: flex; justify-content: space-between; align-items: center; background: #fafafa; border-radius: 20px 20px 0 0; position: sticky; top: 0; z-index: 10;">
          <div>
            <span class="meta" style="margin: 0; font-size: 10.5px; background: #e0e7ff; color: #3730a3; padding: 3px 8px; border-radius: 6px; font-weight: 800;">${esc(struct.badge)}</span>
            <h3 style="margin: 4px 0 0; font-size: 17px; font-weight: 800; color: #1e1b4b;">${esc(struct.title)}</h3>
          </div>
          <button type="button" class="btn btn-white btn-sm" onclick="document.querySelector('.gflash-modal-backdrop')?.remove()" style="border-radius: 50%; width: 34px; height: 34px; padding: 0; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 800;">✕</button>
        </div>
        <div style="padding: 18px 20px;">
          <p style="font-size: 13.5px; color: #475569; line-height: 1.5; margin: 0 0 14px;">${esc(struct.summary)}</p>
          <div style="background: #eef2ff; border: 1.5px solid #c7d2fe; border-radius: 12px; padding: 12px 14px; margin-bottom: 16px;">
            <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #4338ca; letter-spacing: 0.5px; margin-bottom: 4px;">📐 Structural Formula:</div>
            <div style="font-family: monospace; font-size: 13.5px; font-weight: 800; color: #1e1b4b;">${esc(struct.formula)}</div>
            ${struct.negationFormula && struct.negationFormula !== 'N/A' ? `<div style="margin-top: 6px; font-family: monospace; font-size: 12px; color: #6366f1;">Négation : ${esc(struct.negationFormula)}</div>` : ''}
          </div>
          <div style="margin-bottom: 16px;">
            <div style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px; color: #1e293b;">📋 Complete Reference Table:</div>
            <div class="gt-table-responsive" style="max-height: 280px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 12px;">
              <table class="gt-table" style="width: 100%; border-collapse: collapse; font-size: 12.5px; text-align: left;">
                <thead style="position: sticky; top: 0; background: #f8fafc; z-index: 1;">
                  <tr style="border-bottom: 1.5px solid #cbd5e1;">
                    ${struct.headers.map(h => `<th style="padding: 8px 10px; font-weight: 800; color: #475569;">${esc(h)}</th>`).join('')}
                    <th style="padding: 8px 10px; text-align: center; color: #475569;">Audio</th>
                  </tr>
                </thead>
                <tbody>
                  ${struct.rows.map((row, rIdx) => `
                    <tr style="border-bottom: 1px solid #f1f5f9; background: ${rIdx % 2 === 0 ? '#ffffff' : '#fafafa'};">
                      ${row.map((cell, cIdx) => `<td style="padding: 8px 10px; ${cIdx === 0 ? 'font-weight: 800; color: #3730a3;' : (cIdx === 2 ? 'font-weight: 700; color: #e11d48;' : '')}">${esc(cell)}</td>`).join('')}
                      <td style="padding: 8px 10px; text-align: center;">
                        <button type="button" class="btn btn-secondary btn-sm" onclick="if(window.say) window.say('${esc(row[3] || row[0])}')" style="padding: 2px 7px; font-size: 11px; border-radius: 6px;">🔊</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
          ${struct.traps && struct.traps.length ? `
            <div style="background: #fff1f2; border: 1.5px solid #fecdd3; border-radius: 12px; padding: 12px 14px; margin-bottom: 16px;">
              <div style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; color: #be123c; margin-bottom: 6px; display: flex; align-items: center; gap: 5px;">⚠️ Traps & Common Mistakes to Avoid:</div>
              <div style="font-size: 12px; color: #9f1239; line-height: 1.45;">
                ${struct.traps.map(t => `<div style="margin-bottom: 4px;">• ${esc(t)}</div>`).join('')}
              </div>
            </div>
          ` : ''}
          ${struct.rules && struct.rules.length ? `
            <div style="background: #fdf4ff; border: 1.5px solid #f5d0fe; border-radius: 12px; padding: 12px 14px; font-size: 12px; color: #701a75; line-height: 1.45; margin-bottom: 16px;">
              <div style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; margin-bottom: 4px; color: #86198f;">💡 Key Notes & Nuances:</div>
              ${struct.rules.map(r => `<div>• ${esc(r)}</div>`).join('')}
            </div>
          ` : ''}
        </div>
        <div style="padding: 12px 20px; border-top: 1.5px solid #f1f5f9; background: #fafafa; border-radius: 0 0 20px 20px; display: flex; justify-content: flex-end; gap: 8px;">
          <button type="button" class="btn btn-primary" onclick="document.querySelector('.gflash-modal-backdrop')?.remove()" style="font-size: 13px; border-radius: 12px; padding: 8px 18px;">✓ Got It, Return to Card</button>
        </div>
      </div>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
};

// Delegated controls: stable even when cards and views re-render.
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;if(el.dataset.round){DailyReview.act(el);return;}if(el.dataset.view){navigate(el.dataset.view);return;}if(el.dataset.grammarNav){grammarSubView=el.dataset.grammarNav;navigate('grammar');return;}if(el.dataset.grammarSubview){grammarSubView=el.dataset.grammarSubview;grammarSession=null;render();return;}if(el.dataset.drillGroup){drillGroupFilter=el.dataset.drillGroup;const avail=getDrillVerbs();if(!avail.some(v=>v.id===drillVerbId)&&avail.length)drillVerbId=avail[0].id;drillRevealed=false;render();return;}if(el.dataset.drillPronoun){drillPronounKey=el.dataset.drillPronoun;drillRevealed=false;render();return;}if(el.dataset.sayDrill){say(el.dataset.sayDrill,0.83,el);return;}if(el.dataset.grammarTopic){grammarTopicFilter=el.dataset.grammarTopic;render();return;}if(el.dataset.saySlow){say(el.dataset.saySlow,.60,el);return;}if(el.dataset.genderFilter){vocabGenderFilter=el.dataset.genderFilter;if(vocabGenderFilter==='reflex'&&window.ParlezGender)window.ParlezGender.startReflex();render();return;}if(el.dataset.genderAction&&window.ParlezGender){const ga=el.dataset.genderAction;if(ga==='choose')window.ParlezGender.answerReflex(el.dataset.choice);else if(ga==='next-reflex')window.ParlezGender.nextReflex();else if(ga==='restart-reflex'){window.ParlezGender.startReflex();render();}return;}if(el.dataset.grammarRate){rateGrammarCard(el.dataset.grammarRate);return;}if(el.dataset.rate){rateCard(el.dataset.rate);return;}if(el.dataset.vocabRate){rateVocabCard(el.dataset.vocabRate);return;}if(el.dataset.startDeck){
  view='vocab';
  window.location.hash='vocab';
  vocabGenderFilter='All';
  vocabLessonFilter=el.dataset.startDeck;
  vocabTopicFilter="All";
  vocabSearch="";
  const cardsInDeck = state.cards.filter(c => c.lesson === el.dataset.startDeck && c.kind !== "speaking");
  const now = Date.now();
  const hasDueOrNew = cardsInDeck.some(c => {
    const p = progressFor(c);
    return (!p.lastReviewed || p.reviews === 0) || (p.dueAt <= now) || (p.reviews > 0 && p.interval === 0);
  });
  initVocabSession(null, hasDueOrNew ? "srs" : "all", true);
  render();
  return;
}if(el.dataset.filterDeck){vocabLessonFilter=el.dataset.filterDeck;render();return;}if(el.dataset.sayCard){say(el.dataset.sayCard,0.83,el);return;}if(el.dataset.edit){cardModal(state.cards.find(c=>c.id===el.dataset.edit));return;}if(el.dataset.practice){startPracticeCard(el.dataset.practice);return;}if(el.dataset.chooseScene){editScene=el.dataset.chooseScene;editImage=null;$('#uploaded-preview').innerHTML='';document.querySelectorAll('[data-choose-scene]').forEach(b=>b.classList.toggle('selected',b.dataset.chooseScene===editScene));return;}if(el.dataset.gramtab){gramTab=el.dataset.gramtab;render();return;}if(el.dataset.checkGrammar!==undefined){let i=Number(el.dataset.checkGrammar),g=grammarExercises[i],v=$('#gr-'+i)?.value||'',correct=textNormalized(v)===textNormalized(g.answer);activeProfile().grammarHistory.push({time:Date.now(),item:i,correct});persist();$('#res-'+i).innerHTML=`<div class="result ${correct?'correct':'incorrect'}">${correct?'Correct!':'Answer: '+esc(g.answer)}<br/>${esc(g.explain)}</div>`;return;}let action=el.dataset.action;if(!action)return;switch(action){case 'drill-reveal':drillRevealed=true;render();break;case 'drill-retry':drillRevealed=false;render();break;case 'drill-random-verb':{const avail=getDrillVerbs();if(avail.length){const other=avail.filter(v=>v.id!==drillVerbId);drillVerbId=(other.length?other[Math.floor(Math.random()*other.length)]:avail[0]).id;drillRevealed=false;render();}break;}case 'drill-next-verb':{const avail=getDrillVerbs();if(avail.length){const idx=avail.findIndex(v=>v.id===drillVerbId);drillVerbId=avail[(idx+1)%avail.length].id;drillRevealed=false;render();}break;}case 'drill-next-pronoun':{const pKeys=['je','tu','il','nous','vous','ils'];const cur=drillPronounKey==='random'?'je':drillPronounKey;const idx=pKeys.indexOf(cur);drillPronounKey=pKeys[(idx+1)%pKeys.length];drillRevealed=false;render();break;}case 'drill-listen-sentence':{const v=getCurrentDrillVerb();const p=getActiveDrillPronounKey(v);const s=v?.sentences?.[p]||v?.sentences?.je;if(s)say(s.sentence,0.83,el);break;}case 'drill-listen-verb':{const v=getCurrentDrillVerb();const p=getActiveDrillPronounKey(v);if(v&&v.conjugation?.[p]){const lead=(p==='je'&&(v.infinitive.match(/^[aeiouh]/i)?'j’':'je'))||(p==='il'?'il':p==='ils'?'ils':p);say(lead+' '+v.conjugation[p],0.83,el);}break;}case 'peek-prompt':promptPeeked=true;render();break;case 'grammar-reveal':if(grammarSession){grammarSession.revealed=true;promptPeeked=false;render();}break;case 'exit-grammar-session':grammarSession=null;render();break;case 'restart-grammar-session':initGrammarSession(null, 'srs');render();break;case 'restart-grammar-session-all':initGrammarSession(null, 'all');render();break;case 'study-grammar-pool':initGrammarSession();render();break;case 'say-grammar-answer':{let c=currentGrammarCard();if(c)say(c.frenchExample||c.frenchAnswer,0.83,el);break;}case 'open-profiles':profileModal();break;case 'create-profile':{const name=$('#new-profile-name')?.value.trim().replace(/\s+/g,' ');if(!profileNameAvailable(name)){toast('Enter a unique name, up to 30 characters.');return;}const p=makeProfile(name);p.color=PROFILE_COLORS[state.profiles.length%PROFILE_COLORS.length];state.profiles.push(p);state.activeProfileId=p.id;if(!persist())return;modalClose();reviewSession=null;navigate('home');toast('Created '+name+'. Ready to study!');break;}case 'rename-profile':{const id=el.dataset.profileId,p=state.profiles.find(x=>x.id===id);const name=document.getElementById('profile-name-'+id)?.value.trim().replace(/\s+/g,' ');if(!p)return;if(!profileNameAvailable(name,id)){toast('Enter a unique name, up to 30 characters.');return;}p.name=name;if(persist()){render();profileModal();toast('Profile name updated.');}break;}case 'switch-profile':switchProfile(el.dataset.profileId);break;case 'delete-profile':{if(state.profiles.length<2){toast('Keep at least one learner profile.');return;}const p=state.profiles.find(x=>x.id===el.dataset.profileId);if(!p)return;if(!confirm('Delete '+p.name+' and their study progress on this device? Shared cards will remain. This cannot be undone.'))return;state.profiles=state.profiles.filter(x=>x.id!==p.id);if(state.activeProfileId===p.id)state.activeProfileId=state.profiles[0].id;if(!persist())return;reviewSession=null;modalClose();navigate('home');profileModal();toast('Profile deleted.');break;}case 'start-review':reviewFilter='Due now';view='review';initReview();window.location.hash='review';render();break;case 'start-due-only':reviewFilter='Due only';view='review';initReview();window.location.hash='review';render();break;case 'practice-all-start':reviewFilter='All cards';view='review';initReview();window.location.hash='review';render();break;case 'practice-missed-grammar':{const missedIds=(reviewSession?.grammarMistakes||[]).map(m=>'gflash:'+m.card.id);if(missedIds.length){revealed=false;promptPeeked=false;reviewSession={ids:missedIds,index:0,done:0,vocabDone:0,grammarDone:0,again:0,good:0,revealed:false,grammarMistakes:[]};if(window.ParlezChallenge?.prepareEmbeddedForId)window.ParlezChallenge.prepareEmbeddedForId(rawGrammarId(missedIds[0]));render();}break;}case 'unlock-more-new':{const p=activeProfile();if(!p.extraNewToday)p.extraNewToday={};const tk=todayKey();p.extraNewToday[tk]=(Number(p.extraNewToday[tk])||0)+5;persist();reviewFilter='Due now';view='review';initReview('srs');window.location.hash='review';render();toast('Unlocked +5 new cards for today!');break;}case 'practice-all':reviewFilter='All cards';initReview();render();break;case 'reveal':revealed=true;promptPeeked=false;render();break;case 'vocab-reveal':if(vocabSession){vocabSession.revealed=true;promptPeeked=false;render();}break;case 'exit-vocab-session':vocabSession=null;vocabLessonFilter='All';vocabTopicFilter='All';vocabGenderFilter='All';vocabSearch='';render();break;case 'restart-vocab-session':initVocabSession(null, 'srs');render();break;case 'restart-vocab-session-all':initVocabSession(null, 'all');render();break;case 'study-all-vocab':vocabLessonFilter='All';vocabTopicFilter='All';vocabSearch='';initVocabSession();render();break;case 'study-filtered-vocab':initVocabSession();render();break;case 'reset-vocab-filter':vocabLessonFilter='All';vocabTopicFilter='All';vocabGenderFilter='All';vocabSearch='';render();break;case 'say-vocab-answer':{let c=currentVocabCard();if(c)say(c.frenchAnswer,0.83,el);break;}case 'speak-french':{let c=currentReviewCard();if(c)say(c.frenchAnswer,0.83,el);break;}case 'speech-example':say(speakExercises[speakAt].suggested,0.83,el);break;case 'speak-reveal':speakResponse=$('#speaking-answer')?.value||'';speakShown=true;render();break;case 'speak-retry':speakShown=false;render();break;case 'speak-done':activeProfile().speakingHistory.push({time:Date.now(),item:speakAt,spoken:true});persist();speakAt=(speakAt+1)%speakExercises.length;speakShown=false;speakHint=false;speakResponse='';render();break;case 'add-card':cardModal(null);break;case 'card-details':{const id=el.dataset.cardId;const c=(id&&state.cards.find(x=>x.id===id))||currentReviewCard()||currentVocabCard()||currentGrammarCard();if(c)cardDetailsModal(c);break;}case 'say-card-details':{const t=el.dataset.say;if(t)say(t,0.83,el);break;}case 'say-example':{const t=el.dataset.say;if(t)say(t,0.83,el);break;}case 'test-sound':{say("Bonjour ! Bienvenue sur Parlez. Tout fonctionne bien !",0.83,el);toast("Playing French audio. If silent, check iPhone Silent switch & volume.");break;}case 'close-modal':modalClose();break;case 'clear-upload':editImage=null;$('#uploaded-preview').innerHTML='';break;case 'save-card':saveCard();break;case 'delete-card':{const id=el.dataset.cardId;const c=state.cards.find(x=>x.id===id);const label=c?`“${c.frenchAnswer}”`:'this card';if(confirm(`Remove ${label} from the deck completely?`)){if(!Array.isArray(state.deletedCardIds))state.deletedCardIds=[];if(!state.deletedCardIds.includes(id))state.deletedCardIds.push(id);state.cards=state.cards.filter(x=>x.id!==id);for(const p of state.profiles){p.history=(p.history||[]).filter(h=>h.id!==id);if(p.progress)delete p.progress[id];}for(const sess of [reviewSession,vocabSession,grammarSession]){if(sess&&Array.isArray(sess.ids)){const newIds=[];let removedBefore=0;sess.ids.forEach((sid,idx)=>{if(sid===id){if(idx<sess.index)removedBefore++;}else newIds.push(sid);});sess.ids=newIds;sess.index=Math.max(0,sess.index-removedBefore);sess.revealed=false;}}revealed=false;promptPeeked=false;persist();modalClose();render();toast('Removed from deck.');}}break;case 'restore-deleted-cards':{state.deletedCardIds=[];for(const sc of starter){if(!state.cards.some(x=>x.id===sc.id))state.cards.push({...sc,tags:[...(sc.tags||[])]});}upgradeVocabularyContent();upgradeStarterIllustrations();mergeCurriculumCards();persist();render();toast('Restored all removed cards.');break;}case 'export-json':exportData('json');break;case 'export-csv':exportData('csv');break;case 'import-json':$('#import-input')?.click();break;case 'force-app-update':{toast('Updating app files (your study progress is safe)...');Promise.all([(('caches' in window)?caches.keys().then(ks=>Promise.all(ks.map(k=>caches.delete(k)))):Promise.resolve()),(('serviceWorker' in navigator)?navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))):Promise.resolve())]).finally(()=>{location.replace(location.pathname+'?updated='+Date.now()+location.hash);});break;}case 'reset-data':if(confirm('Reset ALL profiles, shared cards, and review history on this device? Export a backup first.'))if(confirm('Second confirmation: erase every learner\'s local progress?')){state=initial();persist();reviewSession=null;vocabSession=null;render();toast('Data reset.');}break;}});
document.addEventListener('change',e=>{const el=e.target;if(el.id==='drill-verb-select'){drillVerbId=el.value;drillRevealed=false;render();}if(el.id==='drill-pronoun-select'){drillPronounKey=el.value;drillRevealed=false;render();}if(el.id==='vocab-lesson-select'){vocabLessonFilter=el.value;render();}if(el.id==='vocab-topic-select'){vocabTopicFilter=el.value;render();}if(el.id==='review-filter'){reviewFilter=el.value;initReview();render();}if(el.id==='lib-topic'){libTopic=el.value;render();}if(el.id==='lib-type'){libType=el.value;render();}if(el.id==='front-mode'){activeProfile().prefs.frontMode=el.value;promptPeeked=false;persist();render();toast('Flashcard prompt mode updated.');}if(el.id==='daily-new-select'){activeProfile().prefs.dailyNew=Number(el.value)||10;reviewSession=null;persist();render();toast('Daily new cards limit updated.');}if(el.id==='target-retention-select'){activeProfile().prefs.targetRetention=Number(el.value)||0.90;persist();render();toast('FSRS target retention updated.');}if(el.id==='own-image')uploadImage(el.files[0]);if(el.id==='import-input')importData(el.files[0]);});
document.addEventListener('input',e=>{if(e.target.id==='vocab-search-input'){vocabSearch=e.target.value;render();}if(e.target.id==='lib-search'){const el=e.target;let pos=el.selectionStart;libSearch=el.value;const grid=$('.library-grid'),cards=libCards();if(grid){grid.outerHTML=`<div class="library-grid">${cards.map(c=>`<div class="lib-card hover-card"><div class="lib-scene">${visual(c)}</div><div class="lib-content"><span class="meta">${esc(c.topic)}</span><h3>${esc(c.frenchAnswer)}</h3><p>${esc(c.englishPrompt)}</p>${c.frenchExample?`<div class="vocab-example"><p lang="fr">${esc(c.frenchExample)}</p>${c.exampleEnglish?`<p class="example-meaning">${esc(c.exampleEnglish)}</p>`:''}</div>`:''}<div class="lib-footer"><button class="btn btn-secondary" data-edit="${esc(c.id)}">${icon('edit')} Edit</button><button class="btn btn-white" data-practice="${esc(c.id)}">Practice ${icon('arrow')}</button></div></div></div>`).join('')}</div>`;}}});
window.addEventListener('hashchange',()=>{const hash=location.hash.slice(1);if(hash==='grammar-study'||hash==='study'){view='grammar';grammarSubView='study';reviewSession=null;render();return;}if(['home','vocab','review','grammar','sounds','speak','library','settings'].includes(hash)&&view!==hash){view=hash;reviewSession=null;render();}});
const initialHash=location.hash.slice(1);if(initialHash==='grammar-study'||initialHash==='study'){view='grammar';grammarSubView='study';}else if(['home','vocab','review','grammar','sounds','speak','library','settings'].includes(initialHash))view=initialHash;render();
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  let refreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!refreshing){refreshing=true;location.reload();}});
  navigator.serviceWorker.register('./sw.js?v=41').then(reg=>reg.update()).catch(()=>{});
}
