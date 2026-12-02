// 푸앵카레 추측 페이지: 도형(구/토러스)과 시간 t로 두 그림(고무줄 테스트, 리치 흐름 개념도)을 그린다.
// 순수 함수는 SVG 문자열을 반환하고, 맨 아래 바인딩 부분만 DOM을 건드린다.
import { actionButton, bindSegmented, bindSlider, field, whenFluentReady } from './controls';

export type Shape = 'sphere' | 'torus';
export type Mode = 'basic' | 'expert';
type Phase = 'init' | 'thin' | 'near' | 'cut' | 'round' | 'smooth' | 'flat';

const f1 = (n: number) => n.toFixed(1);

// ---- 리치 흐름 개념도(오른쪽 그림) 기하 ----
const MID_X = 170.85; // 프레임 중앙 x
const LOBE_L = 125.3; // 아령의 두 둥근 부분 중심 x
const LOBE_R = 216.4;
const LOBE_RAD = 36.8; // 둥근 부분 반지름
const NECK0 = 20.7; // 처음 목 반두께
const T_SING = 7.5; // 목이 끊어지는 시각(특이점)
const CUT0 = 13.6; // 수술 직후 마개 단면 반높이
const CUT_DECAY = 4; // 단면이 둥글게 펴지는 시간 상수
const FRAME_H = 100;
const TORUS_RELAX = 3; // 토러스의 불균일이 줄어드는 시간 상수
const PLAY_SECONDS_PER_STEP = 0.45; // 재생 시 슬라이더 1단계당 걸리는 시간(초)
const TIME_SCALE = 10 / 3; // 슬라이더 t → 흐름 시간. 기본값 t=3이 디자인의 4단계(0, 3.3, 6.7, 10)에 해당
const SHRINK_T = 11; // 둥근 구의 반지름이 0이 되는 시각(R² = R₀²(1 − t/T))

const frameCy = (k: number) => 52 + FRAME_H * k;
const tauEnd = (t: number) => t * TIME_SCALE;
const lobeH = (x: number, c: number) => Math.sqrt(Math.max(0, LOBE_RAD ** 2 - (x - c) ** 2));
const neckHalf = (tau: number) => NECK0 * Math.max(0, 1 - tau / T_SING);
const cutHalf = (tau: number) => CUT0 * Math.exp(-(tau - T_SING) / CUT_DECAY);
const torusUneven = (tau: number) => Math.exp(-tau / TORUS_RELAX);

/** 위·아래가 대칭인 실루엣 폐곡선. 양 끝을 촘촘히 샘플한다. */
function outline(x0: number, x1: number, h: (x: number) => number, cy: number, steps = 140): string {
  const xs = Array.from({ length: steps + 1 }, (_, i) => x0 + ((x1 - x0) * (1 - Math.cos((Math.PI * i) / steps))) / 2);
  const up = xs.map((x) => `${f1(x)},${f1(cy - h(x))}`);
  const dn = [...xs].reverse().map((x) => `${f1(x)},${f1(cy + h(x))}`);
  return `M${up.join(' L')} L${dn.join(' L')} Z`;
}

function dumbbellPaths(tau: number, cy: number): string[] {
  if (tau < T_SING) {
    const n = neckHalf(tau);
    const h = (x: number) =>
      x < LOBE_L ? lobeH(x, LOBE_L) : x > LOBE_R ? lobeH(x, LOBE_R) : Math.max(lobeH(x, LOBE_L), lobeH(x, LOBE_R), n);
    return [outline(LOBE_L - LOBE_RAD, LOBE_R + LOBE_RAD, h, cy)];
  }
  // 수술 후: 목을 잘라 마개를 붙인 두 조각. 단면은 시간이 지나며 둥글게 펴진다.
  const d = Math.sqrt(LOBE_RAD ** 2 - cutHalf(tau) ** 2);
  return [
    outline(LOBE_L - LOBE_RAD, LOBE_L + d, (x) => lobeH(x, LOBE_L), cy, 70),
    outline(LOBE_R - d, LOBE_R + LOBE_RAD, (x) => lobeH(x, LOBE_R), cy, 70),
  ];
}

function torusPath(tau: number, cy: number): string {
  const a = torusUneven(tau);
  const M = 72;
  const ring = (sign: number) =>
    Array.from({ length: M }, (_, i) => {
      const th = (2 * Math.PI * i) / M;
      const w = 18 + 10 * a * Math.cos(th); // 두께가 한쪽은 두껍고 반대쪽은 얇다 → 균일해진다
      const r = 29 + (sign * w) / 2;
      return `${f1(MID_X + r * Math.cos(th))},${f1(cy + r * Math.sin(th))}`;
    });
  return `M${ring(1).join(' L')} Z M${ring(-1).join(' L')} Z`;
}

