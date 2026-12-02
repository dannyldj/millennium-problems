// 호지 추측 페이지: 예시 도형별 호지 다이아몬드와 '대수적 사이클 표시' 스위치.
import { actionButton, bindSegmented, bindSwitch, reducedMotion } from './controls';

export interface Example {
  name: string;
  dim: number;
  /** h[p][q] = h^{p,q} */
  h: number[][];
  basic: string;
  expert: string;
  status: string;
  aside: string;
}

const MATH = `font-family: 'Cambria Math', 'Times New Roman', serif; font-style: italic`;
const hp = (s: string) => `<span style="${MATH}">${s}</span>`;

export const EXAMPLES: Example[] = [
  {
    name: '토러스(타원곡선)',
    dim: 1,
    h: [[1, 1], [1, 1]],
    basic: "토러스(도넛)의 '구멍 지도'",
    expert: '토러스(타원곡선)의 호지 다이아몬드',
    status: '곡선은 모든 호지 류가 대수적 사이클입니다(자명한 경우).',
    aside: `타원곡선(n = 1)에서 ${hp('h<sup>1,0</sup> = h<sup>0,1</sup> = 1')}, ${hp('h<sup>1,1</sup> = 1')}. 모든 경우가 이미 증명되어 있습니다.`,
  },
  {
    name: 'K3 곡면',
    dim: 2,
    h: [[1, 0, 1], [0, 20, 0], [1, 0, 1]],
    basic: "K3 곡면의 '구멍 지도'",
    expert: 'K3 곡면의 호지 다이아몬드',
    status: 'K3 곡면: 파란 칸의 호지 류는 모두 대수적 사이클로 증명되어 있습니다(곡면은 레프셰츠 (1,1) 정리).',
    aside: `K3 곡면에서 ${hp('h<sup>1,1</sup> = 20')}. 곡면(p = 1)의 경우는 레프셰츠 (1,1) 정리로 이미 증명되어 있습니다.`,
  },
  {
    name: '아벨 곡면',
    dim: 2,
    h: [[1, 2, 1], [2, 4, 2], [1, 2, 1]],
    basic: "아벨 곡면(2차원 아벨 다양체)의 '구멍 지도'",
    expert: '아벨 곡면(차원 2)의 호지 다이아몬드',
    status: '아벨 곡면: 파란 칸은 모두 증명된 경우입니다. 대수적인 (1,1) 류의 차원 ρ는 4 이하입니다.',
    aside: `아벨 곡면(n = 2)에서 ${hp('h<sup>1,0</sup> = 2, h<sup>1,1</sup> = 4')}. p = 1은 레프셰츠 (1,1) 정리로 증명되어 있습니다.`,
  },
];

const cellBase =
  'height: 48px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 18px; ';

const curRing = '; outline: 3px solid var(--colorPaletteDarkOrangeForeground1); outline-offset: 2px';

/** 칸 하나의 스타일: 표시가 켜지면 (p,p) 칸을 강조, 아니면 값이 있는 칸은 모두 같은 모양. current면 지금 보는 사이클 테두리를 더한다. */
function cellStyle(v: number, onDiag: boolean, showCycles: boolean, current = false): string {
  if (onDiag && showCycles)
    return (
      cellBase +
      'background: var(--colorBrandBackground); color: var(--colorNeutralForegroundOnBrand); font-weight: 600' +
      (current ? curRing : '')
    );
  if (v === 0) return cellBase + 'background: var(--colorNeutralBackground3); color: var(--colorNeutralForeground3)';
  return (
    cellBase +
    'background: var(--colorNeutralBackground1); border: 1px solid var(--colorNeutralStroke1); color: var(--colorNeutralForeground1); font-weight: 600'
  );
}

/**
 * 호지 다이아몬드(격자) HTML. 행 = p+q, 열은 q-p로 좌우 대칭.
 * step이 주어지면 (p,p) 칸을 p = 0부터 step개만 강조하고 마지막 칸에 테두리를 둔다(null이면 전부).
 */
