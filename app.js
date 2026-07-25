(() => {
  'use strict';

  const AXIS_ORDER = Object.keys(AXIS_META);
  const SCALE_LABELS = [
    'まったく当てはまらない',
    'あまり当てはまらない',
    'どちらともいえない',
    'やや当てはまる',
    'とても当てはまる'
  ];

  const TYPE_INFO = {
    coCreation: {
      name: '真心・共創型',
      verdict: '「日本人的な心や考え」を強く持つ傾向です',
      summary: '感謝や共同体への貢献を大切にしながら、個人の尊厳や主体性も守れるバランス型です。調和をただの同調にせず、必要な変化を周囲と共に実現していく力があります。'
    },
    devoted: {
      name: '献身・同調型',
      verdict: '「日本人的な心や考え」を強く持つ傾向です',
      summary: '感謝、献身、仲間意識が強く、組織を支える力があります。一方で、断れない、我慢しすぎる、空気に合わせすぎる傾向が出ることがあります。自分の意思や限界を伝えることが、長く貢献する力になります。'
    },
    autonomous: {
      name: '自律・創造型',
      verdict: '「日本人的な心や考え」は部分的に表れています',
      summary: '主体性、公正さ、自己決定を大切にし、新しい価値を生み出す力があります。自分の自由や正しさに加えて、感謝、恩、共同体の長期的な繁栄を意識すると、周囲を巻き込む力がさらに高まります。'
    },
    fragmented: {
      name: '権利・分断型',
      verdict: '現時点では個人・条件を優先する傾向です',
      summary: '自分の権利や利益を守る意識が先に立ち、共同体とのつながりや相互扶助を感じにくい状態が表れています。小さな感謝を言葉にし、自分から一つ貢献する行動を始めることで、関係性と信頼を育てられます。'
    }
  };

  const ADVICE = {
    gratitude: '一日の終わりに「今日支えてくれた人・仕組み」を一つ書き、翌日に感謝を言葉か行動で返してみましょう。',
    contribution: '担当範囲の外にある小さな困りごとを一つ見つけ、無理のない範囲で声をかけてみましょう。',
    harmony: '意見が違うときは、反論の前に「共通の目的」と「相手が守りたいもの」を確認しましょう。',
    community: '自分の選択が、仲間・お客様・地域・次世代へ与える影響を一度書き出してみましょう。',
    responsibility: '問題が起きたら「自分にできること」「他者に相談すること」「仕組みで直すこと」の3つに分けましょう。',
    sincerity: '都合の悪い情報ほど早く共有し、事実・影響・対応案の順で伝える習慣をつくりましょう。',
    mission: '今の仕事が誰のどんな幸せにつながるかを一文にし、次の行動と結びつけましょう。',
    mutualAid: '自分の知識を一つ共有し、同時に誰かへ助けを求めることで、双方向の支え合いを試しましょう。',
    tradition: '守りたい価値と、変えてよい形式を分けて書き、次世代に伝わる形へ更新してみましょう。',
    natureIntuition: '直感で気づいたことを記録し、現場の声・数字・長期的影響の3点で確かめましょう。'
  };

  const state = {
    questions: [],
    answers: {},
    index: 0
  };

  const $ = (id) => document.getElementById(id);
  const screens = ['intro-screen', 'quiz-screen', 'result-screen'];

  function secureRandom() {
    if (window.crypto?.getRandomValues) {
      const a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0] / 4294967296;
    }
    return Math.random();
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(secureRandom() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(id) {
    screens.forEach(screenId => $(screenId).classList.toggle('active', screenId === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectQuestions() {
    let previousIds = new Set();
    try {
      const previous = localStorage.getItem('jhe-last-question-set');
      if (previous) previousIds = new Set(previous.split(','));
    } catch (_) { /* storage may be unavailable */ }

    const selected = [];
    AXIS_ORDER.forEach(axis => {
      ['core', 'balance'].forEach(mode => {
        const fullPool = QUESTION_BANK.filter(q => q.axis === axis && q.mode === mode);
        const freshPool = fullPool.filter(q => !previousIds.has(q.id));
        const pool = freshPool.length ? freshPool : fullPool;
        selected.push(shuffle(pool)[0]);
      });
    });

    const candidate = shuffle(selected);
    try {
      localStorage.setItem('jhe-last-question-set', candidate.map(q => q.id).join(','));
    } catch (_) { /* storage may be unavailable */ }
    return candidate;
  }

  function startDiagnosis() {
    state.questions = selectQuestions();
    state.answers = {};
    state.index = 0;
    showScreen('quiz-screen');
    renderQuestion();
  }

  function renderQuestion() {
    const question = state.questions[state.index];
    const number = state.index + 1;
    const progress = Math.round((number / state.questions.length) * 100);
    $('progress-text').textContent = `${number} / ${state.questions.length}`;
    $('progress-percent').textContent = `${progress}%`;
    $('progress-bar').style.width = `${progress}%`;
    $('question-text').textContent = question.text;
    $('back-button').disabled = state.index === 0;
    $('next-button').textContent = number === state.questions.length ? '結果を見る' : '次へ';

    const fieldset = $('answer-scale');
    fieldset.innerHTML = '';
    for (let value = 1; value <= 5; value++) {
      const wrapper = document.createElement('div');
      wrapper.className = 'answer-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.id = `answer-${value}`;
      input.value = String(value);
      input.checked = state.answers[question.id] === value;
      input.addEventListener('change', () => {
        state.answers[question.id] = value;
        $('next-button').disabled = false;
      });
      const label = document.createElement('label');
      label.htmlFor = input.id;
      label.textContent = String(value);
      label.title = SCALE_LABELS[value - 1];
      wrapper.append(input, label);
      fieldset.appendChild(wrapper);
    }
    $('next-button').disabled = !state.answers[question.id];
  }

  function normalizedScore(values) {
    if (!values.length) return 0;
    const sum = values.reduce((a, b) => a + b, 0);
    return Math.round(((sum - values.length) / (values.length * 4)) * 100);
  }

  function calculateResults() {
    const axisValues = {};
    AXIS_ORDER.forEach(axis => axisValues[axis] = { core: [], balance: [] });

    state.questions.forEach(question => {
      const raw = state.answers[question.id];
      const effective = question.reverse ? 6 - raw : raw;
      axisValues[question.axis][question.mode].push(effective);
    });

    const coreValues = [];
    const balanceValues = [];
    const axisScores = {};

    AXIS_ORDER.forEach(axis => {
      coreValues.push(...axisValues[axis].core);
      balanceValues.push(...axisValues[axis].balance);
      const core = normalizedScore(axisValues[axis].core);
      const balance = normalizedScore(axisValues[axis].balance);
      axisScores[axis] = Math.round(core * 0.7 + balance * 0.3);
    });

    const coreScore = normalizedScore(coreValues);
    const maturityScore = normalizedScore(balanceValues);
    const overall = Math.round(coreScore * 0.72 + maturityScore * 0.28);

    let typeKey;
    if (coreScore >= 65 && maturityScore >= 60) typeKey = 'coCreation';
    else if (coreScore >= 65) typeKey = 'devoted';
    else if (maturityScore >= 60) typeKey = 'autonomous';
    else typeKey = 'fragmented';

    return { coreScore, maturityScore, overall, axisScores, typeKey };
  }

  function renderResults() {
    const result = calculateResults();
    const info = TYPE_INFO[result.typeKey];
    $('result-verdict').textContent = info.verdict;
    $('result-type').textContent = info.name;
    $('result-summary').textContent = info.summary;
    $('overall-score').textContent = result.overall;
    $('score-ring').style.setProperty('--score', result.overall);
    $('core-score').textContent = result.coreScore;
    $('maturity-score').textContent = result.maturityScore;
    requestAnimationFrame(() => {
      $('core-bar').style.width = `${result.coreScore}%`;
      $('maturity-bar').style.width = `${result.maturityScore}%`;
    });

    const sorted = Object.entries(result.axisScores).sort((a, b) => b[1] - a[1]);
    $('strengths-list').innerHTML = '';
    sorted.slice(0, 3).forEach(([axis, score]) => {
      const item = document.createElement('div');
      item.className = 'insight-item';
      item.innerHTML = `<strong>${AXIS_META[axis].name} <span>${score}</span></strong><span>${AXIS_META[axis].description}</span>`;
      $('strengths-list').appendChild(item);
    });

    $('axis-results').innerHTML = '';
    AXIS_ORDER.forEach(axis => {
      const score = result.axisScores[axis];
      const row = document.createElement('div');
      row.className = 'axis-row';
      row.innerHTML = `<span class="axis-name">${AXIS_META[axis].name}</span><div class="bar-track"><div class="bar-fill" style="width:${score}%"></div></div><span class="axis-score">${score}</span>`;
      $('axis-results').appendChild(row);
    });

    $('advice-list').innerHTML = '';
    sorted.slice(-3).reverse().forEach(([axis], i) => {
      const item = document.createElement('div');
      item.className = 'advice-item';
      item.innerHTML = `<span>${i + 1}</span><strong>${AXIS_META[axis].name}を育てる</strong><p>${ADVICE[axis]}</p>`;
      $('advice-list').appendChild(item);
    });

    showScreen('result-screen');
  }

  function nextQuestion() {
    const question = state.questions[state.index];
    if (!state.answers[question.id]) return;
    if (state.index === state.questions.length - 1) {
      renderResults();
      return;
    }
    state.index += 1;
    renderQuestion();
  }

  function previousQuestion() {
    if (state.index === 0) return;
    state.index -= 1;
    renderQuestion();
  }

  function confirmQuit() {
    if (window.confirm('診断を中断して最初の画面へ戻りますか？')) {
      showScreen('intro-screen');
    }
  }

  function openNotes() {
    const dialog = $('notes-dialog');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  function closeNotes() {
    const dialog = $('notes-dialog');
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }

  function init() {
    if (!Array.isArray(QUESTION_BANK) || QUESTION_BANK.length !== 200) {
      alert('設問データの読み込みに失敗しました。questions.jsを確認してください。');
      return;
    }
    $('consent-checkbox').addEventListener('change', event => {
      $('start-button').disabled = !event.target.checked;
    });
    $('start-button').addEventListener('click', startDiagnosis);
    $('next-button').addEventListener('click', nextQuestion);
    $('back-button').addEventListener('click', previousQuestion);
    $('quit-button').addEventListener('click', confirmQuit);
    $('restart-button').addEventListener('click', startDiagnosis);
    $('print-button').addEventListener('click', () => window.print());
    $('show-notes-button').addEventListener('click', openNotes);
    $('footer-notes-button').addEventListener('click', openNotes);
    $('close-notes-button').addEventListener('click', closeNotes);
    $('notes-dialog').addEventListener('click', event => {
      if (event.target === $('notes-dialog')) closeNotes();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
