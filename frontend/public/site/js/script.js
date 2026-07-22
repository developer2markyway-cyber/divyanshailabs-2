/* ============================================================
   Divyansh AI Labs — Main script
   Handles: header/footer injection, nav, counters, FAQ,
   course rendering + search, form validation, scroll-to-top.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  [
    injectHeader, injectFooter, injectFloating, initNav, initScrollTop,
    renderWhyChoose, renderManifesto, renderStats, renderCourses, renderServices,
    renderPlacement, renderTrusted, renderFaqs, renderGallery, renderTestimonialsGrid,
    renderContactInfo, populateCourseSelect, initForms, setYear, initReveal,
  ].forEach(function (fn) {
    try { fn(); } catch (err) { console.error(fn.name + " failed:", err); }
  });
});

/* ---------- Scroll reveal (fail-safe: content stays visible if JS/IO unavailable) ---------- */
function initReveal() {
  const els = document.querySelectorAll("[data-aos]");
  if (!("IntersectionObserver" in window) || !els.length) return;
  els.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const delay = parseInt(e.target.getAttribute("data-aos-delay") || "0", 10);
        e.target.style.transitionDelay = delay + "ms";
        e.target.classList.add("reveal-in");
        io.unobserve(e.target);
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Header ---------- */
function injectHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const path = location.pathname.split("/").pop() || "index.html";
  const links = NAV_LINKS.map(
    (l) =>
      `<a href="${l.href}" class="nav-link ${l.href === path ? "active" : ""}">${l.label}</a>`
  ).join("");
  el.innerHTML = `
    <header class="navbar" id="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="brand">
          <img src="${LOGO_URL}" alt="Divyansh AI Labs" />
          <span class="brand-text"><strong>DIVYANSH</strong><small>AI LABS</small></span>
        </a>
        <nav class="nav-links" id="navLinks">${links}</nav>
        <a href="contact.html" class="btn btn-gold nav-cta">Enquire Now <i class="fa-solid fa-arrow-right"></i></a>
        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu"><i class="fa-solid fa-bars"></i></button>
      </div>
      <div class="mobile-menu" id="mobileMenu">
        ${NAV_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
        <a href="contact.html" class="btn btn-gold">Enquire Now</a>
      </div>
    </header>`;
}

