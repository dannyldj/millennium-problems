// 시각화 공통 컨트롤 바인딩. 디자인의 fluent-slider / fluent-switch / 세그먼트 버튼 그룹을 연결한다.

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
