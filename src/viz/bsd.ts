// BSD 페이지: 타원곡선 y² = x³ + ax + b 와 점 덧셈(현–접선 작도) 시각화.
// 순수 함수(SVG/문구 문자열 반환) + 하단 DOM 바인딩. 점 연산은 BigInt 유리수로 정확히 계산한다.
import { actionButton, bindSlider, bindSwitch, reducedMotion, whenFluentReady } from './controls';

// ── 좌표 변환 (디자인과 동일: x ∈ [−2, 3.6] → 40..540, |y| ≤ 6.2 → 20..410) ──
const X0 = -2, X1 = 3.6, YMAX = 6.2;
const PX = (x: number) => 40 + ((x - X0) * 500) / (X1 - X0);
const PY = (y: number) => 215 - (y * 195) / YMAX;
const n1 = (v: number) => v.toFixed(1);
const MINUS = '−';
const sgn = (v: number) => (v < 0 ? MINUS : '') + Math.abs(v);

// ── 유리수 ──
type Fr = { n: bigint; d: bigint };
type Pt = { x: Fr; y: Fr } | null; // null = 무한원점 O
const gcd = (a: bigint, b: bigint): bigint => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};
const fr = (n: bigint | number, d: bigint | number = 1): Fr => {
  let N = BigInt(n), D = BigInt(d);
  if (D < 0n) { N = -N; D = -D; }
  const g = gcd(N, D) || 1n;
  return { n: N / g, d: D / g };
};
const fadd = (p: Fr, q: Fr) => fr(p.n * q.d + q.n * p.d, p.d * q.d);
const fsub = (p: Fr, q: Fr) => fr(p.n * q.d - q.n * p.d, p.d * q.d);
const fmul = (p: Fr, q: Fr) => fr(p.n * q.n, p.d * q.d);
const fdiv = (p: Fr, q: Fr) => fr(p.n * q.d, p.d * q.n);
const fneg = (p: Fr) => fr(-p.n, p.d);
const feq = (p: Fr, q: Fr) => p.n === q.n && p.d === q.d;
const fnum = (p: Fr) => Number(p.n) / Number(p.d);
const ftxt = (p: Fr) => {
  const s = p.n < 0n ? MINUS : '';
  const n = p.n < 0n ? -p.n : p.n;
  return p.d === 1n ? `${s}${n}` : `${s}${n}/${p.d}`;
};
const ptxt = (p: NonNullable<Pt>) => `(${ftxt(p.x)}, ${ftxt(p.y)})`;
const peq = (p: Pt, q: Pt) => !!p && !!q && feq(p.x, q.x) && feq(p.y, q.y);

// ── 군 연산 ──
/** P + Q (곡선 y² = x³ + ax + b). */
export function addPts(P: Pt, Q: Pt, a: number): Pt {
  if (!P) return Q;
  if (!Q) return P;
  let lam: Fr;
  if (feq(P.x, Q.x)) {
    if (feq(P.y, fneg(Q.y))) return null; // 수직선 (y = 0인 점의 두 배 포함)
    lam = fdiv(fadd(fmul(fr(3), fmul(P.x, P.x)), fr(a)), fmul(fr(2), P.y));
  } else {
    lam = fdiv(fsub(Q.y, P.y), fsub(Q.x, P.x));
  }
  const x3 = fsub(fsub(fmul(lam, lam), P.x), Q.x);
  const y3 = fsub(fmul(lam, fsub(P.x, x3)), P.y);
  return { x: x3, y: y3 };
}

export type Construction = {
  P: NonNullable<Pt>;
  Q: NonNullable<Pt>;
  tangent: boolean; // P = Q (접선)
  slope: Fr | null; // null = 수직선
  R: Pt; // 직선과 곡선의 세 번째 교점 (수직이면 null)
  S: Pt; // P + Q (null = O)
};

