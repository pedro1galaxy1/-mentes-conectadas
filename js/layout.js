/* =========================================================
   layout.js — Header + Footer compartilhados.
   Injeta a navegação e o rodapé em todas as páginas e
   destaca o link ativo. Inclua com:  <script src="js/layout.js" data-page="home"></script>
   ========================================================= */
(function () {
  "use strict";

  var BRAND = "Mentes Conectadas";

  // Links principais (barra superior)
  var PRIMARY = [
    { id: "home",        label: "Início",        href: "index.html" },
    { id: "sobre",       label: "Sobre o Livro", href: "sobre-livro.html" },
    { id: "quiz",        label: "Gincana",       href: "quiz.html" },
    { id: "artigos",     label: "Artigos",       href: "artigos.html" },
    { id: "blog",        label: "Blog",          href: "blog.html" }
  ];

  // Links secundários (menu "Mais")
  var MORE = [
    { id: "ranking",     label: "Ranking da Gincana", href: "ranking.html" },
    { id: "depoimentos", label: "Depoimentos",        href: "depoimentos.html" },
    { id: "faq",         label: "FAQ",                href: "faq.html" },
    { id: "imprensa",    label: "Mídia / Imprensa",   href: "imprensa.html" },
    { id: "comprar",     label: "Onde Comprar",       href: "onde-comprar.html" },
    { id: "contato",     label: "Contato",            href: "contato.html" }
  ];

  var current = (document.currentScript && document.currentScript.dataset.page) || "";

  function navItem(it) {
    var active = it.id === current ? ' class="active"' : "";
    return '<li><a href="' + it.href + '"' + active + '>' + it.label + "</a></li>";
  }
  function dropItem(it) { return '<a href="' + it.href + '">' + it.label + "</a>"; }

  /* ---------------- Header ---------------- */
  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container">' +
        '<nav class="nav">' +
          '<a class="brand" href="index.html">' +
            '<span class="brand__mark">🧠</span><span>' + BRAND + "</span>" +
          "</a>" +
          '<ul class="nav__links">' + PRIMARY.map(navItem).join("") +
            '<li class="nav__more">' +
              '<button class="nav__more-btn" id="moreBtn" aria-haspopup="true" aria-expanded="false">Mais ▾</button>' +
              '<div class="nav__dropdown" id="moreMenu">' + MORE.map(dropItem).join("") + "</div>" +
            "</li>" +
          "</ul>" +
          '<div class="nav__cta">' +
            '<a class="btn btn--cool" href="quiz.html">Jogar a Gincana</a>' +
            '<button class="nav__toggle" id="navToggle" aria-label="Abrir menu">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>' +
            "</button>" +
          "</div>" +
        "</nav>" +
      "</div>" +
      '<div class="mobile-menu" id="mobileMenu">' +
        PRIMARY.concat(MORE).map(function (it) {
          return '<a href="' + it.href + '">' + it.label + "</a>";
        }).join("") +
      "</div>";

    var moreBtn = document.getElementById("moreBtn");
    var moreMenu = document.getElementById("moreMenu");
    moreBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = moreMenu.classList.toggle("open");
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function () { moreMenu.classList.remove("open"); });

    var toggle = document.getElementById("navToggle");
    var mobile = document.getElementById("mobileMenu");
    toggle.addEventListener("click", function () { mobile.classList.toggle("open"); });
  }

  /* ---------------- Footer ---------------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="index.html"><span class="brand__mark">🧠</span><span>' + BRAND + "</span></a>" +
            "<p>Um livro e uma experiência interativa sobre inteligência artificial e o neurodesenvolvimento das crianças — ciência, afeto e tecnologia.</p>" +
            '<div class="social" style="margin-top:18px">' +
              '<a href="#" aria-label="Instagram" title="Instagram">📷</a>' +
              '<a href="#" aria-label="YouTube" title="YouTube">▶️</a>' +
              '<a href="#" aria-label="LinkedIn" title="LinkedIn">in</a>' +
              '<a href="#" aria-label="X" title="X">✦</a>' +
            "</div>" +
          "</div>" +
          "<div>" +
            "<h4>Explorar</h4>" +
            '<ul class="footer-links">' +
              '<li><a href="sobre-livro.html">Sobre o Livro</a></li>' +
              '<li><a href="quiz.html">Gincana / Quiz</a></li>' +
              '<li><a href="ranking.html">Ranking</a></li>' +
              '<li><a href="artigos.html">Artigos Científicos</a></li>' +
              '<li><a href="blog.html">Blog</a></li>' +
            "</ul>" +
          "</div>" +
          "<div>" +
            "<h4>Institucional</h4>" +
            '<ul class="footer-links">' +
              '<li><a href="depoimentos.html">Depoimentos</a></li>' +
              '<li><a href="imprensa.html">Mídia / Imprensa</a></li>' +
              '<li><a href="faq.html">FAQ</a></li>' +
              '<li><a href="contato.html">Contato</a></li>' +
              '<li><a href="privacidade.html">Privacidade</a></li>' +
            "</ul>" +
          "</div>" +
          "<div>" +
            "<h4>Adquira o livro</h4>" +
            '<ul class="footer-links">' +
              '<li><a href="onde-comprar.html">Onde Comprar</a></li>' +
              '<li><a href="onde-comprar.html">E-book</a></li>' +
              '<li><a href="onde-comprar.html">Capa dura</a></li>' +
            "</ul>" +
            '<a class="btn btn--primary" style="margin-top:14px" href="onde-comprar.html">Comprar agora</a>' +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>© 2026 " + BRAND + ". Todos os direitos reservados.</span>" +
          '<span>Feito com ciência e afeto · <a href="privacidade.html">Política de Privacidade</a></span>' +
        "</div>" +
      "</div>";
  }

  /* ---------------- Scroll reveal ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
