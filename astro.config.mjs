import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 개발 서버는 루트(/), 배포 빌드는 워크플로가 주입하는 BASE(예: /millennium-problems)를 사용합니다.
export default defineConfig({
  site: process.env.SITE ?? 'https://dannyldj.github.io',
  base: process.env.BASE ?? '/',
  integrations: [mdx()],
  markdown: {
    // 문제 본문(src/content/problems/*.mdx)의 $…$ 수식을 빌드 시 KaTeX로 렌더링한다.
    // 본문은 디자인에서 옮긴 HTML이라, 문장 부호·물결표가 바뀌지 않도록 GFM과 SmartyPants는 끈다.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
      gfm: false,
      smartypants: false,
    }),
  },
});
