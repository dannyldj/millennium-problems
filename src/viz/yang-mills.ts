// 양–밀스 페이지: 에너지 준위(질량 간극)와 가둠 퍼텐셜 그림. 순수 함수는 SVG 문자열을 돌려주고, 맨 아래에서 DOM에 연결한다.

export type Focus = 'em' | 'qcd';
export interface State {
  /** 강조할 힘: 전자기력(U(1), 간극 없음) 또는 강력(SU(3), 간극 있음) */
  focus: Focus;
  /** 들뜬 상태 표시 여부 */
  excited: boolean;
  /** 질량 간극 Δ 강조 여부 */
  gap?: boolean;
  /** 강조 표시에 은은한 맥동을 줄지 (모션 감소 설정이면 false) */
  pulse?: boolean;
}

const MATH = "'Cambria Math', 'Times New Roman', serif";
const EM = 'var(--colorPaletteDarkOrangeForeground1)';
const QCD = 'var(--colorBrandForeground1)';
const DIM = 0.4; // 강조되지 않은 쪽의 불투명도

const GROUND = 320;
/** 강력 준위 (개념도 좌표, 위로 갈수록 에너지 큼)와 선 불투명도. 가장 낮은 준위까지의 거리가 간극 Δ. */
const QCD_LEVELS: [y: number, op: number][] = [
  [208, 0.77], [159, 0.67], [138, 0.63], [117, 0.59], [96, 0.54], [82, 0.51], [68, 0.49], [54, 0.46],
];
const EM_COUNT = 35; // 전자기력: 바닥 바로 위에서부터 빽빽이 이어지는 연속 스펙트럼
const EM_STEP = 8.4;

const f1 = (n: number) => n.toFixed(1);
const pulseAnim = (on: boolean | undefined, attr: string, vals: string) =>
  on ? `<animate attributeName="${attr}" values="${vals}" dur="2.4s" repeatCount="indefinite"></animate>` : '';
const wrap = (on: boolean, body: string) => `<g opacity="${on ? 1 : DIM}">${body}</g>`;

/** 전자기력 패널(연속 스펙트럼). excited가 꺼지면 바닥 바로 위 첫 준위만 남긴다. */
export function emPanel(focused: boolean, excited: boolean, gap = false, pulse = false): string {
  const n = excited ? EM_COUNT : 1;
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = GROUND - 8.4 - EM_STEP * i;
    s += `<line x1="70" y1="${f1(y)}" x2="210" y2="${f1(y)}" stroke="${EM}" stroke-width="1.5" stroke-opacity="${(0.83 - 0.01353 * i).toFixed(2)}"></line>`;
  }
  s += `<line x1="70" y1="${GROUND}" x2="210" y2="${GROUND}" stroke="var(--colorNeutralForeground1)" stroke-width="3"></line>`;
  s += `<text x="140" y="352" font-size="13" font-weight="600" text-anchor="middle" fill="${EM}">전자기력 (광자)</text>`;
  s +=
    `<g class="m-basic" font-size="11" fill="var(--colorNeutralForeground2)" text-anchor="middle"><text x="140" y="${f1(GROUND - 8)}">진공</text></g>` +
    `<g class="m-expert" font-size="11" fill="var(--colorNeutralForeground2)" text-anchor="middle" font-family="${MATH}" font-style="italic"><text x="140" y="${f1(GROUND - 8)}">|Ω⟩, spec H = [0, ∞)</text></g>`;
  // 강조했을 때만: 간극이 없음을 표시
  if (focused) {
    s +=
      `<g class="m-basic" font-size="11" font-weight="600" fill="${EM}" text-anchor="middle"><text x="260" y="${f1(GROUND - 4)}">간극 없음</text></g>` +
      `<text class="m-expert" x="260" y="${f1(GROUND - 4)}" font-size="16" font-style="italic" font-family="${MATH}" text-anchor="middle" fill="${EM}">Δ = 0</text>`;
  }
  // 간극 강조: 전자기력에는 간극이 없음을 정직하게 보여 준다 (바닥에서 곧바로 연속 스펙트럼)
  if (focused && gap) {
    s +=
      `<rect x="62" y="${f1(GROUND - 8.4 * 3)}" width="156" height="${f1(8.4 * 3)}" rx="3" fill="${EM}" fill-opacity="0.2">${pulseAnim(pulse, 'fill-opacity', '0.12;0.32;0.12')}</rect>` +
      `<line x1="70" y1="${GROUND}" x2="210" y2="${GROUND}" stroke="${EM}" stroke-width="4"></line>` +
      `<g class="m-basic" font-size="12" font-weight="600" fill="${EM}" text-anchor="middle"><text x="140" y="${f1(GROUND + 18)}">바닥에서 바로 이어짐: 간극 0</text></g>` +
      `<g class="m-expert" font-size="12" font-weight="600" fill="${EM}" text-anchor="middle" font-family="${MATH}" font-style="italic"><text x="140" y="${f1(GROUND + 18)}">Δ = 0 (연속 스펙트럼이 0에서 시작)</text></g>`;
  }
  return wrap(focused, s);
}

