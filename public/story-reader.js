'use strict';

const StoryReader = (() => {
  // Slashes mark natural breath groups. The model voice reads the whole sentence in Shadow mode.
  const stories = [
    {
      id:'cat', title:'Le voleur du matin', level:'A1.1', city:'Paris',
      hook:'Where did breakfast go?',
      scenes:[
        ['Il est sept heures. / Mon café est chaud. / Mais où est mon croissant ?',
          'It’s seven. My coffee is hot. But where’s my croissant?',
          'sept heures · Sound the t in sept and link it to heures. The h is silent.'],
        ['Je regarde par terre. / Il y a des miettes / devant la porte.',
          'I look down. There are crumbs in front of the door.',
          'miettes · Say “myèt” in one syllable. The final es is silent.'],
        ['Sur le balcon, / je vois une queue orange / derrière les fleurs.',
          'On the balcony, I see an orange tail behind the flowers.',
          'queue · The whole word is one syllable, /kø/. Round your lips for eu.'],
        ['C’est mon chat ! / Il mange mon croissant. / Bon appétit, Félix !',
          'It’s my cat! He’s eating my croissant. Enjoy your meal, Félix!',
          'chat · Start with a soft “sh” sound. Leave the final t silent.']
      ],
      question:'Qui mange le croissant ?', choices:['Un chat','Un oiseau','Un voisin'], answer:0,
      clue:'Une queue orange means an orange tail.'
    },
    {
      id:'bag', title:'La mauvaise valise', level:'A1.2', city:'Nice',
      hook:'One flight. Two identical bags.',
      scenes:[
        ['À l’aéroport, / je prends une valise bleue / avec un ruban jaune.',
          'At the airport I pick up a blue suitcase with a yellow ribbon.',
          'jaune · The j sounds like the middle of “measure”. The letters au make one closed o.'],
        ['Je l’ouvre. / Il y a une perruque / et dix nez rouges !',
          'I open it. There’s a wig and ten red noses!',
          'dix nez · Before the consonant n, dix sounds like “dee”. The z in nez is silent.'],
        ['Un grand monsieur / cherche sa valise. / Il porte un petit chapeau bleu.',
          'A tall man is looking for his suitcase. He’s wearing a little blue hat.',
          'monsieur · Say /mə.sjø/ in two syllables. The final r is silent.'],
        ['C’est un clown ! / On échange nos valises / et il me donne un nez rouge.',
          'It’s a clown! We swap suitcases and he gives me a red nose.',
          'On échange · Link the n to the next vowel. Keep the first vowel nasal.']
      ],
      question:'À qui est la valise au ruban jaune ?', choices:['À un médecin','À un pilote','À un clown'], answer:2,
      clue:'Think of someone who would pack a wig and ten red noses.'
    },
    {
      id:'island', title:'Le secret de l’île', level:'A1.3', city:'Marseille',
      hook:'A light across the water. A sound in the dark.',
      scenes:[
        ['Hier soir, / il faisait déjà nuit / quand j’ai vu une lumière sur l’île.',
          'Last night it was already dark when I saw a light on the island.',
          'faisait · In this form, the first vowel is a relaxed /ə/. Say /fə.zɛ/.'],
        ['C’était la fenêtre du château / qui brillait. / On entendait un violon.',
          'It was the castle window that was shining. You could hear a violin.',
          'brillait · The ill sounds like the y in “yes”. The ending ait sounds like è.'],
        ['J’ai pris le dernier bateau. / La musique était / de plus en plus forte.',
          'I took the last boat. The music was getting louder and louder.',
          'de plus en plus forte · Link the first plus to en with a z. The second s is silent.'],
        ['Dans la cour du château, / des musiciens jouaient / sous les étoiles. / Quel concert !',
          'In the castle courtyard, musicians were playing under the stars. What a concert!',
          'jouaient · The ending aient sounds like è. Link les étoiles with a z.']
      ],
      question:'Qu’est-ce qui se passe sur l’île ?', choices:['Un match','Un concert','Un marché'], answer:1,
      clue:'Listen for the instrument in the second scene.'
    }
  ];
  const modes = ['Words','Echo','Shadow','Class'];
  let story, owner, scene = 0, mode = 1, slow = false, prediction, quiz = false, done = false;
  let run = 0, utterance, timer, fallback;
  const root = () => document.getElementById('story-reader');
  const progress = () => activeProfile().readingStories || {};
  const picture = (id, i) => `<div aria-hidden="true" class="story-art" style="background-image:url('assets/stories/${id}.webp');background-position:${i%2?'99%':'1%'} ${i>1?'99%':'1%'}"></div>`;
  const button = (key, label, style='btn-white', value='') =>
    `<button class="btn ${style}" data-story="${key}" value="${value}">${label}</button>`;

  function catalog() {
    const saved = progress();
    return `<section class="story-shelf">
      <div class="eyebrow">Reading karaoke</div>
      <h2>Read a mystery aloud</h2>
      ${stories.map(s => `<button data-story="open" value="${s.id}" class="story-cover">
        ${picture(s.id,0)}
        <span><small>${s.level} · ${s.city}${saved[s.id]?.reads ? ' · ✓ Read' : ''}</small>
        <strong lang="fr">${s.title}</strong>${s.hook}</span><b>›</b>
      </button>`).join('')}
    </section>`;
  }

  function status(message) {
    const label = root()?.querySelector('[role=status]');
    if (label) label.textContent = message;
  }

  function stop() {
    run++;
    clearTimeout(timer);
    timer = null;
    clearInterval(fallback);
    if (utterance) window.speechSynthesis?.cancel();
    utterance = null;
    root()?.querySelectorAll('.lit,.speaking-group').forEach(el => el.classList.remove('lit','speaking-group'));
    const play = root()?.querySelector('[data-story=play]');
    if (play) play.textContent = '▶ Play';
    status('');
  }

  function sentence(i) {
    return story.scenes[i][0].split(' / ').join(' ');
  }
  function transcript() {
    return story.scenes[scene][0].split(' / ').map(group => {
      const tokens = group.split(' ');
      const words = tokens.map(word => {
        if (/^[?!]$/.test(word)) return word;
        return `<button data-story="word" lang="fr">${word}</button>`;
      });
      return `<span class="breath">${words.join(' ')}</span>`;
    }).join(mode === 1 ? ' <span class="slash">/</span> ' : ' ');
  }

  function play(single) {
    stop();
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      status('Voice unavailable. You can read the text aloud on your own.');
      return;
    }
    const token = run;
    const panel = root();
    const groups = [...panel.querySelectorAll('.breath')];
    const words = [...panel.querySelectorAll('[data-story=word]')];
    const parts = single ? [single] : mode === 0 ? words : mode === 1 ? groups : [panel.querySelector('.story-lines')];
    const playButton = panel.querySelector('[data-story=play]');
    playButton.textContent = '■ Stop';
    ParlezAudio.unlock();
    speechSynthesis.cancel();

    function read(i) {
      if (token !== run) return;
      if (i === parts.length) {
        stop();
        status(single ? 'Try it aloud.' : 'Your turn. Read the scene aloud.');
        return;
      }
      const part = parts[i];
      const text = part.textContent.trim();
      const active = part.matches('button') ? [part] : [...part.querySelectorAll('button')];
      const voice = new SpeechSynthesisUtterance(text);
      utterance = voice;
      voice.lang = 'fr-FR';
      const french = ParlezAudio.getBestVoice();
      if (french) voice.voice = french;
      voice.rate = slow ? 0.65 : mode === 0 ? 0.78 : 0.93;
      let offset = 0;
      const starts = active.map(word => {
        const start = text.indexOf(word.textContent, offset);
        offset = start + word.textContent.length;
        return start;
      });
      function highlight(index) {
        if (utterance !== voice || token !== run) return;
        active.forEach((word,j) => word.classList.toggle('lit',index === j));
      }
      const fail = () => {
        if (utterance !== voice) return;
        stop();
        status('Audio unavailable. Check your French voice and tap Play again.');
      };
      timer = setTimeout(fail,15000);
      voice.onstart = () => {
        if (utterance !== voice) return;
        status(single ? 'Listen to the word' : mode === 2 ? 'Read with the voice' : 'Listen');
        highlight(0);
        // Some mobile voices omit word boundaries. Follow text length until a real boundary arrives.
        const started = performance.now();
        fallback = setInterval(() => {
          const position = (performance.now()-started)*voice.rate/78;
          highlight(starts.filter(n => n <= position).length-1);
        },70);
      };
      voice.onboundary = event => {
        if (utterance !== voice || event.name === 'sentence' || event.charIndex <= 0) return;
        clearInterval(fallback);
        highlight(starts.filter(n => n <= event.charIndex).length-1);
      };
      voice.onerror = fail;
      voice.onend = () => {
        if (token !== run || utterance !== voice) return;
        clearTimeout(timer);
        timer = null;
        clearInterval(fallback);
        utterance = null;
        active.forEach(word => word.classList.remove('lit'));
        if (single || mode === 2) return read(i+1);
        part.classList.add('speaking-group');
        status('Your turn · Repeat aloud');
        timer = setTimeout(() => {
          part.classList.remove('speaking-group');
          read(i+1);
        },Math.max(1100, text.length*96/voice.rate));
      };
      try { speechSynthesis.speak(voice); } catch { fail(); }
    }
    read(0);
  }

  function body() {
    if (done) {
      const count = progress()[story.id].reads;
      return `${picture(story.id,3)}<h2>Bravo, ${esc(activeProfile().name)} !</h2>
        <p>${story.title} · ${count} classroom ${count===1?'read':'reads'}</p>
        ${button('open','Next mystery →','btn-primary',stories[(stories.indexOf(story)+1)%stories.length].id)}
        ${button('open','Read again','btn-white',story.id)}`;
    }
    if (mode === 3) {
      return `<p class="story-note">Read the whole story aloud, as you would in class.</p>
        <p class="story-lines" lang="fr">${story.scenes.map((_,i)=>sentence(i)).join(' ')}</p>
        ${button('finish','I read it aloud ✓','btn-primary')}`;
    }
    if (quiz) {
      return `${picture(story.id,2)}
        <p class="story-note">Predict the ending</p>
        <h2 lang="fr">${story.question}</h2>
        <div class="story-choices">${story.choices.map((choice,i)=>button('choose',choice,'btn-white',i)).join('')}</div>`;
    }
    const [,translation,tip] = story.scenes[scene];
    const help = ['Listen and repeat one word at a time.','Repeat each phrase during the pause.','Speak along with the highlighted words.'];
    const result = scene === 3 && prediction !== undefined ?
      `<p class="story-note">${prediction === story.answer ? 'Correct!' : 'The answer is ' + story.choices[story.answer] + '.'} ${story.clue}</p>` : '';
    return `${picture(story.id,scene)}${result}
      <div class="story-lines" lang="fr">${transcript()}</div>
      <div class="story-controls">
        ${button('speed',slow?'Slow ✓':'Normal')}
        ${button('play','▶ Play','btn-primary')}
        ${button('repeat','↻ Replay')}
      </div>
      <div role="status" class="story-note"></div>
      <small>${help[mode]} Tap a word to hear it.</small>
      <details><summary>Meaning &amp; reading tip</summary><p>${translation}</p><strong>${tip}</strong></details>
      <div class="story-row">
        ${scene ? button('back','← Back') : ''}
        ${button('next',scene===3?'Classroom read →':scene===2?'Make a guess →':'Next scene →','btn-secondary')}
      </div>`;
  }

  function page() {
    if (owner !== activeProfile().id) story = null;
    if (!story) return '';
    return `<section id="story-reader">
      <div class="story-row">${button('close','‹ Stories')}<b>${story.city} · ${story.level}</b></div>
      <h2 lang="fr">${story.title}</h2>
      ${done || quiz ? '' : `<div class="story-modes">${modes.map((label,i)=>
        `<button data-story="mode" value="${i}" aria-pressed="${mode===i}">${label}</button>`).join('')}</div>`}
      ${mode===3 || done ? '' : `<div class="story-track" aria-label="Scene ${scene+1} of 4">${story.scenes.map((_,i)=>`<i class="${i<=scene?'filled':''}"></i>`).join('')}</div>`}
      ${body()}
    </section>`;
  }

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-story]');
    if (!el) return;
    const key = el.dataset.story;
    if (key === 'word') return play(el);
    if (key === 'play' && (utterance || timer)) return stop();
    if (key === 'play' || key === 'repeat') return play();
    stop();
    switch (key) {
      case 'open':
        story = stories.find(s => s.id === el.value);
        owner = activeProfile().id;
        scene = 0;
        mode = 1;
        prediction = undefined;
        done = quiz = false;
        break;
      case 'close': story = null; break;
      case 'mode': mode = Number(el.value); break;
      case 'speed':
        slow = !slow;
        el.textContent = slow ? 'Slow ✓' : 'Normal';
        return;
      case 'back': scene--; break;
      case 'next':
        if (scene === 2 && prediction === undefined) quiz = true;
        else if (scene === 3) mode = 3;
        else scene++;
        break;
      case 'choose':
        prediction = Number(el.value);
        quiz = false;
        scene++;
        break;
      case 'finish': {
        const records = activeProfile().readingStories ??= {};
        const previous = records[story.id];
        records[story.id] = { reads:(previous?.reads || 0)+1, lastRead:Date.now() };
        if (!persist()) {
          if (previous) records[story.id] = previous;
          else delete records[story.id];
          return;
        }
        done = true;
        break;
      }
    }
    render();
    window.scrollTo(0,0);
  });
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  return { page, catalog, stop };
})();
