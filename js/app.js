// Lógica principal de Here to Slay — Guía y Traductor ES
(function () {
  const CARDS = window.HTS_CARDS || [];
  const RULES = window.HTS_RULES || {};
  const ICONS = window.HTS_ICONS || {};
  const SCANNER = window.HTS_SCANNER || {};

  const TYPE_LABELS = {
    'All': 'Todas',
    'Hero': 'Héroes',
    'Monster': 'Monstruos',
    'Party Leader': 'Líderes',
    'Item': 'Objetos',
    'Magic': 'Magia',
    'Instant': 'Modif. / Desafío'
  };

  const state = {
    tab: 'rules',
    slideIndex: 0,
    search: '',
    typeFilter: 'All',
    classFilter: 'All'
  };

  // Referencias DOM
  const els = {
    navItems: document.querySelectorAll('.nav-item'),
    tabPanels: {
      rules: document.getElementById('tab-rules'),
      cards: document.getElementById('tab-cards'),
      ref: document.getElementById('tab-ref')
    },
    slideCounter: document.getElementById('slide-counter'),
    slideDots: document.getElementById('slide-dots'),
    slideViewport: document.getElementById('slide-viewport'),
    slideStage: document.getElementById('slide-stage'),
    btnPrevSlide: document.getElementById('btn-prev-slide'),
    btnNextSlide: document.getElementById('btn-next-slide'),
    nextSlideLabel: document.getElementById('next-slide-label'),

    searchInput: document.getElementById('card-search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    typeFilters: document.getElementById('type-filters'),
    classFilters: document.getElementById('class-filters'),
    cardsCountLabel: document.getElementById('cards-count-label'),
    cardsList: document.getElementById('cards-list'),

    refContent: document.getElementById('ref-content'),

    modalCard: document.getElementById('modal-card'),
    modalCardSheet: document.getElementById('modal-card-sheet'),
    modalCardBody: document.getElementById('modal-card-body'),
    btnCloseCard: document.getElementById('btn-close-card'),

    modalScanner: document.getElementById('modal-scanner'),
    btnOpenScanner: document.getElementById('btn-open-scanner'),
    btnCloseScanner: document.getElementById('btn-close-scanner'),
    scannerVideo: document.getElementById('scanner-video'),
    cameraError: document.getElementById('camera-error'),
    btnCaptureScan: document.getElementById('btn-capture-scan'),
    scannerFileInput: document.getElementById('scanner-file-input'),
    scannerStatus: document.getElementById('scanner-status'),
    scannerResults: document.getElementById('scanner-results'),

    modalQr: document.getElementById('modal-qr'),
    btnOpenQr: document.getElementById('btn-open-qr'),
    btnCloseQr: document.getElementById('btn-close-qr'),
    qrSvgContainer: document.getElementById('qr-svg-container'),
    qrUrlText: document.getElementById('qr-url-text'),
    btnCopyUrl: document.getElementById('btn-copy-url'),
    qrLocalTip: document.getElementById('qr-local-tip')
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function initIcons() {
    document.getElementById('qr-header-icon').innerHTML = ICONS.UI.qr;
    document.getElementById('icon-prev-slide').innerHTML = ICONS.UI.chevLeft;
    document.getElementById('icon-next-slide').innerHTML = ICONS.UI.chevRight;
    document.getElementById('icon-search').innerHTML = ICONS.UI.search;
    document.getElementById('icon-camera').innerHTML = ICONS.UI.camera;
    document.getElementById('nav-icon-rules').innerHTML = ICONS.UI.book;
    document.getElementById('nav-icon-cards').innerHTML = ICONS.UI.cards;
    document.getElementById('nav-icon-ref').innerHTML = ICONS.UI.bolt;
  }

  // --- NAVEGACIÓN DE PESTAÑAS ---
  function switchTab(tabName) {
    state.tab = tabName;
    els.navItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    Object.keys(els.tabPanels).forEach((key) => {
      els.tabPanels[key].classList.toggle('active', key === tabName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- RENDER DE SLIDES DE REGLAS ---
  function diamondDivider(label) {
    return `<div class="diamond-divider"><span><i class="diamond-shape"></i>${escapeHtml(label)}<i class="diamond-shape"></i></span></div>`;
  }

  function renderSlideBody(slide) {
    if (slide.type === 'goal') {
      return `
        <div class="win-grid">
          ${slide.winOptions.map((opt) => `
            <div class="win-box">
              <span class="win-badge">${escapeHtml(opt.badge)}</span>
              <h3>${escapeHtml(opt.title)}</h3>
              <p>${escapeHtml(opt.desc)}</p>
            </div>
          `).join('')}
        </div>
        <div class="meta-pills">
          <span class="meta-pill">${escapeHtml(RULES.meta.players)}</span>
          <span class="meta-pill">${escapeHtml(RULES.meta.duration)}</span>
          <span class="meta-pill">136 cartas físicas</span>
        </div>
        <div class="slide-tip"><div class="tip-banner"><strong>Nota:</strong> ${escapeHtml(slide.tip)}</div></div>
      `;
    }

    if (slide.type === 'setup') {
      return `
        <div class="table-diagram" aria-hidden="true">
          <div class="diag-slot">Tu Líder + Grupo</div>
          <div class="diag-slot monster">3 Monstruos<br/>boca arriba</div>
          <div class="diag-slot">Mazo Principal<br/>+ Descarte</div>
        </div>
        <ol class="setup-steps">
          ${slide.steps.map((s, idx) => `
            <li><span class="step-num">${idx + 1}</span><span>${escapeHtml(s)}</span></li>
          `).join('')}
        </ol>
        <div class="slide-tip"><div class="tip-banner"><strong>Partidas de 2 jugadores:</strong> ${escapeHtml(slide.note)}</div></div>
      `;
    }

    if (slide.type === 'actions') {
      return `
        <div class="ap-list">
          ${slide.actions.map((a) => `
            <div class="ap-row">
              <span class="ap-badge ${a.tone}">${escapeHtml(a.cost)}</span>
              <ul class="ap-items">
                ${a.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div class="slide-tip"><div class="tip-banner"><strong>Importante:</strong> ${escapeHtml(slide.tip)}</div></div>
      `;
    }

    if (slide.type === 'classes') {
      return `
        <div class="classes-grid">
          ${RULES.classes.map((c) => `
            <div class="class-tile" style="border-top: 3px solid ${c.color};">
              <div class="class-tile-head">
                ${ICONS.classBadge(c.id, 30)}
                <div class="class-tile-names">
                  <strong>${escapeHtml(c.nameEs)}</strong>
                  <small>${escapeHtml(c.nameEn)} · ${escapeHtml(c.animalEs)}</small>
                </div>
              </div>
              <p>${escapeHtml(c.specialty)}</p>
            </div>
          `).join('')}
        </div>
        <div class="any-hero-banner">
          ${ICONS.classBadge('Any', 28)}
          <span><strong>H (Cualquier Héroe):</strong> en Monstruos significa cualquier carta de Héroe (sin contar tu Líder).</span>
        </div>
      `;
    }

    if (slide.type === 'cards-turn' || slide.type === 'instant') {
      return `
        <div class="info-cards-stack">
          ${slide.cards.map((card) => `
            <div class="info-card-box" style="border-left-color: ${card.badgeColor};">
              <div class="info-card-head">
                <h3>${escapeHtml(card.title)}</h3>
                <span class="info-tag" style="background: ${card.badgeColor};">${escapeHtml(card.badge)}</span>
              </div>
              <ul>
                ${card.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (slide.type === 'party-leaders') {
      return `
        <div class="info-cards-stack">
          <div class="info-card-box" style="border-left-color: #D99B26;">
            <ul>
              ${slide.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
          <div class="compare-table" role="table" aria-label="Diferencia entre Líder de Grupo y Héroe">
            <div class="compare-head" role="row">
              <span role="columnheader"></span>
              <span role="columnheader">Líder</span>
              <span role="columnheader">Héroe</span>
            </div>
            ${slide.compare.map((row) => `
              <div class="compare-row" role="row">
                <strong role="rowheader">${escapeHtml(row.aspect)}</strong>
                <span role="cell">${escapeHtml(row.leader)}</span>
                <span role="cell">${escapeHtml(row.hero)}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="slide-tip"><div class="tip-banner"><strong>Partidas de 2 jugadores:</strong> ${escapeHtml(slide.note)}</div></div>
      `;
    }

    if (slide.type === 'monsters') {
      const m = slide.monsterExample;
      return `
        <ol class="monster-steps">
          ${slide.steps.map((s, i) => `
            <li><span class="monster-step-num">${i + 1}</span><span>${escapeHtml(s)}</span></li>
          `).join('')}
        </ol>
        <div class="monster-mini-card">
          <div class="monster-mini-head">
            <strong style="font-family:Bitter,serif;font-size:14.5px;">${escapeHtml(m.name)}</strong>
            <div class="monster-mini-reqs">
              <span style="font-size:11px;color:#AAB3D1;margin-right:3px;">PIDE:</span>
              ${m.requires.map((r) => ICONS.classBadge(r, 22)).join('')}
            </div>
          </div>
          <div class="roll-pill slay">
            <span class="roll-num">${escapeHtml(m.slay)}</span>
            <span>${escapeHtml(m.slayText)}</span>
          </div>
          <div class="roll-pill mid">
            <span class="roll-num">${escapeHtml(m.midRange)}</span>
            <span>${escapeHtml(m.midText)}</span>
          </div>
          <div class="roll-pill fail">
            <span class="roll-num">${escapeHtml(m.fail)}</span>
            <span>${escapeHtml(m.failText)}</span>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:11.8px;color:#F6E6C2;line-height:1.35;">${escapeHtml(slide.note)}</p>
      `;
    }

    if (slide.type === 'keywords') {
      return `
        <div class="kw-grid">
          ${RULES.keywords.map((kw) => `
            <div class="kw-tile">
              <div class="kw-en">${escapeHtml(kw.en)}</div>
              <div class="kw-es">${escapeHtml(kw.es)}</div>
              <div class="kw-desc">${escapeHtml(kw.detail)}</div>
            </div>
          `).join('')}
        </div>
        <button type="button" class="slide-cta-btn" id="btn-go-cards-cta">
          Ir al Traductor y Escáner de Cartas →
        </button>
      `;
    }

    return '';
  }

  function renderSlides() {
    const slides = RULES.slides || [];
    const total = slides.length;
    const idx = Math.max(0, Math.min(total - 1, state.slideIndex));
    state.slideIndex = idx;
    const slide = slides[idx];

    els.slideCounter.textContent = `${idx + 1} / ${total}`;
    els.slideDots.innerHTML = slides.map((s, i) => `
      <button type="button" class="slide-dot ${i === idx ? 'active' : ''}" data-slide="${i}" aria-label="Ir a diapositiva ${i + 1}: ${escapeHtml(s.title)}"></button>
    `).join('');

    els.slideStage.innerHTML = `
      <article class="slide-card ${slide.theme === 'dark' ? 'dark-theme' : ''}">
        <div class="slide-kicker">${diamondDivider(slide.kicker)}</div>
        <h2 class="slide-title">${escapeHtml(slide.title)}</h2>
        <p class="slide-subtitle">${escapeHtml(slide.subtitle)}</p>
        ${renderSlideBody(slide)}
      </article>
    `;

    els.btnPrevSlide.disabled = idx === 0;
    els.nextSlideLabel.textContent = idx === total - 1 ? 'Ver Cartas' : 'Siguiente';

    const cta = document.getElementById('btn-go-cards-cta');
    if (cta) {
      cta.addEventListener('click', () => switchTab('cards'));
    }
  }

  // --- TRADUCTOR DE CARTAS ---
  function getTypeCount(filterKey) {
    if (filterKey === 'All') return CARDS.length;
    if (filterKey === 'Instant') {
      return CARDS.filter((c) => c.type === 'Modifier' || c.type === 'Challenge').length;
    }
    return CARDS.filter((c) => c.type === filterKey).length;
  }

  function renderTypeFilters() {
    const keys = ['All', 'Hero', 'Monster', 'Party Leader', 'Item', 'Magic', 'Instant'];
    els.typeFilters.innerHTML = keys.map((k) => {
      const count = getTypeCount(k);
      const active = state.typeFilter === k ? 'active' : '';
      return `<button type="button" class="filter-pill ${active}" data-type="${k}">${escapeHtml(TYPE_LABELS[k])} <span>(${count})</span></button>`;
    }).join('');

    const showClassStrip = state.typeFilter === 'All' || state.typeFilter === 'Hero' || state.typeFilter === 'Party Leader';
    els.classFilters.classList.toggle('hidden', !showClassStrip);
    if (showClassStrip) {
      const classes = ['All', 'Fighter', 'Guardian', 'Ranger', 'Thief', 'Wizard', 'Bard'];
      els.classFilters.innerHTML = classes.map((cls) => {
        const active = state.classFilter === cls ? 'active' : '';
        if (cls === 'All') {
          return `<button type="button" class="class-pill ${active}" data-class="All">Todas las clases</button>`;
        }
        const meta = ICONS.CLASS_META[cls];
        return `<button type="button" class="class-pill ${active}" data-class="${cls}">${ICONS.classBadge(cls, 18)}<span>${escapeHtml(meta.nameEs)}</span></button>`;
      }).join('');
    }
  }

  function getFilteredCards() {
    const q = normalizeSearch(state.search.trim());
    return CARDS.filter((c) => {
      if (state.typeFilter !== 'All') {
        if (state.typeFilter === 'Instant') {
          if (c.type !== 'Modifier' && c.type !== 'Challenge') return false;
        } else if (c.type !== state.typeFilter) {
          return false;
        }
      }

      const showClassStrip = state.typeFilter === 'All' || state.typeFilter === 'Hero' || state.typeFilter === 'Party Leader';
      if (showClassStrip && state.classFilter !== 'All' && c.class !== state.classFilter) {
        return false;
      }

      if (q) {
        const clsEs = c.class && ICONS.CLASS_META[c.class] ? ICONS.CLASS_META[c.class].nameEs : '';
        const haystack = normalizeSearch([
          c.name,
          c.type,
          c.class || '',
          clsEs,
          c.effectEs,
          c.effectEn,
          c.punishEffectEs || '',
          c.isCursed ? 'maldito cursed' : ''
        ].join(' '));
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function typeLabelEs(card) {
    if (card.type === 'Hero') return `Héroe · ${ICONS.CLASS_META[card.class].nameEs}`;
    if (card.type === 'Party Leader') return `Líder · ${ICONS.CLASS_META[card.class].nameEs}`;
    if (card.type === 'Monster') return 'Monstruo';
    if (card.type === 'Item') return card.isCursed ? 'Objeto Maldito' : 'Objeto';
    if (card.type === 'Magic') return 'Magia';
    if (card.type === 'Modifier') return 'Modificador (0 PA)';
    if (card.type === 'Challenge') return 'Desafío (0 PA)';
    return card.type;
  }

  function renderCardTile(c) {
    const isMonster = c.type === 'Monster';
    const isCursed = Boolean(c.isCursed);
    const clsColor = c.class ? ICONS.CLASS_META[c.class].color : (isCursed ? '#6A379B' : '#171C2E');

    let leftBadge = '';
    if (c.class) {
      leftBadge = ICONS.classBadge(c.class, 30);
    } else if (isMonster) {
      leftBadge = `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:999px;background:#283152;color:#F6E6C2;">${ICONS.typeIcon('Monster', false, 18)}</span>`;
    } else {
      leftBadge = `<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:999px;background:${isCursed ? '#EFE4FA' : '#EFECE5'};color:${clsColor};">${ICONS.typeIcon(c.type, isCursed, 17)}</span>`;
    }

    let rightBadge = '';
    if (c.roll) {
      rightBadge = `<span class="hts-roll-badge">Dado ${escapeHtml(c.roll)}</span>`;
    } else if (isMonster) {
      rightBadge = `
        <div class="monster-rolls-inline">
          <span class="pill-mini-slay">${escapeHtml(c.slay)}</span>
          <span class="pill-mini-fail">${escapeHtml(c.punishRoll)}</span>
        </div>
      `;
    } else if (c.copies > 1) {
      rightBadge = `<span class="hts-roll-badge">×${c.copies} mazo</span>`;
    }

    const borderStyle = isMonster ? '' : `style="border-left: 5px solid ${clsColor};"`;
    return `
      <button type="button" class="hts-card ${isMonster ? 'monster-card' : ''} ${isCursed ? 'cursed-card' : ''}" data-card-id="${escapeHtml(c.id)}" ${borderStyle}>
        <div class="hts-card-top">
          <div class="hts-card-title-group">
            ${leftBadge}
            <div>
              <div class="hts-card-name">${escapeHtml(c.name)}</div>
              <div class="hts-card-sub">${escapeHtml(typeLabelEs(c))}</div>
            </div>
          </div>
          ${rightBadge}
        </div>
        <p class="hts-card-es">${escapeHtml(c.effectEs)}</p>
      </button>
    `;
  }

  function renderCardsList() {
    const filtered = getFilteredCards();
    const hasActiveFilters = Boolean(state.search.trim()) || state.typeFilter !== 'All' || state.classFilter !== 'All';
    els.cardsCountLabel.textContent = hasActiveFilters
      ? (filtered.length === 1 ? '1 carta encontrada' : `${filtered.length} cartas encontradas`)
      : `${filtered.length} cartas en el catálogo`;

    if (filtered.length === 0) {
      els.cardsList.innerHTML = `
        <div class="empty-state">
          <strong>Sin resultados</strong>
          <p style="margin:6px 0 0;font-size:13px;">Prueba borrando los filtros o buscando por el nombre original en inglés.</p>
        </div>
      `;
      return;
    }

    els.cardsList.innerHTML = filtered.map(renderCardTile).join('');
  }

  // --- DETALLE DE CARTA ---
  function openCardModal(cardId) {
    const c = CARDS.find((x) => x.id === cardId);
    if (!c) return;
    const isMonster = c.type === 'Monster';
    els.modalCardSheet.classList.toggle('dark-sheet', isMonster);

    let statsHtml = '';
    if (c.roll) {
      statsHtml = `
        <div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13px;font-weight:700;">
          ${ICONS.UI.dice}
          <span>Tirada requerida (2 dados): <strong>${escapeHtml(c.roll)}</strong></span>
        </div>
      `;
    } else if (isMonster) {
      statsHtml = `
        <div style="margin-top:10px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12.5px;color:#AAB3D1;">
          <strong>Requisitos para atacar:</strong>
          ${c.requires.map((r) => ICONS.classBadge(r, 24)).join('')}
        </div>
        <div class="roll-pill slay" style="margin-top:10px;">
          <span class="roll-num">${escapeHtml(c.slay)}</span>
          <span>CAZAS al Monstruo y ganas su habilidad permanente.</span>
        </div>
        <div class="roll-pill fail">
          <span class="roll-num">${escapeHtml(c.punishRoll)}</span>
          <span>${escapeHtml(c.punishEffectEs)}</span>
        </div>
      `;
    }

    els.modalCardBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;padding-right:32px;">
        ${c.class ? ICONS.classBadge(c.class, 38) : `<span style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:999px;background:${isMonster ? '#283152' : '#EFECE5'};color:${isMonster ? '#F6E6C2' : '#171C2E'};">${ICONS.typeIcon(c.type, c.isCursed, 22)}</span>`}
        <div>
          <div style="font-size:12px;font-weight:700;opacity:0.8;">${escapeHtml(typeLabelEs(c))}${c.copies > 1 ? ` · ${c.copies} copias en mazo` : ''}</div>
          <h2 class="modal-title" id="modal-card-title">${escapeHtml(c.name)}</h2>
        </div>
      </div>

      ${statsHtml}

      <div class="detail-es-box">
        <div style="font-size:11px;font-weight:800;letter-spacing:0.8px;text-transform:uppercase;opacity:0.7;margin-bottom:4px;">
          ${isMonster ? 'Habilidad Permanente (al cazarlo)' : 'Traducción al Español'}
        </div>
        ${escapeHtml(c.effectEs)}
      </div>

      ${c.tipEs ? `
        <div class="tip-banner" style="margin-top:10px;">
          <strong>Nota de regla:</strong> ${escapeHtml(c.tipEs)}
        </div>
      ` : ''}

      <div class="detail-en-box">
        <strong style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.6px;margin-bottom:2px;">Texto original en la carta:</strong>
        ${escapeHtml(c.effectEn)}
        ${c.punishEffectEn ? `<div style="margin-top:4px;"><em>Castigo (${escapeHtml(c.punishRoll)}): ${escapeHtml(c.punishEffectEn)}</em></div>` : ''}
      </div>
    `;

    els.modalCard.classList.remove('hidden');
  }

  function closeCardModal() {
    els.modalCard.classList.add('hidden');
  }

  // --- TAB 3: REFERENCIA ---
  function renderReference() {
    const ref = RULES.quickRef || { costs: [], gotchas: [] };
    els.refContent.innerHTML = `
      <div class="ref-section">
        <h2>Costo de Acciones en tu Turno</h2>
        ${ref.costs.map((row) => `
          <div class="ref-cost-row">
            <span class="ref-cost-pill ${row.cost === '0 PA' ? 'free' : ''}">${escapeHtml(row.cost)}</span>
            <span>${escapeHtml(row.label)}</span>
          </div>
        `).join('')}
      </div>

      <div class="ref-section">
        <h2>Palabras en Inglés de las Cartas</h2>
        <div class="kw-grid">
          ${RULES.keywords.map((kw) => `
            <div class="kw-tile">
              <div class="kw-en">${escapeHtml(kw.en)}</div>
              <div class="kw-es">${escapeHtml(kw.es)}</div>
              <div class="kw-desc">${escapeHtml(kw.detail)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="ref-section">
        <h2>5 Dudas Típicas de la Primera Partida</h2>
        ${ref.gotchas.map((g) => `
          <div class="gotcha-item">
            <strong>${escapeHtml(g.title)}</strong>
            <p>${escapeHtml(g.text)}</p>
          </div>
        `).join('')}
      </div>

      <footer class="project-credit" aria-label="Créditos de la guía">
        <span class="project-credit-kicker">GUÍA FAN · JUEGO BASE</span>
        <p>Desarrollo guiado por <strong>Esteban J Molina</strong> · <a href="https://github.com/moliech" target="_blank" rel="noopener noreferrer">@moliech</a></p>
        <p><em>Here to Slay</em> y sus reglas pertenecen a Unstable Games.</p>
        <a class="project-credit-link" href="https://github.com/moliech/here-to-slay-guia" target="_blank" rel="noopener noreferrer">Ver el proyecto en GitHub <span aria-hidden="true">↗</span></a>
      </footer>
    `;
  }

  // --- ESCÁNER DE CARTAS ---
  function showScanResults(res) {
    if (!res.matches || res.matches.length === 0) {
      els.scannerResults.innerHTML = '<div class="tip-banner">No se pudo leer el título con claridad. Acerca la cámara o usa el buscador manual.</div>';
      els.scannerResults.classList.remove('hidden');
      return;
    }

    const best = res.matches[0];
    els.scannerResults.innerHTML = `
      <div style="font-size:12px;color:#5C554C;">
        Texto leído: <strong>"${escapeHtml(res.text || '—')}"</strong>
      </div>
      ${res.matches.map((m, idx) => `
        <button type="button" class="hts-card ${m.card.type === 'Monster' ? 'monster-card' : ''}" data-scan-card-id="${escapeHtml(m.card.id)}">
          <div class="hts-card-top">
            <div class="hts-card-title-group">
              <div>
                <div class="hts-card-name">${escapeHtml(m.card.name)}</div>
                <div class="hts-card-sub">${idx === 0 ? `Mejor coincidencia (${m.score}%)` : `Alternativa (${m.score}%)`} · ${escapeHtml(typeLabelEs(m.card))}</div>
              </div>
            </div>
          </div>
          <p class="hts-card-es">${escapeHtml(m.card.effectEs)}</p>
        </button>
      `).join('')}
    `;
    els.scannerResults.classList.remove('hidden');

    if (best.score >= 72) {
      els.scannerStatus.textContent = `Carta identificada: ${best.card.name}. Tócala para ver detalles.`;
    } else {
      els.scannerStatus.textContent = 'Coincidencias más cercanas:';
    }
  }

  async function openScannerModal() {
    els.modalScanner.classList.remove('hidden');
    els.cameraError.classList.add('hidden');
    els.scannerStatus.classList.add('hidden');
    els.scannerResults.classList.add('hidden');
    els.btnCaptureScan.disabled = false;
    try {
      await SCANNER.startCamera(els.scannerVideo);
    } catch (err) {
      els.cameraError.textContent = err.message;
      els.cameraError.classList.remove('hidden');
      els.btnCaptureScan.disabled = true;
    }
  }

  function closeScannerModal() {
    SCANNER.stopCamera(els.scannerVideo);
    els.modalScanner.classList.add('hidden');
  }

  async function runScanOnCanvas(canvas) {
    els.scannerStatus.classList.remove('hidden');
    els.scannerResults.classList.add('hidden');
    try {
      const res = await SCANNER.scanCanvas(canvas, CARDS, (msg) => {
        els.scannerStatus.textContent = msg;
      });
      showScanResults(res);
    } catch (err) {
      els.scannerStatus.textContent = err.message || 'Ocurrió un error al analizar la imagen.';
    }
  }

  // --- MODAL QR ---
  function openQrModal() {
    const isFile = window.location.protocol === 'file:';
    const shareUrl = isFile
      ? 'https://moliech.github.io/here-to-slay-guia/'
      : window.location.href;
    els.qrUrlText.textContent = isFile ? 'Vista previa local (enlace sin publicar)' : shareUrl;
    els.qrSvgContainer.innerHTML = ICONS.renderQrSvg(shareUrl, 210);
    els.qrLocalTip.classList.toggle('hidden', !isFile);
    els.modalQr.classList.remove('hidden');
  }

  function closeQrModal() {
    els.modalQr.classList.add('hidden');
  }

  // --- EVENTOS ---
  function bindEvents() {
    els.navItems.forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Slides
    els.btnPrevSlide.addEventListener('click', () => {
      if (state.slideIndex > 0) {
        state.slideIndex--;
        renderSlides();
      }
    });

    els.btnNextSlide.addEventListener('click', () => {
      if (state.slideIndex < RULES.slides.length - 1) {
        state.slideIndex++;
        renderSlides();
      } else {
        switchTab('cards');
      }
    });

    els.slideDots.addEventListener('click', (e) => {
      const dot = e.target.closest('.slide-dot');
      if (!dot) return;
      state.slideIndex = Number(dot.dataset.slide);
      renderSlides();
    });

    // Swipe táctil en slides
    let touchStartX = 0;
    let touchStartY = 0;
    els.slideViewport.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    els.slideViewport.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0 && state.slideIndex < RULES.slides.length - 1) {
          state.slideIndex++;
          renderSlides();
        } else if (dx > 0 && state.slideIndex > 0) {
          state.slideIndex--;
          renderSlides();
        }
      }
    }, { passive: true });

    // Búsqueda y filtros
    els.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      els.btnClearSearch.classList.toggle('hidden', !state.search);
      renderCardsList();
    });

    els.btnClearSearch.addEventListener('click', () => {
      state.search = '';
      els.searchInput.value = '';
      els.btnClearSearch.classList.add('hidden');
      renderCardsList();
      els.searchInput.focus();
    });

    els.typeFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      state.typeFilter = pill.dataset.type;
      if (state.typeFilter !== 'All' && state.typeFilter !== 'Hero' && state.typeFilter !== 'Party Leader') {
        state.classFilter = 'All';
      }
      renderTypeFilters();
      renderCardsList();
    });

    els.classFilters.addEventListener('click', (e) => {
      const pill = e.target.closest('.class-pill');
      if (!pill) return;
      state.classFilter = pill.dataset.class;
      renderTypeFilters();
      renderCardsList();
    });

    els.cardsList.addEventListener('click', (e) => {
      const cardEl = e.target.closest('[data-card-id]');
      if (!cardEl) return;
      openCardModal(cardEl.dataset.cardId);
    });

    // Modales
    els.btnCloseCard.addEventListener('click', closeCardModal);
    els.modalCard.addEventListener('click', (e) => {
      if (e.target === els.modalCard) closeCardModal();
    });

    els.btnOpenScanner.addEventListener('click', openScannerModal);
    els.btnCloseScanner.addEventListener('click', closeScannerModal);
    els.modalScanner.addEventListener('click', (e) => {
      if (e.target === els.modalScanner) closeScannerModal();
    });

    els.btnCaptureScan.addEventListener('click', async () => {
      try {
        const canvas = SCANNER.captureTitleRegion(els.scannerVideo);
        await runScanOnCanvas(canvas);
      } catch (err) {
        els.scannerStatus.classList.remove('hidden');
        els.scannerStatus.textContent = err.message;
      }
    });

    els.scannerFileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const canvas = await SCANNER.canvasFromImageFile(file);
        await runScanOnCanvas(canvas);
      } catch (err) {
        els.scannerStatus.classList.remove('hidden');
        els.scannerStatus.textContent = err.message;
      } finally {
        e.target.value = '';
      }
    });

    els.scannerResults.addEventListener('click', (e) => {
      const cardBtn = e.target.closest('[data-scan-card-id]');
      if (!cardBtn) return;
      const cid = cardBtn.dataset.scanCardId;
      closeScannerModal();
      openCardModal(cid);
    });

    els.btnOpenQr.addEventListener('click', openQrModal);
    els.btnCloseQr.addEventListener('click', closeQrModal);
    els.modalQr.addEventListener('click', (e) => {
      if (e.target === els.modalQr) closeQrModal();
    });

    els.btnCopyUrl.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        els.btnCopyUrl.textContent = '¡Copiado!';
        setTimeout(() => { els.btnCopyUrl.textContent = 'Copiar enlace'; }, 1500);
      } catch (_) {
        els.btnCopyUrl.textContent = 'No disponible';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCardModal();
        closeScannerModal();
        closeQrModal();
      } else if (state.tab === 'rules' && e.key === 'ArrowRight' && state.slideIndex < RULES.slides.length - 1) {
        state.slideIndex++;
        renderSlides();
      } else if (state.tab === 'rules' && e.key === 'ArrowLeft' && state.slideIndex > 0) {
        state.slideIndex--;
        renderSlides();
      }
    });
  }

  function registerPwa() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    initIcons();
    renderSlides();
    renderTypeFilters();
    renderCardsList();
    renderReference();
    bindEvents();
    registerPwa();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
