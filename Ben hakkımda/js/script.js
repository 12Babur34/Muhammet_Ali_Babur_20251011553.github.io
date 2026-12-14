(function () {
  "use strict";

  // Mobil menü
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
        toggle.focus();
      }
    });
  }

  // İletişim formu
  var form = document.getElementById("iletisim-formu");
  if (!form) return;

  // Mesajların ulaşacağı e-posta adresini buraya yazın.
  var ALICI_EPOSTA = "";

  var durum = document.getElementById("form-durum");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var gecersiz = false;
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.willValidate) {
        var bad = !el.checkValidity();
        el.classList.toggle("invalid", bad);
        if (bad) gecersiz = true;
      }
    });
    if (gecersiz) {
      durum.className = "status err";
      durum.textContent = "Lütfen işaretli alanları doldurun ve e-posta adresini kontrol edin.";
      var ilk = form.querySelector(".invalid");
      if (ilk) ilk.focus();
      return;
    }
    if (!ALICI_EPOSTA) {
      durum.className = "status err";
      durum.textContent = "Form henüz bir e-posta adresine bağlanmadı. Lütfen daha sonra tekrar deneyin.";
      return;
    }
    var konu = form.elements["konu"].value;
    var govde = "Ad soyad: " + form.elements["ad"].value + "\n" +
                "E-posta: " + form.elements["eposta"].value + "\n\n" +
                form.elements["mesaj"].value;
    durum.className = "status ok";
    durum.textContent = "E-posta uygulamanız açılıyor. Mesajı orada göndermeniz yeterli.";
    window.location.href = "mailto:" + ALICI_EPOSTA +
      "?subject=" + encodeURIComponent(konu) +
      "&body=" + encodeURIComponent(govde);
  });

  form.addEventListener("input", function (e) {
    if (e.target.classList) e.target.classList.remove("invalid");
  });
})();
