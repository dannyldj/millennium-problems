// 리만 가설 페이지: 영점 지도(복소평면)·Hardy Z-함수는 높이 t 범위와 '자명한 영점' 스위치로,
// 소수 세기 그래프는 x 범위 세그먼트로 구동된다. 위쪽은 SVG 문자열을 돌려주는 순수 함수, 아래쪽이 DOM 연결부.
import { actionButton, bindSegmented, bindSlider, bindSwitch, reducedMotion } from './controls';

/* ───────────── 수학: 영점, Z(t) ───────────── */

/** 처음 30개 비자명 영점의 높이 γₙ (ζ(½ + iγ) = 0). */
export const ZEROS: readonly number[] = [
  14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832,
  52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.14484,
  79.337375, 82.910381, 84.735493, 87.425275, 88.809111, 92.491899, 94.651344, 95.870634, 98.831194, 101.317851,
];

/** 0 < γ ≤ T 인 영점. */
export const zerosUpTo = (T: number) => ZEROS.filter((g) => g <= T);

type C = [number, number];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};

/** Riemann–Siegel θ(t) = Im lnΓ(¼ + it/2) − (t/2) ln π. 인수를 8칸 밀어 올린 뒤 스털링 급수. */
export function theta(t: number): number {
  const N = 8;
  const a = 0.25 + N;
  const b = t / 2;
  const r2 = a * a + b * b;
  const w: C = [a / r2, -b / r2]; // 1/z
  const w2 = cmul(w, w);
  const w3 = cmul(w2, w);
  const w5 = cmul(w3, w2);
  const w7 = cmul(w5, w2);
  const lnr = 0.5 * Math.log(r2);
  const ph = Math.atan2(b, a);
  let im = (a - 0.5) * ph + b * lnr - b; // Im[(z − ½) ln z − z]
  im += w[1] / 12 - w3[1] / 360 + w5[1] / 1260 - w7[1] / 1680;
  for (let k = 0; k < N; k++) im -= Math.atan2(b, 0.25 + k);
  return im - (t / 2) * Math.log(Math.PI);
}

const EM_M = 60;
const LN_N = Array.from({ length: EM_M + 1 }, (_, n) => (n ? Math.log(n) : 0));
/** B₂ₖ / (2k)! , k = 1..10 */
const EM_COEF = (() => {
  const B = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510, 43867 / 798, -174611 / 330];
  let fact = 1;
  return B.map((b, i) => {
    fact *= (2 * i + 1) * (2 * i + 2);
    return b / fact;
  });
})();

/** ζ(½ + it): 오일러–매클로린 합 (0 ≤ t ≤ ~150에서 충분히 정확). */
export function zetaHalf(t: number): C {
  const M = EM_M;
  let re = 0;
  let im = 0;
  for (let n = 1; n < M; n++) {
    const m = n ** -0.5;
    const ang = t * LN_N[n];
    re += m * Math.cos(ang);
    im -= m * Math.sin(ang);
  }
  const c = Math.cos(t * LN_N[M]);
  const sn = -Math.sin(t * LN_N[M]); // e^{−it ln M} = c + i·sn
  // M^{1−s}/(s−1), s − 1 = −½ + it
  const q = cdiv([Math.sqrt(M) * c, Math.sqrt(M) * sn], [-0.5, t]);
  re += q[0];
  im += q[1];
  // M^{−s}/2
  const mh = M ** -0.5;
  re += (mh * c) / 2;
  im += (mh * sn) / 2;
  // Σ B₂ₖ/(2k)! · s(s+1)…(s+2k−2) · M^{−s−2k+1}
  let P: C = [0.5, t];
  let pw = mh / M; // M^{−1/2}·M^{−(2k−1)}
  for (let k = 1; k <= EM_COEF.length; k++) {
    if (k > 1) {
      P = cmul(cmul(P, [0.5 + 2 * k - 3, t]), [0.5 + 2 * k - 2, t]);
      pw /= M * M;
    }
    const term = cmul(P, [pw * c, pw * sn]);
    re += EM_COEF[k - 1] * term[0];
    im += EM_COEF[k - 1] * term[1];
  }
  return [re, im];
}

/** Hardy Z(t) = e^{iθ(t)} ζ(½ + it) (실숫값). */
export function hardyZ(t: number): number {
  const th = theta(t);
  const [a, b] = zetaHalf(t);
  return a * Math.cos(th) - b * Math.sin(th);
}

