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

### 동작 방식

- **본문**: 각 문제 본문은 `src/content/problems/<slug>.mdx`이고, 콘텐츠 컬렉션(`src/content.config.ts`)으로 모아 `src/pages/problems/[slug].astro` 한 파일이 일곱 페이지를 만듭니다. 순서·제목·설명은 `src/data/problems.ts`가 정하며, 제목은 페이지가 `props.title`로 넘깁니다. 허브 본문은 `src/content/hub.mdx`입니다. 배치는 `components/page/`의 컴포넌트가 맡고, 글은 마크다운으로 씁니다. 교양/전문 글은 `<Fragment slot="basic">` / `<Fragment slot="expert">` 안에 두며, 여는 태그 뒤와 닫는 태그 앞에 빈 줄을 둡니다.
  ```mdx
  <Step n={1} title="소수는 불규칙해 보인다" expertTitle="소수 정리">
  <Fragment slot="basic">

  2, 3, 5, 7, 11, 13 … 다음 소수가 언제 나올지는 예측하기 어렵습니다.

  </Fragment>
  <Fragment slot="expert">

  $\pi(x) \sim x / \log x$ (1896, 아다마르·드 라 발레 푸생).

  </Fragment>
  </Step>
  ```
- **시각화·그림**: 컨트롤과 SVG가 있는 블록은 `src/content/problems/parts/`의 MDX 조각(컬렉션 항목이 아님)으로 두고 본문에서 `<Viz />`처럼 불러옵니다. 시각화 스크립트가 찾는 id·`data-*`·라벨이 들어 있으므로 고칠 때 이 값들을 유지해야 합니다. 카드 틀(머리말·컨트롤·그림 열·설명 열·범례)과 세그먼트 버튼은 `components/viz/`의 컴포넌트로, 나머지 모양은 `src/styles/content.css`의 클래스로 지정하고 인라인 `style`은 쓰지 않습니다(막대 길이처럼 값 자체가 데이터인 경우만 `style="--w: 66%"` 같은 사용자 정의 속성). 세그먼트 버튼의 선택 모양은 `aria-pressed` 상태로 CSS가 정하고, `bindSegmented`는 `aria-pressed`만 바꿉니다.
- **수식**: MDX 안의 `$…$`를 `remark-math`와 `rehype-katex`가 빌드할 때 KaTeX로 렌더링합니다(런타임 JS 없음). `.astro` 파일 안에서는 `$…$`가 렌더링되지 않으므로 수식이 들어간 블록은 MDX로 둡니다. 글자 그대로의 `$`는 `\$`로 씁니다. SVG 안의 라벨과 시각화 스크립트가 만드는 수식은 KaTeX를 쓰지 않습니다.
- **MDX 작성 시 주의**: 줄 맨 앞의 `-`, `+`, `>`, `#`, `1. `은 마크다운 문법이 됩니다. 글 안의 `<글자`는 JSX로, `{` `}`는 식으로 읽히므로 수식 안에 넣거나 이스케이프합니다. HTML 블록을 열고 같은 줄에서 닫지 않을 때는 여는 태그 뒤에서 줄을 바꿉니다. 태그 없이 글자만 있는 줄은 `<p>`로 감싸지므로, HTML 안의 그런 텍스트는 `{'…'}`로 씁니다(실행 버튼 라벨).
- **교양/전문 모드**: `<m-basic>`, `<m-expert>` 요소와 `html[data-mode]` 속성으로 보이는 내용을 전환합니다. 선택은 `localStorage`의 `mp-mode`에 저장됩니다.
- **라이트/다크 테마**: `html[data-theme]`로 전환하고 `mp-theme`에 저장합니다. 저장된 값이 없으면 시스템 설정을 따릅니다.
- **시각화**: `src/viz/<slug>.ts`가 SVG를 만드는 순수 함수와 DOM 바인딩(브라우저에서만 실행)을 함께 가집니다.
- **실행 버튼**: 시스템의 모션 줄이기 설정(`prefers-reduced-motion`)이 켜져 있으면 애니메이션 대신 최종 상태를 바로 보여 줍니다.
- **이전/다음 문제**: 화면 폭이 1370px 이상이면 좌우에 고정 버튼이 나타나고, 본문 하단의 이전/다음 영역이 보이면 숨겨집니다.

## 기여 방식 (GitHub flow)

`main`은 보호되어 있어 직접 push할 수 없습니다.

1. `main`에서 작업 브랜치를 만듭니다.
2. 변경을 커밋하고 push한 뒤 PR을 엽니다.
3. PR의 `check`(CI 빌드)가 통과하면 **squash 병합**합니다. 병합 후 브랜치는 자동 삭제됩니다.
4. `main`에 병합되면 GitHub Pages로 자동 배포됩니다.

## 참고 자료

- [Clay Mathematics Institute — Millennium Problems](https://www.claymath.org/millennium-problems/)
- 각 문제 페이지 하단의 "참고 자료" 목록

시각화는 개념 설명용이며 증명이 아닙니다.
