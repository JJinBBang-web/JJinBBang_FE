/**
 * rating - 평가(추천해요 · 보통이에요 · 비추천해요) 공용 값
 *
 * @description RatingBadge · RatingOption · JjinbbangFace가 함께 쓰는 값입니다.
 * - RatingType: 평가 종류. Figma variant `type`(`name`)과 같은 good / neutral / bad
 * - RATING_LABEL: 평가별 문구 (Figma ratingBadge · ratingOption의 글자)
 */

/** 3단계 평가: 추천해요 / 보통이에요 / 비추천해요 */
export type RatingType = 'good' | 'neutral' | 'bad';

export const RATING_LABEL: Record<RatingType, string> = {
  good: '추천해요',
  neutral: '보통이에요',
  bad: '비추천해요',
};

