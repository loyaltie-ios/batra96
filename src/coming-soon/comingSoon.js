import { telegramContact, maxContact, whatsappContact } from '../contact.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function bindContactLinks() {
  const tgEl = document.getElementById('cta-telegram');
  const maxEl = document.getElementById('cta-max');
  const waEl = document.getElementById('cta-whatsapp');

  if (tgEl) tgEl.href = telegramContact;
  if (maxEl) {
    maxEl.href = maxContact;
    if (maxContact.startsWith('#')) {
      maxEl.removeAttribute('target');
      maxEl.removeAttribute('rel');
    }
  }
  if (waEl) {
    waEl.href = whatsappContact;
    if (whatsappContact.startsWith('#')) {
      waEl.removeAttribute('target');
      waEl.removeAttribute('rel');
    }
  }
}

/* --------------------------------------------------------------------------
 * 1. Animated shadcn.io-inspired ASCII wave pattern background (Canvas 2D)
 * -------------------------------------------------------------------------- */
function initAsciiBackground() {
  const canvas = document.getElementById('ascii-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const CELL_W = 11;
  const CELL_H = 16;
  const GLYPHS_LOW = ['.', '.', ':', ':', '+', '+', '='];
  const WORDS = ['BATRA', 'STUDIO', 'DESIGN', 'WEB', 'SYSTEM', 'CRAFT'];
  const WORD_STREAM = WORDS.join('++');

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let dpr = 1;

  const pointer = {
    x: -9999,
    y: -9999,
    active: false,
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '500 11px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    cols = Math.ceil(width / CELL_W) + 1;
    rows = Math.ceil(height / CELL_H) + 1;
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true },
  );
  window.addEventListener(
    'pointerleave',
    () => {
      pointer.active = false;
    },
    { passive: true },
  );

  resize();

  function hash(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function renderFrame(timeMs) {
    const t = timeMs * 0.00055;
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const rxMax = Math.max(width * 0.5, 1);
    const ryMax = Math.max(height * 0.5, 1);

    for (let r = 0; r < rows; r++) {
      const py = r * CELL_H + CELL_H * 0.5;
      const ny = (py - cy) / ryMax; // -1 .. 1

      for (let c = 0; c < cols; c++) {
        const px = c * CELL_W + CELL_W * 0.5;
        const nx = (px - cx) / rxMax; // -1 .. 1

        // Radial mask: sparser in center (behind the card), richer around corners & edges
        const radial = Math.sqrt(nx * nx * 1.05 + ny * ny * 1.15);
        const edgeWeight = Math.max(0, Math.min(1, (radial - 0.36) / 0.72));

        // Flowing organic wave clusters inspired by shadcn.io/ui
        const w1 = Math.sin(c * 0.075 - t * 1.35 + Math.cos(r * 0.11 + t * 0.7) * 1.4);
        const w2 = Math.cos(r * 0.12 + c * 0.045 + t * 0.9);
        const w3 = Math.sin((nx * 2.4 - ny * 2.1) * 1.8 + t * 0.8);
        let density = (w1 * 0.42 + w2 * 0.35 + w3 * 0.23) * 0.5 + 0.5;

        // Emphasize top-right, bottom-left, and bottom-right clusters like the reference
        const cornerAccent =
          Math.exp(-((nx - 0.92) ** 2 * 2.2 + (ny + 0.78) ** 2 * 3.0)) * 0.52 +
          Math.exp(-((nx + 0.92) ** 2 * 2.4 + (ny - 0.82) ** 2 * 3.2)) * 0.48 +
          Math.exp(-((nx - 0.9) ** 2 * 2.5 + (ny - 0.82) ** 2 * 3.2)) * 0.46;

        let energy = density * (0.38 + edgeWeight * 0.78) + cornerAccent * 0.65;

        // Subtle interactive cursor wake
        let pointerBoost = 0;
        if (pointer.active) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 26000) {
            pointerBoost = (1 - Math.sqrt(distSq) / 161) * 0.45;
            energy += pointerBoost;
          }
        }

        if (energy < 0.34) continue;

        let ch;
        let alpha;

        if (energy > 0.92) {
          // Dense high-energy bands reveal crisp uppercase stream tokens
          const idx = (c + r * 3 + Math.floor(t * 2)) % WORD_STREAM.length;
          ch = WORD_STREAM[idx < 0 ? idx + WORD_STREAM.length : idx];
          alpha = Math.min(0.62, 0.24 + (energy - 0.85) * 0.55 + pointerBoost * 0.35);
        } else if (energy > 0.72) {
          const sym = ['+', '+', '*', '=', '/', '#'];
          ch = sym[Math.floor(hash(c, r) * sym.length)];
          alpha = Math.min(0.46, 0.14 + (energy - 0.65) * 0.45 + pointerBoost * 0.3);
        } else {
          const idx = Math.min(
            GLYPHS_LOW.length - 1,
            Math.floor(((energy - 0.34) / 0.38) * GLYPHS_LOW.length),
          );
          ch = GLYPHS_LOW[idx];
          alpha = Math.min(0.26, 0.05 + (energy - 0.34) * 0.34 + pointerBoost * 0.25);
        }

        // Cool monochrome silver-white palette
        const blueTint = pointerBoost > 0.08 ? 255 : 242;
        ctx.fillStyle = `rgba(226, 232, ${blueTint}, ${alpha.toFixed(3)})`;
        ctx.fillText(ch, px, py);
      }
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(renderFrame);
    }
  }

  requestAnimationFrame(renderFrame);
}

