
(() => {
  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const coarsePointer = window.matchMedia(
    "(pointer: coarse)"
  ).matches;

  /* =========================================================
     1. PARTICLE PORTRAIT
     Membentuk gambar interior mobil dari titik cahaya.
  ========================================================= */

  function initParticles() {
    const canvas = document.querySelector(".carent-particle-canvas");
    const img = document.querySelector(".particle-source-image");

    if (!canvas || !img) {
      console.warn("[Carent] Particle elements tidak ditemukan.");
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });

    if (!ctx) return;

    let dots = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let active = false;
    let lastTime = 0;

    const mouse = { x: -9999, y: -9999 };

    function buildParticles() {
      if (!img.naturalWidth || !img.naturalHeight) return;

      const rect = canvas.getBoundingClientRect();

      if (rect.width < 2 || rect.height < 2) return;

      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = canvas.width = Math.round(rect.width * dpr);
      height = canvas.height = Math.round(rect.height * dpr);

      const sample = document.createElement("canvas");

      const sampleWidth = 280;
      const sampleHeight = Math.round(
        sampleWidth * img.naturalHeight / img.naturalWidth
      );

      sample.width = sampleWidth;
      sample.height = sampleHeight;

      const sampleCtx = sample.getContext("2d", {
        willReadFrequently: true
      });

      sampleCtx.drawImage(
        img,
        0,
        0,
        sampleWidth,
        sampleHeight
      );

      let pixels;

      try {
        pixels = sampleCtx.getImageData(
          0,
          0,
          sampleWidth,
          sampleHeight
        ).data;
      } catch (error) {
        console.error("[Carent] Tidak dapat membaca pixel gambar:", error);
        return;
      }

      const scale = Math.min(
        width / sampleWidth,
        height / sampleHeight
      );

      const offsetX = (width - sampleWidth * scale) / 2;
      const offsetY = (height - sampleHeight * scale) / 2;

      const stride = 2;

      dots = [];

      for (let y = 0; y < sampleHeight; y += stride) {
        for (let x = 0; x < sampleWidth; x += stride) {
          const index = (y * sampleWidth + x) * 4;

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const brightness = (r + g + b) / 3;

          if (brightness < 22) continue;

          const gold = r > g * 0.92 && r > b * 1.2;

          const px = offsetX + x * scale;
          const py = offsetY + y * scale;

          dots.push({
            x: px,
            y: py,
            originX: px,
            originY: py,
            vx: 0,
            vy: 0,

            size: (gold ? 1.2 : 0.9) + Math.random() * 1.1,

            alpha: Math.min(
              0.95,
              0.3 + brightness / 330
            ),

            color: gold
              ? "255,216,75"
              : g > r
                ? "85,255,105"
                : "170,235,165",

            phase: Math.random() * Math.PI * 2,
            drift: 0.3 + Math.random() * 0.8
          });
        }
      }

      console.info(
        "[Carent] Particle Portrait berhasil dibuat:",
        dots.length,
        "particles"
      );
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);

      for (const p of dots) {
        ctx.beginPath();

        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;

        ctx.arc(
          p.originX,
          p.originY,
          p.size * dpr,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    }

    function draw(now) {
      raf = 0;

      if (!active || document.hidden) return;

      const delta = Math.min(
        (now - lastTime) / 16.67 || 1,
        2
      );

      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const time = now * 0.00055;

      for (const p of dots) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.hypot(dx, dy);

        // Interaksi partikel dengan pointer.
        if (distance < 90 * dpr) {
          const force = (1 - distance / (90 * dpr)) * 0.8;

          p.vx += (dx / (distance || 1)) * force;
          p.vy += (dy / (distance || 1)) * force;
        }

        // Gerakan partikel kembali ke posisi asal.
        const targetX =
          p.originX + Math.sin(time + p.phase) * p.drift * dpr;

        const targetY =
          p.originY +
          Math.cos(time * 0.8 + p.phase) * p.drift * dpr;

        p.vx += (targetX - p.x) * 0.018 * delta;
        p.vy += (targetY - p.y) * 0.018 * delta;

        p.vx *= 0.91;
        p.vy *= 0.91;

        p.x += p.vx * delta;
        p.y += p.vy * delta;

        // Efek cahaya berdenyut.
        const pulse =
          0.78 + Math.sin(time * 2.3 + p.phase) * 0.18;

        ctx.beginPath();

        ctx.fillStyle = `rgba(${p.color},${p.alpha * pulse})`;

        ctx.arc(
          p.x,
          p.y,
          p.size * dpr,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    function start() {
      if (
        raf ||
        !active ||
        document.hidden ||
        reducedMotion
      ) return;

      lastTime = performance.now();

      raf = requestAnimationFrame(draw);
    }

    function stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    function render() {
      buildParticles();

      if (reducedMotion) {
        drawStatic();
      } else {
        start();
      }
    }

    function onImageReady() {
      render();
    }

    if (img.complete && img.naturalWidth > 0) {
      onImageReady();
    } else {
      img.addEventListener("load", onImageReady, {
        once: true
      });

      img.addEventListener("error", () => {
        console.error(
          "[Carent] Gambar Particle gagal dimuat:",
          img.src
        );
      }, { once: true });
    }

    canvas.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = (event.clientX - rect.left) * dpr;
      mouse.y = (event.clientY - rect.top) * dpr;
    }, { passive: true });

    canvas.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const observer = new IntersectionObserver((entries) => {
      active = entries.some(entry => entry.isIntersecting);

      if (active) {
        if (reducedMotion) {
          drawStatic();
        } else {
          start();
        }
      } else {
        stop();
      }
    }, {
      threshold: 0.05
    });

    observer.observe(canvas);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop();
      } else if (active) {
        start();
      }
    });

    let resizeTimer;

    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(() => {
        render();
      }, 150);
    }, { passive: true });
  }


  /* =========================================================
     2. PARALLAX SCROLLING
     Menggerakkan beberapa layer dengan kecepatan berbeda.
  ========================================================= */

  function initParallax() {
    const section = document.querySelector("#perjalanan");

    if (!section || reducedMotion) return;

    const scene = section.querySelector(
      ".carent-parallax-scene"
    );

    const layers = [
      ...section.querySelectorAll(".parallax-layer")
    ];

    if (!scene || !layers.length) {
      console.warn("[Carent] Elemen Parallax tidak ditemukan.");
      return;
    }

    let raf = 0;
    let active = false;

    const speeds = [0.12, 0.27, 0.45];

    function update() {
      raf = 0;

      if (!active) return;

      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewport - rect.top) / (viewport + rect.height)
        )
      );

      const movement = (progress - 0.5) * 2;

      layers.forEach((layer, index) => {
        const speed = speeds[index] || 0.3;

        const y = movement * speed * 150;
        const scale = 1.12 + index * 0.025;

        layer.style.transform =
          `translate3d(0, ${y}px, 0) scale(${scale})`;
      });
    }

    function requestUpdate() {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      active = entries.some(entry => entry.isIntersecting);

      if (active) {
        requestUpdate();
      }
    }, {
      rootMargin: "150px 0px"
    });

    observer.observe(section);

    window.addEventListener("scroll", requestUpdate, {
      passive: true
    });

    window.addEventListener("resize", requestUpdate, {
      passive: true
    });

    console.info("[Carent] Parallax Scrolling aktif.");
  }


  /* =========================================================
     3. VELOCITY SKEW
     Background mengikuti kecepatan scroll.
     Konten teks dan kartu tidak ikut miring.
  ========================================================= */

  function initVelocity() {
    const section = document.querySelector(
      ".velocity-section"
    );

    const layer = section?.querySelector(
      ".velocity-art-layer"
    );

    if (!layer || reducedMotion || coarsePointer) return;

    let active = false;
    let raf = 0;

    let lastY = window.scrollY;
    let lastTime = performance.now();

    let velocity = 0;
    let angle = 0;

    function tick(now) {
      raf = 0;

      if (!active) return;

      const currentY = window.scrollY;

      const deltaTime = Math.max(
        8,
        now - lastTime
      );

      const instantVelocity =
        ((currentY - lastY) / deltaTime) * 16.67;

      velocity += (instantVelocity - velocity) * 0.42;

      const targetAngle = Math.max(
        -5.5,
        Math.min(5.5, velocity * 0.22)
      );

      angle += (targetAngle - angle) * 0.16;

      layer.style.transform =
        `translate3d(0,0,0) skewY(${angle}deg) scale(${1 + Math.min(0.025, Math.abs(angle) * 0.003)})`;

      lastY = currentY;
      lastTime = now;

      if (
        Math.abs(angle) > 0.025 ||
        Math.abs(velocity) > 0.04
      ) {
        raf = requestAnimationFrame(tick);
      }
    }

    function onScroll() {
      if (active && !raf) {
        raf = requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      active = entries.some(entry => entry.isIntersecting);

      if (active) {
        lastY = window.scrollY;
        lastTime = performance.now();

        onScroll();
      } else {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }

        angle = 0;
        velocity = 0;

        layer.style.transform = "none";
      }
    }, {
      rootMargin: "80px 0px"
    });

    observer.observe(section);

    window.addEventListener("scroll", onScroll, {
      passive: true
    });

    console.info("[Carent] Velocity Skew aktif.");
  }


  /* =========================================================
     INITIALIZATION
  ========================================================= */

  function init() {
    initParticles();
    initParallax();
    initVelocity();

    console.info("[Carent] Semua motion effects telah diinisialisasi.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }

})();
