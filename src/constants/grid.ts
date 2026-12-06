/**
 * Grid 토큰 (Figma: grid)
 *
 * 모바일 기준 해상도 375×812pt, 4 column, 좌우 마진 16, 거터 16.
 */
export const grid = {
  mobile: { width: 375, height: 812, columns: 4, margin: 16, gutter: 16 },
  tablet: { width: 768, height: 1024, columns: 8, margin: 16, gutter: 16 },
  desktop: { width: 1920, height: 1080, columns: 12, margin: 16, gutter: 16 },
} as const;
