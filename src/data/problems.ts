/** 문제 페이지 순서와 제목. 하단 이전·다음 카드와 넓은 화면의 고정 버튼이 모두 이 목록을 따른다. */
export const PROBLEMS = [
  { slug: 'bsd', title: '버치–스위너턴다이어 추측' },
  { slug: 'hodge', title: '호지 추측' },
  { slug: 'navier-stokes', title: '나비에–스토크스 방정식' },
  { slug: 'p-vs-np', title: 'P 대 NP 문제' },
  { slug: 'poincare', title: '푸앵카레 추측' },
  { slug: 'riemann', title: '리만 가설' },
  { slug: 'yang-mills', title: '양–밀스 이론과 질량 간극' },
] as const;

export type Slug = (typeof PROBLEMS)[number]['slug'];

/** slug의 이전·다음 문제. 첫·마지막 문제에서는 한쪽이 없다. */
export function neighbors(slug: Slug) {
  const i = PROBLEMS.findIndex((p) => p.slug === slug);
  if (i < 0) throw new Error(`unknown problem: ${slug}`);
  return { prev: PROBLEMS[i - 1], next: PROBLEMS[i + 1] };
}