/** 강력 패널(간극 Δ와 이산 준위). excited가 꺼지면 가장 낮은 준위만 남긴다. */
export function qcdPanel(focused: boolean, excited: boolean, gap = false, pulse = false): string {
  const levels = excited ? QCD_LEVELS : QCD_LEVELS.slice(0, 1);
  const first = QCD_LEVELS[0][0];
  const mid = (first + GROUND) / 2;
  const hl = focused && gap;
  let s = '';
  // 간극 강조: 바닥과 첫 들뜬 준위 사이를 띠로 칠한다
  if (hl) {
    s += `<rect x="302" y="${f1(first)}" width="156" height="${f1(GROUND - first)}" rx="3" fill="${QCD}" fill-opacity="0.18">${pulseAnim(pulse, 'fill-opacity', '0.1;0.3;0.1')}</rect>`;
  }
  levels.forEach(([y, op], i) => {
    const o = hl && i > 0 ? op * 0.6 : op;
    s += `<line x1="310" y1="${f1(y)}" x2="450" y2="${f1(y)}" stroke="${QCD}" stroke-width="2" stroke-opacity="${o.toFixed(2)}"></line>`;
  });
  s += `<line x1="310" y1="${GROUND}" x2="450" y2="${GROUND}" stroke="var(--colorNeutralForeground1)" stroke-width="3"></line>`;
  // 간극 화살표 Δ
  s += `<line x1="480" y1="${f1(GROUND - 4)}" x2="480" y2="${f1(first + 4)}" stroke="var(--colorNeutralForeground2)" stroke-width="1.5"></line>`;
  s += `<path d="M475 ${f1(first + 10)} L480 ${f1(first + 2)} L485 ${f1(first + 10)} M475 ${f1(GROUND - 10)} L480 ${f1(GROUND - 2)} L485 ${f1(GROUND - 10)}" fill="none" stroke="var(--colorNeutralForeground2)" stroke-width="1.5"></path>`;
  if (hl) {
    s += `<line x1="480" y1="${f1(GROUND - 4)}" x2="480" y2="${f1(first + 4)}" stroke="${QCD}" stroke-width="3"></line>`;
    s += `<path d="M474 ${f1(first + 11)} L480 ${f1(first + 1)} L486 ${f1(first + 11)} M474 ${f1(GROUND - 11)} L480 ${f1(GROUND - 1)} L486 ${f1(GROUND - 11)}" fill="none" stroke="${QCD}" stroke-width="3"></path>`;
  }
  s += `<text x="492" y="${f1(mid + 5)}" font-size="${hl ? 22 : 16}" font-style="italic" font-family="${MATH}"${hl ? ' font-weight="700"' : ''} fill="${hl ? QCD : 'var(--colorNeutralForeground1)'}">Δ</text>`;
  if (hl) {
    s += `<g class="m-basic" font-size="11" font-weight="600" fill="${QCD}" text-anchor="end"><text x="458" y="${f1(first + 16)}">질량 간극 Δ &gt; 0</text></g>`;
  }
  s += `<text x="380" y="352" font-size="13" font-weight="600" text-anchor="middle" fill="${QCD}">강력 (글루온)</text>`;
  s +=
    `<g class="m-basic" font-size="11" fill="var(--colorNeutralForeground2)" text-anchor="middle"><text x="380" y="${f1(GROUND - 8)}">진공</text><text x="380" y="${f1(mid)}">빈 구간</text></g>` +
    `<g class="m-expert" font-size="11" fill="var(--colorNeutralForeground2)" text-anchor="middle" font-family="${MATH}" font-style="italic"><text x="380" y="${f1(GROUND - 8)}">|Ω⟩</text><text x="380" y="${f1(mid)}">spec H ∩ (0, Δ) = ∅</text></g>`;
  return wrap(focused, s);
}