export function construct(P: NonNullable<Pt>, Q: NonNullable<Pt>, a: number): Construction {
  const tangent = peq(P, Q);
  const S = addPts(P, Q, a);
  if (!S) return { P, Q, tangent, slope: null, R: null, S: null };
  const slope = tangent
    ? fdiv(fadd(fmul(fr(3), fmul(P.x, P.x)), fr(a)), fmul(fr(2), P.y))
    : fdiv(fsub(Q.y, P.y), fsub(Q.x, P.x));
  return { P, Q, tangent, slope, R: { x: S.x, y: fneg(S.y) }, S };
}

/** 마주르 정리: 비틀림 점의 위수는 12 이하. 12P까지 O가 안 되면 무한 위수. */
export function isTorsion(P: NonNullable<Pt>, a: number): boolean {
  let Q: Pt = P;
  for (let i = 2; i <= 12; i++) {
    Q = addPts(Q, P, a);
    if (!Q) return true;
  }
  return false;
}

// ── 곡선 해석 ──
/** 4a³ + 27b² (정수 계수에서 정확). */
export const disc4 = (a: number, b: number) => 4 * a ** 3 + 27 * b * b;

/** x³ + ax + b 의 서로 다른 실근(오름차순). */
export function realRoots(a: number, b: number): number[] {
  const D = disc4(a, b);
  const eps = 1e-9;
  if (D > eps) {
    const s = Math.sqrt((b * b) / 4 + a ** 3 / 27);
    return [Math.cbrt(-b / 2 + s) + Math.cbrt(-b / 2 - s)];
  }
  if (D < -eps) {
    const m = 2 * Math.sqrt(-a / 3);
    const th = Math.acos(Math.max(-1, Math.min(1, ((3 * b) / (2 * a)) * Math.sqrt(-3 / a)))) / 3;
    return [0, 1, 2].map((k) => m * Math.cos(th - (2 * Math.PI * k) / 3)).sort((p, q) => p - q);
  }
  if (Math.abs(a) < eps) return [0];
  return [3 * b / a, (-3 * b) / (2 * a)].sort((p, q) => p - q);
}

const f = (x: number, a: number, b: number) => x ** 3 + a * x + b;
const STEP = 0.005;

/** 곡선의 SVG path 들 (디자인과 같은 dx = 0.005 표본, |y| ≤ 6.2 로 절단). */
export function curvePaths(a: number, b: number): string[] {
  const rs = realRoots(a, b);
  const out: string[] = [];
  const pt = (x: number, y: number) => `${n1(PX(x))},${n1(PY(y))}`;
  // 유계 성분 (타원 / 특이곡선의 고리)
  for (let i = 0; i + 1 < rs.length; i++) {
    const r1 = rs[i], r2 = rs[i + 1];
    if (f((r1 + r2) / 2, a, b) <= 0) continue;
    const n = Math.max(2, Math.ceil((r2 - r1) / STEP));
    const xs = Array.from({ length: n + 1 }, (_, k) => (k === n ? r2 : r1 + ((r2 - r1) * k) / n));
    const up = xs.map((x) => pt(x, Math.sqrt(Math.max(0, f(x, a, b)))));
    const dn = xs.map((x) => pt(x, -Math.sqrt(Math.max(0, f(x, a, b))))).reverse();
    out.push(`M${[...up, ...dn].join(' L')} Z`);
  }
  // 무한 성분: 최대근에서 오른쪽으로
  const r = rs[rs.length - 1];
  const xs: number[] = [];
  for (let k = 0; ; k++) {
    const x = r + k * STEP;
    if (x > X1 || Math.sqrt(Math.max(0, f(x, a, b))) > YMAX) break;
    xs.push(x);
  }
  if (xs.length) {
    const up = xs.map((x) => pt(x, Math.sqrt(Math.max(0, f(x, a, b)))));
    const dn = xs.map((x) => pt(x, -Math.sqrt(Math.max(0, f(x, a, b))))).reverse();
    out.push(`M${[...dn, ...up].join(' L')}`);
  }
  return out;
}