/* --------------------------------------------------------------------------
 * 2. Smooth 3D Tilt + Cursor Glare Card (ReactBits / KokonutUI inspired)
 * -------------------------------------------------------------------------- */
function initTiltedSpotlightCard() {
  const card = document.getElementById('tilt-card');
  if (!card) return;

  const MAX_TILT_X = 7.5; // degrees
  const MAX_TILT_Y = 8.5; // degrees

  const state = {
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    currentRx: 0,
    currentRy: 0,
    currentScale: 1,
    targetMx: 50,
    targetMy: 50,
    currentMx: 50,
    currentMy: 50,
    hovered: false,
    rafId: null,
  };

  function tick() {
    const ease = state.hovered ? 0.12 : 0.08;
    state.currentRx += (state.targetRx - state.currentRx) * ease;
    state.currentRy += (state.targetRy - state.currentRy) * ease;
    state.currentScale += (state.targetScale - state.currentScale) * ease;
    state.currentMx += (state.targetMx - state.currentMx) * 0.16;
    state.currentMy += (state.targetMy - state.currentMy) * 0.16;

    card.style.setProperty('--rx', `${state.currentRx.toFixed(3)}deg`);
    card.style.setProperty('--ry', `${state.currentRy.toFixed(3)}deg`);
    card.style.setProperty('--scale', state.currentScale.toFixed(4));
    card.style.setProperty('--mx', `${state.currentMx.toFixed(2)}%`);
    card.style.setProperty('--my', `${state.currentMy.toFixed(2)}%`);

    const settled =
      !state.hovered &&
      Math.abs(state.currentRx) < 0.01 &&
      Math.abs(state.currentRy) < 0.01 &&
      Math.abs(state.currentScale - 1) < 0.0005;

    if (settled) {
      state.rafId = null;
      return;
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function ensureTick() {
    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  if (prefersReducedMotion) return;

  card.addEventListener('pointerenter', () => {
    state.hovered = true;
    state.targetScale = 1.015;
    card.classList.add('is-hovered');
    card.style.setProperty('--glow-opacity', '1');
    ensureTick();
  });

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    // Tilt smoothly toward/away from cursor
    state.targetRy = (x - 0.5) * 2 * MAX_TILT_Y;
    state.targetRx = (0.5 - y) * 2 * MAX_TILT_X;
    state.targetMx = x * 100;
    state.targetMy = y * 100;
    ensureTick();
  });

  card.addEventListener('pointerleave', () => {
    state.hovered = false;
    state.targetRx = 0;
    state.targetRy = 0;
    state.targetScale = 1;
    card.classList.remove('is-hovered');
    card.style.setProperty('--glow-opacity', '0');
    ensureTick();
  });
}

bindContactLinks();
initAsciiBackground();
initTiltedSpotlightCard();
