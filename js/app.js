/* Ascend AP — app controller: header, routing, dialogs, events, and startup. */
(function () {
  "use strict";

  var AP = window.AP;
  var esc = AP.esc;
  var I = AP.ICONS;

  var appEl = document.getElementById("app");
  var headerEl = document.getElementById("site-header");
  var modalRoot = document.getElementById("modal-root");
  var toastRoot = document.getElementById("toast-root");

  var lastFocused = null;
  var toastTimer = null;

  /* ------------------------------------------------------------ modal + toast */

  AP.openModal = function (title, body, size) {
    if (!modalRoot) return;
    if (!modalRoot.innerHTML.trim()) {
      lastFocused = document.activeElement && typeof document.activeElement.focus === "function" ? document.activeElement : null;
    }
    modalRoot.innerHTML = '<div class="modal-backdrop" data-action="close-modal"></div>' +
      '<div class="modal' + (size === "sm" ? " modal-sm" : "") + '" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
      '<div class="modal-head"><h2 id="modal-title">' + title + '</h2><button type="button" class="modal-close" data-action="close-modal" aria-label="Close dialog">' + I.close + "</button></div>" +
      body + "</div>";
    document.body.classList.add("modal-open");
    var target = modalRoot.querySelector("[data-autofocus]") || modalRoot.querySelector(".modal");
    if (target) target.focus({ preventScroll: true });
  };

  AP.closeModal = function () {
    if (!modalRoot || !modalRoot.innerHTML.trim()) return;
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
    lastFocused = null;
  };

  AP.showToast = function (message, isError) {
    if (!toastRoot) return;
    toastRoot.innerHTML = '<div class="toast' + (isError ? " is-error" : "") + '">' + esc(message) + "</div>";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toastRoot) toastRoot.innerHTML = "";
    }, isError ? 4800 : 3300);
  };

  /* ---------------------------------------------------------------- header */

  function parseRoute() {
    var raw = String(window.location.hash || "").replace(/^#/, "");
    var parts = raw.split("?");
    var pathPart = parts[0] || "";
    var query = new URLSearchParams(parts.slice(1).join("?") || "");
    var segs = pathPart.split("/").filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (err) { return s; }
    });

    if (!segs.length) return { name: "home" };
    if (segs.length === 1 && segs[0] === "courses") return { name: "courses" };
    if (segs.length === 2 && segs[0] === "course") return { name: "course", courseId: segs[1] };
    if (segs.length === 1 && segs[0] === "practice") return { name: "practice" };
    if (segs.length === 3 && segs[0] === "quiz" && (segs[2] === "practice" || segs[2] === "test")) {
      var unit = query.get("unit");
      if (!/^[1-4]$/.test(unit || "")) unit = null;
      return { name: "quiz", courseId: segs[1], mode: segs[2], unit: unit };
    }
    if (segs.length === 2 && segs[0] === "results") return { name: "results", sessionId: segs[1] };
    if (segs.length === 1 && segs[0] === "progress") return { name: "progress" };
    if (segs.length === 1 && segs[0] === "exams") return { name: "exams" };
    return { name: "notfound" };
  }

  function navActiveFor(route) {
    if (route.name === "home") return "home";
    if (route.name === "courses" || route.name === "course") return "courses";
    if (route.name === "practice" || route.name === "quiz") return "practice";
    if (route.name === "progress" || route.name === "results") return "progress";
    if (route.name === "exams") return "exams";
    return "";
  }

  function logoHtml() {
    return '<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#0b2238"/><path d="M20 7 31.5 32h-5.6L20 17.2 14.1 32H8.5L20 7Z" fill="#38bdf8"/><circle cx="20" cy="28" r="2.7" fill="#e0f7ff"/></svg>';
  }

  AP.updateSyncIndicators = function () {
    var label = AP.syncLabel();
    document.querySelectorAll("[data-sync-label]").forEach(function (el) { el.textContent = label; });
    var dotClass = "sync-dot " + (AP.currentUser ? AP.syncStatus : "local");
    document.querySelectorAll("[data-sync-dot]").forEach(function (el) { el.className = dotClass; });
  };

  AP.renderHeader = function () {
    if (!headerEl) return;
    var route = parseRoute();
    var active = navActiveFor(route);
    var items = [["home", "Home", "#/"], ["courses", "Courses", "#/courses"], ["practice", "Practice", "#/practice"], ["progress", "Progress", "#/progress"], ["exams", "Exam dates", "#/exams"]];
    var nav = items.map(function (item) {
      var on = active === item[0];
      return '<a class="nav-link' + (on ? " is-active" : "") + '" href="' + item[2] + '"' + (on ? ' aria-current="page"' : "") + ">" + item[1] + "</a>";
    }).join("");

    var account;
    if (AP.currentUser) {
      var local = String(AP.currentUser.email || "student").split("@")[0];
      var initial = local.slice(0, 2).toUpperCase();
      account = '<button type="button" class="account-btn" data-action="open-account" aria-label="Open your account menu">' +
        '<span class="account-avatar" aria-hidden="true">' + esc(initial) + '</span><span class="account-copy"><strong>' + esc(local) + '</strong><span class="account-status"><span class="sync-dot ' + AP.syncStatus + '" data-sync-dot></span><small data-sync-label>' + esc(AP.syncLabel()) + "</small></span></span></button>";
    } else {
      account = '<button type="button" class="account-btn" data-action="open-auth" aria-label="Log in or create an account">' +
        '<span class="account-avatar" aria-hidden="true">' + I.user + '</span><span class="account-copy"><strong>Log in</strong><span class="account-status"><span class="sync-dot local" data-sync-dot></span><small data-sync-label>Saved on this device</small></span></span></button>';
    }

    headerEl.innerHTML = '<div class="container header-inner">' +
      '<a class="brand" href="#/" aria-label="Ascend AP home"><span class="brand-mark" aria-hidden="true">' + logoHtml() + '</span><span class="brand-text">Ascend<span>AP</span></span></a>' +
      '<nav class="main-nav" id="main-nav" aria-label="Main navigation">' + nav + "</nav>" +
      '<div class="header-actions">' + account + '<button type="button" class="menu-btn" data-action="toggle-menu" aria-label="Open menu" aria-controls="main-nav" aria-expanded="false">' + I.menu + "</button></div>" +
      "</div>";
  };

  /* --------------------------------------------------------------- routing */

  function titleFor(route) {
    if (route.name === "home") return "Ascend AP — Practice, tests, and progress";
    if (route.name === "courses") return "All courses | Ascend AP";
    if (route.name === "course") {
      var c = AP.getCourse(route.courseId);
      return c ? c.name + " practice | Ascend AP" : "Course not found | Ascend AP";
    }
    if (route.name === "practice") return "Practice room | Ascend AP";
    if (route.name === "quiz") {
      var quizCourse = AP.getCourse(route.courseId);
      return (route.mode === "test" ? "Practice test" : "Practice round") + (quizCourse ? " · " + quizCourse.short : "") + " | Ascend AP";
    }
    if (route.name === "results") return "Results | Ascend AP";
    if (route.name === "progress") return "Your progress | Ascend AP";
    if (route.name === "exams") return "Exam dates | Ascend AP";
    return "Page not found | Ascend AP";
  }

  AP.renderRoute = function () {
    var route = AP.currentRoute || parseRoute();
    var html = "";

    if (route.name === "home") {
      html = AP.homePage();
    } else if (route.name === "courses") {
      html = AP.coursesPage();
    } else if (route.name === "course") {
      var course = AP.getCourse(route.courseId);
      html = course ? AP.coursePage(course.id) : AP.notFoundPage("We couldn't find that course.", "It may not be part of this hub yet. Browse the course library to pick another AP class.");
    } else if (route.name === "practice") {
      html = AP.practicePage();
    } else if (route.name === "quiz") {
      var quizCourse = AP.getCourse(route.courseId);
      if (!quizCourse) {
        AP.cleanupQuiz();
        html = AP.notFoundPage("We couldn't find that course.", "Pick a course from the library to start a practice round or test.");
      } else {
        AP.ensureQuiz(route);
        html = AP.activeQuiz ? AP.quizPageHtml(quizCourse, AP.activeQuiz) : AP.quizMissingPage(quizCourse);
      }
    } else if (route.name === "results") {
      html = AP.resultsPage(route.sessionId);
    } else if (route.name === "progress") {
      html = AP.progressPage();
    } else if (route.name === "exams") {
      html = AP.examsPage();
    } else {
      html = AP.notFoundPage();
    }

    appEl.innerHTML = html;
    document.title = titleFor(route);
  };

  function handleRouteChange() {
    var next = parseRoute();
    var cur = AP.currentRoute;
    if (AP.activeQuiz && cur && cur.name === "quiz") {
      var same = next.name === "quiz" &&
        next.courseId === AP.activeQuiz.courseId &&
        next.mode === AP.activeQuiz.mode &&
        (next.mode === "test" || String(next.unit || "") === String(AP.activeQuiz.unit || ""));
      if (!same) AP.cleanupQuiz();
    }
    AP.currentRoute = next;
    AP.renderHeader();
    AP.renderRoute();
    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------- exam date changes */

  function setExamDate(courseId, value) {
    var course = AP.getCourse(courseId);
    if (!course) return;
    var clean = String(value || "").trim();
    if (!clean) {
      if (AP.state.examDates[courseId]) {
        delete AP.state.examDates[courseId];
        AP.persist();
        AP.showToast("Exam date cleared for " + course.short + ".");
      }
      return;
    }
    if (!AP.isValidDate(clean)) {
      AP.showToast("Enter a valid exam date.", true);
      return;
    }
    AP.state.examDates[courseId] = clean;
    AP.persist();
    AP.showToast("Exam date saved for " + course.short + ".");
  }

  function clearExam(courseId) {
    var course = AP.getCourse(courseId);
    if (!course) return;
    if (AP.state.examDates[courseId]) {
      delete AP.state.examDates[courseId];
      AP.persist();
      AP.showToast("Exam date cleared for " + course.short + ".");
    }
    AP.renderRoute();
  }

  /* ------------------------------------------------------------ event handlers */

  function closeMobileMenu() {
    headerEl.classList.remove("nav-open");
    var btn = headerEl.querySelector(".menu-btn");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open menu");
    }
  }

  function onDocumentClick(e) {
    var target = e.target;
    if (!target || !target.closest) return;

    if (target.closest('a[href^="#/"]') && headerEl.classList.contains("nav-open")) closeMobileMenu();

    var el = target.closest("[data-action]");
    if (!el) return;
    var action = el.dataset.action;

    if (action === "filter-courses") {
      AP.courseFilter = el.dataset.group || "all";
      document.querySelectorAll(".filter-tab").forEach(function (tab) {
        var on = tab.dataset.group === AP.courseFilter;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll(".course-card[data-group]").forEach(function (card) {
        card.hidden = !(AP.courseFilter === "all" || card.dataset.group === AP.courseFilter);
      });
      return;
    }

    if (action === "toggle-menu") {
      var open = headerEl.classList.toggle("nav-open");
      el.setAttribute("aria-expanded", open ? "true" : "false");
      el.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      return;
    }

    if (action === "open-auth") { AP.openAuthModal("login"); return; }
    if (action === "open-account") { AP.openAccountModal(); return; }
    if (action === "close-modal") { AP.closeModal(); return; }
    if (action === "auth-mode") { AP.openAuthModal(el.dataset.mode === "signup" ? "signup" : "login"); return; }
    if (action === "forgot-password") { AP.handleForgotPassword(); return; }
    if (action === "sign-out") { AP.handleSignOut(); return; }
    if (action === "retry-sync") { AP.handleRetrySync(); return; }
    if (action === "select-option") { AP.selectOption(el.dataset.index); return; }
    if (action === "check-answer") { AP.checkPracticeAnswer(); return; }
    if (action === "next-question") { AP.nextQuestion(); return; }
    if (action === "prev-question") { AP.prevQuestion(); return; }
    if (action === "go-question") { AP.goQuestion(Number(el.dataset.index)); return; }
    if (action === "finish-practice") { AP.finishPractice(); return; }
    if (action === "request-submit-test") { AP.requestSubmitTest(); return; }
    if (action === "confirm-submit-test") { AP.closeModal(); AP.submitTest(false); return; }
    if (action === "clear-exam") { clearExam(el.dataset.course); return; }
  }

  function onDocumentChange(e) {
    var el = e.target;
    if (!el || !el.matches) return;

    if (el.matches("[data-exam-date]")) {
      var courseId = el.dataset.examDate;
      setExamDate(courseId, el.value);
      AP.renderRoute();
      var again = document.getElementById("exam-date-" + courseId);
      if (again) again.focus({ preventScroll: true });
      return;
    }

    if (el.matches("[data-chart-filter]")) {
      AP.progressFilter = el.value || "all";
      AP.renderRoute();
      var select = document.getElementById("chart-course-filter");
      if (select) select.focus({ preventScroll: true });
    }
  }

  function onDocumentSubmit(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var form = target.closest("form[data-form]");
    if (!form) return;
    e.preventDefault();
    if (form.dataset.form === "auth") AP.handleAuthSubmit(form);
    else if (form.dataset.form === "reset") AP.handleResetSubmit(form);
  }

  function onDocumentKeydown(e) {
    if (e.key === "Escape") {
      if (modalRoot && modalRoot.innerHTML.trim()) {
        e.preventDefault();
        AP.closeModal();
        return;
      }
      if (headerEl.classList.contains("nav-open")) {
        closeMobileMenu();
        var menuBtn = headerEl.querySelector(".menu-btn");
        if (menuBtn) menuBtn.focus();
      }
      return;
    }

    if (e.key !== "Tab" || !modalRoot || !modalRoot.innerHTML.trim()) return;
    var focusables = Array.prototype.slice.call(modalRoot.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    var modalBox = modalRoot.querySelector(".modal");
    if (!modalRoot.contains(active) || active === modalBox) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function bindEvents() {
    document.addEventListener("click", onDocumentClick);
    document.addEventListener("change", onDocumentChange);
    document.addEventListener("submit", onDocumentSubmit);
    document.addEventListener("keydown", onDocumentKeydown);
    window.addEventListener("hashchange", handleRouteChange);
    window.addEventListener("beforeunload", function (e) {
      if (AP.activeQuiz && !AP.activeQuiz.submitted) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
  }

  function init() {
    bindEvents();
    AP.renderHeader();
    handleRouteChange();
    AP.initAuth();
  }

  init();
})();
