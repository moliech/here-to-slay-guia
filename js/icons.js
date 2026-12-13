// Iconos SVG fieles a Here to Slay + Generador QR 100% offline
(function () {
  const CLASS_META = {
    Fighter: { nameEs: 'Guerrero', color: '#B8332A', softBg: '#FBEAE8' },
    Guardian: { nameEs: 'Guardián', color: '#D99B26', softBg: '#FEF6E4' },
    Ranger: { nameEs: 'Cazador', color: '#2E7D4F', softBg: '#E9F6EE' },
    Thief: { nameEs: 'Ladrón', color: '#2B629B', softBg: '#EBF2FA' },
    Wizard: { nameEs: 'Mago', color: '#6E3FA3', softBg: '#F3ECF9' },
    Bard: { nameEs: 'Bardo', color: '#D26728', softBg: '#FCF0E8' },
    Any: { nameEs: 'Héroe', color: '#5D564E', softBg: '#EFECE5' }
  };

  function classGlyph(cls) {
    switch (cls) {
      case 'Fighter':
        // Martillo / Puño de guerra
        return '<rect x="7" y="7" width="10" height="5.5" rx="1.2" fill="#fff"/><rect x="10.7" y="12.5" width="2.6" height="6.5" rx="1" fill="#fff"/>';
      case 'Guardian':
        // Escudo con estrella central
        return '<path d="M12 5.5L17.5 7.7V12.2C17.5 15.6 15.1 18.2 12 19.2C8.9 18.2 6.5 15.6 6.5 12.2V7.7L12 5.5Z" fill="#fff"/><path d="M12 8.7L13 11H15.4L13.5 12.4L14.2 14.7L12 13.3L9.8 14.7L10.5 12.4L8.6 11H11L12 8.7Z" fill="#D99B26"/>';
      case 'Ranger':
        // Arco y flecha
        return '<path d="M9 6.5C13.8 7.5 15.5 10.2 15.5 12C15.5 13.8 13.8 16.5 9 17.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="6.5" x2="9" y2="17.5" stroke="#fff" stroke-width="1.2"/><line x1="6.5" y1="12" x2="17.5" y2="12" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M15.2 9.8L18 12L15.2 14.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'Thief':
        // Dos dagas cruzadas
        return '<path d="M7.5 16.5L16 7.5M14.5 7L16.5 7L16.5 9M16.5 16.5L8 7.5M9.5 7L7.5 7L7.5 9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
      case 'Wizard':
        // Báculo mágico espiral
        return '<path d="M12 18.5V12.5C12 10.2 15.5 10.2 15.5 8C15.5 6.3 13.9 5.5 12.2 5.5C10.5 5.5 9.2 6.6 9.2 8.2C9.2 9.4 10.2 10 11 9.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="8.2" r="1.2" fill="#fff"/>';
      case 'Bard':
        // Laúd
        return '<ellipse cx="10.5" cy="14.5" rx="3.8" ry="3.2" fill="#fff"/><line x1="12.8" y1="12.2" x2="17" y2="7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="10.5" cy="14.5" r="1.1" fill="#D26728"/>';
      default:
        // H de Any Hero
        return '<path d="M8.5 6.8V17.2M15.5 6.8V17.2M8.5 12H15.5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';
    }
  }

  function classBadge(cls, size) {
    const s = size || 28;
    const meta = CLASS_META[cls] || CLASS_META.Any;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-label="${meta.nameEs}" role="img" style="display:inline-block;flex-shrink:0;">
      <circle cx="12" cy="12" r="11" fill="${meta.color}" stroke="#FFFFFF" stroke-width="1.4"/>
      ${classGlyph(cls)}
    </svg>`;
  }

  function typeIcon(type, isCursed, size) {
    const s = size || 18;
    if (isCursed) {
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="6"/><path d="M9 19h6M10 16v3M14 16v3"/><circle cx="10" cy="10" r="1" fill="currentColor"/><circle cx="14" cy="10" r="1" fill="currentColor"/></svg>`;
    }
    switch (type) {
      case 'Party Leader':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z"/></svg>`;
      case 'Monster':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c1-6 2-11 7-14 5 3 6 8 7 14"/><path d="M9 11l1.5 1.5M15 11l-1.5 1.5M9.5 16h5"/></svg>`;
      case 'Hero':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z"/></svg>`;
      case 'Item':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><path d="M9 7l3-3 3 3"/></svg>`;
      case 'Magic':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2 3.5 5 5.5 5 9.5a5 5 0 1 1-10 0c0-2.5 1.5-4.5 3-6.5.5 1.5 1.5 2 2 2z"/></svg>`;
      case 'Modifier':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5l-4.5 8A2 2 0 0 0 7.2 19h9.6a2 2 0 0 0 1.7-3L14 8V3"/></svg>`;
      case 'Challenge':
        return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5M15 5h4v4M19 19L5 5M9 5H5v4"/></svg>`;
      default:
        return '';
    }
  }

  const UI = {
    book: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    cards: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="13" height="17" rx="2"/><path d="M4 7v12a2 2 0 0 0 2 2h9"/></svg>',
    bolt: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    camera: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/></svg>',
    dice: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chevLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
  };

  // --- Generador de Código QR real en SVG (Byte mode, ECC Level L, Versiones 1-6) ---
  const QR_SPEC = [
    null,
    { size: 21, total: 26, data: 19, ecc: 7, align: [] },
    { size: 25, total: 44, data: 34, ecc: 10, align: [6, 18] },
    { size: 29, total: 70, data: 55, ecc: 15, align: [6, 22] },
    { size: 33, total: 100, data: 80, ecc: 20, align: [6, 26] },
    { size: 37, total: 134, data: 108, ecc: 26, align: [6, 30] },
    { size: 41, total: 172, data: 136, ecc: 36, align: [6, 34] } // 2 blocks of (68,18) handled below if needed; use v1-v5 single-block for clean exactness
  ];

  function gfMul(a, b) {
    let r = 0;
    for (let i = 0; i < 8; i++) {
      if (b & 1) r ^= a;
      const hi = a & 0x80;
      a = (a << 1) & 0xff;
      if (hi) a ^= 0x11d;
      b >>= 1;
    }
    return r;
  }

  function rsGenerator(deg) {
    let poly = [1];
    let root = 1;
    for (let i = 0; i < deg; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
      root = gfMul(root, 2);
    }
    return poly;
  }

  function rsRemainder(data, eccLen) {
    const gen = rsGenerator(eccLen);
    const res = new Array(eccLen).fill(0);
    for (const b of data) {
      const factor = b ^ res.shift();
      res.push(0);
      for (let j = 0; j < eccLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return res;
  }

  function buildQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text)).slice(0, 106);
    let ver = 1;
    while (ver <= 5 && bytes.length + 2 > QR_SPEC[ver].data) ver++;
    if (ver > 5) ver = 5;
    const spec = QR_SPEC[ver];
    const maxBytes = spec.data - 2;
    const payload = bytes.slice(0, maxBytes);

    // Bit buffer: 0100 (byte mode), len (8 bits), data, terminator, pad bytes
    const bits = [];
    const pushBits = (val, n) => {
      for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, 8);
    for (const b of payload) pushBits(b, 8);
    pushBits(0, Math.min(4, spec.data * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let pi = 0;
    while (bits.length < spec.data * 8) {
      pushBits(padBytes[pi % 2], 8);
      pi++;
    }
    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataCw.push(byte);
    }
    const eccCw = rsRemainder(dataCw, spec.ecc);
    const allCw = dataCw.concat(eccCw);

    const N = spec.size;
    const mat = Array.from({ length: N }, () => new Array(N).fill(null));
    const reserved = Array.from({ length: N }, () => new Array(N).fill(false));

    function setMod(r, c, v, res = true) {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      mat[r][c] = v ? 1 : 0;
      if (res) reserved[r][c] = true;
    }

    function drawFinder(r0, c0) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= N || c < 0 || c >= N) continue;
          const on =
            dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(r, c, on, true);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Alignment patterns
    if (spec.align.length >= 2) {
      const p = spec.align[1];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setMod(p + dr, p + dc, on, true);
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      setMod(6, i, i % 2 === 0, true);
      setMod(i, 6, i % 2 === 0, true);
    }

    // Dark module + reserve format areas
    setMod(N - 8, 8, 1, true);
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = true;
        reserved[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][N - 1 - i] = true;
      reserved[N - 1 - i][8] = true;
    }

    // Place data bits in zig-zag
    const bitStream = [];
    for (const cw of allCw) {
      for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
    }
    let bi = 0;
    let upward = true;
    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < N; vert++) {
        const r = upward ? N - 1 - vert : vert;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!reserved[r][c]) {
            const bit = bi < bitStream.length ? bitStream[bi++] : 0;
            // Mask 0: (r + c) % 2 === 0
            mat[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0);
          }
        }
      }
      upward = !upward;
    }

    // Format info for ECC L (01), Mask 0 (000) -> 5 bits: 01000, BCH + XOR 101010000010010 = 111011111000100
    const fmt = 0b111011111000100;
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      if (i < 6) mat[i][8] = bit;
      else if (i < 8) mat[i + 1][8] = bit;
      else mat[N - 15 + i][8] = bit;

      if (i < 8) mat[8][N - 1 - i] = bit;
      else if (i < 9) mat[8][15 - i] = bit;
      else mat[8][14 - i] = bit;
    }

    return mat;
  }

  function renderQrSvg(text, sizePx) {
    const px = sizePx || 200;
    const mat = buildQrMatrix(text);
    const n = mat.length;
    const quiet = 2;
    const dim = n + quiet * 2;
    let bodyRects = '';
    let tlRects = '';
    let trRects = '';
    let blRects = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (!mat[r][c]) continue;
        const rect = `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`;
        if (r <= 6 && c <= 6) {
          tlRects += rect;
        } else if (r <= 6 && c >= n - 7) {
          trRects += rect;
        } else if (r >= n - 7 && c <= 6) {
          blRects += rect;
        } else {
          bodyRects += rect;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges" role="img" aria-label="Código QR para compartir">
      <rect width="${dim}" height="${dim}" fill="#FFFFFF"/>
      <g fill="#4A2175">${bodyRects}</g>
      <g fill="#8A201B">${tlRects}</g>
      <g fill="#1D3E72">${trRects}</g>
      <g fill="#1E5C38">${blRects}</g>
    </svg>`;
  }

  window.HTS_ICONS = {
    CLASS_META,
    classBadge,
    typeIcon,
    UI,
    renderQrSvg
  };
})();
