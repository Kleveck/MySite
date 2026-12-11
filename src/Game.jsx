import { useEffect, useRef, useState } from 'react';
import './Game.css';

// "Bug Runner": a small endless runner drawn on a <canvas>.
// The developer runs through a pixel landscape and jumps over bugs.

const P = 4; // size of one "pixel" in canvas units
const HEIGHT = 260;
const GROUND_OFFSET = 56; // distance from the bottom of the canvas to the ground line
const GRAVITY = 2600;
const JUMP_VELOCITY = -820;
const START_SPEED = 330;
const MAX_SPEED = 820;

const DISPLAY_FONT = "'Bebas Neue', Impact, 'Arial Narrow', sans-serif";

const COLORS = {
  skyTop: '#2a1450',
  skyMid: '#c43b8c',
  skyLow: '#ffb347',
  sun: '#ffd27a',
  far: '#4a2370',
  palm: '#1a0d2b',
  road: '#1a0d2b',
  ground: '#ffd27a',
  lane: '#5a3a7a',
  hero: '#1a0d2b',
  bug: '#3b0f4f',
  text: '#fff4ec',
  hudDim: '#ffe3f0',
  hudShadow: '#1a0d2b',
  cash: '#8df58d',
  starOn: '#fff4ec',
  starOff: 'rgba(26, 13, 43, 0.45)',
  wasted: '#ff4f5e',
};

// Sprites: each string is a row, '#' is a filled pixel.
const HERO_RUN = [
  [
    '..###..',
    '.#####.',
    '..###..',
    '...#...',
    '.#####.',
    '#.###.#',
    '..#.#..',
    '..#.#..',
    '.##.##.',
  ],
  [
    '..###..',
    '.#####.',
    '..###..',
    '...#...',
    '.#####.',
    '#.###.#',
    '.#...#.',
    '#.....#',
    '#.....#',
  ],
];
const HERO_JUMP = [
  '..###..',
  '.#####.',
  '..###..',
  '#..#..#',
  '.#####.',
  '..###..',
  '..#.#..',
  '.#...#.',
  '.......',
];
const BUG = [
  [
    '#.....#',
    '.#...#.',
    '..###..',
    '.#####.',
    '#######',
    '.#####.',
    '#.#.#.#',
  ],
  [
    '.#...#.',
    '.#...#.',
    '..###..',
    '.#####.',
    '#######',
    '.#####.',
    '.#.#.#.',
  ],
];

function drawSprite(ctx, sprite, x, y, color) {
  ctx.fillStyle = color;
  for (let r = 0; r < sprite.length; r++) {
    const row = sprite[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c] === '#') ctx.fillRect(Math.round(x + c * P), Math.round(y + r * P), P, P);
    }
  }
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const spriteW = (s) => s[0].length * P;
const spriteH = (s) => s.length * P;

function createState(width) {
  return {
    mode: 'idle', // idle | running | over
    t: 0,
    speed: START_SPEED,
    distance: 0,
    hero: { y: 0, vy: 0, onGround: true },
    jumpHeld: false,
    obstacles: [],
    nextSpawn: 1.2,
    // Background layers wrap around after a full "span", so spacing stays even on any width
    farSpan: 6 * Math.max(width / 4, 200),
    far: Array.from({ length: 6 }, (_, i) => ({ x: i * Math.max(width / 4, 200), h: 50 + ((i * 37) % 60) })),
    nearSpan: 8 * Math.max(width / 6, 170),
    near: Array.from({ length: 8 }, (_, i) => ({ x: i * Math.max(width / 6, 170) + ((i * 29) % 40), s: 0.7 + ((i * 13) % 7) / 10 })),
    dashes: Array.from({ length: 24 }, (_, i) => ({ x: i * 48 + ((i * 17) % 20), w: 4 + ((i * 7) % 12) })),
  };
}