export function phase(shape: Shape, tau: number): Phase {
  if (tau <= 0) return 'init';
  if (shape === 'torus') return torusUneven(tau) > 0.1 ? 'smooth' : 'flat';
  if (tau < T_SING) return neckHalf(tau) / NECK0 > 0.25 ? 'thin' : 'near';
  return cutHalf(tau) > 5 ? 'cut' : 'round';
}

/** 오른쪽 그림의 동적 층: 네 장의 프레임(τ = 0, 1/3, 2/3, 1 × 끝 시각). */
export function flowSvg(shape: Shape, t: number): string {
  let paths = '';
  let marks = '';
  for (let k = 0; k < 4; k++) {
    const tau = (tauEnd(t) * k) / 3;
    const cy = frameCy(k);
    if (shape === 'torus') paths += `<path fill-rule="evenodd" d="${torusPath(tau, cy)}"></path>`;
    else paths += dumbbellPaths(tau, cy).map((d) => `<path d="${d}"></path>`).join('');
    if (shape === 'sphere' && phase(shape, tau) === 'near')
      marks += `<line x1="170" y1="${cy - 30}" x2="170" y2="${cy + 30}" stroke="var(--colorPaletteDarkOrangeForeground1)" stroke-width="2" stroke-dasharray="4 3"></line>`;
  }
  return `<g fill="var(--colorBrandBackground2)" stroke="var(--colorBrandForeground1)" stroke-width="2">${paths}</g>${marks}`;
}

const BASIC_LABEL: Record<Phase, [string, string]> = {
  init: ['처음', '모양'],
  thin: ['목이', '가늘어짐'],
  near: ['특이점', '직전'],
  cut: ['수술 후', '둥근 구들'],
  round: ['둥글게', '펴짐'],
  smooth: ['고르게', '펴짐'],
  flat: ['평평한', '도넛'],
};

/** 프레임 왼쪽 글자. 교양: 단계 이름, 전문: 기호. */
export function flowLabels(shape: Shape, t: number, mode: Mode): string {
  let out = '';
  for (let k = 0; k < 4; k++) {
    const tau = (tauEnd(t) * k) / 3;
    const ph = phase(shape, tau);
    const cy = frameCy(k);
    if (mode === 'basic') {
      const [a, b] = BASIC_LABEL[ph];
      out += `<text x="8" y="${cy - 4}" font-weight="600">${a}</text><text x="8" y="${cy + 11}">${b}</text>`;
    } else {
      const s = ph === 'init' ? 'g(0)' : ph === 'near' ? 't → T' : ph === 'cut' ? '수술' : `t = ${f1(tau)}`;
      out += `<text x="8" y="${cy + 4}">${s}</text>`;
    }
  }
  return out;
}

// ---- 고무줄 테스트(왼쪽 그림) ----
const loopAt = (p: number) => ({ rx: 52 * Math.pow(1 - p, 1.3), x: 150 + 12 * p, y: 96 - 17 * p });
const TRAIL: [number, number][] = [[2.5, 1], [2, 0.7], [2, 0.5]];

/** 구 위 고리: 현재 위치까지의 궤적. t ≥ 3이면 한 점. */
export function loopsSvg(t: number): string {
  const q = Math.min(1, Math.max(0, t / 3));
  const ell = (p: number, w: number, o: number) => {
    const l = loopAt(p);
    return `<ellipse cx="${f1(l.x)}" cy="${f1(l.y)}" rx="${f1(l.rx)}" ry="${f1(l.rx * 0.385)}" fill="none" stroke="var(--colorBrandForeground1)" stroke-width="${w}" stroke-opacity="${o}"></ellipse>`;
  };
  if (q === 0) return ell(0, 2.5, 1);
  let out = TRAIL.map(([w, o], j) => ell((q * j) / 3, w, o)).join('');
  const cur = loopAt(q);
  if (cur.rx >= 6) out += ell(q, 2.5, 1);
  out += `<circle cx="${f1(cur.x)}" cy="${f1(cur.y)}" r="3.5" fill="var(--colorBrandForeground1)"></circle>`;
  return out;
}

/** 왼쪽 그림 위쪽 한 줄 설명. */
export function readout(shape: Shape, t: number, mode: Mode): string {
  const r = Math.sqrt(Math.max(0, 1 - t / SHRINK_T));
  const pct = Math.round(r * 100);
  let s: string;
  if (shape === 'sphere')
    s = mode === 'basic'
      ? `둥근 구는 시간이 지나면 작아져 한 점이 됩니다 (지금 크기 ${pct}%)`
      : `R(t)² = R₀²(1 − t/T), T = ${SHRINK_T}: 지금 R = ${(r).toFixed(2)} R₀, t = T에서 소멸`;
  else
    s = mode === 'basic'
      ? '도넛은 고르게 펴져 평평해질 뿐, 한 점으로 줄지 않습니다'
      : 'T²: 리치 흐름이 평탄 계량 Ric = 0으로 수렴, 소멸하지 않음';
  return `<text x="260" y="22" text-anchor="middle">${s}</text>`;
}

