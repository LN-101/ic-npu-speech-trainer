(function () {
  const STORAGE_KEY = "ic_npu_speech_trainer_v1";
  const state = {
    tab: "trainer",
    slideIdx: 0,
    mode: "full", // full | cloze | cues | blind
    clozeLevel: 0.6, // 0.35 | 0.6 | 0.85
    showZh: true,
    fullShowZh: true,
    filterUnmastered: false,
    mastery: {}, // slideId -> 'todo' | 'learning' | 'mastered'
    rate: 1.0,
    autoPlayDeck: false,
    speakingSentenceIdx: -1,
    timerRunning: false,
    totalSec: 0,
    slideSec: 0,
    timerHandle: null,
    glossaryMode: "table", // table | flashcard
    glossaryQuery: "",
    flashIdx: 0,
    flashRevealed: false,
    flashKnown: {}
  };

  // Load persisted progress
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.mastery) state.mastery = saved.mastery;
    if (typeof saved.slideIdx === "number") state.slideIdx = Math.min(Math.max(0, saved.slideIdx), SPEECH_SLIDES.length - 1);
    if (typeof saved.showZh === "boolean") state.showZh = saved.showZh;
    if (typeof saved.rate === "number") state.rate = saved.rate;
    if (saved.flashKnown) state.flashKnown = saved.flashKnown;
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mastery: state.mastery,
        slideIdx: state.slideIdx,
        showZh: state.showZh,
        rate: state.rate,
        flashKnown: state.flashKnown
      }));
    } catch (_) {}
  }

  // Utilities
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function countWords(text) {
    return text.trim().split(/\s+/).filter(Boolean).length;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  // Speech Synthesis Engine
  let preferredVoice = null;
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    preferredVoice =
      voices.find((v) => /en-US/i.test(v.lang) && /Natural|Aria|Guy|Samantha|Google US/i.test(v.name)) ||
      voices.find((v) => /en-US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null;
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function stopSpeech() {
    state.autoPlayDeck = false;
    state.speakingSentenceIdx = -1;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    updateSpeechButtons();
    highlightSpeakingSentence();
  }

  function speakText(text, onEnd) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器不支持语音合成朗读");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = state.rate;
    if (preferredVoice) u.voice = preferredVoice;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => {
      state.speakingSentenceIdx = -1;
      state.autoPlayDeck = false;
      updateSpeechButtons();
      highlightSpeakingSentence();
    };
    window.speechSynthesis.speak(u);
  }

  function speakSlideSentences(startIdx = 0) {
    const slide = SPEECH_SLIDES[state.slideIdx];
    if (startIdx >= slide.sentences.length) {
      state.speakingSentenceIdx = -1;
      highlightSpeakingSentence();
      if (state.autoPlayDeck && state.slideIdx < SPEECH_SLIDES.length - 1) {
        setTimeout(() => {
          if (!state.autoPlayDeck) return;
          goToSlide(state.slideIdx + 1, { keepAutoPlay: true });
          speakSlideSentences(0);
        }, 1200);
      } else {
        state.autoPlayDeck = false;
        updateSpeechButtons();
      }
      return;
    }
    state.speakingSentenceIdx = startIdx;
    highlightSpeakingSentence();
    updateSpeechButtons();
    speakText(slide.sentences[startIdx].en, () => {
      if (state.speakingSentenceIdx === startIdx) {
        speakSlideSentences(startIdx + 1);
      }
    });
  }

  function highlightSpeakingSentence() {
    const sc = $("#scriptScrollBody");
    $$(".sentence-item").forEach((el, idx) => {
      const active = idx === state.speakingSentenceIdx;
      el.classList.toggle("speaking", active);
      if (active && sc && sc.scrollHeight > sc.clientHeight) {
        const targetTop = el.offsetTop - (sc.clientHeight - el.clientHeight) / 2;
        sc.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    });
  }

  function updateSpeechButtons() {
    const playing = state.speakingSentenceIdx >= 0;
    $("#btnSpeakSlide").textContent = playing && !state.autoPlayDeck ? "⏹ 停止朗读" : "▶ 朗读本页";
    $("#btnAutoDeck").textContent = state.autoPlayDeck ? "⏹ 停止连播" : "🔁 全程连播";
  }

  // Timer Engine
  function toggleTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerHandle = setInterval(() => {
        state.totalSec += 1;
        state.slideSec += 1;
        renderTimers();
      }, 1000);
    }
    $("#btnTimerToggle").textContent = state.timerRunning ? "⏸ 暂停计时" : "⏱ 开始计时";
  }

  function resetTimers() {
    clearInterval(state.timerHandle);
    state.timerRunning = false;
    state.totalSec = 0;
    state.slideSec = 0;
    $("#btnTimerToggle").textContent = "⏱ 开始计时";
    renderTimers();
  }

  function renderTimers() {
    const slide = SPEECH_SLIDES[state.slideIdx];
    const totalTarget = SPEECH_SLIDES.reduce((a, s) => a + s.targetSec, 0);
    $("#topTimer").textContent = `${fmtTime(state.totalSec)} / ${fmtTime(totalTarget)}`;
    const slideReadout = $("#slideTimerReadout");
    slideReadout.textContent = `${fmtTime(state.slideSec)} / ${fmtTime(slide.targetSec)}`;
    slideReadout.classList.toggle("over", state.slideSec > slide.targetSec);
  }

  // Highlight terms inside full-mode sentence
  function formatFullSentence(text, terms) {
    let html = escapeHtml(text);
    const sorted = [...terms].sort((a, b) => b.term.length - a.term.length);
    for (const t of sorted) {
      const escaped = t.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escaped})`, "gi");
      html = html.replace(
        re,
        `<span class="term-hl" data-speak="${escapeHtml(t.term)}" data-info="${escapeHtml(t.term)} ${escapeHtml(t.ipa)} — ${escapeHtml(t.zh)}" title="${escapeHtml(t.ipa)} · ${escapeHtml(t.zh)} (点击发音)">$1</span>`
      );
    }
    return html;
  }

  // Build Cloze sentence according to clozeLevel
  function formatClozeSentence(sentence) {
    let html = escapeHtml(sentence.en);
    const blanks = sentence.blanks || [];
    const count = Math.max(1, Math.round(blanks.length * state.clozeLevel));
    const active = blanks.slice(0, count);
    // Replace longest first to avoid substring collisions
    const ordered = [...active].sort((a, b) => b.length - a.length);
    ordered.forEach((phrase, idx) => {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escaped})`, "i");
      const firstChar = phrase[0] || "_";
      const hint = state.clozeLevel >= 0.8 ? "•••" : `${firstChar}···`;
      html = html.replace(
        re,
        `<span class="cloze-blank" data-hint="${escapeHtml(hint)}" data-idx="${idx}" title="点击显示/隐藏">$1</span>`
      );
    });
    return html;
  }

  // Render Trainer View
  function renderTrainer() {
    const slide = SPEECH_SLIDES[state.slideIdx];
    const fullText = slide.sentences.map((s) => s.en).join(" ");
    const words = countWords(fullText);

    $("#slideNumTag").textContent = `P${slide.code} / ${SPEECH_SLIDES.length}`;
    $("#slidePartTag").textContent = slide.part;
    $("#slideImage").src = slide.image;
    $("#slideImage").alt = `Slide ${slide.code}: ${slide.title}`;
    $("#lightboxImg").src = slide.image;
    $("#slideTitleHeading").textContent = slide.title;
    $("#wordStat").textContent = `${words} 词 · 建议约 ${slide.targetSec} 秒`;
    $("#bridgeText").textContent = slide.bridge;

    $("#btnPrev").disabled = state.slideIdx === 0;
    $("#btnNext").disabled = state.slideIdx === SPEECH_SLIDES.length - 1;

    // Mastery state
    const curStatus = state.mastery[slide.id] || "todo";
    $$(".mastery-btn").forEach((b) => {
      b.classList.remove("active-todo", "active-learning", "active-mastered");
      if (b.dataset.status === curStatus) {
        b.classList.add(`active-${curStatus}`);
      }
    });

    // Mode tabs
    $$(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === state.mode));
    $("#toggleZh").checked = state.showZh;
    $("#toggleZhWrap").classList.toggle("hidden", state.mode === "blind" || state.mode === "cues");

    // Workspace content
    const workspace = $("#scriptWorkspace");
    if (state.mode === "full") {
      workspace.innerHTML = `<div class="sentences-list">${slide.sentences
        .map(
          (s, i) => `
        <div class="sentence-item ${i === state.speakingSentenceIdx ? "speaking" : ""}" data-sidx="${i}">
          <div class="sentence-top">
            <div class="sentence-en">${formatFullSentence(s.en, slide.terms)}</div>
            <button class="speak-mini-btn" data-speak-idx="${i}" title="朗读这一句">🔊</button>
          </div>
          <div class="sentence-zh ${state.showZh ? "" : "hidden"}">${escapeHtml(s.zh)}</div>
        </div>`
        )
        .join("")}</div>`;
    } else if (state.mode === "cloze") {
      workspace.innerHTML = `
        <div class="cloze-toolbar">
          <div class="btn-group">
            <span>挖空强度：</span>
            <button class="btn btn-sm ${state.clozeLevel === 0.35 ? "btn-primary" : ""}" data-cloze="0.35">轻 35%</button>
            <button class="btn btn-sm ${state.clozeLevel === 0.6 ? "btn-primary" : ""}" data-cloze="0.6">中 60%</button>
            <button class="btn btn-sm ${state.clozeLevel === 0.85 ? "btn-primary" : ""}" data-cloze="0.85">重 85%</button>
          </div>
          <div class="btn-group">
            <button class="btn btn-sm" id="btnRevealAllBlanks">👁 全部显示</button>
            <button class="btn btn-sm" id="btnHideAllBlanks">🔄 重置挖空</button>
          </div>
        </div>
        <div class="sentences-list">${slide.sentences
          .map(
            (s, i) => `
          <div class="sentence-item ${i === state.speakingSentenceIdx ? "speaking" : ""}" data-sidx="${i}">
            <div class="sentence-top">
              <div class="sentence-en">${formatClozeSentence(s)}</div>
              <button class="speak-mini-btn" data-speak-idx="${i}" title="听原句核对">🔊</button>
            </div>
            <div class="sentence-zh ${state.showZh ? "" : "hidden"}">${escapeHtml(s.zh)}</div>
          </div>`
          )
          .join("")}</div>`;
    } else if (state.mode === "cues") {
      workspace.innerHTML = `
        <div class="cues-box">
          ${slide.cues
            .map(
              (cue, idx) => `
            <div class="cue-row">
              <span class="cue-num">${idx + 1}</span>
              <div>${escapeHtml(cue)}</div>
            </div>`
            )
            .join("")}
        </div>
        <div style="margin-top:14px; text-align:right;">
          <button class="btn btn-sm btn-accent" id="btnCuePeek">👁 临时对照英文原文</button>
        </div>
        <div id="cuePeekBox" class="peek-overlay hidden">${escapeHtml(fullText)}</div>`;
    } else {
      workspace.innerHTML = `
        <div class="blind-panel">
          <h3>盲背演练 · 看着左侧 PPT 流畅讲述</h3>
          <p>尝试不看文字完成本页（目标约 <strong>${slide.targetSec} 秒</strong>），卡壳时按住下方按钮或键盘 <span class="kbd">H</span> 偷看提示。</p>
          <button class="peek-btn" id="btnHoldPeek">👁 按住偷看讲稿（或按住 H 键）</button>
          <div id="blindPeekBox" class="peek-overlay hidden">${escapeHtml(fullText)}</div>
        </div>`;
    }

    // Key terms strip
    $("#termsList").innerHTML = slide.terms
      .map(
        (t) => `
      <div class="term-chip" data-speak="${escapeHtml(t.term)}" title="点击朗读发音">
        <span>🔊</span>
        <strong>${escapeHtml(t.term)}</strong>
        <span class="ipa mono">${escapeHtml(t.ipa)}</span>
        <span class="zh">${escapeHtml(t.zh)}</span>
      </div>`
      )
      .join("");

    renderTimers();
    renderMasterySummary();
    renderFilmstrip();
  }

  function renderMasterySummary() {
    const masteredCount = SPEECH_SLIDES.filter((s) => state.mastery[s.id] === "mastered").length;
    $("#topMastery").textContent = `已掌握 ${masteredCount} / ${SPEECH_SLIDES.length} 页`;
  }

  function renderFilmstrip() {
    const track = $("#filmstripTrack");
    const slidesToShow = state.filterUnmastered
      ? SPEECH_SLIDES.filter((s) => state.mastery[s.id] !== "mastered")
      : SPEECH_SLIDES;

    if (!slidesToShow.length) {
      track.innerHTML = `<div style="padding:12px; color:#15803D; font-weight:600; font-size:13px;">🎉 太棒了！全部 13 页都已标记为“已背熟”。</div>`;
      return;
    }

    track.innerHTML = slidesToShow
      .map((s) => {
        const idx = s.id - 1;
        const st = state.mastery[s.id] || "todo";
        return `
          <div class="thumb-item ${idx === state.slideIdx ? "active" : ""}" data-go="${idx}">
            <img src="${s.image}" alt="P${s.code}" loading="lazy"/>
            <div class="thumb-meta">
              <span class="mono">P${s.code}</span>
              <span class="status-dot ${st}" title="${st === "mastered" ? "已背熟" : st === "learning" ? "模糊待加强" : "未背"}"></span>
            </div>
          </div>`;
      })
      .join("");
  }

  function goToSlide(idx, opts = {}) {
    const clamped = Math.min(Math.max(0, idx), SPEECH_SLIDES.length - 1);
    if (!opts.keepAutoPlay) stopSpeech();
    state.slideIdx = clamped;
    state.slideSec = 0;
    saveState();
    renderTrainer();
    const sc = $("#scriptScrollBody");
    if (sc) sc.scrollTop = 0;
    const track = $("#filmstripTrack");
    const activeThumb = $(`.thumb-item[data-go="${clamped}"]`);
    if (track && activeThumb) {
      const targetLeft = activeThumb.offsetLeft - (track.clientWidth - activeThumb.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }

  // Full Script View
  function renderFullScript() {
    const totalWords = SPEECH_SLIDES.reduce((acc, s) => acc + countWords(s.sentences.map((x) => x.en).join(" ")), 0);
    const totalSec = SPEECH_SLIDES.reduce((acc, s) => acc + s.targetSec, 0);
    $("#fullScriptStats").textContent = `共 13 页 · ${totalWords} 英文词 · 预计演讲时长约 ${Math.round(totalSec / 60)} 分钟（${fmtTime(totalSec)}）`;
    $("#toggleFullZh").checked = state.fullShowZh;

    $("#fullScriptList").innerHTML = SPEECH_SLIDES.map((s) => {
      const enText = s.sentences.map((x) => x.en).join(" ");
      const zhText = s.sentences.map((x) => x.zh).join("");
      const w = countWords(enText);
      return `
        <article class="card full-slide-block">
          <div class="full-slide-head">
            <div class="slide-badge">
              <span class="slide-num-tag mono">P${s.code}</span>
              <span>${escapeHtml(s.title)}</span>
              <span class="slide-part-tag">· ${w} 词 · ~${s.targetSec}s</span>
            </div>
            <div class="btn-group">
              <button class="btn btn-sm" data-full-speak="${s.id - 1}">🔊 朗读</button>
              <button class="btn btn-sm btn-cobalt" data-jump-slide="${s.id - 1}">去背这页 →</button>
            </div>
          </div>
          <p class="full-slide-en">${escapeHtml(enText)}</p>
          <p class="full-slide-zh ${state.fullShowZh ? "" : "hidden"}">${escapeHtml(zhText)}</p>
        </article>`;
    }).join("");
  }

  // Glossary & Flashcards View
  function renderGlossary() {
    $("#btnGlossaryTable").classList.toggle("btn-primary", state.glossaryMode === "table");
    $("#btnGlossaryFlash").classList.toggle("btn-primary", state.glossaryMode === "flashcard");
    $("#glossaryTableWrap").classList.toggle("hidden", state.glossaryMode !== "table");
    $("#flashcardStage").classList.toggle("hidden", state.glossaryMode !== "flashcard");
    $("#glossarySearch").classList.toggle("hidden", state.glossaryMode !== "table");

    const q = state.glossaryQuery.trim().toLowerCase();
    const filtered = GLOSSARY_TERMS.filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.zh.toLowerCase().includes(q) || g.en.toLowerCase().includes(q)
    );

    $("#glossaryTableBody").innerHTML = filtered
      .map(
        (g) => `
      <tr>
        <td><strong>${escapeHtml(g.term)}</strong></td>
        <td class="mono" style="color:#0284C7; font-size:13px;">${escapeHtml(g.ipa)}</td>
        <td>${escapeHtml(g.en)}</td>
        <td><strong style="color:#0F294A;">${escapeHtml(g.zh)}</strong></td>
        <td><button class="speak-mini-btn" data-speak="${escapeHtml(g.speak)}" title="发音">🔊</button></td>
      </tr>`
      )
      .join("");

    // Flashcard
    const card = GLOSSARY_TERMS[state.flashIdx];
    const knownCount = Object.values(state.flashKnown).filter(Boolean).length;
    $("#flashProgress").textContent = `卡片 ${state.flashIdx + 1} / ${GLOSSARY_TERMS.length} · 已掌握 ${knownCount} / ${GLOSSARY_TERMS.length}`;
    $("#flashGroup").textContent = card.group === "Hardware" ? "Part 1 · Chip Hardware" : "Part 2 · AI & Speech";
    $("#flashTerm").textContent = card.term;
    $("#flashIpa").textContent = card.ipa;
    $("#flashZh").textContent = card.zh;
    $("#flashEn").textContent = card.en;
    $("#flashAnswer").classList.toggle("hidden", !state.flashRevealed);
    $("#flashTapHint").classList.toggle("hidden", state.flashRevealed);
  }

  function switchTab(tab) {
    state.tab = tab;
    $$(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $$(".view-section").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${tab}`));
    if (tab === "full") renderFullScript();
    if (tab === "glossary") renderGlossary();
  }

  // Event Bindings
  function bindEvents() {
    // Top tabs
    $$(".nav-tab").forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

    // Slide nav
    $("#btnPrev").addEventListener("click", () => goToSlide(state.slideIdx - 1));
    $("#btnNext").addEventListener("click", () => goToSlide(state.slideIdx + 1));

    // Lightbox
    $("#slideFrame").addEventListener("click", () => $("#lightbox").classList.add("open"));
    $("#lightbox").addEventListener("click", () => $("#lightbox").classList.remove("open"));

    // Speech controls
    $("#btnSpeakSlide").addEventListener("click", () => {
      if (state.speakingSentenceIdx >= 0 && !state.autoPlayDeck) {
        stopSpeech();
      } else {
        stopSpeech();
        speakSlideSentences(0);
      }
    });

    $("#btnAutoDeck").addEventListener("click", () => {
      if (state.autoPlayDeck) {
        stopSpeech();
      } else {
        stopSpeech();
        state.autoPlayDeck = true;
        speakSlideSentences(0);
      }
    });

    $$(".speed-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.rate) === state.rate);
      btn.addEventListener("click", () => {
        state.rate = Number(btn.dataset.rate);
        $$(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
        saveState();
        showToast(`语速已调整为 ${state.rate}×`);
      });
    });

    // Timer
    $("#btnTimerToggle").addEventListener("click", toggleTimer);
    $("#btnTimerReset").addEventListener("click", resetTimers);

    // Mastery buttons
    $$(".mastery-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slide = SPEECH_SLIDES[state.slideIdx];
        state.mastery[slide.id] = btn.dataset.status;
        saveState();
        renderTrainer();
      });
    });

    // Mode switch
    $$(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        renderTrainer();
      });
    });

    $("#toggleZh").addEventListener("change", (e) => {
      state.showZh = e.target.checked;
      saveState();
      renderTrainer();
    });

    // Filter unmastered in filmstrip
    $("#filterUnmastered").addEventListener("change", (e) => {
      state.filterUnmastered = e.target.checked;
      renderFilmstrip();
    });

    // Delegated clicks inside script workspace & terms
    $("#scriptWorkspace").addEventListener("click", (e) => {
      const speakBtn = e.target.closest("[data-speak-idx]");
      if (speakBtn) {
        const idx = Number(speakBtn.dataset.speakIdx);
        stopSpeech();
        state.speakingSentenceIdx = idx;
        highlightSpeakingSentence();
        speakText(SPEECH_SLIDES[state.slideIdx].sentences[idx].en, () => {
          state.speakingSentenceIdx = -1;
          highlightSpeakingSentence();
        });
        return;
      }

      const termEl = e.target.closest(".term-hl");
      if (termEl) {
        speakText(termEl.dataset.speak);
        showToast(termEl.dataset.info);
        return;
      }

      const blankEl = e.target.closest(".cloze-blank");
      if (blankEl) {
        blankEl.classList.toggle("revealed");
        return;
      }

      const clozeBtn = e.target.closest("[data-cloze]");
      if (clozeBtn) {
        state.clozeLevel = Number(clozeBtn.dataset.cloze);
        renderTrainer();
        return;
      }

      if (e.target.id === "btnRevealAllBlanks") {
        $$(".cloze-blank").forEach((b) => b.classList.add("revealed"));
        return;
      }
      if (e.target.id === "btnHideAllBlanks") {
        $$(".cloze-blank").forEach((b) => b.classList.remove("revealed"));
        return;
      }
      if (e.target.id === "btnCuePeek") {
        $("#cuePeekBox").classList.toggle("hidden");
        return;
      }
    });

    // Hold-to-peek in blind mode (mouse + touch)
    const setBlindPeek = (show) => {
      const box = $("#blindPeekBox");
      if (box) box.classList.toggle("hidden", !show);
    };
    $("#scriptWorkspace").addEventListener("mousedown", (e) => { if (e.target.id === "btnHoldPeek") setBlindPeek(true); });
    $("#scriptWorkspace").addEventListener("touchstart", (e) => { if (e.target.id === "btnHoldPeek") { e.preventDefault(); setBlindPeek(true); } });
    window.addEventListener("mouseup", () => setBlindPeek(false));
    window.addEventListener("touchend", () => setBlindPeek(false));

    // Terms strip speak
    $("#termsList").addEventListener("click", (e) => {
      const chip = e.target.closest(".term-chip");
      if (chip) speakText(chip.dataset.speak);
    });

    // Filmstrip click
    $("#filmstripTrack").addEventListener("click", (e) => {
      const thumb = e.target.closest(".thumb-item");
      if (thumb) goToSlide(Number(thumb.dataset.go));
    });

    // Full script actions
    $("#toggleFullZh").addEventListener("change", (e) => {
      state.fullShowZh = e.target.checked;
      renderFullScript();
    });

    $("#btnCopyFullEn").addEventListener("click", async () => {
      const text = SPEECH_SLIDES.map((s) => `[Slide ${s.code} - ${s.title}]\n${s.sentences.map((x) => x.en).join(" ")}`).join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        showToast("已复制全篇英文演讲稿到剪贴板");
      } catch (_) {
        showToast("复制失败，请手动选中复制");
      }
    });

    $("#btnPrintFull").addEventListener("click", () => window.print());

    $("#fullScriptList").addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-slide]");
      if (jump) {
        switchTab("trainer");
        goToSlide(Number(jump.dataset.jumpSlide));
        return;
      }
      const spk = e.target.closest("[data-full-speak]");
      if (spk) {
        const s = SPEECH_SLIDES[Number(spk.dataset.fullSpeak)];
        speakText(s.sentences.map((x) => x.en).join(" "));
      }
    });

    // Glossary & Flashcards
    $("#btnGlossaryTable").addEventListener("click", () => { state.glossaryMode = "table"; renderGlossary(); });
    $("#btnGlossaryFlash").addEventListener("click", () => { state.glossaryMode = "flashcard"; renderGlossary(); });
    $("#glossarySearch").addEventListener("input", (e) => { state.glossaryQuery = e.target.value; renderGlossary(); });

    $("#glossaryTableBody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-speak]");
      if (btn) speakText(btn.dataset.speak);
    });

    $("#flashcard").addEventListener("click", () => {
      state.flashRevealed = !state.flashRevealed;
      renderGlossary();
    });

    $("#btnFlashSpeak").addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(GLOSSARY_TERMS[state.flashIdx].speak);
    });

    $("#btnFlashPrev").addEventListener("click", () => {
      state.flashIdx = (state.flashIdx - 1 + GLOSSARY_TERMS.length) % GLOSSARY_TERMS.length;
      state.flashRevealed = false;
      renderGlossary();
    });

    $("#btnFlashNext").addEventListener("click", () => {
      state.flashIdx = (state.flashIdx + 1) % GLOSSARY_TERMS.length;
      state.flashRevealed = false;
      renderGlossary();
    });

    $("#btnFlashKnown").addEventListener("click", () => {
      state.flashKnown[state.flashIdx] = true;
      saveState();
      state.flashIdx = (state.flashIdx + 1) % GLOSSARY_TERMS.length;
      state.flashRevealed = false;
      renderGlossary();
    });

    $("#btnFlashAgain").addEventListener("click", () => {
      state.flashKnown[state.flashIdx] = false;
      saveState();
      state.flashIdx = (state.flashIdx + 1) % GLOSSARY_TERMS.length;
      state.flashRevealed = false;
      renderGlossary();
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if ($("#lightbox").classList.contains("open")) {
        if (e.key === "Escape") $("#lightbox").classList.remove("open");
        return;
      }
      if (state.tab !== "trainer") return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSlide(state.slideIdx - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToSlide(state.slideIdx + 1);
      } else if (e.key === " ") {
        e.preventDefault();
        toggleTimer();
      } else if (e.key === "1") {
        state.mode = "full";
        renderTrainer();
      } else if (e.key === "2") {
        state.mode = "cloze";
        renderTrainer();
      } else if (e.key === "3") {
        state.mode = "cues";
        renderTrainer();
      } else if (e.key === "4") {
        state.mode = "blind";
        renderTrainer();
      } else if ((e.key === "h" || e.key === "H") && state.mode === "blind") {
        setBlindPeek(true);
      }
    });

    window.addEventListener("keyup", (e) => {
      if ((e.key === "h" || e.key === "H") && state.mode === "blind") {
        setBlindPeek(false);
      }
    });
  }

  bindEvents();
  renderTrainer();
})();
