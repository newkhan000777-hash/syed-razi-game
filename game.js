// Syed Razi — Main Game Engine (10-Level Math + All 12 Tenses Arena)
(function () {
  const STORE_KEY = 'syedrazi_class6_v1';
  const DATA = window.GAME_DATA;
  const AudioFX = window.GameAudio;
  const Visuals = window.GameVisuals;

  const $ = (id) => document.getElementById(id);

  function defaultState() {
    return {
      score: 0,
      stars: 0,
      correct: 0,
      wrong: 0,
      playSeconds: 0,
      bestStreak: 0,
      levels: {},
      trophies: [],
      settings: { music: true, sfx: true, urdu: true }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        settings: Object.assign({ music: true, sfx: true, urdu: true }, parsed.settings || {}),
        levels: parsed.levels || {},
        trophies: Array.isArray(parsed.trophies) ? parsed.trophies : []
      });
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  let state = loadState();
  let currentSubject = null;
  let currentLevel = null;
  let session = null;
  let liveStreak = 0;
  let sbSelected = [];
  let sbBankItems = [];
  let lastTrophyCount = 0;
  let currentTimer = null;

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function updateHUD() {
    const t = fmtTime(state.playSeconds);
    $('statTime').textContent = t;
    $('sideTime').textContent = t;
    $('statCorrect').textContent = state.correct;
    $('sideCorrect').textContent = state.correct;
    $('statWrong').textContent = state.wrong;
    $('sideWrong').textContent = state.wrong;
    $('statStars').textContent = state.stars;
    $('sideStars').textContent = state.stars;
    $('statScore').textContent = state.score;
    $('sideScore').textContent = state.score;
    $('statStreak').textContent = liveStreak;
  }

  function updateControlButtons() {
    $('btnMusic').classList.toggle('active', state.settings.music);
    $('btnSfx').classList.toggle('active', state.settings.sfx);
    $('btnLang').classList.toggle('active', state.settings.urdu);
    AudioFX.setMusic(state.settings.music);
    AudioFX.setSfx(state.settings.sfx);
  }

  function showScreen(name) {
    ['screenHome', 'screenLevels', 'screenPlay', 'screenSummary', 'screenTrophies'].forEach(id => {
      $(id).classList.toggle('active', id === name);
    });
    $('btnHomeSide').hidden = (name === 'screenHome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function totalPossibleStars() {
    return DATA.subjects.reduce((sum, s) => sum + s.levels.length * 3, 0);
  }

  function renderHome() {
    const maxStars = totalPossibleStars();
    const pct = maxStars ? Math.min(100, Math.round((state.stars / maxStars) * 100)) : 0;
    $('homeMasteryText').textContent = pct + '%';
    $('homeMasteryFill').style.width = pct + '%';

    const grid = $('subjectGrid');
    grid.innerHTML = '';
    DATA.subjects.forEach(subj => {
      let doneCount = 0;
      let subjStars = 0;
      subj.levels.forEach(l => {
        const rec = state.levels[l.id];
        if (rec && rec.done) doneCount++;
        if (rec && rec.stars) subjStars += rec.stars;
      });
      const card = document.createElement('button');
      card.className = 'subject-card';
      card.style.setProperty('--accent', subj.color);
      card.innerHTML = `
        <div class="subj-icon">${subj.icon}</div>
        <div class="subj-name">${subj.name}</div>
        <div class="subj-desc">${subj.desc}</div>
        <div class="subj-meta">
          <span>${doneCount}/${subj.levels.length} Levels</span>
          <span>⭐ ${subjStars}/${subj.levels.length * 3}</span>
        </div>
      `;
      card.onclick = () => {
        AudioFX.unlock();
        AudioFX.playTap();
        openSubject(subj.id);
      };
      grid.appendChild(card);
    });
    updateHUD();
    showScreen('screenHome');
  }

  function openSubject(subjectId) {
    currentSubject = DATA.subjects.find(s => s.id === subjectId);
    if (!currentSubject) return;
    $('levelSubjectTitle').textContent = `${currentSubject.icon} ${currentSubject.name}`;

    let done = 0, stars = 0;
    currentSubject.levels.forEach(l => {
      const r = state.levels[l.id];
      if (r && r.done) done++;
      if (r && r.stars) stars += r.stars;
    });
    $('levelSubjectSummary').innerHTML = `
      <span>${currentSubject.desc}</span>
      <strong>✅ ${done}/${currentSubject.levels.length} Done • ⭐ ${stars}/${currentSubject.levels.length * 3}</strong>
    `;

    const grid = $('levelGrid');
    grid.innerHTML = '';
    currentSubject.levels.forEach((lvl, idx) => {
      const rec = state.levels[lvl.id] || { stars: 0, bestAcc: 0, done: false };
      const starStr = '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars);
      const card = document.createElement('button');
      card.className = 'level-card' + (rec.done ? ' done' : '');
      card.innerHTML = `
        <div class="lvl-top">
          <span class="lvl-num">Mission ${idx + 1}</span>
          <span class="lvl-stars">${starStr}</span>
        </div>
        <div class="lvl-title">${lvl.title}</div>
        <div class="lvl-sub">${lvl.sub}</div>
        <div class="lvl-foot">
          <span>${lvl.questions.length} Sawal</span>
          <span>${rec.done ? 'Best: ' + rec.bestAcc + '%' : 'Play ➜'}</span>
        </div>
      `;
      card.onclick = () => {
        AudioFX.unlock();
        AudioFX.playTap();
        startLevel(currentSubject, lvl, false);
      };
      grid.appendChild(card);
    });
    showScreen('screenLevels');
  }

  function startQuickMix() {
    AudioFX.unlock();
    AudioFX.playTap();
    const mathPool = [];
    const tensePool = [];
    DATA.subjects.forEach(s => {
      s.levels.forEach(l => {
        l.questions.forEach(q => {
          const item = Object.assign({}, q, { _subj: s.name, _actor: s.actor });
          if (s.id === 'math') mathPool.push(item);
          else tensePool.push(item);
        });
      });
    });
    const pickRandom = (arr, count) => {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, count);
    };
    const picked = pickRandom(mathPool, 6).concat(pickRandom(tensePool, 4));
    for (let i = picked.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [picked[i], picked[j]] = [picked[j], picked[i]];
    }
    currentSubject = { id: 'mix', name: 'Grand Mix', icon: '⚡', actor: '👑', modeTag: '⚡ MATH + TENSES MIX', color: '#00f2ff', levels: [] };
    const mixLvl = { id: 'mix_run', title: 'Grand Genius Mix', sub: '6 Math + 4 Tenses', questions: picked };
    startLevel(currentSubject, mixLvl, true);
  }

  function startLevel(subject, level, isMix) {
    currentSubject = subject;
    currentLevel = level;
    session = {
      isMix: !!isMix,
      queue: level.questions.map(q => ({ data: q, isRevision: false, retried: false })),
      idx: 0,
      baseTotal: level.questions.length,
      firstCorrect: 0,
      totalCorrect: 0,
      totalWrong: 0,
      revisedCleared: 0,
      points: 0,
      bestStreak: 0,
      curStreak: 0,
      elapsedSec: 0,
      answered: false
    };
    lastTrophyCount = state.trophies.length;
    $('playModeTag').textContent = subject.modeTag || '⚡ PRO ARENA';
    $('playLevelName').textContent = level.title;
    $('actionActor').textContent = subject.actor || '🚀';
    $('actionActor').style.transform = 'translateX(0px)';
    $('actionBanner').textContent = 'READY!';
    showScreen('screenPlay');
    renderQuestion();
  }

  function updateActionStrip(msg, progressRatio) {
    const strip = $('actionStrip');
    const maxShift = Math.max(40, strip.clientWidth - 135);
    const shift = Math.min(maxShift, Math.max(0, Math.round(maxShift * progressRatio)));
    $('actionActor').style.transform = `translateX(${shift}px)`;
    $('actionBanner').textContent = msg;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderQuestion() {
    if (!session) return;
    if (session.idx >= session.queue.length) {
      finishLevel();
      return;
    }
    const item = session.queue[session.idx];
    const q = item.data;
    session.answered = false;

    const total = session.queue.length;
    $('playCounter').textContent = `${session.idx + 1} / ${total}`;
    const pct = Math.round((session.idx / total) * 100);
    $('playProgressFill').style.width = pct + '%';

    $('actionActor').textContent = q._actor || currentSubject.actor || '🚀';
    updateActionStrip(item.isRevision ? '🔁 REVISION!' : 'SOLVE IT! ⚡', session.idx / total);

    // Visual Diagram
    $('visualStage').innerHTML = Visuals.render(q.v, q.vm || {});

    // Badges & question text
    $('revisionBadge').hidden = !item.isRevision;
    $('chapterBadge').textContent = q.ch || q._subj || currentSubject.name;
    $('questionText').textContent = q.q;
    $('questionUrdu').textContent = q.ur || '';
    $('questionUrdu').hidden = !state.settings.urdu || !q.ur;

    $('feedbackBox').hidden = true;
    $('btnSpeak').onclick = () => {
      AudioFX.unlock();
      AudioFX.speak(q.q);
    };

    if (q.type === 'sentence') {
      $('mcqContainer').hidden = true;
      $('sentenceContainer').hidden = false;
      sbSelected = [];
      sbBankItems = shuffleArray(q.words.map((w, i) => ({ id: i, text: w })));
      renderSentenceBuilder();
    } else {
      $('sentenceContainer').hidden = true;
      $('mcqContainer').hidden = false;
      renderMCQ(q, item);
    }
  }

  function renderMCQ(q, item) {
    const box = $('mcqContainer');
    box.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.opts.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn';
      btn.innerHTML = `<span class="opt-key">${letters[i] || i + 1}</span><span>${opt}</span>`;
      btn.onclick = () => {
        if (session.answered) return;
        AudioFX.unlock();
        const isCorrect = (i === q.a);
        Array.from(box.children).forEach((b, bi) => {
          b.disabled = true;
          if (bi === q.a) b.classList.add(isCorrect ? 'correct' : 'reveal');
        });
        if (!isCorrect) btn.classList.add('wrong');
        handleAnswer(isCorrect, q.opts[q.a], q.fact, item);
      };
      box.appendChild(btn);
    });
  }

  function renderSentenceBuilder() {
    const ansBox = $('sbAnswer');
    const bankBox = $('sbBank');
    ansBox.innerHTML = '';
    bankBox.innerHTML = '';

    sbSelected.forEach((wordObj, pos) => {
      const b = document.createElement('button');
      b.className = 'sb-word';
      b.textContent = wordObj.text;
      b.disabled = session.answered;
      b.onclick = () => {
        if (session.answered) return;
        AudioFX.playTap();
        sbSelected.splice(pos, 1);
        sbBankItems.push(wordObj);
        renderSentenceBuilder();
      };
      ansBox.appendChild(b);
    });

    sbBankItems.forEach((wordObj, pos) => {
      const b = document.createElement('button');
      b.className = 'sb-word';
      b.textContent = wordObj.text;
      b.disabled = session.answered;
      b.onclick = () => {
        if (session.answered) return;
        AudioFX.playTap();
        sbBankItems.splice(pos, 1);
        sbSelected.push(wordObj);
        renderSentenceBuilder();
      };
      bankBox.appendChild(b);
    });
  }

  function normalizeSentence(str) {
    return str.toLowerCase().replace(/[.?!,]+/g, '').replace(/\s+/g, ' ').trim();
  }

  function checkSentence() {
    if (session.answered) return;
    const item = session.queue[session.idx];
    const q = item.data;
    if (sbSelected.length === 0) return;
    AudioFX.unlock();
    const userStr = sbSelected.map(w => w.text).join(' ');
    const targetStr = q.words.join(' ');
    const isCorrect = normalizeSentence(userStr) === normalizeSentence(targetStr);
    handleAnswer(isCorrect, targetStr, q.fact, item);
  }

  function handleAnswer(isCorrect, rightText, fact, item) {
    session.answered = true;
    AudioFX.stopSpeak();

    if (isCorrect) {
      session.totalCorrect++;
      session.curStreak++;
      liveStreak++;
      if (session.curStreak > session.bestStreak) session.bestStreak = session.curStreak;
      if (liveStreak > state.bestStreak) state.bestStreak = liveStreak;

      if (!item.isRevision) {
        session.firstCorrect++;
        const pts = 100 + Math.min(liveStreak, 5) * 10;
        session.points += pts;
        state.score += pts;
      } else {
        session.revisedCleared++;
        session.points += 50;
        state.score += 50;
      }
      state.correct++;
      AudioFX.playCorrect();
      Visuals.burst(currentSubject.color || '#00f59b');
      updateActionStrip(
        liveStreak >= 3 ? `ON FIRE x${liveStreak}! 🔥` : 'GENIUS! ⭐',
        (session.idx + 1) / session.queue.length
      );
    } else {
      session.totalWrong++;
      session.curStreak = 0;
      liveStreak = 0;
      state.wrong++;
      AudioFX.playWrong();
      updateActionStrip('LEARN & RETRY! 💡', session.idx / session.queue.length);

      if (!item.isRevision && !item.retried) {
        item.retried = true;
        session.queue.push({ data: item.data, isRevision: true, retried: true });
      }
    }

    if (liveStreak >= 5) unlockTrophy('streak5');
    saveState();
    updateHUD();

    const fb = $('feedbackBox');
    fb.hidden = false;
    fb.className = 'feedback-box ' + (isCorrect ? 'ok' : 'bad');
    $('fbTitle').textContent = isCorrect
      ? (item.isRevision ? '🎉 Shabash! Revision Pakki Ho Gayi! (+50)' : '👏 Zabardast Genius! Bilkul Sahi!')
      : '💡 Koi baat nahi — Rule Dekh Kar Seekhein!';
    $('fbCorrect').textContent = isCorrect
      ? `✅ Sahi Jawab: ${rightText}`
      : `✅ Sahi Jawab: ${rightText} (End par dobara revise hoga!)`;
    $('fbFact').textContent = fact || '';
    $('btnNextQ').textContent = (session.idx + 1 >= session.queue.length) ? 'Result Dekhein 🏆' : 'Agla Sawal ➜';
  }

  function unlockTrophy(id) {
    if (!state.trophies.includes(id)) state.trophies.push(id);
  }

  function allDone(ids) {
    return ids.every(id => state.levels[id] && state.levels[id].done);
  }

  function checkTrophies() {
    if (allDone(['math1', 'math2', 'math3', 'math4'])) unlockTrophy('sets_pro');
    if (allDone(['math5', 'math6'])) unlockTrophy('ratio_pro');
    if (allDone(['math7', 'math8'])) unlockTrophy('algebra_pro');
    if (allDone(['math9', 'math10'])) unlockTrophy('geo_pro');
    if (allDone(['math1','math2','math3','math4','math5','math6','math7','math8','math9','math10'])) unlockTrophy('math_king');
    if (allDone(['ten1', 'ten2', 'ten3', 'ten4'])) unlockTrophy('tense_king');
    if (state.stars >= 32) unlockTrophy('grand_champ');
  }

  function finishLevel() {
    const acc = Math.round((session.firstCorrect / session.baseTotal) * 100);
    const earnedStars = acc >= 90 ? 3 : (acc >= 60 ? 2 : 1);

    if (!session.isMix) {
      const prev = state.levels[currentLevel.id] || { stars: 0, bestAcc: 0, done: false };
      if (earnedStars > prev.stars) {
        state.stars += (earnedStars - prev.stars);
        prev.stars = earnedStars;
      }
      prev.bestAcc = Math.max(prev.bestAcc || 0, acc);
      prev.done = true;
      state.levels[currentLevel.id] = prev;
    } else {
      state.score += 200;
      session.points += 200;
    }

    unlockTrophy('first_win');
    if (acc === 100) unlockTrophy('perfect');
    checkTrophies();
    saveState();
    updateHUD();

    AudioFX.playFanfare();
    Visuals.burst('#ffd43b');
    setTimeout(() => Visuals.burst('#00f59b'), 420);

    $('sumRibbon').textContent = session.isMix ? 'GRAND MIX COMPLETE!' : 'LEVEL COMPLETE!';
    $('sumTitle').textContent = acc >= 90 ? 'Outstanding Genius! 👑' : (acc >= 60 ? 'Bohat Khoob! Keep Going! 🌟' : 'Achi Koshish! Dobara Khelo! 💪');
    $('sumStars').textContent = '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
    $('sumCorrect').textContent = session.totalCorrect;
    $('sumWrong').textContent = session.totalWrong;
    $('sumAcc').textContent = acc + '%';
    $('sumTime').textContent = session.elapsedSec + 's';
    $('sumStreak').textContent = session.bestStreak;
    $('sumPoints').textContent = '+' + session.points;

    const newTrophies = state.trophies.slice(lastTrophyCount);
    if (newTrophies.length > 0) {
      const names = newTrophies.map(id => {
        const t = DATA.trophies.find(x => x.id === id);
        return t ? `${t.icon} ${t.name}` : id;
      }).join(' • ');
      $('sumReward').textContent = `🎁 Naya Inam Unlocked: ${names}`;
    } else {
      $('sumReward').textContent = session.isMix ? '⚡ Bonus +200 Mix Points Added!' : `⭐ Total Stars: ${state.stars} / ${totalPossibleStars()}`;
    }

    $('sumRevisedNote').textContent = session.revisedCleared > 0
      ? `🔁 Aap ne ${session.revisedCleared} ghalat sawal Bonus Revision mein sahi kar liye — Shabash!`
      : '✨ Har concept clear! Ab next level unlock karein!';

    const nextBtn = $('btnSumNext');
    if (session.isMix) {
      nextBtn.textContent = '⚡ New Mix Challenge';
      nextBtn.onclick = startQuickMix;
    } else {
      const idx = currentSubject.levels.findIndex(l => l.id === currentLevel.id);
      if (idx >= 0 && idx + 1 < currentSubject.levels.length) {
        const nextLvl = currentSubject.levels[idx + 1];
        nextBtn.textContent = 'Next Level ➜';
        nextBtn.onclick = () => { AudioFX.playTap(); startLevel(currentSubject, nextLvl, false); };
      } else {
        nextBtn.textContent = '🏠 Arena Menu';
        nextBtn.onclick = () => { AudioFX.playTap(); renderHome(); };
      }
    }

    showScreen('screenSummary');
  }

  function renderTrophies() {
    const totalAttempts = state.correct + state.wrong;
    const avgAcc = totalAttempts ? Math.round((state.correct / totalAttempts) * 100) : 0;

    $('reportTotals').innerHTML = `
      <div class="report-card"><span>⏱ Play Time</span><strong>${fmtTime(state.playSeconds)}</strong></div>
      <div class="report-card"><span>✅ Sahi</span><strong style="color:var(--emerald)">${state.correct}</strong></div>
      <div class="report-card"><span>❌ Ghalat</span><strong style="color:var(--red)">${state.wrong}</strong></div>
      <div class="report-card"><span>🎯 Accuracy</span><strong style="color:var(--cyan)">${avgAcc}%</strong></div>
      <div class="report-card"><span>⭐ Stars</span><strong style="color:var(--gold)">${state.stars}/${totalPossibleStars()}</strong></div>
      <div class="report-card"><span>⚡ Score</span><strong style="color:#c4b5fd">${state.score}</strong></div>
    `;

    const sList = $('subjectReportList');
    sList.innerHTML = '';
    DATA.subjects.forEach(s => {
      let stars = 0, done = 0;
      const maxS = s.levels.length * 3;
      s.levels.forEach(l => {
        const r = state.levels[l.id];
        if (r && r.done) done++;
        if (r && r.stars) stars += r.stars;
      });
      const pct = Math.round((stars / maxS) * 100);
      const row = document.createElement('div');
      row.className = 'subj-rep-row';
      row.innerHTML = `
        <div class="subj-rep-head">
          <span>${s.icon} ${s.name}</span>
          <span>${done}/${s.levels.length} Levels • ⭐ ${stars}/${maxS} (${pct}%)</span>
        </div>
        <div class="progress-track thin">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      `;
      sList.appendChild(row);
    });

    const tGrid = $('trophyGrid');
    tGrid.innerHTML = '';
    DATA.trophies.forEach(t => {
      const earned = state.trophies.includes(t.id);
      const card = document.createElement('div');
      card.className = 'trophy-card ' + (earned ? 'earned' : 'locked');
      card.innerHTML = `
        <div class="t-icon">${t.icon}</div>
        <div class="t-name">${t.name}</div>
        <div class="t-desc">${t.desc}</div>
      `;
      tGrid.appendChild(card);
    });

    showScreen('screenTrophies');
  }

  function startGlobalTimer() {
    if (currentTimer) clearInterval(currentTimer);
    currentTimer = setInterval(() => {
      if (document.hidden) return;
      state.playSeconds++;
      if (session && $('screenPlay').classList.contains('active')) {
        session.elapsedSec++;
      }
      if (state.playSeconds % 5 === 0) saveState();
      updateHUD();
    }, 1000);
  }

  // Bind controls
  $('btnMusic').onclick = () => {
    AudioFX.unlock();
    state.settings.music = !state.settings.music;
    saveState();
    updateControlButtons();
    AudioFX.playTap();
  };
  $('btnSfx').onclick = () => {
    AudioFX.unlock();
    state.settings.sfx = !state.settings.sfx;
    saveState();
    updateControlButtons();
    if (state.settings.sfx) AudioFX.playTap();
  };
  $('btnLang').onclick = () => {
    AudioFX.unlock();
    state.settings.urdu = !state.settings.urdu;
    saveState();
    updateControlButtons();
    AudioFX.playTap();
    if ($('screenPlay').classList.contains('active') && session && session.idx < session.queue.length) {
      const q = session.queue[session.idx].data;
      $('questionUrdu').hidden = !state.settings.urdu || !q.ur;
    }
  };
  $('btnSideTrophies').onclick = () => { AudioFX.unlock(); AudioFX.playTap(); renderTrophies(); };
  $('btnOpenTrophies').onclick = () => { AudioFX.unlock(); AudioFX.playTap(); renderTrophies(); };
  $('btnHomeSide').onclick = () => { AudioFX.stopSpeak(); AudioFX.playTap(); renderHome(); };
  $('btnBackHome').onclick = () => { AudioFX.playTap(); renderHome(); };
  $('btnBackTrophies').onclick = () => { AudioFX.playTap(); renderHome(); };
  $('btnQuitPlay').onclick = () => {
    AudioFX.stopSpeak();
    AudioFX.playTap();
    if (session && !session.isMix && currentSubject) openSubject(currentSubject.id);
    else renderHome();
  };
  $('btnQuickMix').onclick = startQuickMix;
  $('btnSbClear').onclick = () => {
    if (!session || session.answered) return;
    AudioFX.playTap();
    sbBankItems = sbBankItems.concat(sbSelected);
    sbSelected = [];
    renderSentenceBuilder();
  };
  $('btnSbCheck').onclick = checkSentence;
  $('btnNextQ').onclick = () => {
    AudioFX.playTap();
    session.idx++;
    renderQuestion();
  };
  $('btnSumReplay').onclick = () => {
    AudioFX.playTap();
    if (session.isMix) startQuickMix();
    else startLevel(currentSubject, currentLevel, false);
  };
  $('btnSumHome').onclick = () => { AudioFX.playTap(); renderHome(); };
  $('btnResetProgress').onclick = () => {
    if (confirm('Kya aap Syed Razi ka saara progress, stars aur trophies reset karna chahte hain?')) {
      state = defaultState();
      liveStreak = 0;
      saveState();
      updateControlButtons();
      renderHome();
    }
  };

  document.addEventListener('pointerdown', () => AudioFX.unlock(), { once: true });

  updateControlButtons();
  updateHUD();
  renderHome();
  startGlobalTimer();
})();
