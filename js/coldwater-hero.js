(() => {
  "use strict";

  const hero = document.querySelector("#beranda");
  if (!hero) return;
  const canvas = hero.querySelector(".coldwater-fog-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  let width = 0, height = 0, dpr = 1, raf = 0, last = 0;
  let fogMask, maskCtx, fogTexture, textureCtx, pointer = null;
  let visible = true;
  const hint = hero.querySelector(".coldwater-panel-note");
  if (hint) hint.setAttribute("aria-label", "Efek kaca berkabut aktif. Geser kursor atau sentuh area foto untuk menyeka kabut.");

  function makeFogTexture() {
    const scale = 0.35;
    const w = Math.max(320, Math.round(width * scale));
    const h = Math.max(220, Math.round(height * scale));
    fogTexture = document.createElement("canvas");
    fogTexture.width = w;
    fogTexture.height = h;
    textureCtx = fogTexture.getContext("2d");
    const image = textureCtx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const wave =
          Math.sin(x * .021 + y * .009) * .5 +
          Math.sin(y * .034 - x * .008) * .28 +
          Math.sin((x + y) * .012) * .22;
        const grain = Math.random() * .18;
        const cloud = Math.max(0, Math.min(1, .38 + wave * .35 + grain));
        image.data[i] = 211;
        image.data[i + 1] = 224;
        image.data[i + 2] = 218;
        image.data[i + 3] = Math.round(cloud * 150);
      }
    }
    textureCtx.putImageData(image, 0, 0);
    textureCtx.filter = "blur(10px)";
    textureCtx.drawImage(fogTexture, 0, 0);
    textureCtx.filter = "none";
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.round(rect.width * dpr));
    height = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    fogMask = document.createElement("canvas");
    fogMask.width = width;
    fogMask.height = height;
    maskCtx = fogMask.getContext("2d");
    maskCtx.fillStyle = "rgba(255,255,255,1)";
    maskCtx.fillRect(0, 0, width, height);
    makeFogTexture();
  }

  function erase(x, y, radius) {
    maskCtx.save();
    maskCtx.globalCompositeOperation = "destination-out";
    const gradient = maskCtx.createRadialGradient(x, y, radius * .12, x, y, radius);
    gradient.addColorStop(0, "rgba(0,0,0,1)");
    gradient.addColorStop(.72, "rgba(0,0,0,.9)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    maskCtx.fillStyle = gradient;
    maskCtx.beginPath();
    maskCtx.arc(x, y, radius, 0, Math.PI * 2);
    maskCtx.fill();
    maskCtx.restore();
  }

  function draw(now) {
    if (!visible || document.hidden) { raf = 0; return; }
    const dt = Math.min((now - last) / 1000 || 0, .05);
    last = now;

    // Condensation slowly returns after the visitor wipes the glass.
    maskCtx.save();
    maskCtx.globalCompositeOperation = "source-over";
    maskCtx.fillStyle = `rgba(255,255,255,${Math.min(.018, dt / 24)})`;
    maskCtx.fillRect(0, 0, width, height);
    maskCtx.restore();

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.filter = "blur(22px)";
    ctx.drawImage(fogTexture, 0, 0, width, height);
    ctx.filter = "none";
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(fogMask, 0, 0);
    ctx.restore();

    // Subtle condensation glints add the wet-glass quality without obscuring copy.
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = .12;
    const sheen = ctx.createLinearGradient(0, height * .12, width, height * .92);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(.48, "rgba(235,247,241,.22)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    raf = requestAnimationFrame(draw);
  }

  function pointFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * dpr,
      y: (event.clientY - rect.top) * dpr
    };
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.target.closest("a, button")) { pointer = null; return; }
    if (event.pointerType !== "mouse" && event.buttons === 0) return;
    const p = pointFromEvent(event);
    if (pointer) {
      const dx = p.x - pointer.x, dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(distance / (18 * dpr)));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        erase(pointer.x + dx * t, pointer.y + dy * t, (event.pointerType === "mouse" ? 62 : 76) * dpr);
      }
    } else {
      erase(p.x, p.y, 54 * dpr);
    }
    pointer = p;
  }, { passive: true });

  hero.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button")) return;
    pointer = pointFromEvent(event);
    erase(pointer.x, pointer.y, 62 * dpr);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { pointer = null; });

  const observer = new IntersectionObserver((entries) => {
    visible = entries.some(entry => entry.isIntersecting);
    if (visible && !document.hidden && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(draw);
    } else if ((!visible || document.hidden) && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }, { threshold: 0.01 });
  observer.observe(hero);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; }
    else if (!document.hidden && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(draw); }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); }
    }, 140);
  }, { passive: true });

  resize();
  last = performance.now();
  raf = requestAnimationFrame(draw);
})();
