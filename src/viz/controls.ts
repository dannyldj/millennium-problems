// 시각화 공통 컨트롤 바인딩. 디자인의 fluent-slider / fluent-switch / 세그먼트 버튼 그룹을 연결한다.

/**
 * 페이지에 있는 fluent-* 요소가 모두 업그레이드될 때까지 기다린다.
 * 업그레이드 전에는 slider.value / switch.checked 를 읽을 수 없으므로 각 시각화는 이 뒤에 컨트롤을 연결한다.
 * (지금은 bundle.js가 head에서 동기 로드돼 즉시 끝나지만, defer·모듈 로드로 바뀌어도 안전하다.)
 */
export function whenFluentReady(): Promise<void> {
  const pending = new Set(
    [...document.querySelectorAll(':not(:defined)')].map((el) => el.localName).filter((n) => n.startsWith('fluent-')),
  );
  return Promise.all([...pending].map((n) => customElements.whenDefined(n))).then(() => undefined);
}

/** label 텍스트가 prefix로 시작하는 fluent-field를 찾는다. */
export function field(prefix: string): HTMLElement {
  const f = [...document.querySelectorAll<HTMLElement>('fluent-field')].find((el) =>
    el.querySelector('label')?.textContent?.trim().startsWith(prefix),
  );
  if (!f) throw new Error(`fluent-field not found: ${prefix}`);
  return f;
}

/** 슬라이더: 값이 바뀔 때마다 cb(number) 호출. label(v)가 있으면 라벨 문구도 갱신한다. */
export function bindSlider(prefix: string, cb: (v: number) => void, label?: (v: number) => string) {
  const f = field(prefix);
  const s = f.querySelector<HTMLInputElement>('fluent-slider')!;
  const l = f.querySelector('label')!;
  const run = () => {
    const v = Number(s.value);
    if (label) l.textContent = label(v);
    cb(v);
  };
  s.addEventListener('input', run);
  s.addEventListener('change', run);
  run();
}

/** 스위치: 켜짐 여부가 바뀔 때마다 cb(boolean) 호출. */
export function bindSwitch(prefix: string, cb: (on: boolean) => void) {
  const s = field(prefix).querySelector<HTMLInputElement & { checked: boolean }>('fluent-switch')!;
  const run = () => cb(!!s.checked);
  s.addEventListener('change', run);
  run();
}

/** 세그먼트 버튼 그룹([role=group][aria-label=name]): 선택 시 aria-pressed와 활성/비활성 인라인 스타일을 맞바꾸고 cb(index) 호출. */
export function bindSegmented(name: string, cb: (i: number) => void) {
  const g = document.querySelector<HTMLElement>(`[role="group"][aria-label="${name}"]`);
  if (!g) throw new Error(`segmented group not found: ${name}`);
  const btns = [...g.querySelectorAll<HTMLButtonElement>('button')];
  const on = btns.find((b) => b.getAttribute('aria-pressed') === 'true') ?? btns[0];
  const off = btns.find((b) => b !== on)!;
  const styleOn = on.getAttribute('style')!;
  const styleOff = off.getAttribute('style')!;
  const select = (i: number) => {
    btns.forEach((b, j) => {
      b.setAttribute('aria-pressed', String(i === j));
      b.setAttribute('style', i === j ? styleOn : styleOff);
    });
    cb(i);
  };
  btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
  select(btns.indexOf(on));
}

/** 현재 모드 (교양 'basic' / 전문 'expert'). */
export const mode = () => document.documentElement.dataset.mode ?? 'basic';

const ICONS = {
  play: '<path d="M6 4.6v10.8c0 .8.9 1.2 1.5.8l8.1-5.4c.6-.4.6-1.2 0-1.6L7.5 3.8C6.9 3.4 6 3.8 6 4.6Z"></path>',
  pause: '<path d="M6.5 4h2.2c.4 0 .8.3.8.8v10.4c0 .5-.4.8-.8.8H6.5c-.5 0-.8-.3-.8-.8V4.8c0-.5.3-.8.8-.8Zm6.8 0h2.2c.4 0 .8.3.8.8v10.4c0 .5-.4.8-.8.8h-2.2c-.5 0-.8-.3-.8-.8V4.8c0-.5.3-.8.8-.8Z"></path>',
  replay: '<path d="M10 3a7 7 0 1 1-6.7 9 .75.75 0 0 1 1.44-.42A5.5 5.5 0 1 0 6 6.5H8a.75.75 0 0 1 0 1.5H4.5A.75.75 0 0 1 3.75 7.25V3.75a.75.75 0 0 1 1.5 0v1.4A7 7 0 0 1 10 3Z"></path>',
};

/** 사용자가 선호하는 모션 감소 설정 여부. 켜져 있으면 애니메이션 대신 즉시 최종 상태로 보여 준다. */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * 페이지의 실행 버튼(주요 fluent-button). 라벨·아이콘을 바꾸고 클릭 핸들러를 건다.
 * 상태가 바뀌면 aria-pressed(토글형일 때)와 라벨을 함께 갱신한다.
 */
export function actionButton() {
  const el = document.querySelector<HTMLElement>('fluent-button[appearance="primary"]');
  if (!el) throw new Error('action button not found');
  const svg = el.querySelector('svg')!;
  return {
    el,
    /** 라벨과 아이콘(play/pause/replay)을 바꾼다. */
    set(label: string, icon: keyof typeof ICONS = 'play') {
      svg.innerHTML = ICONS[icon];
      [...el.childNodes].forEach((n) => n.nodeType === Node.TEXT_NODE && n.remove());
      el.append(label);
    },
    onClick(cb: () => void) {
      el.addEventListener('click', cb);
    },
    pressed(on: boolean) {
      el.setAttribute('aria-pressed', String(on));
    },
  };
}
