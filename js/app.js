(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  const PAGE_META = {
    beranda: { file: 'index.html', label: 'Beranda' },
    tentang: { file: 'tentang.html', label: 'Tentang Perusahaan' },
    layanan: { file: 'layanan.html', label: 'Produk & Layanan' },
    legalitas: { file: 'legalitas.html', label: 'Legalitas' },
    mitra: { file: 'mitra.html', label: 'Gabung Jadi Mitra' },
    roadmap: { file: 'roadmap.html', label: 'Roadmap' },
    berita: { file: 'berita.html', label: 'Berita & Informasi' },
    kontak: { file: 'kontak.html', label: 'Kontak' },
  };

  const ECOSYSTEM_LAYERS = [
    {
      name: 'Pelanggan (Customer)',
      detail:
        'Pelanggan tidak lagi menghadapi transaksi informal yang minim kepastian informasi atau risiko penipuan. Seluruh pencarian unit, ketentuan sewa, dan pembayaran berlangsung melalui aplikasi.',
      points: [
        'Pencarian sewa harian, berbasis jam, atau dengan layanan pengemudi',
        'Harga terlihat jelas di aplikasi sebelum pesanan dikonfirmasi',
        'Pembayaran aman dan terdokumentasi di dalam sistem platform',
      ],
    },
    {
      name: 'Platform Digital Carent',
      detail:
        'Sebagai pihak ketiga (aplikator), Carent mengelola tata kelola transaksi, dokumentasi digital, standar pelayanan, dan skema komisi dari setiap pesanan yang berhasil.',
      points: [
        'Tidak memiliki maupun mengoperasikan armada kendaraan secara langsung',
        'Memfasilitasi pencarian, pemesanan, pembayaran, pelacakan, dan dukungan pelanggan',
        'Beroperasi resmi di bawah NIB 0306260079236 dan SK AHU Kemenkum RI',
      ],
    },
    {
      name: 'Mitra Rental & UMKM',
      detail:
        'Mitra rental memperoleh kanal pemasaran digital dan aliran pesanan terstruktur untuk memperluas jangkauan pasar tanpa harus membangun sistem aplikasi mandiri.',
      points: [
        'Menerima pesanan digital yang terjadwal langsung dari Aplikasi Mitra',
        'Menetapkan harga sewa berdasarkan jenis unit dan durasi pemakaian',
        'Pengembangan kemitraan berkelanjutan untuk rental skala kecil hingga besar',
      ],
    },
  ];

  // Condensed from 10 pillars into 5 cohesive pillars preserving all original meaning
  const ADVANTAGE_PILLARS = [
    {
      num: '01',
      title: 'Badan Hukum Sah & Identitas Profesional',
      desc: 'Beroperasi secara resmi di bawah PT Dwide Cipta Digital dengan identitas merek profesional yang menjamin kepastian hukum bagi mitra dan pelanggan.',
    },
    {
      num: '02',
      title: 'Marketplace Digital 24/7 yang Terstruktur',
      desc: 'Sistem aplikasi yang mudah diakses kapan saja dengan alur pemesanan terstruktur dan terdokumentasi secara digital.',
    },
    {
      num: '03',
      title: 'Harga Transparan & Transaksi Lebih Aman',
      desc: 'Tarif sewa fleksibel, kompetitif, dan tampil jelas di awal untuk menggantikan risiko transaksi konvensional yang tidak terintegrasi sistem.',
    },
    {
      num: '04',
      title: 'Kenyamanan Pelanggan & Pemberdayaan Mitra UMKM',
      desc: 'Mengutamakan kepentingan pelanggan sekaligus mendorong digitalisasi usaha rental mobil skala kecil, menengah, hingga besar.',
    },
    {
      num: '05',
      title: 'Kemitraan Berkelanjutan & Jangkauan Pasar Luas',
      desc: 'Berfokus pada pertumbuhan kemitraan jangka panjang seiring meningkatnya kebutuhan layanan transportasi digital.',
    },
  ];

  const NEWS_ITEMS = [
    {
      id: 'legalitas-pt',
      category: 'legalitas',
      categoryLabel: 'Legalitas',
      date: 'Juni 2026',
      title: 'Legalitas Resmi PT Dwide Cipta Digital: SK AHU dan NIB Terbit',
      summary:
        'Carent beroperasi di bawah payung hukum PT Dwide Cipta Digital yang telah mengantongi SK Pengesahan Kemenkum RI dan NIB 0306260079236.',
      paragraphs: [
        'PT Dwide Cipta Digital sebagai pengelola platform marketplace digital Carent telah memperoleh Surat Keputusan Pengesahan Badan Hukum Perseroan Terbatas Nomor AHU-0039302.AH.01.01.TAHUN 2026 pada 19 Mei 2026 berdasarkan Akta No. 20 oleh Notaris Salmah Mahri, S.H., M.Kn.',
        'Selanjutnya pada 3 Juni 2026, Kementerian Investasi/BKPM menerbitkan Nomor Induk Berusaha (NIB) 0306260079236 dengan kedudukan kantor di Kota Pekanbaru, Provinsi Riau.',
        'Keabsahan badan hukum ini menjadi fondasi tata kelola transaksi, perlindungan data, dan kemitraan yang aman bagi seluruh mitra rental maupun pelanggan.',
      ],
    },
    {
      id: 'ekosistem-aplikator',
      category: 'ekosistem',
      categoryLabel: 'Ekosistem',
      date: 'Desember 2026',
      title: 'Peran Carent sebagai Aplikator Penghubung Mitra Rental dan Pelanggan',
      summary:
        'Carent tidak memiliki armada kendaraan sendiri, melainkan menyediakan sistem marketplace berbasis komisi dengan tiga layanan resmi.',
      paragraphs: [
        'Sebagai perusahaan berbasis platform (platform company), Carent memfokuskan pengembangan pada sistem pencarian, pemesanan, pembayaran, dan pelacakan layanan transportasi roda empat.',
        'Tiga layanan resmi yang difasilitasi melalui aplikasi meliputi sewa kendaraan harian, sewa kendaraan per jam, serta layanan penyediaan pengemudi (driver service).',
        'Harga sewa ditetapkan langsung oleh mitra rental sesuai unit dan durasi, sehingga pelanggan dapat melihat tarif secara transparan di dalam aplikasi sebelum melakukan pemesanan.',
      ],
    },
    {
      id: 'panduan-mitra',
      category: 'kemitraan',
      categoryLabel: 'Kemitraan',
      date: 'Desember 2026',
      title: 'Alur Pendaftaran Mitra Rental dan UMKM melalui Admin Resmi Carent',
      summary:
        'Pemilik armada rental dapat mendaftar lewat WhatsApp Admin Mitra untuk mendapatkan formulir verifikasi dan akun login Aplikasi Mitra.',
      paragraphs: [
        'Untuk menjaga kualitas kendaraan modern yang terawat dan aman bagi penumpang, setiap calon mitra melewati proses verifikasi langsung bersama tim Carent.',
        'Calon mitra cukup menghubungi Admin Mitra melalui tombol WhatsApp pada halaman Gabung Jadi Mitra. Admin akan mengirimkan formulir pendaftaran yang perlu dilengkapi beserta data kendaraan.',
        'Setelah verifikasi selesai, tim Carent mengirimkan email dan kata sandi login Aplikasi Mitra agar mitra dapat langsung menerima pesanan secara digital.',
      ],
    },
  ];

  const WA_PHONE = '6281350942249';
  const WA_TEMPLATES = {
    mitra:
      'Halo Tim Carent (PT Dwide Cipta Digital), saya tertarik bergabung sebagai Mitra Rental di platform Carent. Mohon informasi syarat pendaftaran dan skema kemitraannya.',
    pelanggan:
      'Halo Tim Carent, saya ingin bertanya mengenai penggunaan aplikasi dan pemesanan layanan kendaraan melalui marketplace Carent.',
    korporat:
      'Halo Tim PT Dwide Cipta Digital, saya ingin mendiskusikan kerja sama korporat terkait layanan marketplace digital Carent.',
  };

  function buildWhatsappUrl(message) {
    const clean = (message || '').trim() || WA_TEMPLATES.mitra;
    return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(clean)}`;
  }

  function resolvePageKeyFromHref(href) {
    if (!href) return null;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return null;
      const pathname = url.pathname.replace(/\/+$/, '');
      const filename = pathname.split('/').pop() || 'index.html';
      for (const [key, meta] of Object.entries(PAGE_META)) {
        if (meta.file === filename) return key;
      }
      if (pathname === '' || filename === '') return 'beranda';
    } catch {
      return null;
    }
    return null;
  }

  /* =========================================================
     1. PER-PAGE TRANSITION ENGINE (8 Distinct Transitions)
  ========================================================= */
  function initPageTransitions() {
    const currentPage = document.body.dataset.page || 'beranda';
    const layer = document.createElement('div');
    layer.id = 'carent-transition-layer';
    layer.className = 'carent-transition-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = `
      <div class="carent-t-panel carent-t-primary"></div>
      <div class="carent-t-panel carent-t-left"></div>
      <div class="carent-t-panel carent-t-right"></div>
      <div class="carent-t-panel carent-t-top"></div>
      <div class="carent-t-panel carent-t-bottom"></div>
      <div class="carent-t-panel carent-t-band" data-band="0"></div>
      <div class="carent-t-panel carent-t-band" data-band="1"></div>
      <div class="carent-t-panel carent-t-band" data-band="2"></div>
      <div class="carent-t-panel carent-t-band" data-band="3"></div>
      <div class="carent-t-badge" id="carent-t-badge"></div>
    `;
    document.body.appendChild(layer);

    const badge = layer.querySelector('#carent-t-badge');
    let enterTimer = null;
    let leaveTimer = null;

    const resetLayer = () => {
      if (enterTimer) clearTimeout(enterTimer);
      if (leaveTimer) clearTimeout(leaveTimer);
      layer.classList.remove('is-active', 'is-entering', 'is-leaving');
      layer.removeAttribute('data-tx');
      if (badge) badge.textContent = '';
    };

    const playEnterTransition = (txKey) => {
      if (reducedMotion || !PAGE_META[txKey]) {
        resetLayer();
        return;
      }
      layer.setAttribute('data-tx', txKey);
      layer.classList.remove('is-leaving');
      layer.classList.add('is-active', 'is-entering');
      const duration = txKey === 'mitra' ? 540 : 480;
      enterTimer = window.setTimeout(resetLayer, duration);
    };

    try {
      const pending = window.sessionStorage.getItem('carent_tx_pending');
      if (pending) {
        window.sessionStorage.removeItem('carent_tx_pending');
        playEnterTransition(pending);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        resetLayer();
      }
    });

    document.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target.closest('a[href]');
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return;
      }

      const targetUrl = new URL(anchor.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;

      const samePath =
        targetUrl.pathname.replace(/\/+$/, '') === window.location.pathname.replace(/\/+$/, '');
      if (samePath && targetUrl.hash) {
        return;
      }

      const destKey = resolvePageKeyFromHref(anchor.href);
      if (!destKey || reducedMotion) return;

      event.preventDefault();

      const txKey = destKey !== currentPage ? destKey : currentPage;
      const meta = PAGE_META[txKey];
      if (badge && meta) {
        badge.textContent = meta.label;
      }

      try {
        window.sessionStorage.setItem('carent_tx_pending', txKey);
      } catch {
        // Proceed without storage
      }

      layer.setAttribute('data-tx', txKey);
      layer.classList.remove('is-entering');
      layer.classList.add('is-active', 'is-leaving');

      const delay = txKey === 'mitra' ? 430 : 370;
      leaveTimer = window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, delay);
    });
  }

  /* =========================================================
     2. ACTIVE PAGE NAV & MOBILE MENU
  ========================================================= */
  function initActivePageNav() {
    const currentPage = document.body.dataset.page || 'beranda';
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));

    navLinks.forEach((link) => {
      const match = link.dataset.nav === currentPage;
      link.classList.toggle('is-active', match);
      if (match) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function initMobileMenu() {
    const trigger = document.getElementById('mobile-menu-trigger');
    const drawerWrap = document.getElementById('mobile-nav');
    const barsIcon = document.getElementById('menu-icon-bars');
    const closeIcon = document.getElementById('menu-icon-close');
    if (!trigger || !drawerWrap) return;

    let isOpen = false;

    const setOpen = (nextOpen, restoreFocus) => {
      isOpen = nextOpen;
      trigger.setAttribute('aria-expanded', String(nextOpen));
      drawerWrap.classList.toggle('is-hidden', !nextOpen);
      if (barsIcon && closeIcon) {
        barsIcon.classList.toggle('is-hidden', nextOpen);
        closeIcon.classList.toggle('is-hidden', !nextOpen);
      }
      if (!nextOpen && restoreFocus) {
        trigger.focus();
      }
    };

    trigger.addEventListener('click', () => setOpen(!isOpen, false));

    drawerWrap.querySelectorAll('.js-mobile-link, a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false, false));
    });

    document.addEventListener('click', (event) => {
      if (!isOpen) return;
      if (!drawerWrap.contains(event.target) && !trigger.contains(event.target)) {
        setOpen(false, false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen) {
        setOpen(false, true);
      }
    });
  }

  /* =========================================================
     3. SPLIT-FLAP HERO HEADLINE (Beranda)
  ========================================================= */
  function initSplitFlap() {
    const board = document.getElementById('split-flap-board');
    if (!board) return;

    const targetSentence = 'Banyak pilihan mobil dari mitra rental terpercaya, dalam satu aplikasi.';
    const upperGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerGlyphs = 'abcdefghijklmnopqrstuvwxyz';
    const cells = [];
    let animTimer = null;

    board.textContent = '';
    const words = targetSentence.split(' ');
    const accentStartIdx = Math.max(0, words.length - 3);

    words.forEach((word, wordIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = wordIdx >= accentStartIdx ? 'flap-word is-accent' : 'flap-word';

      word.split('').forEach((ch) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'flap-char';
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
        cells.push({ el: charSpan, target: ch });
      });

      board.appendChild(wordSpan);
    });

    const randomCharFor = (target) => {
      if (target === ',' || target === '.') return target;
      if (target >= 'A' && target <= 'Z') {
        return upperGlyphs[Math.floor(Math.random() * upperGlyphs.length)];
      }
      return lowerGlyphs[Math.floor(Math.random() * lowerGlyphs.length)];
    };

    const playScramble = () => {
      if (animTimer) {
        window.clearInterval(animTimer);
        animTimer = null;
      }

      if (reducedMotion) {
        cells.forEach(({ el, target }) => {
          el.textContent = target;
          el.classList.remove('is-scrambling', 'is-settled');
        });
        return;
      }

      cells.forEach(({ el, target }) => {
        el.textContent = randomCharFor(target);
        el.classList.add('is-scrambling');
        el.classList.remove('is-settled');
      });

      const totalSteps = 20;
      let step = 0;

      animTimer = window.setInterval(() => {
        step += 1;
        const lockedCount = Math.floor((step / totalSteps) * cells.length);

        cells.forEach(({ el, target }, idx) => {
          if (idx < lockedCount) {
            if (el.textContent !== target) {
              el.textContent = target;
              el.classList.remove('is-scrambling');
              el.classList.add('is-settled');
            }
          } else {
            el.textContent = randomCharFor(target);
          }
        });

        if (step >= totalSteps) {
          window.clearInterval(animTimer);
          animTimer = null;
          cells.forEach(({ el, target }) => {
            el.textContent = target;
            el.classList.remove('is-scrambling');
          });
        }
      }, 55);
    };

    playScramble();
  }

  /* =========================================================
     4. INVERTED CIRCULAR CURSOR SPOTLIGHT (Beranda Keunggulan)
  ========================================================= */
  function createPillarElement(pillar, idx, isInteractive) {
    const item = document.createElement('article');
    item.className = idx === 0 ? 'spotlight-pillar is-lead' : 'spotlight-pillar';
    if (!isInteractive) {
      item.setAttribute('aria-hidden', 'true');
    }

    const num = document.createElement('span');
    num.className = 'spotlight-num font-mono-code';
    num.textContent = pillar.num;

    const body = document.createElement('div');
    body.className = 'spotlight-pillar-body';

    const title = document.createElement('h3');
    title.className = 'spotlight-pillar-title';
    title.textContent = pillar.title;

    const desc = document.createElement('p');
    desc.className = 'spotlight-pillar-desc';
    desc.textContent = pillar.desc;

    body.appendChild(title);
    body.appendChild(desc);
    item.appendChild(num);
    item.appendChild(body);
    return item;
  }

  function initSpotlightSection() {
    const section = document.getElementById('keunggulan');
    const baseGrid = document.getElementById('spotlight-grid-base');
    const invertGrid = document.getElementById('spotlight-grid-invert');
    if (!section || !baseGrid || !invertGrid) return;

    baseGrid.innerHTML = '';
    invertGrid.innerHTML = '';

    ADVANTAGE_PILLARS.forEach((pillar, idx) => {
      baseGrid.appendChild(createPillarElement(pillar, idx, true));
      invertGrid.appendChild(createPillarElement(pillar, idx, false));
    });

    if (reducedMotion) return;

    let raf = 0;
    let isActive = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetR = 0;
    let currentR = 0;

    const DESKTOP_RADIUS = 155;
    const TOUCH_RADIUS = 125;

    const tick = () => {
      raf = 0;
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      currentR += (targetR - currentR) * 0.18;

      section.style.setProperty('--spot-x', `${currentX.toFixed(1)}px`);
      section.style.setProperty('--spot-y', `${currentY.toFixed(1)}px`);
      section.style.setProperty('--spot-r', `${Math.max(0, currentR).toFixed(1)}px`);

      const moving =
        Math.abs(targetX - currentX) > 0.35 ||
        Math.abs(targetY - currentY) > 0.35 ||
        Math.abs(targetR - currentR) > 0.35;

      if (moving) {
        raf = window.requestAnimationFrame(tick);
      } else if (targetR === 0) {
        section.classList.remove('is-spotlight-active');
      }
    };

    const scheduleTick = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromEvent = (event, radius) => {
      const rect = section.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!isActive) {
        currentX = targetX;
        currentY = targetY;
        isActive = true;
      }
      targetR = radius;
      section.classList.add('is-spotlight-active');
      scheduleTick();
    };

    section.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') {
        updateTargetFromEvent(event, DESKTOP_RADIUS);
      }
    });

    section.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse') {
        updateTargetFromEvent(event, DESKTOP_RADIUS);
      }
    });

    section.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') {
        isActive = false;
        targetR = 0;
        scheduleTick();
      }
    });

    // Tap fallback on touch devices so mobile users can also inspect the inverted circle
    section.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse') {
        if (targetR > 0) {
          isActive = false;
          targetR = 0;
        } else {
          updateTargetFromEvent(event, TOUCH_RADIUS);
        }
        scheduleTick();
      }
    });
  }

  /* =========================================================
     5. SCROLL-DRIVEN ANATOMY BOOK EXPLODED VIEW (Layanan)
  ========================================================= */
  function initExplodedView() {
    const zone = document.getElementById('anatomy-scroll-zone');
    const stack = document.getElementById('exploded-stack');
    const toggleBtn = document.getElementById('exploded-toggle-btn');
    const pctLabel = document.getElementById('anatomy-progress-pct');
    const stateLabel = document.getElementById('anatomy-state-label');
    const layerBtns = Array.from(document.querySelectorAll('.exploded-layer[data-layer]'));
    const callouts = Array.from(document.querySelectorAll('.anatomy-callout'));
    const titleEl = document.getElementById('layer-detail-title');
    const descEl = document.getElementById('layer-detail-desc');
    const pointsEl = document.getElementById('layer-detail-points');
    if (!zone || !stack || !titleEl || !descEl || !pointsEl) return;

    let manualOverride = null; // null = scroll-driven, 0 = assembled, 1 = exploded
    let raf = 0;

    const applyProgress = (progress) => {
      const clamped = Math.max(0, Math.min(1, progress));
      zone.style.setProperty('--explode-progress', clamped.toFixed(3));
      const pct = Math.round(clamped * 100);

      if (pctLabel) {
        pctLabel.textContent = `${pct}%`;
      }

      if (stateLabel) {
        if (pct < 18) {
          stateLabel.textContent = '---';
        } else if (pct < 82) {
          stateLabel.textContent = '---------';
        } else {
          stateLabel.textContent = '---------------';
        }
      }

      if (toggleBtn) {
        const exploded = clamped >= 0.5;
        toggleBtn.setAttribute('aria-pressed', String(exploded));
        toggleBtn.textContent = exploded
          ? 'Assembled'
          : 'Exploded View';
      }
    };

    const computeScrollProgress = () => {
      if (reducedMotion) {
        applyProgress(1);
        return;
      }

      if (manualOverride !== null) {
        applyProgress(manualOverride);
        return;
      }

      const rect = zone.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const startY = vh * 0.8;
      const travel = Math.max(240, Math.min(460, rect.height * 0.42));
      const raw = (startY - rect.top) / travel;
      applyProgress(raw);
    };

    const onScroll = () => {
      if (manualOverride !== null) {
        // Release manual lock once user scrolls meaningfully through the section
        manualOverride = null;
        stack.classList.remove('is-manual-snap');
        layerBtns.forEach((b) => b.classList.remove('is-manual-snap'));
        callouts.forEach((c) => c.classList.remove('is-manual-snap'));
      }
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          computeScrollProgress();
        });
      }
    };

    const selectLayer = (idx) => {
      const data = ECOSYSTEM_LAYERS[idx];
      if (!data) return;

      layerBtns.forEach((btn, i) => {
        const selected = i === idx;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });

      titleEl.textContent = data.name;
      descEl.textContent = data.detail;
      pointsEl.innerHTML = '';

      data.points.forEach((pointText) => {
        const li = document.createElement('li');
        li.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#F5D96B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>';
        const span = document.createElement('span');
        span.textContent = pointText;
        li.appendChild(span);
        pointsEl.appendChild(li);
      });
    };

    layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectLayer(Number(btn.dataset.layer));
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = parseFloat(zone.style.getPropertyValue('--explode-progress')) || 0;
        const nextVal = current >= 0.5 ? 0 : 1;
        manualOverride = nextVal;
        stack.classList.add('is-manual-snap');
        layerBtns.forEach((b) => b.classList.add('is-manual-snap'));
        callouts.forEach((c) => c.classList.add('is-manual-snap'));
        applyProgress(nextVal);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeScrollProgress, { passive: true });

    selectLayer(1);
    computeScrollProgress();
  }

  /* =========================================================
     6. MAGNETIC TYPE INTERACTIVE DISPLAY (Tentang Page)
  ========================================================= */
  function initMagneticType() {
    const stage = document.getElementById('magnetic-type-stage');
    const target = document.getElementById('magnetic-type-target');
    if (!stage || !target) return;

    const rawText = target.dataset.magneticText || target.textContent.trim();
    target.textContent = '';

    const srSpan = document.createElement('span');
    srSpan.className = 'sr-only';
    srSpan.textContent = rawText;
    target.appendChild(srSpan);

    const visualWrap = document.createElement('span');
    visualWrap.setAttribute('aria-hidden', 'true');

    const glyphs = [];
    const words = rawText.split(/\s+/);

    words.forEach((word) => {
      const wordEl = document.createElement('span');
      wordEl.className = 'mag-word';

      word.split('').forEach((ch) => {
        const charEl = document.createElement('span');
        charEl.className = 'mag-char';
        charEl.textContent = ch;
        wordEl.appendChild(charEl);
        glyphs.push({
          el: charEl,
          cx: 0,
          cy: 0,
          tx: 0,
          ty: 0,
          x: 0,
          y: 0,
          scale: 1,
          targetScale: 1,
          rot: 0,
          targetRot: 0,
        });
      });

      visualWrap.appendChild(wordEl);
    });

    target.appendChild(visualWrap);

    if (reducedMotion || coarsePointer) return;

    const RADIUS = 145;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerInside = false;
    let raf = 0;

    const measureCenters = () => {
      const stageRect = stage.getBoundingClientRect();
      glyphs.forEach((g) => {
        const r = g.el.getBoundingClientRect();
        g.cx = r.left - stageRect.left + r.width / 2;
        g.cy = r.top - stageRect.top + r.height / 2;
      });
    };

    const tick = () => {
      raf = 0;
      let stillMoving = false;

      glyphs.forEach((g) => {
        if (pointerInside) {
          const dx = pointerX - g.cx;
          const dy = pointerY - g.cy;
          const dist = Math.hypot(dx, dy);

          if (dist < RADIUS) {
            const strength = 1 - dist / RADIUS;
            const eased = strength * strength;
            g.tx = dx * eased * 0.34;
            g.ty = dy * eased * 0.42 - eased * 6;
            g.targetScale = 1 + eased * 0.24;
            g.targetRot = Math.max(-10, Math.min(10, dx * eased * 0.09));
            g.el.classList.toggle('is-pulled', strength > 0.28);
          } else {
            g.tx = 0;
            g.ty = 0;
            g.targetScale = 1;
            g.targetRot = 0;
            g.el.classList.remove('is-pulled');
          }
        } else {
          g.tx = 0;
          g.ty = 0;
          g.targetScale = 1;
          g.targetRot = 0;
          g.el.classList.remove('is-pulled');
        }

        g.x += (g.tx - g.x) * 0.2;
        g.y += (g.ty - g.y) * 0.2;
        g.scale += (g.targetScale - g.scale) * 0.2;
        g.rot += (g.targetRot - g.rot) * 0.2;

        g.el.style.transform = `translate3d(${g.x.toFixed(2)}px, ${g.y.toFixed(2)}px, 0) scale(${g.scale.toFixed(3)}) rotate(${g.rot.toFixed(2)}deg)`;

        if (
          Math.abs(g.tx - g.x) > 0.08 ||
          Math.abs(g.ty - g.y) > 0.08 ||
          Math.abs(g.targetScale - g.scale) > 0.005
        ) {
          stillMoving = true;
        }
      });

      if (stillMoving || pointerInside) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const startTick = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    measureCenters();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureCenters);
    }

    stage.addEventListener('pointerenter', () => {
      measureCenters();
      pointerInside = true;
      startTick();
    });

    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      stage.style.setProperty('--mag-x', `${pointerX.toFixed(1)}px`);
      stage.style.setProperty('--mag-y', `${pointerY.toFixed(1)}px`);
      pointerInside = true;
      startTick();
    });

    stage.addEventListener('pointerleave', () => {
      pointerInside = false;
      startTick();
    });

    window.addEventListener('resize', measureCenters, { passive: true });
  }

  /* =========================================================
     7. FAQ ACCORDION (Mitra Page)
  ========================================================= */
  function initFaqAccordion() {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;
    const triggers = Array.from(accordion.querySelectorAll('.faq-trigger'));

    triggers.forEach((trigger, idx) => {
      trigger.addEventListener('click', () => {
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        trigger.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.classList.toggle('is-hidden', expanded);
      });

      trigger.addEventListener('keydown', (event) => {
        let targetIdx = null;
        if (event.key === 'ArrowDown') targetIdx = (idx + 1) % triggers.length;
        if (event.key === 'ArrowUp') targetIdx = (idx - 1 + triggers.length) % triggers.length;
        if (event.key === 'Home') targetIdx = 0;
        if (event.key === 'End') targetIdx = triggers.length - 1;
        if (targetIdx !== null) {
          event.preventDefault();
          triggers[targetIdx].focus();
        }
      });
    });
  }

  /* =========================================================
     8. NEWSROOM (Shared between Beranda Preview & Berita Page)
  ========================================================= */
  function initNewsroom() {
    const grid = document.getElementById('news-grid');
    const emptyBox = document.getElementById('news-empty');
    const resetBtn = document.getElementById('news-reset-btn');
    const searchInput = document.getElementById('news-search');
    const filterBtns = Array.from(document.querySelectorAll('.js-news-filter'));

    const modal = document.getElementById('news-modal');
    const modalTitle = document.getElementById('news-modal-title');
    const modalMeta = document.getElementById('news-modal-meta');
    const modalBody = document.getElementById('news-modal-body');
    const modalCloseBtn = document.getElementById('news-modal-close');
    if (!grid || !modal) return;

    let activeFilter = 'semua';
    let searchQuery = '';
    let lastTriggerEl = null;

    const closeModal = () => {
      modal.classList.add('is-hidden');
      if (lastTriggerEl) {
        lastTriggerEl.focus();
        lastTriggerEl = null;
      }
    };

    const openModal = (item, triggerEl) => {
      lastTriggerEl = triggerEl;
      modalMeta.textContent = `${item.categoryLabel} · ${item.date}`;
      modalTitle.textContent = item.title;
      modalBody.innerHTML = '';
      item.paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        modalBody.appendChild(p);
      });
      modal.classList.remove('is-hidden');
      modalCloseBtn.focus();
    };

    const renderNews = (category, query = searchQuery) => {
      activeFilter = category;
      searchQuery = query;
      const needle = query.trim().toLowerCase();

      filterBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.category === category));
      });

      const list = NEWS_ITEMS.filter((item) => {
        const matchCat = category === 'semua' || item.category === category;
        if (!matchCat) return false;
        if (!needle) return true;
        const haystack = `${item.title} ${item.summary} ${item.categoryLabel} ${item.paragraphs.join(' ')}`.toLowerCase();
        return haystack.includes(needle);
      });

      grid.innerHTML = '';

      if (list.length === 0) {
        grid.classList.add('is-hidden');
        if (emptyBox) emptyBox.classList.remove('is-hidden');
        return;
      }

      grid.classList.remove('is-hidden');
      if (emptyBox) emptyBox.classList.add('is-hidden');

      list.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'news-card';

        const top = document.createElement('div');
        const meta = document.createElement('div');
        meta.className = 'news-meta';
        meta.innerHTML = `<span>${item.categoryLabel}</span><span class="font-mono-code">${item.date}</span>`;

        const h3 = document.createElement('h3');
        h3.textContent = item.title;

        const summary = document.createElement('p');
        summary.textContent = item.summary;

        top.appendChild(meta);
        top.appendChild(h3);
        top.appendChild(summary);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-carent-outline btn-sm';
        btn.textContent = 'Baca Rilis Lengkap';
        btn.addEventListener('click', () => openModal(item, btn));

        card.appendChild(top);
        card.appendChild(btn);
        grid.appendChild(card);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => renderNews(btn.dataset.category, searchQuery));
    });

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        renderNews(activeFilter, event.target.value);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        renderNews('semua', '');
      });
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.classList.contains('is-hidden')) {
        closeModal();
      }
    });

    renderNews(activeFilter, searchQuery);
  }

  /* =========================================================
     9. WHATSAPP TEMPLATES & CONTACT FORM (Kontak Page)
  ========================================================= */
  function initWhatsappTemplates() {
    const textarea = document.getElementById('wa-message');
    const templateBtns = Array.from(document.querySelectorAll('.js-wa-tpl'));
    const waLinks = Array.from(document.querySelectorAll('.js-wa-link'));
    if (!textarea) return;

    const syncLinks = () => {
      const url = buildWhatsappUrl(textarea.value);
      waLinks.forEach((link) => {
        link.setAttribute('href', url);
      });
    };

    const selectTemplate = (key) => {
      const msg = WA_TEMPLATES[key];
      if (!msg) return;
      textarea.value = msg;
      templateBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.tpl === key));
      });
      syncLinks();
    };

    templateBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectTemplate(btn.dataset.tpl));
    });

    textarea.addEventListener('input', syncLinks);
    selectTemplate('mitra');
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('contact-status');
    const submitBtn = document.getElementById('contact-submit-btn');
    if (!form || !statusBox) return;

    const showStatus = (type, message) => {
      statusBox.textContent = message;
      statusBox.classList.remove('is-hidden', 'is-error', 'is-success');
      statusBox.classList.add(type === 'error' ? 'is-error' : 'is-success');
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const honeypot = form.querySelector('#contact-website');
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      const name = form.querySelector('#contact-name').value.trim();
      const email = form.querySelector('#contact-email').value.trim();
      const topic = form.querySelector('#contact-topic').value;
      const note = form.querySelector('#contact-note').value.trim();
      const consent = form.querySelector('#contact-consent').checked;

      if (!name || !email || !note) {
        showStatus('error', 'Mohon lengkapi nama lengkap, alamat email, dan isi pesan sebelum mengirim.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', 'Format alamat email belum valid. Periksa kembali alamat email Anda.');
        return;
      }

      if (!consent) {
        showStatus('error', 'Centang persetujuan pemrosesan data UU PDP terlebih dahulu.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Menyiapkan draf email...';
      }

      const subject = `[Website Carent] ${topic} - ${name}`;
      const body = `Nama: ${name}\nEmail: ${email}\nKeperluan: ${topic}\n\nPesan:\n${note}`;
      const mailtoHref = `mailto:dwideciptadigital@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Siapkan Email ke dwideciptadigital@gmail.com';
        }
        showStatus(
          'success',
          'Draf email siap dikirim ke dwideciptadigital@gmail.com. Aplikasi email Anda akan terbuka otomatis.'
        );
        window.location.href = mailtoHref;
      }, 250);
    });
  }

  function initFloatingWhatsappVisibility() {
    const hero = document.querySelector('#beranda, .page-hero');
    const floatBtn = document.querySelector('.wa-floating');
    if (!hero || !floatBtn) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatBtn.classList.toggle('is-visible', !entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initActivePageNav();
    initMobileMenu();
    initSplitFlap();
    initSpotlightSection();
    initExplodedView();
    initMagneticType();
    initFaqAccordion();
    initNewsroom();
    initWhatsappTemplates();
    initContactForm();
    initFloatingWhatsappVisibility();
  });
})();
