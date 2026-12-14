(function () {
  var bar = document.querySelector("[data-tag-bar]");
  var grid = document.getElementById("project-grid");
  if (!bar || !grid) return;

  var buttons = Array.prototype.slice.call(bar.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-tags]"));
  var status = document.getElementById("filter-status");
  var empty = document.getElementById("filter-empty");

  function norm(value) {
    return String(value || "").toLowerCase().trim();
  }

  function apply(filter) {
    var wanted = norm(filter);
    var showAll = wanted === "" || wanted === "all";
    var shown = 0;

    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split("|").map(norm);
      var match = showAll || tags.indexOf(wanted) !== -1;
      card.hidden = !match;
      if (match) shown += 1;
    });

    buttons.forEach(function (button) {
      var value = norm(button.getAttribute("data-filter"));
      var on = showAll ? value === "all" : value === wanted;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });

    if (empty) empty.hidden = shown !== 0;

    if (status) {
      var noun = shown === 1 ? "project" : "projects";
      if (showAll) {
        status.textContent = "Showing all " + shown + " " + noun + ".";
      } else if (shown === 0) {
        status.textContent = "No projects tagged " + filter + " yet.";
      } else {
        status.textContent = "Showing " + shown + " " + noun + " tagged " + filter + ".";
      }
    }
  }

  function filterFromUrl() {
    var params = new URLSearchParams(window.location.search);
    return params.get("tag") || "all";
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter") || "all";
      var current = norm(filterFromUrl());
      apply(filter);
      if (norm(filter) === current) return;
      var url = window.location.pathname;
      if (norm(filter) !== "all") {
        url += "?tag=" + encodeURIComponent(filter);
      }
      window.history.pushState({ tag: filter }, "", url);
    });
  });

  window.addEventListener("popstate", function () {
    apply(filterFromUrl());
  });

  var initial = filterFromUrl();
  if (norm(initial) !== "all") apply(initial);
})();