/* ───────────── SVG 조각: 영점 지도 / Z(t) ───────────── */

const num = (v: number, d = 1) => String(+v.toFixed(d));
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (n: number) => [...String(n)].map((d) => SUB[+d]).join('');

/** 그림 좌표: t = 0 → y 450, t = T → y 20 (높이 430). */
const Y0 = 450;
const YH = 430;
export const yOfT = (t: number, T: number) => Y0 - (YH * t) / T;
/** 가로선 간격: T ≤ 60 이면 10, 그보다 크면 20. */
const tickStep = (T: number) => (T <= 60 ? 10 : 20);
const ticks = (T: number) => {
  const out: number[] = [];
  for (let t = tickStep(T); t <= T; t += tickStep(T)) out.push(t);
  return out;
};

const hLines = (ys: number[], x1: number, x2: number) =>
  ys.map((y) => `<line x1="${x1}" y1="${num(y)}" x2="${x2}" y2="${num(y)}"></line>`).join('');

export interface PlaneLayers {
  grid: string;
  zeroLines: string;
  dots: string;
  yTicks: string;
  gammaLabels: string;
  trivial: string;
}

/** 복소평면 그림(400×490)의 가변 레이어. count가 주어지면 아래에서부터 그 개수만큼만 드러내고 마지막 영점을 강조한다. */
export function planeLayers(T: number, count: number | null = null): PlaneLayers {
  const all = zerosUpTo(T);
  const zs = count == null ? all : all.slice(0, count);
  const cur = count == null ? -1 : zs.length - 1;
  const zy = zs.map((g) => yOfT(g, T));
  let lastLabel = Infinity;
  let labels = '';
  zs.forEach((g, i) => {
    const y = zy[i];
    if (i === cur) {
      labels += `<text x="334" y="${num(y + 3.5)}" font-weight="600">γ${sub(i + 1)} = ${g.toFixed(3)}</text>`;
      return;
    }
    if (lastLabel - y < 11) return; // 겹치는 라벨은 생략
    lastLabel = y;
    labels += `<text x="334" y="${num(y + 3.5)}">γ${sub(i + 1)}</text>`;
  });
  return {
    grid: hLines(ticks(T).map((t) => yOfT(t, T)), 40, 380),
    zeroLines: hLines(zy, 40, 380),
    dots: zy
      .map((y, i) =>
        i === cur
          ? `<circle cx="301.5" cy="${num(y)}" r="7.5" stroke="var(--colorPaletteDarkOrangeForeground1)" stroke-width="3" data-current="1"></circle>`
          : `<circle cx="301.5" cy="${num(y)}" r="5.5"></circle>`,
      )
      .join(''),
    yTicks: ticks(T)
      .map((t) => `<text x="268" y="${num(yOfT(t, T) + 4)}">${t}</text>`)
      .join(''),
    gammaLabels: labels,
    trivial: '<circle cx="170.8" cy="450" r="5.5"></circle><circle cx="66.2" cy="450" r="5.5"></circle>',
  };
}

export function planeLabel(T: number, trivial: boolean): string {
  const n = zerosUpTo(T).length;
  const nz = n ? `비자명 영점 ${n}개가 모두 Re(s)=1/2 직선 위에 있고` : `이 높이 범위에는 비자명 영점이 없고`;
  return `복소평면 위 리만 제타 함수의 영점. ${nz}${trivial ? ', 자명한 영점은 음의 짝수 -2, -4에 있다.' : '.'}`;
}

let zCache: Float64Array | undefined;
/** Z(t), t = 0, 0.1, …, 100 (처음 한 번만 계산). */
const zSamples = () => {
  if (!zCache) {
    zCache = new Float64Array(1001);
    for (let i = 0; i <= 1000; i++) zCache[i] = hardyZ(i / 10);
  }
  return zCache;
};

/** Hardy Z(t) 곡선 path (x = 150 + 32.5·Z, y는 영점 지도와 같은 t 눈금). */
export function zPath(T: number): string {
  const z = zSamples();
  const n = Math.round(T * 10);
  let d = '';
  for (let i = 0; i <= n; i++) {
    const x = Math.min(280, Math.max(20, 150 + 32.5 * z[i]));
    d += `${i ? ' L' : 'M'}${x.toFixed(1)},${yOfT(i / 10, T).toFixed(1)}`;
  }
  return d;
}

