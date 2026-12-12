(() => {
  function initDrainGuardLogin() {
    const byId = id => document.getElementById(id);
    const portalScreen = byId("portalScreen");
    const authScreen = byId("authScreen");
    const authForm = byId("authForm");
    if (!portalScreen || !authScreen || !authForm) {
      console.error("DrainGuard login: required page elements are missing.");
      return;
    }

    let selectedRole = "";
    let mode = "signin";
    const accountStoreKey = "drainGuardPortalAccountsV1";
    const email = byId("email");
    const password = byId("password");
    const confirmPassword = byId("confirmPassword");
    const message = byId("authMessage");

    const showMessage = (text, type = "") => {
      message.textContent = text;
      message.className = "auth-message " + type;
    };

    const readAccounts = () => {
      try { return JSON.parse(localStorage.getItem(accountStoreKey) || "{}"); }
      catch (error) { return {}; }
    };

    const saveAccounts = data => {
      localStorage.setItem(accountStoreKey, JSON.stringify(data));
    };

    function setMode(nextMode) {
      mode = nextMode;
      const signup = mode === "signup";
      byId("signInTab").classList.toggle("active", !signup);
      byId("signUpTab").classList.toggle("active", signup);
      byId("signInTab").setAttribute("aria-selected", String(!signup));
      byId("signUpTab").setAttribute("aria-selected", String(signup));
      byId("nameGroup").hidden = !signup;
      byId("confirmGroup").hidden = !signup;
      byId("emailLabel").textContent = selectedRole === "municipal" ? "Official email" : "Apartment email";
      byId("submitButton").innerHTML = signup
        ? 'Create account <span>→</span>'
        : 'Sign in to Dashboard <span>→</span>';
      byId("switchCopy").innerHTML = signup
        ? 'Already have an account? <button type="button" id="switchToSignIn">Sign in</button>'
        : 'Don\'t have an account? <button type="button" id="switchToSignUp">Create one</button>';
      password.autocomplete = signup ? "new-password" : "current-password";
      showMessage("");
    }

    function openPortal(role) {
      if (role !== "apartment" && role !== "municipal") return;
      selectedRole = role;
      const municipal = role === "municipal";
      byId("roleHeading").textContent = municipal ? "Municipal Corporation Login" : "Apartment Login";
      byId("authSymbol").textContent = municipal ? "▦" : "⌂";
      email.placeholder = municipal ? "officer@municipal.gov.in" : "admin@apartment.com";
      portalScreen.hidden = true;
      authScreen.hidden = false;
      setMode("signin");
    }

    // Delegated click handling makes portal selection reliable even if
    // the card's inner icon or text is clicked.
    document.addEventListener("click", event => {
      const portalCard = event.target.closest(".portal-card");
      if (portalCard) {
        event.preventDefault();
        openPortal(portalCard.dataset.role);
        return;
      }

      if (event.target.closest("#backToPortals")) {
        authScreen.hidden = true;
        portalScreen.hidden = false;
        authForm.reset();
        showMessage("");
        return;
      }

      if (event.target.closest("#signInTab")) { setMode("signin"); return; }
      if (event.target.closest("#signUpTab") || event.target.closest("#switchToSignUp")) {
        setMode("signup");
        return;
      }
      if (event.target.closest("#switchToSignIn")) { setMode("signin"); return; }

      if (event.target.closest("#togglePassword")) {
        const reveal = password.type === "password";
        password.type = reveal ? "text" : "password";
        byId("togglePassword").textContent = reveal ? "Hide" : "Show";
      }
    });

    authForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!selectedRole) {
        showMessage("Please select Apartment or Municipal Corporation first.", "error");
        authScreen.hidden = true;
        portalScreen.hidden = false;
        return;
      }
      if (!authForm.reportValidity()) return;

      const normalizedEmail = email.value.trim().toLowerCase();
      const pass = password.value;
      const accounts = readAccounts();
      if (!Array.isArray(accounts[selectedRole])) accounts[selectedRole] = [];
      const existing = accounts[selectedRole].find(account => account.email === normalizedEmail);

      if (mode === "signup") {
        const fullName = byId("fullName").value.trim();
        if (!fullName) { showMessage("Please enter your full name.", "error"); return; }
        if (pass.length < 8) { showMessage("Password must contain at least 8 characters.", "error"); return; }
        if (pass !== confirmPassword.value) { showMessage("Passwords do not match.", "error"); return; }
        if (existing) { showMessage("This email already has an account in this portal. Please sign in.", "error"); return; }

        accounts[selectedRole].push({ name: fullName, email: normalizedEmail, password: pass });
        try {
          saveAccounts(accounts);
        } catch (error) {
          showMessage("Could not save account in this browser. Please check browser storage settings.", "error");
          return;
        }
        authForm.reset();
        setMode("signin");
        email.value = normalizedEmail;
        showMessage("Account created successfully. Please sign in.", "success");
        return;
      }

      if (!existing) { showMessage("Account not found. Please create an account first.", "error"); return; }
      if (existing.password !== pass) { showMessage("Incorrect password. Please try again.", "error"); return; }

      sessionStorage.setItem("drainGuardPortal", selectedRole);
      sessionStorage.setItem("drainGuardUser", JSON.stringify({
        name: existing.name,
        email: existing.email,
        role: selectedRole
      }));
      window.location.href = "index.html";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDrainGuardLogin, { once: true });
  } else {
    initDrainGuardLogin();
  }
})();