'use strict';

const Seances910 = (() => {
  const lesson = 'A1.3 · Séances 9–10';
  const decks = {
    airport: 'À l’aéroport',
    trip: 'Carte postale',
    city: 'En ville'
  };
  // Each row matches the corresponding photograph in its sheet.
  const words = {
    airport: [
      ['tapis','le tapis roulant','baggage carousel','luh tah-pee roo-lahn','Ma valise est sur le tapis roulant.','My suitcase is on the baggage carousel.','mah vah-leez eh sewr luh tah-pee roo-lahn'],
      ['perdu','perdre ses bagages','to lose one’s luggage','pehr-druh say bah-gazh','J’ai perdu mes bagages.','I lost my luggage.','zhay pehr-dew may bah-gazh'],
      ['formulaire','remplir un formulaire','to fill out a form','rahn-pleer uhn for-mew-lehr','Je dois remplir ce formulaire.','I have to fill out this form.','zhuh dwah rahn-pleer suh for-mew-lehr'],
      ['valise','une valise','a suitcase','ewn vah-leez','Cette valise est moins lourde.','This suitcase is lighter.','seht vah-leez eh mwahn loord'],
      ['facture','garder le reçu','to keep the receipt','gar-day luh ruh-sew','Je garde le reçu pour le remboursement.','I keep the receipt for reimbursement.','zhuh gard luh ruh-sew poor luh rahn-boors-mahn'],
      ['hygiene','des produits d’hygiène','toiletries','day pro-dwee dee-zhehn','J’ai acheté des produits d’hygiène.','I bought toiletries.','zhay ash-tay day pro-dwee dee-zhehn'],
      ['avion','un avion','an airplane','uhn ah-vyohn','L’avion est plus rapide que le train.','The plane is faster than the train.','lah-vyohn eh plew rah-peed kuh luh trahn'],
      ['escale','une escale','a stopover','ewn ehs-kahl','On fait escale à Paris.','We have a stopover in Paris.','ohn feh ehs-kahl ah pah-ree'],
      ['billet','un billet d’avion','a plane ticket','uhn bee-yeh dah-vyohn','Je réserve un billet d’avion.','I book a plane ticket.','zhuh ray-zehrv uhn bee-yeh dah-vyohn']
    ],
    trip: [
      ['carte','une carte postale','a postcard','ewn kart pohs-tahl','Je t’écris une carte postale.','I’m writing you a postcard.','zhuh tay-kree ewn kart pohs-tahl'],
      ['calanque','une calanque','a rocky inlet','ewn kah-lahnk','On se baigne dans les calanques.','We swim in the rocky inlets.','ohn suh behny dahn lay kah-lahnk'],
      ['chateau','un château','a castle','uhn shah-toh','Hier, on a visité un château.','Yesterday we visited a castle.','yehr oh-nah vee-zee-tay uhn shah-toh'],
      ['ile','une île','an island','ewn eel','C’est une île magnifique.','It’s a beautiful island.','seh-tewn eel mah-nyee-feek'],
      ['bateau','prendre le bateau','to take the boat','prahn-druh luh bah-toh','Demain, je vais prendre le bateau.','Tomorrow I’m going to take the boat.','duh-mahn zhuh veh prahn-druh luh bah-toh'],
      ['bronzer','bronzer','to sunbathe','brohn-zay','Je bronze à la plage.','I sunbathe on the beach.','zhuh brohnz ah lah plazh'],
      ['cheval','faire une randonnée à cheval','to go on a trail ride','fehr ewn rahn-doh-nay ah shuh-vahl','On va faire une randonnée à cheval.','We’re going on a trail ride.','ohn vah fehr ewn rahn-doh-nay ah shuh-vahl'],
      ['vue','la vue','the view','lah vew','La vue était superbe.','The view was superb.','lah vew ay-teh sew-pehrb'],
      ['monde','Il y avait du monde.','It was crowded.','eel yah-veh dew mohnd','Il y avait du monde dans la rue.','There were lots of people on the street.','eel yah-veh dew mohnd dahn lah rew']
    ],
    city: [
      ['auberge','une auberge de jeunesse','a youth hostel','ewn oh-behrzh duh zhuh-ness','Je dors dans une auberge de jeunesse.','I’m staying in a youth hostel.','zhuh dor dahn-zewn oh-behrzh duh zhuh-ness'],
      ['simple','une chambre simple','a single room','ewn shahm-bruh sahmpl','Je voudrais une chambre simple.','I’d like a single room.','zhuh voo-dreh ewn shahm-bruh sahmpl'],
      ['double','une chambre double','a double room','ewn shahm-bruh doobl','La chambre double est plus grande.','The double room is bigger.','lah shahm-bruh doobl eh plew grahnd'],
      ['sac','un sac à dos','a backpack','uhn sahk ah doh','Je voyage avec un sac à dos.','I travel with a backpack.','zhuh vwah-yazh ah-vehk uhn sahk ah doh'],
      ['musee','un musée','a museum','uhn mew-zay','Voici le musée que tu aimes.','Here is the museum you like.','vwah-see luh mew-zay kuh tew ehm'],
      ['gouter','goûter aux spécialités locales','to try local specialties','goo-tay oh spay-syah-lee-tay loh-kahl','Je goûte à la cuisine locale.','I’m trying the local cuisine.','zhuh goot ah lah kwee-zeen loh-kahl'],
      ['vitrine','une vitrine','a shop window','ewn vee-treen','La robe qui est en vitrine me plaît.','I like the dress in the window.','lah rohb kee eh-tahn vee-treen muh pleh'],
      ['rayures','un pull à rayures','a striped sweater','uhn pewl ah reh-yewr','J’aime le pull que tu portes.','I like the sweater you’re wearing.','zhehm luh pewl kuh tew port'],
      ['talons','des chaussures à talons','high heels','day shoh-sewr ah tah-lohn','Elle porte des chaussures à talons.','She’s wearing high heels.','el port day shoh-sewr ah tah-lohn']
    ]
  };
  const photos = {};
  for (const [sheet, rows] of Object.entries(words)) {
    photos[sheet] = rows.map(([key, frenchAnswer, englishPrompt, sound, frenchExample, exampleEnglish, exampleSound]) => {
      const scene = 's910-' + key;
      window.ParlezCurriculumCards.all.push({
        id: 's910_' + key, scene, lesson, level:'A1.3', topic:decks[sheet],
        kind: key === 'monde' ? 'sentence' : 'vocab', frenchAnswer, englishPrompt,
        pronunciation: sound, frenchExample, exampleEnglish, examplePhonetic: '[' + exampleSound + ']',
        tags:['voyage'], reviews:0, interval:0, ease:2.5, dueAt:0, lastReviewed:0, customImage:null
      });
      return scene;
    });
  }

  const structures = {};
  const challenges = [];
  function section(id, title, formula, summary, rows) {
    const key = 's910_' + id;
    structures[key] = {
      id:key, title, formula, summary, badge:lesson, headers:['Forme','Exemple','English','Usage'],
      rows:rows.map(([form,scene,fr,en,wrong,tip]) => [form,fr+'.',en+'.',tip])
    };
    rows.forEach(([form,scene,fr,en,wrong,tip], index) => {
      challenges.push({
        id:key+'_'+scene, topic:'s910', structureId:key, topicLabel:title, scene:'s910-'+scene,
        english:en+'.', targetWords:fr.split(' '), fullSentence:fr+'.',
        distractors:wrong.split('|').map(word => ({word,trap:key,tip})),
        purpose:form, purposeNote:summary, rule:tip, nextPreview:rows[index+1]?.[0] || 'Fin de la série',
        chain:key, chainTitle:title, chainStep:index+1, chainTotal:rows.length, chainType:'progression'
      });
    });
  }

  section('plus','Comparer et prononcer plus','plus / moins / aussi + adjectif + que',
    'With a noun, use plus de, moins de or autant de. Listen for the final sound of plus.',[
    ['Comparaison','avion','L’avion est plus rapide que le bateau','The plane is faster than the boat','de|comme','Before a consonant in an adjective comparison, plus sounds like [ply].'],
    ['Liaison','ile','Cette île est plus agréable en juin','This island is nicer in June','de|très','Before a vowel or silent h, link plus to the adjective with [z] → [plyz].'],
    ['Moins','simple','Une chambre simple est moins chère qu’une chambre double','A single room is cheaper than a double room','que une|de','Que becomes qu’ before a vowel. Chère agrees with chambre.'],
    ['Égalité','double','La chambre est aussi grande que la cuisine','The room is as big as the kitchen','autant|de','Aussi goes before an adjective.'],
    ['Quantité','musee','Il y a autant de musées ici que là-bas','There are as many museums here as there','aussi|des','Use autant de with a noun.'],
    ['Verbe','auberge','Je dors plus que toi','I sleep more than you','de|tu','After a verb in this comparison, sound the final s [plys]. Use the stressed pronoun toi.'],
    ['Négation','billet','Je ne voyage plus en avion','I no longer travel by plane','pas plus|de','Ne … plus means no longer. In Je n’en veux plus, the final s is silent.'],
    ['Progression','monde','Il y a de plus en plus de monde','It is getting more and more crowded','des|à','Use de plus en plus de before a noun. The first plus links to en with [z].'],
    ['Progression','cheval','Je monte de mieux en mieux à cheval','I ride horses better and better','meilleur|bon','Mieux describes how well you do something.'],
    ['Diminution','escale','Nous avons de moins en moins de temps','We have less and less time','du|à','Use de moins en moins de with a noun.']
  ]);

  section('past','Les vacances à l’imparfait','il faisait · il y avait · c’était',
    'Describe the background with the imparfait. Use the passé composé for a completed event.',[
    ['Il fait → il faisait','calanque','Hier il faisait beau','The weather was nice yesterday','fait|était','Use faire to describe the weather.'],
    ['Il y a → il y avait','monde','Il y avait beaucoup de monde','There were a lot of people','a|était','Il y avait introduces something that was there.'],
    ['C’est → c’était','vue','C’était magnifique','It was beautiful','Il faisait|C’est','C’était introduces a description or opinion.'],
    ['Événement','chateau','Hier nous avons visité le château','Yesterday we visited the castle','sommes|visiter','A completed visit takes avoir + visité.'],
    ['Projet','bateau','Demain je vais prendre le bateau','Tomorrow I am going to take the boat','pris|prends','Use aller in the present plus an infinitive for the near future.']
  ]);

  section('rel','Pronoms relatifs','qui + verbe · que + sujet + verbe · lieu ou moment + où',
    'Look at the role of the missing word in the second clause. Qui and que work with people and things.',[
    ['Sujet','vitrine','Je cherche la robe qui est en vitrine','I am looking for the dress that is in the window','que|où','The dress is the subject of est. Qui keeps its i before a vowel.'],
    ['Objet','rayures','Voici le pull que tu portes','Here is the sweater you are wearing','qui|où','Tu is the subject. The sweater is the object of portes.'],
    ['Élision','musee','Le musée qu’elle visite est immense','The museum she is visiting is huge','qui|que elle','Que becomes qu’ before a vowel or silent h.'],
    ['Sujet pluriel','talons','Les chaussures qui ont des talons sont élégantes','The shoes that have heels are elegant','qu’|que','Qui refers to les chaussures, so use ont.'],
    ['Lieu','ile','Voici l’île où je suis né','Here is the island where I was born','que|ou','Où with an accent means where. A female speaker writes née.'],
    ['Moment','carte','Je me souviens du jour où tu es arrivé','I remember the day you arrived','qui|que','Où also introduces a time. Use arrivée when addressing a woman.'],
    ['Accord','valise','La valise que j’ai perdue est rouge','The suitcase I lost is red','perdu|qui','The direct object la valise comes before ai perdue, so add e.']
  ]);

  section('time','Durées et dates','depuis · il y a · pendant · pour · en · dans',
    'Decide whether the activity continues now, ended in the past or is still planned.',[
    ['Depuis','auberge','Je suis ici depuis lundi','I have been here since Monday','il y a|en','Depuis + starting point or duration with the present for a continuing situation.'],
    ['Il y a','avion','Mon avion est arrivé il y a deux heures','My plane arrived two hours ago','depuis|dans','Il y a + duration dates a past event.'],
    ['Ça fait … que','tapis','Ça fait une heure que j’attends','I have been waiting for an hour','qui|depuis','Ça fait + duration + que introduces an ongoing action. Il y a une heure que works too.'],
    ['Depuis que','cheval','Je dors mieux depuis que je fais du sport','I sleep better since I started exercising','pendant|il y a','Use depuis que before a clause.'],
    ['Pendant','escale','J’ai attendu pendant deux heures','I waited for two hours','depuis|dans','Pendant expresses the length of a completed activity.'],
    ['Pour','sac','Je pars pour trois semaines','I am leaving for three weeks','depuis|en','Pour introduces the planned duration of a stay.'],
    ['En','formulaire','Je remplis ce formulaire en cinq minutes','I fill out this form in five minutes','dans|depuis','En gives the time needed to complete a task.'],
    ['Dans','bateau','Le bateau part dans une heure','The boat leaves an hour from now','depuis|pendant','Dans tells how far into the future an event is.'],
    ['Il faut','billet','Il faut dix minutes pour réserver un billet','It takes ten minutes to book a ticket','met|prend','Il faut + duration + pour + infinitive.'],
    ['Mettre','musee','Je mets une heure pour aller au musée','It takes me an hour to get to the museum','met|faut','Conjugate mettre for the person who takes the time.'],
    ['Prendre','valise','Ça me prend vingt minutes pour faire ma valise','It takes me twenty minutes to pack','prends|met','Ça + me, te, lui, nous, vous or leur + prend.'],
    ['Saisons','bronzer','En été je vais à la plage','In summer I go to the beach','Au|Dans','Au printemps, en été, en automne, en hiver.'],
    ['Dates','carte','Au printemps je voyage en avril','In spring I travel in April','En le|à','En avril, au mois d’avril, en 2026. Use le before a specific date.']
  ]);

  section('travel','À l’aéroport et en voyage','Je voudrais… · Je dois… · Je peux…',
    'Book a flight, report a missing bag and describe a holiday.',[
    ['Réserver','billet','Je voudrais réserver un vol direct','I would like to book a direct flight','réservé|une','Use an infinitive after voudrais.'],
    ['Comparer','escale','Un vol avec escale est moins cher','A flight with a stopover is cheaper','chère|de','Cher agrees with the masculine noun vol.'],
    ['Bagage perdu','perdu','Ma valise n’est jamais arrivée','My suitcase never arrived','a|arrivé','With être, arrivée agrees with valise.'],
    ['Réclamation','formulaire','Je dois remplir un formulaire','I have to fill out a form','remplis|une','Use the infinitive after devoir.'],
    ['Justificatifs','facture','Je garde les factures pour demander un remboursement','I keep the invoices to request a refund','demande|une','Pour + infinitive expresses a purpose.'],
    ['Carte postale','carte','Je t’écris de Marseille','I am writing to you from Marseille','tu|dans','De introduces the place you are writing from.'],
    ['Vacances','gouter','Je profite de mes vacances','I am enjoying my vacation','à|des mes','Profiter takes de.'],
    ['Retour','sac','J’ai hâte de te revoir','I can’t wait to see you again','à|revu','Avoir hâte de is followed by an infinitive.']
  ]);

  document.addEventListener('input', event => {
    if (!event.target.matches('[data-travel-writing]')) return;
    const count = (event.target.value.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
    event.target.nextElementSibling.textContent = count + (count === 1 ? ' word' : ' words');
  });

  function practice(label) {
    return `<textarea class="input" rows="5" style="height:auto;width:100%;font-size:16px"
      data-travel-writing aria-label="${label}" placeholder="${label}"></textarea>
      <output>0 words</output> · <small>Copy your draft before leaving this page.</small>`;
  }

  function study() {
    const tables = Object.values(structures).map(group => `
      <details class="gt-card lesson-guide">
        <summary>${group.title}</summary><p>${group.formula}</p><p>${group.summary}</p>
        ${group.rows.map(([form,fr,en,tip]) => `<div class="round-example">
          <div><small>${form}</small><br><b lang="fr">${fr}</b><p>${en}</p><small>${tip}</small></div>
          <button type="button" class="round-btn" data-round="sound" data-phrase="${fr}" aria-label="Listen">▶</button>
        </div>`).join('')}
      </details>`).join('');
    return `<section class="gt-card lesson-guide">
      <div class="eyebrow">${lesson}</div><h2>Voyages et durée</h2>
      <button class="btn btn-secondary" data-start-deck="${lesson}">Study the photos</button>
      <button class="btn btn-primary" data-gflash-topic="s910" data-grammar-nav="challenge">Build sentences</button>
      <details><summary>Les trois sons de plus</summary>
        <p><b>[ply]</b> plus grand · Je n’en veux plus. (I don’t want any more.)</p>
        <p><b>[plyz]</b> plus agréable · plus habile. Link to the vowel or silent h.</p>
        <p><b>[plys]</b> Je dors plus. · J’en veux plus. (I want more.)</p>
        <p>De plus en plus vite → faster and faster. De mieux en mieux → better and better.</p>
      </details>
      <details><summary>Repères de temps</summary>
        <p>Du lundi au vendredi · Monday to Friday. De neuf heures à midi · from nine until noon. Vers midi · around noon.</p>
        <p>À partir de demain · starting tomorrow. Jusqu’en mai · until May. Jusqu’à lundi · until Monday.</p>
        <p>Le lundi · on Mondays. Le 15 avril · on 15 April. Au XXIᵉ siècle · in the 21st century.</p>
        <p>Pendant mon séjour · during my stay. Depuis ma fenêtre · from my window.</p>
      </details>
      <details><summary>Lire et écrire une carte postale</summary>
        <p lang="fr">Salut Luc ! Je suis à Marseille depuis lundi. Hier, il faisait gris, alors j’ai visité un musée. Aujourd’hui, je profite du soleil à la plage. Demain, je vais prendre le bateau pour visiter une île. J’ai hâte de te revoir ! Bisous, Zoé</p>
        <p>Pourquoi Zoé a-t-elle visité un musée ? Que va-t-elle faire demain ?</p>
        <details><summary>Check your answers</summary><p>Parce qu’il faisait gris. Elle va prendre le bateau pour visiter une île.</p></details>
        <p>Write at least 40 words to a friend. Include your destination, yesterday’s weather, a visit and tomorrow’s plans.</p>
        ${practice('Write your postcard in French')}
      </details>
      <details><summary>Répondre à un ami</summary>
        <p lang="fr">« Je vais visiter ta ville cet été. Comment c’est ? »</p>
        <p>Reply to your friend. Describe the atmosphere, compare two places and suggest an activity.</p>
        ${practice('Write your reply in French')}
        <details><summary>Example reply</summary><p lang="fr">Salut ! Quelle bonne nouvelle ! Ma ville est très animée. Le quartier du port est plus calme que le centre. On peut y goûter aux spécialités locales. Tu vas adorer la vue ! À bientôt !</p></details>
      </details></section>${tables}`;
  }
  return {lesson, photos, structures, challenges, study};
})();
