# 밀레니엄 난제 시각화

클레이 수학연구소가 2000년에 선정한 7대 밀레니엄 난제를 인터랙티브 시각화로 살펴보는 정적 웹사이트입니다. 각 문제를 **교양**(비전문가용 설명)과 **전문**(정식 진술과 수식) 두 가지 깊이로 읽을 수 있고, 슬라이더·스위치·실행 버튼으로 그림을 직접 조작할 수 있습니다.

- 사이트: https://dannyldj.github.io/millennium-problems/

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

- [Astro](https://astro.build) (정적 출력) + MDX + React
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
  pages/            라우트 (index, problems/<slug>)
  fragments/        페이지 본문 HTML 조각 (디자인에서 변환)
  layouts/Base.astro  공통 레이아웃, 테마·모드 초기화
  components/       SiteHeader, ProblemNav (이전/다음 문제 고정 버튼)
  viz/              문제별 시각화와 컨트롤 바인딩
    controls.ts       슬라이더·스위치·세그먼트·실행 버튼 공통 헬퍼
  styles/           Fluent 테마 토큰, 전역 스타일
public/vendor/fluent/  Fluent 웹 컴포넌트 번들
```

### 동작 방식

- **본문**: 각 문제 페이지는 `src/fragments/<slug>.html`을 그대로 렌더링합니다. 링크 앞에는 `__BASE__` 자리표시자를 두고 빌드 시 base 경로로 치환합니다.
- **교양/전문 모드**: `<m-basic>`, `<m-expert>` 요소와 `html[data-mode]` 속성으로 보이는 내용을 전환합니다. 선택은 `localStorage`의 `mp-mode`에 저장됩니다.
- **라이트/다크 테마**: `html[data-theme]`로 전환하고 `mp-theme`에 저장합니다. 저장된 값이 없으면 시스템 설정을 따릅니다.
- **시각화**: `src/viz/<slug>.ts`가 SVG를 만드는 순수 함수와 DOM 바인딩(브라우저에서만 실행)을 함께 가집니다.
- **실행 버튼**: 시스템의 모션 줄이기 설정(`prefers-reduced-motion`)이 켜져 있으면 애니메이션 대신 최종 상태를 바로 보여 줍니다.
- **이전/다음 문제**: 화면 폭이 1370px 이상이면 좌우에 고정 버튼이 나타나고, 본문 하단의 이전/다음 영역이 보이면 숨겨집니다.

## 배포와 base 경로

- 개발 서버는 루트(`/`)에서 동작합니다.
- 배포 빌드는 워크플로가 `BASE=/<저장소 이름>`과 `SITE=https://<소유자>.github.io`를 주입해 `https://<소유자>.github.io/<저장소 이름>/` 아래에서 동작합니다. 저장소 이름이 바뀌어도 코드를 고칠 필요가 없습니다.
- 로컬에서 배포와 같은 경로로 확인하려면 다음처럼 빌드합니다.

```sh
BASE=/millennium-problems npm run build
npm run preview
```

PowerShell에서는 `$env:BASE = '/millennium-problems'`를 먼저 지정하세요.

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
