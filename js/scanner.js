// Escáner de cartas por cámara (recorte del título + OCR local en el navegador + búsqueda difusa)
(function () {
  const TESSERACT_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
  let tesseractPromise = null;
  let activeStream = null;

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`]/g, '')
      .replace(/[^a-z0-9+\-\/\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function similarity(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 0;
    const dist = levenshtein(a, b);
    return Math.max(0, 1 - dist / maxLen);
  }

  function matchCardByText(rawText, cards) {
    const clean = normalizeText(rawText);
    if (!clean) return [];

    // Evaluar texto completo y cada línea por separado (útil cuando el OCR capta ruido abajo del título)
    const lines = rawText
      .split(/\r?\n/)
      .map(normalizeText)
      .filter((l) => l.length >= 2);
    const probes = [clean].concat(lines);

    const scored = cards.map((card) => {
      const target = normalizeText(card.name);
      const targetWords = target.split(' ').filter((w) => w.length >= 2);
      let best = 0;

      for (const probe of probes) {
        const sim = similarity(probe, target);
        if (sim > best) best = sim;

        if (probe.includes(target) || target.includes(probe)) {
          const ratio = Math.min(probe.length, target.length) / Math.max(probe.length, target.length);
          best = Math.max(best, 0.72 + ratio * 0.28);
        }

        // Coincidencia palabra por palabra (tolera caracteres sueltos leídos por la cámara)
        const probeWords = probe.split(' ').filter((w) => w.length >= 2);
        if (targetWords.length > 0 && probeWords.length > 0) {
          let wordSum = 0;
          for (const tw of targetWords) {
            let maxW = 0;
            for (const pw of probeWords) {
              const ws = similarity(pw, tw);
              if (ws > maxW) maxW = ws;
            }
            wordSum += maxW;
          }
          const avgWordScore = (wordSum / targetWords.length) * 0.94;
          if (avgWordScore > best) best = avgWordScore;
        }
      }

      return {
        card,
        score: Math.round(best * 100)
      };
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }

  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tesseractPromise) return tesseractPromise;
    tesseractPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TESSERACT_CDN;
      script.async = true;
      script.onload = () => {
        if (window.Tesseract) resolve(window.Tesseract);
        else reject(new Error('No se pudo inicializar el motor de lectura.'));
      };
      script.onerror = () => {
        tesseractPromise = null;
        reject(new Error('Necesitas conexión a internet la primera vez para cargar el escáner OCR.'));
      };
      document.head.appendChild(script);
    });
    return tesseractPromise;
  }

  async function startCamera(videoEl) {
    stopCamera();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Tu navegador o esta dirección local no permite abrir la cámara en vivo. Usa el botón "Tomar o subir foto" o abre la web con HTTPS.');
    }
    try {
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      videoEl.srcObject = activeStream;
      await videoEl.play();
      return true;
    } catch (err) {
      stopCamera();
      throw new Error('No pudimos acceder a la cámara (' + (err.message || 'permiso denegado') + '). Puedes usar "Tomar o subir foto" como alternativa.');
    }
  }

  function stopCamera(videoEl) {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
    if (videoEl) {
      videoEl.srcObject = null;
    }
  }

  function preprocessCanvasFromSource(source, sx, sy, sw, sh) {
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(200, Math.round(sw * scale));
    canvas.height = Math.max(80, Math.round(sh * scale));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    // Convertir a alto contraste blanco y negro para mejorar lectura sobre cartas impresas
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const contrasted = Math.min(255, Math.max(0, (gray - 128) * 1.65 + 128));
      d[i] = d[i + 1] = d[i + 2] = contrasted;
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  function captureTitleRegion(videoEl) {
    const vw = videoEl.videoWidth;
    const vh = videoEl.videoHeight;
    if (!vw || !vh) throw new Error('La cámara aún está iniciando.');
    // Coincide con la caja guía horizontal centrada en el visor
    const sw = vw * 0.78;
    const sh = vh * 0.28;
    const sx = (vw - sw) / 2;
    const sy = (vh - sh) / 2;
    return preprocessCanvasFromSource(videoEl, sx, sy, sw, sh);
  }

  function canvasFromImageFile(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        // Si es foto de carta completa, priorizamos la franja superior-media o imagen completa reescalada
        const w = Math.min(1000, img.naturalWidth);
        const h = Math.round((img.naturalHeight / img.naturalWidth) * w);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('No pudimos leer esa imagen.'));
      };
      img.src = url;
    });
  }

  async function scanCanvas(canvas, cards, onStatus) {
    if (onStatus) onStatus('Cargando lector de texto (primera vez)...');
    const Tesseract = await loadTesseract();
    if (onStatus) onStatus('Leyendo el nombre de la carta...');
    const res = await Tesseract.recognize(canvas, 'eng', {
      logger: (m) => {
        if (m && m.status === 'recognizing text' && onStatus) {
          onStatus('Analizando texto: ' + Math.round((m.progress || 0) * 100) + '%');
        }
      }
    });
    const text = (res && res.data && res.data.text) ? res.data.text.trim() : '';
    const matches = matchCardByText(text, cards);
    return { text, matches };
  }

  window.HTS_SCANNER = {
    normalizeText,
    matchCardByText,
    startCamera,
    stopCamera,
    captureTitleRegion,
    canvasFromImageFile,
    scanCanvas
  };
})();
