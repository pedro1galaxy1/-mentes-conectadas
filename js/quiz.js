/* =========================================================
   quiz.js — Gincana "Mentes Conectadas"
   Estados: início → pergunta → resultado, com timer,
   feedback explicativo e ranking em localStorage.
   ========================================================= */
(function () {
  "use strict";

  // ---- Banco de perguntas (conteúdo científico + livro) ----
  var QUESTIONS = [
    {
      q: "Até cerca de qual idade o cérebro humano forma a maior parte de suas sinapses, num processo de intensa plasticidade?",
      options: ["Até os 3 anos", "Aos 10 anos", "Na adolescência", "Só na vida adulta"],
      answer: 0,
      explain: "Nos primeiros anos de vida o cérebro produz sinapses em ritmo acelerado. Essa janela de plasticidade torna as experiências iniciais — incluindo as digitais — especialmente influentes."
    },
    {
      q: "O que são 'funções executivas', tema central no desenvolvimento cognitivo?",
      options: [
        "Reflexos automáticos do corpo",
        "Processos como atenção, memória de trabalho e autocontrole",
        "A capacidade de enxergar cores",
        "Apenas a memória de longo prazo"
      ],
      answer: 1,
      explain: "Funções executivas reúnem controle inibitório, memória de trabalho e flexibilidade cognitiva. São fundamentais para o aprendizado e podem ser afetadas por padrões de uso de telas."
    },
    {
      q: "Por que conteúdos recomendados por IA podem desafiar a autorregulação das crianças?",
      options: [
        "Porque são sempre educativos",
        "Porque desligam sozinhos após 5 minutos",
        "Porque são otimizados para maximizar o engajamento contínuo",
        "Porque exigem leitura avançada"
      ],
      answer: 2,
      explain: "Algoritmos de recomendação são treinados para prolongar o tempo de uso. Esse fluxo 'infinito' dificulta que a criança — ainda em formação do autocontrole — decida parar sozinha."
    },
    {
      q: "Segundo a maioria das diretrizes pediátricas, o uso de telas para crianças menores de 2 anos deve ser:",
      options: [
        "Livre e ilimitado",
        "Evitado, exceto videochamadas com familiares",
        "Obrigatório para estimular a linguagem",
        "Permitido apenas à noite"
      ],
      answer: 1,
      explain: "Entidades como a OMS e sociedades de pediatria recomendam evitar telas antes dos 2 anos, abrindo exceção para interações sociais como videochamadas, que preservam o vínculo."
    },
    {
      q: "Qual fator é considerado insubstituível para o desenvolvimento da linguagem nos primeiros anos?",
      options: [
        "A interação humana responsiva (conversa face a face)",
        "Vídeos educativos em alta definição",
        "Assistentes de voz com IA",
        "Aplicativos de repetição de palavras"
      ],
      answer: 0,
      explain: "A linguagem floresce na 'dança comunicativa' entre adulto e criança — turnos de fala, olhar e resposta. Nenhuma tela reproduz integralmente essa troca contingente e afetiva."
    },
    {
      q: "O uso de dispositivos com tela logo antes de dormir tende a prejudicar o sono infantil principalmente porque:",
      options: [
        "Aquece o quarto",
        "A luz e o estímulo atrasam a liberação de melatonina e a desaceleração",
        "Consome a bateria do aparelho",
        "Não tem nenhum efeito comprovado"
      ],
      answer: 1,
      explain: "A luz das telas e o conteúdo estimulante interferem na produção de melatonina e na transição para o sono, reduzindo a qualidade do descanso — essencial para a consolidação da memória."
    },
    {
      q: "O que caracteriza a 'mediação parental ativa' do uso de tecnologia?",
      options: [
        "Proibir totalmente qualquer dispositivo",
        "Deixar a criança usar sozinha sem regras",
        "Acompanhar, conversar e contextualizar os conteúdos junto da criança",
        "Instalar o máximo de apps possível"
      ],
      answer: 2,
      explain: "Mediação ativa significa participar: assistir junto, comentar, fazer perguntas e conectar o conteúdo à vida real. É mais eficaz do que apenas restringir ou liberar."
    },
    {
      q: "Qual afirmação reflete melhor a mensagem central do livro sobre IA e infância?",
      options: [
        "Toda tecnologia é prejudicial e deve ser banida",
        "A IA cria gênios automaticamente",
        "O impacto depende de como, quanto e com quem a tecnologia é usada",
        "Crianças devem aprender a programar antes de falar"
      ],
      answer: 2,
      explain: "O livro defende o uso intencional: a tecnologia não é boa nem má em si. O contexto, a dose, o conteúdo e a presença do adulto determinam se ela ajuda ou atrapalha o desenvolvimento."
    }
  ];

  var TIME_PER_Q = 25; // segundos
  var RANK_KEY = "mc_ranking_v1";

  // ---- Estado ----
  var state = { i: 0, score: 0, answered: false, timer: null, left: TIME_PER_Q, locked: false };

  var screens = {
    start: document.getElementById("screen-start"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result")
  };

  function show(name) {
    Object.keys(screens).forEach(function (k) {
      if (screens[k]) screens[k].style.display = (k === name) ? "block" : "none";
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Elementos do quiz ----
  var elBar = document.getElementById("qProgressBar");
  var elCount = document.getElementById("qCount");
  var elTimer = document.getElementById("qTimer");
  var elQuestion = document.getElementById("qText");
  var elOptions = document.getElementById("qOptions");
  var elExplain = document.getElementById("qExplain");
  var elNext = document.getElementById("qNext");
  var elScoreLive = document.getElementById("qScoreLive");

  var KEYS = ["A", "B", "C", "D"];

  function startQuiz() {
    state = { i: 0, score: 0, answered: false, timer: null, left: TIME_PER_Q, locked: false };
    show("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    var item = QUESTIONS[state.i];
    state.answered = false;
    state.left = TIME_PER_Q;

    elCount.textContent = "Pergunta " + (state.i + 1) + " de " + QUESTIONS.length;
    elScoreLive.textContent = "Acertos: " + state.score;
    elBar.style.width = ((state.i) / QUESTIONS.length * 100) + "%";
    elQuestion.textContent = item.q;
    elExplain.classList.remove("show");
    elExplain.textContent = "";
    elNext.style.visibility = "hidden";
    elNext.textContent = (state.i === QUESTIONS.length - 1) ? "Ver resultado →" : "Próxima →";

    elOptions.innerHTML = "";
    item.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.innerHTML = '<span class="key">' + KEYS[idx] + "</span><span>" + opt + "</span>";
      btn.addEventListener("click", function () { choose(idx); });
      elOptions.appendChild(btn);
    });

    startTimer();
  }

  function startTimer() {
    clearInterval(state.timer);
    updateTimer();
    state.timer = setInterval(function () {
      state.left--;
      updateTimer();
      if (state.left <= 0) {
        clearInterval(state.timer);
        choose(-1); // tempo esgotado = sem resposta
      }
    }, 1000);
  }

  function updateTimer() {
    elTimer.textContent = "⏱ " + state.left + "s";
    elTimer.classList.toggle("warn", state.left <= 7);
  }

  function choose(idx) {
    if (state.answered) return;
    state.answered = true;
    clearInterval(state.timer);

    var item = QUESTIONS[state.i];
    var buttons = elOptions.querySelectorAll(".quiz-option");
    buttons.forEach(function (b, i) {
      b.setAttribute("disabled", "true");
      if (i === item.answer) b.classList.add("correct");
      if (i === idx && idx !== item.answer) b.classList.add("wrong");
    });

    if (idx === item.answer) state.score++;
    elScoreLive.textContent = "Acertos: " + state.score;

    var prefix = (idx === -1) ? "⏱ Tempo esgotado! " : (idx === item.answer ? "✅ Correto! " : "❌ Quase! ");
    elExplain.textContent = prefix + item.explain;
    elExplain.classList.add("show");
    elNext.style.visibility = "visible";
    elBar.style.width = ((state.i + 1) / QUESTIONS.length * 100) + "%";
  }

  function next() {
    if (!state.answered) return;
    if (state.i < QUESTIONS.length - 1) {
      state.i++;
      renderQuestion();
    } else {
      finish();
    }
  }

  // ---- Resultado ----
  function finish() {
    show("result");
    var total = QUESTIONS.length;
    var score = state.score;
    var pct = Math.round(score / total * 100);

    var medal, title, msg, badgeWin = "";
    if (pct === 100) { medal = "🏆"; title = "Mente Mestre!"; msg = "Gabaritou! Você domina os fundamentos da neurociência aplicada à infância digital."; badgeWin = "Gabarito perfeito"; }
    else if (pct >= 75) { medal = "🥇"; title = "Neuroexplorador"; msg = "Excelente! Você entende bem como a IA influencia o desenvolvimento infantil."; badgeWin = "Top desempenho"; }
    else if (pct >= 50) { medal = "🥈"; title = "Aprendiz Conectado"; msg = "Bom caminho! Alguns conceitos do livro vão turbinar ainda mais seu conhecimento."; }
    else { medal = "🥉"; title = "Curioso Iniciante"; msg = "Ótimo começo! O livro Mentes Conectadas é o próximo passo para se aprofundar."; }

    document.getElementById("rMedal").textContent = medal;
    document.getElementById("rScore").textContent = score + "/" + total;
    document.getElementById("rTitle").textContent = title;
    document.getElementById("rMsg").textContent = msg;

    // badges
    var badges = document.getElementById("rBadges");
    badges.innerHTML = "";
    function addBadge(label, win) {
      var s = document.createElement("span");
      s.className = "badge" + (win ? " badge--win" : "");
      s.textContent = label;
      badges.appendChild(s);
    }
    addBadge("🎯 " + pct + "% de acerto", pct >= 75);
    if (badgeWin) addBadge("⭐ " + badgeWin, true);
    if (score >= 6) addBadge("🧠 Especialista em telas", false);
    addBadge("📘 Leitor da gincana", false);

    // partilha
    var shareText = "Fiz " + score + "/" + total + " na Gincana Mentes Conectadas sobre IA e neurodesenvolvimento infantil! E você?";
    var enc = encodeURIComponent(shareText);
    document.getElementById("rShareWa").href = "https://wa.me/?text=" + enc;
    document.getElementById("rShareX").href = "https://twitter.com/intent/tweet?text=" + enc;

    // guarda último score para o formulário de ranking
    state.lastScore = score;
    state.lastPct = pct;
    renderMiniRanking();
  }

  // ---- Ranking (localStorage) ----
  function loadRanking() {
    try { return JSON.parse(localStorage.getItem(RANK_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveRanking(list) {
    try { localStorage.setItem(RANK_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function renderMiniRanking() {
    var box = document.getElementById("rMiniRanking");
    if (!box) return;
    var list = loadRanking().sort(function (a, b) { return b.score - a.score; }).slice(0, 5);
    if (!list.length) { box.innerHTML = '<p class="muted">Seja o primeiro a entrar no ranking!</p>'; return; }
    var rows = list.map(function (r, i) {
      return '<tr><td><span class="rank-pos rank-pos--' + (i + 1) + '">' + (i + 1) + "º</span></td><td>" +
             escapeHtml(r.name) + "</td><td><span class='pill'>" + r.score + "/" + QUESTIONS.length + "</span></td></tr>";
    }).join("");
    box.innerHTML = '<table class="rank-table"><thead><tr><th>#</th><th>Participante</th><th>Pontos</th></tr></thead><tbody>' + rows + "</tbody></table>";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---- Submissão de nome para o ranking ----
  var rankForm = document.getElementById("rankForm");
  if (rankForm) {
    rankForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("rankName");
      var name = (input.value || "").trim();
      if (!name) { input.focus(); return; }
      var list = loadRanking();
      list.push({ name: name.slice(0, 24), score: state.lastScore || 0, date: todayStr() });
      saveRanking(list);
      input.value = "";
      document.getElementById("rankSaved").classList.add("show");
      rankForm.querySelector("button[type=submit]").setAttribute("disabled", "true");
      renderMiniRanking();
    });
  }

  function todayStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }

  // ---- Ligações de botões ----
  var startBtn = document.getElementById("startBtn");
  if (startBtn) startBtn.addEventListener("click", startQuiz);
  if (elNext) elNext.addEventListener("click", next);
  var retryBtn = document.getElementById("retryBtn");
  if (retryBtn) retryBtn.addEventListener("click", function () { show("start"); });

  // atalhos de teclado A-D e Enter
  document.addEventListener("keydown", function (e) {
    if (screens.quiz && screens.quiz.style.display !== "none" && !state.answered) {
      var k = e.key.toUpperCase();
      var idx = KEYS.indexOf(k);
      if (idx > -1 && idx < QUESTIONS[state.i].options.length) choose(idx);
    }
    if (e.key === "Enter" && state.answered && elNext && elNext.style.visibility === "visible") next();
  });

  // expõe total de perguntas para o HTML de início
  var totalEl = document.getElementById("qTotalLabel");
  if (totalEl) totalEl.textContent = QUESTIONS.length;
})();
