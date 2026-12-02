// P 대 NP: 증가 곡선(n², n³, 2ⁿ)과 포함 관계 그림을 컨트롤에 연결한다.
// 순수 함수(render*)는 DOM 없이 import 가능. DOM 바인딩은 파일 맨 아래.
import { bindSegmented, bindSlider, bindSwitch, whenFluentReady } from './controls';

// 디자인의 SVG 좌표계 (viewBox 0 0 520 360)
const X0 = 56;
const X1 = 496;
const Y0 = 320; // 기준선
const Y_TOP = 30; // 가장 위 격자선
const SECOND_LOG = 9; // 10억 번/초 → 1초에 10^9 단계
const YEAR_LOG = 16.5; // 약 1년 ≈ 3×10^16 단계

type Series = 'sq' | 'cube' | 'exp';

/** 단계 수의 상용로그 (2ⁿ은 지수가 커도 넘치지 않게 직접 계산). */
export function log10Steps(kind: Series, n: number): number {
  if (kind === 'sq') return 2 * Math.log10(n);
  if (kind === 'cube') return 3 * Math.log10(n);
  return n * Math.log10(2);
}

const f1 = (v: number) => v.toFixed(1);
const SUP = (e: number | string) => `<tspan dy="-5" font-size="8">${e}</tspan>`;

/** 로그 축 최대 지수 (기본 n=60에서 18). 6의 배수. */
export function logTop(n: number): number {
  return Math.max(18, 6 * Math.ceil((n * Math.log10(2) - 0.1) / 6));
}

function niceStep(x: number): number {
  const e = Math.floor(Math.log10(x));
  const m = x / 10 ** e;
  const nice = [1, 2, 2.5, 5, 10].find((c) => c >= m - 1e-9)!;
  return nice * 10 ** e;
}

function fmtLinear(v: number): string {
  if (v === 0) return '0';
  const e = Math.floor(Math.log10(v) + 1e-9);
  if (e < 4) return String(Math.round(v));
  const m = Math.round((v / 10 ** e) * 100) / 100;
  return m === 1 ? `10${SUP(e)}` : `${m}×10${SUP(e)}`;
}

/** 곡선 그림의 안쪽 SVG 마크업. */
export function renderChart(n: number, log: boolean): string {
  const xOf = (k: number) => X0 + ((k - 1) / (n - 1)) * (X1 - X0);
  const ns = Array.from({ length: n }, (_, i) => i + 1);

  // 값 → y 좌표 변환 (log: 로그 눈금, 아니면 선형). 입력은 log10 값.
  let yOf: (l: number) => number;
  const grid: number[] = [];
  const yTicks: { y: number; html: string }[] = [];
  let ymaxLinear = 0;
  if (log) {
    const T = logTop(n);
    const k = (Y0 - Y_TOP) / T;
    yOf = (l) => Math.max(Y0 - l * k, Y_TOP);
    for (let d = 3; d <= T; d += 3) grid.push(Y0 - d * k);
    for (let d = 0; d <= T; d += 6) yTicks.push({ y: Y0 - d * k + 4, html: `10${SUP(d)}` });
  } else {
    const maxv = Math.max(2 ** n, n ** 3);
    const step = niceStep(maxv / 4);
    const K = Math.ceil(maxv / step - 1e-9);
    ymaxLinear = K * step;
    const k = (Y0 - Y_TOP) / ymaxLinear;
    yOf = (l) => Math.max(Y0 - 10 ** l * k, Y_TOP);
    for (let i = 1; i <= K; i++) grid.push(Y0 - ((Y0 - Y_TOP) * i) / K);
    for (let i = 0; i <= K; i++)
      yTicks.push({ y: Y0 - ((Y0 - Y_TOP) * i) / K + 4, html: fmtLinear(step * i) });
  }

  const pts = (kind: Series) => ns.map((k, i) => `${i ? 'L' : 'M'}${f1(xOf(k))},${f1(yOf(log10Steps(kind, k)))}`).join(' ');
  const hline = (y: number) =>
    `<line x1="56" y1="${f1(y)}" x2="496" y2="${f1(y)}" stroke="var(--colorNeutralForeground3)" stroke-width="1" stroke-dasharray="4 4"></line>`;
  const refText = (y: number, s: string) =>
    `<text x="492" y="${f1(y - 6)}" font-size="11" text-anchor="end" fill="var(--colorNeutralForeground2)">${s}</text>`;

  // 참고선(1초, 약 1년): 눈금 위에서 기준선과 구분될 때만 그린다.
  const refs: { y: number; label: string }[] = [];
  for (const [l, label] of [[SECOND_LOG, '1초 (초당 10억 번 계산)'], [YEAR_LOG, '약 1년']] as const) {
    const y = yOf(l);
    if (y > Y_TOP && y < Y0 - 10) refs.push({ y, label });
  }

  // 곡선 끝 라벨 (겹치지 않게 위로 밀어낸다)
  const ySq = Math.min(yOf(log10Steps('sq', n)) - 8, Y0 - 8);
  const yCube = Math.min(yOf(log10Steps('cube', n)) - 8, ySq - 14);
  let nExp = Math.max(2, n - 4);
  if (!log) {
    nExp = 2;
    for (let k = 2; k <= n; k++) if (2 ** k <= 0.85 * ymaxLinear) nExp = k;
  }
  const yExp = Math.min(yOf(log10Steps('exp', nExp)) - 12, yCube - 14);

  const xticks = [1, ...ns.filter((k) => k % 10 === 0)];

  return [
    `<g stroke="var(--colorNeutralStroke3)" stroke-width="1">${grid.map((y) => `<line x1="56" y1="${f1(y)}" x2="496" y2="${f1(y)}"></line>`).join('')}</g>`,
    refs.map((r) => hline(r.y)).join('\n'),
    refs.map((r) => refText(r.y, r.label)).join('\n'),
    `<line x1="56" y1="320" x2="500" y2="320" stroke="var(--colorNeutralForeground3)" stroke-width="1.5"></line>`,
    `<line x1="56" y1="320" x2="56" y2="24" stroke="var(--colorNeutralForeground3)" stroke-width="1.5"></line>`,
    `<path d="${pts('sq')}" fill="none" stroke="var(--colorBrandForeground1)" stroke-width="2.5"></path>`,
    `<path d="${pts('cube')}" fill="none" stroke="var(--colorBrandForeground1)" stroke-width="2.5" stroke-dasharray="2 3"></path>`,
    `<path d="${pts('exp')}" fill="none" stroke="var(--colorPaletteDarkOrangeForeground1)" stroke-width="2.5"></path>`,
    `<g font-size="12" font-weight="600" font-family="'Cambria Math', 'Times New Roman', serif" font-style="italic"><text x="492.0" y="${f1(ySq)}" text-anchor="end" fill="var(--colorBrandForeground1)">n²</text><text x="492.0" y="${f1(yCube)}" text-anchor="end" fill="var(--colorBrandForeground1)">n³</text><text x="${f1(xOf(nExp))}" y="${f1(yExp)}" text-anchor="end" fill="var(--colorPaletteDarkOrangeForeground1)">2ⁿ</text></g>`,
    `<g font-size="11" fill="var(--colorNeutralForeground3)" text-anchor="middle">${xticks.map((k) => `<text x="${f1(xOf(k))}" y="338">${k}</text>`).join('')}</g>`,
    `<g font-size="11" fill="var(--colorNeutralForeground3)" text-anchor="end">${yTicks.map((t) => `<text x="48" y="${f1(t.y)}">${t.html}</text>`).join('')}</g>`,
    `<text x="276" y="356" font-size="11" text-anchor="middle" fill="var(--colorNeutralForeground2)">문제 크기 n</text>`,
  ].filter(Boolean).join('\n');
}