/** 화면 안의 정수점 (y ≥ 0, 위쪽만): x ∈ [−2, 3], y ≤ 6. */
export function integerPoints(a: number, b: number): NonNullable<Pt>[] {
  const pts: NonNullable<Pt>[] = [];
  for (let x = -2; x <= 3; x++) {
    const v = f(x, a, b);
    if (v < 0) continue;
    const y = Math.round(Math.sqrt(v));
    if (y * y === v && y <= 6) pts.push({ x: fr(x), y: fr(y) });
  }
  return pts;
}

// ── 문구 ──
export function eqText(a: number, b: number): string {
  let s = 'y² = x³';
  if (a !== 0) s += ` ${a < 0 ? MINUS : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x`;
  if (b !== 0) s += ` ${b < 0 ? MINUS : '+'} ${Math.abs(b)}`;
  return s;
}

/** 직선(기울기 m, 점 (x0,y0))을 화면 사각형에 맞춰 자른 두 끝점(px). */
function clipLine(x0: number, y0: number, m: number, xa: number, xb: number) {
  let lo = xa, hi = xb;
  const yAt = (x: number) => y0 + m * (x - x0);
  const top = YMAX, bot = -YMAX;
  if (m !== 0) {
    const xt = x0 + (top - y0) / m, xbm = x0 + (bot - y0) / m;
    const [e1, e2] = xt < xbm ? [xt, xbm] : [xbm, xt];
    lo = Math.max(lo, e1);
    hi = Math.min(hi, e2);
  }
  return { x1: PX(lo), y1: PY(yAt(lo)), x2: PX(hi), y2: PY(yAt(hi)) };
}

const FONT_MATH = `font-family="'Cambria Math', 'Times New Roman', serif" font-style="italic"`;
const inView = (p: NonNullable<Pt>) => {
  const x = PX(fnum(p.x)), y = PY(fnum(p.y));
  return x >= 40 && x <= 540 && y >= 20 && y <= 410;
};

export type Scene = {
  cons: Construction | null;
  extras: NonNullable<Pt>[];
  cands: NonNullable<Pt>[];
};

export function scene(a: number, b: number): Scene {
  const cands = disc4(a, b) === 0 ? [] : integerPoints(a, b);
  if (!cands.length) return { cons: null, extras: [], cands };
  const P = cands[0], Q = cands[1] ?? cands[0];
  const cons = construct(P, Q, a);
  const extras = cands.filter((c) => !peq(c, P) && !peq(c, Q) && !peq(c, cons.R));
  return { cons, extras, cands };
}

