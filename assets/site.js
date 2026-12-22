(function () {
  var c = window.BLIPBLOP || {};
  var ready = c.clientId && c.clientId !== "YOUR_CLIENT_ID";
  var invite = ready
    ? "https://discord.com/oauth2/authorize?client_id=" + encodeURIComponent(c.clientId) +
      "&permissions=" + encodeURIComponent(c.permissions) + "&scope=bot"
    : null;

  document.querySelectorAll("[data-invite]").forEach(function (a) {
    if (invite) {
      a.href = invite;
    } else {
      a.href = "#";
      a.addEventListener("click", function (e) {
        e.preventDefault();
        alert("The invite link is not set up yet! Put your Client ID in assets/config.js");
      });
    }
  });
  document.querySelectorAll("[data-support]").forEach(function (a) {
    if (c.supportInvite) a.href = c.supportInvite;
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

/* ✧ sugar rush extras ✧ */
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // star cursor, remembered between visits
  var btn = document.getElementById("cursor-toggle");
  var on = true;
  try { on = localStorage.getItem("starCursor") !== "off"; } catch (e) {}
  function applyCursor() {
    root.classList.toggle("star-cursor", on);
    if (btn) { btn.textContent = "✧ star cursor: " + (on ? "on" : "off"); btn.setAttribute("aria-pressed", String(on)); }
  }
  applyCursor();
  if (btn) btn.addEventListener("click", function () {
    on = !on; applyCursor();
    try { localStorage.setItem("starCursor", on ? "on" : "off"); } catch (e) {}
  });

  // hearts, stars, flowers and butterflies drifting up the margins
  var weak = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4;
  if (!reduced) {
    var box = document.createElement("div");
    box.className = "floaters";
    box.setAttribute("aria-hidden", "true");
    var bits = ["♡", "✦", "✿", "🦋", "✧", "❀", "♡", "🦋"];
    var colors = ["#ff69b4", "#ffb300", "#3fc7a0", "#4aa8ff", "#8a6ee0", "#ff7aa8"];
    var total = weak ? 6 : 10;
    for (var i = 0; i < total; i++) {
      var el = document.createElement("i");
      el.textContent = bits[i % bits.length];
      // keep them in the left/right margins (the window sits in the middle)
      var side = i % 2 ? Math.random() * 7 : 93 - Math.random() * 7;
      el.style.left = side + "%";
      el.style.fontSize = 16 + Math.random() * 18 + "px";
      el.style.color = colors[i % colors.length];
      el.style.animationDuration = 18 + Math.random() * 16 + "s";
      el.style.animationDelay = -Math.random() * 28 + "s";
      el.style.setProperty("--sway", (Math.random() * 60 - 30) + "px");
      box.appendChild(el);
    }
    document.body.insertBefore(box, document.body.firstChild);
    // nothing drifts while the tab is in the background
    document.addEventListener("visibilitychange", function () {
      box.style.display = document.hidden ? "none" : "";
    });
  }
})();
