/* Ascend AP — quiz engine: practice rounds, timed tests, scoring, and review data. */
(function () {
  "use strict";

  var AP = window.AP;
  var esc = AP.esc;
  var I = AP.ICONS;

  AP.activeQuiz = null;

  AP.createQuiz = function (courseId, mode, unit) {
    var bank = AP.getBank(courseId);
    var questions;
    if (mode === "test") {
      questions = AP.pickTestQuestions(bank, AP.TEST_LENGTH);
    } else {
      questions = AP.pickPracticeQuestions(bank, 6, unit || null);
    }
    var now = Date.now();
    return {
      courseId: courseId,
      mode: mode === "test" ? "test" : "practice",
      unit: mode === "test" ? null : (unit || null),
      questions: questions,
      index: 0,
      picks: questions.map(function () { return null; }),
      checked: questions.map(function () { return false; }),
      startedAt: now,
      endAt: mode === "test" ? now + AP.TEST_SECONDS * 1000 : null,
      timerId: null,
      submitted: false
    };
  };

  AP.cleanupQuiz = function () {
    if (AP.activeQuiz && AP.activeQuiz.timerId) {
      clearInterval(AP.activeQuiz.timerId);
      AP.activeQuiz.timerId = null;
    }
    AP.activeQuiz = null;
  };

  function secondsLeft(quiz) {
    return Math.max(0, Math.ceil((quiz.endAt - Date.now()) / 1000));
  }

  function startTimer(quiz) {
    if (quiz.timerId) clearInterval(quiz.timerId);
    quiz.timerId = setInterval(function () {
      if (AP.activeQuiz !== quiz || quiz.submitted) {
        clearInterval(quiz.timerId);
        quiz.timerId = null;
        return;
      }
      var rem = secondsLeft(quiz);
      var el = document.getElementById("quiz-timer");
      if (el) {
        el.textContent = AP.formatTime(rem);
        if (el.parentElement) el.parentElement.classList.toggle("is-low", rem <= 60);
      }
      if (rem <= 0) {
        clearInterval(quiz.timerId);
        quiz.timerId = null;
        AP.submitTest(true);
      }
    }, 250);
  }

  AP.ensureQuiz = function (route) {
    var course = AP.getCourse(route.courseId);
    if (!course || !AP.getBank(course.id).length) {
      AP.cleanupQuiz();
      return;
    }
    var unit = route.unit ? Number(route.unit) : null;
    if (!(unit >= 1 && unit <= 4)) unit = null;
    var wantedUnit = route.mode === "test" ? null : unit;
    var q = AP.activeQuiz;
    var same = q && !q.submitted && q.courseId === course.id && q.mode === route.mode && (q.unit || null) === (wantedUnit || null);
    if (!same) {
      if (q) AP.cleanupQuiz();
      AP.activeQuiz = AP.createQuiz(course.id, route.mode, wantedUnit);
    }
    if (!AP.activeQuiz || !AP.activeQuiz.questions.length) {
      AP.cleanupQuiz();
      return;
    }
    if (AP.activeQuiz.mode === "test" && !AP.activeQuiz.timerId) startTimer(AP.activeQuiz);
  };

  AP.quizMissingPage = function (course) {
    return '<div class="quiz-page"><div class="quiz-missing container narrow">' +
      '<a class="back-link" href="#/course/' + course.id + '">← Back to ' + esc(course.short) + "</a>" +
      "<h1>This round is not ready.</h1>" +
      '<p class="lead">No questions are available for that choice yet. Try a mixed practice round or the full practice test.</p>' +
      '<div class="hero-cta"><a class="btn btn-primary" href="#/course/' + course.id + '">Back to course</a><a class="btn btn-ghost" href="#/practice">Practice room</a></div>' +
      "</div></div>";
  };

  AP.quizPageHtml = function (course, quiz) {
    var total = quiz.questions.length;
    var q = quiz.questions[quiz.index];
    var isTest = quiz.mode === "test";
    var selected = quiz.picks[quiz.index];
    var checked = !isTest && quiz.checked[quiz.index];
    var correctSoFar = quiz.questions.reduce(function (n, item, i) {
      return n + (quiz.checked[i] && quiz.picks[i] === item.answer ? 1 : 0);
    }, 0);
    var answeredCount = quiz.picks.filter(function (p) { return p !== null; }).length;
    var posPct = Math.round(((quiz.index + 1) / total) * 100);
    var rem = isTest ? secondsLeft(quiz) : 0;

    var optionsHtml = q.choices.map(function (choice, i) {
      var cls = "option";
      var mark = "";
      if (isTest) {
        if (selected === i) cls += " is-selected";
      } else if (checked) {
        cls += " is-locked";
        if (i === q.answer) {
          cls += " is-correct";
          mark = I.checkTiny;
        } else if (i === selected) {
          cls += " is-wrong";
          mark = I.xTiny;
        }
      }
      return '<button type="button" class="' + cls + '" data-action="select-option" data-index="' + i + '" aria-pressed="' + (selected === i) + '"' + (checked ? " disabled" : "") + ">" +
        '<span class="option-letter" aria-hidden="true">' + "ABCD".charAt(i) + '</span><span class="option-text">' + esc(choice) + '</span><span class="option-mark" aria-hidden="true">' + mark + "</span></button>";
    }).join("");

    var feedbackHtml = "";
    if (checked) {
      var isRight = selected === q.answer;
      feedbackHtml = '<div class="feedback ' + (isRight ? "is-correct" : "is-wrong") + '" tabindex="-1" data-feedback>' +
        '<div class="feedback-head"><span class="feedback-icon" aria-hidden="true">' + (isRight ? "✓" : "✕") + "</span><h3>" + (isRight ? "Correct!" : "Not quite.") + '</h3><span class="feedback-points">' + (isRight ? "+1 correct" : "Correct answer: " + "ABCD".charAt(q.answer)) + "</span></div>" +
        "<p>" + esc(q.explanation) + "</p>" +
        (isRight ? "" : '<p class="feedback-answer"><strong>Correct answer (' + "ABCD".charAt(q.answer) + "):</strong> " + esc(q.choices[q.answer]) + "</p>") +
        "</div>";
    }

    var footerHtml;
    if (isTest) {
      footerHtml = '<button type="button" class="btn btn-soft" data-action="prev-question"' + (quiz.index === 0 ? " disabled" : "") + '>← Previous</button>' +
        '<div class="quiz-footer-right">' + (quiz.index < total - 1
          ? '<button type="button" class="btn btn-primary" data-action="next-question">Next question ' + I.arrow + "</button>"
          : '<button type="button" class="btn btn-primary" data-action="request-submit-test">Review &amp; submit ' + I.arrow + "</button>") + "</div>";
    } else if (checked) {
      var isLast = quiz.index === total - 1;
      footerHtml = '<span class="quiz-hint">' + (isLast ? "That was the last question." : "Read the explanation, then keep going.") + '</span>' +
        '<div class="quiz-footer-right"><button type="button" class="btn btn-primary" data-action="' + (isLast ? "finish-practice" : "next-question") + '">' + (isLast ? "See my results" : "Next question") + " " + I.arrow + "</button></div>";
    } else {
      footerHtml = '<span class="quiz-hint">Pick an answer, then check it.</span>' +
        '<div class="quiz-footer-right"><button type="button" class="btn btn-primary" data-action="check-answer"' + (selected === null ? " disabled" : "") + ">Check answer</button></div>";
    }

    var statusText;
    if (isTest) statusText = '<span id="quiz-answer-status">' + answeredCount + " of " + total + " answered</span>";
    else if (checked) statusText = '<span id="quiz-status">' + correctSoFar + " correct so far</span>";
    else statusText = '<span id="quiz-status">' + (selected !== null ? "Answer selected" : "Untimed") + "</span>";

    var topTags = '<span class="chip chip-soft">' + esc(course.code) + '</span><span class="chip chip-plain">' + (isTest ? "Timed practice test" : "Practice round" + (quiz.unit ? " · Unit " + quiz.unit : "")) + "</span>" +
      (isTest ? '<span class="timer-chip' + (rem <= 60 ? " is-low" : "") + '" aria-label="Time remaining">' + I.clock + '<span id="quiz-timer">' + AP.formatTime(rem) + "</span></span>" : "");

    var asideHtml = "";
    if (isTest) {
      var dots = quiz.questions.map(function (_, i) {
        return '<button type="button" class="q-dot' + (i === quiz.index ? " is-current" : "") + (quiz.picks[i] !== null ? " is-answered" : "") + '" data-action="go-question" data-index="' + i + '" aria-label="Go to question ' + (i + 1) + (quiz.picks[i] !== null ? ", answered" : ", not answered") + '"' + (i === quiz.index ? ' aria-current="true"' : "") + ">" + (i + 1) + "</button>";
      }).join("");
      asideHtml = '<aside class="quiz-aside"><div class="panel nav-panel"><h2>Questions</h2><p id="quiz-answered-count">' + answeredCount + " of " + total + ' answered</p><div class="q-nav">' + dots + '</div><button type="button" class="btn btn-dark btn-block" data-action="request-submit-test">Submit test</button><p class="fine-print">Unanswered questions count as incorrect. You can move between questions before you submit.</p></div></aside>';
    }

    return '<div class="quiz-page ' + (isTest ? "is-test" : "is-practice") + '">' +
      '<div class="quiz-top"><div class="container quiz-top-inner">' +
      '<a class="back-link" href="#/course/' + course.id + '">← Exit to ' + esc(course.short) + "</a>" +
      '<div class="quiz-top-tags">' + topTags + "</div></div></div>" +
      '<div class="container quiz-layout' + (isTest ? " has-aside" : "") + '">' +
      '<section class="quiz-card" aria-labelledby="quiz-question">' +
      '<div class="quiz-progress-row"><span>Question ' + (quiz.index + 1) + " of " + total + "</span>" + statusText + "</div>" +
      '<div class="progress-track" aria-hidden="true"><span style="width:' + posPct + '%"></span></div>' +
      '<div class="quiz-meta"><span class="chip chip-plain">Unit ' + q.unit + '</span><span class="chip chip-diff diff-' + esc(String(q.difficulty).toLowerCase()) + '">' + esc(q.difficulty) + "</span></div>" +
      '<h1 class="quiz-question" id="quiz-question" tabindex="-1">' + esc(q.question) + "</h1>" +
      '<div class="options" role="group" aria-label="Answer choices">' + optionsHtml + "</div>" +
      feedbackHtml +
      '<div class="quiz-footer">' + footerHtml + "</div>" +
      "</section>" + asideHtml +
      "</div></div>";
  };

  /* -------------------------------------------------------------- interactions */

  AP.selectOption = function (index) {
    var quiz = AP.activeQuiz;
    if (!quiz || quiz.submitted) return;
    var i = quiz.index;
    var n = Number(index);
    if (!Number.isInteger(n) || n < 0 || n >= quiz.questions[i].choices.length) return;
    if (quiz.mode === "practice" && quiz.checked[i]) return;

    quiz.picks[i] = n;
    var card = document.querySelector(".quiz-card");
    if (!card) return;

    card.querySelectorAll(".option").forEach(function (btn, bi) {
      var on = bi === n;
      btn.classList.toggle("is-selected", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    if (quiz.mode === "practice") {
      var checkBtn = card.querySelector('[data-action="check-answer"]');
      if (checkBtn) checkBtn.disabled = false;
      var status = document.getElementById("quiz-status");
      if (status) status.textContent = "Answer selected";
    } else {
      var navDots = document.querySelectorAll(".q-nav .q-dot");
      if (navDots[i]) navDots[i].classList.add("is-answered");
      var count = quiz.picks.filter(function (p) { return p !== null; }).length;
      var answered = document.getElementById("quiz-answer-status");
      if (answered) answered.textContent = count + " of " + quiz.questions.length + " answered";
      var asideCount = document.getElementById("quiz-answered-count");
      if (asideCount) asideCount.textContent = count + " of " + quiz.questions.length + " answered";
    }
  };

  function recordAnswer(q, chosen) {
    var prev = AP.state.answers[q.id] || { attempts: 0 };
    AP.state.answers[q.id] = {
      correct: chosen === q.answer,
      attempts: (prev.attempts || 0) + 1,
      lastAt: new Date().toISOString()
    };
  }

  AP.checkPracticeAnswer = function () {
    var quiz = AP.activeQuiz;
    if (!quiz || quiz.mode !== "practice") return;
    var i = quiz.index;
    if (quiz.picks[i] === null) {
      AP.showToast("Choose an answer first.");
      return;
    }
    if (quiz.checked[i]) return;
    quiz.checked[i] = true;
    recordAnswer(quiz.questions[i], quiz.picks[i]);
    AP.persist();
    AP.renderRoute();
    var fb = document.querySelector("[data-feedback]");
    if (fb) {
      fb.focus({ preventScroll: true });
      if (fb.scrollIntoView) fb.scrollIntoView({ block: "nearest", behavior: AP.prefersReducedMotion() ? "auto" : "smooth" });
    }
  };

  function focusQuestion() {
    window.scrollTo(0, 0);
    var heading = document.getElementById("quiz-question");
    if (heading) heading.focus({ preventScroll: true });
  }

  function goToQuizIndex(index) {
    var quiz = AP.activeQuiz;
    if (!quiz) return;
    var next = Math.max(0, Math.min(quiz.questions.length - 1, Number(index)));
    if (!Number.isInteger(next) || next === quiz.index) return;
    quiz.index = next;
    AP.renderRoute();
    focusQuestion();
  }

  AP.nextQuestion = function () {
    if (AP.activeQuiz) goToQuizIndex(AP.activeQuiz.index + 1);
  };

  AP.prevQuestion = function () {
    if (AP.activeQuiz) goToQuizIndex(AP.activeQuiz.index - 1);
  };

  AP.goQuestion = function (index) {
    goToQuizIndex(index);
  };

  function trimSessions() {
    if (AP.state.sessions.length > 100) AP.state.sessions = AP.state.sessions.slice(-100);
  }

  AP.finishPractice = function () {
    var quiz = AP.activeQuiz;
    if (!quiz || quiz.mode !== "practice") return;
    if (quiz.checked.some(function (c) { return !c; })) {
      AP.showToast("Check your answer on each question first.");
      return;
    }
    var review = quiz.questions.map(function (q, i) {
      return { qid: q.id, chosen: quiz.picks[i], correct: quiz.picks[i] === q.answer };
    });
    var session = {
      id: AP.uid("s"),
      at: new Date().toISOString(),
      courseId: quiz.courseId,
      mode: "practice",
      unit: quiz.unit,
      correct: review.filter(function (r) { return r.correct; }).length,
      total: quiz.questions.length,
      durationSec: Math.max(1, Math.round((Date.now() - quiz.startedAt) / 1000)),
      review: review
    };
    quiz.submitted = true;
    AP.cleanupQuiz();
    AP.state.sessions.push(session);
    trimSessions();
    AP.persist(true);
    window.location.hash = "#/results/" + session.id;
  };

  AP.requestSubmitTest = function () {
    var quiz = AP.activeQuiz;
    if (!quiz || quiz.mode !== "test" || quiz.submitted) return;
    var unanswered = quiz.picks.filter(function (p) { return p === null; }).length;
    var lead = unanswered
      ? "You still have <strong>" + unanswered + " unanswered question" + (unanswered === 1 ? "" : "s") + "</strong>. Unanswered questions count as incorrect."
      : "You answered every question. Ready to see your score?";
    var body = '<p class="modal-lead">' + lead + '</p><p class="modal-lead">You cannot change answers after you submit.</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-soft" data-action="close-modal" data-autofocus>Keep working</button><button type="button" class="btn btn-primary" data-action="confirm-submit-test">Submit test</button></div>';
    AP.openModal("Submit your practice test?", body, "sm");
  };

  AP.submitTest = function (auto) {
    var quiz = AP.activeQuiz;
    if (!quiz || quiz.mode !== "test" || quiz.submitted) return;
    var now = Date.now();
    var nowIso = new Date(now).toISOString();
    var rem = Math.max(0, Math.ceil((quiz.endAt - now) / 1000));
    var elapsed = Math.min(AP.TEST_SECONDS, Math.max(1, AP.TEST_SECONDS - rem));

    var review = quiz.questions.map(function (q, i) {
      var chosen = quiz.picks[i];
      return { qid: q.id, chosen: chosen === null || chosen === undefined ? null : chosen, correct: chosen === q.answer };
    });

    quiz.questions.forEach(function (q, i) {
      var chosen = quiz.picks[i];
      if (chosen === null || chosen === undefined) return;
      recordAnswer(q, chosen);
    });

    var session = {
      id: AP.uid("s"),
      at: nowIso,
      courseId: quiz.courseId,
      mode: "test",
      unit: null,
      correct: review.filter(function (r) { return r.correct; }).length,
      total: quiz.questions.length,
      durationSec: elapsed,
      review: review,
      timedOut: !!auto
    };

    quiz.submitted = true;
    AP.cleanupQuiz();
    AP.closeModal();
    AP.state.sessions.push(session);
    trimSessions();
    AP.persist(true);
    if (auto) AP.showToast("Time is up. Your test was submitted.");
    window.location.hash = "#/results/" + session.id;
  };
})();