/** 동적 레이어(곡선·직선·점·라벨)의 SVG 내용. */
export function figureSvg(a: number, b: number, on: boolean, bare = false): string {
  const D = disc4(a, b);
  const { cons, extras, cands } = scene(a, b);
  const BR = 'var(--colorBrandForeground1)', OR = 'var(--colorPaletteDarkOrangeForeground1)';
  let s = curvePaths(a, b)
    .map((d) => `<path d="${d}" fill="none" stroke="${BR}" stroke-width="2.5"></path>`)
    .join('');
  if (D === 0) {
    s += `<text x="56" y="44" font-size="13" font-weight="600" fill="${OR}">Δ = 0 : 특이곡선 — 타원곡선이 아니어서 점 덧셈이 정의되지 않습니다</text>`;
  }
  const cx = (p: NonNullable<Pt>) => PX(fnum(p.x)), cy = (p: NonNullable<Pt>) => PY(fnum(p.y));
  let labels = '';
  let coords = '';
  let hint = '';
  if (cons && on && !bare) {
    const { P, Q, R, S } = cons;
    const same = peq(P, Q);
    // 직선
    if (cons.slope) {
      const xs = [P.x, Q.x, ...(R ? [R.x] : [])].map(fnum);
      const l = clipLine(fnum(P.x), fnum(P.y), fnum(cons.slope), Math.min(...xs) - 0.9, Math.max(...xs) + 1.4);
      s += `<line x1="${n1(l.x1)}" y1="${n1(l.y1)}" x2="${n1(l.x2)}" y2="${n1(l.y2)}" stroke="${OR}" stroke-width="2"></line>`;
    } else {
      s += `<line x1="${n1(cx(P))}" y1="20.0" x2="${n1(cx(P))}" y2="410.0" stroke="${OR}" stroke-width="2"></line>`;
    }
    if (R && S && inView(R)) {
      s += `<line x1="${n1(cx(R))}" y1="${n1(cy(R))}" x2="${n1(cx(S))}" y2="${n1(cy(S))}" stroke="var(--colorNeutralForeground2)" stroke-width="1.5" stroke-dasharray="4 3"></line>`;
    }
    // 점
    s += `<circle cx="${n1(cx(P))}" cy="${n1(cy(P))}" r="6" fill="${BR}"></circle>`;
    if (!same) s += `<circle cx="${n1(cx(Q))}" cy="${n1(cy(Q))}" r="6" fill="${BR}"></circle>`;
    const rOnPQ = peq(R, P) || peq(R, Q);
    if (R && !rOnPQ && inView(R)) {
      s += `<circle cx="${n1(cx(R))}" cy="${n1(cy(R))}" r="6" fill="var(--colorNeutralBackground1)" stroke="${OR}" stroke-width="2"></circle>`;
    }
    if (S && inView(S)) s += `<circle cx="${n1(cx(S))}" cy="${n1(cy(S))}" r="7" fill="${OR}"></circle>`;
    for (const e of extras) s += `<circle cx="${n1(cx(e))}" cy="${n1(cy(e))}" r="6" fill="${BR}"></circle>`;
    // 라벨
    const tag = (p: 'P' | 'Q') => {
      if (p === 'P') return same ? (peq(R, P) ? 'P = Q = R' : 'P = Q') : peq(R, P) ? 'P = R' : 'P';
      return peq(R, Q) ? 'Q = R' : 'Q';
    };
    labels += `<text x="${n1(cx(P) - 6)}" y="${n1(cy(P) - 12)}" text-anchor="middle">${tag('P')}</text>`;
    if (!same) labels += `<text x="${n1(cx(Q) + 10)}" y="${n1(cy(Q) - 12)}">${tag('Q')}</text>`;
    if (R && !rOnPQ && inView(R)) labels += `<text x="${n1(cx(R) + 10)}" y="${n1(cy(R) - 12)}">R</text>`;
    if (S && inView(S)) {
      labels += `<text x="${n1(cx(S) + 12)}" y="${n1(cy(S) + 18)}" fill="${OR}">P + Q</text>`;
    } else if (!S) {
      labels += `<text x="${n1(cx(P) + 12)}" y="44" fill="${OR}">P + Q = O (무한원점)</text>`;
    }
    for (const e of extras) labels += `<text x="${n1(cx(e) + 10)}" y="${n1(cy(e) + 4)}">${ptxt(e)}</text>`;
    coords += `<text x="${n1(cx(P) - 6)}" y="${n1(cy(P) + 22)}" text-anchor="middle">${ptxt(P)}</text>`;
    if (!same) coords += `<text x="${n1(cx(Q) + 10)}" y="${n1(cy(Q) + 22)}">${ptxt(Q)}</text>`;
    if (S && inView(S)) coords += `<text x="${n1(cx(S) + 12)}" y="${n1(cy(S) + 34)}">${ptxt(S)}</text>`;
    hint = '두 점을 잇는 직선 → 세 번째 점 → 뒤집기';
    if (same && cons.slope) hint = '접선 → 세 번째 점 → 뒤집기';
  } else if (!bare) {
    // 작도 끔: 정수점만
    for (const e of cands) {
      s += `<circle cx="${n1(cx(e))}" cy="${n1(cy(e))}" r="6" fill="${BR}"></circle>`;
      labels += `<text x="${n1(cx(e) + 10)}" y="${n1(cy(e) + 4)}">${ptxt(e)}</text>`;
    }
  }
  // 수식/설명 문구 위치: 아래쪽 가지와 겹치면 왼쪽으로
  const rr = realRoots(a, b - (215 - 359.7) ** 2 / (195 / YMAX) ** 2);
  const right = PX(rr[rr.length - 1]) >= 465;
  const eqX = right ? '361.4' : '52.0', hintX = right ? '357.0' : '52.0';
  s += `<g font-size="13" font-weight="600" fill="var(--colorNeutralForeground1)">${labels}</g>`;
  s += `<g class="m-expert" font-size="12" fill="var(--colorNeutralForeground2)">${coords}`;
  s += `<text x="${eqX}" y="359.7" ${FONT_MATH} font-size="15" fill="${BR}">${eqText(a, b)}</text></g>`;
  s += `<g class="m-basic" font-size="12" fill="var(--colorNeutralForeground2)">`;
  if (hint) s += `<text x="${hintX}" y="359.7">${hint}</text>`;
  s += `</g>`;
  return s;
}

