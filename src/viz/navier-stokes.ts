// 나비에–스토크스 페이지: 원기둥 주위 흐름의 유선·속도 화살표.
// 퍼텐셜 흐름 + 점소용돌이(램–오신 핵) 꼬리 모형을 해석적으로 만들고, 유선은 RK4로 적분한다.
// 레이놀즈 수에 따라 정상 쌍소용돌이(Re < 47) → 카르만 소용돌이 거리 → 난류성 꼬리(Re ≳ 200)로 바뀐다.
import { actionButton, bindSlider, bindSwitch, reducedMotion, whenFluentReady } from './controls';

// ── 화면 기하 (viewBox 560×360, 프레임 x 20..540, y 20..340) ──
const FX0 = 20;
const FX1 = 540;
const FY0 = 20;
const FY1 = 340;
export const CX = 110;
export const CY = 180;
export const R = 38;
const D = 2 * R;
const HALF_H = (FY1 - FY0) / 2;

type Vortex = { x: number; y: number; g: number; rc: number };
export type Model = { re: number; vortices: Vortex[]; lrD: number; st: number };
type Pt = [number, number];

// ── 모형 ──
const RE_CRIT = 47;

/** 재순환 영역 길이 L/D: Re<47에서 ≈0.055·Re, 그 뒤로는 시간평균 기포가 줄어든다. */
function bubbleLength(re: number): number {
  return re < RE_CRIT ? 0.055 * re : Math.max(0.9, 2.6 * Math.pow(RE_CRIT / re, 0.7));
}

/** 스트로할 수 (Roshko 근사). */
export function strouhal(re: number): number {
  return re <= RE_CRIT ? 0 : Math.min(0.21, 0.212 - 2.7 / re);
}

function mulberry32(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 좌표(수학 좌표, 원기둥 중심 원점·y 위쪽)에서의 속도. U = 1. */
export function velocity(vs: Vortex[], x: number, y: number): Pt {
  const r2 = x * x + y * y;
  let u = 1 - (R * R * (x * x - y * y)) / (r2 * r2);
  let v = (-2 * R * R * x * y) / (r2 * r2);
  for (const w of vs) {
    const dx = x - w.x;
    const dy = y - w.y;
    const d2 = dx * dx + dy * dy + 1e-9;
    const f = (w.g / (2 * Math.PI * d2)) * (1 - Math.exp(-d2 / (w.rc * w.rc)));
    u -= f * dy;
    v += f * dx;
  }
  return [u, v];
}

/** 정상 쌍소용돌이: 축 위 정체점이 x = R + L 에 오도록 세기를 이분법으로 맞춘다. */
function bubblePair(lrD: number): Vortex[] {
  const L = lrD * D;
  const ex = R + 0.45 * L;
  const ey = 0.4 * R + 0.1 * L;
  const rc = 0.2 * R + 0.3 * L;
  const make = (g: number): Vortex[] => [
    { x: ex, y: ey, g: -g, rc },
    { x: ex, y: -ey, g, rc },
  ];
  const f = (g: number) => velocity(make(g), R + L, 0)[0];
  let lo = 0;
  let hi = 40 * R;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) lo = mid;
    else hi = mid;
  }
  return make((lo + hi) / 2);
}

/** ph ∈ [0,1): 재생 위상. 0이면 기본(정지) 그림이고, 1은 0과 같은 모양(한 주기)이다. */
export function buildModel(re: number, ph = 0): Model {
  const lrD = bubbleLength(re);
  const st = strouhal(re);
  const vortices = bubblePair(lrD);
  const xMax = FX1 - CX;
  const x0 = R + lrD * D;

  if (re > RE_CRIT) {
    // 카르만 거리: 진폭은 √(Re−Re_c)로 자란다. 파장은 St에 반비례(그림 폭에 맞춰 압축).
    const a = Math.min(1, Math.sqrt((re - RE_CRIT) / 53));
    const lambda = 2.2 * D * (0.2 / st);
    const h = 0.28 * lambda * (0.6 + 0.4 * a);
    const rc0 = 0.28 * D;
    const g0 = 2 * Math.PI * rc0 * 0.65 * a;
    // 위상 ph만큼 소용돌이가 반 파장 흘러간다. 새 소용돌이는 s = 0 에서 서서히 생겨나고(k = 0), ph = 1 이면 ph = 0 과 같은 배열이 된다.
    for (let k = 0; ; k++) {
      const x = x0 + (0.3 + (k - 1 + ph) * 0.5) * lambda;
      if (x > xMax + 0.6 * lambda) break;
      const s = x - x0;
      const born = Math.min(1, s / (0.3 * lambda));
      if (born <= 0) continue;
      const up = k % 2 === 1;
      vortices.push({
        x,
        y: (up ? 1 : -1) * 0.5 * h,
        g: (up ? -1 : 1) * g0 * Math.exp(-s / (6 * D)) * born,
        rc: rc0 * Math.sqrt(1 + s / (2.5 * D)),
      });
    }
  }

  if (re > 200) {
    // 난류성 꼬리: 작은 소용돌이가 무작위(고정 시드)로 흩어진다.
    const n = Math.round((16 * Math.log(re / 200)) / Math.log(5));
    const rnd = mulberry32(20240);
    for (let i = 0; i < 16; i++) {
      const x = x0 + (0.1 + 0.95 * rnd()) * (xMax + 40 - x0);
      const sigma = 0.3 * D + 0.1 * (x - x0);
      const y = (rnd() + rnd() + rnd() - 1.5) * 1.6 * sigma;
      const g = (rnd() < 0.5 ? -1 : 1) * 2 * Math.PI * (4 + 7 * rnd()) * (0.25 + 0.35 * rnd());
      const rc = 4 + 7 * rnd();
      // 작은 소용돌이는 제자리 근처에서 맴돈다(ph = 0 이면 원래 자리).
      const wob = (f: (a: number) => number) => 7 * (f(2 * Math.PI * (ph + i / 16)) - f(2 * Math.PI * (i / 16)));
      const yy = Math.max(-HALF_H + 10, Math.min(HALF_H - 10, y + wob(Math.cos)));
      if (i < n) vortices.push({ x: x + wob(Math.sin), y: yy, g, rc });
    }
  }
  return { re, vortices, lrD, st };
}

