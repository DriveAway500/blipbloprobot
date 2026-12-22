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
