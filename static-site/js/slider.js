/* ============================================================
   Divyansh AI Labs — Testimonial slider
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("testimonial-slider");
  if (!root || typeof TESTIMONIALS === "undefined") return;

  let index = 0;

  const track = document.createElement("div");
  track.className = "t-track";
  root.appendChild(track);

  const dotsWrap = document.getElementById("t-dots");

  function render() {
    const t = TESTIMONIALS[index];
    track.innerHTML = `
      <div class="glass t-card fade-in">
        <i class="fa-solid fa-quote-left t-quote"></i>
        <div class="t-stars">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
        <p class="t-text">"${t.quote}"</p>
        <div class="t-author">
          <img src="${t.img}" alt="${t.name}" loading="lazy" />
          <div><strong>${t.name}</strong><span>${t.role}</span></div>
        </div>
      </div>`;
    if (dotsWrap) {
      dotsWrap.innerHTML = TESTIMONIALS.map(
        (_, i) => `<button class="t-dot ${i === index ? "active" : ""}" data-i="${i}" aria-label="Testimonial ${i + 1}"></button>`
      ).join("");
      dotsWrap.querySelectorAll(".t-dot").forEach((d) =>
        d.addEventListener("click", () => { index = +d.dataset.i; render(); })
      );
    }
  }

  function go(dir) {
    index = (index + dir + TESTIMONIALS.length) % TESTIMONIALS.length;
    render();
  }

  const prev = document.getElementById("t-prev");
  const next = document.getElementById("t-next");
  if (prev) prev.addEventListener("click", () => go(-1));
  if (next) next.addEventListener("click", () => go(1));

  // Auto-play
  setInterval(() => go(1), 6000);

  render();
});