export function chartAriaLabel(n: number, log: boolean): string {
  return `문제 크기 n이 1에서 ${n}까지 커질 때 필요한 계산 단계 수(${log ? '로그' : '선형'} 눈금). n²과 n³은 완만하게, 2의 n제곱은 급격히 증가한다.`;
}

export const expertCaption = (log: boolean) => `다항 시간 대 지수 시간 (${log ? '로그' : '선형'} 눈금)`;

// ───────────────────────── DOM 바인딩 ─────────────────────────

if (typeof document !== 'undefined') void whenFluentReady().then(() => {
  const state = { n: 60, log: true, assume: 0 };
  const svg = document.getElementById('pnp-chart');
  const euler = document.getElementById('pnp-euler');
  const caps = document.querySelectorAll<HTMLElement>('[data-pnp-caption]');

  const drawChart = () => {
    if (!svg) return;
    svg.innerHTML = renderChart(state.n, state.log);
    svg.setAttribute('aria-label', chartAriaLabel(state.n, state.log));
    caps.forEach((c) => (c.textContent = expertCaption(state.log)));
  };

  // 가정에 해당하는 포함 관계 그림만 강조하고 다른 쪽은 흐리게 한다.
  const drawAssumption = () => {
    if (!euler) return;
    [...euler.children].forEach((panel, i) => {
      const on = i === state.assume;
      (panel as HTMLElement).style.opacity = on ? '1' : '0.4';
      (panel as HTMLElement).style.transition = 'opacity 0.2s';
      const box = panel.querySelector<HTMLElement>('div[style*="position: relative"]');
      if (box) box.style.outline = on ? '2px solid var(--colorBrandStroke1)' : 'none';
    });
    euler.setAttribute(
      'aria-label',
      `두 가지 경우의 포함 관계 그림(현재 가정: ${state.assume === 0 ? 'P ≠ NP' : 'P = NP'}). P와 NP가 다르면 P와 NP-완전 문제가 NP 안에서 분리되고, 같으면 하나로 합쳐진다.`,
    );
  };

  bindSlider('문제 크기', (v) => { state.n = v; drawChart(); }, (v) => `문제 크기 n = ${v}`);
  bindSwitch('로그 눈금', (on) => { state.log = on; drawChart(); });
  bindSegmented('가정', (i) => { state.assume = i; drawAssumption(); });
});
