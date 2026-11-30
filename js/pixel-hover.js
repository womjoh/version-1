/* ==========================================================================
   Pixlar vid hover i karusellen (startsidan)
   När musen kommer in över en bild i karusellen blir bilden till stora,
   tydliga pixlar i fyra snabba steg (fint → grovt) och textrutan visas
   (CSS). När musen lämnar bilden går det baklänges tillbaka till fotot.
   Pixlarna har bildens egna färger.

   Så funkar det: bilden ritas förminskad i en liten canvas (en pixel per
   block) och förstoras sedan utan utjämning i en canvas ovanpå bilden.
   Ingen pixeldata läses, så det fungerar även när sidan öppnas direkt
   från mappen.

   Textrutan följer pixlarna: den får en bredd och höjd i hela block och
   rutnätet läggs så att rutans kanter hamnar exakt på blockens kanter.
   Blocken är kvadratiska, och vid bildens kanter kan de vara avskurna.
   ========================================================================== */

(() => {
  const carousel = document.querySelector('[data-carousel][data-hover="pixels"]');
  if (!carousel) return;

  // Kopiorna som main.js gör för loopen ska inte gå att tabba till
  carousel.querySelectorAll('[aria-hidden="true"] a').forEach((link) => {
    link.tabIndex = -1;
  });

  // Touchskärmar har ingen hover – där syns textrutan alltid (CSS) och inga pixlar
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
    const label = frame.querySelector(".carousel-label");
    const canvas = document.createElement("canvas");
    canvas.className = "carousel-pixels";
    canvas.setAttribute("aria-hidden", "true");
    frame.insertBefore(canvas, label); // textrutan ligger överst

    const small = document.createElement("canvas");
    card = {
      frame, img, label, canvas, small,
      ctx: canvas.getContext("2d"),
      smallCtx: small.getContext("2d"),
      grid: { x: 0, y: 0 }, // en punkt där blockens kanter ska gå
      level: -1,             // -1 = foto, 0–3 = pixelsteg
      target: -1,
      timer: 0,
    };
    cards.set(link, card);
    return card;
  };

  // Ge textrutan en storlek i hela block, centrerad i ramen, och lägg
  // rutnätet så att rutans hörn hamnar på blockens kanter.
  const fitLabel = (card, block) => {
    const { frame, label } = card;
    const frameW = frame.clientWidth;
    const frameH = frame.clientHeight;
    if (!label) {
      card.grid = { x: frameW / 2, y: frameH / 2 };
      return;
    }

    // Rutans naturliga storlek, utan minsta bredd från CSS
    label.style.width = "";
    label.style.height = "";
    label.style.minWidth = "0px";
    const naturalW = label.offsetWidth;
    const naturalH = label.offsetHeight;

    // Minsta bredd som i Figma (--label-min, t.ex. 50 % av den stående bilden)
    const minShare = parseFloat(getComputedStyle(label.closest(".carousel-item")).getPropertyValue("--label-min")) || 0;
    const minBlocks = Math.round((frameW * minShare) / 100 / block);

    const cols = Math.max(1, minBlocks, Math.ceil((naturalW - 0.5) / block));
    const rows = Math.max(1, Math.ceil((naturalH - 0.5) / block));
    label.style.width = `${cols * block}px`;
    label.style.height = `${rows * block}px`;

    card.grid = { x: (frameW - cols * block) / 2, y: (frameH - rows * block) / 2 };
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

    // Rutnätet börjar till vänster om och ovanför ramen, så att en
    // blockkant går genom textrutans hörn (card.grid)
    const ox = card.grid.x - Math.ceil(card.grid.x / block) * block;
    const oy = card.grid.y - Math.ceil(card.grid.y / block) * block;
    const cols = Math.max(1, Math.ceil((frameBox.width - ox) / block));
    const rows = Math.max(1, Math.ceil((frameBox.height - oy) / block));

    card.small.width = cols;
    card.small.height = rows;
    card.smallCtx.imageSmoothingEnabled = true;
    card.smallCtx.imageSmoothingQuality = "high";
    card.smallCtx.filter = "saturate(1.2) contrast(1.05)"; // lite klarare färger
    card.smallCtx.clearRect(0, 0, cols, rows);
    card.smallCtx.drawImage(card.img, (dx - ox) / block, (dy - oy) / block, dw / block, dh / block);

    card.ctx.imageSmoothingEnabled = false;
    card.ctx.clearRect(0, 0, width, height);
    card.ctx.drawImage(card.small, 0, 0, cols, rows, ox * dpr, oy * dpr, cols * block * dpr, rows * block * dpr);
  };

  // Stega mot pixlar (in) eller tillbaka till foto (ut)
  const go = (link, toPixels) => {
    const card = setup(link);
    if (toPixels) fitLabel(card, STEPS[STEPS.length - 1] * carouselScale());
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