// ── 배수 만들기 (P, 2P, 3P …) ──
export const MAX_MULT = 8;

/** P에서 시작해 P, 2P, … 를 만든 목록. 무한원점 O가 되면 거기서 멈춘다(마지막 원소 null). */
export function multiplesOf(P: NonNullable<Pt>, a: number, count = MAX_MULT): Pt[] {
  const out: Pt[] = [P];
  while (out.length < count) {
    const last = out[out.length - 1];
    if (!last) break;
    out.push(addPts(last, P, a));
  }
  return out;
}

const compact = (p: NonNullable<Pt>) => {
  const t = ptxt(p);
  return t.length <= 22 ? t : `(${fnum(p.x).toFixed(2)}, ${fnum(p.y).toFixed(2)}) ≈`;
};

/** 배수 점들·최근 한 단계의 작도·목록. m[0] = P, m[k] = (k+1)P (null = O). */
export function multiplesSvg(a: number, m: Pt[], on: boolean): string {
  const BR = 'var(--colorBrandForeground1)', OR = 'var(--colorPaletteDarkOrangeForeground1)';
  const cx = (p: NonNullable<Pt>) => PX(fnum(p.x)), cy = (p: NonNullable<Pt>) => PY(fnum(p.y));
  const k = m.length - 1;
  const name = (i: number) => (i === 0 ? 'P' : `${i + 1}P`);
  let s = '';
  const P = m[0];
  if (!P) return s;
  if (on && k >= 1) {
    const prev = m[k - 1]!;
    const c = construct(prev, P, a);
    if (c.slope) {
      const xs = [prev.x, P.x, ...(c.R ? [c.R.x] : [])].map(fnum);
      const l = clipLine(fnum(prev.x), fnum(prev.y), fnum(c.slope), Math.min(...xs) - 0.9, Math.max(...xs) + 1.4);
      s += `<line x1="${n1(l.x1)}" y1="${n1(l.y1)}" x2="${n1(l.x2)}" y2="${n1(l.y2)}" stroke="${OR}" stroke-width="2"></line>`;
    } else {
      s += `<line x1="${n1(cx(prev))}" y1="20.0" x2="${n1(cx(prev))}" y2="410.0" stroke="${OR}" stroke-width="2"></line>`;
    }
    if (c.R && c.S && inView(c.R)) {
      s += `<line x1="${n1(cx(c.R))}" y1="${n1(cy(c.R))}" x2="${n1(cx(c.S))}" y2="${n1(cy(c.S))}" stroke="var(--colorNeutralForeground2)" stroke-width="1.5" stroke-dasharray="4 3"></line>`;
      s += `<circle cx="${n1(cx(c.R))}" cy="${n1(cy(c.R))}" r="5" fill="var(--colorNeutralBackground1)" stroke="${OR}" stroke-width="2"></circle>`;
    }
  }
  let labels = '';
  m.forEach((p, i) => {
    if (!p || !inView(p)) return;
    const latest = i === k;
    s += `<circle cx="${n1(cx(p))}" cy="${n1(cy(p))}" r="${latest ? 7 : 6}" fill="${latest ? OR : BR}"></circle>`;
    labels += `<text x="${n1(cx(p) + 10)}" y="${n1(cy(p) - 10)}" fill="${latest ? OR : BR}">${name(i)}</text>`;
  });
  s += `<g font-size="13" font-weight="600">${labels}</g>`;
  // 목록
  let list = '';
  m.forEach((p, i) => {
    const latest = i === k;
    const txt = p ? `${name(i)} = ${compact(p)}${inView(p) ? '' : ' (화면 밖)'}` : `${name(i)} = O (무한원점)`;
    list += `<text x="52" y="${40 + 17 * i}"${latest ? ` fill="${OR}" font-weight="600"` : ''}>${txt}</text>`;
  });
  s += `<g font-size="12" fill="var(--colorNeutralForeground2)">${list}</g>`;
  return s;
}

