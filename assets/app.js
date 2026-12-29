(function () {
  const DATA = window.SQL_GUIDE_DATA;
  if (!DATA) return;

  const UI = {
    fa: {
      brandTitle: "راهنمای SQL Server",
      searchPlaceholder: "جستجو در فصل‌ها، توابع و کدها...",
      schemaBtn: "جدول‌های نمونه",
      sidebarMobileTitle: "فهرست فصل‌ها",
      overviewNav: "صفحه اصلی و فهرست همه فصل‌ها",
      heroKicker: "مرجع کاربردی T-SQL · دوزبانه فارسی و انگلیسی",
      heroTitle: "راهنمای عملی SQL Server از پایه تا پیشرفته",
      heroDesc: "مثال‌های T-SQL روی دیتابیس نمونه CommerceGuideDB، از SELECT و کار با NULL تا Recursive CTE، Window Functions، APPLY، MERGE، Trigger، Transaction، Index و JSON. همه مثال‌ها روی SQL Server 2022 اجرا شده‌اند و خروجی هر مثال پایین کدش آمده است.",
      statChapters: "فصل آموزشی",
      statExamples: "مثال قابل اجرا",
      statTables: "جدول نمونه",
      statScripts: "فایل SQL آماده",
      honestBanner: "جدول‌های خروجی این صفحه، خروجی واقعی اجرای اسکریپت‌ها روی SQL Server 2022 هستند. خود مرورگر SQL Server را اجرا نمی‌کند. برای اجرای کوئری‌ها، اول scripts/00-setup.sql را روی SQL Server اجرا کنید.",
      schemaTitle: "جدول‌های دیتابیس نمونه (CommerceGuideDB)",
      schemaSub: "همه کوئری‌ها و خروجی‌های این راهنما بر اساس همین ۷ جدول و رکوردهای زیر هستند.",
      examplesCount: (n) => n + " مثال",
      openScript: "دانلود فایل SQL فصل",
      copy: "کپی",
      copied: "کپی شد",
      resultTitle: "خروجی روی SQL Server 2022",
      rowsCount: (n) => n + " ردیف",
      prevChapter: "فصل قبلی",
      nextChapter: "فصل بعدی",
      searchTitle: (q) => "نتایج جستجو برای «" + q + "»",
      searchCount: (n) => n + " مثال مرتبط پیدا شد",
      noResults: "مثال مرتبطی پیدا نشد. عبارت دیگری امتحان کنید.",
      emptyTable: "این جدول در ابتدا خالی است و در مثال‌های OUTPUT و Trigger پر می‌شود.",
      footerNotice: "خروجی‌های این صفحه از اجرای اسکریپت‌ها روی SQL Server 2022 گرفته شده‌اند. برای اجرای خودتان، اسکریپت‌های پوشه scripts/ را روی SQL Server اجرا کنید."
    },
    en: {
      brandTitle: "SQL Server Guide",
      searchPlaceholder: "Search chapters, functions, SQL...",
      schemaBtn: "Sample Tables",
      sidebarMobileTitle: "Chapters",
      overviewNav: "Overview & All Chapters",
      heroKicker: "Practical T-SQL Reference · Bilingual EN / FA",
      heroTitle: "Hands-On SQL Server Guide — Basics to Advanced",
      heroDesc: "T-SQL examples on the CommerceGuideDB sample database, from SELECT and NULL to recursive CTEs, window functions, APPLY, MERGE, triggers, transactions, indexes, and JSON. Every example was run on SQL Server 2022, and its result is shown under the code.",
      statChapters: "Chapters",
      statExamples: "Runnable Examples",
      statTables: "Sample Tables",
      statScripts: "SQL Scripts",
      honestBanner: "The result tables on this page are the actual output of running the scripts on SQL Server 2022. The browser itself does not run SQL Server. To run the queries yourself, start with scripts/00-setup.sql.",
      schemaTitle: "Sample Database Tables (CommerceGuideDB)",
      schemaSub: "Every query and result table in this guide runs against these 7 normalized tables.",
      examplesCount: (n) => n + " examples",
      openScript: "Chapter .sql script",
      copy: "Copy",
      copied: "Copied",
      resultTitle: "Result on SQL Server 2022",
      rowsCount: (n) => n + (n === 1 ? " row" : " rows"),
      prevChapter: "Previous chapter",
      nextChapter: "Next chapter",
      searchTitle: (q) => 'Search results for "' + q + '"',
      searchCount: (n) => n + " matching examples",
      noResults: "No matching examples found. Try another keyword.",
      emptyTable: "This table starts empty and is populated by OUTPUT and Trigger examples.",
      footerNotice: "Result tables on this site come from running the scripts on SQL Server 2022. To run them yourself, use the scripts in scripts/."
    }
  };

  let state = {
    lang: localStorage.getItem("sqlGuideLang") || "fa",
    theme: localStorage.getItem("sqlGuideTheme") || "dark",
    chapterId: null, // null = overview
    search: "",
    activeSchemaTable: DATA.tables[0].name
  };

  const els = {
    html: document.documentElement,
    brandTitle: document.getElementById("brandTitle"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    schemaBtn: document.getElementById("schemaBtn"),
    schemaBtnText: document.getElementById("schemaBtnText"),
    langBtn: document.getElementById("langBtn"),
    themeBtn: document.getElementById("themeBtn"),
    iconSun: document.getElementById("iconSun"),
    iconMoon: document.getElementById("iconMoon"),
    menuBtn: document.getElementById("menuBtn"),
    closeMenuBtn: document.getElementById("closeMenuBtn"),
    sidebar: document.getElementById("sidebar"),
    sidebarMobileTitle: document.getElementById("sidebarMobileTitle"),
    backdrop: document.getElementById("backdrop"),
    chapterNav: document.getElementById("chapterNav"),
    schemaPanel: document.getElementById("schemaPanel"),
    schemaTitle: document.getElementById("schemaTitle"),
    schemaSub: document.getElementById("schemaSub"),
    schemaTabs: document.getElementById("schemaTabs"),
    schemaTableWrap: document.getElementById("schemaTableWrap"),
    closeSchemaBtn: document.getElementById("closeSchemaBtn"),
    viewContainer: document.getElementById("viewContainer"),
    footerNotice: document.getElementById("footerNotice"),
    brandLink: document.getElementById("brandLink")
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightSql(code) {
    const tokens = [];
    const re = /(--[^\n]*)|('(?:''|[^'])*')|\b(\d+(?:\.\d+)?)\b|\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|AS|ON|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|APPLY|GROUP|BY|HAVING|ORDER|ASC|DESC|TOP|DISTINCT|OFFSET|ROWS|FETCH|NEXT|ONLY|UNION|ALL|INTERSECT|EXCEPT|WITH|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION|BETWEEN|UNBOUNDED|PRECEDING|FOLLOWING|CURRENT|ROW|PIVOT|UNPIVOT|FOR|INSERT|INTO|VALUES|UPDATE|SET|DELETE|OUTPUT|MERGE|USING|MATCHED|TARGET|CREATE|ALTER|DROP|TABLE|VIEW|PROCEDURE|FUNCTION|TRIGGER|INDEX|UNIQUE|CLUSTERED|NONCLUSTERED|INCLUDE|PRIMARY|KEY|FOREIGN|REFERENCES|CONSTRAINT|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRAN|TRANSACTION|TRY|CATCH|THROW|IF|RETURN|DECLARE|EXEC|GO|USE|EXISTS|SCHEMABINDING|HOLDLOCK|NOEXPAND|RECOMPILE|OPTION|NOCOUNT|XACT_ABORT|AFTER|INSTEAD|OF|ISOLATION|LEVEL|SNAPSHOT|JSON|PATH|STATISTICS|IO|TIME|ROLLUP|WITHIN)\b|\b(COUNT|COUNT_BIG|SUM|AVG|MIN|MAX|COALESCE|ISNULL|NULLIF|CAST|CONVERT|TRY_CAST|TRY_CONVERT|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|FIRST_VALUE|LAST_VALUE|STRING_AGG|STRING_SPLIT|EOMONTH|DATETRUNC|GROUPING|JSON_VALUE|JSON_QUERY|OPENJSON|ERROR_NUMBER|ERROR_SEVERITY|ERROR_MESSAGE|XACT_STATE|TRIM|SYSUTCDATETIME)\b/gi;
    let last = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      if (m.index > last) tokens.push(esc(code.slice(last, m.index)));
      if (m[1]) tokens.push('<span class="tok-cmt">' + esc(m[1]) + "</span>");
      else if (m[2]) tokens.push('<span class="tok-str">' + esc(m[2]) + "</span>");
      else if (m[3]) tokens.push('<span class="tok-num">' + esc(m[3]) + "</span>");
      else if (m[4]) tokens.push('<span class="tok-kw">' + esc(m[4]) + "</span>");
      else if (m[5]) tokens.push('<span class="tok-fn">' + esc(m[5]) + "</span>");
      last = re.lastIndex;
    }
    if (last < code.length) tokens.push(esc(code.slice(last)));
    return tokens.join("");
  }

  // Isolate each Latin/technical term so mixed Persian/English text keeps RTL reading order.
  function richText(str) {
    const text = String(str);
    if (state.lang !== "fa") return esc(text);
    if (!/[\u0600-\u06FF]/.test(text)) return '<bdi dir="ltr" class="ltr-term">' + esc(text) + "</bdi>";
    const atom = "(?:[A-Za-z0-9_#@][A-Za-z0-9_#@./+\\-]*(?:\\([A-Za-z0-9_,.*' ]*\\))?)";
    const re = new RegExp(atom + "(?:(?: +(?:\\.\\.\\.|=|<>|>=|<=|>|<|\\+|/) *| +)" + atom + ")*", "g");
    let out = "", last = 0, m;
    while ((m = re.exec(text)) !== null) {
      let term = m[0].replace(/[.\/\-]+$/, "");
      out += esc(text.slice(last, m.index));
      out += '<bdi dir="ltr" class="ltr-term' + (term.length <= 24 ? " nowrap-term" : "") + '">' + esc(term) + "</bdi>";
      last = m.index + term.length;
    }
    return out + esc(text.slice(last));
  }

  function formatCell(val) {
    if (val === null || val === undefined) {
      return '<span class="null-pill">NULL</span>';
    }
    return esc(val);
  }

  function renderTableHtml(columns, rows) {
    const ths = columns.map((c) => "<th>" + esc(c) + "</th>").join("");
    const trs = rows
      .map((r) => "<tr>" + r.map((v) => "<td>" + formatCell(v) + "</td>").join("") + "</tr>")
      .join("");
    return '<div class="table-scroll"><table class="res-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>";
  }

  function renderExampleCard(ex, chLabel) {
    const t = UI[state.lang];
    const verHtml = ex.minVersion ? '<span class="version-badge">' + esc(ex.minVersion) + "</span>" : "";
    const chHtml = chLabel ? '<span class="search-ch-tag">' + richText(chLabel) + "</span>" : "";

    const tableBlock = (res) =>
      '<div class="result-block">' +
      '<div class="result-label"><span>' + esc(t.resultTitle) + "</span><span>" + esc(t.rowsCount(res.rows.length)) + "</span></div>" +
      renderTableHtml(res.columns, res.rows) +
      "</div>";
    let outHtml = "";
    if (ex.result && ex.result.columns) {
      outHtml = tableBlock(ex.result);
      for (const extra of ex.extraResults || []) outHtml += tableBlock(extra);
    } else if (ex.note) {
      outHtml = '<div class="result-block"><div class="ddl-note">' + richText(ex.note[state.lang]) + "</div></div>";
    }

    return (
      '<article class="example-card" id="ex-' + esc(ex.id) + '">' +
        '<div class="example-head">' +
          chHtml +
          '<div class="example-title-row">' +
            '<h2 class="example-title"><span class="ex-id">' + esc(ex.id) + "</span><span>" + richText(ex.title[state.lang]) + "</span></h2>" +
            verHtml +
          "</div>" +
          '<p class="example-desc">' + richText(ex.desc[state.lang]) + "</p>" +
        "</div>" +
        '<div class="code-wrap">' +
          '<div class="code-toolbar"><span>T-SQL</span><button type="button" class="copy-btn" data-sql="' + esc(ex.sql) + '">' + esc(t.copy) + "</button></div>" +
          '<pre class="sql-code"><code>' + highlightSql(ex.sql) + "</code></pre>" +
        "</div>" +
        outHtml +
      "</article>"
    );
  }

  function renderSidebar() {
    const t = UI[state.lang];
    let html =
      '<button type="button" class="nav-overview-btn' + (state.chapterId === null && !state.search ? " active" : "") + '" data-chapter="">' +
      "<span>" + richText(t.overviewNav) + "</span>" +
      '<span class="nav-count">' + DATA.meta.chapterCount + "</span>" +
      "</button>";

    for (const track of DATA.tracks) {
      const chs = DATA.chapters.filter((c) => c.track === track.id);
      html += '<div class="track-group"><div class="track-label">' + richText(track.title[state.lang]) + "</div>";
      for (const ch of chs) {
        const active = state.chapterId === ch.id && !state.search ? " active" : "";
        html +=
          '<button type="button" class="nav-item' + active + '" data-chapter="' + esc(ch.id) + '">' +
            '<span class="nav-num">' + String(ch.num).padStart(2, "0") + "</span>" +
            '<span class="nav-title">' + richText(ch.title[state.lang]) + "</span>" +
            '<span class="nav-count">' + ch.examples.length + "</span>" +
          "</button>";
      }
      html += "</div>";
    }
    els.chapterNav.innerHTML = html;
  }

  function renderSchemaViewer() {
    const t = UI[state.lang];
    els.schemaTitle.textContent = t.schemaTitle;
    els.schemaSub.textContent = t.schemaSub;
    els.schemaTabs.innerHTML = DATA.tables
      .map(
        (tb) =>
          '<button type="button" class="schema-tab' + (tb.name === state.activeSchemaTable ? " active" : "") + '" data-table="' + esc(tb.name) + '">' +
          esc(tb.name) + " (" + tb.rows.length + ")</button>"
      )
      .join("");

    const active = DATA.tables.find((tb) => tb.name === state.activeSchemaTable) || DATA.tables[0];
    let body = '<p class="schema-table-desc">' + richText(active.desc[state.lang]) + "</p>";
    if (active.rows.length > 0) {
      body += renderTableHtml(active.columns, active.rows);
    } else {
      body += '<div class="ddl-note">' + richText(t.emptyTable) + "</div>";
    }
    els.schemaTableWrap.innerHTML = body;
  }

  function renderOverview() {
    const t = UI[state.lang];
    let html =
      '<section class="hero">' +
        '<div class="hero-kicker">' + richText(t.heroKicker) + "</div>" +
        "<h1>" + richText(t.heroTitle) + "</h1>" +
        "<p>" + richText(t.heroDesc) + "</p>" +
        '<div class="stats-row">' +
          '<div class="stat-card"><div class="stat-val">' + DATA.meta.chapterCount + '</div><div class="stat-label">' + esc(t.statChapters) + "</div></div>" +
          '<div class="stat-card"><div class="stat-val">' + DATA.meta.exampleCount + '</div><div class="stat-label">' + esc(t.statExamples) + "</div></div>" +
          '<div class="stat-card"><div class="stat-val">' + DATA.tables.length + '</div><div class="stat-label">' + esc(t.statTables) + "</div></div>" +
          '<div class="stat-card"><div class="stat-val">' + (DATA.meta.chapterCount + 1) + '</div><div class="stat-label">' + esc(t.statScripts) + "</div></div>" +
        "</div>" +
        '<div class="honest-banner">' + richText(t.honestBanner) + "</div>" +
      "</section>";

    for (const track of DATA.tracks) {
      const chs = DATA.chapters.filter((c) => c.track === track.id);
      html += '<section class="track-section"><h2 class="track-section-title">' + richText(track.title[state.lang]) + '</h2><div class="chapter-grid">';
      for (const ch of chs) {
        html +=
          '<button type="button" class="chapter-card" data-chapter="' + esc(ch.id) + '">' +
            '<div class="chapter-card-top"><span>' + String(ch.num).padStart(2, "0") + "</span><span>" + esc(t.examplesCount(ch.examples.length)) + "</span></div>" +
            "<h3>" + richText(ch.title[state.lang]) + "</h3>" +
            "<p>" + richText(ch.summary[state.lang]) + "</p>" +
          "</button>";
      }
      html += "</div></section>";
    }
    els.viewContainer.innerHTML = html;
  }

  function renderChapter(chId) {
    const t = UI[state.lang];
    const idx = DATA.chapters.findIndex((c) => c.id === chId);
    const ch = DATA.chapters[idx];
    if (!ch) {
      renderOverview();
      return;
    }
    const track = DATA.tracks.find((tr) => tr.id === ch.track);
    const prev = idx > 0 ? DATA.chapters[idx - 1] : null;
    const next = idx < DATA.chapters.length - 1 ? DATA.chapters[idx + 1] : null;

    let html =
      '<div class="chapter-header">' +
        "<div>" +
          '<div class="chapter-meta"><span>' + String(ch.num).padStart(2, "0") + " / " + DATA.meta.chapterCount + "</span><span>&middot;</span><span>" + richText(track.title[state.lang]) + "</span></div>" +
          "<h1>" + richText(ch.title[state.lang]) + "</h1>" +
          "<p>" + richText(ch.summary[state.lang]) + "</p>" +
        "</div>" +
        '<a class="link-btn" href="' + esc(ch.scriptFile) + '" download>' + esc(t.openScript) + "</a>" +
      "</div>";

    for (const ex of ch.examples) {
      html += renderExampleCard(ex, null);
    }

    html += '<div class="chapter-pager">';
    if (prev) {
      html += '<button type="button" class="pager-btn" data-chapter="' + esc(prev.id) + '"><small>' + esc(t.prevChapter) + "</small><strong>" + String(prev.num).padStart(2, "0") + " · " + richText(prev.title[state.lang]) + "</strong></button>";
    } else {
      html += "<span></span>";
    }
    if (next) {
      html += '<button type="button" class="pager-btn" data-chapter="' + esc(next.id) + '"><small>' + esc(t.nextChapter) + "</small><strong>" + String(next.num).padStart(2, "0") + " · " + richText(next.title[state.lang]) + "</strong></button>";
    }
    html += "</div>";

    els.viewContainer.innerHTML = html;
  }

  function renderSearch(q) {
    const t = UI[state.lang];
    const needle = q.toLowerCase();
    const matches = [];
    for (const ch of DATA.chapters) {
      for (const ex of ch.examples) {
        const hay = [
          ch.title.en, ch.title.fa,
          ex.title.en, ex.title.fa,
          ex.desc.en, ex.desc.fa,
          ex.sql
        ].join(" ").toLowerCase();
        if (hay.includes(needle)) {
          matches.push({ ch, ex });
        }
      }
    }

    let html =
      '<div class="search-header">' +
        "<h2>" + richText(t.searchTitle(q)) + "</h2>" +
        "<p>" + esc(t.searchCount(matches.length)) + "</p>" +
      "</div>";

    if (matches.length === 0) {
      html += '<div class="ddl-note">' + richText(t.noResults) + "</div>";
    } else {
      for (const m of matches) {
        html += renderExampleCard(m.ex, String(m.ch.num).padStart(2, "0") + " · " + m.ch.title[state.lang]);
      }
    }
    els.viewContainer.innerHTML = html;
  }

  function applyChrome() {
    const t = UI[state.lang];
    els.html.lang = state.lang;
    els.html.dir = state.lang === "fa" ? "rtl" : "ltr";
    els.html.setAttribute("data-theme", state.theme);
    els.brandTitle.textContent = t.brandTitle;
    els.searchInput.placeholder = t.searchPlaceholder;
    els.schemaBtnText.textContent = t.schemaBtn;
    els.sidebarMobileTitle.textContent = t.sidebarMobileTitle;
    els.langBtn.textContent = state.lang === "fa" ? "EN" : "فا";
    els.iconSun.hidden = state.theme !== "dark";
    els.iconMoon.hidden = state.theme === "dark";
    els.footerNotice.textContent = t.footerNotice;
    els.clearSearchBtn.hidden = !state.search;
  }

  function renderAll() {
    applyChrome();
    renderSidebar();
    if (!els.schemaPanel.hidden) renderSchemaViewer();
    if (state.search) renderSearch(state.search);
    else if (state.chapterId) renderChapter(state.chapterId);
    else renderOverview();
  }

  function openChapter(chId) {
    state.chapterId = chId || null;
    state.search = "";
    els.searchInput.value = "";
    window.location.hash = chId ? "#" + chId : "#overview";
    closeMobileMenu();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileMenu() {
    els.sidebar.classList.remove("open");
    els.backdrop.hidden = true;
  }

  // Events
  els.langBtn.addEventListener("click", () => {
    state.lang = state.lang === "fa" ? "en" : "fa";
    localStorage.setItem("sqlGuideLang", state.lang);
    renderAll();
  });

  els.themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("sqlGuideTheme", state.theme);
    applyChrome();
  });

  els.schemaBtn.addEventListener("click", () => {
    els.schemaPanel.hidden = !els.schemaPanel.hidden;
    els.schemaBtn.classList.toggle("active", !els.schemaPanel.hidden);
    if (!els.schemaPanel.hidden) renderSchemaViewer();
  });

  els.closeSchemaBtn.addEventListener("click", () => {
    els.schemaPanel.hidden = true;
    els.schemaBtn.classList.remove("active");
  });

  els.schemaTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-table]");
    if (!btn) return;
    state.activeSchemaTable = btn.dataset.table;
    renderSchemaViewer();
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value.trim();
    renderAll();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    renderAll();
  });

  document.addEventListener("click", (e) => {
    const chBtn = e.target.closest("[data-chapter]");
    if (chBtn) {
      openChapter(chBtn.dataset.chapter);
      return;
    }
    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) {
      const sql = copyBtn.getAttribute("data-sql");
      navigator.clipboard.writeText(sql).then(() => {
        const t = UI[state.lang];
        copyBtn.textContent = t.copied;
        setTimeout(() => { copyBtn.textContent = t.copy; }, 1400);
      });
    }
  });

  els.brandLink.addEventListener("click", (e) => {
    e.preventDefault();
    openChapter(null);
  });

  els.menuBtn.addEventListener("click", () => {
    els.sidebar.classList.add("open");
    els.backdrop.hidden = false;
  });
  els.closeMenuBtn.addEventListener("click", closeMobileMenu);
  els.backdrop.addEventListener("click", closeMobileMenu);

  // Hash routing
  function syncFromHash() {
    const h = window.location.hash.replace(/^#/, "");
    if (!h || h === "overview") state.chapterId = null;
    else if (DATA.chapters.some((c) => c.id === h)) state.chapterId = h;
    renderAll();
  }
  window.addEventListener("hashchange", syncFromHash);

  syncFromHash();
})();
