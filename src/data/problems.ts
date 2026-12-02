// 문제 순서·제목·설명의 단일 출처. 하단 이전·다음 카드, 넓은 화면의 고정 버튼, 허브 카드,
// 페이지 메타 설명이 모두 이 목록을 따른다.
import { base } from '../lib/base';

export const PROBLEMS = [
  { slug: 'bsd', title: '버치–스위너턴다이어 추측', description: '타원곡선 위 유리점의 개수와 L-함수의 관계를 다루는 버치–스위너턴다이어 추측을 점 덧셈 작도로 살펴봅니다.' },
  { slug: 'hodge', title: '호지 추측', description: '복소 대수다양체의 특별한 구멍 구조가 대수적 사이클로 만들어지는지 묻는 호지 추측을 호지 다이아몬드로 살펴봅니다.' },
  { slug: 'navier-stokes', title: '나비에–스토크스 방정식', description: '3차원 유체 방정식의 매끄러운 해가 항상 존재하는지 묻는 나비에–스토크스 문제를 원기둥 뒤 흐름으로 살펴봅니다.' },
  { slug: 'p-vs-np', title: 'P 대 NP 문제', description: '빠르게 검증할 수 있는 문제를 빠르게 풀 수도 있는지 묻는 P 대 NP 문제를 다항 시간과 지수 시간 비교로 살펴봅니다.' },
  { slug: 'poincare', title: '푸앵카레 추측', description: '페렐만이 리치 흐름으로 증명한 푸앵카레 추측을 고리 수축과 수술이 있는 리치 흐름으로 살펴봅니다.' },
  { slug: 'riemann', title: '리만 가설', description: '제타 함수의 비자명한 영점이 모두 임계선 위에 있는지 묻는 리만 가설을 영점 분포와 소수 계량 함수로 살펴봅니다.' },
  { slug: 'yang-mills', title: '양–밀스 이론과 질량 간극', description: '양자 양–밀스 이론이 존재하고 질량 간극을 가지는지 묻는 문제를 에너지 준위와 쿼크 퍼텐셜로 살펴봅니다.' },
] as const;

export type Slug = (typeof PROBLEMS)[number]['slug'];
export type Problem = (typeof PROBLEMS)[number];

export const HUB_DESCRIPTION =
  '클레이 수학연구소가 2000년에 선정한 7대 밀레니엄 난제를 시각화와 함께 교양·전문 두 수준으로 살펴봅니다.';

export const problemHref = (slug: Slug) => `${base}problems/${slug}/`;

export function getProblem(slug: Slug): Problem {
  const p = PROBLEMS.find((x) => x.slug === slug);
  if (!p) throw new Error(`알 수 없는 문제: ${slug}`);
  return p;
}

/** slug의 이전·다음 문제. 첫·마지막 문제에서는 한쪽이 없다. */
export function neighbors(slug: Slug) {
  const i = PROBLEMS.findIndex((p) => p.slug === slug);
  if (i < 0) throw new Error(`알 수 없는 문제: ${slug}`);
  return { prev: PROBLEMS[i - 1] as Problem | undefined, next: PROBLEMS[i + 1] as Problem | undefined };
}