export function ariaLabel(a: number, b: number, on: boolean): string {
  const eq = eqText(a, b).replaceAll(' ', '');
  const { cons, cands } = scene(a, b);
  const g = (p: NonNullable<Pt>) => ptxt(p).replace(', ', ',');
  if (disc4(a, b) === 0) return `곡선 ${eq}. 판별식이 0인 특이곡선이므로 타원곡선이 아니며 점 덧셈이 정의되지 않는다.`;
  if (!cons) return `타원곡선 ${eq}. 화면 안에 정수 좌표의 유리점이 없다.`;
  if (!on) return `타원곡선 ${eq}. 정수 좌표의 유리점: ${cands.map(g).join(', ')}.`;
  const { P, Q, R, S, tangent } = cons;
  const head = tangent ? `유리점 P${g(P)}에서의 접선이` : `유리점 P${g(P)}과 Q${g(Q)}을 잇는 직선이`;
  if (!S || !R) return `타원곡선 ${eq}. ${head} 곡선과 다시 만나지 않는 수직선이므로 P+Q는 무한원점 O이다.`;
  return `타원곡선 ${eq}. ${head} 곡선과 R${g(R)}에서 다시 만나고, R을 x축에 대해 뒤집은 ${g(S)}이 P+Q이다.`;
}

export type Panel = { eq: string; ab: string; disc: string; nt: string; concl: string; note: string; ptsBasic: string };

/** 전문 모드 표/설명 및 교양 모드 설명 문구. */
export function panelText(a: number, b: number): Panel {
  const D = disc4(a, b);
  const eq = eqText(a, b);
  const ab = `a = ${sgn(a)}, b = ${sgn(b)}`;
  const disc = `${MINUS}16(4a³ + 27b²) = ${sgn(-16 * D)}`;
  const { cons, extras, cands } = scene(a, b);
  const ptsBasic = cons ? ['P', ...(peq(cons.P, cons.Q) ? [] : ['Q']), ...extras.slice(0, 1).map(ptxt)].join(', ') : '';
  if (D === 0) {
    return {
      eq, ab, disc: `${MINUS}16(4a³ + 27b²) = 0`, nt: '해당 없음', concl: '타원곡선이 아님 (특이곡선)', ptsBasic,
      note: 'Δ = 0이면 곡선에 뾰족점이나 교차점이 있어 타원곡선이 아니며, 점 덧셈(군 구조)이 정의되지 않습니다.',
    };
  }
  const bad = (p: NonNullable<Pt>) => {
    const y = Number(p.y.n);
    return y !== 0 && Math.abs(D) % (y * y) !== 0;
  };
  const nl = cands.filter(bad);
  const nlHead = `나겔–루츠 정리에 따르면 비틀림 점은 정수 좌표이고 y = 0이거나 y²이 4a³ + 27b² = ${sgn(D)}을 나눕니다.`;
  if (nl.length) {
    const list = nl.map(ptxt).join(', ');
    const why = nl.length === 1 ? `${list}는 y = ${nl[0].y.n}이므로` : `${list}는 y²이 ${sgn(D)}을 나누지 않으므로`;
    return { eq, ab, disc, nt: list, concl: 'rank E(ℚ) ≥ 1', ptsBasic, note: `${nlHead} ${why} 무한 위수의 점이고, 따라서 랭크는 1 이상입니다.` };
  }
  const inf = cands.find((p) => p.y.n !== 0n && !isTorsion(p, a));
  if (inf) {
    return {
      eq, ab, disc, nt: '없음', concl: 'rank E(ℚ) ≥ 1', ptsBasic,
      note: `${nlHead} 이 곡선의 정수점은 모두 이 조건을 만족하지만, ${ptxt(inf)}는 12배까지 더해도 O가 되지 않으므로(마주르 정리: 비틀림 위수 ≤ 12) 무한 위수의 점입니다. 따라서 랭크는 1 이상입니다.`,
    };
  }
  return {
    eq, ab, disc, nt: '없음', concl: '이 점들만으로는 판정 불가', ptsBasic,
    note: `${nlHead} 찾은 정수점은 모두 유한 위수(비틀림 점)이므로, 이 점들로는 랭크가 1 이상임을 보일 수 없습니다.`,
  };
}