export const ariaLeft = (shape: Shape, t: number) =>
  `선택한 도형: ${shape === 'sphere' ? '구' : '토러스'}, 시간 t=${t}. 왼쪽 구 위의 고리는 ${
    t >= 3 ? '한 점으로 줄어든다' : '점점 줄어든다'
  }. 오른쪽 도넛에서는 구멍을 감은 고리가 줄어들지 못한다.`;

export const ariaRight = (shape: Shape, t: number) => {
  const ph = phase(shape, tauEnd(t));
  const end: Record<Phase, string> = {
    init: '아직 변하지 않은 처음 모양이다',
    thin: '아령 모양의 목이 가늘어진다',
    near: '목이 거의 끊어지기 직전이다',
    cut: '목을 잘라낸 뒤 두 개의 둥근 구가 된다',
    round: '수술한 두 구가 점점 둥글게 펴진다',
    smooth: '울퉁불퉁한 도넛이 점점 고르게 펴진다',
    flat: '도넛이 평평하고 균일한 모양으로 수렴한다',
  };
  return `리치 흐름의 진행(시간 t=${t}, ${shape === 'sphere' ? '구' : '토러스'}). ${end[ph]}.`;
};

// ---- DOM 바인딩 ----
function init() {
  const $ = (id: string) => document.getElementById(id);
  let shape: Shape = 'sphere';
  let t = 3;
  const render = () => {
    const set = (id: string, html: string) => {
      const e = $(id);
      if (e) e.innerHTML = html;
    };
    set('pc-loops', loopsSvg(t));
    set('pc-flow', flowSvg(shape, t));
    set('pc-flow-lb', flowLabels(shape, t, 'basic'));
    set('pc-flow-le', flowLabels(shape, t, 'expert'));
    set('pc-read-b', readout(shape, t, 'basic'));
    set('pc-read-e', readout(shape, t, 'expert'));
    const dim = (id: string, on: boolean) => $(id)?.setAttribute('opacity', on ? '1' : '0.35');
    dim('pc-sphere', shape === 'sphere');
    dim('pc-torus', shape === 'torus');
    $('pc-svg-a')?.setAttribute('aria-label', ariaLeft(shape, Math.round(t)));
    $('pc-svg-b')?.setAttribute('aria-label', ariaRight(shape, Math.round(t)));
  };
  // ---- 재생 ----
  const btn = actionButton();
  const sliderField = field('시간 t');
  const slider = sliderField.querySelector<HTMLInputElement>('fluent-slider')!;
  const sliderLabel = sliderField.querySelector('label')!;
  const T_MAX = 10;
  let raf = 0;
  let playing = false;
  let last = 0;
  let shown = ''; // 코드가 마지막으로 슬라이더에 넣은 값(fluent-slider는 값이 바뀌면 이벤트를 내보내므로 사용자 조작과 구별)
  const idle = () => {
    if (t >= T_MAX) btn.set('다시 재생', 'replay');
    else btn.set(t === 3 && !touched ? '리치 흐름 재생' : '계속 재생', 'play');
  };
  let touched = false;
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    playing = false;
    btn.pressed(false);
    idle();
  };
  const show = (tf: number) => {
    t = tf;
    const v = Math.round(tf);
    shown = String(v);
    slider.value = shown;
    sliderLabel.textContent = `시간 t = ${v}`;
    render();
  };
  const tick = (now: number) => {
    const next = Math.min(T_MAX, t + ((now - last) / 1000) / PLAY_SECONDS_PER_STEP);
    last = now;
    show(next);
    if (next >= T_MAX) stop();
    else raf = requestAnimationFrame(tick);
  };
  const play = () => {
    touched = true;
    if (t >= T_MAX) show(0);
    playing = true;
    btn.pressed(true);
    btn.set('일시정지', 'pause');
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  btn.onClick(() => (playing ? stop() : play()));

  bindSegmented('도형', (i) => {
    shape = i === 0 ? 'sphere' : 'torus';
    if (playing) stop();
    render();
  });
  bindSlider('시간 t', (v) => {
    if (playing && String(v) === shown) return; // 재생이 직접 넣은 값의 되울림: 소수 t를 유지
    t = v;
    render();
  }, (v) => `시간 t = ${v}`);
  // 사용자가 직접 슬라이더를 만지면 재생을 멈춘다(코드로 값을 바꿀 때는 이벤트가 나지 않는다).
  const onUser = () => {
    if (playing && slider.value === shown) return;
    touched = true;
    if (playing) stop();
    else idle();
  };
  slider.addEventListener('input', onUser);
  slider.addEventListener('change', onUser);
  btn.pressed(false);
}

if (typeof document !== 'undefined') void whenFluentReady().then(init);
