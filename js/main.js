/* ==========================================================================
   Portfolio – Matilda Johansson
   Lite JavaScript för det som inte går med bara HTML och CSS:
   1. Karusellen loopar i det oändliga åt båda hållen, och bilderna glider
      lite i sidled i sina ramar när man scrollar (parallax).
   2. Filmerna står still för den som valt minskad rörelse.
   3. Mobilmenyn öppnas och stängs även i äldre webbläsare utan popover.
   Pixlarna vid hover ligger i js/pixel-hover.js.
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. Oändlig karusell
   Så funkar det: hela bildraden kopieras en gång före och en gång efter
   originalet. När man har scrollat en hel rad åt något håll hoppar
   scrollpositionen tillbaka exakt en rad. Bilderna ser likadana ut,
   så hoppet syns inte och raden tar aldrig slut.
   Scrolla med trackpad, Shift + mushjul, swipe, dra med musen eller
   piltangenterna när raden har fokus.
   -------------------------------------------------------------------------- */

(() => {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector(".carousel-track");
  const originals = Array.from(track.children);

  // Kopiorna döljs för skärmläsare, så att bilderna bara läses upp en gång
  const makeCopies = () =>
    originals.map((item) => {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("img").forEach((img) => { img.alt = ""; });
      return copy;
    });

  track.prepend(...makeCopies());
  track.append(...makeCopies());

  // Bredden på en hel rad = avståndet från första kopian till första originalet
  let rowWidth = 0;
  const measure = () => {
    rowWidth = originals[0].offsetLeft - track.children[0].offsetLeft;
  };

  // Startläge som i Figma: raden centrerad på skärmen
  // (getBoundingClientRect ger exakta mått med decimaler).
  // På mobil börjar raden med bild nummer data-mobile-start (räknat från 0),
  // som i Figmas mobildesign. Raden går då vidare in i kopiorna efter originalen.
  const center = () => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const start = isMobile ? Number(carousel.dataset.mobileStart) || 0 : 0;
    const n = originals.length;
    const first = originals[start].getBoundingClientRect();
    const last = track.children[2 * n + start - 1].getBoundingClientRect();
    const box = carousel.getBoundingClientRect();
    const visibleRow = last.right - first.left;
    const firstInTrack = first.left - box.left + carousel.scrollLeft;
    carousel.scrollLeft = firstInTrack - (box.width - visibleRow) / 2;
  };

  // Dra med musen (på touchskärmar sköter webbläsaren swipen själv)
  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  // Håll scrollpositionen inom mittenraden. Hoppet är exakt en rad.
  const wrap = () => {
    let jump = 0;
    if (carousel.scrollLeft < rowWidth * 0.5) jump = rowWidth;
    else if (carousel.scrollLeft > rowWidth * 1.5) jump = -rowWidth;
    if (jump) {
      carousel.scrollLeft += jump;
      dragStartScroll += jump;
    }
  };

  // Dragningen börjar först när musen har flyttats några pixlar. Ett vanligt
  // klick når då fram till länkar i karusellen, men ett klick efter en
  // dragning räknas inte som ett klick.
  let pressed = false;
  let justDragged = false;

  carousel.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    pressed = true;
    dragging = false;
    dragStartX = event.clientX;
    dragStartScroll = carousel.scrollLeft;
  });

  carousel.addEventListener("pointermove", (event) => {
    if (!pressed) return;
    if (!dragging && Math.abs(event.clientX - dragStartX) > 5) {
      dragging = true;
      carousel.setPointerCapture(event.pointerId);
      carousel.classList.add("is-dragging");
    }
    if (dragging) carousel.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
  });

  const stopDragging = () => {
    justDragged = dragging;
    pressed = false;
    dragging = false;
    carousel.classList.remove("is-dragging");
  };
  carousel.addEventListener("pointerup", stopDragging);
  carousel.addEventListener("pointercancel", stopDragging);

  carousel.addEventListener("click", (event) => {
    if (!justDragged) return;
    justDragged = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  // Länkar och bilder i karusellen ska inte gå att dra ut som filer
  carousel.addEventListener("dragstart", (event) => event.preventDefault());

  carousel.addEventListener("scroll", wrap, { passive: true });

  // Bilderna har fasta storlekar, men raden kan ändras vid brytpunkten för mobil
  window.addEventListener("resize", () => {
    measure();
    wrap();
  });

  measure();
  center();


  /* ------------------------------------------------------------------------
     Parallax: bilden glider lite i sidled i sin ram när man scrollar.
     Ju längre från skärmens mitt en ram är, desto mer har bilden flyttats.
     Det märks mest när man scrollar karusellen i sidled, men bilderna glider
     också lite när man scrollar sidan uppåt och nedåt.
     Hur långt bilden kan glida styrs av --parallax-room i CSS.
     ------------------------------------------------------------------------ */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) return;

  const images = Array.from(carousel.querySelectorAll(".carousel-frame img"));
  const clamp = (value) => Math.max(-1, Math.min(1, value));
  let room = 0;
  let queued = false;

  const readRoom = () => {
    room = parseFloat(getComputedStyle(carousel).getPropertyValue("--parallax-room")) || 0;
  };

  const updateParallax = () => {
    queued = false;
    const viewWidth = window.innerWidth;
    const viewHeight = window.innerHeight;

    // Var karusellen är på väg genom fönstret i höjdled: -1 (ovanför) till 1 (nedanför)
    const box = carousel.getBoundingClientRect();
    const vertical = clamp((box.top + box.height / 2 - viewHeight / 2) / (viewHeight / 2 + box.height / 2));

    images.forEach((img) => {
      const frame = img.parentElement.getBoundingClientRect();
      if (frame.right < 0 || frame.left > viewWidth) return; // utanför skärmen

      // Var ramen är i sidled: -1 (vänster kant) till 1 (höger kant)
      const horizontal = clamp((frame.left + frame.width / 2 - viewWidth / 2) / (viewWidth / 2 + frame.width / 2));
      const shift = (-horizontal * 0.75 + vertical * 0.25) * room;
      img.style.setProperty("--parallax-x", `${shift.toFixed(2)}px`);
    });
  };

  const queueParallax = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateParallax);
  };

  carousel.addEventListener("scroll", queueParallax, { passive: true });
  window.addEventListener("scroll", queueParallax, { passive: true });
  window.addEventListener("resize", () => {
    readRoom();
    queueParallax();
  });

  readRoom();
  updateParallax();
})();


/* --------------------------------------------------------------------------
   2. Filmer och minskad rörelse
   -------------------------------------------------------------------------- */

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reduceMotion.matches) return;

  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
  });
})();


/* --------------------------------------------------------------------------
   3. Mobilmenyn i äldre webbläsare
   Menyn använder HTML:s popover. Webbläsare som inte har popover (till
   exempel Safari före iOS 17) får samma öppna/stäng med en klass i stället.
   -------------------------------------------------------------------------- */

(() => {
  if (HTMLElement.prototype.hasOwnProperty("popover")) return;
  const menu = document.getElementById("mobile-menu");
  if (!menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  document.querySelectorAll("[popovertarget='mobile-menu']").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("popovertargetaction");
      setOpen(action === "hide" ? false : !menu.classList.contains("is-open"));
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();
