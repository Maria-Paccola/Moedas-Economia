/* ════════════════════════════════════════════
   game.js – Lógica do Jogo
   Moedas & Economia Global
   ════════════════════════════════════════════ */

/* ── Estado global ── */
const State = {
  currentPhase:    0,   // índice da fase (0-based)
  currentQuestion: 0,
  score:           0,
  correctAnswers:  0,
  answered:        false,
  timer:           null,
  timerLeft:       TIME_LIMIT_SEC,
  phaseStartTime:  0,
  phaseElapsed:    0,
  completedPhases: JSON.parse(localStorage.getItem("mg_completed") || "[]"),
  totalScore:      parseInt(localStorage.getItem("mg_total_score") || "0"),
};

/* ── Helpers DOM ── */
const $  = (id) => document.getElementById(id);
const show = (id) => { $(id).classList.remove("hidden"); $(id).style.display = ""; };
const hide = (id) => $(id).classList.add("hidden");

function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = $(id);
  el.classList.add("active");
  window.scrollTo(0, 0);
}

/* ═══════════════════════════════
   TELA INICIAL
   ═══════════════════════════════ */
function initStartScreen() {
  if (State.totalScore > 0) {
    $("top-score-display").textContent =
      `Melhor pontuação: ⭐ ${State.totalScore} pts`;
  }

  // Fases completadas ficam destacadas
  document.querySelectorAll(".phase-card").forEach(card => {
    const pid = parseInt(card.dataset.phase);
    if (State.completedPhases.includes(pid)) {
      card.style.borderColor = "rgba(0,168,120,.5)";
      card.style.background  = "rgba(0,168,120,.08)";
      card.querySelector(".phase-icon").textContent = "✅";
    }
    card.addEventListener("click", () => startPhase(pid - 1));
  });

  $("btn-start").addEventListener("click", () => startPhase(0));
}

/* ═══════════════════════════════
   INICIAR FASE
   ═══════════════════════════════ */
function startPhase(phaseIndex) {
  State.currentPhase    = phaseIndex;
  State.currentQuestion = 0;
  State.score           = 0;
  State.correctAnswers  = 0;
  State.phaseStartTime  = Date.now();

  const phase = PHASES[phaseIndex];

  switchScreen("screen-phase");

  // Header
  $("phase-title-bar").textContent = phase.name;
  $("current-score").textContent   = 0;
  updateProgress();

  // Intro
  $("intro-phase-name").textContent    = phase.name;
  $("intro-description").textContent   = phase.description;
  $("intro-illustration").textContent  = phase.icon;

  show("phase-intro");
  hide("question-area");

  $("btn-play-phase").onclick = () => {
    hide("phase-intro");
    show("question-area");
    renderQuestion();
  };

  $("btn-back").onclick = () => {
    clearTimer();
    switchScreen("screen-start");
    initStartScreen();
  };
}

/* ═══════════════════════════════
   RENDERIZAR PERGUNTA
   ═══════════════════════════════ */
function renderQuestion() {
  const phase = PHASES[State.currentPhase];
  const q     = phase.questions[State.currentQuestion];
  State.answered = false;

  updateProgress();

  // Número da pergunta
  $("q-number").textContent =
    `FASE ${phase.id} · PERGUNTA ${State.currentQuestion + 1} / ${phase.questions.length}`;

  // Texto
  $("q-text").textContent = q.text;

  // Imagem / ilustração
  const imgContainer = $("question-image-container");
  imgContainer.innerHTML = "";
  imgContainer.style.display = "block";

  if (q.image && q.image.type === "emoji") {
    const div = document.createElement("div");
    div.className = "q-illustration";
    div.style.background =
      `linear-gradient(135deg, ${phase.color}22 0%, ${phase.color}44 100%)`;
    div.textContent = q.image.content;
    imgContainer.appendChild(div);
  } else if (q.image && q.image.type === "url") {
    const img = document.createElement("img");
    img.src = q.image.url;
    img.alt = "Imagem da questão";
    imgContainer.appendChild(img);
  } else {
    imgContainer.style.display = "none";
  }

  // Opções
  const grid = $("options-grid");
  grid.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className   = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(idx));
    grid.appendChild(btn);
  });

  // Feedback e botão next
  const feedbackEl = $("feedback");
  feedbackEl.className = "feedback hidden";
  feedbackEl.textContent = "";
  hide("btn-next");

  // Timer
  startTimer();
}

/* ═══════════════════════════════
   TIMER
   ═══════════════════════════════ */
function startTimer() {
  clearTimer();
  State.timerLeft = TIME_LIMIT_SEC;

  // Cria barra de timer se não existir
  let wrap = document.querySelector(".timer-bar-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "timer-bar-wrap";
    const bar = document.createElement("div");
    bar.className = "timer-bar";
    bar.id = "timer-bar";
    wrap.appendChild(bar);
    $("question-card") || $("q-number").parentNode.insertBefore(wrap, $("q-number"));
  }
  const bar = $("timer-bar") || wrap.querySelector(".timer-bar");
  if (bar) {
    bar.style.width = "100%";
    bar.classList.remove("urgent");
  }

  State.timer = setInterval(() => {
    State.timerLeft--;
    const pct = (State.timerLeft / TIME_LIMIT_SEC) * 100;
    if (bar) {
      bar.style.width = pct + "%";
      if (State.timerLeft <= 5) bar.classList.add("urgent");
    }
    if (State.timerLeft <= 0) {
      clearTimer();
      if (!State.answered) timeOut();
    }
  }, 1000);
}

function clearTimer() {
  if (State.timer) { clearInterval(State.timer); State.timer = null; }
}