export default function Game({ labels }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const visibleRef = useRef(false);
  const labelsRef = useRef(labels);
  const bestRef = useRef(Number(localStorage.getItem('bugRunnerBest')) || 0);
  const [mode, setMode] = useState('idle');

  useEffect(() => { labelsRef.current = labels; }, [labels]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(HEIGHT * dpr);
      canvas.style.height = `${HEIGHT}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      if (!stateRef.current) stateRef.current = createState(width);
    };
    resize();

    const groundY = () => HEIGHT - GROUND_OFFSET;
    const heroX = () => Math.max(40, Math.min(90, width * 0.08));

    const setGameMode = (m) => {
      stateRef.current.mode = m;
      setMode(m);
    };

    const start = () => {
      stateRef.current = { ...createState(width), mode: 'running' };
      setMode('running');
    };

    const jump = () => {
      const s = stateRef.current;
      if (s.mode !== 'running') { start(); return; }
      if (s.hero.onGround) {
        s.hero.vy = JUMP_VELOCITY;
        s.hero.onGround = false;
      }
      s.jumpHeld = true;
    };
    const release = () => {
      const s = stateRef.current;
      s.jumpHeld = false;
      if (s.hero.vy < -300) s.hero.vy = -300; // short hop when the key is released early
    };

    const spawn = (s) => {
      const count = s.speed > 520 && Math.random() < 0.35 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        s.obstacles.push({ x: width + 20 + i * (spriteW(BUG[0]) + 6), frame: 0 });
      }
      const gap = 0.75 + Math.random() * 0.9;
      s.nextSpawn = gap * (START_SPEED / s.speed) * 1.6 + 0.35;
    };

    const update = (dt) => {
      const s = stateRef.current;
      s.t += dt;
      const scroll = s.mode === 'running' ? s.speed : reducedMotion ? 0 : 60;

      // Parallax background
      for (const m of s.far) {
        m.x -= scroll * 0.15 * dt;
        if (m.x < -160) m.x += s.farSpan;
      }
      for (const tr of s.near) {
        tr.x -= scroll * 0.4 * dt;
        if (tr.x < -60) tr.x += s.nearSpan;
      }
      for (const d of s.dashes) {
        d.x -= scroll * dt;
        if (d.x < -20) d.x += 24 * 48;
      }

      if (s.mode !== 'running') return;

      s.speed = Math.min(MAX_SPEED, s.speed + 9 * dt);
      s.distance += s.speed * dt;

      // Hero physics
      const h = s.hero;
      if (!h.onGround) {
        h.vy += GRAVITY * (h.vy < 0 && !s.jumpHeld ? 1.6 : 1) * dt;
        h.y += h.vy * dt;
        if (h.y >= 0) { h.y = 0; h.vy = 0; h.onGround = true; }
      }

      // Obstacles
      s.nextSpawn -= dt;
      if (s.nextSpawn <= 0) spawn(s);
      for (const o of s.obstacles) o.x -= s.speed * dt;
      s.obstacles = s.obstacles.filter((o) => o.x > -40);

      // Collision (with a small forgiving inset)
      const hx = heroX() + 4;
      const hy = groundY() - spriteH(HERO_JUMP) + h.y + 4;
      const hw = spriteW(HERO_JUMP) - 8;
      const hh = spriteH(HERO_JUMP) - 6;
      for (const o of s.obstacles) {
        const ox = o.x + 3;
        const oy = groundY() - spriteH(BUG[0]) + 3;
        const ow = spriteW(BUG[0]) - 6;
        const oh = spriteH(BUG[0]) - 3;
        if (hx < ox + ow && hx + hw > ox && hy < oy + oh && hy + hh > oy) {
          const score = Math.floor(s.distance / 40);
          if (score > bestRef.current) {
            bestRef.current = score;
            localStorage.setItem('bugRunnerBest', String(score));
          }
          setGameMode('over');
          break;
        }
      }
    };

    const draw = () => {
      const s = stateRef.current;
      const gy = groundY();
      const L = labelsRef.current;
      const narrow = width < 480;

      // Sunset sky
      const sky = ctx.createLinearGradient(0, 0, 0, gy);
      sky.addColorStop(0, COLORS.skyTop);
      sky.addColorStop(0.55, COLORS.skyMid);
      sky.addColorStop(1, COLORS.skyLow);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, gy);

      // Striped sun sitting on the horizon
      const sunX = width * 0.62;
      const sunR = Math.min(70, width * 0.12);
      ctx.fillStyle = COLORS.sun;
      ctx.beginPath();
      ctx.arc(sunX, gy - 6, sunR, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = COLORS.skyLow;
      for (let i = 0; i < 5; i++) {
        const y = gy - 8 - sunR * 0.55 + i * (sunR * 0.13);
        ctx.fillRect(sunX - sunR, y, sunR * 2, 2 + i);
      }

      // Far hills
      ctx.fillStyle = COLORS.far;
      for (const m of s.far) {
        ctx.beginPath();
        ctx.moveTo(m.x, gy);
        ctx.quadraticCurveTo(m.x + 80, gy - m.h * 1.4, m.x + 160, gy);
        ctx.fill();
      }

      // Palm trees
      ctx.strokeStyle = COLORS.palm;
      ctx.lineCap = 'round';
      for (const tr of s.near) {
        const hgt = 70 * tr.s;
        const topX = tr.x + 10 * tr.s;
        const topY = gy - hgt;
        ctx.lineWidth = 4 * tr.s;
        ctx.beginPath();
        ctx.moveTo(tr.x, gy);
        ctx.quadraticCurveTo(tr.x + 2, gy - hgt * 0.5, topX, topY);
        ctx.stroke();
        ctx.lineWidth = 5 * tr.s;
        for (const [dx, dy] of [[-26, 10], [26, 10], [-20, -8], [20, -8], [0, -12]]) {
          ctx.beginPath();
          ctx.moveTo(topX, topY);
          ctx.quadraticCurveTo(topX + dx * 0.5 * tr.s, topY + (dy - 10) * tr.s, topX + dx * tr.s, topY + dy * tr.s);
          ctx.stroke();
        }
      }

      // Road
      ctx.fillStyle = COLORS.road;
      ctx.fillRect(0, gy, width, HEIGHT - gy);
      ctx.fillStyle = COLORS.ground;
      ctx.fillRect(0, gy, width, 2);
      ctx.fillStyle = COLORS.lane;
      for (const d of s.dashes) ctx.fillRect(d.x, gy + 26, d.w * 2, 3);

      // Bugs
      for (const o of s.obstacles) {
        const frame = BUG[Math.floor(s.t * 8) % 2];
        drawSprite(ctx, frame, o.x, gy - spriteH(frame), COLORS.bug);
      }

      // Hero
      const h = s.hero;
      const sprite = !h.onGround ? HERO_JUMP : HERO_RUN[s.mode === 'over' ? 0 : Math.floor(s.t * (s.mode === 'running' ? 10 : 4)) % 2];
      drawSprite(ctx, sprite, heroX(), gy - spriteH(sprite) + h.y, COLORS.hero);

      // HUD: cash counter and wanted stars
      const score = Math.floor(s.distance / 40);
      const money = (n) => `$${String(n).padStart(6, '0')}`;
      ctx.textAlign = 'right';
      ctx.font = `${narrow ? 26 : 32}px ${DISPLAY_FONT}`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = COLORS.hudShadow;
      ctx.strokeText(money(score), width - 16, narrow ? 32 : 38);
      ctx.fillStyle = COLORS.cash;
      ctx.fillText(money(score), width - 16, narrow ? 32 : 38);

      const wanted = s.mode === 'idle' ? 0 : Math.min(5, 1 + Math.floor((s.speed - START_SPEED) / 90));
      ctx.font = `${narrow ? 16 : 20}px ${DISPLAY_FONT}`;
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = i < wanted ? COLORS.starOn : COLORS.starOff;
        ctx.fillText('★', width - 16 - (4 - i) * (narrow ? 15 : 19), narrow ? 52 : 62);
      }
      ctx.font = `${narrow ? 15 : 18}px ${DISPLAY_FONT}`;
      ctx.fillStyle = COLORS.hudDim;
      ctx.fillText(`${L.best} ${money(bestRef.current)}`, width - 16, narrow ? 70 : 84);

      if (s.mode !== 'running') {
        ctx.textAlign = 'center';
        const blink = reducedMotion || Math.floor(s.t * 2) % 2 === 0;
        let top = HEIGHT / 2 - 40;
        if (s.mode === 'over') {
          ctx.font = `${narrow ? 48 : 64}px ${DISPLAY_FONT}`;
          ctx.lineWidth = 6;
          ctx.strokeStyle = COLORS.hudShadow;
          ctx.strokeText('WASTED', width / 2, top + 6);
          ctx.fillStyle = COLORS.wasted;
          ctx.fillText('WASTED', width / 2, top + 6);
          top += 30;
        }
        ctx.font = `600 ${narrow ? 13 : 15}px Inter, system-ui, sans-serif`;
        const msg = s.mode === 'over' ? L.over : L.start;
        const lines = wrapText(ctx, msg, width - 40);
        // Outlined text so it stays readable over the palms
        const outlined = (text, x, y, color) => {
          ctx.lineWidth = 4;
          ctx.strokeStyle = COLORS.hudShadow;
          ctx.strokeText(text, x, y);
          ctx.fillStyle = color;
          ctx.fillText(text, x, y);
        };
        if (blink || s.mode === 'over') lines.forEach((line, i) => outlined(line, width / 2, top + i * 18, COLORS.text));
        if (s.mode === 'idle') {
          ctx.font = `${narrow ? 12 : 13}px Inter, system-ui, sans-serif`;
          outlined(L.hint, width / 2, top + lines.length * 18 + 4, COLORS.hudDim);
        }
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visibleRef.current && !document.hidden) {
        update(dt);
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    // Keyboard controls only while the game is on screen, so SPACE still scrolls the CV.
    const onKeyDown = (e) => {
      if (!visibleRef.current) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        if (!e.repeat) jump();
      }
    };
    const onKeyUp = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') release();
    };
    const onPointerDown = (e) => { e.preventDefault(); jump(); };
    const onPointerUp = () => release();

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.intersectionRatio > 0.5;
      if (!visibleRef.current && stateRef.current.mode === 'running') setGameMode('over');
    }, { threshold: [0, 0.5, 1] });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <div className="monitor">
      <div className="monitor-screen" ref={wrapRef}>
        <canvas
          ref={canvasRef}
          className="game-canvas"
          role="img"
          aria-label={`Bug Runner mini-game. ${mode === 'running' ? '' : labels.start}`}
        />
      </div>
    </div>
  );
}