/** 에너지 준위 비교 그림의 동적 레이어. */
export function levelsSvg(st: State): string {
  return emPanel(st.focus === 'em', st.excited, !!st.gap, !!st.pulse) + qcdPanel(st.focus === 'qcd', st.excited, !!st.gap, !!st.pulse);
}

// ── 퍼텐셜 (개념도): 좌표 x = 40 + u, u는 거리 r에 비례. y는 0선(180) 기준 아래가 음수 에너지.
const A = 1750; // 쿨롱 항 −a/r 의 세기 (화면 좌표)
const SIGMA = 0.547; // 끈 장력 σ (화면 좌표)
const X0 = 52;
const X1 = 280;
const ZERO = 180;

/** V(r)의 화면 좌표 y. string=0이면 −a/r, 아니면 −a/r + σr. 바닥은 320으로 자른다. */
export function potentialY(x: number, sigma: number): number {
  const u = x - 40;
  return ZERO + Math.min(140, A / u - sigma * u);
}

function curve(sigma: number): string {
  let d = '';
  for (let k = 0; X0 + 0.8 * k <= X1 + 1e-9; k++) {
    const x = X0 + 0.8 * k;
    d += `${k ? ' L' : 'M'}${f1(x)},${f1(potentialY(x, sigma))}`;
  }
  return d;
}

/** 퍼텐셜 그림의 동적 레이어: 두 곡선과 라벨. 강조되지 않은 쪽은 흐리게. */
export function potentialSvg(st: State): string {
  const em = st.focus === 'em';
  const emEnd = potentialY(X1, 0);
  const qEnd = potentialY(X1, SIGMA);
  const emPath = `<path d="${curve(0)}" fill="none" stroke="${EM}" stroke-width="${em ? 2.5 : 2}" stroke-dasharray="6 4"></path>`;
  const qPath = `<path d="${curve(SIGMA)}" fill="none" stroke="${QCD}" stroke-width="2.5"></path>`;
  const emLabel =
    `<g class="m-basic" font-size="11" font-weight="600"><text x="284" y="${f1(emEnd + 12.4)}" text-anchor="end" fill="${EM}">전자기력: 점점 약해짐</text></g>` +
    `<g class="m-expert" font-size="12" font-family="${MATH}" font-style="italic"><text x="284" y="${f1(emEnd + 12.4)}" text-anchor="end" fill="${EM}">V(r) = −a/r</text></g>`;
  const qLabel =
    `<g class="m-basic" font-size="11" font-weight="600"><text x="284" y="${f1(qEnd + 3.7)}" text-anchor="end" fill="${QCD}">강력: 떼어낼수록 커짐</text></g>` +
    `<g class="m-expert" font-size="12" font-family="${MATH}" font-style="italic"><text x="284" y="${f1(qEnd + 3.7)}" text-anchor="end" fill="${QCD}">V(r) ≈ −a/r + σr</text></g>`;
  return wrap(em, emPath + emLabel) + wrap(!em, qPath + qLabel);
}

// ── DOM 연결 (브라우저에서만 실행)
if (typeof document !== 'undefined') {
  void import('./controls').then(({ actionButton, bindSegmented, bindSwitch, reducedMotion }) => {
    const levels = document.getElementById('ym-levels');
    const potential = document.getElementById('ym-potential');
    if (!levels || !potential) return;
    const st: State = { focus: 'qcd', excited: true, gap: false, pulse: !reducedMotion() };
    const btn = actionButton();
    btn.pressed(false);
    const render = () => {
      levels.innerHTML = levelsSvg(st);
      potential.innerHTML = potentialSvg(st);
    };
    btn.onClick(() => {
      st.gap = !st.gap;
      btn.pressed(!!st.gap);
      btn.set(st.gap ? '강조 해제' : '간극 강조', 'play');
      render();
    });
    bindSegmented('비교 대상', (i) => {
      st.focus = i === 0 ? 'em' : 'qcd';
      render();
    });
    bindSwitch('들뜬 상태 표시', (on) => {
      st.excited = on;
      render();
    });
  });
}