export function zLayers(T: number, count: number | null = null) {
  const all = zerosUpTo(T).map((g) => yOfT(g, T));
  const zy = count == null ? all : all.slice(0, count);
  const cur = count == null ? -1 : zy.length - 1;
  return {
    grid: hLines(ticks(T).map((t) => yOfT(t, T)), 20, 280),
    zeroLines: hLines(zy, 20, 280),
    dots: zy
      .map((y, i) =>
        i === cur
          ? `<circle cx="150" cy="${num(y)}" r="6" stroke="var(--colorPaletteDarkOrangeForeground1)" stroke-width="2.5" data-current="1"></circle>`
          : `<circle cx="150" cy="${num(y)}" r="3.5"></circle>`,
      )
      .join(''),
  };
}

export const zLabel = (T: number) =>
  `t가 0에서 ${T}까지 증가할 때 Z(t)의 그래프. 곡선이 0을 지나는 높이가 왼쪽 영점의 높이와 일치한다.`;

/* ───────────── 수학: π(x), Li(x), x/ln x ───────────── */

const EULER_GAMMA = 0.5772156649015329;
const LI2 = 1.045163780117492784;

/** 오프셋 로그 적분 Li(x) = ∫₂ˣ dt / ln t (라마누잔 급수). */
export function Li(x: number): number {
  if (x <= 2) return 0;
  const L = Math.log(x);
  let sum = 0;
  let term = 1; // L^n / (n! 2^{n−1}) 의 크기
  let inner = 0; // Σ_{k ≤ (n−1)/2} 1/(2k+1)
  for (let n = 1; n < 200; n++) {
    term *= L / n / (n === 1 ? 1 : 2);
    if (n % 2 === 1) inner += 1 / n;
    const add = term * inner;
    sum += n % 2 === 1 ? add : -add;
    if (add < 1e-17 * Math.abs(sum) && n > L) break;
  }
  return EULER_GAMMA + Math.log(L) + Math.sqrt(x) * sum - LI2;
}

export const xOverLn = (x: number) => x / Math.log(x);

/** x 이하 소수 목록 (체). */
export function primesUpTo(n: number): number[] {
  const comp = new Uint8Array(n + 1);
  const out: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (comp[i]) continue;
    out.push(i);
    for (let j = i * i; j <= n; j += i) comp[j] = 1;
  }
  return out;
}

/** Lucy_Hedgehog: 모든 ⌊N/k⌋ 에서의 π 를 O(N^{3/4}) 에 구한다. big[k] = π(⌊N/k⌋), k ≤ √N. */
export function lucyPi(N: number): { small: Int32Array; big: Int32Array; r: number } {
  const r = Math.floor(Math.sqrt(N));
  const small = new Int32Array(r + 2);
  const big = new Int32Array(r + 2);
  for (let i = 1; i <= r; i++) {
    small[i] = i - 1;
    big[i] = Math.floor(N / i) - 1;
  }
  for (let p = 2; p <= r; p++) {
    if (small[p] === small[p - 1]) continue;
    const pc = small[p - 1];
    const p2 = p * p;
    const end = Math.min(r, Math.floor(N / p2));
    for (let i = 1; i <= end; i++) {
      const d = i * p;
      big[i] -= (d <= r ? big[d] : small[Math.floor(N / d)]) - pc;
    }
    for (let i = r; i >= p2; i--) small[i] -= small[Math.floor(i / p)] - pc;
  }
  return { small, big, r };
}

/* ───────────── SVG 조각: 소수 세기 ───────────── */

export interface Range {
  N: number;
  /** 세로축 맨 위 눈금 값 (눈금 3칸). */
  ymax: number;
  label: string;
  xLabels: string[];
  yLabels: string[];
}

export const RANGES: readonly Range[] = [
  { N: 1e3, ymax: 180, label: '1000', xLabels: ['0', '200', '400', '600', '800', '1000'], yLabels: ['60', '120', '180'] },
  { N: 1e6, ymax: 90000, label: '10⁶', xLabels: ['0', '20만', '40만', '60만', '80만', '100만'], yLabels: ['3만', '6만', '9만'] },
  { N: 1e9, ymax: 6e7, label: '10⁹', xLabels: ['0', '2억', '4억', '6억', '8억', '10억'], yLabels: ['2천만', '4천만', '6천만'] },
];

