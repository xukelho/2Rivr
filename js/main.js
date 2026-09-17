/* ============================================================
   2Rivr — Interações
   Vanilla JS, sem dependências. Progressive enhancement:
   se o JS falhar, o conteúdo continua legível.
   ============================================================ */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Navbar: estado ao fazer scroll ---------- */
  const nav = document.querySelector(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector(".nav-burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    // Fechar ao navegar
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      })
    );
  }

  /* ---------- Mega menu: em mobile abre por clique ---------- */
  document.querySelectorAll(".has-mega > .nav-link").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (window.innerWidth > 980) return; // desktop usa hover
      e.preventDefault();
      const parent = trigger.parentElement;
      const open = parent.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Contadores animados ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = (el.dataset.count.split(".")[1] || "").length;
    if (prefersReduced) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => cio.observe(el));
    }
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    const ans = item.querySelector(".faq-a");
    if (!btn || !ans) return;

    btn.addEventListener("click", () => {
      const isOpen = item.dataset.open === "true";
      // Fecha os irmãos (acordeão de item único)
      const group = item.parentElement;
      group.querySelectorAll('.faq-item[data-open="true"]').forEach((other) => {
        if (other !== item) {
          other.dataset.open = "false";
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-a").style.maxHeight = null;
        }
      });

      item.dataset.open = String(!isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      ans.style.maxHeight = isOpen ? null : ans.scrollHeight + "px";
    });
  });

  /* ---------- Filtros (portefólio / blog) ---------- */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSel = group.dataset.filterTarget;
    const items = document.querySelectorAll(targetSel);

    group.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        const filter = btn.dataset.filter;
        items.forEach((item) => {
          const show = filter === "all" || item.dataset.category === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });
  });

  /* ---------- Pesquisa no blog ---------- */
  const blogSearch = document.querySelector("#blog-search");
  if (blogSearch) {
    const posts = document.querySelectorAll("[data-post]");
    const empty = document.querySelector("#blog-empty");
    blogSearch.addEventListener("input", () => {
      const q = blogSearch.value.trim().toLowerCase();
      let visible = 0;
      posts.forEach((post) => {
        const hay = (post.dataset.post + " " + post.textContent).toLowerCase();
        const show = !q || hay.includes(q);
        post.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (empty) empty.style.display = visible ? "none" : "block";
    });
  }

  /* ---------- Formulários (demo — sem backend) ---------- */
  document.querySelectorAll("form[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const success = form.querySelector(".form-success");
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "A enviar…";
      }
      // Simulação do envio. Substituir por fetch() para o endpoint real.
      setTimeout(() => {
        form.reset();
        if (success) success.classList.add("show");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.label || "Enviar";
        }
      }, 700);
    });
  });

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
