/**
 * rating - 평가(좋아요 · 보통이에요 · 별로예요) 공용 문구와 임시 색
 *
 * @description RatingBadge · RatingOption · JjinbbangFace가 함께 쓰는 값입니다.
 * - RatingType: 평가 종류. Figma variant `type`(`name`)과 같은 good / neutral / bad
 * - RATING_LABEL: 평가별 문구 (Figma ratingBadge · ratingOption의 글자)
 * - pendingColor: Figma에는 있지만 `src/constants/colors.ts`에 아직 없는 용도 토큰의 임시 값
 */

/** 3단계 평가: 좋아요 / 보통이에요 / 별로예요 */
export type RatingType = 'good' | 'neutral' | 'bad';

export const RATING_LABEL: Record<RatingType, string> = {
  good: '좋아요',
  neutral: '보통이에요',
  bad: '별로예요',
};

/**
 * TODO(color): 아래 색은 Figma 용도 변수(`color/...`)에는 있지만 colors.ts의 `color`에는 아직 없습니다.
 * 디자인 시스템 담당(B)이 `color`에 추가하면 `pendingColor.surface.positive` → `color.surface.positive`처럼
 * 같은 이름으로 바꾸고 이 객체를 지웁니다. 새 색을 여기에 더 늘리지 마세요.
 */
export const pendingColor = {
  surface: {
    positive: '#4492ff', // color/surface/positive
    positiveSubtle: '#ecf4ff', // color/surface/positive-subtle
    negative: '#ff4967', // color/surface/negative
    negativeSubtle: '#ffedf0', // color/surface/negative-subtle
    graySubtlest: '#fafbfc', // color/surface/gray-subtlest
  },
  text: {
    positive: '#4492ff', // color/text/positive
    negative: '#ff4967', // color/text/negative
  },
} as const;