// ── DOM 바인딩 ──
if (typeof document !== 'undefined') void whenFluentReady().then(() => {
  const B = 1; // 슬라이더는 a만 움직이고 b = 1 고정 (기본 그림 a = −1, b = 1)
  let a = -1;
  let on = true;
  let mults: Pt[] | null = null; // 지금까지 만든 P, 2P, …
  let playing = false;
  let timer = 0;
  const btn = actionButton();
  const IDLE = '2P, 3P … 만들기';
  const set = (key: string, txt: string) =>
    document.querySelectorAll<HTMLElement>(`[data-bsd="${key}"]`).forEach((el) => (el.textContent = txt));
  const render = () => {
    const dyn = document.getElementById('bsd-dyn');
    if (!dyn) return;
    dyn.innerHTML = figureSvg(a, B, on, !!mults) + (mults ? multiplesSvg(a, mults, on) : '');
    const fig = document.getElementById('bsd-fig');
    let label = ariaLabel(a, B, on);
    if (mults) {
      const last = mults.length - 1;
      label = `타원곡선 ${eqText(a, B).replaceAll(' ', '')}. 점 P를 거듭 더해 ${mults.length}P까지 만든 모습${mults[last] ? '' : ' (마지막은 무한원점 O)'}.`;
    }
    fig?.setAttribute('aria-label', label);
    const p = panelText(a, B);
    set('eq', p.eq); set('ab', p.ab); set('disc', p.disc); set('nt', p.nt);
    set('concl', p.concl); set('note', p.note); set('pts-basic', p.ptsBasic);
  };
  const stop = () => {
    clearInterval(timer);
    playing = false;
  };
  const finish = () => {
    stop();
    btn.set('다시 보기', 'replay');
  };
  const reset = () => {
    stop();
    mults = null;
    btn.set(IDLE, 'play');
  };
  const done = () => !!mults && (mults.length >= MAX_MULT || mults[mults.length - 1] === null);
  const tick = () => {
    if (!mults) return;
    const last = mults[mults.length - 1];
    mults = [...mults, last ? addPts(last, mults[0], a) : null];
    render();
    if (done()) finish();
  };
  const start = () => {
    const P = scene(a, B).cons?.P;
    if (!P) return; // 특이곡선이거나 점이 없으면 작동하지 않는다
    mults = [P];
    if (reducedMotion()) {
      mults = multiplesOf(P, a);
      render();
      finish();
      return;
    }
    playing = true;
    btn.set('일시정지', 'pause');
    render();
    timer = window.setInterval(tick, 1000);
  };
  btn.onClick(() => {
    if (playing) {
      stop();
      btn.set('계속하기', 'play');
    } else if (mults && !done()) {
      playing = true;
      btn.set('일시정지', 'pause');
      timer = window.setInterval(tick, 1000);
    } else {
      start();
    }
  });
  bindSlider('계수', (v) => { a = v; reset(); render(); }, (v) => `계수 a = ${sgn(v)}, b = ${B}`);
  bindSwitch('덧셈 작도', (v) => { on = v; render(); });
});
