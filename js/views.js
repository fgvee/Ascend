/* Ascend AP — page templates: home, course library, course detail, exams, practice room. */
(function () {
  "use strict";

  var AP = window.AP;
  var esc = AP.esc;
  var I = AP.ICONS;

  AP.courseStyle = function (course) {
    return 'style="--course:' + course.color + ";--course-tint:" + course.tint + '"';
  };

  AP.courseCardHtml = function (course) {
    var bank = AP.getBank(course.id);
    var stats = AP.courseStats(course.id);
    var exam = AP.state.examDates[course.id];
    var hasExam = exam && AP.isValidDate(exam);
    var hidden = AP.courseFilter !== "all" && course.group !== AP.courseFilter;
    var status = stats.attempted ? stats.attempted + " of " + stats.total + " practiced" : "Not started yet";
    var examCls = hasExam && AP.daysUntil(exam) < 0 ? " is-passed" : "";
    var examText = hasExam ? "Exam " + esc(AP.formatDate(exam, true)) : "Set exam date";
    return '<a class="course-card" href="#/course/' + course.id + '" data-group="' + course.group + '" ' + AP.courseStyle(course) + (hidden ? " hidden" : "") + ">" +
      '<div class="course-card-top"><span class="course-code">' + esc(course.code) + '</span><span class="chip chip-plain">' + esc(AP.groupLabel(course.group)) + "</span></div>" +
      "<h3>" + esc(course.name) + "</h3>" +
      '<p class="course-desc">' + esc(course.desc) + "</p>" +
      '<div class="course-progress-head"><span>' + esc(status) + "</span><span>" + stats.pct + "%</span></div>" +
      '<div class="progress-track"><span style="width:' + stats.pct + '%"></span></div>' +
      '<div class="course-card-foot"><span class="course-exam' + examCls + '">' + I.calendar + examText + '</span><span class="card-arrow" aria-hidden="true">→</span></div>' +
      "</a>";
  };

  AP.courseTabsHtml = function () {
    var counts = { all: AP.COURSES.length, science: 0, math: 0 };
    AP.COURSES.forEach(function (c) { counts[c.group]++; });
    var tabs = [["all", "All courses"], ["science", "AP Sciences"], ["math", "AP Math"]];
    return tabs.map(function (tab) {
      var active = AP.courseFilter === tab[0];
      return '<button type="button" class="filter-tab' + (active ? " is-active" : "") + '" role="tab" aria-selected="' + active + '" data-action="filter-courses" data-group="' + tab[0] + '">' +
        esc(tab[1]) + "<span>" + counts[tab[0]] + "</span></button>";
    }).join("");
  };

  AP.courseGridHtml = function () {
    return AP.COURSES.map(AP.courseCardHtml).join("");
  };

  AP.ctaBandHtml = function () {
    return '<section class="section cta-section"><div class="container"><div class="cta-band">' +
      '<div class="cta-copy"><h2>Your exam date is closer than it feels.</h2><p>Set it once. Then let every practice round move you closer to the score you want.</p></div>' +
      '<div class="cta-actions"><a class="btn btn-primary btn-lg" href="#/exams">Set my exam dates ' + I.arrow + '</a><a class="btn btn-outline-light btn-lg" href="#/progress">Open my progress</a></div>' +
      "</div></div></section>";
  };

  AP.snapshotCardHtml = function () {
    var sample = !AP.hasStateData(AP.state);
    var stats = AP.overallStats();
    var values;
    var accuracy;
    var questionCount;
    var accuracyNote;
    var questionNote;
    var examMain;
    var examSub;
    var pill;

    if (sample) {
      values = [44, 52, 49, 63, 70, 79];
      accuracy = "79%";
      questionCount = "24";
      accuracyNote = "across sample rounds";
      questionNote = "sample data";
      examMain = "AP Biology · May 3";
      examSub = "sample exam date";
      pill = '<span class="days-pill">Sample</span>';
    } else {
      var points = AP.chartPoints("all").slice(-6).map(function (p) { return p.value; });
      values = points.length ? points : [0];
      accuracy = stats.accuracy === null ? "—" : stats.accuracy + "%";
      questionCount = String(stats.uniqueAnswered);
      accuracyNote = stats.rounds ? "across " + stats.rounds + " completed round" + (stats.rounds === 1 ? "" : "s") : "finish a round to see this";
      questionNote = "unique questions";
      var next = AP.getNextExam();
      if (next) {
        examMain = next.course.short + " · " + AP.formatDate(next.date, false);
        examSub = next.days === 0 ? "Exam day is today" : (next.days === 1 ? "Tomorrow — one day to go" : "in " + next.days + " days");
        pill = '<span class="days-pill">' + (next.days === 0 ? "Today" : (next.days === 1 ? "1 day" : next.days + " days")) + "</span>";
      } else {
        examMain = "No upcoming exam date";
        examSub = "Add your dates to see a countdown";
        pill = '<a class="snapshot-set-link" href="#/exams">Set dates</a>';
      }
    }

    return '<aside class="snapshot-card" aria-label="' + (sample ? "Sample study snapshot" : "Your study snapshot") + '">' +
      '<div class="snapshot-head"><span class="snapshot-eyebrow">' + (sample ? "Sample study snapshot" : "Your study snapshot") + '</span><span class="chip ' + (sample ? "chip-sample" : "chip-live") + '">' + (sample ? "Sample" : "Live") + "</span></div>" +
      '<div class="snapshot-stats"><div><span class="snapshot-label">Accuracy</span><strong>' + accuracy + '</strong><small>' + esc(accuracyNote) + '</small></div><div><span class="snapshot-label">Questions practiced</span><strong>' + questionCount + '</strong><small>' + esc(questionNote) + "</small></div></div>" +
      '<div class="snapshot-chart">' + window.APCharts.sparkline(values, { ariaLabel: sample ? "Sample accuracy trend" : "Your recent accuracy trend" }) + "</div>" +
      '<div class="snapshot-next"><span class="snapshot-next-icon">' + I.calendar + '</span><div class="snapshot-next-text"><span>' + (sample ? "Example exam date" : "Next exam") + "</span><strong>" + esc(examMain) + "</strong><span>" + esc(examSub) + "</span></div>" + pill + "</div>" +
      "</aside>";
  };

  AP.homePage = function () {
    var proofQuestions = AP.totalQuestions();
    return '<div class="page home-page">' +
      '<section class="hero"><div class="container hero-grid">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span>An organized way to lock in</p>' +
      '<p class="hero-lead">Practice questions, timed practice tests, and a progress chart that shows what to review next — for every AP science and AP math course.</p>' +
      '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="#/practice">Start practicing ' + I.arrow + '</a><a class="btn btn-ghost btn-lg" href="#/exams">Set exam dates</a></div>' +
      '<p class="hero-note">' + I.shield + "<span>No account needed to try. Log in when you want your progress on every device.</span></p>" +
      '<div class="hero-proof"><div><strong>' + AP.COURSES.length + '</strong><span>AP courses</span></div><div><strong>' + proofQuestions + '</strong><span>practice questions</span></div><div><strong>Free</strong><span>for every student</span></div></div>' +
      "</div>" +
      '<div class="hero-visual">' + AP.snapshotCardHtml() + "</div>" +
      "</div></section>" +

      '<section class="section" id="course-library"><div class="container">' +
      '<div class="section-head"><p class="eyebrow"><span class="eyebrow-line"></span>Course library</p><h2>Pick your course. Start where you are.</h2><p>Every AP science and AP math course, with four focused study units and questions that explain the why.</p></div>' +
      '<div class="course-tabs" role="tablist" aria-label="Filter courses by subject">' + AP.courseTabsHtml() + "</div>" +
      '<div class="course-grid">' + AP.courseGridHtml() + "</div>" +
      "</div></section>" +

      '<section class="section how-section"><div class="container">' +
      '<div class="section-head"><p class="eyebrow"><span class="eyebrow-line"></span>How it works</p><h2>Three small habits. A real score.</h2><p>No giant textbook. No guesswork. Just short rounds, honest practice tests, and a chart that tells you what to do next.</p></div>' +
      '<div class="steps-grid">' +
      '<article class="step-card"><span class="step-num">STEP 01</span><div class="step-icon">' + I.target + '</div><h3>Practice a little, often</h3><p>Six mixed questions or three from one unit. Pick an answer, check it, and read a clear explanation right away.</p></article>' +
      '<article class="step-card"><span class="step-num">STEP 02</span><div class="step-icon">' + I.clock + '</div><h3>Take a timed practice test</h3><p>Ten questions. Twelve minutes. No hints while you work. Then review every answer, including the ones you missed.</p></article>' +
      '<article class="step-card"><span class="step-num">STEP 03</span><div class="step-icon">' + I.chart + '</div><h3>Watch your progress move</h3><p>Your chart tracks accuracy round by round. Exam countdowns and course mastery show you where to spend the next hour.</p></article>' +
      "</div></div></section>" +

      AP.ctaBandHtml() +
      "</div>";
  };

  AP.coursesPage = function () {
    var science = AP.COURSES.filter(function (c) { return c.group === "science"; }).length;
    var math = AP.COURSES.filter(function (c) { return c.group === "math"; }).length;
    return '<div class="page">' +
      '<section class="page-head"><div class="container">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span>Course library</p>' +
      "<h1>All " + AP.COURSES.length + " courses. One study spot.</h1>" +
      '<p class="lead">' + science + " AP sciences and " + math + " AP math courses, each with four study units, " + AP.getBank(AP.COURSES[0].id).length + ' practice questions, and a timed practice test.</p>' +
      '<div class="page-head-meta"><span class="chip chip-plain">' + science + ' AP sciences</span><span class="chip chip-plain">' + math + ' AP math</span><span class="chip chip-plain">' + AP.totalQuestions() + " practice questions</span></div>" +
      "</div></section>" +
      '<section class="section section-tight"><div class="container">' +
      '<div class="course-tabs" role="tablist" aria-label="Filter courses by subject">' + AP.courseTabsHtml() + "</div>" +
      '<div class="course-grid">' + AP.courseGridHtml() + "</div>" +
      "</div></section>" +
      AP.ctaBandHtml() +
      "</div>";
  };

  AP.examCardHtml = function (course) {
    var exam = AP.state.examDates[course.id];
    var valid = exam && AP.isValidDate(exam);
    var info = valid ? AP.countdownInfo(exam) : null;
    return '<aside class="exam-card" aria-label="Your exam date">' +
      '<div class="exam-card-label">' + I.calendar + ' Your exam date</div>' +
      '<h2>' + (valid ? esc(course.short) + " · " + esc(AP.formatDate(exam, true)) : "When is your " + esc(course.short) + " exam?") + '</h2>' +
      '<div class="exam-input-row"><label class="sr-only" for="exam-date-' + course.id + '">Exam date for ' + esc(course.name) + '</label>' +
      '<input id="exam-date-' + course.id + '" type="date" value="' + (valid ? esc(exam) : "") + '" data-exam-date="' + course.id + '">' +
      (valid ? '<button type="button" class="text-btn" data-action="clear-exam" data-course="' + course.id + '">Clear</button>' : "") + '</div>' +
      '<p class="exam-countdown ' + (info ? info.cls : "") + '">' + (valid ? esc(info.text) : "Enter the date your teacher or school gave you. It saves automatically.") + '</p>' +
      '</aside>';
  };

  AP.coursePage = function (courseId) {
    var course = AP.getCourse(courseId);
    if (!course) return AP.notFoundPage();
    var stats = AP.courseStats(course.id);
    var bank = AP.getBank(course.id);

    var unitRows = course.units.map(function (unit) {
      var qs = bank.filter(function (q) { return q.unit === unit.id; });
      var answered = 0;
      var correct = 0;
      var dots = qs.map(function (q) {
        var a = AP.state.answers[q.id];
        if (a) { answered++; if (a.correct) correct++; }
        return '<span class="unit-dot ' + (a ? (a.correct ? "is-correct" : "is-wrong") : "") + '" aria-hidden="true"></span>';
      }).join("");
      var metaText = qs.length + " question" + (qs.length === 1 ? "" : "s") + (answered ? " · " + correct + " correct" : "");
      var action = qs.length
        ? '<a class="btn btn-soft btn-small" href="#/quiz/' + course.id + '/practice?unit=' + unit.id + '">Practice unit</a>'
        : '<span class="chip chip-plain">Questions coming soon</span>';
      return '<div class="unit-row">' +
        '<span class="unit-number" aria-hidden="true">' + String(unit.id).padStart(2, "0") + '</span>' +
        '<div class="unit-main"><h3>Unit ' + unit.id + " · " + esc(unit.title) + '</h3><p>' + esc(unit.blurb) + '</p>' +
        '<div class="unit-meta"><span class="unit-dots" aria-hidden="true">' + dots + '</span><span>' + esc(metaText) + '</span></div></div>' +
        action + '</div>';
    }).join("");

    return '<div class="page course-page" ' + AP.courseStyle(course) + '>' +
      '<section class="course-hero"><div class="container">' +
      '<a class="back-link" href="#/courses">← All courses</a>' +
      '<div class="course-hero-grid">' +
      '<div><div class="course-hero-top"><span class="course-code course-code-lg">' + esc(course.code) + '</span><span class="chip chip-plain">' + esc(AP.groupLabel(course.group)) + ' course</span></div>' +
      '<h1>' + esc(course.name) + '</h1><p class="lead">' + esc(course.overview) + '</p>' +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/quiz/' + course.id + '/practice">Practice questions ' + I.arrow + '</a><a class="btn btn-ghost" href="#/quiz/' + course.id + '/test">Take a practice test</a></div>' +
      '</div>' + AP.examCardHtml(course) + '</div></div></section>' +

      '<section class="section section-tight"><div class="container course-detail-grid">' +
      '<div class="panel units-panel"><div class="panel-head"><h2>Study units</h2><p>Four focused units. Practice one at a time or mix them in a practice test.</p></div>' + unitRows + '</div>' +
      '<aside class="course-aside">' +
      '<div class="panel stat-panel"><h3>Your progress</h3>' +
      '<div class="stat-mini-progress"><div class="progress-track"><span style="width:' + stats.pct + '%"></span></div></div>' +
      '<div class="stat-line"><span>Questions practiced</span><strong>' + stats.attempted + "/" + stats.total + '</strong></div>' +
      '<div class="stat-line"><span>Last-try accuracy</span><strong>' + (stats.attempted ? stats.accuracy + "%" : "—") + '</strong></div>' +
      '<div class="stat-line"><span>Correct right now</span><strong>' + stats.correct + "/" + stats.total + '</strong></div></div>' +
      '<div class="panel exam-note-panel"><h3>Exam at a glance</h3><p>' + esc(course.examNote) + '</p>' +
      '<p class="fine-print">Practice test: ' + AP.TEST_LENGTH + " questions · " + (AP.TEST_SECONDS / 60) + ' minutes · mixed units. You get a rough estimate at the end, not a real AP score.</p>' +
      '<a class="btn btn-dark btn-block" href="#/quiz/' + course.id + '/test">Start a practice test</a></div>' +
      '</aside></div></section></div>';
  };

  function groupTitleHtml(group, label) {
    var count = AP.COURSES.filter(function (c) { return c.group === group; }).length;
    return '<h2 class="exam-group-title">' + esc(label) + " · " + count + " courses</h2>";
  }

  function examRowHtml(course) {
    var exam = AP.state.examDates[course.id];
    var valid = exam && AP.isValidDate(exam);
    var info = valid ? AP.countdownInfo(exam) : null;
    var stats = AP.courseStats(course.id);
    var sub = AP.groupLabel(course.group) + " · " + (stats.attempted ? stats.attempted + " of " + stats.total + " practiced" : "Not started yet");
    return '<div class="exam-row" ' + AP.courseStyle(course) + '>' +
      '<div class="exam-row-course"><span class="course-code course-code-sm">' + esc(course.code) + '</span><div><a href="#/course/' + course.id + '">' + esc(course.name) + '</a><span class="exam-row-sub">' + esc(sub) + '</span></div></div>' +
      '<div class="exam-row-date"><label class="sr-only" for="exam-date-' + course.id + '">Exam date for ' + esc(course.name) + '</label><input id="exam-date-' + course.id + '" type="date" value="' + (valid ? esc(exam) : "") + '" data-exam-date="' + course.id + '"></div>' +
      '<div class="exam-row-status">' + (valid
        ? '<span class="days-badge ' + info.badgeCls + '">' + esc(info.badge) + '</span><button type="button" class="text-btn" data-action="clear-exam" data-course="' + course.id + '">Clear</button>'
        : '<span class="muted small">No date set</span>') + '</div></div>';
  }

  AP.examsPage = function () {
    var rows = ["science", "math"].map(function (group) {
      return groupTitleHtml(group, group === "science" ? "AP Sciences" : "AP Math") +
        AP.COURSES.filter(function (c) { return c.group === group; }).map(examRowHtml).join("");
    }).join("");
    var saveNote = AP.currentUser
      ? "Dates save automatically to your account."
      : "Dates save automatically on this device. Log in to keep them on every device.";
    return '<div class="page">' +
      '<section class="page-head"><div class="container">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span>Exam date planner</p>' +
      '<h1>Put every exam date on the calendar.</h1>' +
      '<p class="lead">Enter the date for each AP exam you are taking. Countdowns then appear on your course pages and study snapshot, so the finish line stays in view.</p>' +
      '</div></section>' +
      '<section class="section section-tight"><div class="container">' +
      '<div class="exam-planner">' + rows + '</div>' +
      '<p class="fine-print">' + saveNote + ' Use the date your school or AP coordinator gives you; exam dates and start times can differ by school.</p>' +
      '</div></section></div>';
  };

  function practiceRowHtml(course) {
    var stats = AP.courseStats(course.id);
    var exam = AP.state.examDates[course.id];
    var hasExam = exam && AP.isValidDate(exam);
    var progress = stats.attempted
      ? stats.attempted + " of " + stats.total + " practiced · " + stats.accuracy + "% accuracy"
      : "Not started yet";
    var examText = hasExam ? "Exam " + AP.formatDate(exam, false) : "No exam date set";
    return '<div class="practice-row" ' + AP.courseStyle(course) + '>' +
      '<div class="practice-row-main"><span class="course-code">' + esc(course.code) + '</span><div>' +
      '<h3><a href="#/course/' + course.id + '">' + esc(course.name) + '</a></h3>' +
      '<p>' + esc(progress + " · " + examText) + '</p></div></div>' +
      '<div class="practice-row-actions"><a class="btn btn-soft btn-small" href="#/quiz/' + course.id + '/practice">Practice</a><a class="btn btn-dark btn-small" href="#/quiz/' + course.id + '/test">Timed test</a></div></div>';
  }

  AP.practicePage = function () {
    var rows = ["science", "math"].map(function (group) {
      return groupTitleHtml(group, group === "science" ? "AP Sciences" : "AP Math") +
        AP.COURSES.filter(function (c) { return c.group === group; }).map(practiceRowHtml).join("");
    }).join("");
    return '<div class="page">' +
      '<section class="page-head"><div class="container">' +
      '<p class="eyebrow"><span class="eyebrow-line"></span>Practice room</p>' +
      '<h1>Practice makes perfect</h1>' +
      '<p class="lead">Start a quick practice round with instant feedback, or sit a timed practice test and review every question afterward. Your score and accuracy feed your progress chart.</p>' +
      '</div></section>' +
      '<section class="section section-tight"><div class="container">' +
      '<div class="practice-note">' +
      '<div class="practice-note-item"><span class="practice-note-icon">' + I.target + '</span><div><strong>Practice round</strong><span>6 mixed questions or 3 from one unit. Instant feedback and explanations.</span></div></div>' +
      '<div class="practice-note-item"><span class="practice-note-icon">' + I.clock + '</span><div><strong>Timed practice test</strong><span>' + AP.TEST_LENGTH + " questions · " + (AP.TEST_SECONDS / 60) + " minutes. No hints while you work.</span></div></div>" +
      '<div class="practice-note-item"><span class="practice-note-icon">' + I.chart + '</span><div><strong>Review and progress</strong><span>See every answer, then add a point to your progression chart.</span></div></div>' +
      '</div>' +
      '<div class="practice-panel">' + rows + '</div>' +
      '</div></section></div>';
  };
})();