// ── 유선 적분 ──
const f1 = (n: number) => n.toFixed(1);

function traceStream(vs: Vortex[], y0: number): Pt[] {
  const xMin = FX0 - CX;
  const xMax = FX1 - CX;
  const ds = 3;
  const dir = (x: number, y: number): Pt => {
    const [u, v] = velocity(vs, x, y);
    const m = Math.hypot(u, v) || 1;
    return [u / m, v / m];
  };
  let x = xMin;
  let y = y0;
  const pts: Pt[] = [[x, y]];
  for (let i = 0; i < 400; i++) {
    if (Math.hypot(...velocity(vs, x, y)) < 0.06) break; // 정체점 근처에서 멈춤
    const k1 = dir(x, y);
    const k2 = dir(x + 0.5 * ds * k1[0], y + 0.5 * ds * k1[1]);
    const k3 = dir(x + 0.5 * ds * k2[0], y + 0.5 * ds * k2[1]);
    const k4 = dir(x + ds * k3[0], y + ds * k3[1]);
    x += (ds / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    y += (ds / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    const r = Math.hypot(x, y);
    if (r < R) {
      pts.push([(x / r) * R, (y / r) * R]);
      break;
    }
    if (Math.abs(y) > HALF_H) {
      pts.push([x, Math.sign(y) * HALF_H]);
      break;
    }
    pts.push([x, y]);
    if (x > xMax) {
      pts[pts.length - 1] = [xMax, y];
      break;
    }
  }
  return pts;
}

const screen = ([x, y]: Pt): string => `${f1(CX + x)},${f1(CY - y)}`;

/** 유선 경로들(<path> 문자열). 입구에서 20px 간격으로 15개를 띄운다. */
export function streamlinesSvg(m: Model): string {
  let out = '';
  for (let j = -7; j <= 7; j++) {
    const pts = traceStream(m.vortices, j * 20);
    out += `<path d="M${pts.map(screen).join(' L')}"></path>`;
  }
  return out;
}

/** 속도 화살표(선 + 끝점 원). 길이는 속력에 비례한다. */
export function arrowsSvg(m: Model): string {
  let out = '';
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 5; j++) {
      const sx = 56 + i * 66;
      const sy = 52 + j * 64;
      const x = sx - CX;
      const y = CY - sy;
      if (Math.hypot(x, y) < R + 10) continue;
      const [u, v] = velocity(m.vortices, x, y);
      const sp = Math.hypot(u, v);
      const len = Math.max(3, 24 * Math.min(sp, 1.5));
      const ex = sx + (u / (sp || 1)) * len;
      const ey = sy - (v / (sp || 1)) * len;
      out += `<line x1="${f1(sx)}" y1="${f1(sy)}" x2="${f1(ex)}" y2="${f1(ey)}"></line><circle cx="${f1(ex)}" cy="${f1(ey)}" r="2.2"></circle>`;
    }
  }
  return out;
}

/** 꼬리 소용돌이 핵을 옅은 원으로 표시(시계 방향은 브랜드색, 반시계는 주황). */
export function vorticesSvg(m: Model): string {
  return m.vortices
    .filter((w) => CX + w.x < FX1 + 10)
    .map((w) => {
      const c = w.g < 0 ? 'var(--colorBrandForeground1)' : 'var(--colorPaletteDarkOrangeForeground1)';
      return `<circle cx="${f1(CX + w.x)}" cy="${f1(CY - w.y)}" r="${f1(w.rc)}" fill="${c}" fill-opacity="0.14"></circle>`;
    })
    .join('');
}

