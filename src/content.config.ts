// 콘텐츠 컬렉션. 문제 본문은 src/content/problems/<slug>.mdx 한 파일이 한 항목이다.
// 패턴이 하위 폴더를 보지 않으므로 parts/의 MDX 조각은 항목이 되지 않는다(본문에서 직접 import).
// 순서·제목·설명은 src/data/problems.ts가 단일 출처이고, slug 대응은 [slug].astro의 getStaticPaths에서 검사한다.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const problems = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/problems' }),
});

export const collections = { problems };
