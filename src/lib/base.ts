/** 사이트 base 경로. 항상 '/'로 끝난다 (개발: '/', 배포: '/millennium-problems/'). */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
