/* ==========================================================================
   情報理論 テスト対策ノート — Shared App Logic
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_THEME = "it_study_theme";
  const STORAGE_PROGRESS = "it_study_progress_v1";

  /* ---------- Theme Management ---------- */
  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? "☀️ ライト" : "🌙 ダーク";
      btn.setAttribute("aria-label", theme === "dark" ? "ライトモードに切替" : "ダークモードに切替");
    }
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  /* ---------- Progress Storage (localStorage) ---------- */
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROGRESS) || "{}");
    } catch {
      return {};
    }
  }

  function saveProgress(map) {
    localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(map));
  }

  function getStatus(id) {
    const map = loadProgress();
    return map[id] || "todo";
  }

  function setStatus(id, status) {
    const map = loadProgress();
    map[id] = status;
    saveProgress(map);
  }

  /* ---------- KaTeX Auto-Render Helper ---------- */
  function renderMath(root) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false
      });
    }
  }

  /* ---------- Helper: Strip HTML for Search ---------- */
  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html || "";
    return (div.textContent || div.innerText || "").replace(/\s+/g, " ").trim();
  }

  /* ---------- Helper: Flash Hash Target ---------- */
  function handleHashHighlight() {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("highlight-flash");
        setTimeout(() => el.classList.remove("highlight-flash"), 1900);
      }, 120);
    }
  }

  /* ---------- Build Progress Bar HTML ---------- */
  function updateProgressUI(containerId, itemIds) {
    const el = document.getElementById(containerId);
    if (!el || !itemIds.length) return;
    const map = loadProgress();
    let done = 0, review = 0;
    itemIds.forEach(id => {
      const s = map[id] || "todo";
      if (s === "done") done++;
      else if (s === "review") review++;
    });
    const total = itemIds.length;
    const todo = total - done - review;
    const donePct = Math.round((done / total) * 100);
    const reviewPct = Math.round((review / total) * 100);

    el.innerHTML = `
      <div class="progress-info">
        <div class="progress-label">
          <span>理解度進捗</span>
          <span>${done} / ${total} 完了 (${donePct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill-done" style="width:${donePct}%"></div>
          <div class="progress-fill-review" style="width:${reviewPct}%"></div>
        </div>
      </div>
      <div class="progress-stats">
        <span><span class="stat-dot done"></span>理解 ${done}</span>
        <span><span class="stat-dot review"></span>要復習 ${review}</span>
        <span><span class="stat-dot todo"></span>未着手 ${todo}</span>
      </div>
    `;
  }

  /* ---------- Render Problem Card (Shared by M1-6 & Past Exams) ---------- */
  function renderProblemCard(p, extraChipsHtml) {
    const status = getStatus(p.id);
    return `
      <article class="problem-card" id="${p.id}" data-id="${p.id}" data-status="${status}">
        <div class="problem-head">
          <div class="problem-title-wrap">
            <h3 class="problem-title">${p.title}</h3>
            ${extraChipsHtml || ""}
          </div>
          <div class="status-group" role="group" aria-label="理解度設定">
            <button type="button" class="status-btn ${status === "todo" ? "active" : ""}" data-val="todo">未着手</button>
            <button type="button" class="status-btn ${status === "review" ? "active" : ""}" data-val="review">要復習</button>
            <button type="button" class="status-btn ${status === "done" ? "active" : ""}" data-val="done">理解した</button>
          </div>
        </div>
        <div class="problem-body">${p.statement}</div>
        <details class="solution-details">
          <summary>解答・解説を表示</summary>
          <div class="solution-content">
            <div class="answer-box">
              <div class="answer-box-label">最終解答</div>
              <div>${p.answer}</div>
            </div>
            <div class="solution-steps">${p.solution}</div>
          </div>
        </details>
      </article>
    `;
  }

  /* ---------- Page: INDEX (Home + Search + Formulas) ---------- */
  function initIndexPage() {
    // 1. Live Progress Summary
    const mIds = (window.M_DATA || []).flatMap(u => u.problems.map(p => p.id));
    const examIds = (window.EXAMS_DATA || []).flatMap(e => e.questions.map(q => q.id));
    const allIds = [...mIds, ...examIds];
    updateProgressUI("home-progress", allIds);

    const map = loadProgress();
    const mDone = mIds.filter(id => map[id] === "done").length;
    const eDone = examIds.filter(id => map[id] === "done").length;
    const mBadge = document.getElementById("badge-m-progress");
    const eBadge = document.getElementById("badge-exam-progress");
    if (mBadge) mBadge.textContent = `理解 ${mDone} / ${mIds.length}`;
    if (eBadge) eBadge.textContent = `理解 ${eDone} / ${examIds.length}`;

    // 2. Render Formula Cheat Sheet
    const formulaRoot = document.getElementById("formula-grid");
    if (formulaRoot && window.FORMULAS_DATA) {
      formulaRoot.innerHTML = window.FORMULAS_DATA.map(cat => `
        <section class="formula-card" id="${cat.id}">
          <h3>
            <span>${cat.title}</span>
            <a class="meta-chip link-chip" href="${cat.refUrl}">${cat.ref} →</a>
          </h3>
          ${cat.items.map(item => `
            <div class="formula-item">
              <div class="formula-name">${item.name}</div>
              ${item.math ? `<div class="formula-math">${item.math}</div>` : ""}
              ${item.html ? item.html : ""}
              ${item.note ? `<div class="formula-note">${item.note}</div>` : ""}
            </div>
          `).join("")}
        </section>
      `).join("");
    }

    // 3. Build Cross-page Search Index
    const searchItems = [];
    (window.SUMMARY_DATA || []).forEach(u => {
      searchItems.push({
        badge: `${u.code} 要点`,
        title: `${u.code} 要点まとめ：${u.title}`,
        text: stripHtml(u.oneliner + " " + u.points.join(" ") + " " + u.trap),
        url: `summary.html#${u.id}`
      });
    });
    (window.S_DATA || []).forEach(u => {
      u.topics.forEach(t => {
        searchItems.push({
          badge: `${u.code} 講義`,
          title: `${u.code}：${t.title}`,
          text: stripHtml(u.title + " " + t.title + " " + t.html),
          url: `s1-6.html#${t.id}`
        });
      });
    });
    (window.M_DATA || []).forEach(u => {
      u.problems.forEach(p => {
        searchItems.push({
          badge: `${u.unit} 演習`,
          title: `${u.unit} ${p.title}`,
          text: stripHtml(u.title + " " + p.title + " " + p.statement + " " + p.solution),
          url: `m1-6.html#${p.id}`
        });
      });
    });
    (window.EXAMS_DATA || []).forEach(ex => {
      ex.questions.forEach(q => {
        searchItems.push({
          badge: ex.yearLabel,
          title: `${ex.yearLabel} ${q.title}`,
          text: stripHtml(q.title + " " + q.refLabel + " " + q.statement + " " + q.solution),
          url: `past-exams.html#${q.id}`
        });
      });
    });
    (window.FORMULAS_DATA || []).forEach(cat => {
      searchItems.push({
        badge: "重要公式",
        title: cat.title,
        text: stripHtml(cat.title + " " + cat.items.map(i => i.name + " " + (i.note || "")).join(" ")),
        url: `#${cat.id}`
      });
    });

    const input = document.getElementById("global-search");
    const clearBtn = document.getElementById("search-clear");
    const resultsEl = document.getElementById("search-results");

    function runSearch() {
      const q = (input.value || "").trim().toLowerCase();
      clearBtn.style.display = q ? "block" : "none";
      if (!q) {
        resultsEl.innerHTML = "";
        return;
      }
      const tokens = q.split(/\s+/).filter(Boolean);
      const matches = searchItems.filter(item => {
        const hay = (item.badge + " " + item.title + " " + item.text).toLowerCase();
        return tokens.every(tok => hay.includes(tok));
      }).slice(0, 12);

      if (!matches.length) {
        resultsEl.innerHTML = `<div style="color:var(--text-muted);font-size:0.88rem;padding:6px 2px;">「${input.value}」に一致する項目は見つかりませんでした。</div>`;
        return;
      }
      resultsEl.innerHTML = matches.map(m => `
        <a class="search-result-item" href="${m.url}">
          <div class="search-result-head">
            <span class="search-badge">${m.badge}</span>
            <span class="search-result-title">${m.title}</span>
          </div>
          <div class="search-result-snippet">${m.text.slice(0, 140)}...</div>
        </a>
      `).join("");
    }

    if (input && clearBtn && resultsEl) {
      input.addEventListener("input", runSearch);
      clearBtn.addEventListener("click", () => {
        input.value = "";
        runSearch();
        input.focus();
      });
    }
  }

  /* ---------- Page: S1-6 (Lecture Notes) ---------- */
  function initSPage() {
    const root = document.getElementById("s-content");
    if (!root || !window.S_DATA) return;

    root.innerHTML = window.S_DATA.map(u => `
      <section class="unit-section" id="${u.id}">
        <div class="unit-banner">
          <h2><span class="unit-code">${u.code}</span> ${u.title}</h2>
          <a class="meta-chip link-chip" href="${u.exerciseUrl}">対応演習（${u.code.replace("S", "M")}）へ →</a>
        </div>
        ${u.topics.map(t => `
          <article class="topic-card" id="${t.id}">
            <h3>${t.title}</h3>
            ${t.html}
          </article>
        `).join("")}
      </section>
    `).join("");

    // Toggle blanks hide/show (default: shown / filled-in)
    const toggleBtn = document.getElementById("toggle-blanks-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const hidden = document.body.classList.toggle("hide-blanks");
        document.querySelectorAll(".blank.revealed").forEach(b => b.classList.remove("revealed"));
        toggleBtn.textContent = hidden ? "👁 穴埋めをすべて表示" : "🙈 穴埋めを隠して確認";
        toggleBtn.classList.toggle("btn-primary", hidden);
      });
    }

    // Click individual blank to reveal when hidden
    root.addEventListener("click", (e) => {
      const blank = e.target.closest(".blank");
      if (blank && document.body.classList.contains("hide-blanks")) {
        blank.classList.toggle("revealed");
      }
    });
  }

  /* ---------- Shared Problem List Controls (M1-6 & Past Exams) ---------- */
  function bindProblemInteractions(root, allIds, progressElId) {
    let activeFilter = "all";
    let activeGroup = "all";

    function applyFilters() {
      let visibleCount = 0;
      root.querySelectorAll(".problem-card").forEach(card => {
        const st = card.getAttribute("data-status");
        const grp = card.getAttribute("data-group") || "all";
        const okStatus = activeFilter === "all" || st === activeFilter;
        const okGroup = activeGroup === "all" || grp === activeGroup;
        const show = okStatus && okGroup;
        card.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });

      // Hide empty unit sections
      root.querySelectorAll(".unit-section").forEach(sec => {
        const anyVisible = Array.from(sec.querySelectorAll(".problem-card")).some(c => c.style.display !== "none");
        sec.style.display = anyVisible ? "" : "none";
      });

      const empty = document.getElementById("filter-empty");
      if (empty) empty.style.display = visibleCount === 0 ? "block" : "none";
    }

    // Status button click
    root.addEventListener("click", (e) => {
      const btn = e.target.closest(".status-btn");
      if (!btn) return;
      const card = btn.closest(".problem-card");
      const id = card.getAttribute("data-id");
      const val = btn.getAttribute("data-val");
      setStatus(id, val);
      card.setAttribute("data-status", val);
      card.querySelectorAll(".status-btn").forEach(b => b.classList.toggle("active", b === btn));
      updateProgressUI(progressElId, allIds);
      applyFilters();
    });

    // Status filter pills
    document.querySelectorAll("[data-filter-status]").forEach(pill => {
      pill.addEventListener("click", () => {
        activeFilter = pill.getAttribute("data-filter-status");
        document.querySelectorAll("[data-filter-status]").forEach(p => p.classList.toggle("active", p === pill));
        applyFilters();
      });
    });

    // Group/Year filter pills (used on Past Exams)
    document.querySelectorAll("[data-filter-group]").forEach(pill => {
      pill.addEventListener("click", () => {
        activeGroup = pill.getAttribute("data-filter-group");
        document.querySelectorAll("[data-filter-group]").forEach(p => p.classList.toggle("active", p === pill));
        applyFilters();
      });
    });

    // Expand / Collapse all solutions
    const expandBtn = document.getElementById("toggle-all-solutions");
    if (expandBtn) {
      let opened = false;
      expandBtn.addEventListener("click", () => {
        opened = !opened;
        root.querySelectorAll(".solution-details").forEach(d => {
          d.open = opened;
        });
        expandBtn.textContent = opened ? "解説をすべて閉じる" : "解説をすべて開く";
      });
    }

    updateProgressUI(progressElId, allIds);
  }

  /* ---------- Page: M1-6 (Exercises) ---------- */
  function initMPage() {
    const root = document.getElementById("m-content");
    if (!root || !window.M_DATA) return;

    const allIds = window.M_DATA.flatMap(u => u.problems.map(p => p.id));

    root.innerHTML = window.M_DATA.map(u => `
      <section class="unit-section" id="${u.unit}">
        <div class="unit-banner">
          <h2><span class="unit-code">${u.unit}</span> ${u.title}</h2>
          <a class="meta-chip link-chip" href="${u.lectureUrl}">${u.subtitle} →</a>
        </div>
        ${u.problems.map(p => renderProblemCard(p, "")).join("")}
      </section>
    `).join("") + `<div id="filter-empty" class="empty-state" style="display:none;">選択中のフィルタに該当する問題はありません。</div>`;

    bindProblemInteractions(root, allIds, "m-progress");
  }

  /* ---------- Page: Past Exams (R5 & R7) ---------- */
  function initExamsPage() {
    const root = document.getElementById("exams-content");
    if (!root || !window.EXAMS_DATA) return;

    const allIds = window.EXAMS_DATA.flatMap(e => e.questions.map(q => q.id));

    root.innerHTML = window.EXAMS_DATA.map(ex => `
      <section class="unit-section" id="${ex.yearId}">
        <div class="unit-banner">
          <h2><span class="unit-code">${ex.yearId.toUpperCase()}</span> ${ex.title}</h2>
          <span class="unit-sub">${ex.meta}</span>
        </div>
        <div class="card" style="padding:14px 18px;margin-bottom:16px;">
          <div style="font-weight:700;font-size:0.88rem;margin-bottom:6px;color:var(--accent);">📐 試験で与えられた対数表（${ex.yearLabel}）</div>
          <div class="table-wrap" style="margin:0;">
            <table>
              <thead>
                <tr><th>$x$</th>${ex.logTable.map(([x]) => `<th>${x}</th>`).join("")}</tr>
              </thead>
              <tbody>
                <tr><th>$\\log_2 x$</th>${ex.logTable.map(([, v]) => `<td>${v}</td>`).join("")}</tr>
              </tbody>
            </table>
          </div>
        </div>
        ${ex.questions.map(q => {
          const chips = `
            ${q.points ? `<span class="meta-chip">${q.points}</span>` : ""}
            <a class="meta-chip link-chip" href="${q.refUrl}">対応：${q.refLabel} →</a>
          `;
          return renderProblemCard(q, chips).replace(
            `<article class="problem-card"`,
            `<article class="problem-card" data-group="${ex.yearId}"`
          );
        }).join("")}
      </section>
    `).join("") + `<div id="filter-empty" class="empty-state" style="display:none;">選択中のフィルタに該当する問題はありません。</div>`;

    bindProblemInteractions(root, allIds, "exams-progress");
  }

  /* ---------- Page: SUMMARY (Easy-to-understand Key Points) ---------- */
  function initSummaryPage() {
    const root = document.getElementById("summary-content");
    if (!root || !window.SUMMARY_DATA) return;

    root.innerHTML = window.SUMMARY_DATA.map(u => `
      <section class="unit-section" id="${u.id}">
        <div class="unit-banner">
          <h2><span class="unit-code">${u.code}</span> ${u.title}</h2>
          <div class="pill-group">
            <a class="meta-chip link-chip" href="${u.sUrl}">穴埋め詳細 →</a>
            <a class="meta-chip link-chip" href="${u.mUrl}">対応演習 →</a>
          </div>
        </div>
        <article class="topic-card">
          <div class="callout tip" style="margin-top:0;">
            <div class="callout-title">💡 一言でいうと？</div>
            <div>${u.oneliner}</div>
          </div>
          <h3 style="margin-top:14px;">ここだけ押さえる重要ポイント</h3>
          <ul class="note-list">
            ${u.points.map(pt => `<li>${pt}</li>`).join("")}
          </ul>
          <div class="callout warn" style="margin-top:14px;">
            <div class="callout-title">⚠️ つまずき・ひっかけ注意</div>
            <div>${u.trap}</div>
          </div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:10px;">
            <strong>📝 過去問での出題：</strong>${u.examRef}
          </div>
        </article>
      </section>
    `).join("");
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    const page = document.body.getAttribute("data-page");
    if (page === "index") initIndexPage();
    else if (page === "summary") initSummaryPage();
    else if (page === "s") initSPage();
    else if (page === "m") initMPage();
    else if (page === "exams") initExamsPage();

    renderMath(document.body);
    handleHashHighlight();
  });
})();
