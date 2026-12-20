// Pocket Theory — small, dependency-free scripts.
(function () {
  var fmt = function (x) { return "€" + Math.round(x).toLocaleString("en-GB"); };

  // ---- Savings calculator -------------------------------------------------
  var calc = document.getElementById("calculator");
  if (calc) {
    var m = document.getElementById("m"), y = document.getElementById("y"), r = document.getElementById("r");
    var out = function (id) { return document.querySelectorAll("[data-out='" + id + "']"); };
    var set = function (id, v) { out(id).forEach(function (el) { el.textContent = v; }); };
    var update = function () {
      var monthly = Number(m.value), years = Number(y.value), rate = Number(r.value);
      var n = years * 12, i = rate / 100 / 12;
      var total = i === 0 ? monthly * n : monthly * (Math.pow(1 + i, n) - 1) / i;
      var paid = monthly * n, growth = Math.max(0, total - paid);
      set("monthly", fmt(monthly)); set("years", years); set("rate", rate + "%");
      set("total", fmt(total)); set("paid", fmt(paid)); set("growth", fmt(growth));
      document.querySelector(".bar-paid").style.width = (paid / total * 100).toFixed(1) + "%";
      document.querySelector(".bar-growth").style.width = (growth / total * 100).toFixed(1) + "%";
      m.setAttribute("aria-valuetext", fmt(monthly) + " per month");
      y.setAttribute("aria-valuetext", years + " years");
      r.setAttribute("aria-valuetext", rate + " percent per year");
    };
    [m, y, r].forEach(function (el) { el.addEventListener("input", update); });
    update();
  }

  // ---- Episodes: show 4, expand to 10 -------------------------------------
  var list = document.querySelector(".episodes");
  var toggle = document.getElementById("ep-toggle");
  if (list && toggle) {
    list.classList.add("collapsed");
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var collapsed = list.classList.toggle("collapsed");
      toggle.textContent = collapsed ? "See all 10 episodes" : "Show fewer";
      toggle.setAttribute("aria-expanded", String(!collapsed));
    });
  }

  // ---- Newsletter -----------------------------------------------------------
  // GitHub Pages is static, so sign-ups go to an email provider.
  // Paste your provider's form URL into the form's action="" attribute (see README).
  document.querySelectorAll(".nl-form").forEach(function (form) {
    var msg = form.parentNode.querySelector(".form-msg");
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action");
      if (!action) {
        e.preventDefault();
        var email = form.querySelector("input[type=email]").value;
        var body = "Hi Pocket Theory,\n\nPlease add " + email + " to the newsletter. I agree to receive it and can unsubscribe at any time.\n";
        window.location.href = "mailto:pockettheorypage@gmail.com?subject=" + encodeURIComponent("Newsletter sign-up") + "&body=" + encodeURIComponent(body);
        if (msg) msg.textContent = "Your email app should open with a sign-up message. Just press send and you're in.";
      } else if (msg) {
        msg.textContent = "Thanks! Check your inbox to confirm.";
      }
    });
  });

  // ---- Footer year ----------------------------------------------------------
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
