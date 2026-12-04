// Mobile menu toggle
(function () {
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");
  if (!burger || !menu) return;

  function set(open) {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  burger.addEventListener("click", function () {
    set(!menu.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".site-header")) set(false);
  });
})();
