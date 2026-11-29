/* La Récré Ludique — scripts */
(function () {
  "use strict";
  var btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open)); menu.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { btn.setAttribute("aria-expanded", "false"); menu.classList.remove("open"); } });
  }
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Le pion part de la case « Départ » et fait le tour du plateau, case par case, en boucle. */
  var board = document.querySelector(".board"), pawn = board && board.querySelector(".pawn");
  if (pawn) {
    var START = 13, TOTAL = 18, cur = START;   // cases numérotées dans le sens horaire depuis le coin supérieur gauche
    var place = function (i) {
      var sq = board.querySelector('[data-i="' + i + '"]');
      var x = sq.offsetLeft + sq.offsetWidth / 2 - pawn.getBoundingClientRect().width / 2;
      var y = sq.offsetTop + sq.offsetHeight / 2 - pawn.getBoundingClientRect().height * 0.62;
      pawn.style.transform = "translate(" + x + "px," + y + "px)";
    };
    pawn.style.transition = "none"; place(cur);
    requestAnimationFrame(function () { pawn.style.transition = ""; });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var hop = function () {
        if (document.hidden) { setTimeout(hop, 1000); return; }   // pause quand l'onglet n'est pas visible
        cur = (cur + 1) % TOTAL; place(cur);
        setTimeout(hop, cur === START ? 2600 : 1100);              // petite pause à chaque retour au Départ
      };
      setTimeout(hop, 1200);
    }
    window.addEventListener("resize", function () { pawn.style.transition = "none"; place(cur); requestAnimationFrame(function () { pawn.style.transition = ""; }); });
  }

  /* Sommaire : surligner la section visible */
  var jump = document.querySelectorAll(".jumpnav a");
  if (jump.length && "IntersectionObserver" in window) {
    var map = {};
    jump.forEach(function (a) { var t = document.querySelector(a.getAttribute("href")); if (t) map[t.id] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { jump.forEach(function (a) { a.classList.remove("active"); }); map[e.target.id].classList.add("active"); map[e.target.id].scrollIntoView({ block: "nearest", inline: "nearest" }); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { obs.observe(document.getElementById(id)); });
  }

  /* ===== Formulaire ===== */
  var form = document.getElementById("form-reservation");
  if (!form) return;
  var cfg = window.RL_CONFIG || {}, startedAt = Date.now();
  var summary = document.getElementById("form-erreurs"), notice = document.getElementById("form-avis"), successBox = document.getElementById("form-succes"), submitBtn = form.querySelector("[type=submit]");
  var dateInput = form.querySelector("#date");
  if (dateInput) { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); dateInput.min = d.toISOString().slice(0, 10); }
  var messages = { ecole: "Indiquez le nom de l'école.", ville: "Indiquez la ville.", responsable: "Indiquez le nom du responsable.", courriel: "Adresse courriel invalide.", telephone: "Numéro invalide (10 chiffres).", eleves: "Nombre d'élèves invalide.", date: "Choisir une date à venir.", heures: "Minimum 3 heures.", consentement: "Veuillez accepter l'utilisation de vos renseignements." };
  function setError(input, msg) {
    var wrap = input.closest(".field") || input.parentElement, err = wrap.querySelector(".error-msg");
    if (msg) { input.setAttribute("aria-invalid", "true"); if (err) err.textContent = msg; }
    else { input.removeAttribute("aria-invalid"); if (err) err.textContent = ""; }
  }
  function validate(input) {
    var v = (input.value || "").trim(), name = input.name, msg = "";
    if (input.type === "checkbox") { if (input.required && !input.checked) msg = messages[name]; }
    else if (input.required && !v) msg = messages[name] || "Ce champ est obligatoire.";
    else if (v) {
      if (name === "courriel" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = messages.courriel;
      if (name === "telephone" && v.replace(/\D/g, "").replace(/^1/, "").length !== 10) msg = messages.telephone;
      if (name === "eleves" && (!/^\d+$/.test(v) || +v < 1 || +v > 2000)) msg = messages.eleves;
      if (name === "heures" && (isNaN(+v) || +v < 3)) msg = messages.heures;
      if (name === "date" && input.min && v < input.min) msg = messages.date;
    }
    setError(input, msg); return !msg;
  }
  var fields = [].filter.call(form.querySelectorAll("input:not([type=hidden]):not(.hp-input), select, textarea"), function (i) { return !i.closest(".chips"); });
  fields.forEach(function (input) {
    input.addEventListener("blur", function () { if (input.value || input.getAttribute("aria-invalid")) validate(input); });
    input.addEventListener("input", function () { if (input.getAttribute("aria-invalid")) validate(input); });
    input.addEventListener("change", function () { if (input.type === "checkbox") validate(input); });
  });
  function showNotice(html) { notice.innerHTML = html; notice.hidden = false; notice.focus(); }
  form.addEventListener("submit", function (e) {
    e.preventDefault(); notice.hidden = true;
    var invalid = fields.filter(function (i) { return !validate(i); });
    if (invalid.length) {
      summary.innerHTML = "<strong>Quelques informations sont à corriger :</strong><ul>" + invalid.map(function (i) { return '<li><a href="#' + i.id + '">' + (messages[i.name] || "Champ obligatoire") + "</a></li>"; }).join("") + "</ul>";
      summary.hidden = false; invalid[0].focus(); return;
    }
    summary.hidden = true;
    var hp = form.querySelector(".hp-input");
    if ((hp && hp.value) || (Date.now() - startedAt) / 1000 < (cfg.minFillSeconds || 3)) { showNotice("Votre demande n'a pas pu être envoyée. Patientez quelques secondes, puis réessayez."); return; }
    if (!cfg.formEndpoint) { showNotice("<strong>Le formulaire n'est pas encore relié à une adresse de réception.</strong> Votre demande n'a <u>pas</u> été envoyée. Ce message disparaîtra dès que l'adresse professionnelle sera configurée dans assets/js/config.js."); return; }
    submitBtn.disabled = true; var label = submitBtn.innerHTML; submitBtn.textContent = "Envoi en cours…";
    fetch(cfg.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (res) { if (!res.ok) throw new Error(res.status); form.hidden = true; successBox.hidden = false; successBox.focus(); successBox.scrollIntoView({ behavior: "smooth", block: "center" }); })
      .catch(function () { showNotice("Un problème technique a empêché l'envoi. Votre demande n'a <u>pas</u> été reçue. Réessayez dans quelques instants."); })
      .finally(function () { submitBtn.disabled = false; submitBtn.innerHTML = label; });
  });
})();
