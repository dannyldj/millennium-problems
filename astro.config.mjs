import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 루트 경로(/)에서 서비스합니다. 사이트 주소는 배포 시 SITE 환경변수로 주입합니다(워크플로 참고).
export default defineConfig({
  site: process.env.SITE ?? 'https://example.github.io',
  integrations: [mdx(), react()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