/* ---------- Footer ---------- */
function injectFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const quick = NAV_LINKS.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("");
  const courses = COURSES.slice(0, 6)
    .map((c) => `<li><a href="products.html">${c.title}</a></li>`)
    .join("");
  el.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="newsletter glass" data-aos="fade-up">
          <div>
            <h3>Stay ahead of the curve</h3>
            <p>Get course launches, career tips and industry insights in your inbox.</p>
          </div>
          <form id="newsletter-form" class="newsletter-form" novalidate>
            <input type="email" id="newsletter-email" placeholder="Enter your email" aria-label="Email" />
            <button type="submit" class="btn btn-gold">Subscribe <i class="fa-solid fa-paper-plane"></i></button>
          </form>
        </div>

        <div class="footer-grid">
          <div class="footer-about">
            <a href="index.html" class="brand"><img src="${LOGO_URL}" alt="Divyansh AI Labs" /><span class="brand-text"><strong>DIVYANSH</strong><small>AI LABS</small></span></a>
            <p>A premium AI &amp; technology training institute transforming learners into confident, job-ready technology experts through practical, industry-aligned learning.</p>
            <div class="socials">
              <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
              <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            </div>
          </div>
          <div><h4>Quick Links</h4><ul>${quick}</ul></div>
          <div><h4>Courses</h4><ul>${courses}</ul></div>
          <div class="footer-contact">
            <h4>Contact</h4>
            <ul>
              <li><i class="fa-solid fa-location-dot"></i><span>${CONTACT.address}</span></li>
              <li><i class="fa-solid fa-phone"></i><a href="tel:${CONTACT.phone}">${CONTACT.phone}</a></li>
              <li><i class="fa-solid fa-envelope"></i><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; <span id="year"></span> Divyansh AI Labs. All rights reserved.</p>
          <p>The Light of Timeless Learning</p>
        </div>
      </div>
    </footer>`;
}

/* ---------- Floating actions ---------- */
function injectFloating() {
  const div = document.createElement("div");
  div.className = "floating";
  div.innerHTML = `
    <button class="fab fab-top" id="scrollTop" aria-label="Scroll to top"><i class="fa-solid fa-arrow-up"></i></button>
    <a class="fab fab-call" href="tel:${CONTACT.phone}" aria-label="Call now"><i class="fa-solid fa-phone"></i></a>
    <a class="fab fab-wa" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>`;
  document.body.appendChild(div);
}

/* ---------- Navigation behaviour ---------- */
function initNav() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
  }
}

function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 500));
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Renderers ---------- */
function renderWhyChoose() {
  const el = document.getElementById("why-grid");
  if (!el) return;
  el.innerHTML = WHY_CHOOSE.map(
    (w, i) => `
    <div class="glass why-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 80}">
      <div class="icon-badge"><i class="fa-solid ${w.icon}"></i></div>
      <h3>${w.title}</h3><p>${w.desc}</p>
    </div>`
  ).join("");
}

function renderManifesto() {
  const el = document.getElementById("manifesto-list");
  if (!el) return;
  el.innerHTML = MANIFESTO.map(
    (m, i) => `
    <div class="glass manifesto-card" data-aos="fade-up" data-aos-delay="${i * 100}">
      <span class="manifesto-num">${m.n}</span>
      <div class="gold-bar"></div>
      <h3>${m.title}</h3><p>${m.desc}</p>
    </div>`
  ).join("");
}

function renderStats() {
  document.querySelectorAll("[data-stats]").forEach((el) => {
    el.innerHTML = STATS.map(
      (s) => `
      <div class="stat" data-aos="fade-up">
        <div class="stat-num" data-count="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
        <p>${s.label}</p>
      </div>`
    ).join("");
  });
  initCounters();
}

function initCounters() {
  const nums = document.querySelectorAll(".stat-num");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || "";
        let cur = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          el.textContent = cur.toLocaleString() + suffix;
        }, 25);
        io.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  nums.forEach((n) => io.observe(n));
}

function courseCard(c) {
  const chips = c.modules.slice(0, 4).map((m) => `<span class="chip">${m}</span>`).join("");
  const more = c.modules.length > 4 ? `<span class="chip">+${c.modules.length - 4}</span>` : "";
  return `
  <div class="course-card ${c.highlight ? "highlight" : "glass"}" data-title="${c.title.toLowerCase()}" data-cat="${c.category.toLowerCase()}" data-mods="${c.modules.join(" ").toLowerCase()}" data-aos="fade-up">
    ${c.highlight ? '<span class="ribbon">NEW</span>' : ""}
    <div class="course-media">
      <img src="${c.img}" alt="${c.title}" loading="lazy" />
      <span class="duration"><i class="fa-regular fa-clock"></i> ${c.duration}</span>
      <div class="course-icon"><i class="fa-solid ${c.icon}"></i></div>
    </div>
    <h3>${c.title}</h3>
    <p>${c.short}</p>
    <div class="chips">${chips}${more}</div>
    <div class="course-actions">
      <a href="https://wa.me/${CONTACT.whatsapp}?text=I%20want%20to%20enroll%20in%20${encodeURIComponent(c.title)}" target="_blank" rel="noopener" class="btn ${c.highlight ? "btn-dark" : "btn-gold"} btn-sm">Enroll Now</a>
      <a href="products.html" class="link-more">Learn More <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  </div>`;
}

function renderCourses() {
  const grid = document.getElementById("courses-grid");
  if (!grid) return;
  const featured = grid.dataset.featured === "true";
  const list = featured ? COURSES.filter((c) => FEATURED_COURSE_IDS.includes(c.id)) : COURSES;
  grid.innerHTML = list.map(courseCard).join("");

  const search = document.getElementById("course-search");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let visible = 0;
      grid.querySelectorAll(".course-card").forEach((card) => {
        const match =
          !q ||
          card.dataset.title.includes(q) ||
          card.dataset.cat.includes(q) ||
          card.dataset.mods.includes(q);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });
      const empty = document.getElementById("no-courses");
      if (empty) empty.style.display = visible === 0 ? "block" : "none";
    });
  }
}

function renderServices() {
  const el = document.getElementById("services-grid");
  if (!el) return;
  const limit = el.dataset.limit ? +el.dataset.limit : SERVICES.length;
  el.innerHTML = SERVICES.slice(0, limit)
    .map(
      (s, i) => `
    <div class="glass service-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 70}">
      <i class="fa-solid ${s.icon} service-icon"></i>
      <h3>${s.title}</h3><p>${s.desc}</p>
    </div>`
    )
    .join("");
}

function renderPlacement() {
  const el = document.getElementById("placement-grid");
  if (!el) return;
  el.innerHTML = PLACEMENT.map(
    (p) => `<div class="glass placement-item" data-aos="zoom-in"><span class="dot"></span><p>${p}</p></div>`
  ).join("");
}

function renderTrusted() {
  const el = document.getElementById("trusted-track");
  if (!el) return;
  const items = TRUSTED.concat(TRUSTED)
    .map((t) => `<div class="trusted-item">${t}</div>`)
    .join("");
  el.innerHTML = items;
}

function renderFaqs() {
  const el = document.getElementById("faq-list");
  if (!el || typeof FAQS === "undefined") return;
  el.innerHTML = FAQS.map(
    (f, i) => `
    <div class="faq-item ${i === 0 ? "open" : ""}" data-aos="fade-up">
      <button class="faq-q" aria-expanded="${i === 0}"><span>${f.q}</span><i class="fa-solid fa-plus"></i></button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`
  ).join("");
  el.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
}

/* ---------- Forms (client-side only) ---------- */
function initForms() {
  const contact = document.getElementById("contact-form");
  if (contact) {
    contact.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contact.querySelector("#c-name");
      const email = contact.querySelector("#c-email");
      const msg = contact.querySelector("#c-message");
      let ok = true;
      ok = validate(name, name.value.trim().length >= 2, "Please enter your name") && ok;
      ok = validate(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value), "Enter a valid email") && ok;
      ok = validate(msg, msg.value.trim().length >= 5, "Message is too short") && ok;
      if (!ok) return;
      showToast("Message sent! We'll get back to you soon.");
      contact.reset();
    });
  }

  const news = document.getElementById("newsletter-form");
  if (news) {
    news.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = news.querySelector("#newsletter-email");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showToast("Please enter a valid email address", true);
        return;
      }
      showToast("Subscribed! Welcome to Divyansh AI Labs.");
      news.reset();
    });
  }
}

function validate(input, condition, message) {
  const err = input.parentElement.querySelector(".error");
  if (!condition) {
    input.classList.add("invalid");
    if (err) err.textContent = message;
    return false;
  }
  input.classList.remove("invalid");
  if (err) err.textContent = "";
  return true;
}

function showToast(message, isError) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = "toast show" + (isError ? " error" : "");
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => (toast.className = "toast"), 3500);
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- Testimonials page grid ---------- */
function renderTestimonialsGrid() {
  const el = document.getElementById("tgrid");
  if (!el || typeof TESTIMONIALS === "undefined") return;
  el.innerHTML = TESTIMONIALS.map(
    (t, i) => `
    <div class="glass tg-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
      <div class="tg-stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
      <p class="tg-text">"${t.quote}"</p>
      <div class="tg-author">
        <img src="${t.img}" alt="${t.name}" loading="lazy" />
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </div>`
  ).join("");
}

/* ---------- Gallery ---------- */
function renderGallery() {
  const el = document.getElementById("gallery-grid");
  if (!el || typeof GALLERY === "undefined") return;
  el.innerHTML = GALLERY.map(
    (g, i) => `
    <figure class="gallery-item ${g.span === "wide" ? "wide" : ""}" data-aos="zoom-in" data-aos-delay="${(i % 3) * 80}">
      <img src="${g.img}" alt="${g.title}" loading="lazy" />
      <figcaption><span>${g.title}</span></figcaption>
    </figure>`
  ).join("");
}

/* ---------- Contact info cards ---------- */
function renderContactInfo() {
  const el = document.getElementById("contact-info");
  if (!el) return;
  const items = [
    { icon: "fa-location-dot", label: "Visit Us", value: CONTACT.address },
    { icon: "fa-phone", label: "Call Us", value: CONTACT.phone, href: "tel:" + CONTACT.phone },
    { icon: "fa-envelope", label: "Email Us", value: CONTACT.email, href: "mailto:" + CONTACT.email },
    { icon: "fa-clock", label: "Working Hours", value: "Mon – Sat · 9:00 AM – 7:00 PM" },
  ];
  const cards = items
    .map(
      (it) => `
      <div class="glass info-card">
        <div class="info-icon"><i class="fa-solid ${it.icon}"></i></div>
        <small>${it.label}</small>
        ${it.href ? `<a href="${it.href}">${it.value}</a>` : `<p>${it.value}</p>`}
      </div>`
    )
    .join("");
  const map = `<div class="glass map"><iframe title="Divyansh AI Labs Location" src="${CONTACT.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>`;
  el.innerHTML = cards + (el.dataset.map === "false" ? "" : map);
}

/* ---------- Course select in contact form ---------- */
function populateCourseSelect() {
  const sel = document.getElementById("c-course");
  if (!sel) return;
  COURSES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.title;
    opt.textContent = c.title;
    sel.appendChild(opt);
  });
}
