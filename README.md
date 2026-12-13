# Here to Slay — Guía y Traductor en Español

Web app móvil ligera diseñada para explicar **Here to Slay** en la mesa de juego y traducir al instante las cartas del juego base al español, sin que tus amigos tengan que descargar ninguna aplicación.

Proyecto fan de desarrollo guiado por **Esteban J Molina** ([`@moliech`](https://github.com/moliech)). *Here to Slay*, sus personajes, reglas y mecánicas pertenecen a **Unstable Games**.

🔗 **Enlace público (GitHub Pages):** https://moliech.github.io/here-to-slay-guia/

---

## ¿Qué incluye?

- **Reglas en 9 diapositivas interactivas:** Objetivo del juego, preparación de la mesa, los 3 Puntos de Acción (`1 PA`, `2 PA`, `3 PA`), las 6 clases con sus íconos, Héroes/Objetos/Magia, Modificadores y Desafíos (`0 PA`), Líderes de Grupo (y su diferencia con Héroes), cómo cazar Monstruos paso a paso, y diccionario de palabras clave.
- **Traductor de las 95 cartas únicas del juego base (136 cartas físicas):**
  - 6 Líderes de Grupo (*Party Leaders*)
  - 15 Monstruos (*Monsters*)
  - 48 Héroes (*Heroes* — 8 por clase)
  - 12 Objetos (*Items*, incluidos Objetos Malditos)
  - 8 Magias (*Magic*)
  - 5 Modificadores (*Modifiers*) y Desafío (*Challenge*)
  - Búsqueda instantánea por nombre en inglés o texto en español + filtros por tipo y clase.
- **Escáner de cartas con cámara (OCR en el navegador):** Encuadra el título en inglés de la carta (o sube una foto) para identificarla usando `Tesseract.js` y búsqueda difusa.
- **Referencia rápida y QR integrado:** Tabla de costos por turno, 5 dudas frecuentes de la primera partida y código QR generado localmente para invitar a toda la mesa.
- **PWA con soporte offline:** Una vez abierta en un enlace `HTTPS`, guarda los recursos estáticos en caché para seguir funcionando incluso sin señal.

---

## Estructura del proyecto

```text
here-to-slay-guia/
├── index.html            # Estructura principal y modales (Detalle, Escáner, QR)
├── styles.css            # Estilos inspirados en el manual y cartas originales
├── manifest.webmanifest  # Configuración PWA instalable
├── icon.svg              # Ícono vectorial de la app
├── sw.js                 # Service Worker para funcionamiento offline
├── .nojekyll             # Sirve archivos estáticos directo en GitHub Pages
├── data/
│   ├── rules.js          # 9 slides de reglas, clases, palabras clave y FAQ
│   └── cards.js          # Catálogo completo de 95 cartas base traducidas
└── js/
    ├── icons.js          # Íconos SVG de clases/tipos y generador QR offline
    ├── scanner.js        # Cámara, recorte de título, OCR y coincidencia difusa
    └── app.js            # Navegación, filtros, buscador y control de modales
```

---

## Cómo usarla en local o publicarla

### Abrir en local
- **Opción rápida:** haz doble clic en `index.html` para abrirla directamente en tu navegador.
- **Con servidor local** (recomendado para probar el Service Worker):
  ```bash
  python -m http.server 8123
  ```
  Luego abre `http://localhost:8123` en tu navegador.

> **Nota sobre la cámara:** los navegadores móviles solo habilitan la cámara en vivo desde páginas con `HTTPS` (como GitHub Pages). En modo local puedes usar el botón *"Tomar o subir foto"* dentro del escáner.

### Activar GitHub Pages
1. Ve a **Settings → Pages** en este repositorio.
2. En **Build and deployment**, selecciona **Source: `Deploy from a branch`**.
3. Elige la rama **`main`** y la carpeta **`/ (root)`**, y haz clic en **Save**.
4. En ~1 minuto quedará disponible en https://moliech.github.io/here-to-slay-guia/.

---

## Aviso

Proyecto fan hecho sin fines de lucro como apoyo en mesa para hispanohablantes. *Here to Slay* y todos sus personajes, reglas y mecánicas pertenecen a **Unstable Games**.