export function diamondHtml(ex: Example, showCycles: boolean, step: number | null = null): string {
  const n = ex.dim;
  const size = 2 * n + 1;
  const cells: string[] = [];
  const rows: string[] = [];
  for (let k = 0; k <= 2 * n; k++) {
    const nums: number[] = [];
    for (let p = Math.max(0, k - n); p <= Math.min(n, k); p++) {
      const q = k - p;
      const col = n + 1 + (q - p);
      nums.push(ex.h[p][q]);
      const diag = p === q && (step == null || p < step);
      cells.push(
        `<span ${diag && step != null && p === step - 1 ? 'data-current="1" ' : ''}style="grid-column: ${col}; grid-row: ${k + 1}; ${cellStyle(ex.h[p][q], diag, showCycles, diag && step != null && p === step - 1)}">${ex.h[p][q]}</span>`,
      );
    }
    rows.push(nums.join(', '));
  }
  const label = `${ex.name}의 호지 다이아몬드. 위에서부터 ${rows.join('; ')}.${showCycles ? (step == null ? ' 가운데 대각선 칸이 강조되어 있다.' : ` 가운데 대각선 칸 ${n + 1}개 중 ${Math.min(step, n + 1)}개가 강조되어 있다.`) : ''}`;
  return `<div role="img" aria-label="${label}" style="display: grid; grid-template-columns: repeat(${size}, minmax(0, 1fr)); grid-template-rows: repeat(${size}, 48px); gap: 6px; padding: 16px; background: var(--colorNeutralBackground2); border-radius: 8px">${cells.join('')}</div>`;
}

export function noteBasic(showCycles: boolean): string {
  return showCycles ? "파란 칸이 '특별한' 구멍 구조가 들어가는 자리입니다." : '표시를 끄면 모든 칸이 같은 모양으로 보입니다.';
}

export function noteExpert(showCycles: boolean): string {
  const cls = hp('H<sup>2p</sup>(X, ℚ) ∩ H<sup>p,p</sup>');
  return showCycles ? `강조: ${hp('H<sup>p,p</sup>')}. 호지 류는 ${cls}에 놓입니다.` : `호지 류는 ${cls}에 놓입니다. 강조 표시는 꺼져 있습니다.`;
}

export function statusText(ex: Example, showCycles: boolean, step: number | null = null): string {
  if (!showCycles) return '';
  if (step == null || step < 1) return ex.status;
  const p = Math.min(step, ex.dim + 1) - 1;
  return `사이클 ${p + 1} / ${ex.dim + 1}: (${p},${p}) 칸, 호지 수 ${ex.h[p][p]}.`;
}

// ---- DOM 바인딩 ----
function init() {
  let sel = 1;
  let cycles = true;
  // step: 지금까지 드러낸 (p,p) 사이클 수. null이면 전부(기본 상태).
  let step: number | null = null;
  let phase: 'idle' | 'playing' | 'paused' | 'done' = 'idle';
  let timer: ReturnType<typeof setInterval> | undefined;
  const btn = actionButton();
  const stop = () => {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  };
  const reset = () => {
    stop();
    step = null;
    phase = 'idle';
    btn.pressed(false);
    btn.set('고리 하나씩 보기', 'play');
  };
  const set = (id: string, html: string) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };
  const render = () => {
    const ex = EXAMPLES[sel];
    set('hodge-diamond', diamondHtml(ex, cycles, step));
    set('hodge-cap-b', ex.basic);
    set('hodge-cap-e', `${ex.expert} ${hp('h<sup>p,q</sup>')}`);
    set('hodge-sub', `1-사이클과 ${ex.name}의 호지 수`);
    set('hodge-note-b', noteBasic(cycles));
    set('hodge-note-e', noteExpert(cycles));
    set('hodge-aside', ex.aside);
    set('hodge-status', statusText(ex, cycles, step));
  };
  bindSegmented('예시 도형', (i) => {
    if (i !== sel && phase !== 'idle') reset();
    sel = i;
    render();
  });
  bindSwitch('대수적 사이클 표시', (on) => {
    cycles = on;
    render();
  });

  const finish = () => {
    stop();
    phase = 'done';
    step = null;
    btn.pressed(false);
    btn.set('다시 보기', 'replay');
    render();
  };
  const play = () => {
    stop();
    phase = 'playing';
    btn.pressed(true);
    btn.set('일시정지', 'pause');
    timer = setInterval(() => {
      const cur = step ?? 0;
      if (cur >= EXAMPLES[sel].dim + 1) return finish();
      step = cur + 1;
      render();
    }, 1000);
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
    if (reducedMotion()) return finish();
    step = 1;
    render();
    play();
  });
}

if (typeof document !== 'undefined') init();
