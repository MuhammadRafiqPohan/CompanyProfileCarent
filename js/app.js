(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const ADVANTAGES = [
    'Beroperasi di bawah badan hukum yang sah dan terpercaya (PT Dwide Cipta Digital).',
    'Mengutamakan kepentingan serta kenyamanan mitra dan pelanggan.',
    'Sistem marketplace yang mudah digunakan dan dapat diakses kapan saja.',
    'Harga yang fleksibel, kompetitif, dan transparan.',
    'Proses pemesanan yang terstruktur dan terdokumentasi secara digital.',
    'Mendukung digitalisasi usaha rental mobil skala kecil, menengah, maupun besar.',
    'Memiliki identitas merek (brand) yang profesional dan terpercaya.',
    'Fokus pada pengembangan kemitraan yang berkelanjutan.',
    'Potensi pengembangan pasar yang luas seiring meningkatnya kebutuhan transportasi digital.',
    'Memberikan solusi yang lebih aman dibandingkan transaksi rental konvensional yang tidak terintegrasi sistem.',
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
        'Calon mitra cukup menghubungi Admin Mitra melalui tombol WhatsApp pada bagian Gabung Jadi Mitra. Admin akan mengirimkan formulir pendaftaran yang perlu dilengkapi beserta data kendaraan.',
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

  function initSectionNavObserver() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-nav]'));
    const sectionIds = ['beranda', 'tentang', 'layanan', 'keunggulan', 'legalitas', 'mitra', 'roadmap', 'berita', 'kontak'];

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const match = link.dataset.nav === id;
        link.classList.toggle('is-active', match);
        if (match) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function initSplitFlap() {
    const board = document.getElementById('split-flap-board');
    const replayBtn = document.getElementById('flap-replay-btn');
    if (!board) return;

    const targetSentence = 'Banyak pilihan mobil dari mitra rental terpercaya, dalam satu aplikasi.';
    const upperGlyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerGlyphs = 'abcdefghijklmnopqrstuvwxyz';
    const cells = [];
    let animTimer = null;

    board.textContent = '';
    const words = targetSentence.split(' ');
    const accentStartIdx = Math.max(0, words.length - 3);

    // Group characters by word so responsive wrapping never splits a word mid-scramble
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

    if (replayBtn) {
      replayBtn.addEventListener('click', playScramble);
    }
  }

  function initExplodedView() {
    const stack = document.getElementById('exploded-stack');
    const toggleBtn = document.getElementById('exploded-toggle-btn');
    const layerBtns = Array.from(document.querySelectorAll('.exploded-layer[data-layer]'));
    const titleEl = document.getElementById('layer-detail-title');
    const descEl = document.getElementById('layer-detail-desc');
    const pointsEl = document.getElementById('layer-detail-points');
    if (!stack || !titleEl || !descEl || !pointsEl) return;

    let isExploded = true;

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
        isExploded = !isExploded;
        stack.classList.toggle('is-exploded', isExploded);
        toggleBtn.setAttribute('aria-pressed', String(isExploded));
        toggleBtn.textContent = isExploded
          ? 'Satukan Lapisan (Assembled)'
          : 'Urai Lapisan (Exploded View)';
      });
    }

    selectLayer(1);
  }

  function initSpotlightSection() {
    const section = document.getElementById('keunggulan');
    const grid = document.getElementById('spotlight-grid');
    if (!section || !grid) return;

    ADVANTAGES.forEach((text, idx) => {
      const card = document.createElement('div');
      card.className = 'spotlight-card';

      const num = document.createElement('span');
      num.className = 'spotlight-num font-mono-code';
      num.textContent = String(idx + 1).padStart(2, '0');

      const p = document.createElement('p');
      p.textContent = text;

      card.appendChild(num);
      card.appendChild(p);
      grid.appendChild(card);
    });

    if (!reducedMotion) {
      section.addEventListener('pointermove', (event) => {
        const rect = section.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        section.style.setProperty('--spotlight-x', `${x.toFixed(1)}%`);
        section.style.setProperty('--spotlight-y', `${y.toFixed(1)}%`);
      });
    }
  }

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
    const hero = document.getElementById('beranda');
    const floatBtn = document.querySelector('.wa-floating');
    if (!hero || !floatBtn) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatBtn.classList.toggle('is-visible', !entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(hero);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSectionNavObserver();
    initSplitFlap();
    initExplodedView();
    initSpotlightSection();
    initFaqAccordion();
    initNewsroom();
    initWhatsappTemplates();
    initContactForm();
    initFloatingWhatsappVisibility();
  });
})();