function timeOut() {
  State.answered = true;
  const q = PHASES[State.currentPhase].questions[State.currentQuestion];
  showFeedback(false, "⏱️ Tempo esgotado! " + (q.feedback || ""));
  highlightCorrect(q.correct);
  disableOptions();
  show("btn-next");
  $("btn-next").onclick = nextQuestion;
}

/* ═══════════════════════════════
   SELECIONAR RESPOSTA
   ═══════════════════════════════ */
function selectAnswer(idx) {
  if (State.answered) return;
  State.answered = true;
  clearTimer();

  const q    = PHASES[State.currentPhase].questions[State.currentQuestion];
  const btns = document.querySelectorAll(".option-btn");
  const correct = idx === q.correct;

  btns[idx].classList.add(correct ? "correct" : "wrong");
  highlightCorrect(q.correct);
  disableOptions();

  if (correct) {
    const timeBonus = Math.max(0, Math.floor(State.timerLeft * 5));
    const points    = POINTS_PER_CORRECT + timeBonus;
    State.score         += points;
    State.correctAnswers++;
    $("current-score").textContent = State.score;
    showFeedback(true, `✅ Correto! +${points} pontos. ${q.feedback}`);
  } else {
    showFeedback(false, `❌ Resposta errada. ${q.feedback}`);
  }

  show("btn-next");
  $("btn-next").onclick = nextQuestion;
}

function highlightCorrect(correctIdx) {
  const btns = document.querySelectorAll(".option-btn");
  if (btns[correctIdx]) btns[correctIdx].classList.add("correct");
}

function disableOptions() {
  document.querySelectorAll(".option-btn").forEach(b => (b.disabled = true));
}

function showFeedback(isCorrect, msg) {
  const el = $("feedback");
  el.textContent = msg;
  el.className   = `feedback ${isCorrect ? "correct" : "wrong"}`;
}

/* ═══════════════════════════════
   PRÓXIMA PERGUNTA / FIM DE FASE
   ═══════════════════════════════ */
function nextQuestion() {
  const phase = PHASES[State.currentPhase];
  State.currentQuestion++;

  if (State.currentQuestion < phase.questions.length) {
    renderQuestion();
  } else {
    endPhase();
  }
}

function updateProgress() {
  const phase = PHASES[State.currentPhase];
  $("phase-progress").textContent =
    `Pergunta ${State.currentQuestion + 1} de ${phase.questions.length}`;
}

/* ═══════════════════════════════
   RESULTADO DA FASE
   ═══════════════════════════════ */
function endPhase() {
  clearTimer();
  State.phaseElapsed = Math.round((Date.now() - State.phaseStartTime) / 1000);

  const phase   = PHASES[State.currentPhase];
  const total   = phase.questions.length;
  const correct = State.correctAnswers;
  const pct     = Math.round((correct / total) * 100);

  // Salvar fase completada
  if (!State.completedPhases.includes(phase.id)) {
    State.completedPhases.push(phase.id);
    localStorage.setItem("mg_completed", JSON.stringify(State.completedPhases));
  }

  State.totalScore += State.score;
  localStorage.setItem("mg_total_score", State.totalScore);

  // Resultado
  let trophy, title, msg;
  if (pct === 100) {
    trophy = "🏆"; title = "Perfeito!";
    msg = "Incrível! Você acertou todas as perguntas desta fase!";
  } else if (pct >= 80) {
    trophy = "🥇"; title = "Excelente!";
    msg = "Muito bem! Você domina este conteúdo!";
  } else if (pct >= 60) {
    trophy = "🥈"; title = "Bom trabalho!";
    msg = "Você passou! Revise os pontos que errou para garantir 100%.";
  } else {
    trophy = "📚"; title = "Continue praticando!";
    msg = "Você precisa acertar mais. Que tal tentar novamente?";
  }

  $("result-trophy").textContent    = trophy;
  $("result-title").textContent     = title;
  $("result-message").textContent   = msg;
  $("res-score").textContent        = State.score;
  $("res-correct").textContent      = `${correct}/${total}`;
  $("res-time").textContent         = State.phaseElapsed;

  // Botão próxima fase
  const nextBtn  = $("btn-next-phase");
  const isLast   = State.currentPhase >= PHASES.length - 1;

  if (isLast) {
    nextBtn.textContent = "🏁 Ver Resultado Final";
    nextBtn.onclick     = showFinalScreen;
  } else {
    nextBtn.textContent = "Próxima Fase →";
    nextBtn.onclick     = () => startPhase(State.currentPhase + 1);
  }

  $("btn-retry").onclick = () => startPhase(State.currentPhase);

  switchScreen("screen-result");
}

/* ═══════════════════════════════
   TELA FINAL
   ═══════════════════════════════ */
function showFinalScreen() {
  const totalPossible = PHASES.reduce((s, p) =>
    s + p.questions.length * (POINTS_PER_CORRECT + TIME_LIMIT_SEC * 5), 0);

  $("final-score").textContent = State.totalScore;

  const pct = Math.round((State.totalScore / totalPossible) * 100);
  let medal = "";
  if (pct >= 90)       medal = "🥇 Medalha de Ouro – Economista Global!";
  else if (pct >= 75)  medal = "🥈 Medalha de Prata – Analista Econômico!";
  else if (pct >= 60)  medal = "🥉 Medalha de Bronze – Estudante Dedicado!";
  else                 medal = "📖 Continue estudando – você chegará lá!";

  $("medal-awarded").textContent = medal;
  switchScreen("screen-end");
}

$("btn-restart").addEventListener("click", () => {
  State.totalScore      = 0;
  State.completedPhases = [];
  localStorage.removeItem("mg_completed");
  localStorage.removeItem("mg_total_score");
  switchScreen("screen-start");
  initStartScreen();
});

/* ═══════════════════════════════
   BOOT
   ═══════════════════════════════ */
initStartScreen();