const PX0 = 48;
const PW = 540;
const PY0 = 256;
const PH = 240;
const px = (x: number, N: number) => PX0 + (PW * x) / N;
const py = (v: number, ymax: number) => PY0 - (PH * v) / ymax;
const pt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

/** 알려진 값: π(10³), π(10⁶), π(10⁹). */
export const PI_KNOWN = [168, 78498, 50847534];

let sieve6: number[] | undefined;
let lucy9: ReturnType<typeof lucyPi> | undefined;

/** π(x) 곡선 path. 10³은 정확한 계단, 10⁶은 체로 열 단위 샘플, 10⁹은 Lucy 정확값을 기준점으로 Li−π 를 보간. */
export function piPath(idx: number): string {
  const { N, ymax } = RANGES[idx];
  if (idx === 0) {
    let d = `M${PX0.toFixed(1)},${PY0.toFixed(1)}`;
    primesUpTo(N).forEach((p, i) => {
      d += ` H${px(p, N).toFixed(1)} V${py(i + 1, ymax).toFixed(1)}`;
    });
    return d + ` H${(PX0 + PW).toFixed(1)}`;
  }
  const cols = PW;
  let counts: number[];
  if (idx === 1) {
    sieve6 ??= primesUpTo(N);
    counts = [];
    let c = 0;
    for (let j = 0; j <= cols; j++) {
      const x = Math.floor((N * j) / cols);
      while (c < sieve6.length && sieve6[c] <= x) c++;
      counts.push(c);
    }
  } else {
    lucy9 ??= lucyPi(N);
    const { big, r } = lucy9;
    // 기준점 (x, Li − π): x = ⌊N/k⌋, k = 600…1 오름차순
    const anchors: [number, number][] = [[2, -1]];
    for (let k = Math.min(r, 600); k >= 1; k--) {
      const x = Math.floor(N / k);
      anchors.push([x, Li(x) - big[k]]);
    }
    counts = [];
    let a = 0;
    for (let j = 0; j <= cols; j++) {
      const x = (N * j) / cols;
      if (x < 2) {
        counts.push(0);
        continue;
      }
      while (a < anchors.length - 2 && anchors[a + 1][0] < x) a++;
      const [x0, d0] = anchors[a];
      const [x1, d1] = anchors[a + 1];
      const f = Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
      counts.push(Li(x) - (d0 + (d1 - d0) * f));
    }
  }
  return counts.map((c, j) => `${j ? 'L' : 'M'}${pt(PX0 + j, py(c, ymax))}`).join(' ');
}

const curvePath = (idx: number, f: (x: number) => number, first: number) => {
  const { N, ymax } = RANGES[idx];
  const xs = [first, ...Array.from({ length: 100 }, (_, j) => ((j + 1) * N) / 100)];
  return xs.map((x, i) => `${i ? 'L' : 'M'}${pt(px(x, N), py(f(x), ymax))}`).join(' ');
};
/** Li(x): x = 2 에서 시작해 N/100 간격. */
export const liPath = (idx: number) => curvePath(idx, Li, 2);
/** x / ln x: x = 3 에서 시작해 N/100 간격. */
export const xlnPath = (idx: number) => curvePath(idx, xOverLn, 3);

export function primeAxes(idx: number) {
  const { ymax, xLabels, yLabels } = RANGES[idx];
  return {
    grid: [1, 2, 3].map((k) => `<line x1="48" y1="${num(py((ymax * k) / 3, ymax))}" x2="588" y2="${num(py((ymax * k) / 3, ymax))}"></line>`).join(''),
    xTicks: xLabels.map((t, i) => `<text x="${48 + 108 * i}" y="274">${t}</text>`).join(''),
    yTicks:
      `<text x="40" y="260">0</text>` +
      yLabels.map((t, i) => `<text x="40" y="${num(py((ymax * (i + 1)) / 3, ymax) + 4)}">${t}</text>`).join(''),
  };
}

const fmt = (v: number) => Math.round(v).toLocaleString('en-US');

export function primeLegend(idx: number) {
  const { N, label } = RANGES[idx];
  return {
    pi: `π(${label}) = ${fmt(PI_KNOWN[idx])}`,
    li: `≈ ${fmt(Li(N))}`,
    xl: `≈ ${fmt(xOverLn(N))}`,
  };
}

