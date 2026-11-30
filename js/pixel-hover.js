/* ==========================================================================
   Test: pixlar vid hover (index-pixlar.html)
   När musen kommer in över en bild i karusellen blir bilden till stora,
   tydliga pixlar i fyra snabba steg (fint → grovt). När musen lämnar bilden
   går det baklänges tillbaka till fotot. Pixlarna har bildens egna färger.

   Så funkar det: bilden ritas förminskad i en liten canvas (en pixel per
   block) och förstoras sedan utan utjämning i en canvas ovanpå bilden.
   Ingen pixeldata läses, så det fungerar även när sidan öppnas direkt
   från mappen.
   ========================================================================== */

(() => {
  const carousel = document.querySelector('[data-carousel][data-hover="pixels"]');
  if (!carousel) return;

  // Kopiorna som main.js gör för loopen ska inte gå att tabba till
  carousel.querySelectorAll('[aria-hidden="true"] a').forEach((link) => {
    link.tabIndex = -1;
  });

  // Touchskärmar har ingen hover – där syns namnet alltid (CSS) och inga pixlar
  if (!window.matchMedia("(hover: hover)").matches) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Blockstorlek i px för varje steg. Sista steget är de stora pixlarna.
  const STEPS = reduceMotion ? [40] : [6, 12, 22, 40];
  const STEP_TIME = 55; // millisekunder per steg

  const carouselScale = () =>
    parseFloat(getComputedStyle(carousel).getPropertyValue("--carousel-scale")) || 1;

  const cards = new WeakMap();

  // Skapa canvasen första gången man hovrar över en bild
  const setup = (link) => {
    let card = cards.get(link);
    if (card) return card;

    const frame = link.querySelector(".carousel-frame");
    const img = frame.querySelector("img");
    const canvas = document.createElement("canvas");
    canvas.className = "carousel-pixels";
    canvas.setAttribute("aria-hidden", "true");
    frame.insertBefore(canvas, frame.querySelector(".carousel-pin"));

    const small = document.createElement("canvas");
    card = {
      frame, img, canvas, small,
      ctx: canvas.getContext("2d"),
      smallCtx: small.getContext("2d"),
      level: -1,   // -1 = foto, 0–3 = pixelsteg
      target: -1,
      timer: 0,
    };
    cards.set(link, card);
    return card;
  };

  // Rita bilden som pixlar med en viss blockstorlek
  const draw = (card, block) => {
    const frameBox = card.frame.getBoundingClientRect();
    const imgBox = card.img.getBoundingClientRect(); // inkluderar parallax
    if (!frameBox.width || !card.img.naturalWidth) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(frameBox.width * dpr);
    const height = Math.round(frameBox.height * dpr);
    if (card.canvas.width !== width || card.canvas.height !== height) {
      card.canvas.width = width;
      card.canvas.height = height;
    }

    // Var fotot ligger i ramen (object-fit: cover, centrerat)
    const iw = card.img.naturalWidth;
    const ih = card.img.naturalHeight;
    const k = Math.max(imgBox.width / iw, imgBox.height / ih);
    const dw = iw * k;
    const dh = ih * k;
    const dx = imgBox.left + (imgBox.width - dw) / 2 - frameBox.left;
    const dy = imgBox.top + (imgBox.height - dh) / 2 - frameBox.top;

    // Jämnt antal hela block i bredd och höjd, så att rutnätet går jämnt ut
    const cols = Math.max(1, Math.round(frameBox.width / block));
    const rows = Math.max(1, Math.round(frameBox.height / block));
    const bx = frameBox.width / cols;
    const by = frameBox.height / rows;

    card.small.width = cols;
    card.small.height = rows;
    card.smallCtx.imageSmoothingEnabled = true;
    card.smallCtx.imageSmoothingQuality = "high";
    card.smallCtx.filter = "saturate(1.2) contrast(1.05)"; // lite klarare färger
    card.smallCtx.clearRect(0, 0, cols, rows);
    card.smallCtx.drawImage(card.img, dx / bx, dy / by, dw / bx, dh / by);

    card.ctx.imageSmoothingEnabled = false;
    card.ctx.clearRect(0, 0, width, height);
    card.ctx.drawImage(card.small, 0, 0, cols, rows, 0, 0, width, height);
  };

  // Stega mot pixlar (in) eller tillbaka till foto (ut)
  const go = (link, toPixels) => {
    const card = setup(link);
    card.target = toPixels ? STEPS.length - 1 : -1;
    if (card.timer) return; // pågår redan – den nya riktningen tas med

    const tick = () => {
      if (card.level === card.target) {
        card.timer = 0;
        return;
      }
      card.level += card.level < card.target ? 1 : -1;
      if (card.level >= 0) {
        draw(card, STEPS[card.level] * carouselScale());
        card.canvas.classList.add("is-visible");
      } else {
        card.canvas.classList.remove("is-visible");
      }
      card.timer = setTimeout(tick, STEP_TIME);
    };
    tick();
  };

  carousel.querySelectorAll(".carousel-link").forEach((link) => {
    link.addEventListener("mouseenter", () => go(link, true));
    link.addEventListener("mouseleave", () => go(link, false));
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) go(link, true);
    });
    link.addEventListener("blur", () => go(link, false));
  });
})();