// ── 문구 ──
export function regimeText(m: Model): { basic: string; expert: string; aria: string } {
  const re = m.re;
  if (re <= RE_CRIT)
    return {
      basic: '잔잔한 흐름 · 뒤쪽에 쌍둥이 소용돌이',
      expert: `정상 재순환 영역 · L/D ≈ ${m.lrD.toFixed(1)}`,
      aria: '장애물 뒤에 대칭인 한 쌍의 소용돌이가 머무는 정상적인 흐름.',
    };
  if (re <= 200)
    return {
      basic: '소용돌이가 번갈아 떨어져 나감',
      expert: `카르만 소용돌이 거리 · St ≈ ${m.st.toFixed(2)}`,
      aria: '장애물 뒤에서 소용돌이가 위아래로 번갈아 떨어져 나가는 카르만 소용돌이 거리.',
    };
  return {
    basic: '꼬리가 어지러워지는 난류',
    expert: `난류성 꼬리 · 작은 소용돌이 ${m.vortices.length}개`,
    aria: '장애물 뒤 꼬리가 크고 작은 소용돌이로 어지러워지는 난류성 흐름.',
  };
}

// ── DOM 바인딩 ──
const PHASE_PER_SEC = 0.6; // 재생 속도: 1초에 0.6주기(꼬리 소용돌이가 반 파장 × 0.6 흘러간다)
const DASH_PX_PER_SEC = 70; // 유선 점선이 흘러가는 속도
const DASH = [10, 8];
const SNAPSHOT_STEP = 0.37; // 모션 감소 설정: 클릭 한 번에 건너뛰는 위상

function mount() {
  const svg = document.getElementById('ns-flow');
  const stream = document.getElementById('ns-stream');
  const arrows = document.getElementById('ns-arrows');
  const vort = document.getElementById('ns-vort');
  const tb = document.getElementById('ns-regime-b');
  const te = document.getElementById('ns-regime-e');
  if (!svg || !stream || !arrows || !vort) return;

  let re = 0;
  let ph = 0; // 재생 위상 [0,1)
  let m = buildModel(60, 0);
  let playing = false;
  let raf = 0;
  let last = 0;
  let lastStream = 0;
  let clock = 0; // 점선 이동용 누적 시간(초)

  const drawStream = () => (stream.innerHTML = streamlinesSvg(m));
  const drawLight = () => {
    arrows.innerHTML = arrowsSvg(m);
    vort.innerHTML = vorticesSvg(m);
  };
  const drawText = () => {
    const t = regimeText(m);
    if (tb) tb.textContent = t.basic;
    if (te) te.textContent = t.expert;
    svg.setAttribute('aria-label', `원기둥을 지나는 흐름의 유선 (Re = ${re}). ${t.aria}`);
  };
  const setDash = (on: boolean) => {
    if (on) {
      stream.setAttribute('stroke-dasharray', DASH.join(' '));
      stream.setAttribute('stroke-dashoffset', String(-((clock * DASH_PX_PER_SEC) % (DASH[0] + DASH[1]))));
    } else {
      stream.removeAttribute('stroke-dasharray');
      stream.removeAttribute('stroke-dashoffset');
    }
  };

  const btn = actionButton();
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    playing = false;
    btn.pressed(false);
    btn.set('흐름 재생', 'play');
    setDash(false);
  };
  const tick = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    clock += dt;
    ph = (ph + dt * PHASE_PER_SEC) % 1;
    m = buildModel(re, ph);
    drawLight();
    setDash(true);
    // 유선은 적분 비용이 커서 약 15fps로만 다시 그린다.
    if (now - lastStream >= 66) {
      lastStream = now;
      drawStream();
    }
    raf = requestAnimationFrame(tick);
  };
  const play = () => {
    if (playing) return;
    playing = true;
    btn.pressed(true);
    btn.set('일시정지', 'pause');
    last = performance.now();
    lastStream = 0;
    raf = requestAnimationFrame(tick);
  };
  btn.onClick(() => {
    if (reducedMotion()) {
      // 연속 애니메이션 대신 더 나중 시점의 정지 그림 한 장.
      ph = (ph + SNAPSHOT_STEP) % 1;
      m = buildModel(re, ph);
      drawStream();
      drawLight();
      return;
    }
    if (playing) stop();
    else play();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) stop();
  });

  bindSlider(
    '레이놀즈',
    (v) => {
      re = v;
      m = buildModel(re, ph);
      drawText();
      // 재생 중이면 다음 프레임이 그리므로 중복 렌더를 피한다.
      if (!playing) {
        drawStream();
        drawLight();
      }
    },
    (v) => `레이놀즈 수 Re = ${v}`,
  );
  bindSwitch('속도 화살표', (on) => arrows.setAttribute('display', on ? 'inline' : 'none'));
}

if (typeof document !== 'undefined') void whenFluentReady().then(mount);