export const primeLabel = (idx: number) =>
  `x가 ${['10³', '10⁶', '10⁹'][idx]}까지일 때 소수 개수 π(x)의 ${idx === 0 ? '계단' : '곡선'} 그래프와 Li(x), x/ln x 곡선. Li(x)가 π(x)를 더 가깝게 따라간다.`;

/* ───────────── DOM 연결 ───────────── */

const $ = (id: string) => document.getElementById(id);
const html = (id: string, s: string) => {
  const el = $(id);
  if (el) el.innerHTML = s;
};
const attr = (id: string, name: string, v: string) => $(id)?.setAttribute(name, v);
const text = (id: string, v: string) => {
  const el = $(id);
  if (el) el.textContent = v;
};

function initZeros() {
  // step: 지금까지 드러낸 영점 수. null이면 전부 보여 준다(기본 상태).
  const state = { T: 50, trivial: true, step: null as number | null };
  const btn = actionButton();
  let phase: 'idle' | 'playing' | 'paused' | 'done' = 'idle';
  let timer: ReturnType<typeof setInterval> | undefined;
  const stop = () => {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  };
  const render = () => {
    const { T, trivial } = state;
    const p = planeLayers(T, state.step);
    html('rz-c-grid', p.grid);
    html('rz-c-zl', p.zeroLines);
    html('rz-c-dots', p.dots);
    html('rz-c-yt', p.yTicks);
    html('rz-c-gl', p.gammaLabels);
    html('rz-c-triv', trivial ? p.trivial : '');
    document.querySelectorAll<SVGElement>('[data-rz-triv]').forEach((el) => (el.style.display = trivial ? '' : 'none'));
    attr('rz-svg-c', 'aria-label', planeLabel(T, trivial));
    const z = zLayers(T, state.step);
    html('rz-z-grid', z.grid);
    html('rz-z-zl', z.zeroLines);
    html('rz-z-dots', z.dots);
    attr('rz-z-path', 'd', zPath(T));
    attr('rz-svg-z', 'aria-label', zLabel(T));
    text('rz-sub-t', String(T));
    text('rz-sub-n', String(zerosUpTo(T).length));
  };
  bindSlider(
    '높이 t 범위',
    (v) => {
      if (Number.isFinite(v)) state.T = v;
      render();
    },
    (v) => `높이 t 범위: 0 – ${Number.isFinite(v) ? v : state.T}`,
  );
  bindSwitch('자명한 영점', (on) => {
    state.trivial = on;
    render();
  });

  const finish = () => {
    stop();
    phase = 'done';
    state.step = null;
    btn.pressed(false);
    btn.set('다시 보기', 'replay');
    render();
  };
  const tick = () => {
    const n = zerosUpTo(state.T).length;
    const cur = state.step ?? 0;
    if (cur >= n) return finish();
    state.step = cur + 1;
    render();
  };
  const play = () => {
    stop();
    phase = 'playing';
    btn.pressed(true);
    btn.set('일시정지', 'pause');
    timer = setInterval(tick, 1000);
  };
  btn.onClick(() => {
    if (phase === 'playing') {
      stop();
      phase = 'paused';
      btn.pressed(false);
      btn.set('계속 보기', 'play');
      return;
    }
    if (phase === 'paused') return play();
    // idle / done: 처음부터
    if (reducedMotion() || zerosUpTo(state.T).length < 1) return finish();
    state.step = 1;
    render();
    play();
  });
}

function initPrimes() {
  bindSegmented('x 범위', (i) => {
    const ax = primeAxes(i);
    html('rz-p-grid', ax.grid);
    html('rz-p-xt', ax.xTicks);
    html('rz-p-yt', ax.yTicks);
    attr('rz-p-pi', 'd', piPath(i));
    attr('rz-p-li', 'd', liPath(i));
    attr('rz-p-xl', 'd', xlnPath(i));
    const lg = primeLegend(i);
    text('rz-lg-pi', lg.pi);
    text('rz-lg-li', lg.li);
    text('rz-lg-xl', lg.xl);
    attr('rz-svg-p', 'aria-label', primeLabel(i));
  });
}

if (typeof document !== 'undefined') {
  initPrimes();
  // fluent 컴포넌트가 업그레이드된 뒤에야 slider.value / switch.checked 를 읽을 수 있다.
  Promise.all([customElements.whenDefined('fluent-slider'), customElements.whenDefined('fluent-switch')]).then(initZeros);
}
