/* Ascend AP — results, progress dashboard, and not-found templates. */
(function () {
  "use strict";

  var AP = window.AP;
  var esc = AP.esc;
  var I = AP.ICONS;

  AP.notFoundPage = function (title, message) {
    return '<section class="not-found"><div class="container narrow">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span>404 · Off the path</p>' +
      "<h1>" + esc(title || "We couldn't find that page.") + "</h1>" +
      '<p class="lead">' + esc(message || "The link may be old, or the page may have moved. Head back home or pick a course to keep studying.") + "</p>" +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/">Back to home</a><a class="btn btn-ghost" href="#/courses">Browse courses</a></div>' +
      "</div></section>";
  };

  AP.resultsPage = function (sessionId) {
    var session = (AP.state.sessions || []).find(function (s) { return s.id === sessionId; });
    if (!session) {
      return AP.notFoundPage("That result was not found.", "It may belong to another account or another device. Head to your progress page to see the rounds saved here.");
    }
    var course = AP.getCourse(session.courseId);
    if (!course) return AP.notFoundPage();

    var bank = AP.getBank(course.id);
    var pct = session.total ? Math.round((session.correct / session.total) * 100) : 0;
    var isTest = session.mode === "test";
    var headline = pct >= 80 ? "Strong work." : (pct >= 60 ? "Good progress." : "Good start.");
    var modeLabel = isTest ? "Practice test complete" : "Practice round complete";
    var desc = isTest
      ? "You scored " + session.correct + " out of " + session.total + " on the " + esc(course.name) + " practice test."
      : "You got " + session.correct + " of " + session.total + " correct in this " + esc(course.name) + " practice round" + (session.unit ? " (Unit " + session.unit + ")" : "") + ".";
    var retryHref = isTest
      ? "#/quiz/" + course.id + "/test"
      : "#/quiz/" + course.id + "/practice" + (session.unit ? "?unit=" + session.unit : "");

    var reviewRows = (Array.isArray(session.review) ? session.review : []).map(function (r) {
      var q = bank.find(function (item) { return item.id === r.qid; });
      if (!q) return null;
      return { qid: r.qid, chosen: r.chosen, correct: !!r.correct, q: q };
    }).filter(Boolean);

    var unitTotals = {};
    reviewRows.forEach(function (r) {
      var u = r.q.unit;
      if (!unitTotals[u]) unitTotals[u] = { correct: 0, total: 0 };
      unitTotals[u].total++;
      if (r.correct) unitTotals[u].correct++;
    });
    var units = course.units.filter(function (u) { return unitTotals[u.id]; }).map(function (u) {
      return { id: u.id, title: u.title, correct: unitTotals[u.id].correct, total: unitTotals[u.id].total };
    });

    var breakdownHtml = units.length ? units.map(function (u) {
      var p = Math.round((u.correct / u.total) * 100);
      return '<div class="breakdown-row"><div class="breakdown-top"><span>Unit ' + u.id + " · " + esc(u.title) + '</span><strong>' + u.correct + "/" + u.total + '</strong></div><div class="breakdown-track"><span style="width:' + p + '%"></span></div></div>';
    }).join("") : '<p class="empty-mini">No unit breakdown is available for this round.</p>';

    var reviewHtml = reviewRows.length ? reviewRows.map(function (r, index) {
      var statusClass = r.chosen === null ? "is-skipped" : (r.correct ? "is-correct" : "is-wrong");
      var statusIcon = r.chosen === null ? "–" : (r.correct ? I.checkTiny : I.xTiny);
      var statusWord = r.chosen === null ? "Unanswered" : (r.correct ? "Correct" : "Incorrect");
      var chosenText = r.chosen === null ? "No answer" : "ABCD".charAt(r.chosen) + ". " + r.q.choices[r.chosen];
      var correctText = "ABCD".charAt(r.q.answer) + ". " + r.q.choices[r.q.answer];
      return '<details class="review-item ' + statusClass + '"' + (r.correct ? "" : " open") + ">" +
        '<summary><span class="review-status" aria-hidden="true">' + statusIcon + '</span>' +
        '<span class="review-q"><span class="sr-only">' + statusWord + ". </span>" + (index + 1) + ". " + esc(r.q.question) + "</span>" +
        '<span class="review-tag">Unit ' + r.q.unit + "</span></summary>" +
        '<div class="review-body"><div class="review-answers"><p><strong>Your answer:</strong> ' + esc(chosenText) + "</p>" +
        (r.correct ? "" : "<p><strong>Correct answer:</strong> " + esc(correctText) + "</p>") + "</div>" +
        '<p class="review-explanation"><strong>Why:</strong> ' + esc(r.q.explanation) + "</p></div></details>";
    }).join("") : '<p class="empty-mini">Review details are not available for this round.</p>';

    var facts = '<div><span>Correct</span><strong>' + session.correct + "/" + session.total + "</strong></div>" +
      '<div><span>Time</span><strong>' + esc(AP.formatDuration(session.durationSec)) + "</strong></div>" +
      (isTest ? '<div><span>Rough AP estimate</span><strong>~' + AP.apEstimate(pct) + "</strong></div>" : "");

    return '<div class="page results-page" ' + AP.courseStyle(course) + '><div class="container">' +
      '<div class="results-grid">' +
      '<section class="panel results-summary">' +
      '<div class="ring-wrap">' + window.APCharts.ring(pct, { ariaLabel: pct + "% correct" }) + "</div>" +
      '<div class="results-summary-copy"><p class="eyebrow">' + modeLabel + "</p><h1>" + headline + '</h1><p class="result-desc">' + desc + "</p>" +
      '<div class="result-facts">' + facts + "</div>" +
      (isTest ? '<p class="fine-print">A rough estimate only: 80%+ ≈ 5, 65%+ ≈ 4, 50%+ ≈ 3, 35%+ ≈ 2. It comes from ' + AP.TEST_LENGTH + " multiple-choice questions and is not a real AP score.</p>" : "") +
      '<div class="hero-cta"><a class="btn btn-primary" href="' + retryHref + '">' + (isTest ? "Retake practice test" : "Try another round") + '</a><a class="btn btn-ghost" href="#/course/' + course.id + '">Back to course</a></div>' +
      (session.timedOut ? '<p class="fine-print">Time ran out, so this test was submitted automatically.</p>' : "") +
      "</div></section>" +
      '<section class="panel units-breakdown"><h2>By unit</h2>' + breakdownHtml + "</section>" +
      "</div>" +
      '<section class="panel review-panel"><div class="panel-head"><h2>Review every question</h2><p>' + (isTest ? "Incorrect and unanswered questions are open below. Open any question to see the explanation again." : "Open any question to revisit the explanation.") + "</p></div>" + reviewHtml + "</section>" +
      "</div></div>";
  };

  AP.progressPage = function () {
    if (AP.progressFilter !== "all" && !AP.getCourse(AP.progressFilter)) AP.progressFilter = "all";
    var stats = AP.overallStats();
    var filterCourse = AP.progressFilter === "all" ? null : AP.getCourse(AP.progressFilter);
    var points = AP.chartPoints(AP.progressFilter);

    var statCards = [
      { label: "Accuracy", icon: I.target, value: stats.accuracy === null ? "—" : stats.accuracy + "%", sub: stats.total ? stats.correct + " correct out of " + stats.total + " answers" : "Finish a round to see your accuracy" },
      { label: "Questions practiced", icon: I.layers, value: String(stats.uniqueAnswered), sub: "of " + AP.totalQuestions() + " questions across all courses" },
      { label: "Practice tests", icon: I.clock, value: String(stats.tests), sub: stats.rounds ? stats.rounds + " total round" + (stats.rounds === 1 ? "" : "s") + " completed" : "Each test is " + AP.TEST_LENGTH + " questions and " + (AP.TEST_SECONDS / 60) + " minutes" },
      { label: "Day streak", icon: I.spark, value: String(stats.streak), sub: stats.streak > 0 ? "Consecutive days with a completed round" : "Finish a round today to start a streak" }
    ].map(function (card) {
      return '<div class="stat-card"><div class="stat-card-label">' + card.icon + "<span>" + esc(card.label) + "</span></div><strong>" + esc(card.value) + "</strong><small>" + esc(card.sub) + "</small></div>";
    }).join("");

    var options = '<option value="all"' + (AP.progressFilter === "all" ? " selected" : "") + '>All courses</option>' +
      AP.COURSES.map(function (c) {
        return '<option value="' + c.id + '"' + (AP.progressFilter === c.id ? " selected" : "") + ">" + esc(c.short) + "</option>";
      }).join("");

    var chartDesc = filterCourse
      ? "Showing " + filterCourse.short + " only. Switch to All courses to see every round together."
      : "Every completed practice round or practice test adds a point. The dashed line is the 75% goal.";
    var chartAria = filterCourse ? "Progression chart for " + filterCourse.name : "Progression chart for all courses";
    var chartCount = points.length ? points.length : 10;

    var readinessRows = AP.COURSES.map(function (c) {
      var cs = AP.courseStats(c.id);
      var pct = cs.mastery;
      var sub = cs.attempted ? cs.correct + " of " + cs.total + " correct" : "Not started yet";
      return '<a class="readiness-row" href="#/course/' + c.id + '" ' + AP.courseStyle(c) + '>' +
        '<span class="course-code">' + esc(c.code) + "</span>" +
        '<div class="readiness-main"><div class="readiness-top"><span class="readiness-name">' + esc(c.name) + "</span><small>" + esc(sub) + '</small></div><div class="progress-track"><span style="width:' + pct + '%"></span></div></div>' +
        '<span class="readiness-pct">' + pct + "%</span></a>";
    }).join("");

    var upcoming = AP.upcomingExams().slice(0, 5);
    var upcomingHtml = upcoming.length ? upcoming.map(function (item) {
      var info = AP.countdownInfo(item.date);
      return '<a class="upcoming-row" href="#/course/' + item.course.id + '" ' + AP.courseStyle(item.course) + '>' +
        '<span class="course-code">' + esc(item.course.code) + '</span>' +
        '<span class="upcoming-text"><strong>' + esc(item.course.short) + "</strong><span>" + esc(AP.formatDate(item.date, true)) + "</span></span>" +
        '<span class="days-badge ' + (info ? info.badgeCls : "") + '">' + esc(info ? info.badge : "") + "</span></a>";
    }).join("") : '<p class="empty-mini">No upcoming exam dates yet. Add your dates to see countdowns here.</p>';

    var recentSessions = (AP.state.sessions || []).slice(-5).reverse();
    var recentHtml = recentSessions.length ? recentSessions.map(function (s) {
      var c = AP.getCourse(s.courseId);
      if (!c) return "";
      return '<a class="recent-row" href="#/results/' + s.id + '" ' + AP.courseStyle(c) + '>' +
        '<span class="course-code">' + esc(c.code) + "</span>" +
        '<span class="recent-main"><strong>' + esc(c.short) + " · " + AP.modeLabel(s.mode) + "</strong><span>" + esc(AP.formatSessionDate(s.at)) + (s.mode === "practice" && s.unit ? " · Unit " + s.unit : "") + "</span></span>" +
        '<span class="recent-score">' + s.correct + "/" + s.total + '</span><span class="recent-arrow" aria-hidden="true">→</span></a>';
    }).join("") : '<p class="empty-mini">Your first practice round will show up here.</p><a class="btn btn-primary btn-small" href="#/practice">Start a round</a>';

    return '<div class="page"><div class="container" style="padding-top:34px">' +
      '<div class="page-head" style="padding:0 0 28px;overflow:visible"><p class="eyebrow"><span class="eyebrow-line"></span>Progress dashboard</p><h1>See how far you\'ve come.</h1>' +
      '<p class="lead">Your accuracy, course mastery, exam countdowns, and recent rounds all in one place. Log in to carry this progress to every device.</p></div>' +
      '<div class="stats-grid">' + statCards + "</div>" +
      '<section class="panel chart-panel" aria-labelledby="chart-title">' +
      '<div class="chart-head"><div><p class="eyebrow"><span class="eyebrow-line"></span>Progression chart</p><h2 id="chart-title">Accuracy over time</h2><p>' + esc(chartDesc) + "</p></div>" +
      '<div class="chart-controls"><label class="sr-only" for="chart-course-filter">Show progress for</label><select id="chart-course-filter" data-chart-filter>' + options + "</select></div></div>" +
      '<div class="chart-wrap">' + window.APCharts.progression(points, { ariaLabel: chartAria, compact: window.matchMedia("(max-width: 620px)").matches }) + "</div>" +
      '<div class="chart-foot"><span><i class="legend-dot"></i> Accuracy per round</span><span><i class="legend-line"></i> Goal: 75%</span><span>Last ' + chartCount + " completed round" + (chartCount === 1 ? "" : "s") + "</span></div>" +
      "</section>" +
      '<div class="progress-columns">' +
      '<section class="panel"><div class="panel-head"><h2>Course readiness</h2><p>Share of each course\'s questions you answered correctly on your latest try. Click a course to keep going.</p></div><div class="readiness-list">' + readinessRows + "</div></section>" +
      '<section class="panel upcoming-panel"><div class="panel-head"><h2>Upcoming exams</h2><p>Your next exam dates, soonest first.</p></div><div class="upcoming-list">' + upcomingHtml + '</div><a class="btn btn-soft btn-block" href="#/exams">Manage exam dates</a></section>' +
      "</div>" +
      '<section class="panel mini-panel"><div class="panel-head"><h2>Recent rounds</h2><p>Every completed practice round and practice test, newest first.</p></div><div class="recent-list">' + recentHtml + "</div></section>" +
      "</div></div>";
  };
})();
