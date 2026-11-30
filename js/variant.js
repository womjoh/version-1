/* ==========================================================================
   Variant: pixlar och färg (testsida – variant.html)
   1. Fjällbilden blir till pixlar där musen eller fingret rör sig, och
      börjar i pixlar när sidan laddas.
   2. Bakgrunden tonar över till färgen för den sektion som är mitt på skärmen.
   3. Filter i översikten (All / Digital / Physical).
   ========================================================================== */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* --------------------------------------------------------------------------
   1. Fjällbild som blir till pixlar
   Bilden ritas förminskad i en liten canvas (en pixel per block). Där musen
   eller fingret rör sig ritas de blocken förstorade, utan utjämning, ovanpå
   fotot – så blocken får bildens egna färger. Varje block bleknar bort efter
   en stund. Ingen pixeldata läses, så det fungerar även när sidan öppnas
   direkt från mappen.
   -------------------------------------------------------------------------- */

(() => {
  const hero = document.querySelector(".hero");
  const photo = hero && hero.querySelector(".hero-photo");
  const canvas = hero && hero.querySelector(".hero-pixels");
  if (!hero || !photo || !canvas || reduceMotion) return; // vid minskad rörelse: bara fotot

  const ctx = canvas.getContext("2d");
  const small = document.createElement("canvas");
  const smallCtx = small.getContext("2d");

  const FADE = 1.9;       // sekunder innan ett block har löst upp sig helt
  const RADIUS = 3;       // hur många block runt muspekaren som blir pixlar
  const FOCUS = { x: 0.5, y: 0.62 }; // samma som object-position i CSS

  let cell = 32, cols = 0, rows = 0, dpr = 1;
  let life = new Float32Array(0);
  let running = false;
  let last = 0;

  const layout = (withIntro) => {
    const box = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.width * dpr);
    canvas.height = Math.round(box.height * dpr);

    // Blockstorlek: ungefär 2,6 % av bredden, mellan 18 och 40 px
    cell = Math.max(18, Math.min(40, box.width * 0.026));
    cols = Math.ceil(box.width / cell);
    rows = Math.ceil(box.height / cell);

    // Rita fotot förminskat med samma beskärning som object-fit: cover
    small.width = cols;
    small.height = rows;
    const scale = Math.max(box.width / photo.naturalWidth, box.height / photo.naturalHeight);
    const w = photo.naturalWidth * scale;
    const h = photo.naturalHeight * scale;
    const x = (box.width - w) * FOCUS.x;
    const y = (box.height - h) * FOCUS.y;
    smallCtx.imageSmoothingEnabled = true;
    smallCtx.imageSmoothingQuality = "high";
    smallCtx.clearRect(0, 0, cols, rows);
    smallCtx.drawImage(photo, x / cell, y / cell, w / cell, h / cell);

    life = new Float32Array(cols * rows);

    // Intro: hela bilden börjar i pixlar och klarnar i slumpvis ordning
    if (withIntro) {
      for (let i = 0; i < life.length; i++) life[i] = 1 + Math.random() * 0.9;
      start();
    }
  };

  // Gör blocken runt en punkt till pixlar. Kanten är lite ojämn, som en pensel.
  const touch = (clientX, clientY) => {
    if (!cols) return;
    const box = hero.getBoundingClientRect();
    const cx = (clientX - box.left) / cell;
    const cy = (clientY - box.top) / cell;
    const r = Math.ceil(RADIUS);
    for (let row = Math.floor(cy) - r; row <= Math.floor(cy) + r; row++) {
      if (row < 0 || row >= rows) continue;
      for (let col = Math.floor(cx) - r; col <= Math.floor(cx) + r; col++) {
        if (col < 0 || col >= cols) continue;
        const d = Math.hypot(col + 0.5 - cx, row + 0.5 - cy);
        if (d > RADIUS * (0.7 + Math.random() * 0.4)) continue;
        const i = row * cols + col;
        life[i] = Math.max(life[i], 1.15 - (d / RADIUS) * 0.35);
      }
    }
    start();
  };

  const draw = (time) => {
    const dt = Math.min(0.05, (time - last) / 1000 || 0);
    last = time;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    const size = cell * dpr;
    let alive = false;

    for (let i = 0; i < life.length; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt / FADE;
      if (life[i] <= 0) continue;
      alive = true;
      const col = i % cols;
      const row = (i - col) / cols;
      const a = Math.min(1, life[i]);
      ctx.globalAlpha = a * a * (3 - 2 * a); // mjuk avtoning
      ctx.drawImage(small, col, row, 1, 1, Math.floor(col * size), Math.floor(row * size), Math.ceil(size) + 1, Math.ceil(size) + 1);
    }
    ctx.globalAlpha = 1;

    if (alive) requestAnimationFrame(draw);
    else running = false;
  };

  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(draw);
  };

  // Mus och penna
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "touch") touch(event.clientX, event.clientY);
  });

  // Finger: följer även medan sidan scrollar
  const onTouch = (event) => {
    for (const t of event.touches) touch(t.clientX, t.clientY);
  };
  hero.addEventListener("touchstart", onTouch, { passive: true });
  hero.addEventListener("touchmove", onTouch, { passive: true });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => layout(false), 150);
  });

  const ready = photo.decode ? photo.decode() : Promise.resolve();
  ready.catch(() => {}).then(() => {
    if (photo.naturalWidth) layout(true);
  });
})();


/* --------------------------------------------------------------------------
   2. Färg som berättar
   Den sektion som korsar skärmens mittlinje bestämmer sidans färg.
   -------------------------------------------------------------------------- */

(() => {
  const sections = document.querySelectorAll("[data-theme]");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const root = document.documentElement;
  const body = document.body;

  const apply = (section) => {
    const style = getComputedStyle(section);
    body.style.setProperty("--page-bg", style.getPropertyValue("--theme-bg").trim());
    body.style.setProperty("--page-fg", style.getPropertyValue("--theme-fg").trim());
    body.style.setProperty("--page-muted", style.getPropertyValue("--theme-muted").trim());
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) apply(entry.target);
    });
  }, { rootMargin: "-50% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));

  // Startfärg innan observern hunnit svara, sedan slås övergångarna på
  apply(sections[0]);
  root.classList.add("has-color-scroll");
})();


/* --------------------------------------------------------------------------
   3. Filter i översikten
   -------------------------------------------------------------------------- */

(() => {
  const buttons = document.querySelectorAll(".index-filter");
  const items = document.querySelectorAll(".index-item");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      items.forEach((item) => {
        const tags = item.dataset.tags.split(" ");
        item.hidden = filter !== "all" && !tags.includes(filter);
      });
    });
  });
})();
