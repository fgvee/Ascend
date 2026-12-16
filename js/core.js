/* Ascend AP — shared data, helpers, state, and study statistics. */
(function () {
  "use strict";

  var AP = window.AP = window.AP || {};

  AP.COURSES = Array.isArray(window.AP_COURSES) ? window.AP_COURSES : [];
  AP.BANKS = window.AP_QUESTION_BANKS || {};
  AP.COURSE_BY_ID = new Map(AP.COURSES.map(function (c) { return [c.id, c]; }));
  AP.GUEST_KEY = "ascendap.guest.v1";
  AP.TEST_LENGTH = 10;
  AP.TEST_SECONDS = 12 * 60;
  AP.TARGET = 75;
  AP.courseFilter = "all";
  AP.progressFilter = "all";
  AP.currentUser = null;
  AP.syncStatus = "local"; // local | saving | synced | error

  var ALL_QUESTION_IDS = new Set();
  Object.keys(AP.BANKS).forEach(function (courseId) {
    (AP.BANKS[courseId] || []).forEach(function (q) { ALL_QUESTION_IDS.add(q.id); });
  });

  /* ------------------------------------------------------------------ icons */

  var svg = function (size, body, extra) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + body + "</svg>";
  };

  AP.ICONS = {
    arrow: svg(16, '<path d="M5 12h14M13 6l6 6-6 6"/>'),
    calendar: svg(16, '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
    clock: svg(16, '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    target: svg(23, '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>'),
    chart: svg(23, '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    layers: svg(23, '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5" opacity=".55"/>'),
    book: svg(23, '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 19a2 2 0 0 1 2-2h14"/>'),
    spark: svg(23, '<path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z"/>'),
    shield: svg(15, '<path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
    user: svg(16, '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    menu: svg(20, '<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: svg(16, '<path d="M6 6l12 12M18 6 6 18"/>'),
    checkTiny: svg(14, '<path d="m4 12 5 5 10-11"/>', ' stroke-width="2.8"'),
    xTiny: svg(13, '<path d="M6 6l12 12M18 6 6 18"/>', ' stroke-width="2.8"')
  };

  /* ------------------------------------------------------------- basic helpers */

  AP.esc = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  AP.getCourse = function (id) { return AP.COURSE_BY_ID.get(id) || null; };
  AP.getBank = function (courseId) {
    var bank = AP.BANKS[courseId];
    return Array.isArray(bank) ? bank : [];
  };
  AP.totalQuestions = function () {
    return AP.COURSES.reduce(function (sum, c) { return sum + AP.getBank(c.id).length; }, 0);
  };
  AP.groupLabel = function (group) { return group === "science" ? "Science" : "Math"; };
  AP.modeLabel = function (mode) { return mode === "test" ? "Practice test" : "Practice round"; };

  AP.shuffle = function (array) {
    var arr = array.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  };

  AP.uid = function (prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  };

  /* -------------------------------------------------------------------- dates */

  AP.isValidDate = function (value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var p = value.split("-").map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return d.getFullYear() === p[0] && d.getMonth() === p[1] - 1 && d.getDate() === p[2];
  };

  AP.parseDateOnly = function (value) {
    if (!AP.isValidDate(value)) return null;
    var p = value.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  };

  AP.formatDate = function (value, withYear) {
    var d = AP.parseDateOnly(value);
    if (!d) return "";
    return d.toLocaleDateString("en-US", withYear
      ? { month: "short", day: "numeric", year: "numeric" }
      : { month: "short", day: "numeric" });
  };

  AP.daysUntil = function (value) {
    var d = AP.parseDateOnly(value);
    if (!d) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((d.getTime() - today.getTime()) / 86400000);
  };

  AP.countdownInfo = function (value) {
    var days = AP.daysUntil(value);
    if (days === null) return null;
    if (days > 14) return { text: days + " days to go.", cls: "", badge: days + " days", badgeCls: "" };
    if (days > 1) return { text: days + " days to go.", cls: "is-urgent", badge: days + " days", badgeCls: "is-soon" };
    if (days === 1) return { text: "Tomorrow is exam day.", cls: "is-urgent", badge: "1 day", badgeCls: "is-soon" };
    if (days === 0) return { text: "Exam day is today. You've got this.", cls: "is-urgent", badge: "Today", badgeCls: "is-today" };
    return { text: "This date has passed. You can set a new one anytime.", cls: "is-passed", badge: "Passed", badgeCls: "is-passed" };
  };

  AP.formatSessionDate = function (iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  AP.dayKey = function (date) {
    var d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return "";
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };

  AP.formatTime = function (seconds) {
    var s = Math.max(0, Math.round(Number(seconds) || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };

  AP.formatDuration = function (seconds) {
    var s = Math.max(0, Math.round(Number(seconds) || 0));
    if (s < 60) return s + "s";
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return rem ? m + "m " + rem + "s" : m + "m";
  };

  AP.appBaseUrl = function () {
    return window.location.origin + window.location.pathname;
  };

  AP.cleanAuthParamsFromUrl = function () {
    try {
      var params = new URLSearchParams(window.location.search);
      var names = ["code", "error", "error_code", "error_description", "type"];
      var hasAny = names.some(function (name) { return params.has(name); });
      if (!hasAny) return;
      names.forEach(function (name) { params.delete(name); });
      var qs = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
    } catch (err) { /* URL cleanup is a convenience only */ }
  };

  AP.prefersReducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  /* -------------------------------------------------------------------- state */

  AP.emptyState = function () {
    return { version: 1, examDates: {}, answers: {}, sessions: [] };
  };

  AP.normalizeState = function (raw) {
    var out = AP.emptyState();
    if (!raw || typeof raw !== "object") return out;

    if (raw.examDates && typeof raw.examDates === "object") {
      Object.keys(raw.examDates).forEach(function (courseId) {
        if (AP.COURSE_BY_ID.has(courseId) && AP.isValidDate(raw.examDates[courseId])) {
          out.examDates[courseId] = raw.examDates[courseId];
        }
      });
    }

    if (raw.answers && typeof raw.answers === "object") {
      Object.keys(raw.answers).forEach(function (qid) {
        var a = raw.answers[qid];
        if (!a || typeof a !== "object" || !ALL_QUESTION_IDS.has(qid)) return;
        out.answers[qid] = {
          correct: !!a.correct,
          attempts: Math.max(1, Math.round(Number(a.attempts) || 1)),
          lastAt: typeof a.lastAt === "string" ? a.lastAt : new Date(0).toISOString()
        };
      });
    }

    if (Array.isArray(raw.sessions)) {
      var seen = {};
      raw.sessions.forEach(function (s) {
        if (!s || typeof s !== "object" || typeof s.id !== "string" || seen[s.id]) return;
        if (!AP.COURSE_BY_ID.has(s.courseId) || (s.mode !== "practice" && s.mode !== "test")) return;
        var total = Number(s.total);
        var correct = Number(s.correct);
        if (!isFinite(total) || total <= 0 || !isFinite(correct)) return;
        seen[s.id] = true;
        var copy = Object.assign({}, s);
        copy.total = Math.round(total);
        copy.correct = Math.max(0, Math.min(Math.round(correct), copy.total));
        copy.at = typeof s.at === "string" ? s.at : new Date().toISOString();
        copy.review = Array.isArray(s.review) ? s.review.filter(function (r) {
          return r && typeof r === "object" && typeof r.qid === "string";
        }).map(function (r) {
          var chosen = (r.chosen === null || r.chosen === undefined) ? null : Number(r.chosen);
          if (chosen !== null && !(chosen >= 0 && chosen <= 3)) chosen = null;
          return { qid: r.qid, chosen: chosen, correct: !!r.correct };
        }) : [];
        out.sessions.push(copy);
      });
      out.sessions.sort(function (a, b) { return String(a.at).localeCompare(String(b.at)); });
      if (out.sessions.length > 100) out.sessions = out.sessions.slice(-100);
    }

    return out;
  };

  AP.hasStateData = function (s) {
    return !!(s && ((s.sessions && s.sessions.length) || Object.keys(s.answers || {}).length || Object.keys(s.examDates || {}).length));
  };

  AP.loadGuestState = function () {
    try {
      var raw = window.localStorage.getItem(AP.GUEST_KEY);
      return raw ? AP.normalizeState(JSON.parse(raw)) : AP.emptyState();
    } catch (err) {
      return AP.emptyState();
    }
  };

  AP.saveGuestState = function (s) {
    try {
      window.localStorage.setItem(AP.GUEST_KEY, JSON.stringify(s));
      return true;
    } catch (err) {
      return false;
    }
  };

  AP.clearGuestStorage = function () {
    try { window.localStorage.removeItem(AP.GUEST_KEY); } catch (err) { /* ignore */ }
  };

  AP.mergeStates = function (local, remote) {
    var out = AP.emptyState();
    local = local || AP.emptyState();
    remote = remote || AP.emptyState();

    // An exam date saved in the account wins over a guest date for the same course.
    out.examDates = Object.assign({}, local.examDates || {}, remote.examDates || {});

    out.answers = Object.assign({}, local.answers || {});
    Object.keys(remote.answers || {}).forEach(function (qid) {
      var incoming = remote.answers[qid];
      var existing = out.answers[qid];
      var inAt = Date.parse(incoming.lastAt) || 0;
      var exAt = existing ? (Date.parse(existing.lastAt) || 0) : -1;
      if (!existing || inAt >= exAt) out.answers[qid] = incoming;
    });

    var byId = {};
    (local.sessions || []).forEach(function (s) { if (s && s.id) byId[s.id] = s; });
    (remote.sessions || []).forEach(function (s) { if (s && s.id) byId[s.id] = s; });
    out.sessions = Object.keys(byId).map(function (id) { return byId[id]; })
      .sort(function (a, b) { return String(a.at).localeCompare(String(b.at)); })
      .slice(-100);

    return out;
  };

  AP.state = AP.loadGuestState();

  /* ------------------------------------------------------------- study statistics */

  AP.courseStats = function (courseId) {
    var bank = AP.getBank(courseId);
    var attempted = 0;
    var correct = 0;
    bank.forEach(function (q) {
      var a = AP.state.answers[q.id];
      if (a) {
        attempted++;
        if (a.correct) correct++;
      }
    });
    var total = bank.length;
    return {
      total: total,
      attempted: attempted,
      correct: correct,
      pct: total ? Math.round((attempted / total) * 100) : 0,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
      mastery: total ? Math.round((correct / total) * 100) : 0
    };
  };

  AP.computeStreak = function (sessions) {
    var days = {};
    (sessions || []).forEach(function (s) {
      var key = AP.dayKey(s.at);
      if (key) days[key] = true;
    });
    var now = new Date();
    var cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!days[AP.dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    var streak = 0;
    while (days[AP.dayKey(cursor)]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  };

  AP.overallStats = function () {
    var sessions = AP.state.sessions || [];
    var total = 0;
    var correct = 0;
    var tests = 0;
    sessions.forEach(function (s) {
      total += s.total;
      correct += s.correct;
      if (s.mode === "test") tests++;
    });
    return {
      accuracy: total ? Math.round((correct / total) * 100) : null,
      correct: correct,
      total: total,
      rounds: sessions.length,
      tests: tests,
      uniqueAnswered: Object.keys(AP.state.answers || {}).length,
      streak: AP.computeStreak(sessions),
      upcoming: AP.upcomingExams().length
    };
  };

  AP.chartPoints = function (filter) {
    var courseId = filter && filter !== "all" ? filter : "all";
    var sessions = (AP.state.sessions || []).filter(function (s) {
      return courseId === "all" || s.courseId === courseId;
    }).slice(-10);
    var points = sessions.map(function (s) {
      var course = AP.getCourse(s.courseId);
      return {
        value: s.total ? Math.round((s.correct / s.total) * 100) : 0,
        label: AP.formatSessionDate(s.at),
        meta: (course ? course.short : "Course") + " · " + AP.modeLabel(s.mode) + " · " + s.correct + "/" + s.total + " correct",
        at: s.at
      };
    });
    // If two rounds happened on the same day, add the time so the axis labels differ.
    var labelCounts = {};
    points.forEach(function (p) { labelCounts[p.label] = (labelCounts[p.label] || 0) + 1; });
    points.forEach(function (p) {
      if (labelCounts[p.label] > 1) {
        var d = new Date(p.at);
        if (!isNaN(d.getTime())) {
          p.label = p.label + ", " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
        }
      }
    });
    return points;
  };

  AP.upcomingExams = function () {
    return AP.COURSES.map(function (course) {
      return { course: course, date: AP.state.examDates[course.id] };
    }).filter(function (item) {
      return item.date && AP.isValidDate(item.date);
    }).map(function (item) {
      item.days = AP.daysUntil(item.date);
      return item;
    }).filter(function (item) {
      return item.days !== null && item.days >= 0;
    }).sort(function (a, b) {
      return String(a.date).localeCompare(String(b.date));
    });
  };

  AP.getNextExam = function () {
    return AP.upcomingExams()[0] || null;
  };

  /* --------------------------------------------------------- question selection */

  AP.practicePriority = function (q) {
    var a = AP.state.answers[q.id];
    if (!a) return 0;          // unseen questions first
    return a.correct ? 2 : 1;  // then questions missed last time, then mastered ones
  };

  AP.pickPracticeQuestions = function (bank, count, unit) {
    if (unit) return AP.shuffle(bank.filter(function (q) { return q.unit === unit; }));

    var unitIds = [1, 2, 3, 4].filter(function (u) {
      return bank.some(function (q) { return q.unit === u; });
    });
    var buckets = {};
    unitIds.forEach(function (u) {
      var list = AP.shuffle(bank.filter(function (q) { return q.unit === u; }));
      list.sort(function (a, b) { return AP.practicePriority(a) - AP.practicePriority(b); });
      buckets[u] = list;
    });

    var picked = [];
    AP.shuffle(unitIds).forEach(function (u) {
      if (buckets[u].length) picked.push(buckets[u].shift());
    });
    var rest = [];
    unitIds.forEach(function (u) { rest = rest.concat(buckets[u]); });
    rest = AP.shuffle(rest);
    while (picked.length < count && rest.length) picked.push(rest.shift());
    return AP.shuffle(picked).slice(0, count);
  };

  AP.pickTestQuestions = function (bank, count) {
    var unitIds = [1, 2, 3, 4].filter(function (u) {
      return bank.some(function (q) { return q.unit === u; });
    });
    var pools = {};
    unitIds.forEach(function (u) {
      pools[u] = AP.shuffle(bank.filter(function (q) { return q.unit === u; }));
    });

    var picked = [];
    // One question from every unit, then a second from every unit, then fill at random.
    AP.shuffle(unitIds).forEach(function (u) {
      if (pools[u].length) picked.push(pools[u].shift());
    });
    AP.shuffle(unitIds).forEach(function (u) {
      if (pools[u].length) picked.push(pools[u].shift());
    });
    var rest = [];
    unitIds.forEach(function (u) { rest = rest.concat(pools[u]); });
    rest = AP.shuffle(rest);
    while (picked.length < count && rest.length) picked.push(rest.shift());
    return AP.shuffle(picked).slice(0, count);
  };

  AP.apEstimate = function (pct) {
    if (pct >= 80) return 5;
    if (pct >= 65) return 4;
    if (pct >= 50) return 3;
    if (pct >= 35) return 2;
    return 1;
  };
})();
