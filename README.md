# 밀레니엄 난제 시각화

클레이 수학연구소가 2000년에 선정한 7대 밀레니엄 난제를 인터랙티브 시각화로 살펴보는 정적 웹사이트입니다. 각 문제를 **교양**(비전문가용 설명)과 **전문**(정식 진술과 수식) 두 가지 깊이로 읽을 수 있고, 슬라이더·스위치·실행 버튼으로 그림을 직접 조작할 수 있습니다.

## 다루는 문제

| 문제 | 시각화 | 실행 버튼 |
|---|---|---|
| P 대 NP | n², n³, 2ⁿ 증가율 비교 (로그/선형 축, 가정 강조) | 없음 |
| 리만 가설 | Z(t)와 영점, π(x)와 Li(x) | 영점 하나씩 보기 |
| 버치–스위너턴다이어 추측 | 타원곡선 위 점 더하기 (BigInt 정확 분수 연산) | 2P, 3P … 만들기 |
| 호지 추측 | 토러스 위의 고리, 호지 다이아몬드 | 고리 하나씩 보기 |
| 나비에–스토크스 방정식 | 레이놀즈 수에 따른 장애물 뒤 흐름 | 흐름 재생 |
| 푸앵카레 추측 | 구와 토러스의 리치 흐름 | 리치 흐름 재생 |
| 양–밀스 이론과 질량 간극 | 전자기력과 강력의 스펙트럼, 퍼텐셜 | 없음 (간극 강조 항상 켜짐) |

푸앵카레 추측은 유일하게 해결된 문제로 표시됩니다. 나머지는 미해결입니다.

## 기술 스택

- [Astro](https://astro.build) (정적 출력) + MDX
- KaTeX (`remark-math`, `rehype-katex`)로 수식 렌더링
- Fluent 2 Web 디자인 토큰과 Fluent 웹 컴포넌트 (`public/vendor/fluent/bundle.js`)
- 시각화는 프레임워크 없이 SVG 문자열을 만드는 TypeScript 모듈로 구현
- GitHub Actions로 GitHub Pages에 배포

## 시작하기

Node.js 22 이상이 필요합니다.

```sh
npm ci
npm run dev
```

개발 서버는 http://localhost:4321/ 에서 열립니다 (루트 경로).

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | `dist/`에 정적 사이트 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |

## 프로젝트 구조

```
src/
  pages/            라우트 (index, problems/[slug] — 일곱 문제 페이지를 한 파일에서 생성)
  content.config.ts 콘텐츠 컬렉션 정의 (problems)
  content/
    hub.mdx           허브 본문 (index.astro가 직접 import)
    problems/         문제 본문 MDX (<slug>.mdx, 컬렉션 항목). 글은 마크다운
      parts/            시각화·그림 블록 (<slug>-viz.mdx 등, 컬렉션 항목 아님)
  data/problems.ts  문제 순서와 제목 (이전/다음 링크, 허브 카드의 기준)
  lib/base.ts       base 경로 헬퍼
  layouts/Base.astro  공통 레이아웃, 테마·모드 초기화, KaTeX CSS
  components/       SiteHeader, PrevNextNav (하단 이전/다음 카드), ProblemNav (고정 버튼)
    page/             문제 페이지 레이아웃 (ProblemHero, Section, Step, Formula, FigureCard, WhyCard, Timeline, References …)
    hub/              허브 레이아웃 (HubHero, ProblemCard, HubTimeline, HubFooter, 카드 아이콘)
    viz/              시각화 카드 (VizCard, VizFigure, VizAside, LegendItem, Segmented)
  viz/              문제별 시각화와 컨트롤 바인딩
    controls.ts       슬라이더·스위치·세그먼트·실행 버튼 공통 헬퍼
  styles/           Fluent 테마 토큰, 전역 스타일, 본문 MDX용 클래스 (content.css)
public/vendor/fluent/  Fluent 웹 컴포넌트 번들
```

## 기여 방식 (GitHub flow)

1. `main`에서 작업 브랜치를 만듭니다.
2. 변경을 커밋하고 push한 뒤 PR을 엽니다.
3. PR의 `check`(CI 빌드)가 통과하면 **squash 병합**합니다. 병합 후 브랜치는 자동 삭제됩니다.
4. `main`에 병합되면 GitHub Pages로 자동 배포됩니다.

## 참고 자료

- [Clay Mathematics Institute — Millennium Problems](https://www.claymath.org/millennium-problems/)
- 각 문제 페이지 하단의 "참고 자료" 목록

시각화는 개념 설명용이며 증명이 아닙니다.
