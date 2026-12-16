/* Ascend AP — accounts, cloud sync, and login dialogs. */
(function () {
  "use strict";

  var AP = window.AP;
  var esc = AP.esc;

  var sb = null;
  var saveTimer = null;
  var authBusy = false;
  var adopting = null;
  var pendingRecovery = false;
  var lastSignOutAt = 0;
  var localWarned = false;

  function setupSupabase() {
    var cfg = window.APP_CONFIG || {};
    var url = String(cfg.supabaseUrl || "").trim();
    var key = String(cfg.supabaseAnonKey || "").trim();
    if (!url || !key || !window.supabase || typeof window.supabase.createClient !== "function") return false;
    try {
      sb = window.supabase.createClient(url, key, {
        auth: {
          flowType: "pkce",
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
      return true;
    } catch (err) {
      console.warn("Supabase setup failed", err);
      sb = null;
      return false;
    }
  }

  AP.isCloudConnected = function () { return !!sb; };

  AP.syncLabel = function () {
    if (!AP.currentUser) return "Saved on this device";
    if (AP.syncStatus === "saving") return "Saving…";
    if (AP.syncStatus === "error") return "Sync needs attention";
    return "Synced to your account";
  };

  function persistGuest() {
    var ok = AP.saveGuestState(AP.state);
    if (!ok && !localWarned) {
      localWarned = true;
      AP.showToast("This browser is not saving progress. Log in to save to an account.", true);
    }
    return ok;
  }

  AP.persist = function (immediate) {
    if (AP.currentUser && sb) {
      if (AP.syncStatus === "error") {
        persistGuest();
        return;
      }
      AP.syncStatus = "saving";
      if (AP.updateSyncIndicators) AP.updateSyncIndicators();
      clearTimeout(saveTimer);
      saveTimer = null;
      if (immediate) {
        AP.pushCloudNow();
      } else {
        saveTimer = setTimeout(function () {
          saveTimer = null;
          AP.pushCloudNow();
        }, 400);
      }
      return;
    }
    persistGuest();
  };

  AP.pushCloudNow = async function () {
    if (!sb || !AP.currentUser) return true;
    clearTimeout(saveTimer);
    saveTimer = null;
    AP.syncStatus = "saving";
    if (AP.updateSyncIndicators) AP.updateSyncIndicators();
    try {
      var result = await sb.from("student_state").upsert({
        user_id: AP.currentUser.id,
        state: AP.state,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
      if (result.error) throw result.error;
      AP.syncStatus = "synced";
      if (AP.updateSyncIndicators) AP.updateSyncIndicators();
      return true;
    } catch (err) {
      console.warn("Cloud save failed", err);
      AP.syncStatus = "error";
      persistGuest();
      if (AP.updateSyncIndicators) AP.updateSyncIndicators();
      AP.showToast("Cloud sync failed. Your work is saved on this device until sync works again.", true);
      return false;
    }
  };

  AP.handleSignedIn = async function (user) {
    if (!user || !sb) return;
    if (AP.currentUser && AP.currentUser.id === user.id) {
      AP.cleanAuthParamsFromUrl();
      if (pendingRecovery) {
        pendingRecovery = false;
        AP.openResetModal();
      }
      return;
    }
    if (adopting === user.id) return;
    adopting = user.id;

    var guestBefore = AP.state;
    var remote = null;
    try {
      var result = await sb.from("student_state").select("state").eq("user_id", user.id).maybeSingle();
      if (result.error) throw result.error;
      remote = AP.normalizeState(result.data ? result.data.state : null);
    } catch (err) {
      console.warn("Could not load saved progress", err);
      adopting = null;
      AP.currentUser = user;
      AP.syncStatus = "error";
      clearTimeout(saveTimer);
      saveTimer = null;
      AP.state = AP.hasStateData(guestBefore) ? guestBefore : AP.emptyState();
      var wasRecoveryError = pendingRecovery;
      pendingRecovery = false;
      AP.renderHeader();
      AP.renderRoute();
      if (wasRecoveryError) AP.openResetModal();
      else AP.closeModal();
      AP.showToast("Signed in, but cloud progress could not load. Use Try sync again in your account menu.", true);
      return;
    }

    var guestHasData = AP.hasStateData(guestBefore);
    var remoteHasData = AP.hasStateData(remote);
    AP.state = guestHasData ? AP.mergeStates(guestBefore, remote) : remote;
    AP.currentUser = user;
    AP.syncStatus = "synced";
    adopting = null;

    var wasRecovery = pendingRecovery;
    pendingRecovery = false;
    AP.renderHeader();
    AP.renderRoute();
    if (wasRecovery) AP.openResetModal();
    else AP.closeModal();

    if (guestHasData) {
      var ok = await AP.pushCloudNow();
      if (ok) {
        AP.clearGuestStorage();
        if (!wasRecovery) {
          AP.showToast(remoteHasData
            ? "Signed in. Your guest progress was merged and saved."
            : "Signed in. Your guest progress was saved to your account.");
        }
      } else if (!wasRecovery) {
        AP.showToast("Signed in, but cloud sync failed. Your work is saved on this device for now.", true);
      }
    } else {
      AP.clearGuestStorage();
      if (!wasRecovery) AP.showToast("Signed in. Your progress will sync automatically.");
    }
  };

  AP.handleSignedOut = function () {
    var now = Date.now();
    if (now - lastSignOutAt < 900) return;
    lastSignOutAt = now;
    AP.cleanupQuiz();
    AP.currentUser = null;
    AP.syncStatus = "local";
    adopting = null;
    pendingRecovery = false;
    clearTimeout(saveTimer);
    saveTimer = null;
    AP.state = AP.loadGuestState();
    AP.progressFilter = "all";
    AP.closeModal();
    AP.renderHeader();
    AP.renderRoute();
    AP.showToast("Signed out. Showing progress saved on this device.");
  };

  async function handleAuthEvent(event, session) {
    if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
      if (session && session.user) {
        AP.cleanAuthParamsFromUrl();
        await AP.handleSignedIn(session.user);
      }
    } else if (event === "SIGNED_OUT") {
      AP.handleSignedOut();
    } else if (event === "PASSWORD_RECOVERY") {
      AP.cleanAuthParamsFromUrl();
      pendingRecovery = true;
      if (session && session.user) await AP.handleSignedIn(session.user);
      if (pendingRecovery && !adopting) {
        pendingRecovery = false;
        AP.openResetModal();
      }
    }
  }

  AP.initAuth = async function () {
    if (!setupSupabase()) return;
    try {
      sb.auth.onAuthStateChange(function (event, session) {
        setTimeout(function () { handleAuthEvent(event, session); }, 0);
      });
      var result = await sb.auth.getSession();
      if (result && result.data && result.data.session && result.data.session.user) {
        await AP.handleSignedIn(result.data.session.user);
      }
    } catch (err) {
      console.warn("Auth init failed", err);
    }
  };

  /* ------------------------------------------------------------------- dialogs */

  function friendlyAuthError(err) {
    var msg = String(err && err.message ? err.message : "Something went wrong. Try again.");
    var low = msg.toLowerCase();
    if (low.indexOf("invalid login credentials") !== -1) return "Email or password is not correct.";
    if (low.indexOf("email not confirmed") !== -1) return "Check your email and click the confirmation link first.";
    if (low.indexOf("already registered") !== -1 || low.indexOf("already been registered") !== -1) return "An account with this email already exists. Try logging in.";
    if (low.indexOf("password should be at least") !== -1 || low.indexOf("password is too short") !== -1) return "Use a password with at least 6 characters.";
    if (low.indexOf("invalid email") !== -1 || low.indexOf("unable to validate email") !== -1) return "Enter a valid email address.";
    if (low.indexOf("rate limit") !== -1 || low.indexOf("too many") !== -1) return "Too many attempts. Wait a minute, then try again.";
    if (low.indexOf("failed to fetch") !== -1 || low.indexOf("network") !== -1) return "Could not reach the login service. Check your internet connection and try again.";
    return msg;
  }

  function setBusy(form, busy, label) {
    var btn = form.querySelector("[data-auth-submit]");
    if (!btn) return;
    if (busy) {
      if (!btn.dataset.label) btn.dataset.label = btn.textContent;
      btn.disabled = true;
      btn.textContent = label || "Working…";
    } else {
      btn.disabled = false;
      if (btn.dataset.label) btn.textContent = btn.dataset.label;
    }
  }

  function showFormMessage(form, message, type) {
    var box = form.querySelector("[data-form-message]");
    if (!box) return;
    box.textContent = message;
    box.classList.toggle("is-success", type === "success");
    box.hidden = false;
  }

  AP.openAuthModal = function (mode) {
    var isSignup = mode === "signup";
    if (!sb) {
      AP.openModal("Log in to save your progress",
        '<div class="notice"><strong>Cloud login is not connected on this copy yet.</strong><br>You can keep studying as a guest. Your answers, scores, and exam dates stay in this browser on this device. The site owner can turn on free accounts with the setup guide in the project.</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal" data-autofocus>Keep studying</button></div>', "sm");
      return;
    }
    var body = '<div class="auth-tabs" role="tablist" aria-label="Account options">' +
      '<button type="button" role="tab" aria-selected="' + (!isSignup) + '" class="' + (!isSignup ? "is-active" : "") + '" data-action="auth-mode" data-mode="login">Log in</button>' +
      '<button type="button" role="tab" aria-selected="' + isSignup + '" class="' + (isSignup ? "is-active" : "") + '" data-action="auth-mode" data-mode="signup">Create account</button></div>' +
      '<p class="modal-lead">' + (isSignup ? "Create a free account to save your progress, scores, and exam dates on any device." : "Welcome back. Log in to pick up your progress on any device.") + "</p>" +
      '<form class="auth-form" data-form="auth" data-mode="' + (isSignup ? "signup" : "login") + '" novalidate>' +
      '<label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com" required data-autofocus></label>' +
      '<label class="field"><span>Password</span><input type="password" name="password" autocomplete="' + (isSignup ? "new-password" : "current-password") + '" placeholder="' + (isSignup ? "At least 6 characters" : "Your password") + '" minlength="6" required></label>' +
      (!isSignup ? '<div class="field-help"><button type="button" class="link-btn" data-action="forgot-password">Forgot password?</button></div>' : "") +
      '<p class="form-message" data-form-message role="alert" hidden></p>' +
      '<button class="btn btn-primary btn-block" type="submit" data-auth-submit>' + (isSignup ? "Create my account" : "Log in") + "</button></form>" +
      '<p class="modal-fine">Your email is used only for login. Your progress is stored privately in your account.</p>';
    AP.openModal(isSignup ? "Create your account" : "Welcome back", body, "sm");
  };

  AP.openAccountModal = function () {
    if (!AP.currentUser) {
      AP.openAuthModal("login");
      return;
    }
    var stats = AP.overallStats();
    var local = String(AP.currentUser.email || "student").split("@")[0];
    var initial = local.slice(0, 2).toUpperCase();
    var errorNote = AP.syncStatus === "error"
      ? '<p class="form-message">Cloud sync had a problem. Your work is saved on this device for now. Choose Try sync again to send it to your account.</p>'
      : "";
    var body = '<div class="account-summary"><span class="avatar" aria-hidden="true">' + esc(initial) + '</span><div><strong>' + esc(local) + "</strong><span>" + esc(AP.currentUser.email || "") + "</span></div></div>" +
      '<div class="sync-row"><span class="sync-dot ' + AP.syncStatus + '" data-sync-dot></span><span data-sync-label>' + esc(AP.syncLabel()) + "</span></div>" + errorNote +
      '<div class="mini-stats"><div><strong>' + stats.uniqueAnswered + '</strong><span>Questions</span></div><div><strong>' + stats.tests + '</strong><span>Tests</span></div><div><strong>' + (stats.accuracy === null ? "—" : stats.accuracy + "%") + "</strong><span>Accuracy</span></div></div>" +
      '<div class="modal-actions"><button type="button" class="btn btn-soft" data-action="retry-sync"' + (AP.syncStatus === "saving" ? " disabled" : "") + '>Try sync again</button><button type="button" class="btn btn-dark" data-action="sign-out">Sign out</button></div>' +
      '<p class="modal-fine">Your progress is saved to your private account. Sign out when you finish on a shared computer.</p>';
    AP.openModal("Your account", body, "sm");
  };

  AP.openResetModal = function () {
    var body = '<p class="modal-lead">Enter a new password for your account. You will stay logged in after saving.</p>' +
      '<form class="auth-form" data-form="reset" novalidate>' +
      '<label class="field"><span>New password</span><input type="password" name="password" autocomplete="new-password" minlength="6" placeholder="At least 6 characters" required data-autofocus></label>' +
      '<label class="field"><span>Confirm new password</span><input type="password" name="confirm" autocomplete="new-password" minlength="6" placeholder="Type it again" required></label>' +
      '<p class="form-message" data-form-message role="alert" hidden></p>' +
      '<button class="btn btn-primary btn-block" type="submit" data-auth-submit>Save new password</button></form>';
    AP.openModal("Choose a new password", body, "sm");
  };

  AP.handleAuthSubmit = async function (form) {
    if (authBusy || !sb) return;
    var mode = form.dataset.mode === "signup" ? "signup" : "login";
    var email = String(form.elements.email.value || "").trim().toLowerCase();
    var password = String(form.elements.password.value || "");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMessage(form, "Enter a valid email address.", "error");
      form.elements.email.focus();
      return;
    }
    if (password.length < 6) {
      showFormMessage(form, "Your password must be at least 6 characters.", "error");
      form.elements.password.focus();
      return;
    }

    authBusy = true;
    setBusy(form, true, mode === "signup" ? "Creating account…" : "Logging in…");
    try {
      if (mode === "login") {
        var login = await sb.auth.signInWithPassword({ email: email, password: password });
        if (login.error) throw login.error;
        if (login.data && login.data.session && login.data.session.user) {
          await AP.handleSignedIn(login.data.session.user);
        }
      } else {
        var signup = await sb.auth.signUp({
          email: email,
          password: password,
          options: { emailRedirectTo: AP.appBaseUrl() }
        });
        if (signup.error) throw signup.error;
        if (signup.data && signup.data.session && signup.data.session.user) {
          await AP.handleSignedIn(signup.data.session.user);
        } else {
          form.outerHTML = '<div class="form-message is-success" role="status">Check your inbox. We sent a confirmation link to <strong>' + esc(email) + '</strong>. Click the link to finish setting up your account.</div>' +
            '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="auth-mode" data-mode="login">Back to log in</button></div>';
          var title = document.getElementById("modal-title");
          if (title) title.textContent = "Check your email";
        }
      }
    } catch (err) {
      console.warn("Auth error", err);
      if (document.contains(form)) showFormMessage(form, friendlyAuthError(err), "error");
    } finally {
      authBusy = false;
      if (document.contains(form)) setBusy(form, false);
    }
  };

  AP.handleForgotPassword = async function () {
    if (!sb) return;
    var form = document.querySelector('#modal-root [data-form="auth"]');
    if (!form) return;
    var email = String(form.elements.email.value || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormMessage(form, "Enter your email first, then choose Forgot password.", "error");
      form.elements.email.focus();
      return;
    }
    var btn = form.querySelector('[data-action="forgot-password"]');
    if (btn) btn.disabled = true;
    try {
      var result = await sb.auth.resetPasswordForEmail(email, { redirectTo: AP.appBaseUrl() });
      if (result.error) throw result.error;
      showFormMessage(form, "If that email has an account, a reset link is on its way. Check your inbox.", "success");
    } catch (err) {
      console.warn("Reset email failed", err);
      if (document.contains(form)) showFormMessage(form, friendlyAuthError(err), "error");
    } finally {
      if (btn && document.contains(btn)) btn.disabled = false;
    }
  };

  AP.handleResetSubmit = async function (form) {
    if (authBusy || !sb) return;
    var password = String(form.elements.password.value || "");
    var confirm = String(form.elements.confirm.value || "");
    if (password.length < 6) {
      showFormMessage(form, "Your password must be at least 6 characters.", "error");
      form.elements.password.focus();
      return;
    }
    if (password !== confirm) {
      showFormMessage(form, "Those passwords do not match. Type them again.", "error");
      form.elements.confirm.focus();
      return;
    }
    authBusy = true;
    setBusy(form, true, "Saving…");
    try {
      var result = await sb.auth.updateUser({ password: password });
      if (result.error) throw result.error;
      authBusy = false;
      AP.closeModal();
      if (result.data && result.data.user && (!AP.currentUser || AP.currentUser.id !== result.data.user.id)) {
        await AP.handleSignedIn(result.data.user);
      }
      AP.showToast("Password updated. You are logged in.");
    } catch (err) {
      authBusy = false;
      console.warn("Password update failed", err);
      if (document.contains(form)) {
        setBusy(form, false);
        showFormMessage(form, friendlyAuthError(err), "error");
      }
    }
  };

  AP.handleSignOut = async function () {
    if (!sb) {
      AP.handleSignedOut();
      return;
    }
    try {
      await sb.auth.signOut();
    } catch (err) {
      console.warn("Sign out error", err);
    }
    AP.handleSignedOut();
  };

  AP.handleRetrySync = async function () {
    if (!sb || !AP.currentUser || AP.syncStatus === "saving") return;
    AP.syncStatus = "saving";
    if (AP.updateSyncIndicators) AP.updateSyncIndicators();
    var ok = await AP.pushCloudNow();
    if (ok) AP.clearGuestStorage();
    AP.openAccountModal();
    if (ok) AP.showToast("Progress synced to your account.");
  };
})();
