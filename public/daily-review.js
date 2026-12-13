'use strict';

// A round is ephemeral. Only the original scheduler updates card intervals and review counts.
const DailyReview = (() => {
  const limits = new Map([[5, 6], [10, 14], [20, 28], [0, Infinity]]);
  const groups = {
    ...Seances910.photos,
    routine: ['wake','rise','hair','brush','chore-groceries','chore-cooking','chore-vacuum','gloves'],
    home: ['dress','walk','bedtime','sleep','breakfast','makebed','dishes','plants','bike'],
    clothes: ['hat','scarf','dressobj','shoes','shirt','pants','skirt','socks','cloth-sweater'],
    weather: ['rain','snow','cold','hot','sun','wind','clouds','eat-before','eat-now'],
    everyday: ['eat-after','red-dress','cloth-coat','cloth-winter','chore-laundry','coffee','work','shower','pen'],
    health: ['s56-runny-nose','s56-sneeze','s56-cough-types','s56-chills-shivers','s56-insomnia-night',
      's56-hurt-knee','s56-blood-pressure','med-thermometer-temp','med-bandaids-box'],
    travel: ['transit-bus','transit-metro','transit-tram','board-bus','alight-bus',null,
      'phone-call','house-home','neighborhood-street'],
    hobbies: ['dog','cat','cup-coffee','cup-tea','chess-board','guitar','book-reading','sport-running','hiking-trail'],
    places: ['park-rollercoaster-ride','park-carousel-spin','park-picnic-lawn','gym-fitness-room',
      'class-dance-yoga-pose','swim-pool-water','home-water-leak','home-clogged-sink','pro-plumber'],
    alternate: ['wake','rise','hair','brush','chore-groceries','chore-cooking','chore-vacuum','dishes','bike']
  };
  const aliases = new Map(Object.entries({
    'routine-wake':'wake', 'routine-rise':'rise', 'chore-dishes':'dishes',
    'cloth-shirt':'shirt', 'cloth-pants':'pants', 'cloth-dress':'dressobj', 'cloth-skirt':'skirt',
    'cloth-sneakers':'shoes', 'cloth-mittens':'gloves', 'transit-bike':'bike', 'transit-walk':'walk',
    'action-now':'eat-now', 'action-just-done':'eat-after', 'action-future':'eat-before'
  }));
  const photos = new Map();
  for (const [group, scenes] of Object.entries(groups)) {
    scenes.forEach((scene, index) => {
      if (!scene) return;
      if (!photos.has(scene)) photos.set(scene, []);
      photos.get(scene).push({group, index});
    });
  }
  const concept = c => aliases.get(c.scene) || c.scene;
  function photo(c) {
    const variants = photos.get(concept(c));
    if (!variants) return '';
    const {group, index} = variants[(progressFor(c).reviews || 0) % variants.length];
    const x = (index % 3) * 100 + 1;
    const y = Math.floor(index / 3) * 100 + 1;
    return `<svg class="study-photo" viewBox="0 0 98 98" role="img" aria-label="Flashcard photo">
      <svg width="98" height="98" overflow="hidden" style="width:98px;height:98px;max-height:none;border-radius:0">
        <image x="-${x}" y="-${y}" width="300" height="300" href="assets/photos/${group}.webp"/>
      </svg>
    </svg>`;
  }

  function minutes() {
    const target = activeProfile().prefs.roundMinutes;
    return limits.has(target) ? target : 10;
  }
  function durationPicker() {
    return `<div class="round-length" role="group" aria-label="Approximate review time">
      ${[...limits.keys()].map(n => `<button type="button" data-round="duration" value="${n}"
        aria-pressed="${minutes() === n}">${n ? n + ' min' : 'All'}</button>`).join('')}
    </div>`;
  }

  function plan(pool) {
    const cards = [];
    const due = [], fresh = [];
    for (const id of pool) {
      const grammar = isGrammarReviewId(id);
      const progress = grammar ? grammarProgressFor(rawGrammarId(id)) : activeProfile().progress[id];
      const list = progress?.reviews ? due : fresh;
      list.push({ id, grammar, interval: progress?.interval || 0 });
    }
    // Keep the weakest items first within each deck, with one familiar item to open.
    const warmup = due.findIndex(item => !item.grammar && item.interval >= 3);
    if (warmup > 0) due.unshift(...due.splice(warmup, 1));
    const limit = limits.get(minutes());
    for (const list of [due, fresh]) {
      const vocab = list.filter(item => !item.grammar);
      const grammar = list.filter(item => item.grammar);
      while (cards.length < limit && (vocab.length || grammar.length)) {
        const takeGrammar = !vocab.length || (grammar.length && cards.length % 3 === 2);
        cards.push((takeGrammar ? grammar : vocab).shift().id);
      }
    }
    return { cards, attempts: new Map(), started: Date.now(), warmup: warmup >= 0 };
  }

  function track(round, id, level, missed) {
    const entry = round.attempts.get(id) || { first: missed ? 'again' : level, tries: 0 };
    entry.tries++;
    entry.last = level;
    round.attempts.set(id, entry);
    // A slow card can return twice. Its next due date remains in the normal schedule.
    return entry.tries < 3;
  }

  function sound(text, label = 'Listen', rate = 0.85) {
    return `<button type="button" class="btn btn-secondary" data-round="sound" data-phrase="${esc(text)}"
      data-speed="${rate}">${icon('sound')} ${label}</button>`;
  }
  function tools(text) {
    return `<div class="round-tools">${sound(text)}${sound(text,'Slow',0.6)}
      ${window.MediaRecorder && navigator.mediaDevices?.getUserMedia ?
        '<button type="button" class="btn btn-white" data-round="record">Record</button>' : ''}
      <button type="button" class="btn btn-white" data-round="play" hidden>My voice</button></div>`;
  }
  function action(name, label, style = 'btn-primary') {
    return `<button type="button" class="btn ${style}" data-round="${name}">${label}</button>`;
  }

  function card(session, c, header) {
    const round = session.round;
    const previous = round.attempts.get(c.id);
    const done = round.attempts.size;
    const stage = previous ? 'Try again' : round.warmup && !done ? 'Warm-up' :
      progressFor(c).reviews ? 'Recall' : 'New';
    const mode = activeProfile().prefs.frontMode;
    const instruction = c.kind === 'action' ? 'Say what you do in French' :
      c.kind === 'vocab' ? 'Say the French expression' : 'Say a sentence in French';
    const picture = mode === 'english' ? `<div class="english-front">${esc(c.englishPrompt)}</div>` : visual(c);
    const phon = cardPhonetic(c);
    const gender = window.ParlezGender;
    const example = c.frenchExample ? `<div class="round-example">
      <div><strong lang="fr">${esc(c.frenchExample)}</strong>
      ${c.exampleEnglish ? `<p>${esc(c.exampleEnglish)}</p>` : ''}</div>
      <button class="round-btn" data-round="sound" data-phrase="${esc(c.frenchExample)}" aria-label="Listen to example">${icon('sound')}</button>
    </div>` : '';
    const front = `<div class="review-scene">${picture}</div>
      ${mode === 'mixed' ? renderFrontPromptArea(c) : ''}
      <button class="btn btn-primary btn-lg btn-block" data-action="reveal">Reveal French ${icon('eye')}</button>`;
    const back = `<div class="answer">
      <h2 lang="fr">${gender ? gender.formatAnswerHTML(c) : esc(c.frenchAnswer)}</h2>
      <p>${esc(c.englishPrompt)}</p>
      ${phon.word ? `<span class="word-phonetic">${esc(phon.word)}</span>` : ''}
      ${tools(c.frenchAnswer)}${example}
      <div class="rating-row">${['again','hard','good','easy'].map((level,i) => {
        const next = calcNextSchedule(c,level);
        const label = next.requeue && (previous?.tries || 0) >= 2 ? 'Later' : next.label;
        return `<button class="btn ${i===2?'btn-primary':'btn-white'}" data-rate="${level}">
          ${['Again','Hard','Good','Easy'][i]}<span>${esc(label)}</span></button>`;
      }).join('')}</div>
      ${renderPronunciationDecoder(c)}
    </div>`;
    return `<div class="review-layout daily-round">${header}
      <div class="round-meta"><span>${stage} · ${esc(c.topic)}</span><span>${done} / ${round.cards.length} seen</span></div>
      <div class="review-progress"><div style="width:${100 * done / round.cards.length}%"></div></div>
      <section class="review-card round-card">
        <div class="round-meta"><strong>${revealed ? 'Check your answer' : instruction}</strong>
        <button class="round-btn" data-action="card-details" data-card-id="${esc(c.id)}" aria-label="Card details">${icon('dots')}</button></div>
        ${revealed ? back : front}
      </section>
      <div class="round-footer">${action('wrap','Finish this round','btn-white')}</div>
    </div>`;
  }

  // Keep spoken constructions explicit. Generic cards use their own complete examples.
  const actions = {
    wake: ['je me réveille','I wake up','elle se réveille','she wakes up','me réveiller','wake up','woken up'],
    rise: ['je me lève','I get up','elle se lève','she gets up','me lever','get up','gotten up'],
    makebed: ['je fais mon lit','I make my bed','elle fait son lit','she makes her bed','faire mon lit','make my bed','made my bed'],
    shower: ['je me douche','I shower','elle se douche','she showers','me doucher','shower','showered'],
    dress: ['je m’habille','I get dressed','elle s’habille','she gets dressed','m’habiller','get dressed','gotten dressed'],
    hair: ['je me coiffe','I do my hair','elle se coiffe','she does her hair','me coiffer','do my hair','done my hair'],
    breakfast: ['je prends mon petit-déjeuner','I have breakfast','elle prend son petit-déjeuner','she has breakfast','prendre mon petit-déjeuner','have breakfast','had breakfast'],
    brush: ['je me brosse les dents','I brush my teeth','elle se brosse les dents','she brushes her teeth','me brosser les dents','brush my teeth','brushed my teeth'],
    work: ['je commence à travailler','I start work','elle commence à travailler','she starts work','commencer à travailler','start work','started work'],
    coffee: ['je fais une pause café','I take a coffee break','elle fait une pause café','she takes a coffee break','faire une pause café','take a coffee break','taken a coffee break'],
    walk: ['je me promène','I go for a walk','elle se promène','she goes for a walk','me promener','go for a walk','gone for a walk'],
    bike: ['je fais du vélo','I ride my bike','elle fait du vélo','she rides her bike','faire du vélo','ride my bike','ridden my bike'],
    plants: ['je m’occupe de mes plantes','I care for my plants','elle s’occupe de ses plantes','she cares for her plants','m’occuper de mes plantes','care for my plants','cared for my plants'],
    'chore-vacuum': ['je passe l’aspirateur','I vacuum','elle passe l’aspirateur','she vacuums','passer l’aspirateur','vacuum','vacuumed'],
    'chore-laundry': ['je fais la lessive','I do laundry','elle fait la lessive','she does laundry','faire la lessive','do laundry','done laundry'],
    'chore-groceries': ['je fais les courses','I buy groceries','elle fait les courses','she buys groceries','faire les courses','buy groceries','bought groceries'],
    'chore-cooking': ['je fais la cuisine','I cook','elle fait la cuisine','she cooks','faire la cuisine','cook','cooked'],
    dishes: ['je fais la vaisselle','I wash the dishes','elle fait la vaisselle','she washes the dishes','faire la vaisselle','wash the dishes','washed the dishes'],
    bedtime: ['je me couche','I go to bed','elle se couche','she goes to bed','me coucher','go to bed','gone to bed'],
    sleep: ['je m’endors','I fall asleep','elle s’endort','she falls asleep','m’endormir','fall asleep','fallen asleep']
  };
  const contrasts = [
    ['s910-simple','s910-double'], ['s910-sac','s910-valise'], ['wake','rise'], ['hair','brush'], ['bedtime','sleep'], ['rain','snow'], ['cold','hot'],
    ['eat-before','eat-now','eat-after'], ['board-bus','alight-bus'], ['cup-tea','cup-coffee'],
    ['dressobj','skirt'], ['clock-215','clock-230','clock-245'], ['transit-metro','transit-tram','transit-bus']
  ];
  const capitalize = phrase => phrase.charAt(0).toUpperCase() + phrase.slice(1);
  function story(cards) {
    const order = Object.keys(actions);
    const steps = cards.slice(0,3).map(c => concept(c)).sort((a,b) => order.indexOf(a) - order.indexOf(b));
    const level = Math.min(...cards.slice(0,3).map(c => progressFor(c).interval || 0));
    const stage = level < 3 ? 0 : 1 + (activeProfile().practiceStats?.stories || 0) % 3;
    const prompts = [
      ['Qu’est-ce que tu fais dans la journée ?', 'Describe your day in order.'],
      ['Qu’est-ce que Léa fait dans la journée ?', 'Describe Léa’s day in order.'],
      ['Qu’est-ce que tu vas faire ?', 'Say what you are going to do in order.'],
      ['Qu’est-ce que tu viens de faire ?', 'Say what you just did in order.']
    ];
    const phrases = steps.map(key => {
      const [me,i,elle,she,verb,english,past] = actions[key];
      if (stage === 1) return [elle,she];
      if (stage === 2) return ['je vais ' + verb,'I am going to ' + english];
      if (stage === 3) return ['je viens de ' + verb,'I have just ' + past];
      return [me,i];
    });
    return {
      story: true, cards: steps.map(key => cards.find(c => concept(c) === key)),
      question: prompts[stage][0], prompt: prompts[stage][1],
      fr: capitalize(phrases.map(pair => pair[0]).join(', puis ')) + '.',
      en: capitalize(phrases.map(pair => pair[1]).join(', then ')) + '.'
    };
  }

  function conversation(c) {
    const key = concept(c);
    const clothing = {
      hat:['un bonnet','a beanie'], scarf:['une écharpe','a scarf'], dressobj:['une robe','a dress'],
      shoes:['des baskets','sneakers'], shirt:['une chemise','a shirt'], pants:['un pantalon','trousers'],
      skirt:['une jupe','a skirt'], socks:['des chaussettes','socks'], gloves:['des moufles','mittens'],
      'cloth-sweater':['un pull','a sweater'], 'cloth-coat':['un manteau','a coat']
    };
    if (Object.hasOwn(clothing,key)) {
      const [item,meaning] = clothing[key];
      return {question:'Qu’est-ce que tu portes aujourd’hui ?', prompt:'Describe what you’re wearing.',
        fr:`Aujourd’hui, je porte ${item}.`, en:`Today I’m wearing ${meaning}.`};
    }
    if (groups.weather.slice(0,7).includes(key)) {
      return {question:'Quel temps fait-il chez toi ?', prompt:'Describe the weather where you live.',
        fr:c.frenchAnswer, en:c.englishPrompt};
    }
    if (key.startsWith('clock-')) {
      return {question:'Excuse-moi, tu as l’heure ?', prompt:'Answer with the time on the clock.',
        fr:c.frenchAnswer, en:c.englishPrompt};
    }
    if (['transit-bus','transit-metro','transit-tram'].includes(key)) {
      const vehicle = {'transit-bus':['le bus','the bus'], 'transit-metro':['le métro','the subway'],
        'transit-tram':['le tram','the tram']}[key];
      return {question:'Comment est-ce que tu vas au travail ?', prompt:'Describe your commute.',
        fr:`Je prends ${vehicle[0]}.`, en:`I take ${vehicle[1]}.`};
    }
    if (key === 'cup-coffee' || key === 'cup-tea') {
      return {question:'Bonjour ! Qu’est-ce que vous voulez boire ?', prompt:'Order a drink politely.',
        fr:key === 'cup-tea' ? 'Un thé, s’il vous plaît.' : 'Un café, s’il vous plaît.',
        en:key === 'cup-tea' ? 'A tea, please.' : 'A coffee, please.'};
    }
    return {question:'Et toi, que peux-tu dire sur cette image ?',
      prompt: 'Use this idea in a sentence of your own.',
      fr:c.frenchExample || c.frenchAnswer, en:c.frenchExample ? c.exampleEnglish : c.englishPrompt};
  }

  function prepareChallenges(round) {
    const previousPair = activeProfile().practiceStats?.missedPair || [];
    const priority = c => {
      const attempt = round.attempts.get(c.id);
      if (attempt?.first === 'again') return 0;
      if (attempt?.first === 'hard') return 1;
      if (previousPair.includes(c.id)) return 2;
      return isTrickyCard(c) ? 3 : 4;
    };
    const seen = state.cards.filter(c => round.attempts.has(c.id)).sort((a,b) => priority(a)-priority(b));
    if (!seen.length) return [];
    const known = state.cards.filter(c => !round.attempts.has(c.id) && progressFor(c).reviews)
      .sort((a,b) => priority(a)-priority(b) || progressFor(b).lastReviewed-progressFor(a).lastReviewed);
    const unique = [];
    const scenes = new Set();
    for (const c of [...seen, ...known]) {
      if (!scenes.has(concept(c)) && c.frenchAnswer) {
        unique.push(c);
        scenes.add(concept(c));
      }
    }
    const challenges = [];
    const target = unique[0];
    if (!target) return [];
    const contrast = contrasts.find(set => set.includes(concept(target)));
    const candidates = unique.slice(1).filter(c => c.frenchAnswer !== target.frenchAnswer);
    const other = candidates.find(c => previousPair.includes(c.id) && previousPair.includes(target.id)) ||
      candidates.find(c => contrast?.includes(concept(c))) || candidates.find(c => c.topic === target.topic) || candidates[0];
    if (other && 'speechSynthesis' in window) {
      const choices = Math.random() < 0.5 ? [target,other] : [other,target];
      challenges.push({kind:'listen', cards: choices, target});
    }
    const routine = unique.filter(c => Object.hasOwn(actions, concept(c)) && !c.customImage);
    const hasStory = routine.some(c => round.attempts.has(c.id));
    const dialogue = seen.find(c => !routine.includes(c) && c.frenchExample);
    if (hasStory) challenges.push({kind:'speak', ...story(routine)});
    if (!hasStory || (dialogue && minutes() !== 5)) {
      const c = dialogue || target;
      challenges.push({kind:'speak', cards:[c], ...conversation(c)});
    }
    return challenges;
  }

  function listening(task) {
    const answered = task.choice !== undefined;
    const choices = task.cards.map((c, i) => {
      const correct = c === task.target;
      const status = answered && correct ? 'match' : answered && task.choice === i ? 'miss' : '';
      return `<button type="button" class="round-choice ${status}" data-round="choose" value="${i}"
          ${answered || !task.played ? 'disabled' : ''}>
          ${visual(c)}<span>${answered ? (correct ? '✓ ' : '') + esc(c.frenchAnswer) : i+1}</span>
          ${answered ? `<small>${esc(c.englishPrompt)}</small>` : ''}</button>`;
    }).join('');
    return `<div class="eyebrow">Listening</div><h2>Which picture did you hear?</h2>
      <div class="round-tools">${sound(task.target.frenchAnswer,'Play French') }${sound(task.target.frenchAnswer,'Slow',0.6)}</div>
      <div class="round-pictures">${choices}</div>
      ${answered ? `<p role="status">${task.correct?'You got it.':'Listen again and compare the two.'}</p>
        ${action('next','Continue')}` : action('next','Skip listening','btn-white')}`;
  }

  function speaking(task) {
    const images = task.cards.map(c => `<div>${visual(c)}</div>`).join('<span>→</span>');
    return `<div class="eyebrow">Speaking</div><h2>${task.cards.length > 1 ? 'Tell the story' : 'Your turn'}</h2>
      ${sound(task.question,'Hear the question')}<p>${esc(task.prompt)}</p>
      <div class="round-pictures">${images}</div>
      ${task.shown ? `<div class="round-example"><div><strong lang="fr">${esc(task.fr)}</strong>
        <p>${esc(task.en || '')}</p></div></div>${tools(task.fr)}
        <p>Could you say it on your own?</p>
        <div class="round-tools">${action('learning','Still learning','btn-white') }${action('spoken','Yes, I could')}</div>` :
        `<div class="round-tools">${action('model','Show an example') }${action('next','Skip','btn-white')}</div>`}`;
  }

  function recap(session) {
    const round = session.round;
    const results = [...round.attempts.values()];
    const first = results.filter(r => r.first !== 'again').length;
    const recovered = results.filter(r => r.tries > 1 && r.first === 'again' && ['good','easy'].includes(r.last)).length;
    const missed = round.tasks.filter(task => task.correct === false).flatMap(task => task.cards);
    const focus = state.cards.filter(c => {
      const result = round.attempts.get(c.id);
      return missed.includes(c) || result?.last === 'hard' || result?.last === 'again';
    }).slice(0,3);
    const next = getReviewPool('Due now').length;
    const seconds = Math.floor((round.ended - round.started)/1000);
    const bonus = round.tasks.filter(task => task.correct !== undefined).map(task => {
      const label = task.kind === 'listen' ? 'Listening' : task.story ? 'Story · self-rated' : 'Reply · self-rated';
      return `<div class="round-meta"><span>${label}</span><b>${task.correct ? 'Got it' : 'Keep practising'}</b></div>`;
    }).join('');
    return `<div class="review-layout daily-round"><section class="review-card round-end">
      <div class="eyebrow">Round complete · ${Math.floor(seconds/60)}m ${seconds%60}s</div>
      <h2>${first} of ${results.length} on the first try</h2>
      <div class="round-meta"><span>Recalled on retry</span><b>${recovered}</b></div>
      ${bonus}
      ${focus.length ? `<div class="round-example"><div><strong>Next focus</strong>
        ${focus.map(c => `<p lang="fr">${esc(c.frenchAnswer)}</p>`).join('')}</div></div>` : ''}
      ${session.grammarMistakes.length ? '<button class="btn btn-secondary" data-action="practice-missed-grammar">Review grammar mistakes</button>' : ''}
      <div class="round-tools">
      ${next ? `<button class="btn btn-primary" data-action="start-review">Next round · ${next} ready</button>` : ''}
      <button class="btn btn-white" data-view="home">Back home</button></div>
    </section></div>`;
  }

  function finish(session) {
    const round = session.round;
    if (!round.tasks) {
      round.tasks = prepareChallenges(round);
      round.step = 0;
    }
    const task = round.tasks[round.step];
    if (!task) {
      round.ended ??= Date.now();
      return recap(session);
    }
    return `<div class="review-layout daily-round"><section class="review-card round-end">
      ${task.kind === 'listen' ? listening(task) : speaking(task)}
    </section></div>`;
  }

  function score(task, correct) {
    const profile = activeProfile();
    const stats = profile.practiceStats ??= {};
    const skill = stats[task.kind] ??= { attempted:0, correct:0 };
    skill.attempted++;
    if (correct) skill.correct++;
    task.correct = correct;
    if (task.kind === 'listen') {
      if (!correct) stats.missedPair = task.cards.map(c => c.id);
      else if (stats.missedPair?.includes(task.target.id)) delete stats.missedPair;
    } else if (correct && task.story) {
      stats.stories = (stats.stories || 0) + 1;
    }
    persist();
  }

  function statsLine() {
    const stats = activeProfile().practiceStats;
    if (!stats) return '';
    const skill = (name, value) => value ? `<span>${name} <b>${value.correct}/${value.attempted}</b></span>` : '';
    return `<div class="round-stats">${skill('Listening',stats.listen)}${skill('Speaking · self-rated',stats.speak)}</div>`;
  }

  // Audio is kept in memory for the current answer only.
  let recording;
  let playback;
  function stopAudio() {
    if (recording) {
      const current = recording;
      recording = null;
      clearTimeout(current.timeout);
      if (current.recorder?.state === 'recording') current.recorder.stop();
      current.stream?.getTracks().forEach(track => track.stop());
    }
    if (playback) {
      playback.pause();
      URL.revokeObjectURL(playback.src);
      playback = null;
    }
  }
  async function record(button) {
    if (recording?.recorder?.state === 'recording') {
      recording.recorder.stop();
      return;
    }
    stopAudio();
    window.speechSynthesis?.cancel();
    const clip = {};
    recording = clip;
    const play = button.parentElement.querySelector('[data-round="play"]');
    play.hidden = true;
    button.disabled = true;
    try {
      clip.stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (recording !== clip || !button.isConnected) {
        clip.stream.getTracks().forEach(track => track.stop());
        return;
      }
      const recorder = clip.recorder = new MediaRecorder(clip.stream);
      const chunks = [];
      recorder.ondataavailable = event => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        clip.stream.getTracks().forEach(track => track.stop());
        if (recording !== clip) return;
        clearTimeout(clip.timeout);
        recording = null;
        button.textContent = 'Record';
        if (!chunks.length) return toast('No audio captured. Try again.');
        playback = new Audio(URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType})));
        play.hidden = false;
      };
      recorder.start();
      button.textContent = 'Stop';
      clip.timeout = setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, 20000);
    } catch {
      if (recording === clip) {
        stopAudio();
        toast('Microphone unavailable. You can still practise aloud.');
      }
    } finally {
      button.disabled = false;
    }
  }
  window.addEventListener('pagehide', stopAudio);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAudio();
      const button = document.querySelector('[data-round="record"]');
      if (button) button.textContent = 'Record';
      const play = document.querySelector('[data-round="play"]');
      if (play) play.hidden = true;
    }
  });

  function act(button) {
    const round = reviewSession?.round;
    const task = round?.tasks?.[round.step];
    switch (button.dataset.round) {
      case 'duration':
        activeProfile().prefs.roundMinutes = Number(button.value);
        persist();
        break;
      case 'record': return record(button);
      case 'play':
        window.speechSynthesis?.cancel();
        if (playback) {
          playback.currentTime = 0;
          playback.play().catch(() => toast('Could not play this recording.'));
        }
        return;
      case 'sound':
        if (recording) return toast('Stop recording first.');
        playback?.pause();
        if (task?.kind === 'listen' && !task.played) {
          task.played = true;
          document.querySelectorAll('[data-round="choose"]').forEach(el => el.disabled = false);
        }
        say(button.dataset.phrase, Number(button.dataset.speed) || 0.85, button);
        return;
      case 'wrap':
        if (!round.attempts.size) return navigate('home');
        reviewSession.index = reviewSession.ids.length;
        break;
      case 'choose':
        if (!task.played || task.choice !== undefined) return;
        task.choice = Number(button.value);
        score(task, task.cards[task.choice] === task.target);
        break;
      case 'model':
        task.shown = true;
        break;
      case 'spoken':
      case 'learning':
        score(task, button.dataset.round === 'spoken');
        round.step++;
        break;
      case 'next':
        round.step++;
        break;
    }
    render();
  }

  return { photo, durationPicker, statsLine, plan, track, card, finish, act, stopAudio };
})();
